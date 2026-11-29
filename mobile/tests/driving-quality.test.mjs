import test from 'node:test';
import assert from 'node:assert/strict';
import {buildDrivingQuality} from '../src/driving-quality.ts';
const point=(s,patch={})=>({latitude:0,longitude:0,timestamp:s*1000,accuracy:5,speedMps:null,...patch});
const trip=(id,points=[],patch={})=>({id,vehicleId:'v1',startedAt:0,endedAt:120000,label:'Trasa',source:'gps',points,manualDistanceM:null,manualDurationS:null,fuelCostCents:null,...patch});

test('quality summary isolates vehicles and excludes manual trips from GPS metrics',()=>{
 const manual=trip('manual',[],{source:'manual',manualDistanceM:100000,manualDurationS:600});
 const q=buildDrivingQuality([trip('foreign',[point(0),point(10)],{vehicleId:'v2'}),manual,trip('gps',[point(0),point(10)])],'v1');
 assert.equal(q.tripCount,1);assert.equal(q.manualExcludedCount,1);assert.equal(q.elapsedS,120);assert.equal(q.observedS,10);assert.equal(q.acceptedPoints,2);assert.equal(q.rejectedPoints,0);
});

test('missing GPS observations differ from measured stationary distance and zero events',()=>{
 const missing=buildDrivingQuality([trip('empty'),trip('single',[point(0)])],'v1');
 assert.equal(missing.distanceM,null);assert.equal(missing.averageObservedKmh,null);assert.equal(missing.accelerationEvents,null);assert.equal(missing.speedMeasuredS,0);assert.equal(missing.missingDistanceTrips,2);
 const zero=buildDrivingQuality([trip('stationary',[point(0,{speedMps:0}),point(5,{speedMps:0})],{endedAt:5000})],'v1');
 assert.equal(zero.distanceM,0);assert.equal(zero.averageObservedKmh,0);assert.equal(zero.accelerationEvents,0);assert.equal(zero.brakingEvents,0);assert.equal(zero.traceCoveragePercent,100);assert.equal(zero.speedCoveragePercent,100);
});

test('gaps and rejected points never add trace time, speed coverage or inferred distance',()=>{
 const q=buildDrivingQuality([trip('gaps',[point(0,{speedMps:0}),point(5,{speedMps:3}),point(10,{accuracy:50}),point(15,{speedMps:20}),point(20,{speedMps:20}),point(60,{speedMps:20}),point(65,{speedMps:20})])],'v1');
 assert.equal(q.elapsedS,120);assert.equal(q.observedS,15);assert.equal(q.speedMeasuredS,15);assert.equal(q.traceCoveragePercent,12.5);assert.equal(q.speedCoveragePercent,12.5);assert.equal(q.acceptedPoints,6);assert.equal(q.rejectedPoints,1);
});

test('event coverage requires two measured speeds with inclusive 1–10 second intervals',()=>{
 for(const [interval,expected] of [[.5,0],[1,1],[10,10],[11,0]]){
  const q=buildDrivingQuality([trip('interval',[point(0,{speedMps:0}),point(interval,{speedMps:0})])],'v1');
  assert.equal(q.observedS,interval);assert.equal(q.speedMeasuredS,expected);assert.equal(q.accelerationEvents,expected===0?null:0);
 }
 const noSpeed=buildDrivingQuality([trip('partial',[point(0,{speedMps:0}),point(5),point(10,{speedMps:0})])],'v1');
 assert.equal(noSpeed.observedS,10);assert.equal(noSpeed.speedMeasuredS,0);assert.equal(noSpeed.accelerationEvents,null);
});

test('event totals count only measured episodes and disclose trip coverage',()=>{
 const points=[0,3,6,6,2,0,0,3].map((speedMps,i)=>point(i,{speedMps}));
 const q=buildDrivingQuality([trip('measured',points),trip('missing')],'v1');
 assert.equal(q.accelerationEvents,2);assert.equal(q.brakingEvents,1);assert.equal(q.measuredEventTrips,1);assert.equal(q.tripCount,2);assert.equal(q.speedMeasuredS,7);
});

test('average speed divides valid distance by valid segment time instead of averaging trip means or including pauses',()=>{
 const fast=trip('fast',[point(0),point(10,{longitude:.001})]);
 const slow=trip('slow',[point(0),point(20,{longitude:.001})]);
 const input=[fast,slow],before=structuredClone(input),q=buildDrivingQuality(input,'v1');
 assert.ok(Math.abs(q.distanceM-222.39)<.1);assert.equal(q.observedS,30);assert.equal(q.elapsedS,240);
 assert.ok(Math.abs(q.averageObservedKmh-26.6868)<.02);assert.equal(q.traceCoveragePercent,12.5);assert.deepEqual(input,before);
 for(const secret of ['latitude','longitude','points','vehicleId','fuelCostCents'])assert.ok(!JSON.stringify(q).includes(secret));
});

test('empty data and zero elapsed time keep unavailable coverage null',()=>{
 const q=buildDrivingQuality([],'v1');assert.equal(q.traceCoveragePercent,null);assert.equal(q.speedCoveragePercent,null);assert.equal(q.distanceM,null);assert.equal(q.tripCount,0);
 const instant=buildDrivingQuality([trip('instant',[point(0,{speedMps:0})],{endedAt:0})],'v1');assert.equal(instant.traceCoveragePercent,null);assert.equal(instant.maxSpeedKmh,0);
});

test('quality model rejects duplicate or invalid selected records but does not sum unrelated fuel estimates',()=>{
 assert.throws(()=>buildDrivingQuality([trip('same'),trip('same')],'v1'));
 assert.throws(()=>buildDrivingQuality([trip('bad',[],{endedAt:-1})],'v1'));
 assert.equal(buildDrivingQuality([trip('large',[],{fuelCostCents:Number.MAX_SAFE_INTEGER}),trip('extra',[],{fuelCostCents:1})],'v1').tripCount,2);
});
