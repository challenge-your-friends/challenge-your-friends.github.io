// ---------- Erinnerung im Handy-Kalender ----------
const MPT=["Keine Mails. Alle Infos findest du in der App.","1 Mail um 18 Uhr – nur wenn dein Workout noch offen ist. Sonntags die Wochenübersicht.","2 Mails: morgens um 7 Uhr und um 18 Uhr, falls noch offen. Sonntags die Wochenübersicht."];
let mpSel=2;
function renderMp(){chips("remMp",[0,1,2],mpSel,v=>v===0?"keine":v===1?"1 Mail":"2 Mails",v=>{mpSel=v;renderMp()});$("remMpTxt").textContent=MPT[mpSel]}
$("bRem").onclick=()=>{if(!token){showLogin();return}mpSel=mp;renderMp();$("remMail").value=email;$("remMsg").textContent="";$("rem").style.display="flex"};
$("remX").onclick=()=>$("rem").style.display="none";
$("remSave").onclick=async()=>{const m=$("remMail").value.trim();if(mpSel&&!m){$("remMsg").textContent="Bitte E-Mail-Adresse eintragen – oder „keine“ wählen.";return}
  try{const r=await api("email",{token,email:m,mp:mpSel});if(r.ok){email=r.email;mp=mpSel;$("remMsg").textContent="✅ Gespeichert";renderMenu()}else $("remMsg").textContent=r.err||"Fehler"}catch(e){$("remMsg").textContent="Keine Verbindung"}};
// ---------- Meine Werte (nur lokal auf dem Handy) ----------
function pvKey(n){return "pv_"+String(n||state.name||"").trim().toLowerCase()}
function pvGet(n){return ls(pvKey(n),null)||{log:[]}}
function pvSet(o,n){lsSet(pvKey(n),o);if(!n||String(n).trim().toLowerCase()===String(state.name||"").trim().toLowerCase())save()}
function num(v){v=String(v||"").replace(",",".").trim();const x=parseFloat(v);return isFinite(x)&&x>0?Math.round(x*10)/10:null}
function pvFromForm(px,n){const o=pvGet(n);o.sex=$(px+"Sex").value;["H","W0","Wz","B0"].forEach(k=>{o[k.toLowerCase()]=num($(px+k).value)});
  if($(px+"P0"))o.p0=num($(px+"P0").value);if(!o.d0&&(o.w0||o.b0||o.h||o.p0))o.d0=todayK();o.log=o.log||[];pvSet(o,n);return o}
const f1=x=>x==null?"–":String(x).replace(".",",");
function pvDiff(a,b,u,goodDown){if(a==null||b==null)return"";const d=Math.round((b-a)*10)/10;if(!d)return' <span class="note">(±0)</span>';const good=goodDown?d<0:d>0;return' <b style="color:var(--'+(good?"acc":"warn")+')">('+(d>0?"+":"−")+f1(Math.abs(d))+" "+u+")</b>"}
// Plank Start/Bestwert aus Fitness-Test (rek.js) bzw. Rekorden – keine manuelle Eingabe mehr nötig
function pvPlank(){try{const T=typeof myTst==="function"?myTst():{},R=typeof myRec==="function"?myRec():{},r=R.plank||{},t0=T.t0&&T.t0.plank,t1=T.t1&&T.t1.plank;
  const st=t0!=null?+t0:(r.f!=null?+r.f:null),vs=[t0,t1,r.b,...Object.values(T||{}).map(x=>x&&x.plank)].filter(v=>v!=null).map(Number),be=vs.length?Math.max(...vs):null;return[st,be]}catch(e){return[null,null]}}
