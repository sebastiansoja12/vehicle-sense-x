import {useEffect,useState} from 'react';
import {AccessibilityInfo,Animated,AppState,Text,View} from 'react-native';
import {useIsFocused} from 'expo-router';
import Svg,{Circle,G,Path,Rect,Line} from 'react-native-svg';
import {useTheme} from '../theme';
import {Button} from '../ui';
import type {EcuRole} from './ecu-explorer';

function Mechanism({role,color}:{role:EcuRole;color:string}){
 return <Svg width={116} height={90} viewBox="0 0 116 90" fill="none" stroke={color} strokeWidth={2.4}>
  {role==='engine'||role==='powertrain'?<G><Path d="M16 22H80V60H26V45H16Z M80 30H99V52H80 M31 11H65 M48 11V22 M31 60V72H73V60"/><Rect x={36} y={31} width={24} height={12} rx={2}/><Path d="M48 43V59L63 67"/><Circle cx={70} cy={70} r={7}/><Path d="M23 28L29 33M64 28L70 33"/></G>
  :role==='transmission'?<G><Path d="M22 12H94V78H22Z M35 25H81 M35 65H81"/><Circle cx={46} cy={45} r={15}/><Circle cx={74} cy={45} r={10}/><Circle cx={46} cy={45} r={5}/><Path d="M46 24V30 M46 60V66 M25 45H31 M61 45H67 M31 30L36 35 M56 55L61 60"/></G>
  :role==='brakes'?<G><Circle cx={57} cy={45} r={32}/><Circle cx={57} cy={45} r={18}/><Circle cx={57} cy={45} r={5}/><Path d="M75 17L91 27V55L78 63 M35 23L40 28 M31 48H38 M46 68L49 61 M65 27L63 33"/></G>
  :role==='airbag'?<G><Path d="M29 20V70H78 M40 36L56 48L65 67 M39 39L30 59 M49 48H78 M60 72H88"/><Circle cx={39} cy={23} r={8}/><Path d="M65 23Q96 20 96 43Q96 64 74 59Q60 48 65 23Z"/></G>
  :role==='battery'?<G><Rect x={18} y={23} width={78} height={47} rx={5}/><Path d="M96 36H103V57H96 M29 16H44 M68 16H83 M39 35V55 M29 45H49 M66 45H84"/></G>
  :role==='body'?<G><Path d="M20 63V41L35 21H77L95 42V63Z M26 41H90 M39 27L32 40 M72 27L82 40 M52 23V62 M61 23V62"/><Rect x={26} y={61} width={17} height={11} rx={3}/><Rect x={75} y={61} width={17} height={11} rx={3}/><Path d="M9 38L17 41 M99 41L108 38 M11 52H18 M98 52H106"/></G>
  :<G><Rect x={31} y={18} width={54} height={54} rx={5}/><Rect x={42} y={29} width={32} height={32} rx={3}/>{[38,49,60,71].map(x=><G key={x}><Line x1={x} y1={9} x2={x} y2={18}/><Line x1={x} y1={72} x2={x} y2={81}/></G>)}<Path d="M21 30H31 M21 45H31 M21 60H31 M85 30H95 M85 45H95 M85 60H95"/></G>}
 </Svg>;
}
export function EcuDiagram({role,steps}:{role:EcuRole;steps:readonly string[]}){
 const {styles:s,colors}=useTheme(),focused=useIsFocused();
 const[reduced,setReduced]=useState(true),[foreground,setForeground]=useState(AppState.currentState==='active'),[paused,setPaused]=useState(false),[signal]=useState(()=>new Animated.Value(0));
 useEffect(()=>{
  let active=true,changed=false;
  const motion=AccessibilityInfo.addEventListener('reduceMotionChanged',value=>{changed=true;if(active)setReduced(value);});
  void AccessibilityInfo.isReduceMotionEnabled().then(value=>{if(active&&!changed)setReduced(value);}).catch(()=>{});
  const app=AppState.addEventListener('change',value=>setForeground(value==='active'));
  return()=>{active=false;motion.remove();app.remove();};
 },[]);
 const running=focused&&foreground&&!reduced&&!paused;
 useEffect(()=>{
  signal.stopAnimation();signal.setValue(0);
  if(!running)return()=>signal.stopAnimation();
  const animation=Animated.loop(Animated.sequence([
   Animated.timing(signal,{toValue:1,duration:1000,useNativeDriver:true,isInteraction:false}),
   Animated.timing(signal,{toValue:0,duration:1000,useNativeDriver:true,isInteraction:false}),
  ]));
  animation.start();return()=>animation.stop();
 },[signal,running]);
 return <View style={{gap:12,padding:16,borderWidth:1,borderColor:colors.line,borderRadius:12,backgroundColor:colors.paper}}>
  <View style={s.between}><Text style={s.kicker}>Jak działa ten moduł</Text><Text style={s.fine}>Schemat edukacyjny</Text></View>
  <View accessible accessibilityLabel={`${steps.join('. ')}. Schemat edukacyjny, bez pomiaru OBD.`} style={{alignItems:'center',gap:8}}>
   <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants"><Mechanism role={role} color={colors.primary}/></View>
   <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{flexDirection:'row',alignItems:'center',gap:8,width:'100%'}}>
    {[0,1,2].map(index=><View key={index} style={{flex:1,alignItems:'center',gap:8}}><Animated.View style={{width:index===1?42:26,height:index===1?42:26,borderWidth:1,borderRadius:index===1?8:20,borderColor:colors.primary,backgroundColor:colors.soft,alignItems:'center',justifyContent:'center',opacity:running?signal.interpolate({inputRange:[0,1],outputRange:index===1?[.4,1]:[1,.4]}):1}}><Text style={[s.fine,{color:colors.ink}]}>{index===1?'ECU':index===0?'IN':'OUT'}</Text></Animated.View><Text style={[s.fine,{textAlign:'center'}]}>{steps[index]}</Text></View>)}
   </View>
  </View>
  <Text style={s.fine}>Ilustracja pokazuje ogólny przepływ sygnałów. Ruch nie pochodzi z czujników i nie uruchamia podzespołów samochodu.</Text>
  <Button label={paused?'Wznów animację':'Zatrzymaj animację'} secondary disabled={reduced} onPress={()=>setPaused(value=>!value)}/>
  {reduced&&<Text style={s.fine}>Widok statyczny — systemowe ograniczenie ruchu lub niepotwierdzone ustawienie dostępności.</Text>}
 </View>;
}
