// ---------- Kalender & Menü ----------
let calM=new Date();calM.setDate(1);let calFull=true;
const MON=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
function renderMenu(){
  if(JAN()&&!window.jReady)return; // Januar-Teil lädt noch
  if(ldPaint())return;
  const st=compute(),t=todayK(),y=addDays(t,-1);
  $("sPts").textContent=st.pts;$("sStreak").textContent=flame(st.streak);lostCheck(st);
  $("sPts").style.color=st.pts<0?"var(--bad)":"";
  // eine Statuszeile
  const tw=planFor(t),tDone=!!(state.days[t]&&state.days[t].done),yMiss=y>=MYS()&&st.log[y]==="miss"&&!(state.days[y]&&state.days[y].done);
  let cls="info",b="";
  if(t<MYS())b="Dein Start: "+MYS().split("-").reverse().join(".")+". Bis dahin kannst du alles ausprobieren.";
  else if(soMiss()){cls="bad";b="↺ Sonntag = Nachhol-Tag: hol deinen <b>"+wdName(soMiss())+"</b> nach – aus −3 wird +1."}
  else if(tDone&&yMiss){cls="bad";b="✅ Heute erledigt. Gestern fehlt noch (−3) – <b>jetzt nachholen holt 4 Punkte zurück.</b>"}
  else if(tDone){cls="good";b="✅ Heute erledigt. Stark, "+(state.name||"")+"!"}
  else if(yMiss){cls="bad";b="😢 Gestern verpasst (−3). Erst das heutige Workout, dann ein zweites zum Nachholen – das holt 4 Punkte zurück."}
  else if(tw)b="Heute dran: <b>"+W[tw].t+"</b> – noch offen."+(window.pushOn&&pushOn()?" Um 18 Uhr kommt sonst ein Push.":email&&mp?" Um 18 Uhr kommt sonst eine Mail.":"");
  else{cls="good";b="😴 Sonntag = Ruhetag. Lust? Stell dir dein eigenes Workout zusammen (+1) – die 🔥-Serie reißt so oder so nicht."}
  if(AFT()){const y1=yMiss&&!tDone&&y===CH_END,y2=yMiss&&tDone&&y===CH_END;cls="info";b="🏁 <b>Die Dezember-Challenge ist vorbei.</b> Den Endstand siehst du im Ranking."+(y1?" Gestern verpasst? Heute kannst du den 31.12. noch nachholen: erst das heutige Workout, dann ein zweites.":y2?" Den 31.12. kannst du heute noch nachholen.":"")+(t<"2027-01-04"?" Am 4.1. geht die neue los. Bis dahin kannst du die neuen Trainings testen, ohne Punkte.":" Trainieren gibt weiter XP für dein Level.")}
  if(JAN()){const B=janBanner();cls=B[0];b=B[1]}
  if(XMAS(t))b+=" 🎄 Heute doppelte Punkte!";
  if(t<CH_START)b+=' <span style="opacity:.75">· 🧪 Testphase bis 30.11., am 1.12. starten alle bei 0.</span>';
  let svb=(t>="2026-11-30"&&t<="2026-12-07"&&!ls("svDone",0))?'<div class="banner info" id="svBan" style="cursor:pointer">📝 <b>Kurze Umfrage zur Testphase</b> (2 Min) – welche Übungen sind zu schwer, zu leicht? Hier antippen.</div>':"";
  const showB=t<CH_START||cls==="bad"||XMAS(t)||(AFT()&&!JAN())||(JAN()&&!!b);
  const jsvb=jsvOn()?'<button class="wbtn today ch" id="jsvBan" style="padding:14px 18px"><b style="font-size:18px">🗓️ Feedback geben – bist du im Januar dabei?</b><span>2 Minuten · hilft enorm, Danke!</span></button>':"";
  $("banners").innerHTML=jsvb+(showB?'<div class="banner '+cls+'">'+b+'</div>':'')+svb;if($("jsvBan"))$("jsvBan").onclick=jsvOpen;if(jsvOn()&&todayK()>="2026-12-28")jsvPop();else autoTry(jsvPop);
  if($("svBan"))$("svBan").onclick=svOpen;
  {NEXT=nextUp();const bt=$("bToday");bt.className="wbtn today"+(NEXT.k==="c"?" ch":"");
  if(NEXT.k==="w")todayW=NEXT.w;$("bTodayT").textContent=NEXT.lab;$("bTodayS").textContent=NEXT.sub;
  $("lvl").style.display=$("lvlNote").style.display=(NEXT.k==="w"&&!NEXT.fin)||(NEXT.k==="j"&&NEXT.art==="kl")?"":"none";nhPaint();if(JAN())janPaint();else if(window.jReady)janSwitch(NEXT.k==="v");}
  {const el=$("lvl");el.innerHTML="";[0,1].forEach(v=>{const c=document.createElement("button");c.className="chip"+(v===easy?" on":"");c.textContent=JAN()?(v?(state.g==="w"?"🪶 Leicht (+3)":"🪶 Leicht (+2)"):"💪 Normal (+3)"):AFT()?(v?"🪶 Leicht":"💪 Normal"):v?(state.g==="w"?"🪶 Leicht (+3)":"🪶 Leicht (+2)"):"💪 Normal (+3)";c.onclick=()=>{easy=v;renderMenu()};el.appendChild(c)})}
  $("wkPlan").textContent=AFT()?"Ab 4.1.: Mo, Mi, Fr Training · Di, Do, Sa Dehnen (freiwillig) · einmal pro Woche Fokus":"Diese Woche: Mo "+planFor(weekKey(t))+" · Mi "+planFor(addDays(weekKey(t),2))+" · Fr "+planFor(addDays(weekKey(t),4))+" (A und B wechseln jede Woche) · Di, Do, Sa = Kurztag";
  // Kalender
  // 13.12.2026: standardmäßig nur die aktuelle Woche, ganzer Monat zum Aufklappen
  const yv=calM.getFullYear(),mv=calM.getMonth(),wk0=weekKey(t),wk6=addDays(wk0,6);$("calTitle").textContent=calFull?MON[mv]+" "+yv:"Diese Woche";
  $("calPrev").style.visibility=$("calNext").style.visibility=calFull?"":"hidden";$("calTog").textContent=calFull?"Nur diese Woche ▴":"Ganzer Monat ▾";
  let h=["Mo","Di","Mi","Do","Fr","Sa","So"].map(x=>'<div class="dow">'+x+'</div>').join("");
  const off=calFull?(new Date(yv,mv,1).getDay()+6)%7:0;for(let i=0;i<off;i++)h+='<div class="d empty"></div>';
  const dzLog=JAN()?compute(state,1).log:null,days=calFull?new Date(yv,mv+1,0).getDate():7;
  for(let i=1;i<=days;i++){
    const k=calFull?key(new Date(yv,mv,i)):addDays(wk0,i-1);let cls="d",ic="";
    const d=state.days[k],L=JAN()&&k>=J_START?st.log[k]:k>CH_END?(d&&d.done?"done":""):(JAN()?dzLog:st.log)[k],fk=JAN()&&janFokTag(k);
    if(k<(JAN()&&k<J_START?((state.start||START)<CH_START?CH_START:state.start):MYS())){cls+=" fut"}
    else if(L==="done"){cls+=" done";ic="✓"}
    else if(L==="late"){cls+=" late";ic="↺"}
    else if(L==="miss"){cls+=" miss";ic="✗"}
    else if(fk){cls+=" done";ic="★"}
    else if(L==="pend"){cls+=" late";ic="!"}
    else if(L==="rest"){cls+=" rest";ic="·"}
    else if(k>t){cls+=" fut";if(isRest(k))ic="·"}
    if(k===t)cls+=" today";
    h+='<div class="'+cls+'" data-k="'+k+'">'+(calFull?i:+k.slice(8))+'<i>'+ic+'</i></div>';
  }
  $("cal").innerHTML=h;
  $("cal").querySelectorAll(".d[data-k]").forEach(el=>el.onclick=()=>dayTap(el.dataset.k));
  // Meilensteine
  renderChal();renderRank();renderVz();
  $("msList").innerHTML=MS.map(m=>{const on=state.ms.includes(m.id);return '<div class="ms'+(on?"":" lock")+'"><div class="ic">'+(on?m.ic:"🔒")+'</div><div><b>'+m.n+'</b> – '+m.d+'<small>'+m.r.replace(/^(Lob|Belohnung):\s*/,"")+'</small></div></div>'}).join("");if($("bAccS"))$("bAccS").textContent=state.name?"angemeldet als "+state.name:"";
}
$("calTog").onclick=()=>{calFull=!calFull;calM=new Date();calM.setDate(1);renderMenu()};
$("calPrev").onclick=()=>{calM.setMonth(calM.getMonth()-1);renderMenu()};
$("calNext").onclick=()=>{calM.setMonth(calM.getMonth()+1);renderMenu()};

