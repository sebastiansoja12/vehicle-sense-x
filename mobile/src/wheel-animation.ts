import {Animated,Easing} from 'react-native';
export function animateCarWheels(wheel:Animated.Value,duration:number|null):()=>void{
 let disposed=false,current:ReturnType<typeof Animated.timing>|null=null;
 wheel.stopAnimation(value=>{
  if(disposed||duration===null)return;
  const phase=Number.isFinite(value)?((value%1)+1)%1:0;
  wheel.setValue(phase);
  current=Animated.timing(wheel,{toValue:1,duration:Math.max(1,Math.round(duration*(1-phase))),easing:Easing.linear,useNativeDriver:true,isInteraction:false});
  current.start(({finished})=>{
   if(!finished||disposed)return;
   wheel.setValue(0);current=Animated.loop(Animated.timing(wheel,{toValue:1,duration,easing:Easing.linear,useNativeDriver:true,isInteraction:false}));current.start();
  });
 });
 return()=>{disposed=true;current?.stop();wheel.stopAnimation();};
}
