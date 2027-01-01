// ---------- Challenges ----------
const DAILY=[
 {n:"Plank-Marathon",d:"3 × 45 s Plank, 30 s Pause.",p:2,ex:"plank",sec:45,sets:3,rest:30},
 {n:"Liegestütz-Halten",d:"3 × 20 s Liegestütz halten, 30 s Pause (Knie erlaubt).",p:2,ex:"push",sec:20,sets:3,rest:30},
 {n:"Bridge-Brenner",d:"3 × 45 s Glute Bridge halten, 30 s Pause.",p:2,ex:"bridge",sec:45,sets:3,rest:30},
 {n:"Hollow-Hölle",d:"3 × 20 s Hollow Body, 30 s Pause.",p:2,ex:"hollow",sec:20,sets:3,rest:30},
 {n:"Seitstütz-Duell",d:"3 × 30 s pro Seite, 20 s Pause.",p:2,ex:["sideL","sideR"],sec:30,sets:3,rest:20},
 {n:"Ausfallschritt-Ausdauer",d:"3 × 30 s pro Bein, 30 s Pause zwischen den Beinen.",p:2,ex:["splitL","splitR"],sec:30,sets:3,rest:30,mid:30},
 {n:"Y-Halten für den Rücken",d:"3 × 30 s Y-Halten, 30 s Pause.",p:2,ex:"yhold",sec:30,sets:3,rest:30},
 {n:"Wandsitz-Wahnsinn",d:"3 × 45 s Wandsitzen, 30 s Pause.",p:2,ex:"wallsit",sec:45,sets:3,rest:30},
 {n:"Kniebeugen-Keller",d:"3 × 40 s Kniebeuge halten, 30 s Pause.",p:2,ex:"squat",sec:40,sets:3,rest:30},
 {n:"Rücken-Brenner",d:"3 × 30 s Ellbogen-Drücken, 30 s Pause.",p:2,ex:"row",sec:30,sets:3,rest:30},
 {n:"Burst-Feuerwerk",d:"3 × 15 s Türrahmen mit voller Kraft, 30 s Pause.",p:2,ex:"burst",sec:15,sets:3,rest:30},
 {n:"Ruder-Regatta",d:"3 × 30 s Handtuch-Rudern, 30 s Pause.",p:2,ex:"trow",sec:30,sets:3,rest:30},
 {n:"Bizeps-Beton",d:"3 × 30 s Bizeps-Halten mit Handtuch, 30 s Pause.",p:2,ex:"curl",sec:30,sets:3,rest:30},
 {n:"Zerreißprobe",d:"3 × 30 s Handtuch auseinanderziehen, 30 s Pause.",p:2,ex:"tpull",sec:30,sets:3,rest:30}
];
const WEEKLY=[
 {n:"Plank-Woche",d:"3 × 60 s Plank, 30 s Pause – jeden Tag hier neu starten.",p:5,ex:"plank",sec:60,sets:3,rest:30,g:"core"},
 {n:"Wandsitz-Woche",d:"3 × 60 s Wandsitzen, 30 s Pause – jeden Tag hier neu starten.",p:5,ex:"wallsit",sec:60,sets:3,rest:30,g:"beine"},
 {n:"Liegestütz-Woche",d:"3 × 30 s Liegestütz halten (Knie erlaubt), 30 s Pause – jeden Tag hier neu starten.",p:5,ex:"push",sec:30,sets:3,rest:30,g:"brust"},
 {n:"Bridge-Woche",d:"3 × 60 s Glute Bridge halten, 30 s Pause – jeden Tag hier neu starten.",p:5,ex:"bridge",sec:60,sets:3,rest:30,g:"po"},
 {n:"Rücken-Finale",d:"3 × 40 s Y-Halten, 30 s Pause – jeden Tag hier neu starten.",p:5,ex:"yhold",sec:40,sets:3,rest:30,g:"ruecken"}
];
// Fester Dezember-Plan (29.11.2026): Woche und Tag trainieren nie dieselbe Muskelgruppe, über den Monat ausgewogen
const WPLAN={"2026-11-30":0,"2026-12-07":1,"2026-12-14":2,"2026-12-21":3,"2026-12-28":4};
const DPLAN={"2026-12-01":"Wandsitz-Wahnsinn","2026-12-02":"Rücken-Brenner","2026-12-03":"Liegestütz-Halten","2026-12-04":"Bridge-Brenner","2026-12-05":"Bizeps-Beton","2026-12-06":"Kniebeugen-Keller",
 "2026-12-07":"Plank-Marathon","2026-12-08":"Ruder-Regatta","2026-12-09":"Burst-Feuerwerk","2026-12-10":"Seitstütz-Duell","2026-12-11":"Zerreißprobe","2026-12-12":"Liegestütz-Halten","2026-12-13":"Hollow-Hölle",
 "2026-12-14":"Kniebeugen-Keller","2026-12-15":"Y-Halten für den Rücken","2026-12-16":"Seitstütz-Duell","2026-12-17":"Ausfallschritt-Ausdauer","2026-12-18":"Ruder-Regatta","2026-12-19":"Hollow-Hölle","2026-12-20":"Bridge-Brenner",
 "2026-12-21":"Plank-Marathon","2026-12-22":"Bizeps-Beton","2026-12-23":"Rücken-Brenner","2026-12-24":"Liegestütz-Halten","2026-12-25":"Seitstütz-Duell","2026-12-26":"Zerreißprobe","2026-12-27":"Burst-Feuerwerk",
 "2026-12-28":"Wandsitz-Wahnsinn","2026-12-29":"Plank-Marathon","2026-12-30":"Ausfallschritt-Ausdauer","2026-12-31":"Liegestütz-Halten"};
