import {ids} from './sound-map.js';

// No author audio is sent to a server. Only the bundled FLAC parts use local URLs.
const bank=new Map();
export async function original(ctx,id){
  if(!bank.has(id)) bank.set(id,(async()=>{
    const response=await fetch(new URL('./voices/'+id+'.flac',import.meta.url));
    if(!response.ok) throw Error('No procedural source for '+id);
    const buffer=await ctx.decodeAudioData(await response.arrayBuffer());
    if(buffer.numberOfChannels!==2 || Math.abs(buffer.duration-40)>.01) throw Error('Unexpected part length');
    return {buffer,recorded:false};
  })().catch(e=>{bank.delete(id);throw e}));
  return bank.get(id);
}
export async function loadBank(ctx,files={},warn=()=>{},selected=ids){
  const result={};
  await Promise.all(selected.map(async id=>{
    try {result[id]=await original(ctx,id);}
    catch {warn(id+' unavailable. Continuing without this layer.');}
  }));
  return result;
}
