import test from 'node:test';
import assert from 'node:assert/strict';
import { chromaKeyRGBA, featherMask, smoothTransform, analyzeLuma, proxyProfile, nearestMulticamAngle, applyColorWheelsRGBA } from '../src/engine/media-processing.js';

test('chroma key removes matching color and preserves distant pixels',()=>{
  const input=new Uint8ClampedArray([0,255,0,255, 255,0,0,255]);
  const out=chromaKeyRGBA(input,{r:0,g:255,b:0,tolerance:20,softness:30});
  assert.equal(out[3],0);
  assert.equal(out[7],255);
});
test('chroma key does not mutate its input',()=>{
  const input=new Uint8ClampedArray([0,255,0,255]);
  chromaKeyRGBA(input);
  assert.equal(input[3],255);
});
test('feather mask averages neighboring coverage',()=>{
  const out=featherMask(new Uint8ClampedArray([0,0,0,255,0,0,0,0,0]),3,3,1);
  assert.ok(out[4]>0 && out[4]<255);
});
test('transform smoothing damps sudden movement',()=>{
  const out=smoothTransform([{x:0,y:0,rotation:0},{x:100,y:0,rotation:0}],.75);
  assert.equal(out[1].x,25);
});
test('luma analysis returns the requested histogram size',()=>{
  const out=analyzeLuma({data:new Uint8ClampedArray([255,255,255,255,0,0,0,255]),width:2,height:1},16);
  assert.equal(out.histogram.length,16);
  assert.equal(out.histogram.reduce((a,b)=>a+b,0),2);
});
test('proxy profile preserves aspect ratio within 1280px',()=>{
  const out=proxyProfile(3840,2160);
  assert.deepEqual([out.width,out.height],[1280,720]);
});
test('multicam helper chooses nearest synchronized angle',()=>{
  assert.equal(nearestMulticamAngle([{syncOffset:0},{syncOffset:9}],8),1);
});

test('neutral color wheels preserve source pixels',()=>{
  const input=new Uint8ClampedArray([80,120,160,255]);
  const out=applyColorWheelsRGBA(input);
  assert.deepEqual([...out],[80,120,160,255]);
});
test('lift color wheel changes shadows without mutating input',()=>{
  const input=new Uint8ClampedArray([24,24,24,255]);
  const out=applyColorWheelsRGBA(input,{lift:'#ff8080'});
  assert.ok(out[0]>input[0]);
  assert.equal(out[3],255);
  assert.equal(input[0],24);
});
