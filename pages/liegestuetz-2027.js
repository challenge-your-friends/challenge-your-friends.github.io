// CYF Liegestütz-Jahreschallenge 2027 (23.12.2026) – Tag 1 = 1 Liegestütz, jeden Tag einer mehr. Keine Punkte.
// Verpasst? Am nächsten Tag nachholbar. Gespeichert im Tageszähler: state.ch.zl = pu27MM:{Datum:Anzahl}, pu27j = dabei.
(function(){
const A="2027-01-01",Z="2027-12-31",TOTAL=66795,STEPS=[1,5,10,20,30,50];
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>Math.round(n||0).toLocaleString("de-DE");
const day=k=>Math.round((parse(k)-parse(A))/864e5)+1; // = Soll an diesem Tag
const key=k=>"pu27"+k.slice(5,7);
const short=k=>k.slice(8)+"."+k.slice(5,7)+".";
function zl(){state.ch=state.ch||{};let z=state.ch.zl;if(!z||typeof z!=="object")z=ls("zl",null)||{};state.ch.zl=z;return z}
const cnt=(z,k)=>+((z||{})[key(k)]||{})[k]||0;
const joined=z=>!!Object.keys((z||{}).pu27j||{}).length;
// noch nicht vom Server bestätigte Eingaben: gehen auch ohne Netz nicht verloren
const pend=()=>{const p=ls("pu27p",null);return p&&p.n===state.name?p.d:{}};
const setPend=d=>lsSet("pu27p",{n:state.name,d});
function put(k,n){const z=zl(),mk=k==="j"?"pu27j":key(k),d=k==="j"?A:k;z[mk]=z[mk]||{};if(n)z[mk][d]=n;else delete z[mk][d];
  const p=pend();p[k]=n;setPend(p);lsSet("zl",z);lsSet("state",state);later()}
let tm=null,busy=false;
function later(){clearTimeout(tm);tm=setTimeout(sync,1500)}
async function sync(){if(busy)return later();const p=Object.assign({},pend()),ks=Object.keys(p);if(!ks.length||!API_URL||!token)return;
  const z=zl(),out={};ks.forEach(k=>{const mk=k==="j"?"pu27j":key(k);out[mk]=z[mk]||{}});busy=true;
  try{const r=await api("save",{token,data:{ch:{zl:out}}});if(r&&r.ok){const now=pend();ks.forEach(k=>{if(now[k]===p[k])delete now[k]});setPend(now)}}catch(e){}
  busy=false}
window.addEventListener("online",sync);
if(typeof applyServer==="function"){const _a=applyServer;applyServer=function(){_a.apply(this,arguments);
  const p=pend(),z=zl();Object.keys(p).forEach(k=>{const mk=k==="j"?"pu27j":key(k),d=k==="j"?A:k;z[mk]=z[mk]||{};if(p[k])z[mk][d]=p[k];else delete z[mk][d]});
  lsSet("zl",z);lsSet("state",state);card();later()}}

function stats(z){const t=todayK();let total=0,done=0,streak=0;
  if(t<A)return{total,done,streak};
  for(let k=A;k<=t&&k<=Z;k=addDays(k,1)){const c=cnt(z,k),ok=c>=day(k);total+=c;if(ok){done++;streak++}else if(k<t)streak=0}
  return{total,done,streak}}
function group(){const t=todayK(),l=(typeof people==="function"?people():[]).map(u=>{const z=(u.me?zl():(u.ch&&u.ch.zl))||{};if(!joined(z))return null;
    const s=stats(z);return{n:u.name,me:u.me,c:t>=A&&t<=Z?cnt(z,t):0,done:s.done,total:s.total}}).filter(Boolean).sort((a,b)=>b.done-a.done||b.total-a.total);
  if(!l.length)return"";
  return'<div style="margin-top:10px">'+l.slice(0,15).map(u=>'<div class="tst"'+(u.me?' style="color:var(--acc)"':'')+'><span>'+E(u.n)+(t<=Z?' <small>heute '+fmt(u.c)+(u.c>=day(t)?" ✅":"")+'</small>':'')+'</span><b>'+u.done+(u.done===1?' Tag':' Tage')+'</b></div>').join("")+'</div>'}
const BD=[[1,"🌱"],[7,"🥉"],[30,"🥈"],[60,"🥇"],[100,"💎"],[200,"🏆"],[365,"👑"]]; // Abzeichen nach geschafften Tagen (1.1.2027, Max: keine Punkte, nur Abzeichen)
const bdHtml=n=>{const b=BD.filter(x=>n>=x[0]).pop(),nx=BD.find(x=>n<x[0]);return'<p class="note" style="margin:8px 0 0">Keine Punkte, nur Abzeichen: '+BD.map(x=>(n>=x[0]?x[1]:"🔒")+" "+x[0]).join(" · ")+(nx?'<br>Nächstes Abzeichen: '+nx[1]+' ab '+nx[0]+(nx[0]===1?' Tag':' Tagen'):'')+'</p>'};
function card(){const tab=$("tab-chal");if(!tab)return;let el=$("lgBox");
  if(!el){el=document.createElement("div");el.id="lgBox";el.className="card";const v=$("chalBox");v.after(el)}
  const t=todayK(),y=addDays(t,-1),z=zl(),H='<h3>💪 Liegestütz-Challenge 2027</h3>';let h='';
  el.className=t<A?"":"card";
  if(t<A){h='<button class="wbtn today" data-a="frei"><b>💪 Liegestütz-Challenge</b><span>jetzt schon mal ausprobieren</span></button>'}
  else if(t<=Z){const n=day(t),c=cnt(z,t),s=stats(z);
    h=H+'<button class="wbtn today" data-a="'+t+'"><b>'+(c>=n?"✅ Tag "+n+" geschafft":c?"▶ Weiter: noch "+(n-c):"▶ Challenge starten")+'</b><span>Tag '+n+' · '+n+' Liegestütze'+(c?" · gemacht: "+c:"")+'</span></button>';
    if(y>=A&&cnt(z,y)<day(y))h+='<button class="wbtn today ch" data-a="'+y+'" style="padding:12px 18px"><b style="font-size:17px">↺ Gestern nachholen</b><span>noch '+(day(y)-cnt(z,y))+' von '+day(y)+'</span></button>';
    h+='<p class="note" style="margin:4px 0 0">Serie: <b>'+s.streak+'</b> · geschafft: <b>'+s.done+'</b> '+(s.done===1?'Tag':'Tage')+' · gesamt: <b>'+fmt(s.total)+'</b> von '+fmt(TOTAL)+'</p>'+bdHtml(s.done)+group()}
  else{const s=stats(z);h=H+'<p style="margin:0">Fertig! '+s.done+' von 365 Tagen, '+fmt(s.total)+' Liegestütze.</p>'+group()}
  if(el.dataset.h===h)return;el.dataset.h=h;el.innerHTML=h;
  el.querySelectorAll("[data-a]").forEach(b=>b.onclick=ev=>{ev.preventDefault();const a=b.dataset.a;
    open(a)})}

// ---------- Zähler im Vollbild ----------
let hist=[],wl=null;
function open(a){const free=a==="frei",k=free?todayK():a,n=free?0:day(k);hist=[];
  if(!free&&!joined(zl()))put("j",1);
  const el=document.createElement("div");el.id="puRun";
  el.style.cssText="position:fixed;inset:0;z-index:40;background:var(--bg,#111418);overflow:auto;padding:max(16px,env(safe-area-inset-top)) 16px 24px;text-align:center;user-select:none;-webkit-user-select:none;touch-action:manipulation";
  document.body.appendChild(el);const ov=document.body.style.overflow;document.body.style.overflow="hidden";
  try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(x=>wl=x).catch(()=>{})}catch(e){}
  const get=()=>free?+((zl().pu||{})[k]||0):cnt(zl(),k);
  const add=v=>{const old=get(),nw=Math.max(0,Math.min(5000,old+v));if(nw===old)return;if(free){const z=zl();z.pu=z.pu||{};if(nw)z.pu[k]=nw;else delete z.pu[k];lsSet("zl",z);save()}else put(k,nw);
    if(n&&old<n&&nw>=n){const g=BD.find(x=>x[0]===stats(zl()).done);if(g)toast(g[1]+" Neues Abzeichen: "+g[0]+(g[0]===1?" Tag":" Tage")+" geschafft!")}
    if(n&&old<n&&nw>=n)try{navigator.vibrate&&navigator.vibrate([150,80,150])}catch(e){}draw()};
  // Vormachen: Figur läuft dauerhaft oben, Knopf wechselt zur Erklärung (24.12.2026)
  el.innerHTML='<div style="max-width:420px;margin:0 auto"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b>'+(free?"Liegestütze zählen":"Tag "+n+(k<todayK()?" · nachholen "+short(k):""))+'</b><button class="chip" data-x>✕ Schließen</button></div>'
   +'<video id="puV" src="vid/push.mp4" poster="vid/push.jpg" muted loop autoplay playsinline style="display:block;width:100%;aspect-ratio:720/400;border-radius:14px;background:#111418"></video>'
   +'<button class="chip" id="puG" style="width:100%;margin:8px 0 0;padding:11px">🎬 So geht\'s richtig</button><div id="puB"></div></div>';
  {const v=el.querySelector("#puV"),g=el.querySelector("#puG");let on=false;g.onclick=()=>{on=!on;v.loop=!on;v.style.aspectRatio=on?"720/740":"720/400";v.poster=on?"":"vid/push.jpg";v.src=on?"vid/push-richtig.mp4":"vid/push.mp4";g.textContent=on?"↩ Zurück zum Vormachen":"🎬 So geht's richtig";v.play().catch(()=>{})};v.onended=()=>{if(on)g.onclick()}}
  const bd=el.querySelector("#puB");
  const close=()=>{el.remove();document.body.style.overflow=ov;try{wl&&wl.release()}catch(e){}wl=null;sync();card()};
  function draw(){const c=get(),left=n-c,pct=n?Math.min(100,Math.round(c/n*100)):0;
    const top=free?'<div style="font-size:72px;font-weight:800;line-height:1.05;margin-top:10px;color:var(--acc)" id="puLeft">'+c+'</div><div style="font-size:19px;margin-bottom:6px">heute gemacht</div><div class="note" style="margin-bottom:16px">Zählt in deinem normalen Zähler. Die Challenge startet am 1.1.</div>'
     :'<div style="font-size:72px;font-weight:800;line-height:1.05;margin-top:10px;color:var(--acc)" id="puLeft">'+(left>0?left:"✅")+'</div>'
     +'<div style="font-size:19px">'+(left>0?"noch zu machen":"Geschafft!"+(left<0?" Sogar "+(-left)+" extra.":""))+'</div>'
     +'<div class="bar" style="margin:14px 0 6px;height:10px;border-radius:5px;background:#333;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:var(--acc)"></div></div>'
     +'<div class="note" style="margin-bottom:16px">gemacht: <b id="puDone">'+c+'</b> von '+n+'</div>';
    bd.innerHTML=top
     +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">'+STEPS.map(s=>'<button class="chip" data-p="'+s+'" style="font-size:28px;font-weight:700;padding:22px 0;margin:0">+'+s+'</button>').join("")+'</div>'
     +'<div style="display:flex;gap:10px;margin-top:14px"><button class="chip" data-u style="flex:1;padding:12px;margin:0"'+(hist.length?"":" disabled")+'>↶ Letzte zurück'+(hist.length?" (+"+hist[hist.length-1]+")":"")+'</button><button class="chip" data-m style="flex:1;padding:12px;margin:0">−1</button></div>'
     +'<p class="note" style="margin-top:14px">Wird sofort gespeichert – du kannst Pause machen, die App schließen und später weitermachen.</p>';
    el.querySelector("[data-x]").onclick=close;
    el.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{hist.push(+b.dataset.p);add(+b.dataset.p)});
    el.querySelector("[data-u]").onclick=()=>{if(hist.length)add(-hist.pop())};
    el.querySelector("[data-m]").onclick=()=>{hist=[];add(-1)}}
  draw()}
if(typeof renderMenu==="function"){const _r=renderMenu;renderMenu=function(){_r.apply(this,arguments);try{card()}catch(e){console.error(e)}}}
if(typeof renderRank==="function"){const _k=renderRank;renderRank=function(){_k.apply(this,arguments);try{card()}catch(e){console.error(e)}}}
// Liegestütze aus dem Workout zählen mit (2.1.2027, Max)
window.PU27={dabei:k=>k>=A&&k<=Z&&joined(zl()),laeuft:k=>k>=A&&k<=Z,soll:day,mit:()=>{put("j",1);card()},add:(k,n)=>{put(k,Math.max(0,Math.min(5000,cnt(zl(),k)+n)));card()},tag:()=>todayK()};
try{card()}catch(e){console.error(e)}
setTimeout(sync,4000);
})();
