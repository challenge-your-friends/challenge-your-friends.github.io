// ---------- Willkommen (2.1.2027, Max): kurze Tour beim ersten Öffnen + Einrichten (App installieren, Push, Mails) ----------
// Neue Leute: Tour, dann Einrichten. Alle anderen: einmalig nur Einrichten, und nur wenn etwas fehlt.
(function(){
const css=document.createElement("style");css.textContent=`
#tour{display:none;position:fixed;inset:0;z-index:24;touch-action:none}
#tour .loch{position:fixed;border-radius:16px;border:3px solid var(--acc);box-shadow:0 0 0 200vmax rgba(5,7,10,.66);transition:all .28s ease;pointer-events:none}
#tour .loch.aus{border-color:transparent}
#tour .bl{position:fixed;left:16px;right:16px;max-width:440px;margin:0 auto;background:var(--card);border:1px solid #333a45;border-radius:18px;padding:18px 18px 14px;box-shadow:0 12px 40px rgba(0,0,0,.5)}
#tour h2{font-size:21px;margin:0 0 6px}#tour p{font-size:16px;line-height:1.45;color:#dfe3e8;margin:0}
#tour .fu{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:16px}
#tour .pk{display:flex;gap:6px}#tour .pk i{width:7px;height:7px;border-radius:50%;background:#4a505c}#tour .pk i.on{background:var(--acc);width:18px;border-radius:4px}
.wkg{border:0;border-radius:12px;background:var(--acc);color:#06210f;font-size:17px;font-weight:700;padding:13px 22px;cursor:pointer;min-height:48px;white-space:nowrap}
.wkl{border:0;background:none;color:var(--mut);font-size:15px;padding:12px 4px;cursor:pointer;min-height:44px}
#einr{display:none;position:fixed;inset:0;z-index:23;background:var(--bg);overflow:auto;padding:22px 16px 30px}
#einr .in{max-width:440px;margin:0 auto}#einr h2{font-size:24px;margin:0 0 4px}#einr .card{margin:0 0 12px}
#einr .card>b{display:block;font-size:17px;margin-bottom:4px}#einr .card p{font-size:14px;line-height:1.45;color:var(--mut);margin:0 0 10px}
#einr .chips{display:flex;gap:8px}#einr .chips button{flex:1;min-height:46px;padding:8px 4px}
#einr .ok{color:var(--acc);font-weight:700;font-size:15px}#einr input{margin:10px 0 0}
#einrMsg{font-size:15px;line-height:1.4;min-height:22px;margin:4px 0 10px;color:var(--warn)}
@media (prefers-reduced-motion:reduce){#tour .loch{transition:none}}`;document.head.appendChild(css);
// --- Installieren ---
let prompt=null;const home=()=>matchMedia("(display-mode:standalone)").matches||navigator.standalone===true,
  ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
let inst=home();
addEventListener("beforeinstallprompt",e=>{e.preventDefault();prompt=e;if(vis("einr"))malen()});
addEventListener("appinstalled",()=>{inst=true;prompt=null;if(vis("einr"))malen()});
const vis=id=>{const e=$(id);return !!e&&e.style.display!=="none"&&e.style.display!==""};
// --- Tour ---
const S=()=>[
 {h:"👋 Hallo "+(state.name||"")+"!",p:"Schön, dass du dabei bist. In 30 Sekunden zeige ich dir, wo was ist."},
 {t:"train",e:"bToday",h:"💪 Hier startest du",p:"Montag, Mittwoch und Freitag, rund 20 Minuten. Der Coach sagt alles an."},
 {t:"train",q:".stats",h:"📊 Dein Stand",p:"Geschafft: +3 Punkte. Verpasst: −2. Am nächsten Tag nachgeholt zählt voll."},
 {t:"chal",q:'.tabs button[data-t="chal"]',h:"⚡ Challenges",p:"Einmal pro Woche ein Fokus-Workout für +3 extra. Dazu die Liegestütz-Challenge."},
 {t:"rank",q:'.tabs button[data-t="rank"]',h:"🏆 Ranking",p:"Hier siehst du, wer vorne liegt. Platz 1 am Monatsende holt den Wanderpokal."},
 {t:"chat",q:'.tabs button[data-t="chat"]',h:"💬 Chat",p:"Schreib der Gruppe oder einzelnen Freunden."},
 {t:"more",q:'.tabs button[data-t="more"]',h:"☰ Mehr",p:"Erinnerungen, Stimme und Musik, alle Regeln und diese Tour."}];
let T=null,i=0,danach=null;
const tab=t=>{const b=document.querySelector('.tabs button[data-t="'+t+'"]');if(b)b.click()};
function tour(fertig){danach=fertig||null;i=0;
  if(!T){T=document.createElement("div");T.id="tour";T.setAttribute("role","dialog");T.setAttribute("aria-modal","true");T.setAttribute("aria-labelledby","toH");
    T.innerHTML='<div class="loch"></div><div class="bl"><h2 id="toH"></h2><p id="toP"></p><div class="fu"><button class="wkl" id="toX">Überspringen</button><span class="pk"></span><button class="wkg" id="toW"></button></div></div>';
    document.body.appendChild(T);$("toW").onclick=()=>{if(++i>=S().length)ende();else zeig()};$("toX").onclick=ende;addEventListener("resize",()=>{if(vis("tour"))platz()})}
  T.style.display="block";backGuard();zeig()}
function zeig(){const L=S(),s=L[i];if(s.t)tab(s.t);scrollTo(0,0);$("toH").textContent=s.h;$("toP").textContent=s.p;
  T.querySelector(".pk").innerHTML=L.map((_,j)=>"<i"+(j===i?' class="on"':"")+"></i>").join("");
  $("toW").textContent=i===0?"Los":i===L.length-1?"Fertig":"Weiter";platz();setTimeout(platz,120);$("toW").focus({preventScroll:true})}
function platz(){const s=S()[i],e=s.e?$(s.e):s.q?document.querySelector(s.q):null,l=T.querySelector(".loch"),b=T.querySelector(".bl"),r=e&&e.getBoundingClientRect(),H=innerHeight;
  if(!r||!r.width){l.classList.add("aus");l.style.cssText="left:50%;top:50%;width:0;height:0";b.style.top="";b.style.bottom="";b.style.top=Math.max(16,(H-b.offsetHeight)/2)+"px";return}
  l.classList.remove("aus");l.style.cssText="left:"+(r.left-6)+"px;top:"+(r.top-6)+"px;width:"+(r.width+12)+"px;height:"+(r.height+12)+"px";
  const u=r.bottom+22,o=r.top-22-b.offsetHeight;b.style.top=(u+b.offsetHeight<H-10||o<10?Math.min(u,H-b.offsetHeight-10):o)+"px"}
function ende(){T.style.display="none";lsSet("tour",2);tab("train");scrollTo(0,0);const f=danach;danach=null;if(f)f()}
// --- Einrichten ---
let pw=2,mw=2,mailTxt="",lauft=false;
const pu=()=>window.PU||{key:()=>"",an:()=>false,kann:()=>false};
const offen=()=>({i:!inst,e:!pu().an()});
function einrichten(){pw=2;mw=mp;mailTxt=email||"";if(!$("einr")){const d=document.createElement("div");d.id="einr";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","einrH");document.body.appendChild(d)}
  $("einr").style.display="block";$("einr").scrollTop=0;malen();backGuard()}
function malen(){const d=$("einr"),o=offen(),m=$("einrMail");if(m)mailTxt=m.value;const alt=$("einrMsg")?$("einrMsg").textContent:"";
  const iosZu=ios&&!home(),pushGeht=pu().key()&&pu().kann();
  let h='<div class="in"><h2 id="einrH">⚙️ Kurz einrichten</h2><p class="sub" style="font-size:15px;margin-bottom:16px">Einmal machen, dann läuft es. Ändern kannst du alles unter Mehr.</p>';
  h+='<div class="card"><b>📱 App auf dein Handy</b>'+(inst?'<div class="ok">✅ Installiert</div>':
    prompt?'<p>Dann öffnest du CYF wie jede andere App.</p><button class="wkg" id="einrI" style="width:100%">Jetzt installieren</button>':
    ios?'<p style="margin:0">In Safari unten auf <b style="color:var(--fg)">Teilen</b> tippen, dann <b style="color:var(--fg)">„Zum Home-Bildschirm“</b>. Danach CYF von dort öffnen und anmelden.</p>':
    '<p style="margin:0">In Chrome oben rechts auf <b style="color:var(--fg)">⋮</b> tippen, dann <b style="color:var(--fg)">„App installieren“</b> oder „Zum Startbildschirm“.</p>')+'</div>';
  if(o.e){
    h+='<div class="card"><b>🔔 Push pro Tag</b>'+(iosZu?'<p style="margin:0">Geht auf dem iPhone erst in der installierten App. Dort frage ich dich nochmal.</p>':!pushGeht?'<p style="margin:0">Dieser Browser kann kein Push. Öffne CYF in Chrome.</p>':'<p>An Trainingstagen um 7 Uhr und um 18 Uhr, falls noch offen.</p><div class="chips" id="einrP"></div>')+'</div>';
    h+='<div class="card"><b>📧 Mails pro Tag</b><p>Gleiche Zeiten, zusätzlich zu Push.</p><div class="chips" id="einrM"></div><input class="txt" id="einrMail" type="email" autocomplete="email" aria-label="E-Mail-Adresse" placeholder="name@beispiel.de"></div>'}
  h+='<div id="einrMsg" role="status"></div><button class="wkg" id="einrOk" style="width:100%;font-size:19px;padding:16px">'+(lauft?"Moment …":"Fertig")+'</button><button class="wkl" id="einrX" style="display:block;margin:4px auto 0">Später</button></div>';
  d.innerHTML=h;$("einrMsg").textContent=alt;const C=(id,v,n,f)=>{const b=$(id);if(!b)return;b.innerHTML=[0,1,2].map(x=>'<button class="chip'+(x===v?" on":"")+'" aria-pressed="'+(x===v)+'">'+(x?x+"×":"Keine")+"</button>").join("");[...b.children].forEach((c,x)=>c.onclick=()=>f(x))};
  C("einrP",pw,"",x=>{pw=x;malen()});C("einrM",mw,"",x=>{mw=x;malen()});
  const im=$("einrMail");if(im){im.value=mailTxt;im.style.display=mw?"":"none"}
  if($("einrI"))$("einrI").onclick=async()=>{const p=prompt;if(!p)return;prompt=null;p.prompt();try{const r=await p.userChoice;if(r&&r.outcome==="accepted")inst=true}catch(e){}malen()};
  $("einrX").onclick=zu;$("einrOk").onclick=fertig}
const sag=t=>{if($("einrMsg"))$("einrMsg").textContent=t};
async function fertig(){if(lauft)return;const o=offen();if(!o.e){zu();return}
  mailTxt=$("einrMail").value.trim();sag("");
  if(mw&&!/^\S+@\S+\.\S{2,}$/.test(mailTxt)){sag(mailTxt?"Die Mailadresse stimmt noch nicht.":"Trag deine Mailadresse ein oder wähl „Keine“.");$("einrMail").focus();return}
  lauft=true;$("einrOk").textContent="Moment …";let f="";
  // Push zuerst: Die Abfrage des Handys muss direkt auf das Tippen folgen
  if(pw&&$("einrP")){const r=await pu().ein(pw);if(!r.an)f=r.t||"Push hat nicht geklappt."}
  try{const r=await api("email",{token,email:mailTxt,mp:mw,mb:1});if(r.ok){email=r.email;mp=mw;window.MB=1}else f=f||r.err||"Mail nicht gespeichert."}catch(e){f="Keine Verbindung. Bitte nochmal tippen."}
  lauft=false;if(f){$("einrOk").textContent="Fertig";sag(f+" Oder wähl bei Push „Keine“.".repeat(pw&&!pu().an()&&$("einrP")?1:0));return}
  zu();toast("✅ Alles eingerichtet");renderMenu()}
function zu(){$("einr").style.display="none";lsSet("einr",1)}
// --- Wann? ---
const frei=()=>!running&&!mVis()&&document.visibilityState==="visible"&&![...document.querySelectorAll("body>div,body>section")].some(e=>e.id!=="menu"&&getComputedStyle(e).position==="fixed"&&getComputedStyle(e).display!=="none"&&e.offsetWidth>innerWidth*.8&&e.offsetHeight>innerHeight*.6);
let n=0;function schau(){if(n++>200)return;setTimeout(schau,1500);
  if(!token||!state.name||!online||!window.PU||!ls("hOk",0)||!frei())return; // erst der Gesundheitshinweis
  const t=ls("tour",0),e=ls("einr",0);if(t===1){APOP=true;tour(()=>{if(!ls("einr",0))einrichten()});return}
  if(e||APOP)return;
  if(inst&&pu().an()){lsSet("einr",1);return}
  APOP=true;einrichten()}
setTimeout(schau,3500);
{window.WKvis=()=>vis("tour")||vis("einr");const _b=backStep;backStep=function(){if(vis("tour")){ende();return true}if(vis("einr")){zu();return true}return _b()}}
{const b=$("bHelp");if(b){const x=document.createElement("button");x.className="wbtn";x.id="bTour";x.style.cssText="text-align:center;padding:12px";x.innerHTML='<b style="font-size:16px;margin:0">🧭 Kurze Tour & Einrichten</b><span>Wo ist was, App installieren, Push und Mails</span>';x.onclick=()=>{if(!token){showLogin();return}tour(einrichten)};b.before(x)}}
window.WK={tour,einrichten};
})();
