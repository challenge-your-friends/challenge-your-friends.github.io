// ---------- Januar-Challenge 2027: Startseite, Fokus-Workout und Abschluss (1.1.2027, Max) ----------
const jXW=id=>XW.find(x=>x.id===id),jWo=k=>Math.floor((parse(k)-parse(J_START))/6048e5+1e-6)+1;
const J_KB=[[8,"Start 1"],[9,"Start 2"],[10,"Start 3"],[11,"Start 4"],[12,"Start 5"],[13,"Start 6"],[4,"Basics"],[0,"Ganzkörper"],[2,"Bauch"],[3,"Power-Mix"],[6,"Atlas"],[5,"Dreh-Mix"]];
const J_FO=["rf7","bk3","ld6","ub3"],J_MO={2:"mo1",4:"mo2",6:"mo3"};
const jSlot=k=>({1:0,3:1,5:2})[parse(k).getDay()];
const jKl=k=>jXW("kj"+jWo(k)+"abc"[jSlot(k)]),jKb=k=>J_KB[(jWo(k)-1)*3+jSlot(k)];
const jL=()=>((state.ch&&state.ch.jn)||{}).l||{},jF=()=>((state.ch&&state.ch.jn)||{}).f||{};
const jMin=w=>Math.round(xwSec(w)/60),jWd=k=>parse(k).toLocaleDateString("de-DE",{weekday:"long"});
// Auswahl Klassik/Kettlebell: einmal wählen, wird gemerkt (auch auf einem neuen Handy über das letzte Training)
function jArt(){const a=ls("jArt","");if(a==="kb"||a==="kl")return a;const L=jL(),l=Object.keys(L).sort().pop();return l?(L[l].w==="kb"?"kb":"kl"):""}
function jArtSet(a){lsSet("jArt",a);renderMenu()}
// offener Pflichttag: heute, sonst gestern, sonst sonntags einer der Woche
function jOffen(){const t=todayK(),y=addDays(t,-1),s0=state.start||START,ok=k=>janTag(k)&&k>=s0&&!jL()[k];if(t>J_END)return null;
  if(ok(t))return {k:t,art:"heute",p:3};if(ok(y))return {k:y,art:"gestern",p:3};const s=janSo(state.ch,s0,t);return s?{k:s,art:"so",p:2}:null}
const jFokDa=()=>!!jF()[weekKey(todayK())],janFokTag=k=>Object.values(jF()).some(x=>x.at===k);
const jFok=()=>{const t=todayK();return t>=J_START&&t<=J_END?jXW(J_FO[jWo(t)-1]):null};
function janBanner(){const t=todayK();if(t>J_END)return ["info","🏁 <b>Die Januar-Challenge ist vorbei.</b> Den Endstand siehst du im Ranking."];
  const o=jOffen();if(o&&o.art==="gestern")return ["bad","↺ Das Training von gestern ist noch offen. Heute zählt es <b>voll</b>, ab morgen sind es −2 Punkte."];
  if(o&&o.art==="so")return ["bad","↺ Sonntag ist Nachhol-Tag: Das Training vom <b>"+jWd(o.k)+"</b> gibt heute noch +2 statt −2."];
  if(t==="2027-01-04"||t==="2027-01-05")return ["info","🚀 <b>Neue Challenge, alle starten bei 0.</b> Trainiert wird Mo, Mi und Fr, rund 20 Minuten. Deine 🔥-Serie läuft weiter."];
  return ["info",""]}
function janNext(){const t=todayK(),o=jOffen();
  if(o){const a=jArt(),kl=jKl(o.k),kb=jKb(o.k),pre=o.art==="heute"?"▶ ":o.art==="gestern"?"↺ Gestern nachholen: ":"↺ "+jWd(o.k)+" nachholen: ";
    if(!a)return {k:"j",art:"",lab:o.art==="heute"?"▶ Training starten":"↺ Training nachholen",sub:"Klassik oder Kettlebell, rund 20 Min",go:jWahl};
    return a==="kb"?{k:"j",art:a,lab:pre+"Kettlebell · 20 Min",sub:kb[1]+" · zählt ab 3 Runden und 15 Min",go:()=>kbAuf(kb[0])}
      :{k:"j",art:a,lab:pre+"Klassik · "+jMin(kl)+" Min",sub:kl.n.replace(/^Klassik Woche \d, .: /,"")+jBrauch(kl),go:()=>janKlStart(kl)}}
  const m=t<=J_END&&J_MO[parse(t).getDay()];
  if(m){const w=jXW(m);return {k:"m",lab:"🧘 "+w.n+" · "+jMin(w)+" Min",sub:"Freiwillig und ohne Punkte",go:()=>xwStart(w,0)}}
  return {k:"m",fin:1,lab:"▶ Jetzt aus Spaß weiter trainieren",sub:(janTag(t)?"✅ Heute erledigt":"😴 Ruhetag")+" · geile Workouts warten auf dich"}}
