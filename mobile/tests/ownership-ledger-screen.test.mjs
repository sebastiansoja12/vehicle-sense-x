import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
import * as domain from '../src/domain.ts';
import * as expenses from '../src/expenses.ts';
const today='2026-11-29';
const jsx=(type,props,key)=>({type,props:props??{},key});
function render(data){
 const forms=[],app={data,busy:false,openForm:(...args)=>forms.push(args)},modules={react:{useState:initial=>[typeof initial==='function'?initial():initial,()=>{}]},'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:'Fragment'},'react-native':{View:'View',Text:'Text',Pressable:'Pressable',TextInput:'TextInput'},'expo-router':{router:{}},'./AppProvider':{useApp:()=>app},'./domain':{...domain,localDay:()=>today},'./expenses':expenses,'./OwnershipLedger':{OwnershipLedger:'OwnershipLedger'},'./ui':Object.fromEntries(['BackButton','Button','Page','Title','Section','Empty','Stat','Note','number','money','displayDate'].map(name=>[name,['number','money','displayDate'].includes(name)?String:name])),'./theme':{useTheme:()=>({styles:{},colors:{}})}};
 for(const name of ['VehicleProfile','MediaList','VinLookup','RecordActions','ReminderList','HomeScreen','AssistantScreen','obd/DiagnosticsScreen','HealthSettingsScreens','TripScreens'])modules['./'+name]={};
 const code=ts.transpileModule(readFileSync(new URL('../src/screens.tsx',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText,module={exports:{}};
 vm.runInNewContext(code,{module,exports:module.exports,require:name=>{assert.ok(name in modules,name);return modules[name];}});
 const nodes=[],visit=n=>{if(Array.isArray(n))n.forEach(visit);else if(n&&typeof n==='object'){nodes.push(n);visit(n.props?.children);visit(n.props?.action);}};visit(module.exports.ExpensesScreen());return{nodes,forms};
}
test('Fuel and expenses connects the selected car and month to the combined ledger while retaining both creation forms',()=>{
 const data=domain.addVehicle(domain.emptyData(),{make:'Toyota',model:'Corolla',year:'2020',engine:'1.8',mileage:'10000',plate:'PRIVATE',vin:''},'v1',today);
 const h=render(data),ledger=h.nodes.find(n=>n.type==='OwnershipLedger');assert.ok(ledger);assert.equal(ledger.props.vehicleId,'v1');assert.equal(ledger.props.data,data);assert.equal(ledger.props.month,'2026-11');assert.equal(ledger.props.today,today);assert.equal(ledger.key,undefined,'month changes must not remount the export owner');
 ledger.props.onAddExpense();h.nodes.find(n=>n.type==='Button'&&n.props.label==='Tankowanie').props.onPress();assert.deepEqual(h.forms,[['expense'],['fuel']]);
 assert.equal(render({...data,activeVehicleId:null}).nodes.some(n=>n.type==='OwnershipLedger'),false);
});
