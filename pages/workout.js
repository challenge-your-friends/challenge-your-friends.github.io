// ---------- Ablauf ----------
let steps=[],idx=0,remain=0,total=0,running=false,paused=false,lastTick=0,timer=null,wl=null,said={},curW="A";
// ---------- Ansagen zeitlich passend machen ----------
// Sprechdauer grob schätzen (Handy-Stimme ca. 13 Zeichen/s bei Tempo 1) – lieber etwas zu lang als abgeschnitten
function txtOf(k){return typeof k==="string"?(TXT[k]||""):(k.t||"")}
function estSec(keys){return keys.reduce((a,k)=>a+txtOf(k).length/(13*(+rate||1.2))+.35,0)}
function introKeys(k,ex){const C=k==="C",X=k==="X",nm=(state.name||"").trim(),ch=W[k]&&W[k].chair,tw=W[k]&&W[k].towel;
  if(X)return ["single","n_"+ex,"c_"+ex];
  // 13.12.2026: wer das Intro schon 3× übersprungen hat, bekommt nur noch die erste Übung angesagt
  if(ls("introSkip",0)>=3&&!(C&&curChal&&curChal.id[0]==="e"))return [{t:(ch?"Stuhl bereit? ":"")+(tw?"Handtuch bereit? ":"")+"Los geht's mit:",k:["ready"]},"n_"+ex,"c_"+ex];
  if(C&&curChal&&curChal.id[0]==="e")return [{t:"Hallo"+(nm?" "+nm:"")+"! Willkommen zur Dauer-Challenge für Gestörte. Zwei Minuten Plank. Einfach so. Weil du es kannst. Mach dich bereit:",k:["hiC","ready"]},"n_"+ex,"c_"+ex];
  return [{t:"Hallo"+(nm?" "+nm:"")+"! Willkommen zu "+(C?"deiner heutigen Challenge":"deinem Workout"+(W[k]?", "+W[k].t:""))+"."+(ch?" Du brauchst einen stabilen Stuhl oder Hocker.":"")+(tw?" Leg dir ein Handtuch bereit, etwa einen Meter lang.":"")+(easy&&isPlan(k)?" Du trainierst heute die leichte Variante.":"")+" Mach dich bereit für die erste Übung:",k:[C?"hiC":"hi"].concat(ch?["chair"]:[],["ready"])},"n_"+ex,"c_"+ex];
}
const STOPMAX={t:"x".repeat(26)};
function restKeys(st,stop){return [stop,"next","n_"+st.ex].concat(st.cue?["c_"+st.ex]:[])}
function fitSpeech(s,from){
  for(let i=from||0;i<s.length;i++){const st=s[i];
    if(st.type==="prep"){st.sec=Math.max(10,Math.ceil(estSec(introKeys(curW,st.ex))+3.5));continue}
    if(st.type!=="rest")continue;
    if(W[curW]&&W[curW].tight&&st.sec<15){st.cue=false;continue} // 20 s an / 10 s Pause: Pausen nicht verlängern
    if(st.cue===undefined)st.cue=st.sec>=15&&!(i>0&&s[i-1].ex===st.ex);
    // Ansage muss fertig sein, bevor "Gleich geht's los" (bei 7 s) bzw. der 3-2-1-Countdown kommt
    const need=estSec(restKeys(st,STOPMAX))+.5;
    if(st.sec>=14||need>st.sec-3){st.gl=Math.ceil(3.5+estSec(["in5","n_"+st.ex]));st.sec=Math.max(st.sec,14,Math.ceil(need+st.gl))}
  }
  return s;
}
// ---------- Reihenfolge: jede Woche neu gemischt (für alle gleich) ----------
const GRP={push:"d",palms:"d",dips:"d",pike:"d",burst:"d",wallsit:"l",split:"l",bridge:"l",squat:"l",calf:"l",row:"z",trow:"z",yhold:"z",wy:"z",curl:"z",tpull:"z",hollow:"c",deadbug:"c",side:"c",birddog:"c",revplank:"c",plank:"c",hip:"s",chest:"s"};
function seedRnd(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return (h>>>0)/4294967296}}
function orderFor(k,day){const src=W[k].s,bl=[];src.forEach(x=>{const f=famOf(x[0]),b=bl[bl.length-1];if(b&&b.f===f&&f!=="push")b.x.push(x.slice());else bl.push({f,x:[x.slice()]})});
  const nEnd=k==="K"?bl.filter(b=>GRP[b.f]==="s").length:1,mid=bl.slice(0,bl.length-nEnd),end=bl.slice(bl.length-nEnd);
  const r=seedRnd(weekKey(day)+k);let best=null,bs=1e9;
  for(let t=0;t<400;t++){const a=mid.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
    let sc=(a[0]&&a[0].f==="burst")?100:0;for(let i=1;i<a.length;i++){if(a[i].f===a[i-1].f)sc+=50;if(GRP[a[i].f]===GRP[a[i-1].f])sc+=1}
    if(sc<bs){bs=sc;best=a}if(!sc)break}
  const all=best.concat(end);all.forEach((b,i)=>{const nb=all[i+1];if(!nb)return;const lx=b.x[b.x.length-1];
    if(b.f!=="burst"&&GRP[b.f]!==GRP[nb.f]&&Math.max(...b.x.map(x=>x[1]))<=30&&lx[2]>15)lx[2]=15});
  const out=[].concat(...all.map(b=>b.x));out.forEach((x,i)=>{if(i===out.length-1)x[2]=0;else if(!x[2])x[2]=30});return out}
