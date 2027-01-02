// ---------- Speicher ----------
const RX=v=>Math.max(0,Math.min(99999,Math.round(+v||0)));
function recMerge(a,b){const o=Object.assign({},a||{});Object.keys(b||{}).forEach(k=>{const x=o[k],y=b[k];if(!x){o[k]=y;return}if(!y)return;
  const f=(x.fd||"9")<=(y.fd||"9")?x:y,bb=(x.b||0)>=(y.b||0)?x:y,hm={};[...(x.h||[]),...(y.h||[])].forEach(h=>hm[h[0]+"|"+h[1]]=h);
  o[k]={b:bb.b,bd:bb.bd,f:f.f,fd:f.fd,n:Math.max(x.n||0,y.n||0),t:Math.max(x.t||0,y.t||0),h:Object.values(hm).sort((p,q)=>p[0]<q[0]?-1:1).slice(-8)}});return o}
// 5.12.2026: Server-Stand gewinnt (Server verliert seit v33 nichts mehr); lokal nur, was der Server noch nicht hat
function tstMerge(a,b){const o=Object.assign({},a||{});Object.keys(b||{}).forEach(k=>{o[k]=Object.assign({},o[k]||{},b[k]||{})});return o}
function myRec(){state.ch=state.ch||{};const m=recMerge(ls("rek",{}),state.ch.rec);state.ch.rec=m;return m}
function myTst(){state.ch=state.ch||{};const m=tstMerge(ls("rekT",{}),state.ch.tst);state.ch.tst=m;return m}
function rekSave(){lsSet("rek",state.ch.rec||{});lsSet("rekT",state.ch.tst||{});save()}
const fmtV=(x,v)=>x.m==="h"?fmtS(v):v+(x.u==="st"?"":" ×");
const fmtVL=(x,v)=>x.m==="h"?fmtS(v):x.u==="st"?"Stufe "+v:v+" Wdh.";
function fmtS(s){s=RX(s);return s<60?s+" s":Math.floor(s/60)+":"+String(s%60).padStart(2,"0")+" min"}
const stp=x=>x.m==="h"?30:(x.st||10);
const tier=(x,v)=>Math.floor((v||0)/stp(x));
// Abzeichen ohne Ende: 🥉 🥈 🥇, danach immer ein Pokal mit der Zahl (Halten in Minuten)
const fmtMin=n=>n*30<60?"30 s":String(n/2).replace(".",",")+" Min";
const badge=(x,n)=>n>0?MED[Math.min(n-1,MED.length-1)]+" "+(x.m==="h"?fmtMin(n):x.u==="st"?"Stufe "+n:(n*stp(x))+"×"):"";
function badgeCount(rec){let n=0;Object.keys(rec||{}).forEach(k=>{if(LIBK[k])n+=tier(LIBK[k],rec[k].b)});return n}
function pct(a,b){return a>0?Math.round((b-a)/a*100):null}

// ---------- Gruppe ----------
function people(alle){return others.filter(u=>u.name!==state.name&&(alle||!u.out)).concat(state.name?[{name:state.name,start:state.start,days:state.days,ch:state.ch,me:true}]:[])}
function crowns(){const best={};people().forEach(u=>{const r=(u.ch&&u.ch.rec)||{};Object.keys(r).forEach(k=>{const v=r[k].b||0;if(!v||!LIBK[k])return;if(!best[k]||v>best[k].v)best[k]={v,names:[u.name]};else if(v===best[k].v)best[k].names.push(u.name)})});return best}

// ---------- Zeit unter Spannung ----------
const WSEC={};["A","B","K"].forEach(w=>WSEC[w]=W[w].s.reduce((a,x)=>a+x[1],0));
const CHS=c=>c?c.sec*c.sets*(Array.isArray(c.ex)?c.ex.length:1):0;
function tut(u,from){const days=u.days||{},ch=u.ch||{},st=u.start||START;let s=0;
  Object.keys(days).forEach(k=>{const d=days[k];if(!d||!d.done||k<st||(from&&k<from))return;const w=planFor(k)||"K";s+=Math.round(WSEC[w]*(d.e?.72:1))});
  Object.keys(ch).forEach(k=>{const c=ch[k];if(!c||c.failed||!c.at||(from&&c.at<from))return;const p=k.slice(0,2);
    if(p==="e:")s+=120;else if(p==="d:")s+=CHS(DAILY.find(x=>x.n===c.n));else if(k.slice(0,3)==="wd:")s+=CHS(weeklyFor(weekKey(k.slice(3))))});
  const r=ch.rec||{};if(!from)Object.keys(r).forEach(k=>s+=r[k].t||0);
  return s}
