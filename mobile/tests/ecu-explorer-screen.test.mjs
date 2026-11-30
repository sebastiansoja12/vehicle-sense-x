import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
import * as model from '../src/obd/ecu-explorer.ts';
const e1={protocol:6,responseId:'7E8'},e2={protocol:6,responseId:'7E9'};
const snapshot={id:'a',vehicleId:'car',source:'obd',timestamp:100,ecu:e1,codes:[{code:'P0133',status:'stored'}],readStatuses:['stored'],supportedPids:[12],parameters:{rpm:800,coolantC:null,loadPercent:null,voltageV:12}};
function harness(){
 let cursor=0;const slots=[],reads=[],saved=[],scans=[];
 const state=initial=>{const i=cursor++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;return[slots[i],v=>{slots[i]=typeof v==='function'?v(slots[i]):v;}];};
 const jsx=(type,props)=>({type,props:props??{}});
 const modules={react:{useState:state},'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:'Fragment'},'react-native':{View:'View',Text:'Text',Pressable:'Pressable',StyleSheet:{create:v=>v}},'../theme':{useTheme:()=>({styles:{},colors:{}})},'../ui':{Button:'Button',Note:'Note'},'./ecu-explorer':model,'./EcuDiagram':{EcuDiagram:'EcuDiagram'},'./SnapshotView':{Snapshot:'Snapshot'}};
 const code=ts.transpileModule(readFileSync(new URL('../src/obd/EcuExplorer.tsx',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText,module={exports:{}};
 vm.runInNewContext(code,{module,exports:module.exports,require:name=>{assert.ok(name in modules,name);return modules[name];}});
 const props={cards:model.buildEcuInventory('car',[e1,e2],[snapshot],[]),connected:true,busy:false,selectedEcu:'7E8',onRead:id=>reads.push(id),onScanAll:()=>scans.push(true),onSaveAll:()=>saved.push(true),unsavedCount:1};
 function render(){cursor=0;const nodes=[];function visit(n){if(Array.isArray(n))n.forEach(visit);else if(n&&typeof n==='object'){nodes.push(n);visit(n.props?.children);}}visit(module.exports.EcuExplorer(props));return nodes;}
 const button=label=>{const n=render().find(n=>n.props.label===label);assert.ok(n,label);return n.props;};
 return {props,render,button,reads,saved,scans};
}
test('browsing cards changes explanations without sending any vehicle command or replacing the scoped report',()=>{
 const h=harness();assert.equal(h.render().find(n=>n.type==='Snapshot').props.value.id,'a');
 h.render().find(n=>n.props.accessibilityLabel==='Pokaż ECU 7E9').props.onPress();assert.equal(h.reads.length,0);assert.equal(h.render().some(n=>n.type==='Snapshot'),false);assert.equal(h.render().find(n=>n.type==='EcuDiagram').props.role,'unknown');
 h.button('Odczytaj ECU 7E9 z identyfikacją').onPress();assert.deepEqual(h.reads,['7E9']);
});
test('history-only scopes are viewable but cannot be queried as discovered connected modules',()=>{
 const h=harness();h.props.cards=model.buildEcuInventory('car',[],[],[snapshot]);
 assert.equal(h.render().some(n=>n.props.label==='Odczytaj ECU 7E8 z identyfikacją'),false);assert.equal(h.render().some(n=>n.type==='Snapshot'),true);
 h.props.connected=false;assert.equal(h.render().some(n=>n.props.label?.startsWith('Skanuj wykryte ECU')),false);
});
test('batch scan and saving completed reports require explicit actions and respect busy state',()=>{
 const h=harness();h.button('Skanuj wykryte ECU (2)').onPress();assert.equal(h.scans.length,1);h.button('Zapisz ukończone raporty ECU (1)').onPress();assert.equal(h.saved.length,1);
 h.props.busy=true;assert.equal(h.button('Skanuj wykryte ECU (2)').disabled,true);assert.equal(h.button('Zapisz ukończone raporty ECU (1)').disabled,true);
});
