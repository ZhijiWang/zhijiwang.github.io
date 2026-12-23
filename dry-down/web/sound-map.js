import {shape} from './identity.js';
import {apply,step,reapply} from '../engine/model.js';
import {snapshot} from '../engine/simulate.js';
import {END} from '../engine/params.js';

// balance, filter ceiling, drive mix, chorus, room send, position, articulation
const palette={
  t1:[1.02,9000,.22,.74,.30,-.34,.76],
  t2:[.88,6100,.12,.51,.26,.23,.50],
  t3:[1.24,7800,.20,.08,.10,-.03,.92],
  h1:[.84,6700,.04,.28,.29,.07,.84],
  h2:[.48,7400,.06,.56,.47,.41,.57],
  h3:[.99,4400,.45,.56,.27,-.26,.54],
  b1:[.91,940,.17,.10,.11,0,.29],
  b2:[.95,4100,.18,.48,.30,.19,.36]
};
export const ids=Object.keys(palette);
export const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
export function preset(){
  const layers={};
  for(const [id,[gain,filter,saturation,chorus,reverb]] of Object.entries(palette)){
    layers[id]={gain,filter,saturation,chorus,reverb};
  }
  return {version:1,treatment:'A',edition:'B',master:.84,layers};
}
// Read the existing engine, never reconstruct decay or eligibility in audio code.
export function soundFrames(corpus,formula,ticks=[]){
  let s=apply(corpus,formula);
  const frames=[];
  for(let tick=0;tick<=END;tick++){
    if(tick) s=step(corpus,s);
    if(ticks.includes(tick)) s=reapply(corpus,s);
    frames.push({...snapshot(corpus,s),c:s.c,lastDose:s.doseTick});
  }
  return frames;
}
export function audition(corpus,doses) {
  const s={tick:0,c:{},formula:doses,reapplied:0};
  for(const id of ids) s.c[id]=doses[id]||0;
  return {...snapshot(corpus,s),c:s.c};
}
export function parameters(id,formula,frame,config) {
  const {gain,filter,saturation,chorus,reverb}=config.layers[id];
  const dose=formula[id]||0;
  const c=frame.c[id]||0;
  const stage=frame.stages[id];
  const on=dose>0 && c>0 && Number.isInteger(stage) && frame.tick<END;
  const age=clamp(c/Math.max(1,dose),0,1);
  const energy=Math.sqrt(age);
  const light=(.27+.73*energy)*(1-.135*(stage??3));
  const pair=(frame.accords.a1 && (id==='t1'||id==='h3')) ||
             (frame.accords.a2 && (id==='t2'||id==='b1'));
  const balance=palette[id][6];
  const emphasis=balance;
  const presence=on?(.24+.76*energy)*(1-.105*stage):0;
  return shape(id,{
    gain:.66*gain*presence*Math.pow(dose/5,.46),
    filter:Math.max(210,filter*light),
    saturation:saturation*light,
    chorus:chorus*(.23+.77*light),
    swell:0,
    pan:palette[id][5]*(.42+.58*energy),
    reverb:reverb*(.13+.87*light),
    attack:emphasis*(.28+.72*light),
    echo:on && pair ? .24 : 0
  },frame,config);
}
