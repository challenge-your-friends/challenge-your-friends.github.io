{
const $=i=>document.getElementById(i),show=id=>{document.body.classList.toggle("w",id==="work");["home","work","rest","done"].forEach(s=>$(s).hidden=s!==id)};
const AM=()=>KBF.cur.amrap||0,TB=()=>KBF.cur.tab||null,TR=()=>TB()?TB()[easy()?3:2]:3,READY=[10,6],ZIEL=3;let GOAL=3;
// Wochenplan Mo/Mi/Fr – Woche 1 und 2 Einsteiger (Start 1–6), ab Woche 3 die 8 Workouts der Reihe nach, leicht bis schwer
const START=new Date(2027,0,4),TAGE=["Mo","Di","Mi","Do","Fr","Sa","So"],SLOT={0:0,2:1,4:2};
const SEQ=[4,0,2,3,6,5,1,7],PLAN=w=>w<=1?[8,9,10]:w===2?[11,12,13]:[0,1,2].map(k=>SEQ[((w-3)*3+k)%8]);
const wo=d=>Math.max(1,Math.floor((d-START)/6048e5)+1);
const heute=()=>{const d=new Date(),dow=(d.getDay()+6)%7,w=wo(d);return {d,dow,w,slot:dow in SLOT?SLOT[dow]:-1,key:d.toDateString()}};                                       // Pausen-Empfehlung steht je Workout in kbflow.js (rest)
const mm=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
let set={wk:"8",lv:"n",tp:"1",vo:"1"};try{set=Object.assign(set,JSON.parse(localStorage.getItem("cyf.kb1.set")||"{}"))}catch(e){}
{const h=heute(),q=new URLSearchParams(location.search).get("w");if(q&&KBF.W[+q])set.wk=q;else if(h.d<START){if(set.day!==h.key)set.wk="8"}else if(h.slot>=0&&set.day!==h.key)set.wk=String(PLAN(h.w)[h.slot])}
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const easy=()=>set.lv==="l",ex=i=>KBF.get(i,easy()),reps=i=>KBF.EX[i].r[easy()?1:0],N=()=>KBF.EX.length,REST=()=>KBF.cur.rest,gap=i=>Math.max(3,Math.min(6,1.6+ex(i).go.length/26));KBF.use(+set.wk||0);const bestK=()=>"cyf.kb1.best."+KBF.cur.id+(easy()?".l":""),best=()=>load(bestK()),better=(a,b)=>!b||a.r>b.r||a.r===b.r&&(a.x||0)>(b.x||0),lvl=r=>r>=ZIEL?"Level "+r:"",
  left=()=>AM()-st.amr,rx=n=>n+(n===1?" Runde":" Runden");
const roundSec=()=>KBF.EX.reduce((a,e,i)=>a+e.s*reps(i)/+set.tp,0)+KBF.EX.reduce((a,e,i)=>a+(i?gap(i):0),0);
const shown=i=>{if(TB())return TB()[0]+" s";const e=KBF.EX[i],r=reps(i);return e.half?"2 × "+r/2:r+" ×"};
// ---------- Ton ----------
let ac=null;const tone=(f,d=.09,v=.18)=>{if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}};
const say=(t,q)=>{if(!t||set.vo!=="1"||!window.speechSynthesis)return;try{if(!q)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="de-DE";u.rate=1.15;const v=speechSynthesis.getVoices().find(v=>/^de/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}};
// Sprüche aus vox2.js – nichts wiederholt sich, bis alle durch sind
const pick=p=>{const a=(window.VOX||{})[p]||[];if(!a.length)return "";const u=load("cyf.kb1.used")||{};let used=u[p]||[];let free=a.map((t,i)=>i).filter(i=>!used.includes(i));if(!free.length){used=[];free=a.map((t,i)=>i)}const i=free[Math.floor(Math.random()*free.length)];u[p]=used.concat(i);save("cyf.kb1.used",u);return a[i]};
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
let wl=null;const awake=async()=>{try{wl=await navigator.wakeLock.request("screen")}catch(e){}},sleep=()=>{try{wl&&wl.release()}catch(e){}wl=null};
// ---------- Start ----------
let sel=0;
function home(){show("home");
  $("list").innerHTML=KBF.EX.map((e,i)=>'<li><button data-i="'+i+'" aria-pressed="'+(i===sel)+'"><span>'+ex(i).n+'</span><b>'+shown(i)+'</b></button></li>').join("");
  ["wk","lv","tp","vo"].forEach(k=>[...$(k).children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===set[k])));
  $("pcue").textContent=ex(sel).cue;$("ttl").textContent=KBF.cur.t;{const h=heute(),P=PLAN(h.w),nm=i=>KBF.W[i].n;let t;if(h.d<START)t="📅 Der Plan startet Mo, 4.1. mit Start 1. Bis dahin: gern schon ausprobieren.";else if(h.slot>=0)t="📅 Heute ("+TAGE[h.dow]+", Woche "+h.w+"): "+nm(P[h.slot]);else{let k=1;while(!((h.dow+k)%7 in SLOT))k++;const nd=(h.dow+k)%7,nw=wo(new Date(h.d.getTime()+k*864e5));t="Heute ist kein Trainingstag. Nächster: "+TAGE[nd]+" – "+nm(PLAN(nw)[SLOT[nd]])}$("plan").textContent=t}
  $("est").textContent=TB()?N()+" Übungen, je "+TB()[0]+" Sekunden Arbeit und "+TB()[1]+" Sekunden Pause. "+TR()+" Runden = "+Math.round(TR()*N()*(TB()[0]+TB()[1])/60)+" Minuten. So viele saubere Wiederholungen wie möglich.":AM()?N()+" Übungen · "+AM()/60+" Minuten · so viele Runden wie möglich. Mindestziel: "+ZIEL+" Runden – jede Runde mehr ist ein Level höher. Eine Runde dauert etwa "+Math.max(1,Math.round(roundSec()/60))+" Minuten. Pause machst du, wann du willst – die Uhr läuft weiter.":N()+" Übungen "+KBF.cur.d+", 3 Runden. Mit Pausen etwa "+Math.round((roundSec()*GOAL+REST()[0]+REST()[1])/60)+" Minuten.";
  $("start").textContent=TB()?Math.round(TR()*N()*(TB()[0]+TB()[1])/60)+" Minuten starten":AM()?"20 Minuten starten":"Runde 1 starten";
  const l=load("cyf.kb1.last."+KBF.cur.id),bb=best();$("last").textContent=l?(AM()?(bb?"🏆 Dein Rekord: "+(lvl(bb.r)?lvl(bb.r)+" · ":"")+rx(bb.r)+(bb.x?" + "+bb.x:"")+" · ":"")+"Zuletzt: "+rx(l.r)+(l.x?" + "+l.x+" Übungen":"")+" in 20 Minuten":"Zuletzt: "+rx(l.r)+" in "+mm(l.t)+" Minuten"):"Immer erst kurz aufwärmen. Bei Schmerzen aufhören."}
