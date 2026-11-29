import {useEffect,useMemo,useRef,useState} from 'react';
import {keyValue} from './key-value';
import {loadVehicleImageChoice,saveVehicleImageChoice,vehicleImageIdentity} from './vehicle-image-choice';
import type {Vehicle} from './domain';
import type {VehicleImage} from './vehicle-images';
export type VehicleImageChoice={chosen:VehicleImage|null;loading:boolean;saving:boolean;error:string;choose:(image:VehicleImage|null)=>Promise<void>};
export function useVehicleImage(vehicle:Vehicle):VehicleImageChoice{
 const {id,make,model,year}=vehicle;const profile=useMemo(()=>({id,make,model,year}),[id,make,model,year]);
 const identity=vehicleImageIdentity(profile),mounted=useRef(false),writing=useRef(false);
 const[state,setState]=useState<{identity:string;chosen:VehicleImage|null;ready:boolean}>({identity,chosen:null,ready:false});
 const[saving,setSaving]=useState(false),[error,setError]=useState('');
 useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;};},[]);
 useEffect(()=>{let active=true;void loadVehicleImageChoice(profile,keyValue).then(chosen=>{if(active){setState({identity,chosen,ready:true});}},()=>{if(active){setState({identity,chosen:null,ready:true});setError('Nie udało się wczytać zapisanego zdjęcia. Możesz wybrać je ponownie.');}});return()=>{active=false;};},[identity,profile]);
 async function choose(image:VehicleImage|null){
  if(writing.current||!state.ready||state.identity!==identity)return;
  writing.current=true;setSaving(true);setError('');
  try{await saveVehicleImageChoice(profile,image,keyValue);if(mounted.current)setState(previous=>previous.identity===identity?{identity,chosen:image,ready:true}:previous);}
  catch{if(mounted.current)setError('Nie udało się zapisać wyboru na urządzeniu. Poprzednie zdjęcie zachowano. Spróbuj ponownie.');}
  finally{writing.current=false;if(mounted.current)setSaving(false);}
 }
 return {chosen:state.identity===identity?state.chosen:null,loading:state.identity!==identity||!state.ready,saving,error,choose};
}
