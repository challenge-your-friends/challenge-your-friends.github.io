// ---------- Rekordversuch ----------
let RR=null;
function rrSay(t){say([{t}],true)}
async function rrStart(x,test){await unlockAudio();lock();
  RR={x,test,ph:"prep",t0:Date.now()+10000,best:((myRec()[x.id]||{}).b)||0,saidRec:false,lastTier:0,v:0};
  $("rr").className="";$("rr").style.display="block";$("rrN").textContent=x.n;$("rrC").textContent=x.c;$("rrI").textContent=RR.best?"Dein Rekord: "+fmtVL(x,RR.best):"Erster Versuch – das wird dein Startwert.";
  rrSay("Rekordversuch: "+x.n+". "+x.c+(x.m==="h"?" Die Zeit läuft, bis du Stopp drückst.":x.m==="r60"?" Sechzig Sekunden. Mitzählen!":" Mitzählen! Am Ende trägst du die Zahl ein.")+" Geh in Position.");
  $("rrB").innerHTML='<button class="rrb sec" id="rrQ">Abbrechen</button>';$("rrQ").onclick=rrQuit;
  clearInterval(RR.iv);RR.iv=setInterval(rrTick,100);rrTick();
  const P=POSE[x.p],t0=performance.now();cancelAnimationFrame(rkLoop);
  const f=now=>{if(!RR||$("rr").style.display==="none")return;const hold=x.m==="h"&&!(RR.ph==="prep"&&(RR.t0-Date.now())>4000);$("rrSk").innerHTML=poseAt(P,now-t0,hold);rkLoop=requestAnimationFrame(f)};rkLoop=requestAnimationFrame(f)}
function rrTick(){if(!RR)return;const x=RR.x,now=Date.now();
  if(RR.ph==="prep"){const r=Math.ceil((RR.t0-now)/1000);$("rrP").textContent="GLEICH GEHT'S LOS";$("rrT").textContent=Math.max(0,r);
    if(r<=3&&r>0&&RR.cd!==r){RR.cd=r;beep(700,.12);if(!quiet)rrSay(String(r))}
    if(now>=RR.t0){RR.ph="go";RR.s0=now;$("rr").className="go";beep(1200,.3);rrSay(x.m==="h"?"Los! Halten!":"Los!");
      $("rrB").innerHTML='<button class="rrb" id="rrS">'+(x.m==="r60"?"⏹ Vorzeitig beenden":"🏁 Stopp – fertig")+'</button>';$("rrS").onclick=rrStop}
    return}
  if(RR.ph!=="go")return;const el=(now-RR.s0)/1000;
  if(x.m==="r60"){const r=Math.max(0,60-el);$("rrP").textContent="MITZÄHLEN!";$("rrT").textContent=Math.ceil(r);
    if(r<=30.05&&!RR.m30){RR.m30=1;rrSay("Noch dreißig Sekunden!")}if(r<=10.05&&!RR.m10){RR.m10=1;rrSay("Noch zehn! Vollgas!")}
    if(r<=0){rrStop();return}return}
  const s=Math.floor(el);$("rrT").textContent=x.m==="h"?(s<60?s:Math.floor(s/60)+":"+String(s%60).padStart(2,"0")):s;
  $("rrP").textContent=x.m==="h"?"HALTEN!":"ZÄHLEN!";
  if(x.m==="h"){const tr=Math.floor(s/30);
    if(RR.best&&s>RR.best&&!RR.saidRec){RR.saidRec=true;beep(1500,.2);rrSay("Neuer Rekord! Weiter!");$("rrI").textContent="🎉 Neuer Rekord läuft!"}
    else if(tr>RR.lastTier){RR.lastTier=tr;beep(1000,.15);rrSay((tr*30<60?"30 Sekunden":fmtMin(tr).replace(" Min"," Minuten").replace(",5"," einhalb"))+"!"+(tr>tier(x,RR.best)?" Neues Abzeichen!":""));if(!RR.saidRec)$("rrI").textContent=badge(x,tr)+" geschafft"}}}