$("list").onclick=e=>{const b=e.target.closest("button");if(b){sel=+b.dataset.i;home()}};
["wk","lv","tp","vo"].forEach(k=>$(k).onclick=e=>{const v=e.target.dataset.v;if(v){set[k]=v;if(k==="wk"){KBF.use(+v);sel=0;set.day=heute().key}save("cyf.kb1.set",set);home()}});
// ---------- Runde ----------
let st=null,abT=0;                                                // laufendes Training
$("start").onclick=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}try{parent!==window&&parent.postMessage({kbStart:1},location.origin)}catch(e){}GOAL=AM()?999:TR();st={round:0,work:[],rests:[],t0:Date.now(),amr:0,x:0};document.body.classList.toggle("am",!!AM());awake();round()};
function round(){st.round++;Object.assign(st,{mode:"work",i:0,tt:0,pi:0,ph:"ready",e:0,rt:0,rep:-1,pause:false,cd:-1});show("work");scrollTo(0,0);
  $("bar").innerHTML=KBF.EX.map((x,i)=>'<i style="flex:'+(TB()?1:(x.s*reps(i)).toFixed(0))+'"><b></b></i>').join("");$("pz").textContent="Anhalten";$("ab").textContent="Abbrechen";tpLbl();head();
  say("Runde "+st.round+". "+ex(0).n+". "+ex(0).go)}
function head(){const x=ex(st.i);$("rd").textContent=AM()?"Runde "+st.round:st.round>GOAL?"Bonusrunde":"Runde "+st.round+" von "+GOAL;$("nm").textContent=x.n;$("cue").textContent=x.cue;$("nx").textContent=st.i<N()-1?"Danach: "+ex(st.i+1).n:"Letzte Übung der Runde";
  [...$("bar").children].forEach((b,k)=>b.firstChild.style.width=k<st.i?"100%":"0")}
