// Neue Figur (Mann in roter Hose) für alle bestehenden Übungen – 17.12.2026, erst nur im Konto von Max.
// Übersetzt die alten Strichfiguren (POSE = Seitenansicht in 2D, ub3d = 3D) in Gelenke und zeichnet sie mit kbflow.js.
(function(){
if(!window.KBF||typeof skDraw!=="function")return;
const WER=["machermax"],on=()=>{try{return !!state.name&&WER.includes(String(state.name).trim().toLowerCase())}catch(e){return false}};
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>add(a,b,-1),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.sqrt(dot(a,a)),nrm=a=>{const l=len(a)||1;return a.map(v=>v/l)},
  crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const SW=.19,HW=.1,PX=51;
// Gelenke aus Knochenpunkten; o.face = Blickrichtung (optional)
function build(o){const up=nrm(sub(o.nk,o.pv));let sd=nrm(sub(o.sd,up.map(v=>v*dot(o.sd,up))));if(!isFinite(sd[0])||len(sd)<.5)sd=[0,0,1];let fw=crs(up,sd);
  if(o.face&&dot(fw,o.face)<0){sd=sd.map(v=>-v);fw=fw.map(v=>-v)}
  const J={pv:o.pv,nk:o.nk,up,fw,sd,f0:fw,sd0:sd,hd:o.hd,ts:Math.max(.85,len(sub(o.nk,o.pv))/.5),hf:o.face&&len(o.face)>.3?nrm(o.face):null};
  o.arms.forEach((a,i)=>{J["s"+i]=a[0];J["e"+i]=a[1];J["h"+i]=a[2]});
  const fh=nrm([fw[0],0,fw[2]]),uh=nrm([up[0],0,up[2]]);
  o.legs.forEach((g,i)=>{J["p"+i]=g[0];J["k"+i]=g[1];J["f"+i+"_"]=g[2];
    let t=g[3];if(!t){const d=nrm(sub(g[2],g[1]));const dir=Math.abs(d[1])>.6?(Math.hypot(fw[0],fw[2])>.3?fh:uh):nrm(add([0,1,0],d,.35));t=add(g[2],dir,.12);t[1]=Math.max(t[1],.005)}
    J["t"+i]=t});
  return J}
// ---------- alte 2D-Posen (Seitenansicht, Frontansicht) ----------
const CAM_S=[.5,.38],CAM_F=[-1.12,.22];
function skJ(P,p){const fr=!!P.fr,W=fr?(x,y)=>[0,(100-y)/PX,(x-100)/PX]:(x,y,z)=>[(x-100)/PX,(100-y)/PX,z||0];
  const t=p.t,n=t.length,nk=W(t[0],t[1]),pv=W(t[n-2],t[n-1]),hd=W(p.h[0],p.h[1]);
  const face=fr?[-1,0,0]:p.f&&(p.f[0]||p.f[1])?[p.f[0],-p.f[1],0]:null;
  const limb=(a,z,w)=>{const q=[];for(let i=0;i<a.length;i+=2)q.push(W(a[i],a[i+1]));
    if(fr){const s=q[1][2]-q[0][2]||z;q[0]=add(q[0],[0,0,Math.sign(s)*w])}else q.forEach(v=>v[2]=z*w);return q};
  const A=limb(p.a,1,SW),A2=limb(p.a2,-1,SW),G=limb(p.g,1,HW),G2=limb(p.g2,-1,HW);
  return build({nk,pv,hd,face,sd:fr?[0,0,1]:[0,0,1],arms:[A2,A],legs:[G2,G]})}
const aff=(cam,W)=>{const o=KBF.proj(W(0,0),cam),ax=KBF.proj(W(1,0),cam),ay=KBF.proj(W(0,1),cam),k=.98*PX;return 'matrix('+[(ax[0]-o[0])*k,(ax[1]-o[1])*k,(ay[0]-o[0])*k,(ay[1]-o[1])*k,100+o[0]*k,99+o[1]*k].map(v=>v.toFixed(4)).join(",")+')'};
const MS=aff(CAM_S,(x,y)=>[(x-100)/PX,(100-y)/PX,0]),MF=aff(CAM_F,(x,y)=>[0,(100-y)/PX,(x-100)/PX]);
// ---------- Liegende Drehung (alt von oben gezeichnet) – direkt in 3D ----------
function twistJ(P,p,m){let t=0;["g","g2"].forEach(k=>{const a=P.s[k],b=P.e[k];if(a&&b&&b[3]!==a[3])t=Math.max(t,(p[k][3]-a[3])/(b[3]-a[3]))});t=Math.max(0,Math.min(1,t));
  const z=m?-1:1,Z=v=>[v[0],v[1],v[2]*z],mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u),pth=(A,u)=>u<.5?mix(A[0],A[1],u*2):mix(A[1],A[2],u*2-1);
  const pv=[.25,.1,0],nk=[-.3,.1,0],ka=pth([[.69,.07,.1],[.5,.45,0],[.45,.12,-.3]],t),fa=pth([[1.12,.06,.1],[.85,.14,.05],[.7,.08,-.05]],t);
  return build({nk:Z(nk),pv:Z(pv),hd:Z([-.47,.12,0]),face:[0,1,0],sd:[0,0,z],arms:[[Z([-.3,.1,-.19]),Z([-.32,.05,-.48]),Z([-.34,.04,-.75])],[Z([-.3,.1,.19]),Z([-.32,.05,.48]),Z([-.34,.04,.75])]],
    legs:[[Z([.25,.1,-.1]),Z([.69,.06,-.1]),Z([1.12,.06,-.1])],[Z([.25,.1,.1]),Z(ka),Z(fa)]]})}
// ---------- 3D-Figuren aus ub3d ----------
const ik=(S,T,a,b,hint)=>{const v=sub(T,S),d=Math.max(.05,Math.min(len(v),a+b-.004)),u=nrm(v),x=(a*a+d*d-b*b)/(2*d),hh=Math.sqrt(Math.max(0,a*a-x*x));let p=nrm(sub(hint,u.map(w=>w*dot(hint,u))));if(!isFinite(p[0]))p=[0,1,0];return {e:add(add(S,u,x),p,hh),h:add(S,u,d)}};
// ub3d hat einen sehr langen Rumpf: auf menschliche Länge kürzen, Hände am Boden bleiben stehen
function shorten(q){const L=len(sub(q.nk,q.pv)),W=.62;if(L<=W+.02)return q;const dl=nrm(sub(q.nk,q.pv)).map(v=>v*(W-L)),o=Object.assign({},q);
  ["nk","hd","sL","sR"].forEach(k=>o[k]=add(q[k],dl));
  ["L","R"].forEach(s=>{const H=q["h"+s],E=q["e"+s],S0=q["s"+s],ua=len(sub(E,S0)),fa=len(sub(H,E));
    if(H[1]<.07){const r=ik(o["s"+s],H,ua,fa,sub(E,add(S0,sub(H,S0),.5)));o["e"+s]=r.e;o["h"+s]=r.h}else{o["e"+s]=add(E,dl);o["h"+s]=add(H,dl)}});
  return o}
function ubJ(k,ms){const r=window.ubPose(k,ms),q=shorten(r.p),s=.95,S=v=>v?[v[0]*s,v[1]*s,v[2]*s]:null;
  const J=build({nk:S(q.nk),pv:S(q.pv),hd:S(q.hd),sd:sub(S(q.sR),S(q.sL)),arms:[[S(q.sL),S(q.eL),S(q.hL)],[S(q.sR),S(q.eR),S(q.hR)]],legs:[[S(q.pL),S(q.kL),S(q.fL)],[S(q.pR),S(q.kR),S(q.fR)]]});
  return {J,F:{fix:1,cam:[r.c[0],r.c[1]],K:r.c[2]/s,cx:r.c[3],cy:r.c[4]}}}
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
const oldSk=skDraw;
skDraw=function(P,p,showD2){if(!on()||!P)return oldSk.apply(this,arguments);
  try{if(P.top){if((P===POSE.twist||P===POSE.twist_m)&&p)return reg({J:twistJ(P,p,P===POSE.twist_m),F:{fix:1,cam:CAM_S,K:1.3*PX,cx:76,cy:78}});return oldSk.apply(this,arguments)}
    const u=window.ubFor&&ubFor(P);if(u&&window.ubPose)return window.ubFrame(u,performance.now());
    const fr=!!P.fr,M=fr?MF:MS;return reg({J:skJ(P,p),F:{fix:1,cam:fr?CAM_F:CAM_S,K:.98*PX,cx:100,cy:99},props:P.d?'<g transform="'+M+'">'+P.d+'</g>':"",over:showD2&&P.d2?'<g fill="none" stroke-linecap="round" stroke-linejoin="round" transform="'+M+'">'+P.d2+'</g>':""})}
  catch(e){console.error(e);return oldSk.apply(this,arguments)}};
const oldUb=window.ubFrame;
if(oldUb)window.ubFrame=(k,ms)=>{if(!on()||!window.ubPose)return oldUb(k,ms);try{return reg(ubJ(k,ms||0))}catch(e){console.error(e);return oldUb(k,ms)}};
window.KBFIG={skJ,ubJ,on};
})();
