import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
test('the system marker moves to the projected point and cancels its transition on cleanup',()=>{
 const code=ts.transpileModule(readFileSync(new URL('../src/car-marker-animation.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
 const module={exports:{}};let config,started=0,stopped=0;const sets=[];
 vm.runInNewContext(code,{module,exports:module.exports,require:()=>({Animated:{timing:(_value,value)=>{config=value;return {start:()=>started++,stop:()=>stopped++};}},Easing:{out:x=>x,cubic:'cubic'}})});
 const marker={stopAnimation:()=>stopped++,setValue:point=>sets.push(point)},point={x:220,y:80};
 const stop=module.exports.animateCarMarker(marker,point,false);assert.equal(started,1);assert.deepEqual(config.toValue,point);assert.equal(config.useNativeDriver,true);stop();assert.ok(stopped>=2);
 const before=started;module.exports.animateCarMarker(marker,{x:80,y:60},true)();assert.equal(started,before);assert.deepEqual(sets,[{x:80,y:60}]);
});
test('car appearance animates the complete scene and resolves immediately under reduced motion',()=>{
 const code=ts.transpileModule(readFileSync(new URL('../src/car-marker-animation.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
 const module={exports:{}};let config,started=0,stopped=0;const values=[];
 vm.runInNewContext(code,{module,exports:module.exports,require:()=>({Animated:{timing:(_value,value)=>{config=value;return {start:()=>started++,stop:()=>stopped++};}},Easing:{out:x=>x,cubic:'cubic'}})});
 const value={stopAnimation:()=>stopped++,setValue:v=>values.push(v)};
 const stop=module.exports.animateCarAppearance(value,false);assert.deepEqual(values,[0]);assert.equal(started,1);assert.equal(config.toValue,1);assert.equal(config.useNativeDriver,true);stop();assert.ok(stopped>=2);
 module.exports.animateCarAppearance(value,true)();assert.equal(started,1);assert.equal(values.at(-1),1);
});