function nextEx(){if(TB()&&st.i>=N()-1&&st.round<GOAL){st.work.push(st.rt);st.rests.push(0);st.round++;st.rt=0;st.prevT=st.ph==="rep"?st.e:0;st.pi=st.i;st.i=0;st.ph="gap";st.e=0;st.rep=-1;st.tt=0;st.cd=-1;head();tone(990,.35);say("Runde "+st.round+". "+ex(0).n+".");return}
  if(st.i>=N()-1)return endRound();st.pi=st.i;st.tt=0;st.cd=-1;st.prevT=st.ph==="rep"?st.e:0;st.i++;st.ph="gap";st.e=0;st.rep=-1;head();tone(660,.15);say(ex(st.i).n+". "+ex(st.i).go)}
$("sk").onclick=()=>{if(st.pause)toggle();if(st.ph==="rep")nextEx();else{st.ph="rep";st.e=0;st.tt=0}};
function toggle(){st.pause=!st.pause;$("pz").textContent=st.pause?"Weitermachen":"Anhalten";if(st.pause)hush()}
$("pz").onclick=toggle;
const TPS=[.7,.8,.9,1,1.12,1.25,1.4];function tpLbl(){$("tpl").textContent="Tempo "+Math.round(+set.tp*100)+" %"}
$("tpw").onclick=e=>{const b=e.target.closest("[data-d]");if(!b)return;let i=TPS.findIndex(v=>v>=+set.tp-.001);if(i<0)i=3;i=Math.max(0,Math.min(TPS.length-1,i+ +b.dataset.d));set.tp=String(TPS[i]);save("cyf.kb1.set",set);tpLbl()};
// Rundenprotokoll wie beim Rennen: Runde – Pause – Runde …
function laps(cur){let h="";st.work.forEach((t,i)=>{h+='<li><span>Runde '+(i+1)+'</span><b>'+mm(t)+'</b></li>';const p=i<st.rests.length?st.rests[i]:i===st.work.length-1?cur:null;if(p!=null)h+='<li class="p"><span>⏸ Pause</span><span>'+mm(p)+'</span></li>'});return h}
$("ab").onclick=()=>{if($("ab").textContent==="Abbrechen"){$("ab").textContent="Wirklich abbrechen? Nochmal tippen";clearTimeout(abT);abT=setTimeout(()=>$("ab").textContent="Abbrechen",3500)}else{clearTimeout(abT);hush();if(st.work.length)finish();else{st=null;sleep();home()}}};
function work(dt){if(AM()&&!st.pause&&!(st.round===1&&st.ph==="ready")){st.amr+=dt;if(left()<=0){st.x=st.i;return timeUp()}}
  if(!st.pause){const sp=+set.tp;st.rt+=st.ph==="ready"?0:dt;st.e+=st.ph==="rep"?dt*sp/ex(st.i).s:dt;
    if(st.ph==="ready"){const left=Math.ceil(READY[st.round>1?1:0]-st.e);if(left<=0){st.ph="rep";st.e=0;tone(880,.3)}else{if(left<=3&&left!==st.cd)tone(520);st.cd=left}}
    else if(st.ph==="gap"){const G=TB()?TB()[1]:gap(st.i),l3=Math.ceil(G-st.e);if(st.e>=G){st.ph="rep";st.e=0;st.tt=0;st.cd=-1;tone(880,TB()?.35:.2)}else if(TB()&&l3<=3&&l3!==st.cd){st.cd=l3;tone(520)}}
    if(TB()&&st.ph==="rep"){st.tt+=dt;const l=Math.ceil(TB()[0]-st.tt);if(l<=0){nextEx();if(st.mode!=="work")return}else if(l!==st.cd){st.cd=l;if(l<=3)tone(520);else if(l===10&&(st.i+st.round)%2===0)say(pick(st.round>=4?"kbboost":"kb"),true)}}
    else if(st.ph==="rep"){const r=reps(st.i),k=Math.floor(st.e);if(k>=r){nextEx();if(st.mode!=="work")return}
      else if(k!==st.rep){if(k>0)tone(k===r/2&&KBF.EX[st.i].half?760:430,.06,.12);st.rep=k;if(KBF.EX[st.i].half&&k===r/2)say("Andere Richtung.");else if(r-k===3&&!KBF.EX[st.i].half)say("Noch drei.");else if(k===1&&r>=5&&(st.i+st.round)%2===0)say(pick(st.round>=3?"kbboost":"kb"),true)}}}
  const i=st.i,E=ex(i),r=reps(i),cv=$("c1");
  // Vor jeder Übung: kurz in die Startposition, dann einmal langsam vormachen (Ansage läuft parallel)
  const demo=(a,b)=>Math.max(0,Math.min(.999,(st.e-a)/b));
  if(st.ph==="gap"){const G=TB()?TB()[1]:gap(i);if(st.e<.7)KBF.blend(cv,ex(st.pi),st.prevT,reps(st.pi),E,r,st.e/.7);else KBF.draw(cv,E,TB()?((st.e-.7)/Math.max(2.2,E.s*1.15))%2:demo(.7,G-1),r)}
  else if(st.ph==="ready")KBF.draw(cv,E,st.e<1?0:((st.e-1)/2.6)%1,r);
  else KBF.draw(cv,E,TB()?st.e:Math.min(st.e,r-.001),r);
  if(TB()){const T=TB(),nw=st.ph==="rep"?Math.max(1,Math.ceil(T[0]-st.tt)):Math.max(1,Math.ceil((st.ph==="ready"?READY[0]:T[1])-st.e));$("cnt").innerHTML=nw+" <small>"+(st.ph==="rep"?"Sekunden":st.ph==="ready"?"gleich geht es los":"Pause")+"</small>";$("cnt").style.color=st.ph==="rep"?"":"var(--mut)";if(st.ph==="rep")$("bar").children[i].firstChild.style.width=Math.min(100,st.tt/T[0]*100)+"%";
    const dn=(st.round-1)*N()+i,tot=GOAL*N(),L=st.ph==="rep"?(tot-dn)*(T[0]+T[1])-T[1]-st.tt:(tot-dn)*(T[0]+T[1])-T[1]+(st.ph==="gap"?T[1]-st.e:0);$("clk").textContent="⏱ noch "+mm(Math.ceil(L));return}
  $("cnt").style.color="";
  if(st.ph==="rep"){const h=KBF.EX[i].half,k=Math.floor(st.e),n=h?r/2:r;$("cnt").innerHTML=(k%n+1)+" <small>von "+n+"</small>";if(h)$("cue").textContent=k<n?E.cue:"Jetzt andere Richtung. Bauch fest, Körper bleibt still";$("bar").children[i].firstChild.style.width=Math.min(100,st.e/r*100)+"%"}
  else $("cnt").innerHTML=st.ph==="ready"?Math.ceil(READY[st.round>1?1:0]-st.e)+' <small>gleich geht es los</small>':Math.max(1,Math.ceil(gap(i)-st.e))+' <small>so geht\'s</small>';
  $("clk").textContent=AM()?"⏱ "+mm(Math.ceil(left())):mm(st.rt)}
