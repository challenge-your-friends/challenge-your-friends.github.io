// Kettlebell-Workouts (17.12.2026) – Test, Knopf nur im Konto von Max sichtbar. Ohne Punkte, speichert nichts am Server.
(function(){
const WER=["machermax"],darf=()=>!!(state&&state.name)&&WER.includes(String(state.name).trim().toLowerCase());
let el=null;
function zu(){if(el){el.remove();el=null;document.body.style.overflow=""}}
function auf(){if(el||running)return;el=document.createElement("div");el.id="kbW";el.style.cssText="position:fixed;inset:0;z-index:60;background:#111418";
  el.innerHTML='<iframe src="kb.html?v=1" title="Kettlebell-Workouts" allow="autoplay; screen-wake-lock" style="border:0;width:100%;height:100%;display:block"></iframe>';document.body.appendChild(el);document.body.style.overflow="hidden";backGuard()}
window.addEventListener("message",e=>{if(e.origin===location.origin&&e.data==="kb-zu")zu()});
function knopf(){let b=$("bKb");if(!darf()){if(b)b.remove();return}if(b)return;
  b=document.createElement("button");b.id="bKb";b.className="wbtn today ch";b.style.cssText="padding:14px 18px";b.innerHTML='<b style="font-size:18px">🏋️ Kettlebell-Workouts</b><span>Test, nur für dich sichtbar · ohne Punkte</span>';b.onclick=auf;$("bNach").after(b)}
{const _r=renderMenu;renderMenu=function(){_r.apply(this,arguments);try{knopf()}catch(e){console.error(e)}}}
{const _b=backStep;backStep=function(){if(el){let ok=false;try{ok=el.firstChild.contentWindow.kbBack()}catch(e){}if(!ok)zu();return true}return _b()}}
try{knopf()}catch(e){}
})();
