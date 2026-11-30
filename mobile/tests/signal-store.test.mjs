import test from 'node:test';
import assert from 'node:assert/strict';
import {SignalStore} from '../src/signal-store.ts';
import {signalPreferencesKey} from '../src/user-signals.ts';
const storage=(initial=null)=>{const values=new Map(initial===null?[]:[[signalPreferencesKey,initial]]);return {values,getItem:async key=>values.get(key)??null,setItem:async(key,value)=>{values.set(key,value);}};};
test('new signal preferences default off and concurrent updates preserve read acknowledgements and widget choice',async()=>{
 const disk=storage(),store=new SignalStore(disk);assert.equal((await store.load()).widgetsEnabled,false);
 await Promise.all([store.update(p=>({...p,readIds:['a']})),store.update(p=>({...p,widgetsEnabled:true}))]);
 assert.deepEqual(await store.load(),{version:1,readIds:['a'],widgetsEnabled:true});assert.ok(disk.values.has(signalPreferencesKey));
});
test('corrupt preferences are retained until an explicit reset rather than overwritten by another setting change',async()=>{
 const disk=storage('broken original'),store=new SignalStore(disk);
 await assert.rejects(store.load());await assert.rejects(store.update(p=>({...p,widgetsEnabled:true})));assert.equal(disk.values.get(signalPreferencesKey),'broken original');
 assert.deepEqual(await store.reset(),{version:1,readIds:[],widgetsEnabled:false});
});
test('failed writes reject without reporting success or poisoning the next queued write',async()=>{
 const disk=storage(),base=disk.setItem;let fail=true;disk.setItem=async(...args)=>{if(fail){fail=false;throw new Error('disk full');}return base(...args);};const store=new SignalStore(disk);
 await assert.rejects(store.update(p=>({...p,widgetsEnabled:true})),/disk full/);assert.equal((await store.load()).widgetsEnabled,false);
 await store.update(p=>({...p,readIds:['b']}));assert.deepEqual((await store.load()).readIds,['b']);
});
