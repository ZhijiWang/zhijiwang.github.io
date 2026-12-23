import {END} from '../engine/params.js';

// Presentation alone owns the wall clock. Resuming keeps the fractional tick.
export function transport(draw, now=()=>performance.now()) {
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
