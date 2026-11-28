import {buildLiveSessionReport} from './obd/live-report.ts';
import type {LiveHistorySample} from './obd/live-history.ts';
import {parameterByPid} from './obd/parameters.ts';
import type {DiagnosticSnapshot} from './obd/types.ts';
import {validateDiagnosticSnapshot} from './obd/types.ts';
import {cockpitMetrics} from './cockpit.ts';
import type {buildCockpit} from './cockpit.ts';
export type TelemetryKey='rpm'|'coolantC'|'loadPercent'|'voltageV'|'speed'|'oil'|'intake'|'throttle'|'fuel'|'maf'|'ecuVoltage';
export type TelemetryMetric={key:TelemetryKey;label:string;unit:string;min:number;max:number;digits:number;color:string;pid:number|null;core:keyof DiagnosticSnapshot['parameters']|null};
export const telemetryMetrics:readonly TelemetryMetric[]=[
 ...cockpitMetrics.map(metric=>({...metric,pid:({rpm:12,coolantC:5,loadPercent:4,voltageV:null})[metric.key],core:metric.key})),
 ...([{key:'speed',pid:13,max:240,color:'#8ebfe3'},{key:'oil',pid:92,max:170,color:'#d9b577'},{key:'intake',pid:15,max:100,color:'#83c7b7'},{key:'throttle',pid:17,max:100,color:'#b99ddc'},{key:'fuel',pid:47,max:100,color:'#d5c984'},{key:'maf',pid:16,max:250,color:'#a2c4d1'},{key:'ecuVoltage',pid:66,max:20,color:'#afcb9c'}] as const).map(item=>{const definition=parameterByPid(item.pid)!;return {...item,label:definition.label,unit:definition.unit,min:definition.min,digits:Math.min(2,definition.decimals),core:null};}),
];
export function cockpitTelemetry(view:ReturnType<typeof buildCockpit>,now:number){
 const live=view.liveSample,report=view.report;let liveValid=true;
 if(live){try{buildLiveSessionReport([live]);liveValid=!!report&&(!live.measurements||live.measurements.every(m=>report.supportedPids.includes(m.pid)&&m.readAt>=report.timestamp));}catch{liveValid=false;}}
 return telemetryMetrics.map(metric=>{
  const supported=metric.pid===null?true:report?report.supportedPids.includes(metric.pid):null;
  const row=live?live.measurements?.find(m=>m.pid===metric.pid):report?.extended?.measurements.find(m=>m.pid===metric.pid);
  let value=live&&!liveValid?null:metric.core?view.parameters[metric.core]:row?.value??(metric.key==='oil'&&!live?report?.oilTemperatureC??null:null);
  const timestamp=value===null?null:row?.readAt??view.timestamp;
  if(timestamp!==null&&(timestamp>now||!live&&timestamp>(report?.timestamp??0)))value=null;
  const source=value===null?'missing':live?(view.source==='live'&&timestamp!==null&&now-timestamp<=15000?'live':'session'):'report';
  return {...metric,value,timestamp:value===null?null:timestamp,supported,source:source as 'missing'|'live'|'session'|'report'};
 });
}
export function toggleCockpitPid(current:readonly number[],pid:number,supported:readonly number[]):number[]{
 if(!parameterByPid(pid)||!supported.includes(pid))throw new Error('Sterownik nie zgłasza obsługi tego parametru.');
 const selected=[...new Set(current.filter(value=>supported.includes(value)&&!!parameterByPid(value)))];
 if(selected.includes(pid))return selected.filter(value=>value!==pid);
 if(selected.length>=8)throw new Error('Live obsługuje do 8 parametrów. Najpierw odznacz jeden z wybranych.');
 return [...selected,pid];
}
export function telemetrySeries(history:readonly LiveHistorySample[],session:DiagnosticSnapshot|null,key:TelemetryKey,now:number){
 const empty={segments:[] as {x:number;y:number}[][],count:0,min:null as number|null,max:null as number|null,mean:null as number|null,current:null as number|null,start:null as number|null,end:null as number|null};
 if(!Array.isArray(history)||history.some(sample=>!sample)||!session||!validateDiagnosticSnapshot(session)||session.source!=='obd'||session.timestamp>now)return empty;
 const recent:readonly LiveHistorySample[]=history.filter(sample=>sample.timestamp>=session.timestamp&&sample.timestamp>=now-300000).slice(-60);
 if(!recent.length||recent.some((sample,index)=>index>0&&sample.timestamp<=recent[index-1].timestamp||sample.timestamp>now||sample.vehicleId!==session.vehicleId||sample.adapterName!==session.adapterName||sample.ecu?.protocol!==session.ecu?.protocol||sample.ecu?.responseId!==session.ecu?.responseId||sample.measurements?.some(m=>!session.supportedPids.includes(m.pid))))return empty;
 try{buildLiveSessionReport(recent);}catch{return empty;}
 const metric=telemetryMetrics.find(value=>value.key===key);if(!metric)return empty;
 const points=recent.map(sample=>{const row=sample.measurements?.find(m=>m.pid===metric.pid);return {timestamp:row?.readAt??sample.timestamp,value:metric.core?sample.parameters[metric.core]:row?.value??null,breakBefore:sample.breakBefore};}).filter(point=>point.timestamp>=now-300000);
 if(!points.length||points.some(point=>point.timestamp<session.timestamp||point.timestamp>now))return empty;
 const known=points.filter(point=>point.value!==null);if(!known.length)return empty;
 const values=known.map(point=>point.value!),min=Math.min(...values),max=Math.max(...values),start=points[0].timestamp,end=points.at(-1)!.timestamp;
 const segments:{x:number;y:number}[][]=[];let segment:typeof segments[number]|null=null,previous:number|null=null;
 for(const point of points){
  if(point.value===null){segment=null;previous=null;continue;}
  if(point.breakBefore||previous===null||point.timestamp-previous>15000){segment=[];segments.push(segment);}
  segment!.push({x:end===start?150:4+(point.timestamp-start)/(end-start)*292,y:min===max?40:76-(point.value-min)/(max-min)*72});previous=point.timestamp;
 }
 return {segments,count:known.length,min,max,mean:values.reduce((a,b)=>a+b,0)/values.length,current:points.at(-1)!.value,start,end};
}
