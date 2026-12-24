// Neue Figur (Mann in roter Hose) für alle bestehenden Übungen – seit 18.12.2026 für alle Konten.
// Übersetzt die alten Strichfiguren (POSE = Seitenansicht in 2D, ub3d = 3D) in Gelenke und zeichnet sie mit kbflow.js.
(function(){
if(!window.KBF||typeof skDraw!=="function")return;
// 18.12.2026: für alle freigeschaltet. Zurück auf nur Max: ALLE=false.
const ALLE=true,WER=["machermax"],on=()=>{try{return ALLE||(!!state.name&&WER.includes(String(state.name).trim().toLowerCase()))}catch(e){return false}};
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>add(a,b,-1),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.sqrt(dot(a,a)),nrm=a=>{const l=len(a)||1;return a.map(v=>v/l)},
  crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const SW=.19,HW=.1,PX=51;
// Gelenke aus Knochenpunkten; o.face = Blickrichtung (optional)
function build(o){const up=nrm(sub(o.nk,o.pv));let sd=nrm(sub(o.sd,up.map(v=>v*dot(o.sd,up))));if(!isFinite(sd[0])||len(sd)<.5)sd=[0,0,1];let fw=crs(up,sd);
  if(o.face&&dot(fw,o.face)<0){sd=sd.map(v=>-v);fw=fw.map(v=>-v)}
  const J={pv:o.pv,nk:o.nk,up,fw,sd,f0:fw,sd0:sd,hd:o.hd,ts:Math.max(.85,len(sub(o.nk,o.pv))/.5),hf:o.face&&len(o.face)>.3?nrm(o.face):null};
  o.arms.forEach((a,i)=>{J["s"+i]=a[0];J["e"+i]=a[1];J["h"+i]=a[2]});
  const fh=nrm([fw[0],0,fw[2]]),uh=nrm([up[0],0,up[2]]);
  // Bauchseite für die Füße: an der Kniebeugung ablesen (Knie zeigen nach vorn), sonst Blickrichtung
  let kv=[0,0,0];o.legs.forEach(g=>{kv=add(kv,sub(g[1],add(g[0],sub(g[2],g[0]),.5)))});const kd=dot(kv,fw),ff=Math.abs(kd)>.06&&kd<0?fw.map(v=>-v):fw;
  o.legs.forEach((g,i)=>{J["p"+i]=g[0];J["k"+i]=g[1];J["f"+i+"_"]=g[2];
    let t=g[3];if(!t){const d=nrm(sub(g[2],g[1])),F=g[2],K=g[1],sup=ff[1]>.45,pro=ff[1]<-.45,fl=K[1]<.2&&F[1]<.2,hz=v=>{const h=[v[0],0,v[2]];return Math.hypot(h[0],h[2])>.15?nrm(h):fh};let dir;
      // Fußrichtung wie beim Menschen: Rückenlage Zehen nach oben, Bauchlage/Stütz Zehen zum Boden, kniend Fußrücken flach, stehend nach vorn
      if(Math.abs(d[1])>.6){dir=sup?(d[1]>0?uh:uh.map(v=>-v)):pro?uh:fh;if(!isFinite(dir[0]))dir=fh}
      else if(sup)dir=nrm(add([0,1,0],d,.35));
      else if(pro)dir=fl?nrm(add(hz(d),[0,-.25,0])):F[1]<.2?nrm(add([0,-1,0],d,.3)):nrm(add(d,[0,-.45,0]));
      else dir=dot(sub(F,o.pv),fh)>.25&&dot(d,fh)>.5?nrm(add([0,1,0],d,.35)):fl?nrm(add(hz(d),[0,-.25,0])):nrm(add([0,-1,0],d,.3));
      t=add(F,dir,.12);t[1]=Math.max(t[1],.005)}
    J["t"+i]=t});
  return J}
// ---------- alte 2D-Posen (Seitenansicht, Frontansicht) ----------
const CAM_S=[.5,.38],CAM_F=[-1.12,.22];
const ik=(S,T,a,b,hint)=>{const v=sub(T,S),d=Math.max(.05,Math.min(len(v),a+b-.004)),u=nrm(v),x=(a*a+d*d-b*b)/(2*d),hh=Math.sqrt(Math.max(0,a*a-x*x));let p=nrm(sub(hint,u.map(w=>w*dot(hint,u))));if(!isFinite(p[0]))p=[0,1,0];return {e:add(add(S,u,x),p,hh),h:add(S,u,d)}};
// Die alten Strichfiguren sind (v. a. im Liegen) stark gestreckt gezeichnet. Darum: nur die Richtungen der Knochen übernehmen,
// mit echten Längen neu aufbauen, auf den Boden stellen und Hände/Füße, die am Boden waren, wieder aufsetzen.
const TO=.52,UA=.3,FA=.27,TH=.45,SH=.44,HD=.19,CL={pv:.1,nk:.105,hd:.1,k:.055,f:.05,h:.03,e:.045};
const TOWEL={trow:1,curl:1,tpull:1},CHAIR={dips:70,bss:76},CS=.6,chT=v=>[v[0],(v[1]-1/PX)*CS+1/PX,v[2]];
const ANCH={wallsit:"back",calf:"h",calfs:"h",dips:"hc",hstand:"f",bss:"fb",chest:"h",burst:"h",rdl:"f",curl:"f",trow:"f"};
function skJ(P,p,key){const fr=!!P.fr,W=fr?(x,y)=>[0,(100-y)/PX,(x-100)/PX]:(x,y)=>[(x-100)/PX,(100-y)/PX,0],ax=fr?2:0;
  const t=p.t,n=t.length,nk0=W(t[0],t[1]),pv0=W(t[n-2],t[n-1]),hd0=W(p.h[0],p.h[1]);
  const pts=a=>{const q=[];for(let i=0;i<a.length;i+=2)q.push(W(a[i],a[i+1]));return q};
  const L0=[pts(p.g2),pts(p.g)],A0=[pts(p.a2),pts(p.a)];
  // Maßstab der Zeichnung an Armen und Beinen
  const sec=v=>v.sort((x,y)=>y-x)[1];let gl=sec(L0.flatMap(q=>[len(sub(q[1],q[0]))/TH,len(sub(q[2],q[1]))/SH])),ga=sec(A0.flatMap(q=>[len(sub(q[1],q[0]))/UA,len(sub(q[2],q[1]))/FA]));const cg=v=>fr?1:Math.max(.7,Math.min(3,v));gl=cg(gl);ga=cg(ga);
  const seg=(a,b,L,z,g)=>{const d=sub(b,a),pl=len(d)/g;if(pl>=.68*L||pl<1e-4)return nrm(d).map(v=>v*L);const v=d.map(x=>x/g),dp=Math.sqrt(L*L-pl*pl);if(fr)v[0]+=dp;else v[2]+=dp*z;return v};
  let path=0;for(let i=0;i<n-2;i+=2)path+=Math.hypot(t[i+2]-t[i],t[i+3]-t[i+1]);const chord=Math.hypot(t[0]-t[n-2],t[1]-t[n-1])||1;
  let pv=pv0.slice(),nk=add(pv,nrm(sub(nk0,pv0)),TO*Math.max(.8,chord/path)),hd=add(nk,nrm(sub(hd0,nk0)),HD);
  const sgn=(q,d)=>{if(!fr)return d;const s=q[1][2]-q[0][2];return Math.abs(s)>.02?Math.sign(s):d};
  const arms=A0.map((q,i)=>{const z=sgn(q,i?1:-1),S=add(nk,[0,0,z*SW]),E=add(S,seg(q[0],q[1],UA,z,ga)),H=add(E,seg(q[1],q[2],FA,z,ga));return {z,S,E,H,pl:q[2][1]<=.1}});
  const legs=L0.map((q,i)=>{const z=sgn(q,i?1:-1),Hp=add(pv,[0,0,z*HW]),K=add(Hp,seg(q[0],q[1],TH,z,gl)),F=add(K,seg(q[1],q[2],SH,z,gl));return {z,Hp,K,F,toe:q[3]?nrm(sub(q[3],q[2])):null,pl:q[2][1]<=.11||(q[3]&&q[3][1]<=.05),kp:q[1][1]<=.12}});
  // auf den Boden stellen
  const all=()=>[[pv,CL.pv],[nk,CL.nk],[hd,CL.hd]].concat(arms.flatMap(a=>[[a.E,CL.e],[a.H,CL.h]]),legs.flatMap(l=>[[l.K,CL.k],[l.F,CL.f]]));
  const o0=Math.min(pv0[1],nk0[1],hd0[1],...A0.flatMap(q=>[q[1][1],q[2][1]]),...L0.flatMap(q=>q.slice(1).map(v=>v[1])));
  const dy=Math.max(0,o0-.08)-Math.min(...all().map(x=>x[0][1]-x[1]));
  // seitlich: Ankerpunkt (bei Wand/Stuhl) oder Bildmitte beibehalten
  const an=ANCH[key&&key.replace(/_m$/,"")];let dx;
  const ext=q=>{const v=q.map(x=>x[ax]);return (Math.min(...v)+Math.max(...v))/2};
  if(an==="pv")dx=0;else if(an==="back")dx=Math.min(pv0[0],nk0[0])-Math.min(pv[0],nk[0])-.1;else if(an==="h"){const k=A0[1][2][ax]>=A0[0][2][ax]?1:0;dx=A0[k][2][ax]-arms[k].H[ax]}
  else if(an==="f"||an==="fb"){const hi=L0[0][2][1]>L0[1][2][1]?0:1,k=an==="fb"?hi:1-hi;dx=L0[k][2][ax]-legs[k].F[ax]}
  else dx=ext([pv0,nk0,hd0].concat(A0.flat(),L0.flat()))-ext(all().map(x=>x[0]));
  let dyy=dy;if(an==="hc"){const T=chT(A0[1][2]);dx=T[0]-arms[1].H[0];dyy=T[1]-arms[1].H[1]}
  const sh=[0,dyy,0];sh[ax]=dx;const mv=v=>add(v,sh);pv=mv(pv);nk=mv(nk);hd=mv(hd);
  arms.forEach(a=>{a.S=mv(a.S);a.E=mv(a.E);a.H=mv(a.H)});legs.forEach(l=>{l.Hp=mv(l.Hp);l.K=mv(l.K);l.F=mv(l.F)});
  // Kontakt zu Wand, Stuhl, Türrahmen halten
  const ikA=(a,T)=>{const r=ik(a.S,T,UA,FA,sub(a.E,add(a.S,sub(T,a.S),.5)));a.E=r.e;a.H=r.h},ikL=(l,T)=>{const r=ik(l.Hp,T,TH,SH,sub(l.K,add(l.Hp,sub(T,l.Hp),.5)));l.K=r.e;l.F=r.h};
  if(an==="h"||(fr&&P.d))arms.forEach((a,i)=>{const T=A0[i][2].slice();if(fr)T[0]=a.H[0]*.5;else T[2]=a.H[2];ikA(a,T)});
  if(an==="hc")arms.forEach((a,i)=>{const T=chT(A0[i][2]);T[2]=a.H[2];ikA(a,T)});
  if(an==="fb"){const hi=L0[0][2][1]>L0[1][2][1]?0:1,T=chT(L0[hi][2]);T[2]=legs[hi].F[2];ikL(legs[hi],T);legs[hi].T=add(legs[hi].F,[-.12,.02,0])}
  // Hände und Füße wieder auf den Boden setzen
  const face=fr?[-1,0,0]:p.f&&(p.f[0]||p.f[1])?[p.f[0],-p.f[1],0]:null;
  arms.forEach(a=>{if(a.pl&&Math.abs(a.H[1]-CL.h)>.01){const T=[a.H[0],CL.h,a.H[2]],r=ik(a.S,T,UA,FA,sub(a.E,add(a.S,sub(T,a.S),.5)));a.E=r.e;a.H=r.h}});
  legs.forEach(l=>{if(l.pl&&(!l.kp||an==="hc")&&Math.abs(l.F[1]-CL.f)>.01){const T=[l.F[0],CL.f,l.F[2]],r=ik(l.Hp,T,TH,SH,sub(l.K,add(l.Hp,sub(T,l.Hp),.5)));l.K=r.e;l.F=r.h}
    if(l.toe&&!l.T)l.T=add(l.F,l.toe,.13);if(l.T&&l.T[1]<.015)l.T[1]=.015});
  const J=build({nk,pv,hd,face,sd:[0,0,1],arms:arms.map(a=>[a.S,a.E,a.H]),legs:legs.map(l=>[l.Hp,l.K,l.F,l.T])});
  arms.forEach((a,i)=>{if(a.pl){const d=face?[face[0],0,face[2]]:sub(a.H,a.E);d[1]=0;if(len(d)>.2)J["hv"+i]=nrm(d)}});
  if(n>4){const mid=W(t[2],t[3]),dev=sub(mid,add(nk0,sub(pv0,nk0),.5));J.bend=Math.max(-.09,Math.min(.09,dot(dev,J.fw)*TO/(chord/PX)))}
  const kb=key&&key.replace(/_m$/,"");if(TOWEL[kb]){const H0=arms[0].H,H1=arms[1].H,fm=add(add(legs[0].F,sub(legs[1].F,legs[0].F),.5),[0,0,0]);
    J.lines=kb==="tpull"?[[H0,H1]]:kb==="curl"?[[H0,[legs[0].F[0]+.05,.02,legs[0].F[2]]],[H1,[legs[1].F[0]+.05,.02,legs[1].F[2]]]]:[[H0,add(fm,[.06,.02,0])],[H1,add(fm,[.06,.02,0])]]}
  return J}
const aff=(cam,W)=>{const o=KBF.proj(W(0,0),cam),ax=KBF.proj(W(1,0),cam),ay=KBF.proj(W(0,1),cam),k=.98*PX;return 'matrix('+[(ax[0]-o[0])*k,(ax[1]-o[1])*k,(ay[0]-o[0])*k,(ay[1]-o[1])*k,100+o[0]*k,99+o[1]*k].map(v=>v.toFixed(4)).join(",")+')'};
const MS=aff(CAM_S,(x,y)=>[(x-100)/PX,(100-y)/PX,0]),MF=aff(CAM_F,(x,y)=>[0,(100-y)/PX,(x-100)/PX]);
// ---------- Liegende Drehung (alt von oben gezeichnet) – direkt in 3D ----------
function twistJ(P,p,m){let t=0;["g","g2"].forEach(k=>{const a=P.s[k],b=P.e[k];if(a&&b&&b[3]!==a[3])t=Math.max(t,(p[k][3]-a[3])/(b[3]-a[3]))});t=Math.max(0,Math.min(1,t));
  const z=m?-1:1,Z=v=>[v[0],v[1],v[2]*z],mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u),pth=(A,u)=>u<.5?mix(A[0],A[1],u*2):mix(A[1],A[2],u*2-1);
  const pv=[.25,.1,0],nk=[-.3,.1,0],ka=pth([[.69,.07,.1],[.5,.45,0],[.45,.12,-.3]],t),fa=pth([[1.12,.06,.1],[.85,.14,.05],[.7,.08,-.05]],t);
  return build({nk:Z(nk),pv:Z(pv),hd:Z([-.47,.12,0]),face:[0,1,0],sd:[0,0,z],arms:[[Z([-.3,.1,-.19]),Z([-.32,.05,-.48]),Z([-.34,.04,-.75])],[Z([-.3,.1,.19]),Z([-.32,.05,.48]),Z([-.34,.04,.75])]],
    legs:[[Z([.25,.1,-.1]),Z([.69,.06,-.1]),Z([1.12,.06,-.1])],[Z([.25,.1,.1]),Z(ka),Z(fa)]]})}
// ---------- Seitstütz (18.12.2026): direkt in 3D, Körper ganz seitlich, Brust zur Kamera ----------
// m=false: linke Seite (linker Unterarm am Boden, Kopf links), m=true: rechte Seite gespiegelt
function sideJ(P,p,m){const n=p.t.length,a=P.s.t[n-1],b=P.e.t[n-1];let u=b!==a?(a-p.t[n-1])/(a-b):1;u=Math.max(0,Math.min(1,u));
  const X=v=>m?[-v[0],v[1],v[2]]:v;
  // 20.12.2026 neu: Ellbogen am Boden, Schulter senkrecht darüber, Körper eine gerade Linie bis zu den Füßen (Fuß am Boden)
  const eBot=[-.5,CL.e,0],sBot=[-.5,CL.e+UA,0],hBot=[-.5,CL.e-.01,FA-.01];  // Unterarm flach nach vorn
  const Lb=TO+TH+SH-.005,yF=CL.f;let th=.27;                                  // Neigung so, dass der untere Fuß auf dem Boden steht
  for(let i=0;i<30;i++){const y=sBot[1]+Math.cos(th)*(SW-HW)-Math.sin(th)*Lb;th+=(y-yF)/(Math.cos(th)*Lb+Math.sin(th)*(SW-HW))}
  const up=[-Math.cos(th),Math.sin(th),0],sd=[-Math.sin(th),-Math.cos(th),0]; // sd zeigt zur unteren Körperseite
  const nk=sub(sBot,sd.map(v=>v*SW)),sT=sub(nk,sd.map(v=>v*SW)),hd=add(nk,up,HD);
  const pv0=sub(nk,up.map(v=>v*TO));
  const pv=add(pv0,[0,-.2*(1-u),0]);                                     // Start: Hüfte abgelegt, dann hoch in die Linie
  const fB=add(sub(pv0,up.map(v=>v*(TH+SH-.005))),sd,HW),fT=sub(fB,sd.map(v=>v*2*HW));fB[1]=Math.max(fB[1],CL.f);
  const pB=add(pv,sd,HW),pT=sub(pv,sd.map(v=>v*HW));
  const kB=ik(pB,fB,TH,SH,[0,0,1]),kT=ik(pT,fT,TH,SH,[0,0,1]);
  const aT={e:add(sT,[0,UA,0]),h:add(sT,[0,UA+FA-.005,0])};                 // oberer Arm gestreckt nach oben
  const bot={s:sBot,e:eBot,h:hBot,p:pB,k:kB.e,f:fB},top={s:sT,e:aT.e,h:aT.h,p:pT,k:kT.e,f:fT};
  const L=m?top:bot,R=m?bot:top;
  const J=build({nk:X(nk),pv:X(pv),hd:X(hd),face:[0,0,1],sd:X(sub(L.s,R.s)),arms:[[X(L.s),X(L.e),X(L.h)],[X(R.s),X(R.e),X(R.h)]],
    legs:[[X(L.p),X(L.k),X(L.f),X(add(L.f,[0,.02,.12]))],[X(R.p),X(R.k),X(R.f),X(add(R.f,[0,.02,.12]))]]});
  J["hv"+(m?1:0)]=[0,0,1];J.arw=X(add(pv0,[.12,.3,0]));return J}
function sideFit(m){const cam=CAM_S;let a=1e9,b=-1e9,c=1e9,d=-1e9;const P=m?POSE.side_m:POSE.side;
  [P.s,P.e].forEach(p=>{const J=sideJ(P,p,m);["hd","nk","pv","h0","h1","e0","e1","k0","k1","f0_","f1_","t0","t1"].forEach(k=>{const q=KBF.proj(J[k],cam),r=k==="hd"?.15:.09;a=Math.min(a,q[0]-r);b=Math.max(b,q[0]+r);c=Math.min(c,q[1]-r);d=Math.max(d,q[1]+r)})});
  const K=Math.min(184/(b-a),84/(d-c));return {fix:1,cam,K,cx:100-(a+b)/2*K,cy:64-(c+d)/2*K}}
const SIDEF={};
// ---------- 18.12.2026: Übungen mit viel Armbewegung direkt in 3D (Türrahmen, Russenhocke, Kreuzheben mit Kiste, Balance) ----------
const lerp=(a,b,u)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*u):a+(b-a)*u,ease=u=>u*u*(3-2*u);
// Fortschritt 0..1 zwischen alter Start- und Endpose
function uOf(P,p){let n=0,d=0;["t","a","a2","g","g2","h"].forEach(k=>{const A=P.s[k],B=P.e[k],C=p[k];if(!A||!B||!C)return;for(let i=0;i<A.length;i++){const e=B[i]-A[i];n+=(C[i]-A[i])*e;d+=e*e}});return d?Math.max(0,Math.min(1,n/d)):1}
// stehende/hockende Figur aus wenigen Angaben: o.F Blickrichtung, o.pv Becken, o.ln Vorlage (rad), Füße, Hände, Ellbogen-/Knie-Hinweise
function mkJ(o){const F=nrm(o.F),Y=[0,1,0],up=nrm(add(Y.map(v=>v*Math.cos(o.ln||0)),F,Math.sin(o.ln||0))),Lf=nrm(crs(up,F));
  const pv=o.pv,nk=add(pv,up,TO),hd=add(add(nk,up,HD*.95),F,.02);
  const sL=add(nk,Lf,SW),sR=add(nk,Lf,-SW),pL=add(pv,Lf,HW),pR=add(pv,Lf,-HW);
  const A=(S,T,h)=>{const r=ik(S,T,UA,FA,h);return [S,r.e,r.h]},Lg=(P0,T,h,ft)=>{const r=ik(P0,T,TH,SH,h);return [P0,r.e,r.h,add(r.h,ft||F,.13)]};
  const hL=o.hL(nk,Lf,up,sL),hR=o.hR(nk,Lf,up,sR);
  const J=build({nk,pv,hd,face:F,sd:Lf,arms:[A(sL,hL,o.eL||[0,-1,0]),A(sR,hR,o.eR||[0,-1,0])],legs:[Lg(pL,o.fL,o.kL||F,o.tL),Lg(pR,o.fR,o.kR||F,o.tR)]});
  return J}