function dailyFor(t){const n=DPLAN[t];return DAILY.find(x=>x.n===n)||DAILY[hash(t)%DAILY.length]}
// Woche 1 zählt erst ab 1.12. (Di–Sa), die letzte Woche nur bis 31.12. (Mo–Do)
function wkSkip(wk,k){return (k<CH_START&&addDays(wk,6)>=CH_START)||k>CH_END}
function wkDays(wk){const a=[];for(let i=0;i<6;i++){const k=addDays(wk,i);if(!wkSkip(wk,k))a.push(k)}return a}
function wkLabel(wk){const a=wkDays(wk);if(!a.length)return "Mo–Sa";const W=["So","Mo","Di","Mi","Do","Fr","Sa"],f=W[parse(a[0]).getDay()],l=W[parse(a[a.length-1]).getDay()];return f+"–"+l+(wkSkip(wk,addDays(wk,6))?"":", So = Bonus")}
function chalSteps(c){const exs=Array.isArray(c.ex)?c.ex:[c.ex];const s=[];for(let i=0;i<c.sets;i++)exs.forEach((x,j)=>{const last=i===c.sets-1&&j===exs.length-1;s.push([x,c.sec,last?0:(j<exs.length-1?(c.mid||10):c.rest)])});return s}
function wdOk(k){const e=state.ch&&state.ch["wd:"+k];return !!(e&&!e.failed)}
// Wochen-Challenge-Regeln ab 29.11.2026: Mo–Sa Pflicht (+4), Sonntag Bonus (+5). Jeder verpasste Tag ist am Folgetag nachholbar – auch Sonntag am Montag.
function mkChal(){const t=todayK(),y=addDays(t,-1);if(t>CH_END||y<MYS()||wdOk(y))return null;const wk=weekKey(y);for(let k=wk;k<y;k=addDays(k,1))if(!wkSkip(wk,k)&&!wdOk(k))return null;
  return {id:"m:"+y,type:"Wochen-Challenge · gestern nachholen",...weeklyFor(wk),wk}}
