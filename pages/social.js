// CYF – Gruppe & Teilen: „Wer fehlt heute?“, Überholt-Hinweis, Anstupsen, Comeback-Banner,
// Teilen-Karte (Bild), Gesundheitshinweis beim ersten Start, Datenschutz & Kontakt.
// Läuft komplett im Handy – braucht keine Änderung am Server.
(function(){
const SITE="https://challenge-your-friends.github.io/";
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const css=document.createElement("style");
css.textContent=".who{padding:14px 16px}.who .wh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:8px}.who .wh b{font-size:15px}.who .wh span{font-size:13px;color:var(--mut);white-space:nowrap}"
 +".who .bar{margin:0 0 10px}.who p{font-size:14px;line-height:1.45;color:#ddd}.who p.me{color:var(--warn);font-weight:700}.who .chip{width:100%;margin-top:10px}"
 +".banner .bx{float:right;margin-left:8px;cursor:pointer;opacity:.7;font-weight:700}"
 +"#shr,#legal{display:none;position:fixed;inset:0;background:var(--bg);overflow:auto;padding:20px;z-index:12}#shr img{display:block;width:100%;max-width:340px;margin:0 auto 14px;border-radius:16px;box-shadow:0 6px 24px rgba(0,0,0,.6)}"
 +"#legal h2{font-size:18px;margin:18px 0 6px;color:var(--acc)}#legal p,#legal li{font-size:14px;line-height:1.5;color:#ddd;margin-bottom:6px}#legal ul{padding-left:20px}";
document.head.appendChild(css);

// ---------- Wer fehlt heute? ----------
function nameList(a,max){const n=a.slice(0,max).map(E).join(", ");return a.length>max?n+" +"+(a.length-max):n}
function shareText(text){
  if(navigator.share){navigator.share({text}).catch(()=>{});return}
  window.open("https://wa.me/?text="+encodeURIComponent(text),"_blank")}
function confetti(){if(document.getElementById("cft"))return;const c=document.createElement("canvas");c.id="cft";c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60";
  const W=c.width=innerWidth,H=c.height=innerHeight,x=c.getContext("2d");document.body.appendChild(c);
  const col=["#3ddc84","#ffb020","#4aa3ff","#ff5c5c","#f2f2f2","#c77dff"],P=[];
  for(let i=0;i<140;i++)P.push({x:Math.random()*W,y:-20-Math.random()*H*.6,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,s:5+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:col[i%col.length]});
  const t0=Date.now(),D=4200;
  (function step(){const e=Date.now()-t0;x.clearRect(0,0,W,H);x.globalAlpha=e>D-800?Math.max(0,(D-e)/800):1;
    P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});
    if(e<D)requestAnimationFrame(step);else c.remove()})()}
function renderWho(){const el=$("whoBox");if(!el)return;
  const t=todayK(),gn=$("grpNote");
  {const h=document.querySelector("#tab-rank .card h3");if(h&&others.length){const inn=ALLU.filter(u=>u.G.in).length,out=ALLU.filter(u=>!u.G.in&&!u.G.never).length;
    h.innerHTML='🏆 Ranking <span style="font-size:12px;color:var(--mut);font-weight:400;margin-left:6px">👥 '+inn+(t>=CH_START?' im Rennen':' dabei')+(t>=CH_START?' · 💀 '+out+' raus':'')+'</span>'}}
  if(gn)gn.innerHTML=t>=CH_START&&others.length?"🏅 <b>Gruppenpunkte: "+GP+"</b> – Tage, an denen alle Aktiven durch waren. Im Ranking steht, wer ab "+(JAN()?"4.1.":"1.12.")+" mindestens ein Workout gemacht hat. 7 Tage ohne Training = Warnung, 14 Tage = raus (außer „🤒 Krank / Pause“ unter „Mehr“).":"";
  if(!others.length||!state.name||t<MYS()){el.innerHTML="";return}
  const act=RK.filter(r=>r.cnt),done=act.filter(r=>r.today),miss=act.filter(r=>!r.today),me=act.find(r=>r.me);
  const gp=t>=CH_START?'<span>🏅 Gruppenpunkte: <b style="color:var(--fg)">'+GP+'</b></span>':'<span>'+(done.length?nameList(done.map(r=>r.me?"Du":r.name),3):"")+'</span>';
  if(act.length<2){el.innerHTML=t>=CH_START&&MYG.cnt?'<div class="card who"><div class="wh"><b>👥 Die Gruppe füllt sich</b>'+gp+'</div><p>Noch ist kaum jemand aktiv. Dabei ist, wer ab '+(JAN()?'4.1.':'1.12.')+' sein erstes Workout gemacht hat.</p></div>':"";return}
  if(JAN()&&!janTag(t)){el.innerHTML="";return}
  if(isRest(t)){el.innerHTML=done.length?'<div class="card who"><div class="wh"><b>😴 Ruhetag</b>'+gp+'</div><p>Freiwillig trainiert: '+nameList(done.map(r=>r.me?"Du":r.name),8)+' – Respekt. 💪</p></div>':"";return}
  const pc=Math.round(100*done.length/act.length),iMiss=!!(me&&!me.today);
  let txt,cls="";
  if(!miss.length){txt="🎉 Alle durch – "+(t>=CH_START?"Gruppenpunkt geholt!":"starke Truppe!");
    if(ls("cfDay","")!==t&&!running){lsSet("cfDay",t);setTimeout(confetti,400)}}
  else if(iMiss&&miss.length===1){txt="😬 Alle anderen sind durch – nur du fehlst noch"+(t>=CH_START?" für den Gruppenpunkt!":"!");cls="me"}
  else if(iMiss&&done.length){txt="Du fehlst noch · offen: "+nameList(miss.filter(r=>!r.me).map(r=>r.name),6);cls="me"}
  else if(iMiss)txt="Noch keiner durch – sei heute der oder die Erste. Offen: Du, "+nameList(miss.filter(r=>!r.me).map(r=>r.name),6);
  else txt="Es fehlen noch: "+nameList(miss.map(r=>r.name),8);
  const nudge=!iMiss&&miss.length;
  el.innerHTML='<div class="card who"><div class="wh"><b>👥 Heute durch: '+done.length+' von '+act.length+'</b>'+gp+'</div>'
   +'<div class="bar"><div style="width:'+pc+'%"></div></div><p class="'+cls+'">'+txt+'</p>'
   +(nudge?'<button class="chip" id="whoNudge">📣 Die Fehlenden anstupsen (WhatsApp)</button>':'')+'</div>';
  const b=$("whoNudge");if(b)b.onclick=()=>shareText("📣 CYF: Heute sind schon "+done.length+" von "+act.length+" durch. Es fehlen noch: "+miss.map(r=>r.name).join(", ")+". Ohne euch kein Gruppenpunkt 💪\n"+SITE)}

// ---------- Aktive Gruppe: Warnung, raus, Krank / Pause ----------
const fmtD=k=>k.split("-").reverse().slice(0,2).join(".")+".";
function grpHtml(){const t=todayK();if(t<CH_START||!state.name||!token)return"";const G=MYG;
  if(G.pz){const z=(state.ch.pz||[]).filter(r=>r&&!r[1]).pop();return '<div class="banner info" style="background:#2a2e37;color:#ddd">⏸ <b>Pause aktiv</b>'+(z?" seit "+fmtD(z[0]):"")+'. Du bleibst in der Gruppe und zählst nicht bei „Wer fehlt“. Die '+(JAN()?'−2 pro verpasstem Training':'−3 pro verpasstem Tag')+' laufen weiter. Die Pause endet mit deinem nächsten Workout. <a id="pzEnd" style="text-decoration:underline;cursor:pointer">Pause jetzt beenden</a></div>'}
  if(G.never)return '<div class="banner info" style="background:#1d2a3a;color:#bcd8ff">👋 <b>Noch nicht im Ranking.</b> Mach dein erstes Workout – dann bist du in der Gruppe dabei.</div>';
  if(!G.in)return '<div class="banner bad">🚪 <b>Du bist raus aus Ranking und Gruppe</b> – '+G.idle+' Tage ohne Training. Mit dem nächsten Workout bist du sofort wieder drin.</div>';
  if(G.idle>7){const left=15-G.idle;return '<div class="banner bad">⚠️ <b>'+G.idle+' Tage ohne Training.</b> Noch '+left+' Tag'+(left===1?"":"e")+', dann fliegst du aus Ranking und Gruppe. Jetzt trainieren – oder bei Krankheit unter „Mehr“ → „🤒 Krank / Pause“ drücken.</div>'}
  return""}
async function pzPush(){const r=await api("save",{token,data:{days:state.days,ms:state.ms,ch:state.ch,bx:(typeof bonus==="number"?bonus:0),g:state.g||undefined}});if(!r.ok)throw new Error(r.err||"save");
  const m=await api("me",{token});if(!m.ok)throw new Error("me");return m}
async function pzSet(on){const t=todayK(),old=JSON.stringify(state.ch.pz||null);
  if(!navigator.onLine){toast("Keine Verbindung – bitte später nochmal");return}
  const z=Array.isArray(state.ch.pz)?state.ch.pz.slice(-9):[];
  let z2=z;if(on)z2.push([t,""]);else z2=z.filter(r=>r&&(r[1]||r[0]<t)).map(r=>r[1]?r:[r[0],addDays(t,-1)]);
  state.ch.pz=z2;lsSet("state",state);renderMenu();
  try{const m=await pzPush(),kept=JSON.stringify((m.data&&m.data.ch&&m.data.ch.pz)||null)===JSON.stringify(z2)||(!z2.length&&!(m.data&&m.data.ch&&m.data.ch.pz));
    if(!kept){const o=JSON.parse(old);if(o)state.ch.pz=o;else delete state.ch.pz;lsSet("state",state);renderMenu();
      ask("🛠️ <b>„Krank / Pause“ wird gerade freigeschaltet.</b><br>Bitte in Kürze nochmal versuchen. Keine Sorge: Vor Mitte Dezember fliegt niemand raus.",()=>{},null,"Okay","Schließen");return}
    toast(on?"⏸ Pause aktiv – gute Besserung!":"▶ Pause beendet – willkommen zurück!");loadRank()}
  catch(e){const o=JSON.parse(old);if(o)state.ch.pz=o;else delete state.ch.pz;lsSet("state",state);renderMenu();toast("Speichern fehlgeschlagen – bitte später nochmal")}}
function pzAsk(){if(!token){showLogin();return}
  if(todayK()<CH_START){ask("🤒 <b>Krank / Pause</b><br>Gibt es ab dem Challenge-Start am 1.12. In der Testphase fliegt niemand raus.",()=>{},null,"Okay","Schließen");return}
  if(MYG.pz){ask("▶ <b>Pause beenden?</b><br>Dann zählst du wieder ganz normal bei „Wer fehlt“ und beim Gruppenpunkt.",()=>pzSet(false),null,"Pause beenden","Abbrechen");return}
  ask("🤒 <b>Krank / Pause aktivieren?</b><br><span style=\"font-size:14px;line-height:1.5\">Du bleibst im Ranking. Die Minuspunkte für verpasste Trainings laufen weiter. Endet mit dem nächsten Workout.</span>",()=>pzSet(true),null,"Pause aktivieren","Abbrechen")}
if($("bPz"))$("bPz").onclick=pzAsk;

// ---------- Überholt / überholt worden ----------
function trackRank(){const t=todayK();
  if(!others.length||!state.name||t<MYS())return;
  const me=RK.find(r=>r.me);if(!me)return;
  const all=RK.map(r=>r.name),ahead=RK.filter(r=>r.pl<me.pl).map(r=>r.name),snap=ls("rkSnap",null);
  if(snap&&snap.u===state.name&&Array.isArray(snap.all)){
    const over=ahead.filter(n=>snap.all.includes(n)&&!snap.ahead.includes(n));
    const got=snap.ahead.filter(n=>{const r=RK.find(x=>x.name===n);return r&&r.pl>me.pl});
    if(over.length||got.length){const old=ls("rkNews",null),o=(old&&old.d===t&&old.u===state.name)?old:{d:t,u:state.name,over:[],got:[]};
      over.forEach(n=>{if(!o.over.includes(n))o.over.push(n);o.got=o.got.filter(x=>x!==n)});
      got.forEach(n=>{if(!o.got.includes(n))o.got.push(n);o.over=o.over.filter(x=>x!==n)});
      o.x=0;lsSet("rkNews",o)}}
  lsSet("rkSnap",{u:state.name,all,ahead})}
function newsHtml(){const t=todayK(),n=ls("rkNews",null),me=RK.find(r=>r.me);
  if(!n||n.d!==t||n.u!==state.name||n.x||!me||!others.length)return"";
  const still=n.over.filter(x=>{const r=RK.find(y=>y.name===x);return r&&r.pl<me.pl}),beh=n.got.filter(x=>{const r=RK.find(y=>y.name===x);return r&&r.pl>me.pl});
  let h="";
  if(still.length)h+='<div class="banner bad"><span class="bx" data-nx="1">✕</span>⚡ <b>'+nameList(still,3)+'</b> '+(still.length>1?"haben":"hat")+' dich überholt – du bist jetzt auf Platz '+me.pl+'. Hol dir den Platz zurück!</div>';
  if(beh.length)h+='<div class="banner good"><span class="bx" data-nx="1">✕</span>🚀 Du hast <b>'+nameList(beh,3)+'</b> überholt – jetzt Platz '+me.pl+'!</div>';
  return h}
function cbHtml(){if(AFT())return"";const st=compute();if(!st.cb||!st.cb.on||todayK()<MYS())return"";
  const left=3-st.cb.n;
  return '<div class="banner info" style="background:#1d2a3a;color:#bcd8ff">🔁 <b>Comeback-Mission:</b> '+st.cb.n+' von 3. Noch '+left+' Workout'+(left===1?"":"s")+' in Folge, dann gibt\'s <b>+3 zurück</b>.</div>'}