function jWahl(){ask("<b>Womit trainierst du?</b><br>Die App merkt sich deine Wahl. Wechseln kannst du jederzeit direkt auf der Startseite. Beides zählt gleich viel.",()=>{jArtSet("kl");goNext()},()=>{jArtSet("kb");goNext()},"💪 Klassik","🏋️ Kettlebell")}
// unter dem Startknopf: Umschalter und Fokus-Workout
function janSwitch(an){const bt=$("bToday");let r=$("jSw");if(!r){r=document.createElement("div");r.id="jSw";r.className="lvl";bt.after(r);r.after($("lvl"),$("lvlNote"))}
  const a=jArt();r.style.display=an&&a?"":"none";r.innerHTML="";
  [["kl","💪 Klassik"],["kb","🏋️ Kettlebell"]].forEach(([k,n])=>{const c=document.createElement("button");c.className="chip"+(k===a?" on":"");c.textContent=n;c.setAttribute("aria-pressed",k===a);c.onclick=()=>jArtSet(k);r.appendChild(c)})}
// 1. bis 3.1.: die Workouts der ersten Woche zum Testen, ohne Punkte. Wer den 31.12. noch nachholen kann, behält heute den alten Ablauf.
function janVorOk(){const t=todayK();return t>CH_END&&t<J_START&&!nhList().length}
function janVor(){const t=todayK(),i=Math.min(2,Math.max(0,Math.round((parse(t)-parse("2027-01-01"))/864e5))),a=jArt(),kl=jXW("kj1"+"abc"[i]),kb=J_KB[i],z=" · Test ohne Punkte";
  if(!a)return {k:"v",lab:"▶ Neues Training testen",sub:"Klassik oder Kettlebell, rund 20 Min"+z,go:jWahl};
  return a==="kb"?{k:"v",lab:"▶ Kettlebell · 20 Min",sub:kb[1]+z,go:()=>kbAuf(kb[0])}:{k:"v",lab:"▶ Klassik · "+jMin(kl)+" Min",sub:kl.n.replace(/^Klassik Woche \d, .: /,"")+jBrauch(kl)+z,go:()=>xwStart(kl,0)}}
function janPaint(){const o=jOffen();janSwitch(!!o);
  const b=$("bNach"),w=jFok();b.style.display=w&&!jFokDa()&&!(o&&o.art==="heute")?"":"none";
  if(w){$("bNachT").textContent="⭐ Fokus der Woche: "+w.n+" · +3";$("bNachS").textContent=jMin(w)+" Min · einmal pro Woche, an einem beliebigen Tag bis Sonntag";b.onclick=()=>janFokStart(w)}
  $("wkPlan").textContent="Mo, Mi, Fr Training · Di, Do, Sa Dehnen (freiwillig) · einmal pro Woche Fokus";
  $("calLeg").firstChild.textContent="✓ +3 · ↺ nachgeholt · ! heute noch nachholen · ✗ −2 · ★ Fokus +3";
  $("rkPreis").textContent="Januar-Challenge bis 31.1. · 🏆 Platz 1 holt sich den Wanderpokal";
  $("rankNote").textContent="Gleich viele Punkte? Dann entscheidet das Duell: Jeder setzt 1 Punkt, der Sieger bekommt beide.";
  $("ptNote").innerHTML='+3 geschafft · −2 verpasst · am nächsten Tag nachgeholt: volle Punkte. <a href="#" onclick="showHelp();return false">Alle Punkte ›</a>';
  if(!$("hlpJ"))janHilfe()}
