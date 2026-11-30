import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyData,addVehicle} from '../src/domain.ts';
import {buildUserNotices,buildHomeWidgetPayload,emptyHomeWidgetPayload,parseSignalPreferences,nextReadIds} from '../src/user-signals.ts';
const now=new Date(2026,10,29,12).getTime();
const garage=()=>addVehicle(emptyData(),{make:'Toyota',model:'Corolla',year:'2020',engine:'1.8',mileage:'10000',plate:'PRIVATE-PLATE',vin:''},'v1','2026-11-29');
const reminder=(id,patch={})=>({id,vehicleId:'v1',title:'Wymiana oleju',dueDate:null,dueMileage:null,completed:false,notificationId:null,...patch});
const scan=(id,patch={})=>({id,vehicleId:'v1',timestamp:now-10000,source:'obd',adapterName:'PRIVATE-ADAPTER',ecu:{protocol:6,responseId:'7E8'},readStatuses:['stored'],codes:[{code:'P0301',status:'stored'},{code:'P0301',status:'pending'}],parameters:{rpm:null,coolantC:null,loadPercent:null,voltageV:null},supportedPids:[],...patch});

test('notice center includes reached and near deadlines while excluding completed and distant reminders',()=>{
 const data=garage();data.reminders=[reminder('overdue',{dueDate:'2026-11-20'}),reminder('week',{dueDate:'2026-12-06'}),reminder('late',{dueDate:'2026-12-07'}),reminder('km',{dueMileage:10500}),reminder('far',{dueMileage:10501}),reminder('done',{dueDate:'2026-11-20',completed:true})];
 const notices=buildUserNotices(data,now);assert.deepEqual(new Set(notices.map(n=>n.targetId)),new Set(['overdue','week','km']));assert.equal(notices[0].severity,'due');assert.ok(notices.find(n=>n.targetId==='km').body.includes('500 km'));
});

test('notices cover each vehicle without treating mileage as a live OBD measurement',()=>{
 const data=garage();data.vehicles.push({...data.vehicles[0],id:'v2',model:'Yaris',mileage:20000});data.reminders=[reminder('second',{vehicleId:'v2',dueMileage:19999})];
 const n=buildUserNotices(data,now)[0];assert.equal(n.vehicleId,'v2');assert.ok(n.body.includes('Yaris'));assert.ok(n.body.includes('garażu'));assert.equal(n.route,'/maintenance');
});

test('only the latest nonfuture scan with codes becomes a diagnostic notice and imports stay labeled',()=>{
 const data=garage();data.diagnostics=[scan('old'),scan('latest',{timestamp:now-1000,source:'import'}),scan('future',{timestamp:now+1000})];
 const notices=buildUserNotices(data,now);assert.equal(notices.length,1);assert.equal(notices[0].targetId,'latest');assert.ok(notices[0].body.includes('Import'));assert.ok(notices[0].body.includes('różnych kodów: 1'));
 data.diagnostics.push(scan('clear',{timestamp:now,codes:[]}));assert.equal(buildUserNotices(data,now).length,0);
});

test('diagnostic widget distinguishes missing from zero, discloses source, partial scope and actual scan timestamp',()=>{
 const data=garage();assert.ok(buildHomeWidgetPayload(data,now).diagnostic.value.includes('Brak'));
 data.diagnostics=[scan('zero',{codes:[],source:'import'})];const payload=buildHomeWidgetPayload(data,now);
 assert.ok(payload.diagnostic.value.includes('Kody DTC: 0'));assert.ok(payload.diagnostic.detail.includes('1/3'));assert.ok(payload.diagnostic.detail.includes('7E8'));assert.ok(payload.diagnostic.detail.includes('Import'));assert.ok(payload.diagnostic.stamp.includes(new Date(now-10000).toISOString()));
});

test('widget data uses only the active car and projects away garage secrets and extra fields',()=>{
 const data=garage();data.vehicles[0].vin='PRIVATE-VIN';data.vehicles[0].photos=[{base64:'PRIVATE-PHOTO'}];data.diagnostics=[scan('own',{secret:'PRIVATE-NOTE'}),scan('other',{vehicleId:'v2',timestamp:now-100})];data.trips=[{latitude:52.123456,longitude:21.987654}];
 const raw=JSON.stringify(buildHomeWidgetPayload(data,now));for(const secret of ['PRIVATE-VIN','PRIVATE-PLATE','PRIVATE-PHOTO','PRIVATE-ADAPTER','PRIVATE-NOTE','52.123456','21.987654','latitude','longitude','vehicleId'])assert.ok(!raw.includes(secret),secret);
 const empty=buildHomeWidgetPayload({...data,activeVehicleId:null},now);assert.deepEqual(empty,emptyHomeWidgetPayload());assert.ok(!JSON.stringify(empty).includes('Corolla'));
});

