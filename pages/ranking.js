// ---------- Ranking ----------
function renderBoss(rows){const lead=rows.filter(r=>r.pl===1),meLead=lead.some(r=>r.me);
  const ms=lead.filter(r=>r.msg&&r.msg.t).sort((a,b)=>(b.msg.ts||"").localeCompare(a.msg.ts||""));
  let h="";if(ms.length){const m=ms[0];h='<div class="boss"><div class="t">📣 Ansage vom Spitzenreiter</div><q id="bossT"></q><small id="bossN"></small></div>'}
  if(meLead)h+='<button class="wbtn" id="bBoss" style="text-align:center;padding:12px"><b style="font-size:16px;margin:0">👑 Du bist vorne – Ansage an alle schreiben</b></button>';
  ["bossBox","bossBox2"].forEach(id=>{const el=$(id);if(!el)return;el.innerHTML=id==="bossBox2"?(ms.length?h.replace(/<button[\s\S]*$/,"").replace('id="bossT"','class="bt"').replace('id="bossN"','class="bn"'):""):h;
    el.querySelectorAll("#bossT,.bt").forEach(q=>q.textContent=ms[0].msg.t);el.querySelectorAll("#bossN,.bn").forEach(s=>s.textContent="– "+ms[0].name+(lead.length>1?" (geteilter 1. Platz)":""))});
  const b=$("bBoss");if(b)b.onclick=()=>{const cur=(state.ch&&state.ch.msg&&state.ch.msg.t)||"";
    ask('<b>👑 Deine Ansage an alle</b> (max. 140 Zeichen):<textarea id="bossIn" maxlength="140" style="width:100%;margin-top:10px;min-height:80px;padding:10px;border-radius:10px;border:1px solid #333;background:#0f1115;color:#fff;font-size:16px"></textarea><span class="note">Motivieren, anstacheln, provozieren – aber fair bleiben. Sichtbar, solange du auf Platz 1 bist.</span>',()=>{
      const v=($("bossIn")&&$("bossIn").value||"").trim().slice(0,140);state.ch=state.ch||{};if(v)state.ch.msg={p:0,t:v,ts:new Date().toISOString()};else state.ch.msg=null;save();renderMenu()});
    setTimeout(()=>{const i=$("bossIn");if(i){i.value=cur;i.focus()}},50)}}
let RK=[];
// ---------- Aktive Gruppe (ab 1.12.): dabei ist, wer ab dem 1.12. mindestens ein Workout gemacht hat ----------
// 7 Tage ohne Training: Warnung, zählt nicht mehr bei "Wer fehlt" und beim Gruppenpunkt · 14 Tage: raus aus Ranking und Gruppe
// (außer "Krank / Pause" ist aktiv) · mit dem nächsten Workout ist man wieder drin
const dDiff=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
function actKeys(u){return Object.keys(u.days||{}).filter(k=>k>=CH_START&&u.days[k]&&u.days[k].done).sort()}
function lastAct(u,k){const a=actKeys(u);let l="";for(const x of a){if(x<=k)l=x;else break}return l}
function pausedOn(u,k){const z=u.ch&&u.ch.pz;if(!Array.isArray(z))return false;return z.some(r=>Array.isArray(r)&&r[0]&&r[0]<=k&&(!r[1]||k<=r[1])&&!actKeys(u).concat(janAct(u)).some(d=>d>r[0]&&d<=k))}
function kickedOn(u,k){const z=u.ch&&u.ch.kk;return !!z&&z<=k&&!actKeys(u).some(d=>d>z&&d<=k)}
function grpInfo(u,t){if(t>=J_START)return janGrp(u,t);if(t>CH_END)t=CH_END; // nach der Challenge bleibt der Endstand stehen
  if(t<CH_START)return {in:true,idle:0,pz:false,cnt:(u.start||START)<=t,pre:true};
  const l=lastAct(u,t);if(!l)return {in:false,idle:-1,pz:false,cnt:false,never:true};
  if(kickedOn(u,t))return {in:false,idle:dDiff(l,t),pz:false,cnt:false,kick:true};
  const idle=dDiff(l,t),pz=pausedOn(u,t);return {in:pz||idle<=14,idle,pz,cnt:!pz&&idle<=7}}
