// CYF Kettlebell: 3D-Figur mit festen Knochenlängen. x = nach vorne, y = hoch, z = zur Seite. Boden y = 0.
// KBF.EX = Übungen, KBF.draw(canvas, id, t) zeichnet, t = Wiederholungen (0.5 = Mitte der ersten).
(function(){
const TH=.44,SH=.44,UA=.30,FA=.28,TO=.5,SW=.19,HW=.1;
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>add(a,b,-1),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(...a),nrm=a=>{const l=len(a)||1;return a.map(v=>v/l)};
const mix=(a,b,t)=>typeof a==="number"?a+(b-a)*t:Array.isArray(a)?a.map((v,i)=>mix(v,b[i],t)):Object.fromEntries(Object.keys(a).map(k=>[k,k in b?mix(a[k],b[k],t):a[k]]));
const mix3=(a,m,b,t)=>t<.5?mix(a,m,t*2):mix(m,b,t*2-1);
function ik(S,T,a,b,hint){let v=sub(T,S),d=Math.max(.05,Math.min(len(v),a+b-.004));const u=nrm(v);const x=(a*a+d*d-b*b)/(2*d),h=Math.sqrt(Math.max(0,a*a-x*x));
  let p=sub(hint,u.map(q=>q*dot(hint,u)));p=nrm(p);return {j:add(add(S,u,x),p,h),e:add(S,u,d)}}
// Haltung → Gelenke. h/f/k: [links(-z), rechts(+z)]
function solve(q){const s=Math.sin(q.ln),c=Math.cos(q.ln),F0=[Math.cos(q.py),0,Math.sin(q.py)],sd0=[-F0[2],0,F0[0]],pv=[q.pv[0],q.pv[1],q.pv[2]||0],up=[F0[0]*s,c,F0[2]*s],f0=[F0[0]*c,-s,F0[2]*c],ct=Math.cos(q.tw),st=Math.sin(q.tw),
    fw=add(f0.map(v=>v*ct),sd0,st),sd=add(sd0.map(v=>v*ct),f0,-st),nk=add(pv,up,TO),J={pv,nk,up,fw,sd,f0,sd0,hd:add(add(nk,up,.17),fw,.02)};
  const rel=v=>add(add(add([0,0,0],fw,v[0]),up,v[1]),sd,v[2]),hint=(v,z,A,B)=>add(add(A.map(a=>a*v[0]),[0,v[1],0]),B,v[2]*z);J.miss=0;
  [-1,1].forEach((z,i)=>{const S=add(nk,sd,z*SW),H=add(pv,sd0,z*HW),T=q.loc?add(nk,rel(q.h[i])):q.h[i];
    const ar=ik(S,T,UA,FA,hint(q.el[i]||q.el[0],z,fw,sd));J["s"+i]=S;J["e"+i]=ar.j;J["h"+i]=ar.e;J["p"+i]=H;J.miss=Math.max(J.miss,len(sub(T,ar.e)));
    if(q.kn){J["k"+i]=[q.kn[0],q.kn[1],z*.1];J["f"+i+"_"]=q.f[i].slice()}
    else{const kh=q.kh||[1,.1,.25],l=ik(H,q.f[i],TH,SH,Array.isArray(kh[0])?kh[i]:hint(kh,z,F0,sd0));J["k"+i]=l.j;J["f"+i+"_"]=l.e}
    J["t"+i]=add(J["f"+i+"_"],(q.toe&&q.toe[i])||[.15,-.045,z*.04])});
  J.kb=q.loc?add(nk,rel(q.kb)):q.kb;J.kd=nrm(q.loc&&!q.kg?rel(q.kd):q.kd);return J}
const wide=.31,FT=[[0,.06,-wide],[0,.06,wide]],NF=[[0,.06,-.12],[0,.06,.12]],two=(x,y,z)=>[[x,y,-z],[x,y,z]];
const S=u=>(1-Math.cos(2*Math.PI*u))/2;
const P=(pv,ln,h,kb,kd,o)=>Object.assign({pv:[pv[0],pv[1],pv[2]||0],ln,tw:0,py:0,h,kb,kd,f:FT,el:[[-.3,-.6,.6]],kh:[1,.1,.55]},o);
// einzelne Haltungen
const row=e=>mix(P([-.24,.74],1.02,two(.2,.44,.05),[.2,.44,0],[0,-1,0],{el:[[-.6,.5,.9]]}),P([-.24,.75],.98,two(.03,.72,.06),[.03,.72,0],[0,-1,0],{el:[[-.6,.5,.9]]}),e);
const clA=P([-.2,.5],.72,two(.13,.31,.05),[.13,.31,0],[0,-1,0],{el:[[-.2,.1,1]],kh:[1,.1,.9]}),clM=P([-.06,.83],.25,two(.17,.86,.05),[.17,.86,0],[.1,-1,0],{el:[[-.3,.2,1]],kh:[1,.1,.8]}),clB=P([0,.9],0,two(.2,1.27,.09),[.2,1.28,0],[0,-1,0],{el:[[-.1,-1,.7]],kh:[1,.1,.6]});
const crA=P([0,.9],0,two(.22,1.4,.115),[.22,1.59,0],[0,-1,0],{el:[[.5,-.8,.7]]}),crB=P([0,.9],-.03,two(.05,1.92,.115),[.05,2.11,0],[0,-1,0],{el:[[.6,0,.8]]});
const swA=P([-.3,.76],1.08,two(-.16,.63,.04),[-.16,.63,0],[-.85,-.5,0],{el:[[-.2,0,1]]}),swM=P([-.12,.85],.48,two(.26,.76,.04),[.26,.76,0],[.25,-1,0],{el:[[-.2,0,1]]}),swB=P([.03,.9],-.06,two(.55,1.34,.04),[.55,1.34,0],[1,-.12,0],{el:[[0,-.3,1]]});
const LU=(u)=>{const side=Math.floor(u)%2,e=S(u),lift=Math.sin(Math.PI*Math.min(1,e))*.07,bk=[mix(0,-.72,e),mix(.06,.12,e)+lift],fr=[0,.06];
  const f=side?[[...bk,-.12],[...fr,.12]]:[[...fr,-.12],[...bk,.12]],t0=[.15,-.045],t1=[mix(.15,.09,e),mix(-.045,-.1,e)];
  const kF=[1,.1,.15],kB=[mix(1,.65,e),mix(.1,-.76,e),0],x=mix(0,-.28,e),y=mix(.92,.51,e);
  return P([x,y],.05*e,two(x+.2,y+.36,.09),[x+.2,y+.37,0],[0,-1,0],{f,el:[[-.1,-1,.6]],kh:side?[kB,kF]:[kF,kB],toe:side?[[...t1,-.02],[...t0,.02]]:[[...t0,-.02],[...t1,.02]]})};
const AW=(u,dir)=>{let a=((u%1)*2*Math.PI*dir+4*Math.PI)%(2*Math.PI);const at=(a)=>{const c=Math.cos(a),s=Math.sin(a);return [c>0?.29*c:.22*c,.9+.02*c,.37*s]};
  const b=at(a),o=at(2*Math.PI-a),R=Math.sin(a)>=0;const own=[b[0],b[1],b[2]],oth=[o[0]*.92,o[1]+.02,o[2]*.95];
  return P([0,.93],.04,R?[oth,own]:[own,oth],b,[b[0]*.6,-1,b[2]*.6],{f:NF,el:[[-.7,0,.9]],kh:[1,.1,.2]})};
const PU=e=>{const FX=-1.23,L=TO+TH+SH-.01,y=mix(.84,.44,e),th=Math.asin((y-.1)/L),lg=TH+SH-.01;
  return P([FX+lg*Math.cos(th),.1+lg*Math.sin(th)],Math.PI/2-th,two(0,.3,.055),[0,.295,0],[0,-1,0],{f:[[FX,.1,-.1],[FX,.1,.1]],el:[[-.5,.1,1]],kh:[0,-1,0],toe:[[.04,-.09,0],[.04,-.09,0]]})};
const KP=e=>{const KX=-.84,y=mix(.56,.2,e),th=Math.asin((y-.05)/.94);
  return P([KX+TH*Math.cos(th),.05+TH*Math.sin(th)],Math.PI/2-th,two(0,.03,.27),[.62,.295,0],[0,-1,0],{f:[[KX-.36,.25,-.06],[KX-.36,.25,.06]],kn:[KX,.06],el:[[-.6,.1,1]],toe:[[-.06,.11,0],[-.06,.11,0]]})};
const E1=[
 {id:"row",n:"Rudern",s:2.2,r:[10,6],cue:"Rücken gerade, Griff zum Bauch ziehen",go:"Breiter Stand, vorbeugen, zum Bauch ziehen.",cam:[.75,.16],f:u=>row(S(u))},
 {id:"clean",n:"Clean",s:2.6,r:[10,6],cue:"Schwung aus der Hüfte, nah am Körper hoch",go:"Vom Boden vor die Brust. Schwung aus der Hüfte.",cam:[.85,.14],f:u=>mix3(clA,clM,clB,S(u))},
 {id:"crush",n:"Crush Press",s:2.6,r:[10,6],cue:"Kugel fest zusammenpressen, über den Kopf drücken",go:"Umgreifen, Hände an die Kugel. Über den Kopf drücken.",cam:[.8,.1],f:u=>mix(crA,crB,S(u))},
 {id:"swing",n:"Swing",s:1.9,r:[10,6],cue:"Hüfte nach vorne schnappen, Arme bleiben locker",go:"Zurück an den Griff. Hüfte nach hinten und nach vorne schnappen.",cam:[.4,.12],f:u=>mix3(swA,swM,swB,S(u))},
 {id:"world",n:"Around the World",s:1.5,r:[20,10],half:1,cue:"Um die Hüfte reichen, Bauch fest, Körper bleibt still",go:"Um den Körper kreisen lassen. Bauch fest.",cam:[1.0,.3],f:(u,n)=>AW(u,u<(n||20)/2?1:-1)},
 {id:"lunge",n:"Ausfallschritt zurück",s:2.8,r:[10,6],cue:"Seiten im Wechsel, Kettlebell eng vor der Brust",go:"Kettlebell vor die Brust. Beine im Wechsel nach hinten.",cam:[.5,.14],f:LU},
 {id:"push",n:"Liegestütz am Griff",s:2.6,r:[10,6],cue:"Brust bis zum Griff. Kugel auf festen Untergrund stellen. Wackelt sie? Hinlegen, Griff zu dir, Hände auf den Ball",go:"Abstellen. Hände auf den Griff, Brust bis zum Griff.",cam:[.6,.24],f:u=>PU(S(u)),
  alt:{n:"Knie-Liegestütz",cue:"Auf den Knien, Hände am Boden, Bauch fest",go:"Abstellen. Auf die Knie, Hände auf den Boden.",f:u=>KP(S(u))}}
];

// ---------- Workout 2 und 3 ----------
const path=(K,e)=>{const x=Math.max(0,Math.min(.9999,e))*(K.length-1),i=Math.floor(x);return mix(K[i],K[i+1],x-i)},ez=x=>(1-Math.cos(Math.PI*Math.max(0,Math.min(1,x))))/2;
const grip=(p,w=.065)=>[[p[0],p[1],p[2]-w],[p[0],p[1],p[2]+w]];
const FS=[[0,.06,-.2],[0,.06,.2]];
// Halo: a = Winkel um den Kopf (0 = vorne), fr = Haltepunkt vorne, dn = Kugel vorne unten (sonst oben)
const halo=(a,fr,dn)=>{const c=Math.cos(a),s=Math.sin(a),k=Math.max(0,c),b=Math.max(0,-c),K=k*k*(3-2*k),B=b*b*(3-2*b),M=1-K-B,m=b*(1-b)*4;      // m = Übergang Seite -> Nacken: Arm geht über den Kopf
  const p=[fr[0]*K+(fr[0]>.2?.13:.1)*M-.215*B-.05*m*(1-B),fr[1]*K+.25*M+.13*B+.1*m,.235*s],d=nrm([-.35*s,-(.45+.5*m)*s,.8]),g=.055,ph=(1-c)/2*2.6;
  const kd=dn?nrm([.1*K-.3*M-.45*B,-1*K-.62*M-.9*B,.62*s]):nrm([-Math.sin(ph)*.8,Math.cos(ph),.5*s]);
  const E=z=>{const x=Math.max(0,-s*z),o=Math.max(0,s*z);return [.35*K+(1-.7*b)*x+.05*o+.45*B,-.7*K+(.55+.6*b)*x-.15*o+.85*B,.8*K+.25*x+1*o+.6*B]};      // x = Arm muss rüber, o = Arm auf der Seite der Kugel
  return {h:[add(p,d,-g),add(p,d,g)],kb:p,kd,el:[E(-1),E(1)]}};
const CH=[.25,-.12,0],stand=(q,o)=>P([0,.905],0,q.h,q.kb,q.kd,Object.assign({loc:true,f:FS,el:q.el,kh:[1,.1,.35]},o));
const loc=(p,d,el,w)=>({h:grip(p,w),kb:p,kd:d,el:[el]});
const sqt=(q)=>P([-.23,.46],.42,q.h,q.kb,q.kd,{loc:true,f:FS,el:q.el,kh:[1,.1,.5]});
const CL=u=>{const L=LU(u),e=S(u),z=Math.floor(u)%2?-1:1,lo=[-.02,.55,.3*z],md=[.36,.86,.12*z],hi=[.5,1.4,0],f=1-e;
  const k=path([{p:lo,d:[0,-1,.15*z]},{p:md,d:[.7,-.7,0]},{p:hi,d:[1,.45,0]}],f);
  return Object.assign(L,{ln:mix(.05,.35,e),tw:.95*z*Math.max(0,e-.15)/.85,h:grip(k.p,.045),kb:k.p,kd:k.d,el:[[-.3,-.3,1]]})};
const HT=u=>{const x=u%1,d=Math.floor(u)%2?-1:1,c=loc(CH,[.1,1,0],[-.1,-1,.6]),st=stand(c),sq=sqt(c),md=stand(loc([.23,.2,0],[.1,1,0],[.4,-.4,.9])),top=stand(loc([.06,.51,0],[.12,1,0],[.6,0,.8]));
  if(x<.36)return stand(halo(ez(x/.36)*2*Math.PI*d,CH));if(x<.56)return mix(st,sq,ez((x-.36)/.2));if(x<.8)return path([sq,st,md,top],ez((x-.56)/.24));return path([top,md,st],ez((x-.8)/.2))};
const OP=u=>{const k=Math.floor(u)%3,e=S(u),z=k?-1:1,low=stand(loc([.22,-.5,0],[.35,-1,0],[-.4,0,1])),fr=stand(loc([.44,-.08,0],[1,.25,0],[-.1,-.6,.9]));
  if(k<2){const sh=stand(loc([.08,.13,.27*z],[-1,.35,.35*z],[.5,.2,.8],.05),{tw:.25*z}),m=stand(loc([.3,.16,.17*z],[.25,1,.15*z],[.4,-.1,.9]),{tw:.15*z});return path([low,fr,m,sh],e)}
  const m=stand(loc([.26,.4,0],[.5,1,0],[.5,0,.9])),t=stand(loc([.02,.46,0],[-.6,.8,0],[.6,.4,.8])),b=stand(loc([-.17,.27,0],[-.55,-1,0],[.7,.9,.5]));return path([low,fr,m,t,b],e)};
const RT=u=>{const e=S(u),z=Math.floor(u)%2?1:-1,c=loc([.25,-.06,0],[0,-1,0],[-.1,-1,.7],.085),sq=sqt(c),st=stand(c),a=1.15*z,
    ft=(k)=>{const f=[[0,.06,-.2],[0,.06,.2]],t=[[.15,-.045,-.04],[.15,-.045,.04]],i=z>0?0:1,g=a*k;f[i][1]=.06+.09*k;t[i]=[.11*Math.cos(g),-.045-.07*k,.11*Math.sin(g)];t[1-i]=[.15*Math.cos(g*.5),-.045,.15*Math.sin(g*.5)];return {f,toe:t}};
  const A=Object.assign(sq,ft(0)),B=Object.assign(st,ft(.25),{py:a*.25}),C=Object.assign(stand(loc([.25,.2,0],[1,.15,0],[.4,-.4,.9])),ft(.8),{py:a*.8,pv:[.03,.9,.05*z]}),D=Object.assign(stand(loc([.08,.5,0],[.5,1,0],[.6,0,.8])),ft(1),{py:a,pv:[.04,.9,.08*z]});
  return path([A,B,C,D],e)};
const SEAT=(q,ln,o)=>P([0,.11],ln,q.h,q.kb,q.kd,Object.assign({loc:true,f:[[.74,.06,-.46],[.74,.06,.46]],kh:[0,1,0],el:q.el,toe:[[.03,.14,-.03],[.03,.14,.03]]},o));
const SO=u=>{const x=u%1,d=Math.floor(u)%2?-1:1;if(x<.6)return SEAT(halo(ez(x/.6)*2*Math.PI*d,CH),-.04);const e=S((x-.6)/.4);return path([SEAT(loc(CH,[.1,1,0],[-.1,-1,.6]),-.04),SEAT(loc([.5,-.07,0],[.25,1,0],[0,-.8,.9]),-.04)],e)};
const KH=u=>{const d=Math.floor(u)%2?-1:1,q=halo(ez(u%1)*2*Math.PI*d,[.3,-.34],true);return P([0,.5],-.02,q.h,q.kb,q.kd,{loc:true,kn:[.03,.06],f:[[-.4,.06,-.1],[-.4,.06,.1]],toe:[[-.14,-.01,0],[-.14,-.01,0]],el:q.el})};
const TW=u=>{const c=Math.cos(Math.PI*u),lo=Math.abs(c),p=[.4,-.22-.1*lo,0];return P([0,.11],-.5,grip(p,.06),p,[0,-1,0],{loc:true,kg:1,tw:c*1.15,f:[[.62,.06,-.1],[.62,.06,.1]],kh:[.2,1,0],el:[[-.4,-.4,1]],toe:[[.13,.05,0],[.13,.05,0]]})};
const LR=u=>{const c=Math.cos(Math.PI*u),a=.52*c,el=.06+.5*(1-c*c),r=.86,d=[Math.cos(el)*Math.cos(a),Math.sin(el),Math.cos(el)*Math.sin(a)],n=[-Math.sin(a)*.055,0,Math.cos(a)*.055],m=[d[0]*r,.12+d[1]*r,d[2]*r];
  return P([0,.11],-.62,[[-.5,.03,-.28],[-.5,.03,.28]],[.64,.295,0],[0,-1,0],{f:[add(m,n,-1),add(m,n)],kh:[-.3,1,0],el:[[-1,.2,.3]],toe:[[.06,.13,0],[.06,.13,0]]})};
const TR=u=>{const g=Math.floor(u)%2?-1:1,x=(u%1)*2,seg=Math.floor(x),y=seg+ez(x-seg),z=(y-1)*.44*g,hp=Math.sin(Math.PI*(y%1)),s=Math.abs(y-1),p=[.4-.26*s*s,.31+.27*hp,z],tw=.95*(y-1)*g;
  const w=[-Math.sin(tw)*.065,0,Math.cos(tw)*.065];return SEAT({h:[add(p,w,-1),add(p,w)],kb:p,kd:[0,-1,0],el:[[-.4,-.3,1]]},mix(-.02,-.12,hp),{loc:false,tw})};
const E2=[
 {id:"cl",n:"Cross Body Lunge",s:3,r:[10,6],cue:"Schritt zurück, Kettlebell zur Seite des hinteren Beins, dann nach vorne hoch",go:"Schritt zurück, Kettlebell neben die Hüfte. Beim Aufstehen nach vorne hochschwingen.",cam:[.85,.14],f:CL},
 {id:"ht",n:"Halo mit Thruster",s:4.8,r:[6,4],cue:"Einmal um den Kopf, tief in die Hocke, über den Kopf drücken",go:"Kugel nach oben drehen. Um den Kopf, Kniebeuge, hochdrücken.",cam:[.8,.12],f:HT},
 {id:"op",n:"Pullover über die Schulter",s:2.8,r:[9,6],cue:"Rechte Schulter, linke Schulter, dann hinter den Kopf",go:"Von der Hüfte über die Schulter. Rechts, links, dann hinter den Kopf.",cam:[.85,.12],cyc:3,f:OP},
 {id:"rt",n:"Thruster mit Drehung",s:3.4,r:[8,6],cue:"Aus der Hocke hoch, hinteren Fuß mitdrehen, über den Kopf drücken",go:"Kettlebell vor die Brust. Aus der Hocke zur Seite drehen und hochdrücken.",cam:[1.0,.12],f:RT},
 {id:"so",n:"Halo im Sitzen",s:4.2,r:[8,5],cue:"Um den Kopf, dann gerade nach vorne drücken, Rücken lang",go:"Hinsetzen, Beine breit. Um den Kopf, dann nach vorne drücken.",cam:[.75,.26],f:SO}];
const E3=[
 {id:"kh",n:"Halo im Knien",s:2.4,r:[20,12],cue:"Vom Bauch um den Kopf, Seiten im Wechsel, Hüfte bleibt still",go:"Hinknien. Vom Bauch einmal um den Kopf, Seiten im Wechsel.",cam:[.8,.14],f:KH},
 {id:"tw",n:"Russian Twist",s:1.4,r:[20,12],cue:"Schultern mitdrehen, nicht nur die Arme",go:"Hinsetzen, zurücklehnen. Oberkörper von Seite zu Seite drehen.",cam:[.7,.3],f:TW},
 {id:"lr",n:"Beine über die Kettlebell",s:1.9,r:[20,12],cue:"Beine gestreckt und zusammen, Füße nicht ablegen",go:"Kettlebell vor dich stellen, Hände nach hinten. Beide Beine drüber heben.",cam:[.75,.3],f:LR},
 {id:"tr",n:"Trident",s:3.2,r:[10,6],cue:"Außen, Mitte, außen. Bauch fest, Oberkörper ruhig",go:"Beine breit. Kettlebell außen, in die Mitte, zur anderen Seite.",cam:[.75,.34],f:TR}];
// ---------- AMRAP 20 (Reel Tom, 20.12.2026) ----------
const FW=[[0,.06,-.34],[0,.06,.34]],CQ=loc(CH,[.1,1,0],[-.1,-1,.6]);
const THR=u=>{const x=u%1,st=stand(CQ),sq=sqt(CQ),md=stand(loc([.23,.2,0],[.1,1,0],[.4,-.4,.9])),top=stand(loc([.06,.51,0],[.12,1,0],[.6,0,.8]));
  if(x<.4)return mix(st,sq,ez(x/.4));if(x<.72)return path([sq,st,md,top],ez((x-.4)/.32));return path([top,md,st],ez((x-.72)/.28))};
const GOB=u=>mix(stand(CQ),sqt(CQ),S(u));
const FG=[[0,.06,-.43],[0,.06,.43]],bsp=(K,e)=>{const n=K.length-2,x=Math.max(0,Math.min(.99999,e))*n,i=Math.floor(x),t=x-i,a=i?mix(K[i],K[i+1],.5):K[0],b=i<n-1?mix(K[i+1],K[i+2],.5):K[n+1];return mix(mix(a,K[i+1],t),mix(K[i+1],b,t),t)};      // weiche Kurve durch Haltungen
const bspK=(K,e)=>bsp(K,e);
const GDK=(()=>{const q=(pv,ln,p,d,e)=>P(pv,ln,grip([p[0],p[1],0],.05),[p[0],p[1],0],[d[0],d[1],0],{loc:true,f:FG,el:[e],kh:[.75,.1,.75]});      // Sumo-Kniebeuge + Pullover: Kugel endet HINTER dem Kopf
  return [q([-.14,.43],.44,[.22,-.575],[.38,-.92],[-.3,-.2,1]),q([-.13,.52],.4,[.28,-.52],[.45,-.9],[-.3,-.2,1]),q([-.06,.74],.2,[.42,-.3],[.8,-.6],[-.2,-.5,.9]),q([0,.845],.02,[.4,.08],[.7,.7],[0,-.8,.8]),q([.01,.845],0,[.22,.37],[.2,1],[.5,.1,.9]),q([.01,.845],0,[.0,.45],[-.6,.75],[.7,.5,.8]),q([.01,.845],0,[-.15,.35],[-1,-.25],[.7,.8,.7]),q([.01,.845],0,[-.18,.25],[-.5,-.87],[.7,.9,.6])]})();
const GD=u=>{const x=u%1;return bsp(GDK,x<.06?0:x<.5?ez((x-.06)/.44):x<.6?1:ez((1-x)/.4))};
const CP=u=>{const x=u%1,lo=stand(loc([.2,-.5,0],[.2,-1,0],[-.4,0,1])),ch=stand(loc([.25,-.06,0],[0,-1,0],[-.1,-1,.7],.085)),fw=stand(loc([.62,-.04,0],[0,-1,0],[-.3,-.3,1],.085));
  if(x<.3)return mix(lo,ch,ez(x/.3));if(x<.55)return mix(ch,fw,ez((x-.3)/.25));if(x<.78)return mix(fw,ch,ez((x-.55)/.23));return mix(ch,lo,ez((x-.78)/.22))};
const E4=[
 {id:"row",n:"Rudern vorgebeugt",s:2.2,r:[10,6],cue:"Rumpf fest, Kettlebell zu den unteren Rippen ziehen",go:"Vorbeugen, Rücken gerade. Kettlebell zu den Rippen ziehen.",cam:[.75,.16],f:u=>row(S(u))},
 {id:"thr",n:"Thruster",s:2.8,r:[10,6],cue:"Tief in die Hocke, explosiv hoch und über den Kopf drücken",go:"Kettlebell vor die Brust. Tief runter, aus den Beinen hochdrücken.",cam:[.8,.12],f:THR},
 {id:"gob",n:"Goblet Squat",s:2.4,r:[10,6],cue:"Kettlebell an der Brust, tief und kontrolliert, Rumpf stabil",go:"Kettlebell an der Brust lassen. Tiefe Kniebeugen.",cam:[.8,.12],f:GOB},
 {id:"gd",n:"Gravedigger",s:3.2,r:[10,6],cue:"Sumo-Kniebeuge plus Pullover: tief runter, dann hoch und die Kugel hinter den Kopf. Kein Hohlkreuz",go:"Füße sehr breit, Zehen raus. Tief runter, Kugel zwischen die Füße. Dann hoch und hinter den Kopf.",cam:[.7,.12],f:GD},
 {id:"cp",n:"Curl und Drücken",s:2.8,r:[10,6],cue:"Zur Brust curlen, gerade nach vorne wegdrücken, Rumpf fest",go:"Kettlebell an den Hörnern. Zur Brust curlen, nach vorne drücken.",cam:[.85,.12],f:CP},
 {id:"swing",n:"Swing",s:1.9,r:[10,6],cue:"Hüfte explosiv strecken, Po fest, maximal Schulterhöhe",go:"Hüfte nach hinten und explosiv nach vorne. Bis Schulterhöhe.",cam:[.4,.12],f:u=>mix3(swA,swM,swB,S(u))}];
// Renegade Row (Plank-Rudern): Liegestütz-Position, eine Hand am Boden, andere rudert die Kettlebell zur Hüfte
const RR=(u,n)=>{const z=u<(n||12)/2?-1:1,x=u%1,e=x<.12||x>.88?0:S((x-.12)/.76),b=PU(.57),X=.1,kb=[mix(X,-.27,Math.pow(e,.6)),mix(.24,.52,Math.pow(e,1.15)),mix(.2,.225,Math.min(1,e*2))*z],fl=[X,.03,-.21*z];
  return Object.assign({},b,{f:[[-1.23,.1,-.2],[-1.23,.1,.2]],tw:(.18+.12*e)*z,h:z>0?[fl,kb]:[kb,fl],kb,kd:[0,-1,0],el:z>0?[[-.35,.1,.5],[-.6,1,.12]]:[[-.6,1,.12],[-.35,.1,.5]]})};
const RRX={id:"rr",n:"Renegade Row",s:2.4,r:[12,8],half:true,cue:"Füße breit, Hüfte ruhig, Ellbogen eng am Körper nach hinten oben",go:"In die Liegestütz-Position. Eine Hand am Boden, mit der anderen die Kettlebell zur Hüfte ziehen. Nach der Hälfte Seite wechseln.",cam:[.6,.3],f:RR};
// Basics: einfache Einzelübungen für Woche 1
const GOBX=E4[2];E2.splice(2,0,RRX);E4[2]=E1[6];
const E5=[E4[5],GOBX,E1[0],E1[5],E1[4],E1[6]];
// ---------- Dreh-Mix (Reel Adam Hahn, Tag 35, 20.12.2026) ----------
const kneel=(q,o)=>P([0,.5],-.02,q.h,q.kb,q.kd,Object.assign({loc:true,kn:[.03,.06],f:[[-.4,.06,-.1],[-.4,.06,.1]],toe:[[-.14,-.01,0],[-.14,-.01,0]],el:q.el},o));
// Gunslinger hinter dem Rücken: hinten übergeben, dann einarmig nach vorne hochziehen
const GS=u=>{const d=Math.floor(u)%2?-1:1,x=u%1,B={f:NF,kh:[1,.1,.2]};
  if(x<.45){const a=Math.PI/2+ez(x/.45)*Math.PI,c=Math.cos(a),b=[.22*c,.9+.02*c,.37*Math.sin(a)*d],o=[b[0]*.92,b[1]+.02,-b[2]*.95];
    return P([0,.93],.04,b[2]>=0?[o,b]:[b,o],b,[b[0]*.6,-1,b[2]*.6],Object.assign({el:[[-.7,0,.9]]},B))}
  const e=S((x-.45)/.55),k=mix([0,.9,-.37*d],[.34,1.2,-.2*d],e),r=[.03,.9,.34*d];
  return P([0,.93],.04,d>0?[k,r]:[r,k],k,nrm(mix([0,-1,0],[.75,.35,0],e)),Object.assign({el:[[-.5,-.6,.7]]},B))};
// Über die Schulter im Knien, Seiten im Wechsel
const KOS=u=>{const z=Math.floor(u)%2?-1:1,e=S(u),low=kneel(loc([.24,-.42,0],[.35,-1,0],[-.4,0,1])),fr=kneel(loc([.42,-.1,0],[1,.25,0],[-.1,-.6,.9])),
    m=kneel(loc([.3,.16,.17*z],[.25,1,.15*z],[.4,-.1,.9]),{tw:.15*z}),sh=kneel(loc([.08,.13,.27*z],[-1,.35,.35*z],[.5,.2,.8],.05),{tw:.25*z});return path([low,fr,m,sh],e)};
// Devil's Halo: um den Kopf, dann runter zum gegenüberliegenden Fuß
const DH=u=>{const d=Math.floor(u)%2?-1:1,x=u%1;if(x<.5)return stand(halo(ez(x/.5)*2*Math.PI*d,CH),{f:FW});
  const A0=[.25,.905+TO-.12,0],T=[.2,.34,-.28*d],e=S((x-.5)/.5),
    up=P([0,.905],0,grip(A0),A0,[.1,1,0],{f:FW,el:[[-.1,-1,.6]],kh:[1,.1,.35]}),dn=P([-.16,.6],1.12,grip(T,.05),T,[0,-1,0],{f:FW,tw:-.5*d,el:[[-.3,0,1]],kh:[1,.1,.35]});
  return mix(up,dn,e)};
// Uppercut im Knien: von der Hüfte schräg hoch zur anderen Schulter
const KU=(u,n)=>{const z=u<(n||20)/2?1:-1,e=S(u),lo=kneel(loc([.2,-.43,.2*z],[.2,-1,.2*z],[-.4,0,1]),{tw:.3*z}),md=kneel(loc([.36,-.12,0],[.8,-.3,0],[-.2,-.5,.9])),hi=kneel(loc([.3,.14,-.2*z],[.5,.6,-.3*z],[.2,-.4,.9]),{tw:-.45*z});
  return path([lo,md,hi],e)};
const E6=[
 {id:"gs",n:"Gunslinger hinter dem Rücken",s:2.4,r:[20,12],cue:"Hinter dem Rücken übergeben, dann einarmig nach vorne hochziehen",go:"Hinter dem Rücken in die andere Hand geben. Dann nach vorne hochziehen.",cam:[.9,.2],f:GS},
 {id:"kos",n:"Über die Schulter im Knien",s:2.4,r:[10,6],cue:"Vom Bauch über die Schulter, Seiten im Wechsel, Hüfte bleibt still",go:"Hinknien. Kettlebell vom Bauch über die Schulter, Seiten im Wechsel.",cam:[.85,.14],f:KOS},
 {id:"swing",n:"Swing",s:1.9,r:[15,10],cue:"Kraft aus Hüfte und Po, nicht aus den Armen",go:"Aufstehen. Hüfte nach hinten und explosiv nach vorne.",cam:[.4,.12],f:u=>mix3(swA,swM,swB,S(u))},
 {id:"tw",n:"Seitenwechsel im Sitzen",s:1.4,r:[20,12],cue:"Bauch fest, Kettlebell kontrolliert von Seite zu Seite",go:"Hinsetzen, zurücklehnen. Kettlebell von Seite zu Seite führen.",cam:[.7,.3],f:TW},
 {id:"dh",n:"Devil's Halo",s:3.6,r:[12,8],cue:"Um den Kopf, dann runter zum gegenüberliegenden Fuß. Richtung wechseln",go:"Aufstehen, Füße breit. Um den Kopf kreisen, dann runter zum Fuß.",cam:[.9,.14],f:DH},
 {id:"ku",n:"Uppercut im Knien",s:1.9,r:[20,12],half:1,cue:"Von der Hüfte schräg nach oben, Rumpf bleibt stabil",go:"Hinknien. Kettlebell von der Hüfte schräg nach oben ziehen. Nach der Hälfte Seite wechseln.",cam:[.85,.14],f:KU}];
// ---------- Atlas (Reel Andrew Papakle, 20.12.2026): 9 Übungen je 5 ----------
const asT=P([.02,.9],-.04,two(.08,1.93,.05),[.08,1.93,0],[-.15,1,0],{el:[[.6,0,.8]]});
const ASW=u=>{const e=S(u),m=ez(e/.55),ln=mix(1.05,-.03,m),pv=[mix(-.3,.02,m),mix(.77,.905,m)],y=mix(-38,173,e)*Math.PI/180,nk=[pv[0]+TO*Math.sin(ln),pv[1]+TO*Math.cos(ln)],L=.545,d=[Math.sin(y),-Math.cos(y)],p=[nk[0]+d[0]*L,nk[1]+d[1]*L,0],y2=y-.35*Math.sin(Math.PI*e);
  return P(pv,ln,two(p[0],p[1],.045),p,[Math.sin(y2),-Math.cos(y2),0],{el:[[-.05,-.2,1]],kh:[1,.1,mix(.8,.45,m)]})};
const pLow=stand(loc([.22,-.5,0],[.35,-1,0],[-.4,0,1])),pFr=stand(loc([.44,-.08,0],[1,.25,0],[-.1,-.6,.9])),pM=stand(loc([.26,.4,0],[.5,1,0],[.5,0,.9])),pT=stand(loc([.02,.46,0],[-.6,.8,0],[.6,.4,.8])),pB=stand(loc([-.17,.27,0],[-.55,-1,0],[.7,.9,.5]));
const E7=[
 {id:"row",n:"Rudern",s:2.2,r:[5,4],cue:"Rücken gerade, Griff zum Bauch ziehen",go:"Breiter Stand, vorbeugen, zum Bauch ziehen.",cam:[.75,.16],f:u=>row(S(u))},
 {id:"clean",n:"Clean",s:2.6,r:[5,4],cue:"Schwung aus der Hüfte, nah am Körper hoch",go:"Vom Boden vor die Brust. Schwung aus der Hüfte.",cam:[.85,.14],f:u=>mix3(clA,clM,clB,S(u))},
 {id:"swing",n:"Swing",s:1.9,r:[5,4],cue:"Hüfte nach vorne schnappen, Arme bleiben locker",go:"Hüfte nach hinten und nach vorne schnappen. Bis Schulterhöhe.",cam:[.4,.12],f:u=>mix3(swA,swM,swB,S(u))},
 {id:"aswing",n:"American Swing",s:2.3,r:[5,4],cue:"Wie der Swing, aber bis über den Kopf. Oben kontrolliert abbremsen",go:"Jetzt bis ganz über den Kopf schwingen. Oben abbremsen.",cam:[.4,.1],f:ASW},
 {id:"gob",n:"Goblet Squat",s:2.4,r:[5,4],cue:"Kettlebell an der Brust, tief und kontrolliert, Rumpf stabil",go:"Kettlebell vor die Brust. Tiefe Kniebeugen.",cam:[.8,.12],f:GOB},
 {id:"curl",n:"Bizeps-Curl",s:2.2,r:[5,4],cue:"Ellbogen am Körper, nur die Unterarme bewegen",go:"Arme lang. Kettlebell zur Brust curlen, Ellbogen bleiben am Körper.",cam:[.85,.12],f:u=>mix(stand(loc([.2,-.5,0],[.2,-1,0],[-.4,0,1])),stand(loc([.25,-.06,0],[0,-1,0],[-.1,-1,.7],.085)),S(u))},
 {id:"tri",n:"Trizeps-Strecken",s:2.4,r:[5,4],cue:"Ellbogen zeigen nach vorne oben, nur die Unterarme strecken",go:"Kettlebell hinter den Kopf. Arme nach oben strecken, Ellbogen bleiben eng.",cam:[.85,.1],f:u=>mix(pB,pT,S(u))},
 {id:"po",n:"Pullover",s:2.8,r:[5,4],cue:"Von der Hüfte im Bogen über den Kopf nach hinten. Bauch fest, kein Hohlkreuz",go:"Arme lang. Von der Hüfte im Bogen über den Kopf bis hinter den Nacken.",cam:[.85,.12],f:u=>path([pLow,pFr,pM,pT,pB],S(u))},
 {id:"push",n:"Liegestütz am Griff",s:2.6,r:[5,4],cue:"Brust bis zum Griff. Kugel auf festen Untergrund stellen. Wackelt sie? Hinlegen, Griff zu dir, Hände auf den Ball",go:"Abstellen. Hände auf den Griff, Brust bis zum Griff.",cam:[.6,.24],f:u=>PU(S(u)),alt:E1[6].alt}];
// ---------- Tabata (Reel thecrazytrainer, 24.12.2026): 20 s Arbeit, 10 s Pause, 6 Übungen, 6 Runden ----------
// Gladiator Deadlift: einarmig neben dem Fuß abstellen, andere Hand greift quer rüber und hebt auf ihre Seite
const GL=u=>{const z=Math.floor(u)%2?1:-1,x=u%1,FN=[[0,.06,-.17],[0,.06,.17]],w=(z,p,fr)=>z<0?[p,fr]:[fr,p];
  const Q=(pv,ln,tw,s,p,fd)=>{const nk=[pv[0]+TO*Math.sin(ln),pv[1]+TO*Math.cos(ln),pv[2]||0],f0=[Math.cos(ln),-Math.sin(ln),0],sd=add([0,0,Math.cos(tw)],f0,-Math.sin(tw)),fr=add(add(nk,sd,-s*SW),nrm(fd),.555);   // freie Hand: Arm fast gestreckt in Richtung fd
    return P(pv,ln,w(s,p,fr),p,[0,-1,0],{f:FN,tw,el:s<0?[[-.7,.1,.25],[-.8,-.2,.1]]:[[-.8,-.2,.1],[-.7,.1,.25]],kh:[1,.1,.25]})};
  const top=s=>Q([0,.92],.03,0,s,[.05,.852,.29*s],[.02,-1,-.24*s]),pb=[.28,.238,.3*z];
  const dn=Q([-.13,.77],.62,0,z,[.2,.62,.36*z],[-.12,-.75,-.75*z]),bA=Q([-.22,.525,.07*z],1.12,.02*z,z,pb,[-.3,-.1,-1*z]);                    // Kugel steht neben dem Fuß
  const bM=Object.assign(Q([-.22,.54,.065*z],1.12,.55*z,-z,[.36,.42,0],[-.1,-.55,.75*z]),{kb:pb}),bB=Q([-.22,.55,.11*z],1.14,1.12*z,-z,pb,[-.45,.3,.85*z]);
  const cr=Q([-.16,.74],.72,.35*z,-z,[.4,.5,.02*z],[-.3,-.1,1*z]),c2=Q([-.05,.88],.25,.05*z,-z,[.27,.8,-.25*z],[-.1,-.7,.7*z]);
  if(x<.31)return path([top(z),dn,bA],ez(x/.31));if(x<.35)return bA;if(x<.58)return path([bA,bM,bB],ez((x-.35)/.23));if(x<.62)return bB;return path([bB,cr,c2,top(-z)],ez((x-.62)/.38))};
const SH2=u=>{const x=u%1,d=Math.floor(u)%2?-1:1,c=loc(CH,[.1,1,0],[-.1,-1,.6]),st=stand(c),sq=sqt(c);if(x<.5)return stand(halo(ez(x/.5)*2*Math.PI*d,CH));return mix(st,sq,x<.76?ez((x-.5)/.26):1-ez((x-.76)/.24))};
// Ballistic Row: vorgebeugt, eine Hand zieht, oben in der Luft umgreifen, andere Hand lässt ab
const BR=u=>{const z=Math.floor(u)%2?1:-1,x=u%1,e=S(u),up=x<.5,s=up?z:-z,far=ez(Math.min(1,Math.abs(x-.5)/.32)),p=[mix(.32,.2,e),mix(.43,.78,e),s*.03*far],fr=mix([p[0]-.02,p[1]+.01,-s*.05],[-.1,.86,-s*.4],far);
  return P([-.22,mix(.76,.82,e)],mix(.98,.78,e),s<0?[p,fr]:[fr,p],p,[0,-1,0],{f:FT.map(v=>[v[0],v[1],v[2]*.8]),tw:-.22*s*far*(1-e*.6),el:[[-.7,.5,.6]]})};
// Woodchop im Wechsel: Hüfte, schräg über die andere Schulter, zurück, Seite wechseln
const WC=u=>{const z=Math.floor(u)%2?1:-1,x=u%1,lo=z=>stand(loc([.2,-.4,.21*z],[.25,-1,.25*z],[-.4,0,1]),{tw:.35*z}),md=stand(loc([.4,-.12,0],[.9,-.2,0],[-.2,-.5,.9])),m2=stand(loc([.3,.15,-.17*z],[.25,1,-.15*z],[.4,-.1,.9]),{tw:-.2*z}),sh=stand(loc([.08,.15,-.27*z],[-1,.35,-.35*z],[.5,.2,.8],.05),{tw:-.35*z}),fr=stand(loc([.34,-.34,0],[.35,-1,0],[-.4,-.1,1]));
  if(x<.36)return path([lo(z),md,m2,sh],ez(x/.36));if(x<.66)return path([sh,m2,md,lo(z)],ez((x-.36)/.3));return path([lo(z),fr,lo(-z)],ez((x-.66)/.34))};
// Bodendrücken in der Brücke
const FP=u=>{const e=S(u),p=[mix(-.3,-.36,e),mix(.42,.76,e),0];return P([0,.4],-2.14,[[p[0],p[1],-.115],[p[0],p[1],.115]],p,[.25,1,0],{f:[[.44,.06,-.17],[.44,.06,.17]],el:[[.2,-.5,1]],kh:[.4,1,0]})};
const E8=[
 {id:"gl",n:"Gladiator Deadlift",s:3.2,r:[7,5],cue:"Neben dem Fuß abstellen, andere Hand greift rüber, Rücken bleibt gerade",go:"Einarmig neben dem Fuß abstellen. Andere Hand greift rüber und hebt auf ihre Seite.",cam:[1.0,.14],f:GL},
 {id:"sh",n:"Squat Halo",s:3.3,r:[6,5],cue:"Einmal um den Kopf, dann tief in die Hocke. Richtung wechseln",go:"Kugel nach oben. Einmal um den Kopf, dann tiefe Kniebeuge.",cam:[.8,.12],f:SH2},
 {id:"br",n:"Ballistic Row",s:1.5,r:[14,10],cue:"Vorgebeugt bleiben, oben in der Luft die Hand wechseln. Erst leicht üben",go:"Vorbeugen. Mit einer Hand hochziehen, oben die Hand wechseln.",cam:[.9,.14],f:BR},
 {id:"wc",n:"Woodchops im Wechsel",s:2.8,r:[8,6],cue:"Von der Hüfte schräg über die andere Schulter, Rumpf dreht mit",go:"Von der Hüfte schräg über die andere Schulter. Seiten im Wechsel.",cam:[1.0,.12],f:WC},
 {id:"swing",n:"Swing",s:1.9,r:[10,8],cue:"Hüfte nach vorne schnappen, Arme bleiben locker",go:"Hüfte nach hinten und explosiv nach vorne. Bis Schulterhöhe.",cam:[.4,.12],f:u=>mix3(swA,swM,swB,S(u))},
 {id:"fp",n:"Bodendrücken in der Brücke",s:1.8,r:[11,8],cue:"Po bleibt oben, Kugel fest zwischen den Händen, gerade hochdrücken",go:"Auf den Rücken, Po hoch. Kettlebell über der Brust hochdrücken.",cam:[.5,.2],f:FP}];
// ---------- Einarmige Übungen (25.12.2026) ----------
// pn = Richtung der Handfläche, rk = Kugel liegt am Unterarm (0 hängt), st = Arm gestreckt, hs = Seite der Kugel, fl = freie Hand flach am Boden
const sideOf=(u,n,d)=>u<(n||d)/2?-1:1,lr=(z,a,b)=>z<0?[a,b]:[b,a],down=[0,-1,0];
const one=(z,pv,ln,hold,free,o)=>P(pv,ln,lr(z,hold,free),hold,down,Object.assign({hs:z,pn:[0,0,-z],rk:0,st:0,fl:0,f:FS},o,{el:lr(z,o.eh||[-.7,.3,.3],o.ef||[-.5,-.4,.6])}));
// Einarm-Rudern: Schrittstellung, freie Hand stützt auf dem vorderen Oberschenkel
const OR=(u,n)=>{const z=sideOf(u,n,12),e=S(u),f=lr(z,[-.42,.06,.17*z],[.24,.06,-.13*z]),q=k=>{const pv=[-.2,.735],ln=.98,b=one(z,pv,ln,mix([.21,.45,.2*z],[-.07,.8,.21*z],k),[.12,.62,-.14*z],{f,tw:-.1*z*k,st:1-k,eh:mix([-.4,.1,.3],[-.75,.75,.15],k),ef:[-.2,-.3,.9],kh:[1,.1,.15]}),J=solve(b),i=z<0?1:0,H=J["p"+i],K=J["k"+i],d=nrm(sub(K,H)),no=nrm([-d[1],d[0],0]);
    b.h[i]=add(add(H,sub(K,H),.78),no,no[1]>0?.085:-.085);return b};return q(e)};
// High Pull: aus der Sumo-Hocke bis vor die Brust, Ellbogen führen
const HP=u=>{const F=[[0,.06,-.34],[0,.06,.34]],q=(pv,ln,p,el)=>P(pv,ln,grip([p[0],p[1],0],.05),[p[0],p[1],0],down,{f:F,el:[el],kh:[.8,.1,.7]});
  return bspK([q([-.17,.53],.55,[.13,.4],[-.3,.1,1]),q([-.13,.62],.45,[.15,.5],[-.3,.1,1]),q([-.01,.875],.05,[.2,.87],[-.1,.3,1]),q([0,.89],0,[.2,1.24],[.05,.75,1])],S(u))};
// Einarm-Drücken: Kugel liegt außen am Unterarm, Hand dreht beim Drücken nach vorne
const OP1=(u,n)=>{const z=sideOf(u,n,12),q=(p,pn,eh)=>one(z,[0,.905],0,[p[0],p[1],p[2]*z],[.06,.93,-.36*z],{pn:[pn[0],0,pn[1]*z],rk:1,eh,ef:[-.6,-.2,.6]});
  return bspK([q([.15,1.4,.2],[.35,-1],[.3,-1,.25]),q([.15,1.46,.21],[.5,-.9],[.3,-1,.35]),q([.12,1.72,.27],[.9,-.45],[.25,-.6,.9]),q([.03,1.965,.2],[1,-.1],[.2,-.3,1])],S(u))};
// Einbeiniges Kreuzheben: Kugel auf der Seite des freien Beins
const SD=(u,n)=>{const z=sideOf(u,n,12),e=S(u),q=(pv,ln,h,ph,t,fa)=>{const L=.872,nk=[pv[0]+TO*Math.sin(ln),pv[1]+TO*Math.cos(ln)],bk=[pv[0]-L*Math.sin(ph),pv[1]-L*Math.cos(ph),.1*z];
    return one(z,[pv[0],pv[1],-.05*z],ln,h,[nk[0]+fa[0],nk[1]+fa[1],-(.19+fa[2])*z],{st:1,f:lr(z,bk,[0,.06,-.07*z]),toe:lr(z,t,[.15,-.045,-.02*z]),kh:lr(z,[.6,-.6,.05],[1,.1,.1]),eh:[-.6,.1,.2],ef:[-.5,.3,.6]})};
  return bspK([q([0,.915],.02,[.05,.86,.27*z],.09,[.11,-.1,.02*z],[.03,-.52,.17]),q([-.04,.9],.4,[.2,.76,.25*z],.5,[.05,-.14,.01*z],[-.02,-.46,.28]),q([-.12,.845],1.0,[.32,.55,.2*z],1.08,[-.04,-.145,0],[-.12,-.34,.41]),q([-.14,.825],1.33,[.36,.375,.17*z],1.4,[-.09,-.12,0],[-.2,-.26,.44])],e)};
// Koffer-Marsch: Kugel in einer Hand, Knie im Wechsel hoch, Oberkörper bleibt gerade
const KM=(u,n)=>{const z=sideOf(u,n,12),x=u%1,L=x<.5?S(x*2):0,R=x<.5?0:S(x*2-1),ft=(k,s)=>[mix(0,.34,k),mix(.06,.42,k),s*.11],w=.035*(R-L);
  return one(z,[0,.915,-w],.01,[.03+.02*L,.85,.3*z],[.04+.12*(z<0?L-R:R-L),.9,-.33*z],{st:1,f:[ft(L,-1),ft(R,1)],toe:[[.15,-.045-.02*L,-.03],[.15,-.045-.02*R,.03]],kh:[1,.35,.05],ef:[-.8,0,.3]})};
// Halber Turkish Get-up: liegen, auf den Ellbogen, auf die Hand – Kugel bleibt über der Schulter
const GU=(u,n)=>{const z=-sideOf(u,n,6),x=u%1,HF=[-.27,.03,-.4*z],q=(ln,tw,ef,pv)=>{const b=one(z,[pv||0,.11],ln,[0,1,0],HF,{tw:tw*-z,pn:[1,0,0],rk:1,st:1,fl:1,f:lr(z,[.45,.06,.2*z],[.83,.075,-.3*z]),toe:lr(z,[.15,-.045,.03*z],[.05,.14,-.05*z]),kh:[0,1,.1],eh:[.3,0,1],ef}),J=solve(b),s=J["s"+(z<0?0:1)],h=[s[0],s[1]+.565,s[2]];b.h[z<0?0:1]=h;b.kb=h;return b};
  const A=q(-1.5,0,[-.2,0,1]),B=q(-.98,.72,[-1,-.6,-.2]),C=q(-.34,.3,[-.9,.2,.3]);
  if(x<.07)return A;if(x<.33)return path([A,B],ez((x-.07)/.26));if(x<.37)return B;if(x<.54)return path([B,C],ez((x-.37)/.17));if(x<.62)return C;if(x<.76)return path([C,B],ez((x-.62)/.14));return path([B,A],ez((x-.76)/.24))};
const E9=[
 {id:"or",n:"Einarm-Rudern",s:2.2,r:[16,10],half:1,cue:"Freie Hand auf dem Oberschenkel, Rücken gerade, Ellbogen eng nach hinten ziehen",go:"Schrittstellung, freie Hand auf den Oberschenkel. Kugel zur Hüfte ziehen.",cam:[.9,.14],f:OR},
 {id:"hp",n:"High Pull",s:2.2,r:[10,6],cue:"Beine drücken, dann ziehen. Ellbogen führen und bleiben höchstens auf Schulterhöhe",go:"Füße breit. Aus den Beinen hoch und die Kugel bis vor die Brust ziehen.",cam:[.7,.12],f:HP},
 {id:"op1",n:"Einarm-Drücken",s:2.6,r:[12,8],half:1,cue:"Bauch und Po fest, nicht zur Seite lehnen, Handgelenk gerade",go:"Kugel an die Schulter. Gerade nach oben drücken, langsam zurück.",cam:[.7,.1],f:OP1},
 {id:"sd",n:"Einbeiniges Kreuzheben",s:3,r:[12,8],half:1,cue:"Standbein leicht gebeugt, Hüfte gerade, freies Bein und Rücken bilden eine Linie",go:"Auf ein Bein. Hüfte beugen, freies Bein geht nach hinten hoch.",cam:[1.0,.12],f:SD},
 {id:"km",n:"Koffer-Marsch",s:3,r:[12,8],half:1,cue:"Kugel in einer Hand, Oberkörper kippt nicht. Knie langsam im Wechsel hoch",go:"Kugel in eine Hand. Auf der Stelle marschieren, Oberkörper bleibt gerade.",cam:[.55,.1],f:KM},
 {id:"gu",n:"Halber Get-up",s:5.4,r:[6,4],half:1,cue:"Blick zur Kugel, Arm bleibt senkrecht. Erst auf den Ellbogen, dann auf die Hand. Leicht anfangen",go:"Auf den Rücken, Kugel über die Schulter. Auf den Ellbogen, auf die Hand, langsam zurück.",cam:[.75,.24],f:GU}];
// Woche 1 und 2 (25.12.2026): je 5 einfache Übungen – Hüfte, Beine, Ziehen, Drücken, Rumpf
const ALL={};[E1,E2,E3,E4,E5,E6,E7,E8,E9].forEach(L=>L.forEach(e=>{if(!ALL[e.id])ALL[e.id]=e}));
const mk=L=>L.map(([id,a,b])=>Object.assign({},ALL[id],{r:[a,b]}));
const S1=mk([["swing",10,8],["gob",10,8],["or",16,10],["push",8,6],["km",12,8]]),
 S2=mk([["lunge",10,6],["row",10,8],["curl",10,8],["fp",10,8],["world",20,10]]),
 S3=mk([["swing",12,8],["gob",12,8],["row",12,8],["crush",8,6],["tw",20,12]]),
 S4=mk([["swing",15,10],["lunge",12,8],["or",16,12],["op1",12,8],["km",12,8]]),
 S5=mk([["clean",8,6],["gob",12,8],["hp",10,8],["push",10,6],["kh",12,8]]),
 S6=mk([["sd",12,8],["sh",8,6],["row",12,8],["fp",12,8],["lr",20,12]]);
const W=[{id:"w1",n:"Ganzkörper",t:"Ganzkörper",d:"ohne Absetzen",rest:[120,150],ex:E1,amrap:1200,lvl:1},{id:"w2",n:"Kombi",t:"Kombi-Workout",d:"am Stück",rest:[120,150],ex:E2,amrap:1200,lvl:3},{id:"w3",n:"Bauch",t:"Bauch-Workout",d:"am Stück",rest:[75,90],ex:E3,amrap:1200,lvl:1},{id:"w4",n:"Power-Mix",t:"Power-Mix",d:"leichte Kombis",rest:[60,60],ex:E4,amrap:1200,lvl:2},{id:"w5",n:"Basics",t:"Basics",d:"einfache Einzelübungen",rest:[60,60],ex:E5,amrap:1200,lvl:1},{id:"w6",n:"Dreh-Mix",t:"Dreh-Mix",d:"viel Rumpf und Rotation",rest:[60,60],ex:E6,amrap:1200,lvl:2},{id:"w7",n:"Atlas",t:"Atlas",d:"9 Übungen, je 5, Griff bleibt dran",rest:[120,150],ex:E7,amrap:1200,lvl:2},{id:"w8",n:"Tabata",t:"Tabata",d:"20 Sekunden Arbeit, 10 Sekunden Pause",rest:[10,10],ex:E8,tab:[20,10,6,4],lvl:3},{id:"s1",n:"Start 1",t:"Start 1",d:"5 einfache Übungen",rest:[60,60],ex:S1,amrap:1200,lvl:1},{id:"s2",n:"Start 2",t:"Start 2",d:"5 einfache Übungen",rest:[60,60],ex:S2,amrap:1200,lvl:1},{id:"s3",n:"Start 3",t:"Start 3",d:"5 einfache Übungen",rest:[60,60],ex:S3,amrap:1200,lvl:1},{id:"s4",n:"Start 4",t:"Start 4",d:"5 einfache Übungen",rest:[60,60],ex:S4,amrap:1200,lvl:1},{id:"s5",n:"Start 5",t:"Start 5",d:"5 einfache Übungen",rest:[60,60],ex:S5,amrap:1200,lvl:1},{id:"s6",n:"Start 6",t:"Start 6",d:"5 einfache Übungen",rest:[60,60],ex:S6,amrap:1200,lvl:1}];
let cw=W[0];
const get=(i,easy)=>{const e=cw.ex[i];return easy&&e.alt?Object.assign({},e,e.alt):e};
// ---------- Kamera und Zeichnen ----------
const proj=(p,c)=>{const C=Math.cos(c[0]),D=Math.sin(c[0]),sx=p[0]*C-p[2]*D,d=p[0]*D+p[2]*C,cp=Math.cos(c[1]),sp=Math.sin(c[1]);return [sx,-(p[1]*cp-d*sp),d*cp+p[1]*sp]};
const fits=new Map();
function fit(E,n){const k=E.n+n;if(fits.has(k))return fits.get(k);let a=9,b=-9,c=9,d=-9;const N=48,cyc=E.cyc||2;
  for(let i=0;i<N;i++){const J=solve(E.f(i/N*cyc,n)),ps=["hd","h0","h1","e0","e1","k0","k1","t0","t1","f0_","f1_"].map(q=>J[q]).concat([J.kb,add(J.kb,J.kd,.3)]);ps.forEach(p=>{const q=proj(p,E.cam);a=Math.min(a,q[0]-.13);b=Math.max(b,q[0]+.13);c=Math.min(c,q[1]-.12);d=Math.max(d,q[1]+.06)})}
  const r={x:(a+b)/2,y:(c+d)/2,w:Math.max(b-a,1.2),h:Math.max(d-c,1.75),cam:E.cam};fits.set(k,r);return r}
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16);return "rgb("+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*k)))).join()+")"};
const SKIN="#dfa27a",RED="#e0263a",HAIR="#4b3527",SHOE="#cfd5dd";
// Rumpf als runde Form: [Höhe über dem Becken, halbe Breite, halbe Tiefe, Versatz nach vorne]
const R_SK=[[.06,.126,.1,0],[.14,.119,.095,0],[.22,.124,.1,.003],[.3,.148,.112,.009],[.37,.174,.126,.014],[.43,.19,.119,.008],[.475,.176,.098,0],[.505,.118,.076,-.004],[.535,.06,.056,0]];
const R_SH=[[-.12,.045,.045,0],[-.105,.1,.085,0],[-.06,.143,.117,0],[0,.154,.125,0],[.05,.147,.117,0],[.1,.13,.104,0]];
const crv=(T,h)=>{let i=0;while(i<T.length-2&&h>T[i+1][0])i++;const a=T[Math.max(0,i-1)],b=T[i],c=T[i+1],d=T[Math.min(T.length-1,i+2)],t=Math.max(0,Math.min(1,(h-b[0])/(c[0]-b[0])));return [1,2,3].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t))};
const prof=(p,t)=>{const x=t*(p.length-1),i=Math.min(p.length-2,Math.floor(x)),u=x-i,s=u*u*(3-2*u);return p[i]+(p[i+1]-p[i])*s};
// Muskellinien auf dem Oberkörper: [Höhe, Winkel von vorne] je Punkt
const LN=[[.5,[[.11,0],[.2,0],[.3,0],[.345,0]]],[.42,[[.37,0],[.41,0],[.45,0]]]];
[-1,1].forEach(z=>{LN.push([.42,[[.175,.05*z],[.171,.22*z],[.178,.4*z]]],[.46,[[.235,.05*z],[.23,.22*z],[.238,.42*z]]],[.42,[[.295,.05*z],[.291,.22*z],[.302,.42*z]]],
  [.4,[[.12,.42*z],[.18,.5*z],[.25,.53*z],[.315,.5*z]]],[.62,[[.362,.06*z],[.345,.3*z],[.343,.6*z],[.36,.85*z],[.395,1.02*z]]],[.3,[[.485,.12*z],[.478,.5*z],[.486,.95*z]]],
  [.26,[[.26,.85*z],[.285,1.1*z]]],[.26,[[.3,.82*z],[.325,1.08*z]]],[.34,[[.44,2.45*z],[.39,2.35*z],[.345,2.6*z]]],[.26,[[.12,2.75*z],[.2,2.8*z],[.28,2.6*z]]])});