function pvRender(){const o=pvGet(),L=o.log||[],last=k=>{for(let i=L.length-1;i>=0;i--)if(L[i][k]!=null)return L[i][k];return null};
  ["Sex","H","W0","Wz","B0"].forEach(k=>{const v=o[k==="Sex"?"sex":k.toLowerCase()];$("pv"+k).value=v==null?"":String(v).replace(".",",")});
  const w=last("w"),b=last("b"),pk=pvPlank(),p0=pk[0]!=null?pk[0]:o.p0,pl=pk[1]!=null?pk[1]:last("p");let s="<h3>📊 Vorher – Nachher</h3>";
  if(!o.w0&&!o.b0&&p0==null&&pl==null&&!L.length)s+='<p class="note" style="margin:0">Noch keine Werte. Trag unten deine Startwerte ein – dann siehst du hier deinen Fortschritt.</p>';
  else{s+='<table class="pvt"><tr><td></td><td>Start</td><td>Aktuell</td></tr>'+
    '<tr><td>⚖️ Gewicht</td><td>'+f1(o.w0)+' kg</td><td>'+f1(w)+' kg'+pvDiff(o.w0,w,"kg",o.wz==null||o.w0==null||o.wz<o.w0)+'</td></tr>'+
    '<tr><td>📏 Bauch</td><td>'+f1(o.b0)+' cm</td><td>'+f1(b)+' cm'+pvDiff(o.b0,b,"cm",true)+'</td></tr>'+
    '<tr><td>⏱️ Plank</td><td>'+f1(p0)+' s</td><td>'+f1(pl)+' s'+pvDiff(p0,pl,"s",false)+'</td></tr></table>';
    const cw=w!=null?w:o.w0;
    if(o.wz&&cw)s+='<p class="note" style="margin:8px 0 0">🎯 Ziel '+f1(o.wz)+' kg – '+(Math.abs(cw-o.wz)<0.25?"erreicht! 🎉":"noch "+f1(Math.round(Math.abs(cw-o.wz)*10)/10)+" kg")+'</p>';
    if(o.h&&cw)s+='<p class="note" style="margin:4px 0 0">BMI: '+f1(Math.round(cw/((o.h/100)**2)*10)/10)+' (bei viel Muskeln nur grob aussagekräftig)</p>'}
  $("pvSum").innerHTML=s;
  $("pvLog").innerHTML=L.length?'<table class="pvt">'+L.slice().reverse().map((e,i)=>'<tr><td>'+e.d.split("-").reverse().slice(0,2).join(".")+'</td><td>'+(e.w!=null?f1(e.w)+" kg":"")+'</td><td>'+(e.b!=null?f1(e.b)+" cm":"")+'</td><td>'+(e.p!=null?f1(e.p)+" s":"")+'</td><td><button class="chip" data-i="'+(L.length-1-i)+'" style="padding:8px 10px;font-size:14px;color:#ff8f8f;border-color:transparent">Löschen</button></td></tr>').join("")+'</table>':'<p class="note" style="margin:0">Noch keine Messwerte.</p>';
  $("pvLog").querySelectorAll("button[data-i]").forEach(bt=>bt.onclick=()=>{const o2=pvGet(),x=o2.log.splice(+bt.dataset.i,1)[0],kd=pvKey();pvSet(o2);pvRender();
    if(x)undoBar("Messwert gelöscht",()=>{if(pvKey()!==kd)return;const o=pvGet();o.log=(o.log||[]).filter(y=>y.d!==x.d);o.log.push(x);o.log.sort((a,b)=>a.d<b.d?-1:1);pvSet(o);pvRender()})})}
$("bPv").onclick=()=>{$("pvMsg").textContent="";["pvNW","pvNB"].forEach(i=>$(i).value="");pvRender();$("pv").style.display="block";$("pv").scrollTop=0};
$("pvX").onclick=()=>$("pv").style.display="none";
["pvSex","pvH","pvW0","pvWz","pvB0"].forEach(i=>$(i).onchange=()=>{pvFromForm("pv");pvRender()});
$("pvAdd").onclick=()=>{const e={d:todayK(),w:num($("pvNW").value),b:num($("pvNB").value)};
  if(e.w==null&&e.b==null){$("pvMsg").textContent="Bitte mindestens einen Wert eintragen.";return}
  const o=pvGet();o.log=(o.log||[]).filter(x=>x.d!==e.d);o.log.push(e);o.log.sort((a,b)=>a.d<b.d?-1:1);
  if(o.w0==null&&e.w!=null)o.w0=e.w;if(o.b0==null&&e.b!=null)o.b0=e.b;if(!o.d0)o.d0=e.d;pvSet(o);
  ["pvNW","pvNB"].forEach(i=>$(i).value="");$("pvMsg").textContent="✅ Gespeichert";pvRender()};
