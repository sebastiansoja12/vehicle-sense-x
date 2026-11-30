import {useEffect} from 'react';
import {Stack} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import {SafeAreaProvider,SafeAreaView} from 'react-native-safe-area-context';
import {AppProvider} from '../AppProvider';
import {AutomotiveProvider} from '../AutomotiveProvider';
import {NotificationSync} from '../NotificationSync';
import {SignalProvider} from '../SignalProvider';
import {WidgetSync} from '../WidgetSync';
import {CarDisplaySync} from '../CarDisplaySync';
import {TripRecorderProvider} from '../TripRecorder';
import {useTheme,loadTheme} from '../theme';
import {AppChrome} from '../AppChrome';
export default function Layout(){const {styles:s,colors,mode,loading}=useTheme();useEffect(()=>{void loadTheme();},[]);if(loading)return <SafeAreaProvider><SafeAreaView style={s.fill}/></SafeAreaProvider>;return <SafeAreaProvider><AppProvider><SignalProvider><AutomotiveProvider><TripRecorderProvider><SafeAreaView style={s.fill} edges={['top','left','right']}><AppChrome><NotificationSync/><WidgetSync/><CarDisplaySync/><Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:colors.paper}}}><Stack.Screen name="(tabs)"/><Stack.Screen name="cockpit"/><Stack.Screen name="vehicle-evidence"/><Stack.Screen name="insights"/><Stack.Screen name="diagnostic-comparison"/><Stack.Screen name="workshops"/><Stack.Screen name="parts"/><Stack.Screen name="maintenance"/><Stack.Screen name="health"/><Stack.Screen name="analytics"/><Stack.Screen name="assistant"/><Stack.Screen name="accessories"/><Stack.Screen name="settings"/><Stack.Screen name="notifications"/><Stack.Screen name="privacy"/><Stack.Screen name="catalog-sources"/></Stack></AppChrome><StatusBar style={mode==='light'?'dark':'light'}/></SafeAreaView></TripRecorderProvider></AutomotiveProvider></SignalProvider></AppProvider></SafeAreaProvider>;}
