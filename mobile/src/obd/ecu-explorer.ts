import type {CanEcu} from './can.ts';
import type {DiagnosticSnapshot} from './types.ts';
export type EcuRole='unknown'|'engine'|'powertrain'|'transmission'|'brakes'|'airbag'|'body'|'battery';
export type EcuCard={ecu:CanEcu;snapshot:DiagnosticSnapshot|null;origin:'session'|'history'|'discovery';discovered:boolean};
export const ecuScope=(ecu:CanEcu)=>`${ecu.protocol}:${ecu.responseId}`;
export function buildEcuInventory(vehicleId:string,discovered:CanEcu[],session:DiagnosticSnapshot[],saved:DiagnosticSnapshot[]):EcuCard[]{
 const cards=new Map<string,EcuCard>();
 for(const snapshot of [...saved].sort((a,b)=>a.timestamp-b.timestamp)){
  if(snapshot.vehicleId===vehicleId&&snapshot.ecu)cards.set(ecuScope(snapshot.ecu),{ecu:snapshot.ecu,snapshot,origin:'history',discovered:false});
 }
 for(const snapshot of [...session].sort((a,b)=>a.timestamp-b.timestamp)){
  if(snapshot.vehicleId===vehicleId&&snapshot.ecu)cards.set(ecuScope(snapshot.ecu),{ecu:snapshot.ecu,snapshot,origin:'session',discovered:false});
 }
 for(const ecu of discovered){const key=ecuScope(ecu),previous=cards.get(key);cards.set(key,previous?{...previous,discovered:true}:{ecu,snapshot:null,origin:'discovery',discovered:true});}
 return [...cards.values()].sort((a,b)=>a.ecu.protocol-b.ecu.protocol||a.ecu.responseId.localeCompare(b.ecu.responseId));
}
const roles:Record<EcuRole,{title:string;description:string;steps:[string,string,string]}>= {
 unknown:{title:'Sterownik elektroniczny',description:'ECU to komputer w samochodzie. Odbiera sygnały czujników, przetwarza je według swojego oprogramowania i steruje powiązanymi elementami. Sam adres CAN nie wskazuje, którym układem zarządza ten moduł.',steps:['Czujniki','Obliczenia ECU','Elementy wykonawcze']},
 engine:{title:'Sterownik silnika',description:'ECM zarządza pracą silnika na podstawie sygnałów czujników. Zależnie od konstrukcji steruje dawką paliwa, zapłonem i układami emisji. Kod błędu jest wskazówką do dalszych pomiarów, a nie potwierdzeniem uszkodzenia tego komputera.',steps:['Czujniki silnika','Sterownik ECM','Paliwo i praca silnika']},
 powertrain:{title:'Sterownik zespołu napędowego',description:'PCM koordynuje funkcje zespołu napędowego. Zależnie od pojazdu może łączyć sterowanie silnikiem i skrzynią biegów. Schemat pokazuje zasadę wymiany sygnałów, a nie budowę konkretnego samochodu.',steps:['Warunki jazdy','Sterownik PCM','Moment napędowy']},
 transmission:{title:'Sterownik skrzyni biegów',description:'TCM nadzoruje pracę skrzyni biegów. Korzysta z sygnałów prędkości i obciążenia, aby zarządzać zmianą przełożeń oraz elementami wykonawczymi. Zakres funkcji zależy od typu skrzyni i samochodu.',steps:['Prędkość i obciążenie','Sterownik TCM','Zmiana przełożeń']},
 brakes:{title:'Sterownik układu hamulcowego',description:'ABS nadzoruje prędkości kół i może modulować ciśnienie hamowania, aby ograniczać blokowanie kół. Funkcje stabilizacji zależą od wyposażenia. Ilustracja nie potwierdza sprawności hamulców ani wykonania testu ABS.',steps:['Czujniki kół','Sterownik ABS','Modulacja hamowania']},
 airbag:{title:'Sterownik systemu poduszek',description:'SRS analizuje sygnały systemu bezpieczeństwa biernego i w określonych warunkach steruje poduszkami oraz napinaczami pasów. Ilustracja objaśnia rolę modułu; aplikacja nie uruchamia elementów pirotechnicznych ani nie potwierdza ich sprawności.',steps:['Czujniki bezpieczeństwa','Sterownik SRS','Poduszki i pasy']},
 body:{title:'Sterownik nadwozia',description:'BCM koordynuje wybrane funkcje elektryczne nadwozia, na przykład oświetlenie, zamki lub wycieraczki. Dokładny podział zadań zależy od producenta i wyposażenia. Nie wszystkie te funkcje muszą należeć do tego modułu w danym samochodzie.',steps:['Przełączniki i czujniki','Sterownik BCM','Wyposażenie nadwozia']},
 battery:{title:'Sterownik zarządzania baterią',description:'BMS nadzoruje parametry baterii, takie jak napięcia i temperatury, oraz może współpracować z układem ładowania i zabezpieczeń. Zakres zależy od rodzaju baterii i pojazdu. Ilustracja nie jest pomiarem pojemności ani oceną zużycia baterii.',steps:['Pomiary baterii','Sterownik BMS','Ładowanie i ochrona']},
};
const acronyms:Record<string,EcuRole>={ECM:'engine',PCM:'powertrain',TCM:'transmission',ABS:'brakes',SRS:'airbag',BCM:'body',BMS:'battery'};
export function describeEcu(snapshot:DiagnosticSnapshot|null){
 const identity=snapshot?.extended?.identification;
 const name=identity?.status==='available'&&identity.ecuName.status==='available'?identity.ecuName.value:null;
 const role=name?acronyms[name.acronym.trim().toUpperCase()]??'unknown':'unknown';
 return {...roles[role],role,reportedName:name?.name??null,acronym:name?.acronym.trim()??null,
  evidence:`${snapshot?.source==='import'?'Import raportu · ':''}${name?'Nazwa zgłoszona w usłudze 09 0A; objaśnienie według skrótu ECU.':'Brak rozpoznanej nazwy. Sterownik nie zgłosił jej w tym odczycie lub identyfikacja nie została wykonana.'}`};
}