// ---------- Liegestütze zählen für die Liegestütz-Challenge (2.1.2027, Max): nach jeder Runde, schon vorausgefüllt, mit − und + ----------
// Nur für Leute, die bei der Challenge mitmachen. Die Zahl zählt sofort, jede Änderung schickt nur den Unterschied.
const P27=()=>{try{const p=parent!==window&&parent.PU27;return p&&p.tag?p:null}catch(e){return null}};
const puR=bis=>KBF.EX.reduce((a,e,i)=>a+(e.id==="push"&&i<bis?reps(i):0),0);
function puFeld(box){box.hidden=true;box.innerHTML="";const P=P27();if(!P||!puR(99))return;st.tag=st.tag||P.tag();if(!P.dabei(st.tag))return;
  const fertig=st.work.length,neu=fertig-(st.puN||0),teil=st.round>fertig?puR(st.i):0;let n=neu*puR(99)+teil;st.puN=fertig;if(!n)return;
  P.add(st.tag,n);box.hidden=false;
  box.innerHTML='<b>'+(neu+(teil?1:0)>1?"Liegestütze in "+(neu+(teil?1:0))+" Runden":"Liegestütze in dieser Runde")+'</b><div><button data-d="-1" aria-label="Einer weniger">−</button><b class="n">'+n+'</b><button data-d="1" aria-label="Einer mehr">+</button></div><span class="mut sm">✓ zählt für deine Liegestütz-Challenge</span>';
  const tag=st.tag;box.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const x=Math.max(0,Math.min(300,n+ +b.dataset.d));if(x!==n){P.add(tag,x-n);n=x;box.querySelector(".n").textContent=n}})}
