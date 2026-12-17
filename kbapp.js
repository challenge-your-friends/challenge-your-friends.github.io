{
const $=i=>document.getElementById(i),show=id=>{document.body.classList.toggle("w",id==="work");["home","work","rest","done"].forEach(s=>$(s).hidden=s!==id)};
const GOAL=3,READY=[10,6];                                       // Pausen-Empfehlung steht je Workout in kbflow.js (rest)
const mm=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
let set={wk:"0",lv:"n",tp:"1",vo:"1"};try{set=Object.assign(set,JSON.parse(localStorage.getItem("cyf.kb1.set")||"{}"))}catch(e){}
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const easy=()=>set.lv==="l",ex=i=>KBF.get(i,easy()),reps=i=>KBF.EX[i].r[easy()?1:0],N=()=>KBF.EX.length,REST=()=>KBF.cur.rest,gap=i=>Math.min(6,2+ex(i).go.length/24);KBF.use(+set.wk||0);
const roundSec=()=>KBF.EX.reduce((a,e,i)=>a+e.s*reps(i)/+set.tp,0)+KBF.EX.reduce((a,e,i)=>a+(i?gap(i):0),0);
const shown=i=>{const e=KBF.EX[i],r=reps(i);return e.half?"2 × "+r/2:r+" ×"};
// ---------- Ton ----------
let ac=null;const tone=(f,d=.09,v=.18)=>{if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}};
const say=t=>{if(set.vo!=="1"||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="de-DE";u.rate=1.15;const v=speechSynthesis.getVoices().find(v=>/^de/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}};
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
let wl=null;const awake=async()=>{try{wl=await navigator.wakeLock.request("screen")}catch(e){}},sleep=()=>{try{wl&&wl.release()}catch(e){}wl=null};
// ---------- Start ----------
let sel=0;
function home(){show("home");
  $("list").innerHTML=KBF.EX.map((e,i)=>'<li><button data-i="'+i+'" aria-pressed="'+(i===sel)+'"><span>'+ex(i).n+'</span><b>'+shown(i)+'</b></button></li>').join("");
  ["wk","lv","tp","vo"].forEach(k=>[...$(k).children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===set[k])));
  $("pcue").textContent=ex(sel).cue;$("ttl").textContent=KBF.cur.t;$("est").textContent=N()+" Übungen "+KBF.cur.d+", 3 Runden. Mit Pausen etwa "+Math.round((roundSec()*GOAL+REST()[0]+REST()[1])/60)+" Minuten.";
  const l=load("cyf.kb1.last."+KBF.cur.id);$("last").textContent=l?"Zuletzt: "+l.r+(l.r===1?" Runde":" Runden")+" in "+mm(l.t)+" Minuten":"Immer erst kurz aufwärmen. Bei Schmerzen aufhören."}
$("list").onclick=e=>{const b=e.target.closest("button");if(b){sel=+b.dataset.i;home()}};
["wk","lv","tp","vo"].forEach(k=>$(k).onclick=e=>{const v=e.target.dataset.v;if(v){set[k]=v;if(k==="wk"){KBF.use(+v);sel=0}save("cyf.kb1.set",set);home()}});
// ---------- Runde ----------
let st=null,abT=0;                                                // laufendes Training
$("start").onclick=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}st={round:0,work:[],rests:[],t0:Date.now()};awake();round()};
function round(){st.round++;Object.assign(st,{mode:"work",i:0,ph:"ready",e:0,rt:0,rep:-1,pause:false,cd:-1});show("work");scrollTo(0,0);
  $("bar").innerHTML=KBF.EX.map((x,i)=>'<i style="flex:'+(x.s*reps(i)).toFixed(0)+'"><b></b></i>').join("");$("pz").textContent="Anhalten";$("ab").textContent="Abbrechen";head();
  say("Runde "+st.round+". "+ex(0).n+". "+ex(0).go)}
function head(){const x=ex(st.i);$("rd").textContent=st.round>GOAL?"Bonusrunde":"Runde "+st.round+" von "+GOAL;$("nm").textContent=x.n;$("cue").textContent=x.cue;$("nx").textContent=st.i<N()-1?"Danach: "+ex(st.i+1).n:"Letzte Übung der Runde";
  [...$("bar").children].forEach((b,k)=>b.firstChild.style.width=k<st.i?"100%":"0")}
