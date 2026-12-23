export function showNotes(rows,stages){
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
