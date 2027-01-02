// ---------- Einstellungen ----------
let bonus=+ls("bonus",0)||0, rate=ls("rate",1.2), quiet=ls("quiet",0);
// 26.12.2026: Übungs-Bewertungen lagen versehentlich unter dem Namen des Sprechtempos ("rate") – dadurch zeigten die Zeiten NaN. Umziehen und Tempo zurücksetzen.
if(typeof rate!=="number"||!(rate>=.5&&rate<=2)){if(rate&&typeof rate==="object")lsSet("ubRate",Object.assign({},rate,ls("ubRate",{})));rate=1.2;lsSet("rate",rate)}
function chips(id,vals,cur,lab,set){const el=$(id);el.innerHTML="";vals.forEach(v=>{const b=document.createElement("button");b.className="chip"+(v===cur?" on":"");b.setAttribute("aria-pressed",v===cur);b.textContent=lab(v);b.onclick=()=>{set(v);chips(id,vals,v,lab,set)};el.appendChild(b)})}
chips("bonus",[0,5,10,15,20,30],bonus,v=>"+"+v+" s",v=>{bonus=v;lsSet("bonus",v);save();renderRank()});
chips("quiet",[0,1],quiet,v=>v?"🔕 nur Piepen":"🗣️ Stimme",v=>{quiet=v;lsSet("quiet",v);unlockAudio().then(()=>v?beep(800,.12):say(["test"],true))});
chips("rate",[1,1.1,1.2],rate,v=>v===1?"normal":v===1.1?"zügig":"schnell",v=>{rate=v;lsSet("rate",v);unlockAudio().then(()=>say(["test"],true))});