const fmtH=s=>{s=Math.round(s/60);return s<60?s+" Min":Math.floor(s/60)+":"+String(s%60).padStart(2,"0")+" Std."};

// ---------- Oberfläche ----------
document.head.insertAdjacentHTML("beforeend",'<style>'+
 '#rek,#rekd,#rr{display:none;position:fixed;inset:0;background:var(--bg);overflow:auto;padding:20px;z-index:9}#rekd{z-index:10}#rr{z-index:11;text-align:center}'+
 '.rkl{display:grid;grid-template-columns:1fr 1fr;gap:8px}.rkl>div{background:var(--card);border-radius:12px;padding:8px;text-align:center;font-size:13px;cursor:pointer;position:relative}'+
 '.rkl b{display:block;font-size:14px}.rkl small{display:block;color:var(--mut);font-size:12px;margin-top:2px}.rkl .cr{position:absolute;top:6px;right:8px;font-size:16px}'+
 '.rkt{display:flex;gap:6px;overflow-x:auto;margin:0 0 12px;padding-bottom:4px}.rkt .chip{white-space:nowrap;font-size:14px;padding:7px 12px}'+
 '.bdg{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.bdg span{background:#22262e;border-radius:16px;padding:5px 10px;font-size:13px}.bdg span.off{opacity:.35}'+
 '#rrT{font-size:96px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1;margin:14px 0 6px}#rrP{font-size:16px;letter-spacing:2px;font-weight:700;color:var(--warn)}'+
 '#rr.go #rrP{color:var(--acc)}#rrN{font-size:26px;font-weight:800;margin:8px 0 4px}#rrC{color:var(--mut);font-size:15px;min-height:40px;padding:0 6px}#rrI{color:var(--warn);font-size:15px;min-height:22px;margin:4px 0 12px}'+
 '.rrb{width:100%;padding:18px;border:0;border-radius:14px;font-size:19px;font-weight:800;cursor:pointer;background:var(--acc);color:#000;margin-bottom:10px}.rrb.sec{background:#2a2e37;color:var(--fg);font-size:16px;padding:13px}'+
 '.cnt{display:flex;align-items:center;justify-content:center;gap:12px;margin:10px 0 16px}.cnt button{width:64px;height:64px;border-radius:50%;border:0;background:#2a2e37;color:#fff;font-size:30px;font-weight:800;cursor:pointer}.cnt input{width:120px;text-align:center;font-size:44px;font-weight:800;background:#0f1115;color:#fff;border:1px solid #333;border-radius:12px;padding:6px}'+
 '.tst{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #2a2e37;font-size:15px}.tst:last-child{border:0}.tst small{color:var(--mut)}'+
 '.tutb{display:flex;gap:8px}.tutb div{flex:1;background:#22262e;border-radius:10px;padding:8px;text-align:center}.tutb b{display:block;font-size:18px}.tutb span{font-size:11px;color:var(--mut)}'+
'</style>');
document.body.insertAdjacentHTML("beforeend",
 '<div id="rek"><div style="max-width:480px;margin:0 auto"><div class="row" style="justify-content:space-between"><h1>👑 Rekorde &amp; Dehnen</h1><button class="chip" id="rekX">Schließen ✕</button></div>'+
 '<div class="sub" id="rekSub" style="margin-bottom:10px"></div><div class="rkt" id="rekTabs"></div><div id="rekBody"></div></div></div>'+
 '<div id="rekd"><div style="max-width:480px;margin:0 auto"><div class="row" style="justify-content:space-between"><span class="note" id="rekdM"></span><button class="chip" id="rekdX">Zurück ✕</button></div><div id="rekdB"></div></div></div>'+
 '<div id="rr"><div style="max-width:480px;margin:0 auto"><div id="rrP"></div><div id="rrN"></div><svg id="rrSk" class="sk" viewBox="0 0 200 110"></svg><div id="rrC"></div><div id="rrT">0</div><div id="rrI"></div><div id="rrB"></div></div></div>');