function build(k){
  const s=[],cnt={};const w=isPlan(k)?orderFor(k,todayK()):W[k].s;
  s.push({type:"prep",sec:15,ex:w[0][0]});
  w.forEach((x,i)=>{const e=EX[x[0]];let sec=x[1];if(e.hold&&k!=="C")sec+=bonus;
    const fam=x[0]==="wy"?"yhold":x[0].replace(/1?[LR]$/,"");cnt[fam]=(cnt[fam]||0)+1;s.push({type:"work",sec,base:x[1],ex:x[0],set:cnt[fam]});
    if(x[2]>0&&i<w.length-1)s.push({type:"rest",sec:x[2],ex:w[i+1][0]});});
  if(easy&&k==="J")janLeicht(s,0);else if(easy&&isPlan(k))easify(s,0);
  else if(k!=="C"&&bonus>0)s.forEach(st=>{if(st.type==="work"&&EX[st.ex]&&EX[st.ex].hold)st.xb=bonus});
  return fitSpeech(s,0);
}
const isPlan=k=>k==="A"||k==="B"||k==="K";
// Leichte Variante: kürzere Haltezeiten, die gesparte Zeit wandert in die Pause; Plank 2 × 60 s
function easify(s,from){
  for(let i=from;i<s.length;i++){const st=s[i];if(st.type!=="work"||st.ez)continue;const e=EX[st.ex];if(!e.hold)continue;
    st.ez=1;
    if(e.long||st.ex==="push"){const hf=Math.round(st.base/2);st.sec=hf;s.splice(i+1,0,{type:"rest",sec:e.long?20:15,ex:st.ex},{type:"work",sec:hf,base:st.base,ex:st.ex,set:st.set,ez:1});i+=2;continue}
    const n=Math.max(10,Math.round(st.base*.7/5)*5);if(s[i+1]&&s[i+1].type==="rest")s[i+1].sec+=st.base-n;st.sec=n}
  fitSpeech(s,from);
}
async function lock(){try{if(navigator.wakeLock)wl=await navigator.wakeLock.request("screen")}catch(e){}}
// ---------- Schummel-Schutz: Start/Ende beim Server melden ----------
let sidP=null;
async function beginSess(k){for(let i=0;i<3;i++){try{const r=await api("begin",{token,w:k==="S"?"K":k,c:k==="J"?"kl":k==="F"?W.F.xw:k==="C"&&curChal?curChal.id:"",n:k==="C"&&curChal?curChal.n:""});if(r.ok)return r.sid;if(r.err==="unbekannte Aktion")return null;if(r.err==="auth")return "";throw new Error("busy")}catch(e){await new Promise(z=>setTimeout(z,2000))}}return ""}
function pendL(){const l=ls("pend",[]);return Array.isArray(l)?l:[]}
function warnSync(t){setSync(t);const d=$("doneTxt");if(d&&$("done").style.display==="block")d.insertAdjacentHTML("beforeend",'<br><span style="color:var(--warn)">'+t+'</span>')}
const finOn={},fast={};
function finSid(it){if(finOn[it])return;finOn[it]=1;{const l=pendL();if(!l.includes(it)){l.push(it);lsSet("pend",l)}} // gleich merken: geht nicht verloren, wenn die App sofort geschlossen wird
  const pp=String(it).split("|"),sid=pp[0];return api("finish",{token,sid,easy:pp[1]==="1",xs:+pp[2]||0}).then(res=>{if(!res.ok&&res.err==="zu schnell"&&!fast[it]){fast[it]=1;throw new Error("fast")} // Server hat den Start evtl. verspätet verbucht: einmal später nochmal schicken
  if(!res.ok&&!/^(zu schnell|abgelaufen|auth)$/.test(res.err||""))throw new Error("busy"); // Serverfehler: später nochmal schicken
  lsSet("pend",pendL().filter(x=>x!==it));
  if(res.ok){const lc=state.ch||{};state.days=res.data.days||{};state.ch=res.data.ch||{};["rec","zl","tst","aus"].forEach(k=>{if(lc[k])state.ch[k]=lc[k]});lsSet("state",state);renderMenu();setSync("☁️ synchronisiert")}
  else if(res.err==="abgelaufen")api("me",{token}).then(m=>{if(!m.ok)return;applyServer(m);const d=runDay(),x=state.days[d]; // vielleicht zählt es längst und nur die Antwort ging verloren
    if(!(x&&x.done))warnSync("⚠️ Server: Workout-Sitzung abgelaufen, zählt nicht.")}).catch(()=>{});
  else{warnSync(res.err==="zu schnell"?"⚠️ Server: Workout war zu kurz und zählt nicht.":res.err==="abgelaufen"?"⚠️ Server: Workout-Sitzung abgelaufen, zählt nicht.":"⚠️ Server: "+res.err);api("me",{token}).then(m=>{if(m.ok)applyServer(m)}).catch(()=>{})}})
  .catch(()=>{setSync("⚠️ Workout wird nachgereicht");setTimeout(runPend,25000)}).then(()=>{delete finOn[it]})}
