import {audition,preset,soundFrames} from './sound-map.js';
import {createMix} from './mix.js';
import {loadBank} from './sources.js';

// This adapter is the only participant-side owner of audio. Never block a poem tick.
export function participantAudio(corpus,toggle,status,listen,onToggle){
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