// ---------- Pause ----------
function endRound(){st.work.push(st.rt);hush();st.x=0;if(st.round>=GOAL||AM()&&left()<=0)return finish();
  st.mode="rest";st.r0=Date.now();st.rec=REST()[st.round-1];st.beep=false;show("rest");puFeld($("puA"));scrollTo(0,0);tone(990,.35);
  $("rh").textContent="Runde "+st.round+" geschafft";if(AM()){const bb=best();$("quit").textContent=st.round>=ZIEL?"Für heute reicht's":"Abbrechen";if(st.round>=ZIEL)$("rh").textContent=(st.round===ZIEL?"✅ Mindestziel erreicht – ":"🔥 ")+lvl(st.round);
    $("rs").textContent=st.round>=ZIEL?"Jetzt beweis dich: Runde "+(st.round+1)+" = Level "+(st.round+1)+"."+(bb&&bb.r>=st.round?" Dein Rekord: "+rx(bb.r)+(bb.x?" + "+bb.x:"")+".":bb?" Du bist schon über deinem Rekord!":""):"Die Runde hat "+mm(st.rt)+" gedauert. Noch "+(ZIEL-st.round)+" bis zum Mindestziel.";$("nextR").textContent=st.round>=ZIEL?"Level "+(st.round+1)+" holen 🔥":"Runde "+(st.round+1)+" starten";say(st.round===ZIEL?"Mindestziel erreicht! Jetzt beweis dich. Jede Runde ist ein Level mehr.":"Runde "+st.round+" geschafft. Die Uhr läuft weiter.");say(pick(Math.random()<.35?"w_kb":"h_kb"),true);return}$("rs").textContent="Die Runde hat "+mm(st.rt)+" gedauert.";$("nextR").textContent="Runde "+(st.round+1)+" starten";
  say("Runde "+st.round+" geschafft. Pause. Starte die nächste Runde, wenn du wieder kannst.");say(pick(Math.random()<.35?"w_kb":"h_kb"),true)}
const JQ=parent!==window&&new Date()>=START;let rl0=0;function rest(){if(AM()){const now=Date.now(),dt=rl0?(now-rl0)/1000:0;rl0=now;st.amr+=dt;const L=left();if(L<=0)return timeUp();
    $("rest").classList.remove("over");$("rt").textContent=mm(Math.ceil(L));$("rl").textContent="noch übrig";$("arc").style.strokeDashoffset=100-L/AM()*100;
    $("rn").textContent="Starte die nächste Runde, wenn du bereit bist. Die Uhr läuft weiter.";
    if(JQ&&st.round>=ZIEL)$("quit").textContent=st.amr<900?"Aufhören (Punkte gibt es erst ab "+mm(900-st.amr)+" mehr)":"Für heute reicht's";
    const pz=(Date.now()-st.r0)/1000;$("pt").hidden=false;$("pt").textContent="⏸ Pause "+mm(pz);$("lap").hidden=false;$("lap").innerHTML=laps(pz);return}
  const el=(Date.now()-st.r0)/1000,lf=st.rec-el,o=lf<=0;$("rest").classList.toggle("over",o);
  $("rt").textContent=o?"+"+mm(-lf):mm(Math.ceil(lf));$("rl").textContent=o?"über der Empfehlung":"empfohlene Pause";$("arc").style.strokeDashoffset=o?100:100-lf/st.rec*100;
  $("rn").textContent=o?"Kein Stress. Los geht es erst, wenn du drückst.":"Du kannst jederzeit starten, auch früher.";
  if(o&&!st.beep){st.beep=true;tone(880,.3);say("Runde "+(st.round+1)+", wenn du so weit bist.")}}
