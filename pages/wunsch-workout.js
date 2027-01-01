// ---------- Sonntag: Wunsch-Workout aus allen Übungen (max. 10, freie Reihenfolge, Zeit je Übung) ----------
const SP_ITEMS=[["push"],["wallsit"],["split",["splitL","splitR"]],["palms"],["bridge"],["dips"],["bridge1",["bridge1L","bridge1R"]],["tpull"],["pike"],["revplank"],["plank"],["burst"],["row"],["trow"],["yhold"],["wy"],["curl"],["hollow"],["deadbug",["deadbugL","deadbugR"]],["side",["sideL","sideR"]],["birddog",["birddogL","birddogR"]],["squat"],["calf"],["hip",["hipL","hipR"]],["chest"]];
let SP_MAX=10;const SP_MIN=360,SP_TIMES=[20,30,45,60,90];
let spSel=ls("spSel",[]);spSel=Array.isArray(spSel)?spSel:[];
const spIt=id=>SP_ITEMS.find(i=>i[0]===id),spExs=id=>{const i=spIt(id);return i[1]||[i[0]]};
const spName=id=>EX[spExs(id)[0]].n.replace(/ – .*/,"")+(spIt(id)[1]?" (beide Seiten)":"");
function spDef(id){const x=spExs(id)[0];if(x==="burst")return 5;const v=singleSec(x);return EX[x].hold?Math.max(20,v):Math.max(30,v)}
function spSteps(){const s=[];spSel.forEach((it,i)=>{const last=i===spSel.length-1;
  if(it.id==="burst"){for(let r=0;r<5;r++)s.push(["burst",5,r<4?15:(last?0:30)]);return}
  const xs=spExs(it.id);xs.forEach((x,j)=>s.push([x,it.sec,j<xs.length-1?10:(last?0:20)]))});return s}
function spTotal(){let t=25;spSteps().forEach(x=>t+=x[1]+x[2]);return t}
const spSun=()=>isRest(todayK());
function spOpen(){SP_MAX=spSun()?10:15;spSel=spSel.filter(x=>x&&SP_ITEMS.some(i=>i[0]===x.id)).slice(0,SP_MAX);$("spH").textContent=spSun()?"🧩 Dein Sonntags-Workout":"🧩 Eigenes Workout";$("spSub").textContent=spSun()?"Bis zu 10 Übungen antippen – in der Reihenfolge, wie du sie machen willst. Zeit pro Übung: auf ⏱ tippen. Für den Sonntagspunkt (+1) mind. 6 Min Die 🔥-Serie reißt sonntags nie.":"1 bis 15 Übungen antippen – Halten, Wiederholungen, Cardio oder Dehnen, in deiner Reihenfolge. Zeit pro Übung: auf ⏱ tippen. Nur für dich, zählt nicht für Punkte.";spRender();$("spick").style.display="block";$("spick").scrollTop=0}
function spRender(){
  $("spList").innerHTML=SP_ITEMS.map(([id])=>{const n=spSel.findIndex(x=>x.id===id),it=spSel[n],x=spExs(id)[0];
    const need=/^(dips|x_dipsr|x_bss|x_bssh)$/.test(x)?" 🪑":x==="x_rdl"?" 🍺":["trow","curl","tpull"].includes(x)?" 🧺":"";
    return '<div data-k="'+id+'" class="'+(it?"on":"")+'">'+(it?'<span class="nr">'+(n+1)+'</span>':'')+'<svg class="sk pksk" viewBox="0 0 200 110">'+skSvg(x,"e")+'</svg><b>'+spName(id)+need+'</b>'+
      (it?'<span class="sec" data-t="'+id+'">⏱ '+(id==="burst"?"5 × 5 s":it.sec+" s"+(spIt(id)[1]?" je Seite":""))+(id==="burst"?"":" ↻")+'</span>':'<small><span data-i="'+x+'">ℹ️ Erklärung</span></small>')+'</div>'}).join("");
  $("spList").querySelectorAll("div[data-k]").forEach(el=>el.onclick=ev=>{const id=el.dataset.k,d=ev.target.dataset||{};
    if(d.i){if(!(window.spInfo&&spInfo(d.i)))showDetail(d.i);return}
    if(d.t){const it=spSel.find(x=>x.id===id);if(it&&id!=="burst"){const i=SP_TIMES.indexOf(it.sec);it.sec=SP_TIMES[(i+1)%SP_TIMES.length]}}
    else{const n=spSel.findIndex(x=>x.id===id);if(n>=0)spSel.splice(n,1);else if(spSel.length>=SP_MAX){ask("Maximal "+SP_MAX+" Übungen – tippe erst eine gewählte an, um sie zu entfernen.",()=>{},null,"Okay","Schließen");return}else spSel.push({id,sec:spDef(id)})}
    lsSet("spSel",spSel);spRender()});
  const tot=spTotal(),n=spSel.length,ok=tot>=SP_MIN;
  $("spGoT").textContent=n?"▶ Start · "+n+(n===1?" Übung":" Übungen")+" · ca. "+Math.max(1,ok?Math.round(tot/60):Math.floor(tot/60))+" Min":"Übungen auswählen";
  $("spGoS").textContent=!n?"0 von "+SP_MAX+" gewählt":!spSun()?n+" von "+SP_MAX+" · zählt nicht für Punkte":ok?(n+" von "+SP_MAX+" · zählt für den Sonntagspunkt"):"Noch zu kurz für den Punkt (mind. 6 Min) – mehr Übungen oder Zeit ↻ antippen. Starten geht trotzdem.";
  $("spGo").className="wbtn today"+(n&&!ok&&spSun()?" ch":"")}
