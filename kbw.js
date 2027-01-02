// Kettlebell-Workouts (17.12.2026) – Test, seit 19.12. Beta für alle. Ohne Punkte, speichert nichts am Server.
(function(){
const WER=["machermax"],darf=()=>!!(state&&state.name);
let el=null;
function zu(){if(el){el.remove();el=null;document.body.style.overflow=""}}
function auf(w){if(el||running)return;el=document.createElement("div");el.id="kbW";el.style.cssText="position:fixed;inset:0;z-index:60;background:#111418";
  el.innerHTML='<iframe src="kb.html?v=27'+(typeof w==="number"?"&w="+w:"")+'" title="Kettlebell-Workouts" allow="autoplay; screen-wake-lock" style="border:0;width:100%;height:100%;display:block"></iframe>';document.body.appendChild(el);document.body.style.overflow="hidden";backGuard()}
window.kbAuf=auf;
window.addEventListener("message",e=>{if(e.origin!==location.origin)return;if(e.data==="kb-zu"){zu();renderMenu()}if(e.data&&e.data.kbStart&&el&&JAN())janKbStart();if(e.data&&e.data.kbMin!=null&&el){if(JAN())janKbEnde(e.data,el.firstChild);if(e.data.kbZiel&&ls("kbxp","")!==todayK()){lsSet("kbxp",todayK());if(window.xwCount)xwCount("kb")}else if(window.XP)XP.add(+e.data.kbMin||1,true)}});
{const b=$("mKb");if(b)b.onclick=()=>{moreClose();auf()}} // 1.1.2027 (Max): Startseite entschlackt, Kettlebell läuft über den Umschalter
{const _b=backStep;backStep=function(){if(el){let ok=false;try{ok=el.firstChild.contentWindow.kbBack()}catch(e){}if(!ok)zu();return true}return _b()}}
})();