test('next service widget prioritizes reached thresholds then dated reminders and excludes completed entries',()=>{
 const data=garage();data.reminders=[reminder('later',{title:'Późniejszy',dueDate:'2026-12-20'}),reminder('next',{title:'Najbliższy',dueDate:'2026-12-01'}),reminder('km',{title:'Próg przebiegu',dueMileage:9999})];
 let p=buildHomeWidgetPayload(data,now).service;assert.equal(p.value,'Próg przebiegu');assert.ok(p.heading.includes('osiągnięty'));assert.ok(p.detail.includes('9999'));
 data.reminders[2].completed=true;p=buildHomeWidgetPayload(data,now).service;assert.equal(p.value,'Najbliższy');assert.ok(p.detail.includes('2026-12-01'));
});

test('no open reminder is disclosed as missing schedule data rather than proof of no service need',()=>{
 const p=buildHomeWidgetPayload(garage(),now).service;assert.ok(p.value.includes('Brak otwartych'));assert.ok(p.detail.includes('Nie potwierdza'));
});

test('preferences have explicit opt-in and reject malformed data without silently resetting it',()=>{
 assert.deepEqual(parseSignalPreferences(null),{version:1,readIds:[],widgetsEnabled:false});
 assert.deepEqual(parseSignalPreferences(JSON.stringify({version:1,readIds:['reminder:r'],widgetsEnabled:true})),{version:1,readIds:['reminder:r'],widgetsEnabled:true});
 for(const v of ['bad','null','{}',JSON.stringify({version:2,readIds:[],widgetsEnabled:false}),JSON.stringify({version:1,readIds:[12],widgetsEnabled:true}),JSON.stringify({version:1,readIds:['x','x'],widgetsEnabled:true}),JSON.stringify({version:1,readIds:[],widgetsEnabled:'yes'})])assert.throws(()=>parseSignalPreferences(v));
});

test('read acknowledgements are bounded to current notices without completing or removing reminders',()=>{
 assert.deepEqual(nextReadIds(['gone','old'],['old','new'],['new']),['new','old']);assert.deepEqual(nextReadIds([],['a','b'],['b','foreign']),['b']);
 const data=garage();data.reminders=[reminder('r',{dueDate:'2026-11-29'})];const before=structuredClone(data);buildUserNotices(data,now);buildHomeWidgetPayload(data,now);assert.deepEqual(data,before);
});

test('date proximity follows calendar dates across a daylight saving transition',()=>{
 const dateNow=new Date(2026,2,28,12).getTime(),data=garage();data.reminders=[reminder('within',{dueDate:'2026-04-04'}),reminder('outside',{dueDate:'2026-04-05'})];assert.deepEqual(buildUserNotices(data,dateNow).map(n=>n.targetId),['within']);
});

test('invalid clocks cannot label data as current',()=>{for(const clock of [NaN,-1,Infinity]){assert.throws(()=>buildUserNotices(garage(),clock));assert.throws(()=>buildHomeWidgetPayload(garage(),clock));}});

test('rescheduling a reminder produces a new acknowledgement identity for its new deadline',()=>{
 const data=garage();data.reminders=[reminder('r',{dueDate:'2026-11-29'})];const old=buildUserNotices(data,now)[0].id;
 data.reminders[0].dueDate='2026-12-01';assert.notEqual(buildUserNotices(data,now)[0].id,old);
});

test('a near mileage-only deadline ranks ahead of a distant calendar appointment',()=>{
 const data=garage();data.reminders=[reminder('date',{title:'Za kilka lat',dueDate:'2030-01-01'}),reminder('km',{title:'Rozrząd',dueMileage:10001})];
 assert.equal(buildHomeWidgetPayload(data,now).service.value,'Rozrząd');
});
test('service freshness is a calculation date rather than an invented mileage measurement date',()=>{
 const p=buildHomeWidgetPayload(garage(),now).service;assert.ok(p.stamp.includes('Obliczono:'));assert.ok(!p.stamp.includes('Dane garażu:'));
});
