import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
import * as quality from '../src/driving-quality.ts';
const trip=(patch={})=>({id:'t',vehicleId:'v1',startedAt:0,endedAt:5000,label:'Trasa',source:'gps',points:[],manualDistanceM:null,manualDurationS:null,fuelCostCents:null,...patch});
function render(trips){
 const jsx=(type,props)=>({type,props:props??{}}),modules={react:{useMemo:fn=>fn()},'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:'Fragment'},'react-native':{View:'View',Text:'Text'},'./driving-quality':quality,'./ui':{Section:'Section',Stat:'Stat',Empty:'Empty',number:(n,d)=>n.toFixed(d??0)},'./theme':{useTheme:()=>({styles:{},colors:{}})}};
 const compiled=ts.transpileModule(readFileSync(new URL('../src/DrivingQuality.tsx',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText,module={exports:{}};
 vm.runInNewContext(compiled,{Error,module,exports:module.exports,require:name=>{assert.ok(name in modules,name);return modules[name];}});
 const nodes=[];function visit(n){if(Array.isArray(n))n.forEach(visit);else if(n&&typeof n==='object'){nodes.push(n);visit(n.props?.children);}}visit(module.exports.DrivingQuality({trips,vehicleId:'v1'}));return nodes;
}
test('driving quality view preserves unknown and measured zero in speed and event summaries',()=>{
 const unknown=render([trip()]);assert.equal(unknown.find(n=>n.props.label==='Przyspieszenia GPS').props.value,'—');assert.equal(unknown.find(n=>n.props.label==='Średnia w poprawnych odcinkach').props.value,'—');
 const points=[0,5].map(s=>({latitude:0,longitude:0,timestamp:s*1000,accuracy:5,speedMps:0}));
 const zero=render([trip({points})]);assert.equal(zero.find(n=>n.props.label==='Przyspieszenia GPS').props.value,'0');assert.equal(zero.find(n=>n.props.label==='Średnia w poprawnych odcinkach').props.value,'0.0');assert.equal(zero.find(n=>n.props.label==='Czas z pomiarem prędkości').props.value,'100.0');
});
test('invalid input stays inside the quality section and manual-only history explains missing GPS evidence',()=>{
 assert.ok(render([trip({endedAt:-1})]).some(n=>n.props.accessibilityRole==='alert'));
 const manual=trip({source:'manual',manualDistanceM:1000,manualDurationS:60});
 assert.ok(render([manual]).some(n=>n.type==='Empty'));assert.ok(!render([manual]).some(n=>n.type==='Stat'));
});
