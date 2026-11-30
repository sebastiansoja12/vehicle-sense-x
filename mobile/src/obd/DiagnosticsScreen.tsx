import {DiagnosticCockpit} from '../DiagnosticCockpit';
import {useCallback,useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {View,Text,TextInput,Switch,Platform,AppState} from 'react-native';
import Constants from 'expo-constants';
import {keyValue as AsyncStorage} from '../key-value';
import {router,useFocusEffect,useIsFocused} from 'expo-router';
import {useApp} from '../AppProvider';
import type {Elm327Driver,DiagnosticProgress} from './driver';
import {Snapshot} from './SnapshotView';
import {LiveDataPanel} from './LiveDataPanel';
import {DiagnosticHistory,DiagnosticExports} from './DiagnosticHistory';
import type {DiagnosticExport} from './DiagnosticHistory';
import {appendLiveSample} from './live-history';
import {liveSessionJson,liveSessionReportHtml} from './live-report';
import type {LiveSessionExport} from './live-report';
import type {LiveHistorySample} from './live-history';
import {hasDiagnosticBackup} from './backup';
import {diagnosticReportHtml,diagnosticCsv,liveDataCsv} from '../reports';
import {startDiagnostics} from './session';
import {EcuSelectionRequired} from './can';
import {buildEcuInventory,ecuScope} from './ecu-explorer';
import {scanDiscoveredEcus} from './ecu-scan';
import {EcuExplorer} from './EcuExplorer';
import type {CanEcu} from './can';
import {ObdError} from './protocol';
import {applyVinObservation} from '../vin';
import type {VinObservation} from '../vin';
import {validateDiagnosticSnapshot} from './types';
import {validAutoProfile} from './ble-discovery';
import {automaticBleProfile,adapterDisplayName,detectWifiProfile} from './adapter-discovery';
import type {AdapterDevice} from './adapter-discovery';
import {validateWifiProfile} from './wifi-core';
import type {WifiProfile} from './wifi-core';
import type {BleProfile,BleTransport,DiagnosticSnapshot,LiveParameters,ScannedDevice,StopScan} from './types';
import {addDiagnostic} from '../features';
import {shareTextFile,pickBackupText,shareReport} from '../file-export';
import {Page,Title,Section,Note,Button,Empty} from '../ui';
import {Confirm} from '../RecordActions';
import {useTheme} from '../theme';
const blank:BleProfile={deviceId:'',adapterName:'ELM327 BLE',serviceUUID:'',writeUUID:'',notifyUUID:''};
export {Snapshot} from './SnapshotView';
export function DiagnosticsScreen({initialCockpit=false}:{initialCockpit?:boolean}={}){const app=useApp();const vehicleId=app.data.activeVehicleId;return vehicleId?<Diagnostics key={`${vehicleId}`} vehicleId={vehicleId} initialCockpit={initialCockpit}/>:<Page><Title title="Diagnostyka OBD2"/><Empty title="Najpierw wybierz samochód" description="Każdy odczyt zapisujemy dla konkretnego pojazdu." action={<Button label="Garaż" onPress={()=>router.navigate('/garage')}/>}/></Page>;}
function Diagnostics({vehicleId,initialCockpit}:{vehicleId:string;initialCockpit:boolean}){const {styles:s,colors}=useTheme();
 const[cockpitOpen,setCockpitOpen]=useState(initialCockpit);
 const app=useApp();const[settingsOpen,setSettingsOpen]=useState(true);const[advanced,setAdvanced]=useState(false);const[transportType,setTransportType]=useState<'ble'|'wifi'|'classic'>('ble');const[wifiHost,setWifiHost]=useState('');const[wifiPort,setWifiPort]=useState('');const[profile,setProfile]=useState<BleProfile>(blank),[devices,setDevices]=useState<AdapterDevice[]>([]),[busy,setBusy]=useState(false),[connected,setConnected]=useState(false),[scanning,setScanning]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState(''),[reading,setReading]=useState<DiagnosticSnapshot|null>(null),[backedUp,setBackedUp]=useState(false),[exportedPayload,setExportedPayload]=useState<string|null>(null),[confirmation,setConfirmation]=useState(false),[live,setLive]=useState(false);
 const[liveReading,setLiveReading]=useState<LiveParameters|null>(null);
 const[clearRequiresScan,setClearRequiresScan]=useState(false),[reportCurrent,setReportCurrent]=useState(false);
 const[liveHistory,setLiveHistory]=useState<LiveHistorySample[]>([]),[selectedPids,setSelectedPids]=useState<number[]>([12,5,4]),[interval,setIntervalSeconds]=useState(5);
 const[progress,setProgress]=useState<DiagnosticProgress|null>(null),[cancellable,setCancellable]=useState(false);
 const cancelled=useRef(false),clearing=useRef(false),resumeBreak=useRef(true);
 useLayoutEffect(()=>{resumeBreak.current=true;},[live,interval]);
 const history=useMemo(()=>app.data.diagnostics.filter(r=>r.vehicleId===vehicleId).sort((a,b)=>b.timestamp-a.timestamp),[app.data.diagnostics,vehicleId]);
 const[sessionReadings,setSessionReadings]=useState<DiagnosticSnapshot[]>([]);
 function acceptReading(next:DiagnosticSnapshot){if(next.ecu)setSessionReadings(previous=>[...previous.filter(scan=>!scan.ecu||ecuScope(scan.ecu)!==ecuScope(next.ecu!)),next]);setReportCurrent(true);setClearRequiresScan(false);setReading(next);setLiveReading(null);setSelectedPids(pids=>pids.filter(pid=>next.supportedPids.includes(pid)));setSelectedEcu(next.ecu?.responseId??null);setBackedUp(false);setExportedPayload(null);}

 const[ecus,setEcus]=useState<CanEcu[]>([]),[selectedEcu,setSelectedEcu]=useState<string|null>(null);
 const ecuCards=useMemo(()=>buildEcuInventory(vehicleId,ecus,sessionReadings,history),[vehicleId,ecus,sessionReadings,history]);
 const unsavedEcus=sessionReadings.filter(scan=>!history.some(saved=>saved.id===scan.id)).length;
 const[pendingVin,setPendingVin]=useState<{reading:VinObservation;expectedVin:string}|null>(null);
 const stopDisconnectWatch=useRef<(()=>void)|null>(null);
 const detection=useRef<AbortController|null>(null),returnToCockpit=useRef(false),preferencesTouched=useRef(false),wifiEdited=useRef(false),wifiHydration=useRef<Promise<WifiProfile|undefined>|null>(null);
 const driver=useRef<Elm327Driver|null>(null),transport=useRef<BleTransport|null>(null),stopScan=useRef<StopScan|null>(null),mounted=useRef(true),working=useRef(false),sequence=useRef(0),scanTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const focused=useIsFocused();const focusedRef=useRef(focused);useLayoutEffect(()=>{focusedRef.current=focused;},[focused]);
 const appRef=useRef(app);useLayoutEffect(()=>{appRef.current=app;},[app]);
 const invalidate=useCallback(()=>{detection.current?.abort();sequence.current++;stopDisconnectWatch.current?.();stopDisconnectWatch.current=null;void transport.current?.disconnect().catch(()=>{});transport.current=null;driver.current=null;},[]);
 useFocusEffect(useCallback(()=>()=>{invalidate();setPendingVin(null);setReportCurrent(false);setConnected(false);setLive(false);setScanning(false);if(scanTimer.current)clearTimeout(scanTimer.current);void stopScan.current?.().catch(()=>{});},[invalidate,setPendingVin,setReportCurrent,setConnected,setLive,setScanning]));
 const loadSavedWifi=useCallback(():Promise<WifiProfile|undefined>=>{
  return wifiHydration.current??=Promise.resolve().then(()=>AsyncStorage.getItem('vehiclesensex:wifi-profile:v1')).then(raw=>{
   if(!raw)return undefined;try{const p:unknown=JSON.parse(raw);return validateWifiProfile(p)?{host:p.host,port:p.port,adapterName:p.adapterName}:undefined;}catch{return undefined;}
  }).catch(()=>undefined);
 },[]);
 useEffect(()=>{const listener=AppState.addEventListener('change',state=>{if(state!=='active')setLive(false);});return()=>listener.remove();},[]);
 useEffect(()=>{mounted.current=true;void loadSavedWifi().then(value=>{if(value&&mounted.current&&!wifiEdited.current){setWifiHost(value.host);setWifiPort(String(value.port));}});AsyncStorage.getItem('vehiclesensex:ble-profile:v1').then(raw=>{if(raw&&mounted.current&&!preferencesTouched.current){try{const p=JSON.parse(raw);if(Object.keys(blank).every(k=>typeof p[k]==='string'))setProfile({...blank,...p,adapterName:adapterDisplayName({id:p.deviceId,name:p.adapterName})});}catch{setError('Nie udało się wczytać profilu adaptera. Wpisz go ponownie.');}}},()=>{if(mounted.current)setError('Nie udało się wczytać profilu adaptera.');});return()=>{mounted.current=false;invalidate();if(scanTimer.current)clearTimeout(scanTimer.current);void stopScan.current?.().catch(()=>{});};},[invalidate,loadSavedWifi]);
 useEffect(()=>{let active=true;AsyncStorage.getItem('vehiclesensex:last-transport:v1').then(value=>{if(active&&!preferencesTouched.current&&(value==='ble'||value==='wifi'||value==='classic'&&Platform.OS==='android'))setTransportType(value);}).catch(()=>{});return()=>{active=false;};},[]);
 async function perform(action:()=>Promise<void>,canCancel=false){if(working.current)return;working.current=true;cancelled.current=false;setBusy(true);setCancellable(canCancel);setError('');setMessage('');try{await action();}catch(e){if(mounted.current&&!cancelled.current){setLive(false);setError(e instanceof Error?e.message:'Operacja OBD2 nie powiodła się.');}}finally{working.current=false;if(mounted.current){setBusy(false);setCancellable(false);setProgress(null);}}}
 async function cancel(){cancelled.current=true;const wasClearing=clearing.current;setLive(false);setScanning(false);if(scanTimer.current)clearTimeout(scanTimer.current);void stopScan.current?.().catch(()=>{});try{await disconnect();}catch{if(mounted.current)setError('System nie potwierdził zamknięcia połączenia. Sprawdź adapter przed ponownym połączeniem.');}if(mounted.current)setMessage(wasClearing?'Przerwano połączenie. Polecenie kasowania mogło już dotrzeć do ECU. Połącz ponownie i wykonaj nowy odczyt.':'Przerwano połączenie. Ukończone raporty ECU zachowano do zapisania; nie zapisano częściowego odczytu sterownika.');}
 function requireNative(){if(Platform.OS==='web')throw new Error('Bluetooth i Wi-Fi OBD2 wymagają aplikacji na iOS lub Androidzie. W przeglądarce dostępna jest historia i import.');if(Constants.executionEnvironment==='storeClient')throw new Error('Połączenie z adapterem wymaga kompilacji aplikacji; Expo Go nie zawiera sterowników BLE i TCP.');}
 async function scan(){await perform(async()=>{
  requireNative();preferencesTouched.current=true;const token=++sequence.current;
  const previous=stopScan.current;stopScan.current=null;if(scanTimer.current)clearTimeout(scanTimer.current);await previous?.();
  if(cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current)return;
  setDevices([]);setScanning(true);let bleActive=false,classicReady=false,failure:unknown;
  const accept=(device:ScannedDevice,kind:'ble'|'classic')=>{if(mounted.current&&focusedRef.current&&token===sequence.current)setDevices(list=>[...list.filter(d=>d.id!==device.id||d.transport!==kind),{...device,transport:kind}].slice(-100));};
  try{
   const ble=await import('./ble');
   if(cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current)return;
   const stop=await ble.scanDevices(device=>accept(device,'ble'),e=>{if(mounted.current&&token===sequence.current){setError(e.message);setScanning(false);}});
   if(cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current){await stop();return;}
   stopScan.current=stop;bleActive=true;scanTimer.current=setTimeout(()=>{if(mounted.current&&token===sequence.current)setScanning(false);},15500);
  }catch(e){failure=e;}
  if(cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current)return;
  if(Platform.OS==='android')try{const classic=await import('./classic');if(cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current)return;const paired=await classic.listClassicDevices();if(cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current)return;classicReady=true;for(const device of paired)accept(device,'classic');}catch(e){failure??=e;}
  if(!bleActive){setScanning(false);if(!classicReady)throw failure??new Error('Nie udało się wyszukać adapterów Bluetooth.');}
 },true);}
 async function paired(){await perform(async()=>{requireNative();const token=++sequence.current;const classic=await import('./classic');if(cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current)return;const paired=await classic.listClassicDevices();if(cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current)return;if(mounted.current&&focusedRef.current&&token===sequence.current)setDevices(paired.map(device=>({...device,transport:'classic' as const})));},true);}
 async function disconnect(){detection.current?.abort();detection.current=null;setReportCurrent(false);setPendingVin(null);setLive(false);setEcus([]);setSelectedEcu(null);sequence.current++;stopDisconnectWatch.current?.();stopDisconnectWatch.current=null;driver.current=null;setConnected(false);const link=transport.current;transport.current=null;await link?.disconnect();setBackedUp(false);}
 async function connect(selected?:AdapterDevice,automaticWifi=false){
  preferencesTouched.current=true;
  const kind=automaticWifi?'wifi':selected?.transport??transportType;
  let chosenProfile=selected?automaticBleProfile(selected):{...profile};
  if(kind!=='wifi'&&!chosenProfile.deviceId.trim()){
   returnToCockpit.current=cockpitOpen;setCockpitOpen(false);setSettingsOpen(true);await scan();return;
  }
  if(selected){setTransportType(kind);setProfile(chosenProfile);}
  await perform(async()=>{
   requireNative();let token=++sequence.current;const stop=stopScan.current;stopScan.current=null;if(scanTimer.current)clearTimeout(scanTimer.current);await stop?.();
   if(cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current)return;setScanning(false);
   const closing=disconnect();token++;await closing;
   if(cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current)return;
   setLiveReading(null);setLiveHistory([]);setSelectedPids([12,5,4]);setExportedPayload(null);
   let link:BleTransport,wifiProfile={host:wifiHost.trim(),port:/^\d+$/.test(wifiPort)?Number(wifiPort):0,adapterName:chosenProfile.adapterName.trim()||'Adapter Wi-Fi'};
   if(kind==='classic'){
    const classic=await import('./classic');if(cancelled.current||token!==sequence.current)return;link=await classic.createClassicTransport(chosenProfile.deviceId);
   }else if(kind==='wifi'){
    const wifi=await import('./wifi');
    if(cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current)return;
    if(automaticWifi){
     const controller=new AbortController();detection.current=controller;
     try{
      const saved=await loadSavedWifi();
      if(controller.signal.aborted||cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current)return;
      const remembered=wifiEdited.current?(validateWifiProfile(wifiProfile)?wifiProfile:undefined):saved;
      wifiProfile=await detectWifiProfile(wifi.createWifiTransport,{saved:remembered,signal:controller.signal});
     }
     finally{if(detection.current===controller)detection.current=null;}
     if(cancelled.current||!mounted.current||!focusedRef.current||token!==sequence.current)return;
     setWifiHost(wifiProfile.host);setWifiPort(String(wifiProfile.port));chosenProfile={...chosenProfile,adapterName:wifiProfile.adapterName};setProfile(chosenProfile);
    }
    if(!validateWifiProfile(wifiProfile))throw new Error('Sprawdź adres i port w ustawieniach zaawansowanych lub użyj automatycznego połączenia Wi-Fi.');
    if(cancelled.current||token!==sequence.current)return;link=await wifi.createWifiTransport(wifiProfile);
   }else{
    const ble=await import('./ble');if(cancelled.current||token!==sequence.current)return;
    if(!ble.validateBleProfile(chosenProfile)&&!validAutoProfile(chosenProfile))throw new Error('Wybierz adapter z wyszukanej listy.');
    link=await ble.createBleTransport(chosenProfile);
   }
   if(!mounted.current||!focusedRef.current||token!==sequence.current){await link.disconnect();return;}
   transport.current=link;
   try{
    const result=await startDiagnostics(link,vehicleId);
    if(!mounted.current||!focusedRef.current||token!==sequence.current){await link.disconnect();return;}
    driver.current=result.driver;setConnected(true);if(result.reading)acceptReading(result.reading);setEcus(result.ecus.length?result.ecus:result.reading?.ecu?[result.reading.ecu]:[]);
    stopDisconnectWatch.current=link.onDisconnected(()=>{if(!mounted.current||!focusedRef.current||token!==sequence.current)return;sequence.current++;driver.current=null;setReportCurrent(false);setConnected(false);setLive(false);setBackedUp(false);setPendingVin(null);setError('Połączenie z adapterem zostało przerwane. Połącz ponownie i wykonaj nowy odczyt.');});
    try{
     if(kind==='wifi')await AsyncStorage.setItem('vehiclesensex:wifi-profile:v1',JSON.stringify(wifiProfile));
     else await AsyncStorage.setItem('vehiclesensex:ble-profile:v1',JSON.stringify(chosenProfile));
     await AsyncStorage.setItem('vehiclesensex:last-transport:v1',kind);
    }catch{if(mounted.current&&token===sequence.current)setError('Połączono adapter, ale nie zapisano jego profilu.');}
    if(!mounted.current||!focusedRef.current||token!==sequence.current)return;
    if(returnToCockpit.current){returnToCockpit.current=false;setCockpitOpen(true);}
    setMessage(result.reading?'Sterownik odpowiedział. Pełny odczyt parametrów i kodów jest gotowy.':'Adapter połączony. Wybierz sterownik, który odpowiedział, aby odczytać jego dane.');
   }catch(e){await link.disconnect();if(transport.current===link)transport.current=null;throw e;}
  },true);
 }
 async function read(extended=false,identification=false){setLive(false);setReportCurrent(false);await perform(async()=>{const token=sequence.current;let next:DiagnosticSnapshot|undefined;try{next=await driver.current?.readSnapshot(vehicleId,{extended,identification,onProgress:value=>{if(mounted.current&&token===sequence.current)setProgress(value);}});}catch(e){if(e instanceof EcuSelectionRequired){if(mounted.current&&token===sequence.current){setEcus(e.ecus);setSelectedEcu(null);setReportCurrent(false);setLiveReading(null);setLiveHistory([]);setBackedUp(false);setExportedPayload(null);setLive(false);setMessage(e.message);}return;}await disconnect();throw e;}if(next&&mounted.current&&token===sequence.current){acceptReading(next);setMessage(extended?'Rozszerzony skan zakończony. Dostępne pomiary, gotowość i ramka 0 są w raporcie.':'Podstawowy odczyt parametrów i kodów zakończony.');}},true);}
 async function chooseEcu(responseId:string,identify=false){await perform(async()=>{setReportCurrent(false);setLive(false);setLiveReading(null);setLiveHistory([]);setBackedUp(false);setExportedPayload(null);setSelectedEcu(null);const token=sequence.current;try{const current=driver.current;if(!current)throw new Error('Połącz adapter ponownie.');await current.selectEcu(responseId);const next=await current.readSnapshot(vehicleId,identify?{extended:true,identification:true}:undefined);if(mounted.current&&focusedRef.current&&token===sequence.current){acceptReading(next);setSelectedEcu(responseId);setMessage(`Sterownik CAN ${responseId} odpowiedział. Odczyt jest gotowy.`);}}catch(error){await disconnect();throw error;}},true);}
 async function readAllEcus(){
  await perform(async()=>{
   const current=driver.current;if(!current||!connected)throw new Error('Połącz adapter i wykryj sterowniki CAN.');
   const token=sequence.current;setLive(false);setReportCurrent(false);setLiveReading(null);setLiveHistory([]);setBackedUp(false);setExportedPayload(null);
   const active=()=>mounted.current&&focusedRef.current&&!cancelled.current&&token===sequence.current;
   try{
    const results=await scanDiscoveredEcus(current,vehicleId,ecus,{
     isCancelled:()=>!active(),
     onEcu:(ecu,index,total)=>{if(active()){setSelectedEcu(null);setReportCurrent(false);setMessage(`Odczyt ECU ${index+1}/${total} · CAN ${ecu.responseId}`);}},
     onProgress:value=>{if(active())setProgress(value);},
     onSnapshot:next=>{if(active())acceptReading(next);},
    });
    if(active())setMessage(`Ukończono odczyt ${results.length} wykrytych ECU. Każdy raport ma osobny zakres. Zapisz ukończone wyniki w historii.`);
   }catch(error){await disconnect();throw error;}
  },true);
 }
 async function saveEcuReports(){
  await perform(async()=>{
   const results=sessionReadings;
   await appRef.current.commit(state=>results.reduce((next,snapshot)=>next.diagnostics.some(record=>record.id===snapshot.id)?next:addDiagnostic(next,snapshot),state));
   setMessage('Ukończone raporty ECU zapisano w historii.');
  });
 }
 async function readLive(){await perform(async()=>{const token=sequence.current;try{const current=driver.current;if(!current)throw new Error('Połącz adapter ponownie.');const next=await current.readLiveParameters(vehicleId,selectedPids);if(mounted.current&&focusedRef.current&&token===sequence.current){setClearRequiresScan(true);setLiveReading(next);const breakBefore=resumeBreak.current;resumeBreak.current=false;setLiveHistory(previous=>appendLiveSample(previous,{...next,breakBefore}));setBackedUp(false);}}catch(error){await disconnect();throw error;}},true);}
 async function readVin(){await perform(async()=>{setLive(false);const token=sequence.current;const owner=appRef.current.data.vehicles.find(car=>car.id===vehicleId);if(!owner||!driver.current)throw new Error('Wybierz samochód i połącz adapter.');const expectedVin=owner.vin;try{const result=await driver.current.readVin(vehicleId);if(mounted.current&&token===sequence.current&&focusedRef.current)setPendingVin({reading:result,expectedVin});}catch(error){if(!(error instanceof ObdError)||error.kind!=='no-data')await disconnect();throw error;}},true);}
 async function saveVin(){await perform(async()=>{if(!pendingVin)return;const proposal=pendingVin;await appRef.current.commit(state=>applyVinObservation(state,proposal.reading,proposal.expectedVin));setPendingVin(null);setMessage('VIN i źródło odczytu zapisano w profilu. Porównaj numer z dokumentami samochodu.');});}
 const readLiveRef=useRef(readLive);useLayoutEffect(()=>{readLiveRef.current=readLive;});
 useEffect(()=>{if(!live||!connected)return;let active=true;let timer:ReturnType<typeof setTimeout>;const tick=async()=>{if(!active)return;if(!working.current)await readLiveRef.current();if(active)timer=setTimeout(()=>void tick(),interval*1000);};timer=setTimeout(()=>void tick(),interval*1000);return()=>{active=false;clearTimeout(timer);};},[live,connected,interval]);
 async function save(){await perform(async()=>{if(!reading)return;await appRef.current.commit(state=>state.diagnostics.some(r=>r.id===reading.id)?state:addDiagnostic(state,reading));setMessage('Odczyt zapisany w historii.');});}
 async function exportScan(scan:DiagnosticSnapshot,format:DiagnosticExport){setLive(false);await perform(async()=>{if(format==='report'){const owner=appRef.current.data.vehicles.find(v=>v.id===vehicleId);await shareReport(diagnosticReportHtml(scan,owner?owner.make+' '+owner.model:'Pojazd'));setMessage('Raport przygotowany do zapisania lub udostępnienia.');}else if(format==='csv'){await shareTextFile('vehiclesensex-obd.csv',diagnosticCsv(scan),'text/csv');setMessage('Dane raportu wyeksportowano do CSV.');}else{await shareTextFile('vehiclesensex-obd.json',JSON.stringify(scan,null,2),'application/json');if(JSON.stringify(scan)===JSON.stringify(reading))setExportedPayload(JSON.stringify(scan));setMessage('Sprawdź, czy kopia JSON została zapisana. Potwierdź to przed kasowaniem.');}});}
 async function exportLive(format:LiveSessionExport='csv'){
  setLive(false);const samples=liveHistory;
  await perform(async()=>{
   if(format==='report'){
    const car=appRef.current.data.vehicles.find(v=>v.id===vehicleId);
    await shareReport(liveSessionReportHtml(samples,car?car.make+' '+car.model:'Pojazd'));
    setMessage('Podsumowanie sesji Live Data przygotowano do zapisania lub udostępnienia.');
   }else{
    await shareTextFile('vehiclesensex-live.'+format,format==='json'?liveSessionJson(samples):liveDataCsv(samples),format==='json'?'application/json':'text/csv');
    setMessage('Bufor sesji Live Data wyeksportowano do '+format.toUpperCase()+'. Nie jest to kopia pełnego skanu przed kasowaniem.');
   }
  });
 }
 async function importReading(){await perform(async()=>{const raw=await pickBackupText();if(raw===null)return;if(raw.length>1024*1024)throw new Error('Raport OBD przekracza 1 MB.');const parsed:unknown=JSON.parse(raw);if(!validateDiagnosticSnapshot(parsed))throw new Error('Nieprawidłowy format raportu OBD VehicleSenseX.');const value:DiagnosticSnapshot={...parsed,id:'import-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8),vehicleId,source:'import'};await appRef.current.commit(state=>addDiagnostic(state,value));setMessage('Zaimportowano odczyt. Źródło oznaczono jako nieweryfikowany import.');});}
 async function clear(){setConfirmation(false);await perform(async()=>{if(!driver.current||!reading||!reportCurrent||!backedUp||!hasBackup)return;setLive(false);setBackedUp(false);clearing.current=true;try{await driver.current.clearFaults({confirmed:true,backedUpSnapshot:reading,vehicleId,tripRecording:appRef.current.recordingVehicleId!==null});}catch(error){await disconnect();throw error;}finally{clearing.current=false;}if(cancelled.current)return;setBackedUp(false);setReading(null);setMessage('Sterownik potwierdził polecenie kasowania. Wykonaj nowy odczyt; kody trwałe mogą pozostać.');},true);}
 const hasBackup=hasDiagnosticBackup(reading,history,exportedPayload);
 const progressLabels={capabilities:'Wykrywanie parametrów ECU',parameters:'Parametry bieżące',faults:'Kody usterek',readiness:'Gotowość emisji',"freeze-frame":'Ramka zamrożona 0',identification:'Identyfikacja oprogramowania ECU'};
 const cockpitVehicle=app.data.vehicles.find(car=>car.id===vehicleId);
 const vinConfirmation=pendingVin&&<Confirm title="Zapisać odczytany VIN w profilu?" description={`Odczyt: ${pendingVin.reading.vin}. Sterownik CAN ${pendingVin.reading.ecu.responseId}, adapter ${pendingVin.reading.adapterName}. ${pendingVin.expectedVin?`Obecny VIN: ${pendingVin.expectedVin}. Zostanie zastąpiony po potwierdzeniu.`:'Profil nie ma zapisanego VIN.'} Porównaj numer z dokumentami. Odczyt ECU nie potwierdza autentyczności pojazdu ani jego wyposażenia. Ten odczyt i zapis działają lokalnie; VIN nie trafia do AI. Osobne pobranie danych NHTSA w formularzu wymaga dodatkowej zgody.`} busy={busy||app.busy} error={error} onConfirm={()=>void saveVin()} onCancel={()=>setPendingVin(null)}/>;
 if(cockpitOpen&&cockpitVehicle)return <><DiagnosticCockpit vehicle={cockpitVehicle} saved={app.data.diagnostics} session={reportCurrent?reading:null} live={liveReading} connected={connected} streaming={live} busy={busy} error={error} message={message} samples={liveHistory} onSave={()=>void save()} savedInHistory={!!reading&&history.some(value=>value.id===reading.id)} saving={app.busy} onEcus={()=>{setLive(false);setCockpitOpen(false);}} adapter={{label:transportType==='wifi'?'OBD2 · Wi-Fi':transportType==='classic'?'OBD2 · Bluetooth Classic':'OBD2 · Bluetooth BLE',ecus,selectedEcu,onConnect:()=>void connect(),onDisconnect:()=>void perform(disconnect),onConfigure:()=>{setCockpitOpen(false);setSettingsOpen(true);},onSelectEcu:id=>void chooseEcu(id)}} onClose={()=>setCockpitOpen(false)} onRefresh={()=>void read()} onStreaming={enabled=>{if(reportCurrent)setLive(enabled);}} onCancel={cancellable?()=>void cancel():undefined} liveInterval={interval} onReadVin={()=>void readVin()} canReadVin={connected&&!!selectedEcu} onExtended={()=>void read(true)} livePids={selectedPids} onLivePids={pids=>{setLive(false);setSelectedPids(pids);}}/>{vinConfirmation}</>;
 return <Page><Title title="Diagnostyka OBD2" subtitle="ELM327 · Bluetooth lub Wi-Fi"/><View style={{gap:12}}><Button label="Otwórz kokpit samochodu" secondary disabled={busy} onPress={()=>setCockpitOpen(true)}/><Button label="Porównaj dwa odczyty i przygotuj raport dla warsztatu" secondary disabled={busy} onPress={()=>router.push('/diagnostic-comparison')}/><Button label="Radio Bluetooth i ustawienia połączeń" secondary onPress={()=>router.push('/connections')}/></View><Note>Połącz zgodny adapter BLE, Android SPP lub Wi-Fi przy zaparkowanym samochodzie. Odczyty dotyczą tylko obsługiwanych parametrów i sterowników; nie są pełnym badaniem pojazdu.</Note><Section title={connected?(reading?'Sterownik odpowiedział':'Wybór sterownika'):'Połączenie z adapterem'}>{!connected?<><Button label={settingsOpen?'Zwiń połączenie':'Połącz adapter'} style={{marginTop:14}} secondary onPress={()=>setSettingsOpen(v=>!v)}/>{settingsOpen&&<View style={{gap:12,marginTop:16}}>
 <Text style={s.body}>Włóż adapter do gniazda OBD2 i włącz zapłon. Wybierz sposób połączenia.</Text>
 <View style={{flexDirection:'row',gap:10,flexWrap:'wrap'}}><Button style={s.choiceButton} label="Bluetooth" secondary={transportType==='wifi'} disabled={busy||scanning} onPress={()=>{preferencesTouched.current=true;setTransportType('ble');setDevices([]);setProfile(blank);}}/><Button style={s.choiceButton} label="Wi-Fi" secondary={transportType!=='wifi'} disabled={busy||scanning} onPress={()=>{preferencesTouched.current=true;setTransportType('wifi');setDevices([]);}}/></View>
 {transportType==='wifi'?<><Text style={s.muted}>Połącz telefon z siecią Wi-Fi adaptera w ustawieniach telefonu i wróć do aplikacji. Dane połączenia rozpoznamy automatycznie; internet nie jest potrzebny.</Text><Button label={busy?'Rozpoznawanie adaptera…':'Połącz automatycznie przez Wi-Fi'} disabled={busy} onPress={()=>void connect(undefined,true)}/></>:<>
 <Text style={s.muted}>Wyszukaj adapter i wybierz jego nazwę. Ustawienia połączenia rozpoznamy automatycznie.</Text>
 <Button label={scanning?'Wyszukiwanie adapterów…':'Znajdź adapter Bluetooth'} disabled={busy||scanning} onPress={()=>void scan()}/>
 {devices.map((device,index)=><View key={device.transport+':'+device.id} style={{gap:4}}><Button label={adapterDisplayName(device)==='Adapter Bluetooth'?`Adapter Bluetooth ${index+1}`:adapterDisplayName(device)} secondary disabled={busy} onPress={()=>void connect(device)}/><Text style={s.fine}>{device.transport==='classic'?'Sparowane z telefonem':'W pobliżu'}</Text></View>)}
 {profile.deviceId&&<Button label={`Połącz ponownie: ${adapterDisplayName({id:profile.deviceId,name:profile.adapterName})}`} secondary disabled={busy} onPress={()=>void connect()}/>}
 {Platform.OS==='android'&&<Text style={s.fine}>Jeśli starszy adapter nie pojawia się na liście, sparuj go raz w ustawieniach Bluetooth telefonu i wyszukaj ponownie.</Text>}
 </>}
 <Button label={advanced?'Ukryj ustawienia zaawansowane':'Ustawienia zaawansowane'} secondary disabled={busy||scanning} onPress={()=>{preferencesTouched.current=true;setAdvanced(v=>!v);}}/>
 {advanced&&<View style={{gap:12}}><Text style={s.fine}>Opcjonalne ustawienia dla nietypowych adapterów. Zwykłe połączenie nie wymaga ich wpisywania.</Text>
 {transportType==='wifi'?<><View style={s.field}><Text style={s.label}>Adres IPv4 adaptera</Text><TextInput placeholderTextColor={colors.muted} accessibilityLabel="Adres IPv4 adaptera Wi-Fi" value={wifiHost} onChangeText={value=>{wifiEdited.current=true;setWifiHost(value);}} editable={!busy} autoCapitalize="none" autoCorrect={false} keyboardType="numbers-and-punctuation" maxLength={15} style={s.input}/></View><View style={s.field}><Text style={s.label}>Port TCP adaptera</Text><TextInput placeholderTextColor={colors.muted} accessibilityLabel="Port TCP adaptera Wi-Fi" value={wifiPort} onChangeText={value=>{wifiEdited.current=true;setWifiPort(value);}} editable={!busy} keyboardType="number-pad" maxLength={5} style={s.input}/></View></>:<>
 {Platform.OS==='android'&&<><View style={{flexDirection:'row',gap:8,flexWrap:'wrap'}}><Button label="Bluetooth BLE" secondary={transportType!=='ble'} disabled={busy} onPress={()=>setTransportType('ble')}/><Button label="Bluetooth Classic" secondary={transportType!=='classic'} disabled={busy} onPress={()=>setTransportType('classic')}/></View><Button label="Pokaż sparowane urządzenia" secondary disabled={busy} onPress={()=>void paired()}/></>}
 {(Object.keys(blank) as (keyof BleProfile)[]).filter(key=>transportType==='ble'||key==='deviceId'||key==='adapterName').map(key=><View key={key} style={s.field}><Text style={s.label}>{({deviceId:'Identyfikator adaptera',adapterName:'Nazwa adaptera',serviceUUID:'UUID usługi',writeUUID:'UUID zapisu',notifyUUID:'UUID powiadomień'}[key])}</Text><TextInput placeholderTextColor={colors.muted} accessibilityLabel={key} editable={!busy} autoCapitalize="none" autoCorrect={false} maxLength={200} style={s.input} value={profile[key]} onChangeText={value=>setProfile(p=>({...p,[key]:value}))}/></View>)}
 </>}
 <Button label="Połącz i odczytaj samochód" disabled={busy} onPress={()=>void connect()}/></View>}
 </View>}</>:<View style={{gap:12,marginTop:14}}>{ecus.length>1&&<View style={{gap:10}}><Text style={s.body}>Wybierz źródło pomiaru</Text><Text style={s.muted}>To adresy sterowników, które rzeczywiście odpowiedziały. Odczyty i kasowanie dotyczą wybranego sterownika. Nie przypisujemy im nazwy silnika ani skrzyni bez danych producenta.</Text>{ecus.map(ecu=><Button key={ecu.responseId} label={`Sterownik CAN ${ecu.responseId}${selectedEcu===ecu.responseId?' · wybrany':''}`} secondary={selectedEcu!==ecu.responseId} disabled={busy} onPress={()=>void chooseEcu(ecu.responseId)}/>)}</View>}<Button label={busy?'Odczytywanie…':'Odczytaj parametry i kody'} disabled={busy||(ecus.length>1&&!selectedEcu)} onPress={()=>void read()}/><Button label="Rozszerzony skan diagnostyczny" secondary disabled={busy||(ecus.length>1&&!selectedEcu)} onPress={()=>void read(true)}/><Button label="Pełny skan z identyfikacją ECU" secondary disabled={busy||!selectedEcu} onPress={()=>void read(true,true)}/><Text style={s.fine}>Identyfikacja wymaga wybranego sterownika CAN. Odczyta zgłoszone CALID, CVN i nazwę ECU, bez zapisywania oprogramowania ani odczytywania VIN.</Text><Text style={s.fine}>Skan rozszerzony odczyta wspierane pozycje z katalogu 54 standardowych parametrów, gotowość emisji i ramkę zamrożoną 0. Może potrwać kilka minut.</Text>{selectedEcu&&<><Button label="Odczytaj VIN ze sterownika CAN" secondary disabled={busy} onPress={()=>void readVin()}/><Text style={s.fine}>VIN jest odczytywany lokalnie przez adapter, jeśli sterownik obsługuje ten parametr. Przed zapisaniem pokażemy numer. Nie pobieramy specyfikacji z internetu.</Text></>}<Button label="Rozłącz adapter" secondary disabled={busy} onPress={()=>void perform(disconnect)}/></View>}</Section>{((cancellable&&busy)||scanning)&&<View style={{gap:12,marginTop:16}}>{progress&&<Text accessibilityLiveRegion="polite" style={s.body}>{progressLabels[progress.stage]}{progress.total>0?` · ${progress.completed}/${progress.total}`:''}</Text>}<Button label="Przerwij odczyt i rozłącz adapter" secondary onPress={()=>void cancel()}/></View>}<Section title="Sterowniki ECU"><EcuExplorer cards={ecuCards} connected={connected} busy={busy||app.busy} selectedEcu={selectedEcu} onRead={id=>void chooseEcu(id,true)} onScanAll={()=>void readAllEcus()} onSaveAll={()=>void saveEcuReports()} unsavedCount={unsavedEcus}/></Section>{((connected&&reading)||liveHistory.length>0)&&<Section title="Live Data i wykres sesji"><LiveDataPanel supportedPids={reportCurrent?reading?.supportedPids??[]:[]} selectedPids={selectedPids} onSelection={pids=>{setLive(false);setSelectedPids(pids);}} interval={interval} onInterval={setIntervalSeconds} live={live} onLive={setLive} disabled={busy} connected={connected&&reportCurrent} history={liveHistory} onExport={format=>void exportLive(format)} onReset={()=>{setLiveHistory([]);setLiveReading(null);}}/></Section>}{reading&&<Section title="Pełny odczyt diagnostyczny">{!reportCurrent&&<Note>To ostatni ukończony raport. Nie jest bieżącym odczytem aktualnego połączenia; wykonaj nowy skan, aby użyć Live Data lub kasowania.</Note>}<Snapshot key={reading.id} value={reading} expanded/><View style={{gap:10,marginTop:14}}><Button label="Zapisz odczyt w historii" disabled={busy||app.busy} onPress={()=>void save()}/><DiagnosticExports hasIdentification={!!reading.extended?.identification} disabled={busy} onExport={format=>void exportScan(reading,format)}/><Text style={s.fine}>{liveReading?`Ostatni cykl Live Data: ${new Date(liveReading.timestamp).toLocaleTimeString('pl-PL')}. Pełny raport zachowuje wcześniejsze dane.`:''}{clearRequiresScan?' Po Live Data wykonaj nowy pełny odczyt przed kasowaniem kodów.':''}</Text><View style={s.between}><Text style={[s.fine,{flex:1}]}>Potwierdzam zachowanie kopii tego odczytu przed kasowaniem</Text><Switch accessibilityLabel="Potwierdzam zapis kopii odczytu OBD" value={backedUp} disabled={busy||!connected||!reportCurrent||live||clearRequiresScan||!hasBackup} onValueChange={setBackedUp}/></View><Button label="Kasowanie kodów…" secondary disabled={busy||!connected||!reportCurrent||live||clearRequiresScan||!hasBackup||!backedUp||!!app.recordingVehicleId} onPress={()=>setConfirmation(true)}/></View></Section>}{error!==''&&<Text accessibilityRole="alert" style={s.error}>{error}</Text>}{message!==''&&<Note>{message}</Note>}<Section title="Historia diagnostyczna"><View style={{marginVertical:14}}><Button label="Importuj raport OBD JSON" secondary disabled={busy||app.busy} onPress={()=>void importReading()}/></View><DiagnosticHistory records={history} target={reading??history[0]??null} disabled={busy||app.busy} onExport={(scan,format)=>void exportScan(scan,format)}/></Section>{vinConfirmation}{confirmation&&<Confirm title="Skasować kody usterek?" description={`${reading?.ecu?`Zakres: wybrany sterownik CAN ${reading.ecu.responseId}. `:''}Polecenie może usunąć dane freeze frame i zresetować monitory gotowości emisji. Nie naprawia przyczyny usterki. Potwierdź zapis kopii i bezpiecznie zatrzymaj samochód. Po operacji odczytaj kody ponownie.`} busy={busy} onConfirm={()=>void clear()} onCancel={()=>setConfirmation(false)}/>}</Page>;
}
