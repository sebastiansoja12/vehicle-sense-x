import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
function harness(){
 const slots=[];let cursor=0;const jsx=(type,props)=>({type,props:props??{}}),module={exports:{}};
 const useState=initial=>{const i=cursor++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;return [slots[i],v=>{slots[i]=typeof v==='function'?v(slots[i]):v;}];};
 const months=Array.from({length:12},(_,i)=>({month:`2026-${String(i+1).padStart(2,'0')}`,purchasedMl:0,costCents:0,fillCount:0}));
 const modules={react:{useState},'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:'Fragment'},'react-native':{Text:'Text',View:'View',Pressable:'Pressable'},'react-native-svg':{default:'Svg'},'./fuel-analytics':{fuelAnalytics:()=>({months,periods:[],openVolumeMl:0,issues:[],futureCount:0})},'./ui':{Button:'Button',Empty:'Empty',Note:'Note',Section:'Section',Stat:'Stat',number:String},'./theme':{useTheme:()=>({styles:{},colors:{}})},'./i18n.ts':{t:(s,args=[])=>s.replace(/\{(\d+)\}/g,(_,i)=>args[i])}};
 const compiled=ts.transpileModule(readFileSync(new URL('../src/FuelCharts.tsx',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 vm.runInNewContext(compiled,{module,exports:module.exports,require:name=>{assert.ok(name in modules,name);return modules[name];}});
 return ()=>{cursor=0;const nodes=[];function visit(n){if(Array.isArray(n))n.forEach(visit);else if(n&&typeof n==='object'){nodes.push(n);visit(n.props?.children);}}visit(module.exports.FuelCharts({data:{},vehicleId:'v',today:'2026-11-30'}));return nodes.filter(n=>n.props.accessibilityRole==='radio');};
}
test('fuel chart ranges expose the same current selection on native and web after switching',()=>{const render=harness();let radios=render();assert.equal(radios.length,2);assert.equal(radios[0].props['aria-checked'],true);assert.equal(radios[0].props.accessibilityState?.checked,true);assert.equal(radios[1].props.accessibilityState?.checked,false);radios[1].props.onPress();radios=render();assert.equal(radios[0].props.accessibilityState.checked,false);assert.equal(radios[1].props.accessibilityState.checked,true);assert.equal(radios[1].props['aria-checked'],true);});