function renderExtra(){const b=$("banners");if(!b)return;
  b.querySelectorAll(".socx").forEach(x=>x.remove());
  if($("bPzS"))$("bPzS").textContent=MYG.pz?"⏸ Pause ist aktiv – antippen zum Beenden":"länger krank oder im Urlaub? Dann fliegst du nicht aus der Gruppe";
  const h=grpHtml()+newsHtml()+cbHtml();if(!h)return;
  const w=document.createElement("div");w.className="socx";w.innerHTML=h;b.appendChild(w);
  w.querySelectorAll("[data-nx]").forEach(x=>x.onclick=()=>{const n=ls("rkNews",null);if(n){n.x=1;lsSet("rkNews",n)}renderExtra()});
  const pe=$("pzEnd");if(pe)pe.onclick=pzAsk}

// ---------- Teilen-Karte ----------
const SPR=["Ausreden gibt's keine.","Dein Sofa vermisst dich nicht.","Mitmachen oder zugucken?","Wer fehlt, verliert Punkte.","Kurz halten, lange angeben.","10 Minuten. Jeden Tag. Fertig.","Zittern ist nur Applaus von innen.","Heute gehalten, morgen stolz."];
let shr=null;
function wrap(ctx,text,x,y,maxW,lh,maxL){const ws=String(text).split(" ");let line="",n=0;
  for(let i=0;i<ws.length;i++){const tst=line?line+" "+ws[i]:ws[i];
    if(ctx.measureText(tst).width>maxW&&line){n++;if(n>=maxL){ctx.fillText(line.replace(/.{0,2}$/,"…"),x,y);return y+lh}ctx.fillText(line,x,y);y+=lh;line=ws[i]}else line=tst}
  if(line){ctx.fillText(line,x,y);y+=lh}return y}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function drawCard(o,icon){const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  const F=(w,s)=>w+" "+s+'px system-ui,-apple-system,"Segoe UI",Roboto,"Apple Color Emoji","Noto Color Emoji",sans-serif';
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#0f1115");g.addColorStop(1,"#12301f");x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle="rgba(61,220,132,.10)";x.beginPath();x.arc(W-120,160,300,0,7);x.fill();
  // Kopf
  let bx=80;if(icon){try{x.save();rr(x,80,80,130,130,30);x.clip();x.drawImage(icon,80,80,130,130);x.restore();bx=240}catch(e){}}
  x.textBaseline="alphabetic";x.fillStyle="#3ddc84";x.font=F(800,84);x.fillText("CYF",bx,150);
  x.fillStyle="#f2f2f2";x.font=F(600,38);x.fillText("Challenge Your Friends",bx,200);
  // Überschrift
  x.fillStyle="#f2f2f2";x.font=F(800,82);let y=wrap(x,o.head,80,390,W-160,96,3);
  if(o.sub){x.fillStyle="#9aa0aa";x.font=F(500,42);y=wrap(x,o.sub,80,y+6,W-160,54,2)}
  // Name
  x.fillStyle="#3ddc84";x.font=F(800,64);x.fillText(o.name.length>18?o.name.slice(0,17)+"…":o.name,80,Math.max(y+70,680));
  // Werte
  const bw=(W-160-2*24)/3,by=760;
  o.stats.forEach((s,i)=>{const X=80+i*(bw+24);x.fillStyle="#1a1d24";rr(x,X,by,bw,230,28);x.fill();
    x.textAlign="center";x.fillStyle=s.c||"#f2f2f2";x.font=F(800,s.v.length>4?72:92);x.fillText(s.v,X+bw/2,by+125);
    x.fillStyle="#9aa0aa";x.font=F(500,34);x.fillText(s.l,X+bw/2,by+190);x.textAlign="left"});
  // Spruch
  x.fillStyle="#f2f2f2";x.font=F(700,50);wrap(x,"„"+o.spr+"“",80,1100,W-160,62,2);
  // Fuß
  x.fillStyle="#3ddc84";rr(x,80,1215,W-160,84,42);x.fill();x.fillStyle="#000";x.font=F(800,36);x.textAlign="center";x.fillText("Mach mit: challenge-your-friends.github.io",W/2,1269);x.textAlign="left";
  return c}
function loadIcon(){return new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src="icon-192.png";setTimeout(()=>res(null),2500)})}
function myLine(){const st=compute(),me=RK.find(r=>r.me),n=others.length?RK.length:0;
  return {name:state.name||"Ich",pl:me&&n?me.pl:0,n,pts:st.pts,streak:st.streak}}
async function openShare(head,sub){const m=myLine();
  const o={head,sub:sub||"",name:m.name,spr:SPR[Math.floor(Math.random()*SPR.length)],stats:[
    {v:m.pl?m.pl+".":"–",l:m.n?"Platz von "+m.n:"Platz"},{v:String(m.pts),l:Math.abs(m.pts)===1?"Punkt":"Punkte",c:m.pts<0?"#ff5c5c":"#3ddc84"},{v:m.streak>=3?m.streak+"🔥":String(m.streak),l:"Serie"}]};
  const text="💪 "+m.name+" bei CYF – "+head.replace(/[✅🏆👑⚡]/g,"").trim()+(m.pl?" · Platz "+m.pl+" von "+m.n:"")+" · "+m.pts+" Punkte"+(m.streak>=3?" · Serie "+m.streak+"🔥":"")+"\nMach mit: "+SITE;
  const c=drawCard(o,await loadIcon());
  let el=$("shr");if(!el){el=document.createElement("div");el.id="shr";document.body.appendChild(el)}
  el.innerHTML='<div style="max-width:480px;margin:0 auto"><div class="row" style="justify-content:space-between;margin-bottom:12px"><h1>📤 Teilen</h1><button class="chip" id="shrX">Schließen ✕</button></div>'
   +'<img id="shrI" alt="Teilen-Karte"><button class="wbtn" id="shrGo" style="text-align:center;background:var(--acc);color:#000"><b style="margin:0">📤 Bild teilen</b></button>'
   +'<div class="row"><button class="chip" id="shrDl" style="flex:1">⬇️ Bild speichern</button><button class="chip" id="shrWa" style="flex:1">💬 Nur Text (WhatsApp)</button></div>'
   +'<p class="note" id="shrMsg" style="margin-top:12px;text-align:center">Tipp: In WhatsApp als Status oder direkt in die Gruppe – so kommen neue Mitspieler dazu.</p></div>';
  $("shrI").src=c.toDataURL("image/png");
  shr={text,file:null,url:c.toDataURL("image/png")};
  c.toBlob(b=>{try{if(b&&shr)shr.file=new File([b],"cyf-"+todayK()+".png",{type:"image/png"})}catch(e){}},"image/png");
  const dl=()=>{const a=document.createElement("a");a.href=shr.url;a.download="cyf-"+todayK()+".png";document.body.appendChild(a);a.click();a.remove();$("shrMsg").textContent="✅ Bild gespeichert – jetzt in WhatsApp oder Instagram hochladen."};
  $("shrX").onclick=()=>{el.style.display="none";shr=null};
  $("shrDl").onclick=dl;
  $("shrWa").onclick=()=>window.open("https://wa.me/?text="+encodeURIComponent(text),"_blank");
  $("shrGo").onclick=async()=>{const f=shr&&shr.file;
    try{if(f&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text});return}}catch(e){if(e&&e.name==="AbortError")return}
    dl()};
  el.style.display="block";el.scrollTop=0;if(typeof backGuard==="function")backGuard()}

// Knöpfe: nach dem Workout, im Ranking, bei neuem Rekord
let doneCtx=null;
{const _f=finish;finish=function(){const k=curW,ch=k==="C"?curChal:null,np=noPts,p0=compute().pts;
  _f.apply(this,arguments);
  const gain=compute().pts-p0,b=$("bShare");
  doneCtx=(k==="X"||np)?null:ch?{head:(ch.id[0]==="e"?"Dauer-Plank geschafft 🤪":"Challenge geschafft ⚡"),sub:ch.n}:{head:"Workout geschafft ✅",sub:(W[k]?W[k].t:"")+(gain>0?" · +"+gain+" Punkte":"")};
  if(b)b.style.display=doneCtx?"block":"none";
  if(CHEERS.length){const u=[...new Set(CHEERS)];$("doneTxt").insertAdjacentHTML("beforeend",'<br>📣 Angefeuert von: <b class="chby"></b>');const x=$("doneTxt").querySelector(".chby");if(x)x.textContent=u.join(", ")}
  setTimeout(ping,500);
  const nb=$("bNext");if(nb){const n=(k==="X"||np)?null:nextUp();
    if(n&&!n.fin&&n.k==="c"){nb.style.display="block";$("bNextT").textContent="Weiter: "+n.lab;$("bNextS").textContent=n.sub;nb.onclick=()=>{$("done").style.display="none";goNext(n)}}
    else if(n&&!n.fin&&/nachholen/.test(n.lab)){nb.style.display="block";nb.className="wbtn today";$("bNextT").textContent="Weiter: "+n.lab;$("bNextS").textContent=n.sub;nb.onclick=()=>{$("done").style.display="none";goNext(n)}}
    else nb.style.display="none"}}}
if($("bShare"))$("bShare").onclick=()=>{if(doneCtx)openShare(doneCtx.head,doneCtx.sub)};
const INV_TXT="Ich mache bei der CYF Challenge mit 💪 Jeden Tag ein kurzes Workout (5–10 Min, ohne Geräte), Punkte sammeln, Duelle, Ranking unter Freunden. Mach mit!\n👉 Link öffnen, mit Name + PIN registrieren – fertig:\n"+SITE;
const invite=()=>{shareText(INV_TXT)};
// Zum Start einmal: Freund/in einladen (30.11.2026)
function invPop(){
  ask('👥 <b>Du hast einen Freund oder eine Freundin, der/die mitmachen will?</b><br>Jetzt einladen – je mehr mitmachen, desto härter das Ranking!<br><br><small>Tippe auf „Jetzt einladen“ und wähle WhatsApp, Instagram, Facebook, SMS oder Mail. Wer den Link öffnet und sich registriert, ist direkt mit dir im Ranking.</small><br><br><span style="display:block;background:#0f1115;border-radius:10px;padding:8px 10px;font-size:13px;word-break:break-all">'+SITE+' <a href="#" id="invCopy" style="color:var(--acc);white-space:nowrap">📋 Kopieren</a></span>',invite,null,"Jetzt einladen","Später");
  const c=document.getElementById("invCopy");if(c)c.onclick=ev=>{ev.preventDefault();try{navigator.clipboard.writeText(INV_TXT).then(()=>toast("📋 Text mit Link kopiert"))}catch(e){}};
}
// erst nach dem ersten Workout und den Challenges (bzw. am Folgetag, falls die Challenges ausgelassen wurden)
function invReady(){const t=todayK(),D=state.days||{},ch=state.ch||{},ok=k=>ch[k]&&!ch[k].failed;
  const wo=Object.keys(D).filter(k=>k>="2026-12-01"&&D[k]&&D[k].done).sort();if(!wo.length)return false;
  if(wo[0]<t)return true;
  return !!(D[t]&&D[t].done)&&ok("d:"+t)&&ok("w:"+weekKey(t))}
setInterval(()=>{try{if(!token||ls("invPop1",0)||todayK()<"2026-12-01"||!invReady())return;
  const vis=id=>{const e=document.getElementById(id);return e&&getComputedStyle(e).display!=="none"};
  if(vis("modal")||vis("help")||vis("login")||vis("run")||vis("acc")||vis("legal"))return;
  if(window.autoTry)autoTry(()=>{lsSet("invPop1",1);invPop()});else{lsSet("invPop1",1);invPop()}}catch(e){}},4000);
for(const id of ["bInvM","bInvR"])if($(id))$(id).onclick=invite;
if($("bShareRk"))$("bShareRk").onclick=()=>{if(!state.name){showLogin();return}openShare("Mein Stand 🏆","")};
if(typeof rrResult==="function"){const _r=rrResult;rrResult=function(){const X=typeof RR!=="undefined"&&RR?RR.x:null,v=typeof RR!=="undefined"&&RR?RR.v:0;
  _r.apply(this,arguments);
  try{if(X&&v&&$("rrP")&&$("rrP").textContent==="NEUER REKORD"&&$("rrB")&&!(RR&&RR.test)){const b=document.createElement("button");b.className="rrb sec";b.textContent="📤 Rekord teilen";b.style.marginTop="10px";
    b.onclick=()=>openShare("Neuer Rekord 👑",X.n+": "+fmtVL(X,v));$("rrB").appendChild(b)}}catch(e){}}}

// ---------- Gesundheitshinweis beim ersten Start ----------
function askHealth(){if(ls("hOk",0))return;
  if(!token||!state.name||running||["modal","help","login","sv","rr","rek","shr","legal","tour","einr","jrM"].some(i=>$(i)&&getComputedStyle($(i)).display!=="none")){setTimeout(askHealth,3000);return}
  lsSet("hOk",1);try{APOP=true}catch(e){}
  ask("🩺 <b>Kurz zur Sicherheit</b><br><span style=\"font-size:14px;line-height:1.5;display:block;margin-top:8px;text-align:left\">Spaß-Wettbewerb, kein medizinisches Programm – Training auf eigene Verantwortung.<br>• Herz, Blutdruck, Schwangerschaft, Verletzung? Vorher ärztlich abklären.<br>• Beim Halten weiteratmen.<br>• Schmerz, Schwindel, Druck auf der Brust: sofort aufhören.</span>",
   ()=>{},null,"Verstanden","Schließen")}
setTimeout(askHealth,2500);

