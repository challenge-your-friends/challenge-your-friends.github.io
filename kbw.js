// Kettlebell-Workouts (17.12.2026) – Test, seit 19.12. Beta für alle. Ohne Punkte, speichert nichts am Server.
(function(){
const WER=["machermax"],darf=()=>!!(state&&state.name);
let el=null;
function zu(){if(el){el.remove();el=null;document.body.style.overflow=""}}
function auf(w){if(el||running)return;el=document.createElement("div");el.id="kbW";el.style.cssText="position:fixed;inset:0;z-index:60;background:#111418";
  el.innerHTML='<iframe src="kb.html?v=24'+(typeof w==="number"?"&w="+w:"")+'" title="Kettlebell-Workouts" allow="autoplay; screen-wake-lock" style="border:0;width:100%;height:100%;display:block"></iframe>';document.body.appendChild(el);document.body.style.overflow="hidden";backGuard()}
window.kbAuf=auf;
window.addEventListener("message",e=>{if(e.origin!==location.origin)return;if(e.data==="kb-zu"){zu();renderMenu()}if(e.data&&e.data.kbStart&&el&&JAN())janKbStart();if(e.data&&e.data.kbMin!=null&&el){if(JAN())janKbEnde(e.data,el.firstChild);if(e.data.kbZiel&&ls("kbxp","")!==todayK()){lsSet("kbxp",todayK());if(window.xwCount)xwCount("kb")}else if(window.XP)XP.add(+e.data.kbMin||1,true)}});
function knopf(){let b=$("bKb");if(!darf()){if(b)b.remove();return}if(b)return;
  b=document.createElement("button");b.id="bKb";b.className="wbtn today ch";b.style.cssText="padding:14px 18px";b.innerHTML='<b style="font-size:18px">🏋️ Kettlebell-Workouts</b><span>'+(JAN()?'alle Workouts zum Aussuchen':'🧪 Beta zum Ausprobieren · ohne Punkte · Feedback erwünscht')+'</span>';b.onclick=()=>auf();$("bNach").after(b);
  if(!$("bJan")){const j=document.createElement("button");j.id="bJan";j.className="wbtn today ch";j.style.cssText="padding:14px 18px";j.innerHTML='<b style="font-size:18px">📅 Plan Januar</b><span>Klassik oder Kettlebell · '+(JAN()?'alle 4 Wochen ansehen':'ab 4.1. · schon ausprobieren')+'</span>';j.onclick=()=>{if(running)return;moreOpen();if($("mJanW").style.display==="none")$("mJan").click();$("mJan").scrollIntoView()};b.after(j)}}
{const _r=renderMenu;renderMenu=function(){_r.apply(this,arguments);try{knopf()}catch(e){console.error(e)}}}
{const _b=backStep;backStep=function(){if(el){let ok=false;try{ok=el.firstChild.contentWindow.kbBack()}catch(e){}if(!ok)zu();return true}return _b()}}
try{knopf()}catch(e){}
})();
