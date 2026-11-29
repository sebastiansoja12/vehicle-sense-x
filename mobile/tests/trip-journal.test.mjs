import test from 'node:test';
import assert from 'node:assert/strict';
import {buildTripJournal,shiftTripMonth} from '../src/trip-journal.ts';
import {tripJournalCsv,tripJournalHtml} from '../src/trip-journal-report.ts';
const start=new Date(2026,10,15,12).getTime();
const manual=(id,patch={})=>({id,vehicleId:'v1',startedAt:start,endedAt:start+600000,label:'Droga do pracy',source:'manual',points:[],manualDistanceM:10000,manualDurationS:600,fuelCostCents:null,...patch});
const gps=(id,points=[],patch={})=>manual(id,{source:'gps',manualDistanceM:null,manualDurationS:null,points,...patch});
const point=(seconds,patch={})=>({latitude:52.123456,longitude:21.987654,timestamp:start+seconds*1000,accuracy:5,speedMps:0,...patch});
const filter={month:'2026-11',source:'all',query:''};

test('journal isolates the selected vehicle, intersects filters, sorts newest first and leaves source data untouched',()=>{
 const trips=[manual('old',{startedAt:start-1,endedAt:start+1}),manual('new',{fuelCostCents:500}),manual('other',{vehicleId:'v2'}),manual('oct',{startedAt:new Date(2026,9,31,12).getTime(),endedAt:start}),gps('gps')];
 const before=structuredClone(trips);
 const j=buildTripJournal(trips,'v1',{...filter,source:'manual',query:'  PRACY  '});
 assert.deepEqual(j.rows.map(r=>r.id),['new','old']);
 assert.equal(j.summary.count,2);assert.equal(j.summary.manualCount,2);assert.equal(j.summary.gpsCount,0);
 assert.equal(j.summary.distanceM,20000);assert.equal(j.summary.durationS,1200);
 assert.deepEqual(trips,before);
 assert.equal(buildTripJournal(trips,'v1',{...filter,month:null}).rows.length,4);
 assert.equal(buildTripJournal(trips,'v1',{...filter,source:'gps'}).rows.length,1);
});

test('month membership uses the local start date including trips crossing midnight',()=>{
 const boundary=new Date(2026,11,1,0,0,0).getTime();
 const j=buildTripJournal([manual('nov',{startedAt:boundary-1,endedAt:boundary+10000}),manual('dec',{startedAt:boundary,endedAt:boundary+10000})],'v1',filter);
 assert.deepEqual(j.rows.map(r=>r.id),['nov']);
 assert.equal(buildTripJournal([manual('january',{startedAt:new Date(2027,0,1).getTime(),endedAt:new Date(2027,0,2).getTime()})],'v1',{...filter,month:'2027-01'}).rows.length,1);
});

test('month controls cross years and stop at four-digit calendar bounds',()=>{
 assert.equal(shiftTripMonth('2026-12',1),'2027-01');assert.equal(shiftTripMonth('2026-01',-1),'2025-12');
 assert.equal(shiftTripMonth('0001-01',-1),null);assert.equal(shiftTripMonth('9999-12',1),null);
 for(const month of ['2026-00','2026-13','2026-1','0000-01','2026-11x'])assert.throws(()=>shiftTripMonth(month,1));
 assert.throws(()=>shiftTripMonth('2026-11',2));
});

test('missing GPS distance stays unknown while an observed stationary segment is zero',()=>{
 const j=buildTripJournal([gps('empty'),gps('single',[point(0)]),gps('rejected',[point(0,{accuracy:null}),point(5,{accuracy:31})]),gps('stationary',[point(0),point(5)])],'v1',filter);
 assert.equal(j.summary.unknownDistanceCount,3);assert.equal(j.summary.distanceM,0);assert.equal(j.summary.gpsCount,4);
 assert.equal(j.rows.find(r=>r.id==='stationary').distanceM,0);
 for(const id of ['empty','single','rejected'])assert.equal(j.rows.find(r=>r.id===id).distanceM,null);
});

test('GPS gaps are not joined and duration retains elapsed time',()=>{
 const j=buildTripJournal([gps('split',[point(0),point(5,{longitude:21.987754}),point(60,{longitude:22}),point(65,{longitude:22.0001})])],'v1',filter);
 assert.ok(j.summary.distanceM>10&&j.summary.distanceM<20);
 assert.equal(j.summary.durationS,600);
 assert.equal(j.summary.unknownDistanceCount,0);
});

