import {TOTAL, MIN, MAX, END, DT, D, FLOOR, THRESHOLDS, REFILL, LIMIT} from './params.js';

export function checkFormula({ingredients}, formula) {
  const entries = Object.entries(formula);
  for (const [id,n] of entries) {
    if (!ingredients.some(i=>i.id===id) || !Number.isInteger(n) || n < 0)
      throw Error('Invalid material or dose: ' + id);
  }
  const used = entries.filter(([,n])=>n>0);
  if (used.length<MIN || used.length>MAX || used.reduce((sum,[,n])=>sum+n,0)!==TOTAL)
    throw Error('Use 20 drops across 3–6 materials.');
}

export function apply(corpus, formula) {
  checkFormula(corpus,formula);
  const c = Object.fromEntries(corpus.ingredients.map(({id})=>[id,formula[id] ?? 0]));
  return {tick:0, c, formula:c, dose:c, doseTick:0, reapplied:0};
}

export function step({ingredients}, state) {
  if (state.tick>=END) throw Error('Run complete');
  const fix = {};
  for (const base of ingredients) {
    for (const {target,strength} of base.holds)
      fix[target] = (fix[target] ?? 0) + strength * state.c[base.id] / D;
  }
  const c = {}, tick = state.tick+1;
  for (const {id,halfLife} of ingredients) {
    // An unheld path has constant half-life between applications.
    c[id] = fix[id]
      ? state.c[id] * 2 ** (-DT / (halfLife * (1+fix[id])))
      : state.dose[id] * 2 ** (-(tick-state.doseTick) / (60*halfLife));
  }
  return {...state, c, tick};
}

export function stageOf(state, ingredient) {
  const {id,potency,stages} = ingredient;
  if (state.c[id] < potency*FLOOR) return null;
  return THRESHOLDS[stages.length].filter(t=>state.c[id] < potency*t).length;
}

export function accordOn(stages, accord, reapplied) {
  return (!accord.afterReapply || reapplied>0) && accord.members.length===2 &&
    accord.members.every(({id,lo,hi})=>Number.isInteger(stages[id]) && stages[id]>=lo && stages[id]<=hi);
}

export function canReapply({ingredients}, state) {
  return state.tick<END && state.reapplied<LIMIT && ingredients.some(i=>
    i.family==='top' && state.formula[i.id]>0 && stageOf(state,i)===null);
}

export function reapply(corpus, state) {
  if (!canReapply(corpus,state)) throw Error('Reapplication unavailable at minute ' + state.tick);
  const c = Object.fromEntries(Object.entries(state.c).map(([id,n])=>[id,n+REFILL*state.formula[id]]));
  return {...state,c,dose:c,doseTick:state.tick,reapplied:state.reapplied+1};
}
