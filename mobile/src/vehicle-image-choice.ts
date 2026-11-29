import type {Vehicle} from './domain.ts';
import type {VehicleImage} from './vehicle-images.ts';
import {validVehicleImage} from './vehicle-images.ts';
type Identity=Pick<Vehicle,'id'|'make'|'model'|'year'>;
export type ImageChoiceStorage={getItem:(key:string)=>Promise<string|null>;setItem:(key:string,value:string)=>Promise<unknown>;removeItem:(key:string)=>Promise<unknown>};
const queues=new WeakMap<ImageChoiceStorage,Map<string,Promise<void>>>();
function ordered<T>(storage:ImageChoiceStorage,storageKey:string,operation:()=>Promise<T>):Promise<T>{
 let queue=queues.get(storage);if(!queue){queue=new Map();queues.set(storage,queue);}
 const result=(queue.get(storageKey)??Promise.resolve()).then(operation);
 const done=result.then(()=>{},()=>{});queue.set(storageKey,done);
 void done.then(()=>{if(queue!.get(storageKey)===done)queue!.delete(storageKey);});return result;
}
export const vehicleImageIdentity=(vehicle:Identity)=>JSON.stringify([vehicle.id,vehicle.make,vehicle.model,vehicle.year]);
function key(vehicle:Identity){if(!vehicle.id||vehicle.id.length>200)throw new Error('Nieprawidłowy profil samochodu.');return 'vehiclesensex:vehicle-illustration:v1:'+encodeURIComponent(vehicle.id);}
export async function loadVehicleImageChoice(vehicle:Identity,storage:ImageChoiceStorage):Promise<VehicleImage|null>{
 return ordered(storage,key(vehicle),async()=>{
 const raw=await storage.getItem(key(vehicle));if(raw===null)return null;
 try{
  if(raw.length>8192)throw new Error();const value:unknown=JSON.parse(raw);
  if(!value||typeof value!=='object'||Array.isArray(value))throw new Error();
  const data=value as Record<string,unknown>;
  if(data.version!==1||typeof data.identity!=='string'||!validVehicleImage(data.image))throw new Error();
  return data.identity===vehicleImageIdentity(vehicle)?data.image:null;
 }catch{throw new Error('Nie można odtworzyć zapisanego zdjęcia modelu. Wybierz je ponownie.');}
 });
}
export async function saveVehicleImageChoice(vehicle:Identity,image:VehicleImage|null,storage:ImageChoiceStorage):Promise<void>{
 if(image!==null&&!validVehicleImage(image))throw new Error('Nieprawidłowe zdjęcie modelu lub brak informacji o licencji.');
 const storageKey=key(vehicle);
 if(image===null){await ordered(storage,storageKey,async()=>{await storage.removeItem(storageKey);});return;}
 const {id,title,uri,page,author,license}=image;
 const raw=JSON.stringify({version:1,identity:vehicleImageIdentity(vehicle),image:{id,title,uri,page,author,license}});
 await ordered(storage,storageKey,async()=>{await storage.setItem(storageKey,raw);});
}
