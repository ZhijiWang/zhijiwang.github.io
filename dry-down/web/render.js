// Each stage refers back to a stable subset of the first stage's token nodes.
const split=text=>text.match(/[\p{L}\p{M}\p{N}]+|[^\s\p{L}\p{M}\p{N}]/gu);
export function paths(stages) {
  const base=split(stages[0]);
  let previous=base.map((_,i)=>i);
  return stages.map(line=>{
    let cursor=0;
    previous=split(line).map(word=>{
      while(cursor<previous.length && base[previous[cursor]]!==word) cursor++;
      if(cursor===previous.length) throw Error('Stage is not a subsequence');
      return previous[cursor++];
    });
    return previous;
  });
}

function makeLine(id,slot,stages,accord) {
  const el=document.createElement('div');
  el.className='fragment'+(accord?' accord':'');
  el.dataset.id=id;
  const tokens=split(stages[0]).map(text=>{
    const node=document.createElement('span');
    node.textContent=text;
    el.append(node);
    return node;
  });
  const indices=paths(stages);
  return {id,slot,el,tokens,indices,accord};
}

// Absolute destinations keep the line box still through word loss and wrapping.
function measure(line) {
  const {el,tokens,indices}=line;
  const css=getComputedStyle(el);
  const height=parseFloat(css.lineHeight);
  const width=el.getBoundingClientRect().width;
  const space=parseFloat(css.fontSize)*0.20;
  const sizes=tokens.map(n=>n.getBoundingClientRect().width);
  let lines=1;
  line.layouts=indices.map(path=>{
    const positions=new Map();
    let x=0,y=0;
    for(const [k,i] of path.entries()) {
      const punctuation=!/\p{L}|\p{N}/u.test(tokens[i].textContent);
      if(!punctuation && x) {
        const next=tokens[path[k+1]];
        const extra=next && !/\p{L}|\p{N}/u.test(next.textContent)?sizes[path[k+1]]:0;
        if(x+space+sizes[i]+extra>width) { x=0; y++; }
        else x+=space;
      }
      positions.set(i,'translate('+x+'px,'+(height*y)+'px)');
      x+=sizes[i];
    }
    lines=Math.max(lines,y+1);
    return positions;
  });
  el.style.height=height*lines+'px';
}

function place(line,stage,motion) {
  const old=line.layouts[line.stage], next=line.layouts[stage];
  const returning=next && (!old || next.size>old.size);
  for(const [i,node] of line.tokens.entries()) {
    const target=next?.get(i);
    const entering=target && !old?.has(i);
    // Clear old transitions on seeks, endpoint changes and motion preference updates.
    node.style.transition=motion
      ? entering ? 'opacity 1.2s ease-out '+(old?'0.8s':'0s')
      : returning ? 'transform 1s ease-in-out, opacity 0.8s'
      : 'opacity 1.65s ease-in-out, transform 2.4s ease-in-out 2.5s'
      : 'none';
    if(target) node.style.transform=target;
    node.style.opacity=target?'1':'0';
  }
  line.stage=stage;
}

export function createStrip(root,corpus) {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let rows=[],last,force=false;
  function setup(formula){
    clear();
    const selected=corpus.ingredients.filter(i=>formula[i.id]);
    rows=selected.map(i=>makeLine(i.id,i.slot,i.stages,false));
    for(const a of corpus.accords) {
      if(!a.members.every(m=>formula[m.id])) continue;
      const slots=a.members.map(m=>selected.find(i=>i.id===m.id).slot);
      rows.push(makeLine(a.id,(slots[0]+slots[1])/2,[a.line],true));
    }
    rows.sort((a,b)=>a.slot-b.slot);
    root.replaceChildren(...rows.map(r=>r.el));
    layout();
  }
  function layout() {
    if(!root.clientWidth) return;
    for(const row of rows) measure(row);
    if(last) draw(last,false,true);
  }
  function clear(){
    rows=[];
    last=null;
    root.replaceChildren();
  }
  function draw(frame,animate,reset=false){
    const motion=animate && !reduced.matches && !!last;
    for(const row of rows){
      const stage=row.accord?(frame.accords[row.id]?0:null):frame.stages[row.id];
      if(reset || stage!==row.stage || force || !last) place(row,stage,motion);
      if(stage!==null){
        // Stage age is in model minutes. Never use animation completion as input.
        const age=frame.tick-row.starts[frame.tick];
        const opacity=1-0.18*(1-Math.exp(-age/95));
        row.el.style.transition=motion?'opacity 0.65s linear':'none';
        row.el.style.opacity=String(opacity);
      }
    }
    last=frame;
    force=false;
  }
  function bind(run){
    for(const row of rows) {
      let prev, start=0;
      row.starts=run.frames.map(f=>{
        const stage=row.accord?f.accords[row.id]:f.stages[row.id];
        if(stage!==prev || run.reapplyTicks.includes(f.tick)) start=f.tick;
        prev=stage;
        return start;
      });
    }
  }
  const observer=new ResizeObserver(layout);
  observer.observe(root);
  document.fonts.addEventListener('loadingdone',layout);
  reduced.addEventListener('change',()=>{if(last) draw(last,false,true);});
  return {setup,bind,draw,clear,finish:()=>{force=true;}};
}
