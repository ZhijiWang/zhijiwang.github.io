const prototype = ['t1','t2','t3','h1','h2','h3','b1','b2','a1','a2'];
const deferred = ['h4','b3','a3','a4'];

export function parseCorpus(source, final = false) {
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

export function parseFormula(input) {
  const result = {};
  for (const pair of input.trim().split(/\s+/)) {
    const match = pair.match(/^([thb]\d+)=(\d+)$/);
    if (!match || Object.hasOwn(result,match[1])) throw Error('Invalid or duplicate dose: ' + pair);
    result[match[1]] = +match[2];
  }
  return result;
}

export function parseFormulas(source) {
  return Object.fromEntries(source.split(/\r?\n/).filter(s=>s && !s.startsWith('#')).map(row=>{
    const [name,input] = row.split(':');
    return [name,parseFormula(input)];
  }));
}