function nextEx(){if(st.i>=N()-1)return endRound();st.prevT=st.ph==="rep"?st.e:0;st.i++;st.ph="gap";st.e=0;st.rep=-1;head();tone(660,.15);say(ex(st.i).n+". "+ex(st.i).go)}
$("sk").onclick=()=>{if(st.pause)toggle();if(st.ph==="rep")nextEx();else{st.ph="rep";st.e=0}};
function toggle(){st.pause=!st.pause;$("pz").textContent=st.pause?"Weitermachen":"Anhalten";if(st.pause)hush()}
$("pz").onclick=toggle;
$("ab").onclick=()=>{if($("ab").textContent==="Abbrechen"){$("ab").textContent="Wirklich abbrechen? Nochmal tippen";clearTimeout(abT);abT=setTimeout(()=>$("ab").textContent="Abbrechen",3500)}else{clearTimeout(abT);hush();if(st.work.length)finish();else{st=null;sleep();home()}}};
function work(dt){if(!st.pause){const sp=+set.tp;st.rt+=st.ph==="ready"?0:dt;st.e+=st.ph==="rep"?dt*sp/ex(st.i).s:dt;
    if(st.ph==="ready"){const left=Math.ceil(READY[st.round>1?1:0]-st.e);if(left<=0){st.ph="rep";st.e=0;tone(880,.3)}else{if(left<=3&&left!==st.cd)tone(520);st.cd=left}}
    else if(st.ph==="gap"&&st.e>=gap(st.i)){st.ph="rep";st.e=0;tone(880,.2)}
    if(st.ph==="rep"){const r=reps(st.i),k=Math.floor(st.e);if(k>=r){nextEx();if(st.mode!=="work")return}
      else if(k!==st.rep){if(k>0)tone(k===r/2&&KBF.EX[st.i].half?760:430,.06,.12);st.rep=k;if(KBF.EX[st.i].half&&k===r/2)say("Andere Richtung.");else if(r-k===3&&!KBF.EX[st.i].half)say("Noch drei.")}}}
  const i=st.i,E=ex(i),r=reps(i),cv=$("c1");
  if(st.ph==="gap")KBF.blend(cv,ex(i-1),st.prevT,reps(i-1),E,r,Math.min(1,st.e/(gap(i)-.8)));else KBF.draw(cv,E,st.ph==="rep"?Math.min(st.e,r-.001):0,r);
  if(st.ph==="rep"){const h=KBF.EX[i].half,k=Math.floor(st.e),n=h?r/2:r;$("cnt").innerHTML=(k%n+1)+" <small>von "+n+"</small>";if(h)$("cue").textContent=k<n?E.cue:"Jetzt andere Richtung. Bauch fest, Körper bleibt still";$("bar").children[i].firstChild.style.width=Math.min(100,st.e/r*100)+"%"}
  else $("cnt").innerHTML=st.ph==="ready"?Math.ceil(READY[st.round>1?1:0]-st.e)+' <small>gleich geht es los</small>':'<small>Nächste Übung</small>';
  $("clk").textContent=mm(st.rt)}
// ---------- Pause ----------
function endRound(){st.work.push(st.rt);hush();if(st.round>=GOAL)return finish();
  st.mode="rest";st.r0=Date.now();st.rec=REST()[st.round-1];st.beep=false;show("rest");scrollTo(0,0);tone(990,.35);
  $("rh").textContent="Runde "+st.round+" geschafft";$("rs").textContent="Die Runde hat "+mm(st.rt)+" gedauert.";$("nextR").textContent="Runde "+(st.round+1)+" starten";
  say("Runde "+st.round+" geschafft. Pause. Starte die nächste Runde, wenn du wieder kannst.")}
function rest(){const el=(Date.now()-st.r0)/1000,left=st.rec-el,o=left<=0;$("rest").classList.toggle("over",o);
  $("rt").textContent=o?"+"+mm(-left):mm(Math.ceil(left));$("rl").textContent=o?"über der Empfehlung":"empfohlene Pause";$("arc").style.strokeDashoffset=o?100:100-left/st.rec*100;
  $("rn").textContent=o?"Kein Stress. Los geht es erst, wenn du drückst.":"Du kannst jederzeit starten, auch früher.";
  if(o&&!st.beep){st.beep=true;tone(880,.3);say("Runde "+(st.round+1)+", wenn du so weit bist.")}}
$("nextR").onclick=()=>{st.rests.push((Date.now()-st.r0)/1000);round()};
$("quit").onclick=()=>finish();
// ---------- Ergebnis ----------
function finish(){const r=st.work.length,w=st.work.reduce((a,b)=>a+b,0),p=st.rests.reduce((a,b)=>a+b,0);st.mode="done";show("done");scrollTo(0,0);hush();
  $("dh").textContent=r>=GOAL?"Alle "+r+" Runden geschafft":r===1?"1 Runde geschafft":r+" Runden geschafft";$("ds").textContent=r>=GOAL?"Stark durchgezogen.":"Ziel sind 3. Beim nächsten Mal geht mehr.";
  $("res").innerHTML=st.work.map((t,i)=>"<li><span>Runde "+(i+1)+"</span><b>"+mm(t)+"</b></li>").join("")+"<li><span>Pausen</span><b>"+mm(p)+"</b></li><li><span>Gesamt</span><b>"+mm(w+p)+"</b></li>";
  $("bonus").hidden=r<GOAL;st.b0=Date.now();say(r>=GOAL?"Geschafft. Alle "+r+" Runden. Stark!":"Gut gemacht.");save("cyf.kb1.last."+KBF.cur.id,{r,t:Math.round(w+p),d:Date.now()})}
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
