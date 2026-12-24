// 24.12.2026: Übungen mit realistischer 3D-Figur als kurzes Video (vid/n_*.mp4). Rot = arbeitet am meisten, Orange = hilft mit.
// Neue Übung freigeben: Video + Bild nach vid/ legen und hier eintragen. Ohne Eintrag bleibt die gezeichnete Figur.
(function(){
if(typeof skSvg!=="function")return;
const VF={plank:["plank"],wallsit:["wallsit"],squat:["squath"],splitL:["split"],splitR:["split",1],bridge:["bridge"],
 push:["push"],sideL:["side"],sideR:["side",1],hollow:["hollow"],pike:["pike"],revplank:["revplank"],birddogL:["birddog"],birddogR:["birddog",1],deadbugL:["deadbug"],deadbugR:["deadbug",1],bridge1R:["bridge1"],bridge1L:["bridge1",1],yhold:["yhold"],wy:["wy"],
 calf:["calf"],dips:["dips"],hipL:["hip"],hipR:["hip",1],chest:["chest"],burst:["burst"],palms:["palms"],trow:["trow"],curl:["curl"],tpull:["tpull"],
 // 3. Wert 1 = Bewegung (Video läuft durch, kein Halten)
 lwall:["lwall"],towelp:["pass",0,1],lsr:["kneerock",0,1],ok1:["pikepu",0,1],ok2:["dolphin",0,1],row:["row"]};
const DEHN=/^(hip[LR]|chest|lwall|towelp)$/;
const IN=.5,HA=1.9,HE=6.3,BG="#1a1d24",has=k=>!!VF[k]&&(!!VF[k][2]||!(typeof UBA!=="undefined"&&UBA[k]));
const src=k=>"vid/n_"+VF[k][0]+".mp4?v=3",pic=k=>"vid/n_"+VF[k][0]+".jpg?v=3";
const css=document.createElement("style");css.textContent=".vfig{display:block;width:min(100%,45vh,340px);aspect-ratio:4/3;margin:6px auto 4px;border-radius:14px;background:"+BG+";cursor:pointer}.vfig.m{transform:scaleX(-1)}.vfl{text-align:center;font-size:13px;margin:4px 0}.vfl b{color:#ff5a66}.vfl i{color:#ffa21a;font-style:normal;font-weight:700}";document.head.appendChild(css);
function mkV(k){const v=document.createElement("video");v.muted=true;v.playsInline=true;v.setAttribute("playsinline","");v.setAttribute("muted","");v.loop=true;v.preload="auto";setV(v,k);return v}
function setV(v,k){if(v.dataset.k===k)return;v.dataset.k=k;v.className="vfig"+(VF[k][1]?" m":"");v.setAttribute("aria-label",EX[k].n);v.poster=pic(k);v.src=src(k)}
const go=v=>{const p=v.play();if(p&&p.catch)p.catch(()=>{})};
// ---------- Workout-Ansicht ----------
let V=null,mode="",tm=0;const box=()=>document.getElementById("runSk");
function hide(){mode="";clearInterval(tm);if(V){V.pause();V.style.display="none"}const b=box();if(b)b.style.display=""}
function show(k,m){const b=box();if(!V){V=mkV(k);V.onclick=()=>b.onclick&&b.onclick();b.after(V)}else setV(V,k);b.style.display="none";V.style.display="";
  if(mode!==m||m==="work")try{V.currentTime=m==="work"?IN:0}catch(e){}mode=m;go(V);clearInterval(tm);tm=setInterval(tick,60)}
// Beim Halten: nach dem Reingehen in der Endhaltung bleiben (nur Atmung), statt wieder hochzukommen
function tick(){if(!V||!mode)return;if(!V.offsetParent){V.pause();return}
  if(typeof paused!=="undefined"&&paused){if(!V.paused)V.pause();return}if(V.paused)go(V);
  if(mode==="work"&&V.currentTime>=HE)V.currentTime=HA+(V.currentTime-HE)}
const oAnim=animSk,oDemo=demoLoop,oSvg=skSvg,oList=renderExList,oDet=showDetail,oUb=window.ubRun;
animSk=function(k,from,to,ms,then){if(!has(k)){hide();return oAnim.apply(this,arguments)}cancelAnimationFrame(skAnim);show(k,to==="e"?(VF[k][2]?"loop":"work"):"out");if(then)setTimeout(then,ms)};
demoLoop=function(me){if(!has(me.ex)){hide();return oDemo.apply(this,arguments)}cancelAnimationFrame(skAnim);show(me.ex,"demo")};
if(oUb)window.ubRun=function(el,k){if(el&&el.id==="runSk"){if(has(k)){cancelAnimationFrame(skAnim);show(k,"loop");return}hide()}return oUb.apply(this,arguments)};
// ---------- Listen und Erklärung ----------
const LEG=k=>DEHN.test(k)?"<b>Rot</b> wird gedehnt · <i>Orange</i> hilft mit":"<b>Rot</b> arbeitet am meisten · <i>Orange</i> hilft mit";
// Rekorde & Dehnen: gleiche Übung unter anderem Namen
const RK={side:"sideL",bridge1:"bridge1R",split:"splitL",table:"revplank",hip:"hipL"},rk=x=>{const k=RK[x.id]||x.id;return (x.m==="h"||x.m==="s")&&has(k)?k:""};
const mount=(el,k)=>{const v=mkV(k),d=document.createElement("div");d.className="vfl";d.innerHTML=LEG(k);el.replaceWith(v,d);go(v)};
skSvg=function(k,w){if(!has(k))return oSvg.apply(this,arguments);const m=VF[k][1];return '<rect width="200" height="110" rx="8" fill="'+BG+'"/><image href="'+pic(k)+'" x="27" y="0" width="146" height="110"'+(m?' transform="translate(200,0) scale(-1,1)"':'')+'/>'};
renderExList=function(){const r=oList.apply(this,arguments);document.querySelectorAll("#exList .exsk").forEach(e=>{if(has(e.dataset.k))e.classList.remove("exsk")});return r};
showDetail=function(k){const r=oDet.apply(this,arguments);const s=document.getElementById("exdSk");if(!has(k)||!s)return r;cancelAnimationFrame(exdLoop);
  const g=s.parentNode.parentNode,n=g.nextElementSibling,v=mkV(k);g.replaceWith(v);if(n&&n.classList.contains("note")){n.className="vfl";n.innerHTML=LEG(k)}go(v);return r};
["exdX","exdX2"].forEach(i=>{const b=document.getElementById(i);if(b)b.addEventListener("click",()=>document.querySelectorAll("#exd video").forEach(v=>v.pause()))});
window.VFIG={has,VF,rk,mount};
})();
