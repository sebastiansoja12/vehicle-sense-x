import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from '../node_modules/typescript/lib/typescript.js';
import {hasDiagnosticBackup} from '../src/obd/backup.ts';
import * as adapterDiscovery from '../src/obd/adapter-discovery.ts';
import {validateWifiProfile} from '../src/obd/wifi-core.ts';
import {applyVinObservation} from '../src/vin.ts';
import * as ecuModel from '../src/obd/ecu-explorer.ts';
import {scanDiscoveredEcus} from '../src/obd/ecu-scan.ts';
import {addDiagnostic} from '../src/features.ts';
import {emptyData} from '../src/domain.ts';

// Exercise the real screen's async handlers with native I/O replaced at its boundary.
const compiled=ts.transpileModule(readFileSync(new URL('../src/obd/DiagnosticsScreen.tsx',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
const deferred=()=>{let resolve,reject;const promise=new Promise((yes,no)=>{resolve=yes;reject=no;});return {promise,resolve,reject};};
const flush=async()=>{for(let i=0;i<8;i++)await new Promise(resolve=>setImmediate(resolve));};
const report={id:'previous',vehicleId:'car',timestamp:1000,source:'obd',adapterName:'ELM',parameters:{rpm:1000,coolantC:80,loadPercent:50,voltageV:14},codes:[],readStatuses:['stored'],supportedPids:[4,5,12],ecu:{protocol:6,responseId:'7E8'}};
function harness({wifiOpen,wifiModule,bleModule,classicModule,pairedDevices,storage,runEffects=false,scanStop=async()=>{},createLink,selectEcu=async()=>{},records=[],initialCockpit=false}={}) {
 const bleProfiles=[],classicAddresses=[],wifiCalls=[];let starts=0;
 const storedWrites=[];let effects=[],focused=true,focusCleanup;
 const slots=[];let cursor=0,layouts=[],tree,factoryCalls=0,commits=0;let data={...emptyData(),activeVehicleId:'car',diagnostics:records,vehicles:[{id:'car',vin:''}]};const scanOptions=[];
 const state=initial=>{const index=cursor++;if(!(index in slots))slots[index]=typeof initial==='function'?initial():initial;return [slots[index],value=>{slots[index]=typeof value==='function'?value(slots[index]):value;}];};
 const ref=initial=>{const index=cursor++;return slots[index]??(slots[index]={current:initial});};
 const jsx=(type,props)=>({type,props:props??{}});
 const link={adapterName:'ELM',disconnect:async()=>{},onDisconnected:()=>()=>{}};
 let selected='7E8';const driver={selectEcu:async id=>{await selectEcu(id);selected=id;},readVin:async()=>({vehicleId:'car',source:'obd',vin:'WVWZZZ1JZXW000001',timestamp:1000,adapterName:'ELM',ecu:{protocol:6,responseId:'7E8'}}),readSnapshot:async(_vehicle,options)=>{scanOptions.push(options);return {...report,id:'new-'+scanOptions.length,ecu:{protocol:6,responseId:selected}};}};
 const modules={
  react:{useState:state,useRef:ref,useMemo:fn=>fn(),useCallback:fn=>fn,useEffect:fn=>{if(runEffects){const index=cursor++;if(!slots[index]){slots[index]=true;effects.push(fn);}}},useLayoutEffect:fn=>layouts.push(fn)},
  'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:'Fragment'},
  'react-native':{View:'View',Text:'Text',TextInput:'TextInput',Switch:'Switch',Platform:{OS:'android'},AppState:{addEventListener:()=>({remove(){}})}},
  'expo-constants':{default:{executionEnvironment:'bare'}},
  'expo-router':{router:{},useFocusEffect:fn=>{focusCleanup=fn();},useIsFocused:()=>focused},
  '../AppProvider':{useApp:()=>({data,recordingVehicleId:null,busy:false,commit:async change=>{data=change(data);commits++;}})},
  '../DiagnosticCockpit':{DiagnosticCockpit:'DiagnosticCockpit'},'../RecordActions':{Confirm:'Confirm'},'../vin':{applyVinObservation},
  '../ui':Object.fromEntries(['Page','Title','Section','Note','Button','Empty'].map(name=>[name,name])),
  './ecu-explorer':ecuModel,'./ecu-scan':{scanDiscoveredEcus},'./EcuExplorer':{EcuExplorer:'EcuExplorer'},'../features':{addDiagnostic},
  './SnapshotView':{Snapshot:'Snapshot'},'./LiveDataPanel':{LiveDataPanel:'LiveDataPanel'},
  '../theme':{useTheme:()=>({styles:{},colors:{}})},'./backup':{hasDiagnosticBackup},
  '../key-value':{keyValue:{getItem:key=>Promise.resolve(storage?.[key]??null),setItem:async(key,value)=>{storedWrites.push({key,value});}}},
  '../file-export':{shareTextFile:async()=>{}},
  './DiagnosticHistory':{DiagnosticHistory:'DiagnosticHistory',DiagnosticExports:'DiagnosticExports'},
  './ble-discovery':{validAutoProfile:()=>true},'./adapter-discovery':adapterDiscovery,'./wifi-core':{validateWifiProfile},
  './classic':classicModule??{listClassicDevices:async()=>pairedDevices??[{id:'AA:BB:CC:DD:EE:FF',name:'OBDLink LX',rssi:null}],createClassicTransport:async address=>{classicAddresses.push(address);return link;}},
  './wifi':wifiModule??{createWifiTransport:async(p,options)=>{wifiCalls.push({profile:p,options});if(wifiOpen)return wifiOpen(p,options);return options?{...link,send:async()=>'ELM327 v2.3>',disconnect:async()=>{}}:link;}},
  './ble':bleModule??{validateBleProfile:()=>true,scanDevices:async onDevice=>{onDevice({id:'BLE-PRIVATE-ID',name:'OBDLink CX',rssi:-50});return scanStop;},createBleTransport:async profile=>{bleProfiles.push({...profile});factoryCalls++;return createLink?createLink():link;}},
  './session':{startDiagnostics:async()=>{starts++;return {driver,reading:report,ecus:[{protocol:6,responseId:'7E8'},{protocol:6,responseId:'7E9'}]};}},
 };
 const module={exports:{}};vm.runInNewContext(compiled,{module,exports:module.exports,require:name=>modules[name]??{},AbortController,setTimeout,clearTimeout,setInterval,clearInterval,console});
 const render=()=>{cursor=0;layouts=[];effects=[];const root=module.exports.DiagnosticsScreen({initialCockpit});tree=root.type(root.props);for(const fn of layouts)fn();for(const fn of effects)fn();return tree;};
 const all=()=>{const nodes=[];const visit=node=>{if(Array.isArray(node))node.forEach(visit);else if(node&&typeof node==='object'){nodes.push(node);visit(node.props?.children);}};visit(render());return nodes;};
 return {
  get cockpit(){return all().find(node=>node.type==='DiagnosticCockpit')?.props;},
  get vinConfirmation(){return all().find(node=>node.type==='Confirm')?.props;},
  get commits(){return commits;},
  get inventory(){return all().find(node=>node.type==='EcuExplorer')?.props;},
  get data(){return data;},
  blur(){focused=false;focusCleanup?.();all();},refocus(){focused=true;all();},async hydrate(){all();await flush();},get storedWrites(){return storedWrites;},
  get inputs(){return all().filter(n=>n.type==='TextInput').map(n=>n.props.accessibilityLabel);},
  get labels(){return all().filter(n=>n.type==='Button').map(n=>n.props.label);},
  get bleProfiles(){return bleProfiles;},get classicAddresses(){return classicAddresses;},get wifiCalls(){return wifiCalls;},get starts(){return starts;},
  async connect(){if(!all().some(n=>n.type==='Button'&&n.props.label==='OBDLink CX'))await this.click('Znajdź adapter Bluetooth');await this.click('OBDLink CX');},
  get factoryCalls(){return factoryCalls;},
  get scanOptions(){return scanOptions;},
  async click(label){const button=all().find(node=>node.type==='Button'&&node.props.label===label);assert.ok(button,`button ${label}; visible: ${all().filter(n=>n.type==='Text'||n.type==='Button').map(n=>n.props.label??n.props.children).join(' | ')}`);assert.equal(!!button.props.disabled,false,label);button.props.onPress();await flush();},
  get report(){return all().find(node=>node.type==='Snapshot')?.props.value;},
  get backupDisabled(){return all().find(node=>node.type==='Switch'&&node.props.accessibilityLabel==='Potwierdzam zapis kopii odczytu OBD')?.props.disabled;},
  async exportHistory(scan){all().find(node=>node.type==='DiagnosticHistory').props.onExport(scan,'json');await flush();},
 };
}
test('cancelling a connection while scan cleanup is pending never creates a transport later',async()=>{
 const cleanup=deferred();const ui=harness({scanStop:()=>cleanup.promise});
 await ui.click('Znajdź adapter Bluetooth');await ui.connect();
 await ui.click('Przerwij odczyt i rozłącz adapter');cleanup.resolve();await flush();assert.equal(ui.factoryCalls,0);
});
test('a cancelled reconnect retains the last complete unsaved diagnostic report',async()=>{
 const pending=deferred();let calls=0;const link={adapterName:'ELM',disconnect:async()=>{},onDisconnected:()=>()=>{}};
 const ui=harness({createLink:()=>++calls===1?link:pending.promise});
 await ui.connect();assert.equal(ui.report?.id,'previous');
 await ui.click('Rozłącz adapter');await ui.connect();await ui.click('Przerwij odczyt i rozłącz adapter');
 pending.resolve(link);await flush();assert.equal(ui.report?.id,'previous');
});
test('cancelling an ECU change retains the last complete report without accepting a late replacement',async()=>{
 const selection=deferred(),ui=harness({selectEcu:()=>selection.promise});
 await ui.connect();await ui.click('Sterownik CAN 7E9');
 await ui.click('Przerwij odczyt i rozłącz adapter');selection.resolve();await flush();assert.equal(ui.report?.id,'previous');
});
test('exporting a different historical report with a colliding ID cannot enable the clear backup confirmation',async()=>{
 const older={...report,timestamp:500},ui=harness({records:[older]});
 await ui.connect();assert.equal(ui.backupDisabled,true);
 await ui.exportHistory(older);assert.equal(ui.backupDisabled,true);
 await ui.exportHistory(report);assert.equal(ui.backupDisabled,false);
});

test('the full CAN identification scan requires an explicit button action and passes both scan options',async()=>{
 const ui=harness();await ui.connect();assert.equal(ui.scanOptions.length,0);
 await ui.click('Pełny skan z identyfikacją ECU');assert.equal(ui.scanOptions.length,1);assert.equal(ui.scanOptions[0].extended,true);assert.equal(ui.scanOptions[0].identification,true);
});


test('direct cockpit uses the real connection flow and VIN still requires confirmation before saving',async()=>{
 const ui=harness({initialCockpit:true});assert.ok(ui.cockpit);assert.equal(ui.cockpit.connected,false);
 ui.cockpit.adapter.onConnect();await flush();await ui.connect();assert.equal(ui.cockpit.connected,true);assert.equal(ui.cockpit.canReadVin,true);
 ui.cockpit.onReadVin();await flush();assert.equal(ui.commits,0);assert.equal(ui.vinConfirmation.title,'Zapisać odczytany VIN w profilu?');
 ui.vinConfirmation.onConfirm();await flush();assert.equal(ui.commits,1);assert.equal(ui.vinConfirmation,undefined);
 ui.cockpit.onClose();await flush();assert.equal(ui.report.id,'previous');
});


test('cockpit configuration stops Live before changing its polling selection',async()=>{
 const ui=harness({initialCockpit:true});ui.cockpit.adapter.onConnect();await flush();await ui.connect();
 ui.cockpit.onStreaming(true);await flush();assert.equal(ui.cockpit.streaming,true);
 ui.cockpit.onLivePids([5]);await flush();assert.deepEqual(ui.cockpit.livePids,[5]);assert.equal(ui.cockpit.streaming,false);
});


test('normal Bluetooth and Wi-Fi setup exposes no identifier, UUID, IP or port inputs',async()=>{
 const ui=harness();assert.deepEqual(ui.inputs,[]);await ui.click('Wi-Fi');assert.deepEqual(ui.inputs,[]);
 assert.ok(ui.labels.includes('Połącz automatycznie przez Wi-Fi'));
});
test('choosing a discovered Bluetooth name connects directly with an automatic profile',async()=>{
 const ui=harness();await ui.connect();assert.equal(ui.factoryCalls,1);
 assert.deepEqual(JSON.parse(JSON.stringify(ui.bleProfiles[0])),{deviceId:'BLE-PRIVATE-ID',adapterName:'OBDLink CX',serviceUUID:'',writeUUID:'',notifyUUID:''});
 assert.equal(ui.labels.some(label=>label.includes('BLE-PRIVATE-ID')||label.includes('AA:BB:CC:DD:EE:FF')),false);
});
test('the combined Bluetooth search routes a paired Classic device without asking for its address',async()=>{
 const ui=harness();await ui.click('Znajdź adapter Bluetooth');await ui.click('OBDLink LX');
 assert.deepEqual(ui.classicAddresses,['AA:BB:CC:DD:EE:FF']);assert.equal(ui.factoryCalls,0);assert.equal(ui.starts,1);
});
test('automatic Wi-Fi setup discovers the profile then opens diagnostics with normal timeouts',async()=>{
 const ui=harness();await ui.click('Wi-Fi');await ui.click('Połącz automatycznie przez Wi-Fi');
 assert.equal(ui.wifiCalls.length,2);assert.equal(ui.wifiCalls[0].options.commandTimeoutMs,2000);assert.equal(ui.wifiCalls[1].options,undefined);
 assert.equal(ui.wifiCalls[1].profile.host,'192.168.0.10');assert.equal(ui.wifiCalls[1].profile.port,35000);assert.equal(ui.starts,1);
});
test('identifier and UUID inputs require explicit opening of advanced settings',async()=>{
 const ui=harness();assert.deepEqual(ui.inputs,[]);await ui.click('Ustawienia zaawansowane');
 for(const label of ['deviceId','serviceUUID','writeUUID','notifyUUID'])assert.ok(ui.inputs.includes(label),label);
});
test('cancelling automatic Wi-Fi detection closes a late probe without starting diagnostics',async()=>{
 const pending=deferred();let closed=0;
 const ui=harness({wifiOpen:()=>pending.promise});await ui.click('Wi-Fi');await ui.click('Połącz automatycznie przez Wi-Fi');
 await ui.click('Przerwij odczyt i rozłącz adapter');pending.resolve({adapterName:'ELM',send(){assert.fail('no ATI after cancellation');},async disconnect(){closed++;},onDisconnected:()=>()=>{}});await flush();
 assert.equal(closed,1);assert.equal(ui.starts,0);
});


test('cancellation during Wi-Fi module loading cannot start adapter probing later',async()=>{
 const loading=deferred();let opened=0;
 const ui=harness({wifiModule:Object.assign(loading.promise,{__esModule:true})});await ui.click('Wi-Fi');await ui.click('Połącz automatycznie przez Wi-Fi');
 await ui.click('Przerwij odczyt i rozłącz adapter');loading.resolve({createWifiTransport:async()=>{opened++;throw Error('must not open');}});await flush();
 assert.equal(opened,0);assert.equal(ui.starts,0);
});


test('an unnamed paired adapter never displays or remembers its MAC as its name',async()=>{
 const address='AA:BB:CC:DD:EE:FF';const ui=harness({pairedDevices:[{id:address,name:address,rssi:null}]});
 await ui.click('Znajdź adapter Bluetooth');assert.equal(ui.labels.some(v=>v.includes(address)),false);
 await ui.click('Adapter Bluetooth 2');
 const saved=ui.storedWrites.find(v=>v.key==='vehiclesensex:ble-profile:v1');assert.equal(JSON.parse(saved.value).adapterName,'Adapter Bluetooth');
});
test('restored adapter names that are identifiers stay hidden in the normal reconnect action',async()=>{
 const address='AA:BB:CC:DD:EE:FF';const ui=harness({runEffects:true,storage:{'vehiclesensex:ble-profile:v1':JSON.stringify({deviceId:address,adapterName:address,serviceUUID:'',writeUUID:'',notifyUUID:''}),'vehiclesensex:last-transport:v1':'classic'}});
 await ui.hydrate();assert.equal(ui.labels.some(v=>v.includes(address)),false);assert.ok(ui.labels.includes('Połącz ponownie: Adapter Bluetooth'));
});
test('cancelled BLE module loading never invokes native scanning or permission requests',async()=>{
 const loading=deferred();let scans=0;const ui=harness({bleModule:Object.assign(loading.promise,{__esModule:true})});
 await ui.click('Znajdź adapter Bluetooth');await ui.click('Przerwij odczyt i rozłącz adapter');
 loading.resolve({scanDevices:async()=>{scans++;return async()=>{};}});await flush();assert.equal(scans,0);
});
test('cancelled Classic module loading never reads bonded devices in either search entry point',async()=>{
 for(const advanced of [false,true]){
  const loading=deferred();let reads=0;const ui=harness({classicModule:Object.assign(loading.promise,{__esModule:true})});
  if(advanced)await ui.click('Ustawienia zaawansowane');
  await ui.click(advanced?'Pokaż sparowane urządzenia':'Znajdź adapter Bluetooth');await ui.click('Przerwij odczyt i rozłącz adapter');
  loading.resolve({listClassicDevices:async()=>{reads++;return [];}});await flush();assert.equal(reads,0);
 }
});
test('blur and refocus during scan cleanup cannot revive the old connection attempt',async()=>{
 const cleanup=deferred();const ui=harness({scanStop:()=>cleanup.promise});await ui.click('Znajdź adapter Bluetooth');await ui.connect();
 ui.blur();ui.refocus();cleanup.resolve();await flush();assert.equal(ui.factoryCalls,0);assert.equal(ui.starts,0);
});
test('automatic Wi-Fi waits for the saved custom endpoint even after the user selects the Wi-Fi tab',async()=>{
 const hydration=deferred();const ui=harness({runEffects:true,storage:{'vehiclesensex:wifi-profile:v1':hydration.promise}});
 await ui.hydrate();await ui.click('Wi-Fi');await ui.click('Połącz automatycznie przez Wi-Fi');assert.equal(ui.wifiCalls.length,0);
 hydration.resolve(JSON.stringify({host:'192.168.4.1',port:12345,adapterName:'Custom adapter'}));await flush();
 assert.equal(ui.wifiCalls[0].profile.host,'192.168.4.1');assert.equal(ui.wifiCalls[0].profile.port,12345);assert.equal(ui.starts,1);
});


test('the ECU explorer scans each discovered scope and saves completed results without replacing history',async()=>{
 const ui=harness({records:[{...report,id:'saved'}]});await ui.connect();
 assert.equal(ui.inventory.cards.length,2);ui.inventory.onScanAll();await flush();
 assert.equal(ui.inventory.cards.filter(card=>card.origin==='session').length,2);
 assert.ok(ui.scanOptions.every(options=>options.extended&&options.identification));
 ui.inventory.onSaveAll();await flush();assert.equal(ui.commits,1);
 assert.equal(ui.data.diagnostics.length,3);assert.ok(ui.data.diagnostics.some(record=>record.id==='saved'));
 assert.deepEqual(ui.data.diagnostics.filter(record=>record.id.startsWith('new-')).map(record=>record.ecu.responseId),['7E8','7E9']);
});

test('opening an ECU explanation does not select it and its explicit read requests identification',async()=>{
 const ui=harness();await ui.connect();assert.equal(ui.scanOptions.length,0);
 ui.inventory.onRead('7E9');await flush();assert.equal(ui.scanOptions.length,1);assert.equal(ui.scanOptions[0].identification,true);
 assert.equal(ui.inventory.cards.find(card=>card.ecu.responseId==='7E9').snapshot.ecu.responseId,'7E9');
});

test('cancelling a multi-ECU scan keeps completed results and rejects a late result from the next ECU',async()=>{
 const pending=deferred();let selections=0;const ui=harness({selectEcu:()=>++selections===2?pending.promise:Promise.resolve()});await ui.connect();
 ui.inventory.onScanAll();await flush();assert.equal(ui.inventory.cards.filter(card=>card.snapshot).length,1);
 await ui.click('Przerwij odczyt i rozłącz adapter');pending.resolve();await flush();
 assert.equal(ui.inventory.connected,false);assert.equal(ui.inventory.cards.length,1);assert.equal(ui.inventory.cards[0].ecu.responseId,'7E8');
 ui.inventory.onSaveAll();await flush();assert.equal(ui.data.diagnostics.length,1);assert.equal(ui.data.diagnostics[0].ecu.responseId,'7E8');
});

test('reconnecting and failing a new link preserves every completed unsaved ECU report',async()=>{
 let attempts=0;const link={adapterName:'ELM',disconnect:async()=>{},onDisconnected:()=>()=>{}};
 const ui=harness({createLink:()=>++attempts===1?link:Promise.reject(new Error('Connection refused'))});await ui.connect();ui.inventory.onScanAll();await flush();
 assert.equal(ui.inventory.unsavedCount,2);await ui.click('Rozłącz adapter');await ui.connect();
 assert.equal(ui.inventory.cards.length,2);assert.equal(ui.inventory.unsavedCount,2);assert.equal(ui.inventory.connected,false);
 ui.inventory.onSaveAll();await flush();assert.equal(ui.data.diagnostics.length,2);
});
