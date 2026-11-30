import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
import {addVehicle,emptyData} from '../src/domain.ts';
import * as model from '../src/user-signals.ts';
import {SignalStore} from '../src/signal-store.ts';
const base=new Date(2026,10,29,12).getTime();
const scan=(id,timestamp,codes=[{code:'P0301',status:'stored'}])=>({id,vehicleId:'v1',timestamp,codes,readStatuses:['stored'],source:'obd',parameters:{rpm:null,coolantC:null,loadPercent:null,voltageV:null},supportedPids:[],adapterName:'ELM'});
function providerHarness(){
 let time=base,stored=addVehicle(emptyData(),{make:'Toyota',model:'Corolla',year:'2020',engine:'1.8',mileage:'10000',plate:'PRIVATE',vin:''},'v1','2026-11-29'),app;
 stored.diagnostics=[scan('old',base-500)];
 const Clock=class extends Date{static now(){return time;}};
 function component(file,extra){
  const slots=[],effects=[];let cursor=0;
  const equal=(a,b)=>a&&a.length===b.length&&a.every((v,i)=>Object.is(v,b[i]));
  const react={createContext:()=>({Provider:'Provider'}),useContext:()=>null,useState:initial=>{const i=cursor++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;return[slots[i],value=>{slots[i]=typeof value==='function'?value(slots[i]):value;}];},useRef:initial=>{const i=cursor++;return slots[i]??(slots[i]={current:initial});},useMemo:(fn,deps)=>{const i=cursor++;if(!slots[i]||!equal(slots[i].deps,deps))slots[i]={deps,value:fn()};return slots[i].value;},useEffect:(fn,deps)=>{const i=cursor++;if(!slots[i]||!equal(slots[i].deps,deps)){const old=slots[i];effects.push(()=>{old?.cleanup?.();slots[i]={deps,cleanup:fn()};});}}};react.useCallback=(fn,deps)=>react.useMemo(()=>fn,deps);
  const jsx=(type,props)=>({type,props:props??{}}),modules={react,'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:'Fragment'},'react-native':{ActivityIndicator:'ActivityIndicator',View:'View',Text:'Text',AppState:{addEventListener:()=>({remove(){}})}},'./ui':{Button:'Button'},'./theme':{useTheme:()=>({styles:{},colors:{}})},...extra};
  const code=ts.transpileModule(readFileSync(new URL('../src/'+file+'.tsx',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText,module={exports:{}};
  vm.runInNewContext(code,{Date:Clock,Error,Set,Promise,setInterval:()=>1,clearInterval:()=>{},module,exports:module.exports,require:name=>{assert.ok(name in modules,name);return modules[name];}});
  return ()=>{cursor=0;const tree=module.exports[file]({children:null});while(effects.length)effects.shift()();return tree.props.value;};
 }
 const appRender=component('AppProvider',{'./storage':{repository:{load:async()=>stored,update:async change=>(stored=change(stored))}},'./EntryForm':{EntryForm:'EntryForm'}});
 const signalRender=component('SignalProvider',{'./AppProvider':{useApp:()=>app},'./key-value':{keyValue:{getItem:async()=>null,setItem:async()=>{}}},'./signal-store':{SignalStore},'./user-signals':model});
 return {setTime:t=>{time=t;},async start(){appRender();await new Promise(resolve=>setImmediate(resolve));app=appRender();signalRender();await new Promise(resolve=>setImmediate(resolve));return signalRender();},async save(id,timestamp,codes){await app.commit(d=>({...d,diagnostics:[...d.diagnostics,scan(id,timestamp,codes)]}));app=appRender();return signalRender();}};
}
test('new diagnostic saves and clean scans refresh the inbox before the next minute tick',async()=>{
 const h=providerHarness();assert.equal((await h.start()).notices[0].targetId,'old');
 h.setTime(base+31000);assert.equal((await h.save('new',base+30000)).notices[0].targetId,'new');
 h.setTime(base+41000);assert.equal((await h.save('clear',base+40000,[])).notices.length,0);
});
test('a data save after a backwards clock correction uses the new observation time',async()=>{
 const h=providerHarness();await h.start();h.setTime(base-1000);
 assert.equal((await h.save('clear-after-clock-change',base-2000,[])).notices.length,0);
});