function rrQuit(){if(!RR)return;clearInterval(RR.iv);RR=null;$("rr").style.display="none";say([],true);try{if(wl){wl.release();wl=null}}catch(e){}if($("rekd").style.display==="block")rekDetail($("rekd").dataset.k);else if($("rek").style.display==="block")rekRender()}
function rrStop(){const x=RR.x,el=(Date.now()-RR.s0)/1000;RR.ph="end";RR.el=el;clearInterval(RR.iv);beep(500,.3);
  $("rr").className="";
  if(x.m==="h"){RR.v=Math.floor(el);rrResult()}
  else{$("rrP").textContent=x.m==="r60"?"ZEIT!":"FERTIG";rrSay(x.m==="r60"?"Zeit! Wie viele hast du geschafft?":"Stark! Wie viele hast du geschafft?");
    $("rrT").textContent="";$("rrI").textContent=x.u==="st"?"Höchste komplett geschaffte Stufe:":"Wie viele saubere Wiederholungen?";
    const st0=RR.best||0;$("rrB").innerHTML='<div class="cnt"><button id="rrM">−</button><input id="rrV" inputmode="numeric" maxlength="4" value="'+(x.u==="st"?Math.max(1,st0):0)+'"><button id="rrPl">+</button></div><button class="rrb" id="rrOk">Eintragen</button><button class="rrb sec" id="rrQ">Verwerfen</button>';
    const v=$("rrV");$("rrM").onclick=()=>{v.value=Math.max(0,RX(v.value)-1)};$("rrPl").onclick=()=>{v.value=RX(v.value)+1};
    $("rrOk").onclick=()=>{RR.v=RX(v.value);if(!RR.v&&!RR.test){rrQuit();return}rrResult()};$("rrQ").onclick=rrQuit}}
function rrResult(){const x=RR.x,v=RR.v,rec=myRec(),old=rec[x.id],t=todayK();
  // Starttest: 0 ist erlaubt (1.12.2026) – bei Liegestützen erst fragen, ob es auf den Knien klappt
  if(!v&&RR.test){const ph=RR.test,zero=()=>{tstSet(ph,x.id,0);rekSave();if(typeof save==="function")save();$("rrT").textContent="0";$("rrI").innerHTML="✅ Eingetragen: 0 – völlig okay!<br>Beim Abschlusstest siehst du, was du dazugewonnen hast. 💪";$("rrB").innerHTML='<button class="rrb" id="rrQ">Weiter</button>';$("rrQ").onclick=rrQuit};
    if(x.id==="pu")return ask("💪 <b>Kannst du wirklich keine Liegestütze?</b><br>Das ist völlig okay! Probier es gerne nochmal auf den Knien – das zählt genauso.",()=>{rrQuit();setTimeout(()=>rrStart(LIBK.puk,ph),300)},zero,"Auf den Knien probieren","0 eintragen");
    return ask("<b>Wirklich 0?</b><br>Das ist völlig okay – dann tragen wir 0 ein.",zero,()=>{rrQuit()},"0 eintragen","Nochmal versuchen")}
  if(!v){$("rrT").textContent="0";$("rrB").innerHTML='<button class="rrb sec" id="rrQ">Schließen</button>';$("rrQ").onclick=rrQuit;return}
  const isRec=!old||v>old.b,isFirst=!old,t0=tier(x,old&&old.b),t1=tier(x,v),sec=x.m==="h"?v:x.m==="r60"?60:Math.min(RX(RR.el),600);
  rec[x.id]={b:isRec?v:old.b,bd:isRec?t:old.bd,f:old?old.f:v,fd:old?old.fd:t,n:(old?old.n:0)+1,t:(old?old.t||0:0)+sec,h:[...((old&&old.h)||[]),[t,v]].slice(-8)};
  if(RR.test)tstSet(RR.test,x.id,v);
  state.ch.rec=rec;rekSave();
  const g=old?pct(old.f,v):null,nb=t1>t0?badge(x,t1):"";
  $("rrP").textContent=isFirst?"STARTWERT":isRec?"NEUER REKORD":"GESCHAFFT";$("rrT").textContent=fmtV(x,v).replace(" min","").replace(" s","s");
  $("rrI").innerHTML=(nb?'<span style="font-size:22px">'+nb.split(" ")[0]+'</span> <b>Neues Abzeichen: '+nb+'</b><br>':'')+(isFirst?"Dein erster Wert ist gespeichert. Ab jetzt geht's nur noch hoch.":isRec?"Alter Rekord: "+fmtVL(x,old.b)+(g>0?" · seit dem ersten Versuch +"+g+" %":""):"Rekord bleibt bei "+fmtVL(x,old.b)+". Nächstes Mal!");
  rrSay(isFirst?"Startwert gespeichert!":isRec?"Neuer Rekord! "+(nb?"Und ein neues Abzeichen!":"Stark!"):"Gut gemacht. Rekord bleibt stehen.");if(isRec)beep(1500,.4);
  const cr=crowns()[x.id];if(isRec&&others.length&&cr&&cr.names.includes(state.name))$("rrI").innerHTML+='<br>👑 Gruppenrekord!';
  $("rrB").innerHTML='<button class="rrb" id="rrQ">'+(RR.test?"Weiter zum Test":"Fertig")+'</button>';
  $("rrQ").onclick=()=>{const tt=RR&&RR.test;clearInterval(RR&&RR.iv);RR=null;$("rr").style.display="none";try{if(wl){wl.release();wl=null}}catch(e){}renderMenu();
    if(tt){rekTab="t";rekOpen("t")}else if($("rekd").style.display==="block")rekDetail(x.id);else if($("rek").style.display==="block")rekRender()}}