function canMk(){return !!mkChal()}
function weekOpen(){const t=todayK(),wk=weekKey(t),y=addDays(t,-1);for(let k=wk;k<y;k=addDays(k,1))if(!wkSkip(wk,k)&&!wdOk(k))return false;return true}
const wkRule=wk=>{const a=wkDays(wk),so=!wkSkip(wk,addDays(wk,6)),n=a.length+(so?1:0),l=wkLabel(wk).split(",")[0];return {n,so,t:l+" = +4"+(so?", mit Sonntag +5":"")}};
function weekPts(wk){const e=state.ch&&state.ch["w:"+wk];return e&&!e.failed?(e.p||0):0}
function weekAward(wk,n,t){for(let i=0;i<6;i++){const k=addDays(wk,i);if(!wkSkip(wk,k)&&!wdOk(k))return 0}const p=(!wkSkip(wk,addDays(wk,6))&&wdOk(addDays(wk,6)))?5:4;if(weekPts(wk)>=p)return 0;state.ch["w:"+wk]={p,n,at:t};return p}
function weekCount(wk){let n=0;for(let i=0;i<7;i++){const e=state.ch&&state.ch["wd:"+addDays(wk,i)];if(e&&!e.failed)n++}return n}
const hash=s=>{let x=0;for(const c of s)x=(x*31+c.charCodeAt(0))>>>0;return x};
function weekKey(k){const d=parse(k);const day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return key(d)}
// Wochen-Challenges in fester Reihenfolge (jede kommt dran): KW ab 23.11. Rücken, 30.11. Plank, 7.12. Liegestütz, 14.12. Bridge, 21.12. Rücken …
function weeklyFor(w){if(w in WPLAN)return WEEKLY[WPLAN[w]];const n=Math.round((parse(w)-parse("2026-11-23"))/6048e5);return WEEKLY[((n%5)+5)%5]}
function todaysChal(){const t=todayK(),w=weekKey(t);
  const wc={id:"w:"+w,type:"Wochen-Challenge ("+wkLabel(w)+")",...weeklyFor(w)};
  if(parse(t).getDay()===0){const m=soChalMiss();
    if(m&&!ls("skipd:"+t,0))return [{id:"d:"+m,type:"Tages-Challenge vom "+parse(m).toLocaleDateString("de-DE",{weekday:"long"})+" nachholen",...dailyFor(m),p:1,so:1},wc];
    return [{id:"d:"+t,type:"Sonntags-Extra",...dailyFor(t),p:1},wc]}
  return [{id:"d:"+t,type:"Tages-Challenge",...dailyFor(t)},wc]}
// Sonntag: erste verpasste Tages-Challenge der Woche (wenn heute noch keine nachgeholt wurde)
function soChalMiss(){const t=todayK();if(parse(t).getDay()!==0)return "";const ch=state.ch||{},ok=k=>ch[k]&&!ch[k].failed;
  if(Object.keys(ch).some(x=>x.slice(0,2)==="d:"&&ok(x)&&ch[x].so&&ch[x].at===t))return "";
  for(let i=6;i>=1;i--){const k=addDays(t,-i);if(k<MYS()||k<CH_START)continue;if(!ok("d:"+k))return k}return ""}