const KISTE=[.2,.15,.15];
const ARMX={
 // Brustdehnung im Türrahmen (von vorn): Oberarme waagerecht, Unterarme senkrecht am Rahmen, kleiner Schritt nach vorn
 chest:{cam:CAM_F,j:u=>{const v=ease(u),F=[-1,0,0];return mkJ({F,pv:[-.06*v,.94-.02*v,0],ln:.1*v,fL:[-.18*v,.05,.13],fR:[.02,.05,-.13],
   hL:(nk,L,up,S)=>lerp(add(S,[0,-UA-FA+.02,.03]),add(add(S,L,UA),[0,FA,0]),v),hR:(nk,L,up,S)=>lerp(add(S,[0,-UA-FA+.02,-.03]),add(add(S,L,-UA),[0,FA,0]),v),
   eL:[.4,-1,.6],eR:[.4,-1,-.6]})},
   post:z=>[[.02,0,z],[.02,1.95,z],[.14,1.95,z],[.14,0,z]],props:1,txt:["Unterarme am Rahmen","kleiner Schritt nach vorne"]},
 // Russenhocke (seitlich): tief in die Hocke, Hände vor der Brust zusammen, Ellbogen drücken die Knie nach außen
 deep:{cam:CAM_S,j:u=>{const v=ease(u),F=[1,0,0];return mkJ({F,pv:lerp([0,.94,0],[-.17,.36,0],v),ln:.42*v,fL:[0,.05,.17],fR:[0,.05,-.17],tL:nrm([1,0,.35]),tR:nrm([1,0,-.35]),
   kL:[1,0,.7],kR:[1,0,-.7],hL:(nk,L,up)=>add(add(nk,nrm(add([1,0,0],up,-.3)),.21),L,.025),hR:(nk,L,up)=>add(add(nk,nrm(add([1,0,0],up,-.3)),.21),L,-.025),
   eL:[0,-.6,1],eR:[0,-.6,-1]})},txt:["Ellbogen drücken die Knie nach außen"]},
 // Kreuzheben mit Getränkekiste (seitlich): Arme hängen senkrecht, Kiste bleibt in den Händen
 rdl:{cam:CAM_S,j:u=>{const v=ease(u),F=[1,0,0],ln=1.15*v,pv=lerp([0,.94,0],[-.24,.7,0],v);
   const J=mkJ({F,pv,ln,fL:[.06,.05,.13],fR:[.06,.05,-.13],kL:[1,0,0],kR:[1,0,0],hL:(nk,L,up,S)=>add(S,[0,-UA-FA+.01,-.04]),hR:(nk,L,up,S)=>add(S,[0,-UA-FA+.01,.04]),eL:[-1,0,0],eR:[-1,0,0]});
   const c=add(lerp(J.h0,J.h1,.5),[0,-KISTE[1]-.01,0]),k=KISTE,P=[];for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])P.push(add(c,[x*k[0],y*k[1],z*k[2]]));
   const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];J.lines=E.map(([a,b])=>[P[a],P[b]]);
   J.lines.push([J.h0,add(c,[0,k[1],-.06])],[J.h1,add(c,[0,k[1],.06])]);return J},txt:["Rücken gerade – Kiste nah am Körper"]},
 // Balance (von vorn): auf einem Bein, Arme gestreckt seitlich, Augen zu
 balance:{cam:CAM_F,j:u=>{const v=ease(u),F=[-1,0,0];return mkJ({F,pv:[0,.94,-.02*v],fR:[0,.05,-.12],fL:lerp([0,.05,.12],[-.22,.4,.08],v),kL:[-1,0,0],
   hL:(nk,L,up,S)=>add(S,nrm(lerp([-.05,-1,.12],[0,0,1],v)),UA+FA-.01),hR:(nk,L,up,S)=>add(S,nrm(lerp([-.05,-1,-.12],[0,0,-1],v)),UA+FA-.01),eL:[.3,-1,0],eR:[.3,-1,0]})},txt:["Augen zu!"]}};
