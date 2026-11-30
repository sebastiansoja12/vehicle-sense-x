import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
import * as model from '../src/trip-journal.ts';
import * as reports from '../src/trip-journal-report.ts';
const source=()=>readFileSync(new URL('../src/TripJournal.tsx',import.meta.url),'utf8');
const start=new Date(2026,10,15,12).getTime();
const trip=(id,patch={})=>({id,vehicleId:'v1',startedAt:start,endedAt:start+600000,label:'Trasa '+id,source:'manual',points:[],manualDistanceM:10000,manualDurationS:600,fuelCostCents:null,...patch});
function harness(trips,options={}){
 const slots=[],files=[],details=[];let cursor=0;
 const jsx=(type,props,key)=>({type,props:props??{},key});
 const state=initial=>{const i=cursor++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;return[slots[i],value=>{slots[i]=typeof value==='function'?value(slots[i]):value;}];};
 const modules={react:{useState:state,useMemo:fn=>fn(),useRef:initial=>state({current:initial})[0]},'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:'Fragment'},'react-native':{Text:'Text',TextInput:'TextInput',View:'View',Pressable:'Pressable'},'./trip-journal':model,'./trip-journal-report':reports,'./domain':{localDay:()=> '2026-11-29'},'./file-export':{shareTextFile:async(...args)=>{files.push(args);if(options.share)await options.share();},shareReport:async html=>{files.push(['report',html]);if(options.share)await options.share();}},'./ui':{Section:'Section',Empty:'Empty',Stat:'Stat',Button:'Button',Note:'Note',number:(n,d)=>n.toFixed(d??0),money:n=>(n/100).toFixed(2)+' zł'},'./theme':{useTheme:()=>({styles:{},colors:{}})}};
 const compiled=ts.transpileModule(source(),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText,module={exports:{}};
 vm.runInNewContext(compiled,{Error,module,exports:module.exports,require:name=>{assert.ok(name in modules,name);return modules[name];}});
 let props={trips,vehicleId:'v1',vehicleName:'Volvo V60',renderDetails:t=>{details.push(t);return jsx('Details',{id:t.id});}};
 const render=patch=>{props={...props,...patch};cursor=0;const tree=module.exports.TripJournal(props);const nodes=[];const visit=n=>{if(Array.isArray(n))n.forEach(visit);else if(n&&typeof n==='object'){nodes.push(n);visit(n.props?.children);}};visit(tree);return nodes;};
 const button=(label,nodes=render())=>{const b=nodes.find(n=>n.props.label===label||n.props.accessibilityLabel===label);assert.ok(b,label);return b.props;};
 return {render,button,files,details};
}

test('journal filters by source and name, exposes selection state, and resets pagination when filters change',()=>{
 const h=harness([...Array.from({length:35},(_,i)=>trip(String(i))),trip('gps',{source:'gps',points:[],manualDistanceM:null,manualDurationS:null})]);
 assert.equal(h.render().filter(n=>n.props.accessibilityLabel?.startsWith('Szczegóły trasy ')).length,30);
 h.button('Pokaż kolejne przejazdy').onPress();assert.equal(h.render().filter(n=>n.props.accessibilityLabel?.startsWith('Szczegóły trasy ')).length,36);
 assert.equal(h.button('Tylko GPS')['aria-pressed'],false);h.button('Tylko GPS').onPress();assert.equal(h.button('Tylko GPS').accessibilityState.selected,true);assert.equal(h.button('Tylko GPS')['aria-pressed'],true);
 assert.equal(h.render().filter(n=>n.props.accessibilityLabel?.startsWith('Szczegóły trasy ')).length,1);
 h.button('Wszystkie źródła').onPress();assert.equal(h.render().filter(n=>n.props.accessibilityLabel?.startsWith('Szczegóły trasy ')).length,30);
 h.render().find(n=>n.type==='TextInput').props.onChangeText('Trasa 34');
 assert.equal(h.render().filter(n=>n.props.accessibilityLabel?.startsWith('Szczegóły trasy ')).length,1);
 h.button('Szczegóły trasy Trasa 34').onPress();assert.equal(h.render().find(n=>n.type==='Details').props.id,'34');
});

test('month navigation and all-history mode control the exact exported selection including non-visible pages',async()=>{
 const trips=[...Array.from({length:35},(_,i)=>trip('nov-'+i)),trip('oct',{startedAt:new Date(2026,9,1).getTime(),endedAt:new Date(2026,9,1,1).getTime()}),trip('foreign',{vehicleId:'v2'})];
 const h=harness(trips);
 await h.button('Eksportuj wybór CSV').onPress();assert.equal(h.files[0][1].split('\r\n').length,36);assert.ok(!h.files[0][1].includes('foreign'));
 h.button('Poprzedni miesiąc').onPress();await h.button('Eksportuj wybór CSV').onPress();assert.equal(h.files[1][1].split('\r\n').length,2);assert.ok(h.files[1][1].includes('Trasa oct'));
 h.button('Cała historia').onPress();await h.button('Raport wyboru PDF / HTML').onPress();assert.equal((h.files[2][1].match(/<tr>/g)||[]).length,37);
 assert.ok(h.files[2][1].includes('Volvo V60'));assert.ok(h.files[2][1].includes('Cała historia'));assert.ok(!h.files[2][1].includes('foreign'));
});

test('sharing has a synchronous double-tap guard, disables exports while pending and reports failure',async()=>{
 let reject;const h=harness([trip('one')],{share:()=>new Promise((_,no)=>{reject=no;})});
 const press=h.button('Eksportuj wybór CSV').onPress;
 const first=press();const second=press();assert.equal(h.files.length,1);
 assert.equal(h.button('Eksportuj wybór CSV').disabled,true);
 reject(new Error('Udostępnianie niedostępne'));await first;await second;
 assert.equal(h.button('Eksportuj wybór CSV').disabled,false);
 assert.ok(h.render().some(n=>n.props.accessibilityRole==='alert'&&n.props.children==='Udostępnianie niedostępne'));
});

test('empty or switched vehicle selections never export previous vehicle rows',async()=>{
 const h=harness([trip('first'),trip('second',{vehicleId:'v2'})]);
 h.render({vehicleId:'v2',vehicleName:'BMW'});await h.button('Eksportuj wybór CSV').onPress();
 assert.ok(h.files[0][1].includes('second'));assert.ok(!h.files[0][1].includes('first'));
 h.render({vehicleId:'missing'});assert.equal(h.button('Eksportuj wybór CSV').disabled,true);assert.equal(h.button('Raport wyboru PDF / HTML').disabled,true);
});

test('an unsupported fuel total shows a local error and leaves filters available to recover',()=>{
 const h=harness([trip('large',{fuelCostCents:Number.MAX_SAFE_INTEGER}),trip('extra',{fuelCostCents:1})]);
 assert.ok(h.render().some(n=>n.props.accessibilityRole==='alert'));
 assert.equal(h.button('Eksportuj wybór CSV').disabled,true);
 h.button('Tylko GPS').onPress();
 assert.ok(!h.render().some(n=>n.props.accessibilityRole==='alert'));
 h.button('Wszystkie źródła').onPress();assert.ok(h.render().some(n=>n.props.accessibilityRole==='alert'));
 h.render().find(n=>n.type==='TextInput').props.onChangeText('Trasa extra');
 assert.ok(!h.render().some(n=>n.props.accessibilityRole==='alert'));
 assert.equal(h.button('Eksportuj wybór CSV').disabled,false);
});
