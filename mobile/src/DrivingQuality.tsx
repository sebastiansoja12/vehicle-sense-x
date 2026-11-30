import {useMemo} from 'react';
import {View,Text} from 'react-native';
import type {TripRecord} from './trips';
import {buildDrivingQuality} from './driving-quality';
import {Section,Stat,Empty,number} from './ui';
import {useTheme} from './theme';

export function DrivingQuality({trips,vehicleId}:{trips:TripRecord[];vehicleId:string}){const {styles:s}=useTheme();
 const result=useMemo(()=>{try{return {data:buildDrivingQuality(trips,vehicleId),error:''};}catch(e){return {data:null,error:e instanceof Error?e.message:String(e)};}},[trips,vehicleId]);
 const q=result.data;
 return <Section title="Jakość danych jazdy">
  <Text style={[s.fine,{marginTop:12}]}>Podsumowanie całej historii GPS wybranego samochodu</Text>
  {!q?<Text accessibilityRole="alert" style={s.error}>{result.error}</Text>:<>
   <Text style={s.fine}>Trasy GPS: {q.tripCount} · pominięte wpisy ręczne: {q.manualExcludedCount} · bez pomiaru dystansu: {q.missingDistanceTrips}</Text>
   {q.tripCount===0?<Empty title="Brak danych GPS do podsumowania" description="Wpisy ręczne nie zawierają pomiaru prędkości ani zdarzeń. Zarejestruj rzeczywisty przejazd GPS."/>:<>
    <View style={[s.stats,{marginTop:16}]}>
     <Stat label="Dystans poprawnych odcinków" value={q.distanceM===null?'—':number(q.distanceM/1000,2)} unit="km"/>
     <Stat label="Czas poprawnego śladu" value={q.traceCoveragePercent===null?'—':number(q.traceCoveragePercent,1)} unit="%"/>
     <Stat label="Czas z pomiarem prędkości" value={q.speedCoveragePercent===null?'—':number(q.speedCoveragePercent,1)} unit="%"/>
     <Stat label="Średnia w poprawnych odcinkach" value={q.averageObservedKmh===null?'—':number(q.averageObservedKmh,1)} unit="km/h"/>
     <Stat label="Przyspieszenia GPS" value={q.accelerationEvents===null?'—':number(q.accelerationEvents)}/>
     <Stat label="Hamowania GPS" value={q.brakingEvents===null?'—':number(q.brakingEvents)}/>
    </View>
    <Text style={s.fine}>Zapisany czas: {number(q.elapsedS/60,1)} min · poprawne odcinki: {number(q.observedS/60,1)} min · pary z pomiarem prędkości: {number(q.speedMeasuredS/60,1)} min</Text>
    <Text style={s.fine}>Poprawne punkty: {q.acceptedPoints} · odrzucone: {q.rejectedPoints} · trasy z pomiarem zdarzeń: {q.measuredEventTrips}/{q.tripCount}</Text>
    <Text style={[s.muted,{marginTop:10}]}>Średnia obejmuje dystans i czas poprawnych odcinków, bez przerw. Procenty odnoszą się do sumy zapisanych czasów tras, również przerw. Zdarzenia liczymy tylko dla par zmierzonych prędkości co 1–10 s; brak pomiaru oznacza „—”. Niska liczba zdarzeń przy małym pokryciu nie potwierdza płynnej jazdy.</Text>
   </>}
  </>}
 </Section>;
}
