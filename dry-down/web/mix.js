import {parameters,ids} from './sound-map.js';

const node=(ctx,type,props={})=>Object.assign(ctx['create'+type](),props);
const gain=(ctx,n)=>{const g=ctx.createGain();g.gain.value=n;return g};
const wave=(ctx,drive,level)=>{
  const w=ctx.createWaveShaper();
  w.curve=Float32Array.from({length:8193},(_,i)=>level*Math.tanh(drive*(i/4096-1)));
  return w;
};
function room(ctx){
  const b=ctx.createBuffer(2,Math.ceil(3.6*ctx.sampleRate),ctx.sampleRate);
  let seed=52733;
  for(let ch=0;ch<2;ch++){
    const data=b.getChannelData(ch);
    let low=0;
    for(let i=0;i<data.length;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const t=i/ctx.sampleRate;
      low=.68*low+.32*(seed/2147483648-1);
      data[i]=low*Math.exp(-t*2.05)*Math.min(1,Math.max(0,t-.021)*31);
    }
  }
  const convolver=ctx.createConvolver();
  convolver.buffer=b;
  return convolver;
}
function change(param,target,at,first,lag=.09){
  if(first) param.setValueAtTime(target,at);
  else param.setTargetAtTime(target,at,lag);
}

// Each stereo procedural file is two mono parts, never a premixed performance.
export function createMix(ctx,sources,formula,config,at,offset=0,destination=ctx.destination){
  const sum=gain(ctx,.88), master=gain(ctx,config.master), gate=gain(ctx,0);
  const limiter=wave(ctx,1.42,.89);
  const space=room(ctx);
  const roomLevel=gain(ctx,1.55);
  space.connect(roomLevel).connect(sum);
  const hp=node(ctx,'BiquadFilter',{type:'highpass'});
  hp.frequency.value=28; hp.Q.value=.53;
  sum.connect(hp).connect(master).connect(limiter).connect(gate).connect(destination);
  gate.gain.setValueAtTime(0,at);
  gate.gain.linearRampToValueAtTime(1,at+.085);
  const players=[],layers=[],oscillators=[];
  let closed=false,first=true,closingAt,stopAt,held;
  const active=new Set();
  function add(id,time){
    active.add(id);
    const {buffer,recorded}=sources[id];
    const src=ctx.createBufferSource();
    src.buffer=buffer;
    src.loop=true;
    const pulse=gain(ctx,1), bed=gain(ctx,1), input=gain(ctx,1);
    if(recorded) src.connect(input);
    else {
      const parts=ctx.createChannelSplitter(2);
      src.connect(parts);
      parts.connect(pulse,0).connect(input);
      parts.connect(bed,1).connect(input);
    }
    const dry=gain(ctx,1), dirt=gain(ctx,0), filter=ctx.createBiquadFilter();
    filter.type='lowpass'; filter.Q.value=.46;
    input.connect(dry).connect(filter);
    input.connect(wave(ctx,4.7,.42)).connect(dirt).connect(filter);
    const level=gain(ctx,0), pan=ctx.createStereoPanner();
    const breathe=gain(ctx,1),tide=ctx.createOscillator(),swell=gain(ctx,0);
    // In the Fragile treatment the parts surface at different subdivisions of a sixteen-bar cycle.
    tide.frequency.value=[7,5,4,6,9,3,2,4][ids.indexOf(id)]/40;
    tide.connect(swell).connect(breathe.gain);
    tide.start(time);
    oscillators.push(tide);
    filter.connect(breathe).connect(level).connect(pan).connect(sum);
    const send=gain(ctx,0);
    pan.connect(send).connect(space);
    const spread=gain(ctx,0);
    level.connect(spread);
    // Opposing detuned sides with different delay rates. The centre stays dry.
    const depths=[];
    for(const side of [-1,1]){
      const delay=ctx.createDelay(.05), width=ctx.createStereoPanner();
      width.pan.value=side*.91;
      delay.delayTime.value=side===-1 ? .014 : .021;
      const lfo=ctx.createOscillator(), depth=gain(ctx,0);
      const rate=(side===1 ? .191 : .309)+ids.indexOf(id)*.017;
      lfo.frequency.value=rate;
      depth.gain.value=0;
      lfo.connect(depth).connect(delay.delayTime);
      spread.connect(delay).connect(width).connect(sum);
      lfo.start(time);
      depths.push(depth.gain);oscillators.push(lfo);
    }
    const echo=gain(ctx,0), tap=ctx.createDelay(1), opposite=ctx.createStereoPanner();
    tap.delayTime.value=(id==='t1'||id==='h3') ? .3125 : .46875;
    opposite.pan.value=id.startsWith('t') ? .67 : -.67;
    level.connect(echo).connect(tap).connect(opposite).connect(sum);
    opposite.connect(space);
    layers.push({id,pulse,bed,breathe,swell,filter,dry,dirt,pan,depths,spread,send,echo,level,recorded});
    src.start(time,(offset+(time-at))%buffer.duration);
    players.push(src);
  }

  for(const id of ids)if(sources[id] && formula[id])add(id,at);
  function update(frame,time,settings=config,doses=formula){
    if(closed) return;
    for(const id of ids)if(sources[id] && doses[id] && !active.has(id))add(id,time);
    change(master.gain,settings.master,time,first,.035);
    for(const l of layers){
      const m=parameters(l.id,doses,frame,settings);
      change(l.breathe.gain,1-.74*m.swell,time,first);
      change(l.swell.gain,m.swell,time,first);
      change(l.pulse.gain,Math.sin(m.attack*Math.PI/2),time,first);
      change(l.bed.gain,Math.cos(m.attack*Math.PI/2),time,first);
      change(l.filter.frequency,m.filter,time,first,.18);
      change(l.dry.gain,1-m.saturation,time,first);
      change(l.dirt.gain,m.saturation,time,first);
      change(l.pan.pan,m.pan,time,first,.22);
      change(l.send.gain,m.reverb,time,first,.22);
      change(l.echo.gain,m.echo,time,first,.21);
      change(l.spread.gain,m.chorus*.54,time,first);
      for(const depth of l.depths) change(depth,.0029*m.chorus,time,first,.20);
      // Stop feeding the room before the master fade, allowing a short tail.
      // Leave room for a last legal application, even on minute 599.
      const release=Math.max(frame.lastDose>=590 ? .12 : 0,Math.min(1,(598-frame.tick)/8));
      change(l.level.gain,m.gain*release,time,first,m.gain ? .115 : .045);
    }

    first=false;
  }
  function end(time,fade=.11){
    // A new gesture can shorten an already releasing preview.
    if(closed && time+fade>=stopAt) return;
    held=closed ? held*(stopAt-time)/(stopAt-closingAt) : Math.min(1,Math.max(0,(time-at)/.085));
    closingAt=time;
    stopAt=time+fade;
    closed=true;
    gate.gain.cancelScheduledValues(time);
    gate.gain.setValueAtTime(held,time);
    gate.gain.linearRampToValueAtTime(0,stopAt);
    for(const source of [...players,...oscillators]) source.stop(time+fade+.01);
  }
  function dispose(){
    for(const n of [...players,...oscillators,space,sum,gate]) n.disconnect();
  }
  return {update,end,dispose,get layerCount(){return players.length;}};
}
