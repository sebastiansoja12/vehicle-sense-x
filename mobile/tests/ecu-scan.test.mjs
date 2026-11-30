import test from 'node:test';
import assert from 'node:assert/strict';
import {scanDiscoveredEcus} from '../src/obd/ecu-scan.ts';
import {Elm327Driver} from '../src/obd/driver.ts';
import {EcuSelectionRequired} from '../src/obd/can.ts';
function fixture({wrong=false,fail=false}={}){
 const sent=[];let selected=null,headers=false;
 const driver=new Elm327Driver({send:async command=>{
  sent.push(command);
  if(command==='ATZ')return 'ELM327 v2.3>';
  if(command==='ATDPN')return 'A6>';
  if(command==='ATH1')headers=true;
  if(command==='ATSH7E0')selected='7E8';if(command==='ATSH7E1')selected='7E9';
  if(command==='ATRV')return '12.6V>';
  if(command.startsWith('AT'))return 'OK>';
  if(command==='0100')return !headers?'41 00 00 10 00 00>':selected?`${selected} 06 41 00 00 10 00 00 00>`:'7E8 06 41 00 00 10 00 00 00\r7E9 06 41 00 00 10 00 00 00>';
  if(command==='010C'){if(fail&&selected==='7E9')throw new Error('Adapter disconnected');return `${wrong&&selected==='7E9'?'7E8':selected} 04 41 0C 1A F8 00 00 00>`;}
  if(command==='03'||command==='07'||command==='0A')return `${selected} 02 ${command==='03'?'43':command==='07'?'47':'4A'} 00 00 00 00 00 00>`;
  if(command==='0900')return `${selected} 06 49 00 00 00 00 00 00>`;
  if(command==='020200')return 'NO DATA>';
  throw new Error('Unexpected command '+command);
 }},'Hardware protocol fixture');
 return {driver,sent};
}
async function discover(f){await f.driver.initialize();let ecus;await assert.rejects(f.driver.readSnapshot('car'),error=>{assert.ok(error instanceof EcuSelectionRequired);ecus=error.ecus;return true;});return ecus;}
test('batch scan physically selects every actual responder and delivers independent extended snapshots',async()=>{
 const f=fixture(),ecus=await discover(f),completed=[],progress=[];
 const result=await scanDiscoveredEcus(f.driver,'car',ecus,{onSnapshot:s=>completed.push(s),onEcu:(e,i,total)=>progress.push([e.responseId,i,total])});
 assert.equal(result.length,2);assert.deepEqual(completed.map(s=>s.ecu.responseId),['7E8','7E9']);assert.equal(completed[0].extended.identification.status,'available');assert.deepEqual(progress,[['7E8',0,2],['7E9',1,2]]);
 assert.ok(f.sent.includes('ATCRA7E8'));assert.ok(f.sent.includes('ATCRA7E9'));assert.equal(f.sent.includes('04'),false);assert.equal(f.sent.includes('0902'),false);
});
test('cancellation preserves the completed ECU and does not select another module',async()=>{
 const f=fixture(),ecus=await discover(f),completed=[];let cancelled=false;
 await assert.rejects(scanDiscoveredEcus(f.driver,'car',ecus,{isCancelled:()=>cancelled,onSnapshot:s=>{completed.push(s);cancelled=true;}}),/przerwan/i);
 assert.equal(completed.length,1);assert.equal(f.sent.includes('ATSH7E1'),false);
});
test('a failed or wrong-scope response stops scanning without emitting a partial ECU result',async()=>{
 for(const options of [{wrong:true},{fail:true}]){
  const f=fixture(options),ecus=await discover(f),completed=[];
  await assert.rejects(scanDiscoveredEcus(f.driver,'car',ecus,{onSnapshot:s=>completed.push(s)}));assert.equal(completed.length,1);assert.equal(completed[0].ecu.responseId,'7E8');
 }
});
test('invalid and repeated scopes are rejected before sending any transport command',async()=>{
 for(const ecus of [[],[{protocol:6,responseId:'7DF'}],[{protocol:6,responseId:'7E8'},{protocol:6,responseId:'7E8'}]]){
  const f=fixture();await assert.rejects(scanDiscoveredEcus(f.driver,'car',ecus));assert.equal(f.sent.length,0);
 }
});
