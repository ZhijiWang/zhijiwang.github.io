'use strict';
document.getElementById('print')?.addEventListener('click',()=>window.print());
const movie=document.querySelector('.film-dialog');
if(movie&&movie.showModal){
 const player=movie.querySelector('video');
 for(const a of document.querySelectorAll('a[data-recording]')){
  a.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
   e.preventDefault();
   movie.querySelector('h2').textContent=a.dataset.recording;
   player.src=a.href;player.setAttribute('aria-label',a.dataset.recording);
   const save=movie.querySelector('a');save.href=a.href;
   movie.showModal();
   player.play().catch(()=>{});
  });
 }
 movie.querySelector('button').onclick=()=>movie.close();
 movie.addEventListener('click',e=>{if(e.target===movie)movie.close()});
 movie.onclose=()=>{player.pause();player.removeAttribute('src');player.load()};
}
if(document.body.classList.contains('home')){
 const setSection=()=>{
  const section=location.hash==='#about'?'#about':['#research','#studies'].includes(location.hash)?'#research':'#works';
  for(const item of document.querySelectorAll('.mast nav a')){
   if(item.hash===section)item.setAttribute('aria-current','location');
   else item.removeAttribute('aria-current');
  }
 };
 window.addEventListener('hashchange',setSection);
 setSection();
}
