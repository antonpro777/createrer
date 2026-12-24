// CINEMORA media-processing primitives. These functions are deterministic building blocks
// for the preview/export pipeline; advanced GPU/AI algorithms are not implied by these helpers.
export function chromaKeyRGBA(data,{r=0,g=255,b=0,tolerance=70,softness=35,spill=0}={}) {
  const out=new Uint8ClampedArray(data);
  for(let i=0;i<out.length;i+=4){
    const dr=out[i]-r,dg=out[i+1]-g,db=out[i+2]-b;
    const distance=Math.hypot(dr,dg,db);
    const alpha=Math.max(0,Math.min(1,(distance-tolerance)/Math.max(1,softness)));
    out[i+3]=Math.round(out[i+3]*alpha);
    if(spill>0){const excess=Math.max(0,out[i+1]-Math.max(out[i],out[i+2]));out[i+1]=Math.max(0,out[i+1]-excess*Math.min(1,spill/100))}
  }
  return out;
}
export function featherMask(mask,width,height,radius=2){
  const src=new Uint8ClampedArray(mask),dst=new Uint8ClampedArray(mask.length),r=Math.max(1,Math.floor(radius));
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){let sum=0,n=0;for(let yy=Math.max(0,y-r);yy<=Math.min(height-1,y+r);yy++)for(let xx=Math.max(0,x-r);xx<=Math.min(width-1,x+r);xx++){sum+=src[yy*width+xx];n++}dst[y*width+x]=sum/n}
  return dst;
}
export function smoothTransform(samples,amount=.75){
  if(!samples.length)return [];
  let previous={...samples[0]};
  return samples.map((sample,index)=>{if(index===0)return previous;const next={};for(const key of ['x','y','rotation'])next[key]=(previous[key]??0)*amount+(sample[key]??0)*(1-amount);previous=next;return next});
}
export function analyzeLuma(imageData,bins=64){
  const histogram=new Uint32Array(bins),{data,width,height}=imageData;
  for(let i=0;i<data.length;i+=4){const y=.2126*data[i]+.7152*data[i+1]+.0722*data[i+2];histogram[Math.min(bins-1,Math.floor(y/256*bins))]++}
  return {histogram,width,height};
}
export function proxyProfile(width,height){
  const scale=Math.min(1,1280/Math.max(width,height));
  return {width:Math.max(2,Math.round(width*scale/2)*2),height:Math.max(2,Math.round(height*scale/2)*2),codec:'H.264 proxy',note:'Proxy generation requires the FFmpeg worker/native backend.'};
}
export function nearestMulticamAngle(angles,time){
  return angles.map((angle,index)=>({angle,index,delta:Math.abs((angle.syncOffset||0)-time)})).sort((a,b)=>a.delta-b.delta)[0]?.index??0;
}

export function applyColorWheelsRGBA(data,{lift='#808080',gamma='#808080',gain='#808080'}={}) {
  const out=new Uint8ClampedArray(data);
  const parse=color=>[1,3,5].map(i=>(parseInt((color||'#808080').slice(i,i+2),16)-128)/127);
  const l=parse(lift),m=parse(gamma),h=parse(gain);
  for(let i=0;i<out.length;i+=4){
    const y=(.2126*out[i]+.7152*out[i+1]+.0722*out[i+2])/255;
    const shadows=(1-y)*(1-y),midtones=4*y*(1-y),highlights=y*y;
    for(let c=0;c<3;c++)out[i+c]=Math.max(0,Math.min(255,Math.round(out[i+c]+255*(l[c]*.22*shadows+m[c]*.18*midtones+h[c]*.22*highlights))));
  }
  return out;
}