// ---------- Feedback & Umfrage ----------
const FBK=[["frage","❓ Frage"],["idee","💡 Idee"],["problem","🐞 Problem"],["lob","👍 Lob"]];
let fbSel="idee";
function renderFbKind(){chips("fbKind",FBK.map(x=>x[0]),fbSel,v=>FBK.find(x=>x[0]===v)[1],v=>{fbSel=v})}
function fbOpen(){if(!token){showLogin();return}fbSel="idee";renderFbKind();$("fbTxt").value=ls("fbDraft","");$("fbMsg").textContent="";
  $("fbMailHint").textContent=email?"Max kann dir direkt per Mail antworten ("+email+").":"Tipp: Mit E-Mail unter „🔔 Erinnerungen“ kann Max dir direkt antworten.";$("fb").style.display="flex"}
$("bFb").onclick=fbOpen;
$("fbX").onclick=()=>$("fb").style.display="none";
$("fbTxt").oninput=()=>lsSet("fbDraft",$("fbTxt").value);
async function fbPost(body,msgEl,btn){
  if(!navigator.onLine){$(msgEl).textContent="⚠️ Keine Internetverbindung – bitte später nochmal.";return false}
  $(btn).disabled=true;$(msgEl).textContent="Wird gesendet …";
  try{const r=await api("feedback",Object.assign({token},body));$(btn).disabled=false;
    if(r.ok)return true;$(msgEl).textContent="⚠️ "+(r.err==="unbekannte Aktion"?"Feedback ist gleich startklar – bitte in ein paar Minuten nochmal.":(r.err||"Fehler"));return false}
  catch(e){$(btn).disabled=false;$(msgEl).textContent="⚠️ Keine Verbindung – bitte später nochmal.";return false}}
$("fbSend").onclick=async()=>{const t=$("fbTxt").value.trim();if(t.length<3){$("fbMsg").textContent="Bitte kurz beschreiben, worum es geht.";return}
  if(await fbPost({kind:fbSel,text:t},"fbMsg","fbSend")){lsSet("fbDraft","");$("fbTxt").value="";$("fbMsg").textContent="✅ Danke! Ist bei Max angekommen."}};
const SVN=[1,2,3,4,5],SVD=["Ja, alle","Meistens","Selten","Nein"],SVA=["zu wenig","passt","zu viel"];
const SVX=[...new Set(Object.values(EX).map(e=>e.n.split(" – ")[0]))];
let sv={note:0,geschafft:"",umfang:"",schwer:[],leicht:[]};
function multi(id,list,arr){const el=$(id);el.innerHTML="";list.forEach(n=>{const b=document.createElement("button");b.className="chip"+(arr.includes(n)?" on":"");b.textContent=n;
  b.onclick=()=>{const i=arr.indexOf(n);if(i<0)arr.push(n);else arr.splice(i,1);b.className="chip"+(arr.includes(n)?" on":"")};el.appendChild(b)})}
function svOpen(){if(!token){showLogin();return}$("fb").style.display="none";sv={note:0,geschafft:"",umfang:"",schwer:[],leicht:[]};
  chips("svNote",SVN,0,v=>"⭐".repeat(v),v=>{sv.note=v});chips("svDone",SVD,"",v=>v,v=>{sv.geschafft=v});chips("svAmt",SVA,"",v=>v,v=>{sv.umfang=v});
  multi("svHard",SVX,sv.schwer);multi("svEasy",SVX,sv.leicht);$("svTxt").value="";$("svMsg").textContent="";$("sv").style.display="block";$("sv").scrollTop=0}
