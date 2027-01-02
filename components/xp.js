// 25.12.2026 (Max): Erfahrungspunkte und Level 1–100 statt Meilensteine. Getrennt von den Monatspunkten, nie Minus.
// Wird aus den vorhandenen Trainingsdaten berechnet, gilt also auch rückwirkend und für alle im Ranking.
(function(){
if(typeof compute!=="function"||typeof renderMenu!=="function")return;
const MAX=100,need=l=>l<=1?0:Math.round(10*Math.pow(l-1,1.48));           // Level 2 = 10 XP, Level 100 = rund 9.000 XP
const lvl=x=>{let l=1;while(l<MAX&&x>=need(l+1))l++;return l};
const TI=[[1,"Neustarter"],[5,"Warmgelaufen"],[10,"Dranbleiber"],[20,"Stammkraft"],[30,"Kraftpaket"],[40,"Maschine"],[50,"Eisern"],[60,"Unaufhaltsam"],[75,"Elite"],[90,"Legende"],[100,"Endboss"]],ti=l=>TI.filter(t=>l>=t[0]).pop()[1];
const fmt=n=>Math.round(n).toLocaleString("de-DE"),E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
// Grundregel (Max): 1 XP pro Trainingsminute, dazu Extras für volle Wochen, Challenges und Liegestütze
const mD=w=>{const m=typeof wMin==="function"&&(w==="A"||w==="B"||w==="K")?+wMin(w):0;return m>0?m:10};
// 26.12.2026 (Max): Alles in der App gibt XP. m = Minuten aus allem ohne eigene Wertung (Minigame, Dehnen, Einzelübungen, eigenes Workout, Extra-Runden)
const T0=/^(rta|rtb|pu27\d\d|lwt|lws|lwe|lwk|kbr)$/;
function parts(u){const P={w:0,v:0,f:0,c:0,p:0,r:0,a:0,m:0},D=u.days||{},C=u.ch||{},wk={};
  Object.keys(D).forEach(k=>{const d=D[k];if(!d||!d.done)return;P.w+=mD(isRest(k)?"S":d.w||planFor(k));if(!isRest(k)){const m=weekKey(k);wk[m]=(wk[m]||0)+1}});
  Object.keys(wk).forEach(m=>{if(wk[m]>=6)P.v+=15});
  {const L=((C.jn||{}).l)||{},z={};Object.keys(L).forEach(k=>{const m=weekKey(k);z[m]=(z[m]||0)+1});Object.keys(z).forEach(m=>{if(z[m]>=3)P.v+=15})}
  const R=C.rec||{};Object.keys(R).forEach(k=>{if(k.slice(0,2)!=="xw")return;const id=k.slice(2),n=Math.min(400,+R[k].n||+R[k].b||0),w=typeof XW!=="undefined"&&XW.find(x=>x.id===id);P.f+=n*(id==="kb"?20:w?Math.max(1,Math.round(xwSec(w)/60)):10)});
  Object.keys(C).forEach(k=>{const c=C[k];if(c&&typeof c==="object"&&+c.p>0&&!c.failed&&/^(d:|w:|e:|du|g:)/.test(k))P.c+=Math.min(12,2*c.p)});
  const Z=C.zl||{};Object.keys(Z).forEach(k=>{if(/^pu27\d\d$/.test(k))Object.keys(Z[k]||{}).forEach(d=>{const s=Math.round((parse(d)-parse("2027-01-01"))/864e5)+1;if(s>=1&&Z[k][d]>=s)P.p+=Math.ceil(s/25)})});
  P.p+=5*Object.keys(Z.lwt||{}).length; // Weg zum ersten Liegestütz: 5 XP je Training (rund 5 Minuten)
 // Easter Egg und Tage der Wochen-Challenge (geben allein keine Punkte): 3 XP
  Object.keys(C).forEach(k=>{const c=C[k];if(c&&typeof c==="object"&&!c.failed&&!(+c.p>0)&&/^(e:|wd:)/.test(k))P.c+=3});
  Object.keys(R).forEach(k=>{if(/^xw|^xpm?$/.test(k)||!R[k])return;P.r+=Math.max(+R[k].n||0,Math.round((+R[k].t||0)/60))});      // Rekordversuche: 1 je Versuch oder Minute
  Object.keys(Z).forEach(k=>{if(T0.test(k)||k==="rt")return;Object.keys(Z[k]||{}).forEach(d=>P.r+=Math.min(40,Math.ceil((+Z[k][d]||0)/25)))}); // Tageszähler: 1 je 25 Wiederholungen
  ((C.aus||{}).l||[]).forEach(e=>{if(!e)return;const min=(+e[4]||0)/60||(+e[3]||0)*({run:6,bike:3,swim:25,steps:.001}[e[2]]||1);P.a+=Math.max(1,Math.min(180,Math.round(min)))});     // Ausdauer: 1 je Minute, Schritte 1 je 1.000
  const V=C.vz||{};["s","a"].forEach(k=>P.a+=(Array.isArray(V[k])?V[k]:[]).length);                                       // Verzicht-Januar: 1 je geschafftem Tag
  P.m=+(R.xpm||{}).b||0;
  return P}
const sum=u=>{const P=parts(u);return P.w+P.v+P.f+P.c+P.p+P.r+P.a+P.m};
// Minuten gutschreiben. xp/xpm stehen vorn, weil der Server nur die ersten 80 Einträge übernimmt
function add(min,still){const n=Math.max(1,Math.min(120,Math.round(min))),R=myRec(),o=R.xpm||{},x={b:(+o.b||0)+n,bd:todayK(),f:o.f||n,fd:o.fd||todayK(),n:(+o.n||0)+1};delete R.xpm;state.ch.rec=Object.assign(R.xp?{xp:R.xp}:{},{xpm:x},R);rekSave();if(!still)toast("⭐ +"+n+" XP");try{renderMenu()}catch(e){}return n}
const xp=u=>{const s=sum(u);return Math.max(s,+(((u.ch||{}).rec||{}).xp||{}).b||0)},me=()=>({days:state.days,ch:state.ch,g:state.g});
const css=document.createElement("style");css.textContent=".xpb{height:8px;border-radius:5px;background:#2a2e37;overflow:hidden}.xpb i{display:block;height:100%;background:linear-gradient(90deg,#ffb020,#ffd84a);border-radius:5px;transition:width .8s}.lv{display:inline-block;background:#ffb020;color:#1a1200;border-radius:7px;padding:1px 6px;font-size:12px;font-weight:800;margin-right:6px;vertical-align:1px}#xpTop{display:flex;align-items:center;gap:10px;margin:-2px 0 12px;font-size:13px;color:var(--mut);cursor:pointer}#xpTop .xpb{flex:1}#xpTop .lv{margin:0;font-size:13px}.xpr{display:flex;justify-content:space-between;border-top:1px solid #2a2e37;padding:8px 0;font-size:14px}.xpup{border:2px solid #ffb020;border-radius:16px;padding:14px;margin:0 0 14px;animation:xpp .5s ease-out}.xpup b{font-size:24px;color:#ffd84a}@keyframes xpp{from{transform:scale(.8);opacity:0}}@media(prefers-reduced-motion:reduce){.xpup,.xpb i{animation:none;transition:none}}";document.head.appendChild(css);
const bar=x=>{const l=lvl(x),a=need(l),b=need(l+1);return {l,w:l>=MAX?100:Math.round(100*(x-a)/(b-a)),r:l>=MAX?0:b-x}};
function top(){const m=document.querySelector("#menu .brand");if(!m||!state.name)return;let e=$("xpTop");if(!e){e=document.createElement("div");e.id="xpTop";e.onclick=()=>{const b=document.querySelector('[data-t="more"]');if(b)b.click();setTimeout(()=>{const c=$("msList");if(c)c.scrollIntoView({block:"center"})},150)};m.after(e)}
  const x=xp(me()),b=bar(x);e.innerHTML='<span class="lv">Lvl '+b.l+'</span><div class="xpb"><i style="width:'+b.w+'%"></i></div><span>'+(b.r?"noch "+fmt(b.r)+" XP":"Endboss 👑")+'</span>'}
function card(){const el=$("msList");if(!el)return;const h=el.previousElementSibling;if(h)h.textContent="⭐ Dein Level";const x=xp(me()),b=bar(x),P=parts(me()),nt=TI.find(t=>t[0]>b.l);
  const L=(typeof people==="function"?people():[]).map(u=>({n:u.name,me:u.me,x:xp(u)})).filter(u=>u.x>0).sort((a,c)=>c.x-a.x).slice(0,20);
  el.innerHTML='<div style="display:flex;justify-content:space-between;align-items:baseline;margin:4px 0 6px"><b style="font-size:26px">Level '+b.l+'</b><span style="color:#ffd84a;font-weight:700">'+ti(b.l)+'</span></div><div class="xpb" style="height:12px"><i style="width:'+b.w+'%"></i></div><p class="note" style="margin:6px 0 10px"><b>'+fmt(x)+' XP</b>'+(b.r?' · noch '+fmt(b.r)+' bis Level '+(b.l+1):'')+(nt?' · „'+nt[1]+'“ ab Level '+nt[0]:'')+'</p>'
   +'<details><summary style="cursor:pointer;font-weight:650;padding:6px 0">Woher kommen deine XP?</summary>'+[["Workouts",P.w],["Volle Wochen",P.v],["Freie Workouts und Kettlebell",P.f],["Minigame, Dehnen, Extra-Runden",P.m],["Rekorde und Zähler",P.r],["Ausdauer und Verzicht",P.a],["Challenges",P.c],["Liegestütz-Challenge",P.p]].map(r=>'<div class="xpr"><span>'+r[0]+'</span><b>'+fmt(r[1])+'</b></div>').join("")+'</details>'
   +'<details><summary style="cursor:pointer;font-weight:650;padding:6px 0">So sammelst du XP</summary>'+[["Alles, was du trainierst","1 pro Minute"],["Auch Minigame, Dehnen, Joggen","1 pro Minute"],["Rekorde und Zähler","1 pro Versuch oder 25 Wdh."],["Volle Woche","+15"],["Challenge oder Zusatzaufgabe","+2 pro Punkt"],["Liegestütz-Tag geschafft","+1, später mehr"],["Verpasst","0, nie Minus"]].map(r=>'<div class="xpr"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>').join("")+'<p class="note" style="margin:6px 0 0">XP bleiben für immer. Die Monatspunkte im Ranking laufen getrennt davon.</p></details>'
   +(L.length>1?'<details><summary style="cursor:pointer;font-weight:650;padding:6px 0">Level der Gruppe</summary>'+L.map(u=>'<div class="xpr"'+(u.me?' style="color:var(--acc)"':'')+'><span><span class="lv">Lvl '+lvl(u.x)+'</span>'+E(u.n)+'</span><b>'+fmt(u.x)+' XP</b></div>').join("")+'</details>':'')}
function rank(){const M={};(typeof people==="function"?people():[]).forEach(u=>M[u.name]=lvl(xp(u)));document.querySelectorAll("#rankList .rk .nm>b").forEach(b=>{const n=b.textContent;if(M[n]&&!b.previousElementSibling){const s=document.createElement("span");s.className="lv";s.textContent="Lvl "+M[n];b.before(s)}})}
const safe=f=>{try{f()}catch(e){console.error(e)}};
const _r=renderRank;renderRank=function(){const r=_r.apply(this,arguments);safe(rank);return r};
const _m=renderMenu;renderMenu=function(){const o=$("msList")&&[...$("msList").querySelectorAll("details")].map(d=>d.open),r=_m.apply(this,arguments);safe(top);safe(()=>{card();if(o)[...$("msList").querySelectorAll("details")].forEach((d,i)=>d.open=!!o[i])});return r};
checkMs=function(){return []};                                                   // alte Meilensteine melden sich nicht mehr
const _f=finish;finish=function(){const a=xp(me()),a0=sum(me()),sek=Math.min((steps||[]).reduce((s,x)=>s+(+x.sec||0),0),(Date.now()-RUN_T)/1000),r=_f.apply(this,arguments);safe(()=>{if(sum(me())<=a0&&sek>=20)add(sek/60,true);const z=xp(me()),g=z-a,b=bar(z),up=b.l>lvl(a),old=document.querySelector("#done .xpd");if(old)old.remove();if(g<=0)return;
  const R=myRec();if(!(R.xp&&R.xp.b>=z)){R.xp={b:z,bd:todayK(),f:(R.xp&&R.xp.f)||a,fd:(R.xp&&R.xp.fd)||todayK(),n:0};state.ch.rec=R;rekSave()}
  const d=document.createElement("div");d.className="xpd";d.innerHTML=(up?'<div class="xpup">⬆️ Aufgestiegen!<br><b>Level '+b.l+'</b><br>'+ti(b.l)+'</div>':'')+'<div style="margin:0 0 16px"><div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:5px"><span><span class="lv">Lvl '+b.l+'</span><b style="color:#ffd84a">+'+fmt(g)+' XP</b></span><span style="color:var(--mut)">'+(b.r?'noch '+fmt(b.r):'')+'</span></div><div class="xpb"><i style="width:'+b.w+'%"></i></div></div>';$("doneTxt").after(d)});return r};
window.XP={add,xp,lvl,need,parts,ti};safe(()=>renderMenu());
})();
