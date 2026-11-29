import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
const compiled=ts.transpileModule(readFileSync(new URL('../src/wheel-animation.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
function harness(){
 const pending=[],timings=[],starts=[],sets=[];let stopped=0;
 const value={stopAnimation:callback=>{if(callback)pending.push(callback);},setValue:value=>sets.push(value)};
 const Animated={timing:(_value,config)=>{const result={config,start:callback=>starts.push(callback),stop:()=>{stopped++;}};timings.push(result);return result;},loop:animation=>({start:()=>starts.push('loop'),stop:()=>animation.stop()})};
 const module={exports:{}};vm.runInNewContext(compiled,{module,exports:module.exports,require:name=>name==='react-native'?{Animated,Easing:{linear:'linear'}}:{}});
 return {run:duration=>module.exports.animateCarWheels(value,duration),pending,timings,starts,sets,get stopped(){return stopped;}};
}
test('a speed change resumes from the current wheel angle before starting complete turns',()=>{
 const ui=harness(),stop=ui.run(1000);ui.pending[0](.375);
 assert.equal(ui.sets[0],.375);assert.equal(ui.timings[0].config.duration,625);assert.equal(ui.timings[0].config.useNativeDriver,true);
 ui.starts[0]({finished:true});assert.equal(ui.timings[1].config.duration,1000);assert.equal(ui.starts[1],'loop');stop();assert.equal(ui.stopped,1);
});
test('a delayed native value callback cannot restart motion after cleanup',()=>{
 const ui=harness(),stop=ui.run(1000);stop();ui.pending[0](.7);assert.equal(ui.timings.length,0);
});
test('stopping or hiding the visualization preserves the last wheel angle without starting a timer',()=>{
 const ui=harness(),stop=ui.run(null);ui.pending[0](.4);assert.equal(ui.timings.length,0);assert.equal(ui.sets.length,0);stop();
});