// ---------- Verzicht-Januar (20.12.2026): freiwillig, keine Punkte, nur Abzeichen ----------
const VZ_FROM="2027-01-01",VZ_TO="2027-01-31",VZ_SHOW="2026-12-26";
const VZ={s:{ic:"🍬",t:"Keine Süßigkeiten"},a:{ic:"🍺",t:"Kein Alkohol"}};
const VZB=[{n:7,ic:"🥉",t:"1 Woche clean"},{n:14,ic:"🥈",t:"2 Wochen clean"},{n:21,ic:"🥇",t:"3 Wochen clean"},{n:31,ic:"🏆",t:"Ganzer Januar"}];
function vzGet(){state.ch=state.ch||{};const v=state.ch.vz||{};return {o:Array.isArray(v.o)?v.o.filter(k=>VZ[k]):[],s:Array.isArray(v.s)?v.s:[],a:Array.isArray(v.a)?v.a:[]}}
function vzSet(v){state.ch=state.ch||{};state.ch.vz=v;save();renderVz()}
function vzBadge(n){let b=null;VZB.forEach(x=>{if(n>=x.n)b=x});return b}
function renderVz(){const el=$("vzBox");if(!el)return;const t=todayK();
  if((t<VZ_SHOW&&!ls("vzTest",0))||t>VZ_TO){el.innerHTML="";return}
  const v=vzGet(),live=t>=VZ_FROM,y=addDays(t,-1);
  if(!v.o.length){
    el.innerHTML='<div class="chal"><div class="t">🚫 Verzicht-Januar · freiwillig · keine Punkte, nur Abzeichen</div><b>Machst du im Januar mit?</b><p>Jeden Abend kurz abhaken. Um 22 Uhr fragt dich eine Push, falls du es vergessen hast.'+(live?'':' Start: 1. Januar.')+'</p>'
      +Object.keys(VZ).map(k=>'<label style="display:flex;gap:10px;align-items:center;margin:8px 0;font-size:16px"><input type="checkbox" data-vo="'+k+'" style="width:22px;height:22px"> '+VZ[k].ic+' '+VZ[k].t+'</label>').join("")
      +'<button id="vzGo">Mitmachen</button></div>';
    $("vzGo").onclick=()=>{const o=[...el.querySelectorAll("input[data-vo]")].filter(x=>x.checked).map(x=>x.dataset.vo);if(!o.length){toast("Erst mindestens eins anhaken 👆");return}
      const w=vzGet();w.o=o;vzSet(w);toast("Du bist dabei 💪")};return}
  let h='<div class="chal"><div class="t">🚫 Verzicht-Januar · keine Punkte, nur Abzeichen</div>';
  v.o.forEach(k=>{const d=v[k],n=d.length,done=d.includes(t),b=vzBadge(n),nx=VZB.find(x=>x.n>n),yOpen=live&&y>=VZ_FROM&&!d.includes(y);
    h+='<b style="margin-top:10px">'+VZ[k].ic+' '+VZ[k].t+'</b><p><b style="display:inline;font-size:inherit;color:inherit">'+n+'/31 Tage</b>'+(b?' · '+b.ic+' '+b.t:'')+(nx?'<br>Nächstes Abzeichen: '+nx.ic+' '+nx.t+' ab '+nx.n+' Tagen':'')+'</p>'
      +(live?'<button data-vd="'+k+'" '+(done?"disabled":"")+'>'+(done?"✅ Heute geschafft":"Heute geschafft? Abhaken ✅")+'</button>':'<p><small>Startet am 1. Januar.</small></p>')
      +(done?'<a class="undo" data-vu="'+k+'">Doch nicht geschafft? Zurücknehmen</a>':'')
      +(yOpen?'<a class="undo" data-vy="'+k+'">Gestern vergessen abzuhaken? Nachtragen</a>':'')});
  h+='<div class="note" style="margin-top:8px">'+VZB.map(x=>x.ic+" "+x.n).join(" · ")+' · <a class="undo" id="vzEd" style="display:inline">Teilnahme ändern</a></div></div>';
  el.innerHTML=h;
  const upd=(k,day,add)=>{const w=vzGet();w[k]=w[k].filter(x=>x!==day);if(add)w[k].push(day);w[k].sort();const n0=v[k].length;vzSet(w);
    if(add){const b=VZB.find(x=>x.n===w[k].length&&w[k].length>n0);toast(b?b.ic+" Neues Abzeichen: "+b.t+"!":VZ[k].ic+" Stark – Tag "+w[k].length)}};
  el.querySelectorAll("button[data-vd]").forEach(b=>b.onclick=()=>upd(b.dataset.vd,t,true));
  el.querySelectorAll("a[data-vu]").forEach(a=>a.onclick=()=>upd(a.dataset.vu,t,false));
  el.querySelectorAll("a[data-vy]").forEach(a=>a.onclick=()=>upd(a.dataset.vy,y,true));
  $("vzEd").onclick=()=>{ask('<b>Teilnahme ändern</b>'+Object.keys(VZ).map(k=>'<label style="display:flex;gap:10px;align-items:center;margin:10px 0;font-size:16px"><input type="checkbox" data-ve="'+k+'" '+(v.o.includes(k)?"checked":"")+' style="width:22px;height:22px"> '+VZ[k].ic+' '+VZ[k].t+'</label>').join("")+'<span class="note">Abgehakte Tage bleiben gespeichert.</span>',
    ()=>{const w=vzGet();w.o=[...document.querySelectorAll("input[data-ve]")].filter(x=>x.checked).map(x=>x.dataset.ve);vzSet(w)},null,"Speichern")}}
