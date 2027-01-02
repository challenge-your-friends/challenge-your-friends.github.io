// CYF „Dein Weg zum ersten Liegestütz“ (2.1.2027, Max): steht unter der Liegestütz-Challenge, freiwillig, keine Punkte, nur Abzeichen.
// 6 Stufen mit je 12 Trainings (3 pro Woche = rund ein Monat pro Stufe). Wer das Ziel nicht schafft, wiederholt es einfach.
// 2.1.2027 (Max): Ab 4.1. fragt die App vor dem Training „Kannst du Liegestütze?“. Bei Nein stehen im Workout statt aller Liegestütze die Übungen der eigenen Stufe.
// Nach dem Workout: kurze Frage, wie viele es waren. Das zählt für diese Challenge (Nein) oder die Liegestütz-Challenge (Ja).
// Gespeichert im Tageszähler state.ch.zl: lwt = {Datum: Stufe*100 + geschaffte Wiederholungen}, lws = {Datum: selbst gewählte Stufe}, lwe = {Datum: 1} erster Liegestütz, lwk = {2027-01-01: 1 kann Liegestütze, 2 noch nicht und macht hier mit, 3 noch nicht, nur die leichteren Übungen im Workout}.
// Nächste Stufe: nach 12 geschafften Trainings oder im neuen Monat, wenn mindestens 6 geschafft sind (bei 3 immer im neuen Monat).
(function(){
const SAETZE=3,PRO=12,PAUSE=60;
const ST=[
 {i:"🧱",n:"Wand",v:"lwa",z:[8,10,12,15],o:"Wand",so:"Stell dich gut eine Armlänge vor die Wand. Hände auf Brusthöhe, etwas breiter als die Schultern. Brust langsam zur Wand, dann wegdrücken.",t:"Der Körper bleibt gerade wie ein Brett. Zu leicht? Geh mit den Füßen einen Schritt weiter zurück."},
 {i:"🍳",n:"Tresen",v:"ltr",z:[6,8,10,12],o:"Küchenarbeitsplatte oder Tresen",so:"Hände an die Kante der Arbeitsplatte, Füße so weit zurück, dass der Körper schräg und gerade ist. Brust zur Kante, dann hochdrücken.",t:"Po nicht rausstrecken, Bauch fest. Die Platte muss fest verschraubt sein."},
 {i:"🪑",n:"Stuhl",v:"ip",z:[6,8,10,12],o:"Stabiler Stuhl, Hocker oder Sofakante",so:"Hände auf die Sitzfläche, Körper gerade bis zu den Fersen. Brust bis kurz über den Sitz, dann hochdrücken.",t:"Stell den Stuhl an die Wand, damit er nicht wegrutscht."},
 {i:"📦",n:"Getränkekiste",v:"lst",z:[5,7,9,12],o:"Volle Getränkekiste",so:"Hände auf den Rand der vollen Kiste, Körper gerade. Brust bis kurz über die Kiste, dann hochdrücken.",t:"Die Kiste muss voll sein und an der Wand stehen. Eine andere feste Erhöhung um 30 cm geht auch."},
 {i:"🐢",n:"Langsam ablassen",v:"lne",z:[3,4,5,6],o:"Boden",so:"Starte oben im Liegestütz auf den Füßen. Zähl bis 4, während du langsam runtergehst. Unten die Knie ablegen und auf den Knien wieder hochdrücken.",t:"Das langsame Runter macht dich am schnellsten stark. Lieber wenige und sauber."},
 {i:"🏆",n:"Erster Liegestütz",v:"pu",z:[1,1,2,3],o:"Boden",so:"Ein ganzer Liegestütz: Körper gerade, Brust bis kurz über den Boden, wieder ganz hoch.",t:"Mach zwischen den Versuchen ruhig 1 bis 2 Minuten Pause. Klappt er noch nicht, lass dich langsam ab wie in Stufe 5."}];
const MO=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function zl(){state.ch=state.ch||{};let z=state.ch.zl;if(!z||typeof z!=="object")z=ls("zl",null)||{};state.ch.zl=z;return z}
// ---------- Speichern: gleich aufs Handy, dann zum Server. Ohne Netz bleibt es vorgemerkt ----------
const pend=()=>{const p=ls("lwp",null);return p&&p.n===state.name?p.d:{}},setPend=d=>lsSet("lwp",{n:state.name,d});
function put(m,d,v){const z=zl();z[m]=z[m]||{};z[m][d]=v;const p=pend();p[m+":"+d]=v;setPend(p);lsSet("zl",z);lsSet("state",state);later()}
let tm=null,busy=false;
function later(){clearTimeout(tm);tm=setTimeout(sync,1200)}
async function sync(){if(busy)return later();const p=Object.assign({},pend()),ks=Object.keys(p);if(!ks.length||!API_URL||!token)return;
  const z=zl(),out={};ks.forEach(k=>{const m=k.split(":")[0];out[m]=z[m]||{}});busy=true;
  try{const r=await api("save",{token,data:{ch:{zl:out}}});if(r&&r.ok){const now=pend();ks.forEach(k=>{if(now[k]===p[k])delete now[k]});setPend(now)}}catch(e){}
  busy=false}
window.addEventListener("online",sync);
if(typeof applyServer==="function"){const _a=applyServer;applyServer=function(){_a.apply(this,arguments);
  const p=pend(),z=zl(),ks=Object.keys(p);ks.forEach(k=>{const [m,d]=k.split(":");z[m]=z[m]||{};z[m][d]=p[k]});
  if(ks.length){lsSet("zl",z);lsSet("state",state);later()}card()}}
// ---------- Stand aus den Daten berechnen ----------
const ziel=(s,u)=>ST[s-1].z[Math.min(3,Math.floor(u/3))];
const mon=d=>+d.slice(0,4)*12+ +d.slice(5,7);
function stand(z){z=z||{};const T=z.lwt||{},S=z.lws||{},nur=+(z.lwk||{})["2027-01-01"]===3,r={s:1,u:0,n:0,start:null,fertig:!!Object.keys(z.lwe||{}).length,letzt:null};let seit=null;
  const monat=d=>{while(seit&&mon(d)>mon(seit)&&r.s<6&&(nur||r.u>=6)){const m=mon(seit);r.s++;r.u=0;seit=Math.floor(m/12)+"-"+String(m%12+1).padStart(2,"0")+"-01"}};
  [...new Set([...Object.keys(T),...Object.keys(S)])].sort().forEach(d=>{r.start=r.start||d;seit=seit||d;monat(d);
    const t=+T[d]||0,j=+S[d]||0,ts=Math.floor(t/100),setz=x=>{if(x>=1&&x<=6&&x!==r.s){r.s=x;r.u=0;seit=d}};
    if(j&&ts===j&&r.s!==j)setz(j);
    if(t){setz(ts);r.n++;r.letzt=d;if(t%100>=SAETZE*ziel(r.s,r.u)){r.u++;if(r.s===6)r.fertig=true;
      if(r.u>=PRO){if(r.s<6){r.s++;r.u=0;seit=d}else r.u=PRO-1}}}
    if(j)setz(j)});
  monat(todayK());return r}
const mAb=(r,i)=>i+1<r.s?"✅ geschafft":MO[(+todayK().slice(5,7)-1+i+1-r.s)%12]; // aktuelle Stufe = dieser Monat, jede weitere einen Monat später
const plankS=(s,u)=>Math.min(45,10+5*s+5*Math.floor(u/3));
function gruppe(){const l=(typeof people==="function"?people():[]).map(u=>{const z=(u.me?zl():(u.ch&&u.ch.zl))||{};if(!Object.keys(z.lwt||{}).length)return null;const r=stand(z);return{n:u.name,me:u.me,r}}).filter(Boolean).sort((a,b)=>b.r.fertig-a.r.fertig||b.r.s-a.r.s||b.r.u-a.r.u);
  if(!l.length)return"";
  return'<div style="margin-top:10px">'+l.slice(0,20).map(u=>'<div class="tst"'+(u.me?' style="color:var(--acc)"':'')+'><span>'+E(u.n)+'</span><b>'+(u.r.fertig?"🏆 geschafft":ST[u.r.s-1].i+" "+ST[u.r.s-1].n+" · "+u.r.u+"/"+PRO)+'</b></div>').join("")+'</div>'}
// ---------- Karte im Reiter Challenges ----------
function card(){const tab=$("tab-chal");if(!tab)return;let el=$("lwBox");
  if(!el){el=document.createElement("div");el.id="lwBox";el.className="card";const v=$("lgBox")||$("chalBox");v.after(el)}
  const kn=kann();el.style.display=kn===1?"none":"";if(kn===1){el.innerHTML="";return}
  if(kn===3){el.innerHTML='<div data-auf style="cursor:pointer"><b>🌱 Dein Weg zum ersten Liegestütz</b><br><span class="note">Mitmachen und Fortschritt sehen ›</span></div>';el.querySelector("[data-auf]").onclick=()=>{setKann(2);toast("🌱 Du bist dabei");card()};return}
  const t=todayK(),z=zl(),r=stand(z),s=ST[r.s-1],heute=!!(z.lwt||{})[t],neu=!r.n,g=ziel(r.s,r.u),gest=r.letzt===addDays(t,-1);
  let h='<h3>🌱 Dein Weg zum ersten Liegestütz</h3>';
  if(neu)h+='<p style="margin:0 0 10px">Du schaffst noch keinen sauberen Liegestütz? Hier lernst du ihn Stufe für Stufe. 3× pro Woche, rund 5 Minuten.</p>';
  if(r.fertig)h+='<p style="margin:0 0 10px">🏆 <b>Erster Liegestütz geschafft!</b> Mach gern weiter oder wechsle in die Liegestütz-Challenge.</p>';
  h+='<button class="wbtn today" data-go'+(heute?' disabled style="opacity:.75"':'')+'><b>'+(heute?"✅ Heute geschafft":neu?"▶ Los geht's an der Wand":"▶ Training "+(r.u+1)+" von "+PRO)+'</b><span>'+(heute?"Jetzt Pause. Weiter geht es frühestens morgen, besser übermorgen.":s.i+" "+s.n+" · "+SAETZE+" × "+g+(gest?" · gestern trainiert, ein Tag Pause tut gut":""))+'</span></button>';
  h+='<div style="display:flex;gap:4px;margin:12px 0 4px">'+ST.map((x,i)=>{const a=i+1<r.s||(r.fertig&&i===5),n=i+1===r.s&&!r.fertig;return'<div style="flex:1;text-align:center;font-size:20px;padding:6px 0;border-radius:9px;background:'+(n?"rgba(61,220,132,.18)":"rgba(255,255,255,.05)")+';opacity:'+(a||n?1:.45)+'">'+(a?"✅":x.i)+'</div>'}).join("")+'</div>'
   +'<div class="bar" style="height:8px;border-radius:5px;background:#333;overflow:hidden"><div style="height:100%;width:'+Math.round(r.u/PRO*100)+'%;background:var(--acc)"></div></div>'
   +'<p class="note" style="margin:6px 0 0">Stufe <b>'+r.s+' von 6: '+s.n+'</b> · '+r.u+' von '+PRO+' Trainings bis '+(r.s<6?ST[r.s].i+" "+ST[r.s].n:"zum Ziel")+'</p>'
   +'<div style="display:flex;gap:8px;margin-top:10px"><button class="chip" data-plan style="flex:1;margin:0;padding:11px">📋 Mein Plan</button><button class="chip" data-stufe style="flex:1;margin:0;padding:11px">↕ Zu leicht / schwer?</button></div>'
   +(kn?'':'<p class="note" style="margin:10px 0 0"><a href="#" data-kann style="color:var(--acc)">Ich kann schon Liegestütze</a></p>')+gruppe();
  el.innerHTML=h;
  const q=x=>el.querySelector(x);q("[data-go]").onclick=()=>{if(!heute)train()};q("[data-plan]").onclick=plan;q("[data-stufe]").onclick=stufe;const k=q("[data-kann]");if(k)k.onclick=e=>{e.preventDefault();setKann(1);toast("💪 Alles klar. Ändern kannst du das unter „Mehr“.");card();mehr()}}
function plan(){const r=stand(zl());
  ask('<b>📋 Dein Plan</b><div style="text-align:left;margin-top:8px;font-size:15px;line-height:1.4;max-height:46vh;overflow:auto">'+ST.map((x,i)=>'<div style="padding:7px 0;border-top:1px solid rgba(255,255,255,.09);'+(i+1===r.s?"color:var(--acc)":"")+'"><b>'+mAb(r,i)+': '+x.i+' '+x.n+'</b><br><small>'+x.o+' · '+SAETZE+' × '+x.z[0]+(x.z[3]!==x.z[0]?' bis '+SAETZE+' × '+x.z[3]:'')+'</small></div>').join("")+'</div><p class="note" style="text-align:left;margin:8px 0 0">3 Trainings pro Woche, am besten Mo, Mi, Fr. Liegestütze aus dem Workout zählen mit. Im neuen Monat kommt die nächste Stufe, wenn du mindestens 6 Trainings geschafft hast, nach 12 auch früher. Sonst bleibst du einfach noch etwas auf deiner Stufe. Bei Schmerzen in Schulter oder Handgelenk aufhören. Nach einer Geburt erst die Rückbildung abschließen.</p>',()=>{},null,"Alles klar","Schließen")}
function stufe(){const r=stand(zl()),t=todayK(),a=ST[r.s],b=ST[r.s-2];
  const geh=x=>{put("lws",t,x);toast(ST[x-1].i+" Neue Stufe: "+ST[x-1].n);card()};
  const runter=()=>{if(b)ask('Eine Stufe zurück zu <b>'+b.i+' '+b.n+'</b>?<br><small>Das ist kein Rückschritt: Sauber auf der leichteren Stufe bringt mehr als gequält auf der schweren.</small>',()=>geh(r.s-1),null,"Ja, zurück","Abbrechen")};
  if(a)ask('<b>Zu leicht?</b><br>Probier es aus: Schaffst du <b>'+a.z[1]+' saubere am Stück</b> auf der nächsten Stufe <b>'+a.i+' '+a.n+'</b>? Dann steig um.'+(b?'<br><br><b>Zu schwer?</b> Dann geh eine Stufe zurück.':''),()=>geh(r.s+1),b?runter:null,"Ja, umsteigen",b?"Zu schwer":"Abbrechen");
  else runter()}
// ---------- Training im Vollbild: 3 Sätze mit Pause, danach Plank ----------
function train(){const r=stand(zl()),s=ST[r.s-1],g=ziel(r.s,r.u),pl=plankS(r.s,r.u),tag=todayK();let satz=1,sum=0,iv=null,wl=null,zu=false;
  try{unlockAudio()}catch(e){}
  const el=document.createElement("div");el.id="lwRun";
  el.style.cssText="position:fixed;inset:0;z-index:40;background:var(--bg,#111418);overflow:auto;padding:max(16px,env(safe-area-inset-top)) 16px 24px;text-align:center;user-select:none;-webkit-user-select:none;touch-action:manipulation";
  document.body.appendChild(el);const ov=document.body.style.overflow;document.body.style.overflow="hidden";
  try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(x=>{if(zu)x.release();else wl=x}).catch(()=>{})}catch(e){}
  const bild=v=>'<video id="lwV" src="vid/n_'+v+'.mp4?v=6" poster="vid/n_'+v+'.jpg?v=6" muted loop autoplay playsinline style="display:block;width:100%;aspect-ratio:4/3;border-radius:14px;background:#1a1d24"></video>';
  el.innerHTML='<div style="max-width:420px;margin:0 auto"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b>'+s.i+' '+s.n+' · Training '+(r.u+1)+'/'+PRO+'</b><button class="chip" data-x>✕ Schließen</button></div><div id="lwB"></div><div id="lwT"></div></div>';
  const B=el.querySelector("#lwB"),T=el.querySelector("#lwT");B.innerHTML=bild(s.v);
  const weg=()=>{if(zu)return;zu=true;clearInterval(iv);el.remove();document.body.style.overflow=ov;try{wl&&wl.release()}catch(e){}card()};
  el.querySelector("[data-x]").onclick=()=>{if(satz===1&&!sum)weg();else{el.style.zIndex=19;ask("Training wirklich abbrechen? Es zählt dann nicht.",weg,()=>{el.style.zIndex=40},"Abbrechen","Weitermachen")}};
  const gross=(a,b)=>'<div style="font-size:72px;font-weight:800;line-height:1.05;margin-top:12px;color:var(--acc)" id="lwN">'+a+'</div><div style="font-size:19px;margin-bottom:12px">'+b+'</div>';
  function zeigSatz(){T.innerHTML='<div class="note" style="margin-top:10px">Satz '+satz+' von '+SAETZE+'</div>'+gross(g,g===1?"sauberer Liegestütz":"saubere, langsam")
     +'<button class="rrb" data-ok>✅ Satz geschafft</button><button class="chip" data-we style="width:100%;margin:10px 0 0;padding:12px">Weniger geschafft</button>'
     +'<div style="text-align:left;font-size:15px;line-height:1.5;margin-top:14px">'+s.so+'</div><div class="banner info" style="margin-top:10px;text-align:left">💡 '+s.t+'</div>';
    T.querySelector("[data-ok]").onclick=()=>fertig(g);
    T.querySelector("[data-we]").onclick=()=>{let n=Math.max(0,g-1);const z=()=>{T.innerHTML='<div class="note" style="margin-top:10px">Satz '+satz+' · Wie viele waren es?</div><div class="cnt" style="margin-top:12px"><button data-m>−</button><b id="lwN" style="font-size:64px;min-width:110px;display:inline-block">'+n+'</b><button data-p>+</button></div><button class="rrb" data-s>Weiter</button>';
      T.querySelector("[data-m]").onclick=()=>{n=Math.max(0,n-1);z()};T.querySelector("[data-p]").onclick=()=>{n=Math.min(30,n+1);z()};T.querySelector("[data-s]").onclick=()=>fertig(n)};z()}}
  function fertig(n){sum+=n;if(satz<SAETZE){satz++;uhr(PAUSE,"Pause. Gleich Satz "+satz,zeigSatz,"Pause überspringen")}else plank()}
  function uhr(sec,txt,dann,lbl){const end=Date.now()+sec*1000;T.innerHTML=gross(sec,txt)+'<button class="chip" data-sk style="width:100%;margin:0;padding:12px">'+lbl+'</button>';let alt=sec;
    const aus=()=>{clearInterval(iv);dann()};T.querySelector("[data-sk]").onclick=aus;
    clearInterval(iv);iv=setInterval(()=>{const x=Math.max(0,Math.ceil((end-Date.now())/1000));if(x!==alt){alt=x;const N=T.querySelector("#lwN");if(N)N.textContent=x;if(x<=3&&x>0)beep(700,.12)}if(!x){beep(1200,.3);aus()}},200)}
  function plank(){B.innerHTML=bild("plank");
    T.innerHTML=gross(pl+" s","Zum Schluss: Plank halten")+'<button class="rrb" data-ok>▶ Plank starten</button><button class="chip" data-we style="width:100%;margin:10px 0 0;padding:12px">Heute ohne Plank</button><p class="note" style="margin-top:12px">Macht den Bauch fest, damit der Körper beim Liegestütz gerade bleibt. Gerne auch auf den Knien.</p>';
    T.querySelector("[data-ok]").onclick=()=>uhr(5,"Geh in Position",()=>uhr(pl,"Halten!",ende,"Früher aufhören"),"Sofort los");T.querySelector("[data-we]").onclick=ende}
  function ende(){clearInterval(iv);const voll=sum>=SAETZE*g,vor=stand(zl());
    if(sum)put("lwt",tag,r.s*100+Math.min(99,sum));
    const n=stand(zl()),auf=n.s>vor.s,erst=n.fertig&&!vor.fertig;if(erst)put("lwe",tag,1);
    B.innerHTML="";T.innerHTML='<div style="font-size:72px;margin-top:30px">'+(erst?"🏆":auf?ST[n.s-1].i:voll?"💪":sum?"👍":"🙂")+'</div><h2 style="margin:10px 0 6px">'+(erst?"Dein erster Liegestütz!":auf?"Stufe geschafft!":voll?"Training geschafft!":sum?"Gut gemacht!":"Heute nicht?")+'</h2><p style="font-size:16px;line-height:1.5">'
      +(erst?"Den hast du dir erarbeitet. Erzähl es den anderen!":auf?"Weiter geht es mit <b>"+ST[n.s-1].i+" "+ST[n.s-1].n+"</b>.":voll?sum+" saubere Wiederholungen. Das war Training "+n.u+" von "+PRO+".":sum?sum+" von "+SAETZE*g+" geschafft. Das gleiche Ziel wartet beim nächsten Mal, so wirst du stark.":"Kein Problem, versuch es morgen noch mal. Geht es gar nicht, nimm eine Stufe leichter.")
      +'</p><p class="note">Jetzt mindestens einen Tag Pause. In der Pause wächst die Kraft.</p><button class="rrb" data-ok>Fertig</button>';
    el.querySelector("[data-x]").onclick=weg;T.querySelector("[data-ok]").onclick=weg;
    if(voll)try{navigator.vibrate&&navigator.vibrate([150,80,150])}catch(e){}
    try{renderMenu()}catch(e){}}
  zeigSatz()}
if(typeof renderMenu==="function"){const _r=renderMenu;renderMenu=function(){const x=_r.apply(this,arguments);try{card();mehr()}catch(e){console.error(e)}return x}}
if(typeof renderRank==="function"){const _k=renderRank;renderRank=function(){const x=_k.apply(this,arguments);try{card()}catch(e){console.error(e)}return x}}
// ---------- Verbindung zum Workout ----------
const KD="2027-01-01",kann=()=>+((zl().lwk||{})[KD])||0,setKann=v=>put("lwk",KD,v);
const PU=/^(ubpu|lsr|lsf1|lsf2|lsf3|lsk|lsw|lsd|xhu|xdp|xip|xep|x_pu|x_puk)$/,LW=/^lw[1-6]$/;
const WN=["Liegestütze an der Wand","Liegestütze am Tresen","Liegestütze am Stuhl","Liegestütze an der Kiste","Liegestütz langsam ablassen","Liegestütze"];
ST.forEach((x,i)=>{const k="lw"+(i+1);EX[k]={n:WN[i],c:x.so,hold:false,lib:1};SKMAP[k]="puk";TXT["n_"+k]=WN[i]+".";TXT["c_"+k]=x.so});
const hatPu=w=>!!(w&&w.l&&w.l.some(k=>PU.test(k)));
function tausch(w){if(kann()<2||!hatPu(w))return w;const k="lw"+stand(zl()).s;return Object.assign({},w,{l:w.l.map(x=>PU.test(x)?k:x)})}
function frageKann(dann){ask("💪 <b>Kannst du Liegestütze?</b><br>Gemeint sind ein paar saubere, auf den Füßen und nicht auf den Knien.<br><small>Bei „Noch nicht“ bekommst du im Training passende Übungen, mit denen du es lernst.</small>",
  ()=>{setKann(1);const P=window.PU27,fertig=()=>{mehr();dann()};if(!P||P.dabei(todayK())||!P.laeuft(todayK()))return fertig();
    ask("💪 <b>Machst du bei der Liegestütz-Challenge mit?</b><br>Jeden Tag ein Liegestütz mehr, heute "+P.soll(todayK())+". Liegestütze aus dem Workout zählen automatisch mit.",()=>{P.mit();toast("💪 Du bist dabei");fertig()},fertig,"Ja, mitmachen","Nein")},
  ()=>{const t=todayK(),los=v=>{setKann(v);if(!Object.keys(zl().lws||{}).length&&!Object.keys(zl().lwt||{}).length)put("lws",t,1);mehr();dann()};
    ask("🌱 <b>Kein Problem, wir fangen an der Wand an!</b><br>Machst du bei „Dein Weg zum ersten Liegestütz“ mit? 3× pro Woche, jeden Monat eine Stufe tiefer. Liegestütze aus dem Workout zählen automatisch mit.",()=>los(2),()=>los(3),"Ja, mitmachen","Nein, nur im Workout")},"Ja","Noch nicht")}
// Schalter unter „Mehr“
function mehr(){const t=$("bPz");if(!t)return;let b=$("bKann");if(!b){b=document.createElement("button");b.className="wbtn";b.id="bKann";b.style.cssText="text-align:center;padding:12px";t.before(b);b.onclick=()=>frageKann(()=>{card();toast("Gespeichert 👍")})}
  const k=kann();b.innerHTML='<b style="font-size:16px;margin:0">💪 Liegestütze im Workout</b><span>'+(k===1?"normale Liegestütze":k?"leichtere Übungen auf deiner Stufe: "+ST[stand(zl()).s-1].n:"noch nicht festgelegt")+' · tippen zum Ändern</span>'}
// erst fragen (ab Start der Januar-Challenge, nur wenn Liegestütze vorkommen), dann mit den passenden Übungen starten
const vor=(w,los)=>{if(todayK()>=J_START&&!kann()&&hatPu(w))frageKann(()=>los(tausch(w)));else los(tausch(w))};
if(typeof janKlStart==="function"){const a=janKlStart;janKlStart=function(w){vor(w,x=>a(x))}}
if(typeof janFokStart==="function"){const a=janFokStart;janFokStart=function(w){vor(w,x=>a(x))}}
if(typeof xwStart==="function"){const a=xwStart;xwStart=function(w,go,sun){if(go)return a(w,go,sun);if(w.id==="ls6")return a(w,go,sun);vor(w,x=>a(x,go,sun))}}
// ---------- Zählen: direkt in der Pause nach jeder Runde, sonst am Ende ----------
const zaehlt=ex=>LW.test(ex)?kann()===2:PU.test(ex)&&kann()===1&&!!window.PU27&&PU27.dabei(runDay());
// nach gezählten Liegestützen mindestens 20 s Pause, damit Zeit zum Eintragen bleibt
if(typeof xwSteps==="function"){const a=xwSteps;xwSteps=function(w){const l=a(w);return w.reps?l:l.map(x=>x[2]>0&&zaehlt(x[0])?[x[0],x[1],Math.max(20,x[2])]:x)}}
const runZ=()=>{const r=ls("lwR",null);return r&&r.t===RUN_T?r.a:{}};
function pauseFeld(){let p=$("lwP");const st=steps[idx],v=idx>0?steps[idx-1]:null;
  if(!running||curW==="C"||!st||st.type!=="rest"||!v||v.type!=="work"||!zaehlt(v.ex)||(W[curW]&&W[curW].reps)){if(p)p.remove();return}
  if(!p){p=document.createElement("div");p.id="lwP";$("runSk").before(p)}
  const lw=LW.test(v.ex),R=stand(zl()),i=idx-1,da=runZ()[i];let n=da!==undefined?da:lw?ziel(R.s,R.u):+ls("lwN",0)||10;
  const mal=ok=>{p.style.cssText="margin:8px auto 10px;max-width:340px;padding:12px;border-radius:14px;background:rgba(61,220,132,.12);border:1px solid rgba(61,220,132,.35)";
    if(ok){p.innerHTML='<b style="font-size:17px">✅ '+n+' eingetragen</b> <a href="#" data-a style="color:var(--acc);margin-left:8px">ändern</a>';p.querySelector("[data-a]").onclick=e=>{e.preventDefault();mal(false)};return}
    p.innerHTML='<b style="font-size:17px">Wie viele hast du geschafft?</b><div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-top:8px"><button data-d="-1" class="chip" style="font-size:24px;width:52px;height:52px;padding:0;margin:0">−</button><b data-n style="font-size:38px;min-width:58px;color:var(--acc)">'+n+'</b><button data-d="1" class="chip" style="font-size:24px;width:52px;height:52px;padding:0;margin:0">+</button><button data-ok style="height:52px;padding:0 18px;border:0;border-radius:14px;background:var(--acc);color:#06210f;font-size:17px;font-weight:700;cursor:pointer">✓ OK</button></div>';
    p.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{n=Math.max(0,Math.min(99,n+ +b.dataset.d));p.querySelector("[data-n]").textContent=n});
    p.querySelector("[data-ok]").onclick=()=>{const a=Object.assign({},runZ());a[i]=n;lsSet("lwR",{t:RUN_T,a});if(!lw)lsSet("lwN",n);mal(true)}};
  mal(da!==undefined)}
