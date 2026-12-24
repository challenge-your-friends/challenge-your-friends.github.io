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
// 24.12.2026: Bauchbrenner 2 (Video arielyu.fit) – Rückenlage mit angehobenen Schultern; IK hält Arm- und Beinlängen menschlich
const vs=(a,b)=>a.map((v,i)=>v-b[i]),va=(a,b,k)=>a.map((v,i)=>v+b[i]*(k==null?1:k)),vl=a=>Math.hypot(a[0],a[1],a[2]),vn=a=>{const l=vl(a)||1;return a.map(v=>v/l)};
function IK2(S,T,a,b,hint){const v=vs(T,S),d=Math.max(.05,Math.min(vl(v),a+b-.004)),w=vn(v),x=(a*a+d*d-b*b)/(2*d),hh=Math.sqrt(Math.max(0,a*a-x*x)),dt=hint[0]*w[0]+hint[1]*w[1]+hint[2]*w[2],p=vn(va(hint,w,-dt));return [va(va(S,w,x),p,hh),va(S,w,d)]}
// nk/hd = Hals/Kopf, rot = Drehung des Oberkörpers (+ = linke Schulter nach vorn), hL/hR Hände, eH Ellbogenrichtung [L,R], fL/fR Füße
function LY(o){const pv=o.pv||[0,.1,0],up=vn(vs(o.nk,pv)),f=vn([up[1],-up[0],0]),a=(o.rot||0)*Math.PI/180,sd=[f[0]*Math.sin(a),f[1]*Math.sin(a),Math.cos(a)],r={hd:o.hd,nk:o.nk,pv,sL:va(o.nk,sd,.2),sR:va(o.nk,sd,-.2),pL:va(pv,[0,0,.11]),pR:va(pv,[0,0,-.11])};
  ["L","R"].forEach((s,i)=>{const h=typeof o["h"+s]==="function"?o["h"+s](r["s"+s],f,sd):o["h"+s],e=IK2(r["s"+s],h,.315,.285,o.eH[i]);r["e"+s]=e[0];r["h"+s]=e[1];const k=IK2(r["p"+s],o["f"+s],.47,.46,o.kH?o.kH[i]:[0,1,0]);r["k"+s]=k[0];r["f"+s]=k[1]});return r}
