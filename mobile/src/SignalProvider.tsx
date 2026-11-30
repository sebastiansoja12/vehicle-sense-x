import {createContext,useContext,useEffect,useMemo,useRef,useState} from 'react';
import type {PropsWithChildren} from 'react';
import {AppState} from 'react-native';
import {useApp} from './AppProvider';
import {keyValue} from './key-value';
import {SignalStore} from './signal-store';
import {buildUserNotices,nextReadIds,parseSignalPreferences} from './user-signals';
import type {SignalPreferences,UserNotice} from './user-signals';
const store=new SignalStore(keyValue);
type Signals={now:number;readIds:ReadonlySet<string>;prefs:SignalPreferences;notices:UserNotice[];unreadCount:number;ready:boolean;busy:boolean;corrupt:boolean;error:string;markRead:(ids:string[])=>Promise<void>;setWidgetsEnabled:(value:boolean)=>Promise<void>;reset:()=>Promise<void>};
const Context=createContext<Signals|null>(null);
export function SignalProvider({children}:PropsWithChildren){
 const {data,dataUpdatedAt}=useApp(),[prefs,setPrefs]=useState(()=>parseSignalPreferences(null)),[ready,setReady]=useState(false),[corrupt,setCorrupt]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[tick,setTick]=useState(()=>({data,now:Date.now()}));
 const writing=useRef(false);
 useEffect(()=>{let mounted=true;void store.load().then(value=>{if(mounted)setPrefs(value);},()=>{if(mounted){setCorrupt(true);setError('Nie można odczytać ustawień powiadomień. Oryginalny zapis zachowano; garaż pozostaje dostępny.');}}).finally(()=>{if(mounted)setReady(true);});return()=>{mounted=false;};},[]);
 useEffect(()=>{const timer=setInterval(()=>setTick({data,now:Date.now()}),60000),subscription=AppState.addEventListener('change',state=>{if(state==='active')setTick({data,now:Date.now()});});return()=>{clearInterval(timer);subscription.remove();};},[data]);
 const now=tick.data===data?tick.now:dataUpdatedAt;
 const readIds=useMemo(()=>new Set(prefs.readIds),[prefs.readIds]);
 const notices=useMemo(()=>buildUserNotices(data,now),[data,now]);
 async function save(change:()=>Promise<SignalPreferences>){
  if(writing.current)throw new Error('Trwa zapis ustawień powiadomień.');
  writing.current=true;setBusy(true);setError('');
  try{const next=await change();setPrefs(next);setCorrupt(false);}
  catch(e){setError(e instanceof Error?e.message:'Nie udało się zapisać ustawień powiadomień.');throw e;}
  finally{writing.current=false;setBusy(false);}
 }
 const value:Signals={now,readIds,prefs,notices,unreadCount:ready&&!corrupt?notices.filter(n=>!readIds.has(n.id)).length:0,ready,busy,corrupt,error,markRead:ids=>save(()=>store.update(p=>({...p,readIds:nextReadIds(p.readIds,notices.map(n=>n.id),ids)}))),setWidgetsEnabled:widgetsEnabled=>save(()=>store.update(p=>({...p,widgetsEnabled}))),reset:()=>save(()=>store.reset())};
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useSignals(){const value=useContext(Context);if(!value)throw new Error('Brak centrum powiadomień.');return value;}
