import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
const photos=[{id:'a',uri:'https://example.test/a.jpg',label:'Model A',caption:'Poglądowe A',credit:'Alice · CC BY-SA'},{id:'b',uri:'https://example.test/b.jpg',label:'Model B',caption:'Poglądowe B',credit:'Bob · CC BY'}];
function viewer(props={}){
 const code=ts.transpileModule(readFileSync(new URL('../src/VehiclePhotoViewer.tsx',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 const slots=[];let cursor=0;const choices=[],closed=[];
 const react={useState:initial=>{const i=cursor++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;return [slots[i],value=>{slots[i]=typeof value==='function'?value(slots[i]):value;}];}};
 const rn=Object.fromEntries(['Image','Modal','Pressable','ScrollView','Text','View'].map(name=>[name,name]));rn.StyleSheet={create:value=>value};rn.useWindowDimensions=()=>({width:320,height:740});rn.Linking={openURL:async()=>{}};
 const jsx=(type,props)=>({type,props}),module={exports:{}};
 vm.runInNewContext(code,{module,exports:module.exports,require:name=>({'react':react,'react/jsx-runtime':{jsx,jsxs:jsx},'react-native':rn,'react-native-safe-area-context':{SafeAreaView:'SafeAreaView'}}[name]??{})});
 function render(){cursor=0;const root=module.exports.VehiclePhotoViewer({photos,initialId:'b',onClose:()=>closed.push(true),onChoose:id=>choices.push(id),reduced:false,...props});const nodes=[];function visit(value){if(!value||typeof value!=='object')return;if(Array.isArray(value)){value.forEach(visit);return;}if(typeof value.type==='function'){visit(value.type(value.props));return;}nodes.push(value);visit(value.props?.children);}visit(root);return nodes;}
 return {render,choices,closed,button:(nodes,label)=>nodes.find(n=>n.type==='Pressable'&&n.props.accessibilityLabel===label)};
}
test('preview navigation does not save until the displayed, loaded photograph is explicitly chosen',()=>{
 const ui=viewer();let nodes=ui.render();assert.equal(nodes.find(n=>n.type==='Image').props.source.uri,photos[1].uri);assert.deepEqual(ui.choices,[]);
 nodes.find(n=>n.type==='Image').props.onLoad();nodes=ui.render();ui.button(nodes,'Użyj w kokpicie').props.onPress();assert.deepEqual(ui.choices,['b']);
 ui.button(nodes,'Poprzednie zdjęcie').props.onPress();nodes=ui.render();assert.equal(nodes.find(n=>n.type==='Image').props.source.uri,photos[0].uri);assert.equal(ui.button(nodes,'Użyj w kokpicie').props.disabled,true);assert.equal(ui.button(nodes,'Poprzednie zdjęcie').props.disabled,true);
 nodes.find(n=>n.type==='Modal').props.onRequestClose();assert.equal(ui.closed.length,1);assert.deepEqual(ui.choices,['b']);
});
test('a failed photo cannot be selected, can be retried, and keeps attribution visible',()=>{
 const ui=viewer();let nodes=ui.render();nodes.find(n=>n.type==='Image').props.onError();nodes=ui.render();assert.equal(ui.button(nodes,'Użyj w kokpicie').props.disabled,true);assert.ok(nodes.some(n=>n.props.children==='Bob · CC BY'));
 ui.button(nodes,'Ponów wczytanie zdjęcia').props.onPress();nodes=ui.render();assert.ok(nodes.some(n=>n.type==='Image'));nodes.find(n=>n.type==='Image').props.onLoad();nodes=ui.render();assert.equal(ui.button(nodes,'Użyj w kokpicie').props.disabled,false);
});
test('a current choice and an in-progress save cannot trigger another selection; reduced motion skips modal animation',()=>{
 for(const props of [{chosenId:'b'},{busy:true}]){const ui=viewer(props);let nodes=ui.render();nodes.find(n=>n.type==='Image').props.onLoad();nodes=ui.render();assert.ok(ui.button(nodes,props.busy?'Zapisywanie…':'Wybrano do kokpitu').props.disabled);}
 const ui=viewer({reduced:true,onChoose:undefined});const nodes=ui.render();assert.equal(nodes.find(n=>n.type==='Modal').props.animationType,'none');assert.equal(ui.button(nodes,'Użyj w kokpicie'),undefined);
});
