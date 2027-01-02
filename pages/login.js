// Login
let regMode=false;
function showLogin(){$("login").style.display="block";setMode(!ls("hadLogin",0))}
function setMode(r){regMode=r;$("lgIn").classList.toggle("on",!r);$("lgReg").classList.toggle("on",r);$("regExtra").style.display=r?"block":"none";$("lgGo").innerHTML="<b>"+(r?"Registrieren":"Anmelden")+"</b>";$("lgErr").textContent="";if($("lgWhy")&&typeof lgFe==="function"){["lgName","lgPin","lgMail","lgOk"].forEach(id=>lgFe(id,""));lgWhy()}}
$("lgIn").onclick=()=>setMode(false);$("lgReg").onclick=()=>setMode(true);
function lgFe(id,m){const i=$(id),at=id==="lgOk"?i.parentElement:i;let e=$(id+"E");if(!e){e=document.createElement("div");e.id=id+"E";e.className="fe";at.insertAdjacentElement("afterend",e);i.setAttribute("aria-describedby",e.id)}
  e.textContent=m||"";i.classList.toggle("bad",!!m);i.setAttribute("aria-invalid",m?"true":"false")}
function lgWhy(){const n=$("lgName").value.trim().length<2,p=!/^\d{4}$/.test($("lgPin").value.trim()),o=regMode&&!$("lgOk").checked,L=[n&&"Name",p&&"PIN",o&&"Einverständnis"].filter(Boolean);$("lgWhy").textContent=L.length?"Noch offen: "+L.join(", "):""}
["lgName","lgPin","lgMail","lgOk"].forEach(id=>$(id).addEventListener(id==="lgOk"?"change":"input",()=>{lgFe(id,"");lgWhy()}));
$("lgGo").onclick=async()=>{
  const name=$("lgName").value.trim(),pin=$("lgPin").value.trim(),mail=$("lgMail").value.trim();
  const F=[["lgName",name.length<2?(regMode?"Mindestens 2 Zeichen. So sehen dich die anderen im Ranking.":"Trag deinen Benutzernamen ein."):""],
    ["lgPin",/^\d{4}$/.test(pin)?"":"Genau 4 Ziffern eingeben, keine Buchstaben."],
    ["lgMail",regMode&&mail&&!/^\S+@\S+\.\S{2,}$/.test(mail)?"Da fehlt etwas. So sieht es richtig aus: name@beispiel.de":""],
    ["lgOk",regMode&&!$("lgOk").checked?"Setz den Haken, ohne Einverständnis geht es nicht weiter.":""]];
  F.forEach(f=>lgFe(f[0],f[1]));const f1st=F.find(f=>f[1]);if(f1st){$("lgErr").textContent="";$(f1st[0]).focus();return}
  $("lgErr").textContent="…";
  try{let r=await api(regMode?"register":"login",{name,pin,email:mail});
    if(regMode&&!r.ok&&/vergeben/.test(r.err||"")){r=await api("login",{name,pin});if(!r.ok)r={ok:false,err:"Name ist schon vergeben – falls du das bist: PIN prüfen und oben auf „Anmelden“ tippen."}}
    if(!r.ok){$("lgErr").textContent=(!regMode&&/falsch/.test(r.err||""))?"Name oder PIN falsch. Noch nicht registriert? Oben auf „Registrieren“ tippen.":(r.err||"Fehler");return}
    lsSet("hadLogin",1);
    {const prev=ls("state",{}).name||ls("lastUser","");if(prev&&prev.toLowerCase()!==String(r.name||name).toLowerCase())clearUsr();lsSet("lastUser",r.name||name)}
    if(regMode){pvFromForm("rg",name);lsSet("tour",1);lsSet("jRegeln",1)} // neu dabei: Tour statt Regel-Fenster (pages/willkommen.js)
    token=r.token;lsSet("token",token);lsSet("tokAt",Date.now());$("login").style.display="none";if(!regMode&&!ls("helpSeen",0)&&!(JAN()&&todayK()<=J_END))showHelp();applyServer(r);online=true;setSync("☁️ synchronisiert");loadRank();
  }catch(e){$("lgErr").textContent="Keine Verbindung zum Server"}
};
$("bAcc").onclick=()=>{if(!token){showLogin();return}ask("🚪 <b>Abmelden?</b><br>Angemeldet als <b></b>",()=>$("accOut").onclick(),null,"Abmelden","Abbrechen");const b=$("mTxt").querySelector("b:last-child");if(b)b.textContent=state.name};
$("accX").onclick=()=>$("acc").style.display="none";
const USR_KEYS=["rek","rekT","zl","aus","pend","ubRate","rateQ","kbxp","offl","jsvDone","run"];function clearUsr(){USR_KEYS.forEach(k=>{try{localStorage.removeItem(k)}catch(e){}})}
$("accOut").onclick=()=>{token="";lsSet("token","");lsSet("state",{});clearUsr();state={days:{},ms:[],ch:{},name:"",start:""};$("acc").style.display="none";showLogin();renderMenu()};