$("bOwn").onclick=spOpen;$("bMore").onclick=()=>{$("done").style.display="none";$("menu").style.display="block";renderMenu();moreOpen()};
// 12.12.2026: nach dem Tagesworkout – freiwillig weitertrainieren: Upper Body, Zufall, eigenes Workout, Rekorde
let moreN=null;
function moreOpen(n){moreN=n||null;if(typeof XW!=="undefined")document.querySelectorAll("#more [data-xw]").forEach(s=>{const w=XW.find(x=>x.id===s.dataset.xw);if(w&&!/Min$/.test(s.textContent))s.textContent+=" · "+Math.max(1,Math.round(xwSec(w)/60))+" Min"});const ub=typeof XW!=="undefined"&&XW.find(x=>x.id==="ub3");$("mUB").style.display=ub?"block":"none";$("mBB").style.display=typeof XW!=="undefined"&&XW.find(x=>x.id==="bb8")?"block":"none";$("mB2").style.display=typeof XW!=="undefined"&&XW.find(x=>x.id==="bb6")?"block":"none";$("mLS").style.display=typeof XW!=="undefined"&&XW.find(x=>x.id==="ls6")?"block":"none";$("mAgain").style.display=n&&n.k==="w"&&n.w?"block":"none";$("more").style.display="block"}
const moreClose=()=>{$("more").style.display="none"};
$("moreX").onclick=moreClose;$("more").onclick=e=>{if(e.target.id==="more")moreClose()};
$("mUB").onclick=()=>{moreClose();const ub=XW.find(x=>x.id==="ub3");xwStart(ub,0)};
$("mRnd").onclick=()=>{moreClose();spRandom();spOpen()};$("mBB").onclick=()=>{moreClose();const w=XW.find(x=>x.id==="bb8");if(w)xwStart(w,0)};$("mB2").onclick=()=>{moreClose();const w=XW.find(x=>x.id==="bb6");if(w)xwStart(w,0)};$("mB3").onclick=()=>{moreClose();const w=XW.find(x=>x.id==="bw5");if(w)xwStart(w,0)};
$("mOk").onclick=()=>{moreClose();const w=XW.find(x=>x.id==="ok3");if(w)xwStart(w,0)};
[["mRf","rf7"],["mLd","ld6"],["mBk","bk3"]].forEach(([b,i])=>{$(b).onclick=()=>{moreClose();const w=XW.find(x=>x.id===i);if(w)xwStart(w,0)}});
$("mSm").onclick=()=>{moreClose();const w=XW.find(x=>x.id==="sm6");if(w)xwStart(w,0)};
// 25.12.2026 (Max): Plan Januar – je Tag Klassik oder Kettlebell, dazu ein Fokus-Workout pro Woche (freiwillig, ohne Punkte)
$("mJan").onclick=()=>{const b=$("mJanW"),on=b.style.display==="none";b.style.display=on?"block":"none";if(!on||b.dataset.ok)return;b.dataset.ok=1;
  const KB=[["Start 1",8],["Start 2",9],["Start 3",10],["Start 4",11],["Start 5",12],["Start 6",13],["Basics",4],["Ganzkörper",0],["Bauch",2],["Power-Mix",3],["Atlas",6],["Dreh-Mix",5]],FO=["rf7","bk3","ld6","ub3"],W=i=>XW.find(x=>x.id===i),
    c=(a,t,s)=>'<button class="chip" style="margin:0;padding:10px 6px;font-size:15px;width:100%" '+a+'><b>'+t+'</b><br><span class="note">'+s+'</span></button>',mi=w=>Math.round(xwSec(w)/60)+" Min";
  b.innerHTML='<p class="note" style="margin:0 0 8px">Mo, Mi, Fr: such dir Klassik oder Kettlebell aus. '+(JAN()?'Zählt am Trainingstag, am Tag danach und sonntags zum Nachholen.':'Schon jetzt zum Ausprobieren, ohne Punkte.')+'</p>'+[0,1,2,3].map(w=>'<p style="margin:14px 0 6px"><b>Woche '+(w+1)+'</b></p>'+[0,1,2].map(d=>'<div style="display:grid;grid-template-columns:62px 1fr 1fr;gap:8px;align-items:center;margin:0 0 8px"><span class="note">'+["Mo","Mi","Fr"][d]+" "+(4+w*7+d*2)+'.1.</span>'+c('data-x="kj'+(w+1)+"abc"[d]+'"',"Klassik "+"ABC"[d],mi(W("kj"+(w+1)+"abc"[d])))+c('data-kb="'+KB[w*3+d][1]+'"',KB[w*3+d][0],"Kettlebell · 20 Min")+'</div>').join("")+'<div style="display:grid;grid-template-columns:62px 1fr;gap:8px;align-items:center"><span class="note">Fokus</span>'+c('data-x="'+FO[w]+'"',W(FO[w]).n,mi(W(FO[w]))+" · Tag frei wählbar")+'</div>').join("");
  b.querySelectorAll("[data-x]").forEach(x=>x.onclick=()=>{moreClose();const w=W(x.dataset.x);if(JAN())(/^kj/.test(w.id)?janKlStart:janFokStart)(w);else xwStart(w,0)});b.querySelectorAll("[data-kb]").forEach(x=>x.onclick=()=>{moreClose();kbAuf(+x.dataset.kb)})};