// ---------- Datenschutz & Kontakt ----------
const LEGAL='<h2>Impressum</h2><p>Angaben gemäß § 5 DDG</p><p><b>Max Spitthoff</b><br>CYF – Challenge Your Friends<br>Dreihausener Weg 41<br>59757 Arnsberg<br>Deutschland</p>'
 +'<p>Telefon: <a href="tel:+491606038233" style="color:inherit">0160 6038233</a><br>E-Mail: <a href="mailto:m.spitthoff@gmail.com" style="color:inherit">m.spitthoff@gmail.com</a></p>'
 +'<p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE336475146</p>'
 +'<p>Die App ist kostenlos. Kein Verkauf, kein Tracking.</p>'
 +'<h2>Datenschutz</h2><p>Verantwortlich ist Max Spitthoff, Anschrift und Kontakt siehe Impressum.</p>'
 +'<h2>Was wird gespeichert?</h2><ul><li><b>Benutzername</b> und <b>PIN</b> (die PIN nur verschlüsselt als Prüfwert, nicht lesbar)</li><li><b>E-Mail-Adresse</b> – nur wenn du sie einträgst, nur für Erinnerungen und Antworten auf dein Feedback</li><li><b>Push-Adresse deines Handys</b> – nur wenn du Push einschaltest, nur für Erinnerungen. Der Versand läuft über den Push-Dienst deines Browsers (z. B. Google oder Apple), Text und Name werden dabei nicht mitgeschickt. Beim Ausschalten wird sie gelöscht.</li><li><b>Gerät:</b> iPhone, Android oder PC und ob die App installiert ist, mit Datum der letzten Nutzung</li><li><b>Trainingsdaten:</b> erledigte Tage, Challenges, Rekorde, Fitness-Test, Meilensteine, Extra-Sekunden</li><li><b>Angabe Frau/Mann</b> – nur für die faire Wertung</li><li><b>Krank / Pause</b> – nur ob und seit wann, kein Grund</li><li><b>Feedback und Umfragen</b>, die du abschickst</li></ul>'
 +'<h2>Was sehen die anderen?</h2><p>Alle Teilnehmenden sehen deinen Benutzernamen, Punkte, Serie, erledigte Tage, Challenges, Rekorde und ob du gerade pausierst. Die Rangliste ist nicht durch ein Passwort geschützt – wähl deshalb einen Benutzernamen, mit dem du dich wohlfühlst. Deine E-Mail-Adresse sieht nur Max als Betreiber, deine PIN niemand.</p>'
 +'<h2>Was ist privat?</h2><p>Alles unter „🔒 Meine Werte“ (Gewicht, Größe, Bauchumfang) sieht kein anderer Teilnehmer. Es wird mit deinen Trainingsdaten gesichert (Google-Tabelle des Betreibers), damit es beim Handywechsel nicht verloren geht. Deine Einstellungen bleiben nur auf dem Handy.</p>'
 +'<h2>Chat</h2><p>Nachrichten im Gruppenchat sehen alle Teilnehmenden, Einzelnachrichten nur ihr beide. Alle Nachrichten liegen <b>unverschlüsselt</b> in der Google-Tabelle von Max – er könnte sie als Betreiber technisch lesen. Schreib dort also nichts, was niemand außer deinem Gegenüber wissen darf. Gemeldete Nachrichten schaut sich Max an und kann sie löschen.</p>'
 +'<h2>Wo liegen die Daten?</h2><ul><li>Die App-Seite liegt bei <b>GitHub Pages</b> (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub technisch deine IP-Adresse.</li><li>Konto- und Trainingsdaten liegen in einer <b>Google-Tabelle</b> im Google-Konto von Max; Erinnerungs-Mails werden über Google verschickt (Google Ireland Ltd. / Google LLC, USA).</li></ul>'
 +'<p>Es gibt keine Cookies zu Werbe- oder Analysezwecken. Die App merkt sich nur deine Anmeldung und Einstellungen im Speicher deines Browsers.</p>'
 +'<h2>Warum und wie lange?</h2><p>Grundlage ist deine Einwilligung bei der Registrierung (Art. 6 Abs. 1 a DSGVO). Die Daten bleiben gespeichert, solange du mitmachst. Du kannst jederzeit widerrufen: Dann wird dein Konto mit allen Daten gelöscht.</p>'
 +'<h2>Deine Rechte</h2><p>Auskunft, Berichtigung, Löschung, Einschränkung und Widerruf – einfach bei Max melden. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren.</p>'
 +'<h2>Gesundheit</h2><p>CYF ersetzt keine ärztliche Beratung. Training auf eigene Verantwortung; bei Vorerkrankungen vorher ärztlich abklären, bei Schmerzen oder Schwindel aufhören.</p>'
 +'<p class="note" style="margin-top:14px">Stand: 15.12.2026</p>';
function openLegal(){let el=$("legal");if(!el){el=document.createElement("div");el.id="legal";document.body.appendChild(el);
  el.innerHTML='<div style="max-width:480px;margin:0 auto"><div class="row" style="justify-content:space-between"><h1>📄 Impressum &amp; Datenschutz</h1><button class="chip" id="legalX">Schließen ✕</button></div>'+LEGAL+'<button class="wbtn" id="legalX2" style="text-align:center;margin-top:16px"><b style="margin:0">Schließen</b></button></div>';
  $("legalX").onclick=$("legalX2").onclick=()=>{el.style.display="none"}}
  el.style.display="block";el.scrollTop=0;if(typeof backGuard==="function")backGuard()}
{const acc=$("bAcc");if(acc){const b=document.createElement("button");b.className="wbtn";b.id="bLegal";b.style.cssText="text-align:center;padding:12px";
  b.innerHTML='<b style="font-size:16px;margin:0">📄 Impressum &amp; Datenschutz</b><span>Wer dahintersteckt, was gespeichert wird, wie du löschen lässt</span>';acc.insertAdjacentElement("afterend",b);b.onclick=openLegal}
 if($("lgLegal"))$("lgLegal").onclick=openLegal}

// Startseite: Gruppenkasten unter den großen Knopf (vor Rekorde)
{const w=$("whoBox"),n=$("lvlNote");if(w&&n)n.insertAdjacentElement("afterend",w)}
// Meine Werte: Ergebnis des Fitness-Tests (auf der Startseite verschwindet der Kasten nach dem Test)
if(typeof pvRender==="function"){const _pv=pvRender;pvRender=function(){_pv.apply(this,arguments);
  try{let el=$("pvTst");if(!el){el=document.createElement("div");el.id="pvTst";$("pvSum").insertAdjacentElement("afterend",el)}
    const T=typeof myTst==="function"?myTst():{},d=typeof tstDone==="function"&&(tstDone(T.t0)||tstDone(T.t1));
    el.innerHTML=d?tstHtml(true):'<div class="card"><h3>📏 Fitness-Test</h3><p class="note" style="margin:0">Noch nicht gemacht. Du findest ihn auf der Startseite – danach steht dein Ergebnis hier.</p></div>';
    if(d&&typeof tstBind==="function")tstBind(el)}catch(e){console.error(e)}}}

// ---------- Reaktionen & Kommentare auf die Ansage vom Spitzenreiter ----------
const RXE=["👍","🔥","😂","💪","💀","👑"];window.RX=window.RX||[];
css.textContent+=".rxb{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.rxb button{border:1px solid #ffffff30;background:#00000030;color:var(--fg);border-radius:16px;padding:3px 9px;font-size:15px;cursor:pointer}.rxb button.on{background:#ffb02040;border-color:var(--warn)}.rxb button small{font-size:12px;margin-left:3px;color:#ddd}"
 +".rxc{margin-top:10px;font-size:14px;line-height:1.4}.rxc div{padding:4px 0;border-top:1px solid #ffffff18}.rxc b{color:var(--warn)}.rxc a{color:var(--mut);margin-left:6px;cursor:pointer;font-size:12px}.rxi{display:flex;gap:6px;margin-top:8px}.rxi input{flex:1;min-width:0;padding:8px 10px;border-radius:10px;border:1px solid #333;background:#0f1115;color:#fff;font-size:15px}.rxi button{border:0;border-radius:10px;padding:8px 12px;background:var(--warn);color:#000;font-weight:700}";
function curMsg(){const lead=RK.filter(r=>r.pl===1&&r.msg&&r.msg.t&&r.msg.ts).sort((a,b)=>(b.msg.ts||"").localeCompare(a.msg.ts||""));return lead[0]||null}
async function rxSend(m,body,msgEl){if(!token){showLogin();return}
  try{const r=await api("react",Object.assign({token,to:m.name,ts:m.msg.ts},body));
    if(!r.ok){toast(r.err==="unbekannte Aktion"?"Kommt gleich – bitte in ein paar Minuten nochmal":(r.err||"Fehler"));await loadRank();return false}
    await loadRank();return true}catch(e){toast("Keine Verbindung");return false}}
function renderRx(){const m=curMsg();if(!m)return;const me=state.name,L=(window.RX||[]).filter(x=>x.o===m.name),em={},mine={};
  L.filter(x=>x.a==="e").forEach(x=>{em[x.t]=(em[x.t]||0)+1;if(x.von===me)mine[x.t]=1});
  const com=L.filter(x=>x.a==="c").sort((a,b)=>(a.z||"").localeCompare(b.z||""));
  const bar='<div class="rxb">'+RXE.map(e=>'<button data-e="'+e+'" class="'+(mine[e]?"on":"")+'">'+e+(em[e]?'<small>'+em[e]+'</small>':'')+'</button>').join("")+'</div>';
  // Ranking: alles · Startseite: nur Emojis + Anzahl Kommentare
  const full=$("bossBox")&&$("bossBox").querySelector(".boss"),mini=$("bossBox2")&&$("bossBox2").querySelector(".boss");
  if(full){const sh=com.slice(-30);full.insertAdjacentHTML("beforeend",bar+'<div class="rxc">'+sh.map(c=>'<div><b></b> <span></span>'+(c.von===me||me==="machermax"?'<a data-d="'+E(c.id)+'">✕</a>':'')+'</div>').join("")+'</div>'+
      '<div class="rxi"><input maxlength="140" placeholder="Kommentieren …"><button>Senden</button></div>');
    full.querySelectorAll(".rxc div").forEach((d,i)=>{d.querySelector("b").textContent=sh[i].von;d.querySelector("span").textContent=sh[i].t});
    const inp=full.querySelector(".rxi input"),go=async()=>{const t=inp.value.trim();if(!t)return;inp.disabled=true;if(await rxSend(m,{kind:"c",t}))inp.value="";inp.disabled=false};
    full.querySelector(".rxi button").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()};
    full.querySelectorAll("a[data-d]").forEach(a=>a.onclick=()=>ask("Kommentar löschen?",()=>rxSend(m,{kind:"d",id:a.dataset.d}),null,"Löschen","Abbrechen"))}
  if(mini){mini.insertAdjacentHTML("beforeend",bar+(com.length?'<div class="note" style="margin-top:8px;cursor:pointer" class="rxgo">💬 '+com.length+' Kommentar'+(com.length===1?"":"e")+' – im Ranking ansehen</div>':'<div class="note rxgo" style="margin-top:8px;cursor:pointer">💬 Kommentieren – im Ranking</div>'));
    mini.querySelectorAll(".note").forEach(n=>n.onclick=()=>document.querySelector('#menu .tabs button[data-t="rank"]').click())}
  [full,mini].forEach(b=>b&&b.querySelectorAll(".rxb button").forEach(x=>x.onclick=async()=>{x.disabled=true;await rxSend(m,{kind:"e",e:x.dataset.e});x.disabled=false}))}
loadRank=async function(p){try{const r=(p&&await p)||await api("list",{token});if(r.ok){others=r.users||[];window.RX=r.rx||[];window.DU=r.du||[];renderRank()}}catch(e){}};

// ---------- Online-Status & Anfeuern ----------
let ONL={},ONLD={},CHEERS=[],pingBusy=false;
// 12.12.2026: Live-Anzeige – was trainiert jemand gerade (Art, Übung) und wie lange noch
function liveD(){try{if(!running||!steps.length)return null;const st=steps[idx]||{};let left=Math.max(0,remain||0);for(let i=idx+1;i<steps.length;i++)left+=steps[i].sec||0;
  const nm=k=>k&&EX[k]?EX[k].n.replace(/ – .*/,""):"";
  const w=curW==="C"&&curChal?(String(curChal.id||"").startsWith("w:")?"Wochen-Challenge":"Tages-Challenge"):curW==="S"?((W.S&&W.S.t)||"Eigenes Workout").replace(/^Sonntag: /,""):curW==="X"?((W.X&&W.X.t)||"Einzelübung"):"Workout";
  const nx=steps.slice(idx+1).find(s=>s.type==="work");
  const x=st.type==="work"?nm(st.ex):st.type==="rest"?"Pause"+(nx?" → "+nm(nx.ex):""):"Startet gleich";
  return {w,x,r:Math.round(left),p:paused?1:0}}catch(e){return null}}
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
function ondTxt(d){return d.w+" · "+d.x+" · "+(d.p?"pausiert, noch "+mmss(d.r):"noch "+mmss((d.end-Date.now())/1000))}
window.__ld=liveD;window.__setOn=(a,b)=>{ONL=a;ONLD=b};
setInterval(()=>{document.querySelectorAll(".ond").forEach(el=>{const d=ONLD[el.dataset.n];if(d)el.textContent="⏱️ "+ondTxt(d)})},1000);
css.textContent+=".onb{font-size:12px;font-weight:700;margin-left:6px;white-space:nowrap}.cheer{margin-left:6px;padding:4px 10px;font-size:13px;border-radius:14px;border:1px solid var(--warn);background:transparent;color:var(--warn);cursor:pointer}.pdu{margin-left:6px;padding:4px 10px;font-size:13px;border-radius:14px;border:1px solid var(--warn);background:transparent;color:var(--warn);cursor:pointer}#chBan{position:fixed;left:50%;top:18px;transform:translateX(-50%);background:var(--warn);color:#000;font-weight:800;padding:12px 18px;border-radius:16px;z-index:70;box-shadow:0 6px 24px rgba(0,0,0,.5);font-size:17px;text-align:center;max-width:90vw;transition:opacity .4s}";
async function ping(){if(!token||pingBusy||!navigator.onLine)return;pingBusy=true;
  try{const r=await api("ping",{token,st:running?"run":"app",d:liveD()});if(r&&r.ok){ONL=r.on||{};const t0=Date.now();ONLD={};Object.keys(r.od||{}).forEach(n=>{const d=r.od[n];ONLD[n]=Object.assign({},d,{end:d.p?0:t0+d.r*1000-(d.a||0)})});(r.ch||[]).forEach(gotCheer);paintOnline();chatCv(r.cv)}}catch(e){}pingBusy=false}
