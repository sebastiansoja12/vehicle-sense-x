import {useRef,useState} from 'react';
import {View,Text,Switch,Platform,Linking} from 'react-native';
import {router} from 'expo-router';
import {useApp} from './AppProvider';
import {useRecorder} from './TripRecorder';
import {useSignals} from './SignalProvider';
import {buildHomeWidgetPayload,emptyHomeWidgetPayload} from './user-signals';
import type {UserNotice} from './user-signals';
import {ValidationError} from './validation';
import {requestReminderPermission} from './notifications';
import {publishHomeWidgets} from './home-widgets';
import {Confirm} from './RecordActions';
import {BackButton,Button,Empty,Note,Page,Section,Title,Stat} from './ui';
import {useTheme} from './theme';

export function NotificationsScreen(){const {styles:s}=useTheme();
 const app=useApp(),recorder=useRecorder(),signals=useSignals();
 const [onlyUnread,setOnlyUnread]=useState(true),[limit,setLimit]=useState(30),[busy,setBusy]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState(''),[reset,setReset]=useState(false),operation=useRef(false);
 const disabled=busy||app.busy||signals.busy||!signals.ready,locked=disabled||signals.corrupt;
 const list=signals.notices.filter(n=>!onlyUnread||!signals.readIds.has(n.id));
 const widgetPayload=buildHomeWidgetPayload(app.data,signals.now);
 async function perform(action:()=>Promise<void>){if(operation.current)return;operation.current=true;setBusy(true);setError('');setMessage('');try{await action();}catch(e){setError(e instanceof Error?e.message:String(e));}finally{operation.current=false;setBusy(false);}}
 async function open(notice:UserNotice){
  if(app.data.activeVehicleId!==notice.vehicleId){
   if(recorder.draft)throw new Error('Najpierw zapisz lub odrzuć szkic GPS przed zmianą samochodu.');
   await app.commit(state=>{if(!state.vehicles.some(v=>v.id===notice.vehicleId))throw new ValidationError('Samochód nie jest już dostępny.');return {...state,activeVehicleId:notice.vehicleId};});
  }
  router.push(notice.route);void signals.markRead([notice.id]).catch(()=>{});
 }
 async function toggleDate(id:string){
  const reminder=app.data.reminders.find(r=>r.id===id);if(!reminder)return;
  if(reminder.notificationId===null){if(!reminder.dueDate)throw new Error('Ten termin nie ma zapisanej daty.');await requestReminderPermission(reminder.dueDate);}
  await app.commit(state=>({...state,reminders:state.reminders.map(r=>r.id===id?{...r,notificationId:reminder.notificationId===null?'vsx-reminder-'+id:null}:r)}));
 }
 return <Page><BackButton label="Start" onPress={()=>router.navigate('/')}/><Title title="Powiadomienia" subtitle="Terminy, zapisane odczyty i widgety"/>
  <View style={s.stats}><Stat label="Nieprzeczytane" value={signals.ready&&!signals.corrupt?String(signals.unreadCount):'—'}/><Stat label="W centrum" value={String(signals.notices.length)}/></View>
  <View style={{gap:12,marginTop:12}}><Button label={onlyUnread?'Pokaż wszystkie':'Pokaż nieprzeczytane'} secondary onPress={()=>{setOnlyUnread(!onlyUnread);setLimit(30);}}/><Button label="Oznacz wszystkie jako przeczytane" secondary disabled={locked||signals.unreadCount===0} onPress={()=>perform(()=>signals.markRead(signals.notices.map(n=>n.id)))}/></View>
  {list.length===0?<Empty title="Brak powiadomień w tym widoku" description="W centrum pojawią się bliskie lub osiągnięte terminy oraz kody z ostatnich zapisanych odczytów. Brak powiadomień nie potwierdza sprawności samochodu."/>:list.slice(0,limit).map(n=>{
   const reminder=n.kind==='maintenance'?app.data.reminders.find(r=>r.id===n.targetId):null,read=signals.readIds.has(n.id);
   return <Section key={n.id} title={n.title}>
    <Text style={[s.fine,{marginTop:12}]}>{n.severity==='due'?'Termin osiągnięty':n.severity==='upcoming'?'Termin zbliża się':'Zapis diagnostyczny'}{read?' · przeczytane':''}</Text><Text style={[s.body,{marginTop:10}]}>{n.body}</Text>
    <View style={{gap:10,marginTop:14}}><Button label="Otwórz dane źródłowe" secondary disabled={disabled} onPress={()=>perform(()=>open(n))}/>{!read&&<Button label="Oznacz jako przeczytane" secondary disabled={locked} onPress={()=>perform(()=>signals.markRead([n.id]))}/>} {reminder?.dueDate&&(reminder.notificationId!==null||new Date(reminder.dueDate+'T09:00:00').getTime()>signals.now)&&<Button label={reminder.notificationId?'Wyłącz powiadomienie o terminie':'Włącz powiadomienie o terminie'} secondary disabled={disabled} onPress={()=>perform(()=>toggleDate(reminder.id))}/>}</View>
   </Section>;
  })}
  {limit<list.length&&<View style={{marginTop:12}}><Button label="Pokaż kolejne powiadomienia" secondary onPress={()=>setLimit(n=>n+30)}/></View>}
  <Text style={s.fine}>Wyświetlono {Math.min(limit,list.length)} z {list.length} powiadomień.</Text>
  <Note>Centrum pokazuje terminy do 7 dni lub 500 km i wpisany przebieg garażu. Przeczytanie nie oznacza wykonania serwisu. Daty systemowe włączasz osobno, na godz. 9:00; przebiegu nie monitorujemy w tle. Kody dotyczą zapisu z podanej daty i odczytanych statusów.</Note>
  {Platform.OS!=='web'&&<View style={{marginTop:12}}><Button label="Ustawienia powiadomień w systemie" secondary onPress={()=>perform(()=>Linking.openSettings())}/></View>}
  <Section title="Widgety ekranu głównego">
   <View style={[s.between,{marginTop:16}]}><Text style={[s.body,{flex:1}]}>Udostępniaj zapisane dane widgetom</Text><Switch accessibilityLabel="Udostępniaj dane widgetom" value={signals.prefs.widgetsEnabled} disabled={locked||Platform.OS==='web'} onValueChange={value=>perform(()=>signals.setWidgetsEnabled(value))}/></View>
   <Text style={[s.muted,{marginTop:12}]}>Dwa widgety: ostatni zapis diagnostyki i najbliższy termin serwisu. Dodaj je z galerii widgetów telefonu. Nazwa auta, liczba kodów, tytuł terminu i przebieg będą widoczne poza aplikacją. Widgety nie odczytują OBD w tle.</Text>
   {Platform.OS==='web'&&<Text style={s.fine}>Widgety ekranu głównego działają w aplikacji Android i iOS.</Text>}
   <Text style={[s.fine,{marginTop:12}]}>Podgląd zapisanych danych w aplikacji</Text>
   {[widgetPayload.diagnostic,widgetPayload.service].map((w,i)=><View key={i} style={[s.vehicle,{marginTop:12,padding:16}]}><Text style={{color:'#a6c6c6',fontSize:11}}>{w.heading}</Text><Text style={{color:'#f0f4ef',fontSize:18,fontWeight:'600',marginTop:5}}>{w.vehicle}</Text><Text style={{color:'#e7b798',fontSize:16,marginTop:8}}>{w.value}</Text><Text style={{color:'#d2deda',fontSize:12,marginTop:6}}>{w.detail}</Text><Text style={{color:'#a6b6b7',fontSize:10,marginTop:8}}>{w.stamp}</Text></View>)}
   <View style={{marginTop:16}}><Button label="Odśwież widgety teraz" secondary disabled={locked||Platform.OS==='web'} onPress={()=>perform(async()=>{const supported=await publishHomeWidgets(signals.prefs.widgetsEnabled?widgetPayload:emptyHomeWidgetPayload());if(!supported)throw new Error('Widgety wymagają nowej natywnej kompilacji aplikacji.');setMessage('Dane przekazano systemowi. Moment wyświetlenia zależy od telefonu.');})}/></View>
   <Text style={[s.fine,{marginTop:12}]}>Dane odświeżają się po zmianach garażu i powrocie do aplikacji. Data diagnostyki oznacza czas zapisu. Serwis ma datę obliczenia; wiek wpisanego przebiegu nie jest znany. Nie udostępniamy VIN, rejestracji, zdjęć, notatek ani GPS. Po wyłączeniu przekazujemy pusty widok do systemu.</Text>
  </Section>
  {(signals.error||error)!==''&&<Text accessibilityRole="alert" style={s.error}>{error||signals.error}</Text>}{message!==''&&<Text accessibilityLiveRegion="polite" style={s.muted}>{message}</Text>}
  {signals.corrupt&&<View style={{marginTop:12}}><Button label="Zresetuj ustawienia powiadomień" secondary disabled={disabled} onPress={()=>setReset(true)}/></View>}
  {reset&&<Confirm title="Zresetować lokalne ustawienia?" description="Usuniemy potwierdzenia przeczytania i wyłączymy dane widgetów. Garaż i terminy pozostaną zapisane." busy={disabled} onConfirm={()=>perform(async()=>{await signals.reset();setReset(false);})} onCancel={()=>setReset(false)}/>}
 </Page>;
}
