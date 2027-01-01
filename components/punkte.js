// ---------- Punkte ----------
// Flammen erst ab 3 Workouts in Folge: "4🔥"
const flame=n=>n>=3?n+"🔥":String(n);
// Flammen verloren – einmal melden (Nachholen rettet die Serie noch)
function lostCheck(st){const L=st.lost;if(!L||L.k<addDays(todayK(),JAN()?-3:-2)||ls("lostSeen","")===L.k||st.streak>=3)return;lsSet("lostSeen",L.k);
  setTimeout(()=>autoTry(()=>ask("😢 <b>Flammen verloren!</b><br>Deine Serie von <b>"+L.n+"🔥</b> ist gerissen."+(canMkSoon(L.k)?"<br><br>💡 Noch zu retten: heute dein Workout machen und danach eins zum Nachholen – dann brennt die Serie weiter.":"<br><br>Kopf hoch – nach 3 Workouts in Folge brennt sie wieder. 💪"),()=>{},null,"Los geht's","Schließen")),600)}
const canMkSoon=k=>!JAN()&&addDays(k,1)===todayK();
// Wertung: Frauen bekommen auf "Leicht" die vollen Punkte; bei Punktgleichheit zählen zuerst die Normal-Workouts der Frauen, dann alle Normal-Workouts
function askG(){if(!state||!state.name||state.g)return;if($("modal").style.display==="flex"){setTimeout(askG,3000);return}
  APOP=true;ask("⚖️ <b>Für die faire Wertung:</b> Bist du eine Frau oder ein Mann?<br><small>Frauen bekommen auf „Leicht“ die vollen Punkte. Sonst wird nichts gespeichert.</small>",()=>setG("w"),()=>setG("m"),"Frau","Mann")}
function setG(v){state.g=v;lsSet("state",state);save();renderMenu()}
function compute(S,dez){
  if(!dez&&JAN())return janCompute(S||state);
  S=S||state;const tt=todayK();const t=tt>CH_END?CH_END:tt;let st0=S.start||START;if(tt>=CH_START&&st0<CH_START)st0=CH_START;let pts=0,streak=0,best=0,total=0,bonus=0,weekRun=0,lost=null,hard=0,owed=false,cbC=0,cbWk="",cbLast="";
  const log={};
  let k=st0;
  while(k<=t){
    const d=(S.days||{})[k],rest=isRest(k),past=k<t||tt>CH_END;
    if(d&&d.done){
      total++;
      const ez=d.e&&S.g!=="w"?1:0;if(!d.e&&d.at===k&&!rest)hard++;
      if(rest){pts+=1;log[k]="done";}
      else if(d.at===k){pts+=(3-ez)*(XMAS(k)?2:1);log[k]="done";}
      else{pts+=1-ez;log[k]="late";}
      if(!rest){streak++;weekRun++;
        // Comeback-Mission: nach einem verpassten Tag 3 Trainingstage in Folge = +3 zurück (1× pro Woche)
        if(owed&&streak>=3){owed=false;const wk=weekKey(k);if(wk!==cbWk){cbWk=wk;cbLast=k;cbC++;pts+=3}}}
    }else if(rest){log[k]="rest";}
    else if(past){pts-=3;log[k]="miss";if(streak>=3)lost={n:streak,k};streak=0;weekRun=0;owed=true;}
    else{log[k]="open";}
    if(rest&&!(d&&d.done)){}
    if(parse(k).getDay()===6){ if(weekRun>=6&&log[k]!=="open"){pts+=3;bonus++;} weekRun=0; }
    best=Math.max(best,streak);
    k=addDays(k,1);
  }
  let chp=0;Object.keys(S.ch||{}).forEach(x=>{const c=S.ch[x];if(c&&(c.at||"")>=st0&&(c.at||"")<=CH_END)chp+=(c.p||0)*(x.slice(0,2)==="d:"&&XMAS(c.at)?2:1)});pts+=chp;
  return {pts,streak,best,total,bonus,log,chp,lost,hard,cb:{on:owed,n:Math.min(streak,3),c:cbC,last:cbLast}};
}