// ---------- Easter Egg: Dauer-Challenge für Gestörte (keine Punkte, nur Abzeichen) ----------
const EGG={n:"Dauer-Plank für Gestörte",d:"2 Min Plank am Stück. Jeden Tag. Warum? Weil du es kannst. Weil du es willst. Weil du ein bisschen gestört bist.",p:0,ex:"plank",sec:120,sets:1,rest:0};
const EGGB=[{n:1,ic:"🥚",t:"Ei gefunden"},{n:7,ic:"🤪",t:"Leicht gestört"},{n:30,ic:"🌀",t:"Komplett gestört"},{n:100,ic:"🧱",t:"Plank-Psycho"}];
function eggCount(ch){return Object.keys(ch||{}).filter(k=>k.slice(0,2)==="e:"&&ch[k]&&!ch[k].failed).length}
function eggBadge(n){let b=null;EGGB.forEach(x=>{if(n>=x.n)b=x});return b}
function eggChal(){return {id:"e:"+todayK(),type:"🥚 Dauer-Challenge",...EGG}}
function renderEgg(){const el=$("eggBox");if(!el)return;const n=eggCount(state.ch);
  if(!ls("egg",0)&&!n){el.innerHTML='<div style="text-align:center;margin:26px 0 6px"><span id="eggT" style="font-size:26px;opacity:.35;cursor:pointer;user-select:none">🥚</span></div>';$("eggT").onclick=()=>{lsSet("egg",1);renderEgg()};return}
  const c=eggChal(),e=state.ch&&state.ch[c.id],done=!!(e&&!e.failed),fail=!!(e&&e.failed),b=eggBadge(n),nx=EGGB.find(x=>x.n>n);
  el.innerHTML='<div class="chal"><div class="t">🥚 Easter Egg · keine Punkte · nur Ehre</div><b>'+c.n+'</b><p>'+c.d+'</p><p><b>'+n+' '+(n===1?"Tag":"Tage")+'</b>'+(b?'<br>'+b.ic+' '+b.t:'')+(nx?'<br><small>Nächstes Abzeichen: '+nx.ic+' '+nx.t+' ab '+nx.n+' Tagen</small>':'')+'</p>'
   +'<button id="eggGo" '+(done?"disabled":"")+'>'+(done?"✅ Heute erledigt – du bist gestört 🤪":fail?"↻ Nochmal versuchen":"▶ 2 Min Plank starten")+'</button>'
   +(done&&e.at===todayK()?'<a class="undo" id="eggU">Doch nicht geschafft? Zurücknehmen oder erneut versuchen</a>':'')
   +'<div class="note" style="margin-top:8px">'+EGGB.map(x=>(n>=x.n?x.ic:"🔒")+" "+x.n).join(" · ")+'</div></div>';
  const g=$("eggGo");if(g)g.onclick=()=>{curChal=eggChal();W.C={t:curChal.n,s:chalSteps(curChal)};start("C")};
  const u=$("eggU");if(u)u.onclick=()=>undoChal(eggChal())}
