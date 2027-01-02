// Kettlebell-Rekorde (2.1.2027, Max): Level je Workout unter „Rekorde“, mit dem besten aus der Gruppe. Nur Ehre, keine Punkte, keine XP.
// Level = Runden in 20 Minuten, ab 3 Runden. Auf dem Handy: cyf.kb1.best.<id> (normal) und cyf.kb1.best.<id>.l (leicht).
// Auf dem Server im Tageszähler: kbr = {Pseudo-Datum 2001-01-01 + Platz (leicht: +40): Runden*10 + Übungen}. Reihenfolge von ID nie ändern, nur hinten anhängen.
(function(){
const ID=["w1","w2","w3","w4","w5","w6","w7","w8","s1","s2","s3","s4","s5","s6"],ZEIG=["s1","s2","s3","s4","s5","s6","w5","w1","w3","w4","w7","w6","w2"],MAXR=25;
const dk=i=>new Date(Date.UTC(2001,0,1+i)).toISOString().slice(0,10),E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const g=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},p=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function zl(){state.ch=state.ch||{};let z=state.ch.zl;if(!z||typeof z!=="object")z=ls("zl",null)||{};state.ch.zl=z;return z}
const key=(id,l)=>"cyf.kb1.best."+id+(l?".l":""),wert=(ch,id,l)=>+((((ch||{}).zl||{}).kbr)||{})[dk(ID.indexOf(id)+(l?40:0))]||0;
window.KBNAME=()=>state.name||"";
// Handy und Server abgleichen: der bessere Wert gewinnt auf beiden Seiten
let letzt=0,tm=null;
function sync(){if(!state.name)return;const z=zl(),neu=Object.assign({},z.kbr||{});let hoch=false;
  // Rekorde von vor dem 2.1. tragen keinen Namen: einmal dem Konto zuordnen, das auf diesem Handy angemeldet ist
  if(!g("cyf.kb1.mig")){const leicht=(g("cyf.kb1.set")||{}).lv==="l";ID.forEach(id=>{const b=g(key(id));if(!b||b.n)return;b.n=state.name;if(leicht){p(key(id,1),b);localStorage.removeItem(key(id))}else p(key(id),b)});p("cyf.kb1.mig",1)}
  ID.forEach((id,i)=>[0,1].forEach(l=>{const k=key(id,l),b=g(k),d=dk(i+(l?40:0)),s=+neu[d]||0,eig=b&&b.n===state.name&&b.r<=MAXR,v=eig?b.r*10+Math.min(9,b.x||0):0;
    if(v>s){neu[d]=v;hoch=true}
    else if(s>v)p(k,{r:Math.floor(s/10),x:s%10,n:state.name});
    else if(b&&!eig)localStorage.removeItem(k)}));
  if(!hoch)return;z.kbr=neu;lsSet("zl",z);lsSet("state",state);senden()}
function senden(){clearTimeout(tm);tm=setTimeout(async()=>{if(!API_URL||!token||!zl().kbr)return;letzt=Date.now();try{await api("save",{token,data:{ch:{zl:{kbr:zl().kbr}}}})}catch(e){}},Math.max(800,letzt+30000-Date.now()))}
if(typeof applyServer==="function"){const a=applyServer;applyServer=function(){const x=a.apply(this,arguments);try{sync()}catch(e){console.error(e)}return x}}
window.addEventListener("message",e=>{if(e.origin===location.origin&&e.data&&e.data.kbMin!=null)setTimeout(sync,300)});
window.addEventListener("online",()=>{if(zl().kbr)senden()});
// ---------- Anzeige ----------
const rd=v=>{const r=Math.floor(v/10),x=v%10;return r+(r===1?" Runde":" Runden")+(x?" + "+x:"")},lv=v=>v>=30?"Level "+Math.floor(v/10):rd(v);
function html(){const L=people(),name=id=>{const w=KBF.W.find(x=>x.id===id);return w?w.n:id};
  const zeile=id=>{const a=l=>L.map(u=>({n:u.name,me:u.me,v:wert(u.me?{zl:zl()}:u.ch,id,l)})).filter(x=>x.v>0).sort((x,y)=>y.v-x.v);
    const N=a(0),B=N.length?N:a(1),lei=!N.length&&B.length,top=B.length?B.filter(x=>x.v===B[0].v):[],me=wert({zl:zl()},id,0),ml=wert({zl:zl()},id,1),v=me||ml;
    return'<button class="wbtn" data-kb="'+KBF.W.findIndex(x=>x.id===id)+'" style="padding:12px 14px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><b style="font-size:16px;margin:0">'+E(name(id))+'</b><b style="font-size:17px;margin:0;white-space:nowrap;'+(v?"color:var(--acc)":"opacity:.5;font-weight:500")+'">'+(v?(me?"":"🪶 ")+lv(v):"noch offen")+'</b></div>'
      +'<div style="display:flex;justify-content:space-between;gap:10px;font-size:14px;color:var(--mut);margin-top:4px"><span>'+(top.length?"👑 "+top.slice(0,2).map(x=>x.me?"Du":E(x.n)).join(" & ")+(top.length>2?" +"+(top.length-2):"")+" · "+(lei?"🪶 ":"")+lv(top[0].v):"Hol dir die erste 👑")+'</span><span style="white-space:nowrap">'+(v?rd(v):"")+'</span></div></button>'};
  return'<p class="note" style="margin:0 0 10px">Level = deine Runden in 20 Minuten, ab 3 Runden. Keine Punkte, nur Ehre. 🪶 = leichte Variante. Antippen startet das Workout.</p>'+ZEIG.map(zeile).join("")}
function bind(el){el.querySelectorAll("[data-kb]").forEach(b=>b.onclick=()=>{$("rek").style.display="none";kbAuf(+b.dataset.kb)})}
window.KBREK={html,bind,sync,wert};
try{sync()}catch(e){console.error(e)}
})();