// Arme/Beine mit echten Längen an Rumpfpunkte setzen. eH/kH = Richtung, in die Ellbogen/Knie zeigen
function LM(r,o){["L","R"].forEach((s,i)=>{const z=i?-1:1,e=IK2(r["s"+s],o["h"+s],.315,.285,(o.eH||[[-1,0,0],[-1,0,0]])[i]);r["e"+s]=e[0];r["h"+s]=e[1];const k=IK2(r["p"+s],o["f"+s],.47,.46,(o.kH||[[1,0,0],[1,0,0]])[i]);r["k"+s]=k[0];r["f"+s]=k[1]});return r}
// WL = Wand (Abstand, halbe Breite); WC = Crunch mit Füßen an der Wand, c 0..1 = hoch
function WC(c,q){const z=q.lz||0,o=LY(Object.assign({nk:[-.52+.12*c,.15+.27*c,z],hd:[-.68+.17*c,.17+.4*c,z*1.4],eH:[[0,-.3,1],[0,-.3,-1]],fL:[.61,.6,.15],fR:[.61,.6,-.15]},q));o.WL=[.67,.42,0];return o}
// Bauchlage, Kopf nach +x; sx = Schulterblätter vor/zurück
function PR(o){const y=.13,sx=.46+(o.sx||0);return LM({pv:V(-.1,.11,0),nk:V(.46,y,0),hd:V(.63,.13,0),sL:V(sx,y,.2),sR:V(sx,y,-.2),pL:V(-.1,.1,.11),pR:V(-.1,.1,-.11)},{hL:o.hL,hR:o.hR,eH:o.eH||[[-.2,1,0],[-.2,1,0]],fL:[-1.02,.06,.12],fR:[-1.02,.06,-.12],kH:[[0,-1,0],[0,-1,0]]})}
// Stand, Blick nach +x; py/px/pz = Becken, ln = Vorneigung
function ST(o){const ln=o.ln||0,pz=o.pz||0,pv=[o.px||0,o.py||.96,pz],up=[Math.sin(ln),Math.cos(ln),0],nk=va(pv,up,.56),hd=va(nk,vn([Math.sin(ln*.5),Math.cos(ln*.5),0]),.19),r={pv,nk,hd,sL:va(nk,[0,0,.2]),sR:va(nk,[0,0,-.2]),pL:va(pv,[0,0,.11]),pR:va(pv,[0,0,-.11])},q={eH:[[-1,-.3,.2],[-1,-.3,-.2]],kH:[[1,0,.12],[1,0,-.12]],fL:[0,.05,.13],fR:[0,.05,-.13]};
  const hang=z=>va(nk,[.03,-.585,.24*z]);q.hL=hang(1);q.hR=hang(-1);
  if(o.arm||o.hd0){q.hL=va(nk,[.56,-.04,.13]);q.hR=va(nk,[.56,-.04,-.13]);q.eH=[[0,-1,.2],[0,-1,-.2]]}
  if(o.hands==="f"){q.hL=va(nk,[.42,-.16,.05]);q.hR=va(nk,[.42,-.16,-.05]);q.eH=[[0,-1,.5],[0,-1,-.5]]}
  if(o.hip){q.hL=va(pv,[.03,.1,.16]);q.hR=va(pv,[.03,.1,-.16]);q.eH=[[-.5,0,1],[-.5,0,-1]]}
  if(o.box){q.hL=[o.box[0],o.box[1],.2];q.hR=[o.box[0],o.box[1],-.2];q.eH=[[-1,-.2,.3],[-1,-.2,-.3]]}
  if(o.back){const b=o.back,f=b==="L"?"R":"L",z=b==="L"?1:-1;q["f"+f]=[o.small?.2:.26,.05,-.12*z];q["f"+b]=o.small?[-.42,.21,.12*z]:[-.6,.21,.12*z];q.kH=[[1,-.5,0],[1,-.5,0]];q.kH[b==="L"?1:0]=[1,0,0]}
  if(o.one){const z=o.one,a=z>0?"L":"R",b=z>0?"R":"L";q["f"+a]=[o.skate&&!o.mid?.02:0,o.mid?.12:.05,pz+(o.skate?.12*z:.02*z)];
    if(o.bal){q["f"+b]=[-.2,.42,-.1*z+pz];q.hL=va(nk,[.02,-.08,.76]);q.hR=va(nk,[.02,-.08,-.76]);q.eH=[[0,-1,0],[0,-1,0]]}
    else{q["f"+b]=o.mid?[-.2,.3,pz-.2*z]:[-.42,.2,pz+.02*z];q["h"+b]=va(nk,[.42,-.3,.02*z]);q["h"+a]=va(nk,[-.34,-.38,.24*z]);q.eH=[[-.4,-1,.3],[-.4,-1,-.3]]}}
  return LM(r,q)}
// Vierfüßler, Kopf nach +x; aL/aR Arm vor, gL/gR Bein zurück
function QU(o){const r={pv:V(-.2,.52,0),nk:V(.35,.56,0),hd:V(.53,.57,0),sL:V(.33,.55,.2),sR:V(.33,.55,-.2),pL:V(-.2,.5,.11),pR:V(-.2,.5,-.11)},q={eH:[[-1,0,.2],[-1,0,-.2]],kH:[[1,-1,0],[1,-1,0]]};
  ["L","R"].forEach((s,i)=>{const z=i?-1:1;q["h"+s]=o["a"+s]?[.9,.6,.18*z]:[.34,.03,.2*z];q["f"+s]=o["g"+s]?[-1.1,.56,.1*z]:[-.66,.05,.12*z]});return LM(r,q)}
