import type {Elm327Driver,DiagnosticProgress} from './driver.ts';
import {validCanEcu} from './can.ts';
import type {CanEcu} from './can.ts';
import type {DiagnosticSnapshot} from './types.ts';
import {validateDiagnosticSnapshot} from './types.ts';
import {ObdError} from './protocol.ts';
import {ecuScope} from './ecu-explorer.ts';
type ScanCallbacks={onSnapshot?:(snapshot:DiagnosticSnapshot)=>void;onEcu?:(ecu:CanEcu,index:number,total:number)=>void;isCancelled?:()=>boolean;onProgress?:(progress:DiagnosticProgress)=>void};
export async function scanDiscoveredEcus(driver:Elm327Driver,vehicleId:string,ecus:CanEcu[],options:ScanCallbacks={}):Promise<DiagnosticSnapshot[]>{
 if(!vehicleId.trim()||vehicleId.length>200||!ecus.length||ecus.length>255||!ecus.every(validCanEcu)||new Set(ecus.map(ecuScope)).size!==ecus.length)throw new ObdError('Wybierz sterowniki z rzeczywistego wykrywania CAN.','unsupported');
 const check=()=>{if(options.isCancelled?.())throw new ObdError('Skan sterowników przerwany. Ukończone raporty zachowano.');};
 const completed:DiagnosticSnapshot[]=[];
 for(const [index,ecu] of ecus.entries()){
  check();options.onEcu?.(ecu,index,ecus.length);check();
  await driver.selectEcu(ecu.responseId);check();
  const snapshot=await driver.readSnapshot(vehicleId,{extended:true,identification:true,onProgress:options.onProgress});check();
  if(!validateDiagnosticSnapshot(snapshot)||snapshot.source!=='obd'||snapshot.vehicleId!==vehicleId||!snapshot.ecu||ecuScope(snapshot.ecu)!==ecuScope(ecu))throw new ObdError('Raport nie odpowiada wybranemu sterownikowi.','ambiguous');
  completed.push(snapshot);options.onSnapshot?.(snapshot);
 }
 check();return completed;
}