// Gruppenpunkte: Trainingstage (Mo–Sa), an denen alle Aktiven am selben Tag durch waren (mind. 2 Aktive)
function groupPts(list,t){if(t>=J_START)return janGroupPts(list,t);if(t<CH_START)return 0;let n=0;const end=t>CH_END?CH_END:t;
  for(let k=CH_START;k<=end;k=addDays(k,1)){if(isRest(k))continue;
    const m=list.filter(u=>{const l=lastAct(u,k);return l&&dDiff(l,k)<=7&&!pausedOn(u,k)&&!kickedOn(u,k)});
    if(m.length>=2&&m.every(u=>u.days[k]&&u.days[k].done&&u.days[k].at===k))n++}
  return n}
let ALLU=[],GP=0,MYG={in:true,idle:0,pz:false,cnt:true};
function renderRank(){
  const t=todayK();
  ALLU=others.filter(u=>u.name!==state.name).concat(state.name?[{name:state.name,start:state.start,days:state.days,ch:state.ch,me:true}]:[]);
  ALLU.forEach(u=>{u.G=grpInfo(u,t)});MYG=(ALLU.find(u=>u.me)||{}).G||{in:true,idle:0,pz:false,cnt:true};GP=groupPts(ALLU,t);
  const list=ALLU.filter(u=>u.G.in);
  const rows=list.map(u=>{const c=compute({days:u.days||{},ch:u.ch||{},start:u.start||START,g:u.me?state.g:u.g});return {me:!!u.me,name:u.name,start:u.start||START,idle:u.G.idle,pz:u.G.pz,cnt:u.G.cnt,pts:c.pts,pu:c.pu||0,xs:JAN()?0:xsSum(u.me?state.ch:u.ch,u.start||START),fh:(u.me?state.g:u.g)==="w"?c.hard:0,hard:c.hard,streak:c.streak,total:c.total,bx:u.me?bonus:(+u.bx||0),today:JAN()?c.log[t]==='done':!!(u.days&&u.days[t]&&u.days[t].done),msg:u.ch&&u.ch.msg,egg:eggBadge(eggCount(u.ch))}})
    // 13.12.2026: Platz nach Punkten, bei Gleichstand entscheiden die Extra-Sekunden (wie die Endstand-Mail)
    .sort((a,b)=>b.pts-a.pts||b.pu-a.pu||b.xs-a.xs||b.hard-a.hard||b.streak-a.streak||b.total-a.total);
  rows.forEach((r,i)=>{const q=rows[i-1];r.pl=i&&r.pts===q.pts&&r.pu===q.pu&&r.xs===q.xs?q.pl:i+1});
  {const me=rows.find(r=>r.me);$("sRank").textContent=me&&others.length?me.pl+".":"–"}
  RK=rows;
  const med=["🥇","🥈","🥉"];
  renderBoss(rows);
  $("rankList").innerHTML=rows.length?rows.map((r,i)=>'<div class="rk'+(r.me?" me":"")+'"><div class="p">'+(med[r.pl-1]||r.pl)+'</div><div class="nm"><b></b><small>'+(r.streak>=3?r.streak+'🔥 · ':'')+r.total+' Workouts'+(r.pu&&rows.some(q=>q!==r&&q.pts===r.pts)?' · '+r.pu+' am Tag selbst':'')+(r.xs?' · ⏱ +'+(r.xs>=120?Math.round(r.xs/60)+' Min':r.xs+' s')+' extra':'')+(r.today?' · heute ✓':'')+(r.pz?' · ⏸ Pause':r.idle>7?' · 💤 '+r.idle+' Tage ohne Training':'')+(r.egg?' · '+r.egg.ic:'')+'</small></div><div class="pt">'+r.pts+'<span style="color:var(--mut);font-size:15px;margin-left:6px">›</span></div></div>').join(""):'<p class="sub">Noch niemand im Ranking.</p>';
  $("rankList").querySelectorAll(".rk b").forEach((b,i)=>b.textContent=rows[i].name);
}
const tbY={};let tbC="train";
document.querySelectorAll("#menu .tabs button").forEach(b=>b.onclick=()=>{const neuT=b.dataset.t!==tbC;if(neuT){tbY[tbC]=window.scrollY;tbC=b.dataset.t}document.querySelectorAll("#menu .tabs button").forEach(x=>x.classList.toggle("on",x===b));
  ["train","chal","rank","chat","more"].forEach(t=>$("tab-"+t).style.display=t===b.dataset.t?"block":"none");renderMenu();if(b.dataset.t==="chat"&&typeof renderChat==="function")renderChat();if(neuT)window.scrollTo(0,tbY[tbC]||0)});

