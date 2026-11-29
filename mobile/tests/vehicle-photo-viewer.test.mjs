import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
const photos=[{id:'a',uri:'https://example.test/a.jpg',label:'Model A',caption:'Poglądowe A',credit:'Alice · CC BY-SA'},{id:'b',uri:'https://example.test/b.jpg',label:'Model B',caption:'Poglądowe B',credit:'Bob · CC BY'}];
function viewer(props={}){
 const code=ts.transpileModule(readFileSync(new URL('../src/VehiclePhotoViewer.tsx',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 const slots=[];let cursor=0;const choices=[],closed=[],effects=[];
 const equal=(a,b)=>a&&a.length===b.length&&a.every((value,i)=>Object.is(value,b[i]));
 const react={useMemo:(fn,deps)=>{const i=cursor++;if(!slots[i]||!equal(slots[i].deps,deps))slots[i]={deps,value:fn()};return slots[i].value;},useLayoutEffect:(fn,deps)=>{const i=cursor++;if(!slots[i]||!equal(slots[i].deps,deps)){const old=slots[i];effects.push(()=>{old?.cleanup?.();slots[i]={deps,cleanup:fn()};});}},useRef:initial=>{const i=cursor++;return slots[i]??(slots[i]={current:initial});},useState:initial=>{const i=cursor++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;return [slots[i],value=>{slots[i]=typeof value==='function'?value(slots[i]):value;}];}};
 const rn=Object.fromEntries(['Image','Modal','Pressable','ScrollView','Text','View'].map(name=>[name,name]));rn.Platform={OS:props.webSize||props.getSize?'web':'ios'};rn.Image=Object.assign(imageProps=>({type:'Image',props:imageProps}),{getSize:(uri,done)=>{if(props.getSize)props.getSize(uri,done);else if(props.webSize)done(props.webSize.width,props.webSize.height);}});rn.StyleSheet={create:value=>value};rn.useWindowDimensions=()=>({width:320,height:740});rn.Linking={openURL:async()=>{}};
 const jsx=(type,props)=>({type,props}),module={exports:{}};
 vm.runInNewContext(code,{module,exports:module.exports,require:name=>({'react':react,'react/jsx-runtime':{jsx,jsxs:jsx},'react-native':rn,'react-native-safe-area-context':{SafeAreaView:'SafeAreaView'}}[name]??{})});
 function render(){cursor=0;const root=module.exports.VehiclePhotoViewer({photos,initialId:'b',onClose:()=>closed.push(true),onChoose:id=>choices.push(id),reduced:false,...props});while(effects.length)effects.shift()();const nodes=[];function visit(value){if(!value||typeof value!=='object')return;if(Array.isArray(value)){value.forEach(visit);return;}if(typeof value.type==='function'){visit(value.type(value.props));return;}nodes.push(value);visit(value.props?.children);}visit(root);return nodes;}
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
test('photo detail zoom doubles the rendered image and resets when navigating to another model photograph',()=>{
 const ui=viewer();let nodes=ui.render();assert.equal(ui.button(nodes,'Powiększ zdjęcie 2×').props.disabled,true);
 nodes.find(n=>n.type==='Image').props.onLoad();nodes=ui.render();const original=nodes.find(n=>n.type==='Image').props.style;
 ui.button(nodes,'Powiększ zdjęcie 2×').props.onPress();nodes=ui.render();const zoomed=nodes.find(n=>n.type==='Image').props.style;
 assert.equal(zoomed.width,original.width*2);assert.equal(zoomed.height,original.height*2);assert.equal(ui.button(nodes,'Dopasuj całe zdjęcie').props.accessibilityState.selected,false);
 ui.button(nodes,'Poprzednie zdjęcie').props.onPress();nodes=ui.render();assert.equal(nodes.find(n=>n.type==='Image').props.style.width,original.width);assert.equal(ui.button(nodes,'Dopasuj całe zdjęcie').props.accessibilityState.selected,true);
});
test('retrying an unavailable photograph restores the complete frame instead of retaining a cropped zoom',()=>{
 const ui=viewer();let nodes=ui.render();nodes.find(n=>n.type==='Image').props.onLoad();nodes=ui.render();const width=nodes.find(n=>n.type==='Image').props.style.width;
 ui.button(nodes,'Powiększ zdjęcie 2×').props.onPress();nodes=ui.render();nodes.find(n=>n.type==='Image').props.onError();nodes=ui.render();ui.button(nodes,'Ponów wczytanie zdjęcia').props.onPress();nodes=ui.render();assert.equal(nodes.find(n=>n.type==='Image').props.style.width,width);assert.equal(ui.button(nodes,'Powiększ zdjęcie 2×').props.disabled,true);
});

test('zoom centers both pan axes after the viewport and image content are measured',()=>{
 const ui=viewer();let nodes=ui.render();nodes.find(n=>n.type==='Image').props.onLoad();nodes=ui.render();ui.button(nodes,'Powiększ zdjęcie 2×').props.onPress();nodes=ui.render();
 const horizontal=nodes.find(n=>n.type==='ScrollView'&&n.props.horizontal),vertical=nodes.find(n=>n.type==='ScrollView'&&n.props.nestedScrollEnabled&&!n.props.horizontal),moves=[];
 horizontal.props.ref.current={scrollTo:point=>moves.push({axis:'x',...point})};vertical.props.ref.current={scrollTo:point=>moves.push({axis:'y',...point})};
 horizontal.props.onLayout();vertical.props.onContentSizeChange();
 assert.equal(moves[0].axis,'x');assert.equal(moves[0].x,143);assert.equal(moves[0].animated,false);
 assert.equal(moves[1].axis,'y');assert.ok(Math.abs(moves[1].y-196.1)<.01);assert.equal(moves[1].animated,false);
});
test('wide model photos zoom using their real aspect ratio without allowing vertical panning into empty space',()=>{
 const ui=viewer();let nodes=ui.render();nodes.find(n=>n.type==='Image').props.onLoad({nativeEvent:{source:{width:1200,height:600}}});nodes=ui.render();ui.button(nodes,'Powiększ zdjęcie 2×').props.onPress();nodes=ui.render();
 const image=nodes.find(n=>n.type==='Image'),vertical=nodes.find(n=>n.type==='ScrollView'&&n.props.nestedScrollEnabled&&!n.props.horizontal);
 assert.equal(image.props.style.width,572);assert.equal(image.props.style.height,286);assert.ok(vertical.props.contentContainerStyle.height<=vertical.props.style.height);assert.notEqual(vertical.props.scrollEnabled,false);
});
test('browser image-load events provide the same photo proportions as native load events',()=>{
 const ui=viewer();let nodes=ui.render();nodes.find(n=>n.type==='Image').props.onLoad({nativeEvent:{target:{naturalWidth:1200,naturalHeight:600}}});nodes=ui.render();ui.button(nodes,'Powiększ zdjęcie 2×').props.onPress();nodes=ui.render();const image=nodes.find(n=>n.type==='Image');assert.equal(image.props.style.width,572);assert.equal(image.props.style.height,286);
});

test('web photos still obtain real dimensions when the asynchronous load event has no dimensions',()=>{
 const ui=viewer({webSize:{width:1200,height:600}});let nodes=ui.render();nodes.find(n=>n.type==='Image').props.onLoad({nativeEvent:{target:null}});nodes=ui.render();ui.button(nodes,'Powiększ zdjęcie 2×').props.onPress();nodes=ui.render();assert.equal(nodes.find(n=>n.type==='Image').props.style.height,286);
});

test('a late size response from the previous photo cannot change the current photo proportions',()=>{
 const pending=[],ui=viewer({getSize:(uri,done)=>pending.push({uri,done})});let nodes=ui.render();
 nodes.find(n=>n.type==='Image').props.onLoad({nativeEvent:{target:null}});
 ui.button(ui.render(),'Poprzednie zdjęcie').props.onPress();nodes=ui.render();
 nodes.find(n=>n.type==='Image').props.onLoad({nativeEvent:{target:null}});
 assert.equal(pending.length,2);pending[1].done(600,1200);
 nodes=ui.render();ui.button(nodes,'Powiększ zdjęcie 2×').props.onPress();nodes=ui.render();
 const expectedWidth=392.2;assert.ok(Math.abs(nodes.find(n=>n.type==='Image').props.style.width-expectedWidth)<.01);
 pending[0].done(1200,600);nodes=ui.render();
 assert.ok(Math.abs(nodes.find(n=>n.type==='Image').props.style.width-expectedWidth)<.01);
});

test('late load and error events from a replaced photo leave the current loaded choice available',()=>{
 const ui=viewer();let nodes=ui.render();const previous=nodes.find(n=>n.type==='Image').props;
 ui.button(nodes,'Poprzednie zdjęcie').props.onPress();nodes=ui.render();nodes.find(n=>n.type==='Image').props.onLoad();
 assert.equal(ui.button(ui.render(),'Użyj w kokpicie').props.disabled,false);
 previous.onLoad();nodes=ui.render();assert.equal(ui.button(nodes,'Użyj w kokpicie').props.disabled,false);
 previous.onError();nodes=ui.render();assert.equal(ui.button(nodes,'Użyj w kokpicie').props.disabled,false);
 ui.button(nodes,'Następne zdjęcie').props.onPress();nodes=ui.render();assert.equal(ui.button(nodes,'Ponów wczytanie zdjęcia'),undefined);assert.equal(nodes.find(n=>n.type==='Image').props.source.uri,photos[1].uri);
});

test('callbacks from a failed attempt cannot complete the retried image before it actually loads',()=>{
 const ui=viewer();let nodes=ui.render();const old=nodes.find(n=>n.type==='Image').props;
 old.onError();nodes=ui.render();ui.button(nodes,'Ponów wczytanie zdjęcia').props.onPress();nodes=ui.render();
 old.onLoad();assert.equal(ui.button(ui.render(),'Użyj w kokpicie').props.disabled,true);
 nodes.find(n=>n.type==='Image').props.onLoad();assert.equal(ui.button(ui.render(),'Użyj w kokpicie').props.disabled,false);
});
