import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
import * as choice from '../src/vehicle-image-choice.ts';
const compiled=ts.transpileModule(readFileSync(new URL('../src/useVehicleImage.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
const car={id:'car',make:'BMW',model:'320i',year:2020};
const image={id:123,title:'BMW 320i.jpg',uri:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/BMW.jpg/960px-BMW.jpg',page:'https://commons.wikimedia.org/wiki/File:BMW_320i.jpg',author:'Jane Doe',license:'CC BY-SA 4.0'};
const flush=async()=>{for(let i=0;i<5;i++)await new Promise(resolve=>setImmediate(resolve));};
function harness(storage){
 const slots=[];let cursor=0,pending=[];const same=(a,b)=>a&&a.length===b.length&&a.every((v,i)=>Object.is(v,b[i]));
 const react={useState:initial=>{const i=cursor++;if(!(i in slots))slots[i]=initial;return [slots[i],value=>{slots[i]=typeof value==='function'?value(slots[i]):value;}];},useRef:initial=>{const i=cursor++;return slots[i]??(slots[i]={current:initial});},useMemo:(fn,deps)=>{const i=cursor++;if(!same(slots[i]?.deps,deps))slots[i]={deps,value:fn()};return slots[i].value;},useEffect:(fn,deps)=>{const i=cursor++;if(!same(slots[i]?.deps,deps)){slots[i]?.cleanup?.();slots[i]={deps};pending.push(()=>{slots[i].cleanup=fn();});}}};
 const modules={react,'./vehicle-image-choice':choice,'./key-value':{keyValue:storage}},module={exports:{}};
 vm.runInNewContext(compiled,{module,exports:module.exports,require:name=>modules[name]??{}});
 return {render(vehicle=car){cursor=0;const value=module.exports.useVehicleImage(vehicle);for(const effect of pending)effect();pending=[];return value;},unmount(){for(const slot of slots)slot?.cleanup?.();}};
}
test('remembered photographs restore after mounting, while a failed replacement keeps the displayed choice',async()=>{
 const values=new Map();const storage={getItem:async k=>values.get(k)??null,setItem:async(k,v)=>values.set(k,v),removeItem:async k=>values.delete(k)};
 await choice.saveVehicleImageChoice(car,image,storage);const hook=harness(storage);assert.equal(hook.render().loading,true);await flush();assert.deepEqual(hook.render().chosen,image);
 storage.setItem=async()=>{throw new Error('disk full');};await hook.render().choose({...image,id:456});assert.equal(hook.render().chosen.id,123);assert.match(hook.render().error,/zachowano/);
 hook.unmount();
});
test('a late restore for another model cannot replace the current vehicle image',async()=>{
 let resolveOld;const storage={getItem:()=>new Promise(resolve=>{resolveOld??=resolve;}),setItem:async()=>{},removeItem:async()=>{}};
 const hook=harness(storage);hook.render();await flush();const changed={...car,model:'330i'};assert.equal(hook.render(changed).chosen,null);
 resolveOld(JSON.stringify({version:1,identity:choice.vehicleImageIdentity(car),image}));await flush();assert.equal(hook.render(changed).chosen,null);assert.equal(hook.render(changed).loading,true);hook.unmount();
});
