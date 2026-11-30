// CYF Tageszähler (30.11.2026) – Wiederholungen über den Tag sammeln, z. B. 100 Liegestütze in mehreren Sätzen.
// Keine Punkte. Rekord = am Stück (Tab „Bis zum Limit“), Zähler = alles, was du am Tag gemacht hast.
// Gespeichert in state.ch.zl = {übung:{"JJJJ-MM-TT":Anzahl}}. Rekordversuche zählen automatisch mit.
(function(){
const ZE=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const EX=()=>LIB.filter(x=>x.m==="r"&&!x.u);
const EXK=id=>EX().find(x=>x.id===id);
const fmt=n=>Math.round(n||0).toLocaleString("de-DE");
const dd=k=>k.split("-").reverse().slice(0,2).join(".")+".";
function zl(){state.ch=state.ch||{};let z=state.ch.zl;if(!z||typeof z!=="object")z=ls("zl",null)||{};state.ch.zl=z;return z}
function store(){lsSet("zl",zl());if(typeof save==="function")save()}
function add(id,day,n){n=Math.round(n);if(!EXK(id)||!n)return 0;const z=zl(),e=z[id]=z[id]||{};e[day]=Math.max(0,Math.min(5000,(e[day]||0)+n));if(!e[day])delete e[day];store();return e[day]||0}
function setDay(id,day,n){const z=zl(),e=z[id]=z[id]||{};n=Math.max(0,Math.min(5000,Math.round(n)||0));if(n)e[day]=n;else delete e[day];store()}
function sum(e,a,b){let s=0;Object.keys(e||{}).forEach(k=>{if(k>=a&&k<=b)s+=+e[k]||0});return s}
function best(e){let v=0,d="";Object.keys(e||{}).forEach(k=>{if((+e[k]||0)>v){v=+e[k];d=k}});return {v,d}}
let sel="pu",last=null;
// Monat: im Dezember 2026 ist das die Challenge
function html(){const z=zl(),x=EXK(sel)||EXK("pu"),e=z[x.id]||{},t=todayK(),mk=t.slice(0,7),wk=weekKey(t);
  const used=Object.keys(z).filter(k=>EXK(k)&&Object.keys(z[k]).length&&k!==x.id);
  const today=e[t]||0,wsum=sum(e,wk,t),msum=sum(e,mk+"-01",mk+"-31"),b=best(e),dIn=+t.slice(8),avg=msum?Math.round(msum/dIn):0;
  let h='<p class="note" style="margin:0 0 10px"><b>Rekord</b> = am Stück (Tab „🔥 Bis zum Limit“). <b>Zähler</b> = alles über den Tag – z. B. 100 Liegestütze in mehreren Sätzen. Nach jedem Satz kurz eintragen. Keine Punkte. Rekordversuche zählen automatisch mit.</p>'
   +'<div class="rkt">'+[x.id].concat(used).concat(["pu","sq","situp","burpee"].filter(k=>k!==x.id&&!used.includes(k))).slice(0,6).map(k=>'<button class="chip'+(k===x.id?" on":"")+'" data-z="'+k+'">'+ZE(EXK(k).n)+'</button>').join("")
   +'<select class="txt" id="zlSel" style="width:auto;display:inline-block;margin:4px 0;padding:6px"><option value="">Andere Übung …</option>'+EX().map(k=>'<option value="'+k.id+'">'+ZE(k.n)+'</option>').join("")+'</select></div>';
  h+='<div class="card" style="margin:0 0 12px;text-align:center"><h3 style="margin:0">'+ZE(x.n)+' heute</h3><div style="font-size:54px;font-weight:800;color:var(--acc);line-height:1.1" id="zlNow">'+fmt(today)+'</div>'
   +'<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0">'+[5,10,15,20,25,50].map(n=>'<button class="chip" data-p="'+n+'" style="font-size:17px;padding:10px 14px">+'+n+'</button>').join("")+'</div>'
   +'<div style="display:flex;gap:6px"><input class="txt" id="zlN" inputmode="numeric" maxlength="4" placeholder="Anzahl, z. B. 32" style="flex:1"><button class="wbtn" id="zlGo" style="margin:0;width:auto;padding:10px 16px"><b style="margin:0">+ Eintragen</b></button></div>'
   +(last&&last.id===x.id?'<p class="note" style="margin:8px 0 0"><a href="#" id="zlU" style="color:var(--acc)">↶ Letzte Eingabe (+'+last.n+') zurücknehmen</a></p>':'')
   +'<p class="note" style="margin:8px 0 0"><a href="#" id="zlY" style="color:var(--acc)">Für gestern nachtragen</a></p></div>';
  h+='<div class="card" style="margin:0 0 12px"><h3>📊 Deine Zahlen</h3>'
   +'<div class="tst"><span>Diese Woche</span><b>'+fmt(wsum)+'</b></div>'
   +'<div class="tst"><span>'+(mk==="2026-12"?"Dezember gesamt":"Dieser Monat")+'</span><b>'+fmt(msum)+'</b></div>'
   +'<div class="tst"><span>Schnitt pro Tag (Monat)</span><b>'+fmt(avg)+'</b></div>'
   +'<div class="tst"><span>Bester Tag'+(b.d?'<br><small>'+dd(b.d)+'</small>':'')+'</span><b>'+(b.v?fmt(b.v):"–")+'</b></div>'
   +'<div class="tst"><span>Gesamt</span><b>'+fmt(sum(e,"2000-01-01","2999-12-31"))+'</b></div></div>';
  // Gruppe
  const ppl=people().map(u=>({n:u.name,me:u.me,v:sum(((u.ch&&u.ch.zl)||{})[x.id],mk+"-01",mk+"-31")})).filter(u=>u.v>0).sort((a,b)=>b.v-a.v);
  if(ppl.length){const all=ppl.reduce((a,u)=>a+u.v,0);
    h+='<div class="card" style="margin:0 0 12px"><h3>👥 Gruppe '+(mk==="2026-12"?"im Dezember":"diesen Monat")+'</h3><p class="note" style="margin:0 0 6px">Zusammen: <b>'+fmt(all)+' '+ZE(x.n)+'</b></p>'
     +ppl.slice(0,10).map((u,i)=>'<div class="tst"><span>'+(["🥇","🥈","🥉"][i]||(i+1)+".")+" "+ZE(u.n)+(u.me?" (du)":"")+'</span><b>'+fmt(u.v)+'</b></div>').join("")+'</div>'}
  const days=Object.keys(e).sort().reverse().slice(0,14);
  h+='<div class="card" style="margin:0"><h3>📋 Letzte Tage</h3>'+(days.length?days.map(k=>'<div class="tst"><span>'+dd(k)+'</span><b>'+fmt(e[k])+' <a href="#" data-e="'+k+'" style="font-size:13px;color:var(--acc)">ändern</a></b></div>').join(""):'<p class="note" style="margin:0">Noch nichts eingetragen.</p>')+'</div>';
  return h}
function go(day,n){const x=EXK(sel);if(!x)return;if(!(n>0))return toast("Bitte eine Anzahl eingeben");if(n>1000)return toast("Mehr als 1000 auf einmal? Bitte prüfen.");
  const tot=add(x.id,day,n);last={id:x.id,day,n};draw();toast("✅ +"+n+" "+x.n+(day===todayK()?" · heute "+fmt(tot):" · "+dd(day)))}
function bind(box){box.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{sel=b.dataset.z;last=null;draw()});
  const s=box.querySelector("#zlSel");if(s)s.onchange=()=>{if(s.value){sel=s.value;last=null;draw()}};
  box.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>go(todayK(),+b.dataset.p));
  const g=box.querySelector("#zlGo");if(g)g.onclick=()=>go(todayK(),parseInt($("zlN").value,10));
  const u=box.querySelector("#zlU");if(u)u.onclick=ev=>{ev.preventDefault();if(last){add(last.id,last.day,-last.n);last=null;draw();toast("↶ Zurückgenommen")}};
  const y=box.querySelector("#zlY");if(y)y.onclick=ev=>{ev.preventDefault();edit(addDays(todayK(),-1),true)};
  box.querySelectorAll("[data-e]").forEach(a=>a.onclick=ev=>{ev.preventDefault();edit(a.dataset.e,false)})}