$("fbSv").onclick=svOpen;
$("svX").onclick=()=>$("sv").style.display="none";
$("svSend").onclick=async()=>{if(!sv.note&&!sv.geschafft&&!sv.umfang&&!sv.schwer.length&&!sv.leicht.length&&!$("svTxt").value.trim()){$("svMsg").textContent="Bitte mindestens eine Frage beantworten.";return}
  if(await fbPost({kind:"umfrage",survey:Object.assign({},sv,{app:$("svTxt").value.trim()})},"svMsg","svSend")){lsSet("svDone",1);$("sv").style.display="none";renderMenu();ask("<b>✅ Danke fürs Mitmachen!</b><br>Deine Antworten sind bei Max. Am 1.12. geht's los – zieh durch! 💪",()=>{},null,"Super","Schließen")}};

// ---------- Abschluss-Feedback Dezember / Januar-Frage: ab 28.12. Banner + einmal täglich Pop-up, bis ausgefüllt ----------
const JSV_FROM="2026-12-28",JSV_TO="2026-12-31";
const jsvOn=()=>!!token&&todayK()>=JSV_FROM&&todayK()<=JSV_TO&&!ls("jsvDone",0)&&!((state.ch||{}).rec||{}).jsvd&&(state.start||"")<"2026-12-20";
const JSV={jan:["✅ Ja","🤔 Vielleicht","❌ Nein"],rh:["📅 Feste Tage (z. B. Mo · Mi · Fr)","🔀 Feste Anzahl, Tage suche ich mir aus","Egal"],tg:[1,2,3,4,5,6,7],rt:["🔥 Richtig gut","👍 Ganz nett","😐 Egal","🙅 Lieber keine Push"],mot:["🏆 Preise / Gewinn","📊 Ranking & Punkte","👀 Freunde sehen, dass ich trainiere","😬 Sozialer Druck – nicht hinten liegen","🔥 Serie nicht verlieren","📈 Meine Fortschritte (Test, Rekorde)","⚔️ Duelle","⏱️ Kurze, geführte Workouts"],pm:["einmalig","monatlich","jährlich"],sm:["💯 Alles wirklich gemacht","🤏 1–2 Mal geschummelt","🙈 Öfter geschummelt"],amt:["zu wenig","passt","zu viel"],ch:["genau richtig","zu viele","gerne mehr","mache ich eh nicht"],
  best:["Ranking & Punkte","Duelle","Challenges","Sprachcoach","Kurze Workouts","Gemeinsam mit Freunden","Rekorde & Zähler"],fr:["Ja","Vielleicht","Nein"],kb:["Ja, habe schon eine","Ja, ich besorge mir eine","Vielleicht","Nein, lieber ohne Geräte"],pay:["Ja","Vielleicht","Nein, nur kostenlos"]};
let jsv={};
function jsvOpen(){if(!token){showLogin();return}jsv={jan:"",kb:"",rh:"",tg:0,rt:"",amt:"",ch:"",note:0,best:[],mot:[],fr:"",pay:"",pm:"",sm:""};$("jsvPayX").style.display="none";
  const why=()=>{$("jsvWhyL").textContent=jsv.jan==="✅ Ja"?"Was müsste besser werden, damit es im Januar noch mehr Spaß macht?":"Was müsste passieren, damit du im Januar (wieder) dabei bist?"};
  chips("jsvJan",JSV.jan,"",v=>v,v=>{jsv.jan=v;why()});chips("jsvKb",JSV.kb,"",v=>v,v=>{jsv.kb=v});chips("jsvRh",JSV.rh,"",v=>v,v=>{jsv.rh=v});chips("jsvTg",JSV.tg,0,v=>v+(v===1?" Tag":" Tage"),v=>{jsv.tg=v});chips("jsvRt",JSV.rt,"",v=>v,v=>{jsv.rt=v});chips("jsvSm",JSV.sm,"",v=>v,v=>{jsv.sm=v});chips("jsvAmt",JSV.amt,"",v=>v,v=>{jsv.amt=v});chips("jsvCh",JSV.ch,"",v=>v,v=>{jsv.ch=v});
  chips("jsvNote",[1,2,3,4,5],0,v=>"⭐".repeat(v),v=>{jsv.note=v});multi("jsvBest",JSV.best,jsv.best);chips("jsvFr",JSV.fr,"",v=>v,v=>{jsv.fr=v});chips("jsvPay",JSV.pay,"",v=>v,v=>{jsv.pay=v;$("jsvPayX").style.display=/^Nein/.test(v)?"none":"block"});chips("jsvPayM",JSV.pm,"",v=>v,v=>{jsv.pm=v});multi("jsvMot",JSV.mot,jsv.mot);
  why();$("jsvWhy").value=ls("jsvW","");$("jsvTxt").value=ls("jsvT","");$("jsvGo").value=ls("jsvG","");$("jsvMsg").textContent="";$("jsv").style.display="block";$("jsv").scrollTop=0}
