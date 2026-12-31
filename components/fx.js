// Gleitende Markierung unter den Reitern (Menü und Login)
(function(){
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const FX=window.FX={};
FX.pill=function(box,sel,o){
o=o||{};box.classList.add('fx-pillbox');
const p=document.createElement('span');p.className='fx-pill';p.setAttribute('aria-hidden','true');box.appendChild(p);
let cur=null,an=null;
const ins=(l,r,tp,bt)=>'inset('+tp+'px '+r+'px '+bt+'px '+l+'px round '+(o.r||10)+'px)';
const place=jump=>{const a=box.querySelector(sel);if(!a||!box.offsetWidth)return;
const B=p.getBoundingClientRect(),A=a.getBoundingClientRect();
const n={l:A.left-B.left,r:B.right-A.right,t:A.top-B.top,b:B.bottom-A.bottom};
if(cur&&Math.abs(cur.l-n.l)<.6&&Math.abs(cur.r-n.r)<.6)return;
const to=ins(n.l,n.r,n.t,n.b),from=an&&an.playState==='running'?getComputedStyle(p).clipPath:p.style.clipPath;
if(an)an.cancel();p.style.clipPath=to;
if(cur&&!jump&&!calm()&&from){const right=n.l>cur.l;
const mid=right?ins(cur.l+(n.l-cur.l)*.35,n.r,n.t,n.b):ins(n.l,cur.r+(n.r-cur.r)*.35,n.t,n.b);
an=p.animate([{clipPath:from},{clipPath:mid,offset:.45},{clipPath:to}],{duration:340,easing:'cubic-bezier(.3,.7,.3,1)'})}
cur=n};
new MutationObserver(()=>place()).observe(box,{subtree:true,attributes:true,attributeFilter:['class','aria-checked','hidden']});
new ResizeObserver(()=>{cur=null;place(true)}).observe(box);place(true);return place;
};
})();
FX.pill(document.querySelector("#menu>.tabs"),"button.on",{r:12});FX.pill(document.querySelector("#login .tabs"),"button.on",{r:9});