const ARMF={};
function armFit(k){if(ARMF[k])return ARMF[k];const X=ARMX[k],cam=X.cam;let a=1e9,b=-1e9,c=1e9,d=-1e9;const pts=[];
  for(let i=0;i<=8;i++){const J=X.j(i/8);["hd","nk","pv","h0","h1","e0","e1","k0","k1","f0_","f1_","t0","t1"].forEach(n=>pts.push([J[n],n==="hd"?.15:.09]));(J.lines||[]).forEach(l=>pts.push([l[0],.02],[l[1],.02]))}
  if(X.post)[.52,-.52].forEach(z=>X.post(z).forEach(q=>pts.push([q,.02])));
  pts.forEach(([v,r])=>{const q=KBF.proj(v,cam);a=Math.min(a,q[0]-r);b=Math.max(b,q[0]+r);c=Math.min(c,q[1]-r);d=Math.max(d,q[1]+r)});
  const top=X.txt.length>1||k!=="chest"?14:0,K=Math.min(184/(b-a),(96-top-(X.txt.length>1?10:0))/(d-c));
  return ARMF[k]={fix:1,cam,K,cx:100-(a+b)/2*K,cy:(top?62:55)-(c+d)/2*K+(X.txt.length>1?-2:0)}}
function armDraw(k,P,p,showD2){const X=ARMX[k],u=uOf(P,p),J=X.j(u),F=armFit(k),pr=v=>{const q=KBF.proj(v,F.cam);return (F.cx+q[0]*F.K).toFixed(1)+","+(F.cy+q[1]*F.K).toFixed(1)};
  let props="";if(X.post)props=[.52,-.52].map(z=>'<polygon points="'+X.post(z).map(pr).join(" ")+'" fill="#7a6248" stroke="#5a4733" stroke-width="1"/>').join("");
  let over="";if(showD2){const T=(t,y)=>'<text x="100" y="'+y+'" fill="var(--warn)" stroke="none" font-size="10" font-weight="700" text-anchor="middle">'+t+'</text>';over=T(X.txt[0],11)+(X.txt[1]?T(X.txt[1],108):"")}
  return reg({J,F,props,over})}
