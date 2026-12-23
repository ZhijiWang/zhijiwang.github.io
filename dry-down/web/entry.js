'use strict';
(()=>{
  const paired=document.documentElement.querySelector('base')!==null;
  const inside=window.parent!==window;
  const expand=document.getElementById('expand');
  const report=message=>{
    const p=document.getElementById('error');
    p.hidden=false;
    p.textContent=message;
  };
  if(inside){
    document.body.classList.add('embedded');
    const main=document.querySelector('main');
    const notify=()=>parent.postMessage({dryDown:'size',height:Math.ceil(main.getBoundingClientRect().bottom)},'*');
    new ResizeObserver(notify).observe(document.body);
    new MutationObserver(records=>{
      if(records[0].oldValue===document.body.dataset.stage)return;
      notify();
      parent.postMessage({dryDown:'stage'},'*');
    }).observe(document.body,{attributes:true,attributeFilter:['data-stage'],attributeOldValue:true});
    if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){
      expand.hidden=false;
      expand.onclick=async()=>{
        try{
          if(document.fullscreenElement)await document.exitFullscreen();
          else await document.documentElement.requestFullscreen();
        }catch{report('For a larger view, open the standalone artwork.')}
      };
      document.addEventListener('fullscreenchange',()=>{
        expand.textContent=document.fullscreenElement?'Exit fullscreen':'Fullscreen';
        notify();
      });
    }
    // A recording must not play over a live performance.
    window.addEventListener('message',e=>{
      if(e.source!==parent || e.data!=='dry-down:quiet')return;
      const mute=document.getElementById('mute');
      if(mute.getAttribute('aria-pressed')==='false')mute.click();
    });
  }
  const failed=()=>report('Unable to open the artwork. Check the extracted dry-down folder and reload.');
  if(location.protocol==='file:'){
    // Local files cannot use fetch or module imports in most browsers.
    const local=document.createElement('script');
    local.src='web/local.js';local.onerror=failed;
    document.head.append(local);
  }else import(paired?'../between/paired.js':'./ui.js').catch(failed);
})();