// ---------- Punkte-Verlauf (gleiche Logik wie compute) – beim Antippen eines Namens im Ranking ----------
function ptsHist(S){
  if(JAN())return janCompute(S).ev.slice().sort((a,b)=>a.k<b.k?1:a.k>b.k?-1:0);
  const tt=todayK(),t=tt>CH_END?CH_END:tt;let st0=S.start||START;if(tt>=CH_START&&st0<CH_START)st0=CH_START;
  const WT=["So","Mo","Di","Mi","Do","Fr","Sa"],wd=k=>WT[parse(k).getDay()];
  const ev=[],add=(k,p,l,c)=>{if(p||c==="x")ev.push({k,p,l,c})},WN={A:"Workout Tag A",B:"Workout Tag B",K:"Kurztag-Workout",C:"Workout"},CH=S.ch||{};
  let streak=0,weekRun=0,owed=false,cbWk="",wkMiss=false;
  for(let k=st0;k<=t;k=addDays(k,1)){
    const d=(S.days||{})[k],rest=isRest(k),past=k<t||tt>CH_END,X=XMAS(k)?2:1;let open=false;
    if(d&&d.done){const ez=d.e&&S.g!=="w"?1:0,wn=(WN[d.w]||"Workout")+(ez?" (leicht)":"");
      if(rest)add(k,1,"Sonntags-Workout","w");
      else if(d.at===k)add(k,(3-ez)*X,wn+(X>1?" · 🎄 doppelt":""),"w");
      else{add(k,1-ez,wn+" – am "+wd(d.at)+" nachgeholt (statt −3)","w");add(k,0,"Workout am selben Tag: +"+3*X+" statt +"+(1-ez),"x")}
      if(!rest){streak++;weekRun++;if(owed&&streak>=3){owed=false;const wk=weekKey(k);if(wk!==cbWk){cbWk=wk;add(k,3,"Comeback (3 Tage in Folge)","b")}}}}
    else if(!rest){if(past){add(k,-3,"Training verpasst","m");add(k,0,"Workout: +"+3*X+" statt −3 (nachholen ging bis "+wd(addDays(k,1))+" für +1)","x");streak=0;weekRun=0;owed=true;wkMiss=true}else open=true}
    else if(past)add(k,0,"Sonntags-Workout freiwillig: +1","x");
    // Tages-Challenge des Tages
    const dc=CH["d:"+k],df=typeof dailyFor==="function"?dailyFor(k):null;
    if(past&&df&&k>=CH_START){if(!dc||dc.failed||!dc.p)add(k,0,"Tages-Challenge „"+df.n+"“: +"+(df.p||2)*X,"x");else if(dc.at!==k)add(k,0,"Tages-Challenge am selben Tag: +"+(df.p||2)*X+" statt +"+dc.p*X,"x")}
    if(parse(k).getDay()===6){if(weekRun>=6&&!open)add(k,3,"Volle Woche Mo–Sa","b");else if(addDays(k,-5)>=st0&&(past||k===t&&!open))add(k,0,"Volle Woche Mo–Sa: +3 (jeden Tag Mo–Sa trainieren)","x");weekRun=0;wkMiss=false}
  }
  const CN={"d:":"Tages-Challenge","w:":"Wochen-Challenge","e:":"Easter Egg","du":"Duell","g:":"Gruppen-Challenge"};
  Object.keys(CH).forEach(x=>{const c=CH[x];if(!c||!c.p||!c.at)return;const pre=x.slice(0,2),day=pre==="d:"?x.slice(2):c.at;if(day<st0||day>CH_END)return;
    const m=pre==="d:"&&XMAS(c.at)?2:1,ty=CN[pre]||"Challenge";
    add(day,c.p*m,ty+(c.n&&!/^Duell/.test(c.n)?": "+c.n:c.n?" – "+c.n.replace(/^Duell-Extrapunkt\s*/,""):"")+(pre==="d:"&&c.at!==day?" – am "+wd(c.at)+" nachgeholt":"")+(m>1?" · 🎄 doppelt":""),pre==="du"?"d":"c")});
  return ev.sort((a,b)=>a.k<b.k?1:a.k>b.k?-1:0);
}
function ptsHistHtml(S){
  const ev=ptsHist(S),real=ev.filter(e=>e.c!=="x"),sum=c=>real.filter(e=>c.includes(e.c)).reduce((s,e)=>s+e.p,0),tot=real.reduce((s,e)=>s+e.p,0),esc=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const WT=["So","Mo","Di","Mi","Do","Fr","Sa"],f=k=>{const d=parse(k);return WT[d.getDay()]+" "+k.slice(8,10)+"."+k.slice(5,7)+"."};
  const pp=p=>'<b style="color:'+(p<0?"#ff6b6b":"var(--acc)")+'">'+(p>0?"+":"")+p+'</b>';
  let h='<div class="note" style="margin:0 0 8px">'+[["w","💪 Workouts"],["c","⚡ Challenges"],["d","⚔️ Duelle"],["b","🎁 Boni"],["m","❌ Verpasst"]].filter(x=>x[0]==="w"||sum(x[0])).map(x=>x[1]+' '+pp(sum(x[0]))).join(' · ')+' = <b>'+tot+' Punkte</b></div>';
  const days=[...new Set(ev.map(e=>e.k))];
  h+=days.map(k=>{const es=ev.filter(e=>e.k===k&&e.c!=="x"),xs=ev.filter(e=>e.k===k&&e.c==="x"),ds=es.reduce((s,e)=>s+e.p,0);
    return '<div style="padding:7px 0;border-bottom:1px solid #2a2e37"><div class="row" style="justify-content:space-between"><b>'+f(k)+'</b>'+(es.length?pp(ds):'<b style="color:var(--mut)">0</b>')+'</div>'
     +es.map(e=>'<div class="row" style="justify-content:space-between;font-size:13px;color:var(--mut)"><span>'+esc(e.l)+'</span><span>'+(e.p>0?"+":"")+e.p+'</span></div>').join("")
     +(xs.length?'<div style="font-size:12px;color:var(--warn);margin-top:3px">Noch möglich gewesen:</div>'+xs.map(e=>'<div style="font-size:12px;color:var(--warn);opacity:.85">• '+esc(e.l)+'</div>').join(""):'')+'</div>'}).join("")||'<p class="sub">Noch keine Punkte.</p>';
  return h;
}
function userByName(n){const u=(typeof ALLU!=="undefined"?ALLU:[]).find(x=>x.name===n);if(!u)return null;return {days:u.days||{},ch:u.ch||{},start:u.start||START,g:u.me?state.g:u.g}}

