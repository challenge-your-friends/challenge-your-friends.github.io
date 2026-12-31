// ---------- Übungs-Erklärungen ----------
const INFO={
 push:{so:["Hände etwas breiter als schulterbreit, Körper gestreckt wie beim Plank.","Langsam absenken, bis die Brust eine Faust über dem Boden ist.","Genau dort halten – nicht ablegen."],
  key:"Unten halten und dabei <b>aktiv den Boden wegdrücken</b>, als wolltest du hoch – nur ohne dich zu bewegen.",
  wi:["Ellbogen etwa 45° am Körper, nicht seitlich abspreizen","Bauch und Po fest – Hüfte weder durchhängen noch hochstrecken","Blick leicht vor die Hände, Nacken lang","Weiteratmen, nie die Luft anhalten"],
  fe:["Hohlkreuz / durchhängende Hüfte","Zu hoch halten – je tiefer, desto mehr bringt es"],
  lv:"Leichter: auf den Knien oder Hände erhöht (Sofa, Tisch). Schwerer: tiefer halten, Füße erhöht."},
 split:{so:["Großer Schritt nach vorne, Füße hüftbreit (wie auf Schienen, nicht auf einer Linie).","Gerade nach unten absenken, bis das hintere Knie knapp über dem Boden ist.","Dort halten. Danach Seite wechseln."],
  key:"<b>Unten bleiben</b> – das hintere Knie schwebt knapp über dem Boden. In der gedehnten Position bringt Halten am meisten.",
  wi:["Vorderes Knie über dem Fuß, nicht nach innen kippen","Gewicht auf der vorderen Ferse","Oberkörper aufrecht, Bauch fest"],
  fe:["Schritt zu kurz – vorderes Knie schiebt weit über die Zehen","Hinteres Knie ablegen"],
  lv:"Leichter: weniger tief, an Wand oder Stuhl festhalten. Schwerer: tiefer und länger halten."},
 bridge:{so:["Rückenlage, Füße hüftbreit nah am Po aufstellen, Arme neben dem Körper.","Po hochdrücken, bis Schultern, Hüfte und Knie eine Linie bilden.","Oben halten und den Po fest zusammenkneifen."],
  key:"Die Kraft kommt aus dem <b>Po</b>, nicht aus dem unteren Rücken. Drück über die Fersen.",
  wi:["Rippen unten lassen – kein Hohlkreuz","Knie zeigen nach vorne, nicht auseinanderfallen lassen","Gleichmäßig atmen"],
  fe:["Hüfte zu hoch – dann arbeitet der Rücken statt der Po","Krampf hinten im Oberschenkel: Füße näher an den Po"],
  lv:"Schwerer: ein Bein gestreckt in die Luft (einbeinig)."},
 plank:{so:["Unterarme auf den Boden, Ellbogen genau unter den Schultern.","Auf die Zehen, Körper gestreckt.","Halten: Kopf bis Ferse eine Linie."],
  key:"<b>Bauch fest wie vor einem Schlag</b> und Po anspannen. Zieh die Ellbogen gedanklich Richtung Füße – dann wird's richtig hart.",
  wi:["Hüfte nicht durchhängen und nicht zum Dach strecken","Blick zum Boden, Nacken lang","Ruhig weiteratmen"],
  fe:["Luft anhalten","Nur ‚absitzen' statt aktiv Spannung halten"],
  lv:"Leichter: auf den Knien oder 4 × 30 s statt am Stück. Schwerer: länger halten, ein Bein anheben."},
 burst:{so:["In den Türrahmen stellen, stabil schulterbreit stehen.","Hände oder Unterarme auf Schulterhöhe innen an beide Seiten des Rahmens legen.","Auf ‚Los': <b>in ca. 1 Sekunde von 0 auf 100 %</b> – explosiv mit maximaler Kraft nach außen drücken, als wolltest du den Rahmen sprengen.","Die volle Kraft 3–5 Sekunden halten, dann komplett locker lassen."],
  key:"Es geht um <b>maximale Kraft, so schnell wie möglich</b> – nicht um langsames Hochfahren. Jeder Burst ist ein 100-%-Versuch.",
  wi:["Beim Drücken kräftig ausatmen – nicht pressen, nie die Luft anhalten","Bauch fest, Knie leicht gebeugt, sicherer Stand","Pause zwischen den Bursts voll nutzen","Tür zu eng für deine Arme? Ellbogen anwinkeln und mit Unterarmen oder Ellbogen nach außen drücken – eine breitere Tür brauchst du nicht"],
  fe:["Kraft langsam aufbauen (dann ist es nur Halten)","Mit halber Kraft drücken"],
  lv:"Alternative ohne Türrahmen: Handtuch mit beiden Händen explosiv auseinanderreißen. Bei Bluthochdruck vorher ärztlich abklären."},
 hollow:{so:["Rückenlage, Arme Richtung Füße strecken.","Unteren Rücken fest in den Boden drücken.","Schultern und Kopf leicht anheben, Beine anheben – Knie angewinkelt für den Anfang.","So halten."],
  key:"Der <b>untere Rücken bleibt am Boden</b>. Das ist die ganze Übung – hebt er ab, ist es zu schwer.",
  wi:["Kinn leicht Richtung Brust","Bauch flach ziehen","Weiteratmen"],
  fe:["Hohlkreuz – dann Beine höher oder Knie mehr beugen"],
  lv:"Schwerer: Beine strecken und tiefer halten, Arme über den Kopf."},
 side:{so:["Auf die Seite legen, Ellbogen genau unter die Schulter.","Beine gestreckt übereinander (oder Knie am Boden).","Hüfte hochdrücken, bis der Körper eine gerade Linie ist. Obere Hand an die Hüfte.","Halten, danach Seite wechseln."],
  key:"<b>Hüfte oben lassen</b> – sie darf weder durchsacken noch nach hinten wegknicken.",
  wi:["Schulter weg vom Ohr drücken","Bauch und Po fest","Weiteratmen"],
  fe:["Hüfte hängt durch","Oberkörper kippt nach vorne"],
  lv:"Leichter: untere Knie am Boden. Schwerer: oberes Bein anheben."},
 yhold:{so:["Bauchlage, Stirn knapp über dem Boden.","Arme schräg nach vorne als Y ausstrecken, Daumen zeigen nach oben.","Arme und Brust nur wenige Zentimeter anheben.","Oben halten."],
  key:"Schulterblätter <b>nach hinten-unten ziehen</b>. Die Kraft kommt aus dem oberen Rücken – genau der, der beim Sitzen schwach wird.",
  wi:["Nacken lang, Blick zum Boden","Lieber niedrig und sauber als hoch","Beine bleiben am Boden"],
  fe:["Kopf in den Nacken","Zu hoch reißen – dann arbeitet der untere Rücken"],
  lv:"Leichter: Arme als W anwinkeln. Schwerer: kleine Wasserflaschen in die Hände."},
 hip:{so:["Halbkniestand: hinteres Knie auf ein Kissen, vorderer Fuß vorne aufgestellt (Knie ca. 90°).","Po der hinteren Seite fest anspannen, Becken leicht aufrichten.","Hüfte langsam nach vorne schieben, bis es vorne in der Leiste zieht.","Halten, ruhig atmen. Dann Seite wechseln."],
  key:"<b>Po anspannen</b> ist der Schlüssel. Ohne Po-Spannung landest du im Hohlkreuz und dehnst nichts.",
  wi:["Oberkörper aufrecht","Nur so weit, dass es angenehm zieht","Plus: Arm der Kniestand-Seite nach oben strecken"],
  fe:["Ins Hohlkreuz fallen","Nach vorne lehnen statt Hüfte schieben"],
  lv:"Das ist das Gegenmittel zum vielen Sitzen."},
 chest:{so:["Mitten in den Türrahmen stellen.","Beide Unterarme hochkant links und rechts an den Rahmen legen – Ellbogen auf Schulterhöhe, Hände zeigen nach oben (wie ein Torwart).","Mit einem Bein einen kleinen Schritt nach vorne durch die Tür machen.","Die Arme bleiben am Rahmen, der Oberkörper schiebt sich nach vorne – es zieht in der Brust. Halten, ruhig atmen."],
  key:"Die Dehnung kommt vorne in <b>Brust und Schulter</b>. Nur so weit nach vorne, dass es angenehm zieht.",
  wi:["Schultern nicht hochziehen","Brust raus, Bauch leicht fest – kein Hohlkreuz","Kribbeln in der Hand: Ellbogen etwas tiefer"],
  fe:["Zu großer Schritt, in die Dehnung fallen lassen"],
  lv:"Geht auch einarmig, dann Seite wechseln."}
};
Object.assign(INFO,{
 palms:{so:["Aufrecht stehen oder sitzen.","Handflächen vor der Brust aneinanderlegen, Ellbogen auf Brusthöhe.","Mit voller Kraft gegeneinander drücken und halten."],key:"Du spürst es in der <b>Brust</b>. Drück so fest, als wolltest du eine Walnuss knacken.",wi:["Schultern unten lassen","Ausatmen beim Drücken, nicht pressen"],fe:["Nur halbe Kraft","Schultern zu den Ohren ziehen"],lv:"Schwerer: Hände etwas weiter vom Körper weg."},
 dips:{so:["🪑 Stabiler Stuhl oder Hocker ohne Rollen, am besten an die Wand gestellt.","Hände auf die vordere Stuhlkante, Finger nach vorne, Po vor den Stuhl.","Füße vor dir aufstellen, Knie ca. 90°.","Langsam absenken, bis die Ellbogen ca. 90° haben – dort halten."],key:"Trainiert die <b>Rückseite der Arme</b>. Nur so tief, wie die Schultern es schmerzfrei mitmachen.",wi:["Ellbogen zeigen nach hinten, nicht nach außen","Schultern weg von den Ohren","Rücken nah am Stuhl"],fe:["Zu tief – drückt auf die Schulter","Stuhl rutscht weg"],lv:"Leichter: weniger tief oder Füße näher ran. Bei Schulterschmerz sofort abbrechen."},
 pike:{so:["Aus dem Vierfüßlerstand Knie strecken und Po hoch: umgedrehtes V.","Hände schulterbreit, Kopf zwischen den Armen.","Schultern aktiv vom Boden wegdrücken und halten."],key:"Das ist eine <b>Schulterübung</b>. Gewicht deutlich auf die Hände bringen.",wi:["Knie dürfen leicht gebeugt sein","Rücken gerade, kein Rundrücken","Weiteratmen"],fe:["Gewicht nur auf den Füßen","Kopf in den Nacken"],lv:"Schwerer: Füße näher an die Hände. Bei Schulter- oder Handgelenkschmerz abbrechen."},
 wallsit:{so:["Mit dem Rücken an die Wand stellen, Füße etwa einen Schritt (ca. 50 cm) vor der Wand.","Runterrutschen, bis die Oberschenkel waagerecht sind.","Halten."],key:"<b>Knie über den Füßen</b>, Rücken komplett an der Wand.",wi:["Gewicht auf den Fersen","Arme nicht auf den Oberschenkeln abstützen"],fe:["Knie fallen nach innen","Zu hoch sitzen"],lv:"Leichter: weniger tief. Schwerer: tiefer oder ein Fuß leicht anheben."},
 squat:{so:["Füße schulterbreit, Zehen leicht nach außen.","Po nach hinten-unten, als würdest du dich auf einen Stuhl setzen.","So tief wie sauber möglich, Arme nach vorne – halten."],key:"<b>Brust hoch, Fersen am Boden</b>. In der tiefen Position bringt Halten am meisten.",wi:["Knie zeigen in Richtung Zehen","Rücken gerade"],fe:["Fersen heben ab","Rundrücken"],lv:"Leichter: an einem Türrahmen festhalten."},
 calf:{so:["Hände leicht an die Wand.","Ganz hoch auf die Zehenspitzen.","Oben halten."],key:"<b>So hoch wie möglich</b> – die oberste Position ist die, die zählt.",wi:["Knie gestreckt","Gewicht über dem großen Zeh"],fe:["Langsam absinken lassen"],lv:"Schwerer: einbeinig, oder auf einer Treppenstufe."},
 bridge1:{so:["Wie die normale Bridge: Rückenlage, Füße aufstellen.","Ein Bein gestreckt anheben.","Mit dem anderen Bein den Po hochdrücken, bis Schulter, Hüfte und das gestreckte Bein eine Linie sind.","Halten, Hüfte nicht seitlich abkippen lassen."],key:"Doppelt so viel Arbeit für <b>eine Po-Seite</b>. Hüfte gerade halten.",wi:["Über die Ferse drücken","Bauch fest"],fe:["Hüfte kippt zur Seite"],lv:"Leichter: gestrecktes Bein nur knapp über dem Boden."},
 row:{so:["Rückenlage, Knie angewinkelt, Füße auf dem Boden.","Arme neben dem Körper, Ellbogen 90° angewinkelt, Unterarme zeigen nach oben.","Ellbogen fest in den Boden drücken, bis sich der obere Rücken und die Brust ein Stück vom Boden heben.","Schulterblätter zusammenziehen und oben halten."],key:"Das ist dein <b>Rücken-Zug ohne Geräte</b>: Die Muskeln zwischen den Schulterblättern heben dich hoch.",wi:["Nur die Ellbogen drücken, nicht mit dem Bauch hochkommen","Nacken lang, Kinn leicht zur Brust","Weiteratmen"],fe:["Schultern zu den Ohren ziehen","Hohlkreuz statt oberer Rücken"],lv:"Schwerer: Beine gestreckt oder länger halten."},
 tw:{so:["Bauchlage wie beim Y-Halten.","Arme anwinkeln wie ein W: Ellbogen neben den Rippen, Hände neben dem Kopf.","Ellbogen Richtung Hüfte ziehen und Arme plus Brust leicht anheben – halten."],key:"Die Muskeln <b>zwischen den Schulterblättern</b> arbeiten – genau das Gegenmittel zum Rundrücken.",wi:["Daumen zeigen nach oben","Blick zum Boden"],fe:["Kopf in den Nacken","Zu hoch reißen"],lv:"Im Workout im Wechsel: Y – W – Y."},
 birddog:{so:["Vierfüßlerstand: Hände unter den Schultern, Knie unter der Hüfte.","Einen Arm nach vorne und das gegenüberliegende Bein nach hinten strecken.","Rücken gerade wie ein Tisch – halten."],key:"<b>Nicht wackeln</b>: Stell dir ein volles Glas Wasser auf deinem Rücken vor.",wi:["Bauch fest","Bein nur bis auf Rückenhöhe heben"],fe:["Hohlkreuz","Hüfte dreht auf"],lv:"Leichter: erst nur das Bein heben."},
 deadbug:{so:["Rückenlage, Arme senkrecht nach oben, Beine angewinkelt in der Luft (Knie 90°).","Unteren Rücken fest in den Boden drücken.","Einen Arm nach hinten und das gegenüberliegende Bein nach vorne lang machen – halten.","Dann Seitenwechsel: anderer Arm, anderes Bein."],key:"Der <b>untere Rücken bleibt am Boden</b>, sonst Bein höher halten.",wi:["Langsam und kontrolliert","Weiteratmen"],fe:["Hohlkreuz"],lv:"Leichter: nur das Bein bewegen."},
 table:{so:["Rückenlage auf den Unterarmen, Ellbogen unter den Schultern.","Beine gestreckt, Fersen am Boden.","Po hoch, bis der Körper eine gerade Linie ist – halten."],key:"Das ist die <b>umgedrehte Plank</b>: Po, Rücken und hintere Schultern arbeiten.",wi:["Bauch zur Decke","Kopf neutral"],fe:["Po hängt durch"],lv:"Leichter: Knie angewinkelt."}
});
Object.assign(INFO,{
 trow:{so:["Du brauchst ein normales Handtuch, ca. 1 m lang (kein Gästehandtuch). Wer groß ist, nimmt ein Duschtuch (ca. 140 cm).","Auf den Boden setzen, Knie leicht gebeugt, Rücken gerade.","Handtuch um beide Fußsohlen legen und die Enden greifen.","Ellbogen eng am Körper nach hinten ziehen – die Füße halten dagegen.","Schulterblätter zusammenziehen und mit voller Kraft halten."],key:"Nichts bewegt sich, aber <b>Lat, Bizeps und der mittlere Rücken</b> ziehen voll. Stell dir vor, du ruderst gegen einen festgebundenen Kahn.",wi:["Brust raus, nicht in den Rundrücken sinken","Schultern weg von den Ohren","Ausatmen beim Ziehen, weiteratmen"],fe:["Mit dem Oberkörper nach hinten lehnen statt mit den Armen ziehen","Beine komplett durchstrecken und Rundrücken"],lv:"Leichter: mit weniger Kraft ziehen. Schwerer: Handtuch kürzer greifen und Ellbogen weiter nach hinten."},
 curl:{so:["Handtuch längs nehmen, mindestens 1 m lang. Mit beiden Füßen auf ein Ende stellen.","Das andere Ende mit beiden Händen greifen, Handflächen nach oben.","Ellbogen am Körper, Unterarme möglichst waagerecht. Ist das Handtuch zu kurz, die Knie etwas beugen.","Mit voller Kraft nach oben ziehen und halten."],key:"Der <b>Bizeps</b> arbeitet gegen dein eigenes Körpergewicht – das Handtuch gibt nicht nach.",wi:["Ellbogen bleiben eng am Körper","Aufrecht stehen, Bauch fest","Handgelenke gerade"],fe:["Schultern hochziehen","Ins Hohlkreuz lehnen"],lv:"Schwerer: Handtuch kürzer greifen. Auch einarmig möglich."},
 tpull:{so:["Normales Handtuch (ca. 1 m lang) schulterbreit greifen, Arme vor der Brust, Ellbogen leicht gebeugt.","Mit voller Kraft auseinanderziehen, als wolltest du es zerreißen.","Schulterblätter zusammenziehen und halten."],key:"Trainiert <b>hintere Schulter und oberen Rücken</b> – das Gegenstück zum Hände pressen.",wi:["Schultern unten lassen","Brust raus","Weiteratmen"],fe:["Nur mit den Händen ziehen statt aus dem Rücken","Schultern zu den Ohren"],lv:"Variante: Handtuch über dem Kopf auseinanderziehen."}
});
function renderExList(){const seen={};$("exList").innerHTML=Object.keys(EX).filter(k=>{if(EX[k].lib)return false;const s=String(SKMAP[k]).replace(/_m$/,"");if(seen[s])return false;return seen[s]=1}).map(k=>'<div data-k="'+k+'"><svg class="sk exsk" data-k="'+k+'" viewBox="0 0 200 110">'+skSvg(k,"s")+'</svg><b>'+EX[k].n.replace(/ – .*/,"")+'</b><small>Erklärung ›</small></div>').join("");
  $("exList").querySelectorAll("div[data-k]").forEach(el=>el.onclick=()=>showDetail(el.dataset.k))}