$("nextR").onclick=()=>{rl0=0;st.rests.push((Date.now()-st.r0)/1000);round()};
function timeUp(){hush();tone(990,.5);setTimeout(()=>tone(1320,.6),250);if(st.mode==="rest")st.rests.push((Date.now()-st.r0)/1000);finish(true)}
$("quit").onclick=()=>finish();
// ---------- Ergebnis ----------
function finish(up){const r=st.work.length,w=st.work.reduce((a,b)=>a+b,0),p=st.rests.reduce((a,b)=>a+b,0);puFeld($("puB"));st.mode="done";show("done");scrollTo(0,0);hush();try{parent!==window&&parent.postMessage({kbMin:Math.round((AM()&&st.amr?Math.max(w+p,st.amr):w+p+(st.rt||0))/60),kbZiel:!!(!TB()?(up||r>=ZIEL):r>=GOAL),kbLeicht:easy()?1:0},location.origin)}catch(e){}
  $("dh").textContent=r>=GOAL?"Alle "+r+" Runden geschafft":r===1?"1 Runde geschafft":r+" Runden geschafft";$("ds").textContent=r>=GOAL?"Stark durchgezogen.":"Ziel sind "+GOAL+". Beim nächsten Mal geht mehr.";
  $("res").innerHTML=st.work.map((t,i)=>"<li><span>Runde "+(i+1)+"</span><b>"+mm(t)+"</b></li>").join("")+"<li><span>Pausen</span><b>"+mm(p)+"</b></li><li><span>Gesamt</span><b>"+mm(w+p)+"</b></li>";
  if(TB())$("res").innerHTML="<li><span>Runden</span><b>"+r+" von "+GOAL+"</b></li><li><span>Zeit</span><b>"+mm(w)+"</b></li>";$("bonus").hidden=r<GOAL||!!TB();st.b0=Date.now();
  if(AM()){const x=st.x,bb=best(),nr=(r||x)&&better({r,x},bb)&&/* nur durchgetippte Runden zählen nicht als Rekord */(!r||w/r>=roundSec()*.3);$("dh").textContent=(r>=ZIEL?lvl(r)+" 💪 ":"")+rx(r)+(x?" + "+x+(x===1?" Übung":" Übungen"):"");
    $("ds").textContent=(nr&&bb?"🏆 Neuer Rekord! ":"")+(r>=ZIEL?"Mindestziel geschafft. ":"Mindestziel sind "+ZIEL+" Runden – nächstes Mal! ")+(up?"Die 20 Minuten sind um.":"");
   
    let kn="";try{kn=parent!==window&&parent.KBNAME?parent.KBNAME():""}catch(e){}
    if(nr)save(bestK(),{r,x,d:Date.now(),n:kn});else if(bb)$("ds").textContent+=" Dein Rekord: "+rx(bb.r)+(bb.x?" + "+bb.x:"")+".";
    $("res").innerHTML=laps(null).replace(/<li>/g,"<li>")+"<li><span>Pausen gesamt</span><b>"+mm(p)+"</b></li>";$("bonus").hidden=true;
    say(up?"Zeit ist um! "+rx(r)+(x?" und "+x+" Übungen":"")+".":"Gut gemacht.");say(pick("kbend"),true);if(up||r)save("cyf.kb1.last."+KBF.cur.id,{r,x,t:Math.round(st.amr),d:Date.now()});return}
  say(r>=GOAL?"Alle "+r+" Runden.":"Gut gemacht.");say(pick("kbend"),true);save("cyf.kb1.last."+KBF.cur.id,{r,t:Math.round(w+p),d:Date.now()})}
$("fin").onclick=()=>{st=null;sleep();home()};
$("bonus").onclick=()=>{st.rests.push((Date.now()-st.b0)/1000);round()};
document.addEventListener("visibilitychange",()=>{if(!st)return;if(document.hidden){if(st.mode==="work"&&!st.pause)toggle()}else awake()});
// ---------- Takt ----------
let tl=0;const tick=(dt,now)=>{if(!st)KBF.draw($("c0"),ex(sel),now/1000/ex(sel).s%reps(sel),reps(sel));else if(st.mode==="work")work(dt);else if(st.mode==="rest")rest()};
const loop=now=>{const dt=Math.min(.1,(now-tl)/1000);tl=now;tick(dt,now);requestAnimationFrame(loop)};
window.KBTEST={tick,state:()=>st};
// eingebettet in CYF: Schließen-Knopf und Android-Zurück-Taste (true = hier erledigt, false = Fenster schließen)
if(parent!==window){$("zu").hidden=false;$("zu").onclick=()=>parent.postMessage("kb-zu",location.origin)}
window.kbBack=()=>{if(!st)return false;if(st.mode==="work")$("ab").click();else if(st.mode==="rest")finish();else $("fin").click();return true};
home();requestAnimationFrame(loop);
}
