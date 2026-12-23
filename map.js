'use strict';
(() => {
 const el = id => document.getElementById(id);
 const version=el('version'), known=el('known');
 function plot(id,n){
   const canvas=el(id);
   const ctx=canvas.getContext('2d');
   ctx.setTransform(canvas.width/500,0,0,canvas.height/500,0,0);
   ctx.clearRect(0,0,500,500);
   let total=0;
   const circle=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI)};
   const included=p=>!!(p[known.checked?3:2] & (1<<n));
   ctx.fillStyle='#252827';
   ctx.strokeStyle='#b43825';
   ctx.lineWidth=1.25;
   for(const point of ohm.points){
     const [x,y]=point;
     if(included(point)){circle(x,y,2.04);ctx.fill();total++}
     else{circle(x,y,2.6);ctx.stroke()}
   }
   const [x,y]=ohm.points[ohm.address];
   ctx.lineWidth=1.8;
   ctx.strokeStyle=ctx.fillStyle='#a23926';
   circle(x,y,8);ctx.stroke();
   circle(x,y,3.5);ctx.fill();
   const check=ohm.stages[n][known.checked?2:1];
   if(check!==total)throw Error('Map count does not match archived result.');
   canvas.setAttribute('aria-label',total+' of 763 objects match. Kantstraße 7 '+(included(ohm.points[ohm.address])?'matches.':'is excluded.'));
   el(id+'-count').textContent=total;
   return total;
 }
 function render(){
   const i=Number(version.value)-1;
   const [t,,,start]=ohm.stages[i];
   const date=new Date(t).toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'});
   const time=t.slice(11,16)+' UTC';
   el('num').textContent=(i+1)+' / 20';
   el('when').textContent=date;
   el('detail').textContent='Comparison version · '+time;
   version.setAttribute('aria-valuetext',date+', '+time);
   const a=plot('first',4), b=plot('later',i);
   el('readout').textContent=(a-b)+' fewer matches than the reference.'+(start?' The start date at Kantstraße 7 is '+start+'.':' Kantstraße 7 has no start date in this version.');
   if(a===b)el('readout').textContent=el('readout').textContent.replace('0 fewer matches than the reference.', 'The two counts are equal.');
 }
 version.oninput=known.onchange=render;
 el('reset').onclick=()=>{version.value='20';known.checked=false;render()};
 render();
 el('scrub').hidden=false;
 function anchor(){if(location.hash==='#technical'){el('technical').open=true;el('technical').scrollIntoView()}}
 anchor(); addEventListener('hashchange',anchor);
})();