const li=a=>a.map(x=>'<li>'+x+'</li>').join("");
let exdLoop=0;
const poseFam=k=>String(SKMAP[k]||"").replace(/_m$/,"");
function exTimes(k){const fam=poseFam(k),out=[];["A","B","K"].forEach(w=>{const s=W[w].s,hit=[];s.forEach((x,i)=>{if(poseFam(x[0])===fam)hit.push({sec:x[1],rest:i<s.length-1?x[2]:0,side:/[LR]$/.test(x[0])})});if(!hit.length)return;
  const side=hit[0].side,n=side?hit.length/2:hit.length,secs=[...new Set(hit.map(x=>x.sec))].join("/"),rs=[...new Set(hit.map(x=>x.rest).filter(r=>r>0))];
  out.push("<li><b>"+W[w].t+":</b> "+(n>1?n+" × ":"")+secs+" s"+(side?" pro Seite":"")+(rs.length?" · danach "+rs.join(" bzw. ")+" s Pause":" · letzte Übung, danach Schluss")+"</li>")});
  return out.length?'<h4>Dauer im Workout</h4><ul>'+out.join("")+'</ul><p class="note" style="font-size:13px">Leichte Variante: kürzer halten, länger Pause. Extra-Sekunden kommen obendrauf.</p>':""}