// ---------- Fokus-Workout im Reiter Challenges ----------
function janFokHtml(){const w=jFok();if(!w)return '<div class="chal"><div class="t">🏁 Januar-Challenge vorbei</div><b>Das Fokus-Workout macht Pause</b></div>';
  const d=jFokDa();return '<div class="chal"><div class="t">⭐ Fokus der Woche · +3 Punkte</div><b>'+w.n+'</b><p>'+w.d+'</p><p><small>Einmal pro Woche, an einem beliebigen Tag bis Sonntag. Du kannst es auch statt Dehnen machen.</small></p><button id="jFokB"'+(d?" disabled":"")+'>'+(d?"✅ Diese Woche geschafft (+3)":"▶ Starten · "+jMin(w)+" Min")+'</button></div>'}
function janFokBind(){const b=$("jFokB"),w=jFok();if(b&&w)b.onclick=()=>janFokStart(w)}
// ---------- Starten ----------
const jStuhl=w=>w.l.some(x=>/^(dips|xdp|xsg|x_bss|x_dips)/.test(x)),jTuch=w=>w.l.some(x=>/^(trow|curl|tpull)$/.test(x));
const jBrauch=w=>(jStuhl(w)?" · 🪑 Stuhl":"")+(jTuch(w)?" · 🧺 Handtuch":"");
function jGo(k,w){const L=w.l.map(x=>"<li>"+EX[x].n+"</li>").join("");
  ask("<b>"+w.n+"</b><div style=\"margin:6px 0\">"+(w.cnt||w.l.length)+" Übungen · "+(w.rounds>1?w.rounds+" Runden · ":"")+jMin(w)+" Min"+(easy&&k==="J"?" · leicht":"")+"</div>"+(jBrauch(w)?'<div style="color:var(--warn);margin:0 0 6px">Du brauchst:'+jBrauch(w).replace(" ·","")+'</div>':"")+"<details style=\"text-align:left;font-size:14px;line-height:1.45\"><summary>Übungen & Tipp</summary><ol style=\"margin:6px 0 0 20px\">"+L+"</ol>"+(w.tip?"<p class=\"note\" style=\"margin:6px 0 0\">💡 "+w.tip+"</p>":"")+"</details>",
    ()=>{W[k]={t:w.n,s:xwSteps(w),mus:w.mus,tight:1,rounds:w.rounds,per:w.l.length,xw:w.id};start(k)},null,"▶ Los","Abbrechen")}
function janKlStart(w){jGo("J",w)}
function janFokStart(w){const t=todayK();if(t>J_END||jFokDa()||jFok().id!==w.id){xwStart(w,0);return}easy=0;jGo("F",w)}
// Leicht: ein Drittel kürzer, die gesparte Zeit wandert in die Pause (gleiche Gesamtdauer)
function janLeicht(s,from){for(let i=from;i<s.length;i++){const st=s[i];if(st.type!=="work"||st.ez)continue;st.ez=1;const n=Math.max(10,Math.round(st.sec*2/3/5)*5);if(s[i+1]&&s[i+1].type==="rest")s[i+1].sec+=st.sec-n;st.sec=n}fitSpeech(s,from)}
// ---------- Abschluss ----------
function jTxt(kind,ez){const o3=ez&&state.g!=="w"?-1:0,t=runDay();
  let x=kind==="today"?"✅ Training geschafft: <b>+"+(3+o3)+" Punkte</b>":kind==="nach"?"↺ Gestern nachgeholt: <b>+"+(3+o3)+" Punkte</b>, volle Wertung":kind==="fokus"?"⭐ Fokus-Workout geschafft: <b>+3 Punkte</b>":kind.slice(0,3)==="so:"?"↺ "+jWd(kind.slice(3))+" nachgeholt: <b>+"+(2+o3)+" Punkte</b> statt −2":"Extra-Runde! Zählt nicht doppelt, aber gibt XP und macht stärker. 💪";
  if(/^(today|nach|so)/.test(kind)){const m=weekKey(kind.slice(0,3)==="so:"?kind.slice(3):kind==="nach"?addDays(t,-1):t),n=[0,2,4].filter(i=>jL()[addDays(m,i)]).length;x+=n===3?"<br>🎁 Alle 3 Trainings der Woche: <b>+2 extra</b>":"<br>"+n+" von 3 Trainings diese Woche."}
  return x}
