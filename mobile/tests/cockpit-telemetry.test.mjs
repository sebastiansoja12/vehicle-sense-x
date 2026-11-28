import test from 'node:test';
import assert from 'node:assert/strict';
import {buildCockpit} from '../src/cockpit.ts';
import {telemetryMetrics,cockpitTelemetry,telemetrySeries,toggleCockpitPid} from '../src/cockpit-telemetry.ts';
const now=1806314400000;
const scan={id:'scan',vehicleId:'a',timestamp:now-20000,source:'obd',adapterName:'ELM',parameters:{rpm:1000,coolantC:80,loadPercent:30,voltageV:14},codes:[],readStatuses:['stored'],supportedPids:[4,5,12,13,15,17,47,66,92],ecu:{protocol:6,responseId:'7E8'}};
const sample=(offset,value=0,extra={})=>({vehicleId:'a',timestamp:now+offset,adapterName:'ELM',parameters:{rpm:null,coolantC:null,loadPercent:null,voltageV:14},ecu:scan.ecu,measurements:[{pid:13,value,readAt:now+offset}],...extra});
test('additional cockpit metrics expose supported real zero without substituting a full report for a missing Live PID',()=>{
 const live=sample(0),view=buildCockpit('a',{session:scan,live,connected:true,streaming:true},now);
 const metrics=cockpitTelemetry(view,now);
 assert.equal(metrics.find(m=>m.key==='speed').value,0);assert.equal(metrics.find(m=>m.key==='speed').source,'live');
 assert.equal(metrics.find(m=>m.key==='oil').value,null);assert.equal(metrics.find(m=>m.key==='oil').supported,true);
 assert.equal(cockpitTelemetry(buildCockpit('b',{saved:[scan]},now),now).every(m=>m.value===null),true);
 assert.equal(new Set(telemetryMetrics.map(m=>m.key)).size,telemetryMetrics.length);
});
test('stale and invalid extended Live measurements never become current telemetry',()=>{
 for(const live of [sample(-16000,10),sample(0,10,{vehicleId:'b'}),sample(0,10,{measurements:[{pid:13,value:9999,readAt:now}]}),sample(0,10,{measurements:[{pid:13,value:10,readAt:now+1}]}),sample(0,10,{measurements:[{pid:13,value:10,readAt:scan.timestamp-1}]})]){
  const metric=cockpitTelemetry(buildCockpit('a',{session:scan,live,connected:true,streaming:true},now),now).find(m=>m.key==='speed');
  assert.notEqual(metric.source,'live');
 }
});
test('telemetry history preserves breaks, missing final values and observed statistics in the current session',()=>{
 const history=[sample(-15000,0),sample(-10000,20),sample(-5000,40,{breakBefore:true}),sample(0,null)];
 const trend=telemetrySeries(history,scan,'speed',now);
 assert.equal(trend.count,3);assert.equal(trend.min,0);assert.equal(trend.max,40);assert.equal(trend.mean,20);assert.equal(trend.current,null);
 assert.deepEqual(trend.segments.map(s=>s.length),[2,1]);assert.ok(trend.segments.flat().every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)));
});
test('telemetry history rejects a mixed ECU or adapter, future samples and invalid observation chronology',()=>{
 for(const bad of [sample(0,10,{ecu:{protocol:6,responseId:'7E9'}}),sample(0,10,{adapterName:'other'}),sample(1),sample(0,10,{measurements:[{pid:13,value:10,readAt:now+1}]})])assert.equal(telemetrySeries([sample(-5000),bad],scan,'speed',now).count,0);
 assert.equal(telemetrySeries([sample(-10000),sample(-15000)],scan,'speed',now).count,0);
 assert.equal(telemetrySeries([sample(0)],{...scan,source:'import'},'speed',now).count,0);
});
test('telemetry window is limited to the latest 60 samples and five minutes',()=>{
 const session={...scan,timestamp:now-400000};const history=Array.from({length:70},(_,i)=>sample(-345000+i*5000,i));
 const trend=telemetrySeries(history,session,'speed',now);assert.equal(trend.count,60);assert.equal(trend.start,now-295000);assert.equal(trend.end,now);
});
test('cockpit PID selection preserves order, prevents unsupported parameters and enforces the driver limit',()=>{
 assert.deepEqual(toggleCockpitPid([12,5,4],13,scan.supportedPids),[12,5,4,13]);
 assert.deepEqual(toggleCockpitPid([12,5,4,13],13,scan.supportedPids),[12,5,4]);
 assert.throws(()=>toggleCockpitPid([4,5,12,13,15,17,47,66],92,scan.supportedPids),/8/);
 assert.throws(()=>toggleCockpitPid([12],255,scan.supportedPids),/obsług/);
});