function gotCheer(c){const n=String(c.von||"Jemand");CHEERS.push(n);confetti();
  let b=$("chBan");if(!b){b=document.createElement("div");b.id="chBan";document.body.appendChild(b)}b.textContent="📣 "+n+" feuert dich an – gib alles!";b.style.opacity="1";clearTimeout(b._t);b._t=setTimeout(()=>b.style.opacity="0",4500);
  chQ.push(n);if(!chT)chT=setInterval(chTick,400);chT0=chT0||Date.now()}
// Ansage nur, wenn der Coach gerade nicht spricht und auch nicht gleich etwas ansagt (sonst überschneidet es sich)
let chQ=[],chT=null,chT0=0;
function busyVoice(){try{if(typeof speechSynthesis!=="undefined"&&(speechSynthesis.speaking||speechSynthesis.pending))return true}catch(e){}try{if(cur)return true}catch(e){}return false}
function calmWindow(){if(!running)return true;if(paused)return false;const st=steps[idx];if(!st||st.type==="prep")return false;
  const el=total-remain;if(el<4||remain<13)return false;
  if(st.type==="work"&&total>=20&&Math.abs(remain-total/2)<6)return false;
  if(st.type==="work"&&[90,30].some(x=>total>x+5&&Math.abs(remain-x)<6))return false;
  if(st.type==="work"&&total>=25&&el<7)return false;
  if(st.type==="rest"&&st.gl&&remain>st.gl-1&&remain-st.gl<8)return false;
  return true}
function chTick(){if(!chQ.length){clearInterval(chT);chT=null;chT0=0;return}
  if(Date.now()-chT0>120000){chQ=[];return}
  if(busyVoice()||!calmWindow())return;
  const u=[...new Set(chQ)];chQ=[];chT0=0;
  const txt=(u.length>1?u.slice(0,-1).join(", ")+" und "+u[u.length-1]+" feuern":u[0]+" feuert")+" dich an! Gib alles!";
  if(typeof quiet!=="undefined"&&quiet){try{beep(1500,.15);setTimeout(()=>beep(1800,.2),180)}catch(e){}return}
  try{const v=typeof pickVoice==="function"?pickVoice():null,x=new SpeechSynthesisUtterance(txt);x.lang=v?v.lang:"de-DE";if(v)x.voice=v;x.rate=typeof rate==="number"?rate:1.1;
    x.onstart=()=>{try{setDuck(true)}catch(e){}};x.onend=x.onerror=()=>{try{setDuck(false)}catch(e){}};if(ls("extmus",""))throw 0;speechSynthesis.speak(x)}catch(e){try{beep(1500,.2)}catch(e2){}}}
function paintOnline(){const rows=$("rankList")&&$("rankList").querySelectorAll(".rk");if(!rows)return;
  rows.forEach((el,i)=>{const r=RK[i];if(!r)return;el.querySelectorAll(".onb,.cheer,.ond").forEach(x=>x.remove());const st=ONL[r.name];if(!st)return;
    const b=el.querySelector(".nm b");if(b)b.insertAdjacentHTML("afterend",st==="run"?'<span class="onb" style="color:var(--warn)">🏋️ trainiert gerade</span>'+(ONLD[r.name]?'<div class="ond" style="font-size:12px;color:var(--warn);margin-top:2px"></div>':''):'<span class="onb" style="color:var(--acc)">🟢 online</span>');{const od=el.querySelector(".ond");if(od){od.dataset.n=r.name;od.textContent="⏱️ "+ondTxt(ONLD[r.name])}}
    if(st==="run"&&!r.me){const btn=document.createElement("button");btn.className="cheer";btn.textContent="📣 Anfeuern";el.querySelector(".nm").appendChild(btn);
      btn.onclick=async()=>{if(!token){showLogin();return}btn.disabled=true;try{const x=await api("cheer",{token,to:r.name});toast(x.ok?"📣 "+r.name+" wird angefeuert!":(x.err==="unbekannte Aktion"?"Kommt gleich – bitte in ein paar Minuten nochmal":x.err||"Fehler"));if(x.ok){btn.textContent="✅ Angefeuert";confetti();setTimeout(()=>{btn.disabled=false;btn.textContent="📣 Anfeuern"},120000)}else btn.disabled=false}catch(e){toast("Keine Verbindung");btn.disabled=false}}}});
  const w=$("whoBox"),now=Object.keys(ONL).filter(n=>ONL[n]==="run"&&n!==state.name);
  if(w){w.querySelectorAll(".onl").forEach(x=>x.remove());if(now.length){const c=w.querySelector(".card")||w;c.insertAdjacentHTML("beforeend",'<p class="onl">🏋️ <b></b> trainiert · 📣</p>');
    const p=c.querySelector(".onl");p.querySelector("b").textContent=now.map(n=>{const d=ONLD[n];return d?n+" ("+d.w+", noch ~"+Math.max(1,Math.ceil((d.p?d.r:(d.end-Date.now())/1000)/60))+" Min)":n}).join(", ");p.onclick=()=>document.querySelector('#menu .tabs button[data-t="rank"]').click()}}}
setInterval(()=>{if(document.visibilityState==="visible")ping()},20000);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")setTimeout(ping,500)});
setTimeout(ping,2500);
{const _st=start;start=async function(){CHEERS=[];const r=await _st.apply(this,arguments);setTimeout(ping,800);return r}}
{const _sp=stop;stop=function(){const r=_sp.apply(this,arguments);setTimeout(ping,300);return r}}

// ---------- Duelle: im Ranking auf einen Namen tippen → Übung wählen → vorlegen; der Gegner hat 24 Std. zum Kontern ----------
window.DU=window.DU||[];let DUEL=null;const duSeen={};
css.textContent+="#duelO{display:none;position:fixed;inset:0;background:var(--bg);overflow:auto;padding:20px;z-index:12}.dug{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 16px}.dug button{min-height:46px;border-radius:12px;border:1px solid #2a2e37;background:var(--card);color:var(--fg);font-size:14px;font-weight:600;padding:6px 8px;text-align:left}.dug button small{display:block;color:var(--mut);font-weight:400;font-size:12px}"
 +".dui{padding:10px 0;border-top:1px solid #ffffff14;font-size:14px;line-height:1.45}.dui:first-child{border-top:0}.dui .row{margin-top:6px;gap:6px;flex-wrap:wrap}.dui .chip{padding:6px 12px;font-size:13px}.rk{cursor:pointer}.dutag{display:inline-block;font-size:12px;padding:1px 7px;border-radius:9px;background:#ffb02030;color:var(--warn);margin:2px 4px 0 0}";
const duX=id=>(typeof LIBK!=="undefined"&&LIBK[id])||null;
const duV=(id,v)=>{const x=duX(id);return x&&typeof fmtVL==="function"?fmtVL(x,v):String(v)};
function duWins(){const w={};(window.DU||[]).filter(d=>(d.st==="done"||(d.st==="sspdone"&&d.ex==="ssp"))&&d.w).sort((a,b)=>a.z-b.z).forEach(d=>{w[d.w]=w[d.w]||{};w[d.w][d.ex]=(w[d.w][d.ex]||0)+1});return w}
function duOverlay(){let el=$("duelO");if(!el){el=document.createElement("div");el.id="duelO";document.body.appendChild(el)}return el}
function duClose(){const el=$("duelO");if(el)el.style.display="none"}
// ---------- Punkte-Duell (6.12.2026): punktgleich → ⚔️ am Namen; max. 1 Punkte-Duell pro Woche je Spieler ----------
const duWk=d=>weekKey(key(new Date(d.z||0)));
function ptUsed(n){if(todayK()>=J_END)return (window.DU||[]).some(d=>d.pot&&(d.von===n||d.an===n)&&/^(req|go)$/.test(d.st));const wk=weekKey(todayK());return (window.DU||[]).some(d=>d.tie&&(d.von===n||d.an===n)&&!/^(expired|declined)$/.test(d.st)&&duWk(d)===wk)}
function ptState(name){const me=RK.find(r=>r.me),him=RK.find(r=>r.name===name);if(!me||!him||name===state.name||me.pts!==him.pts||(todayK()>CH_END&&!JAN())||todayK()>addDays(J_END,2)||(JAN()&&me.pts<1&&him.pts<1))return "";
  if(ptUsed(state.name))return "meUsed";if(ptUsed(name))return "himUsed";
  if((window.DU||[]).some(d=>/^(open|req|go|ssp|coin)$/.test(d.st)&&((d.von===name&&d.an===state.name)||(d.an===name&&d.von===state.name))))return "running";return "ok"}
window.ptState=ptState;window.__od=n=>openDuel(n);window.__rd=()=>renderDuels();window.__po=()=>paintOnline();
function openDuel(name){if(!token){showLogin();return}if(name===state.name)return;
  const open=(window.DU||[]).find(d=>/^(open|req|go)$/.test(d.st)&&((d.von===name&&d.an===state.name)||(d.an===name&&d.von===state.name)));
  if(open){if(duMyTurn(open))duAccept(open);else toast(open.st==="req"?"⚔️ Anfrage läuft – "+name+" muss erst annehmen":"⚔️ Euer Duell läuft schon – "+name+" ist dran");return}
  const me=RK.find(r=>r.me),tie=ptState(name)==="ok"&&!JAN();
  if(JAN()&&ptState(name)==="ok")return ask('⚔️ <b>Punkte-Duell gegen '+E(name)+'</b><br>Ihr habt beide <b>'+me.pts+' Punkte</b>. Jeder setzt 1 Punkt, der Sieger bekommt beide.<div style="margin:10px 0;font-size:20px;text-align:center"><b style="color:var(--acc)">Sieg '+(me.pts+1)+'</b> · <b style="color:var(--bad)">Niederlage '+(me.pts-1)+'</b></div><span style="font-size:14px;color:var(--mut)">'+(todayK()>=J_END?'🎲 Stechen: '+E(name)+' muss antreten. Die Übung wird sofort ausgelost, ab jetzt habt ihr 24 Stunden. Wer nicht antritt, verliert.':'🎲 Die Übung wird beim Annehmen ausgelost. Danach habt ihr 24 Stunden.')+' Bei Unentschieden behält jeder seinen Punkt.</span>',()=>duAct({do:"new",to:name,ex:"zufall",exn:"",art:"h"},r=>toast(r.ex?"⚔️ Stechen läuft: "+r.exn:"⚔️ Anfrage an "+name+" ist raus")),null,"Herausfordern","Abbrechen");
  const H=LIB.filter(x=>x.m==="h"),Rp=LIB.filter(x=>x.m==="r"||x.m==="r60"),el=duOverlay(),rec=myRec();
  const btn=x=>'<button data-x="'+x.id+'">'+E(x.n)+'<small>'+(rec[x.id]?"Dein Rekord: "+E(fmtVL(x,rec[x.id].b)):"noch kein Rekord")+'</small></button>';
  el.innerHTML='<div style="max-width:480px;margin:0 auto"><div class="row" style="justify-content:space-between"><h1>⚔️ '+(tie?'Punkte-Duell':'Duell')+' gegen <span id="duN"></span></h1><button class="chip" id="duX">✕</button></div>'
   +(tie?'<div class="card" style="margin:8px 0 10px;border:1px solid var(--warn)"><b style="color:var(--warn)">⭐ Es geht um +1 Punkt im Ranking!</b><br><span style="font-size:14px">Ihr habt beide '+me.pts+' Punkte. Wer das Duell gewinnt, bekommt +1 und zieht vorbei. Verlieren kostet nichts. Pro Woche ist nur 1 Punkte-Duell möglich.</span></div>':'<p class="note" style="margin:8px 0 0;color:var(--mut)">Nur für die Ehre – ohne Punkte. Punkte gibt es nur im Duell zwischen Punktgleichen (⚔️ im Ranking).</p>')+'<p class="note" style="margin:8px 0 12px">So läuft\'s: Du wählst eine Übung und schickst eine Anfrage. Nimmt <b id="duN2"></b> an, macht ihr beide die Übung innerhalb von 24 Std. – <b>blind</b>: Keiner sieht das Ergebnis des anderen, bis beide fertig sind. Wer gewinnt, bekommt ein Abzeichen (z. B. „Plank #1“).'+'</p>'
   +'<h3>⏱ Halten – wer länger hält</h3><div class="dug">'+H.map(btn).join("")+'</div><h3>🔥 Wiederholungen am Stück</h3><div class="dug">'+Rp.map(btn).join("")+'</div><h3>🎲 Just for fun</h3><div class="card" style="margin:8px 0 16px"><b>✂️🪨📄 Schere-Stein-Papier</b><p class="note" style="margin:4px 0 0">Ohne Punkte, nur für die Ehre – es geht so lange weiter, bis einer gewinnt. Wähl jetzt geheim:</p>'+sspBtns("data-fun")+'</div></div>';
  $("duN").textContent=name;$("duN2").textContent=name;$("duX").onclick=duClose;
  el.querySelectorAll("[data-fun]").forEach(b=>b.onclick=()=>{const h=b.dataset.fun;duClose();duAct({do:"new",to:name,ex:"ssp",exn:"Schere-Stein-Papier",art:"ssp",h,v:1},()=>toast(SSPI[h]+" gewählt – "+name+" ist dran"))});
  el.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{const x=duX(b.dataset.x);
    ask('⚔️ <b>'+E(x.n)+'</b> gegen <b>'+E(name)+'</b><br><span style="font-size:14px">Anfrage schicken? Erst wenn '+E(name)+' annimmt, macht ihr beide die Übung – Ergebnis erst, wenn beide fertig sind.</span>',()=>{duClose();duAct({do:"new",to:name,ex:x.id,exn:x.n,art:x.u==="st"?"st":x.m==="h"?"h":"r"},r=>toast("⚔️ Anfrage an "+name+" ist raus"+(r.tie?" – es geht um +1 Punkt!":tie?" – ohne Punkte (Punkte-Duell diese Woche nicht mehr möglich)":"")))},null,"Anfrage schicken","Abbrechen")});
  el.style.display="block";el.scrollTop=0;if(typeof backGuard==="function")backGuard()}