// ---------- 3D-Figuren aus ub3d ----------
// ub3d hat einen sehr langen Rumpf: auf menschliche Länge kürzen, Hände am Boden bleiben stehen
function shorten(q){const L=len(sub(q.nk,q.pv)),W=.56;if(L<=W+.02)return q;const dl=nrm(sub(q.nk,q.pv)).map(v=>v*(W-L)),o=Object.assign({},q);
  ["nk","hd","sL","sR"].forEach(k=>o[k]=add(q[k],dl));
  ["L","R"].forEach(s=>{const H=q["h"+s],E=q["e"+s],S0=q["s"+s],ua=len(sub(E,S0)),fa=len(sub(H,E));
    const dh=H[1]<.07?[dl[0],0,dl[2]]:dl;o["e"+s]=add(E,dh);o["h"+s]=add(H,dh);if(E[1]<.07)o["e"+s][1]=E[1]});
  return o}
const UBC=new Map(),UBCAM=k=>/^ls/.test(k)?[.62,.26]:k==="ubpj"?[1.0,.42]:/^(ub|bc[12]$)/.test(k)?[.68,.3]:null;
function ubRaw(k,ms){const r=window.ubPose(k,ms),q=shorten(r.p),s=.95,S=v=>v?[v[0]*s,v[1]*s,v[2]*s]:null;
  const J=build({nk:S(q.nk),pv:S(q.pv),hd:S(q.hd),sd:sub(S(q.sL),S(q.sR)),arms:[[S(q.sL),S(q.eL),S(q.hL)],[S(q.sR),S(q.eR),S(q.hR)]],legs:[[S(q.pL),S(q.kL),S(q.fL)],[S(q.pR),S(q.kR),S(q.fR)]]});
  [0,1].forEach(i=>{if(J["h"+i][1]<.07){const d=[J.fw[0],0,J.fw[2]];if(len(d)>.2)J["hv"+i]=nrm(d)}});
  if(q.WL)J.wl=[[0,-1],[1.25,-1],[1.25,1],[0,1]].map(([y,z])=>S([q.WL[0],y,q.WL[1]*z]));
  if(q.LN){J.lines=[];for(let i=0;i<q.LN.length;i+=6)J.lines.push([S(q.LN.slice(i,i+3)),S(q.LN.slice(i+3,i+6))])}
  // Buch in jeder Hand, dreht um die Armachse
  if(q.BK){J.lines=[];[0,1].forEach(i=>{const a=nrm(sub(J["h"+i],J["e"+i])),b=nrm(crs([0,1,0],a)),n=crs(a,b),t=q.BK[0]*(i?-1:1),w=add(b.map(v=>v*Math.cos(t)),n,Math.sin(t)),c=add(J["h"+i],a,.07),P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>add(add(c,w,x*.13),a,y*.09));P.forEach((p,j)=>J.lines.push([p,P[(j+1)%4]]));for(let m=-.8;m<=.8;m+=.2)J.lines.push([add(add(c,w,m*.13),a,-.09),add(add(c,w,m*.13),a,.09)])})}
  return {J,c:r.c}}