function renderChal(){if(AFT()){$("chalBox").innerHTML=JAN()?janFokHtml():'<div class="chal"><div class="t">🏁 Dezember-Challenge vorbei</div><b>Tages- und Wochen-Challenges machen Pause</b><p>Weiter geht es mit der Liegestütz-Challenge, dem Easter Egg und dem Minigame.</p></div>';const nt=$("chalBox").nextElementSibling;if(nt&&nt.classList.contains("note"))nt.style.display="none";if(JAN())janFokBind();renderEgg();return}
  const t=todayK(),mk0=mkChal(),mk=mk0&&!ls("skipm:"+t,0)?mk0:null,LIST=todaysChal().concat(mk?[mk]:[]);
  $("chalBox").innerHTML=LIST.map(c=>{const E=k=>state.ch&&state.ch[k];let done=!!(E(c.id)&&!E(c.id).failed),info="",fail=!!(E(c.id)&&E(c.id).failed&&c.id[0]==="d"),pt=c.p;
    if(c.id[0]==="w"){const wk=c.id.slice(2),n=weekCount(wk),tdE=E("wd:"+t),td=!!(tdE&&!tdE.failed),wp=weekPts(wk);fail=!!(tdE&&tdE.failed);pt=wp||c.p;
      const wl=wkDays(wk),so=!wkSkip(wk,addDays(wk,6)),WN=["So","Mo","Di","Mi","Do","Fr","Sa"],rg=wl.length?WN[parse(wl[0]).getDay()]+"–"+WN[parse(wl[wl.length-1]).getDay()]:"Mo–Sa";
      info='<p><b>Fortschritt: '+n+'/'+(wl.length+(so?1:0))+' Tage</b>'+(td?' · heute ✅':fail?' · heute ❌':'')+'<br><small>'+rg+' = +4'+(so?' · mit Sonntag +5':'')+(wp===4?' · '+rg+' geschafft ✅':'')+'</small>'+(!wp&&!weekOpen()?'<br>⚠️ Diese Woche keine Punkte mehr.':'')+'</p>';done=td?(wp>=5?true:"today"):wp>=5}
    if(c.id[0]==="m"){done=false;info='<p>Gestern verpasst – heute zusätzlich machen, dann zählt der Tag noch.</p>'}
    const noPts=c.id[0]==="w"&&!weekPts(c.id.slice(2))&&!weekOpen()&&!done;// 13.12.2026: keine Wochenpunkte mehr → grauer Knopf
    const lab=done===true?"✅ Geschafft (+"+pt+")":done==="today"?"✅ Heute erledigt – morgen wieder":noPts?"Ohne Punkte trainieren":c.id[0]==="m"?"↺ Gestern nachholen":fail?"↻ Nochmal versuchen":"▶ Challenge starten";
    const undo=(done===true&&E(c.id)&&E(c.id).at===t)||done==="today";
    return '<div class="chal"><div class="t">'+c.type+' · +'+(c.id[0]==="d"?c.p:c.id[0]==="w"&&!wkRule(c.id.slice(2)).so?"4":"4/5")+' Punkte</div><b>'+c.n+'</b><p>'+c.d+'</p>'+info+'<button data-c="'+c.id+'" '+(done?"disabled":"")+(noPts?' style="background:#2a2e37;color:var(--fg)"':'')+'>'+lab+'</button>'+(undo?'<a class="undo" data-u="'+c.id+'">Doch nicht geschafft? Zurücknehmen</a>':'')+((c.id[0]==="m"||c.so)&&!done?'<a class="undo" data-sk="'+c.id+'">Überspringen – freiwillig, kein Punktabzug</a>':'')+'</div>'}).join("");
  $("chalBox").querySelectorAll("a[data-sk]").forEach(a=>a.onclick=()=>{lsSet((a.dataset.sk[0]==="m"?"skipm:":"skipd:")+t,1);toast("Übersprungen 👍");renderMenu()});
  $("chalBox").querySelectorAll("a[data-u]").forEach(a=>a.onclick=()=>undoChal(LIST.find(x=>x.id===a.dataset.u)));
  $("chalBox").querySelectorAll("button[data-c]").forEach(b=>b.onclick=()=>{const c=LIST.find(x=>x.id===b.dataset.c);curChal=c;W.C={t:c.n,s:chalSteps(c)};start("C")});
  renderEgg();
}
function undoChal(c){ask("<b>"+c.n+"</b> doch nicht geschafft? Dann wird "+(c.id[0]==="e"?"der Tag":"die Punkte")+" zurückgenommen. Ehrlich währt am längsten 👍<br>Du kannst es direkt nochmal versuchen – oder später.<a class=\"undo\" id=\"uX\">Abbrechen</a>",()=>undoGo(c,true),()=>undoGo(c,false),"↻ Erneut versuchen","Nur zurückgeben");
  $("uX").onclick=()=>{$("modal").style.display="none"}}