// Bin ich gerade dran? (Anfrage an mich, altes offenes Duell an mich, oder laufendes Duell ohne meinen Versuch)
function duMyTurn(d){const me=state.name;return (d.st==="req"&&d.an===me)||(d.st==="open"&&d.an===me)||(d.st==="go"&&((d.von===me&&!d.d1)||(d.an===me&&!d.d2)))}
const duUntil=d=>new Date((d.acc||d.z)+864e5).toLocaleString("de-DE",{weekday:"short",hour:"2-digit",minute:"2-digit"})+" Uhr";
function duGo(d,x){DUEL={mode:"res",d,x};rrStart(x)}
function duAccept(d){const x=d.ex==="zufall"?{id:"zufall",m:"h",n:"Zufallsübung"}:duX(d.ex);if(!x){toast("Diese Übung kennt deine App noch nicht – bitte App neu laden");return}
  const opp=d.von===state.name?d.an:d.von;
  if(d.st==="req"||d.st==="go")return duCard(d,x,opp);
  ask('⚔️ <b>'+E(d.von)+'</b> fordert dich heraus!<br><b>'+E(x.n)+'</b> – vorgelegt: <b>'+E(duV(d.ex,d.v1))+'</b>. Schlag das!'+(d.tie?'<br><span style="color:var(--warn)">Es geht um +1 Extrapunkt.</span>':'')+'<br><span style="font-size:13px;color:var(--mut)">Zeit bis '+new Date(d.z+864e5).toLocaleString("de-DE",{weekday:"short",hour:"2-digit",minute:"2-digit"})+' Uhr</span>',
    ()=>{DUEL={mode:"answer",d,x};rrStart(x)},null,"Annehmen & loslegen","Später")}
// Duell-Pop-up mit Erklärung: was, warum, wie, welche Möglichkeiten (1.12.2026)
css.textContent+=".who .onl,.who .duh,.who .chh{display:inline-block;font-size:12px;padding:4px 10px;border-radius:12px;background:#2a2e37;margin:8px 6px 0 0!important;cursor:pointer;color:var(--fg)!important}";
css.textContent+="#duM{display:none;position:fixed;inset:0;z-index:21;background:rgba(0,0,0,.75);align-items:center;justify-content:center;padding:16px}#duM .card{max-width:400px;width:100%;max-height:90vh;overflow-y:auto}#duM h2{margin:0 0 6px;font-size:20px}#duM .dx{font-size:22px;font-weight:800;color:var(--acc);margin:4px 0 10px}#duM .ds{font-size:14px;line-height:1.45;margin:8px 0}#duM .ds b.t{display:block;color:var(--mut);font-size:12px;text-transform:uppercase;letter-spacing:.5px;margin-bottom:2px}#duM .db{display:block;width:100%;margin-top:8px;padding:12px;border:0;border-radius:12px;font-size:16px;font-weight:700;cursor:pointer;background:#2a2e37;color:#fff;text-align:left}#duM .db small{display:block;font-weight:400;font-size:12px;color:var(--mut);margin-top:2px}#duM .db.p{background:var(--acc);color:#000}#duM .db.p small{color:#000a}";
function duCard(d,x,opp){let el=$("duM");if(!el){el=document.createElement("div");el.id="duM";document.body.appendChild(el)}
  const me=state.name,hold=x.m==="h",oppDone=d.st==="go"&&(d.von===me?d.d2:d.d1),req=d.st==="req";
  const until=req?new Date(d.z+864e5).toLocaleString("de-DE",{weekday:"short",hour:"2-digit",minute:"2-digit"})+" Uhr":duUntil(d);
  const why='🏅 Der Sieger bekommt ein Abzeichen.'+(d.pot?'<br><b style="color:var(--warn)">⭐ Jeder setzt 1 Punkt, der Sieger bekommt beide.</b>':d.tie?'<br><b style="color:var(--warn)">⭐ Ihr seid punktgleich – der Sieger bekommt zusätzlich +1 Extrapunkt.</b>':'')+(d.pot?'':'<br>Verlieren kostet <b>keine</b> Punkte.');
  const how=hold?'Halten – wer <b>länger</b> durchhält, gewinnt.':'Wiederholungen am Stück – wer <b>mehr</b> schafft, gewinnt.';
  let h='<div class="card">';
  // 13.12.2026: kurz – eine Zeile, drei Knöpfe, Regeln zum Aufklappen
  if(req)h+='<h2>⚔️ '+E(d.von)+' fordert dich: '+E(x.n)+'</h2>'
    +'<div class="ds">'+(d.pot?'<b style="color:var(--warn)">⭐ Jeder setzt 1 Punkt, der Sieger bekommt beide.</b><br>🎲 Die Übung wird ausgelost, sobald du annimmst. Ablehnen kostet nichts.':(d.tie?'<b style="color:var(--warn)">⭐ +1 Punkt möglich</b> · ':'🏅 nur Ehre · ')+'Verlieren kostet nichts')+'</div>'
    +'<details class="ds"><summary>So läuft\'s</summary>'+(d.pot?'':how)+' Ihr macht beide die Übung innerhalb von 24 Std. – blind, keiner sieht das Ergebnis des anderen. Wer nicht mitmacht, verliert.</details>'
    +'<button class="db p" data-o="now">'+(d.pot?'🎲 Annehmen und Übung auslosen':'✅ Jetzt machen')+'</button>'
    +(d.pot?'':'<button class="db" data-o="acc">⏰ Annehmen, später machen<small>24 Std. Zeit · Ranking → ⚔️ Duelle</small></button>')
    +'<button class="db" data-o="dec">🙅 Ablehnen'+(d.tie&&!d.pot?'<small>Oder Münzwurf / Schere-Stein-Papier vorschlagen</small>':'')+'</button>'
    +'<div class="note" style="text-align:center;margin-top:8px"><a class="undo" data-o="x" style="display:inline">Schließen</a> · gilt bis '+E(until)+'</div>';
  else h+='<h2>⚔️ Duell gegen '+E(opp)+' – du bist dran</h2><div class="dx">'+E(x.n)+'</div>'
    +'<div class="ds"><b class="t">Stand</b>'+(oppDone?E(opp)+' ist <b>schon fertig</b>. Das Ergebnis bleibt geheim, bis du deinen Versuch gemacht hast.':'Noch keiner hat seinen Versuch gemacht. Keiner sieht das Ergebnis des anderen, bis beide fertig sind.')+'</div>'
    +'<div class="ds"><b class="t">Worum geht\'s</b>'+how+'<br>'+why+'</div>'
    +'<div class="ds"><b class="t">Zeit</b>bis '+E(until)+'. '+(oppDone?'Machst du bis dahin nicht mit, gewinnt <b>'+E(opp)+'</b> automatisch.':'Macht nur einer mit, gewinnt er automatisch.')+'</div>'
    +'<button class="db p" data-o="go">💪 Jetzt machen<small>Ein Versuch – gib alles</small></button>'
    +'<button class="db" data-o="x">⏰ Später<small>Ranking → ⚔️ Duelle</small></button>';
  el.innerHTML=h+'</div>';el.style.display="flex";
  const close=()=>{el.style.display="none";setTimeout(()=>{try{renderRank()}catch(e){}},500)};
  el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const o=b.dataset.o;el.style.display="none";
    if(o==="now")duAct({do:"answer",id:d.id},r=>{if(r.ex){const y=Object.assign({},d,{ex:r.ex,exn:r.exn,st:"go",acc:Date.now()});duSeen[d.id]=1;duCard(y,duX(r.ex),opp);return}duGo(d,x)});
    else if(o==="acc")duAct({do:"answer",id:d.id},()=>toast("✅ Angenommen – du hast 24 Std. Zeit"));
    else if(o==="dec")duDecline(d);
    else if(o==="go")duGo(d,x);
    else close()})}
async function duAct(body,ok){try{const r=await api("duel",Object.assign({token},body));if(r.ok){if(ok)ok(r)}else toast(r.err==="unbekannte Aktion"?"Duelle werden gerade freigeschaltet – gleich nochmal":r.err||"Fehler");await loadRank();return r}catch(e){toast("Keine Verbindung");return null}}
const SSPI={s:"✂️",t:"🪨",p:"📄"},SSPN={s:"Schere",t:"Stein",p:"Papier"};
const sspBtns=attr=>'<div class="row" style="gap:8px;margin-top:6px">'+Object.keys(SSPI).map(k=>'<button class="chip" style="font-size:22px;padding:8px 14px" '+attr+'="'+k+'" title="'+SSPN[k]+'">'+SSPI[k]+'</button>').join("")+'</div>';
function duDecline(d){if(d.tie&&!d.pot){const el=duOverlay();
  el.innerHTML='<div style="max-width:480px;margin:0 auto"><div class="row" style="justify-content:space-between"><h1>Duell ablehnen?</h1><button class="chip" id="duX">✕</button></div><p class="note" style="margin:8px 0 14px">Es geht um den Extrapunkt. Statt zu kämpfen kannst du das Glück entscheiden lassen – <b id="duV"></b> muss zustimmen.</p>'
   +'<button class="wbtn" id="duCoin" style="text-align:center"><b style="margin:0">🪙 Münzwurf vorschlagen</b><span>50 : 50, entschieden sobald zugestimmt</span></button>'
   +'<div class="card" style="margin-top:10px"><h3>✂️🪨📄 Schere-Stein-Papier</h3><p class="note" style="margin:0">Wähl jetzt geheim – der andere sieht deine Wahl nicht. Bei Gleichstand geht es in die nächste Runde.</p>'+sspBtns("data-sh")+'</div>'
   +'<button class="chip" id="duNo" style="margin-top:14px">Nur ablehnen (niemand bekommt den Punkt)</button></div>';
  $("duV").textContent=d.von;$("duX").onclick=duClose;
  $("duCoin").onclick=()=>{duClose();duAct({do:"decline",id:d.id,coin:1},()=>toast("🪙 Münzwurf vorgeschlagen"))};
  $("duNo").onclick=()=>{duClose();duAct({do:"decline",id:d.id},()=>toast("Duell abgelehnt"))};
  el.querySelectorAll("[data-sh]").forEach(b=>b.onclick=()=>{duClose();duAct({do:"decline",id:d.id,ssp:b.dataset.sh},()=>toast(SSPI[b.dataset.sh]+" gewählt – wartet auf "+d.von))});
  el.style.display="block";el.scrollTop=0;return}
  else ask("Duell gegen "+E(d.von)+" ablehnen?",()=>duAct({do:"decline",id:d.id},()=>toast("Duell abgelehnt")),null,"Ablehnen","Abbrechen")}
