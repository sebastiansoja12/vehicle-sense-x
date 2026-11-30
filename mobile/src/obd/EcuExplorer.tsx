import {useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {useTheme} from '../theme';
import {Button,Note} from '../ui';
import {describeEcu,ecuScope} from './ecu-explorer';
import type {EcuCard} from './ecu-explorer';
import {EcuDiagram} from './EcuDiagram';
import {Snapshot} from './SnapshotView';
type Props={cards:EcuCard[];connected:boolean;busy:boolean;selectedEcu:string|null;onRead:(id:string)=>void;onScanAll:()=>void;onSaveAll:()=>void;unsavedCount:number};
export function EcuExplorer({cards,connected,busy,selectedEcu,onRead,onScanAll,onSaveAll,unsavedCount}:Props){
 const {styles:s,colors}=useTheme();const[chosen,setChosen]=useState<string|null>(null);
 const selected=cards.find(card=>ecuScope(card.ecu)===chosen)??cards.find(card=>card.snapshot)??cards[0];
 const discovered=cards.filter(card=>card.discovered),info=describeEcu(selected?.snapshot??null);
 if(!cards.length)return <Note>Po wykryciu sterowników CAN pojawią się tu ich osobne karty. W starszych protokołach bez adresowanego CAN korzystaj z raportu poniżej. Brak karty nie oznacza braku danego układu w samochodzie.</Note>;
 return <View style={{gap:16,marginTop:14}}>
  <Text style={s.muted}>Pokazujemy tylko adresy, które odpowiedziały na standardowe OBD2, oraz zapisane raporty. Dostęp do wszystkich modułów, w tym ABS, SRS i nadwozia, wymaga obsługi diagnostyki producenta.</Text>
  {connected&&discovered.length>0&&<><Button label={`Skanuj wykryte ECU (${discovered.length})`} disabled={busy} onPress={onScanAll}/><Text style={s.fine}>Odczyt kolejno z identyfikacją, bez VIN i kasowania. Może potrwać kilka minut na sterownik. Ukończone wyniki pozostają dostępne po przerwaniu.</Text></>}
  {unsavedCount>0&&<Button label={`Zapisz ukończone raporty ECU (${unsavedCount})`} secondary disabled={busy} onPress={onSaveAll}/>}
  <View style={{gap:10}}>{cards.map(card=>{const details=describeEcu(card.snapshot),active=selected===card;return <Pressable key={ecuScope(card.ecu)} accessibilityRole="button" accessibilityLabel={`Pokaż ECU ${card.ecu.responseId}`} accessibilityState={{selected:active}} onPress={()=>setChosen(ecuScope(card.ecu))} style={{minHeight:96,padding:16,gap:6,borderWidth:1,borderRadius:12,borderColor:active?colors.primary:colors.line,backgroundColor:active?colors.soft:colors.surface}}>
   <View style={[s.between,{flexWrap:'wrap'}]}><Text style={[s.sectionTitle,{flexShrink:1}]}>{details.acronym?`${details.acronym} · `:''}{details.title}</Text><Text style={[s.body,{fontFamily:'monospace'}]}>{card.ecu.responseId}</Text></View>
   <Text style={s.fine}>CAN · protokół {card.ecu.protocol} · {card.origin==='session'?'Ukończony odczyt sesji':card.origin==='history'?'Zapisany raport':'Odpowiedział przy wykrywaniu'}{card.snapshot?.source==='import'?' · Import':''}{connected&&card.discovered&&selectedEcu===card.ecu.responseId?' · wybrane źródło OBD':''}</Text>
   <Text style={s.muted}>{card.snapshot?`Kody DTC: ${card.snapshot.codes.length} · odczytane statusy: ${card.snapshot.readStatuses.length}/3 · ${new Date(card.snapshot.timestamp).toLocaleString('pl-PL')}`:'Raport nie został jeszcze odczytany.'}</Text>
  </Pressable>;})}</View>
  {selected&&<View style={{gap:14,paddingTop:12,borderTopWidth:1,borderColor:colors.line}}>
   <Text accessibilityRole="header" style={s.sectionTitle}>{info.title} · {selected.ecu.responseId}</Text>
   {info.reportedName&&<Text style={s.body}>Nazwa zgłoszona: {info.reportedName}</Text>}
   <Text style={s.fine}>{info.evidence}</Text>
   <EcuDiagram key={ecuScope(selected.ecu)} role={info.role} steps={info.steps}/>
   <Text style={s.body}>{info.description}</Text>
   {connected&&selected.discovered&&<Button label={`Odczytaj ECU ${selected.ecu.responseId} z identyfikacją`} secondary disabled={busy} onPress={()=>onRead(selected.ecu.responseId)}/>}
   {selected.snapshot?<><Text style={s.fine}>Raport tylko tego ECU. Przeglądanie kart nie zmienia źródła Live Data ani uprawnień kasowania. Brak kodów w odczytanych statusach nie stanowi oceny całego samochodu.</Text><Snapshot key={selected.snapshot.id} value={selected.snapshot}/></>:<Note>Odpowiedź na wykrywanie potwierdza obecność adresu OBD. Nazwa i dane wymagają osobnego odczytu.</Note>}
  </View>}
 </View>;
}
