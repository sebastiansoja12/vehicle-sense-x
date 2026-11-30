import {useEffect,useState} from 'react';
import {AppState,Text} from 'react-native';
import {useApp} from './AppProvider';
import {useSignals} from './SignalProvider';
import {buildHomeWidgetPayload,emptyHomeWidgetPayload} from './user-signals';
import {publishHomeWidgets} from './home-widgets';
import {useTheme} from './theme';
export function WidgetSync(){const {styles:s}=useTheme();
 const {data}=useApp(),{prefs,ready,corrupt}=useSignals(),[error,setError]=useState('');
 useEffect(()=>{
  if(!ready)return;let mounted=true;
  function sync(){const enabled=prefs.widgetsEnabled&&!corrupt;void publishHomeWidgets(enabled?buildHomeWidgetPayload(data,Date.now()):emptyHomeWidgetPayload()).then(supported=>{if(mounted)setError(enabled&&!supported?'Widgety wymagają nowej natywnej kompilacji Android/iOS.':'');},()=>{if(mounted)setError('Nie udało się zaktualizować lub wyczyścić widgetów. Otwórz centrum powiadomień i spróbuj ponownie.');});}
  sync();const subscription=AppState.addEventListener('change',state=>{if(state==='active')sync();});return()=>{mounted=false;subscription.remove();};
 },[data,prefs.widgetsEnabled,ready,corrupt]);
 return error?<Text accessibilityRole="alert" style={[s.error,{paddingHorizontal:22}]}>{error}</Text>:null;
}
