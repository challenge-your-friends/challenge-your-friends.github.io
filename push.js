// Push-Erinnerungen (17.12.2026) – sichtbar nur, wenn der Server sie für diesen Benutzer freigibt (push.k)
(function(){
const AU="cyf-auth",ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const home=()=>matchMedia("(display-mode:standalone)").matches||navigator.standalone===true;
const can=()=>"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window;
const lim=(p,ms,m)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(new Error(m)),ms))]);
let key="",on=false,mode=2,busy=false;
window.pushOn=()=>on;
const u8=s=>{s=s.replace(/-/g,"+").replace(/_/g,"/");s+="=".repeat((4-s.length%4)%4);return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
// Der Service Worker braucht die Anmeldung, um den Text der Nachricht zu holen
async function auth(){try{const c=await caches.open(AU);await c.put("auth",new Response(JSON.stringify({token,api:API_URL,av:APP_V})))}catch(e){}}
async function unauth(){try{await caches.delete(AU)}catch(e){}}
async function reg(){let r=await lim(navigator.serviceWorker.getRegistration(),5000,"Hintergrund-Dienst antwortet nicht");
  if(!r)r=await lim(navigator.serviceWorker.register("sw.js"),8000,"Hintergrund-Dienst startet nicht");
  return r.active?r:await lim(navigator.serviceWorker.ready,8000,"Hintergrund-Dienst startet nicht – App schließen und neu öffnen")}
async function sub(){if(!can()||Notification.permission!=="granted")return null;try{return await lim((await reg()).pushManager.getSubscription(),5000,"")}catch(e){return null}}
const blocked=()=>ios?"Mitteilungen sind blockiert: iPhone-Einstellungen → Mitteilungen → CYF → erlauben.":"Benachrichtigungen sind blockiert: lange aufs App-Symbol drücken → App-Info → Benachrichtigungen erlauben.";
function box(){
  const rem=$("rem").querySelector(".card");let b=$("puBox");
  if(!key){if(b)b.remove();return}
  if(!b){b=document.createElement("div");b.id="puBox";b.style.cssText="margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid #2a2e37";rem.querySelector("h3").after(b)}
  let h='<label>📲 Push aufs Handy (Mo–Sa)</label>';
  if(!can())h+='<p class="note" style="margin:4px 0 0">'+(ios&&!home()?"Auf dem iPhone geht Push nur so: in Safari „Teilen“ → „Zum Home-Bildschirm“, dann die App von dort öffnen.":"Dieser Browser kann kein Push. Öffne die App in Chrome.")+"</p>";
  else if(on)h+='<div class="row" id="puM" style="margin:8px 0"></div><p class="note" id="puT" style="margin:0 0 8px"></p><div class="row"><button class="chip" id="puTest" style="flex:1">Test-Push</button><button class="chip" id="puOff" style="flex:1">Ausschalten</button></div>';
  else h+='<p class="note" style="margin:4px 0 8px">Statt der Mails um 7 und 18 Uhr.</p><button class="chip" id="puOn" style="width:100%;background:var(--acc);color:#000;border-color:var(--acc);font-weight:700">Push einschalten</button>';
  b.innerHTML=h+'<div id="puMsg" role="status" style="font-size:14px;margin-top:8px;color:var(--mut)"></div>';
  if($("puOn"))$("puOn").onclick=enable;
  if(on&&$("puM")){chips("puM",[1,2],mode,v=>v===1?"1 Push":"2 Pushs",setMode);txt();
    $("puTest").onclick=async()=>{msg("Wird geschickt …");try{const r=await api("push",{token,do:"test"});msg(r.ok?"✅ Geschickt – kommt gleich.":"⚠️ "+(r.err||"Fehler"))}catch(e){msg("⚠️ Keine Verbindung")}};
    $("puOff").onclick=off}
}
function txt(){if($("puT"))$("puT").textContent=(mode===1?"Um 18 Uhr, nur wenn dein Workout noch offen ist.":"Um 7 Uhr und um 18 Uhr, falls noch offen.")+" Solange Push an ist, kommen Mo–Sa keine Mails. Die Wochenübersicht am Sonntag bleibt eine Mail."}
function msg(t){if($("puMsg"))$("puMsg").textContent=t||""}
async function setMode(v){const old=mode;mode=v;txt();try{const r=await api("push",{token,do:"mode",m:v});if(!r.ok)throw 0;msg("✅ Gespeichert")}catch(e){mode=old;box();msg("⚠️ Nicht gespeichert – keine Verbindung")}}
async function send(s,test){await auth();return api("push",{token,do:"on",ep:s.endpoint,m:mode,test:test?1:0})}
async function enable(){
  if(busy)return;busy=true;const b=$("puOn");if(b){b.disabled=true;b.textContent="Wird eingeschaltet …"}
  const fail=m=>{busy=false;box();msg("⚠️ "+m)};
  try{
    let p=Notification.permission;
    if(p==="default"){msg("Bitte „Zulassen“ tippen.");p=await lim(Notification.requestPermission(),60000,"Es kam keine Abfrage. Benachrichtigungen in den Handy-Einstellungen für CYF erlauben, dann nochmal tippen.")}
    if(p!=="granted")return fail(p==="denied"?blocked():"Ohne „Zulassen“ geht Push nicht.");
    const r=await reg();let s=await lim(r.pushManager.getSubscription(),5000,"Push-Dienst antwortet nicht");
    if(!s)s=await lim(r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(key)}),20000,"Push-Dienst antwortet nicht – bitte nochmal versuchen");
    const a=await send(s,1);if(!a.ok)return fail(a.err||"Server-Fehler");
    on=true;busy=false;lsSet("pushOn",1);box();msg(a.sent?"✅ Push ist an. Gleich kommt eine Test-Nachricht.":"✅ Push ist an. Die Test-Nachricht hat aber nicht geklappt – tipp auf „Test-Push“.");renderMenu();
  }catch(e){fail(e&&e.message||"Das hat nicht geklappt.")}
}
async function off(){
  try{const s=await sub();const r=await api("push",{token,do:"off",ep:s?s.endpoint:""});if(!r.ok)throw 0;if(s)await s.unsubscribe().catch(()=>{});
    on=false;lsSet("pushOn",0);await unauth();box();msg("Push ist aus. "+(email&&mp?"Du bekommst wieder Mails.":"Du bekommst jetzt keine Erinnerung."));renderMenu()}catch(e){msg("⚠️ Keine Verbindung – Push ist noch an.")}
}
// Einmalige Frage beim Öffnen – nie über andere Fenster oder ein laufendes Workout legen
function askOnce(n){
  if(on||!key||!token||ls("pushAsk",0))return;
  const open=[...document.querySelectorAll("body>div,body>section")].some(e=>e.id!=="menu"&&getComputedStyle(e).position==="fixed"&&getComputedStyle(e).display!=="none"&&e.offsetWidth>innerWidth*.8&&e.offsetHeight>innerHeight*.6);
  if(running||open||document.visibilityState!=="visible"){if(n<60)setTimeout(()=>askOnce(n+1),5000);return}
  if(!can()&&!(ios&&!home()))return;
  lsSet("pushAsk",1);
  ask("📲 <b>Erinnerung als Push statt Mail?</b><br>Kommt direkt aufs Handy. Ändern kannst du das unter Mehr → Erinnerungen.",()=>{$("bRem").onclick();if(can())enable()},null,"Ja, Push","Nein, Mail");
}
async function init(r){
  const p=r&&r.push;key=p&&p.k||"";if(key)$("bRem").querySelector("span").textContent="Push, Mails & Kalender-Alarm";if(!key){on=false;box();return}
  if(p.m)mode=p.m;else mode=mp===1?1:2;
  const s=await sub();
  if(s&&ls("pushOn",0)){on=true;auth();if(!p.n||(p.e||[]).indexOf(s.endpoint.slice(-24))<0)send(s,0).then(a=>{if(!a.ok)on=false}).catch(()=>{})}
  else on=false;
  box();renderMenu();if(!on)setTimeout(()=>askOnce(0),4000);
}
const ap=applyServer;applyServer=function(r){ap(r);init(r).catch(()=>{})};
const br=$("bRem").onclick;$("bRem").onclick=function(){br.apply(this,arguments);if(token)box()};
const ao=$("accOut").onclick;$("accOut").onclick=function(){const t=token;if(on){on=false;sub().then(s=>{if(s){api("push",{token:t,do:"off",ep:s.endpoint}).catch(()=>{});s.unsubscribe().catch(()=>{})}});lsSet("pushOn",0)}unauth();key="";box();return ao.apply(this,arguments)};
})();
