import {Column,Text} from '@expo/ui/jetpack-compose';
import {background,fillMaxSize,paddingAll} from '@expo/ui/jetpack-compose/modifiers';
import {createWidget} from 'expo-widgets';
import type {HomeWidgetView} from '../user-signals';
const Layout=(props:HomeWidgetView)=>{
 'widget';
 return <Column modifiers={[fillMaxSize(),background('#142531'),paddingAll(12)]}>
  <Text color="#a6c6c6" style={{fontSize:11}} maxLines={1}>{props.heading}</Text>
  <Text color="#f0f4ef" style={{fontSize:16,fontWeight:"bold"}} maxLines={1}>{props.vehicle}</Text>
  <Text color="#e7b798" style={{fontSize:15,fontWeight:"600"}} maxLines={2}>{props.value}</Text>
  <Text color="#d2deda" style={{fontSize:11}} maxLines={2}>{props.detail}</Text>
  <Text color="#a6b6b7" style={{fontSize:9}} maxLines={2}>{props.stamp}</Text>
 </Column>;
};
export default createWidget('VehicleSenseXDiagnostic',Layout,{vehicle:'VehicleSenseX',heading:'Widgety wyłączone',value:'Otwórz aplikację',detail:'Włącz dane widgetów w powiadomieniach.',stamp:'Brak udostępnionych danych'});