function ubJ(k,ms){let f=UBC.get(k);const R0=ubRaw(k,ms),cam=UBCAM(k)||[R0.c[0],R0.c[1]],Kb=R0.c[2]/.95;
  if(!f){let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let t=0;t<24;t++){const J=ubRaw(k,t*211).J;["hd","nk","pv","h0","h1","e0","e1","k0","k1","f0_","f1_","t0","t1"].forEach(n=>{const q=KBF.proj(J[n],cam),x=q[0]*Kb,y=q[1]*Kb,r=(n==="hd"?.15:.09)*Kb;a=Math.min(a,x-r);b=Math.max(b,x+r);c=Math.min(c,y-r);d=Math.max(d,y+r)})}
    f={z:Math.max(.6,Math.min(2.2,184/(b-a),94/(d-c)))};f.cx=100-(a+b)/2*f.z;f.cy=60-(c+d)/2*f.z;UBC.set(k,f)}
  return {J:R0.J,F:{fix:1,cam,K:Kb*f.z,cx:f.cx,cy:f.cy}}}
// ---------- Platzhalter im SVG → Zeichenfläche ----------
const REG=new Map();let NID=0;
function reg(o){const id=++NID;REG.set(id,o);if(REG.size>400)REG.delete(REG.keys().next().value);return '<g data-kbf="'+id+'"></g>'}
const ro=new ResizeObserver(es=>es.forEach(e=>{const c=e.target;if(c.__j&&c.isConnected)KBF.paintJ(c,c.__j.J,c.__j.F)}));
function paint(c,o){c.__j=o;KBF.paintJ(c,o.J,o.F)}
const D=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML"),RX=/^<g data-kbf="(\d+)"><\/g>([\s\S]*)$/;
function mount(g){const id=+g.getAttribute("data-kbf"),o=REG.get(id);REG.delete(id);const svg=g.ownerSVGElement;if(!o||!svg){g.remove();return}
  g.outerHTML='<g class="kbp">'+(o.props||"")+'</g><foreignObject x="0" y="0" width="200" height="110"><canvas data-kbc="'+id+'" style="width:100%;height:100%;display:block"></canvas></foreignObject><g class="kbo">'+(o.over||"")+'</g>';
  const c=svg.querySelector('canvas[data-kbc="'+id+'"]');if(!c)return;svg.__kb={c,p:o.props||"",o:o.over||""};ro.observe(c);paint(c,o)}