function janMark(w){if(w!=="J"&&w!=="F")return Object.assign(afterMark("extra"),{txt:"✅ Geschafft. Gibt XP für dein Level."});
  state.ch=state.ch||{};const ez=w==="J"&&easy?1:0,kind=janFinish(state.ch,state.start,w,w==="F"?W.F.xw:"kl",runDay(),ez);if(w==="J"&&kind!=="extra"&&kind!=="probe")lsSet("jArt","kl");
  return Object.assign(afterMark(kind),{txt:jTxt(kind,ez)})}
// ---------- Kettlebell läuft im eigenen Fenster: Start und Ende beim Server melden ----------
let jKbS=null;
function janKbStart(){RUN_D=todayK();RUN_T=Date.now();jKbS={t:Date.now(),p:token&&navigator.onLine!==false?beginJ("kb"):Promise.resolve("")}}
async function beginJ(c){for(let i=0;i<3;i++){try{const r=await api("begin",{token,w:"J",c,n:""});if(r.ok)return r.sid;if(r.err==="auth")return ""}catch(e){}await new Promise(z=>setTimeout(z,2000))}return ""}
async function janKbEnde(m,fr){const s=jKbS;jKbS=null;if(!s)return;const say=h=>{try{const D=fr.contentWindow.document,p=D.createElement("p");p.style.cssText="margin:12px 0;padding:12px;border-radius:12px;background:#173a26;color:#a8f0c6;font-size:17px;line-height:1.4";p.innerHTML=h;D.getElementById("ds").after(p)}catch(e){toast(h.replace(/<[^>]+>/g," "))}};
  if(!m.kbZiel){say("Punkte gibt es ab 3 Runden oder nach vollen 20 Minuten. Die XP bekommst du trotzdem.");return}
  if(Date.now()-s.t<9e5){say("Punkte gibt es erst ab 15 Minuten. Die XP bekommst du trotzdem.");return}
  const sid=await s.p;if(!sid){say("📡 Beim Start gab es keine Verbindung. Dieses Training konnte nicht gezählt werden.");return}
  const kind=janFinish(state.ch=state.ch||{},state.start,"J","kb",runDay(),m.kbLeicht);if(kind!=="extra"&&kind!=="probe")lsSet("jArt","kb");
  lsSet("state",state);say(jTxt(kind,m.kbLeicht)+"<br>Punktestand: <b>"+compute().pts+"</b> · Serie: <b>"+flame(compute().streak)+"</b>");
  setTimeout(()=>finSid(sid+"|"+(m.kbLeicht?1:0)+"|0"),300)}