function duSsp(d,h,ok){duAct({do:"ssp",id:d.id,h,ok:ok?1:0},r=>{if(!ok)return;if(r.wait)toast(SSPI[h]+" gewählt – wartet auf den anderen");else if(r.draw&&r.coin){if(r.sieger===state.name)confetti();ask("🤝 Wieder beide "+SSPI[h]+" – 2× Unentschieden!<br>🪙 Der Münzwurf entscheidet:<br><b style=\"font-size:20px\">"+E(r.sieger)+" bekommt den Extrapunkt!</b>",()=>{},null,"Ok","Schließen")}else if(r.draw)ask("🤝 Beide "+SSPI[h]+" "+SSPN[h]+" – Unentschieden!<br>Nächste Runde: bitte neu wählen.",()=>{},null,"Ok","Schließen");else{if(r.sieger===state.name)confetti();ask(E(d.von)+": "+SSPI[r.v]+" · "+E(d.an)+": "+SSPI[r.a]+"<br><b style=\"font-size:20px\">"+E(r.sieger)+(r.extra?" gewinnt den Extrapunkt!":" gewinnt!")+"</b>",()=>{},null,"Ok","Schließen")}})}
function duCoin(d,ok){duAct({do:"coin",id:d.id,ok:ok?1:0},r=>{if(ok){confetti();ask("🪙 Münzwurf …<br><b style=\"font-size:20px\">"+E(r.sieger)+" gewinnt den Extrapunkt!</b>",()=>{},null,"Ok","Schließen")}})}
{const _r=rrResult;rrResult=function(){const D0=DUEL,v=RR&&RR.v;_r.apply(this,arguments);if(!D0)return;DUEL=null;if(!v)return;
  const box=$("rrI");if(box)box.insertAdjacentHTML("beforeend",'<br><span id="duRes" style="color:var(--warn)">⚔️ Duell wird übertragen …</span>');
  const put=t=>{const e=$("duRes");if(e)e.textContent=t};
  if(D0.mode==="res"){const opp=D0.d.von===state.name?D0.d.an:D0.d.von;duAct({do:"res",id:D0.d.id,v},r=>{if(r.wait)put("✅ Dein Ergebnis ist gespeichert – geheim, bis "+opp+" auch fertig ist.");else if(r.sieger===state.name){confetti();put("🏆 Du hast das Duell gewonnen ("+duV(D0.d.ex,D0.d.von===state.name?r.v2:r.v1)+" bei "+opp+")"+(r.extra?(D0.d.pot?" – beide Punkte gehen an dich!":" – +1 Extrapunkt!"):"!"))}else if(r.sieger)put("😤 "+r.sieger+" gewinnt mit "+duV(D0.d.ex,D0.d.von===state.name?r.v2:r.v1)+". Revanche im Ranking!");else put("🤝 Unentschieden – genau gleich!")});return}
  if(D0.mode==="new")duAct({do:"new",to:D0.to,ex:D0.x.id,exn:D0.x.n,art:D0.x.u==="st"?"st":D0.x.m==="h"?"h":"r",v},r=>put("⚔️ Herausforderung an "+D0.to+" ist raus"+(r.tie?" – es geht um +1 Extrapunkt!":"! Er/sie hat 24 Std. zum Kontern.")));
  else duAct({do:"answer",id:D0.d.id,v},r=>{if(r.sieger===state.name){confetti();put("🏆 Du hast das Duell gewonnen"+(r.extra?" – +1 Extrapunkt!":"!"))}else if(r.sieger)put("😤 "+r.sieger+" bleibt vorne ("+duV(D0.d.ex,r.v1)+"). Revanche im Ranking!");else put("🤝 Unentschieden – genau gleich!")})}}
{const _q=rrQuit;rrQuit=function(){DUEL=null;return _q.apply(this,arguments)}}
function renderDuels(){const rl=$("rankList");if(!rl)return;const me=state.name,L=window.DU||[];
  rl.querySelectorAll(".rk").forEach((el,i)=>{const r=RK[i];if(!r)return;el.style.cursor="pointer";el.onclick=e=>{if(e.target.closest("button"))return;r.me?openPtsHist(r.name):openProfile(r.name)}});
  rl.querySelectorAll(".rk").forEach((el,i)=>{const r=RK[i];el.querySelectorAll(".pdu").forEach(x=>x.remove());if(!r||r.me||ptState(r.name)!=="ok")return;const nm=el.querySelector(".nm");if(!nm)return;
    const b=document.createElement("button");b.className="pdu";b.textContent=JAN()?"⚔️ Punktgleich: Duell":"⚔️ Punkte-Duell +1";b.onclick=e=>{e.stopPropagation();openDuel(r.name)};nm.appendChild(b)});
  rl.querySelectorAll(".dutag").forEach(x=>x.remove()); // Duell-Abzeichen nur noch im Profil (6.12.2026)
  let card=$("duelCard");if(!card){card=document.createElement("div");card.className="card";card.id="duelCard";const rc=rl.closest(".card");if(rc)rc.after(card);else return}
  const mine=me?L.filter(d=>duMyTurn(d)):[],coin=me?L.filter(d=>d.von===me&&d.st==="coin"):[],ssp=me?L.filter(d=>d.st==="ssp"&&((d.von===me&&!d.sv)||(d.an===me&&!d.sa))):[],sspW=me?L.filter(d=>d.st==="ssp"&&((d.von===me&&d.sv)||(d.an===me&&d.sa))):[],wait=me?L.filter(d=>((d.von===me&&d.st==="open")||(d.an===me&&d.st==="coin")||((d.von===me||d.an===me)&&/^(req|go)$/.test(d.st)))&&!duMyTurn(d)):[],done=L.filter(d=>["done","coindone","sspdone","sspcoin"].includes(d.st)).sort((a,b)=>b.z-a.z).slice(0,6);
  const line=d=>{const x=duX(d.ex),n=x?x.n:d.exn;return '<b>'+E(d.von)+'</b> ⚔️ <b>'+E(d.an)+'</b> · '+E(n)+(d.pot?' · ⭐ 1 Punkt Einsatz':d.tie?' · 🏅 um 1 Punkt':'')};
  let h='<h3>⚔️ Duelle</h3><p class="note" style="margin:-4px 0 8px">⭐ <b>Punkte-Duell:</b> Bei Punktgleichstand steht ⚔️ am Namen. '+(JAN()?'Jeder setzt 1 Punkt, der Sieger bekommt beide. Die Übung wird ausgelost':'Der Sieger bekommt +1 Punkt')+' (je Spieler 1× pro Woche). Name antippen: Punkte-Verlauf, Freunde, Duell um die Ehre.</p>';
  mine.forEach(d=>h+='<div class="dui">🔔 '+line(d)+(d.st==="req"?'<br>'+E(d.von)+' fordert dich heraus – nimmst du an?<div class="row"><button class="chip" data-acc="'+E(d.id)+'" style="border-color:var(--acc);color:var(--acc)">Annehmen</button><button class="chip" data-dec="'+E(d.id)+'">Ablehnen</button></div>':d.st==="go"?'<br>Du bist dran – Ergebnis bleibt geheim, bis beide fertig sind. Bis '+duUntil(d)+'<div class="row"><button class="chip" data-acc="'+E(d.id)+'" style="border-color:var(--acc);color:var(--acc)">Jetzt machen</button></div>':'<br>Vorgelegt: <b>'+E(duV(d.ex,d.v1))+'</b> – du bist dran!<div class="row"><button class="chip" data-acc="'+E(d.id)+'" style="border-color:var(--acc);color:var(--acc)">Annehmen & loslegen</button><button class="chip" data-dec="'+E(d.id)+'">Ablehnen</button></div>')+'</div>');
  coin.forEach(d=>h+='<div class="dui">🪙 '+E(d.an)+' schlägt einen Münzwurf um den Extrapunkt vor ('+E((duX(d.ex)||{}).n||d.exn)+').<div class="row"><button class="chip" data-cy="'+E(d.id)+'" style="border-color:var(--acc);color:var(--acc)">Einverstanden – werfen</button><button class="chip" data-cn="'+E(d.id)+'">Nein</button></div></div>');
  ssp.forEach(d=>h+='<div class="dui">✂️🪨📄 '+(d.ex==="ssp"?(d.rd>1?'Runde '+d.rd+' gegen '+E(d.von===me?d.an:d.von)+' – Unentschieden, nochmal wählen:':E(d.von)+' fordert dich zu Schere-Stein-Papier heraus – wähl geheim:'):d.von===me?E(d.an)+' will Schere-Stein-Papier um den Extrapunkt ('+E((duX(d.ex)||{}).n||d.exn)+'). Einverstanden? Dann wähl geheim:':'Runde '+d.rd+' Schere-Stein-Papier gegen '+E(d.von)+' – wähl geheim:')+sspBtns('data-sp="'+E(d.id)+'" data-h')+(d.von===me&&d.rd<=1&&d.ex!=="ssp"?'<div class="row"><button class="chip" data-sn="'+E(d.id)+'">Nein, kein Glücksspiel</button></div>':d.ex==="ssp"&&d.an===me&&d.rd<=1?'<div class="row"><button class="chip" data-sx="'+E(d.id)+'">Ablehnen</button></div>':'')+'</div>');
  sspW.forEach(d=>h+='<div class="dui">⏳ Schere-Stein-Papier gegen '+E(d.von===me?d.an:d.von)+' (Runde '+d.rd+') – du hast gewählt, wartet auf die andere Seite.</div>');
  wait.forEach(d=>h+='<div class="dui">⏳ '+line(d)+(d.st==="req"?'<br>Anfrage gesendet – wartet, bis '+E(d.an)+' annimmt.':d.st==="go"?'<br>Du bist fertig – Ergebnis geheim, bis '+E(d.von===me?d.an:d.von)+' auch fertig ist.':d.st==="coin"?'<br>Münzwurf vorgeschlagen – wartet auf '+E(d.von)+'.':'<br>Du hast <b>'+E(duV(d.ex,d.v1))+'</b> vorgelegt – wartet auf '+E(d.an)+'.')+'</div>');
  // Vergangene Duelle: eingeklappt, eine Zeile pro Duell (1.12.2026)
  if(done.length){const sh=x=>{const n=(duX(x.ex)||{}).n||x.exn||"";return x.ex==="ssp"?"Schere-Stein-Papier":n};
    h+='<details class="dpast" style="margin-top:6px"><summary style="cursor:pointer;color:var(--acc);font-size:14px">📜 Vergangene Duelle ('+done.length+')</summary>'+done.map(d=>{const mineD=me&&(d.von===me||d.an===me),opp=d.von===me?d.an:d.von;
      return '<div style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-top:1px solid #262a31;font-size:14px"><span>'+(mineD?'vs <b>'+E(opp)+'</b>':'<b>'+E(d.von)+'</b> vs <b>'+E(d.an)+'</b>')+' · '+E(sh(d))+'</span><span>'+(!d.w?'🤝':mineD?(d.w===me?'✅ gewonnen':'❌ verloren'):'🏆 '+E(d.w))+'</span></div>'}).join("")+'</details>'}
  const none=!mine.length&&!coin.length&&!ssp.length&&!sspW.length&&!wait.length&&!done.length;
  card.style.display=none?"none":"";// 13.12.2026: leere Duell-Karte ausblenden
  card.innerHTML=h;
  card.querySelectorAll("[data-acc]").forEach(b=>b.onclick=()=>duAccept(L.find(d=>d.id===b.dataset.acc)));
  card.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>duDecline(L.find(d=>d.id===b.dataset.dec)));
  card.querySelectorAll("[data-cy]").forEach(b=>b.onclick=()=>duCoin(L.find(d=>d.id===b.dataset.cy),true));
  card.querySelectorAll("[data-cn]").forEach(b=>b.onclick=()=>duCoin(L.find(d=>d.id===b.dataset.cn),false));
  card.querySelectorAll("[data-sp]").forEach(b=>b.onclick=()=>duSsp(L.find(d=>d.id===b.dataset.sp),b.dataset.h,true));
  card.querySelectorAll("[data-sn]").forEach(b=>b.onclick=()=>duSsp(L.find(d=>d.id===b.dataset.sn),"s",false));
  card.querySelectorAll("[data-sx]").forEach(b=>b.onclick=()=>duAct({do:"ssp",id:b.dataset.sx,no:1},()=>toast("Abgelehnt")));
  card.querySelectorAll("[data-rev]").forEach(b=>b.onclick=()=>openDuel(b.dataset.rev));
  // Startseite: Hinweis + einmaliges Pop-up für neue Herausforderungen
  const w=$("whoBox");if(w){w.querySelectorAll(".duh").forEach(x=>x.remove());const n=mine.length+coin.length+ssp.length;if(n){const c=w.querySelector(".card")||w;c.insertAdjacentHTML("beforeend",'<p class="duh" style="margin-top:8px;cursor:pointer;color:var(--warn)">⚔️ '+(mine.length?E(mine.map(d=>d.von).join(", "))+" fordert dich":ssp.length?"Schere-Stein-Papier wartet":"Münzwurf wartet")+'</p>');
    c.querySelector(".duh").onclick=()=>document.querySelector('#menu .tabs button[data-t="rank"]').click()}}
  duPop(mine,coin,ssp)}
// Mehrere neue Duell-Meldungen auf einmal: EIN Pop-up mit allem, dann zur Duell-Liste – dort der Reihe nach antworten (29.11.2026)
const duResL=()=>{const me=state.name;return (window.DU||[]).filter(x=>["done","coindone","sspdone","sspcoin","declined"].includes(x.st)&&(x.von===me||(x.an===me&&x.st!=="done"&&x.st!=="declined"))&&!ls("duR_"+x.id,0))};
function duPop(mine,coin,ssp){const me=state.name;if(!me||running||RR||getComputedStyle($("modal")).display!=="none"||($("duelO")&&$("duelO").style.display==="block")||($("duM")&&$("duM").style.display==="flex"))return;
  if(window.autoTry){autoTry(()=>duPop1(mine,coin,ssp));return}
  return duPop1(mine,coin,ssp);
  const nM=mine.filter(x=>!duSeen[x.id]),nC=coin.filter(x=>!duSeen["c"+x.id]),nS=ssp.filter(x=>!duSeen["s"+x.id+"_"+x.rd]),R=duResL();
  const tot=nM.length+nC.length+nS.length+R.length;if(!tot)return;
  const rk=$("tab-rank"),onRank=rk&&rk.style.display!=="none"&&$("menu").style.display!=="none";
  const seenAll=()=>{nM.forEach(x=>duSeen[x.id]=1);nC.forEach(x=>duSeen["c"+x.id]=1);nS.forEach(x=>duSeen["s"+x.id+"_"+x.rd]=1);R.forEach(x=>lsSet("duR_"+x.id,1))};
  if(onRank){seenAll();return} // Duell-Liste ist schon offen – nicht dazwischenfunken
  if(tot===1)return duPop1(mine,coin,ssp);
  seenAll();
  const nm=x=>E((duX(x.ex)||{}).n||x.exn||""),li=[];
  nM.forEach(d=>li.push(d.st==="go"?"⚔️ Duell gegen <b>"+E(d.von===state.name?d.an:d.von)+"</b> läuft: "+nm(d)+" – du bist dran":d.st==="req"?"⚔️ <b>"+E(d.von)+"</b> fordert dich heraus: "+nm(d):"⚔️ <b>"+E(d.von)+"</b> fordert dich heraus: "+nm(d)+" ("+E(duV(d.ex,d.v1))+")"));
  nC.forEach(d=>li.push("🪙 <b>"+E(d.an)+"</b> schlägt einen Münzwurf vor"));
  nS.forEach(d=>li.push("✂️🪨📄 "+(d.rd>1?"Runde "+d.rd+" gegen <b>"+E(d.von===me?d.an:d.von)+"</b> – du bist dran":"<b>"+E(d.von===me?d.an:d.von)+"</b> – Schere-Stein-Papier, du bist dran")));
  let won=false;R.forEach(d=>{const o=d.von===me?d.an:d.von;if(d.w===me)won=true;
    li.push(d.st==="declined"?"🙅 <b>"+E(d.an)+"</b> hat abgelehnt ("+nm(d)+")":d.st==="sspdone"?"✂️ "+E(d.von)+" "+(SSPI[d.sv]||"")+" · "+E(d.an)+" "+(SSPI[d.sa]||"")+" → <b>"+E(d.w)+"</b> gewinnt":d.st==="sspcoin"?"🪙 2× unentschieden, Münzwurf: <b>"+E(d.w)+"</b> gewinnt":d.st==="coindone"?"🪙 Münzwurf: <b>"+E(d.w)+"</b> gewinnt":(d.w===me?"🏆 Gewonnen gegen <b>"+E(o)+"</b>":d.w?"😤 <b>"+E(o)+"</b> hat dich geschlagen":"🤝 Unentschieden gegen <b>"+E(o)+"</b>")+" ("+nm(d)+")")});
  if(won)confetti();
  const open=nM.length+nC.length+nS.length;
  ask("<b>⚔️ "+tot+" Neuigkeiten bei den Duellen</b><div style=\"text-align:left;font-size:14px;line-height:1.45;margin-top:10px\">"+li.map(x=>"• "+x).join("<br>")+"</div>"+(open?"<div class=\"note\" style=\"margin-top:8px\">In der Duell-Liste kannst du alles nacheinander beantworten.</div>":""),
    ()=>{const b=document.querySelector('#menu .tabs button[data-t="rank"]');if(b)b.click();setTimeout(()=>{const c=$("duelCard");if(c)c.scrollIntoView({behavior:"smooth",block:"start"})},300)},null,open?"Zu den Duellen ("+open+" offen)":"Zu den Duellen","Später")}
