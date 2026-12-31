// CYF – Übung einzeln anpassen (29.11.2026)
// In der Pause nach einer Halteübung: „zu leicht +10/+20/+30 s“ oder „zu schwer −10 s“ – gilt sofort für die restlichen Runden.
// Länger kann man fürs nächste Mal merken (unter „Mehr“ zurücksetzen). Kürzer gilt nur heute und zählt als „Leicht“ (+2).
(function(){
let ADJ=ls("adj",{});if(!ADJ||typeof ADJ!=="object")ADJ={};
const saveAdj=()=>lsSet("adj",ADJ);
const AE=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nm=f=>{const k=Object.keys(EX).find(x=>famOf(x)===f);return k?EX[k].n.replace(/ – .*/,"").replace(/ \((links|rechts)\)/i,""):f};
const st0=document.createElement("style");st0.textContent="#adjP{display:none;margin:-6px auto 14px;max-width:420px;background:#ffffff0d;border-radius:14px;padding:10px 12px;font-size:14px}#adjP .row{gap:6px;justify-content:center;flex-wrap:wrap;margin-top:6px}#adjP button{border:1px solid #2a2e37;background:transparent;color:var(--fg);border-radius:10px;padding:7px 11px;font-size:14px}#adjP button.on{border-color:var(--acc);color:var(--acc)}#adjP .nt{color:var(--mut);font-size:12.5px;margin-top:6px}";document.head.appendChild(st0);
const P=document.createElement("div");P.id="adjP";const nx=$("next");if(nx)nx.after(P);
// gespeicherte Verlängerungen beim Aufbau des Workouts einrechnen (nur Plan-Workouts A/B/Kurztag)
if(typeof build==="function"){const _b=build;build=function(k){const s=_b(k);if(isPlan(k))s.forEach(st=>{if(st.type==="work"&&EX[st.ex]&&EX[st.ex].hold){const a=+ADJ[famOf(st.ex)]||0;if(a>0){st.sec+=a;st.adj=a}}});return s}}
let cur=null; // {f, d, i}
function apply(f,d){let changed=0,short=0;
  for(let i=idx+1;i<steps.length;i++){const s=steps[i];if(s.type!=="work"||famOf(s.ex)!==f)continue;
    if(d>0){s.sec+=d;s.xa=(s.xa||0)+d;changed++}
    else{const min=Math.max(10,Math.round((s.base||s.sec)*.7/5)*5),n=Math.max(min,s.sec+d),cut=s.sec-n;if(cut<=0)continue;s.sec=n;s.xa=(s.xa||0)-cut;changed++;short=1;
      const r=steps[i+1]&&steps[i+1].type==="rest"?steps[i+1]:steps[i-1]&&steps[i-1].type==="rest"?steps[i-1]:null;if(r)r.sec+=cut}} // gesparte Zeit wandert in die Pause (Schummel-Schutz bleibt gültig)
  if(short&&!easy){easy=1;const b=$("bEasy");if(b)b.style.display="none"}
  try{render();saveRun()}catch(e){}
  return {changed,short}}
function show(){const st=steps[idx],pv=steps[idx-1];
  if(!running||!st||st.type!=="rest"||!pv||pv.type!=="work"||!EX[pv.ex]||!EX[pv.ex].hold||!isPlan(curW)){P.style.display="none";cur=null;return}
  const f=famOf(pv.ex),more=steps.slice(idx+1).some(s=>s.type==="work"&&famOf(s.ex)===f);
  if(!cur||cur.i!==idx)cur={f,d:0,i:idx};
  const sv=+ADJ[f]||0;
  P.innerHTML='<b>Wie war '+AE(nm(f))+'?</b>'+(sv?' <span class="nt">(gespeichert: +'+sv+' s)</span>':'')
   +'<div class="row"><button data-d="-10" class="'+(cur.d===-10?"on":"")+'">😮‍💨 zu schwer −10 s</button><button data-d="10" class="'+(cur.d===10?"on":"")+'">+10 s</button><button data-d="20" class="'+(cur.d===20?"on":"")+'">+20 s</button><button data-d="30" class="'+(cur.d===30?"on":"")+'">💪 +30 s</button></div>'
   +'<div class="nt" id="adjN">'+(cur.d?(cur.msg||""):more?'Gilt sofort für die restlichen Runden.':'Kommt heute nicht mehr dran – „länger“ kannst du fürs nächste Mal merken.')+'</div>'
   +(cur.d>0?'<div class="row"><button id="adjS">📌 Fürs nächste Mal merken (+'+(sv+cur.d)+' s)</button></div>':'');
  P.style.display="block";
  P.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const d=+b.dataset.d;if(cur.d)return toast("Schon angepasst – in der nächsten Pause geht's weiter");
    const r=apply(f,d);cur.d=d;
    cur.msg=d<0?(r.changed?"Restliche Runden 10 s kürzer – das Workout zählt jetzt als „Leicht“ (+2). Die gesparte Zeit wird Pause.":"Kürzer geht nicht mehr – du bist schon bei der leichtesten Stufe."):(r.changed?"Restliche Runden "+d+" s länger. Stark! 💪":"Heute keine Runde mehr – fürs nächste Mal merken?");
    show()});
  const sb=P.querySelector("#adjS");if(sb)sb.onclick=()=>{ADJ[f]=Math.min(120,(+ADJ[f]||0)+cur.d);saveAdj();cur.msg="📌 Gemerkt: "+nm(f)+" ab jetzt +"+ADJ[f]+" s. Zurücksetzen unter „Mehr“.";cur.d=-99;show();listRender()}}
if(typeof enter==="function"){const _e=enter;enter=function(){_e.apply(this,arguments);show()}}
if(typeof stop==="function"){const _s=stop;stop=function(){P.style.display="none";return _s.apply(this,arguments)}}
if(typeof finish==="function"){const _f=finish;finish=function(){P.style.display="none";return _f.apply(this,arguments)}}
// Liste unter „Mehr“: gemerkte Anpassungen ansehen und zurücksetzen
const card=document.createElement("div");card.className="card";card.id="adjCard";
const tm=$("tab-more");if(tm)tm.insertBefore(card,tm.firstChild?tm.firstChild.nextSibling:null);
function listRender(){const ks=Object.keys(ADJ).filter(k=>+ADJ[k]>0);card.style.display=ks.length?"":"none";// 13.12.2026: leer = ausgeblendet
  card.innerHTML='<h3>🎚️ Meine Übungs-Anpassungen</h3>'+(ks.length?ks.map(k=>'<div class="tst"><span>'+AE(nm(k))+'</span><b>+'+ADJ[k]+' s <a href="#" data-r="'+AE(k)+'" style="color:var(--mut);font-weight:400;margin-left:6px">zurücksetzen</a></b></div>').join("")
   :'<p class="note" style="margin:0">Noch keine. Im Workout siehst du in der Pause nach einer Halteübung „+10 / +20 / +30 s“ – das kannst du fürs nächste Mal merken.</p>');
  card.querySelectorAll("[data-r]").forEach(a=>a.onclick=e=>{e.preventDefault();delete ADJ[a.dataset.r];saveAdj();listRender();toast("Zurückgesetzt")})}
listRender();window.adjData=()=>ADJ;
})();