// ---------- Anleitung ----------
function janHilfe(){const q=$("hlpD");if(!q)return;const P=(a,b,c)=>'<tr><td>'+a+'</td><td style="color:var(--'+c+')">'+b+'</td></tr>',bx=q.parentNode;
  q.innerHTML='<div id="hlpJ"></div><p><b>Das Wichtigste in 30 Sekunden:</b></p><ul><li>💪 <b>Mo, Mi, Fr trainieren:</b> Klassik oder Kettlebell, rund 20 Minuten. Die App merkt sich deine Wahl, wechseln geht jederzeit.</li><li>✅ <b>Geschafft = +3</b> (Leicht +2, Frauen immer +3).</li><li>↺ <b>Keine Zeit?</b> Am nächsten Tag nachholen, das gibt volle Punkte.</li><li>⭐ <b>Fokus-Workout:</b> einmal pro Woche an einem beliebigen Tag, +3.</li><li>🧘 <b>Di, Do, Sa:</b> Dehnen und Mobilität, freiwillig und ohne Punkte.</li><li>📶 Nur mit Internet und komplett durchgezogen zählt es.</li></ul>';
  const D=[...bx.querySelectorAll("details")],f=t=>D.find(d=>d.querySelector("summary").textContent.includes(t));
  const a=f("Alle Punkte");if(a)a.innerHTML='<summary>📊 Alle Punkte im Überblick</summary><table class="pt-tbl">'+P("✓ Training geschafft (Mo, Mi, Fr)","+3","acc")+P("🪶 … in der leichten Variante (Frauen +3)","+2","acc")+P("↺ Am nächsten Tag nachgeholt","+3","acc")+P("↺ Erst am Sonntag nachgeholt (eins pro Sonntag)","+2","warn")+P("✗ Training verpasst","−2","bad")+P("🎁 Alle 3 Trainings der Woche","+2","acc")+P("⭐ Fokus-Workout der Woche","+3","acc")+'</table><ul><li>Eine perfekte Woche bringt 14 Punkte.</li><li><b>Kettlebell zählt</b> ab 3 Runden und frühestens nach 15 Minuten.</li><li><b>🔥 Serie:</b> Jedes Pflichttraining gibt eine Flamme. Freie Tage löschen nichts, Nachholen rettet sie. Deine Serie aus dem Dezember läuft weiter.</li><li><b>Gleichstand:</b> Das Duell entscheidet. Jeder setzt 1 Punkt, der Sieger bekommt beide.</li><li>🏆 Platz 1 bekommt den <b>Wanderpokal</b>.</li></ul>';
  const w=f("Wochenplan");if(w)w.innerHTML='<summary>📅 Wochenplan &amp; was du brauchst</summary><ul><li>Mo, Mi, Fr: Klassik (16 bis 19 Min) oder Kettlebell (20 Min)</li><li>Di, Do, Sa: Dehnen und Mobilität, rund 9 Min</li><li>So: Ruhetag oder Nachhol-Tag</li><li>Klassik: Handtuch, manchmal ein stabiler Stuhl. Kettlebell: eine Kugel, 8 bis 16 kg.</li></ul>';
  const c=f("⚡ Challenges");if(c)c.innerHTML='<summary>⚡ Challenges</summary><ul><li>⭐ Fokus-Workout: jede Woche ein anderes, +3 Punkte.</li><li>💪 Liegestütz-Challenge: jeden Tag eine mehr. Keine Punkte, nur Abzeichen.</li></ul>';
  const u=f("⚔️ Duelle");if(u)u.innerHTML='<summary>⚔️ Duelle</summary><ul><li><b>Punkte-Duell:</b> Bei Punktgleichheit steht ⚔️ am Namen im Ranking. Jeder setzt 1 Punkt, der Sieger bekommt beide.</li><li>🎲 Die Übung wird aus den Klassik-Workouts ausgelost, sobald der andere annimmt. Beide haben dann 24 Stunden, keiner sieht vorher das Ergebnis.</li><li>Unentschieden: jeder behält seinen Punkt. Wer angenommen hat und nicht antritt, verliert. Ablehnen kostet nichts.</li><li>Höchstens ein Punkte-Duell pro Woche.</li><li><b>Stechen vom 31.1. bis 2.2.:</b> Wer dann punktgleich ist und herausgefordert wird, muss antreten. Die Übung steht sofort fest.</li><li>Alle anderen Duelle sind nur für die Ehre, da wählst du die Übung selbst.</li></ul>';
  const g=f("Gruppe, Ranking");if(g)g.innerHTML='<summary>👥 Gruppe &amp; Ranking</summary><ul><li>Im Ranking steht, wer seit 4.1. mindestens ein Workout gemacht hat.</li><li>🏅 Schaffen alle Aktiven einen Trainingstag, gibt es einen Gruppenpunkt.</li><li>7 Tage nichts = Warnung, 14 Tage = raus. Mit dem nächsten Workout bist du wieder drin. Krank? „Mehr“ → „🤒 Krank / Pause“.</li></ul>'}
