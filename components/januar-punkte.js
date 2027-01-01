// ---------- Januar-Challenge 2027: Punkte (1.1.2027, Max) ----------
// Mo/Mi/Fr Pflicht (Klassik oder Kettlebell, ein Ranking), Di/Do/Sa Dehnen ohne Punkte, dazu ein Fokus-Workout pro Woche.
// Gespeichert nur vom Server in ch.jn: {l:{Tag:{at,w,e}}, f:{Wochenmontag:{at,w}}}. janCalc steht gleich in Code.gs (jan_).
const J_START="2027-01-04",J_END="2027-01-31";
const JAN=()=>todayK()>=J_START;
const janTag=k=>k>=J_START&&k<=J_END&&[1,3,5].includes(parse(k).getDay());
function janCalc(ch,g,start,tt,base){
  const J=(ch&&ch.jn)||{},L=J.l||{},F=J.f||{},t=tt>J_END?J_END:tt,y=addDays(t,-1),st0=start>J_START?start:J_START;
  let pts=0,streak=base||0,best=streak,total=0,pu=0,wk=0,bonus=0,lost=null;const log={},ev=[];
  const add=(k,p,c,l)=>{pts+=p;ev.push({k,p,c,l})};
  for(let k=J_START;k<=t;k=addDays(k,1)){
    const dow=parse(k).getDay();
    if(dow===1){wk=0;if(F[k]){total++;add(F[k].at,3,"c","Fokus-Workout der Woche")}}
    if(!janTag(k)){log[k]="rest";continue}
    if(k<st0){log[k]="rest";continue}
    const d=L[k];
    if(d){const ez=d.e&&g!=="w"?1:0,so=parse(d.at).getDay()===0,art=(d.w==="kb"?"Kettlebell":"Klassik")+(ez?" (leicht)":"");
      total++;wk++;streak++;best=Math.max(best,streak);if(d.at===k)pu++;
      add(k,(so?2:3)-ez,"w",art+(d.at===k?"":so?" – am Sonntag nachgeholt":" – am nächsten Tag nachgeholt"));log[k]=d.at===k?"done":"late"}
    else if(k<y){add(k,-2,"m","Training verpasst");if(streak>=3)lost={n:streak,k};streak=0;log[k]="miss"}
    else log[k]=k===t?"open":"pend";
    if(dow===5&&wk>=3){bonus++;add(k,2,"b","Alle 3 Trainings der Woche")}
  }
  Object.keys(ch||{}).forEach(x=>{const c=ch[x];if(x.slice(0,3)==="du:"&&c&&c.p&&c.at>=J_START&&c.at<=J_END)add(c.at,c.p,"d","Duell"+(c.n?" – "+String(c.n).replace(/^Duell-Extrapunkt\s*/,""):""))});
  return {pts,streak,best,total,pu,bonus,lost,log,ev}}
function janCompute(S){const r=janCalc(S.ch,S.g,S.start||START,todayK(),compute(S,1).streak);return Object.assign(r,{chp:0,hard:0,cb:{on:false,n:0,c:0,last:""}})}
// offener Sonntags-Nachholtag (Datum) oder ""
function janSo(ch,start,t){const L=((ch&&ch.jn)||{}).l||{};if(parse(t).getDay()!==0||t<J_START||t>J_END||Object.keys(L).some(k=>L[k].at===t))return "";
  for(let i=6;i>=1;i--){const k=addDays(t,-i);if(janTag(k)&&k>=(start||START)&&!L[k])return k}return ""}
// trägt ein Training ein – gleiche Regeln wie janFinish_ im Server
function janFinish(ch,start,w,id,t,ez){const J=ch.jn=ch.jn||{};J.l=J.l||{};J.f=J.f||{};const y=addDays(t,-1),D=()=>ez?{at:t,w:id,e:1}:{at:t,w:id};
  if(t<J_START||t>J_END)return "probe";
  if(w==="F"){const m=weekKey(t);if(J.f[m])return "extra";J.f[m]={at:t,w:id};return "fokus"}
  const ok=k=>janTag(k)&&k>=(start||START)&&!J.l[k];
  if(ok(t)){J.l[t]=D();return "today"}
  if(ok(y)){J.l[y]=D();return "nach"}
  const s=janSo(ch,start,t);if(s){J.l[s]=D();return "so:"+s}
  return "extra"}
const janAct=u=>{const J=(u.ch&&u.ch.jn)||{},a=[];["l","f"].forEach(x=>Object.keys(J[x]||{}).forEach(k=>a.push(J[x][k].at)));return a.sort()};
const janLast=(u,k)=>janAct(u).filter(x=>x<=k).pop()||"";
const janKick=(u,k)=>{const z=u.ch&&u.ch.kk;return !!z&&z>=J_START&&z<=k&&!janAct(u).some(d=>d>z&&d<=k)};
function janGrp(u,t){if(t>J_END)t=J_END;const l=janLast(u,t);if(!l)return {in:false,idle:-1,pz:false,cnt:false,never:true};
  const idle=dDiff(l,t);if(janKick(u,t))return {in:false,idle,pz:false,cnt:false,kick:true};
  const pz=pausedOn(u,t);return {in:pz||idle<=14,idle,pz,cnt:!pz&&idle<=7}}
// Gruppenpunkt: Pflichttag, den alle Aktiven geschafft haben (bis zum nächsten Tag)
function janGroupPts(list,t){let n=0;for(let k=J_START;k<=t&&k<=J_END;k=addDays(k,1)){if(!janTag(k))continue;const n1=addDays(k,1);
    const m=list.filter(u=>{const l=janLast(u,n1);return l&&dDiff(l,n1)<=8&&(u.start||START)<=k&&!pausedOn(u,k)&&!janKick(u,k)});
    if(m.length>=2&&m.every(u=>{const d=(((u.ch||{}).jn||{}).l||{})[k];return d&&d.at<=n1}))n++}return n}