// Beim App-Start (und wenn neu dazukommt): offene Duelle als Pop-up, je Sitzung einmal; Ergebnisse einmalig
window.duPopT=duPop;
function duPop1(mine,coin,ssp){const me=state.name,L=window.DU||[];if(!me||running||RR||getComputedStyle($("modal")).display!=="none"||($("duelO")&&$("duelO").style.display==="block")||($("duM")&&$("duM").style.display==="flex"))return;
  const goRank=()=>{const b=document.querySelector('#menu .tabs button[data-t="rank"]');if(b)b.click();setTimeout(()=>{const c=$("duelCard");if(c)c.scrollIntoView({behavior:"smooth",block:"start"})},300)};
  let d=mine.find(x=>!duSeen[x.id]);if(d){duSeen[d.id]=1;duAccept(d);return}
  d=coin.find(x=>!duSeen["c"+x.id]);if(d){duSeen["c"+d.id]=1;ask("🪙 <b>"+E(d.an)+"</b> schlägt einen Münzwurf um den Extrapunkt vor ("+E((duX(d.ex)||{}).n||d.exn)+"). Einverstanden?",()=>duCoin(d,true),null,"Einverstanden – werfen","Später");return}
  d=ssp.find(x=>!duSeen["s"+x.id+"_"+x.rd]);if(d){duSeen["s"+d.id+"_"+d.rd]=1;ask("✂️🪨📄 "+(d.ex==="ssp"?(d.rd>1?"Unentschieden gegen <b>"+E(d.von===me?d.an:d.von)+"</b> – Runde "+d.rd+", du bist dran.":"<b>"+E(d.von)+"</b> fordert dich zu Schere-Stein-Papier heraus! Nur für die Ehre."):d.von===me?"<b>"+E(d.an)+"</b> will Schere-Stein-Papier um den Extrapunkt.":"Schere-Stein-Papier gegen <b>"+E(d.von)+"</b>"+(d.rd>1?" – Runde "+d.rd:"")+": du bist dran.")+(d.ex==="ssp"?"":"<br><span style=\"font-size:13px;color:var(--mut)\">Unentschieden auch in Runde 2? Dann entscheidet automatisch ein Münzwurf.</span>"),goRank,null,"Jetzt wählen","Später");return}
  const R=L.filter(x=>["done","coindone","sspdone","sspcoin","declined"].includes(x.st)&&(x.von===me||(x.an===me&&x.st!=="done"&&x.st!=="declined"))&&!ls("duR_"+x.id,0));
  d=R[0];if(!d)return;lsSet("duR_"+d.id,1);const other=d.von===me?d.an:d.von,n=E((duX(d.ex)||{}).n||d.exn);
  let t;if(d.st==="declined")t="🙅 <b>"+E(d.an)+"</b> hat dein Duell ("+n+") abgelehnt.";
  else if(d.st==="done")t=(d.w===me?"🏆 Gewonnen! <b>"+E(other)+"</b> "+(d.v2==null||d.v2===""?"ist nicht angetreten":"hat dein "+n+" nicht geknackt"):d.w?"😤 <b>"+E(other)+"</b> hat dich geschlagen":"🤝 Unentschieden gegen <b>"+E(other)+"</b>")+"<br>"+n+": du "+E(duV(d.ex,d.v1))+" · "+E(other)+" "+(d.v2==null||d.v2===""?"nicht angetreten":E(duV(d.ex,d.v2)))+(d.w===me&&d.tie?"<br>+1 Extrapunkt!":"");
  else t=(d.st==="sspcoin"?"✂️🪨📄 2× Unentschieden – der Münzwurf entscheidet:":d.st==="sspdone"?"✂️🪨📄 "+E(d.von)+" "+(SSPI[d.sv]||"")+" · "+E(d.an)+" "+(SSPI[d.sa]||""):"🪙 Münzwurf:")+"<br><b style=\"font-size:20px\">"+E(d.w)+(d.ex==="ssp"?" gewinnt!":" bekommt den Extrapunkt!")+"</b>";
  if(d.w===me)confetti();ask(t,d.w&&d.w!==me&&d.st==="done"?()=>openDuel(other):()=>{},null,d.w&&d.w!==me&&d.st==="done"?"🔁 Revanche":"Ok",d.w&&d.w!==me&&d.st==="done"?"Später":"Schließen")}

// ---------- Freunde & Chat ----------
let CHAT={fr:[],inc:[],out:[],bl:[],m:[],adm:false},chCv=null,chConv=null,chBusy=false,chFirst=true;const chAsked={};
css.textContent+="#tab-chat .cl{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #ffffff14;cursor:pointer}#tab-chat .cl:first-of-type{border-top:0}#tab-chat .cl .tx{flex:1;min-width:0}#tab-chat .cl .tx small{display:block;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
 +".cbdg{display:inline-block;min-width:20px;padding:1px 6px;border-radius:10px;background:var(--acc);color:#000;font-size:12px;font-weight:800;text-align:center}#menu .tabs button .cbdg{position:absolute;top:3px;right:6px;font-size:11px;min-width:16px;padding:0 4px;line-height:16px}#menu .tabs button{position:relative}"
 +"#chMsgs{max-height:calc(100vh - 300px);min-height:200px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;padding:4px 0}.bub{max-width:82%;padding:8px 11px;border-radius:14px;background:#232733;font-size:15px;line-height:1.35;white-space:pre-wrap;word-wrap:break-word;align-self:flex-start;cursor:pointer}.bub.me{align-self:flex-end;background:#1f5c3c}.bub small{display:block;color:var(--mut);font-size:11px;margin-top:2px}.bub b{display:block;font-size:12px;color:var(--warn)}.chday{align-self:center;font-size:12px;color:var(--mut);margin:6px 0}"
 +"#chIn{display:flex;gap:8px;margin-top:8px}#chIn textarea{flex:1;min-height:44px;max-height:120px;resize:none;border-radius:12px;border:1px solid #2a2e37;background:var(--card);color:var(--fg);font:inherit;padding:10px}#chIn button{border:0;border-radius:12px;background:var(--acc);color:#000;font-weight:800;padding:0 16px;font-size:18px}";
const chKey=c=>"chR_"+(c==="*"?"*":c);
const chConvOf=m=>m.an==="*"?"*":m.von===state.name?m.an:m.von;
const chUnread=c=>{const r=+ls(chKey(c),0);return CHAT.m.filter(m=>chConvOf(m)===c&&m.von!==state.name&&m.z>r).length};
const chUnreadAll=()=>["*"].concat(CHAT.fr).reduce((a,c)=>a+chUnread(c),0)+CHAT.inc.length;
const chTime=z=>{const d=new Date(z),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"}):d.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit"})+" "+d.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})};
async function chAct(body,ok){try{const r=await api("chat",Object.assign({token},body));if(r.ok){if(ok)ok(r)}else toast(r.err==="unbekannte Aktion"?"Chat wird gerade freigeschaltet – gleich nochmal":r.err||"Fehler");await chatSync();return r}catch(e){toast("Keine Verbindung");return null}}
function chatCv(cv){if(cv&&cv!==chCv){chCv=cv;chatSync()}}
async function chatSync(){if(!token||chBusy)return;chBusy=true;try{const r=await api("chat",{token,do:"sync"});if(r&&r.ok){CHAT=r;if(r.cv)chCv=r.cv;renderChat();chPop()}}catch(e){}chBusy=false}
function chBadge(){const b=document.querySelector('#menu .tabs button[data-t="chat"]');if(!b)return;let s=b.querySelector(".cbdg");const n=chUnreadAll();if(!n){if(s)s.remove();return}if(!s){s=document.createElement("span");s.className="cbdg";b.appendChild(s)}s.textContent=n>99?"99+":n}
function chPop(){const me=state.name;if(!me)return;chBadge();
  const w=$("whoBox");if(w){w.querySelectorAll(".chh").forEach(x=>x.remove());const n=chUnreadAll();if(n){const c=w.querySelector(".card")||w;c.insertAdjacentHTML("beforeend",'<p class="chh" style="margin-top:8px;cursor:pointer;color:var(--acc)">💬 '+(CHAT.inc.length?CHAT.inc.length+" Freundschaftsanfrage"+(CHAT.inc.length>1?"n":"")+(n>CHAT.inc.length?" · ":""):"")+(n>CHAT.inc.length?(n-CHAT.inc.length)+" neue Nachricht"+(n-CHAT.inc.length>1?"en":""):"")+' – öffnen</p>');c.querySelector(".chh").onclick=()=>chOpenTab()}}
  if(running||RR||getComputedStyle($("modal")).display!=="none"||($("duelO")&&$("duelO").style.display==="block"))return;
  // 13.12.2026: Freundschaftsanfragen nur noch als Hinweis auf der Startseite, kein Pop-up
  if(chFirst){chFirst=false;const n=chUnreadAll();if(n)toast("💬 "+n+" neue Nachricht"+(n>1?"en":"")+" im Chat")}}
function chOpenTab(c){const b=document.querySelector('#menu .tabs button[data-t="chat"]');if(c!==undefined)chConv=c;if(b)b.click()}
function openPtsHist(n){const S=userByName(n);if(!S)return;const el=duOverlay();
  el.innerHTML='<div style="max-width:480px;margin:0 auto"><div class="row" style="justify-content:space-between"><h1></h1><button class="chip" id="duX">✕</button></div><p class="sub" style="margin:2px 0 10px">Punkte-Verlauf – woher jeder Punkt kommt</p>'+(n===state.name?shelfHtml(n):'')+ptsHistHtml(S)+'</div>';
  el.querySelector("h1").textContent=n;$("duX").onclick=duClose;el.style.display="block";el.scrollTop=0;shelfShine()}
function openProfile(name){if(!token){showLogin();return}const PS=ptState(name),el=duOverlay(),fr=CHAT.fr.includes(name),inc=CHAT.inc.includes(name),out=CHAT.out.includes(name),bl=CHAT.bl.includes(name),on=ONL[name];
  el.innerHTML='<div style="max-width:480px;margin:0 auto"><div class="row" style="justify-content:space-between"><h1 id="pfN"></h1><button class="chip" id="duX">✕</button></div><p class="note" style="margin:4px 0 14px" id="pfS"></p><p class="note" style="margin:-8px 0 14px" id="pfW"></p>'
   +'<button class="wbtn" id="pfP" style="text-align:center"><b style="margin:0">📊 Punkte-Verlauf</b><span>Woher die Punkte kommen – Tag für Tag</span></button>'
   +(PS==="ok"?'<button class="wbtn" id="pfD" style="text-align:center;border:1px solid var(--warn)"><b style="margin:0;color:var(--warn)">⚔️ Punkte-Duell</b><span>'+(JAN()?'Jeder setzt 1 Punkt, der Sieger bekommt beide':'Ihr seid punktgleich – wer gewinnt, zieht vorbei')+'</span></button>'
     :'<button class="wbtn" id="pfD" style="text-align:center"><b style="margin:0">⚔️ Herausfordern – nur Ehre</b><span>'+(PS==="meUsed"?"Ohne Punkte – dein Punkte-Duell für diese Woche ist schon gelaufen":PS==="himUsed"?"Ohne Punkte – "+E(name)+" hatte diese Woche schon ein Punkte-Duell":"Ohne Punkte – um Punkte geht es nur bei Punktgleichstand")+'</span></button>')
   +(fr?'<button class="wbtn" id="pfC" style="text-align:center"><b style="margin:0">💬 Nachricht schreiben</b><span>Einzelchat – nur ihr beide</span></button>'
     :bl?'<button class="wbtn" id="pfU" style="text-align:center"><b style="margin:0">🔓 Blockierung aufheben</b><span>Du hast diese Person blockiert</span></button>'
     :inc?'<button class="wbtn" id="pfA" style="text-align:center;border:1px solid var(--acc)"><b style="margin:0">🤝 Freundschaft annehmen</b><span>Möchte mit dir befreundet sein</span></button>'
     :out?'<button class="wbtn" style="text-align:center;opacity:.6"><b style="margin:0">⏳ Anfrage gesendet</b><span>Wartet auf Bestätigung</span></button>'
     :'<button class="wbtn" id="pfF" style="text-align:center"><b style="margin:0">➕ Freund hinzufügen</b><span>Danach könnt ihr euch schreiben</span></button>')
   +'<button class="chip" id="pfG" style="margin-top:10px">💬 Zum Gruppenchat „Alle“</button>'+(fr?' <button class="chip" id="pfR" style="margin-top:10px">Freundschaft beenden</button>':'')+(!bl?' <button class="chip" id="pfB" style="margin-top:10px">🚫 Blockieren</button>':'')+shelfHtml(name)+'</div>';
  $("pfN").textContent=name;{const w=duWins()[name]||{},ks=Object.keys(w);$("pfW").textContent=ks.length?"🏅 Duell-Siege: "+ks.map(k=>(k==="ssp"?"✂️ Schere-Stein-Papier":(duX(k)||{}).n||k)+" ×"+w[k]).join(" · "):"";if(!ks.length)$("pfW").remove()}const r=RK.find(x=>x.name===name);$("pfS").textContent=(r?r.pl+". Platz · "+r.pts+" Punkte":"")+(on?(r?" · ":"")+(on==="run"?"🏋️ trainiert gerade":"🟢 online"):"")+(fr?" · 🤝 Freunde":"");
  shelfShine();
  $("duX").onclick=duClose;$("pfD").onclick=()=>{duClose();openDuel(name)};$("pfP").onclick=()=>openPtsHist(name);$("pfG").onclick=()=>{duClose();chOpenTab("*")};
  const b=(id,f)=>{const x=$(id);if(x)x.onclick=f};
  b("pfC",()=>{duClose();chOpenTab(name)});b("pfF",()=>{duClose();chAct({do:"req",who:name},r=>toast(r.st==="ok"?"🤝 Ihr seid jetzt Freunde":"➕ Anfrage an "+name+" gesendet"))});
  b("pfA",()=>{duClose();chAct({do:"acc",who:name},()=>toast("🤝 Ihr seid jetzt Freunde"))});b("pfU",()=>{duClose();chAct({do:"unblock",who:name},()=>toast("Blockierung aufgehoben"))});
  b("pfR",()=>ask("Freundschaft mit "+E(name)+" beenden? Euer Einzelchat ist dann gesperrt.",()=>{duClose();chAct({do:"unf",who:name})},null,"Beenden","Abbrechen"));
  b("pfB",()=>ask("<b>"+E(name)+"</b> blockieren?<br><span style=\"font-size:14px\">Du siehst keine Nachrichten mehr von dieser Person, auch nicht im Gruppenchat. Sie wird nicht benachrichtigt.</span>",()=>{duClose();chAct({do:"block",who:name},()=>toast("🚫 Blockiert"))},null,"Blockieren","Abbrechen"));
  el.style.display="block";el.scrollTop=0;if(typeof backGuard==="function")backGuard()}
