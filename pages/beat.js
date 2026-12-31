// CYF Beat (26.12.2026): Minigame zur Musik im Reiter Challenges. Gibt XP (1 pro Minute), keine Ranking-Punkte.
(function(){
let el=null;
function zu(){if(el){el.remove();el=null;document.body.style.overflow=""}}
function auf(){if(el||running)return;el=document.createElement("div");el.id="beatW";el.style.cssText="position:fixed;inset:0;z-index:60;background:#171a21";
  el.innerHTML='<iframe src="beat.html?v=3" title="CYF Beat" allow="autoplay; screen-wake-lock" style="border:0;width:100%;height:100%;display:block"></iframe>';document.body.appendChild(el);document.body.style.overflow="hidden";backGuard()}
window.addEventListener("message",e=>{if(e.origin!==location.origin)return;if(e.data==="beat-zu")zu();else if(e.data&&+e.data.beatMin>0&&el&&window.XP)XP.add(Math.min(3,+e.data.beatMin),true)});
function knopf(){const t=$("tab-chal");let b=$("bBeat");if(!(state&&state.name)){if(b)b.remove();return}if(!t||b)return;
  b=document.createElement("button");b.id="bBeat";b.className="wbtn";b.style.cssText="padding:14px 18px;margin-top:4px";b.innerHTML='<b style="font-size:18px">🎸 Minigame: CYF Beat</b><span>Trainieren im Takt der Musik · gibt XP</span>';b.onclick=auf;t.appendChild(b)}
{const _r=renderMenu;renderMenu=function(){_r.apply(this,arguments);try{knopf()}catch(e){console.error(e)}}}
{const _b=backStep;backStep=function(){if(el){let ok=false;try{ok=el.firstChild.contentWindow.beatBack()}catch(e){}if(!ok)zu();return true}return _b()}}
try{knopf()}catch(e){}
})();
