// Generated disk-only edition. HTTP uses the original ES modules.
(async()=>{
'use strict';
const units={};
const texts={"corpus/corpus.txt": "== INGREDIENT\nid: t1\nmaterial: Bergamot\nfamily: top\nhalflife: 0.5\npotency: 1\nslot: 1\nholds:\n0: The air asks nothing of your skin.\n1: The air asks nothing.\n2: The air.\n\n== INGREDIENT\nid: t2\nmaterial: Neroli\nfamily: top\nhalflife: 0.6\npotency: 1\nslot: 2\nholds:\n0: Light has not left the tiles.\n1: Light has left the tiles.\n2: the tiles.\n\n== INGREDIENT\nid: t3\nmaterial: Black Pepper\nfamily: top\nhalflife: 0.4\npotency: 1\nslot: 3\nholds:\n0: Your skin is not the boundary.\n1: Your skin is the boundary.\n2: the boundary.\n\n== INGREDIENT\nid: h1\nmaterial: Rose\nfamily: heart\nhalflife: 2\npotency: 1\nslot: 4\nholds:\n0: You can leave the room warm without staying.\n1: You can leave the room warm.\n2: You can leave the room.\n3: the room.\n\n== INGREDIENT\nid: h2\nmaterial: Iris\nfamily: heart\nhalflife: 2.5\npotency: 1\nslot: 5\nholds:\n0: The light almost holds the shape of a flower.\n1: The light holds the shape of a flower.\n2: The light holds a flower.\n3: a flower.\n\n== INGREDIENT\nid: h3\nmaterial: Jasmine\nfamily: heart\nhalflife: 1.5\npotency: 1\nslot: 6\nholds:\n0: The room is too full of white flowers.\n1: The room is full of white flowers.\n2: The room is white.\n3: white.\n\n== INGREDIENT\nid: b1\nmaterial: Cedarwood\nfamily: base\nhalflife: 8\npotency: 1\nslot: 8\nholds: h1:1, h2:1, h3:1\n0: The cold stays in the wood.\n1: The cold stays.\n2: The cold.\n\n== INGREDIENT\nid: b2\nmaterial: Sandalwood\nfamily: base\nhalflife: 10\npotency: 1\nslot: 9\nholds: t1:3, t2:3, t3:3\n0: The wood remembers no footsteps.\n1: The wood remembers footsteps.\n2: footsteps.\n\n== ACCORD\nid: a1\ntype: echo\nmembers: t1 0-1 ; h3 0-1\nafter_reapply: no\nline: Even the air can take up too much room.\n\n== ACCORD\nid: a2\ntype: contradiction\nmembers: t2 1-2 ; b1 0-1\nafter_reapply: no\nline: The light has a temperature of its own.\n", "between/references.json": "{\n  \"FR01\": [\n    \"FR01 · INAO · Bergamotes de Nancy\",\n    \"https://www.inao.gouv.fr/produit/bergamotes-de-nancy-16115\"\n  ],\n  \"FR02\": [\n    \"FR02 · OQLF · Généralités sur la négation\",\n    \"https://vitrinelinguistique.oqlf.gouv.qc.ca/23905/la-syntaxe/la-negation-et-la-restriction/generalites-sur-la-negation\"\n  ],\n  \"JA01\": [\n    \"JA01 · dsm-firmenich · ORRISCIENCE 8 IRONE\",\n    \"https://studio.dsm-firmenich.com/product/orriscience-8-irone-pe-950289\"\n  ],\n  \"ZH01\": [\n    \"ZH01 · FAO · Jasmine and Tea Culture System of Fuzhou City\",\n    \"https://www.fao.org/giahs/giahs-around-the-world/china-fuzhou-jasmine-tea/en\"\n  ],\n  \"ZH02\": [\n    \"ZH02 · China Intangible Cultural Heritage Network · Fuzhou jasmine tea scenting\",\n    \"https://www.ihchina.cn/project_details/14604.html\"\n  ]\n}\n", "between/readings.json": "[\n  {\n    \"id\": \"t1.fr\", \"parent\": \"t1\", \"lang\": \"fr\",\n    \"tokens\": [\"Le\",\"sucre\",\"ne\",\"garde\",\"pas\",\"l’été\",\".\"],\n    \"stages\": [\n      {\"ids\":[0,1,2,3,4,5,6], \"text\":\"Le sucre ne garde pas l’été.\", \"gloss\":\"Sugar does not keep summer.\"},\n      {\"ids\":[0,1,3,4,5,6], \"text\":\"Le sucre garde pas l’été.\", \"gloss\":\"Sugar does not keep summer. (Colloquial register.)\"},\n      {\"ids\":[0,1,3,5,6], \"text\":\"Le sucre garde l’été.\", \"gloss\":\"Sugar keeps summer.\"}\n    ],\n    \"changes\": [\"Register changes; negative polarity remains.\", \"Negative polarity becomes positive.\"],\n    \"sources\": [\"FR01\",\"FR02\"],\n    \"theme\": \"Preservation\",\n    \"record\": \"Bergamotes de Nancy are hard sweets made with bergamot essence. The confection holds a flavour. Summer is an invention of the poem.\",\n    \"note\": \"Removing ne shifts the register while pas still negates the verb. When pas falls away, the same verb makes an affirmative claim.\"\n  },\n  {\n    \"id\": \"h2.ja\", \"parent\": \"h2\", \"lang\": \"ja\",\n    \"tokens\": [\"花\",\"が\",\"散って\",\"から\",\"、\",\"根\",\"に\",\"香り\",\"が\",\"生まれる\",\"。\"],\n    \"stages\": [\n      {\"ids\":[0,1,2,3,4,5,6,7,8,9,10], \"text\":\"花が散ってから、根に香りが生まれる。\", \"gloss\":\"After the flowers fall, fragrance is born in the root.\"},\n      {\"ids\":[5,6,7,8,9,10], \"text\":\"根に香りが生まれる。\", \"gloss\":\"Fragrance is born in the root.\"},\n      {\"ids\":[5,6,9,10], \"text\":\"根に生まれる。\", \"gloss\":\"Born in the root.\"},\n      {\"ids\":[5,6,10], \"text\":\"根に。\", \"gloss\":\"In the root.\"}\n    ],\n    \"changes\": [\"Temporal context disappears.\", \"The explicit subject disappears.\", \"The predicate disappears, leaving an open locative fragment.\"],\n    \"sources\": [\"JA01\"],\n    \"theme\": \"Emergence\",\n    \"record\": \"The scent of orris develops as harvested iris rhizomes mature. A rhizome is an underground stem, distinct from a root. The poem chooses 根, “root”, and imagines a birth after the flowers fall.\",\n    \"note\": \"The time clause goes first, then the named subject, then the predicate. The particle に remains attached to a place, leaving the ending open.\"\n  },\n  {\n    \"id\": \"h3.zh\", \"parent\": \"h3\", \"lang\": \"zh-Hans\",\n    \"tokens\": [\"茶里\",\"不\",\"见\",\"花\",\"，\",\"只\",\"闻\",\"花\",\"香\",\"。\"],\n    \"stages\": [\n      {\"ids\":[0,1,2,3,4,5,6,7,8,9], \"text\":\"茶里不见花，只闻花香。\", \"gloss\":\"No flowers are visible in the tea; only their fragrance is perceived.\"},\n      {\"ids\":[1,2,3,4,5,6,7,8,9], \"text\":\"不见花，只闻花香。\", \"gloss\":\"No flowers are visible; only their fragrance is perceived.\"},\n      {\"ids\":[5,6,8,9], \"text\":\"只闻香。\", \"gloss\":\"Only fragrance is perceived.\"},\n      {\"ids\":[6,9], \"text\":\"闻。\", \"gloss\":\"To smell; to hear, in other linguistic contexts.\"}\n    ],\n    \"changes\": [\"The physical location disappears.\", \"The absent flower and its explicit name disappear.\", \"The sensory object disappears, leaving the act of perception open.\"],\n    \"sources\": [\"ZH01\",\"ZH02\"],\n    \"theme\": \"Retention and perception\",\n    \"record\": \"In a Fuzhou jasmine tea process, tea absorbs fragrance and the flowers are then separated. The unseen flowers belong to this imagined cup. Other jasmine teas can contain flowers.\",\n    \"note\": \"The tea disappears, then both mentions of the flower, then the object of perception. Fragrance gives 闻 its sense of smelling here. In other contexts it can mean hearing. The ending leaves the act open.\"\n  }\n]\n"};
let bank;
async function getVoice(id){
 if(!bank)bank=new Promise((resolve,reject)=>{
   const s=document.createElement('script');
   s.src='web/local-audio.js';
   s.onload=()=>resolve(window.dryDownAudio);
   s.onerror=reject;document.head.append(s);
 });
 return fetch('data:audio/flac;base64,'+(await bank)[id]);
}

units['engine/params']=(()=>{
const TOTAL = 20, MIN = 3, MAX = 6;
const END = 600, DT = 1 / 60, D = 10;
const FLOOR = 0.25;
const THRESHOLDS = {3: [1.6, 0.6], 4: [2.5, 1.2, 0.6]};
const REFILL = 0.5, LIMIT = 2;

return {TOTAL,MIN,MAX,END,DT,D,FLOOR,THRESHOLDS,REFILL,LIMIT};})();
units['engine/parse']=(()=>{
const prototype = ['t1','t2','t3','h1','h2','h3','b1','b2','a1','a2'];
const deferred = ['h4','b3','a3','a4'];

function parseCorpus(source, final = false) {
  const expected = final ? [...prototype, ...deferred] : prototype;
  const ingredients = [], accords = [], seen = new Set();
  const blocks = source.replace(/#.*$/gm, '').trim().split(/^==\s+/m).filter(Boolean);
  for (const block of blocks) {
    const [kind, ...rows] = block.trim().split(/\r?\n/);
    const fields = Object.create(null);
    for (const row of rows.filter(r => r.trim())) {
      const colon = row.indexOf(':');
      const key = row.slice(0,colon).trim();
      if (colon < 1 || key in fields) throw Error('Malformed or duplicate field: ' + row);
      fields[key] = row.slice(colon+1).trim();
    }
    const {id, material, family, type, line} = fields;
    if (!final && deferred.includes(id)) continue;
    if (!expected.includes(id) || seen.has(id)) throw Error('Unexpected or duplicate ID: ' + id);
    seen.add(id);
    if (kind.trim() === 'INGREDIENT' && !id.startsWith('a')) {
      const stages = Object.keys(fields).filter(k=>/^\d+$/.test(k)).map((k,i)=>{
        if (k !== String(i)) throw Error(id + ': non-contiguous stages');
        return fields[k];
      });
      const holds = !fields.holds || fields.holds.includes('[[') ? [] : fields.holds.split(',').map(pair=>{
        const match = pair.trim().match(/^(\w+):([123])$/);
        if (!match) throw Error(id + ': invalid hold ' + pair);
        return {target:match[1], strength:+match[2]};
      });
      ingredients.push({id, material, family, halfLife:+fields.halflife, potency:+fields.potency,
        slot:+fields.slot, stages, holds, changes:fields.changes});
    } else if (kind.trim() === 'ACCORD' && id.startsWith('a')) {
      const members = !fields.members || fields.members.includes('[[') ? [] : fields.members.split(';').map(pair=>{
        const match = pair.trim().match(/^(\w+)\s+(\d+)-(\d+)$/);
        if (!match) throw Error(id + ': invalid window ' + pair);
        return {id:match[1],lo:+match[2],hi:+match[3]};
      });
      if (!['yes','no'].includes(fields.after_reapply)) throw Error(id + ': invalid after_reapply');
      accords.push({id,type,line,members,afterReapply:fields.after_reapply==='yes'});
    } else throw Error('Incorrect block type for ' + id);
  }
  for (const id of expected) if (!seen.has(id)) throw Error('Missing ' + id);
  return {ingredients:ingredients.sort((a,b)=>a.slot-b.slot), accords};
}

function parseFormula(input) {
  const result = {};
  for (const pair of input.trim().split(/\s+/)) {
    const match = pair.match(/^([thb]\d+)=(\d+)$/);
    if (!match || Object.hasOwn(result,match[1])) throw Error('Invalid or duplicate dose: ' + pair);
    result[match[1]] = +match[2];
  }
  return result;
}

function parseFormulas(source) {
  return Object.fromEntries(source.split(/\r?\n/).filter(s=>s && !s.startsWith('#')).map(row=>{
    const [name,input] = row.split(':');
    return [name,parseFormula(input)];
  }));
}

return {parseCorpus,parseFormula,parseFormulas};})();
units['engine/model']=(()=>{
const {TOTAL, MIN, MAX, END, DT, D, FLOOR, THRESHOLDS, REFILL, LIMIT}=units["engine/params"];

function checkFormula({ingredients}, formula) {
  const entries = Object.entries(formula);
  for (const [id,n] of entries) {
    if (!ingredients.some(i=>i.id===id) || !Number.isInteger(n) || n < 0)
      throw Error('Invalid material or dose: ' + id);
  }
  const used = entries.filter(([,n])=>n>0);
  if (used.length<MIN || used.length>MAX || used.reduce((sum,[,n])=>sum+n,0)!==TOTAL)
    throw Error('Use 20 drops across 3–6 materials.');
}

function apply(corpus, formula) {
  checkFormula(corpus,formula);
  const c = Object.fromEntries(corpus.ingredients.map(({id})=>[id,formula[id] ?? 0]));
  return {tick:0, c, formula:c, dose:c, doseTick:0, reapplied:0};
}

function step({ingredients}, state) {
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

function stageOf(state, ingredient) {
  const {id,potency,stages} = ingredient;
  if (state.c[id] < potency*FLOOR) return null;
  return THRESHOLDS[stages.length].filter(t=>state.c[id] < potency*t).length;
}

function accordOn(stages, accord, reapplied) {
  return (!accord.afterReapply || reapplied>0) && accord.members.length===2 &&
    accord.members.every(({id,lo,hi})=>Number.isInteger(stages[id]) && stages[id]>=lo && stages[id]<=hi);
}

function canReapply({ingredients}, state) {
  return state.tick<END && state.reapplied<LIMIT && ingredients.some(i=>
    i.family==='top' && state.formula[i.id]>0 && stageOf(state,i)===null);
}

function reapply(corpus, state) {
  if (!canReapply(corpus,state)) throw Error('Reapplication unavailable at minute ' + state.tick);
  const c = Object.fromEntries(Object.entries(state.c).map(([id,n])=>[id,n+REFILL*state.formula[id]]));
  return {...state,c,dose:c,doseTick:state.tick,reapplied:state.reapplied+1};
}

return {checkFormula,apply,step,stageOf,accordOn,canReapply,reapply};})();
units['engine/simulate']=(()=>{
const {apply, step, stageOf, accordOn, canReapply, reapply}=units["engine/model"];
const {END,LIMIT}=units["engine/params"];

function snapshot(corpus,state) {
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

function simulate(corpus,formula,reapplyTicks=[]) {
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

function describe(event) {
  const {kind,id,from,to,text} = event;
  if (kind==='reapply') return 'Reapplication ' + to;
  if (kind==='accord') return id + (to ? ' enters · ' + text : ' leaves');
  if (to===null) return id + ' disappears';
  return id + ' ' + (from===null ? '' : from+' → ') + to + ' · ' + text;
}

return {snapshot,simulate,describe};})();
units['web/identity']=(()=>{
const voices={
  t1:[.86,-.46,1.04,.83,[0,.76,1.52,4.03,5.52],.17,.46],
  t2:[1.04,.32,1.13,.78,[1.52,2.76,5.53,7.25],.23,.61],
  t3:[.92,-.07,1.02,.91,[0,1.55,3.31,4,6.76,7.49],.19,.37],
  h1:[1.13,.03,1.08,.91,[.85,2.75,5.3],.61,.32],
  h2:[1.22,.52,1.12,.77,[2.34,5.31,7.1],.36,.64],
  h3:[.81,-.29,.88,.73,[1.56,2.77,5.54,6.5],.31,.52],
  b1:[1.04,.09,.63,.37,[.32,4.36],.78,.31],
  b2:[.94,.23,.89,.65,[1.53,3.23,5.75,6.52],.34,.54]
};
function shape(id,p,frame){
  const [trim,pan,cutoff,attack]=voices[id];
  // Keep some direct detail until the stage actually disappears.
  const stage=frame.stages[id]??0;
  const detail=1+(id.startsWith('t') ? .135 : .072)*stage;
  const mix=.19;
  return {...p,gain:p.gain*trim*detail,pan:pan*(.72+.28*Math.min(1,p.gain*1.5)),
    filter:p.filter*cutoff,saturation:p.saturation*.78,chorus:p.chorus*.82,
    reverb:p.reverb*.72,attack:p.attack*(1-mix)+attack*mix,
    motif:false,answer:false};
}

return {shape};})();
units['web/sound-map']=(()=>{
const {shape}=units["web/identity"];
const {apply,step,reapply}=units["engine/model"];
const {snapshot}=units["engine/simulate"];
const {END}=units["engine/params"];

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
const ids=Object.keys(palette);
const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
function preset(){
  const layers={};
  for(const [id,[gain,filter,saturation,chorus,reverb]] of Object.entries(palette)){
    layers[id]={gain,filter,saturation,chorus,reverb};
  }
  return {version:1,treatment:'A',edition:'B',master:.84,layers};
}
// Read the existing engine, never reconstruct decay or eligibility in audio code.
function soundFrames(corpus,formula,ticks=[]){
  let s=apply(corpus,formula);
  const frames=[];
  for(let tick=0;tick<=END;tick++){
    if(tick) s=step(corpus,s);
    if(ticks.includes(tick)) s=reapply(corpus,s);
    frames.push({...snapshot(corpus,s),c:s.c,lastDose:s.doseTick});
  }
  return frames;
}
function audition(corpus,doses) {
  const s={tick:0,c:{},formula:doses,reapplied:0};
  for(const id of ids) s.c[id]=doses[id]||0;
  return {...snapshot(corpus,s),c:s.c};
}
function parameters(id,formula,frame,config) {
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

return {preset,soundFrames,audition,parameters,ids,clamp};})();
units['web/mix']=(()=>{
const {parameters,ids}=units["web/sound-map"];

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
function createMix(ctx,sources,formula,config,at,offset=0,destination=ctx.destination){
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

return {createMix};})();
units['web/sources']=(()=>{
const {ids}=units["web/sound-map"];

// No author audio is sent to a server. Only the bundled FLAC parts use local URLs.
const bank=new Map();
async function original(ctx,id){
  if(!bank.has(id)) bank.set(id,(async()=>{
    const response=await getVoice(id);
    if(!response.ok) throw Error('No procedural source for '+id);
    const buffer=await ctx.decodeAudioData(await response.arrayBuffer());
    if(buffer.numberOfChannels!==2 || Math.abs(buffer.duration-40)>.01) throw Error('Unexpected part length');
    return {buffer,recorded:false};
  })().catch(e=>{bank.delete(id);throw e}));
  return bank.get(id);
}
async function loadBank(ctx,files={},warn=()=>{},selected=ids){
  const result={};
  await Promise.all(selected.map(async id=>{
    try {result[id]=await original(ctx,id);}
    catch {warn(id+' unavailable. Continuing without this layer.');}
  }));
  return result;
}

return {original,loadBank};})();
units['web/transport']=(()=>{
const {END}=units["engine/params"];

// Presentation alone owns the wall clock. Resuming keeps the fractional tick.
function transport(draw, now=()=>performance.now()) {
  let origin=0, offset=0, rate=0, timer, generation=0;
  const position=()=>Math.min(END,offset+(now()-origin)*rate);
  function stopAt(value) {
    clearTimeout(timer);
    generation++;
    rate=0;
    offset=value;
  }
  function refresh() {
    const t=position();
    if(t>=END) stopAt(END);
    const tick=Math.floor(t);
    draw(tick);
    return tick;
  }
  function play() {
    stopAt(position());
    origin=now();
    rate=1/500;
    const id=generation;
    function advance() {
      if(id!==generation) return;
      const rendered=refresh();
      if(!rate || id!==generation) return;
      // If drawing crossed a boundary, catch up immediately instead of skipping a tick.
      timer=setTimeout(advance, Math.max(1,(rendered+1-position())/rate));
    }
    advance();
  }
  return {play,refresh,reset:()=>stopAt(0),get playing(){return rate>0;}};
}

return {transport};})();
units['web/render']=(()=>{
// Each stage refers back to a stable subset of the first stage's token nodes.
const split=text=>text.match(/[\p{L}\p{M}\p{N}]+|[^\s\p{L}\p{M}\p{N}]/gu);
function paths(stages) {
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

function createStrip(root,corpus) {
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

return {paths,createStrip};})();
units['web/audio']=(()=>{
const {audition,preset,soundFrames}=units["web/sound-map"];
const {createMix}=units["web/mix"];
const {loadBank}=units["web/sources"];

// This adapter is the only participant-side owner of audio. Never block a poem tick.
function participantAudio(corpus,toggle,status,listen,onToggle){
  let ctx,session,pending,run,frames,live,preview,enabled=true,serial=0;
  let mix=preset(),timeout,previewTimer,idle,releasing=false;
  let previewStart=0,phase=0,origin=0;
  function listening(value){
    listen.textContent=value?'Stop listening':'Listen';
    listen.setAttribute('aria-pressed',String(value));
  }
  const report=text=>{status.textContent=text;status.hidden=!text;};
  function label(){
    toggle.textContent=enabled?'Mute':'Sound on';
    toggle.setAttribute('aria-pressed',String(!enabled));
    onToggle();
  }
  function silence(){
    serial++;
    releasing=false;listening(false);
    clearTimeout(previewTimer);
    for(const part of [live,preview]) if(part){
      part.end(ctx.currentTime,.055);
      setTimeout(()=>part.dispose(),120);
    }
    live=preview=null;
    clearTimeout(idle);
    if(ctx) idle=setTimeout(()=>{
      if(!live && !preview && ctx?.state==='running') ctx.suspend().catch(()=>{});
    },220);
  }
  function cleanup(){
    silence();
    clearTimeout(idle);
    ctx?.close().catch(()=>{});
    ctx=pending=null;
  }
  function unavailable(){
    silence(); enabled=false;label();
    report('Audio unavailable. You can continue in silence.');
  }
  async function ready(){
    clearTimeout(idle);
    if(!ctx || ctx.state==='closed') {
      ctx=new AudioContext({latencyHint:'interactive'});
      pending=null;
    }
    const current=ctx;
    const resume=current.resume();
    if(!pending) pending=loadBank(current,{},report);
    const [bank]=await Promise.all([pending,resume]);
    return bank;
  }
  function playAt(frame,token,bank){
    if(token!==serial || !enabled || !ctx || !run || !frame.playing || frame.speed!==1) return;
    const offset=(performance.now()-origin)/1000;
    if(offset>=300) return;
    if(!Object.keys(run.formula).some(id=>bank[id])) return unavailable();
    live=createMix(ctx,bank,run.formula,mix,ctx.currentTime,phase+offset);
    live.update(frames[frame.tick],ctx.currentTime);
  }
  function align(){
    if(live||!session?.playing||session.speed!==1||!enabled||!run) return;
    const token=++serial;
    ready().then(bank=>playAt(session,token,bank)).catch(()=>{if(token===serial) unavailable();});
  }
  function observe({detail}){
    if(!session)origin=performance.now();
    const previous=session;
    session={...detail,when:performance.now()};
    toggle.disabled=detail.speed!==1;
    if(detail.tick<600) clearTimeout(timeout);
    if(!detail.playing || detail.speed!==1 || detail.tick===600){
      if(live || preview || previous?.playing) silence();
      if(detail.tick===600) {clearTimeout(timeout);timeout=setTimeout(cleanup,650);}
      return;
    }
    if(!enabled || !run) return;
    if(live){
      // The continuous sources keep their shared phase on reapplication.
      live.update({...frames[detail.tick],stages:detail.stages,accords:detail.accords},ctx.currentTime,mix,run.formula);
    }else if(!previous?.playing || previous.speed!==1) align();
  }
  function drop(id,gesture,doses,delta){
    if(!enabled || !gesture || run) return;
    if(!Object.keys(doses).length){silence();return;}
    const token=++serial;
    clearTimeout(previewTimer);
    ready().then(bank=>{
      if(token!==serial || !ctx || run)return;
      if(releasing){silence();clearTimeout(idle);}
      const f=doses, settings=mix;
      const now=ctx.currentTime;
      if(!Object.keys(f).some(k=>bank[k])){silence();return;}
      if(!preview){previewStart=now;preview=createMix(ctx,bank,f,settings,now);}
      preview.update(audition(corpus,f),now,settings,f);
      listening(true);
      previewTimer=setTimeout(()=>{
        const tail=preview;
        if(!tail)return;
        releasing=true;listening(false);
        tail.end(ctx.currentTime,.42);
        setTimeout(()=>{
          if(preview===tail){preview=null;tail.dispose();releasing=false;}
        },500);
        idle=setTimeout(()=>{if(!live && !preview) ctx?.suspend().catch(()=>{});},600);
      },12500);
    }).catch(()=>{if(token===serial) unavailable();});
  }
  toggle.onclick=()=>{
    enabled=!enabled;
    label();
    if(!enabled) silence();
    else {report('');align();}
  };
  label();
  document.addEventListener('drydown:frame',observe);
  window.addEventListener('pagehide',cleanup);
  window.addEventListener('pageshow',e=>{if(e.persisted && session?.playing){enabled=false;label();}});
  return {
    // Called synchronously inside the listener for the participant's first gesture.
    start(){
      if(!enabled)return;
      const token=++serial;
      ready().catch(()=>{if(token===serial)unavailable()});
    },
    drop,
    listen(gesture,doses){
      if(preview && !releasing)silence();
      else drop(null,gesture,doses,0);
    },
    cancelPreview(){if(!run)silence();},
    attach(next,gesture){
      if(!run) {
        session=null;
        phase=0;
        // Transfer the running players, including the convolution tail and loop phase.
        // Every subsequent update uses the applied doses, never the first audition.
        if(gesture && enabled && preview && !releasing){
          serial++;
          clearTimeout(previewTimer);
          phase=(ctx.currentTime-previewStart)%40;
          live=preview;preview=null;listening(false);
        }else silence();
        // Synthetic test clicks must never request autoplay.
        if(!gesture) return;
      }
      run=next;
      frames=soundFrames(corpus,run.formula,run.reapplyTicks);
    },
    reset(){
      clearTimeout(timeout);
      silence();session=run=frames=null;
      toggle.disabled=false;
      report('');
    }
  };
}

return {participantAudio};})();
units['between/readings']=(()=>{
const scope={'t1.fr':['t1','fr'],'h2.ja':['h2','ja'],'h3.zh':['h3','zh-Hans']};

function gap(row,id,position){
  return row.lang==='fr' && position && row.tokens[id]!=='.' ? ' ' : '';
}
function display(row,stage){
  return row.stages[stage].ids.map((id,k)=>gap(row,id,k)+row.tokens[id]).join('');
}
function parseReadings(text,corpus){
  const rows=JSON.parse(text),seen=new Set();
  const check=(ok,message)=>{if(!ok)throw Error(message);};
  check(Array.isArray(rows)&&rows.length===3,'Expected three paired readings');
  for(const r of rows){
    const parent=corpus.ingredients.find(i=>i.id===r.parent);
    const expected=scope[r.id];
    check(parent && expected?.[0]===r.parent && expected[1]===r.lang && !seen.has(r.id),'Invalid or duplicate reading '+r.id);
    seen.add(r.id);
    check(Array.isArray(r.tokens) && r.tokens.length && r.tokens.every(t=>typeof t==='string' && /^\S+$/u.test(t)),r.id+' invalid tokens');
    check(Array.isArray(r.stages) && r.stages.length===parent.stages.length && r.changes.length===r.stages.length-1,r.id+' stage count');
    let previous=r.tokens.map((_,i)=>i);
    for(const [k,s] of r.stages.entries()){
      const tag=r.id+' stage '+k;
      check(Array.isArray(s.ids) && s.ids.length && (k ? s.ids.length<previous.length : s.ids.length===previous.length),tag+' deletion count');
      let last=-1;
      for(const i of s.ids){
        check(Number.isInteger(i) && i>last && previous.includes(i),tag+' reordered, unknown or restored ID');
        last=i;
      }
      check(display(r,k)===s.text && typeof s.gloss==='string' && s.gloss.trim(),tag+' text, spacing or gloss mismatch');
      previous=s.ids;
    }
  }
  return rows;
}
function validateReadings(text,corpus){
  try{
    const rows=parseReadings(text,corpus);
    const report=rows.flatMap(r=>r.stages.map((s,k)=>r.id+' · '+k+'  '+display(r,k)+'  ['+s.ids+']'));
    report.push(rows.reduce((n,r)=>n+r.stages.length-1,0)+' deletion transitions');
    return {errors:[],warnings:[],report};
  }catch(e){return {errors:[e.message],warnings:[],report:[]};}
}

return {gap,display,parseReadings,validateReadings};})();
units['between/notes']=(()=>{
function showNotes(rows,stages){
  const content=document.getElementById('entries');
  content.replaceChildren();
  const add=(parent,tag,text='',cls='')=>{
    const n=document.createElement(tag);
    n.className=cls;n.textContent=text;parent.append(n);return n;
  };
  for(const r of rows){
    const section=add(content,'section');
    add(section,'h3',r.theme);
    for(const text of [r.note,r.record]){
      const p=add(section,'p');
      for(const part of text.split(/(根|に|闻|\bne\b|\bpas\b)/u)){
        if(/^(根|に|闻|ne|pas)$/u.test(part))add(p,'span',part).lang=r.lang;
        else p.append(part);
      }
    }
    for(const [title,url] of r.links??[]){
      const a=add(section,'a',title);a.href=url;a.rel='noreferrer';a.target='_blank';
    }
    const details=add(section,'details');
    add(details,'summary','All stages and English glosses');
    for(const [k,s] of r.stages.entries()){
      const line=add(details,'p',s.text,'stage');line.lang=r.lang;
      add(details,'p',s.gloss,'gloss');
      if(k===stages[r.parent])add(details,'small','Survives in this trace');
    }
  }
  const dialog=document.getElementById('notes');
  dialog.showModal();dialog.scrollTop=0;
}

return {showNotes};})();
async function launch(){
const {parseCorpus}=units["engine/parse"];
const {simulate}=units["engine/simulate"];
const {END,LIMIT,TOTAL,MIN,MAX}=units["engine/params"];

const {participantAudio}=units["web/audio"];
const {transport}=units["web/transport"];
const {createStrip}=units["web/render"];

const $ = id=>document.getElementById(id);
const load=async name=>texts['corpus/'+name+'.txt'];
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

}
if(document.querySelector('base')){
const {parseCorpus}=units["engine/parse"];
const {parseReadings,gap}=units["between/readings"];
const {showNotes}=units["between/notes"];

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
  const get=async name=>texts[name.startsWith('../')?name.slice(3):'between/'+name];
  const [source,english]=await Promise.all([get('readings.json'),get('../corpus/corpus.txt')]);
  const readings=parseReadings(source,parseCorpus(english));
  const references=JSON.parse(await get('references.json'));
  for(const row of readings)row.links=row.sources.map(id=>references[id]);
  await Promise.all(['23px "EB Garamond"','20px "Noto Serif JP"','20px "Noto Serif SC"'].map(f=>document.fonts.load(f)));
  await launch();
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

}else await launch();
})().catch(e=>{const p=document.getElementById('error');p.hidden=false;p.textContent=e.message;});