// CYF Musik – 10 selbst erzeugte Tracks (lizenzfrei, nichts wird geladen).
// Jeder Track plant genau einen Takt (4 Schläge). Ausgabe: MZ.d (trocken) und MZ.r (Hall) des laufenden Tracks.
// Nutzt das globale AudioContext "ac" aus index.html (erst beim Abspielen).
const MZ={d:null,r:null,fx:null};
const MZ_T={
 anthem:{n:"Machermax Anthem",bpm:126},
 neon:{n:"Neon Nacht",bpm:100,g:1.3},
 keller:{n:"Kellerloch",bpm:90,g:1.45},
 tunnel:{n:"Tunnel",bpm:132},
 beton:{n:"Beton",bpm:140},
 adrenalin:{n:"Adrenalin",bpm:174,g:1.15},
 stahl:{n:"Stahl",bpm:132},
 gipfel:{n:"Gipfel",bpm:110,g:1.15},
 lofi:{n:"Sonntagsdehnen",bpm:72,g:1.6},
 atem:{n:"Atem",bpm:60,g:1.9},
 upper:{n:"Upper Body",bpm:118,g:1.2}
};
// Pools: Halteübungen im Workout · Challenges · Dehnen
// 29.11.2026: Kellerloch und Sonntagsdehnen rausgeworfen (Max)
const MZ_W=["anthem","neon","tunnel","beton","stahl"],MZ_C=["beton","adrenalin","stahl","gipfel","tunnel"],MZ_S=["atem"];
function mzFx(){if(MZ.fx&&MZ.fx.ac===ac)return MZ.fx;
  const comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;comp.connect(ac.destination);
  const L=Math.floor(ac.sampleRate*2.4),ir=ac.createBuffer(2,L,ac.sampleRate);
  for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6)}
  const NB=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),nd=NB.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  const cv=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;cv[i]=Math.tanh(x*6)}
  return MZ.fx={ac,comp,ir,NB,cv}}
// Ein Track = eigener Kanal: trocken + eigener Hall → Pegel-Gain g (Lautstärke/Ducking) → Kompressor
function mzChannel(g){const X=mzFx(),d=ac.createGain(),cn=ac.createConvolver(),rg=ac.createGain();cn.buffer=X.ir;rg.gain.value=.35;d.connect(g);cn.connect(rg);rg.connect(g);g.connect(X.comp);return {d,r:cn}}
const mzMtof=m=>440*Math.pow(2,(m-69)/12);
const mzEnv=(g,s,a,v,d)=>{g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+a);g.gain.exponentialRampToValueAtTime(.0008,s+a+d)};
function mzOsc(type,f,s,d,v,o){o=o||{};const x=ac.createOscillator(),g=ac.createGain();x.type=type;x.frequency.setValueAtTime(f,s);if(o.to)x.frequency.exponentialRampToValueAtTime(o.to,s+(o.tt||d));if(o.det)x.detune.value=o.det;
  if(o.lp){const fl=ac.createBiquadFilter();fl.type="lowpass";fl.frequency.setValueAtTime(o.lp,s);if(o.lpTo)fl.frequency.exponentialRampToValueAtTime(o.lpTo,s+(o.lpT||d));fl.Q.value=o.q||1;x.connect(fl);fl.connect(g)}else x.connect(g);
  mzEnv(g,s,o.a||.005,v,d);g.connect(MZ.d);if(o.rv){const sg=ac.createGain();sg.gain.value=o.rv;g.connect(sg);sg.connect(MZ.r)}x.start(s);x.stop(s+(o.a||.005)+d+.05)}
function mzNoise(s,d,v,o){o=o||{};const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=MZ.fx.NB;f.type=o.t||"highpass";f.frequency.setValueAtTime(o.f||7000,s);if(o.fTo)f.frequency.exponentialRampToValueAtTime(o.fTo,s+d);f.Q.value=o.q||.8;
  n.connect(f);f.connect(g);if(o.lin){g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v,s+d)}else mzEnv(g,s,o.a||.002,v,d);g.connect(MZ.d);if(o.rv){const sg=ac.createGain();sg.gain.value=o.rv;g.connect(sg);sg.connect(MZ.r)}n.start(s,Math.random()*.5);n.stop(s+d+.05)}
