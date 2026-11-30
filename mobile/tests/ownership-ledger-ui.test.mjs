import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
import * as model from '../src/ownership-ledger.ts';
import * as reports from '../src/ownership-ledger-report.ts';
import {emptyData,addVehicle} from '../src/domain.ts';
const today='2026-11-29';
const garage=()=>addVehicle(emptyData(),{make:'Toyota',model:'Corolla',year:'2020',engine:'1.8',mileage:'10000',plate:'PRIVATE',vin:''},'v1',today);
const expense=(id,patch={})=>({id,vehicleId:'v1',date:'2026-11-20',title:'Parking '+id,category:'parking',costCents:29,note:'PRIVATE-NOTE',...patch});
function harness(data,options={}){
 const slots=[],files=[],adds=[];let cursor=0;
 const state=initial=>{const i=cursor++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;return[slots[i],value=>{slots[i]=typeof value==='function'?value(slots[i]):value;}];};
 const jsx=(type,props)=>({type,props:props??{}});
 const modules={react:{useState:state,useMemo:fn=>fn(),useRef:initial=>state({current:initial})[0]},'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:'Fragment'},'react-native':{View:'View',Text:'Text',Pressable:'Pressable'},'./ownership-ledger':model,'./ownership-ledger-report':reports,'./RecordActions':{RecordActions:'RecordActions'},'./file-export':{shareTextFile:async(...args)=>{files.push(args);await options.share?.();},shareReport:async html=>{files.push(['report',html]);await options.share?.();}},'./ui':{Button:'Button',Empty:'Empty',Section:'Section',Stat:'Stat',number:(v,d)=>v.toFixed(d??0),money:v=>(v/100).toFixed(2)+' zł',displayDate:v=>v},'./theme':{useTheme:()=>({styles:{},colors:{}})}};
 const code=ts.transpileModule(readFileSync(new URL('../src/OwnershipLedger.tsx',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText,module={exports:{}};
 vm.runInNewContext(code,{Error,module,exports:module.exports,require:name=>{assert.ok(name in modules,name);return modules[name];}});
 let props={data,vehicleId:'v1',month:'2026-11',today,busy:false,onAddExpense:()=>adds.push(true)};
 const render=patch=>{props={...props,...patch};cursor=0;const tree=module.exports.OwnershipLedger(props),nodes=[];const visit=n=>{if(Array.isArray(n))n.forEach(visit);else if(n&&typeof n==='object'){nodes.push(n);visit(n.props?.children);visit(n.props?.action);}};visit(tree);return nodes;};
 const button=(label,nodes=render())=>{const n=nodes.find(n=>n.props.label===label||n.props.accessibilityLabel===label);assert.ok(n,label);return n.props;};
 return {render,button,files,adds};
}

test('cost history pages 30 records, exports the full selection and resets pagination on category changes',async()=>{
 const data=garage();data.expenses=Array.from({length:65},(_,i)=>expense('p'+i));
 const h=harness(data),rows=()=>h.render().filter(n=>n.props.accessibilityLabel?.startsWith('Szczegóły kosztu '));
 assert.equal(rows().length,30);await h.button('Eksportuj koszty CSV').onPress();assert.equal(h.files[0][1].split('\r\n').length,66);
 h.button('Pokaż kolejne koszty').onPress();assert.equal(rows().length,60);
 assert.equal(h.button('Kategoria: Serwis')['aria-pressed'],false);h.button('Kategoria: Serwis').onPress();assert.equal(rows().length,0);assert.equal(h.button('Kategoria: Serwis').accessibilityState.selected,true);assert.equal(h.button('Kategoria: Serwis')['aria-pressed'],true);
 h.button('Wszystkie kategorie').onPress();assert.equal(rows().length,30);
});

test('source actions retain service, fuel and expense kinds and notes stay in expanded details rather than exports',async()=>{
 const data=garage();data.expenses=[expense('e')];data.service=[{id:'s',vehicleId:'v1',date:'2026-11-20',mileage:10000,title:'Serwis',note:'SERVICE-NOTE',costCents:0}];data.fuel=[{id:'f',vehicleId:'v1',date:'2026-11-20',mileage:10000,volumeMl:10000,priceCents:600,costCents:6000,full:true}];
 const h=harness(data);
 for(const [title,id,kind] of [['Parking e','e','expense'],['Serwis','s','service'],['Tankowanie','f','fuel']]){
  h.button('Szczegóły kosztu '+title).onPress();const actions=h.render().filter(n=>n.type==='RecordActions');assert.equal(actions.length,1);assert.equal(actions[0].props.id,id);assert.equal(actions[0].props.kind,kind);
 }
 h.button('Dodaj wydatek').onPress();assert.equal(h.adds.length,1);
 await h.button('Raport kosztów PDF / HTML').onPress();assert.ok(!h.files[0][1].includes('SERVICE-NOTE'));assert.ok(!h.files[0][1].includes('PRIVATE-NOTE'));
});

test('invalid month input shows an accessible local error and cannot export; correcting it restores history',()=>{
 const data=garage();data.expenses=[expense('e')];const h=harness(data);
 const invalid=h.render({month:'2026-'});assert.ok(invalid.some(n=>n.props.accessibilityRole==='alert'));assert.equal(h.button('Eksportuj koszty CSV').disabled,true);
 const valid=h.render({month:'2026-11'});assert.ok(!valid.some(n=>n.props.accessibilityRole==='alert'));assert.equal(h.button('Eksportuj koszty CSV').disabled,false);
});

test('double taps share only once, disable all exports while sharing and show failures',async()=>{
 const data=garage();data.expenses=[expense('e')];let reject;
 const h=harness(data,{share:()=>new Promise((_,no)=>{reject=no;})}),press=h.button('Eksportuj koszty CSV').onPress;
 const first=press(),second=press();assert.equal(h.files.length,1);assert.equal(h.button('Raport kosztów PDF / HTML').disabled,true);
 reject(new Error('Brak udostępniania'));await first;await second;
 assert.ok(h.render().some(n=>n.props.accessibilityRole==='alert'&&n.props.children==='Brak udostępniania'));assert.equal(h.button('Eksportuj koszty CSV').disabled,false);
});

test('switching vehicle or choosing empty records never exports the previously selected car',async()=>{
 const data=garage();data.vehicles.push({...data.vehicles[0],id:'v2',model:'Inny'});data.expenses=[expense('a'),expense('b',{vehicleId:'v2'})];
 const h=harness(data);h.render({vehicleId:'v2'});await h.button('Eksportuj koszty CSV').onPress();assert.ok(h.files[0][1].includes('Parking b'));assert.ok(!h.files[0][1].includes('Parking a'));
 const empty=garage(),e=harness(empty);assert.equal(e.button('Eksportuj koszty CSV').disabled,true);assert.ok(e.render().some(n=>n.type==='Empty'));
});

test('a pending share retains its lock and failure across month and vehicle changes',async()=>{
 const data=garage();data.vehicles.push({...data.vehicles[0],id:'v2'});data.expenses=[expense('a'),expense('b',{date:'2026-10-20'}),expense('c',{vehicleId:'v2',date:'2026-10-20'})];
 let reject;const h=harness(data,{share:()=>new Promise((_,no)=>{reject=no;})});
 const first=h.button('Eksportuj koszty CSV').onPress();h.render({month:'2026-10',vehicleId:'v2'});
 assert.equal(h.button('Eksportuj koszty CSV').disabled,true);await h.button('Eksportuj koszty CSV').onPress();assert.equal(h.files.length,1);
 reject(new Error('Poprzedni eksport nieudany'));await first;
 assert.ok(h.render().some(n=>n.props.accessibilityRole==='alert'&&n.props.children==='Poprzedni eksport nieudany'));assert.equal(h.button('Eksportuj koszty CSV').disabled,false);
});
