// 24.12.2026: Übungen mit realistischer 3D-Figur als kurzes Video (vid/n_*.mp4). Rot = arbeitet am meisten, Orange = hilft mit.
// Neue Übung freigeben: Video + Bild nach vid/ legen und hier eintragen. Ohne Eintrag bleibt die gezeichnete Figur.
(function(){
if(typeof skSvg!=="function")return;
const VF={plank:["plank"],wallsit:["wallsit"],squat:["squath"],splitL:["split"],splitR:["split",1],bridge:["bridge"],
 push:["push"],sideL:["side"],sideR:["side",1],hollow:["hollow"],pike:["pike"],revplank:["revplank"],birddogL:["birddog"],birddogR:["birddog",1],deadbugL:["deadbug"],deadbugR:["deadbug",1],bridge1R:["bridge1"],bridge1L:["bridge1",1],yhold:["yhold"],wy:["wy"],
 calf:["calf"],dips:["dips"],hipL:["hip"],hipR:["hip",1],chest:["chest"],burst:["burst"],palms:["palms"],trow:["trow"],curl:["curl"],tpull:["tpull"],
 // 3. Wert 1 = Bewegung (Video läuft durch, kein Halten)
 lwall:["lwall"],towelp:["pass",0,1],lsr:["kneerock",0,1],ok1:["pikepu",0,1],ok2:["dolphin",0,1],row:["row"],
 // 24.12.2026: alle übrigen Übungen (nur Rückbildung fehlt noch)
 ubpj:["pj",0,1],ubpu:["pu",0,1],ubst:["st",0,1],ubmc:["mc",0,1],ubpw:["pw",0,1],ubpl:["plank",0,2],bc6:["hollow",0,2],bb5:["b5",0,1],
 bb1:["b1",0,1],bb2:["b2",0,1],bb3:["b3",0,1],bb4:["b4",0,1],bb6:["b6",0,1],bb7:["b7",0,1],bb8:["b8",0,1],
 bc1:["c1",0,1],bc2:["c2",0,1],bc3:["c3",0,1],bc4:["c4",0,1],bc5:["c5",0,1],bw1:["w1",0,1],bw2:["w2",0,1],bw3:["w3",0,1],bw4:["w4",0,1],bw5:["w5",0,1],
 sm1:["s1",0,1],sm2:["s2",0,1],sm3:["s3",0,1],sm4:["s4",0,1],sm5:["s5",0,1],sm6:["s6",0,1],sk1:["k1",0,1],sk2:["k2",0,1],sk3:["k3",0,1],sk4:["k4",0,1],rb5:["k5",0,1],
 lsf1:["lf1",0,1],lsf2:["lf2",0,1],lsf3:["lf3",0,1],lsk:["lk",0,1],lsd:["ld",0,1],lsw:["lw",0,1],lsx:["lx",0,1],lsc:["lc",0,1],
 catcow:["cc",0,1],child:["ch"],cobra:["co"],pigeonL:["pg"],pigeonR:["pg",1],quadL:["qd"],quadR:["qd",1],ham:["hm"],calfsL:["cs"],calfsR:["cs",1],fly:["fl"],twistL:["tw"],twistR:["tw",1],
 shoulderL:["sh"],shoulderR:["sh",1],triL:["tr"],triR:["tr",1],sidesL:["si"],sidesR:["si",1],deep:["de"],
 x_boat:["bo"],x_bsshL:["bh"],x_bsshR:["bh",1],x_superman:["su"],x_bssL:["bs",0,1],x_bssR:["bs",1,1],x_pu:["pu",0,1],x_puk:["pk",0,1],x_sq:["sq",0,1],x_lunge:["k2",0,1],x_situp:["si2",0,1],x_vup:["vu",0,1],
 x_rdl:["rd",0,1],x_rdl1L:["rl",0,1],x_rdl1R:["rl",1,1],x_dipsr:["dipsr",0,1],x_brg:["k5",0,1],x_calfr:["calfr",0,1],x_supr:["sr",0,1],x_jj:["jj",0,1],x_mc:["mc",0,1],x_taps:["st",0,1],x_burpee:["bu",0,1],x_nsb:["ns",0,1],x_sqj:["sj",0,1],
 xcq:["cq",0,1],xsgL:["sg",0,1],xsgR:["sg",1,1],xim:["im",0,1],xhu:["hu",0,1],xbe:["be",0,1],xra:["ra",0,1],xtb:["tb",0,1],xrh:["rh"],xbm:["bm",0,1],xdp:["dp",0,1],xip:["ip",0,1],xep:["ep",0,1],
 // 2.1.2027: Stufen „Dein Weg zum ersten Liegestütz“
 lw1:["lwa",0,1],lw2:["ltr",0,1],lw3:["ip",0,1],lw4:["lst",0,1],lw5:["lne",0,1],lw6:["pu",0,1],
 // nur für die Rekord-Liste
 hstand:["hs",0,1],balance:["ba"],dach:["dach",0,1]};
const DEHN=/^(hip[LR]|chest|lwall|towelp|catcow|child|cobra|(pigeon|quad|calfs|twist|shoulder|tri|sides)[LR]|ham|fly|deep)$/;
const IN=.5,HA=1.9,HE=6.3,BG="#1a1d24",has=k=>!!VF[k]&&(!!VF[k][2]||!(typeof UBA!=="undefined"&&UBA[k]));
const src=k=>"vid/n_"+VF[k][0]+".mp4?v=6",pic=k=>"vid/n_"+VF[k][0]+".jpg?v=6";
const css=document.createElement("style");css.textContent=".vfig{display:block;width:min(100%,45vh,340px);aspect-ratio:4/3;margin:6px auto 4px;border-radius:14px;background:"+BG+";cursor:pointer}.vfig.m{transform:scaleX(-1)}.vfl{text-align:center;font-size:13px;margin:4px 0}.vfl b{color:#ff5a66}.vfl i{color:#ffa21a;font-style:normal;font-weight:700}";document.head.appendChild(css);
function mkV(k){const v=document.createElement("video");v.muted=true;v.playsInline=true;v.setAttribute("playsinline","");v.setAttribute("muted","");v.loop=true;v.preload="auto";setV(v,k);return v}
function setV(v,k){if(v.dataset.k===k)return;v.dataset.k=k;v.className="vfig"+(VF[k][1]?" m":"");v.setAttribute("aria-label",(EX[k]||{n:""}).n);v.poster=pic(k);v.src=src(k)}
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
animSk=function(k,from,to,ms,then){if(!has(k)){hide();return oAnim.apply(this,arguments)}cancelAnimationFrame(skAnim);show(k,to==="e"?(VF[k][2]===1?"loop":"work"):"out");if(then)setTimeout(then,ms)};
demoLoop=function(me){if(!has(me.ex)){hide();return oDemo.apply(this,arguments)}cancelAnimationFrame(skAnim);show(me.ex,"demo")};
if(oUb)window.ubRun=function(el,k){if(el&&el.id==="runSk"){if(has(k)){cancelAnimationFrame(skAnim);show(k,VF[k][2]===2?"work":"loop");return}hide()}return oUb.apply(this,arguments)};
// ---------- Listen und Erklärung ----------
window.VFN=k=>VF[k]&&VF[k][0];
const LEG=k=>MUSK(VF[k][0],0,DEHN.test(k));
// Rekorde & Dehnen: gleiche Übung unter anderem Namen
const RK={side:"sideL",bridge1:"bridge1R",split:"splitL",table:"revplank",hip:"hipL"},rk=x=>[RK[x.id],"x_"+x.id,"x_"+x.id+"L",x.id,x.id+"L"].find(k=>k&&has(k)&&(x.m!=="r"||VF[k][2]))||"";
const mount=(el,k)=>{const v=mkV(k),d=document.createElement("div");d.className="vfl";d.innerHTML=LEG(k);el.replaceWith(v,d);go(v)};
skSvg=function(k,w){if(!has(k))return oSvg.apply(this,arguments);const m=VF[k][1];return '<rect width="200" height="110" rx="8" fill="'+BG+'"/><image href="'+pic(k)+'" x="27" y="0" width="146" height="110"'+(m?' transform="translate(200,0) scale(-1,1)"':'')+'/>'};
renderExList=function(){const r=oList.apply(this,arguments);document.querySelectorAll("#exList .exsk").forEach(e=>{if(has(e.dataset.k))e.classList.remove("exsk")});return r};
showDetail=function(k){const r=oDet.apply(this,arguments);const s=document.getElementById("exdSk");if(!has(k)||!s)return r;cancelAnimationFrame(exdLoop);
  const g=s.parentNode.parentNode,n=g.nextElementSibling,v=mkV(k);g.replaceWith(v);if(n&&n.classList.contains("note")){n.className="vfl";n.innerHTML=LEG(k)}go(v);return r};
["exdX","exdX2"].forEach(i=>{const b=document.getElementById(i);if(b)b.addEventListener("click",()=>document.querySelectorAll("#exd video").forEach(v=>v.pause()))});
window.VFIG={has,VF,rk,mount};
})();
