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
export function shape(id,p,frame){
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