// ---------- Audio: Handy-Stimme (Sprachausgabe des Geräts) oder Coach-Aufnahme ----------
const TXT={"n_push": "Liegestütz halten.", "c_push": "Brust eine Faust über dem Boden, Ellbogen eng am Körper. Drück den Boden aktiv weg. Notfalls auf den Knien.", "n_splitL": "Ausfallschritt halten, linkes Bein vorne.", "c_splitL": "Hinteres Knie knapp über dem Boden, Oberkörper aufrecht. Unten bleiben.", "n_splitR": "Ausfallschritt halten, rechtes Bein vorne.", "c_splitR": "Hinteres Knie knapp über dem Boden, Oberkörper aufrecht. Unten bleiben.", "n_bridge": "Glute Bridge halten.", "c_bridge": "Rückenlage, Füße aufstellen, Po hoch und fest anspannen. Kein Hohlkreuz.", "n_plank": "Plank.", "c_plank": "Unterarme unter den Schultern, Körper eine Linie, Bauch und Po fest.", "n_burst": "Burst. Türrahmen wegdrücken.", "c_burst": "In einer Sekunde von null auf hundert. Maximal drücken und dabei ausatmen.", "n_hollow": "Hollow Body Hold.", "c_hollow": "Unteren Rücken fest in den Boden drücken, Schultern und Füße leicht anheben. Knie angewinkelt ist okay.", "n_sideL": "Seitstütz, linke Seite.", "c_sideL": "Ellbogen unter der Schulter, Hüfte hoch, Körper eine Linie. Knie am Boden ist okay.", "n_sideR": "Seitstütz, rechte Seite.", "c_sideR": "Ellbogen unter der Schulter, Hüfte hoch, Körper eine Linie. Knie am Boden ist okay.", "n_yhold": "Y-Halten.", "c_yhold": "Bauchlage, Arme schräg nach vorne als Y, Daumen nach oben. Arme und Brust leicht anheben, Blick zum Boden.", "n_hipL": "Hüftbeuger-Dehnung, linkes Knie unten.", "c_hipL": "Halbkniestand, Po anspannen, Hüfte leicht nach vorne schieben. Ruhig atmen.", "n_hipR": "Hüftbeuger-Dehnung, rechtes Knie unten.", "c_hipR": "Halbkniestand, Po anspannen, Hüfte leicht nach vorne schieben. Ruhig atmen.", "n_chest": "Brustdehnung im Türrahmen.", "c_chest": "Unterarm an den Türrahmen, Ellbogen auf Schulterhöhe, kleiner Schritt nach vorne.", "mm_0": "Halbzeit. Stark!", "mm_1": "Halbzeit. Spannung halten!", "mm_2": "Halbzeit. Ruhig weiteratmen.", "mm_3": "Halbe Miete. Weiter so!", "n1": "Eins!", "n2": "Zwei!", "n3": "Drei!", "los": "Los geht's!", "first": "Erste Übung:", "stop": "Und Stopp. Durchatmen.", "next": "Gleich kommt:", "in5": "Gleich geht's los mit", "noch90": "Noch neunzig Sekunden.", "noch60": "Noch sechzig Sekunden.", "noch30": "Noch dreißig Sekunden. Durchziehen!", "alles": "Volle Kraft! Alles geben!", "paused": "Pause.", "weiter": "Weiter geht's!", "done": "Geschafft! Stark gemacht.", "sA": "Tag A. Los geht's, mach dich bereit.", "sB": "Tag B. Los geht's, mach dich bereit.", "sK": "Kurztag. Los geht's, mach dich bereit.", "sC": "Challenge. Los geht's, mach dich bereit.", "test": "Hallo, so klinge ich. Bereit fürs Training?", "n10": "Noch zehn Sekunden.", "n5": "Noch fünf Sekunden.", "hi": "Hallo! Willkommen zu deinem heutigen Workout.", "hiC": "Hallo! Willkommen zu deiner heutigen Challenge.", "ready": "Mach dich bereit für die erste Übung:", "ms": "Meilenstein erreicht! Richtig stark!", "nach": "Nachgeholt! Zwei Punkte zurückgeholt.", "bonus": "Volle Woche ohne Lücke! Drei Bonuspunkte!", "n_palms": "Hände pressen.", "c_palms": "Handflächen vor der Brust zusammen, Ellbogen hoch. Mit voller Kraft gegeneinander drücken.", "n_dips": "Stuhl-Dips halten.", "c_dips": "Hände auf die Stuhlkante, Po vor den Stuhl, langsam runter bis die Ellbogen neunzig Grad haben. Dort halten.", "n_pike": "Pike halten.", "c_pike": "Hände und Füße am Boden, Po hoch wie ein umgedrehtes V. Kopf zwischen die Arme, Schultern aktiv wegdrücken.", "n_wallsit": "Wandsitzen.", "c_wallsit": "Rücken an die Wand, runterrutschen bis die Oberschenkel waagerecht sind. Knie über den Füßen.", "n_squat": "Kniebeuge halten.", "c_squat": "Füße schulterbreit, Po nach hinten unten, Brust hoch, Arme nach vorne. Unten halten.", "n_calf": "Wadenheben halten.", "c_calf": "Hände an die Wand, ganz hoch auf die Zehenspitzen und oben halten.", "n_bridge1L": "Einbeinige Bridge, linkes Bein in der Luft.", "c_bridge1L": "Po hoch, linkes Bein gestreckt in Verlängerung vom Körper. Hüfte gerade halten.", "n_bridge1R": "Einbeinige Bridge, rechtes Bein in der Luft.", "c_bridge1R": "Po hoch, rechtes Bein gestreckt in Verlängerung vom Körper. Hüfte gerade halten.", "n_revplank": "Reverse Plank.", "c_revplank": "Rückenlage auf den Unterarmen, Beine gestreckt. Po hoch, Körper eine Linie, Bauch zur Decke.", "n_row": "Ellbogen-Drücken.", "c_row": "Rückenlage, Ellbogen neben dem Körper fest in den Boden drücken, bis sich die Brust hebt. Schulterblätter zusammen und halten.", "n_wy": "W-Halten.", "c_wy": "Bauchlage, Arme als W angewinkelt, Ellbogen Richtung Hüfte ziehen. Arme und Brust leicht anheben.", "n_deadbugL": "Dead Bug, rechter Arm und linkes Bein.", "c_deadbugL": "Rückenlage, unterer Rücken fest am Boden. Rechten Arm nach hinten und linkes Bein nach vorne lang machen und halten.", "n_deadbugR": "Dead Bug, Seitenwechsel: linker Arm und rechtes Bein.", "c_deadbugR": "Linken Arm nach hinten und rechtes Bein nach vorne lang machen und halten.", "n_birddogL": "Bird-Dog, linker Arm und rechtes Bein.", "c_birddogL": "Vierfüßlerstand, linken Arm nach vorne und rechtes Bein nach hinten strecken. Rücken gerade.", "n_birddogR": "Bird-Dog, rechter Arm und linkes Bein.", "c_birddogR": "Vierfüßlerstand, rechten Arm nach vorne und linkes Bein nach hinten strecken. Rücken gerade.", "half_0": "Die Hälfte hast du!", "half_1": "Hälfte geschafft. Stark!", "half_2": "Halbzeit. Spannung halten!", "half_3": "Hälfte geschafft, der Rest ist Kopfsache!", "half_4": "Halbzeit! Jetzt purzeln die Pfunde.", "half_5": "Die Hälfte ist rum. Dein Sofa vermisst dich, aber noch nicht!", "half_6": "Halbzeit. Du machst das besser als gedacht!", "half_7": "Halbe Miete! Ruhig weiteratmen.", "half_8": "Hälfte geschafft. Die Couch kann warten.", "half_9": "Halbzeit! Ab jetzt geht's bergab, versprochen.", "half_10": "Die Hälfte! Atmen, nicht pressen.", "half_11": "Halbzeit! Wenn's brennt, wirkt's.", "m10_0": "Noch zehn Sekunden. Komm, zieh durch!", "m10_1": "Zehn Sekunden noch. Gib alles, jetzt zählt's!", "m10_2": "Letzte zehn. Zieh durch!", "m10_3": "Noch zehn. Nicht nachlassen!", "m10_4": "Zehn Sekunden. Das ist der Teil, der stark macht!", "m10_5": "Noch zehn! Hiernach ist ein Stück Schokolade mehr drin.", "m10_6": "Zehn Sekunden! Jetzt purzeln die Pfunde!", "m10_7": "Noch zehn. Dein zukünftiges Ich klatscht schon Beifall!", "m10_8": "Zehn Sekunden! Wer jetzt aufgibt, muss morgen doppelt.", "m10_9": "Noch zehn! Beißen, nicht jammern!", "m10_10": "Zehn Sekunden. Zähne zusammen, gleich ist Feierabend!", "m10_11": "Noch zehn! Das Feierabendbier hast du dir gleich verdient.", "p5_0": "Noch ein paar Sekunden. Komm, zieh durch!", "p5_1": "Fünf Sekunden. Gib alles, jetzt zählt's!", "p5_2": "Letzte fünf. Beiß die Zähne zusammen!", "p5_3": "Noch fünf! Das schaffst du im Schlaf!", "p5_4": "Fünf! Gleich darfst du jammern!", "p5_5": "Letzte fünf! Jetzt nicht schlappmachen!", "p5_6": "Fünf Sekunden! Die Pfunde zittern schon!", "p5_7": "Noch fünf. Keine Ausreden!", "p5_8": "Fünf! Gleich ist es vorbei, versprochen!", "p5_9": "Letzte Sekunden! Volle Spannung!", "ml_0": "Bleib dran, du machst das super!", "ml_1": "Bauch fest, Po fest. Weiter!", "ml_2": "Ruhig atmen, du hast das im Griff!", "ml_3": "Jede Sekunde macht dich stärker!", "ml_4": "Nicht aufgeben!", "ml_5": "Hüfte oben lassen, Linie halten!", "ml_6": "Zitter ruhig, das ist das Fett, das weint!", "ml_7": "Weiteratmen, du bist kein Fisch!", "ml_8": "Jede Sekunde hier ist eine Sekunde weniger Rückenschmerzen!", "ml_9": "Bauch rein, Brust raus, Chef-Modus!", "ml_10": "Du hältst länger durch als jeder Neujahrsvorsatz!", "ml_11": "Stell dir vor, unter dir liegt Lava!", "ms_0": "Schön locker atmen.", "ms_1": "Gut so. Tiefer in die Dehnung atmen.", "ms_2": "Schultern locker lassen.", "ms_3": "Tief einatmen, ganz entspannt.", "ms_4": "Locker lassen, das hier ist Wellness.", "ms_5": "Gönn dir die Dehnung, dein Rücken liebt dich dafür.", "pr_0": "Saubere Arbeit. Genau so wird man stark!", "pr_1": "Wieder ein Haken im Kalender. Stark!", "pr_2": "Respekt. Disziplin schlägt Motivation.", "pr_3": "Erledigt. Dein Rücken sagt danke!", "pr_4": "Top. Morgen wieder, keine Ausreden!", "pr_5": "Erledigt! Heute Abend darfst du ein Stück Schokolade mehr essen.", "pr_6": "Stark! Die Pfunde packen schon ihre Koffer.", "pr_7": "Geschafft! Das Sofa hat dich vermisst.", "pr_8": "Fertig! Du bist offiziell härter als gestern.", "pr_9": "Erledigt! Deine Haltung sagt danke.", "pr_10": "Top! Damit bist du weiter als neunzig Prozent auf dem Sofa.", "pr_11": "Geschafft! Der Kühlschrank darf heute einmal mehr aufgehen.", "pr_12": "Fertig! Jetzt stolz sein, aber nicht übermütig werden.", "los_0": "Los geht's!", "los_1": "Und los!", "los_2": "Feuer frei!", "los_3": "Los, zeig's mir!", "los_4": "Auf geht's!", "los_5": "Action!", "stop_0": "Und Stopp. Durchatmen.", "stop_1": "Stopp! Stark gemacht.", "stop_2": "Und locker lassen.", "stop_3": "Stopp. Kurz ausschütteln.", "stop_4": "Pause! Verdient.", "chair": "Für dieses Workout brauchst du einen stabilen Stuhl oder Hocker.", "single": "Einzelübung. Mach dich bereit!"};
const CLIPS=Object.keys(TXT);
// Neue Sprüche (vox.js) – nur mit Handy-Stimme; gemerkt über Tage, damit sich nichts schnell wiederholt
const VK={};let usedV=ls("usedV",{});
function addPool(n,a){VK[n]=a.map((t,i)=>{const k="v_"+n+"_"+i;TXT[k]=t;return k})}
if(window.VOX){["los","stop","half","m10","p5"].forEach(p=>VOX[p].forEach((a,l)=>addPool(p+(l+1),a)));["ml","ms","pr","wi","hu","boost","end","kurz","md","d10","d5","sw"].concat(Object.keys(VOX).filter(p=>/^[wh]_/.test(p))).forEach(p=>VOX[p]&&addPool(p,VOX[p]));Object.keys(VOX.fx).forEach(f=>addPool("fx_"+f,VOX.fx[f]))}
function pv(n){const all=VK[n];if(!all||!all.length)return null;let free=all.filter(k=>!usedV[k]);if(!free.length){all.forEach(k=>delete usedV[k]);free=all}const k=free[Math.floor(Math.random()*free.length)];usedV[k]=1;lsSet("usedV",usedV);return k}
const lvOf=st=>Math.min((st&&st.set)||1,3);
const famOf=x=>x.replace(/1?[LR]$/,"");
// 22.12.2026: Sprüche passend zur Art der Übung (halten / bewegen / dehnen)
const isStretch=x=>/^(hip|chest|catcow|child|cobra|pigeon|quad|ham|calfs|fly|twist|shoulder|tri|sides|deep)$/.test(famOf(x));
// 2.1.2027 (Max): Spruch passend zu den Muskeln, die gerade arbeiten: meist Humor, sonst angekündigtes Wissen
function spruch(ex,wissen){const g=window.voxGr?voxGr(ex):"",w=Math.random()<wissen?"w_":"h_";return pv(w+(g&&Math.random()<.75?g:"all"))}
function midSay(st,tot){
  const e=EX[st.ex],stretch=!e.hold&&isStretch(st.ex),r=Math.random();
  if(tot<25)return stretch?null:pv("kurz");
  const all=steps.filter(x=>x.type==="work").length,left=steps.slice(idx).filter(x=>x.type==="work").length;
  if(stretch)return (r<.4&&pv("fx_"+famOf(st.ex)))||pv(r<.85?"sw":"w_dehn");
  if(all>4&&left<=2&&r<.8)return pv("end");
  if((st.set||1)>=2&&Math.random()<.35)return pv("boost");
  return (r<.3&&pv("fx_"+famOf(st.ex)))||spruch(st.ex,.35);
}
// Abschluss-Spruch: ohne Punkte kein Spruch über Punkte/Ranking
function praise(pts){if(useTTS()&&VK.pr){for(let i=0;i<20;i++){const k=pv("pr");if(pts||!/Punkte|Ranking|Bestenliste/.test(TXT[k]))return k}}return pk("pr_")}
// Stimme an: neue Sprüche je Stufe; sonst die alten Aufnahmen
function V(n,old){return (useTTS()&&VK[n])?pv(n):old}
Object.assign(TXT,{c_chest:EX.chest.c,n_trow:"Handtuch-Rudern.",c_trow:EX.trow.c,n_curl:"Bizeps-Halten.",c_curl:EX.curl.c,n_tpull:"Handtuch auseinanderziehen.",c_tpull:EX.tpull.c,nach:"Nachgeholt! Punkte zurückgeholt."});
let usedL={};
function pk(p){const all=CLIPS.filter(k=>k.startsWith(p));let free=all.filter(k=>!usedL[k]);if(!free.length){all.forEach(k=>delete usedL[k]);free=all}const k=free[Math.floor(Math.random()*free.length)];usedL[k]=1;return k}
const raw={},buf={};let ac=null,cur=null,queue=[];
let vmode=ls("vmode",""),vname=ls("vname",""),voices=[];
const hasTTS=()=>"speechSynthesis" in window;
function deVoices(){try{return speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang))}catch(e){return []}}
function pickVoice(){return voices.find(v=>v.name===vname)||voices.find(v=>/google/i.test(v.name))||voices[0]||null}
// Eigene Musik: keine Handy-Stimme (die hält Spotify & Co. an), sondern die aufgenommene Stimme über die App – die läuft über die Musik
function useTTS(){return vmode==="tts"&&hasTTS()&&voices.length>0&&!ls("extmus","")}
function setupVoice(){
  const upd=()=>{voices=deVoices();vmode=voices.length?"tts":"rec";renderVoice()};
  if(hasTTS()){upd();try{speechSynthesis.onvoiceschanged=upd}catch(e){}}else{vmode="rec";renderVoice()}
}
function renderVoice(){
  const sel=$("vsel"),n=$("vnote");
  if(vmode==="tts"&&voices.length){
    const pv=pickVoice();
    sel.innerHTML=voices.map(v=>'<option'+(pv&&v.name===pv.name?' selected':'')+'>'+v.name.replace(/</g,"")+'</option>').join("");
    sel.style.display=voices.length>1?"block":"none";
    sel.onchange=()=>{vname=sel.value;lsSet("vname",vname);say(["test"],true)};
    n.textContent="Die App spricht mit der Stimme deines Handys."+(voices.length>1?" Oben auswählen zum Probehören.":"");
  }else{sel.style.display="none";n.textContent="Auf diesem Gerät ist keine deutsche Handy-Stimme installiert – es läuft eine Ersatzstimme (neue Übungen werden dort nicht angesagt)."}
}
function ttsSay(keys,interrupt){
  try{
    if(interrupt)speechSynthesis.cancel();
    const v=pickVoice();
    keys.forEach(k=>{const t=typeof k==="string"?TXT[k]:k.t;if(!t)return;const u=new SpeechSynthesisUtterance(t);u.lang=v?v.lang:"de-DE";if(v)u.voice=v;u.rate=rate;u.pitch=1;u.onstart=()=>setDuck(true);u.onend=u.onerror=()=>setTimeout(()=>{if(!speechSynthesis.speaking)setDuck(false)},150);speechSynthesis.speak(u)});
  }catch(e){}
}
// 13.12.2026: Ansage-Dateien nur laden, wenn keine Handy-Stimme genutzt wird (spart 2,6 MB); Dead Bug L/R nutzt dieselbe Aufnahme
let clipsP=null;function loadClips(){if(!clipsP){const L=CLIPS.slice(),eins=async()=>{while(L.length){const k=L.shift();try{const r=await fetch("a/"+k.replace(/^(n_|c_)deadbug[LR]$/,"$1deadbug")+".mp3?v=3",{priority:"low"});if(r.ok)raw[k]=await r.arrayBuffer()}catch(e){}}};clipsP=Promise.all([1,2,3,4].map(eins))}return clipsP} // 1.1.2027: höchstens 4 gleichzeitig, damit Filme und Punkte nicht warten
setTimeout(()=>{if(!useTTS())loadClips()},2500);
// iPhone: bei eigener Musik mischt sich die App-Stimme dazu, statt die Musik zu stoppen ("ambient")
function audSess(){try{if(navigator.audioSession)navigator.audioSession.type=ls("extmus","")?"ambient":"auto"}catch(e){}}
async function unlockAudio(){audSess();
  try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state!=="running")await ac.resume()}catch(e){}
  if(useTTS())return;
  await loadClips();
  for(const k of Object.keys(raw)){if(!buf[k]){try{buf[k]=await ac.decodeAudioData(raw[k].slice(0))}catch(e){}}}
}
function decodeLate(k){if(!buf[k]&&raw[k]&&ac){ac.decodeAudioData(raw[k].slice(0)).then(b=>buf[k]=b).catch(()=>{})}}
function say(keys,interrupt){
  if(quiet){if(interrupt){try{speechSynthesis.cancel()}catch(e){}queue=[];if(cur){try{cur.onended=null;cur.stop()}catch(e){}cur=null}}return}
  if(useTTS())return ttsSay(keys,interrupt);
  if(!ac)return;
  keys=[].concat(...keys.map(k=>typeof k==="string"?[k]:(k.k||[])));
  if(interrupt){queue=[];if(cur){try{cur.onended=null;cur.stop()}catch(e){}cur=null}}
  keys.forEach(k=>{if(buf[k])queue.push(buf[k]);else decodeLate(k)});
  if(!cur)playNext();
}
// Bei eigener Musik: Stimme deutlich lauter (mit Begrenzer, damit nichts übersteuert)
let vBus=null;function voiceOut(){if(!ls("extmus",""))return ac.destination;if(!vBus||vBus.ctx!==ac){const g=ac.createGain(),c=ac.createDynamicsCompressor();g.gain.value=3.2;c.threshold.value=-10;c.knee.value=6;c.ratio.value=12;c.attack.value=.003;c.release.value=.15;g.connect(c);c.connect(ac.destination);vBus={g,ctx:ac}}return vBus.g}
function playNext(){
  const b=queue.shift();if(!b){cur=null;setDuck(false);return}setDuck(true);
  try{const s=ac.createBufferSource();s.buffer=b;s.playbackRate.value=rate;s.connect(voiceOut());s.onended=()=>{cur=null;playNext()};cur=s;s.start()}catch(e){cur=null}
}
// ---------- Hintergrundmusik: 10 selbst erzeugte Tracks (mus.js), neuer Beat bei jeder Übung ----------
let mus=null,musVol=ls("musvol",.35),musTarget=0,duck=false,musWant="anthem";
const mtof=m=>440*Math.pow(2,(m-69)/12);
function musLevel(){return musTarget*musVol*(duck?.35:1)*(mus&&mus.tg||.55)}
function musApply(){if(mus&&ac){const g=mus.g.gain;g.cancelScheduledValues(ac.currentTime);g.setTargetAtTime(musLevel(),ac.currentTime,.4)}}
function setDuck(d){if(duck!==d){duck=d;musApply()}}
// Welcher Track? Challenge = harter Beat, Dehnen = ruhig, Burst = Drum & Bass, sonst wechselt der Beat mit jeder neuen Übung (beide Seiten/Sätze behalten ihn)
function musFor(st){const e=EX[st.ex]||{},h=hash(todayK()+(curW||""));if(W[curW]&&W[curW].mus)return W[curW].mus;
  if(curW==="C")return curChal&&curChal.id[0]==="e"?"gipfel":MZ_C[h%MZ_C.length];
  if(st.ex==="burst")return "adrenalin";
  if(!e.hold)return MZ_S[h%MZ_S.length];
  let n=0,last="";for(let i=0;i<=idx&&i<steps.length;i++){const x=steps[i];if(x.type!=="work")continue;const f=x.ex.replace(/1?[LR]$/,"");if(f!==last){n++;last=f}}
  return MZ_W[(h+n)%MZ_W.length]}
