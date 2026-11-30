import test from 'node:test';
import assert from 'node:assert/strict';
import {createThemePreference,themePalettes,THEME_KEY} from '../src/theme-preferences.ts';
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b;});return {promise,resolve,reject};};
const storage=(initial=null)=>{let value=initial;return {getItem:async()=>value,setItem:async(key,next)=>{assert.equal(key,THEME_KEY);value=next;},value:()=>value};};
test('restores each saved theme and defaults safely for unknown or damaged preferences',async()=>{
 for(const [raw,expected] of [[null,'light'],['"dark"','dark'],['"sport"','sport'],['"future"','light'],['broken','light']]){const store=createThemePreference(storage(raw));await store.load();assert.equal(store.getSnapshot().mode,expected);assert.equal(store.getSnapshot().loading,false);}
});
test('persists the choice before applying it; failed saves preserve the current theme and allow retry',async()=>{
 const disk=storage('"dark"'),store=createThemePreference(disk);await store.load();let calls=0;const stop=store.subscribe(()=>calls++);const before=store.getSnapshot();assert.equal(store.getSnapshot(),before);await store.select('sport');assert.equal(disk.value(),'"sport"');assert.equal(store.getSnapshot().mode,'sport');assert.ok(calls>=2);stop();
 let fail=true;const failed=createThemePreference({...disk,setItem:async(key,value)=>{if(fail)throw Error('disk full');await disk.setItem(key,value);}});await failed.load();await failed.select('light');assert.equal(failed.getSnapshot().mode,'sport');assert.ok(failed.getSnapshot().error);assert.equal(failed.getSnapshot().saving,false);fail=false;await failed.select('dark');assert.equal(failed.getSnapshot().mode,'dark');assert.equal(failed.getSnapshot().error,'');
});
test('rejects overlapping saves and selection before hydration, without stale reads overwriting the chosen theme',async()=>{
 const read=deferred(),write=deferred();const store=createThemePreference({getItem:()=>read.promise,setItem:()=>write.promise});const loading=store.load();await store.select('sport');assert.equal(store.getSnapshot().mode,'light');read.resolve('"dark"');await loading;const save=store.select('sport');await store.select('light');assert.equal(store.getSnapshot().mode,'dark');assert.equal(store.getSnapshot().saving,true);write.resolve();await save;assert.equal(store.getSnapshot().mode,'sport');await store.load();assert.equal(store.getSnapshot().mode,'sport');
});
test('a failed preference read leaves the garage usable and permits a new saved choice',async()=>{const disk=storage(),store=createThemePreference({...disk,getItem:async()=>{throw Error('unavailable');}});await store.load();assert.equal(store.getSnapshot().loading,false);assert.ok(store.getSnapshot().error);await store.select('dark');assert.equal(store.getSnapshot().mode,'dark');assert.equal(store.getSnapshot().error,'');});
function luminance(hex){const c=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722;}
function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
test('all three palettes keep normal text, placeholders and filled buttons readable',()=>{assert.deepEqual(Object.keys(themePalettes),['light','dark','sport']);for(const [mode,p] of Object.entries(themePalettes)){for(const text of ['ink','muted','red','green'])for(const bg of ['paper','surface','soft'])assert.ok(contrast(p[text],p[bg])>=4.5,`${mode}: ${text}/${bg} ${contrast(p[text],p[bg])}`);assert.ok(contrast(p.onPrimary,p.primary)>=4.5,`${mode}: button`);}});
