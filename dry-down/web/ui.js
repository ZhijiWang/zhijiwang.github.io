import {parseCorpus} from '../engine/parse.js';
import {simulate} from '../engine/simulate.js';
import {END,LIMIT,TOTAL,MIN,MAX} from '../engine/params.js';

import {participantAudio} from './audio.js';
import {transport} from './transport.js';
import {createStrip} from './render.js';

const $ = id=>document.getElementById(id);
const load = async name=>{
  const res=await fetch('corpus/'+name+'.txt');
  if (!res.ok) throw Error(res.statusText);
  return res.text();
};
let sound, corpus, formula={}, run, minute=0, lastReading, strip, instant=false;
const player=transport(tick=>show(tick));
const time=t=>[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':');
const pad=n=>String(n).padStart(2,'0');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const controls=new Map();
const speed=()=>1;
function button(text,label,action) {
  const b=document.createElement('button');
  b.textContent=text;
  b.setAttribute('aria-label',label);
  b.onclick=action;
  return b;
}
function begin(e){
  if(!e.isTrusted || $('begin').hidden)return;
  $('begin').hidden=true;
  $('listen').hidden=false;
  sound.start();
  if(e.currentTarget===$('begin'))$('t1').querySelector('.name').focus({preventScroll:true});
}
function setupMaterial({id,material}) {
  const change=(delta,event)=>{
    begin(event);
    const next=(formula[id]||0)+delta;
    if(next) formula[id]=next;
    else delete formula[id];
    if(speed()===1) sound.drop(id,event.isTrusted,{...formula},delta);
    update();
  };
  const row=document.createElement('div');
  row.className='material';
  row.id=id;
  const name=button(material,material,e=>change(1,e));
  name.className='name';
  const minus=button('−','Remove one drop of '+material,e=>change(-1,e));
  const plus=button('+','Add one drop of '+material,e=>change(1,e));
  plus.className=minus.className='adjust';
  const count=document.createElement('span');
  count.className='dose';
  const marks=document.createElement('span');
  marks.className='marks';
  marks.setAttribute('aria-hidden','true');
  for(let i=0;i<TOTAL;i++) marks.append(document.createElement('i'));
  row.append(name,marks,minus,count,plus);
  controls.set(id,{name,minus,count,plus,marks,material});
  $('materials').append(row);
}
function update() {
  const n=Object.keys(formula).length;
  const total=Object.values(formula).reduce((a,b)=>a+b,0);
  for(const [id,row] of controls) {
    const dose=formula[id]||0;
    row.name.disabled=row.plus.disabled=total>=TOTAL || (!dose && n>=MAX);
    row.minus.disabled=!dose;
    row.count.textContent=dose;
    row.minus.setAttribute('aria-label','Remove one drop of '+row.material+', '+dose+' remaining');
    row.plus.setAttribute('aria-label','Add one drop of '+row.material+', '+dose+' selected');
    row.name.setAttribute('aria-label',row.material+', '+dose+' drops. Add one drop');
    row.name.closest('.material').classList.toggle('selected',dose>0);
    Array.from(row.marks.children).forEach((mark,i)=>mark.classList.toggle('filled',i<dose));
  }
  $('counts').textContent=pad(total)+' / '+TOTAL+' drops';
  $('hint').textContent=total===TOTAL && n<MIN?'Use at least 3 materials':n===MAX && total<TOTAL?'6 materials selected':'';
  $('apply').disabled=total!==TOTAL || n<MIN || n>MAX;
  $('clear').disabled=!total;
  $('listen').disabled=!total || speed()!==1 || $('mute').getAttribute('aria-pressed')==='true';
}
function summary(){
  $('doses').replaceChildren();
  $('imprint').replaceChildren();
  for(const {id,material} of corpus.ingredients){
    const n=run.formula[id];
    if(!n) continue;
    const dt=document.createElement('dt'), dd=document.createElement('dd');
    dt.textContent=material;
    dd.textContent=n+(n===1?' drop':' drops');
    $('doses').append(dt,dd);
    const group=document.createElement('span');
    for(let i=0;i<n;i++) group.append(document.createElement('i'));
    $('imprint').append(group);
  }
  $('times').textContent=run.reapplyTicks.length?
    'Reapplied at '+run.reapplyTicks.map(time).join(' and ')+' (model time).':'No reapplications.';
}