// ---------- Was ist als Nächstes dran? Workout → (Nachholen) → Tages-Challenge → Wochen-Challenge → fertig ----------
let NEXT=null;
function nextUp(){if(JAN())return janNext();if(window.jReady&&janVorOk())return janVor();const t=todayK(),y=addDays(t,-1),tw=planFor(t),st=compute(),tDone=!!(state.days[t]&&state.days[t].done),yMiss=y>=MYS()&&st.log[y]==="miss"&&!(state.days[y]&&state.days[y].done);
  const wo=(w,lab,extra)=>Object.assign({k:"w",w,lab:lab.replace("{m}",wMin(w)),sub:W[w].t+(W[w].chair?" · 🪑 Stuhl":"")+(W[w].towel?" · 🧺 Handtuch":"")},extra||{});
  const cs=todaysChal(),dc=cs[0],wc=cs[1],E=k=>state.ch&&state.ch[k],ok=k=>!!(E(k)&&!E(k).failed);
  const cDay=!ok(dc.id)&&!dc.so?{k:"c",c:dc,lab:(E(dc.id)?"↻ Nochmal: ":"⚡ Tages-Challenge: ")+dc.n+" (+"+dc.p+")",sub:dc.d}:null;
  const wn=weekCount(wc.id.slice(2)),mk=mkChal(),cWeek=!wdOk(t)&&weekOpen()&&weekPts(wc.id.slice(2))<5?{k:"c",c:wc,lab:"⚡ Wochen-Challenge: "+wc.n,sub:"Tag "+(wn+1)+" · "+wkRule(wc.id.slice(2)).t+" · "+wc.d}:null;
  if(tw&&!tDone)return wo(tw,"▶ Workout starten · {m} Min");
  if(!tw&&soMiss())return {k:"s",lab:"↺ "+wdName(soMiss())+" nachholen (+4 zurück)",sub:"Upper Body · 11 Min oder eigenes Workout"};
  if(!tw&&!tDone)return {k:"s",lab:"🧩 Sonntag: dein Wunsch-Workout"+(AFT()?"":" (+1)"),sub:"Upper Body · 11 Min oder eigenes Workout · freiwillig"};
  if(!AFT()){if(cDay)return cDay;if(cWeek)return cWeek}
  if(!tw)return {k:"s",fin:1,lab:"▶ Jetzt aus Spaß weiter trainieren",sub:"✅ Sonntag erledigt · geile Workouts warten auf dich"};
  return wo(tw||"K","▶ Jetzt aus Spaß weiter trainieren",{fin:1,sub:"✅ Heute alles erledigt · geile Workouts warten auf dich"})}