function renderChat(){chBadge();const tc=$("tab-chat");if(!tc||tc.style.display==="none")return;const me=state.name;
  if(!token){tc.innerHTML='<div class="card"><p>Bitte zuerst anmelden.</p></div>';return}
  if(chConv!==null&&chConv!=="*"&&!CHAT.fr.includes(chConv))chConv=null;
  if(chConv===null){const last=c=>{const l=CHAT.m.filter(m=>chConvOf(m)===c);return l[l.length-1]};
    const row=(c,title,sub)=>{const l=last(c),u=chUnread(c);return '<div class="cl" data-c="'+E(c)+'"><div style="font-size:24px">'+(c==="*"?"👥":"🙂")+'</div><div class="tx"><b>'+E(title)+'</b><small>'+(l?E((l.von===me?"Du":l.von)+": "+l.t):E(sub))+'</small></div>'+(u?'<span class="cbdg">'+u+'</span>':l?'<small style="color:var(--mut)">'+chTime(l.z)+'</small>':'')+'</div>'};
    const all=(typeof others!=="undefined"?others:[]).map(u=>u.name).filter(n=>n&&n!==me&&!CHAT.fr.includes(n)&&!CHAT.inc.includes(n)&&!CHAT.out.includes(n)&&!CHAT.bl.includes(n)).sort((a,b)=>a.localeCompare(b));
    let h='<div class="card"><h3>💬 Chats</h3>'+row("*","Alle (Gruppenchat)","Für alle in der Challenge sichtbar")
      +CHAT.fr.slice().sort((a,b)=>((last(b)||{}).z||0)-((last(a)||{}).z||0)).map(f=>row(f,f,"Noch keine Nachrichten – sag Hallo 👋")).join("")
      +(CHAT.fr.length?'':'<p class="note" style="margin:8px 0 0">Einzelchats gehen mit Freunden. Füg unten jemanden hinzu – oder tipp im Ranking auf einen Namen.</p>')+'</div>';
    if(CHAT.inc.length)h+='<div class="card"><h3>👋 Freundschaftsanfragen</h3>'+CHAT.inc.map(n=>'<div class="dui"><b>'+E(n)+'</b> möchte mit dir befreundet sein<div class="row"><button class="chip" data-acc="'+E(n)+'" style="border-color:var(--acc);color:var(--acc)">Annehmen</button><button class="chip" data-dec="'+E(n)+'">Ablehnen</button></div></div>').join("")+'</div>';
    h+='<div class="card"><h3>➕ Freunde finden</h3>'+(CHAT.out.length?'<p class="note" style="margin:0 0 6px">⏳ Angefragt: '+E(CHAT.out.join(", "))+'</p>':'')
      +(all.length?'<div class="row" style="flex-wrap:wrap;gap:6px">'+all.map(n=>'<button class="chip" data-req="'+E(n)+'">➕ '+E(n)+'</button>').join("")+'</div>':'<p class="note" style="margin:0">Alle sind schon deine Freunde 🎉</p>')
      +(CHAT.bl.length?'<p class="note" style="margin:10px 0 0">🚫 Blockiert: '+CHAT.bl.map(n=>'<a href="#" data-unb="'+E(n)+'">'+E(n)+'</a>').join(", ")+' (antippen zum Aufheben)</p>':'')+'</div>';
    tc.innerHTML=h;
    tc.querySelectorAll("[data-c]").forEach(x=>x.onclick=()=>{chConv=x.dataset.c;renderChat()});
    tc.querySelectorAll("[data-acc]").forEach(x=>x.onclick=()=>chAct({do:"acc",who:x.dataset.acc},()=>toast("🤝 Ihr seid jetzt Freunde")));
    tc.querySelectorAll("[data-dec]").forEach(x=>x.onclick=()=>chAct({do:"dec",who:x.dataset.dec}));
    tc.querySelectorAll("[data-req]").forEach(x=>x.onclick=()=>chAct({do:"req",who:x.dataset.req},r=>toast(r.st==="ok"?"🤝 Ihr seid jetzt Freunde":"➕ Anfrage gesendet")));
    tc.querySelectorAll("[data-unb]").forEach(x=>x.onclick=e=>{e.preventDefault();chAct({do:"unblock",who:x.dataset.unb})});return}
  const c=chConv,L=CHAT.m.filter(m=>chConvOf(m)===c),keep=$("chTxt")?$("chTxt").value:"",old=$("chMsgs"),atEnd=!old||old.scrollHeight-old.scrollTop-old.clientHeight<60;
  let h='<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><button class="chip" id="chBack">←</button><h3 style="margin:0;flex:1;text-align:center">'+(c==="*"?"👥 Alle":"🙂 "+E(c))+'</h3>'+(c==="*"?'<span style="width:40px"></span>':'<button class="chip" id="chProf">⋯</button>')+'</div>'
   +(c==="*"?'<p class="note" style="margin:6px 0 0;text-align:center">Gruppenchat – alle in der Challenge lesen mit</p>':'')+'<div id="chMsgs">';
  let day="";L.forEach(m=>{const d=new Date(m.z).toLocaleDateString("de-DE",{weekday:"short",day:"2-digit",month:"2-digit"});if(d!==day){day=d;h+='<div class="chday">'+d+'</div>'}
    const mine=m.von===state.name;h+='<div class="bub'+(mine?' me':'')+'" data-id="'+E(m.id)+'">'+(!mine&&c==="*"?'<b>'+E(m.von)+'</b>':'')+E(m.t)+'<small>'+new Date(m.z).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})+'</small></div>'});
  if(!L.length)h+='<p class="note" style="text-align:center;margin:20px 0">Noch keine Nachrichten. Fang an! 💪</p>';
  h+='</div><div id="chIn"><textarea id="chTxt" maxlength="500" placeholder="Nachricht …"></textarea><button id="chSend">➤</button></div></div>';
  tc.innerHTML=h;const box=$("chMsgs"),ta=$("chTxt");ta.value=keep;if(atEnd)box.scrollTop=box.scrollHeight;
  const last=L.length?L[L.length-1].z:0;if(last>+ls(chKey(c),0))lsSet(chKey(c),last);chBadge();
  $("chBack").onclick=()=>{chConv=null;renderChat()};if($("chProf"))$("chProf").onclick=()=>openProfile(c);
  const send=()=>{const t=ta.value.trim();if(!t)return;ta.value="";const tmp={id:"tmp"+Date.now(),z:Date.now(),von:state.name,an:c,t};CHAT.m.push(tmp);renderChat();chAct({do:"send",to:c,t})};
  $("chSend").onclick=send;ta.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey&&window.innerWidth>700){e.preventDefault();send()}};
  box.querySelectorAll(".bub").forEach(b=>b.onclick=()=>{const m=L.find(x=>x.id===b.dataset.id);if(!m||/^tmp/.test(m.id))return;
    if(m.von===state.name||CHAT.adm)ask("Nachricht löschen?<br><span style=\"font-size:14px\">„"+E(m.t.slice(0,80))+"“</span>",()=>chAct({do:"del",id:m.id},()=>toast("Gelöscht")),null,"Löschen","Abbrechen");
    else ask("Nachricht von <b>"+E(m.von)+"</b> melden?<br><span style=\"font-size:14px\">Max schaut sie sich an.</span>",()=>chAct({do:"report",id:m.id},()=>toast("Gemeldet – danke")),null,"Melden","Abbrechen")})}
setInterval(()=>{if(document.visibilityState==="visible"&&chConv!==null&&$("tab-chat")&&$("tab-chat").style.display!=="none")ping()},8000);
window.renderChat=renderChat;
setTimeout(chatSync,3000);

// ---------- Einhängen ----------
{const _bs=backStep;backStep=function(){
  if($("modal")&&getComputedStyle($("modal")).display!=="none")return _bs();
  for(const [o,x] of [["shr","shrX"],["legal","legalX"]]){const el=$(o);if(el&&getComputedStyle(el).display!=="none"){if($(x))$(x).click();else el.style.display="none";return true}}
  return _bs()}}
{const _rm=renderMenu;renderMenu=function(){_rm.apply(this,arguments);try{renderWho();renderExtra();paintOnline()}catch(e){console.error(e)}};
 const _rr=renderRank;renderRank=function(){_rr.apply(this,arguments);try{trackRank();renderWho();renderExtra();renderRx();paintOnline();renderDuels()}catch(e){console.error(e)}}}
try{renderMenu()}catch(e){}
// ---------- 13.12.2026: Trophäenzimmer im Profil – Pokal Platz 1–3, Medaille ab Platz 4 ----------
// Vergeben wird automatisch, sobald eine Monats-Challenge vorbei ist (Endstand wie in der App: Punkte, dann Extra-Sekunden)
const TROPHY_M=[{m:"Dezember 2026",end:CH_END},{m:"Januar 2027",end:J_END}];
function trophyRank(end){const list=(typeof ALLU!=="undefined"?ALLU:[]).filter(u=>grpInfo(u,end).in);
  const rows=list.map(u=>{const dz=end<=CH_END,c=compute({days:u.days||{},ch:u.ch||{},start:u.start||START,g:u.me?state.g:u.g},dz);return {name:u.name,pts:c.pts,xs:dz?xsSum(u.me?state.ch:u.ch,u.start||START):c.pu||0,hard:c.hard||0,streak:c.streak||0}})
    .sort((a,b)=>b.pts-a.pts||b.xs-a.xs||b.hard-a.hard||b.streak-a.streak);
  rows.forEach((r,i)=>{const q=rows[i-1];r.pl=i&&r.pts===q.pts&&r.xs===q.xs?q.pl:i+1});return rows}
const tNow=()=>window.__tNow||todayK();// __tNow nur für Tests
function trophiesOf(name){const t=tNow(),out=[];TROPHY_M.forEach(c=>{if(t<=c.end)return;const r=trophyRank(c.end).find(x=>x.name===name);if(r)out.push({pl:r.pl,m:c.m})});return out}
function shelfHtml(name){if(!window.trophySvg)return "";const T=trophiesOf(name),next=TROPHY_M.find(c=>tNow()<=c.end);
  const items=T.map(x=>trophySvg(x.pl,x.m,name));
  let h='<h3 style="margin:18px 0 8px">🏆 Trophäenzimmer</h3>';
  if(!items.length)h+='<div class="tshelf"><div class="tghost">'+(next?'🏆 Der erste Pokal wird nach der Challenge '+next.m+' vergeben.':'Noch keine Trophäen.')+'</div></div><div class="tboard"></div>';
  for(let i=0;i<items.length;i+=3)h+='<div class="tshelf">'+items.slice(i,i+3).join("")+'</div><div class="tboard"></div>';
  return '<div id="tRoom">'+h+'</div>'}
function shelfShine(){const s=document.querySelectorAll("#tRoom .shine"),el=s[s.length-1];if(!el||!el.animate)return;
  el.animate([{opacity:0,transform:"translateX(0px) skewX(-18deg)"},{opacity:1,offset:.25},{opacity:0,transform:"translateX(190px) skewX(-18deg)"}],{duration:1200,delay:400,easing:"ease-out"})}
window.openProfile=openProfile;window.openPtsHist=openPtsHist;window.trophyRank=trophyRank;window.duClose=duClose;window.TROPHY_M=TROPHY_M;
css.textContent+=".tshelf{display:flex;justify-content:space-around;align-items:flex-end;min-height:60px;padding:10px 4px 0;background:linear-gradient(#1a1d23,#15171c);border-radius:10px 10px 0 0}.tshelf .trophy{width:31%;max-width:120px;filter:drop-shadow(0 4px 6px #0009)}.tboard{height:13px;background:linear-gradient(#6b4a2f,#3e2a1a);border-radius:2px;box-shadow:0 6px 10px #0008;margin-bottom:16px}.tghost{color:var(--mut);font-size:14px;padding:12px;text-align:center}";

})();