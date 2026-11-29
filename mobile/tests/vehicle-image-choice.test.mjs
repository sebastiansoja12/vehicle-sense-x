import test from 'node:test';
import assert from 'node:assert/strict';
import {loadVehicleImageChoice,saveVehicleImageChoice,vehicleImageIdentity} from '../src/vehicle-image-choice.ts';
const car={id:'car',make:'BMW',model:'320i',year:2020,vin:'PRIVATE_VIN',plate:'PRIVATE_PLATE'};
const photo={id:123,title:'BMW 320i.jpg',uri:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/BMW.jpg/960px-BMW.jpg',page:'https://commons.wikimedia.org/wiki/File:BMW_320i.jpg',author:'Jane Doe',license:'CC BY-SA 4.0'};
function storage(){const data=new Map();return {data,getItem:async key=>data.get(key)??null,setItem:async(key,value)=>{data.set(key,value);},removeItem:async key=>{data.delete(key);}};}
test('a chosen model photograph and attribution survive reopening only for the same vehicle identity',async()=>{
 const db=storage();await saveVehicleImageChoice(car,photo,db);assert.deepEqual(await loadVehicleImageChoice(car,db),photo);
 for(const changed of [{id:'other'},{model:'330i'},{make:'Toyota'},{year:2021}])assert.equal(await loadVehicleImageChoice({...car,...changed},db),null);
 const raw=JSON.stringify([...db.data]);assert.ok(!raw.includes('PRIVATE'));assert.ok(!vehicleImageIdentity(car).includes('PRIVATE'));
 await saveVehicleImageChoice(car,null,db);assert.equal(await loadVehicleImageChoice(car,db),null);
});
test('stored selections cannot inject external image hosts, missing credit or a different model',async()=>{
 const db=storage();await saveVehicleImageChoice(car,photo,db);const key=[...db.data.keys()][0],valid=db.data.get(key);
 for(const change of [{uri:'https://evil.example/car.jpg'},{page:'javascript:alert(1)'},{author:''},{license:''},{id:-1}]){
  const value=JSON.parse(valid);value.image={...photo,...change};db.data.set(key,JSON.stringify(value));await assert.rejects(loadVehicleImageChoice(car,db));
 }
 db.data.set(key,'{broken');await assert.rejects(loadVehicleImageChoice(car,db));
 await assert.rejects(saveVehicleImageChoice(car,{...photo,uri:'https://evil.example/a.jpg'},db));
});
test('failed writes preserve the prior choice and can be retried',async()=>{
 const db=storage();await saveVehicleImageChoice(car,photo,db);
 const failing={...db,setItem:async()=>{throw new Error('disk full');}};
 await assert.rejects(saveVehicleImageChoice(car,{...photo,id:456},failing));assert.deepEqual(await loadVehicleImageChoice(car,db),photo);
 await saveVehicleImageChoice(car,{...photo,id:456},db);assert.equal((await loadVehicleImageChoice(car,db)).id,456);
});

test('an old pending removal cannot delete a newer choice from another mounted profile',async()=>{
 const db=storage();await saveVehicleImageChoice(car,photo,db);let release;
 const gate=new Promise(resolve=>{release=resolve;});const original=db.removeItem;
 db.removeItem=async key=>{await gate;await original(key);};
 const removing=saveVehicleImageChoice(car,null,db),changed={...car,model:'330i'};
 const saving=saveVehicleImageChoice(changed,{...photo,id:456},db);release();await Promise.all([removing,saving]);
 assert.equal((await loadVehicleImageChoice(changed,db))?.id,456);
});
test('restoring after a pending write waits for that write instead of showing stale metadata',async()=>{
 const db=storage();let release;const gate=new Promise(resolve=>{release=resolve;});const original=db.setItem;
 db.setItem=async(key,value)=>{await gate;await original(key,value);};
 const saving=saveVehicleImageChoice(car,photo,db);const restoring=loadVehicleImageChoice(car,db);release();await saving;
 assert.deepEqual(await restoring,photo);
});
