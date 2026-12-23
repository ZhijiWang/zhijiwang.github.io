'use strict';
const toggle = document.querySelector('.toggle');
if (toggle) {
  const scene = document.querySelector('.facade');
  const frames = scene.querySelectorAll('img');
  toggle.hidden = false;
  toggle.onclick = () => {
    const later = scene.classList.toggle('after');
    frames[0].setAttribute('aria-hidden',String(later));
    frames[1].setAttribute('aria-hidden',String(!later));
    document.querySelector('.result').textContent = later ? '14 Apr 2026 · Off the route' : '12 Apr 2026 · On the route';
    toggle.firstElementChild.textContent = later ? 'Show earlier map' : 'Show later map';
    toggle.lastElementChild.textContent = later ? ' ←' : ' →';
  };
  const mark = () => {
    const current = ['research','about'].find(id => location.hash==='#'+id) || (location.hash==='#studies'?'research':'works');
    for(const item of document.querySelectorAll('nav a')){
      if(item.hash==='#'+current)item.setAttribute('aria-current','location');
      else item.removeAttribute('aria-current');
    }
  };
  addEventListener('hashchange',mark);
  mark();
}
const box = document.querySelector('.postbox');
if (box && box.showModal){
  const launch = document.getElementById('play');
  const game = box.querySelector('iframe');
  launch.onclick = e => {
    if(e.metaKey||e.shiftKey||e.ctrlKey||e.altKey)return;
    e.preventDefault();
    document.querySelector("video")?.pause();
    box.showModal();
    game.onload=()=>{if(box.open)game.focus()};
    game.src=launch.getAttribute('href');
  };
  box.querySelector('button').onclick=()=>box.close();
  box.onclose=()=>{game.onload=null;game.removeAttribute('src');launch.focus()};
}
const verse = document.querySelector('.verse');
if(verse){
  const replay = document.getElementById('replay');
  replay.hidden=false;
  let running=false;
  function read(){
    verse.classList.remove('animate');
    void verse.offsetWidth;
    verse.classList.add('animate');
    for(const el of verse.children) el.style.animationPlayState='running';
    replay.textContent='Pause Ⅱ';
    running=true;
  }
  verse.lastElementChild.onanimationend=()=>{replay.textContent='Replay ↻';running=false};
  replay.onclick=()=>{
    if(!running)return read();
    const pause=verse.firstElementChild.style.animationPlayState!=='paused';
    for(const el of verse.children) el.style.animationPlayState=pause?'paused':'running';
    replay.textContent=pause?'Resume ▷':'Pause Ⅱ';
  };
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) document.fonts.ready.then(read);
}
