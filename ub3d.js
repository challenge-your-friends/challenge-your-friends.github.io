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
function KP(sh,hd,el,g){g=g||[.1,0];return {gL:V(hd[0]+g[0],0,hd[1]+g[1]),gR:V(hd[0]+g[0],0,-hd[1]-g[1]),hd:V(.78,sh+.06,0),nk:V(.62,sh+.02,0),sL:V(.55,sh,.2),sR:V(.55,sh,-.2),eL:V(el[0],el[1],el[2]),eR:V(el[0],el[1],-el[2]),
  hL:V(hd[0],0,hd[1]),hR:V(hd[0],0,-hd[1]),pv:V(-.2,sh*.33,0),pL:V(-.2,sh*.33,.12),pR:V(-.2,sh*.33,-.12),kL:V(-.6,0,.1),kR:V(-.6,0,-.1),fL:V(-.92,.1,.09),fR:V(-.92,.1,-.09)}}
function pike(lo){const sy=lo?.24:.5;return {hd:V(lo?.63:.56,lo?.09:.36,0),nk:V(.48,sy+.02,0),sL:V(.42,sy,.2),sR:V(.42,sy,-.2),
  gL:V(.68,0,.24),gR:V(.68,0,-.24),eL:V(lo?.38:.5,lo?.27:.25,lo?.33:.22),eR:V(lo?.38:.5,lo?.27:.25,-(lo?.33:.22)),hL:V(.58,0,.24),hR:V(.58,0,-.24),
  pv:V(-.08,lo?.78:.86,0),pL:V(-.08,lo?.78:.86,.12),pR:V(-.08,lo?.78:.86,-.12),kL:V(-.38,.42,.12),kR:V(-.38,.42,-.12),fL:V(-.7,0,.12),fR:V(-.7,0,-.12)}}
// Abläufe: [Pose, Dauer in Schlägen, Anteil der Bewegung (Rest = halten)]
const SEQ={
 pj:()=>{const A=hi({fz:.07}),B=hi({fz:.5,py:.04});return [[A,1,.35],[B,1,.35]]},
 pu:()=>{const A=hi(),B=lowPU();return [[A,1,.8],[B,1,.8]]},
 st:()=>{const A=hi({fz:.2}),R=set(A,{hR:V(.6,.5,.14),eR:V(.7,.38,-.05)}),L=set(A,{hL:V(.6,.5,-.14),eL:V(.7,.38,.05)});
   R.sR=V(.6,.55,-.2);L.sL=V(.6,.55,.2);return [[A,1,.5],[R,1,.5],[A,1,.5],[L,1,.5]]},
 mc:()=>{const A=hi({fz:.1}),R=set(A,{kR:V(.12,.24,-.13),fR:V(-.22,.12,-.12)}),L=set(A,{kL:V(.12,.24,.13),fL:V(-.22,.12,.12)});return [[R,.5,.6],[L,.5,.6]]},
 pl:()=>{const A=fore(),B=set(A,{});B.pv=V(-.3,.31,0);B.pL=V(-.3,.31,.12);B.pR=V(-.3,.31,-.12);B.hd=V(.7,.405,0);return [[A,2,.5],[B,2,.5]]},
 lk:()=>[[KP(.5,[.55,.24],[.55,.25,.23]),2,.8],[KP(.17,[.55,.24],[.43,.22,.37]),2,.8]],
 lb:()=>[[KP(.5,[.32,.22],[.43,.25,.21],[-.11,0]),2,.8],[KP(.2,[.32,.22],[.22,.3,.2],[-.11,0]),2,.8]],
 ld:()=>[[KP(.5,[.58,.05],[.57,.25,.13],[.07,-.05]),2,.8],[KP(.15,[.58,.05],[.5,.2,.35],[.07,-.05]),2,.8]],
 lw:()=>{const G={gL:V(.7,0,.48),gR:V(.7,0,-.48)},A=set(hi(),Object.assign({hL:V(.6,0,.44),hR:V(.6,0,-.44),eL:V(.6,.28,.34),eR:V(.6,.28,-.34)},G)),B=set(lowPU(),Object.assign({hL:V(.6,0,.44),hR:V(.6,0,-.44),eL:V(.55,.24,.52),eR:V(.55,.24,-.52)},G));return [[A,2,.8],[B,2,.8]]},
 lp:()=>[[pike(0),2,.8],[pike(1),2,.8]],
 lx:()=>[[KP(.5,[.82,.08],[.69,.25,.16],[.1,-.02]),2,.8],[KP(.3,[.82,.08],[.5,.02,.17],[.1,-.02]),2,.8]],
 pw:()=>{const F=fore(),H=hi(),hl=half("R"),hr=half("L");return [[F,1,.7],[hl,1,.7],[H,1,.7],[hr,1,.7]]}
};
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function poseAt(id,ms){const S=SEQ[id]();const tot=S.reduce((a,x)=>a+x[1],0)*BEAT;let t=ms%tot,i=0;while(t>S[i][1]*BEAT){t-=S[i][1]*BEAT;i++}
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
    h+='<line x1="'+s.a[0].toFixed(1)+'" y1="'+s.a[1].toFixed(1)+'" x2="'+s.b[0].toFixed(1)+'" y2="'+s.b[1].toFixed(1)+'" stroke="'+col+'" stroke-width="'+(s.k===2?7:s.k===0?4:s.k===3?3.5:5.5)+'" opacity="'+(1-far*.45).toFixed(2)+'"/>'});
  const hd=P.hd;h+='<circle cx="'+hd[0].toFixed(1)+'" cy="'+hd[1].toFixed(1)+'" r="8" fill="currentColor" stroke="none"/>';
  return '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+h+'</g>'}
["lk","lb","ld","lw","lp","lx"].forEach(id=>CAMS[id]=[.75,.45,68,110,62]);
const MAP={ubpj:"pj",ubpu:"pu",ubst:"st",ubmc:"mc",ubpl:"pl",ubpw:"pw",lsk:"lk",lsb:"lb",lsd:"ld",lsw:"lw",lsp:"lp",lsx:"lx"};
window.UBA=MAP;
window.ubFrame=(k,ms)=>{CAM=CAMS[MAP[k]]||null;return draw(poseAt(MAP[k],ms||0))};
// Läuft im Takt (nutzt skAnim der App, damit jeder Wechsel die Animation sauber stoppt)
window.ubRun=(el,k,stopIf)=>{cancelAnimationFrame(skAnim);const f=now=>{if(stopIf&&stopIf())return;el.innerHTML=ubFrame(k,now);skAnim=requestAnimationFrame(f)};skAnim=requestAnimationFrame(f)};
let allR=0;window.ubAll=(sel,stopIf)=>{cancelAnimationFrame(allR);const f=now=>{if(stopIf())return;document.querySelectorAll(sel).forEach(el=>{el.innerHTML=ubFrame(el.dataset.ub,now)});allR=requestAnimationFrame(f)};allR=requestAnimationFrame(f)};
})();