// ---------- Nachholen: eigener gelber Knopf unter dem Workout, jeder Punkt einzeln wählbar oder weglassbar (2.12.2026) ----------
function nhList(){if(JAN())return [];const t=todayK(),y=addDays(t,-1),st=compute(),tDone=!!(state.days[t]&&state.days[t].done),tw=planFor(t),L=[];
  const yMiss=y>=MYS()&&st.log[y]==="miss"&&!(state.days[y]&&state.days[y].done);
  if(yMiss&&tw&&!ls("skipw:"+t,0))L.push({id:"w",lab:"🏋️ Workout von gestern · +4 zurück",sub:tDone?"aus −3 wird +1":"erst das heutige Workout machen – danach zählt das nächste für gestern",ok:tDone,go:()=>overview(planFor(y)||"K")});
  const dc=todaysChal()[0],ok=k=>state.ch&&state.ch[k]&&!state.ch[k].failed;
  if(!AFT()&&dc.so&&!ok(dc.id))L.push({id:"d",lab:"⚡ Tages-Challenge vom "+parse(dc.id.slice(2)).toLocaleDateString("de-DE",{weekday:"long"})+" · +1",sub:dc.n,ok:true,go:()=>{curChal=dc;W.C={t:dc.n,s:chalSteps(dc)};start("C")}});
  const mk=mkChal();if(mk&&!ls("skipm:"+t,0))L.push({id:"m",lab:"⚡ Wochen-Challenge von gestern",sub:mk.n+" – damit die Woche noch zählt",ok:true,go:()=>{curChal=mk;W.C={t:mk.n,s:chalSteps(mk)};start("C")}});
  return L}