Object.defineProperty(Element.prototype,"innerHTML",{configurable:true,get(){return D.get.call(this)},set(v){
  if(typeof v==="string"&&v.indexOf("data-kbf")>=0){const m=RX.exec(v),k=this.__kb;
    if(m&&k&&k.c.isConnected&&this.contains(k.c)){const o=REG.get(+m[1]);REG.delete(+m[1]);if(o){o.over=(o.over||"")+m[2];
      if(k.p!==(o.props||"")){k.p=o.props||"";D.set.call(this.querySelector(".kbp"),k.p)}if(k.o!==o.over){k.o=o.over;D.set.call(this.querySelector(".kbo"),k.o)}paint(k.c,o)}return}
    this.__kb=null;D.set.call(this,v);this.querySelectorAll("g[data-kbf]").forEach(mount);return}
  if(this.__kb)this.__kb=null;D.set.call(this,v)}});
// ---------- Einhängen ----------
const PKEY=new Map(Object.keys(POSE).map(k=>[POSE[k],k]));
const K0=.98*PX,FITS=new Map();
// Ausschnitt je Übung: Figur möglichst groß, über die ganze Bewegung gleich
function fit(P,key){let f=FITS.get(P);if(f)return f;const cam=P.fr?CAM_F:CAM_S;let a=1e9,b=-1e9,c=1e9,d=-1e9;
  const ps=[P.s,P.e].concat((P.seq||[]).map(x=>x[0])).filter(x=>x&&x.t);
  ps.forEach(p=>{const J=skJ(P,p,key);["hd","nk","pv","h0","h1","e0","e1","k0","k1","f0_","f1_","t0","t1"].forEach(k=>{const q=KBF.proj(J[k],cam),x=100+q[0]*K0,y=99+q[1]*K0,r=(k==="hd"?.15:.09)*K0;a=Math.min(a,x-r);b=Math.max(b,x+r);c=Math.min(c,y-r);d=Math.max(d,y+r)})});
  const top=P.d2&&!TOWEL[key&&key.replace(/_m$/,"")]?16:0,z=Math.max(1,Math.min(P.d?(P.fr?1.12:1.3):2,184/(b-a),(96-top)/(d-c)));f={z,bx:(a+b)/2,by:(c+d)/2-top/2/z};FITS.set(P,f);return f}