// ---------- Fitness-Test ----------
function tstPhase(){const T=myTst();return todayK()>=RT0&&tstDone(T.t0)?"t1":"t0"}
const tstDone=o=>!!(o&&TEST.every(e=>o[e.id]!==undefined));
function tstSet(ph,id,v){const T=myTst();T[ph]=T[ph]||{};T[ph][id==="puk"?"pu":id]=v;if(id==="puk"||id==="pu")T[ph].k=id==="puk"?1:0;if(!T[ph].d)T[ph].d=todayK();state.ch.tst=T}
function tstHtml(full){const T=myTst(),ph=tstPhase(),o=T[ph]||{},t=todayK(),done=tstDone(o);
  if(!full&&done)return "";
  const must=ph==="t0"&&t>=CH0,lab=ph==="t0"?(must?"Pflicht vor dem ersten Workout":t<CH0?"ab 1.12. Pflicht vor dem ersten Workout":"freiwillig"):"freiwillig";
  if(!full)return '<div class="banner info" id="tstOpen" style="cursor:pointer;margin-bottom:10px;border:2px solid '+(must?"var(--warn)":"var(--acc)")+'">📏 <b>'+(ph==="t0"?"Starttest":"Abschlusstest")+'</b> <small>('+lab+', ca. 8 Min)</small><br>'+(ph==="t0"?"Wie fit bist du am Start? ":"Wie viel hat der Dezember gebracht? ")+'<b>'+TEST.filter(e=>o[e.id]!==undefined).length+'/4</b> erledigt ›</div>';
  let h='<div class="card"><h3 style="margin-bottom:4px">📏 '+(ph==="t0"?"Starttest":"Abschlusstest")+' <span style="font-size:12px;color:var(--mut);font-weight:400">'+lab+' · ca. 8 Min</span></h3>';
  h+='<p class="note" style="margin:0 0 6px">'+(ph==="t0"?(done?"✅ Starttest erledigt. Ab <b>27.12.</b> gibt es freiwillig den Abschlusstest – dann siehst du, um wie viel Prozent du besser geworden bist."+(t<="2026-12-07"?" Bis 7.12. kannst du einzelne Tests noch wiederholen.":""):"4 Übungen, jeweils bis nichts mehr geht. Dazwischen so lange Pause, wie du brauchst. Ab 27.12. kannst du freiwillig denselben Test nochmal machen – im Ranking zählt nur, um wie viel Prozent du dich verbessert hast."):"Derselbe Test wie am Anfang. Jetzt zeigt sich, was der Dezember gebracht hat!")+'</p>';
  const kk=ph==="t1"?(T.t0&&T.t0.k):o.k;
  TEST.forEach(e=>{const id=e.id==="pu"&&kk?"puk":e.id,x=LIBK[id],v=o[e.id],v0=T.t0&&T.t0[e.id],open=ph==="t1"||v===undefined||t<="2026-12-07";
    const nm=e.id==="pu"?"Liegestütze am Stück"+(kk&&(v!==undefined||ph==="t1")?" (Knie)":""):x.n;
    let sub="";if(ph==="t1"&&v0!==undefined)sub='Start: '+fmtVL(x,v0)+(v!==undefined?" → "+fmtVL(x,v)+" ("+(pct(v0,v)>=0?"+":"")+pct(v0,v)+" %)":"");else if(v!==undefined)sub=fmtVL(x,v);
    h+='<div class="tst"><div>'+(v!==undefined?"✅":"⬜")+' '+nm+(sub?'<br><small>'+sub+'</small>':'')+'</div>'+(open?'<button class="chip" data-tx="'+e.id+'">'+(v!==undefined?"↻":"▶ Start")+'</button>':'')+'</div>'});
  if(ph==="t1"&&done)h+='<p style="margin-top:10px;font-size:17px"><b>Gesamt: '+(tstScore(T)>=0?"+":"")+tstScore(T)+' %</b> gegenüber dem Starttest 💪</p>';
  return h+'</div>'}
