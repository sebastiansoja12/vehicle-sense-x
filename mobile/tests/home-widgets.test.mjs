import test from 'node:test';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {state} from './fixtures/home-widgets.mjs';
import {emptyHomeWidgetPayload} from '../src/user-signals.ts';
const nativeFixture=new URL('./fixtures/home-widgets.mjs',import.meta.url).href,viewFixture=new URL('./fixtures/home-widget-view.mjs',import.meta.url).href;
registerHooks({resolve(specifier,context,next){
 if(context.parentURL?.endsWith('/home-widgets.native.ts')){
  if(specifier==='expo')return{url:nativeFixture,shortCircuit:true};
  if(specifier.endsWith('/DiagnosticWidget'))return{url:viewFixture+'?kind=diagnostic',shortCircuit:true};
  if(specifier.endsWith('/ServiceWidget'))return{url:viewFixture+'?kind=service',shortCircuit:true};
 }
 return next(specifier,context);
}});
const {publishHomeWidgets}=await import('../src/home-widgets.native.ts');
test('old binaries with no widget module report unsupported instead of claiming successful publication',async()=>{
 state.available=false;state.updates=[];assert.equal(await publishHomeWidgets(emptyHomeWidgetPayload()),false);assert.equal(state.updates.length,0);
});
test('publication serializes both widget snapshots and clears old values after disabling or removing the vehicle',async()=>{
 state.available=true;state.updates=[];const a=emptyHomeWidgetPayload();a.diagnostic.vehicle='Toyota';a.service.vehicle='Toyota';
 await Promise.all([publishHomeWidgets(a),publishHomeWidgets(emptyHomeWidgetPayload())]);
 assert.deepEqual(state.updates.map(u=>u.kind),['diagnostic','service','diagnostic','service']);assert.equal(state.updates[0].props.vehicle,'Toyota');assert.equal(state.updates[2].props.vehicle,'VehicleSenseX');assert.equal(state.updates[3].props.vehicle,'VehicleSenseX');
});
test('native update failures reject and a later publication can recover',async()=>{
 state.failKind='diagnostic';await assert.rejects(publishHomeWidgets(emptyHomeWidgetPayload()),/native update failed/);state.failKind=null;assert.equal(await publishHomeWidgets(emptyHomeWidgetPayload()),true);
});

test('a failing diagnostic widget cannot prevent clearing the independent service widget',async()=>{
 state.available=true;state.updates=[];state.failKind='diagnostic';
 await assert.rejects(publishHomeWidgets(emptyHomeWidgetPayload()));state.failKind=null;
 assert.equal(state.updates.filter(u=>u.kind==='service').length,1);assert.equal(state.updates.find(u=>u.kind==='service').props.vehicle,'VehicleSenseX');
});