$("jsvWhy").oninput=()=>lsSet("jsvW",$("jsvWhy").value);$("jsvTxt").oninput=()=>lsSet("jsvT",$("jsvTxt").value);$("jsvGo").oninput=()=>lsSet("jsvG",$("jsvGo").value);
$("jsvX").onclick=()=>{jsvNext=null;$("jsv").style.display="none"};
$("jsvSend").onclick=async()=>{if(!jsv.jan){$("jsvMsg").textContent="Bitte zumindest sagen, ob du im Januar dabei wärst.";return}
  const t="Im Januar dabei: "+jsv.jan+"\nWas müsste passieren / besser werden: "+($("jsvWhy").value.trim()||"–")+"\nTage pro Woche Januar: "+(jsv.tg||"–")+"\nFeste Tage oder frei wählbar: "+(jsv.rh||"–")+"\nPush an Ruhetagen (Dehnen/Mobility freiwillig): "+(jsv.rt||"–")+"\nKettlebell-Challenge Januar: "+(jsv.kb||"–")+"\nMotivation: "+(jsv.mot.join(", ")||"–")+"\nWeitergemacht / aufgehört weil: "+($("jsvGo").value.trim()||"–")+"\nEhrlich gemacht oder geschummelt: "+(jsv.sm||"–")+"\nUmfang täglich: "+(jsv.amt||"–")+"\nChallenges: "+(jsv.ch||"–")+"\nNote: "+(jsv.note?"⭐".repeat(jsv.note)+" ("+jsv.note+"/5)":"–")+"\nAm besten: "+(jsv.best.join(", ")||"–")+"\nÄndern / aufgefallen: "+($("jsvTxt").value.trim()||"–")+"\nFreunde mitbringen: "+(jsv.fr||"–")+"\nFür die App zahlen: "+(jsv.pay||"–")+(jsv.pay&&!/^Nein/.test(jsv.pay)?" · "+(jsv.pm||"?")+" "+($("jsvPayE").value.trim()||"?")+" €":"")+"\n🔥-Serie retten wert: "+($("jsvFl").value.trim()?$("jsvFl").value.trim()+" €":"–");
  // Server nimmt 2000 Zeichen je Eintrag: lange Antworten in Teilen schicken
  const L=[...t],T=[];while(L.length)T.push(L.splice(0,900).join(""));let ok=true;for(let i=T.length>2||t.length>1900?0:-1;ok&&i<T.length;i++){ok=await fbPost({kind:"januar",text:i<0?t:"Teil "+(i+1)+" von "+T.length+":\n"+T[i]},"jsvMsg","jsvSend");if(i<0)break}
  if(ok){lsSet("jsvDone",1);try{const R=myRec();state.ch.rec=Object.assign({jsvd:{b:1,bd:todayK(),f:1,fd:todayK(),n:0,t:0,h:[]}},R);rekSave()}catch(e){}lsSet("jsvW","");lsSet("jsvT","");lsSet("jsvG","");$("jsv").style.display="none";renderMenu();
    ask(jsv.jan==="✅ Ja"?"<b>✅ Danke! Du bist im Januar dabei 💪</b><br>Max meldet sich mit allen Infos.":"<b>✅ Danke für dein ehrliches Feedback!</b><br>Max schaut sich alles an.",()=>{},null,"Super","Schließen");if(jsvNext&&!running){const x=jsvNext;jsvNext=null;const y=$("mYes"),o=y&&y.onclick;if(y)y.onclick=e=>{o&&o.call(y,e);start(x[0],x[1])}}}};