function runPend(){if(!token)return;pendL().forEach(finSid)}
window.addEventListener("online",()=>setTimeout(runPend,1500));
// 13.12.2026: nach längerer Pause erst den Stand vom Server holen (sonst überschreibt ein alter Tab neuere Daten)
let hidAt=0;document.addEventListener("visibilitychange",async()=>{if(document.visibilityState==="hidden"){hidAt=Date.now();return}
  if(!token||running||!hidAt||Date.now()-hidAt<120000)return;hidAt=0;try{const r=await api("me",{token});if(r&&r.ok){applyServer(r);loadRank()}}catch(e){}if(pendL().length)runPend()});
// Extra-Sekunden dieses Workouts (Workout-Plus + gemerkte Übungs-Plus + Plus in der Pause) – zählt bei Punktgleichheit, nur auf "Normal"
const xsOf=ez=>ez?0:(steps||[]).reduce((a,st)=>a+(st.type==="work"?Math.max(0,(st.xb||0)+(st.adj||0)+(st.xa||0)):0),0);
const xsSum=(ch,st0)=>{const x=(ch&&ch.xs)||{},a=st0&&st0>CH_START?st0:CH_START;return Object.keys(x).filter(k=>k>=a&&k<=CH_END).reduce((s,k)=>s+(+x[k]||0),0)};
function syncFinish(ez){const pr=sidP;sidP=null;if(!pr||curW==="X")return;const xs=xsOf(ez);pr.then(sid=>{if(sid===null)return;if(!sid){warnSync("⚠️ Beim Start keine Verbindung – dieses Workout konnte nicht gezählt werden.");return}finSid(sid+"|"+(ez?1:0)+"|"+xs)})}
const OFFTXT="📡 <b>Keine Verbindung.</b><br>Ohne Internet zählt das Workout nicht. Verbindung prüfen und nochmal versuchen – oder ohne Punkte trainieren.";
function offMid(k){if(!running)return;paused=true;musOn(false);say([],true);$("bPause").textContent="Weiter ▶";
  ask(OFFTXT,()=>{running=false;clearInterval(timer);musStop();start(k)},()=>{noPts=true;sidP=null;sidV=undefined;paused=false;lastTick=Date.now();$("bPause").textContent="Pause";musOn(steps[idx]&&steps[idx].type==="work")},"Nochmal versuchen","Ohne Punkte trainieren")}
