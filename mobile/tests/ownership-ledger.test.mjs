import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyData,addVehicle} from '../src/domain.ts';
import {buildOwnershipLedger} from '../src/ownership-ledger.ts';
import {ownershipLedgerCsv,ownershipLedgerHtml} from '../src/ownership-ledger-report.ts';
const day='2026-11-29';
const garage=()=>addVehicle(emptyData(),{make:'Toyota',model:'Corolla',year:'2020',engine:'1.8',mileage:'10000',plate:'PRIVATE-PLATE',vin:'JTDBR32E720000001'},'v1',day);
const fuel=(id,patch={})=>({id,vehicleId:'v1',date:'2026-11-20',mileage:10000,volumeMl:10000,priceCents:400,costCents:4000,full:true,...patch});
const service=(id,patch={})=>({id,vehicleId:'v1',date:'2026-11-21',mileage:10000,title:'Filtry',costCents:125,note:'PRIVATE-NOTE',attachments:[{secret:'PRIVATE-INVOICE'}],...patch});
const expense=(id,patch={})=>({id,vehicleId:'v1',date:'2026-11-22',category:'parking',title:'Parking',costCents:29,note:'PRIVATE-POLICY',...patch});
const sample=()=>({...garage(),fuel:[fuel('f')],service:[service('s')],expenses:[expense('e')]});

test('one ledger combines fuel, service and ownership expenses in exact cents without estimated trip or offer costs',()=>{
 const data=sample();data.trips=[{vehicleId:'v1',fuelCostCents:999999}];data.comparisons=[{vehicleId:'v1',priceCents:888888}];
 const before=structuredClone(data),j=buildOwnershipLedger(data,'v1','2026-11','all',day);
 assert.equal(j.totalCents,4154);assert.equal(j.entriesInMonth,3);assert.deepEqual(j.rows.map(r=>r.id),['e','s','f']);assert.deepEqual(j.rows.map(r=>r.kind),['expense','service','fuel']);
 assert.equal(j.categories.find(c=>c.category==='parking').totalCents,29);assert.equal(j.categories.find(c=>c.category==='fuel').count,1);assert.deepEqual(data,before);
});

test('vehicle, month and category filters intersect without changing whole-month category totals',()=>{
 const data=sample();data.fuel.push(fuel('foreign',{vehicleId:'v2'}),fuel('oct',{date:'2026-10-31'}));
 const j=buildOwnershipLedger(data,'v1','2026-11','service',day);
 assert.deepEqual(j.rows.map(r=>r.id),['s']);assert.equal(j.totalCents,125);assert.equal(j.entriesInMonth,3);assert.equal(j.categories.find(c=>c.category==='fuel').totalCents,4000);
 assert.equal(buildOwnershipLedger(data,'v1','2026-11','insurance',day).rows.length,0);
});

test('same-date rows have deterministic ID ordering and fuel retains source units for display',()=>{
 const data=sample();data.fuel[0].date='2026-11-22';data.service[0].date='2026-11-22';
 const rows=buildOwnershipLedger(data,'v1','2026-11','all',day).rows;
 assert.deepEqual(rows.map(r=>r.id),['e','f','s']);assert.deepEqual(rows[1].fuel,{volumeMl:10000,priceCents:400,full:true});assert.equal(rows[1].mileage,10000);assert.equal(rows[0].mileage,null);
});

test('zero-cost service is a recorded amount and differs from an empty selection',()=>{
 const data=garage();data.service=[service('free',{costCents:0})];
 const j=buildOwnershipLedger(data,'v1','2026-11','all',day);
 assert.equal(j.totalCents,0);assert.equal(j.rows.length,1);assert.equal(j.categories.find(c=>c.category==='service').count,1);
 const empty=buildOwnershipLedger(garage(),'v1','2026-11','all',day);assert.equal(empty.rows.length,0);assert.equal(empty.entriesInMonth,0);
 assert.ok(ownershipLedgerHtml(empty).includes('Brak wpisów'));
});

test('future-dated records stay in saved totals with explicit per-row and selection warnings',()=>{
 const data=sample();data.service[0].date='2026-11-30';
 const j=buildOwnershipLedger(data,'v1','2026-11','all',day);
 assert.equal(j.totalCents,4154);assert.equal(j.futureDatedCount,1);assert.equal(j.rows[0].futureDated,true);
 assert.ok(ownershipLedgerHtml(j).includes('Przyszłe daty: 1'));
 assert.ok(ownershipLedgerCsv(j).split('\r\n').some(line=>line.includes('2026-11-30')&&line.endsWith('"Tak"')));
});

test('invalid periods, categories, dates, selected record values and duplicate IDs cannot create exports',()=>{
 for(const month of ['2026','2026-00','2026-13','0000-01','2026-11-x'])assert.throws(()=>buildOwnershipLedger(sample(),'v1',month,'all',day));
 assert.throws(()=>buildOwnershipLedger(sample(),'v1','2026-11','demo',day));assert.throws(()=>buildOwnershipLedger(sample(),'missing','2026-11','all',day));assert.throws(()=>buildOwnershipLedger(sample(),'v1','2026-11','all','2026-02-30'));
 for(const patch of [{costCents:-1},{costCents:1.2},{costCents:NaN},{title:''},{date:'2026-11-31'}]){const data=sample();Object.assign(data.service[0],patch);assert.throws(()=>buildOwnershipLedger(data,'v1','2026-11','all',day));}
 const data=sample();data.service[0].id='f';assert.throws(()=>buildOwnershipLedger(data,'v1','2026-11','all',day));
});

test('unknown expense categories and unsafe money cannot be silently classified or rounded',()=>{
 const data=sample();data.expenses[0].category='fuel';assert.throws(()=>buildOwnershipLedger(data,'v1','2026-11','all',day));
 data.expenses[0].category='parking';data.expenses[0].costCents=Number.MAX_SAFE_INTEGER;data.service[0].costCents=1;
 assert.throws(()=>buildOwnershipLedger(data,'v1','2026-11','all',day));
});

test('report exports escape titles, omit private fields and preserve only the selected rows and source types',()=>{
 const data=sample();data.service[0].title='=HYPERLINK("https://invalid.test")<script>private()</script>';
 const j=buildOwnershipLedger(data,'v1','2026-11','service',day),csv=ownershipLedgerCsv(j),html=ownershipLedgerHtml(j);
 assert.ok(csv.startsWith('\uFEFF'));assert.ok(csv.includes('"\'=HYPERLINK(""'));assert.ok(csv.includes('"1.25"'));
 assert.ok(html.includes('&lt;script&gt;'));assert.ok(!html.includes('<script>'));assert.ok(html.includes('Toyota Corolla'));assert.ok(html.includes('2026-11'));
 for(const value of [csv,html,JSON.stringify(j)])for(const secret of ['PRIVATE-PLATE','JTDBR32E720000001','PRIVATE-NOTE','PRIVATE-INVOICE','PRIVATE-POLICY','latitude','longitude'])assert.ok(!value.includes(secret),secret);
 assert.ok(!csv.includes('Parking'));assert.ok(!csv.includes('Tankowanie'));assert.equal(csv.split('\r\n').length,2);
});

test('export includes every filtered row regardless of screen pagination',()=>{
 const data=garage();data.expenses=Array.from({length:75},(_,i)=>expense('e'+i));
 const j=buildOwnershipLedger(data,'v1','2026-11','all',day);assert.equal(j.totalCents,2175);assert.equal(ownershipLedgerCsv(j).split('\r\n').length,76);assert.equal((ownershipLedgerHtml(j).match(/<tr>/g)||[]).length,76);
});
