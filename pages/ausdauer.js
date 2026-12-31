// CYF Ausdauer – Joggen, Rad, Schwimmen, Schritte + eigene Bausteine (29.11.2026)
// Selbst eintragen (Strecke + Zeit), keine Punkte – nur Rekorde und Abzeichen.
// Gespeichert in state.ch.aus = {o:[eigene], l:[Einträge], m:{"typ|JJJJ-MM":Summe}, b:{typ:{d,dd,p,pd,mo,mk,n}}}
(function(){
const AE=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Grundtypen: k = "km" (Strecke + Zeit) oder "n" (Anzahl pro Tag). pm = Mindeststrecke fürs Tempo-Rekord.
const AT={
  run:{n:"Joggen",i:"🏃",k:"km",tempo:"minkm",pm:1,bd:[5,10,21.1,42.2],bm:[25,50,100,200]},
  bike:{n:"Rad",i:"🚴",k:"km",tempo:"kmh",pm:5,bd:[25,50,100,200],bm:[100,250,500,1000]},
  swim:{n:"Schwimmen",i:"🏊",k:"km",tempo:"min100",pm:.1,bd:[.5,1,2,5],bm:[5,10,20,40]},
  steps:{n:"Schritte",i:"👣",k:"n",bd:[10000,15000,20000,30000],bm:[200000,300000,450000,600000]}
};
const BN=["🥉 Bronze","🥈 Silber","🥇 Gold","💎 Diamant"];
function aus(){state.ch=state.ch||{};let a=state.ch.aus;if(!a||typeof a!=="object"){a=ls("aus",null)||{}}
  a.o=Array.isArray(a.o)?a.o:[];a.l=Array.isArray(a.l)?a.l:[];a.m=a.m&&typeof a.m==="object"?a.m:{};a.b=a.b&&typeof a.b==="object"?a.b:{};state.ch.aus=a;return a}
function types(){const T=Object.assign({},AT);aus().o.forEach(o=>{if(o&&o[0])T["x"+o[0]]={n:o[1]||"Eigenes",i:o[2]||"⭐",k:o[3]==="n"?"n":"km",tempo:o[3]==="n"?null:"minkm",pm:1,own:1,bd:o[3]==="n"?[]:[5,10,25,50],bm:o[3]==="n"?[]:[25,50,100,200]}});return T}
const num=v=>{const x=parseFloat(String(v||"").replace(",","."));return isFinite(x)?x:0};
const f1=(v,d)=>(+v).toLocaleString("de-DE",{maximumFractionDigits:d==null?1:d});
function pace(t,km,sec){if(!km||!sec)return 0;if(t.tempo==="kmh")return km/(sec/3600);if(t.tempo==="min100")return sec/(km*10);return sec/km} // kmh: höher besser; sonst Sekunden, niedriger besser
const better=(t,a,b)=>t.tempo==="kmh"?a>b:a<b;
function fmtP(t,p){if(!p)return "–";if(t.tempo==="kmh")return f1(p)+" km/h";const s=Math.round(p);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")+(t.tempo==="min100"?" min/100 m":" min/km")}
function fmtD(t,d){return t.k==="n"?Math.round(d).toLocaleString("de-DE"):(d<1&&t.tempo==="min100"?Math.round(d*1000)+" m":f1(d,2)+" km")}
function fmtT(sec){sec=Math.round(sec);const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return (h?h+":"+String(m).padStart(2,"0"):m)+":"+String(s).padStart(2,"0")+(h?" h":" min")}
const tier=(arr,v)=>{let n=0;(arr||[]).forEach((x,i)=>{if(v>=x)n=i+1});return n};
function store(){const a=aus();lsSet("aus",a);if(typeof save==="function")save()}
// Einträge pro Tag zusammenfassen (Schritte: Tagessumme zählt)
function add(tk,date,dist,sec){const a=aus(),T=types(),t=T[tk];if(!t)return null;const old=JSON.parse(JSON.stringify(a.b[tk]||{})),mk=date.slice(0,7),r=a.b[tk]=a.b[tk]||{};
  a.l.push([Math.random().toString(36).slice(2,9),date,tk,dist,sec||0]);if(a.l.length>150)a.l=a.l.slice(-150);
  a.m[tk+"|"+mk]=Math.round(((a.m[tk+"|"+mk]||0)+dist)*1000)/1000;
  const msg=[];let val=dist;
  if(t.k==="n"){val=a.l.filter(e=>e[2]===tk&&e[1]===date).reduce((s,e)=>s+e[3],0)}
  if(val>(r.d||0)){r.d=val;r.dd=date;if(old.d)msg.push("🏆 Neuer Rekord: "+(t.k==="n"?"meiste "+t.n+" an einem Tag":"längste Strecke")+" – "+fmtD(t,val))}
  if(t.k==="km"&&sec&&dist>=t.pm){const p=pace(t,dist,sec);if(p&&(!r.p||better(t,p,r.p))){r.p=p;r.pd=date;if(old.p)msg.push("⚡ Neuer Tempo-Rekord: "+fmtP(t,p))}}
  const mo=a.m[tk+"|"+mk];if(mo>(r.mo||0)){r.mo=mo;r.mk=mk;if(old.mo&&old.mk!==mk)msg.push("📅 Bester Monat aller Zeiten: "+fmtD(t,mo))}
  r.n=(r.n||0)+1;
  const b1=tier(t.bd,old.d||0),b2=tier(t.bd,r.d),m1=tier(t.bm,old.mk===mk?old.mo||0:mo-dist),m2=tier(t.bm,mo);
  if(b2>b1)msg.push(BN[b2-1]+"-Abzeichen: "+fmtD(t,t.bd[b2-1])+(t.k==="n"?" an einem Tag":" am Stück"));
  if(m2>m1)msg.push(BN[m2-1]+"-Abzeichen Monat: "+fmtD(t,t.bm[m2-1]));
  store();return msg}
function del(id){const a=aus(),e=a.l.find(x=>x[0]===id);if(!e)return;a.l=a.l.filter(x=>x[0]!==id);const k=e[2]+"|"+e[1].slice(0,7);a.m[k]=Math.max(0,Math.round(((a.m[k]||0)-e[3])*1000)/1000);
  // Rekorde aus den verbleibenden Einträgen neu bestimmen (soweit sie noch in der Liste sind)
  const T=types(),t=T[e[2]],r=a.b[e[2]];if(t&&r){const L=a.l.filter(x=>x[2]===e[2]);let d=0,dd="",p=0,pd="";
    if(t.k==="n"){const by={};L.forEach(x=>by[x[1]]=(by[x[1]]||0)+x[3]);Object.keys(by).forEach(k=>{if(by[k]>d){d=by[k];dd=k}})}
    else L.forEach(x=>{if(x[3]>d){d=x[3];dd=x[1]}const q=x[4]&&x[3]>=t.pm?pace(t,x[3],x[4]):0;if(q&&(!p||better(t,q,p))){p=q;pd=x[1]}});
    if(r.dd===e[1]){r.d=d;r.dd=dd}if(r.pd===e[1]){r.p=p;r.pd=pd}let mo=0,mk="";Object.keys(a.m).forEach(k=>{if(k.split("|")[0]===e[2]&&a.m[k]>mo){mo=a.m[k];mk=k.split("|")[1]}});r.mo=mo;r.mk=mk;r.n=Math.max(0,(r.n||1)-1)}
  store()}
// ---------- Oberfläche: eigener Tab „🏃 Ausdauer“ im Bereich Rekorde ----------
let selT="run";
function html(){const a=aus(),T=types(),mk=todayK().slice(0,7),t=T[selT]||T.run;if(!T[selT])selT="run";const r=a.b[selT]||{};
  let h='<p class="note" style="margin:0 0 10px">Joggen, Rad, Schwimmen oder Schritte selbst eintragen – ehrlich, nach Uhr oder App. Keine Punkte, nur Rekorde und Abzeichen.</p>'
   +'<div class="rkt" id="ausT">'+Object.keys(T).map(k=>'<button class="chip'+(k===selT?" on":"")+'" data-a="'+k+'">'+T[k].i+" "+AE(T[k].n)+'</button>').join("")+'<button class="chip" id="ausNew">➕ Eigener Baustein</button></div>';
  h+='<div class="card" style="margin:0 0 12px"><h3>'+t.i+" "+AE(t.n)+' eintragen</h3>'
   +'<div class="pvg2"><div><label>'+(t.k==="n"?"Anzahl":t.tempo==="min100"?"Strecke (km, z. B. 1,5)":"Strecke (km)")+'</label><input class="txt" id="ausD" inputmode="decimal" maxlength="8" placeholder="'+(t.k==="n"?"z. B. 12500":"z. B. 5,2")+'"></div>'
   +(t.k==="n"?'':'<div><label>Zeit (Std:Min oder Min)</label><input class="txt" id="ausS" inputmode="numeric" maxlength="8" placeholder="z. B. 28:30 oder 1:05:00"></div>')+'</div>'
   +'<div class="pvg2" style="margin-top:6px"><div><label>Datum</label><input class="txt" id="ausDt" type="date" value="'+todayK()+'" max="'+todayK()+'"></div><div style="display:flex;align-items:flex-end"><button class="wbtn" id="ausGo" style="text-align:center;margin:0;width:100%;padding:12px"><b style="margin:0">Speichern</b></button></div></div><p class="note" id="ausErr" style="color:var(--warn);margin:6px 0 0"></p></div>';
  const mo=a.m[selT+"|"+mk]||0,bd=tier(t.bd,r.d||0),bm=tier(t.bm,mo);
  h+='<div class="card" style="margin:0 0 12px"><h3>🏆 Deine Rekorde</h3>'
   +'<div class="tst"><span>'+(t.k==="n"?"Meiste an einem Tag":"Längste Strecke")+'</span><b>'+(r.d?fmtD(t,r.d):"–")+'</b></div>'
   +(t.k==="km"?'<div class="tst"><span>Schnellstes Tempo<br><small>ab '+fmtD(t,t.pm)+'</small></span><b>'+fmtP(t,r.p)+'</b></div>':'')
   +'<div class="tst"><span>Diesen Monat</span><b>'+fmtD(t,mo)+'</b></div><div class="tst"><span>Bester Monat'+(r.mk?'<br><small>'+r.mk.split("-").reverse().join("/")+'</small>':'')+'</span><b>'+(r.mo?fmtD(t,r.mo):"–")+'</b></div>';
  if(t.bd&&t.bd.length)h+='<p class="note" style="margin:8px 0 0">Abzeichen '+(t.k==="n"?"Tag":"Strecke")+': '+t.bd.map((x,i)=>(i<bd?"✅ ":"⬜ ")+fmtD(t,x)).join(" · ")+'<br>Abzeichen Monat: '+t.bm.map((x,i)=>(i<bm?"✅ ":"⬜ ")+fmtD(t,x)).join(" · ")+'</p>';
  h+='</div>';
  const L=a.l.filter(e=>e[2]===selT).slice(-12).reverse();
  h+='<div class="card" style="margin:0"><h3>📋 Letzte Einträge</h3>'+(L.length?L.map(e=>'<div class="tst"><span>'+e[1].split("-").reverse().join(".")+'<br><small>'+(t.k==="km"&&e[4]?fmtT(e[4])+" · "+fmtP(t,pace(t,e[3],e[4])):"")+'</small></span><b>'+fmtD(t,e[3])+' <a href="#" data-del="'+e[0]+'" style="color:var(--mut);font-weight:400;margin-left:6px">✕</a></b></div>').join(""):'<p class="note" style="margin:0">Noch nichts eingetragen.</p>')
   +(t.own?'<p class="note" style="margin:10px 0 0"><a href="#" id="ausRm">Baustein „'+AE(t.n)+'“ entfernen</a></p>':'')+'</div>';
  return h}
function parseT(s){s=String(s||"").trim();if(!s)return 0;const p=s.split(/[:.]/).map(x=>parseInt(x,10)||0);if(p.length===1)return p[0]*60;if(p.length===2)return p[0]*60+p[1];return p[0]*3600+p[1]*60+p[2]}
function bind(box){box.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{selT=b.dataset.a;draw()});
  const nb=box.querySelector("#ausNew");if(nb)nb.onclick=newOwn;
  const rm=box.querySelector("#ausRm");if(rm)rm.onclick=e=>{e.preventDefault();ask("Baustein „"+AE(types()[selT].n)+"“ entfernen? Die Einträge bleiben gespeichert, werden aber nicht mehr angezeigt.",()=>{const a=aus();a.o=a.o.filter(o=>"x"+o[0]!==selT);selT="run";store();draw()},null,"Entfernen","Abbrechen")};
  box.querySelectorAll("[data-del]").forEach(x=>x.onclick=e=>{e.preventDefault();ask("Eintrag löschen?",()=>{del(x.dataset.del);draw()},null,"Löschen","Abbrechen")});
  const go=box.querySelector("#ausGo");if(go)go.onclick=()=>{const t=types()[selT],d=num($("ausD").value),sec=t.k==="n"?0:parseT($("ausS").value),dt=$("ausDt").value||todayK(),er=$("ausErr");
    if(!(d>0))return er.textContent=t.k==="n"?"Bitte eine Anzahl eintragen.":"Bitte die Strecke in km eintragen.";
    const lim=t.k==="n"?100000:selT==="swim"?50:selT==="bike"?500:300;if(d>lim)return er.textContent="Das ist mehr als "+fmtD(t,lim)+" – bitte prüfen.";
    if(dt>todayK())return er.textContent="Datum liegt in der Zukunft.";
    if(t.k==="km"&&sec){const p=pace(t,d,sec);if((selT==="run"&&p<150)||(selT==="bike"&&p>70)||(selT==="swim"&&p<50))return er.textContent="Das Tempo wäre Weltrekord 😉 – bitte Strecke und Zeit prüfen."}
    const msg=add(selT,dt,t.k==="n"?Math.round(d):d,sec)||[];draw();
    if(msg.length){if(typeof confetti==="function")confetti();ask(msg.map(AE).join("<br>"),()=>{},null,"Stark!","Schließen")}else toast("✅ Gespeichert")}}
function newOwn(){const a=aus();if(a.o.length>=10)return toast("Höchstens 10 eigene Bausteine");
  const el=document.createElement("div");el.innerHTML='<p style="margin:0 0 8px"><b>➕ Eigener Baustein</b></p><input class="txt" id="aoN" maxlength="20" placeholder="Name, z. B. Wandern"><input class="txt" id="aoI" maxlength="4" placeholder="Emoji, z. B. 🥾" style="margin-top:6px"><div class="row" style="gap:6px;margin-top:8px"><button class="chip on" data-k="km">Strecke + Zeit</button><button class="chip" data-k="n">Anzahl pro Tag</button></div>';
  ask(el.innerHTML,()=>{const n=($("aoN").value||"").trim(),i=($("aoI").value||"").trim()||"⭐",k=(document.querySelector("#mTxt [data-k].on")||{}).dataset;if(!n)return toast("Bitte einen Namen eingeben");
    const id=Math.random().toString(36).slice(2,8);a.o.push([id,n.slice(0,20),i.slice(0,4),k&&k.k==="n"?"n":"km"]);selT="x"+id;store();draw()},null,"Anlegen","Abbrechen");
  setTimeout(()=>{document.querySelectorAll("#mTxt [data-k]").forEach(b=>b.onclick=()=>{document.querySelectorAll("#mTxt [data-k]").forEach(x=>x.classList.remove("on"));b.classList.add("on")})},50)}
function draw(){const box=$("rekBody");if(!box)return;box.innerHTML=html();bind(box)}
// In den Rekord-Bereich einhängen
if(typeof rekRender==="function"){const _r=rekRender;rekRender=function(){_r.apply(this,arguments);const tb=$("rekTabs");if(!tb)return;
  if(!tb.querySelector('[data-t="a"]')){tb.insertAdjacentHTML("beforeend",'<button class="chip'+(rekTab==="a"?" on":"")+'" data-t="a">🏃 Ausdauer</button>');tb.querySelector('[data-t="a"]').onclick=()=>{rekTab="a";rekRender()}}
  if(rekTab==="a")draw()}}
window.ausData=aus;window.ausTypes=types;
})();
