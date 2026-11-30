import {Text,VStack} from '@expo/ui/swift-ui';
import {containerBackground,font,foregroundStyle,lineLimit,widgetURL} from '@expo/ui/swift-ui/modifiers';
import {createWidget} from 'expo-widgets';
import type {HomeWidgetView} from '../user-signals';
const Layout=(props:HomeWidgetView)=>{
 'widget';
 return <VStack alignment="leading" spacing={4} modifiers={[containerBackground('#142531','widget'),widgetURL('vehiclesensex:///diagnostics')]}>
  <Text modifiers={[font({size:11,weight:'semibold'}),foregroundStyle('#a6c6c6'),lineLimit(1)]}>{props.heading}</Text>
  <Text modifiers={[font({size:16,weight:'bold'}),foregroundStyle('#f0f4ef'),lineLimit(1)]}>{props.vehicle}</Text>
  <Text modifiers={[font({size:15,weight:'semibold'}),foregroundStyle('#e7b798'),lineLimit(2)]}>{props.value}</Text>
  <Text modifiers={[font({size:11}),foregroundStyle('#d2deda'),lineLimit(2)]}>{props.detail}</Text>
  <Text modifiers={[font({size:9}),foregroundStyle('#a6b6b7'),lineLimit(2)]}>{props.stamp}</Text>
 </VStack>;
};
export default createWidget('VehicleSenseXDiagnostic',Layout,{vehicle:'VehicleSenseX',heading:'Widgety wyłączone',value:'Otwórz aplikację',detail:'Włącz dane widgetów w powiadomieniach.',stamp:'Brak udostępnionych danych'});