function nhPaint(){const b=$("bNach");if(!b)return;const L=nhList();b.style.display=L.length?"":"none";if(!L.length)return;
  $("bNachT").textContent="↺ Verpasstes nachholen ("+L.length+")";$("bNachS").textContent=L.map(x=>x.lab.split(" · ")[0].replace(/^\S+ /,"")).join(" · ")+" · freiwillig";b.onclick=nhOpen}
function nhOpen(){let el=$("nhM");if(!el){el=document.createElement("div");el.id="nhM";el.style.cssText="display:none;position:fixed;inset:0;z-index:21;background:rgba(0,0,0,.75);align-items:center;justify-content:center;padding:16px";document.body.appendChild(el)}
  const L=nhList();if(!L.length){el.style.display="none";return}
  el.innerHTML='<div class="card" style="max-width:400px;width:100%;max-height:90vh;overflow-y:auto"><h2 style="margin:0 0 4px;font-size:20px">↺ Verpasstes nachholen</h2><div class="note" style="margin-bottom:6px">Alles freiwillig – such dir aus, was du machen willst. Weglassen kostet nichts extra.</div>'
    +L.map(x=>'<div style="background:#2a2e37;border-radius:12px;padding:12px;margin-top:8px"><b>'+x.lab+'</b><div style="font-size:13px;color:var(--mut);margin:3px 0 8px">'+x.sub+'</div>'
      +(x.ok?'<button data-g="'+x.id+'" style="width:auto;padding:9px 14px;margin-right:6px;background:var(--acc);color:#06210f;border:0;border-radius:10px;font-weight:700;cursor:pointer">▶ Machen</button>':'<button data-t="1" style="width:auto;padding:9px 14px;margin-right:6px;background:var(--acc);color:#06210f;border:0;border-radius:10px;font-weight:700;cursor:pointer">▶ Erst heutiges Workout starten</button>')+'<a class="undo" style="display:inline" data-s="'+x.id+'">Weglassen</a></div>').join("")
    +'<button class="chip" id="nhX" style="width:100%;margin-top:12px">Schließen</button></div>';
  el.style.display="flex";$("nhX").onclick=()=>{el.style.display="none"};
  el.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{const x=L.find(y=>y.id===b.dataset.g);el.style.display="none";x.go()});
  el.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{el.style.display="none";const bt=$("bToday");if(bt)bt.click()});
  el.querySelectorAll("[data-s]").forEach(a=>a.onclick=()=>{const id=a.dataset.s,t=todayK();lsSet(id==="w"?"skipw:"+t:id==="m"?"skipm:"+t:"skipd:"+t,1);toast("Weggelassen 👍");renderMenu();nhOpen()})}
function wMin(w){const l=isPlan(w)?orderFor(w,todayK()):W[w].s;let t=25;l.forEach((x,i)=>{t+=x[1]+(i<l.length-1?x[2]:0)});return Math.max(1,Math.round(t/60))}
// 13.12.2026: Startknopf startet direkt. Nur wenn Stuhl/Handtuch gebraucht werden: eine kurze Frage, Übungsliste zum Aufklappen
function exGroup(l){const g=[];l.forEach(x=>{const n=EX[x[0]].n.replace(/ – .*/,""),p=g[g.length-1];if(p&&p.n===n&&p.s===x[1])p.c++;else g.push({n,s:x[1],c:1})});return g}
function overview(w){const l=isPlan(w)?orderFor(w,todayK()):W[w].s,need=[];
  if(W[w].chair)need.push("🪑 Stuhl");if(W[w].towel)need.push("🧺 Handtuch (ca. 1 m)");
  if(!need.length){start(w);return}
  const li=exGroup(l).map(x=>'<li>'+x.n+' <span style="color:var(--mut)">'+(x.c>1?x.c+' × ':'')+x.s+' s</span></li>').join("");
  ask('<b>'+W[w].t+' · '+wMin(w)+' Min'+(easy?' · leicht':'')+'</b><div style="margin:6px 0;color:var(--warn)">Du brauchst: '+need.join(" · ")+'</div>'+
    '<details style="text-align:left;font-size:14px"><summary>Übungen anzeigen</summary><ol style="margin:6px 0 0 20px;line-height:1.35;max-height:40vh;overflow:auto">'+li+'</ol></details>',()=>start(w),null,"▶ Los","Abbrechen")}
