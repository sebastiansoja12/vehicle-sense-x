import test from 'node:test';
import assert from 'node:assert/strict';
import {buildEcuInventory,describeEcu} from '../src/obd/ecu-explorer.ts';
const ecu={protocol:6,responseId:'7E8'};
const scan=(changes={})=>({id:'scan',vehicleId:'car',timestamp:100,source:'obd',adapterName:'ELM',ecu,codes:[],readStatuses:['stored'],supportedPids:[12],parameters:{rpm:800,coolantC:null,loadPercent:null,voltageV:12},...changes});
const named=(acronym,name)=>({version:1,status:'available',readAt:100,supportedInfoTypes:[10],ecuName:{status:'available',readAt:100,value:{acronym,name}},calibrationIds:{status:'unsupported',readAt:100},cvns:{status:'unsupported',readAt:100}});
test('inventory includes only discovered or recorded scoped responders for the selected car',()=>{
 const result=buildEcuInventory('car',[ecu,{protocol:6,responseId:'7E9'}],[scan()],[scan({vehicleId:'other',ecu:{protocol:6,responseId:'7EA'}}),scan({ecu:undefined})]);
 assert.equal(result.length,2);assert.deepEqual(result.map(r=>r.ecu.responseId),['7E8','7E9']);assert.equal(result[0].snapshot.id,'scan');assert.equal(result[1].snapshot,null);assert.equal(result[1].origin,'discovery');
});
test('scopes include protocol and session evidence takes priority over a future imported history entry',()=>{
 const actual=scan({id:'actual'}),saved=scan({id:'imported',source:'import',timestamp:999});
 const rows=buildEcuInventory('car',[ecu],[actual],[saved,scan({ecu:{protocol:8,responseId:'7E8'}})]);
 assert.equal(rows.length,2);assert.equal(rows[0].snapshot.id,'actual');assert.equal(rows[0].origin,'session');assert.equal(rows[1].origin,'history');
});
test('latest scan replaces old evidence without carrying an old identification onto a new unnamed scan',()=>{
 const previous=scan({extended:{identification:named('ECM','EngineControl')}});
 const rows=buildEcuInventory('car',[],[],[previous,scan({id:'new',timestamp:200})]);
 assert.equal(rows[0].snapshot.id,'new');assert.equal(describeEcu(rows[0].snapshot).role,'unknown');
});
test('CAN address, fault code and sensor availability never stand in for an ECU name',()=>{
 for(const address of ['7E8','7E9','7EA'])assert.equal(describeEcu(scan({ecu:{protocol:6,responseId:address},codes:[{code:'P0700',status:'stored'}]})).role,'unknown');
 assert.match(describeEcu(scan()).evidence,/nie zgłosił|Brak/);
});
test('reported ECU acronyms select explanations while preserving the literal vehicle name',()=>{
 for(const [acronym,role] of [['ECM','engine'],['PCM','powertrain'],['TCM','transmission'],['ABS','brakes'],['SRS','airbag'],['BCM','body'],['BMS','battery']]){
  const info=describeEcu(scan({extended:{identification:named(acronym,'ReportedName')}}));
  assert.equal(info.role,role);assert.equal(info.reportedName,'ReportedName');assert.ok(info.steps.length===3);assert.ok(info.description.length>60);
 }
 const unrecognised=describeEcu(scan({extended:{identification:named('TEST','CustomECU')}}));assert.equal(unrecognised.role,'unknown');assert.equal(unrecognised.reportedName,'CustomECU');
 assert.equal(describeEcu(scan({extended:{identification:named('ECU','EngineControl')}})).role,'unknown');
});
test('imports retain their evidence label and duplicate history scopes select the newest record',()=>{
 const rows=buildEcuInventory('car',[],[],[scan({id:'old'}),scan({id:'new',source:'import',timestamp:200})]);
 assert.equal(rows.length,1);assert.equal(rows[0].snapshot.source,'import');assert.match(describeEcu(rows[0].snapshot).evidence,/Import/);
});
