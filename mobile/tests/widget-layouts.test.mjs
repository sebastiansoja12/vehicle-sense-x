import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
for(const [name,kind,path] of [['Diagnostic','VehicleSenseXDiagnostic','diagnostics'],['Service','VehicleSenseXService','maintenance']])for(const platform of ['ios','android'])test(`${platform} ${name} widget renders supplied saved values with safe initial content`,()=>{
 const jsx=(type,props)=>({type,props:props??{}}),view={Text:'Text',VStack:'VStack',Column:'Column'},modifiers=Object.fromEntries(['containerBackground','font','foregroundStyle','lineLimit','widgetURL','background','fillMaxSize','paddingAll'].map(name=>[name,(...args)=>({name,args})]));
 const modules={'react/jsx-runtime':{jsx,jsxs:jsx},'@expo/ui/swift-ui':view,'@expo/ui/swift-ui/modifiers':modifiers,'@expo/ui/jetpack-compose':view,'@expo/ui/jetpack-compose/modifiers':modifiers,'expo-widgets':{createWidget:(name,layout,initial)=>({name,layout,initial})}};
 const code=ts.transpileModule(readFileSync(new URL(`../src/widgets/${name}Widget.${platform}.tsx`,import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText,module={exports:{}};
 vm.runInNewContext(code,{module,exports:module.exports,require:name=>{assert.ok(name in modules,'unexpected widget runtime import: '+name);return modules[name];}});
 const widget=module.exports.default;assert.equal(widget.name,kind);assert.equal(widget.initial.vehicle,'VehicleSenseX');assert.ok(widget.initial.heading.includes('wyłączone'));
 const props={vehicle:'Toyota Corolla',heading:'Zapis z ECU',value:'2 kodów',detail:'CAN 7E8 · statusy 2/3',stamp:'2026-11-29T09:00:00.000Z'},tree=widget.layout(props,{}),texts=[];
 function visit(n){if(Array.isArray(n))n.forEach(visit);else if(n&&typeof n==='object'){if(n.type==='Text')texts.push(n.props.children);visit(n.props?.children);}}visit(tree);
 assert.deepEqual(texts,Object.values(props).sort((a,b)=>{const order=['Zapis z ECU','Toyota Corolla','2 kodów','CAN 7E8 · statusy 2/3','2026-11-29T09:00:00.000Z'];return order.indexOf(a)-order.indexOf(b);}));
 if(platform==='ios'){assert.ok(tree.props.modifiers.some(m=>m.name==='containerBackground'));assert.ok(tree.props.modifiers.some(m=>m.name==='widgetURL'&&m.args[0]==='vehiclesensex:///'+path));}
});
