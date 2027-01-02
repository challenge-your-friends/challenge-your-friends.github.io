// ---------- Datum ----------
const key=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const parse=k=>{const[a,b,c]=k.split("-").map(Number);return new Date(a,b-1,c)};
const addDays=(k,n)=>{const d=parse(k);d.setDate(d.getDate()+n);return key(d)};
const todayK=()=>key(new Date());
const isRest=k=>parse(k).getDay()===0;

// ---------- Speicher (db, Fallback localStorage) ----------
function ls(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
let state={days:{},ms:[],ch:{},name:"",start:""};
// 30.12.2026: angemeldet, aber noch kein Stand da (Handy-Speicher leer, Server antwortet noch nicht) -> Ladebild statt Minuspunkten, Start gesperrt
const LDG=()=>!!(API_URL&&token&&!state.name);
let ldT=null,ldR=null,ldSlow=false,ldBusy=false;
function ldPaint(){let el=$("ldO");
  if(!LDG()){if(el)el.style.display="none";clearTimeout(ldT);ldT=null;ldSlow=false;return false}
  if(!el){el=document.createElement("div");el.id="ldO";el.setAttribute("role","status");el.style.cssText="position:fixed;inset:0;z-index:4;background:var(--bg);overflow:auto;padding:24px;display:flex;align-items:center;justify-content:center;text-align:center";
    el.innerHTML='<div style="max-width:400px;width:100%"><img src="icon-192.png" alt="" style="width:84px;border-radius:20px"><h2 style="margin:18px 0 6px">⏳ Lade deine Punkte …</h2><p id="ldTx" style="margin:0 0 18px;opacity:.8"></p><div id="ldB"><button class="wbtn today" id="ldGo" style="text-align:center;padding:16px"><b style="font-size:18px;margin:0">↻ Nochmal versuchen</b></button><button class="wbtn" id="ldNp" style="text-align:center;padding:12px"><b style="font-size:16px;margin:0">Ohne Punkte trainieren</b></button></div></div>';
    document.body.appendChild(el);$("ldGo").onclick=()=>{clearTimeout(ldT);ldT=null;ldSlow=false;ldPaint();initApi()};
    $("ldNp").onclick=()=>start(planFor(todayK())||"K",true)}
  el.style.display=running?"none":"flex";
  $("ldTx").textContent=ldSlow?"Der Server antwortet gerade nicht. Keine Sorge, deine Punkte sind sicher gespeichert. Wir versuchen es weiter.":"Gleich geht's los.";
  $("ldB").style.display=ldSlow?"block":"none";
  if(!ldT&&!ldSlow)ldT=setTimeout(()=>{ldT=null;ldSlow=true;ldPaint()},8000);
  return true}
let token=ls("token",""),email="",mp=2,others=[],online=false;
state=Object.assign(state,ls("state",{}));
// App-Version: der Server lehnt Anfragen ohne/alter Version ab → Hinweis „neu laden“
const APP_V=2;
function oldApp(){if(document.getElementById("oldApp"))return;document.body.insertAdjacentHTML("beforeend",'<div id="oldApp" style="position:fixed;inset:0;z-index:99;background:#111418;color:#eee;padding:30px 22px;font-family:system-ui"><h2 style="color:#3ddc84">🔄 Neue Version da</h2><p>Bitte einmal neu laden – dann geht es weiter.</p><button onclick="location.reload()" style="width:100%;padding:16px;font-size:18px;font-weight:700;border:0;border-radius:14px;background:#3ddc84">Neu laden</button></div>')}
// 26.12.2026: Speichern und Abschluss eines Workouts immer nacheinander senden, nie gleichzeitig –
// sonst schreibt der Server beim Speichern einen alten Stand zurück und der gerade gezählte Tag ist weg
let wq=Promise.resolve();
function api(a,body){if(a!=="save"&&a!=="finish")return api0(a,body);
  const p=wq.then(()=>api0(a,body));wq=p.catch(()=>{}).then(()=>new Promise(z=>setTimeout(z,800)));return p}
async function api0(a,body){
  if(!API_URL)throw new Error("noapi");
  // 30.12.2026: Antwort bleibt manchmal für immer aus (Handy) -> nach Zeitlimit abbrechen, dann greifen die Wiederholungen
  const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),({me:12e3,begin:12e3,ping:15e3,list:3e4})[a]||6e4);
  try{const r=await fetch(API_URL,{method:"POST",body:JSON.stringify(Object.assign({a},body||{},a==="me"?{hm:matchMedia("(display-mode:standalone)").matches||navigator.standalone===true?1:0,os:/iPad|iPhone|iPod/.test(navigator.userAgent)?"iPhone":/Android/.test(navigator.userAgent)?"Android":"PC"}:{},{av:APP_V})),signal:ac.signal});
    const j=await r.json();if(j&&j.err==="update")oldApp();return j}
  finally{clearTimeout(tm)}
}
function setSync(t){$("sync").textContent=t+(state.name?" · "+state.name:"")}
async function initApi(){
  if(!API_URL){setSync("⚠️ Offline-Modus (Server noch nicht eingerichtet)");if(!state.name){state.name="Ich";state.start=START}renderMenu();return}
  if(!token){showLogin();return}
  if(LDG()){if(ldBusy)return;ldBusy=true;clearTimeout(ldR)}
  const lp=api("list",{token}).catch(()=>null); // 1.1.2027: Ranking gleichzeitig holen statt erst nach den eigenen Punkten
  try{const r=await api("me",{token});
    if(!r.ok&&r.err!=="auth"){if(r.err!=="update"&&!LDG())setTimeout(()=>{if(!running)initApi()},15000);throw new Error(r.err)}   // nur bei ungültiger Anmeldung abmelden, nicht wenn der Server gerade beschäftigt ist
    if(!r.ok){token="";lsSet("token","");ldPaint();showLogin();return}
    applyServer(r);online=true;setSync("☁️ synchronisiert");
    // lokal Neueres (offline erledigt) zusammenführen
    loadRank(lp);
  }catch(e){setSync("⚠️ offline – wird später synchronisiert");renderMenu();if(LDG())ldR=setTimeout(initApi,6000)}
  finally{ldBusy=false}
}
function applyServer(r){
  const d=r.data||{},loc=ls("state",{});
  const days=Object.assign({},d.days||{}),ch=Object.assign({},d.ch||{});
  if(loc.name===r.name&&!r.v){Object.assign(days,loc.days||{});Object.assign(ch,loc.ch||{})}
  // offline Eingetragenes (Tageszähler, Ausdauer) mit dem Server zusammenführen statt verwerfen
  if(ls("offl",0)&&loc.name===r.name&&loc.ch){const z=loc.ch.zl,a=loc.ch.aus;
    if(z&&typeof z==="object"){const o=Object.assign({},ch.zl||{});Object.keys(z).forEach(k=>{const e=Object.assign({},o[k]||{}),l=z[k]||{};Object.keys(l).forEach(d=>e[d]=Math.max(+e[d]||0,+l[d]||0));o[k]=e});ch.zl=o}
    if(a&&Array.isArray(a.l)){const s=ch.aus||{},have=new Set((s.l||[]).map(e=>e&&e[0])),mx=(x,y)=>{const o=Object.assign({},x||{});Object.keys(y||{}).forEach(k=>{if(!(+o[k]>=+y[k]))o[k]=y[k]});return o};
      if(a.l.some(e=>e&&!have.has(e[0])))ch.aus={o:(a.o||[]).length>=(s.o||[]).length?a.o:s.o,l:(s.l||[]).concat(a.l.filter(e=>e&&!have.has(e[0]))),m:mx(s.m,a.m),b:Object.assign({},s.b||{},a.b||{})}}}
  if(r.v)setTimeout(runPend,500);
  if(ch.rec&&ch.rec.jsvd)lsSet("jsvDone",1);
  state={days,ch,ms:Array.from(new Set([...(d.ms||[]),...((loc.name===r.name&&loc.ms)||[])])),name:r.name,start:r.start||START,g:d.g||""};setTimeout(askG,1200);
  try{if(window.RATE&&RATE.seed)RATE.seed()}catch(e){}
  email=r.email||"";mp=(d.mp===0||d.mp===1)?d.mp:2;lsSet("state",state);renderMenu();
  // Meine Werte (30.11.2026): liegen jetzt auch auf dem Server (nur für dich) – Handy und Server zusammenführen
  let pvDiffer=false;try{const sp=d.pv||null,lp=pvGet(r.name);if(sp||lp){const m=Object.assign({},sp||{});["sex","h","w0","wz","b0","p0","d0"].forEach(k=>{if(lp[k]!=null&&lp[k]!=="")m[k]=lp[k]});
    const seen={},log=[];[...((sp&&sp.log)||[]),...(lp.log||[])].forEach(e=>{if(!e||!e.d)return;const k=e.d+"|"+e.w+"|"+e.b+"|"+e.p;if(!seen[k]){seen[k]=1;log.push(e)}});log.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);m.log=log;
    lsSet(pvKey(r.name),m);pvDiffer=JSON.stringify(m)!==JSON.stringify(sp||{})&&(m.log.length||m.w0||m.b0||m.h||m.wz||m.p0||m.sex)}}catch(e){}
  if(pvDiffer||JSON.stringify(days)!==JSON.stringify(d.days||{})||JSON.stringify(ch)!==JSON.stringify(d.ch||{}))save();
}
let saveT=null;
function save(){
  if(LDG())return; // nie einen leeren Stand speichern
  lsSet("state",state);
  if(!API_URL||!token)return;
  clearTimeout(saveT);saveT=setTimeout(async()=>{
    try{const pv=pvGet(),hasPv=pv&&(pv.log&&pv.log.length||pv.w0||pv.b0||pv.h||pv.wz||pv.p0||pv.sex);const r=await api("save",{token,data:{days:state.days,ms:state.ms,ch:state.ch,bx:bonus,g:state.g||undefined,pv:hasPv?pv:undefined}});lsSet("offl",r.ok?0:1);setSync(r.ok?"☁️ synchronisiert":"⚠️ Speichern fehlgeschlagen");loadRank()}
    catch(e){lsSet("offl",1);setSync("⚠️ offline – wird später synchronisiert")}
  },400);
}
async function loadRank(p){try{const r=(p&&await p)||await api("list",{token});if(r.ok){others=r.users||[];renderRank()}}catch(e){}}
setInterval(()=>{if(token&&document.visibilityState==="visible"&&!running)loadRank()},60000);