$("mSki").onclick=()=>{const b=$("mSkiW"),on=b.style.display==="none";b.style.display=on?"grid":"none";if(!on)return;const l=ls("ski",null);b.innerHTML=XW.filter(w=>/^ski/.test(w.id)).map(w=>'<button class="chip" style="margin:0;padding:12px 6px;font-size:16px'+(w.id===l?';outline:2px solid var(--acc)':'')+'" data-s="'+w.id+'"><b>'+w.n.replace("Ski-Fit ","")+'</b><br><span class="note">'+Math.round(xwSec(w)/60)+' Min'+(w.id===l?" · zuletzt":"")+'</span></button>').join("");b.querySelectorAll("[data-s]").forEach(x=>x.onclick=()=>{const w=XW.find(y=>y.id===x.dataset.s);lsSet("ski",w.id);b.style.display="none";moreClose();xwStart(w,0)})};
$("mLS").onclick=()=>{moreClose();const w=XW.find(x=>x.id==="ls6");if(w)xwStart(w,0)};
$("mOwn").onclick=()=>{moreClose();spOpen()};
$("mRek").onclick=()=>{moreClose();rekOpen("r")};
$("mAgain").onclick=()=>{moreClose();if(moreN&&moreN.w)overview(moreN.w)};
// Zufalls-Workout: 8 Kraft-/Cardio-Übungen gemischt (nie 2× dieselbe Familie hintereinander) + 2 Dehnübungen zum Schluss
function spIsStretch(id){const x=spExs(id)[0].replace(/[LR]$/,"");return typeof LIBK!=="undefined"&&LIBK[x]&&LIBK[x].m==="s"||/^(hip|chest|russ)/.test(id)}
function spRandom(){const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const pool=SP_ITEMS.map(i=>i[0]).filter(id=>!/^(burst|trow|curl|tpull|dips|x_dipsr|x_bss|x_bssh|x_rdl)$/.test(id)),st=sh(pool.filter(spIsStretch)),mv=sh(pool.filter(id=>!spIsStretch(id)));
  const fam=id=>id.replace(/^x_/,"").replace(/1?[LR]?$/,"").replace(/\d+$/,"").slice(0,4),pick=[];
  for(const id of mv){if(pick.length>=8)break;if(pick.length&&fam(pick[pick.length-1])===fam(id))continue;if(pick.some(p=>fam(p)===fam(id)))continue;pick.push(id)}
  spSel=[...pick,...st.slice(0,2)].map(id=>({id,sec:spDef(id)}));lsSet("spSel",spSel)}