function undoGo(c,retry){{const t=todayK();state.ch=state.ch||{};
  if(c.id[0]==="d"||c.id[0]==="e")state.ch[c.id]={p:0,n:c.n,at:t,failed:true};
  else{const dk=c.id[0]==="m"?c.id.slice(2):t,wk="w:"+weekKey(dk),w=state.ch[wk];state.ch["wd:"+dk]={p:0,at:t,failed:true};if(w&&!w.failed){if(parse(dk).getDay()===0){if(w.p===5)w.p=4}else if(w.at===t)state.ch[wk]={p:0,n:c.n,at:t,failed:true}}}
  save();renderMenu();$("done").style.display="none";$("menu").style.display="block";
  if(retry){setTimeout(()=>{curChal=c;W.C={t:c.n,s:chalSteps(c)};start("C")},300)}}}
function chalDone(){const c=curChal,t=runDay();state.ch=state.ch||{};let txt;
  if(c.id[0]==="e"){const n0=eggCount(state.ch);state.ch[c.id]={p:0,n:c.n,at:t};const n=eggCount(state.ch),b=EGGB.find(x=>x.n===n&&n>n0);
    txt="🤪 2 Min Plank – einfach so. Tag <b>"+n+"</b>. Keine Punkte, aber Respekt."+(b?'<br><span style="font-size:20px">'+b.ic+'</span> <b>Neues Abzeichen: '+b.t+'</b>':'');
    return Object.assign(afterMark("chal"),{txt,egg:b})}
  if(c.id[0]==="d"){state.ch[c.id]=c.so?{p:c.p,n:c.n,at:t,so:1}:{p:c.p,n:c.n,at:t};txt=c.so?"↺ Tages-Challenge nachgeholt: <b>+1 Punkt</b><br><small>Noch eine Challenge heute = +1 extra</small>":"⚡ Challenge geschafft: <b>+"+c.p+(c.p===1?" Punkt":" Punkte")+"</b>"}
  else{const isM=c.id[0]==="m",dk=isM?c.id.slice(2):t,wk=isM?weekKey(dk):c.id.slice(2);state.ch["wd:"+dk]=isM?{p:0,at:t,mk:1}:{p:0,at:t};
    const p=weekAward(wk,c.n,t),n=weekCount(wk);
    txt=p?"🏆 Wochen-Challenge: <b>+"+p+" Punkte</b>"+(p===4&&wkRule(wk).so?"<br>Mach am Sonntag noch mit (oder hol ihn Montag nach) – dann werden es +5.":""):(isM?"↺ Gestern nachgeholt! ":"✅ ")+n+" von "+wkRule(wk).n+" Tagen der Wochen-Challenge geschafft."+(isM?"":" Morgen wieder starten!")}
  return Object.assign(afterMark("chal"),{txt});
}