// ---------- Meilensteine ----------
const MS=[
 {id:"w1",ic:"🎬",n:"Erster Schritt",d:"1. Workout",t:s=>s.total>=1,r:"Lob: Der schwerste Teil ist geschafft!"},
 {id:"s3",ic:"🔥",n:"Warmgelaufen",d:"3 Tage Serie",t:s=>s.best>=3,r:"Belohnung: Lieblingsgetränk ohne schlechtes Gewissen"},
 {id:"wk",ic:"📅",n:"Volle Woche",d:"Mo–Sa ohne Lücke",t:s=>s.bonus>=1,r:"+3 Bonus & Abend auf der Couch – verdient"},
 {id:"p10",ic:"⭐",n:"10 Punkte",d:"Punktestand 10",t:s=>s.pts>=10,r:"Belohnung: neues Trainings-Shirt"},
 {id:"w10",ic:"💪",n:"10 Workouts",d:"10 Einheiten gesamt",t:s=>s.total>=10,r:"Lob: Du bist nicht mehr der von letzter Woche"},
 {id:"s14",ic:"⚡",n:"Zwei Wochen am Stück",d:"14 Tage Serie",t:s=>s.best>=14,r:"Belohnung: Massage oder Sauna-Besuch"},
 {id:"p25",ic:"🥉",n:"25 Punkte",d:"Punktestand 25",t:s=>s.pts>=25,r:"Belohnung: schön essen gehen"},
 {id:"w25",ic:"🏋️",n:"25 Workouts",d:"25 Einheiten gesamt",t:s=>s.total>=25,r:"Steigerung auf +10 s freigeschaltet"},
 {id:"s30",ic:"🏅",n:"Ein Monat Disziplin",d:"30 Tage Serie",t:s=>s.best>=30,r:"Belohnung: neue Sportschuhe"},
 {id:"p50",ic:"🥈",n:"50 Punkte",d:"Punktestand 50",t:s=>s.pts>=50,r:"Belohnung: Kurzhanteln oder Klimmzugstange"},
 {id:"w50",ic:"🦾",n:"50 Workouts",d:"50 Einheiten gesamt",t:s=>s.total>=50,r:"Lob: Das ist jetzt Gewohnheit, kein Vorsatz mehr"},
 {id:"p100",ic:"🥇",n:"100 Punkte",d:"Punktestand 100",t:s=>s.pts>=100,r:"Belohnung: Wellness-Tag"},
 {id:"w100",ic:"👑",n:"100 Workouts",d:"100 Einheiten gesamt",t:s=>s.total>=100,r:"Legende. Zeit für ein neues, härteres Ziel"}
];
function checkMs(st){const neu=[];MS.forEach(m=>{if(m.t(st)&&!state.ms.includes(m.id)){state.ms.push(m.id);neu.push(m)}});return neu}