function tstScore(T){const a=TEST.map(e=>pct(T.t0[e.id],T.t1[e.id])).filter(v=>v!==null);return a.length?Math.round(a.reduce((p,q)=>p+q,0)/a.length):0}
function tstBind(el){el.querySelectorAll("button[data-tx]").forEach(b=>b.onclick=()=>{const id=b.dataset.tx,ph=tstPhase(),T=myTst();
  if(id==="pu"){if(ph==="t1"){rrStart(LIBK[T.t0.k?"puk":"pu"],ph);return}
    ask("💪 <b>Liegestütze am Stück</b><br>Normal oder auf den Knien? Beim Abschlusstest machst du dieselbe Variante.",()=>rrStart(LIBK.pu,ph),()=>rrStart(LIBK.puk,ph),"Normal","Auf den Knien");return}
  rrStart(LIBK[id],ph)})}

// ---------- Ranking & Startseite ----------
function rekMenu(){const rec=myRec();myTst();const nb=badgeCount(rec),nr=Object.keys(rec).filter(k=>LIBK[k]).length;
  if($("bRekS"))$("bRekS").textContent=LIB.length+" Übungen · Rekordversuch jederzeit · "+(nr?nr+" Rekorde, "+nb+" Abzeichen":"teste deine Fitness – jetzt ersten Rekord aufstellen");
  if($("tstBox")){$("tstBox").innerHTML=tstHtml(false);const o=$("tstOpen");if(o)o.onclick=()=>rekOpen("t")}
  const me={days:state.days,ch:state.ch,start:state.start},m0=todayK().slice(0,8)+"01",all=people().reduce((a,u)=>a+tut(u),0);
  if($("tutBox"))$("tutBox").innerHTML='<h3>⏱ Zeit unter Spannung</h3><div class="tutb"><div><b>'+fmtH(tut(me,m0))+'</b><span>diesen Monat</span></div><div><b>'+fmtH(tut(me))+'</b><span>insgesamt</span></div><div><b>'+fmtH(all)+'</b><span>ganze Gruppe</span></div></div><p class="note" style="margin-top:8px">Alle Sekunden, in denen du gehalten, gedrückt oder gezählt hast – Workouts, Challenges und Rekordversuche (Pausen zählen nicht).</p>'}
