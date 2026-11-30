import {localDay} from './domain.ts';
import type {AppData} from './domain.ts';
import type {DiagnosticSnapshot} from './obd/types.ts';
import type {Reminder} from './records.ts';

export type UserNotice={id:string;vehicleId:string;targetId:string;kind:'maintenance'|'diagnostic';severity:'due'|'upcoming'|'recorded';title:string;body:string;route:'/maintenance'|'/diagnostics'};
export type SignalPreferences={version:1;readIds:string[];widgetsEnabled:boolean};
export type HomeWidgetView={vehicle:string;heading:string;value:string;detail:string;stamp:string};
export type HomeWidgetPayload={diagnostic:HomeWidgetView;service:HomeWidgetView};
export const signalPreferencesKey='vehiclesensex:user-signals:v1';
const clock=(now:number)=>{if(!Number.isSafeInteger(now)||now<0||now>253402300799999)throw new Error('Sprawdź zegar urządzenia.');};
const days=(a:string,b:string)=>(Date.parse(a+'T12:00:00Z')-Date.parse(b+'T12:00:00Z'))/86400000;
const latestScan=(state:AppData,id:string,now:number):DiagnosticSnapshot|undefined=>state.diagnostics.filter(s=>s.vehicleId===id&&s.timestamp<=now).sort((a,b)=>b.timestamp-a.timestamp||a.id.localeCompare(b.id))[0];
const codeCount=(scan:DiagnosticSnapshot)=>new Set(scan.codes.map(c=>c.code)).size;
const reached=(r:Reminder,mileage:number,today:string)=>(r.dueDate!==null&&r.dueDate<=today)||(r.dueMileage!==null&&r.dueMileage<=mileage);
const reminderRank=(r:Reminder,mileage:number,today:string)=>reached(r,mileage,today)?0:(r.dueDate!==null&&days(r.dueDate,today)<=7)||(r.dueMileage!==null&&r.dueMileage-mileage<=500)?1:2;
const reminderDetail=(r:Reminder,mileage:number)=>[r.dueDate?`Data: ${r.dueDate}`:'',r.dueMileage!==null?`Próg: ${r.dueMileage} km · ${Math.max(0,r.dueMileage-mileage)} km pozostało wg garażu`:''].filter(Boolean).join(' · ');

export function buildUserNotices(state:AppData,now:number):UserNotice[]{
 clock(now);const today=localDay(new Date(now)),notices:UserNotice[]=[];
 for(const car of state.vehicles){
  const label=`${car.make} ${car.model}`;
  for(const r of state.reminders){
   if(r.vehicleId!==car.id||r.completed)continue;
   const due=reached(r,car.mileage,today),nearDate=r.dueDate!==null&&days(r.dueDate,today)<=7,nearMileage=r.dueMileage!==null&&r.dueMileage-car.mileage<=500;
   if(!due&&!nearDate&&!nearMileage)continue;
   notices.push({id:`reminder:${r.id}:${r.dueDate??''}:${r.dueMileage??''}`,vehicleId:car.id,targetId:r.id,kind:'maintenance',severity:due?'due':'upcoming',title:r.title,body:`${label} · ${reminderDetail(r,car.mileage)}`,route:'/maintenance'});
  }
  const scan=latestScan(state,car.id,now);
  if(scan&&scan.codes.length)notices.push({id:'diagnostic:'+scan.id,vehicleId:car.id,targetId:scan.id,kind:'diagnostic',severity:'recorded',title:'Kody w ostatnim zapisie',body:`${label} · ${scan.source==='import'?'Import':'Zapis OBD'} · różnych kodów: ${codeCount(scan)} · statusy ${scan.readStatuses.length}/3 · ${new Date(scan.timestamp).toISOString()}. To zapis z podanej daty.`,route:'/diagnostics'});
 }
 const order={due:0,upcoming:1,recorded:2};return notices.sort((a,b)=>order[a.severity]-order[b.severity]||a.id.localeCompare(b.id));
}
export function emptyHomeWidgetPayload():HomeWidgetPayload{
 const empty={vehicle:'VehicleSenseX',heading:'Widgety wyłączone',value:'Otwórz aplikację',detail:'Wybierz auto i włącz dane widgetów w powiadomieniach.',stamp:'Brak udostępnionych danych'};
 return {diagnostic:{...empty},service:{...empty}};
}
export function buildHomeWidgetPayload(state:AppData,now:number):HomeWidgetPayload{
 clock(now);const car=state.vehicles.find(v=>v.id===state.activeVehicleId);if(!car)return emptyHomeWidgetPayload();
 const vehicle=`${car.make} ${car.model}`,today=localDay(new Date(now)),scan=latestScan(state,car.id,now);
 const diagnostic:HomeWidgetView=scan?{vehicle,heading:'Ostatni zapis diagnostyki',value:`Kody DTC: ${codeCount(scan)}`,detail:`${scan.source==='import'?'Import':'Zapis OBD'} · statusy ${scan.readStatuses.length}/3 · ${scan.ecu?'CAN '+scan.ecu.responseId:'brak potwierdzonego ECU'}`,stamp:new Date(scan.timestamp).toISOString()}:{vehicle,heading:'Diagnostyka',value:'Brak zapisanego odczytu',detail:'Brak odczytu nie określa sprawności auta.',stamp:'Brak daty pomiaru'};
 const open=state.reminders.filter(r=>r.vehicleId===car.id&&!r.completed).sort((a,b)=>reminderRank(a,car.mileage,today)-reminderRank(b,car.mileage,today)||(a.dueDate??'9999-99-99').localeCompare(b.dueDate??'9999-99-99')||(a.dueMileage??Infinity)-(b.dueMileage??Infinity)||a.id.localeCompare(b.id));
 const r=open[0];
 const service:HomeWidgetView=r?{vehicle,heading:reached(r,car.mileage,today)?'Termin osiągnięty':r.dueDate?'Termin wg daty':'Próg przebiegu',value:r.title,detail:reminderDetail(r,car.mileage),stamp:`Obliczono: ${today} · przebieg wpisany ręcznie`}:{vehicle,heading:'Serwis',value:'Brak otwartych terminów',detail:'Nie potwierdza braku wymaganej obsługi.',stamp:`Obliczono: ${today} · przebieg wpisany ręcznie`};
 return {diagnostic,service};
}
export function parseSignalPreferences(raw:string|null):SignalPreferences{
 if(raw===null)return {version:1,readIds:[],widgetsEnabled:false};
 const p:unknown=JSON.parse(raw);
 if(!p||typeof p!=='object')throw new Error('Nie można odczytać ustawień powiadomień; zachowano oryginalny zapis.');
 const v=p as SignalPreferences;
 if(v.version!==1||typeof v.widgetsEnabled!=='boolean'||!Array.isArray(v.readIds)||v.readIds.length>20000||!v.readIds.every(id=>typeof id==='string'&&id.length>0&&id.length<=250)||new Set(v.readIds).size!==v.readIds.length)throw new Error('Nie można odczytać ustawień powiadomień; zachowano oryginalny zapis.');
 return {version:1,widgetsEnabled:v.widgetsEnabled,readIds:[...v.readIds]};
}
export function nextReadIds(readIds:string[],currentIds:string[],markIds:string[]):string[]{
 const current=new Set(currentIds);return [...new Set([...readIds,...markIds])].filter(id=>current.has(id)).sort();
}
