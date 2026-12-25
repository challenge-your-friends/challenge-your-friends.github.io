// 24.12.2026: Kettlebell-Übungen mit realistischer Figur (vid/kb_*.mp4), im Takt von Zähler und Tempo.
// Klappt ein Video nicht (alter Browser, kein Netz), zeichnet kbflow.js wie bisher.
(function(){
if(!window.KBF)return;
const CYC={lunge:2,cl:2,ht:2,op:3,rt:2,so:2,kh:2,tw:2,lr:2,tr:2,gs:2,kos:2,dh:2,gl:2,sh:2,br:2,wc:2};      // Wiederholungen pro Video-Durchlauf
const css=document.createElement("style");css.textContent=".kbv{display:block;width:100%;object-fit:contain;background:#1a1d24;border-radius:16px}.kbv[hidden]{display:none!important}#home .kbv{height:270px}#work .kbv{flex:1 1 0;min-height:170px;height:0}.kbv.m{transform:scaleX(-1)}";document.head.appendChild(css);
const oD=KBF.draw,oB=KBF.blend,bad={},S=new WeakMap();
let base=null;KBF.W.forEach(w=>w.ex.forEach(e=>{if(e.id==="push"&&!base)base=e}));
const key=E=>E.id==="push"&&base&&E.n!==base.n?"kpush":E.id;
function get(cv,k){let s=S.get(cv);if(!s){s={v:{},cur:null,wk:null};S.set(cv,s)}
  if(s.wk!==KBF.cur){s.wk=KBF.cur;const keep=new Set(KBF.EX.map(e=>e.id).concat("kpush"));for(const q in s.v)if(!keep.has(q)){s.v[q].removeAttribute("src");s.v[q].load();s.v[q].remove();delete s.v[q]}}
  const mk=(q,pre)=>{if(s.v[q]||bad[q])return;const v=document.createElement("video");v.className="kbv";v.muted=v.playsInline=v.loop=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.preload="auto";v.poster="vid/kb_"+q+".jpg?v=3";v.src="vid/kb_"+q+".mp4?v=3";v.hidden=true;v.setAttribute("aria-label",cv.getAttribute("aria-label")||"");
    v.onerror=()=>{if(!v.getAttribute("src"))return;bad[q]=1;v.remove();delete s.v[q];if(s.cur===q){s.cur=null;cv.hidden=false}};s.v[q]=v;cv.after(v)};
  mk(k);if(cv.id==="c1"){const i=KBF.EX.findIndex(e=>e.id===(k==="kpush"?"push":k)),n=KBF.EX[(i+1)%KBF.EX.length];if(n&&s.v[k]&&s.v[k].readyState>=3)mk(n.id==="push"&&k==="kpush"?"kpush":n.id)}
  return s}
let last=null;const stop=cv=>{const s=S.get(cv);if(s)for(const q in s.v)s.v[q].pause()};
KBF.draw=function(cv,E,u,n){const k=key(E),mu=document.getElementById("musk");if(mu&&mu.dataset.k!==k&&window.MUSK){mu.dataset.k=k;mu.innerHTML=MUSK(k,1)}if(last!==cv){if(last)stop(last);last=cv}if(bad[k])return oD.apply(this,arguments);
  const s=get(cv,k),v=s.v[k];if(!v)return oD.apply(this,arguments);
  if(s.cur!==k){if(s.cur&&s.v[s.cur]){s.v[s.cur].pause();s.v[s.cur].hidden=true}s.cur=k;v.hidden=false;cv.hidden=true;s.u=u;s.t=0;s.r=0}
  const c=CYC[k]||1,h=E.half&&u>=n/2;v.classList.toggle("m",!!h);
  const D=v.duration;if(!D||v.readyState<1)return;
  const now=performance.now(),dt=(now-s.t)/1000,du=u-s.u;s.t=now;s.u=u;
  if(dt>0&&dt<.3&&du>=0&&du<.5)s.r=s.r?s.r*.85+du/dt*.15:du/dt;else if(du<0||du>=.5)s.r=0;
  const T=u%c/c*D;let d=T-v.currentTime;if(d>D/2)d-=D;if(d<-D/2)d+=D;
  if(du<=0||s.r<.02){if(!v.paused)v.pause();if(Math.abs(d)>.05&&!v.seeking)v.currentTime=T;return}      // steht (Pause, Startposition)
  if(Math.abs(d)>.35&&!v.seeking)v.currentTime=T;
  v.playbackRate=Math.max(.1,Math.min(4,s.r*D/c+Math.max(-.4,Math.min(.4,d*1.5))));
  if(v.paused){const p=v.play();if(p&&p.catch)p.catch(()=>{if(!v.seeking)v.currentTime=T})}};
KBF.blend=function(cv,A,ta,na,B,nb,q){if(bad[key(B)])return oB.apply(this,arguments);return KBF.draw(cv,B,0,nb)};
new MutationObserver(()=>{const w=document.getElementById("work");if(w&&w.hidden){const c=document.getElementById("c1");c&&stop(c)}}).observe(document.body,{attributes:true,attributeFilter:["class"]});
window.KBVID={bad};
})();