let jsvPass=false,jsvNext=null;
async function start(k,np){if(!np&&k!=="X"&&LDG()){ldPaint();return}if(!LDG()&&jsvOn()&&!jsvPass){const n=new Date().getHours()>=21?0:+ls("jsvSkip",0);jsvNext=[k,np];
    if(n<2)ask("🗓️ <b>Dezember-Feedback offen</b><br>Ca. 3 Minuten – bitte bis <b>31.12.</b> ausfüllen. Du kannst es noch "+(2-n)+"× verschieben und erst trainieren.",jsvOpen,()=>{lsSet("jsvSkip",n+1);jsvPass=true;start(k,np)},"Jetzt ausfüllen","Später – erst trainieren");
    else ask("🗓️ <b>Jetzt bitte erst das Dezember-Feedback!</b><br>Du hast es schon 2× verschoben – ca. 3 Minuten, danach geht's direkt weiter.",jsvOpen,null,"Jetzt ausfüllen","Abbrechen");return}jsvPass=false;if(ls("extmus","")&&Date.now()-ls("extmusT",0)>3*36e5){lsSet("extmus","");try{musBtnLbl()}catch(e){}} // eigene Musik gilt nur für die aktuelle Session (3 Std.)

  const needNet=!!(API_URL&&token&&k!=="X");
  if(needNet&&!np&&navigator.onLine===false){ask(OFFTXT,()=>start(k),()=>start(k,true),"Nochmal versuchen","Ohne Punkte trainieren");return}
  curW=k;noPts=!!np;RUN_D=todayK();RUN_T=Date.now();
  const p=unlockAudio();
  steps=build(k);idx=0;usedL={};sidV=undefined;sidP=(needNet&&!np)?beginSess(k):null;if(sidP){const my=sidP;my.then(sid=>{if(sidP===my){sidV=sid;saveRun()}if(sidP===my&&running&&sid==="")offMid(k)})}
  $("bEasy").style.display=(isPlan(k)||k==="J")&&!easy?"block":"none";pz5=0;setTimeout(pz5Paint,0);$("bPause").textContent="Pause";$("bStop").textContent=k==="C"?"❌ Nicht geschafft":"Stopp";running=true;paused=false;
  $("menu").style.display="none";$("done").style.display="none";$("run").style.display="block";
  lock();
  await p;
  enter();
  lastTick=Date.now();clearInterval(timer);timer=setInterval(tick,100);backGuard();saveRun();
}
function enter(){if($("ldO"))$("ldO").style.display="none";
  const st=steps[idx];said={};remain=st.sec;total=st.sec;
  const e=EX[st.ex];
  $("run").className=st.type;$("bSkip").style.display=st.type==="prep"&&st.sec>8?"block":"none";
  $("phase").textContent=st.type==="work"?"JETZT":st.type==="rest"?"PAUSE":"GLEICH GEHT'S LOS";
  $("ex").textContent=e.n+(st.type==="work"&&W[curW]&&W[curW].reps?(e.hold?" · halten":" · "+W[curW].reps+" Wdh."):"");if(st.type==="work"){if(typeof UBA!=="undefined"&&UBA[st.ex])ubRun($("runSk"),st.ex,()=>steps[idx]!==st||!running);else animSk(st.ex,"s","e",900)}else if(st.type==="rest"&&idx>0&&steps[idx-1].type==="work"&&!(typeof UBA!=="undefined"&&UBA[steps[idx-1].ex])){const pk=steps[idx-1].ex,me=st;animSk(pk,"e","s",700,()=>setTimeout(()=>{if(steps[idx]===me)demoLoop(me)},500))}else demoLoop(st);$("cue").textContent=e.c;
  const works=steps.filter(x=>x.type==="work").length,done=steps.slice(0,idx).filter(x=>x.type==="work").length;
  $("prog").textContent=(st.type==="prep"?"Gleich: 1":"Übung "+Math.min(done+(st.type==="work"?1:0),works))+" von "+works;
  const nx=steps.slice(idx+1).find(x=>x.type==="work");
  $("next").textContent=st.type==="work"?(nx?"Danach: "+EX[nx.ex].n:"Letzte Übung!"):"";
  if(st.type==="work")musWant=musFor(st);
  musOn(st.type==="work"&&!paused);
  if(st.type==="work"){say([isStretch(st.ex)?"los":V("los"+lvOf(st),pk("los_"))],true);beep(1200,.25)}
  else if(st.type==="rest"){beep(500,.3);say(restKeys(st,V("stop"+lvOf(steps[idx-1]),pk("stop_"))),true)}
  else say(introKeys(curW,st.ex),true);
  render();
}
function fmtT(x){x=Math.max(0,Math.ceil(x));return Math.floor(x/60)+":"+String(x%60).padStart(2,"0")}
function render(){$("time").textContent=Math.ceil(remain);$("barf").style.width=(100*(1-remain/total))+"%";
  let r=Math.max(0,remain);for(let i=idx+1;i<steps.length;i++)r+=steps[i].sec;const RW=W[curW]&&W[curW].rounds;let rn="";if(RW){const n=steps.slice(0,idx+1).filter(x=>x.type==="work").length;rn=" · Runde "+Math.min(RW,Math.max(1,Math.ceil((steps[idx].type==="work"?n:n+1)/W[curW].per)))+"/"+RW}
  $("tot").textContent="⏱ Gesamt noch "+fmtT(r)+rn}