if(typeof enter==="function"){const a=enter;enter=function(){const x=a.apply(this,arguments);try{pauseFeld()}catch(e){console.error(e)}return x}}
function buche(lw,s,n,tag){if(!n)return;
  if(lw){const v0=stand(zl()),alt=+((zl().lwt||{})[tag])||0;put("lwt",tag,s*100+Math.min(99,(Math.floor(alt/100)===s?alt%100:0)+n));
    const v1=stand(zl()),neu=v1.fertig&&!v0.fertig;if(neu)put("lwe",tag,1);toast(neu?"🏆 Dein erster Liegestütz!":v1.s>v0.s?ST[v1.s-1].i+" Stufe geschafft! Weiter mit "+ST[v1.s-1].n:v1.u>v0.u?"🌱 "+n+" zählen: Training "+v1.u+" von "+PRO:"🌱 "+n+" eingetragen. Gleiches Ziel beim nächsten Mal")}
  else{PU27.add(tag,n);toast("💪 +"+n+" für die Liegestütz-Challenge")}try{renderMenu()}catch(e){}}
function frageZahl(st,tag,E0){const I=st.map((x,i)=>x.type==="work"&&zaehlt(x.ex)?i:-1).filter(i=>i>=0);if(!I.length)return false;
  const lw=LW.test(st[I[0]].ex),s=lw?+st[I[0]].ex.slice(2):0,r=stand(zl()),sz=I.length,da=I.filter(i=>E0[i]!==undefined),sum=da.reduce((a,i)=>a+E0[i],0);
  if(da.length===sz){buche(lw,s,sum,tag);return true}
  let n=sum+(sz-da.length)*(lw?ziel(r.s,r.u):+ls("lwN",0)||10);
  const el=document.createElement("div");el.id="lwQ";el.style.cssText="position:fixed;inset:0;z-index:21;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;padding:16px";document.body.appendChild(el);
  el.innerHTML='<div class="card" role="dialog" aria-modal="true" style="max-width:360px;width:100%;margin:0;text-align:center"><b style="font-size:19px">'+(lw?ST[s-1].i+" ":"💪 ")+'Wie viele '+(lw?WN[s-1]:"Liegestütze")+' hast du geschafft?</b><p class="note" style="margin:6px 0 0">Alle '+sz+' Runden zusammen. Zählt für '+(lw?"„Dein Weg zum ersten Liegestütz“":"deine Liegestütz-Challenge")+'.</p>'
      +'<div style="display:flex;align-items:center;justify-content:center;gap:18px;margin:16px 0 10px"><button class="chip" data-d="-1" style="font-size:26px;width:56px;height:56px;padding:0;margin:0">−</button><b id="lwQn" style="font-size:56px;min-width:96px;color:var(--acc)">'+n+'</b><button class="chip" data-d="1" style="font-size:26px;width:56px;height:56px;padding:0;margin:0">+</button></div>'
      +'<div style="display:flex;gap:8px;margin-bottom:14px"><button class="chip" data-d="-10" style="flex:1;margin:0;padding:10px">−10</button><button class="chip" data-d="5" style="flex:1;margin:0;padding:10px">+5</button><button class="chip" data-d="10" style="flex:1;margin:0;padding:10px">+10</button></div><button class="rrb" data-ok>Eintragen</button><button class="chip" data-no style="width:100%;margin:10px 0 0;padding:11px">Überspringen</button></div>';
  el.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{n=Math.max(0,Math.min(lw?99:300,n+ +b.dataset.d));el.querySelector("#lwQn").textContent=n});
  el.querySelector("[data-ok]").onclick=()=>{el.remove();buche(lw,s,n,tag)};
  // „Überspringen“ verwirft nur, was noch fehlt: schon in den Pausen Eingetragenes zählt trotzdem
  el.querySelector("[data-no]").onclick=()=>{el.remove();buche(lw,s,sum,tag)};return true}
if(typeof finish==="function"){const _f=finish;finish=function(){const st=(steps||[]).slice(),w=curW,tag=runDay(),E0=runZ(),x=_f.apply(this,arguments);{const p=$("lwP");if(p)p.remove()}
  setTimeout(()=>{try{if(w!=="C"&&!(W[w]&&W[w].reps)&&frageZahl(st,tag,E0))return;
    // Workout ohne Liegestütze: wer auf dem Weg ist, kann die 5 Minuten direkt anhängen
    const z=zl(),t=todayK(),d=$("doneTxt");if((w==="J"||w==="F")&&kann()===2&&d&&!(z.lwt||{})[t]&&!(z.lwt||{})[addDays(t,-1)]){const a=document.createElement("div");a.innerHTML='<button class="chip" style="margin:12px 0 0;padding:12px 16px">🌱 Noch 5 Min: Dein Weg zum ersten Liegestütz</button>';a.firstChild.onclick=()=>{$("bBack").click();train()};d.append(a)}}catch(e){console.error(e)}},900);return x}}
window.LWEG={stand,ziel,ST,PRO,SAETZE,kann,tausch};
try{card();mehr()}catch(e){console.error(e)}
setTimeout(sync,4500);
})();