function goNext(n){n=n||NEXT||nextUp();if(n.go){n.go();return}if(n.fin){moreOpen(n);return}if(n.k==="s"){const ub=typeof XW!=="undefined"&&XW.find(x=>x.id==="ub3");if(ub&&!n.fin)ask("🧩 <b>Dein Sonntags-Workout</b> (+1)",()=>xwStart(ub,0,1),spOpen,"🏋️ Upper Body · 11 Min","🧩 Selbst zusammenstellen");else spOpen();return}if(n.k==="c"){curChal=n.c;W.C={t:n.c.n,s:chalSteps(n.c)};start("C")}else overview(n.w)}
// 13.12.2026: höchstens EIN Pop-up, das von selbst aufgeht, pro App-Start (Rest als Hinweis auf der Startseite)
let APOP=false;const mVis=()=>getComputedStyle($("modal")).display!=="none"||!!($("duM")&&$("duM").style.display==="flex")||!!($("jrM")&&$("jrM").style.display==="flex")||!!(window.WKvis&&WKvis());
function autoTry(fn){if(APOP||running||mVis())return;fn();if(mVis())APOP=true}
window.autoTry=autoTry;
function ask(txt,yes,no,ly,ln){$("mTxt").innerHTML=txt;$("mYes").textContent=ly||"Ja";$("mNo").textContent=ln||"Abbrechen";$("modal").style.display="flex";$("mYes").onclick=()=>{$("modal").style.display="none";yes()};$("mNo").onclick=()=>{$("modal").style.display="none";if(no)no()}}
function dayTap(k){return;
  const t=todayK(),y=addDays(t,-1);
  if(k<MYS())return;
  if(k===t&&!(state.days[t]&&state.days[t].done))ask("Heute ohne Coach trainiert und <b>ehrlich</b> erledigt? Dann abhaken (+1).",()=>{RUN_D=null;markDay("manual")});
  else if(k===y&&compute().log[y]==="miss")ask("Gestern hast du verpasst. Hast du es heute <b>wirklich nachgeholt</b>? (+4 zurück, aus −3 wird +1)",()=>{state.days[y]={done:true,at:t,w:"manual"};afterMark("nach")});
}
// Workout abschließen: zuerst heute, dann gestern nachholen
let soDay="";
// offener Nachhol-Tag am Sonntag (Datum) oder ""
function soMiss(){const t=todayK();if(JAN())return "";if(t>CH_END)return "";if(parse(t).getDay()!==0||t<MYS())return "";if(Object.keys(state.days).some(k=>k!==t&&state.days[k]&&state.days[k].done&&state.days[k].at===t))return "";const L=compute().log;for(let i=1;i<=6;i++){const k=addDays(t,-i);if(k<MYS())break;if(L[k]==="miss")return k}return ""}
const wdName=k=>parse(k).toLocaleDateString("de-DE",{weekday:"long"});
// Es zählt der Tag, an dem das Workout gestartet wurde (z. B. Start 23:55, fertig 0:10 → zählt für gestern), max. 3 Std.
let RUN_D=null,RUN_T=0;
const runDay=()=>RUN_D&&RUN_D<todayK()&&Date.now()-RUN_T<108e5?RUN_D:todayK();
function markDay(w){
  if(JAN())return janMark(w);
  const t=runDay(),y=addDays(t,-1);
  if(t<MYS()){afterMark(null);return}
  const D=()=>easy?{done:true,at:t,w,e:1}:{done:true,at:t,w};
  // Sonntag = Nachhol-Tag: das erste Workout holt einen verpassten Tag der Woche nach (aus −3 wird +1), nur einer pro Sonntag
  if(parse(t).getDay()===0){const used=Object.keys(state.days).some(k=>k!==t&&state.days[k]&&state.days[k].done&&state.days[k].at===t);
    if(!used){const L=compute().log;for(let i=1;i<=6;i++){const k=addDays(t,-i);if(k<MYS())break;if(L[k]==="miss"){state.days[k]=D();soDay=k;return afterMark("so")}}}
    if(!(state.days[t]&&state.days[t].done)){state.days[t]=D();return afterMark("today")}
    return afterMark("extra")}
  if(!(state.days[t]&&state.days[t].done)){state.days[t]=D();return afterMark("today")}
  if(y>=MYS()&&compute().log[y]==="miss"){state.days[y]=D();return afterMark("nach")}
  return afterMark("extra");
}
let lastMs=[];
function afterMark(kind){
  const before=compute();const neu=checkMs(before);lastMs=neu;save();renderMenu();
  return {kind,st:before,neu};
}

