import test from 'node:test';
import assert from 'node:assert/strict';
import {carStageLayout,carAnimationState} from '../src/car-animation.ts';
test('diagnostic markers and wheel centers use the same responsive projection as the car drawing',()=>{
 for(const width of [120,220,320,600,1200]){
  const layout=carStageLayout(width);
  for(const [x,y] of [[177,199],[478,199],[458,142],[534,161]]){
   const p=layout.project(x,y);assert.ok(p.x>=0&&p.x<=width);assert.ok(p.y>=0&&p.y<=layout.height);
   assert.ok(Math.abs(layout.project(x+10,y).x-p.x-10*layout.scale)<1e-9);
  }
 }
});
test('wheel animation requires measured Live speed or an explicitly labelled preview',()=>{
 for(const speed of [null,0,-1,NaN,Infinity])assert.equal(carAnimationState({active:true,speed,preview:false,busy:false,reduced:false}).wheelDuration,null);
 assert.ok(carAnimationState({active:true,speed:40,preview:false,busy:false,reduced:false}).wheelDuration>0);
 assert.equal(carAnimationState({active:false,speed:40,preview:false,busy:false,reduced:false}).wheelDuration,null);
 const preview=carAnimationState({active:false,speed:null,preview:true,busy:false,reduced:false});assert.equal(preview.demo,true);assert.ok(preview.wheelDuration>0);
 for(const extra of [{reduced:true},{busy:true}])assert.equal(carAnimationState({active:false,speed:null,preview:true,busy:false,reduced:false,...extra}).wheelDuration,null);
});