$("spX").onclick=()=>{$("spick").style.display="none"};$("spRnd").onclick=()=>{spRandom();spRender()};$("spClr").onclick=()=>{spSel=[];lsSet("spSel",spSel);spRender()};
$("spGo").onclick=()=>{if(!spSel.length)return;const l=spSteps(),xs=l.map(x=>x[0]),ok=spTotal()>=SP_MIN;
  W.S={t:"Sonntags-Workout",chair:xs.some(x=>/^(dips|x_dipsr|x_bss|x_bssh)$/.test(x)),towel:xs.some(x=>["trow","curl","tpull"].includes(x)),s:l};
  $("spick").style.display="none";
  const go=()=>!spSun()?(W.S.t="Eigenes Workout",start("S",true)):ok?startChk("S"):ask("Unter 6 Minuten gibt es keinen Sonntagspunkt. Trotzdem so starten?",()=>start("S",true),spOpen,"Ja, ohne Punkt","Zurück zur Auswahl");
  go()};
$("bToday").onclick=()=>goNext();
function startChk(k){const w=W[k]||{},need=[];if(w.chair)need.push("🪑 einen <b>stabilen Stuhl oder Hocker</b> (ohne Rollen, am besten an die Wand)");if(w.towel)need.push("ein <b>normales Handtuch</b> (ca. 50 × 100 cm, kein kleines Gästehandtuch – es muss im Sitzen um beide Füße reichen; wer groß ist, nimmt ein Duschtuch, ca. 140 cm)");
  if(need.length)ask("Für dieses Workout brauchst du "+need.join(" und ")+". Bereit?",()=>start(k));else start(k)}
$("bEasy").onclick=()=>{if(!running||easy)return;const was=paused;paused=true;musOn(false);say([],true);
  const go=()=>{if(!was){paused=false;lastTick=Date.now();musOn(steps[idx]&&steps[idx].type==="work")}};
  ask("<b>Leichter weitermachen?</b><br>Ab der nächsten Übung: kürzere Haltezeiten, längere Pausen, Plank 2 × 30 s statt 60 s am Stück, Liegestütz halten 2 × 10 s statt 20 s (ob auf den Knien oder normal, entscheidest du).<br><br>Dafür gibt es heute <b>1 Punkt weniger</b> (+2 statt +3). Gilt für den Rest dieses Workouts.",
   ()=>{easy=1;if(curW==="J")janLeicht(steps,idx+1);else easify(steps,idx+1);$("bEasy").style.display="none";go();say([{t:"Okay, leichte Variante. Kürzere Haltezeiten, längere Pausen. Dranbleiben zählt!",k:[]}])},go,"Ja, leichter","Nein, weiter so")};