const oldSk=skDraw;
skDraw=function(P,p,showD2){if(!on()||!P)return oldSk.apply(this,arguments);
  try{if(P.top){if((P===POSE.twist||P===POSE.twist_m)&&p)return reg({J:twistJ(P,p,P===POSE.twist_m),F:{fix:1,cam:CAM_S,K:1.3*PX,cx:76,cy:78}});return oldSk.apply(this,arguments)}
    {const k1=PKEY.get(P);if(ARMX[k1])return armDraw(k1,P,p,showD2)}
    {const k0=PKEY.get(P);if(k0==="side"||k0==="side_m"){const m=k0==="side_m",F=SIDEF[k0]||(SIDEF[k0]=sideFit(m)),J=sideJ(P,p,m);
      let over="";if(showD2){const q=KBF.proj(J.arw,F.cam),x=(F.cx+q[0]*F.K).toFixed(1),y=(F.cy+q[1]*F.K).toFixed(1);
        over='<g fill="none" stroke="var(--warn)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M'+x+' '+(+y+12)+' V'+(+y-4)+' M'+(x-5)+' '+(+y+1)+' L'+x+' '+(+y-5)+' L'+(+x+5)+' '+(+y+1)+'"/></g>'}
      return reg({J,F,over})}}
    const u=window.ubFor&&ubFor(P);if(u&&window.ubPose)return window.ubFrame(u,performance.now());
    const fr=!!P.fr,key=PKEY.get(P),kb0=key&&key.replace(/_m$/,""),z=fit(P,key),J=skJ(P,p,key),cam=fr?CAM_F:CAM_S,W0=fr?[0,(100-p.t[p.t.length-1])/PX,(p.t[p.t.length-2]-100)/PX]:[(p.t[p.t.length-2]-100)/PX,(100-p.t[p.t.length-1])/PX,0],qa=KBF.proj(J.pv,cam),qb=KBF.proj(W0,cam),MO='translate('+((qa[0]-qb[0])*K0*z.z).toFixed(1)+','+((qa[1]-qb[1])*K0*z.z).toFixed(1)+') ',M='translate(100,60) scale('+z.z.toFixed(3)+') translate('+(-z.bx).toFixed(2)+','+(-z.by).toFixed(2)+') '+(fr?MF:MS);
    return reg({J,F:{fix:1,cam,K:K0*z.z,cx:100+(100-z.bx)*z.z,cy:60+(99-z.by)*z.z},props:P.d?'<g transform="'+M+(CHAIR[kb0]?' translate('+CHAIR[kb0]+',99) scale('+CS+') translate('+(-CHAIR[kb0])+',-99)':'')+'">'+P.d+'</g>':"",over:showD2&&P.d2&&!TOWEL[key&&key.replace(/_m$/,"")]?'<g fill="none" stroke-linecap="round" stroke-linejoin="round" transform="'+MO+M+'">'+P.d2+'</g>':""})}
  catch(e){console.error(e);return oldSk.apply(this,arguments)}};
const oldUb=window.ubFrame;
if(oldUb)window.ubFrame=(k,ms)=>{if(!on()||!window.ubPose)return oldUb(k,ms);try{return reg(ubJ(k,ms||0))}catch(e){console.error(e);return oldUb(k,ms)}};
window.KBFIG={skJ,ubJ,on};
})();
