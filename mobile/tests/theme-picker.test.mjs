import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
import {themePalettes} from '../src/theme-preferences.ts';
const compiled=ts.transpileModule(readFileSync(new URL('../src/ThemePicker.tsx',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
function render(mode='light',pending={}){
 const choices=[],jsx=(type,props)=>({type,props:props??{}}),module={exports:{}};
 const modules={'react/jsx-runtime':{jsx,jsxs:jsx},'react-native':{Pressable:'Pressable',Text:'Text',View:'View'},'@expo/vector-icons/Ionicons':{default:'Icon'},'./ui':{Section:'Section'},'./theme-preferences':{themePalettes},'./theme':{useTheme:()=>({mode,loading:false,saving:false,error:'',colors:themePalettes[mode],styles:{},setTheme:value=>choices.push(value),...pending})}};
 vm.runInNewContext(compiled,{module,exports:module.exports,require:name=>{assert.ok(name in modules,name);return modules[name];}});
 const nodes=[];function visit(n){if(Array.isArray(n))n.forEach(visit);else if(n&&typeof n==='object'){nodes.push(n);visit(n.props?.children);}}visit(module.exports.ThemePicker());return {choices,radios:nodes.filter(n=>n.props.accessibilityRole==='radio'),nodes};
}
test('theme picker exposes three choices and the selected state on native and web',()=>{for(const mode of ['light','dark','sport']){const {radios,choices}=render(mode);assert.equal(radios.length,3);radios.forEach((radio,index)=>{const selected=['light','dark','sport'][index]===mode;assert.equal(radio.props.accessibilityState.checked,selected);assert.equal(radio.props['aria-checked'],selected);radio.props.onPress();});assert.deepEqual(choices,['light','dark','sport']);}});
test('theme selection is disabled during restoration and saving; storage errors remain visible',()=>{for(const state of [{loading:true},{saving:true}]){const {radios}=render('dark',state);assert.ok(radios.every(n=>n.props.disabled&&n.props.accessibilityState.disabled));}const {nodes}=render('sport',{error:'Nie udało się zapisać motywu.'});assert.ok(nodes.some(n=>n.props.accessibilityRole==='alert'&&n.props.children==='Nie udało się zapisać motywu.'));});
