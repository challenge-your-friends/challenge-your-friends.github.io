// ---------- Skizzen schräg von vorne/hinten (6.12.2026) ----------
// Wandelt die vorhandenen Seitenansicht-Posen (2D) in eine 3D-Strichfigur um und zeigt sie schräg von oben.
// Linke Körperseite (a, g) liegt vorne, rechte (a2, g2) hinten; Requisiten (Wand, Stuhl, Handtuch) werden mit derselben Perspektive gezeichnet.
(function(){
const TH=.5,PH=.38,S=.98,CX=100,CY=99;           // Drehung um die Hochachse, Blick von oben, Maßstab, Mitte
const cT=Math.cos(TH),sT=Math.sin(TH),cP=Math.cos(PH),sP=Math.sin(PH);
const SHO=15,HIP=9;                                 // halbe Schulter-/Hüftbreite in Bildpunkten
// 3D-Punkt (X vor/zurück, Y hoch, Z seitlich) → Bildschirm
function P3(X,Y,Z){const x1=X*cT-Z*sT,z1=X*sT+Z*cT;return [CX+S*x1,CY-S*(Y*cP-z1*sP),z1*cP+Y*sP]}
const fromXY=(x,y,z)=>P3(x-100,100-y,z);
// Affine Matrix für alles, was in der Körperebene (Z=0) gezeichnet ist (Requisiten)
const M=(()=>{const o=fromXY(0,0,0),ax=fromXY(1,0,0),ay=fromXY(0,1,0);return [ax[0]-o[0],ax[1]-o[1],ay[0]-o[0],ay[1]-o[1],o[0],o[1]]})();
const MT='matrix('+M.map(v=>v.toFixed(4)).join(",")+')';
// Frontalansicht (fr): Bild-x ist die Breite des Körpers
const fromFr=(x,y,z)=>P3(z||0,100-y,-(x-100));
const F=v=>v.toFixed(1);
function seg(a,b,w,col,op){return '<line x1="'+F(a[0])+'" y1="'+F(a[1])+'" x2="'+F(b[0])+'" y2="'+F(b[1])+'" stroke="'+col+'" stroke-width="'+w+'"'+(op<1?' opacity="'+op.toFixed(2)+'"':'')+'/>'}
function floor(){const q=[[-95,-34],[95,-34],[95,34],[-95,34]].map(([x,z])=>P3(x,0,z));return '<polygon points="'+q.map(p=>F(p[0])+","+F(p[1])).join(" ")+'" fill="#ffffff0d" stroke="none"/>'}
function draw3(p,P,showD2){
  if(P.top||(P.fr&&!P.seq))return null;                         // Draufsicht und Frontalansicht bleiben wie sie sind (dort sieht man schon alles)
  const fr=false,L=fromXY;
  const t=p.t,n=t.length,neck=[t[0],t[1]],pel=[t[n-2],t[n-1]];
  const items=[];
  // Rumpf: Nacken → Becken, Schultern und Hüfte als Querlinien
  const sL=fr?L(p.a[0],p.a[1],0):L(neck[0],neck[1],SHO),sR=fr?L(p.a2[0],p.a2[1],0):L(neck[0],neck[1],-SHO);
  const hL=fr?L(p.g[0],p.g[1],0):L(pel[0],pel[1],HIP),hR=fr?L(p.g2[0],p.g2[1],0):L(pel[0],pel[1],-HIP);
  const nk=L(neck[0],neck[1],0),pv=L(pel[0],pel[1],0);
  items.push({a:sL,b:sR,w:5,s:""},{a:hL,b:hR,w:5,s:""});
  if(n>4){const m=L(t[2],t[3],0);items.push({a:nk,b:m,w:9,s:""},{a:m,b:pv,w:9,s:""})}else items.push({a:nk,b:pv,w:9,s:""});
  const limb=(arr,z,root,side,w)=>{let prev=root;for(let i=2;i<arr.length;i+=2){const q=L(arr[i],arr[i+1],fr?0:z);items.push({a:prev,b:q,w,s:side});prev=q}};
  limb(p.a,SHO,sL,"L",6);limb(p.a2,-SHO,sR,"R",5.5);limb(p.g,HIP,hL,"L",6.5);limb(p.g2,-HIP,hR,"R",6);
  const zs=items.map(i=>(i.a[2]+i.b[2])/2),zmin=Math.min(...zs),zmax=Math.max(...zs);
  items.forEach((i,k)=>i.z=zs[k]);items.sort((x,y)=>x.z-y.z);   // hinten zuerst (kleines z = weiter weg)
  let h=floor();
  if(P.d)h+=fr?P.d:'<g transform="'+MT+'">'+P.d+'</g>';
  items.forEach(i=>{const near=(i.z-zmin)/((zmax-zmin)||1);h+=seg(i.a,i.b,i.w,i.s==="R"?"var(--acc)":"currentColor",.55+.45*near)});
  const hd=L(p.h[0],p.h[1],0);h+='<circle cx="'+F(hd[0])+'" cy="'+F(hd[1])+'" r="8.5" fill="currentColor" stroke="none"/>';
  if(!fr&&p.f&&(p.f[0]||p.f[1])){const tip=L(p.h[0]+p.f[0]*11,p.h[1]+p.f[1]*11,0);h+='<circle cx="'+F(tip[0])+'" cy="'+F(tip[1])+'" r="2.6" fill="currentColor" stroke="none"/>'}
  if(showD2&&P.d2)h+=fr?P.d2:'<g transform="'+MT+'">'+P.d2+'</g>';
  return '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+h+'</g>'}
window.sk3d=draw3;
// Übungen, die es fürs Upper-Body-Workout schon handgebaut gibt, nehmen überall diese Figur (im Takt)
let UBP=null;const ubFor=P=>{if(typeof ubFrame!=="function"||typeof POSE==="undefined")return null;if(!UBP)UBP=new Map([[POSE.mc,"ubmc"],[POSE.taps,"ubst"],[POSE.plank,"ubpl"],[POSE.pj,"ubpj"],[POSE.pw,"ubpw"]].filter(x=>x[0]));return UBP.get(P)||null};
window.ubFor=ubFor;
if(typeof skDraw==="function"&&window.SK3D!==false){const old=skDraw;window.skDrawOld=old;
  skDraw=function(P,p,showD2){const u=ubFor(P);if(u)return ubFrame(u,performance.now());const r=draw3(p,P,showD2);return r===null?old(P,p,showD2):r}}
})();