function jsvPop(){const t=todayK();if(!jsvOn()||ls("jsvAsk:"+t,0)||running||(typeof RR!=="undefined"&&RR))return;if(getComputedStyle($("modal")).display!=="none")return;lsSet("jsvAsk:"+t,1);let tries=0;
  const go=()=>{if(running||getComputedStyle($("modal")).display!=="none"){if(++tries<40)setTimeout(go,3000);return}ask("🗓️ <b>Der Dezember ist fast geschafft!</b><br>Wärst du im Januar wieder dabei? Und was sollen wir besser machen?<br><span style=\"font-size:14px\">Ca. 3 Minuten – bitte bis 31.12. ausfüllen. Danke!</span>",jsvOpen,null,"Jetzt ausfüllen","Gleich")};setTimeout(go,1500)}
$("remG").onclick=()=>remGo("g");$("remI").onclick=()=>remGo("i");
function remGo(kind){const v=($("remT")&&$("remT").value)||"18:00",hh=v.slice(0,2),mm=v.slice(3,5);let d=new Date();if(d.getDay()===0)d.setDate(d.getDate()+1);
  const ds=key(d).replace(/-/g,""),e=new Date(2000,0,1,+hh,+mm+15),et=String(e.getHours()).padStart(2,"0")+String(e.getMinutes()).padStart(2,"0");
  const link=location.origin+location.pathname,rr="RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR,SA;UNTIL=20261231T225959Z";
  if(kind==="g"){window.open("https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent("💪 CYF Workout")+"&dates="+ds+"T"+hh+mm+"00/"+ds+"T"+et+"00&ctz=Europe/Berlin&recur="+encodeURIComponent(rr)+"&details="+encodeURIComponent("Zeit fürs Workout: "+link),"_blank");return}
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//CYF//DE","BEGIN:VEVENT","UID:cyf-"+Date.now()+"@cyf","DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z","DTSTART:"+ds+"T"+hh+mm+"00","DTEND:"+ds+"T"+et+"00",rr,"SUMMARY:CYF Workout","DESCRIPTION:Zeit fürs Workout: "+link,"URL:"+link,"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:CYF Workout","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  if(/iPad|iPhone|iPod/.test(navigator.userAgent)){location.href="data:text/calendar;charset=utf-8,"+encodeURIComponent(ics);return}
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));a.download="cyf-erinnerung.ics";document.body.appendChild(a);a.click();a.remove()}
// 13.12.2026 (Max): fertige Workouts – kurze Pausen um 5 s verlängern, höchstens 2×; jedes Workout startet wieder mit der Originalzeit
let pz5=0;function pz5Paint(){const b=$("bPz5");if(!b)return;const on=running&&W[curW]&&W[curW].xw&&pz5<2;b.style.display=on?"block":"none";b.textContent="⏸ +5 s Pause"+(pz5?" ("+pz5+"/2)":"")}
$("bPz5").onclick=()=>{if(!running||pz5>=2)return;pz5++;steps.forEach((st,i)=>{if(i>=idx&&st.type==="rest"&&st.sec<30){st.sec+=5;if(i===idx){remain+=5;total+=5}}});toast("Pausen jetzt +"+pz5*5+" s");pz5Paint();render();saveRun()};
$("bSkip").onclick=()=>{if(!running||!steps[idx]||steps[idx].type!=="prep")return;lsSet("introSkip",ls("introSkip",0)+1);remain=Math.min(remain,5);$("bSkip").style.display="none";say(["n_"+steps[idx].ex],true);if(paused)unpause();render();saveRun()};