LN.push([.42,[[.1,3.1416],[.2,3.1416],[.32,3.1416],[.45,3.1416]]]);
function paint(cv,J,F){const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),W=r.width,H=r.height;if(!W||!H)return;
  if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  const g=cv.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
  const u=W/200,K=F.fix?F.K*u:Math.min(W/F.w,H/F.h)*.97,p=F.fix?q=>{const a=proj(q,F.cam);return [F.cx*u+a[0]*K,F.cy*u+a[1]*K,a[2]]}:q=>{const a=proj(q,F.cam);return [W/2+(a[0]-F.x)*K,H/2+(a[1]-F.y)*K,a[2]]},SM=W<300,TS=J.ts||1;
  const cC=Math.cos(F.cam[0]),cD=Math.sin(F.cam[0]),cp=Math.cos(F.cam[1]),sp=Math.sin(F.cam[1]),VW=[cD*cp,sp,cC*cp],RT=[cC,0,-cD],UPV=[-cD*sp,cp,-cC*sp];
  const LT=add(add(RT.map(v=>v*-.42),UPV,.62),VW,.66),lit=n=>.72+.42*Math.max(0,dot(n,LT))+.05*dot(n,UPV);
  // Boden
  const fl=(x,z,rx,rz,col)=>{g.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.2832,q=p([x+rx*Math.cos(a),0,z+rz*Math.sin(a)]);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.fillStyle=col;g.fill()};
  const mx=(J.f0_[0]+J.f1_[0]+J.nk[0])/3;fl(mx,0,.95,.75,"#1b2027");fl((J.pv[0]+J.nk[0])/2,0,.36+Math.abs(J.nk[0]-J.pv[0])*.5,.3,"#0c0f1399");if(J.kb)fl(J.kb[0]+J.kd[0]*.19,J.kb[2]+J.kd[2]*.19,.13,.13,"#0c0f1399");
  const L=[];
  // Gliedmaße mit Muskelprofil: pr = Radien von A nach B
  const tube=(A,B,pr,col,bias=0,hem)=>{const a=p(A),b=p(B);L.push([(a[2]+b[2])/2+bias,()=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),r0=pr[0]*K,r1=pr[pr.length-1]*K,ux=l>.01?dx/l:1,uy=l>.01?dy/l:0,nx=-uy,ny=ux,an=Math.atan2(uy,ux),s=nx*-.5+ny*-.8>0?1:-1,m=Math.max(...pr)*K,cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2;
    const G=g.createLinearGradient(cx+nx*m*s,cy+ny*m*s,cx-nx*m*s,cy-ny*m*s);G.addColorStop(0,shade(col,1.06));G.addColorStop(.3,shade(col,1.12));G.addColorStop(.62,shade(col,.93));G.addColorStop(1,shade(col,.6));g.fillStyle=G;
    g.beginPath();const n=12;if(l>Math.abs(r0-r1)+1){for(let i=0;i<=n;i++){const t=i/n,R=prof(pr,t)*K;g.lineTo(a[0]+dx*t+nx*R,a[1]+dy*t+ny*R)}g.arc(b[0],b[1],r1,an+1.5708,an-1.5708,true);for(let i=n;i>=0;i--){const t=i/n,R=prof(pr,t)*K;g.lineTo(a[0]+dx*t-nx*R,a[1]+dy*t-ny*R)}g.arc(a[0],a[1],r0,an-1.5708,an-4.7124,true)}
    else{const o=b[2]>a[2]?[[a,r0],[b,r1]]:[[b,r1],[a,r0]];o.forEach(([q,R])=>{g.moveTo(q[0]+R,q[1]);g.arc(q[0],q[1],R,0,7)})}g.fill();
    if(hem&&l>r1){g.strokeStyle="#ffffff66";g.lineWidth=.011*K;g.beginPath();g.moveTo(b[0]+nx*r1-ux*.004*K,b[1]+ny*r1-uy*.004*K);g.quadraticCurveTo(b[0]+ux*r1*.55,b[1]+uy*r1*.55,b[0]-nx*r1-ux*.004*K,b[1]-ny*r1-uy*.004*K);g.stroke()}}])};
  // Beine
  [0,1].forEach(i=>{const h=J["p"+i],k=J["k"+i],f=J["f"+i+"_"],t=J["t"+i];tube(k,f,[.054,.063,.057,.042,.034],SKIN);tube(h,k,[.092,.096,.086,.068,.056],SKIN);const a=L.pop();tube(h,add(h,sub(k,h),.6),[.104,.11,.106,.103],RED,0,1);const b=L.pop();L.push([a[0],()=>{a[1]();b[1]()}]);
    const d=nrm(sub(t,f));tube(add(add(f,d,-.04),[0,-.018,0]),t,[.034,.041,.038,.028],SHOE,.004)});
  // Rumpf
  const ax=h=>{const t=Math.max(0,Math.min(1,(h-.02)/.4));return [nrm(mix(J.f0,J.fw,t)),nrm(mix(J.sd0,J.sd,t))]},up=nrm(J.up);
  const surf=(T,h,a,o=1)=>{const [f,s]=ax(h),[w,d,of0]=crv(T,h),c=Math.cos(a),q=Math.sin(a),bu=Math.max(0,Math.min(1,h/.5)),off=of0+(J.bend||0)*4*bu*(1-bu);return {p:add(add(add(J.pv,up,h*TS),f,off+d*c*o),s,w*q*o),n:nrm(add(f.map(v=>v*c/d),s,q/w))}};
  const loft=(T,h0,h1,nr,col,zb)=>{const N=SM?18:32;nr=SM?Math.ceil(nr/2):nr;L.push([p(add(J.pv,up,(h0+h1)/2*TS))[2]+zb,()=>{const rows=[];for(let i=0;i<=nr;i++){const h=h0+(h1-h0)*i/nr,row=[];for(let k=0;k<=N;k++){const q=surf(T,h,k/N*6.2832);row.push([p(q.p),q.n])}rows.push(row)}
      g.lineWidth=1.3;const od=dot(up,VW)>0;for(let m=0;m<nr;m++){const i=od?m:nr-1-m,A=rows[i],B=rows[i+1];for(let k=0;k<N;k++){const n=add(A[k][1],A[k+1][1]);if(dot(n,VW)<-.1)continue;const c=shade(col,Math.round(lit(nrm(n))*120)/120),a=A[k][0],b=A[k+1][0],d=B[k+1][0],e=B[k][0];
        g.fillStyle=g.strokeStyle=c;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(d[0],d[1]);g.lineTo(e[0],e[1]);g.closePath();g.fill();g.stroke()}}}])};
  const bh=dot(up,VW);
  loft(R_SK,.07,.53,20,SKIN,0);const tk=L.pop();loft(R_SH,-.12,.1,9,RED,0);const ho=L.pop();
  const line=(T,pts,al,w,col)=>{g.lineCap="round";const S=[];for(let i=0;i<pts.length-1;i++)for(let k=0;k<5;k++)S.push(mix(pts[i],pts[i+1],k/5));S.push(pts[pts.length-1]);for(let i=0;i<S.length-1;i++){const q=surf(T,S[i][0],S[i][1]),e=surf(T,S[i+1][0],S[i+1][1]),v=dot(q.n,VW);if(v<.08)continue;const a=p(q.p),b=p(e.p);g.strokeStyle="rgba("+col+","+(al*Math.min(1,v*1.6)).toFixed(2)+")";g.lineWidth=w*K;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}};
  const skin=()=>{tk[1]();LN.forEach(([al,q])=>line(R_SK,q,al,.0095,"120,66,38"));const nb=surf(R_SK,.152,0);if(dot(nb.n,VW)>.15){const a=p(nb.p);g.fillStyle="rgba(105,55,32,.65)";g.beginPath();g.arc(a[0],a[1],.0075*K,0,7);g.fill()}
    [-1,1].forEach(z=>{const q=surf(R_SK,.385,.52*z);if(dot(q.n,VW)>.15){const a=p(q.p);g.fillStyle="rgba(150,80,58,.7)";g.beginPath();g.arc(a[0],a[1],.01*K,0,7);g.fill()}})};
  const hose=()=>{ho[1]();const R=[];for(let k=0;k<=24;k++)R.push([.092,-3.1416+k/24*6.2832]);line(R_SH,R,.5,.014,"255,255,255")};
  L.push([p(add(J.pv,up,.3*TS))[2],skin],[p(add(J.pv,up,bh>0?.02:-.02))[2],hose]);
  // Hose liegt immer über der Haut des Bauchs, wenn man von vorne oder unten schaut
  {const a=L[L.length-2],b=L[L.length-1];if(Math.abs(a[0]-b[0])<.16){L.length-=2;const d=(a[0]+b[0])/2;L.push([d-.05,()=>{bh>.75?(hose(),skin()):(skin(),hose())}])}}
  // Hals und Arme
  tube(add(J.nk,up,-.03),add(J.nk,sub(J.hd,J.nk),.62),[.058,.05,.047],SKIN,-.004);
  [0,1].forEach(i=>{const s=add(J["s"+i],up,-.035),e=J["e"+i],h=J["h"+i];tube(s,add(s,sub(e,s),.3),[.067,.068,.055],SKIN,.022);tube(s,e,[.058,.057,.056,.045,.04],SKIN,.012);tube(e,h,[.041,.048,.042,.033,.028],SKIN,.014);tube(h,add(h,J['hv'+i]||nrm(sub(h,e)),.085),[.027,.04,.043,.038,.026],SKIN,.05)});
  // Kopf
  {const tl=Math.min(.7,Math.hypot(up[0],up[2])*.75),hf=J.hf?nrm(add(J.hf,up,-dot(J.hf,up)*.5)):nrm(add(J.fw,up,tl)),hu=nrm(add(up,hf,-dot(up,hf))),hs=nrm(J.sd),O=J.hd,at=(f,u,s,k=1)=>add(add(add(O,hf,f*.093*k),hu,u*.112*k),hs,s*.079*k),vis=(f,u,s)=>dot(nrm(add(add(hf.map(v=>v*f),hu,u),hs,s)),VW);
   L.push([p(O)[2]+.012,()=>{const N=SM?14:22,M=SM?9:15;g.lineWidth=1.3;const P=[];for(let i=0;i<=M;i++){const a=i/M*Math.PI,row=[];for(let k=0;k<=N;k++){const b=k/N*6.2832;const u=Math.cos(a),c=Math.sin(a),f=c*Math.cos(b),s=c*Math.sin(b),jw=u<0?1+u*.2:1;row.push([p(at(f*(u<0?1+u*.1:1),u,s*jw)),f,u,s])}P.push(row)}
     const ear=z=>{const v=vis(.0,0,z);if(v<-.25)return;const a=p(at(-.05,-.08,z*1.02));g.fillStyle=shade(SKIN,.86);g.beginPath();g.arc(a[0],a[1],.021*K,0,7);g.fill()};
     [-1,1].forEach(z=>vis(0,0,z)<.1&&ear(z));
     for(let i=0;i<M;i++)for(let k=0;k<N;k++){const A=P[i][k],B=P[i][k+1],C=P[i+1][k+1],D=P[i+1][k],f=(A[1]+C[1])/2,u=(A[2]+C[2])/2,s=(A[3]+C[3])/2,n=nrm(add(add(hf.map(v=>v*f),hu,u),hs,s));if(dot(n,VW)<-.08)continue;
       const hair=u>.5+.1*f||(f<.3&&u>.02)||(f<-.15&&u>-.48),c=shade(hair?HAIR:SKIN,Math.round((hair?lit(n)*1.1:lit(n))*120)/120);g.fillStyle=g.strokeStyle=c;g.beginPath();g.moveTo(A[0][0],A[0][1]);g.lineTo(B[0][0],B[0][1]);g.lineTo(C[0][0],C[0][1]);g.lineTo(D[0][0],D[0][1]);g.closePath();g.fill();g.stroke()}
     [-1,1].forEach(z=>vis(0,0,z)>=.1&&ear(z));
     const dotm=(f,u,s,r,col)=>{if(vis(f,u,s)<.12)return;const a=p(at(f,u,s));g.fillStyle=col;g.beginPath();g.arc(a[0],a[1],r*K,0,7);g.fill()},ln=(q,w,col)=>{if(vis(...q[1])<.15)return;g.strokeStyle=col;g.lineWidth=w*K;g.lineCap="round";g.beginPath();q.forEach((x,i)=>{const a=p(at(...x));i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1])});g.stroke()};
     [-1,1].forEach(z=>{dotm(.9,.06,.4*z,.0105,"#2b1c14");ln([[.93,.2,.2*z],[.88,.25,.4*z],[.78,.2,.6*z]],.011,HAIR)});
     ln([[.98,.06,0],[1.17,-.14,0],[1.0,-.2,0]],.016,shade(SKIN,.84));ln([[.87,-.46,-.2],[.93,-.48,0],[.87,-.46,.2]],.01,"#9c5a45")}])}
  // Wand: Fläche hinter der Figur
  if(J.wl)L.push([-1e3,()=>{g.fillStyle="#3a3630";g.strokeStyle="#6b6355";g.lineWidth=.012*K;g.beginPath();J.wl.forEach((A,i)=>{const a=p(A);i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1])});g.closePath();g.fill();g.stroke()}]);
  if(J.lines)J.lines.forEach(([A,B])=>{const a=p(A),b=p(B);L.push([(a[2]+b[2])/2,()=>{g.strokeStyle="#ffb020";g.lineWidth=.022*K;g.lineCap="round";g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}])});
  // Kettlebell
  if(J.kb){const b=add(J.kb,J.kd,.19),a=p(b),sd=nrm(add(J.sd,J.kd,-dot(J.sd,J.kd)));const q=(u,v)=>p(add(add(J.kb,J.kd,u),sd,v)),pts=[q(.13,-.07),q(.02,-.082),q(-.012,-.045),q(-.012,.045),q(.02,.082),q(.13,.07)];
   L.push([a[2],()=>{const R=.118*K,G=g.createRadialGradient(a[0]-R*.35,a[1]-R*.4,R*.1,a[0],a[1],R);G.addColorStop(0,"#ffd09a");G.addColorStop(.4,"#ff9f43");G.addColorStop(1,"#b85f10");g.fillStyle=G;g.beginPath();g.arc(a[0],a[1],R,0,7);g.fill()}]);
   L.push([p(J.kb)[2]+.015,()=>{g.strokeStyle="#d97a20";g.lineWidth=.036*K;g.lineJoin=g.lineCap="round";g.beginPath();pts.forEach((t,i)=>i?g.lineTo(t[0],t[1]):g.moveTo(t[0],t[1]));g.stroke()}])}
  L.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]())}
const lerpFit=(a,b,t)=>mix(a,b,t);
window.KBF={paintJ:paint,proj,W,get EX(){return cw.ex},use(i){cw=W[i]},get cur(){return cw},get,solve,
  draw(cv,E,t,n){paint(cv,solve(E.f(t,n)),fit(E,n))},
  // Übergang zur nächsten Übung, k 0..1
  blend(cv,A,ta,na,B,nb,k){k=k*k*(3-2*k);paint(cv,mix(solve(A.f(ta,na)),solve(B.f(0,nb)),k),lerpFit(fit(A,na),fit(B,nb),k))}};
})();
