import {apply, step, stageOf, accordOn, canReapply, reapply} from './model.js';
import {END,LIMIT} from './params.js';

export function snapshot(corpus,state) {
  const stages = {}, lines = [];
  for (const i of corpus.ingredients) {
    const s = stages[i.id] = stageOf(state,i);
    if (s!==null) lines.push({id:i.id,slot:i.slot,stage:s,text:i.stages[s]});
  }
  const accords = {};
  for (const a of corpus.accords) {
    accords[a.id] = accordOn(stages,a,state.reapplied);
    if (accords[a.id]) {
      const slots = a.members.map(m=>lines.find(l=>l.id===m.id).slot);
      lines.push({id:a.id,slot:(slots[0]+slots[1])/2,text:a.line});
    }
  }
  return {tick:state.tick,stages,accords,lines:lines.sort((a,b)=>a.slot-b.slot),
    canReapply:canReapply(corpus,state),reapplied:state.reapplied};
}

export function simulate(corpus,formula,reapplyTicks=[]) {
  if (reapplyTicks.length>LIMIT || reapplyTicks.some((t,i)=>
    !Number.isInteger(t) || t<1 || t>=END || (i && t<=reapplyTicks[i-1])))
    throw Error('Use up to two increasing reapplication minutes from 1 to 599.');
  const events = [], frames = [];
  let state = apply(corpus,formula), previous;
  function record() {
    const frame = snapshot(corpus,state);
    for (const [kind,field,off] of [['stage','stages',null],['accord','accords',false]]) {
      for (const [id,to] of Object.entries(frame[field])) {
        const from = previous?.[field][id] ?? off;
        if (to!==from) events.push({tick:state.tick,kind,id,from,to,
          text:frame.lines.find(line=>line.id===id)?.text ?? null});
      }
    }
    previous=frame;
    frames[state.tick]=frame;
  }
  record();
  while (state.tick<END) {
    state=step(corpus,state);
    record();
    if (reapplyTicks.includes(state.tick)) {
      state=reapply(corpus,state);
      events.push({tick:state.tick,kind:'reapply',from:state.reapplied-1,to:state.reapplied});
      record();
    }
  }
  return {formula,reapplyTicks,events,frames,final:previous,concentrations:state.c};
}

export function describe(event) {
  const {kind,id,from,to,text} = event;
  if (kind==='reapply') return 'Reapplication ' + to;
  if (kind==='accord') return id + (to ? ' enters · ' + text : ' leaves');
  if (to===null) return id + ' disappears';
  return id + ' ' + (from===null ? '' : from+' → ') + to + ' · ' + text;
}