function once(k,f){if(!said[k]){said[k]=1;f()}}
// ---------- Schutz: Workout überlebt Neuladen, Zurück-Taste und versehentliches Schließen ----------
let sidV,lastSave=0;
function saveRun(){if(!running)return;lastSave=Date.now();lsSet("run",{d:RUN_D||todayK(),t0:RUN_T,at:Date.now(),k:curW,steps,idx,remain,easy,noPts,chal:curW==="C"?curChal:null,w:/^[XSJF]$/.test(curW)?W[curW]:undefined,sid:sidV,net:!!sidP||sidV!==undefined})}
function clearRun(){try{localStorage.removeItem("run")}catch(e){}}
function pauseNow(){if(running&&!paused){paused=true;musOn(false);$("bPause").textContent="Weiter ▶";say([],true)}saveRun()}
function unpause(){paused=false;lastTick=Date.now();$("bPause").textContent="Pause";musOn(steps[idx]&&steps[idx].type==="work")}
function confirmStop(){if(!running)return;const was=paused;pauseNow();
  ask(curW==="C"?"Challenge <b>nicht geschafft</b>? Dann gibt es keine Punkte – du kannst es später nochmal versuchen.":"⚠️ <b>Workout wirklich abbrechen?</b><br>Dann ist dein Fortschritt weg und das Workout zählt nicht.",
   stop,()=>{if(!was)unpause()},curW==="C"?"Ja, nicht geschafft":"Ja, abbrechen","Nein, weitermachen")}
window.addEventListener("beforeunload",e=>{if(running){saveRun();e.preventDefault();e.returnValue=""}});
// ---------- Android-Zurück-Taste: erst Fenster schließen, dann Startseite, dann 2× zum Beenden ----------
let exitArm=null;
function backGuard(){try{if(!(history.state&&history.state.cyf))history.pushState({cyf:1},"")}catch(e){}}
function isOpen(id){const el=$(id);return !!el&&getComputedStyle(el).display!=="none"}
function undoBar(t,fn){let el=$("undoBar");if(!el){el=document.createElement("div");el.id="undoBar";el.setAttribute("role","status");document.body.appendChild(el)}
  el.innerHTML='<span></span><button type="button">Rückgängig</button>';el.firstChild.textContent=t;el.style.display="flex";clearTimeout(undoBar.t);
  const zu=()=>{el.style.display="none"};el.lastChild.onclick=()=>{clearTimeout(undoBar.t);zu();fn()};undoBar.t=setTimeout(zu,8000)}
