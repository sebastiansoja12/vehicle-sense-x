import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
import {emptyData,addVehicle} from '../src/domain.ts';
import * as signals from '../src/user-signals.ts';
const today='2026-11-29',now=new Date(2026,10,29,12).getTime();
const garage=()=>{const d=addVehicle(emptyData(),{make:'Toyota',model:'Corolla',year:'2020',engine:'1.8',mileage:'10000',plate:'PRIVATE',vin:''},'v1',today);d.reminders=[{id:'oil',vehicleId:'v1',title:'Olej',dueDate:'2026-12-01',dueMileage:null,completed:false,notificationId:null}];return d;};
function screen(options={}){
 let data=options.data??garage(),cursor=0;const slots=[],marks=[],routes=[],permissions=[],widgets=[],preferences={version:1,readIds:[],widgetsEnabled:false};
 const state=initial=>{const i=cursor++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;return[slots[i],value=>{slots[i]=typeof value==='function'?value(slots[i]):value;}];};
 const jsx=(type,props)=>({type,props:props??{}});
 const app={get data(){return data;},busy:false,commit:async change=>{data=change(data);}};
 const context={readIds:new Set(preferences.readIds),now:options.now??now,prefs:preferences,ready:true,busy:false,corrupt:false,error:'',notices:signals.buildUserNotices(data,now),unreadCount:1,markRead:async ids=>marks.push(ids),setWidgetsEnabled:async enabled=>{preferences.widgetsEnabled=enabled;widgets.push(enabled);},reset:async()=>{},...options.context};
 const modules={react:{useState:state,useRef:initial=>state({current:initial})[0]},'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:'Fragment'},'react-native':{View:'View',Text:'Text',Switch:'Switch',Platform:{OS:options.platform??'android'},Linking:{openSettings:async()=>{}}},'expo-router':{router:{push:path=>routes.push(path),navigate:path=>routes.push(path)}},'./AppProvider':{useApp:()=>app},'./TripRecorder':{useRecorder:()=>({draft:options.recording?{}:null})},'./SignalProvider':{useSignals:()=>context},'./user-signals':signals,'./domain':{localDay:()=>today},'./validation':{ValidationError:Error},'./notifications':{requestReminderPermission:async()=>permissions.push(true)},'./home-widgets':{publishHomeWidgets:async()=>true},'./RecordActions':{Confirm:'Confirm'},'./ui':Object.fromEntries(['BackButton','Button','Empty','Note','Page','Section','Title','Stat'].map(n=>[n,n])),'./theme':{useTheme:()=>({styles:{},colors:{}})}};
 const code=ts.transpileModule(readFileSync(new URL('../src/NotificationsScreen.tsx',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText,module={exports:{}};
 const Clock=class extends Date{static now(){return options.now??now;}};
 vm.runInNewContext(code,{Error,Date:Clock,module,exports:module.exports,require:name=>{assert.ok(name in modules,name);return modules[name];}});
 const render=()=>{cursor=0;const nodes=[];function visit(n){if(Array.isArray(n))n.forEach(visit);else if(n&&typeof n==='object'){nodes.push(n);visit(n.props?.children);visit(n.props?.action);}}visit(module.exports.NotificationsScreen());return nodes;};
 const button=label=>{const b=render().find(n=>n.props.label===label);assert.ok(b,label);return b.props;};
 return {render,button,marks,routes,permissions,widgets,preferences,context,get data(){return data;}};
}
test('reading a notice acknowledges it without completing maintenance or requesting OS permission',async()=>{
 const h=screen();await h.button('Oznacz jako przeczytane').onPress();assert.equal(h.marks.length,1);assert.equal(h.data.reminders[0].completed,false);assert.equal(h.permissions.length,0);assert.equal(h.routes.length,0);
});
test('date alerts require an explicit action and can be disabled without completing the reminder',async()=>{
 const h=screen();await h.button('Włącz powiadomienie o terminie').onPress();assert.equal(h.permissions.length,1);assert.equal(h.data.reminders[0].notificationId,'vsx-reminder-oil');
 await h.button('Wyłącz powiadomienie o terminie').onPress();assert.equal(h.data.reminders[0].notificationId,null);assert.equal(h.data.reminders[0].completed,false);
});
test('opening another vehicle notice respects the existing GPS draft lock',async()=>{
 const data=garage();data.vehicles.push({...data.vehicles[0],id:'v2'});data.reminders[0].vehicleId='v2';const h=screen({data,recording:true});
 await h.button('Otwórz dane źródłowe').onPress();assert.equal(h.data.activeVehicleId,'v1');assert.equal(h.routes.length,0);assert.ok(h.render().some(n=>n.props.accessibilityRole==='alert'));
});
test('widget data starts off, changes only by explicit preference and web explains native support',async()=>{
 const h=screen();const toggle=h.render().find(n=>n.type==='Switch');assert.equal(toggle.props.value,false);await toggle.props.onValueChange(true);assert.deepEqual(h.widgets,[true]);
 const web=screen({platform:'web'});assert.equal(web.render().find(n=>n.type==='Switch').props.disabled,true);
});
test('corrupt preference storage disables mutation and offers an explicit reset confirmation',()=>{
 const h=screen({context:{corrupt:true,error:'Uszkodzony zapis'}});assert.equal(h.render().find(n=>n.type==='Switch').props.disabled,true);h.button('Zresetuj ustawienia powiadomień').onPress();assert.ok(h.render().some(n=>n.type==='Confirm'));assert.ok(h.render().some(n=>n.props.accessibilityRole==='alert'));
});

test('large inboxes page visible notices while mark-all covers notices beyond the first page',async()=>{
 const data=garage();data.reminders=Array.from({length:70},(_,i)=>({...data.reminders[0],id:'r'+i}));const h=screen({data});
 assert.equal(h.render().filter(n=>n.type==='Section'&&n.props.title==='Olej').length,30);
 await h.button('Oznacz wszystkie jako przeczytane').onPress();assert.equal(h.marks[0].length,70);
 h.button('Pokaż kolejne powiadomienia').onPress();assert.equal(h.render().filter(n=>n.type==='Section'&&n.props.title==='Olej').length,60);
});

test('today date alerts are schedulable before 09:00 and existing alerts remain switchable after cutoff',async()=>{
 const data=garage();data.reminders[0].dueDate=today;
 const before=screen({data,now:new Date(2026,10,29,7).getTime()});await before.button('Włącz powiadomienie o terminie').onPress();assert.equal(before.permissions.length,1);
 const after=screen({data:before.data,now:new Date(2026,10,29,10).getTime()});await after.button('Wyłącz powiadomienie o terminie').onPress();assert.equal(after.data.reminders[0].notificationId,null);
});
