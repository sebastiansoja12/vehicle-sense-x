import {useMemo,useRef,useState} from 'react';
import {View,Text,Pressable} from 'react-native';
import type {AppData} from './domain';
import {buildOwnershipLedger,costCategories,costCategoryLabels} from './ownership-ledger';
import type {CostFilter} from './ownership-ledger';
import {ownershipLedgerCsv,ownershipLedgerHtml} from './ownership-ledger-report';
import {shareTextFile,shareReport} from './file-export';
import {RecordActions} from './RecordActions';
import {Button,Empty,Section,Stat,number,money,displayDate} from './ui';
import {useTheme} from './theme';

export function OwnershipLedger({data,vehicleId,month,today,busy,onAddExpense}:{data:AppData;vehicleId:string;month:string;today:string;busy:boolean;onAddExpense:()=>void}){const {styles:s}=useTheme();
 const scope=vehicleId+':'+month;
 const [selection,setSelection]=useState({scope,category:'all' as CostFilter,limit:30,expanded:null as string|null});
 const {category,limit,expanded}=selection.scope===scope?selection:{category:'all' as CostFilter,limit:30,expanded:null};
 const [sharing,setSharing]=useState(false),[error,setError]=useState(''),exporting=useRef(false);
 const result=useMemo(()=>{try{return {ledger:buildOwnershipLedger(data,vehicleId,month,category,today),error:''};}catch(e){return {ledger:null,error:e instanceof Error?e.message:String(e)};}},[data,vehicleId,month,category,today]);
 const {ledger}=result,disabled=busy||sharing;
 function select(value:CostFilter){setSelection({scope,category:value,limit:30,expanded:null});setError('');}
 async function exportSelection(format:'csv'|'report'){
  if(exporting.current||busy||!ledger?.rows.length)return;
  exporting.current=true;setSharing(true);setError('');
  try{
   if(format==='csv')await shareTextFile(`vehiclesensex-koszty-${month}.csv`,ownershipLedgerCsv(ledger),'text/csv');
   else await shareReport(ownershipLedgerHtml(ledger));
  }catch(e){setError(e instanceof Error?e.message:String(e));}
  finally{exporting.current=false;setSharing(false);}
 }
 const filter=(value:CostFilter,label:string)=>{
  const c=ledger?.categories.find(c=>c.category===value);
  return <Pressable key={value} accessibilityRole="button" accessibilityLabel={value==='all'?'Wszystkie kategorie':`Kategoria: ${label}`} aria-pressed={category===value} accessibilityState={{selected:category===value,disabled}} disabled={disabled} onPress={()=>select(value)} style={[s.button,s.choiceButton,{flexBasis:160,paddingHorizontal:12},category!==value&&s.secondary,disabled&&s.disabled]}><Text style={[s.buttonText,category!==value&&s.secondaryText]}>{label}{c&&c.count>0?' · '+money(c.totalCents):''}</Text></Pressable>;
 };
 return <Section title="Historia kosztów" action={<Button label="Dodaj wydatek" secondary disabled={disabled} onPress={onAddExpense}/>}>
  <View style={[s.row,{flexWrap:'wrap',alignItems:'stretch',marginTop:16}]}>{filter('all','Wszystkie kategorie')}{costCategories.map(c=>filter(c,costCategoryLabels[c]))}</View>
  {ledger&&<>
   <View style={[s.stats,{marginTop:16}]}><Stat label="Suma wyboru" value={ledger.rows.length?money(ledger.totalCents):'—'}/><Stat label="Wpisy w wyborze" value={number(ledger.rows.length)}/></View>
   <Text style={s.fine}>Miesiąc: {month} · {ledger.rows.length} z {ledger.entriesInMonth} wpisów. Kwoty kategorii obejmują cały miesiąc; suma i eksport uwzględniają wybrany filtr.</Text>
   {ledger.futureDatedCount>0&&<Text accessibilityRole="alert" style={[s.muted,{marginTop:10}]}>Przyszłe daty: {ledger.futureDatedCount}. Kwoty pozostają w zapisanej sumie. Sprawdź daty i zegar urządzenia.</Text>}
   {ledger.rows.length===0?<Empty title="Brak zapisanych kosztów w wyborze" description="Brak wpisów nie oznacza braku wydatków. Dodaj tankowanie, serwis lub inny koszt albo wybierz inną kategorię."/>:ledger.rows.slice(0,limit).map(row=>{
    const note=(row.kind==='expense'?data.expenses.find(e=>e.id===row.id&&e.vehicleId===vehicleId)?.note:row.kind==='service'?data.service.find(e=>e.id===row.id&&e.vehicleId===vehicleId)?.note:null)??'';
    return <View key={row.id} style={s.listRow}>
     <Pressable accessibilityRole="button" accessibilityLabel={`Szczegóły kosztu ${row.title}`} accessibilityState={{expanded:expanded===row.id}} onPress={()=>setSelection({scope,category,limit,expanded:expanded===row.id?null:row.id})} style={{minHeight:50,gap:6}}>
      <Text style={s.fine}>{displayDate(row.date)} · {costCategoryLabels[row.category]}{row.futureDated?' · przyszła data':''}</Text>
      <View style={s.between}><Text style={[s.body,{flex:1,fontWeight:'600'}]}>{row.title}</Text><Text style={s.body}>{money(row.costCents)}</Text></View>
      {row.mileage!==null&&<Text style={s.fine}>{number(row.mileage)} km</Text>}
     </Pressable>
     {expanded===row.id&&<>
      {row.fuel&&<Text style={s.muted}>{number(row.fuel.volumeMl/1000,2)} l · {money(row.fuel.priceCents)} / l · {row.fuel.full?'Do pełna':'Częściowe tankowanie'}</Text>}
      {note!==''&&<Text style={s.muted}>{note}</Text>}
      <RecordActions kind={row.kind} id={row.id}/>
     </>}
    </View>;
   })}
   {limit<ledger.rows.length&&<View style={{marginTop:16}}><Button label="Pokaż kolejne koszty" secondary onPress={()=>setSelection({scope,category,limit:limit+30,expanded})}/></View>}
   <Text style={[s.fine,{marginTop:12}]}>Wyświetlono {Math.min(limit,ledger.rows.length)} z {ledger.rows.length} wpisów. Eksport obejmuje cały wybór.</Text>
  </>}
  <View style={{gap:12,marginTop:16}}>
   <Button label="Eksportuj koszty CSV" secondary disabled={disabled||!ledger?.rows.length} onPress={()=>exportSelection('csv')}/>
   <Button label="Raport kosztów PDF / HTML" secondary disabled={disabled||!ledger?.rows.length} onPress={()=>exportSelection('report')}/>
  </View>
  <Text style={[s.fine,{marginTop:12}]}>Zapisane kwoty paliwa, serwisu i wydatków; bez szacunków z tras. Eksport pomija VIN, rejestrację, notatki, faktury, zdjęcia i GPS. Nazwy i przebieg mogą ujawniać prywatne informacje. Aplikacja natywna tworzy PDF, przeglądarka HTML.</Text>
  {(error||result.error)!==''&&<Text accessibilityRole="alert" style={s.error}>{error||result.error}</Text>}
 </Section>;
}
