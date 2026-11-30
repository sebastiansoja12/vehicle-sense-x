import {useMemo,useRef,useState} from 'react';
import type {ReactNode} from 'react';
import {Text,TextInput,View,Pressable} from 'react-native';
import type {TripRecord} from './trips';
import {buildTripJournal,shiftTripMonth} from './trip-journal';
import type {TripJournalFilter} from './trip-journal';
import {tripJournalCsv,tripJournalHtml} from './trip-journal-report';
import {localDay} from './domain';
import {shareTextFile,shareReport} from './file-export';
import {Section,Empty,Stat,Button,number,money} from './ui';
import {useTheme} from './theme';

export function TripJournal({trips,vehicleId,vehicleName,renderDetails}:{trips:TripRecord[];vehicleId:string;vehicleName:string;renderDetails:(trip:TripRecord)=>ReactNode}){const {styles:s,colors}=useTheme();
 const [month,setMonth]=useState(()=>localDay().slice(0,7)),[allHistory,setAllHistory]=useState(false);
 const [source,setSource]=useState<TripJournalFilter['source']>('all'),[query,setQuery]=useState('');
 const [limit,setLimit]=useState(30),[expanded,setExpanded]=useState<string|null>(null);
 const [busy,setBusy]=useState(false),[error,setError]=useState('');
 const exporting=useRef(false);
 const selection=useMemo(()=>{
  const filter={month:allHistory?null:month,source,query};
  try{return {journal:buildTripJournal(trips,vehicleId,filter),error:''};}
  catch(e){return {journal:buildTripJournal([],vehicleId,filter),error:e instanceof Error?e.message:String(e)};}
 },[trips,vehicleId,allHistory,month,source,query]);
 const {journal}=selection,totals=journal.summary;
 const previous=shiftTripMonth(month,-1),next=shiftTripMonth(month,1);
 const originals=new Map(trips.filter(t=>t.vehicleId===vehicleId).map(t=>[t.id,t]));
 function reset(){setLimit(30);setExpanded(null);setError('');}
 async function exportSelection(format:'csv'|'report'){
  if(exporting.current||!journal.rows.length)return;
  exporting.current=true;setBusy(true);setError('');
  try{
   if(format==='csv')await shareTextFile(`vehiclesensex-trasy-${allHistory?'historia':month}.csv`,tripJournalCsv(journal),'text/csv');
   else await shareReport(tripJournalHtml(journal,vehicleName));
  }catch(e){setError(e instanceof Error?e.message:String(e));}
  finally{exporting.current=false;setBusy(false);}
 }
 const choice=(label:string,selected:boolean,onPress:()=>void)=><Pressable key={label} accessibilityRole="button" accessibilityLabel={label} aria-pressed={selected} accessibilityState={{selected,disabled:busy}} disabled={busy} onPress={onPress} style={[s.button,s.choiceButton,{paddingHorizontal:12},!selected&&s.secondary,busy&&s.disabled]}><Text style={[s.buttonText,!selected&&s.secondaryText]}>{label}</Text></Pressable>;
 return <Section title="Dziennik podróży">
  <View style={{gap:12,marginTop:16}}>
   <View style={[s.row,{flexWrap:'wrap',alignItems:'stretch'}]}>
    {choice('Wybrany miesiąc',!allHistory,()=>{setAllHistory(false);reset();})}
    {choice('Cała historia',allHistory,()=>{setAllHistory(true);reset();})}
   </View>
   {!allHistory&&<View style={[s.row,{flexWrap:'wrap',alignItems:'stretch'}]}>
    <Button label="Poprzedni miesiąc" secondary disabled={busy||previous===null} onPress={()=>{if(previous){setMonth(previous);reset();}}}/>
    <Text style={[s.body,{fontWeight:'600'}]}>{month}</Text>
    <Button label="Następny miesiąc" secondary disabled={busy||next===null} onPress={()=>{if(next){setMonth(next);reset();}}}/>
    <Button label="Bieżący miesiąc" secondary disabled={busy} onPress={()=>{setMonth(localDay().slice(0,7));reset();}}/>
   </View>}
   <View style={[s.row,{flexWrap:'wrap',alignItems:'stretch'}]}>{([['all','Wszystkie źródła'],['gps','Tylko GPS'],['manual','Wpisy ręczne']] as const).map(([value,label])=>choice(label,source===value,()=>{setSource(value);reset();}))}</View>
   <TextInput placeholderTextColor={colors.muted} accessibilityLabel="Szukaj trasy po nazwie" placeholder="Szukaj po nazwie trasy" style={s.input} value={query} editable={!busy} maxLength={200} onChangeText={value=>{setQuery(value);reset();}}/>
  </View>
  {!selection.error&&<><View style={[s.stats,{marginTop:18}]}>
   <Stat label="Przejazdy w wyborze" value={number(totals.count)}/>
   <Stat label="Zapisany dystans" value={totals.count===totals.unknownDistanceCount?'—':number(totals.distanceM/1000,1)} unit="km"/>
   <Stat label="Czas przejazdów" value={number(totals.durationS/60)} unit="min"/>
   <Stat label="Szac. paliwo · znane koszty" value={totals.fuelCostCents===null?'—':money(totals.fuelCostCents)}/>
  </View>
  <Text style={s.fine}>GPS: {totals.gpsCount} · wpisy ręczne: {totals.manualCount} · koszt znany: {totals.pricedCount}/{totals.count} · brak dystansu: {totals.unknownDistanceCount}</Text>
  <Text style={s.fine}>Sumy i eksport obejmują cały wybór. Koszt to szacunek paliwa zapisany przy przejeździe. Czas GPS obejmuje przerwy; dystans może być zaniżony przez luki w pomiarze.</Text>
  {journal.rows.length===0?<Empty title="Brak tras dla tych filtrów" description="Zmień miesiąc, wybierz całą historię lub wyczyść wyszukiwanie."/>:journal.rows.slice(0,limit).map(row=><View key={row.id} style={s.listRow}>
   <Pressable accessibilityRole="button" accessibilityLabel={`Szczegóły trasy ${row.label}`} accessibilityState={{expanded:expanded===row.id}} onPress={()=>setExpanded(expanded===row.id?null:row.id)} style={{gap:8,minHeight:50}}>
    <View style={s.between}><Text style={[s.body,{fontWeight:'600',flex:1}]}>{row.label}</Text><Text style={s.body}>{row.distanceM===null?'brak pomiaru':number(row.distanceM/1000,1)+' km'}</Text></View>
    <Text style={s.fine}>{new Date(row.startedAt).toLocaleDateString('pl-PL')} · {number(row.durationS/60)} min · {row.source==='manual'?'Wpis ręczny':'Pomiar GPS'} ›</Text>
   </Pressable>
   {expanded===row.id&&renderDetails(originals.get(row.id)!)}
  </View>)}</>}
  <View style={{gap:12,marginTop:18}}>
   {limit<journal.rows.length&&<Button label="Pokaż kolejne przejazdy" secondary onPress={()=>setLimit(n=>n+30)}/>}
   <Text style={s.fine}>Wyświetlono {Math.min(limit,journal.rows.length)} z {journal.rows.length} przejazdów.</Text>
   <Button label="Eksportuj wybór CSV" secondary disabled={busy||!journal.rows.length} onPress={()=>exportSelection('csv')}/>
   <Button label="Raport wyboru PDF / HTML" secondary disabled={busy||!journal.rows.length} onPress={()=>exportSelection('report')}/>
   <Text style={s.fine}>Zestawienia nie zawierają współrzędnych, VIN ani rejestracji. Nazwy tras mogą ujawniać prywatne informacje. Aplikacja natywna tworzy PDF, przeglądarka plik HTML.</Text>
  </View>
  {(error||selection.error)!==''&&<Text accessibilityRole="alert" style={s.error}>{error||selection.error}</Text>}
 </Section>;
}
