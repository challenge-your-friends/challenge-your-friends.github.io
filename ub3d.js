// ---------- 3D-Strichfigur für das „3 Min Upper Body Home Workout“ (6.12.2026) ----------
// Schräg von vorne gesehen (wie im Reel), Bewegung im Takt des Beats (118 BPM).
// Koordinaten: x = nach vorne (Kopfrichtung), y = hoch, z = links (+) / rechts (−). Boden y = 0.
(function(){
const BEAT=60000/118;
const V=(x,y,z)=>[x,y,z];
// Grundhaltungen
function hi(o){o=o||{};const fz=o.fz||.09,sy=o.sy||.56;return {
  hd:V(.84,sy+.07,0),nk:V(.66,sy+.02,0),sL:V(.6,sy,.2),sR:V(.6,sy,-.2),eL:V(.6,sy/2,.21),eR:V(.6,sy/2,-.21),hL:V(.6,0,.22),hR:V(.6,0,-.22),
  pv:V(-.28,sy*.8+(o.py||0),0),pL:V(-.28,sy*.8+(o.py||0),.12),pR:V(-.28,sy*.8+(o.py||0),-.12),
  kL:V(-.68,sy*.45+(o.py||0)*.5,(fz+.12)/2+.01),kR:V(-.68,sy*.45+(o.py||0)*.5,-(fz+.12)/2-.01),fL:V(-1.08,0,fz),fR:V(-1.08,0,-fz)}}
function lowPU(){return {hd:V(.86,.25,0),nk:V(.68,.21,0),sL:V(.6,.19,.2),sR:V(.6,.19,-.2),eL:V(.5,.24,.33),eR:V(.5,.24,-.33),hL:V(.6,0,.24),hR:V(.6,0,-.24),
  pv:V(-.28,.17,0),pL:V(-.28,.17,.12),pR:V(-.28,.17,-.12),kL:V(-.68,.1,.1),kR:V(-.68,.1,-.1),fL:V(-1.08,0,.09),fR:V(-1.08,0,-.09)}}
function fore(){return {hd:V(.7,.4,0),nk:V(.54,.35,0),sL:V(.5,.32,.18),sR:V(.5,.32,-.18),eL:V(.5,.02,.17),eR:V(.5,.02,-.17),hL:V(.8,.02,.08),hR:V(.8,.02,-.08),
  pv:V(-.3,.3,0),pL:V(-.3,.3,.12),pR:V(-.3,.3,-.12),kL:V(-.7,.16,.1),kR:V(-.7,.16,-.1),fL:V(-1.1,0,.09),fR:V(-1.1,0,-.09)}}
const cp=p=>{const o={};for(const k in p)o[k]=p[k].slice();return o};
function set(p,ch){const o=cp(p);for(const k in ch)o[k]=ch[k];return o}
// halb hoch: ein Arm gestreckt, einer auf dem Unterarm
function half(side){const a=hi(),b=fore(),o=cp(b),U=side,D=side==="L"?"R":"L";
  // Arm U schon gestreckt auf der Hand, Arm D noch auf dem Unterarm
  ["s","e","h"].forEach(j=>{o[j+U]=a[j+U].slice()});o["s"+U][1]=.5;o["e"+U]=V(.6,.25,o["e"+U][2]);o["s"+D][1]=.38;
  o.nk=V(.6,.47,0);o.hd=V(.79,.53,0);["pv","pL","pR"].forEach(k=>o[k][1]=.4);o.kL[1]=o.kR[1]=.2;return o}
// 12.12.2026: Liegestütz-Varianten auf den Knien (Liegestütze Spezial)
// 12.12.2026 (Max): wie im Video – Knie am Boden etwa unter der Hüfte, Hüfte fast 90° gebeugt, Füße hinten hoch und gekreuzt
function KP(sh,hd,el,g){g=g||[.1,0];const py=.42-(.5-sh)*.3;return {gL:V(hd[0]+g[0],0,hd[1]+g[1]),gR:V(hd[0]+g[0],0,-hd[1]-g[1]),hd:V(.78,sh+.06,0),nk:V(.62,sh+.02,0),sL:V(.55,sh,.2),sR:V(.55,sh,-.2),eL:V(el[0],el[1],el[2]),eR:V(el[0],el[1],-el[2]),
  hL:V(hd[0],0,hd[1]),hR:V(hd[0],0,-hd[1]),pv:V(-.1,py,0),pL:V(-.1,py,.12),pR:V(-.1,py,-.12),kL:V(-.28,0,.12),kR:V(-.28,0,-.12),fL:V(-.6,.2,-.04),fR:V(-.6,.16,.04)}}
function fist(o){o.fist=V(1,0,0);return o}
// 12.12.2026: Bauchbrenner – sitzend, Oberkörper zurückgelehnt, Hände hinter dem Po, Beine schweben (Video coach.kenny24)
const LG={low:[.42,.12,.86,.15],tuck:[.24,.42,.16,.14],high:[.34,.36,.62,.74],mid:[.4,.24,.8,.4],hov:[.42,.1,.86,.12],flr:[.42,.06,.86,.02]};
function SB(l,r,zl,zr){l=LG[l]||l;r=LG[r]||r;zl=zl||[.11,.09];zr=zr||[-.11,-.09];return {hd:V(-.44,.62,0),nk:V(-.36,.53,0),sL:V(-.34,.48,.2),sR:V(-.34,.48,-.2),
  eL:V(-.47,.24,.25),eR:V(-.47,.24,-.25),hL:V(-.58,0,.26),hR:V(-.58,0,-.26),gL:V(-.5,0,.27),gR:V(-.5,0,-.27),
  pv:V(0,.1,0),pL:V(0,.1,.11),pR:V(0,.1,-.11),kL:V(l[0],l[1],zl[0]),fL:V(l[2],l[3],zl[1]),kR:V(r[0],r[1],zr[0]),fR:V(r[2],r[3],zr[1])}}
// Abläufe: [Pose, Dauer in Schlägen, Anteil der Bewegung (Rest = halten)]
const SEQ={
 pj:()=>{const A=hi({fz:.07}),B=hi({fz:.5,py:.04});return [[A,1,.35],[B,1,.35]]},
 pu:()=>{const A=hi(),B=lowPU();return [[A,1,.8],[B,1,.8]]},
 st:()=>{const A=hi({fz:.2}),R=set(A,{hR:V(.6,.5,.14),eR:V(.7,.38,-.05)}),L=set(A,{hL:V(.6,.5,-.14),eL:V(.7,.38,.05)});
   R.sR=V(.6,.55,-.2);L.sL=V(.6,.55,.2);return [[A,1,.5],[R,1,.5],[A,1,.5],[L,1,.5]]},
 mc:()=>{const A=hi({fz:.1}),R=set(A,{kR:V(.12,.24,-.13),fR:V(-.22,.12,-.12)}),L=set(A,{kL:V(.12,.24,.13),fL:V(-.22,.12,.12)});return [[R,.5,.6],[L,.5,.6]]},
 pl:()=>{const A=fore(),B=set(A,{});B.pv=V(-.3,.31,0);B.pL=V(-.3,.31,.12);B.pR=V(-.3,.31,-.12);B.hd=V(.7,.405,0);return [[A,2,.5],[B,2,.5]]},
 // 12.12.2026 abends: nach genauer Video-Analyse + Max' Beschreibung (9 Übungen)
 lf1:()=>{const A=fist(KP(.5,[.56,.12],[.56,.25,.15],[.05,0])),B=fist(KP(.17,[.56,.12],[.46,.22,.32],[.05,0]));return [[A,2,.8],[B,2,.8]]},
 lk:()=>[[KP(.5,[.56,.27],[.56,.26,.28],[.09,.03]),2,.8],[KP(.17,[.56,.27],[.46,.22,.42],[.09,.03]),2,.8]],
 lf2:()=>{const A=fist(KP(.5,[.45,.3],[.48,.26,.3],[-.05,0])),B=fist(KP(.2,[.45,.3],[.32,.28,.33],[-.05,0]));return [[A,2,.8],[B,2,.8]]},
 lf3:()=>{const A=fist(KP(.5,[.56,.34],[.56,.26,.34],[.05,0])),B=fist(KP(.17,[.56,.34],[.47,.22,.5],[.05,0]));return [[A,2,.8],[B,2,.8]]},
 ld:()=>[[KP(.5,[.58,.05],[.57,.25,.14],[.07,-.05]),2,.8],[KP(.15,[.58,.05],[.5,.2,.38],[.07,-.05]),2,.8]],
 lw:()=>[[KP(.5,[.55,.5],[.55,.27,.38],[0,.1]),2,.8],[KP(.17,[.55,.5],[.5,.22,.62],[0,.1]),2,.8]],
 lr:()=>{const U=KP(.5,[.62,.27],[.6,.26,.28],[.09,.03]),D=KP(.17,[.62,.27],[.5,.22,.42],[.09,.03]),B=KP(.25,[.62,.27],[.45,.22,.25],[.09,.03]);
   B.sL=V(.28,.27,.2);B.sR=V(.28,.27,-.2);B.eL=V(.45,.14,.24);B.eR=V(.45,.14,-.24);B.nk=V(.36,.24,0);B.hd=V(.42,.17,0);B.pv=V(-.42,.32,0);B.pL=V(-.42,.32,.12);B.pR=V(-.42,.32,-.12);
   return [[U,2,.8],[D,2,.8],[U,2,.8],[B,2,.8]]},
 lx:()=>[[KP(.45,[.78,.035],[.64,.2,.2],[0,-.035]),2,.8],[KP(.27,[.78,.035],[.5,0,.24],[0,-.035]),2,.8]],
 lc:()=>{const mk=(sh,ey)=>{const o=fist(KP(sh,[.6,.2],[.52,ey,.2],[0,0]));o.hL=V(.6,0,-.17);o.hR=V(.56,0,.17);o.gL=V(.6,0,-.22);o.gR=V(.56,0,.22);return o};return [[mk(.44,.22),2,.8],[mk(.27,0),2,.8]]},
 b1:()=>[[SB("hov","hov",[.12,.12],[-.12,-.12]),2,.8],[SB("tuck","tuck",[.12,.12],[-.12,-.12]),2,.8]],
 b2:()=>[[SB("high","flr"),2,.8],[SB("flr","flr"),2,.8],[SB("flr","high"),2,.8],[SB("flr","flr"),2,.8]],
 b3:()=>[[SB("hov","hov",[.07,.03],[-.07,-.03]),2,.8],[SB("tuck","tuck",[.08,.03],[-.08,-.03]),2,.8]],
 b4:()=>{const T=[.22,.4,.14,.14],f=[.07,.05],r=[-.07,-.05];return [[SB(T,T,[.3,.25],[.18,.13]),2,.8],[SB("hov","hov",f,r),2,.8],[SB(T,T,[-.18,-.13],[-.3,-.25]),2,.8],[SB("hov","hov",f,r),2,.8]]},
 b5:()=>[[SB("mid","mid",[.07,.05],[-.07,-.05]),4,.5],[SB([.4,.26,.8,.43],[.4,.26,.8,.43],[.07,.05],[-.07,-.05]),4,.5]],
 b6:()=>{const T=[.42,.08,.86,.04],M=[.4,.24,.8,.4];return [[SB(M,M,[.14,.24],[-.14,-.24]),1,.9],[SB(T,T,[.2,.44],[-.2,-.44]),1,.9],[SB(M,M,[.14,.24],[-.14,-.24]),1,.9],[SB(T,T,[.07,.04],[-.07,-.04]),1,.9]]},
 b7:()=>[[SB([.4,.3,.78,.52],"hov"),1,.9],[SB("hov",[.4,.3,.78,.52]),1,.9]],
 b8:()=>[[SB("high","hov"),2,.8],[SB("hov","hov"),2,.8],[SB("hov","high"),2,.8],[SB("hov","hov"),2,.8]],
 pw:()=>{const F=fore(),H=hi(),hl=half("R"),hr=half("L");return [[F,1,.7],[hl,1,.7],[H,1,.7],[hr,1,.7]]}
};
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const SQC={};// Abläufe nur einmal berechnen
function poseAt(id,ms){const S=SQC[id]||(SQC[id]=SEQ[id]());const tot=S.reduce((a,x)=>a+x[1],0)*BEAT;let t=ms%tot,i=0;while(t>S[i][1]*BEAT){t-=S[i][1]*BEAT;i++}
  const prev=S[(i+S.length-1)%S.length][0],cur=S[i][0],mv=S[i][2],x=Math.min(1,t/(S[i][1]*BEAT*mv));const e=ease(x),o={};
  for(const k in cur)o[k]=prev[k].map((v,j)=>v+(cur[k][j]-v)*e);return o}
// Kamera: schräg von vorne-links, leicht von oben
let YAW=-2.35,PIT=.42,SC=72,CX=88,CY=74;
// 12.12.2026: eigene Kamera je Ablauf (Liegestütze Spezial: schräg von vorne wie im Video)
const CAMS={};let CAM=null;window.ubCam=(id,c)=>{CAMS[id]=c};
function proj(p){const c=CAM||[YAW,PIT,SC,CX,CY],cy=Math.cos(c[0]),sy=Math.sin(c[0]),x1=p[0]*cy-p[2]*sy,z1=p[0]*sy+p[2]*cy,cp_=Math.cos(c[1]),sp=Math.sin(c[1]),y2=p[1]*cp_-z1*sp,z2=p[1]*sp+z1*cp_;
  return [c[3]+x1*c[2],c[4]-y2*c[2],z2]}
const SEG=[["hL","gL",3],["hR","gR",3],["sL","eL",1],["eL","hL",1],["sR","eR",1],["eR","hR",1],["pL","kL",1],["kL","fL",1],["pR","kR",1],["kR","fR",1],["sL","sR",0],["pL","pR",0],["nk","pv",2]];
function draw(p){const P={};for(const k in p)P[k]=proj(p[k]);
  // Schatten / Boden
  const fl=[[-1.35,-.6],[1.05,-.6],[1.05,.6],[-1.35,.6]].map(([x,z])=>proj([x,0,z]));
  let h='<polygon points="'+fl.map(q=>q[0].toFixed(1)+","+q[1].toFixed(1)).join(" ")+'" fill="#ffffff10" stroke="none"/>';
  const segs=SEG.filter(s=>P[s[0]]&&P[s[1]]).map(s=>({a:P[s[0]],b:P[s[1]],k:s[2],z:(P[s[0]][2]+P[s[1]][2])/2,side:/L$/.test(s[0])?"L":/R$/.test(s[0])?"R":""}));
  const zs=segs.map(s=>s.z),zmin=Math.min(...zs),zmax=Math.max(...zs);
  segs.sort((a,b)=>b.z-a.z);
  segs.forEach(s=>{const far=(s.z-zmin)/((zmax-zmin)||1);const col=s.side==="R"?"var(--acc)":"currentColor";
    h+='<line x1="'+s.a[0].toFixed(1)+'" y1="'+s.a[1].toFixed(1)+'" x2="'+s.b[0].toFixed(1)+'" y2="'+s.b[1].toFixed(1)+'" stroke="'+col+'" stroke-width="'+(s.k===2?7:s.k===0?4:s.k===3?5:5.5)+'" opacity="'+(1-far*.45).toFixed(2)+'"/>'});
  if(p.fist)['hL','hR'].forEach(k=>{const q=P[k];h+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="4.5" fill="'+(k==='hR'?'var(--acc)':'currentColor')+'" stroke="none"/>'});
  const hd=P.hd;h+='<circle cx="'+hd[0].toFixed(1)+'" cy="'+hd[1].toFixed(1)+'" r="8" fill="currentColor" stroke="none"/>';
  return '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+h+'</g>'}
["b1","b2","b3","b4","b5","b6","b7","b8"].forEach(id=>CAMS[id]=[.55,.32,70,118,80]);
["lk","ld","lw","lx","lf1","lf2","lf3","lr","lc"].forEach(id=>CAMS[id]=[1.05,.3,74,104,74]);
const MAP={ubpj:"pj",ubpu:"pu",ubst:"st",ubmc:"mc",ubpl:"pl",ubpw:"pw",lsk:"lk",lsd:"ld",lsw:"lw",lsx:"lx",bb1:"b1",bb2:"b2",bb3:"b3",bb4:"b4",bb5:"b5",bb6:"b6",bb7:"b7",bb8:"b8",lsf1:"lf1",lsf2:"lf2",lsf3:"lf3",lsr:"lr",lsc:"lc"};
window.UBA=MAP;
window.ubFrame=(k,ms)=>{CAM=CAMS[MAP[k]]||null;return draw(poseAt(MAP[k],ms||0))};
// 17.12.2026: Gelenke für die neue Figur (kbfig.js)
window.ubPose=(k,ms)=>({p:poseAt(MAP[k],ms||0),c:CAMS[MAP[k]]||[YAW,PIT,SC,CX,CY]});
// zweite Ansicht (von der Seite) für die Übungsdetails
// Übungen mit seitlicher Bewegung: zweite Ansicht von vorne statt von der Seite
const SIDE={bb4:[1.57,.35,62,104,72],bb6:[1.57,.35,62,104,72],ubpj:[-1.57,.6,62,100,74],ubst:[-1.57,.6,62,100,74]};window.ubSide=(k,c)=>{SIDE[k]=c};
window.ubFrameSide=(k,ms)=>{CAM=SIDE[k]||[0,.12,64,104,84];const s=draw(poseAt(MAP[k],ms||0));CAM=null;return s};
// Läuft im Takt (nutzt skAnim der App, damit jeder Wechsel die Animation sauber stoppt)
window.ubRun=(el,k,stopIf)=>{cancelAnimationFrame(skAnim);const f=now=>{if(stopIf&&stopIf())return;el.innerHTML=ubFrame(k,now);skAnim=requestAnimationFrame(f)};skAnim=requestAnimationFrame(f)};
// 13.12.2026: nur sichtbare Figuren, höchstens 20 Bilder/s
const vis=el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width>0};
let allR=0;window.ubAll=(sel,stopIf)=>{cancelAnimationFrame(allR);let last=-1e9,first=true;const f=now=>{if(stopIf())return;if(now-last>=50){last=now;document.querySelectorAll(sel).forEach(el=>{if(first||vis(el))el.innerHTML=ubFrame(el.dataset.ub,now)});first=false}allR=requestAnimationFrame(f)};allR=requestAnimationFrame(f)};
})();
