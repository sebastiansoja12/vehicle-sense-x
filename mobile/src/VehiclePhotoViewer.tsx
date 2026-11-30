import {useLayoutEffect,useMemo,useRef,useState} from 'react';
import {Image,Linking,Modal,Platform,Pressable,ScrollView,StyleSheet,Text,useWindowDimensions,View} from 'react-native';
import type {ScrollViewInstance} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import type {CockpitPhoto} from './CockpitVehicle';
type Props={photos:CockpitPhoto[];initialId:string;reduced:boolean;onClose:()=>void;onChoose?:(id:string)=>void;chosenId?:string;busy?:boolean;error?:string};
export function VehiclePhotoViewer({photos,initialId,reduced,onClose,onChoose,chosenId,busy=false,error=''}:Props){
 const[index,setIndex]=useState(()=>Math.max(0,photos.findIndex(photo=>photo.id===initialId))),[loaded,setLoaded]=useState<string|null>(null),[failed,setFailed]=useState<string|null>(null),[sourceError,setSourceError]=useState('');
 const {height,width}=useWindowDimensions();
 const[zoom,setZoom]=useState<1|2>(1),[frameWidth,setFrameWidth]=useState(()=>Math.max(1,Math.min(1100,width)-34));
 const horizontalPan=useRef<ScrollViewInstance>(null),verticalPan=useRef<ScrollViewInstance>(null);
 const[natural,setNatural]=useState<{uri:string;width:number;height:number}|null>(null);
 const[attempt,setAttempt]=useState(0);
 const frameHeight=Math.max(180,Math.min(580,height*.53)),photo=photos[index];
 const request=useMemo(()=>({uri:photo?.uri,zoom,frameWidth,attempt}),[photo?.uri,zoom,frameWidth,attempt]);
 const activeRequest=useRef<typeof request|null>(null);
 useLayoutEffect(()=>{activeRequest.current=request;return()=>{activeRequest.current=null;};},[request]);
 if(!photo)return null;
 const unavailable=failed===photo.uri,ready=loaded===photo.uri&&!unavailable,chosen=chosenId===photo.id;
 const size=natural?.uri===photo.uri?natural:{width:frameWidth,height:frameHeight},fit=Math.min(frameWidth/size.width,frameHeight/size.height);
 const imageWidth=size.width*fit*zoom,imageHeight=size.height*fit*zoom,panWidth=Math.max(frameWidth,imageWidth),panHeight=Math.max(frameHeight,imageHeight);
 function move(offset:number){setIndex(value=>Math.max(0,Math.min(photos.length-1,value+offset)));setZoom(1);setSourceError('');}
 const rememberSize=(width:unknown,height:unknown)=>{if(activeRequest.current!==request)return false;if(typeof width!=="number"||!Number.isFinite(width)||width<=0||typeof height!=="number"||!Number.isFinite(height)||height<=0)return false;setNatural({uri:photo.uri,width,height});return true;};
 const centerHorizontal=()=>horizontalPan.current?.scrollTo({x:(panWidth-frameWidth)/2,y:0,animated:false});
 const centerVertical=()=>verticalPan.current?.scrollTo({x:0,y:(panHeight-frameHeight)/2,animated:false});
 async function source(){if(!photo.page)return;try{await Linking.openURL(photo.page);}catch{setSourceError('Nie udało się otworzyć strony źródłowej zdjęcia.');}}
 const button=(label:string,action:()=>void,disabled=false,primary=false,selected?:boolean)=><Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{disabled,...(selected===undefined?{}:{selected})}} disabled={disabled} onPress={action} style={[s.button,(primary||selected)&&s.primary,disabled&&{opacity:.45}]}><Text style={s.buttonText}>{label}</Text></Pressable>;
 return <Modal visible animationType={reduced?'none':'fade'} onRequestClose={onClose}><SafeAreaView style={s.screen}>
  <View style={s.header}><View style={{flex:1,gap:4}}><Text style={s.kicker}>FOTOGRAFIA SAMOCHODU</Text><Text accessibilityRole="header" style={s.title}>Przyjrzyj się modelowi</Text></View>{button('Zamknij podgląd zdjęcia',onClose)}</View>
  <ScrollView contentContainerStyle={s.content}>
   <Text accessibilityLiveRegion="polite" style={s.caption}>{photo.label}{photos.length>1?` · ${index+1} / ${photos.length}`:''}</Text>
   <View style={[s.frame,{height:frameHeight}]} onLayout={event=>setFrameWidth(Math.max(1,event.nativeEvent.layout.width-2))}>
    {unavailable?<View style={s.fallback}><Text accessibilityRole="alert" style={s.caption}>Nie udało się wczytać zdjęcia. Sprawdź połączenie z internetem.</Text>{button('Ponów wczytanie zdjęcia',()=>{setAttempt(n=>n+1);setFailed(null);setLoaded(null);setZoom(1);})}</View>:<><ScrollView key={`${photo.uri}:${zoom}:${frameWidth}`} ref={horizontalPan} horizontal nestedScrollEnabled bounces={false} onLayout={centerHorizontal} onContentSizeChange={centerHorizontal} style={{flex:1}}><ScrollView ref={verticalPan} nestedScrollEnabled bounces={false} onLayout={centerVertical} onContentSizeChange={centerVertical} style={{width:panWidth,height:frameHeight}} contentContainerStyle={{height:panHeight,alignItems:"center",justifyContent:"center"}}><Image accessibilityLabel={photo.label} source={{uri:photo.uri}} resizeMode="contain" style={{width:imageWidth,height:imageHeight}} onLoad={event=>{if(activeRequest.current!==request)return;setLoaded(photo.uri);const load=event?.nativeEvent as unknown as {source?:{width:number;height:number};target?:{naturalWidth:number;naturalHeight:number}};const width=load?.source?.width??load?.target?.naturalWidth,height=load?.source?.height??load?.target?.naturalHeight;if(!rememberSize(width,height)&&Platform.OS==="web"){/* RN Web retains the callback-based getSize API. */const getWebSize=Image.getSize as unknown as (uri:string,success:(width:number,height:number)=>void,failure:()=>void)=>void;getWebSize(photo.uri,rememberSize,()=>{});}}} onError={()=>{if(activeRequest.current===request)setFailed(photo.uri);}}/></ScrollView></ScrollView>{!ready&&<Text accessibilityLiveRegion="polite" style={s.loading}>Wczytywanie zdjęcia…</Text>}</>}
   </View>
   <View style={[s.controls,width<480&&{flexDirection:'column'}]}>{button('Dopasuj całe zdjęcie',()=>setZoom(1),!ready||busy,false,zoom===1)}{button('Powiększ zdjęcie 2×',()=>setZoom(2),!ready||busy,false,zoom===2)}</View>
   {zoom>1&&<Text accessibilityLiveRegion="polite" style={s.caption}>Powiększenie 2× · przesuń zdjęcie, aby obejrzeć detale. „Dopasuj całe zdjęcie” przywraca pełny kadr.</Text>}
   {photos.length>1&&<View style={[s.controls,width<480&&{flexDirection:'column'}]}>{button('Poprzednie zdjęcie',()=>move(-1),index===0||busy)}{button('Następne zdjęcie',()=>move(1),index===photos.length-1||busy)}</View>}
   <Text style={s.caption}>{photo.caption}</Text>{photo.credit&&<Text selectable style={s.credit}>{photo.credit}</Text>}
   {photo.page&&button('Autor i licencja zdjęcia ↗',()=>void source())}
   {onChoose&&button(busy?'Zapisywanie…':chosen?'Wybrano do kokpitu':'Użyj w kokpicie',()=>{if(ready&&!busy&&!chosen)onChoose(photo.id);},!ready||busy||chosen,true)}
   {(error||sourceError)!==''&&<Text accessibilityRole="alert" style={s.error}>{error||sourceError}</Text>}
  </ScrollView>
 </SafeAreaView></Modal>;
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:'#0c1922'},header:{padding:16,gap:12,flexDirection:'row',flexWrap:'wrap',alignItems:'center',borderBottomWidth:1,borderBottomColor:'#2e4550'},kicker:{fontSize:10,letterSpacing:1.5,color:'#9db7be'},title:{fontSize:19,fontWeight:'600',color:'#edf3ef'},content:{padding:16,paddingBottom:32,gap:16,width:'100%',maxWidth:1100,alignSelf:'center'},frame:{width:'100%',backgroundColor:'#07121a',borderRadius:16,overflow:'hidden',borderWidth:1,borderColor:'#2c424e'},fallback:{flex:1,justifyContent:'center',alignItems:'center',padding:20,gap:16},loading:{position:'absolute',bottom:12,left:12,padding:8,color:'#d8e7e5',backgroundColor:'#142530',fontSize:12},controls:{flexDirection:'row',flexWrap:'wrap',gap:10,justifyContent:'space-between'},button:{minHeight:44,padding:12,borderRadius:10,borderWidth:1,borderColor:'#48626d',justifyContent:'center',alignItems:'center'},primary:{backgroundColor:'#294d51',borderColor:'#a7cbc5'},buttonText:{fontSize:12,lineHeight:18,textAlign:'center',includeFontPadding:false,color:'#edf3ef'},caption:{fontSize:13,lineHeight:21,color:'#c5d6d8'},credit:{fontSize:12,lineHeight:20,color:'#a8c1c5'},error:{fontSize:12,lineHeight:20,color:'#e7cb94'}});