function rekRank(){if(!$("rkTut"))return;const P=people(),rows=P.map(u=>({n:u.name,me:!!u.me,s:tut(u)})).sort((a,b)=>b.s-a.s),all=rows.reduce((a,r)=>a+r.s,0);
  $("rkTut").innerHTML='<h3>⏱ Zeit unter Spannung</h3><p class="sub" style="margin-bottom:6px">Zusammen schon <b>'+fmtH(all)+'</b> gehalten 💪</p>'+rows.map(r=>'<div class="tst"'+(r.me?' style="color:var(--acc)"':'')+'><span>'+esc(r.n)+'</span><b>'+fmtH(r.s)+'</b></div>').join("");
  const cr=crowns(),ks=LIB.filter(x=>cr[x.id]);
  $("rkRec").innerHTML='<h3>👑 Rekorde der Gruppe</h3>'+(ks.length?ks.map(x=>'<div class="tst" data-k="'+x.id+'" style="cursor:pointer"><span>'+x.n+'<br><small>'+cr[x.id].names.map(esc).join(", ")+'</small></span><b>'+fmtVL(x,cr[x.id].v)+'</b></div>').join(""):'<p class="note">Noch keine Rekorde. Unter „Training“ → „👑 Rekorde &amp; Dehnen“ den ersten aufstellen!</p>');
  $("rkRec").querySelectorAll("[data-k]").forEach(el=>el.onclick=()=>{rekOpen(LIBK[el.dataset.k].m);rekDetail(el.dataset.k)});
  const ts=P.map(u=>({n:u.name,me:!!u.me,T:(u.ch&&u.ch.tst)||{}})).filter(u=>tstDone(u.T.t0));
  const el=$("rkTst");if(!ts.length){el.style.display="none";return}el.style.display="block";
  const fin=ts.filter(u=>tstDone(u.T.t1)).map(u=>Object.assign(u,{p:tstScore(u.T)})).sort((a,b)=>b.p-a.p);
  el.innerHTML='<h3>📏 Fitness-Test: Verbesserung</h3>'+(fin.length?fin.map((u,i)=>'<div class="tst"'+(u.me?' style="color:var(--acc)"':'')+'><span>'+(["🥇","🥈","🥉"][i]||i+1+".")+" "+esc(u.n)+'</span><b>'+(u.p>=0?"+":"")+u.p+' %</b></div>').join(""):'')+
    '<p class="note" style="margin-top:6px">Starttest gemacht: '+ts.map(u=>esc(u.n)).join(", ")+'. '+(fin.length?"":"Ab 27.12. zählt hier nur die Verbesserung in Prozent – nicht, wer am fittesten ist.")+'</p>'}
{const _rm=renderMenu;renderMenu=function(){_rm.apply(this,arguments);try{rekMenu()}catch(e){console.error(e)}};
 const _rr=renderRank;renderRank=function(){_rr.apply(this,arguments);try{rekRank();rekMenu()}catch(e){console.error(e)}}}
try{renderMenu()}catch(e){}

// ---------- Starttest-Pflicht ab 1.12. (vor dem ersten Workout / der ersten Challenge) ----------
{const _st=start;start=function(k){if(!LDG()&&k!=="X"&&todayK()>=CH0&&!tstDone(myTst().t0)){
  ask("📏 <b>Erst der Starttest!</b><br>Bevor die Challenge losgeht, einmal kurz testen, wo du stehst: 4 Übungen, jeweils so lange bzw. so oft du kannst – ca. 8 Min<br><br>Ab 27.12. kannst du freiwillig den Abschlusstest machen und siehst, um wie viel Prozent du besser geworden bist.",()=>rekOpen("t"),null,"Zum Starttest","Später");return}
  return _st.apply(this,arguments)}}
// 13.12.2026: Links/Rechts – die Figur zeigt eine Seite; für die andere Seite wird sie gespiegelt (grün = rechts)
(function(){const DEP={bridge1:"L",deadbug:"R",birddog:"L",split:"L",hip:"R",pigeon:"L",quad:"L",calfs:"R",twist:"R",shoulder:"L",sides:"R",side:"L",bss:"L",rdl1:"L"};
  const fx=a=>Array.isArray(a)?a.map((v,i)=>i%2?v:200-v):a;
  const mir=(p,fr)=>{if(!p||!p.a)return p;const q=fr?Object.assign({},p,{t:fx(p.t),h:fx(p.h),a:fx(p.a),a2:fx(p.a2),g:fx(p.g),g2:fx(p.g2),f:p.f?[-p.f[0],p.f[1]]:p.f}):p;return Object.assign({},q,{a:q.a2,a2:q.a,g:q.g2,g2:q.g})};
  Object.keys(DEP).forEach(b=>{const P=POSE[b];if(!P)return;const M=Object.assign({},P,{s:mir(P.s,P.fr),e:mir(P.e,P.fr)});if(P.seq)M.seq=P.seq.map(x=>[mir(x[0],P.fr)].concat(x.slice(1)));POSE[b+"_m"]=M});
  Object.keys(SKMAP).forEach(k=>{const b=SKMAP[k],s=(k.match(/([LR])$/)||[])[1];if(s&&DEP[b]&&DEP[b]!==s)SKMAP[k]=b+"_m"});
})();
