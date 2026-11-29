import {Animated,Easing} from 'react-native';
export function animateCarMarker(marker:Animated.ValueXY,point:{x:number;y:number},reduced:boolean):()=>void{
 marker.stopAnimation();
 if(reduced){marker.setValue(point);return()=>marker.stopAnimation();}
 const motion=Animated.timing(marker,{toValue:point,duration:300,easing:Easing.out(Easing.cubic),useNativeDriver:true,isInteraction:false});
 motion.start();return()=>motion.stop();
}
export function animateCarAppearance(value:Animated.Value,reduced:boolean):()=>void{
 value.stopAnimation();value.setValue(reduced?1:0);
 if(reduced)return()=>value.stopAnimation();
 const motion=Animated.timing(value,{toValue:1,duration:320,easing:Easing.out(Easing.cubic),useNativeDriver:true,isInteraction:false});
 motion.start();return()=>motion.stop();
}