test('partial fuel estimates retain coverage and distinguish a known zero from missing prices',()=>{
 const none=buildTripJournal([manual('unknown')],'v1',filter);
 assert.equal(none.summary.fuelCostCents,null);assert.equal(none.summary.pricedCount,0);
 const zero=buildTripJournal([manual('zero',{fuelCostCents:0}),manual('unknown')],'v1',filter);
 assert.equal(zero.summary.fuelCostCents,0);assert.equal(zero.summary.pricedCount,1);
 const partial=buildTripJournal([manual('priced',{fuelCostCents:123}),manual('zero',{fuelCostCents:0}),manual('unknown')],'v1',filter);
 assert.equal(partial.summary.fuelCostCents,123);assert.equal(partial.summary.pricedCount,2);
});

test('empty results have explicit empty counts, no known fuel cost and no rows from other vehicles',()=>{
 const j=buildTripJournal([manual('foreign',{vehicleId:'v2'})],'v1',filter);
 assert.equal(j.summary.count,0);assert.equal(j.summary.fuelCostCents,null);assert.equal(j.summary.pricedCount,0);assert.deepEqual(j.rows,[]);
});

test('invalid filter inputs, duplicate IDs, invalid selected records and overflowing costs fail closed',()=>{
 for(const patch of [{month:'2026-13'},{source:'demo'},{query:'x'.repeat(201)}])assert.throws(()=>buildTripJournal([],'v1',{...filter,...patch}));
 assert.throws(()=>buildTripJournal([manual('bad',{manualDistanceM:-1})],'v1',filter));
 assert.throws(()=>buildTripJournal([manual('same'),manual('same')],'v1',filter));
 assert.throws(()=>buildTripJournal([manual('a',{fuelCostCents:Number.MAX_SAFE_INTEGER}),manual('b',{fuelCostCents:1})],'v1',filter));
});

test('exports contain only selected summary fields with escaped names and no raw GPS or private vehicle fields',()=>{
 const malicious='=HYPERLINK("https://example.invalid")<img src=x onerror=alert(1)>';
 const selected=gps('private-id',[point(0),point(5)],{label:malicious,fuelCostCents:0,vin:'PRIVATE-VIN',plate:'PRIVATE-PLATE',secret:'PRIVATE-NOTE'});
 const j=buildTripJournal([selected,manual('excluded',{label:'EXCLUDED',vehicleId:'v2'})],'v1',filter);
 const csv=tripJournalCsv(j),html=tripJournalHtml(j,'<script>bad</script>');
 assert.ok(csv.startsWith('\uFEFF'));assert.ok(csv.includes('"\'=HYPERLINK(""'));assert.ok(csv.includes('"0.00"'));
 assert.ok(html.includes('&lt;img'));assert.ok(html.includes('&lt;script&gt;bad&lt;/script&gt;'));assert.ok(!html.includes('<img'));assert.ok(!html.includes('<script>'));
 for(const value of [csv,html,JSON.stringify(j)])for(const secret of ['52.123456','21.987654','PRIVATE-VIN','PRIVATE-PLATE','PRIVATE-NOTE','EXCLUDED','latitude','longitude'])assert.ok(!value.includes(secret),secret);
 assert.ok(html.includes('Koszt'));assert.ok(html.includes('1/1'));assert.ok(html.includes('2026-11'));
});

test('exports keep unknown distance and price blank instead of presenting measured zero',()=>{
 const csv=tripJournalCsv(buildTripJournal([gps('unknown',[],{label:'Unknown'}),gps('stationary',[point(0),point(5)],{label:'Stationary',fuelCostCents:0})],'v1',filter));
 const unknown=csv.split('\r\n').find(line=>line.includes('Unknown'));const zero=csv.split('\r\n').find(line=>line.includes('Stationary'));
 assert.ok(unknown.includes(';"";"10.0";""'));assert.ok(zero.includes(';"0.000";"10.0";"0.00"'));
});

test('printable summary shows missing total distance when every selected trip lacks measurement but preserves stationary zero',()=>{
 const missing=tripJournalHtml(buildTripJournal([gps('unknown')],'v1',filter),'Auto');
 assert.ok(missing.includes('Zapisany dystans: brak pomiaru'));
 assert.ok(!missing.includes('Zapisany dystans: 0.000 km'));
 const stationary=tripJournalHtml(buildTripJournal([gps('stationary',[point(0),point(5)])],'v1',filter),'Auto');
 assert.ok(stationary.includes('Zapisany dystans: 0.000 km'));
});