function showDetail(k){const e=EX[k];if(!e)return;let I=INFO[poseFam(k)];
  // 13.12.2026: Workout-/Rekord-Übungen haben eigene Texte – nicht die Erklärung der Halte-Übung mit gleicher Figur zeigen
  if(e.lib){if(!UBA[k]&&window.spInfo&&spInfo(k))return;I={own:1,key:"",so:[String(e.c||"").replace(/^So geht's:\s*/,"")],wi:[],fe:[]}}
  if(!I)return;
  const P0=POSE[SKMAP[k]],one=!UBA[k]&&P0&&(P0.fr||P0.top),l2=UBA[k]&&/^(ubpj|ubst|bb4|bb6|bc2|bc4|bc5)$/.test(k)?"von vorne":"von der Seite";
  $("exdBody").innerHTML='<h2>'+e.n.replace(/ – .*/,"")+'</h2><div style="display:grid;grid-template-columns:'+(one?'1fr':'1fr 1fr')+';gap:6px"><div><svg class="sk" id="exdSk" viewBox="0 0 200 110"></svg><div class="note" style="text-align:center;margin:0">'+(one?(P0.top?"von oben":"von vorne"):"schräg")+'</div></div>'+(one?'':'<div><svg class="sk" id="exdSk2" viewBox="0 0 200 110"></svg><div class="note" style="text-align:center;margin:0">'+l2+'</div></div>')+'</div><div class="note" style="text-align:center">grün = rechter Arm/rechtes Bein · blasser = hinten · Nase = Blickrichtung</div>'+
   (I.key?'<div class="key">💡 '+I.key+'</div>':'')+(I.own?'':exTimes(k))+'<h4>So geht\'s</h4>'+(I.so.length>1?'<ol>'+li(I.so)+'</ol>':'<p>'+I.so[0]+'</p>')+(I.wi.length?'<h4>Darauf kommt es an</h4><ul>'+li(I.wi)+'</ul>':'')+(I.fe.length?'<h4>Typische Fehler</h4><ul>'+li(I.fe)+'</ul>':'')+(I.lv?'<h4>Varianten</h4><p class="note" style="font-size:14px">'+I.lv+'</p>':'');
  $("exd").style.display="block";$("exd").scrollTop=0;
  cancelAnimationFrame(exdLoop);const P=POSE[SKMAP[k]],t0=performance.now();
  const f=now=>{if($("exd").style.display==="none")return;const x=loopX(now-t0);$("exdSk").innerHTML=UBA[k]?ubFrame(k,now):skDraw(P,lerpP(P.s,P.e,x),x>.99);if($("exdSk2"))$("exdSk2").innerHTML=UBA[k]&&window.ubFrameSide?ubFrameSide(k,now):P?(window.skDrawOld||skDraw)(P,lerpP(P.s,P.e,x),x>.99):"";exdLoop=requestAnimationFrame(f)};exdLoop=requestAnimationFrame(f)}
$("exdX").onclick=$("exdX2").onclick=()=>{$("exd").style.display="none";cancelAnimationFrame(exdLoop)};
$("runSk").onclick=()=>{const st=steps[idx];if(running&&st)showDetail(st.ex)};
function singleSec(k){for(const w of ["A","B","K"]){const f=W[w].s.find(x=>x[0]===k);if(f)return f[1]}return 30}
function renderPick(){$("pickList").innerHTML=Object.keys(EX).filter(k=>!EX[k].lib).map(k=>'<div data-k="'+k+'"><svg class="sk pksk" data-k="'+k+'" viewBox="0 0 200 110">'+skSvg(k,"e")+'</svg><b>'+EX[k].n+'</b><small><span data-i="'+k+'">ℹ️ Erklärung</span> · '+singleSec(k)+' s</small></div>').join("");
  $("pickList").querySelectorAll("div[data-k]").forEach(el=>el.onclick=ev=>{const k=el.dataset.k;if(ev.target.dataset&&ev.target.dataset.i){showDetail(k);return}
    $("pick").style.display="none";const sec=singleSec(k);W.X={t:"Einzelübung",chair:k==="dips",s:k==="burst"?[["burst",5,15],["burst",5,15],["burst",5,0]]:[[k,sec,0]]};startChk("X")})}
$("bSingle").onclick=()=>{renderPick();$("pick").style.display="block";$("pick").scrollTop=0};$("pickX").onclick=()=>{$("pick").style.display="none"};
function loopX(t){const ms=t%4000;let x;if(ms<800)x=ms/800;else if(ms<2800)x=1;else if(ms<3600)x=1-(ms-2800)/800;else x=0;return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
let exLoop=0;
function animExList(){cancelAnimationFrame(exLoop);const t0=performance.now();const els=[...document.querySelectorAll(".exsk")];
  let last=-1e9;const vis=el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
  const f=now=>{if($("help").style.display==="none")return;if(now-last>=50){last=now;const x=loopX(now-t0);
    els.forEach(el=>{if(!vis(el))return;const P=POSE[SKMAP[el.dataset.k]];el.innerHTML=skDraw(P,lerpP(P.s,P.e,x),x>.99)})}
    exLoop=requestAnimationFrame(f)};exLoop=requestAnimationFrame(f)}
function showHelp(){renderExList();$("help").style.display="block";animExList();$("help").scrollTop=0}
$("bHelp").onclick=showHelp;$("helpX").onclick=$("helpX2").onclick=()=>{$("help").style.display="none";lsSet("helpSeen",1)};