// Einstieg unter den Workouts
(function(){const n=$("lvl")&&$("lvl").nextElementSibling;if(n)n.insertAdjacentHTML("afterend",'<button class="wbtn" id="bRek" style="padding:12px 16px"><b style="font-size:16px;margin:0">👑 Rekorde &amp; Dehnen <span style="font-size:12px;color:var(--mut);font-weight:400">· freiwillig</span></b><span id="bRekS"></span></button><div id="tstBox"></div>');
  const c=$("cal")&&$("cal").closest(".card");if(c)c.insertAdjacentHTML("afterend",'<div class="card" id="tutBox"></div>');
  $("tab-rank").insertAdjacentHTML("beforeend",'<div class="card" id="rkTut"></div><div class="card" id="rkRec"></div><div class="card" id="rkTst" style="display:none"></div>');
  const h=[...document.querySelectorAll("#help h2")].find(x=>/Steigern/.test(x.textContent));
  if(h&&h.nextElementSibling)h.nextElementSibling.insertAdjacentHTML("afterend",'<h2>7. Rekorde &amp; Dehnen (freiwillig)</h2><ul><li>Unter dem Workout: <b>„👑 Rekorde &amp; Dehnen“</b>. Über '+LIB.length+' Übungen mit Skizze – Halten auf Zeit, Wiederholungen am Stück, 60-Sekunden-Sprints und Dehnen.</li><li><b>Rekordversuch</b> jederzeit, so oft du willst. Gibt keine Punkte, nur Abzeichen: beim Halten alle 30 s – 🥉 30 s, 🥈 1 Min, 🥇 1,5 Min, danach ein 🏆 für jede weitere halbe Minute (2 Min, 2,5 Min, 3 Min … ohne Ende), bei Wiederholungen alle 5 oder 10.</li><li>Dein erster Versuch bleibt gespeichert – so siehst du, wie viel du zugelegt hast. Wer in der Gruppe vorne liegt, bekommt die 👑.</li><li><b>Fitness-Test:</b> Liegestütze, Plank, Wandsitzen, Hollow Body – immer freiwillig. Starttest für Neue, danach in den letzten 4 Tagen jedes Monats der Abschlusstest. Im Ranking zählt nur, um wie viel Prozent du dich verbessert hast.</li><li><b>Dehnen:</b> einzeln oder als Ablauf mit Ansage – zählt nicht, tut aber gut.</li></ul>')})();
// 1.1.2027 (Max): Ski-Fit & Co. immer erreichbar, nicht erst nach dem Training
$("bRek").insertAdjacentHTML("beforebegin",'<button class="wbtn" id="bAlle" style="padding:10px 14px"><b style="font-size:16px;margin:0">💪 Alle Workouts <span style="font-size:12px;color:var(--mut);font-weight:400">· Ski-Fit, Bauch, Rücken …</span></b></button>');$("bAlle").onclick=()=>moreOpen();
$("bRek").onclick=()=>rekOpen("h");$("rekX").onclick=()=>{$("rek").style.display="none"};
$("rekdX").onclick=()=>{$("rekd").style.display="none";if($("rek").style.display!=="none")rekRender()};

let rekTab="h",rkLoop=0;
// Bild zum Zeitpunkt ms: Bewegungsablauf (seq) oder einfaches Hin und Her
function poseAt(P,ms,hold){if(P.seq){const S=P.seq,tot=S.reduce((a,x)=>a+x[1],0);let t=ms%tot,i=0;while(t>S[i][1]){t-=S[i][1];i++}const a=S[(i+S.length-1)%S.length][0],b=S[i][0],x=t/S[i][1],e=x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
  return skDraw(Object.assign({},P,{fr:b===P.s||b===P.e?1:0}),lerpP(a,b,e),false)+'<text x="100" y="12" fill="var(--warn)" font-size="11" font-weight="700" text-anchor="middle">'+S[i][2]+'</text>'}
  const x=hold?1:loopX(ms);return skDraw(P,lerpP(P.s,P.e,x),x>.99)}
function rekOpen(t){rekTab=t||rekTab;$("rek").style.display="block";$("rek").scrollTop=0;rekRender()}
// 13.12.2026: nur sichtbare Figuren und höchstens 20 Bilder/s neu zeichnen (schont schwache Handys)
function inView(el){const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width>0}
function animAll(sel,stopIf){cancelAnimationFrame(rkLoop);const t0=performance.now();let last=-1e9,first=true;const f=now=>{if(stopIf())return;
  if(now-last>=50){last=now;document.querySelectorAll(sel).forEach(el=>{if(!first&&!inView(el))return;const P=POSE[el.dataset.p];if(P)el.innerHTML=poseAt(P,now-t0)});first=false}
  rkLoop=requestAnimationFrame(f)};rkLoop=requestAnimationFrame(f)}
