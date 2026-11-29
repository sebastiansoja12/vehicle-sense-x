import {analyzeTrip,validateTripRecord} from './trips.ts';
import type {TripRecord} from './trips.ts';

export type TripJournalFilter={month:string|null;source:'all'|'gps'|'manual';query:string};
export type TripJournalRow=Pick<TripRecord,'id'|'label'|'source'|'startedAt'|'endedAt'|'fuelCostCents'>&{distanceM:number|null;durationS:number};
export type TripJournal={filter:TripJournalFilter;rows:TripJournalRow[];summary:{count:number;gpsCount:number;manualCount:number;distanceM:number;unknownDistanceCount:number;durationS:number;fuelCostCents:number|null;pricedCount:number}};

const validMonth=(month:string)=>/^(?!0000)\d{4}-(0[1-9]|1[0-2])$/.test(month);
export function shiftTripMonth(month:string,direction:-1|1):string|null{
 if(!validMonth(month)||(direction!==-1&&direction!==1))throw new Error('Nieprawidłowy miesiąc tras.');
 const index=Number(month.slice(0,4))*12+Number(month.slice(5))-1+direction;
 if(index<12||index>9999*12+11)return null;
 return `${String(Math.floor(index/12)).padStart(4,'0')}-${String(index%12+1).padStart(2,'0')}`;
}
const normalize=(value:string)=>value.normalize('NFC').toLocaleLowerCase('pl').trim();
export function buildTripJournal(trips:TripRecord[],vehicleId:string,filter:TripJournalFilter):TripJournal{
 if((filter.month!==null&&!validMonth(filter.month))||!['all','gps','manual'].includes(filter.source)||typeof filter.query!=='string'||filter.query.length>200)throw new Error('Sprawdź filtry historii przejazdów.');
 const query=normalize(filter.query),ids=new Set<string>();
 const rows:TripJournalRow[]=[];
 for(const trip of trips){
  if(trip.vehicleId!==vehicleId)continue;
  if(!validateTripRecord(trip)||ids.has(trip.id))throw new Error('Historia zawiera nieprawidłowy lub powtórzony przejazd.');
  ids.add(trip.id);
  const date=new Date(trip.startedAt),month=`${String(date.getFullYear()).padStart(4,'0')}-${String(date.getMonth()+1).padStart(2,'0')}`;
  if((filter.month!==null&&month!==filter.month)||(filter.source!=='all'&&trip.source!==filter.source)||!normalize(trip.label).includes(query))continue;
  const a=analyzeTrip(trip),knownDistance=trip.source==='manual'||a.segments.some(s=>s.length>=2);
  rows.push({id:trip.id,label:trip.label,source:trip.source,startedAt:trip.startedAt,endedAt:trip.endedAt,distanceM:knownDistance?a.distanceM:null,durationS:a.durationS,fuelCostCents:trip.fuelCostCents});
 }
 rows.sort((a,b)=>b.startedAt-a.startedAt||a.id.localeCompare(b.id));
 const summary:TripJournal['summary']={count:rows.length,gpsCount:0,manualCount:0,distanceM:0,unknownDistanceCount:0,durationS:0,fuelCostCents:null,pricedCount:0};
 for(const row of rows){
  if(row.source==='gps')summary.gpsCount++;else summary.manualCount++;
  if(row.distanceM===null)summary.unknownDistanceCount++;else summary.distanceM+=row.distanceM;
  summary.durationS+=row.durationS;
  if(row.fuelCostCents!==null){summary.pricedCount++;summary.fuelCostCents=(summary.fuelCostCents??0)+row.fuelCostCents;if(!Number.isSafeInteger(summary.fuelCostCents))throw new Error('Suma kosztów przekracza bezpieczny zakres.');}
 }
 return {filter:{...filter,query:filter.query.trim()},rows,summary};
}
