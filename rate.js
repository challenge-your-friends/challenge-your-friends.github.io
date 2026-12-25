// 25.12.2026 (Max): Übungen bewerten – in der Pause danach und am Ende: wie schwer (1–10), öfter/seltener/nie wieder. Jede Übung nur einmal, freiwillig, ohne Punkte.
(function(){
const g=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},p=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const WO=[["Öfter","öfter"],["Passt so","passt so"],["Seltener","seltener"],["Nie wieder","nie wieder"]];
const css=document.createElement("style");css.textContent=".rt{background:#1a1d24;border-radius:14px;padding:10px;margin:0 0 12px;text-align:center}.rt p{margin:0 0 8px;font-size:15px;font-weight:650}.rt .a{display:grid;grid-template-columns:repeat(10,1fr);gap:4px}.rt .b{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}.rt button{border:0;border-radius:9px;background:#2d333d;color:#fff;min-height:44px;padding:0;font-size:15px;font-weight:650;font-family:inherit;cursor:pointer}.rt .b button{font-size:13px}.rt button.on{background:#3ddc84;color:#06210f}.rt small{display:flex;justify-content:space-between;color:#9aa3b2;font-size:12px;margin-top:3px}#run.rest .rt+.ctl button{padding:12px}";document.head.appendChild(css);
const offen=n=>{const r=g("rate",{})[n];return !r||!r.s||!r.w};
function set(n,k,v){const R=g("rate",{}),o=R[n]||{};o[k]=v;o.t=Date.now();R[n]=o;p("rate",R);const Q=g("rateQ",[]);if(!Q.includes(n)){Q.push(n);p("rateQ",Q)}}
function card(n){const d=document.createElement("div");d.className="rt";const draw=()=>{const r=g("rate",{})[n]||{};
  d.innerHTML="<p></p><div class='a'>"+[1,2,3,4,5,6,7,8,9,10].map(i=>"<button data-s='"+i+"'"+(r.s===i?" class='on'":"")+">"+i+"</button>").join("")+"</div><small><span>leicht</span><span>sehr schwer</span></small><div class='b'>"+WO.map(w=>"<button data-w='"+w[1]+"'"+(r.w===w[1]?" class='on'":"")+">"+w[0]+"</button>").join("")+"</div>";
  d.firstChild.textContent=r.s&&r.w?"✓ Danke! "+n:"Wie schwer war: "+n+"?"};
  d.onclick=e=>{const b=e.target.closest("button");if(!b)return;e.stopPropagation();if(b.dataset.s)set(n,"s",+b.dataset.s);else set(n,"w",b.dataset.w);draw()};draw();return d}
// Liste am Ende: alles aus diesem Workout, was noch keine Bewertung hat
function liste(N,open){N=[...new Set(N)].filter(offen);if(!N.length)return null;const d=document.createElement("details");d.open=!!open;d.style.cssText="margin:0 0 16px;text-align:left";d.innerHTML="<summary style='font-size:16px;font-weight:700;padding:10px 0;cursor:pointer'>📊 Übungen bewerten ("+N.length+")</summary><p style='font-size:13px;color:#9aa3b2;margin:0 0 8px'>Freiwillig. Hilft beim Plan für die nächsten Wochen.</p>";N.forEach(n=>d.appendChild(card(n)));return d}
let busy=false;async function flush(){if(busy||typeof api!=="function"||!token||!navigator.onLine)return;const Q=g("rateQ",[]);if(!Q.length)return;busy=true;const T=Q.slice(0,30),R=g("rate",{});
  try{const r=await api("feedback",{token,kind:"idee",text:"ÜBUNGEN BEWERTET\n"+T.map(n=>n+": "+(R[n].s?R[n].s+"/10":"–")+", "+(R[n].w||"–")).join("\n")});if(r&&r.ok){const q=g("rateQ",[]);p("rateQ",q.filter(n=>!T.includes(n)||(g("rate",{})[n]||{}).t!==R[n].t))}}catch(e){}busy=false}
window.RATE={card,liste,flush,offen};
if(typeof enter!=="function"||typeof finish!=="function"||!document.getElementById("run"))return;
const nm=k=>EX[k]?EX[k].n.split(" – ")[0]:"",weg=()=>document.querySelectorAll("#run .rt,#done .rtL").forEach(x=>x.remove());
const _e=enter;enter=function(){const r=_e.apply(this,arguments);try{weg();const st=steps[idx],v=steps[idx-1];if(st&&st.type==="rest"&&v&&v.type==="work"){const n=nm(v.ex),nx=steps.slice(idx+1).find(x=>x.type==="work");if(n&&!(nx&&nm(nx.ex)===n&&nx.ex!==v.ex)&&offen(n)&&!isStretch(v.ex))document.querySelector("#run .ctl").before(card(n))}}catch(e){console.error(e)}return r};
const _f=finish;finish=function(){const N=steps.filter(s=>s.type==="work"&&!isStretch(s.ex)).map(s=>nm(s.ex)).filter(Boolean);const r=_f.apply(this,arguments);try{weg();const l=liste(N);if(l){l.classList.add("rtL");document.getElementById("doneMs").before(l)}}catch(e){console.error(e)}setTimeout(flush,9e4);return r};
["bBack","bMore","bNext"].forEach(i=>{const b=document.getElementById(i);if(b)b.addEventListener("click",()=>setTimeout(flush,1500))});
window.addEventListener("message",e=>{if(e.origin===location.origin&&e.data==="kb-zu")setTimeout(flush,1500)});
setTimeout(flush,2e4);
})();
