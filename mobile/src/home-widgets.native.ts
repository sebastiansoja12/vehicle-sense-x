import {requireOptionalNativeModule} from 'expo';
import type {HomeWidgetPayload} from './user-signals';
let queue:Promise<unknown>=Promise.resolve();
export function publishHomeWidgets(payload:HomeWidgetPayload):Promise<boolean>{
 const next=queue.catch(()=>{}).then(async()=>{
  if(!requireOptionalNativeModule('ExpoWidgets'))return false;
  const results=await Promise.allSettled([
   import('./widgets/DiagnosticWidget').then(m=>m.default.updateSnapshot(payload.diagnostic)),
   import('./widgets/ServiceWidget').then(m=>m.default.updateSnapshot(payload.service)),
  ]);
  const failures=results.filter(r=>r.status==='rejected').map(r=>r.reason);
  if(failures.length)throw new AggregateError(failures,failures.map(e=>e instanceof Error?e.message:String(e)).join('; '));
  return true;
 });
 queue=next;return next;
}
