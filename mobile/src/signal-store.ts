import {parseSignalPreferences,signalPreferencesKey} from './user-signals.ts';
import type {SignalPreferences} from './user-signals.ts';
type Storage={getItem:(key:string)=>Promise<string|null>;setItem:(key:string,value:string)=>Promise<void>};
export class SignalStore{
 private queue:Promise<unknown>=Promise.resolve();
 private storage:Storage;
 constructor(storage:Storage){this.storage=storage;}
 async load():Promise<SignalPreferences>{return parseSignalPreferences(await this.storage.getItem(signalPreferencesKey));}
 update(change:(prefs:SignalPreferences)=>SignalPreferences):Promise<SignalPreferences>{return this.write(async()=>change(await this.load()));}
 reset():Promise<SignalPreferences>{return this.write(async()=>parseSignalPreferences(null));}
 private write(change:()=>Promise<SignalPreferences>):Promise<SignalPreferences>{
  const next=this.queue.catch(()=>{}).then(async()=>{const prefs=parseSignalPreferences(JSON.stringify(await change()));await this.storage.setItem(signalPreferencesKey,JSON.stringify(prefs));return prefs;});
  this.queue=next;return next;
 }
}
