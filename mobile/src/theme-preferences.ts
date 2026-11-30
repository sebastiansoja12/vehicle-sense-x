export type ThemeMode='light'|'dark'|'sport';
export type ThemeColors={paper:string;surface:string;ink:string;muted:string;line:string;red:string;soft:string;green:string;primary:string;onPrimary:string};
export const themePalettes:Record<ThemeMode,ThemeColors>={
 light:{paper:'#f4f4ef',surface:'#ffffff',ink:'#222b2b',muted:'#59645f',line:'#dce0d8',red:'#a3362c',soft:'#eaece4',green:'#326146',primary:'#222b2b',onPrimary:'#ffffff'},
 dark:{paper:'#0f1920',surface:'#19272f',ink:'#edf3f2',muted:'#a8bec2',line:'#3e545c',red:'#f79e91',soft:'#243b43',green:'#90d2ab',primary:'#b4d7d3',onPrimary:'#102522'},
 sport:{paper:'#101116',surface:'#1b1c24',ink:'#f7f1f4',muted:'#c1b5be',line:'#48414c',red:'#ff8a94',soft:'#2f2029',green:'#9bd6a7',primary:'#c52c39',onPrimary:'#ffffff'},
};
export const THEME_KEY='vehiclesensex:theme:v1';
type Storage={getItem:(key:string)=>Promise<string|null>;setItem:(key:string,value:string)=>Promise<void>};
type Preference={mode:ThemeMode;loading:boolean;saving:boolean;error:string};
const isTheme=(value:unknown):value is ThemeMode=>value==='light'||value==='dark'||value==='sport';
export function createThemePreference(storage:Storage){
 let state:Preference={mode:'light',loading:true,saving:false,error:''};
 const listeners=new Set<()=>void>();let loadPromise:Promise<void>|undefined;
 function update(patch:Partial<Preference>){state={...state,...patch};listeners.forEach(listener=>listener());}
 return {
  getSnapshot:()=>state,
  subscribe(listener:()=>void){listeners.add(listener);return ()=>{listeners.delete(listener);};},
  load(){return loadPromise??= (async()=>{try{const raw=await storage.getItem(THEME_KEY);let value:unknown;try{value=raw===null?null:JSON.parse(raw);}catch{value=null;}update({mode:isTheme(value)?value:'light',loading:false});}catch{update({loading:false,error:'Nie udało się odczytać motywu. Możesz wybrać go ponownie.'});}})();},
  async select(mode:ThemeMode){
   if(state.loading||state.saving||!isTheme(mode))return;
   update({saving:true,error:''});
   try{await storage.setItem(THEME_KEY,JSON.stringify(mode));update({mode,saving:false});}
   catch{update({saving:false,error:'Nie udało się zapisać motywu. Spróbuj ponownie.'});}
  },
 };
}