// Duell-Vorschlag ab dem ersten Sonntag: punktgleich mit jemandem? (erscheint, sobald das Ranking geladen ist)
function janTipp(){let el=$("jTip");const t=todayK(),r=JAN()&&t>="2027-01-10"&&typeof ptState==="function"?RK.find(x=>!x.me&&ptState(x.name)==="ok"):null;
  if(!r){if(el)el.remove();return}if(!el){el=document.createElement("div");el.id="jTip";el.className="banner info";el.style.cursor="pointer";$("banners").after(el)}
  el.innerHTML="⚔️ <b>Jetzt <span></span> überholen!</b> Ihr habt beide "+r.pts+" Punkte. "+(t>=J_END?"Jetzt ist Stechen, Ablehnen geht nicht.":"Jeder setzt 1 Punkt, der Sieger bekommt beide.")+" <b>Zum Duell ›</b>";el.querySelector("span").textContent=r.name;el.onclick=()=>window.__od(r.name)}
{const _r=renderRank;renderRank=function(){const r=_r.apply(this,arguments);try{janTipp()}catch(e){console.error(e)}return r}}
// ---------- Neue Regeln kurz erklärt (1.1.2027, Max): ab 4.1. einmal beim Öffnen. Wer im Dezember dabei war, sieht „Das ist neu“, alle anderen die Kurzanleitung. ----------
const jAlt=()=>Object.keys(state.days||{}).some(k=>k>=CH_START&&k<=CH_END&&state.days[k]&&state.days[k].done);
function janRegeln(neu){let el=$("jrM");if(!el){el=document.createElement("div");el.id="jrM";el.style.cssText="display:none;position:fixed;inset:0;z-index:22;background:rgba(0,0,0,.8);align-items:center;justify-content:center;padding:14px";document.body.appendChild(el)}
  const P=(i,a,b,p,c)=>'<div style="display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #ffffff14"><span style="font-size:21px;width:26px;text-align:center">'+i+'</span><span style="flex:1;font-size:15px;line-height:1.3"><b>'+a+'</b><br><span style="color:var(--mut);font-size:13px">'+b+'</span></span><b style="font-size:18px;color:var(--'+c+')">'+p+'</b></div>',w=state.g==="w";
  el.innerHTML='<div class="card" role="dialog" aria-modal="true" aria-labelledby="jrT" style="max-width:400px;width:100%;max-height:94vh;overflow-y:auto;margin:0"><h2 id="jrT" style="margin:0 0 4px;font-size:21px">'+(neu?"👋 So funktioniert CYF":"🚀 Das ist neu im Januar")+'</h2><p style="margin:0 0 8px;font-size:14px;line-height:1.4;color:var(--mut)">'+(neu?"Trainieren, Punkte sammeln, Freunde überholen. Wer am 31.1. vorne liegt, bekommt den Wanderpokal.":"Alle starten bei 0 Punkten. Level und 🔥-Serie behältst du.")+'</p>'
    +P("💪","Mo, Mi, Fr trainieren","Rund 20 Min, Klassik oder Kettlebell"+(w?"":". Leicht: +2"),"+3","acc")
    +P("↺","Keine Zeit? Morgen nachholen","Volle Punkte. Erst am Sonntag: +2","+3","acc")
    +P("✗","Gar nicht gemacht",neu?"Auch am nächsten Tag nicht nachgeholt":"Bisher waren es −3","−2","bad")
    +P("🎁","Alle 3 Trainings der Woche","Nachgeholt zählt mit","+2","acc")
    +P("⭐","Fokus-Workout","Einmal pro Woche, Tag egal. Reiter Challenges","+3","acc")
    +P("🧘","Di, Do, Sa dehnen",neu?"Freiwillig, 8 bis 9 Min":"Freiwillig. Tages- und Wochen-Challenges fallen weg","0","mut")
    +P("⚔️","Punktgleich? Duell!","Jeder setzt 1 Punkt, die Übung wird ausgelost","±1","warn")
    +(neu?'<p class="note" style="margin:8px 0 0">🔥 Jedes geschaffte Training von Mo, Mi und Fr verlängert deine Serie. Punkte gibt es nur mit Internet und wenn du bis zum Ende durchziehst.</p>':"")
    +'<button id="jrX" style="display:block;width:100%;margin-top:12px;padding:14px;border:0;border-radius:12px;background:var(--acc);color:#06210f;font-size:17px;font-weight:700;cursor:pointer">Alles klar, los geht\'s</button><button id="jrH" style="display:block;width:100%;margin-top:4px;padding:10px;border:0;background:none;color:var(--mut);font-size:14px;cursor:pointer">Alle Regeln ansehen</button></div>';
  el.style.display="flex";const zu=()=>{el.style.display="none";lsSet("jRegeln",1)};$("jrX").onclick=zu;$("jrH").onclick=()=>{zu();showHelp()};if(typeof backGuard==="function")backGuard()}
function janRegelnTry(){const t=todayK(),m=$("jrM");if(!JAN()||t>J_END||!token||!state.name||ls("jRegeln",0)||running||mVis()||(m&&m.style.display==="flex"))return;APOP=true;janRegeln(!jAlt())}
{const _m=renderMenu;renderMenu=function(){const r=_m.apply(this,arguments);try{janRegelnTry()}catch(e){console.error(e)}return r}}
window.jReady=1;
try{renderMenu()}catch(e){console.error(e)}