function toast(t){let el=$("toast");if(!el){el=document.createElement("div");el.id="toast";el.style.cssText="position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#2a2e37;color:#fff;padding:10px 16px;border-radius:20px;font-size:14px;z-index:99;box-shadow:0 4px 14px rgba(0,0,0,.5);transition:opacity .3s;pointer-events:none";document.body.appendChild(el)}
  el.textContent=t;el.style.opacity="1";clearTimeout(el._t);el._t=setTimeout(()=>el.style.opacity="0",2200)}
function backStep(){
  if(isOpen("modal")){$("mNo").click();return true}
  if(isOpen("rr")){if(typeof RR!=="undefined"&&RR){toast("Rekordversuch läuft – zum Abbrechen den Knopf unten nutzen");return true}
    if($("rrQ"))$("rrQ").click();else $("rr").style.display="none";return true}
  const X=[["jrM","jrX"],["duM",""],["duelO",""],["nhM","nhX"],["jsv","jsvX"],["lwQ",""],["puRun",""],["lwRun",""],["spick","spX"],["more","moreX"],["exd","exdX"],["rekd","rekdX"],["rek","rekX"],["sv","svX"],["fb","fbX"],["rem","remX"],["acc","accX"],["pv","pvX"],["pick","pickX"],["help","helpX"]];
  for(const [o,x] of X)if(isOpen(o)){if(/^(puRun|lwRun)$/.test(o)&&$(o).querySelector("[data-x]")){$(o).querySelector("[data-x]").click();return true}if(o==="lwQ"){$(o).remove();return true}if(x&&$(x))$(x).click();else $(o).style.display="none";return true}
  if(isOpen("login"))return false;
  if(isOpen("done")){$("bBack").click();return true}
  const tb=document.querySelector('#menu .tabs button[data-t="train"]');
  if(tb&&!tb.classList.contains("on")){tb.click();window.scrollTo(0,0);return true}
  if(window.scrollY>200){window.scrollTo({top:0,behavior:"smooth"});return true}
  return false}
window.addEventListener("popstate",()=>{
  if(exitArm){clearTimeout(exitArm);exitArm=null}
  if(running){backGuard();confirmStop();return}
  if(backStep()){backGuard();return}
  // Startseite: einmal Hinweis, beim zweiten Druck schließt Android die App
  toast("Nochmal Zurück drücken zum Schließen");
  exitArm=setTimeout(()=>{exitArm=null;backGuard()},2500)});
function checkResume(){const r=ls("run",null);if(!r)return;
  if(!r.steps||r.steps.some(x=>!(x.sec>0))||!(r.remain>=0&&r.remain!==null)||(r.d!==todayK()&&Date.now()-(r.t0||0)>108e5)||Date.now()-r.at>6*3600e3||r.idx>=r.steps.length){clearRun();return}
  const w=r.steps.filter(x=>x.type==="work").length,dn=r.steps.slice(0,r.idx).filter(x=>x.type==="work").length;
  ask("⏸️ <b>Dein Workout wurde unterbrochen</b> (Übung "+Math.min(dn+1,w)+" von "+w+").<br>Weitermachen, wo du aufgehört hast?",()=>resumeRun(r),()=>clearRun(),"Weitermachen","Verwerfen")}
async function resumeRun(r){curW=r.k;steps=r.steps;idx=r.idx;easy=r.easy||0;noPts=!!r.noPts;usedL={};
  if(r.chal){curChal=r.chal;W.C={t:r.chal.n,s:chalSteps(r.chal)}}
  RUN_D=r.d;RUN_T=r.t0||r.at;if(r.w)W[r.k]=r.w;if(r.k==="X"&&!W.X)W.X={t:"Training",s:[]};
  sidV=r.sid;sidP=r.sid?Promise.resolve(r.sid):null;if(!r.sid&&r.net&&r.sid!==null)noPts=true;
  const p=unlockAudio();
  $("bEasy").style.display=(isPlan(curW)||curW==="J")&&!easy?"block":"none";pz5Paint();$("bStop").textContent=curW==="C"?"❌ Nicht geschafft":"Stopp";
  running=true;paused=true;$("bPause").textContent="Weiter ▶";
  $("menu").style.display="none";$("done").style.display="none";$("run").style.display="block";
  backGuard();lock();await p;
  enter();say([],true);musOn(false);remain=Math.max(1,r.remain);render();
  lastTick=Date.now();clearInterval(timer);timer=setInterval(tick,100);saveRun();
  if(noPts)setSync("⚠️ Start nicht beim Server angekommen – dieses Workout zählt nicht.")}
