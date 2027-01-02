// Monats-Check und Liniengrafik (2.1.2027, Max): einmal im Monat Gewicht und Bauchumfang aktualisieren, Verlauf als Linie in „Meine Werte“.
// Alles freiwillig und privat (pv geht nie an andere). Kein Platz auf der Startseite: am letzten Tag des Monats kommt ein Pop-up (dazu eine Push um 19 Uhr),
// „Später“ fragt am 1. und 2. noch einmal, „Nein danke“ ist für den Monat erledigt.
(function(){
const MO=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const tag=k=>Math.round(parse(k)/864e5),kurz=k=>+k.slice(8)+"."+ +k.slice(5,7)+".",zahl=v=>String(Math.round(v*10)/10).replace(".",",");
// ---------- Datenreihen: [[Datum, Wert]] ----------
function reihe(m){const o=pvGet(),P={};
  if(m.p){const s=o[m.p+"0"];if(s!=null&&o.d0)P[o.d0]=s;(o.log||[]).forEach(e=>{if(e[m.p]!=null)P[e.d]=e[m.p]})}
  else{const r=(myRec()||{})[m.r]||{},T=myTst()||{},set=(d,v)=>{if(d&&+v>0)P[d]=Math.max(P[d]||0,+v)};set(r.fd,r.f);(r.h||[]).forEach(h=>set(h[0],h[1]));set(r.bd,r.b);
    // Liegestütze auf den Knien nicht mit normalen vermischen
    Object.keys(T).forEach(k=>{const t=T[k]||{};if(!(m.r==="pu"&&t.k))set(t.d,t[m.r])})}
  return Object.keys(P).sort().map(d=>[d,P[d]])}
const M=[{k:"w",p:"w",n:"⚖️ Gewicht",u:"kg"},{k:"b",p:"b",n:"📏 Bauch",u:"cm"},{k:"pu",r:"pu",n:"💪 Liegestütze",u:"Stück"},{k:"pl",r:"plank",n:"⏱ Plank",u:"s"},{k:"ws",r:"wallsit",n:"🧱 Wandsitzen",u:"s"}];
let sel="";
function linie(D,m){const W=340,H=180,L=38,R=14,T=22,B=26,z=m.k==="w"?pvGet().wz:null,vs=D.map(x=>x[1]).concat(z?[z]:[]);let lo=Math.min(...vs),hi=Math.max(...vs);const pad=Math.max((hi-lo)*.15,m.p?1:2);lo=Math.max(0,lo-pad);hi+=pad;
  const a=tag(D[0][0]),e=Math.max(tag(D[D.length-1][0]),a+1),X=d=>L+(tag(d)-a)/(e-a)*(W-L-R),Y=v=>T+(hi-v)/(hi-lo)*(H-T-B),pt=D.map(x=>X(x[0]).toFixed(1)+","+Y(x[1]).toFixed(1));
  const gi=[0,.5,1].map(f=>{const v=lo+(hi-lo)*f,y=Y(v).toFixed(1);return'<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y+'" y2="'+y+'" stroke="#2d333d"/><text x="'+(L-6)+'" y="'+(+y+4)+'" text-anchor="end" font-size="11" fill="var(--mut)">'+Math.round(v)+'</text>'}).join("");
  const l=D.length-1,lab=i=>{const x=X(D[i][0]),an=i===0?"start":i===l?"end":"middle";return'<text x="'+x.toFixed(1)+'" y="'+(Y(D[i][1])-10).toFixed(1)+'" text-anchor="'+an+'" font-size="14" font-weight="700" fill="var(--fg)">'+zahl(D[i][1])+'</text><text x="'+x.toFixed(1)+'" y="'+(H-7)+'" text-anchor="'+an+'" font-size="11" fill="var(--mut)">'+kurz(D[i][0])+'</text>'};
  return'<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Verlauf '+m.n.replace(/^\S+ /,"")+'" style="width:100%;display:block;margin-top:8px">'+gi
    +(z?'<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(z).toFixed(1)+'" y2="'+Y(z).toFixed(1)+'" stroke="var(--warn)" stroke-dasharray="5 5"/><text x="'+(L+4)+'" y="'+(Y(z)+14).toFixed(1)+'" font-size="11" fill="var(--warn)">Ziel '+zahl(z)+'</text>':'')
    +'<polyline points="'+pt.join(" ")+'" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>'+D.map(x=>'<circle cx="'+X(x[0]).toFixed(1)+'" cy="'+Y(x[1]).toFixed(1)+'" r="4.5" fill="var(--acc)" stroke="var(--card)" stroke-width="2"/>').join("")+lab(0)+(l?lab(l):"")+'</svg>'}
function grafik(){const v=$("pvSum");if(!v)return;let el=$("pvGraf");if(!el){el=document.createElement("div");el.id="pvGraf";el.className="card";v.after(el)}
  const A=M.map(m=>({m,D:reihe(m)})),da=A.filter(x=>x.D.length);if(!da.length){el.style.display="none";return}el.style.display="";
  const c=da.find(x=>x.m.k===sel)||da.find(x=>x.D.length>1)||da[0],D=c.D,u=" "+c.m.u,df=D[D.length-1][1]-D[0][1];
  el.innerHTML='<h3>📈 Dein Verlauf</h3><div style="display:flex;flex-wrap:wrap;gap:6px">'+da.map(x=>'<button class="chip'+(x===c?" on":"")+'" data-m="'+x.m.k+'" aria-pressed="'+(x===c)+'" style="margin:0;padding:8px 12px;font-size:14px">'+x.m.n+'</button>').join("")+'</div>'
    +(D.length>1?linie(D,c.m)+'<p class="note" style="margin:8px 0 0">Seit dem '+kurz(D[0][0])+': <b style="color:var(--fg)">'+(df>0?"+":df<0?"−":"±")+zahl(Math.abs(df))+u+'</b></p>':'<p class="note" style="margin:10px 0 0">Bisher ein Wert: <b style="color:var(--fg)">'+zahl(D[0][1])+u+'</b> vom '+kurz(D[0][0])+'. Ab dem zweiten siehst du hier deine Linie.</p>');
  el.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{sel=b.dataset.m;grafik()})}
if(typeof pvRender==="function"){const a=pvRender;pvRender=function(){const x=a.apply(this,arguments);try{grafik()}catch(e){console.error(e)}return x}}
// ---------- Pop-up am Monatsletzten ----------
function fenster(t){const y=+t.slice(0,4),m=+t.slice(5,7),d=+t.slice(8),last=new Date(y,m,0).getDate(),von=(Y,M)=>{const l=new Date(Y,M,0).getDate();return{m:M-1,y:Y,k:Y+"-"+String(M).padStart(2,"0"),a:Y+"-"+String(M).padStart(2,"0")+"-"+String(l-3).padStart(2,"0")}};
  return d===last?von(y,m):d<=2?(m===1?von(y-1,12):von(y,m-1)):null}
const werteDa=f=>{const o=pvGet();return(o.log||[]).some(e=>e.d>=f.a)||!!(o.d0&&o.d0>=f.a)};
const testOffen=f=>{try{const p=tstPhase();return p===f.k&&!tstDone((myTst()||{})[p])}catch(e){return false}};
const merk=v=>{const w=ls("moCh",null);if(v===undefined)return w&&w.n===state.name?w.w:{};lsSet("moCh",{n:state.name,w:v})};
let offen=false;
function popup(auto){if(!state.name||!token||typeof JAN==="function"&&ls("jRegeln",0)===0&&JAN())return;const t=todayK(),f=fenster(t);if(!f)return;const w=merk()[f.k];
  if(auto&&(w==="nein"||w===t))return;const wd=werteDa(f),to=testOffen(f),war=!!(myTst()||{})[f.k];if(wd&&!to){offen=false;return}
  let el=$("moP");if(!el){el=document.createElement("div");el.id="moP";document.body.appendChild(el)}
  el.style.cssText="position:fixed;inset:0;z-index:20;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px";
  const B=(id,txt,cls,x)=>'<button '+id+' class="'+cls+'" style="width:100%;margin:10px 0 0;'+(x||"")+'">'+txt+'</button>';
  el.innerHTML='<div class="card" role="dialog" aria-modal="true" style="max-width:360px;width:100%;margin:0;text-align:center"><b style="font-size:20px">📈 Monats-Check '+MO[f.m]+'</b><p style="margin:10px 0 4px;font-size:16px;line-height:1.45">'+(wd?"Werte sind drin 👍 Jetzt noch der Abschlusstest?":"Möchtest du deine Werte für "+MO[f.m]+" aktualisieren? Dann siehst du als Linie, wie du dich veränderst.")+'</p>'
    +(wd?'':B("data-w","⚖️ Werte eintragen · 1 Min","rrb"))+(to?B("data-t","📏 Abschlusstest"+(war?" weitermachen":"")+" · 8 Min",wd?"rrb":"rrb sec"):'')
    +'<div style="display:flex;gap:8px;margin-top:10px"><button data-s class="chip" style="flex:1;margin:0;padding:12px">Später</button><button data-n class="chip" style="flex:1;margin:0;padding:12px">Nein danke</button></div><p class="note" style="margin:12px 0 0">🔒 Kein anderer Teilnehmer kann Gewicht und Bauchumfang sehen.</p></div>';
  const zu=()=>el.remove(),q=x=>el.querySelector(x),m=v=>{const o=merk();o[f.k]=v;merk(o)};
  if(q("[data-w]"))q("[data-w]").onclick=()=>{m(t);zu();offen=true;$("bPv").click();const i=$("pvNW");if(i)setTimeout(()=>i.closest(".card").scrollIntoView({block:"center"}),60)};
  if(q("[data-t]"))q("[data-t]").onclick=()=>{m(t);zu();offen=false;rekOpen("t")};
  q("[data-s]").onclick=()=>{m(t);zu();offen=false;const d=+t.slice(8);toast(d===2?"Alles klar. Eintragen geht jederzeit unter „Mehr“ → „Meine Werte“.":d===1?"Alles klar, morgen frage ich noch einmal.":"Alles klar, das geht noch bis zum 2.")};
  q("[data-n]").onclick=()=>{m("nein");zu();offen=false}}
const da=()=>!!$("moP");
if(typeof mVis==="function")setInterval(()=>{if(document.hidden||da()||APOP||running||mVis()||["rek","rekd","rr","pv","lwRun","kbW"].some(i=>$(i)&&getComputedStyle($(i)).display!=="none"))return;popup(true);if(da())APOP=true},3000);
if($("pvX"))$("pvX").addEventListener("click",()=>{if(offen)setTimeout(()=>popup(false),150)});
window.FORT={reihe,fenster,M,popup};
})();