function musStart(id){
  id=id||musWant;if(!ac||!musVol||!MZ_P[id]||ls("extmus",""))return;if(mus&&mus.id===id)return;if(mus)musStop();
  const tr=MZ_T[id],g=ac.createGain();g.gain.value=0;const ch=mzChannel(g),q=60/tr.bpm;let t=ac.currentTime+.08,b=0;
  const me={g,id,tg:(tr.g||1)*.55};
  const sched=()=>{if(mus!==me)return;MZ.d=ch.d;MZ.r=ch.r;while(t<ac.currentTime+1.2){try{MZ_P[id](t,b,q)}catch(e){}t+=4*q;b++}};
  mus=me;sched();me.iv=setInterval(sched,150);musApply();
}
function musOn(on){musTarget=on?1:0;if(on)musStart(musWant);musApply()}
function musStop(){if(!mus)return;const m=mus;mus=null;clearInterval(m.iv);try{m.g.gain.cancelScheduledValues(ac.currentTime);m.g.gain.setTargetAtTime(0,ac.currentTime,.25);setTimeout(()=>m.g.disconnect(),1800)}catch(e){}}
function beep(f,d){try{if(!ac)return;if(mus){setDuck(true);clearTimeout(beep.t);beep.t=setTimeout(()=>{try{if(!speechSynthesis.speaking)setDuck(false)}catch(e){setDuck(false)}},d*1000+350)}const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.2,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.start();o.stop(ac.currentTime+d)}catch(e){}}