function show(tick){
  const ending=tick===END, wasEnd=minute===END;
  const frame=run.frames[tick];
  const animate=player.playing && speed()===1 && !instant && !reduced.matches && !wasEnd;
  minute=tick;
  document.body.dataset.stage=ending?'trace':'performance';
  $('number').textContent=ending?'III':'II';
  $('phase').textContent=ending?'Final trace':'Performance';
  $('modelTime').textContent=time(tick);
  $('keep').hidden=$('details').hidden=!ending;
  if(ending) strip.finish();
  else strip.draw(frame,animate,instant || wasEnd);
  const reading=frame.lines.map(l=>l.text).join('\n');
  if(reading!==lastReading || wasEnd!==ending){
    lastReading=reading;
    $('poem').replaceChildren(...frame.lines.map(l=>{
      const p=document.createElement('p');
      p.textContent=l.text;
      if(l.stage===undefined) p.className='accord';
      return p;
    }));
    if(ending && !reading) {
      const status=document.createElement('small');
      status.className='empty';
      status.textContent='No surviving lines.';
      $('poem').append(status);
    }
  }
  $('reapply').hidden=ending || !frame.canReapply || tick<=(run.reapplyTicks.at(-1)??-1) || run.reapplyTicks.length>=LIMIT;
  if(ending && !wasEnd) $('heading').focus({preventScroll:true});
  // Observers receive copies, never mutable simulation data.
  document.dispatchEvent(new CustomEvent('drydown:frame',{detail:Object.freeze({
    tick, stages:Object.freeze({...frame.stages}), accords:Object.freeze({...frame.accords}),
    reapplied:frame.reapplied, playing:player.playing, speed:speed()
  })}));
}
function reset(){
  const returning=!!run;
  sound.reset();
  player.reset();
  run=null;
  lastReading=null;
  minute=0;
  formula={};
  document.body.dataset.stage='compose';
  $('compose').hidden=false;
  $('reading').hidden=true;
  strip.clear();
  $('poem').replaceChildren();
  $('phase').textContent='Composition';
  update();
  if(returning) {
    $('composition').focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}
$('apply').onclick=event=>{
  run=simulate(corpus,{...formula});
  $('compose').hidden=true;
  $('reading').hidden=false;
  document.body.dataset.stage='performance';
  sound.attach(run,event.isTrusted);
  strip.setup(run.formula);
  strip.bind(run);
  summary();
  player.play(speed());
  $('heading').focus({preventScroll:true});
  window.scrollTo(0,0);
};
$('reapply').onclick=()=>{
  if(!run) return;
  // Sample monotonic time even if a delayed timer has left the last paint stale.
  player.refresh();
  if($('reapply').hidden) return;
  run=simulate(corpus,run.formula,[...run.reapplyTicks,minute]);
  sound.attach(run,true);
  strip.bind(run);
  summary();
  show(minute);
  $('heading').focus({preventScroll:true});
};
$('again').onclick=$('clear').onclick=reset;
$('begin').onclick=begin;
$('listen').onclick=e=>sound.listen(e.isTrusted,{...formula});
$('keep').onclick=()=>{if(minute===END) window.print();};
for(const action of document.querySelectorAll('[data-open]')) {
  action.onclick=()=>$(action.dataset.open).showModal();
}
try {
  corpus=parseCorpus(await load('corpus'));
  for(const i of corpus.ingredients) setupMaterial(i);
  strip=createStrip($('strip'),corpus);
  sound=participantAudio(corpus,$('mute'),$('audioStatus'),$('listen'),update);
  reset();
} catch(e) {
  $('error').hidden=false;
  $('error').textContent='Could not load local files. '+e.message;
}
