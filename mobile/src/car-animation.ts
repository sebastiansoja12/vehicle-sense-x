export function carStageLayout(width:number){
 const safeWidth=Number.isFinite(width)&&width>0?width:300;
 const height=Math.max(125,Math.min(220,safeWidth*.4375)),scale=Math.min(safeWidth/640,height/280);
 const left=(safeWidth-640*scale)/2,top=(height-280*scale)/2;
 return {height,scale,project:(x:number,y:number)=>({x:left+x*scale,y:top+y*scale})};
}
export function carAnimationState({active,speed,preview,busy,reduced}:{active:boolean;speed:number|null;preview:boolean;busy:boolean;reduced:boolean}){
 const demo=preview&&!active&&!busy;
 const moving=active&&speed!==null&&Number.isFinite(speed)&&speed>0&&speed<=255;
 return {demo,pulse:!reduced&&(active||demo),scan:busy&&!reduced,wheelDuration:!reduced&&!busy&&(moving||demo)?demo?1500:Math.max(450,Math.round((2400-speed!*8)/100)*100):null};
}