function edit(day,plus){const x=EXK(sel),cur=(zl()[x.id]||{})[day]||0;
  ask('<b>'+ZE(x.n)+' am '+dd(day)+'</b><br>'+(plus?'Wie viele kommen dazu? (bisher '+fmt(cur)+')':'Gesamtzahl für den Tag (0 = löschen):')+'<input class="txt" id="zlE" inputmode="numeric" maxlength="4" value="'+(plus?"":cur)+'" style="margin-top:8px">',
    ()=>{const v=parseInt(($("zlE")||{}).value,10)||0;if(plus){if(v>0)add(x.id,day,v)}else setDay(x.id,day,v);draw()},null,"Speichern","Abbrechen")}
function draw(){const box=$("rekBody");if(!box)return;box.innerHTML=html();bind(box)}
// Tab „🔢 Zähler“ im Bereich Rekorde
if(typeof rekRender==="function"){const _r=rekRender;rekRender=function(){_r.apply(this,arguments);const tb=$("rekTabs");if(!tb)return;
  if(!tb.querySelector('[data-t="z"]')){tb.insertAdjacentHTML("afterbegin",'<button class="chip'+(rekTab==="z"?" on":"")+'" data-t="z">🔢 Zähler</button>');tb.querySelector('[data-t="z"]').onclick=()=>{rekTab="z";rekRender()}}
  if(rekTab==="z")draw()}}
// Rekordversuche (Wiederholungen) zählen automatisch im Tageszähler mit
if(typeof rrResult==="function"){const _rr=rrResult;rrResult=function(){const x=RR&&RR.x,v=RR&&RR.v;_rr.apply(this,arguments);if(x&&v>0&&x.m==="r"&&!x.u)add(x.id,todayK(),v)}}
window.zlData=zl;
})();
