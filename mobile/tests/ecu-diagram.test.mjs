import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
function harness(){
 let cursor=0,focused=true,motionListener,appListener,resolveMotion,starts=0,stops=0;const slots=[],pending=[];
 const state=initial=>{const i=cursor++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;return[slots[i],value=>{slots[i]=typeof value==='function'?value(slots[i]):value;}];};
 const effect=(fn,deps)=>{const i=cursor++,prior=slots[i];if(!prior||deps.some((d,j)=>d!==prior.deps[j])){pending.push(()=>{prior?.cleanup?.();slots[i]={deps,cleanup:fn()};});}};
 const jsx=(type,props)=>({type,props:props??{}}),animation=()=>({start:()=>starts++,stop:()=>stops++});
 const Animated={View:'Animated.View',Value:class {stopAnimation(){stops++;}setValue(){}interpolate(){return 1;}},timing:()=>animation(),loop:()=>animation(),sequence:()=>animation()};
 const native={View:'View',Text:'Text',Animated,Easing:{inOut:x=>x,ease:'ease'},AccessibilityInfo:{isReduceMotionEnabled:()=>new Promise(resolve=>{resolveMotion=resolve;}),addEventListener:(_event,fn)=>{motionListener=fn;return{remove(){motionListener=null;}};}},AppState:{currentState:'active',addEventListener:(_event,fn)=>{appListener=fn;return{remove(){appListener=null;}};}}};
 const load=(path,modules)=>{const module={exports:{}};const code=ts.transpileModule(readFileSync(new URL(path,import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;vm.runInNewContext(code,{module,exports:module.exports,require:name=>{assert.ok(name in modules,name);return modules[name];}});return module.exports;};
 const component=load('../src/obd/EcuDiagram.tsx',{react:{useState:state,useEffect:effect},'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:'Fragment'},'react-native':native,'expo-router':{useIsFocused:()=>focused},'react-native-svg':{},'../theme':{useTheme:()=>({styles:{},colors:{}})},'../ui':{Button:'Button'}});
 const render=()=>{cursor=0;const nodes=[];const visit=n=>{if(Array.isArray(n))n.forEach(visit);else if(n&&typeof n==='object'){nodes.push(n);visit(n.props?.children);}};visit(component.EcuDiagram({role:'engine',steps:['Czujniki','ECU','Silnik']}));while(pending.length)pending.shift()();return nodes;};
 return {render,get starts(){return starts;},get stops(){return stops;},resolve:async value=>{resolveMotion(value);await Promise.resolve();},motion:value=>motionListener(value),background:()=>appListener('background'),foreground:()=>appListener('active'),blur:()=>{focused=false;},focus:()=>{focused=true;},unmount:()=>{for(const slot of slots)slot?.cleanup?.();},get listenersRemoved(){return motionListener===null&&appListener===null;}};
}
test('animation stays static until accessibility preference is known and pauses when hidden or backgrounded',async()=>{
 const h=harness();h.render();assert.equal(h.starts,0);await h.resolve(false);h.render();assert.equal(h.starts,1);
 const previous=h.stops;h.background();h.render();assert.ok(h.stops>previous);assert.equal(h.starts,1);
 h.foreground();h.render();assert.equal(h.starts,2);h.blur();h.render();assert.equal(h.starts,2);h.focus();h.render();assert.equal(h.starts,3);
 h.unmount();assert.equal(h.listenersRemoved,true);
});
test('motion preference events outrank a late initial query and prevent forced animation',async()=>{
 const h=harness();h.render();h.motion(true);await h.resolve(false);const nodes=h.render();assert.equal(h.starts,0);assert.equal(nodes.find(n=>n.type==='Button').props.disabled,true);
});
test('users can pause and resume the educational animation without any vehicle interface',async()=>{
 const h=harness();h.render();await h.resolve(false);h.render();const before=h.stops;
 h.render().find(n=>n.type==='Button').props.onPress();assert.equal(h.render().find(n=>n.type==='Button').props.label,'Wznów animację');assert.ok(h.stops>before);assert.equal(h.starts,1);
 h.render().find(n=>n.type==='Button').props.onPress();h.render();assert.equal(h.starts,2);
});