// Kiste und Stuhl als Linien (je 6 Zahlen = Anfang, Ende)
function BX(c,a,b,d){const P=[];for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])P.push([c[0]+x*a,c[1]+(y-1)*b,c[2]+z*d]);return [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]].flatMap(([i,j])=>P[i].concat(P[j]))}
function CH(x,h){const a=.2,z=.22,L=[];[[-a,z],[-a,-z],[a,z],[a,-z]].forEach(([u,w])=>L.push(x+u,0,w,x+u,h,w));L.push(x-a,h,z,x+a,h,z,x-a,h,-z,x+a,h,-z,x-a,h,z,x-a,h,-z,x+a,h,z,x+a,h,-z,x-a,h,z,x-a,h+.45,z,x-a,h,-z,x-a,h+.45,-z,x-a,h+.45,z,x-a,h+.45,-z);return L}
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
 c1:()=>{const A=hi({fz:.1}),K=s=>{const z=s==="L"?1:-1,h=A["p"+s],k=va(h,vn([.8,-.12,.6*z]),.47),f=va(k,vn([-.86,-.3,.02*z]),.46);return set(A,{["k"+s]:k,["f"+s]:f})};return [[K("R"),1.5,.8],[A,.5,1],[K("L"),1.5,.8],[A,.5,1]]},
 c2:()=>{const F=fore(),D=z=>{const o=cp(F);o.pv=V(-.3,.23,.11*z);o.pL=V(-.3,.23-.055*z,.11*z+.1);o.pR=V(-.3,.23+.055*z,.11*z-.1);o.kL=V(-.7,.14-.03*z,.1+.06*z);o.kR=V(-.7,.14+.03*z,-.1+.06*z);return o};const M=cp(F);["pv","pL","pR"].forEach(k=>M[k][1]=.37);return [[D(1),1.2,.9],[M,.6,1],[D(-1),1.2,.9],[M,.6,1]]},
 c3:()=>{const P=r=>{const T=[.5,.5,0],S=[.86,.22,0],z=r>0?1:-1;return LY({nk:[-.45,.36,0],hd:[-.53,.5,0],rot:r,hL:(s,f,d)=>va([-.6,.5,0],d,.11),hR:(s,f,d)=>va([-.6,.5,0],d,-.11),eH:r>0?[[.2,.6,-.5],[-.2,-.1,-1]]:[[-.2,-.1,1],[.2,.6,.5]],fL:z>0?[S[0],S[1],.1]:[T[0],T[1],.08],fR:z>0?[T[0],T[1],-.08]:[S[0],S[1],-.1]})};return [[P(34),1.5,.85],[P(-34),1.5,.85]]},
 c4:()=>{const P=z=>LY({nk:[-.45,.33,.13*z],hd:[-.56,.46,.19*z],hL:[z>0?.14:-.04,.13,.3+(z>0?.03:0)],hR:[z<0?.14:-.04,.13,-.3-(z<0?.03:0)],eH:[[0,.2,1],[0,.2,-1]],fL:[.5,.05,.13],fR:[.5,.05,-.13]});return [[P(1),1.2,.85],[P(-1),1.2,.85]]},
 c5:()=>{const P=z=>LY({nk:[-.33,.55,0],hd:[-.37,.7,0],rot:-38*z,hL:[-.04,.33,.27*z+.03],hR:[-.04,.33,.27*z-.03],eH:z>0?[[-1,0,.6],[1,-.2,0]]:[[1,-.2,0],[-1,0,-.6]],fL:[.72,.16,.07],fR:[.72,.16,-.07]});return [[P(1),1.4,.85],[P(-1),1.4,.85]]},
 c6:()=>{const P=d=>LY({nk:[-.5,.29+d,0],hd:[-.63,.38+d,0],hL:[-.86,.77+d,.15],hR:[-.86,.77+d,-.15],eH:[[0,0,1],[0,0,-1]],fL:[.82,.5+d,.07],fR:[.82,.5+d,-.07]});return [[P(0),3,.8],[P(.015),3,.8]]},
 // Bauchbrenner 3 (Video grecia.gutierrezz): Rückenlage, Füße an der Wand
 w1:()=>{const L=[.6,1.02],P=(l,r,hl,hr)=>{const o=LY({pv:[0,.36,0],nk:[-.5,.13,0],hd:[-.67,.11,0],hL:[-.02,.03,.36],hR:[-.02,.03,-.36],eH:[[0,0,1],[0,0,-1]],kH:[hl,hr],fL:[l[0],l[1],.1],fR:[r[0],r[1],-.1]});o.WL=[.67,.42,0];return o},K=[.13,1.02],u=[0,1,0],b=[-1,.2,0];return [[P(L,L,u,u),1.2,.8],[P(K,L,b,u),1.4,.85],[P(L,L,u,u),1.2,.8],[P(L,K,u,b),1.4,.85]]},
 w2:()=>{const P=c=>WC(c,{hL:[.02+.2*c,.52+.1*c,.04],hR:[.02+.2*c,.52+.1*c,-.04]});return [[P(0),1.3,.8],[P(1),1.3,.8]]},
 w3:()=>{const P=(c,z)=>WC(c,{rot:-26*z*c,hL:[.02+.2*c,.5+.08*c,.12+.2*z*c],hR:[.02+.2*c,.5+.08*c,-.12+.2*z*c]});return [[P(0,1),1.2,.8],[P(1,1),1.3,.8],[P(0,-1),1.2,.8],[P(1,-1),1.3,.8]]},
 w4:()=>{const P=c=>WC(c*.8,{hL:[-.4+.08*c,.86+.1*c,.03],hR:[-.4+.08*c,.86+.1*c,-.03]});return [[P(0),1.3,.8],[P(1),1.3,.8]]},
 w5:()=>{const P=z=>WC(.75,{lz:.13*z,hL:z>0?[.24,.3,.33]:[.02,.3,.34],hR:z<0?[.24,.3,-.33]:[.02,.3,-.34]});return [[P(1),1.3,.8],[P(-1),1.3,.8]]},
 // Schulter-Mobilität (Video igor.system): Bauchlage, Stirn auf einem Buch. BK = Buch in der Hand (Drehwinkel)
 s1:()=>{const P=(y,x)=>PR({hL:[x,y,.79],hR:[x,y,-.79]});return [[P(.09,.42),1.5,.8],[P(.34,.5),1.5,.8]]},
 s2:()=>{const B=PR({hL:[.66,.3,.07],hR:[.66,.3,-.07],eH:[[0,.1,1],[0,.1,-1]]}),T=PR({hL:[.44,.3,.77],hR:[.44,.3,-.77]}),R=PR({hL:[.06,.27,.06],hR:[.06,.27,-.06],eH:[[0,.15,1],[0,.15,-1]]});return [[B,1.4,.8],[T,1.4,1],[R,1.4,.8],[T,1.4,1]]},
 s3:()=>{const P=a=>{const o=PR({hL:[.46,.26,.77],hR:[.46,.26,-.77]});o.BK=[a,0,0];return o};return [[P(1.3),2,.85],[P(-1.3),2,.85]]},
 s4:()=>{const P=d=>{const o=PR({sx:d,hL:[.9,.04,.56],hR:[.9,.04,-.56],eH:[[0,.5,.5],[0,.5,-.5]]});return o};return [[P(.07),1.6,.8],[P(-.05),1.6,.8]]},
 s5:()=>{const H=[.66,.3],B=[.06,.27],T=[.44,.3],P=(l,r)=>PR({hL:[l[0],l[1],l===T?.77:.07],hR:[r[0],r[1],r===T?-.77:-.07],eH:[[0,.12,1],[0,.12,-1]]});return [[P(H,B),1.4,.8],[P(T,T),1.4,1],[P(B,H),1.4,.8],[P(T,T),1.4,1]]},
 s6:()=>{const P=y=>{const o=PR({hL:[.44,y,.77],hR:[.44,y,-.77]});o.BK=[0,0,0];return o};return [[P(.07),1.6,.8],[P(.36),1.6,.8]]},
 // Ski-Fit
 k1:()=>[[ST({hd0:1}),1.2,.9],[ST({py:.5,px:-.3,ln:.6,arm:1}),6,.85]],
 k2:()=>{const A=ST({}),P=s=>ST({py:.6,px:-.1,ln:.12,back:s,hip:1});return [[P("L"),2.4,.7],[A,1.4,.8],[P("R"),2.4,.7],[A,1.4,.8]]},
 k3:()=>{const P=z=>ST({pz:.34*z,py:.72,px:-.08,ln:.45,one:z,skate:1}),M=z=>ST({pz:0,py:.95,ln:.2,one:-z,skate:1,mid:1});return [[P(1),1.3,.7],[M(1),.4,1],[P(-1),1.3,.7],[M(-1),.4,1]]},
 k4:()=>{const P=(z,d)=>ST({pz:.05*z+d,py:.91,one:z,bal:1});return [[P(1,0),2,.4],[P(1,.012),2,.9],[P(1,0),2,.9],[P(-1,0),2,.4],[P(-1,-.012),2,.9],[P(-1,0),2,.9]]},
 k5:()=>{const P=y=>LY({pv:[0,y,0],nk:[-.55+(y>.2?.04:0),.12,0],hd:[-.73+(y>.2?.03:0),.11,0],hL:[-.02,.03,.3],hR:[-.02,.03,-.3],eH:[[0,0,1],[0,0,-1]],fL:[.5,.05,.12],fR:[.5,.05,-.12]});return [[P(.11),2,.8],[P(.36),2.4,.7]]},
 // Rückbildung
 r1:()=>{const P=y=>LY({nk:[-.56,.11+y,0],hd:[-.74,.12,0],hL:[-.06,.24+y,.08],hR:[-.06,.24+y,-.08],eH:[[0,0,1],[0,0,-1]],fL:[.5,.05,.12],fR:[.5,.05,-.12]});return [[P(0),4,.9],[P(.03),4,.9]]},
 r2:()=>{const P=y=>LY({pv:[0,.1+y,0],nk:[-.56,.11,0],hd:[-.74,.12,0],hL:[-.02,.03,.32],hR:[-.02,.03,-.32],eH:[[0,0,1],[0,0,-1]],fL:[.5,.05,.09],fR:[.5,.05,-.09]});return [[P(0),4,.6],[P(.02),4,.4]]},
 r3:()=>{const P=(y,x)=>LY({pv:[x,y,0],nk:[-.55,.11,0],hd:[-.73,.12,0],hL:[.04,.21+(y-.1)*.6,.14],hR:[.04,.21+(y-.1)*.6,-.14],eH:[[0,-.2,1],[0,-.2,-1]],fL:[.5,.05,.12],fR:[.5,.05,-.12]});return [[P(.09,0),3,.7],[P(.16,.02),3,.7]]},
 r4:()=>{const P=(l,r)=>LY({nk:[-.56,.11,0],hd:[-.74,.12,0],hL:[-.02,.03,.32],hR:[-.02,.03,-.32],eH:[[0,0,1],[0,0,-1]],fL:[l,.05,.11],fR:[r,.05,-.11]});return [[P(.5,.5),1.6,.8],[P(.88,.5),2.4,.85],[P(.5,.5),1.6,.8],[P(.5,.88),2.4,.85]]},
 r6:()=>[[QU({}),1.6,.8],[QU({aL:1}),2.4,.6],[QU({}),1.6,.8],[QU({gR:1}),2.4,.6]],
 r7:()=>{const P=a=>{const o={pv:V(0,.12,0),nk:V(-.56,.17,0),hd:V(-.73,.17,.02),sL:V(-.56,.36,0),sR:V(-.54,.05,.02),pL:V(0,.21,0),pR:V(0,.07,0)};let e=IK2(o.sL,[-.24,.04,.26],.315,.285,[0,.3,.6]);o.eL=e[0];o.hL=e[1];e=IK2(o.sR,[-.86,.09,.08],.315,.285,[-.3,0,1]);o.eR=e[0];o.hR=e[1];
   o.kR=V(.4,.06,.2);o.fR=V(.72,.05,-.1);const c=Math.cos(a),s=Math.sin(a);o.kL=V(.47*c,.21+.47*s,0);o.fL=V(.93*c,.21+.93*s,0);return o};return [[P(-.04),1.8,.8],[P(.55),2,.7]]},
 r8:()=>[[QU({}),1.6,.8],[QU({aL:1,gR:1}),2.6,.6],[QU({}),1.6,.8],[QU({aR:1,gL:1}),2.6,.6]],
 r9:()=>{const C=CH(-.42,.44),P=o=>{o.LN=C;return o};return [[P(ST({hands:"f"})),2,.8],[P(ST({py:.55,px:-.36,ln:.42,hands:"f"})),2.6,.75]]},
 r10:()=>{const P=b=>{const o=LY({nk:[-.05-.02*b,.66,0],hd:[-.04-.02*b,.84,0],hL:[.5-.36*b,.44-.02*b,.1+.12*b],hR:[.5-.36*b,.44-.02*b,-.1-.12*b],eH:[[-.4,-1,.3],[-.4,-1,-.3]],fL:[.86,.09,.1],fR:[.86,.09,-.1]}),f=[.9,.14,.1],g=[.9,.14,-.1];o.LN=[].concat(o.hL,f,o.hR,g,f,g);return o};return [[P(0),2,.8],[P(1),2,.7]]},
 r11:()=>{const P=y=>{const o={pv:V(0,.1+y,0),nk:V(-.5,.3+y*.25,0),hd:V(-.67,.37+y*.2,0),pL:V(.02,.2+y,0),pR:V(-.02,.02+y,0)};o.sL=V(-.56,.49+y*.25,0);o.sR=V(-.45,.12+y*.6,0);o.sR=V(-.46,.12+y*.6,0);o.eR=V(-.5,.03,0);o.hR=V(-.48,.03,.28);o.eL=V(-.36,.3+y*.4,.06);o.hL=V(-.1,.22+y,.05);o.kR=V(.42,.05,.04);o.kL=V(.44,.15,.04);o.fR=V(.5,.05,-.4);o.fL=V(.52,.13,-.4);return o};return [[P(.05),2,.8],[P(.24),3,.6]]},
 r12:()=>{const A=ST({hip:1}),P=s=>ST({py:.76,px:-.02,ln:.08,back:s,hip:1,small:1});return [[P("L"),2.2,.7],[A,1.6,.8],[P("R"),2.2,.7],[A,1.6,.8]]},
 r13:()=>{const K=(o)=>{const c=[(o.hL[0]+o.hR[0])/2,Math.min(o.hL[1],o.hR[1])-.02,0];o.LN=BX(c,.16,.13,.2);return o};
   const D=K(ST({py:.5,px:-.3,ln:.75,box:[.3,.27]})),U=K(ST({box:[.26,.98]}));return [[U,2.4,.7],[D,2.4,.7]]},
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
["s1","s2","s3","s4","s5","s6"].forEach(id=>CAMS[id]=[.9,.62,70,118,80]);
["k3","k4"].forEach(id=>CAMS[id]=[1.15,.22,70,118,80]);
["w1","w2","w3","w4","w5","c3","c4","c5","c6","k1","k2","k5","r1","r2","r3","r4","r6","r7","r8","r9","r10","r11","r12","r13"].forEach(id=>CAMS[id]=[.55,.32,70,118,80]);
["lk","ld","lw","lx","lf1","lf2","lf3","lr","lc"].forEach(id=>CAMS[id]=[1.05,.3,74,104,74]);
const MAP={ubpj:"pj",ubpu:"pu",ubst:"st",ubmc:"mc",ubpl:"pl",ubpw:"pw",lsk:"lk",lsd:"ld",lsw:"lw",lsx:"lx",bb1:"b1",bb2:"b2",bb3:"b3",bb4:"b4",bb5:"b5",bb6:"b6",bb7:"b7",bb8:"b8",bc1:"c1",bc2:"c2",bc3:"c3",bc4:"c4",bc5:"c5",bc6:"c6",bw1:"w1",bw2:"w2",bw3:"w3",bw4:"w4",bw5:"w5",sm1:"s1",sm2:"s2",sm3:"s3",sm4:"s4",sm5:"s5",sm6:"s6",sk1:"k1",sk2:"k2",sk3:"k3",sk4:"k4",rb1:"r1",rb2:"r2",rb3:"r3",rb4:"r4",rb5:"k5",rb6:"r6",rb7:"r7",rb8:"r8",rb9:"r9",rb10:"r10",rb11:"r11",rb12:"r12",rb13:"r13",lsf1:"lf1",lsf2:"lf2",lsf3:"lf3",lsr:"lr",lsc:"lc"};
window.UBA=MAP;window.ubLen=k=>SEQ[MAP[k]]().reduce((a,x)=>a+x[1],0)*BEAT;
window.ubFrame=(k,ms)=>{CAM=CAMS[MAP[k]]||null;return draw(poseAt(MAP[k],ms||0))};
// 17.12.2026: Gelenke für die neue Figur (kbfig.js)
window.ubPose=(k,ms)=>({p:poseAt(MAP[k],ms||0),c:CAMS[MAP[k]]||[YAW,PIT,SC,CX,CY]});
// zweite Ansicht (von der Seite) für die Übungsdetails
// Übungen mit seitlicher Bewegung: zweite Ansicht von vorne statt von der Seite
const SIDE={bc2:[-1.57,.35,62,104,72],bc4:[1.57,.35,62,104,72],bc5:[1.57,.35,62,104,72],bb4:[1.57,.35,62,104,72],bb6:[1.57,.35,62,104,72],ubpj:[-1.57,.6,62,100,74],ubst:[-1.57,.6,62,100,74]};window.ubSide=(k,c)=>{SIDE[k]=c};
window.ubFrameSide=(k,ms)=>{CAM=SIDE[k]||[0,.12,64,104,84];const s=draw(poseAt(MAP[k],ms||0));CAM=null;return s};
// Läuft im Takt (nutzt skAnim der App, damit jeder Wechsel die Animation sauber stoppt)
window.ubRun=(el,k,stopIf)=>{cancelAnimationFrame(skAnim);const f=now=>{if(stopIf&&stopIf())return;el.innerHTML=ubFrame(k,now);skAnim=requestAnimationFrame(f)};skAnim=requestAnimationFrame(f)};
// 13.12.2026: nur sichtbare Figuren, höchstens 20 Bilder/s
const vis=el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width>0};
let allR=0;window.ubAll=(sel,stopIf)=>{cancelAnimationFrame(allR);let last=-1e9,first=true;const f=now=>{if(stopIf())return;if(now-last>=50){last=now;document.querySelectorAll(sel).forEach(el=>{if(window.VFIG&&VFIG.has(el.dataset.ub)){if(first)el.innerHTML=skSvg(el.dataset.ub,'e');return}if(first||vis(el))el.innerHTML=ubFrame(el.dataset.ub,now)});first=false}allR=requestAnimationFrame(f)};allR=requestAnimationFrame(f)};
})();