function tick(){
  const now=Date.now(),dt=(now-lastTick)/1000;lastTick=now;
  if(running&&now-lastSave>1000)saveRun();
  if(!running||paused)return;
  if(dt>2)return;remain-=dt;const st=steps[idx],s=Math.ceil(remain),e=EX[st.ex];
  if(st.type==="work"){
    const late=(st.set||1)>=2,L=lvOf(st),T=useTTS();
    if(T&&total>=20&&st.ex!=="burst"&&total-remain>=3.5)once("fx",()=>{const k=midSay(st,total);if(k)say([k])});
    if(st.ex==="burst"){if(s===3)once("b",()=>say(["alles"],true))}
    else if(e.long){[90,30].forEach(t=>{if(total>t+5&&s===t)once("l"+t,()=>say(["noch"+t,V("ml",pk("ml_"))]))});
      if(total>=60&&[30,90].every(t=>Math.abs(total/2-t)>5)&&remain<=total/2)once("half",()=>say([V("half"+L,pk("half_"))]));
      if(s===10)once("m10",()=>say([T?V("m10"+L):late?pk("m10_"):"n10"],true))}
    else if(total>=20){
      if(remain<=total/2)once("half",()=>{const k=e.hold?V("half"+L,pk("half_")):isStretch(st.ex)?V("ms",pk("ms_")):T?pv("md"):null;if(k)say([k])});
      if(total>=30){if(s===10)once("m10",()=>say([e.hold&&T?V("m10"+L):e.hold&&late?pk("m10_"):T&&!isStretch(st.ex)?pv("d10"):"n10"],true))}
      else if(s===5)once("p5",()=>say([e.hold&&T?V("p5"+L):e.hold&&late?pk("p5_"):T&&!isStretch(st.ex)?pv("d5"):"n5"],true))}
    if(st.ex!=="burst"&&total>=10&&s<=3&&s>=1)once("c"+s,()=>beep(800,.12));
  }else{
    if(st.type==="rest"&&st.gl&&s===st.gl)once("f5",()=>say(["in5","n_"+st.ex],true));
    // In langen Pausen nach der Ansage noch etwas Wissen, wenn es sicher reinpasst
    if(st.type==="rest"&&total>=35&&useTTS()&&VK.w_all&&total-remain>=estSec(restKeys(st,STOPMAX))+1)once("info",()=>{const k=spruch((steps[idx-1]||st).ex,.45);if(k&&remain-8>estSec([k]))say([k])});
    if(s<=3&&s>=1)once("c"+s,()=>{beep(800,.12);say(["n"+s],true)});
  }
  if(remain<=0){idx++;if(idx>=steps.length)finish();else enter();return}
  render();
}
function finish(){
  running=false;clearRun();musStop();clearInterval(timer);beep(1000,.2);setTimeout(()=>beep(1300,.4),250);
  try{if(wl)wl.release()}catch(e){}
  const c0=compute(),p0=c0.pts,ez=easy&&(isPlan(curW)||curW==="J")?1:0;
  try{if(W[curW]&&W[curW].xw&&window.xwCount)xwCount(W[curW].xw)}catch(e){}
  const r=(curW==="X"?{txt:W.X.dt||"🎯 Einzelübung – zählt nicht für Punkte."}:noPts?{txt:curW==="S"&&!spSun()?"🧩 Eigenes Workout geschafft – zählt nicht für Punkte, macht aber stark. 💪":curW==="S"&&spTotal()<SP_MIN?"🧩 Kurzes Wunsch-Workout – unter 6 Min zählt es nicht für den Sonntagspunkt. Stark war es trotzdem.":"📡 Ohne Verbindung trainiert – zählt nicht für Punkte. Stark war es trotzdem."}:curW==="C"?chalDone():markDay(curW))||{};
  setTimeout(()=>syncFinish(ez),300);
  const st=compute(),gain=st.pts-p0,gs=(gain>=0?"+":"")+gain+(Math.abs(gain)===1?" Punkt":" Punkte");
  easy=0;
  let txt="",voice=[];
  if(r.txt)txt=r.txt;
  else if(AFT()&&r.kind!=="nach"&&r.kind!=="extra")txt="✅ Workout geschafft. Gibt XP für dein Level.";
  else if(r.kind==="today")txt="✅ Heute abgehakt: <b>"+gs+"</b>"+(ez?" (leichte Variante)":"")+(XMAS(todayK())?" 🎄":"");
  else if(r.kind==="so"){txt="↺ "+parse(soDay).toLocaleDateString("de-DE",{weekday:"long"})+" nachgeholt: <b>"+gs+" zurückgeholt</b> (aus −3 wird +1)<br><small>Noch ein Workout heute = +1 extra</small>";voice=["nach"]}
  else if(r.kind==="nach"){txt="↺ Gestern nachgeholt: <b>"+gs+" zurückgeholt</b> (aus −3 wird +1)"+(ez?" (leichte Variante)":"");voice=["nach"]}
  else if(r.kind==="extra")txt="Extra-Runde! Zählt nicht doppelt, aber macht stärker. 💪";
  else txt="Probelauf – ab "+MYS().split("-").reverse().join(".")+" zählen die Punkte.";
  if(st.cb.c>c0.cb.c)txt+="<br>🔁 <b>Comeback-Mission geschafft: +3 zurück!</b> (in den Punkten schon drin)";
  else if(st.cb.on&&(r.kind==="today"||r.kind==="nach"))txt+="<br>🔁 Comeback-Mission: <b>"+st.cb.n+" von 3</b> – dranbleiben, dann gibt's +3 zurück.";
  if(!LDG())txt+="<br>Punktestand: <b>"+st.pts+"</b> · Serie: <b>"+flame(st.streak)+"</b>";
  if(!(voice.length||r.egg||(r.neu&&r.neu.length)))voice.push(praise(!(curW==="X"||noPts))); // nur EIN Lob am Ende
  if(r.egg)voice.push({t:"Neues Abzeichen: "+r.egg.t+"!",k:["ms"]});
  if(r.neu&&r.neu.length){if(!r.egg)voice.push("ms");
    $("doneMs").innerHTML='<details class="banner good" style="font-size:15px"><summary>🏅 <b>'+(r.neu.length===1?'Neuer Meilenstein: '+r.neu[0].n:r.neu.length+' neue Meilensteine')+'</b></summary>'+r.neu.map(m=>'<div style="margin-top:6px">'+m.ic+' <b>'+m.n+'</b> – '+m.r.replace(/^(Lob|Belohnung):\s*/,"")+'</div>').join("")+'</details>';
  }else $("doneMs").innerHTML="";
  say(voice,true);
  if(curW==="C"&&curChal){const c=curChal;txt+='<br><a class="undo" id="bUndo">Doch nicht geschafft? Punkte zurückgeben oder erneut versuchen</a>';setTimeout(()=>{const u=$("bUndo");if(u)u.onclick=()=>undoChal(c)},0)}
  $("doneTxt").innerHTML=txt;$("bMore").style.display=curW==="C"?"none":"block";
  $("run").style.display="none";$("done").style.display="block";
  if(jsvOn())setTimeout(()=>{if(jsvOn()&&$("done").style.display==="block"&&getComputedStyle($("modal")).display==="none")ask("💪 <b>Stark trainiert!</b><br>Jetzt noch 3 Minuten fürs Dezember-Feedback? Bitte bis <b>31.12.</b> erledigen – das entscheidet, wie der Januar wird.",jsvOpen,null,"Jetzt ausfüllen","Später")},5000);
}
function stop(){running=false;clearRun();easy=0;musStop();clearInterval(timer);say([],true);try{if(wl)wl.release()}catch(e){}
  $("run").style.display="none";$("menu").style.display="block";renderMenu()}

