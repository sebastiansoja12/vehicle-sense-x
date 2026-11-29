import {analyzeTrip,validateTripRecord} from './trips.ts';
import type {TripRecord} from './trips.ts';

export type DrivingQualitySummary={tripCount:number;manualExcludedCount:number;distanceM:number|null;missingDistanceTrips:number;elapsedS:number;observedS:number;speedMeasuredS:number;traceCoveragePercent:number|null;speedCoveragePercent:number|null;averageObservedKmh:number|null;maxSpeedKmh:number|null;acceptedPoints:number;rejectedPoints:number;accelerationEvents:number|null;brakingEvents:number|null;measuredEventTrips:number};

export function buildDrivingQuality(trips:TripRecord[],vehicleId:string):DrivingQualitySummary{
 const q:DrivingQualitySummary={tripCount:0,manualExcludedCount:0,distanceM:null,missingDistanceTrips:0,elapsedS:0,observedS:0,speedMeasuredS:0,traceCoveragePercent:null,speedCoveragePercent:null,averageObservedKmh:null,maxSpeedKmh:null,acceptedPoints:0,rejectedPoints:0,accelerationEvents:null,brakingEvents:null,measuredEventTrips:0};
 const ids=new Set<string>();
 for(const trip of trips){
  if(trip.vehicleId!==vehicleId)continue;
  if(!validateTripRecord(trip)||ids.has(trip.id))throw new Error('Analiza zawiera nieprawidłowy lub powtórzony przejazd.');
  ids.add(trip.id);
  if(trip.source==='manual'){q.manualExcludedCount++;continue;}
  const a=analyzeTrip(trip);
  q.tripCount++;q.elapsedS+=a.durationS;q.acceptedPoints+=a.acceptedPoints;q.rejectedPoints+=a.rejectedPoints;
  let observedS=0;
  for(const segment of a.segments){
   for(let i=1;i<segment.length;i++){
    const p=segment[i],previous=segment[i-1],seconds=(p.timestamp-previous.timestamp)/1000;
    observedS+=seconds;
    if(seconds>=1&&seconds<=10&&p.speedMps!==null&&previous.speedMps!==null)q.speedMeasuredS+=seconds;
   }
  }
  q.observedS+=observedS;
  if(observedS>0)q.distanceM=(q.distanceM??0)+a.distanceM;else q.missingDistanceTrips++;
  if(a.maxSpeedKmh!==null)q.maxSpeedKmh=Math.max(q.maxSpeedKmh??0,a.maxSpeedKmh);
  if(a.accelerationEvents!==null&&a.brakingEvents!==null){
   q.measuredEventTrips++;q.accelerationEvents=(q.accelerationEvents??0)+a.accelerationEvents;q.brakingEvents=(q.brakingEvents??0)+a.brakingEvents;
  }
 }
 if(q.elapsedS>0){q.traceCoveragePercent=q.observedS/q.elapsedS*100;q.speedCoveragePercent=q.speedMeasuredS/q.elapsedS*100;}
 if(q.observedS>0&&q.distanceM!==null)q.averageObservedKmh=q.distanceM/q.observedS*3.6;
 return q;
}
