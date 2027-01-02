// Schalter: ?neu = neues Design, ?alt = altes Design (wird gemerkt)
try{if(/[?&]neu\b/.test(location.search))localStorage.setItem("cyfNeu","1");if(/[?&]alt\b/.test(location.search))localStorage.setItem("cyfNeu","0")}catch(e){}
// CYF aufgeräumtes Design (30.11.2026) – Standard; altes Design mit ?alt, wieder neu mit ?neu.
// Ändert nichts an Daten oder Punkten – blendet nur aus, fasst zusammen und klappt Erklärtexte ein.
(function(){
let off="0";try{off=localStorage.getItem("cyfNeu")}catch(e){}if(off==="0")return; // 30.11.2026: Standard für alle, altes Design nur mit ?alt
document.body.classList.add("neu");
const css=`
.neu .nh{display:none!important}
.neu #lvlNote,.neu #bossBox2,.neu #tutBox,.neu #bRekS,.neu #tab-chal>.note,.neu #bInvR,.neu #tab-rank>.note,.neu #duelCard>.note,.neu #tab-more>.note{display:none!important}
.neu #bRek{padding:10px 14px!important}
.neu .legend{display:none}.neu .legend.op{display:block}
.neu .nl{display:inline-block;margin-top:8px;color:var(--acc);font-size:14px;cursor:pointer}
.neu .chal p small{display:none}
.neu .boss .rxc,.neu .boss .rxi{display:none}.neu .boss.op .rxc,.neu .boss.op .rxi{display:block}.neu .boss.op .rxi{display:flex}
.neu #nPv{background:#1d2a22;border:1px solid #3ddc84;color:#cfe;border-radius:12px;padding:8px 12px;font-size:13px;margin:0 0 10px;display:flex;justify-content:space-between;gap:8px}
.neu #nPv a{color:var(--acc)}
.neu .ng{background:var(--card,#1a1d23);border-radius:16px;margin:0 0 12px;overflow:hidden}
.neu .ng h4{margin:0;padding:12px 16px 6px;font-size:12px;letter-spacing:.08em;color:#8a8f98;text-transform:uppercase}
.neu .ng .wbtn{display:flex!important;align-items:center;justify-content:space-between;text-align:left!important;margin:0!important;padding:13px 16px!important;border:0!important;border-top:1px solid #262a31!important;border-radius:0!important;background:transparent!important;width:100%}
.neu .ng .wbtn b{font-size:16px!important;margin:0!important;font-weight:600}
.neu .ng .wbtn span{display:none}
.neu .ng .wbtn:after{content:"›";color:#666;font-size:20px}
.neu .ng .wbtn.nx:after{content:"⌄"}
.neu #nSet .note{display:none}
.neu #nStat .row{margin-top:4px}
.neu #nStat~.card h3{display:none}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const $=id=>document.getElementById(id);
const S={leg:false,boss:false,duel:false,ms:false,set:false,stat:"rkTut"};
let busy=false;
function apply(){if(busy)return;busy=true;try{
  // Hinweis Vorschau
  // Training: Legende einklappen
  const lg=document.querySelector("#tab-train .legend");if(lg&&!lg.dataset.n){lg.dataset.n=1;lg.insertAdjacentHTML("beforebegin",'<a class="nl" id="nLeg">ⓘ Legende</a>');$("nLeg").onclick=()=>{S.leg=!S.leg;lg.classList.toggle("op",S.leg)}}
  // Challenges: Kopf kürzen
  document.querySelectorAll("#chalBox .chal .t").forEach(t=>{if(t.dataset.n)return;t.dataset.n=1;const x=t.textContent;
    if(/^WOCHEN-CHALLENGE ·|^WOCHEN-CHALLENGE \(/.test(x))t.textContent="WOCHEN-CHALLENGE · +4 / +5";
    else if(/^TAGES-CHALLENGE ·/.test(x))t.textContent="TAGES-CHALLENGE · +2"});
  // Ranking: Preise in einer Zeile
  const pr=document.querySelector("#tab-rank .card .note");if(pr&&/Preise/.test(pr.textContent)&&!pr.dataset.n){pr.dataset.n=1;pr.innerHTML="🥇 Wanderpokal + 20 € · 🥈 Kiste · 🥉 Sixpack"}
  // Ansage: Kommentare zuklappen
  const bs=document.querySelector("#bossBox .boss");if(bs&&!bs.querySelector(".nl")){const n=bs.querySelectorAll(".rxc>div").length;
    if(n||bs.querySelector(".rxi")){bs.insertAdjacentHTML("beforeend",'<a class="nl">💬 '+(n?n+" Kommentar"+(n>1?"e":""):"Kommentieren")+'</a>');bs.classList.toggle("op",S.boss);bs.querySelector(".nl").onclick=()=>{S.boss=!S.boss;bs.classList.toggle("op",S.boss)}}}
  // Duelle: nur die ersten 3 zeigen
  const dc=$("duelCard");if(dc&&!dc.querySelector(".nl")){const it=[...dc.querySelectorAll(".dui")];if(it.length>3){it.slice(3).forEach(x=>x.classList.toggle("nh",!S.duel));
    dc.insertAdjacentHTML("beforeend",'<a class="nl">'+(S.duel?"Weniger anzeigen":"Alle Duelle anzeigen ("+it.length+")")+'</a>');dc.querySelector(".nl").onclick=()=>{S.duel=!S.duel;dc.querySelector(".nl").remove();apply()}}}
  // Ranking: Zeit / Rekorde / Fitness-Test in eine Statistik-Karte
  const T=[["rkTut","⏱ Zeit"],["rkRec","👑 Rekorde"],["rkTst","📏 Test"]].filter(x=>$(x[0]));
  if(T.length){let sc=$("nStat");if(!sc){$(T[0][0]).insertAdjacentHTML("beforebegin",'<div class="card" id="nStat" style="margin-bottom:0;border-bottom-left-radius:0;border-bottom-right-radius:0"><h3 style="margin:0 0 6px">📊 Statistik</h3><div class="row"></div></div>');sc=$("nStat")}
    const av=T.filter(x=>$(x[0]).style.display!=="none"&&$(x[0]).innerHTML.trim());if(!av.some(x=>x[0]===S.stat)&&av.length)S.stat=av[0][0];
    const row=sc.querySelector(".row"),key=av.map(x=>x[0]).join()+"|"+S.stat;if(row.dataset.k!==key){row.dataset.k=key;
      row.innerHTML=av.map(x=>'<button class="chip'+(x[0]===S.stat?" on":"")+'" data-s="'+x[0]+'">'+x[1]+'</button>').join("");
      row.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{S.stat=b.dataset.s;apply()})}
    T.forEach(x=>{const el=$(x[0]);el.classList.toggle("nh",x[0]!==S.stat);el.style.marginTop="0";el.style.borderTopLeftRadius="0";el.style.borderTopRightRadius="0"});sc.classList.toggle("nh",!av.length)}
  // Mehr: kompakte Liste in 3 Gruppen
  const tm=$("tab-more");if(tm&&!$("nMore")){
    const G=[["Mein Training",["bOwn","bSingle","bPv"]],["Einstellungen",["bRem","nSetB","bPz"]],["Info",["bInvM","bTour","bHelp","bFb","bLegal","bAcc"]]];
    const box=document.createElement("div");box.id="nMore";
    const setCard=[...tm.querySelectorAll(".card")].find(c=>/Einstellungen/.test((c.querySelector("h3")||{}).textContent||""));
    if(setCard){setCard.id="nSet";setCard.classList.add("nh");const h=setCard.querySelector("h3");if(h)h.style.display="none"}
    G.forEach(g=>{const d=document.createElement("div");d.className="ng";d.innerHTML="<h4>"+g[0]+"</h4>";
      g[1].forEach(id=>{if(id==="nSetB"){if(!setCard)return;const b=document.createElement("button");b.className="wbtn nx";b.id="nSetB";b.innerHTML="<b>🔊 Ton, Stimme & Steigerung</b>";
          b.onclick=()=>{S.set=!S.set;setCard.classList.toggle("nh",!S.set)};d.appendChild(b);d.appendChild(setCard);return}
        const b=$(id);if(b)d.appendChild(b)});box.appendChild(d)});
    tm.insertBefore(box,tm.firstChild);const adj=$("adjCard");if(adj)box.after(adj)}
  // Meilensteine: geschaffte + die nächsten 3
  const ml=$("msList");if(ml&&ml.children.length&&!ml.querySelector(".nl")){const it=[...ml.querySelectorAll(".ms")],lk=it.filter(x=>x.classList.contains("lock"));
    if(lk.length>3){lk.slice(3).forEach(x=>x.classList.toggle("nh",!S.ms));ml.insertAdjacentHTML("beforeend",'<a class="nl">'+(S.ms?"Weniger anzeigen":"Alle "+it.length+" anzeigen")+'</a>');ml.querySelector(".nl").onclick=()=>{S.ms=!S.ms;ml.querySelector(".nl").remove();apply()}}}
}finally{busy=false}}
// 13.12.2026: Figuren-Animationen und Live-Anzeigen ignorieren (sonst läuft das hier ständig) – und nichts während des Trainings
const skip=m=>{const e=m.target.nodeType===1?m.target:m.target.parentElement;return !e||!!(e.closest&&e.closest("svg,#run,#exd,#rek,#rr,.ond,.onl"))};
let tmo=0;const mo=new MutationObserver(ms=>{if(busy||(typeof running!=="undefined"&&running))return;if(ms.every(skip))return;clearTimeout(tmo);tmo=setTimeout(apply,30)});
function go(){apply();mo.observe(document.body,{childList:true,subtree:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else setTimeout(go,0);
})();