function rekRender(){const rec=myRec(),cr=crowns(),nb=badgeCount(rec),nr=Object.keys(rec).filter(k=>LIBK[k]).length;
  $("rekSub").innerHTML='<details class="note" style="margin:0 0 8px"><summary>Freiwillig · keine Punkte · nur Abzeichen ⓘ</summary>Teste z. B. Plank und Liegestütze am Anfang und am Ende des Monats – so siehst du deinen Fortschritt. Der erste Versuch ist dein Startwert.</details>'+
    (nr?'':'<button class="rrb" id="rekFirst" style="font-size:17px">💪 Liegestütz-Rekord starten</button>')+
    '<span class="note">Bisher: <b>'+nr+'</b> Rekorde · <b>'+nb+'</b> Abzeichen</span>';
  if($("rekFirst"))$("rekFirst").onclick=()=>rekDetail("pu");
  const tabs=[["w","💪 Workouts"],["k","🏋️ Kettlebell"],["h","⏱ Halten"],["r","🔥 Bis zum Limit"],["s","🧘 Dehnen"],["t","📏 Test"]];
  $("rekTabs").innerHTML=tabs.map(t=>'<button class="chip'+(t[0]===rekTab?" on":"")+'" data-t="'+t[0]+'">'+t[1]+'</button>').join("");
  $("rekTabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{rekTab=b.dataset.t;rekRender()});
  let h="";
  if(rekTab==="t")h=tstHtml(true);
  else if(rekTab==="k")h=KBREK.html();
  else if(rekTab==="w")h='<p class="note" style="margin:0 0 10px">Fertige Workouts mit Ansage, Figuren und eigenem Beat – einfach Handy hinlegen und mitmachen. Freiwillig, zählt noch nicht für Punkte.</p>'+XW.map((w,i)=>w.prev?'':'<button class="wbtn" data-xw="'+i+'" style="padding:12px 16px"><b style="font-size:16px;margin:0">▶ '+w.n+' · ca. '+Math.max(1,Math.round(xwSec(w)/60))+' Min</b><span>'+w.d+'</span></button>'+xwBoard(w.id)).join("")
    +XW.filter(w=>!w.prev).map(w=>'<p class="note" style="margin:14px 0 6px"><b>'+w.n+'</b></p><div class="rkl">'+w.l.map(k=>'<div><svg class="sk ubsk" data-ub="'+k+'" viewBox="0 0 200 110"></svg><b>'+EX[k].n+'</b><small>'+(w.reps?w.reps+' Wdh.':w.on+' s')+(w.beat?' · im Takt':'')+'</small></div>').join("")+'</div>').join("");
  else{if(rekTab==="h")h+='<p class="note" style="margin:0 0 10px">Halten, so lange es sauber geht. Alle 30 s ein Abzeichen.</p>';
    if(rekTab==="r")h+='<p class="note" style="margin:0 0 10px">So viele saubere Wiederholungen wie möglich – ohne Pause. Am Ende eintragen.</p>';
    if(rekTab==="r60")h+='<p class="note" style="margin:0 0 10px">60 Sekunden Vollgas, mitzählen, am Ende eintragen.</p>';
    if(rekTab==="s")h+=ROUT.map((r,i)=>{const sec=routSteps(r).reduce((a,x)=>a+x[1]+(x[2]?14:0),0);return '<button class="wbtn" data-r="'+i+'" style="padding:12px 16px"><b style="font-size:16px;margin:0">▶ '+r.n+' · ca. '+Math.round(sec/60)+' Min</b><span>'+r.d+' – mit Ansage, einfach mitmachen</span></button>'}).join("")+'<p class="note" style="margin:0 0 10px">Oder einzeln: Übung antippen.</p>';
    h+='<div class="rkl">'+LIB.filter(x=>x.m===rekTab).map(x=>{const r=rec[x.id],c=cr[x.id],mine=c&&r&&r.b===c.v;
      return '<div data-k="'+x.id+'">'+(mine&&others.length?'<span class="cr">👑</span>':'')+(window.VFIG&&VFIG.rk(x)?'<svg class="sk" viewBox="0 0 200 110">'+skSvg(VFIG.rk(x),"e")+'</svg>':'<svg class="sk rsk" data-p="'+x.p+'" viewBox="0 0 200 110"></svg>')+'<b>'+x.n+'</b><small>'+(x.m==="s"?(x.sd?x.sec+" s pro Seite":x.sec+" s"):r?(badge(x,tier(x,r.b))||"")+" · Rekord "+fmtV(x,r.b):"noch kein Rekord")+'</small></div>'}).join("")+'</div>'}
  $("rekBody").innerHTML=h;
  $("rekBody").querySelectorAll(".rkl>div[data-k]").forEach(el=>el.onclick=()=>rekDetail(el.dataset.k));
  $("rekBody").querySelectorAll("button[data-r]").forEach(b=>b.onclick=()=>routStart(ROUT[+b.dataset.r]));
  if(rekTab==="k")KBREK.bind($("rekBody"));
  $("rekBody").querySelectorAll("button[data-xw]").forEach(b=>b.onclick=()=>xwStart(XW[+b.dataset.xw]));
  tstBind($("rekBody"));
  animAll("#rek .rsk",()=>$("rek").style.display==="none"||$("rekd").style.display==="block"||$("rr").style.display==="block")
  if(rekTab==="w"&&typeof ubAll==="function")ubAll("#rek .ubsk",()=>$("rek").style.display==="none"||rekTab!=="w"||$("rr").style.display==="block")}
function routSteps(r){const s=[];r.l.forEach(id=>stretchSteps(LIBK[id],r.sec||LIBK[id].sec).forEach(x=>s.push(x.slice())));s.forEach((x,i)=>x[2]=i===s.length-1?0:5);return s}
function routStart(r){W.X={t:r.n,s:routSteps(r),dt:"🧘 "+r.n+" geschafft – zählt nicht für Punkte, aber dein Körper sagt danke."};$("rek").style.display="none";$("rekd").style.display="none";startChk("X")}
function rekDetail(id){const x=LIBK[id],rec=myRec(),r=rec[id],cr=crowns()[id];
  let h='<h2 style="font-size:22px;margin:4px 0 6px">'+x.n+'</h2>'+(window.VFIG&&VFIG.rk(x)?'<div id="rkV"></div>':'<svg class="sk rsk2" data-p="'+x.p+'" viewBox="0 0 200 110"></svg>');
  if(x.need)h+='<p class="note" style="text-align:center">Du brauchst: '+x.need+'</p>';
  if(x.m!=="s"){
    h+='<div class="card" style="margin-top:10px">';
    if(r){const g=pct(r.f,r.b);h+='<div class="tutb"><div><b>'+fmtV(x,r.b)+'</b><span>Rekord ('+r.bd.split("-").reverse().slice(0,2).join(".")+'.)</span></div><div><b>'+fmtV(x,r.f)+'</b><span>Erster Versuch</span></div><div><b>'+(g>0?"+"+g+" %":"–")+'</b><span>Steigerung</span></div></div>'}
    else h+='<p class="note" style="margin:0">Noch kein Versuch – der erste Versuch ist dein Startwert.</p>';
    if(cr&&others.length)h+='<p class="note" style="margin:8px 0 0">👑 Gruppenrekord: <b>'+fmtVL(x,cr.v)+'</b> – '+cr.names.map(esc).join(", ")+'</p>';
    const n=Math.max(tier(x,r&&r.b)+2,4);let bd="";for(let i=1;i<=n;i++)bd+='<span class="'+(r&&tier(x,r.b)>=i?"":"off")+'">'+badge(x,i)+'</span>';
    h+='<div class="bdg">'+bd+'</div><button class="rrb" id="rdGo">▶ Rekordversuch starten</button></div>'}
  else h+='<button class="rrb" id="rdGo" style="margin-top:10px">▶ Dehnen starten · '+(x.sd?x.sec+" s pro Seite":x.sec+" s")+'</button>';
  h+='<h4 style="color:var(--acc);margin:14px 0 6px">So geht\'s</h4><ol style="padding-left:20px">'+x.so.map(s=>'<li style="font-size:15px;line-height:1.5;color:#ddd;margin-bottom:4px">'+s+'</li>').join("")+'</ol><div class="banner info" style="margin-top:12px">💡 '+x.tip+'</div>';
  if(r&&r.h&&r.h.length>1)h+='<h4 style="color:var(--acc);margin:14px 0 6px">Letzte Versuche</h4><p class="note">'+r.h.slice().reverse().map(e=>e[0].split("-").reverse().slice(0,2).join(".")+". "+fmtV(x,e[1])).join(" · ")+'</p>';
  $("rekdM").textContent=RK_MODE[x.m];$("rekd").dataset.k=id;$("rekdB").innerHTML=h;$("rekd").style.display="block";$("rekd").scrollTop=0;
  $("rdGo").onclick=()=>{if(x.m==="s"){W.X={t:x.n,s:stretchSteps(x),dt:"🧘 Gedehnt – zählt nicht für Punkte, tut aber gut."};$("rek").style.display="none";$("rekd").style.display="none";startChk("X")}else rrStart(x)};
  {const v=document.getElementById("rkV");if(v)VFIG.mount(v,VFIG.rk(x))}
  animAll("#rekd .rsk2",()=>$("rekd").style.display==="none"||$("rr").style.display==="block")}
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