const MI={
 kick:(s,v=.9,f=150,e=45,d=.32)=>mzOsc("sine",f,s,d,v,{to:e,tt:.11}),
 snare:(s,v=.5,rv=.15)=>{mzNoise(s,.18,v,{t:"bandpass",f:1900,q:.7,rv});mzOsc("triangle",190,s,.09,v*.6,{to:140})},
 clap:(s,v=.45)=>{[0,.012,.024].forEach(o=>mzNoise(s+o,.09,v,{t:"bandpass",f:1300,q:1.2,rv:.2}))},
 hat:(s,v=.12,open)=>mzNoise(s,open?.22:.045,v,{f:8500}),
 tom:(s,f,v=.6)=>mzOsc("sine",f,s,.45,v,{to:f*.55,tt:.4,rv:.25}),
 crash:(s,v=.12)=>mzNoise(s,1.6,v,{f:5000,rv:.3}),
 bass:(f,s,d,v=.35,type="sawtooth",lp=600)=>mzOsc(type,f,s,d,v,{lp,lpTo:Math.max(90,lp*.35),lpT:d,q:3}),
 sub:(f,s,d,v=.55,to)=>mzOsc("sine",f,s,d,v,{to,tt:d*.6,a:.01}),
 pad:(ns,s,d,v=.06,lp=1800)=>ns.forEach(m=>[-9,9].forEach(det=>mzOsc("sawtooth",mzMtof(m),s,d,v,{a:d*.35,lp,det,rv:.5}))),
 pluck:(m,s,v=.12,type="square",lp=2400,d=.25)=>mzOsc(type,mzMtof(m),s,d,v,{lp,lpTo:300,lpT:d,rv:.2}),
 bell:(m,s,v=.08)=>{mzOsc("sine",mzMtof(m),s,1.6,v,{rv:.6});mzOsc("sine",mzMtof(m)*2.76,s,.6,v*.35,{rv:.6})},
 keys:(ns,s,d,v=.06)=>ns.forEach(m=>{mzOsc("sine",mzMtof(m),s,d,v,{a:.01,rv:.25});mzOsc("triangle",mzMtof(m)*2,s,d*.5,v*.25,{rv:.25})}),
 power:(m,s,d,v=.12)=>{const g=ac.createGain(),f=ac.createBiquadFilter(),w=ac.createWaveShaper();w.curve=MZ.fx.cv;f.type="lowpass";f.frequency.value=3000;w.connect(f);f.connect(g);mzEnv(g,s,.005,v,d);g.connect(MZ.d);
  [0,7,12].forEach(i=>{const x=ac.createOscillator(),pre=ac.createGain();x.type="sawtooth";x.frequency.value=mzMtof(m+i);x.detune.value=(i-6)*3;pre.gain.value=.4;x.connect(pre);pre.connect(w);x.start(s);x.stop(s+d+.1)})}
};
const MZ_P={
 anthem(t,b,q){const{kick,hat,clap,bass,pluck,snare,crash}=MI,C=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]][b%4];
  for(let i=0;i<4;i++){const s=t+i*q;kick(s);hat(s+q/2,.14,true);if(i%2)clap(s);bass(mzMtof(C[0]-24),s+q/2,q*.45,.32)}
  [0,1.5,2.5,3.5].forEach(o=>C.forEach(m=>pluck(m+12,t+o*q,.05,"sawtooth",2600,.22)));
  if(b%8===7){for(let i=0;i<8;i++)snare(t+2*q+i*q/4,.12+i*.03,.05);mzNoise(t,4*q,.12,{f:400,fTo:9000,lin:1})}if(b%8===0)crash(t)},
 neon(t,b,q){const{kick,snare,hat,pluck,bass,pad}=MI,C=[[57,60,64],[53,57,60],[55,59,62],[52,55,59]][b%4];
  kick(t);kick(t+2*q);snare(t+q,.5,.45);snare(t+3*q,.5,.45);for(let i=0;i<8;i++)hat(t+i*q/2,.06);
  for(let i=0;i<16;i++)pluck(C[i%3]+12+(i%8>3?12:0),t+i*q/4,.06,"square",1800,.18);
  for(let i=0;i<8;i++)bass(mzMtof(C[0]-24+(i%2?12:0)),t+i*q/2,q*.4,.26,"sawtooth",900);if(b%2===0)pad(C,t,8*q,.035,1400)},
 keller(t,b,q){const{kick,snare,hat,keys,bass}=MI,C=[[57,60,64,67],[50,53,57,60],[55,59,62,65],[52,55,59,62]][b%4],sw=q*.16;
  kick(t,.9,120);kick(t+1.75*q,.7,120);kick(t+2.5*q,.85,120);snare(t+q,.55,.1);snare(t+3*q,.55,.1);
  for(let i=0;i<8;i++)hat(t+i*q/2+(i%2?sw:0),i%2?.06:.1);keys(C,t,q*1.8,.05);keys(C,t+2.5*q+sw,q*1.2,.04);
  bass(mzMtof(C[0]-24),t,q*.8,.4,"triangle",500);bass(mzMtof(C[0]-24+7),t+1.75*q,q*.5,.3,"triangle",500);bass(mzMtof(C[0]-24),t+2.5*q,q,.4,"triangle",500)},
 tunnel(t,b,q){const{kick,hat,bass,clap}=MI,A=[0,0,12,0,3,0,15,0,0,7,0,12,0,5,0,10],acc=[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0];
  for(let i=0;i<4;i++){const s=t+i*q;kick(s,1,130,40,.35);hat(s+q/2,.12);hat(s+q*.75,.05);bass(mzMtof(33),s+q/4,q*.6,.18,"sine",200)}
  if(b%2)for(let i=1;i<4;i+=2)clap(t+i*q,.25);
  for(let i=0;i<16;i++)mzOsc("sawtooth",mzMtof(45+A[i]),t+i*q/4,q/4*.9,acc[i]?.1:.06,{lp:acc[i]?2600:900,lpTo:220,lpT:q/4,q:12})},
 beton(t,b,q){const{kick,snare,hat,sub,bell}=MI,R=[48,44,41,43][b%4],M=[[63,60,67,65],[63,60,68,67],[60,63,65,63],[62,59,67,62]][b%4];
  kick(t);kick(t+2.75*q,.8);snare(t+2*q,.6,.25);
  for(let i=0;i<8;i++)hat(t+i*q/2,.09);if(b%2)for(let i=0;i<6;i++)hat(t+3.5*q+i*q/12,.06);
  sub(mzMtof(R-12),t,q*1.9,.6);sub(mzMtof(R-12),t+2.75*q,q*1.1,.5,mzMtof(R-7));M.forEach((m,i)=>bell(m,t+i*q,.06))},
 adrenalin(t,b,q){const{kick,snare,hat,pad,crash}=MI,C=[[50,53,57],[46,50,53],[48,52,55],[45,49,52]][b%4];
  kick(t);kick(t+2.5*q,.85);snare(t+q,.6,.1);snare(t+3*q,.6,.1);for(let i=0;i<8;i++)hat(t+i*q/2+(i%2?q*.05:0),i%2?.08:.12);hat(t+3.75*q,.07);
  [-14,14].forEach(det=>mzOsc("sawtooth",mzMtof(C[0]-24),t,4*q*.95,.16,{lp:700,lpTo:240,lpT:4*q,det,q:4}));if(b%4===0){pad(C,t,16*q,.03,2200);crash(t)}},
 stahl(t,b,q){const{kick,snare,hat,crash,power,bass}=MI,R=[40,36,38,43][b%4];
  kick(t);kick(t+1.5*q,.8);kick(t+2*q);snare(t+q,.6,.15);snare(t+3*q,.6,.15);for(let i=0;i<8;i++)hat(t+i*q/2,.08);if(b%4===0)crash(t,.16);
  for(let i=0;i<8;i++)power(R+12,t+i*q/2,q*.42,.09);bass(mzMtof(R-12),t,q*4*.95,.3,"sawtooth",400)},
 gipfel(t,b,q){const{tom,kick,hat,snare,pad,sub,bell,crash}=MI,C=[[50,53,57],[46,50,53],[53,57,60],[48,52,55]][b%4],L=b%16,up=Math.min(1,.4+L/16);
  tom(t,90,.7);tom(t+1.5*q,90,.5);tom(t+2*q,110,.6);tom(t+3*q,80,.55*up);if(L>3){kick(t,.8);kick(t+2*q,.8)}if(L>7)for(let i=0;i<8;i++)hat(t+i*q/2,.06);if(L>7){snare(t+q,.45,.4);snare(t+3*q,.45,.4)}
  if(b%2===0)pad(C.concat([C[0]+12]),t,8*q,.035*up,1200+up*1600);sub(mzMtof(C[0]-24),t,4*q,.35);[C[2]+12,C[1]+12,C[0]+12,C[1]+12].forEach((m,i)=>bell(m,t+i*q,.05*up));
  if(L===15){mzNoise(t,4*q,.18,{f:300,fTo:10000,lin:1});crash(t+4*q,.2)}},
 lofi(t,b,q){const{kick,snare,hat,keys,bass}=MI,C=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]][b%4],sw=q*.18;
  mzNoise(t,4*q,.025,{t:"bandpass",f:3000,q:.4});for(let i=0;i<6;i++)mzNoise(t+Math.random()*4*q,.02,.06,{f:2000});
  kick(t,.6,110,40,.25);kick(t+2.25*q+sw,.5,110,40,.25);snare(t+q,.3,.2);snare(t+3*q,.3,.2);for(let i=0;i<8;i++)hat(t+i*q/2+(i%2?sw:0),.035);
  keys(C,t,q*3.5,.045);bass(mzMtof(C[0]-24),t,q*1.6,.28,"triangle",380);bass(mzMtof(C[0]-17),t+2*q+sw,q*1.4,.22,"triangle",380)},
 atem(t,b,q){const{pad,sub,bell}=MI,C=[[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61]][b%4],S=[62,64,66,69,71,74,76,78];
  pad(C,t,4*q*1.1,.03,900);sub(mzMtof(C[0]-12),t,4*q,.18);for(let i=0;i<3;i++)if(Math.random()<.7)bell(S[Math.floor(Math.random()*S.length)],t+i*q*1.3+Math.random()*q*.4,.05)},
 // 6.12.2026: für das „3 Min Upper Body Home Workout“ – eigener Beat im Stil des Reels (118 BPM, G-Moll, schwerer 808-Bass), selbst komponiert
 upper(t,b,q){const{kick,clap,hat,sub,pluck,crash,snare}=MI,R=[43,39,46,41][b%4],C=[[55,58,62],[51,55,58],[58,62,65],[53,57,60]][b%4],L=b%8;
  kick(t,1,155,42,.36);kick(t+1.5*q,.75,150,42,.3);kick(t+2.5*q,.9,155,42,.34);if(L===3||L===7)kick(t+3.75*q,.6);
  clap(t+q,.42);clap(t+3*q,.42);
  for(let i=0;i<16;i++){const roll=(L===3||L===7)&&i>=12;hat(t+i*q/4,i%4===2?.11:i%2?.04:.07);if(roll)hat(t+i*q/4+q/8,.05)}
  sub(mzMtof(R-12),t,q*1.4,.62,mzMtof(R-12)*.97);sub(mzMtof(R-12),t+1.5*q,q*.9,.5);sub(mzMtof(R-12+(L%2?3:-2)),t+2.5*q,q*1.4,.55,mzMtof(R-12));
  const M=[[67,70,74,72,70,67,65,67],[67,70,72,74,77,74,72,70]][(b>>2)%2];if(L>=2)M.forEach((m,i)=>{if(i%2===0||L>=4)pluck(m,t+i*q/2+(i%2?q/4:0),.055,"square",2200,.16)});
  if(L>=4&&b%2===0)C.forEach(m=>pluck(m+12,t,.035,"sawtooth",1600,q*1.8));
  if(L===7){for(let i=0;i<4;i++)snare(t+3*q+i*q/4,.12+i*.04,.05);mzNoise(t,4*q,.1,{f:500,fTo:8000,lin:1})}if(L===0)crash(t,.1)},
};
