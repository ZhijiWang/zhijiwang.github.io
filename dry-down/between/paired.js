import {parseCorpus} from '../engine/parse.js';
import {parseReadings,gap} from './readings.js';
import {showNotes} from './notes.js';

const el=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const strip=el('strip'),poem=el('poem');
const rows=new Map();

// One immutable token index per DOM node. The English strip owns the clock.
function build(row,parent){
  const line=document.createElement('div');
  line.className='fragment paired';
  line.lang=row.lang;
  line.dataset.id=row.id;
  const nodes=row.tokens.map((word,id)=>{
    const n=document.createElement('span');
    n.textContent=word;
    n.dataset.token=row.id+'.'+id;
    line.append(n);
    return n;
  });
  parent.after(line);
  const item={row,line,nodes,parent};
  rows.set(row.parent,item);
  layout(item);
  return item;
}

function layout(item){
  const {line,row,nodes}=item;
  if(!line.clientWidth)return;
  const css=getComputedStyle(line);
  const height=parseFloat(css.lineHeight);
  const widths=nodes.map(n=>n.getBoundingClientRect().width);
  const space=.20*parseFloat(css.fontSize);
  let count=1;
  item.targets=row.stages.map(({ids})=>{
    let x=0,y=0;
    const targets=new Map();
    for(const [k,i] of ids.entries()){
      const next=ids[k+1];
      const mark=/^[.、。，]$/u;
      const reserve=mark.test(row.tokens[next]) ? widths[next] : 0;
      const padding=gap(row,i,k)?space:0;
      if(x && !mark.test(row.tokens[i]) && x+padding+widths[i]+reserve>line.clientWidth+.01){
        x=0;y++;
      }else x+=padding;
      targets.set(i,'translate('+x+'px,'+height*y+'px)');
      x+=widths[i];
    }
    count=Math.max(count,y+1);
    return targets;
  });
  line.style.height=count*height+'px';
  setStage(item,item.stage,false);
}
function setStage(item,stage,motion){
  const {line,nodes,targets}=item;
  const old=targets[item.stage],next=targets[stage];
  const returning=next && (!old || next.size>old.size);
  for(const [id,n] of nodes.entries()){
    const position=next?.get(id);
    n.style.transition=!motion?'none':
      position && !old?.has(id)?'opacity 1.2s ease-out '+(old?'0.8s':'0s'):
      returning?'transform 1s ease-in-out, opacity 0.8s':
      'opacity 1.65s ease-in-out, transform 2.4s ease-in-out 2.5s';
    if(position)n.style.transform=position;
    n.style.opacity=position?'1':'0';
  }
  line.dataset.stage=stage??'absent';
  item.stage=stage;
}
function reset(){
  rows.clear();
  el('notes').close();
  el('entries').replaceChildren();
  el('notesButton').hidden=true;
}

async function start(){
  const get=async path=>{
    const response=await fetch(new URL(path,import.meta.url));
    if(!response.ok)throw Error(path+' unavailable');
    return response.text();
  };
  const [source,english]=await Promise.all([get('readings.json'),get('../corpus/corpus.txt')]);
  const readings=parseReadings(source,parseCorpus(english));
  const references=JSON.parse(await get('references.json'));
  for(const row of readings)row.links=row.sources.map(id=>references[id]);
  await Promise.all(['23px "EB Garamond"','20px "Noto Serif JP"','20px "Noto Serif SC"'].map(f=>document.fonts.load(f)));
  await import('../web/ui.js');
  let previous;
  for(const id of ['again','clear'])el(id).addEventListener('click',()=>{reset();previous=null;});
  const resize=()=>{for(const item of rows.values())layout(item);};
  let width=0;
  new ResizeObserver(()=>{
    if(strip.clientWidth && strip.clientWidth!==width){width=strip.clientWidth;resize();}
  }).observe(strip);
  reduced.addEventListener('change',resize);
  document.fonts.addEventListener('loadingdone',resize);
  document.addEventListener('drydown:frame',({detail:f})=>{
    const end=f.tick===600;
    if(!end && previous?.tick===600){el('notes').close();el('entries').replaceChildren();}
    const motion=!!previous && previous.tick!==600 && f.playing && f.speed===1 && !reduced.matches;
    if(!end){
      for(const row of readings){
        const parent=strip.querySelector('[data-id="'+row.parent+'"]');
        if(!parent)continue;
        const item=rows.get(row.parent)??build(row,parent);
        const stage=f.stages[row.parent];
        if(previous?.tick===600)layout(item);
        if(item.stage!==stage || !motion && previous?.playing)setStage(item,stage,motion);
        item.line.style.opacity=parent.style.opacity;
        item.line.style.transition=parent.style.transition;
      }
    }
    // Only the accessible, exact-string region is printed. Its English nodes
    // are recreated by the English UI whenever its visible reading changes.
    const active=Array.from(strip.querySelectorAll('.fragment:not(.paired)')).filter(n=>{
      const key=n.dataset.id;
      return Number.isInteger(f.stages[key]) || f.accords[key];
    });
    for(const row of readings){
      const stage=f.stages[row.parent];
      if(stage===null)continue;
      const parent=poem.children[active.findIndex(n=>n.dataset.id===row.parent)];
      if(!parent || parent.querySelector('.paired'))continue;
      const span=document.createElement('span');
      span.className='paired';span.lang=row.lang;span.dataset.id=row.id;
      span.textContent=row.stages[stage].text;
      parent.append(span);
    }
    const selected=readings.filter(r=>rows.has(r.parent));
    el('notesButton').hidden=!end || !selected.length;
    el('notesButton').onclick=end?()=>showNotes(selected,f.stages):null;
    previous=f;
  });
}
await start().catch(error=>{
  el('error').hidden=false;el('error').textContent='Could not load paired readings. '+error.message;
});
