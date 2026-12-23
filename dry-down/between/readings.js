const scope={'t1.fr':['t1','fr'],'h2.ja':['h2','ja'],'h3.zh':['h3','zh-Hans']};

export function gap(row,id,position){
  return row.lang==='fr' && position && row.tokens[id]!=='.' ? ' ' : '';
}
export function display(row,stage){
  return row.stages[stage].ids.map((id,k)=>gap(row,id,k)+row.tokens[id]).join('');
}
export function parseReadings(text,corpus){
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
export function validateReadings(text,corpus){
  try{
    const rows=parseReadings(text,corpus);
    const report=rows.flatMap(r=>r.stages.map((s,k)=>r.id+' · '+k+'  '+display(r,k)+'  ['+s.ids+']'));
    report.push(rows.reduce((n,r)=>n+r.stages.length-1,0)+' deletion transitions');
    return {errors:[],warnings:[],report};
  }catch(e){return {errors:[e.message],warnings:[],report:[]};}
}
