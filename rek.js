// ---------- Neue Posen für Rekorde & Dehnen ----------
const RWALL=x=>'<rect x="'+x+'" y="4" width="8" height="96" rx="2" fill="#6b5a45" stroke="none"/>';
const RTXT=(x,y,t)=>'<text x="'+x+'" y="'+y+'" fill="var(--warn)" stroke="none" font-size="10" font-weight="700" text-anchor="middle">'+t+'</text>';
const RPOSE={
 // V-Sitz / Boot (auch Klappmesser)
 boat:{s:{h:[30,92],f:[0,-1],t:[42,96,96,97],a:[44,96,66,98,88,98],a2:[46,97,68,99,90,99],g:[96,97,126,97,158,97,162,91],g2:[96,97,124,98,156,98,160,92]},
       e:{h:[74,52],f:[.9,-.3],t:[80,62,100,96],a:[80,64,96,60,112,56],a2:[82,65,98,61,114,57],g:[100,96,120,74,140,52,145,46],g2:[100,96,118,75,138,53,143,47]}},
 // Superman: Bauchlage, Arme und Beine hoch
 superman:{s:{h:[156,92],f:[.3,.95],t:[142,96,92,97],a:[142,96,164,97,188,97],a2:[140,96,162,96,186,96],g:[92,97,62,97,34,97,30,99],g2:[92,97,60,98,32,98,28,99]},
           e:{h:[154,83],f:[.5,.85],t:[140,88,92,97],a:[140,87,163,80,186,73],a2:[138,88,161,81,184,74],g:[92,97,64,92,36,86,31,86],g2:[92,97,62,93,34,87,29,87]},d2:'<polyline points="176,58 176,46" stroke="var(--warn)" stroke-width="3"/><polyline points="40,70 40,58" stroke="var(--warn)" stroke-width="3"/>'},
 // Handstand mit dem Rücken zur Wand
 hstand:{d:RWALL(152),s:{h:[146,84],f:[-.2,1],t:[140,72,112,48],a:[140,72,140,86,140,99],a2:[137,73,137,86,137,99],g:[112,48,100,72,90,96,84,99],g2:[112,48,98,73,88,97,82,99]},
         e:{h:[136,80],f:[-1,0],t:[140,70,143,40],a:[140,70,140,85,140,99],a2:[137,71,137,85,137,99],g:[143,40,145,22,147,8,148,3],g2:[143,40,144,22,145,8,146,3]}},
 // Einbeinstand (Front), Augen zu
 balance:{fr:1,s:{h:[100,18],f:[0,0],t:[100,28,100,62],a:[100,34,90,48,88,62],a2:[100,34,110,48,112,62],g:[100,62,96,80,94,99],g2:[100,62,104,80,106,99]},
          e:{h:[100,18],f:[0,0],t:[100,28,100,62],a:[100,34,82,34,64,34],a2:[100,34,118,34,136,34],g:[98,62,92,70,92,86],g2:[101,62,103,80,103,99]},d2:RTXT(100,6,"Augen zu!")},
 // Knie-Liegestütz
 puk:{s:{h:[164,54],f:[.55,.83],t:[150,62,108,80],a:[150,62,151,80,152,99],a2:[146,63,147,81,148,99],g:[108,80,84,98,64,88,60,85],g2:[108,80,82,98,62,89,58,86]},
      e:{h:[166,76],f:[.6,.8],t:[151,84,108,92],a:[151,84,133,91,150,99],a2:[147,85,129,92,146,99],g:[108,92,84,98,64,88,60,85],g2:[108,92,82,98,62,89,58,86]}},
 // Sit-up
 situp:{s:{h:[34,90],f:[0,-1],t:[46,96,92,97],a:[46,96,54,88,50,92],a2:[48,97,56,89,52,93],g:[92,97,118,74,140,97,151,98],g2:[92,97,114,75,136,97,147,98]},
        e:{h:[78,45],f:[.95,.3],t:[81,56,92,97],a:[81,58,90,68,86,60],a2:[83,59,92,69,88,61],g:[92,97,118,74,140,97,151,98],g2:[92,97,114,75,136,97,147,98]}},
 // Rumänisches Kreuzheben (Getränkekiste / Rucksack)
 rdl:{s:{h:[100,14],f:[1,0],t:[100,24,100,58],a:[100,30,101,44,102,58],a2:[100,30,99,44,98,58],g:[100,58,102,78,103,98,114,99],g2:[100,58,98,78,97,98,108,99]},
      e:{h:[124,30],f:[1,.25],t:[115,38,86,58],a:[115,40,116,54,117,68],a2:[113,41,114,55,115,69],g:[86,58,95,78,99,98,110,99],g2:[86,58,93,78,96,98,107,99]},d2:'<rect x="104" y="68" width="26" height="16" rx="2" fill="none" stroke="var(--warn)" stroke-width="3"/>'},
 // Einbeiniges Kreuzheben
 rdl1:{s:{h:[100,14],f:[1,0],t:[100,24,100,58],a:[100,30,101,44,102,58],a2:[100,30,99,44,98,58],g:[100,58,102,78,103,98,114,99],g2:[100,58,98,78,97,98,108,99]},
       e:{h:[133,46],f:[1,.35],t:[122,50,90,58],a:[122,52,122,66,122,80],a2:[120,53,120,67,120,81],g:[90,58,97,78,99,98,110,99],g2:[90,58,68,55,46,52,42,56]}},
 // Das Dach brennt: Kniestand, Arme 90° -> V über dem Kopf
 // Das Dach brennt: Liegestütz -> auf die Knie -> 4 Dächer (Arme 90° -> V über dem Kopf) -> zurück
 dach:{fr:1,s:{h:[100,30],f:[0,0],t:[100,40,100,72],a:[100,46,78,46,78,26],a2:[100,46,122,46,122,26],g:[100,72,96,88,95,99,95,99],g2:[100,72,104,88,105,99,105,99]},
       e:{h:[100,30],f:[0,0],t:[100,40,100,72],a:[100,46,76,30,100,5],a2:[100,46,124,30,100,5],g:[100,72,96,88,95,99,95,99],g2:[100,72,104,88,105,99,105,99]}},
 // Hampelmann (Front)
 jj:{fr:1,s:{h:[100,18],f:[0,0],t:[100,28,100,62],a:[100,34,94,48,92,62],a2:[100,34,106,48,108,62],g:[100,62,97,80,96,99],g2:[100,62,103,80,104,99]},
     e:{h:[100,14],f:[0,0],t:[100,24,100,58],a:[100,30,86,16,80,4],a2:[100,30,114,16,120,4],g:[100,58,86,76,76,95],g2:[100,58,114,76,124,95]}},
 // Bergsteiger
 mc:{s:{h:[164,50],f:[.55,.83],t:[150,58,96,70],a:[150,58,151,78,152,99],a2:[146,59,147,79,148,99],g:[96,70,124,84,110,96,115,99],g2:[96,70,64,83,35,94,32,99]},
     e:{h:[164,50],f:[.55,.83],t:[150,58,96,70],a:[150,58,151,78,152,99],a2:[146,59,147,79,148,99],g:[96,70,66,82,37,93,34,99],g2:[96,70,122,85,108,97,113,99]}},
 // Burpee: Strecksprung -> Liegestützposition
 burpee:{s:{h:[100,10],f:[1,0],t:[100,20,100,54],a:[100,26,108,14,114,3],a2:[100,26,106,15,112,4],g:[100,54,102,74,103,92,113,96],g2:[100,54,98,74,97,92,107,96]},
         e:{h:[164,50],f:[.55,.83],t:[150,58,96,70],a:[150,58,151,78,152,99],a2:[146,59,147,79,148,99],g:[96,70,66,82,37,93,34,99],g2:[96,70,64,83,35,94,32,99]}},
 // Schulter-Tippen: hoher Liegestütz, eine Hand tippt an die andere Schulter
 taps:{s:{h:[164,50],f:[.55,.83],t:[150,58,96,70],a:[150,58,151,78,152,99],a2:[146,59,147,79,148,99],g:[96,70,66,82,37,93,34,99],g2:[96,70,64,83,35,94,32,99]},
       e:{h:[164,50],f:[.55,.83],t:[150,58,96,70],a:[150,58,138,72,146,60],a2:[146,59,147,79,148,99],g:[96,70,66,82,37,93,34,99],g2:[96,70,64,83,35,94,32,99]}},
 // Bulgarian Split Squat: hinterer Fuß auf Stuhl/Sofa
 bss:{d:'<rect x="38" y="56" width="38" height="6" rx="2" fill="#6b5a45" stroke="none"/><rect x="40" y="18" width="5" height="40" rx="2" fill="#6b5a45" stroke="none"/><rect x="41" y="62" width="4" height="38" fill="#6b5a45" stroke="none"/><rect x="70" y="62" width="4" height="38" fill="#6b5a45" stroke="none"/>',
      s:{h:[104,12],f:[1,0],t:[102,22,100,54],a:[102,28,104,42,106,54],a2:[102,28,100,42,100,54],g:[100,54,110,76,114,97,125,99],g2:[100,54,88,72,76,54,68,55]},
      e:{h:[106,32],f:[1,0],t:[104,42,98,72],a:[104,48,106,62,108,72],a2:[104,48,102,62,102,72],g:[98,72,124,74,122,97,133,99],g2:[98,72,90,92,76,56,68,56]}},
 // --- Dehnen ---
 quad:{s:{h:[100,14],f:[1,0],t:[100,24,100,58],a:[100,30,101,44,102,58],a2:[100,30,99,44,98,58],g:[100,58,102,78,103,98,114,99],g2:[100,58,98,78,97,98,108,99]},
       e:{h:[100,14],f:[1,0],t:[100,24,100,58],a:[100,30,93,44,86,60],a2:[100,30,112,38,126,40],g:[100,58,99,80,84,64,80,60],g2:[100,58,101,78,101,98,112,99]}},
 ham:{s:{h:[62,48],f:[1,0],t:[60,60,60,96],a:[60,64,62,80,66,94],a2:[62,65,64,81,68,95],g:[60,96,92,97,124,97,128,90],g2:[60,96,90,98,122,98,126,91]},
      e:{h:[100,70],f:[.75,.65],t:[91,77,60,96],a:[91,78,108,86,124,90],a2:[93,79,110,87,126,91],g:[60,96,92,97,124,97,128,90],g2:[60,96,90,98,122,98,126,91]}},
 calfs:{d:RWALL(156),s:{h:[116,16],f:[1,0],t:[112,26,106,58],a:[112,32,132,38,154,40],a2:[112,32,130,40,152,42],g:[106,58,120,78,124,97,135,99],g2:[106,58,96,78,88,97,99,99]},
        e:{h:[130,22],f:[1,0],t:[124,32,112,62],a:[124,36,140,38,154,40],a2:[124,36,138,40,152,42],g:[112,62,130,76,130,97,141,99],g2:[112,62,96,80,80,97,91,99]}},
 child:{s:{h:[88,40],f:[1,0],t:[86,50,84,86],a:[86,54,88,70,92,84],a2:[88,55,90,71,94,85],g:[84,86,112,97,86,99,78,99],g2:[84,86,110,98,84,99,76,99]},
        e:{h:[138,92],f:[.4,.9],t:[126,90,84,86],a:[126,92,150,96,174,97],a2:[124,93,148,97,172,98],g:[84,86,112,97,86,99,78,99],g2:[84,86,110,98,84,99,76,99]}},
 cobra:{s:{h:[156,92],f:[.3,.95],t:[142,96,92,97],a:[142,96,130,94,146,99],a2:[140,96,128,95,144,99],g:[92,97,62,97,34,97,30,99],g2:[92,97,60,98,32,98,28,99]},
        e:{h:[148,56],f:[.9,-.35],t:[138,66,92,96],a:[138,66,140,82,142,99],a2:[136,67,138,83,140,99],g:[92,97,62,97,34,97,30,99],g2:[92,97,60,98,32,98,28,99]}},
 catcow:{s:{h:[154,54],f:[.9,-.4],t:[140,66,115,74,90,66],a:[140,66,140,82,140,99],a2:[136,67,136,83,137,99],g:[90,66,90,97,62,99],g2:[87,67,87,97,59,99]},
         e:{h:[150,76],f:[.4,.9],t:[140,66,115,50,90,66],a:[140,66,140,82,140,99],a2:[136,67,136,83,137,99],g:[90,66,90,97,62,99],g2:[87,67,87,97,59,99]}},
 pigeon:{s:{h:[104,44],f:[1,0],t:[102,54,100,88],a:[102,58,104,76,108,97],a2:[100,59,102,77,106,98],g:[100,88,124,96,104,99],g2:[100,90,70,97,40,98,36,99]},
         e:{h:[140,88],f:[.5,.85],t:[128,84,100,90],a:[128,86,152,94,176,97],a2:[126,87,150,95,174,98],g:[100,88,124,96,104,99],g2:[100,90,70,97,40,98,36,99]}},
 fly:{fr:1,s:{h:[100,44],f:[0,0],t:[100,54,100,90],a:[100,60,92,76,98,94],a2:[100,60,108,76,102,94],g:[98,90,74,76,98,97],g2:[102,90,126,76,102,97]},
      e:{h:[100,46],f:[0,0],t:[100,56,100,90],a:[100,62,92,78,98,94],a2:[100,62,108,78,102,94],g:[98,90,70,92,98,97],g2:[102,90,130,92,102,97]},d2:'<polyline points="66,74 66,86" stroke="var(--warn)" stroke-width="3"/><polyline points="134,74 134,86" stroke="var(--warn)" stroke-width="3"/>'},
 shoulder:{fr:1,s:{h:[100,18],f:[0,0],t:[100,28,100,62],a:[100,34,90,48,88,62],a2:[100,34,110,48,112,62],g:[100,62,96,80,94,99],g2:[100,62,104,80,106,99]},
           e:{h:[100,18],f:[0,0],t:[100,28,100,62],a:[100,36,104,44,124,40],a2:[100,36,118,52,106,44],g:[100,62,96,80,94,99],g2:[100,62,104,80,106,99]}},
 tri:{fr:1,s:{h:[100,18],f:[0,0],t:[100,28,100,62],a:[100,34,90,48,88,62],a2:[100,34,110,48,112,62],g:[100,62,96,80,94,99],g2:[100,62,104,80,106,99]},
      e:{h:[100,20],f:[0,0],t:[100,30,100,62],a:[100,34,114,10,105,32],a2:[100,34,88,26,111,12],g:[100,62,96,80,94,99],g2:[100,62,104,80,106,99]}},
 sides:{fr:1,s:{h:[100,18],f:[0,0],t:[100,28,100,62],a:[100,34,96,18,96,4],a2:[100,34,104,18,104,4],g:[100,62,96,80,94,99],g2:[100,62,104,80,106,99]},
        e:{h:[116,22],f:[0,0],t:[110,31,100,62],a:[110,36,120,20,132,10],a2:[110,36,116,18,128,6],g:[100,62,96,80,94,99],g2:[100,62,104,80,106,99]}},
 twist:{top:1,s:{h:[30,55],f:[0,0],t:[42,55,96,55],a:[44,55,46,35,48,16],a2:[44,55,46,75,48,94],g:[96,55,126,53,156,53,162,53],g2:[96,57,126,59,156,59,162,59]},
        e:{h:[30,55],f:[0,0],t:[42,55,96,55],a:[44,55,46,35,48,16],a2:[44,55,46,75,48,94],g:[96,55,126,53,156,53,162,53],g2:[96,57,116,80,140,86,146,86]}},
 deep:{s:{h:[100,14],f:[1,0],t:[100,24,100,58],a:[100,30,101,44,102,58],a2:[100,30,99,44,98,58],g:[100,58,102,78,103,98,114,99],g2:[100,58,98,78,97,98,108,99]},
       e:{h:[110,44],f:[1,0],t:[106,54,94,86],a:[106,58,118,72,112,62],a2:[104,59,116,73,110,63],g:[94,86,118,72,104,98,115,99],g2:[94,86,114,74,100,98,111,99]}}
};
// Bewegungsabläufe mit mehreren Bildern (Liste aus [Pose, Dauer bis dorthin in ms, Beschriftung])
{const D=RPOSE.dach,PU=POSE.push,up=PU.s,dn=PU.e,kn=D.s,rf=D.e,seq=[[up,500,"1 Liegestütz"],[dn,600,"1 Liegestütz"],[up,600,"1 Liegestütz"],[kn,800,"auf die Knie"]];
 for(let i=1;i<=4;i++)seq.push([rf,450,"Dach "+i],[kn,450,"Dach "+i]);seq.push([kn,500,"Stufe 2: 2 + 8 …"],[up,800,"Stufe 2: 2 + 8 …"]);D.seq=seq;D.fr=0}
// Burpee, Strecksprung-Kniebeuge, Schulter-Tippen: echte Bewegungsabläufe (eigene Kopien, damit Seitenansicht bleibt)
{const C=o=>JSON.parse(JSON.stringify(o)),PU=POSE.push,SQ=POSE.squat;
 const stand={h:[100,14],f:[1,0],t:[100,24,100,58],a:[100,30,101,44,102,58],a2:[100,30,99,44,98,58],g:[100,58,102,78,103,98,114,99],g2:[100,58,98,78,97,98,108,99]};
 const standUp={h:[100,14],f:[1,0],t:[100,24,100,58],a:[100,30,111,20,121,11],a2:[100,30,109,21,119,12],g:[100,58,102,78,103,98,114,99],g2:[100,58,98,78,97,98,108,99]};
 const jumpUp={h:[100,8],f:[1,0],t:[100,18,100,52],a:[100,24,111,14,121,5],a2:[100,24,109,15,119,6],g:[100,52,101,71,102,89,108,93],g2:[100,52,99,71,99,89,104,93]};
 const crouch={h:[154,56],f:[.55,.83],t:[140,64,112,76],a:[140,64,146,82,152,99],a2:[136,65,143,82,148,99],g:[112,76,134,82,116,97,127,99],g2:[112,76,131,84,113,97,124,99]};
 const hi=C(PU.s),lo=C(PU.e);
 RPOSE.burpee.seq=[[C(stand),500,""],[C(crouch),450,"Hände runter"],[C(hi),350,"Beine nach hinten"],[C(lo),500,"Liegestütz"],[C(hi),500,"Liegestütz"],[C(crouch),350,"Beine ran"],[C(standUp),380,""],[C(jumpUp),280,""],[C(standUp),280,""]];
 const sqDn=C(SQ.e),sqUp={h:[100,7],f:[1,0],t:[100,17,100,51],a:[100,23,111,13,121,4],a2:[100,23,109,14,119,5],g:[100,51,102,71,103,90,110,94],g2:[100,51,99,71,99,90,106,94]};
 const sqSt={h:[100,14],f:[1,0],t:[100,24,100,58],a:[100,30,111,20,121,11],a2:[100,30,109,21,119,12],g:[100,58,103,78,104,98,115,99],g2:[100,58,99,78,98,98,109,99]};
 RPOSE.sqj={s:C(SQ.s),e:C(SQ.e),seq:[[sqDn,650,"Kniebeuge"],[sqSt,260,""],[C(sqUp),240,""],[C(sqSt),240,""],[C(sqDn),350,"weich landen"]]};
 const base=C(PU.s),tapR=C(PU.s),tapL=C(PU.s);tapR.a=[150,58,138,72,146,60];tapL.a2=[146,59,136,72,148,60];
 RPOSE.taps.seq=[[C(base),400,""],[tapR,450,"rechte Hand"],[C(base),400,""],[tapL,450,"linke Hand"]];}
// 6.12.2026: Plank Jacks (hoher Stütz, Beine springen auf/zu) und Plank Walk-up (Unterarm ↔ Hände)
RPOSE.pj={s:{h:[164,50],f:[.55,.83],t:[150,58,96,70],a:[150,58,151,78,152,99],a2:[146,59,147,79,148,99],g:[96,70,66,82,37,93,34,99],g2:[96,70,66,82,37,93,34,99]},
  e:{h:[164,47],f:[.55,.83],t:[150,55,96,64],a:[150,55,151,77,152,99],a2:[146,56,147,78,148,99],g:[96,64,70,80,44,94,40,99],g2:[96,64,60,84,26,95,22,99]}};
RPOSE.pw={s:{h:[164,90],f:[.4,.9],t:[150,94,95,96],a:[150,94,150,98,172,98],a2:[146,95,146,98,168,98],g:[95,96,65,97,36,97,33,99],g2:[95,96,63,97,34,97,31,99]},
  e:{h:[164,50],f:[.55,.83],t:[150,58,96,70],a:[150,58,151,78,152,99],a2:[146,59,147,79,148,99],g:[96,70,66,82,37,93,34,99],g2:[96,70,64,83,35,94,32,99]}};
Object.assign(POSE,RPOSE);
Object.assign(POSE,RPOSE);
// ---------- Katalog: Rekorde & Dehnen (freiwillig, keine Punkte) ----------
// m: h = Halten (Zeit), r = Wiederholungen am Stück, r60 = Wiederholungen in 60 s, s = Dehnen
// p = Pose, st = Abzeichen-Stufe (alle st Sekunden/Wiederholungen ein neues Abzeichen)
const LIB=[
 // --- Halten ---
 {id:"plank",m:"h",p:"plank",n:"Plank",c:"Unterarme unter den Schultern, Körper eine Linie, Bauch und Po fest.",so:["Unterarme schulterbreit auf den Boden, Ellbogen unter den Schultern.","Beine lang, Zehen aufstellen, Körper eine Linie von Kopf bis Ferse.","Bauch und Po fest – halten, solange die Linie sauber bleibt."],tip:"Wenn die Hüfte durchhängt, ist der Versuch vorbei. Sauber schlägt lang."},
 {id:"push",m:"h",p:"push",n:"Liegestütz unten halten",c:"Brust eine Faust über dem Boden, Ellbogen eng. Boden aktiv wegdrücken.",so:["Liegestützposition, Hände etwas breiter als die Schultern.","Absenken, bis die Brust eine Faust über dem Boden ist.","Dort halten – nicht ablegen."],tip:"Auf den Knien zählt als eigene Variante – sag's ehrlich dazu."},
 {id:"wallsit",m:"h",p:"wallsit",n:"Wandsitzen",c:"Rücken an die Wand, Oberschenkel waagerecht, Knie über den Füßen.",so:["Rücken an die Wand, Füße etwa einen Schritt vor der Wand.","Runterrutschen, bis die Oberschenkel waagerecht sind.","Hände nicht auf die Oberschenkel stützen."],tip:"Klassiker für die Beine. Brennt ab Minute zwei richtig."},
 {id:"hollow",m:"h",p:"hollow",n:"Hollow Body",c:"Unteren Rücken in den Boden drücken, Schultern und gestreckte Beine leicht anheben. Beim Rekord zählen gestreckte Beine (im Workout sind angewinkelte Knie okay).",so:["Rückenlage, Arme nach hinten lang oder neben den Körper.","Unteren Rücken fest in den Boden drücken.","Schultern und gestreckte Beine knapp über den Boden heben."],tip:"Sobald der untere Rücken abhebt, ist Schluss."},
 {id:"side",m:"h",p:"side",n:"Seitstütz",c:"Ellbogen unter der Schulter, Hüfte hoch, Körper eine Linie.",so:["Seitlage, Ellbogen genau unter der Schulter.","Hüfte hochschieben, Körper eine Linie.","Zählt die schwächere Seite – also beide testen."],tip:"Rekord gilt für die schwächere Seite. Fair ist fair."},
 {id:"bridge",m:"h",p:"bridge",n:"Glute Bridge",c:"Po hoch und fest anspannen, kein Hohlkreuz.",so:["Rückenlage, Füße hüftbreit aufstellen.","Po hochdrücken, bis Knie, Hüfte und Schultern eine Linie sind.","Po fest anspannen und halten."],tip:"Fersen in den Boden drücken – dann arbeitet der Po statt der Rücken."},
 {id:"bridge1",m:"h",p:"bridge1",n:"Einbeinige Bridge",c:"Po hoch, ein Bein gestreckt in der Luft, Hüfte gerade.",so:["Wie die Glute Bridge, dann ein Bein lang strecken.","Hüfte bleibt gerade, kippt nicht ab.","Zählt die schwächere Seite."],tip:"Die ehrliche Variante: zeigt schnell, welche Seite schwächer ist."},
 {id:"squat",m:"h",p:"squat",n:"Kniebeuge halten",c:"Po nach hinten unten, Oberschenkel waagerecht, Brust hoch.",so:["Füße schulterbreit.","Runter, bis die Oberschenkel waagerecht sind.","Arme nach vorne, Brust hoch, halten."],tip:"Wie Wandsitzen – nur ohne Wand. Deutlich fieser."},
 {id:"split",m:"h",p:"split",n:"Ausfallschritt halten",c:"Hinteres Knie knapp über dem Boden, Oberkörper aufrecht.",so:["Großer Schritt nach vorne.","Absenken, bis das hintere Knie knapp über dem Boden schwebt.","Halten. Zählt die schwächere Seite."],tip:"Vorderes Knie bleibt über dem Fuß."},
 {id:"yhold",m:"h",p:"yhold",n:"Y-Halten",c:"Bauchlage, Arme als Y, Daumen hoch, Arme und Brust leicht anheben.",so:["Bauchlage, Arme schräg nach vorne als Y.","Daumen zeigen nach oben.","Arme und Brust leicht anheben, Blick zum Boden."],tip:"Gold für die Haltung nach einem Tag am Schreibtisch."},
 {id:"table",m:"h",p:"table",n:"Reverse Plank",c:"Rückenlage auf den Unterarmen, Po hoch, Körper eine Linie.",so:["Sitzen, Beine lang, Unterarme hinter dem Körper aufstützen.","Po hochdrücken, bis der Körper eine Linie ist.","Bauch zur Decke, halten."],tip:"Die Rückseite vom Plank – trainiert Rücken, Po und Schultern."},
 {id:"dips",m:"h",p:"dips",n:"Stuhl-Dips halten",c:"Hände auf die Stuhlkante, runter auf 90 Grad, halten.",so:["Stabilen Stuhl an die Wand stellen.","Hände auf die Kante, Po vor den Stuhl.","Runter, bis die Ellbogen 90° haben – dort halten."],tip:"Nur mit stabilem Stuhl ohne Rollen!",need:"🪑 stabiler Stuhl"},
 {id:"pike",m:"h",p:"pike",n:"Pike halten",c:"Umgedrehtes V, Kopf zwischen den Armen, Schultern wegdrücken.",so:["Hände und Füße am Boden.","Po hoch wie ein umgedrehtes V.","Schultern aktiv vom Boden wegdrücken."],tip:"Vorstufe zum Handstand."},
 {id:"curl",m:"h",p:"curl",n:"Bizeps-Halten (Handtuch)",c:"Auf das Handtuch stellen, Ellbogen 90 Grad, mit voller Kraft hochziehen.",so:["Mittig auf ein Handtuch stellen, Enden greifen.","Ellbogen am Körper, Unterarme waagerecht.","Mit voller Kraft nach oben ziehen und halten."],tip:"Gleichmäßig ziehen, nicht ruckartig – und weiteratmen.",need:"Handtuch"},
 {id:"calf",m:"h",p:"calf",n:"Wadenheben halten",c:"Hände an die Wand, ganz hoch auf die Zehenspitzen, oben halten.",so:["Hände leicht an die Wand.","Ganz hoch auf die Zehenspitzen.","Oben halten, Fersen nicht absinken lassen."],tip:"Einbeinig wird's richtig hart."},
 {id:"boat",m:"h",p:"boat",n:"V-Sitz (Boot)",c:"Auf dem Po balancieren, Beine und Oberkörper hoch, Arme nach vorne.",so:["Hinsetzen, Knie gebeugt.","Oberkörper leicht zurück, Füße vom Boden heben.","Beine so weit strecken, wie es geht. Rücken gerade, Arme nach vorne."],tip:"Leichter: Knie angewinkelt lassen. Zählt trotzdem – Hauptsache Füße oben."},
 {id:"bssh",m:"h",p:"bss",n:"Bulgarian Split Squat halten",c:"Hinterer Fuß auf Stuhl oder Sofa, runter bis der vordere Oberschenkel waagerecht ist, halten.",so:["Rücken zu einem Stuhl oder Sofa, ein Fuß mit dem Spann hinten auf die Kante.","Vorderen Fuß so weit vorne aufsetzen, dass das Knie unten über dem Fuß bleibt.","Runter, bis der vordere Oberschenkel waagerecht ist – halten. Zählt die schwächere Seite."],tip:"Brennt mehr als jeder Ausfallschritt. Mit zwei Hanteln oder Wasserflaschen noch härter.",need:"🪑 Stuhl oder Sofa"},
 {id:"superman",m:"h",p:"superman",n:"Superman",c:"Bauchlage, Arme und Beine gestreckt anheben und halten.",so:["Bauchlage, Arme lang nach vorne.","Arme, Brust und Beine gleichzeitig leicht anheben.","Blick zum Boden, halten."],tip:"Fliegen lernen in Bauchlage."},
 {id:"hstand",m:"h",p:"hstand",n:"Handstand an der Wand",c:"Gesicht zur Wand: Füße an der Wand hochlaufen, Hände wandern mit. Arme durchgestreckt, halten.",so:["Stufe 1: Liegestütz mit den Füßen niedrig an der Wand oder auf einem Stuhl. Halten, bis 30 Sekunden sicher klappen.","Stufe 2: Füße höher laufen, Hände Richtung Wand wandern lassen, bis du schräg stehst.","Stufe 3: Weiter bis zum Handstand, Bauch nah an der Wand, Arme gestreckt.","Runter geht es genauso: Hände Schritt für Schritt nach vorne, Füße runterlaufen."],tip:"Braucht Übung: Geh erst eine Stufe weiter, wenn die vorige sicher klappt. Nur mit freiem Platz und gesunden Schultern. Nicht bis zur völligen Erschöpfung – nach spätestens 60 s runterkommen.",need:"Wand"},
 {id:"balance",m:"h",p:"balance",n:"Einbeinstand – Augen zu",c:"Auf einem Bein stehen, Arme zur Seite, Augen zu. Zeit läuft, bis der Fuß aufsetzt.",so:["Auf ein Bein stellen, Arme zur Seite.","Augen schließen.","Wenn der zweite Fuß den Boden berührt: Stopp."],tip:"Klingt leicht. Ist es nicht. Platz rundherum frei machen."},
 // --- Wiederholungen am Stück ---
 {id:"pu",m:"r",p:"push",n:"Liegestütze",st:10,c:"Brust bis eine Faust über den Boden, ganz hoch drücken. Zählen, bis nichts mehr geht.",so:["Hände etwas breiter als die Schultern, Körper eine Linie.","Runter, bis die Brust eine Faust über dem Boden ist.","Ganz hoch drücken. Nur saubere Wiederholungen zählen."],tip:"Hüfte durchhängen = zählt nicht."},
 {id:"puk",m:"r",p:"puk",n:"Knie-Liegestütze",st:10,c:"Auf den Knien, Körper eine Linie von Knie bis Kopf. Runter und hoch.",so:["Knie am Boden, Hände etwas breiter als die Schultern.","Körper von Knie bis Kopf eine Linie.","Runter bis kurz über den Boden, ganz hoch drücken."],tip:"Perfekt, um auf die ersten richtigen Liegestütze hinzuarbeiten."},
 {id:"sq",m:"r",p:"squat",n:"Kniebeugen",st:10,c:"Runter bis die Oberschenkel waagerecht sind, ganz hoch. Zählen.",so:["Füße schulterbreit.","Runter, bis die Oberschenkel waagerecht sind.","Ganz hochkommen. Fersen bleiben am Boden."],tip:"Halbe Kniebeugen zählen halb – also gar nicht. 😉"},
 {id:"lunge",m:"r",p:"split",n:"Ausfallschritte",st:10,c:"Abwechselnd links und rechts, hinteres Knie knapp über den Boden. Jeder Schritt zählt.",so:["Großer Schritt nach vorne.","Hinteres Knie knapp über den Boden.","Zurück und Seite wechseln. Jeder Schritt zählt eins."],tip:"Oberkörper bleibt aufrecht."},
 {id:"bss",m:"r",p:"bss",n:"Bulgarian Split Squats",st:5,c:"Hinterer Fuß auf Stuhl oder Sofa. Runter bis der vordere Oberschenkel waagerecht ist, wieder hoch. Wiederholungen pro Bein, es zählt die schwächere Seite.",so:["Rücken zu einem Stuhl oder Sofa, ein Fuß mit dem Spann hinten auf die Kante.","Runter, bis der vordere Oberschenkel waagerecht ist, und wieder hoch.","Erst ein Bein komplett, dann das andere. Es zählt die schwächere Seite."],tip:"Später mit Hanteln: die Königsdisziplin für Beine und Po.",need:"🪑 Stuhl oder Sofa"},
 {id:"situp",m:"r",p:"situp",n:"Sit-ups",st:10,c:"Füße aufgestellt, Arme vor der Brust gekreuzt, hochkommen und wieder ablegen.",so:["Rückenlage, Füße aufstellen (gerne unters Sofa klemmen).","Arme vor der Brust kreuzen.","Hochkommen, bis der Oberkörper schräg steht, dann wieder ablegen."],tip:"Nicht am Kopf ziehen – Hände bleiben an der Brust."},
 {id:"vup",m:"r",p:"boat",n:"Klappmesser (V-Ups)",st:5,c:"Aus der Rückenlage Arme und Beine gleichzeitig zum V hochklappen.",so:["Rückenlage, Arme lang nach hinten.","Arme und gestreckte Beine gleichzeitig hochklappen.","Hände Richtung Füße, wieder ablegen."],tip:"Sixpack-Fabrik. Wirklich."},
 {id:"rdl",m:"r",p:"rdl",n:"Kreuzheben mit Getränkekiste",st:10,c:"Kiste mit gestreckten Armen halten, Hüfte nach hinten schieben, Rücken gerade.",so:["Volle Getränkekiste (oder schwerer Rucksack) mit gestreckten Armen vor dem Körper.","Knie leicht gebeugt, Hüfte nach hinten schieben, Oberkörper nach vorne – Rücken bleibt gerade.","Mit dem Po wieder hochdrücken."],tip:"Rumänisches Kreuzheben, Sauerländer Edition. Kiste nah am Körper. Rundrücken = sofort Schluss – und lieber bei 2 Wiederholungen Reserve aufhören als bis zum Umfallen.",need:"Getränkekiste oder Rucksack"},
 {id:"rdl1",m:"r",p:"rdl1",n:"Einbeiniges Kreuzheben",st:5,c:"Auf einem Bein, Oberkörper nach vorne, hinteres Bein lang nach hinten.",so:["Auf ein Bein stellen, Knie leicht gebeugt.","Oberkörper nach vorne kippen, das freie Bein lang nach hinten.","Wieder aufrichten. Zählt die schwächere Seite."],tip:"Balance + Po + hinterer Oberschenkel in einem."},
 {id:"dipsr",m:"r",p:"dips",n:"Stuhl-Dips",st:10,c:"Hände auf die Stuhlkante, runter auf 90 Grad, ganz hoch drücken.",so:["Stabilen Stuhl an die Wand.","Runter, bis die Ellbogen 90° haben.","Ganz hochdrücken."],tip:"Nur mit stabilem Stuhl ohne Rollen.",need:"🪑 stabiler Stuhl"},
 {id:"brg",m:"r",p:"bridge",n:"Hüftheben",st:10,c:"Po hoch bis zur Linie, oben kurz anspannen, ablegen.",so:["Rückenlage, Füße aufstellen.","Po hoch, oben kurz fest anspannen.","Ablegen und wieder hoch."],tip:"Einbeinig doppelt so viel Spaß."},
 {id:"calfr",m:"r",p:"calf",n:"Wadenheben",st:10,c:"Ganz hoch auf die Zehenspitzen, ganz runter.",so:["Hände leicht an die Wand.","Ganz hoch auf die Zehenspitzen.","Langsam ganz runter. Wiederholen."],tip:"Auf einer Treppenstufe noch effektiver."},
 {id:"supr",m:"r",p:"superman",n:"Superman-Heben",st:10,c:"Bauchlage, Arme und Beine anheben, kurz halten, ablegen.",so:["Bauchlage, Arme lang nach vorne.","Arme und Beine anheben, 1 Sekunde halten.","Ablegen, wiederholen."],tip:"Rücken stark, Haltung top."},
 {id:"dach",m:"r",p:"dach",n:"Das Dach brennt",u:"st",st:1,c:"Pyramide: Stufe 1 ist eine Liegestütze, dann auf die Knie und vier Dächer. Stufe 2: zwei Liegestütze und acht Dächer. Hoch bis zur Spitze und wieder runter bis eins.",so:["Stufe 1: 1 Liegestütz, dann auf die Knie und 4 Dächer. Dach = Arme 90° angewinkelt, Oberarme waagerecht – dann V-förmig hoch, Hände über dem Kopf zusammen.","Stufe 2: 2 Liegestütze + 8 Dächer, Stufe 3: 3 + 12, Stufe 4: 4 + 16 … immer weiter hoch.","An der Spitze geht's wieder runter, z. B. 1-2-3-4-5-4-3-2-1. Rekord = deine Spitzenstufe – zählt nur, wenn du auch wieder bis 1 runter geschafft hast."],tip:"Direkt aus dem Mannschaftstraining. Ab Stufe 5 brennt das Dach wirklich."},
 // --- Cardio: am Stück bis zum Limit ---
 {id:"jj",m:"r",p:"jj",n:"Hampelmann",st:25,c:"So viele Hampelmänner wie möglich am Stück, Arme ganz hoch, Beine ganz auseinander. Pause heißt Ende. Mitzählen!",so:["Beine zusammen, Arme unten.","Springen: Beine auseinander, Arme über den Kopf.","Zurück. Jeder komplette Hampelmann zählt."],tip:"Nachbarn unten? Dann auf dem Teppich."},
 {id:"mc",m:"r",p:"mc",n:"Bergsteiger",st:25,c:"Hohe Liegestützposition, Knie abwechselnd zur Brust. Jedes Knie zählt.",so:["Hohe Liegestützposition, Hände unter den Schultern.","Abwechselnd die Knie zur Brust ziehen.","Jedes Knie zählt eins. Hüfte bleibt unten."],tip:"Hüfte unten lassen – nicht mit dem Po nach oben ausweichen."},
 {id:"taps",m:"r",p:"taps",n:"Schulter-Tippen",st:10,c:"Hoher Liegestütz, abwechselnd mit einer Hand die andere Schulter antippen. Hüfte bleibt ruhig. Jedes Tippen zählt.",so:["Hohe Liegestützposition, Füße etwas breiter als hüftbreit.","Eine Hand hebt ab und tippt die gegenüberliegende Schulter an, dann zurück.","Abwechselnd links und rechts. Die Hüfte darf nicht hin und her schaukeln – jedes Tippen zählt eins."],tip:"Renegade Rows ohne Hanteln: trainiert Rumpf, Schultern und Stabilität. Schwerer: Füße enger zusammen."},
 {id:"burpee",m:"r",p:"burpee",n:"Burpees",st:5,c:"Runter in den Liegestütz, Beine ran, Strecksprung. Sauber und am Stück, Pause heißt Ende.",so:["Hände auf den Boden, Beine nach hinten in den Liegestütz.","Beine wieder ran.","Strecksprung mit Händen über dem Kopf. Zählt eins."],tip:"Der meistgehasste Sport der Welt. Zu Recht."},
 {id:"sqj",m:"r",p:"sqj",n:"Strecksprung-Kniebeugen",st:10,c:"Kniebeuge, explosiv hochspringen, weich landen. Am Stück, bis nichts mehr geht.",so:["Kniebeuge bis die Oberschenkel waagerecht sind.","Explosiv hochspringen.","Weich landen und direkt in die nächste Kniebeuge."],tip:"Weich landen schont die Knie."},
 // --- Dehnen ---
 {id:"catcow",m:"s",p:"catcow",n:"Katze-Kuh",sec:40,c:"Vierfüßlerstand. Langsam abwechselnd Rücken rund machen und durchhängen lassen.",so:["Vierfüßlerstand, Hände unter den Schultern.","Einatmen: Bauch sinkt, Blick nach vorne (Kuh).","Ausatmen: Rücken rund, Kinn zur Brust (Katze). Langsam im Wechsel."],tip:"Perfekt morgens oder nach langem Sitzen."},
 {id:"child",m:"s",p:"child",n:"Kindhaltung",sec:40,c:"Auf die Fersen setzen, Oberkörper nach vorne ablegen, Arme lang.",so:["Knien, Po auf die Fersen.","Oberkörper nach vorne ablegen, Stirn auf den Boden.","Arme lang nach vorne, ruhig atmen."],tip:"Entspannt Rücken und Schultern."},
 {id:"cobra",m:"s",p:"cobra",n:"Kobra",sec:30,c:"Bauchlage, Hände unter die Schultern, Brust sanft hochdrücken, Hüfte bleibt unten.",so:["Bauchlage, Hände neben die Schultern.","Brust langsam hochdrücken, Hüfte bleibt am Boden.","Schultern weg von den Ohren, ruhig atmen."],tip:"Nur so hoch, wie es angenehm ist."},
 {id:"pigeon",m:"s",p:"pigeon",n:"Taube",sec:40,sd:1,c:"Vorderes Bein angewinkelt vor dem Körper, hinteres lang nach hinten, Oberkörper sinkt nach vorne.",so:["Aus dem Vierfüßler ein Knie nach vorne hinter die Hand legen, Fuß Richtung andere Hand.","Hinteres Bein lang nach hinten.","Oberkörper langsam nach vorne sinken lassen."],tip:"Die beste Dehnung für den Po – und für alle, die viel sitzen."},
 {id:"hip",m:"s",p:"hip",n:"Hüftbeuger",sec:40,sd:1,ex:["hipL","hipR"],c:"Halbkniestand, Po anspannen, Hüfte leicht nach vorne schieben.",so:["Halbkniestand, ein Knie am Boden.","Po anspannen.","Hüfte leicht nach vorne schieben, Oberkörper aufrecht."],tip:"Gegenmittel Nummer 1 fürs Sitzen."},
 {id:"quad",m:"s",p:"quad",n:"Oberschenkel vorne",sec:30,sd:1,c:"Auf einem Bein stehen, Ferse zum Po ziehen, Knie zeigt nach unten.",so:["Auf ein Bein stellen, ggf. an der Wand festhalten.","Fuß greifen und die Ferse zum Po ziehen.","Knie zeigt nach unten, Po leicht anspannen."],tip:"Knie bleiben nebeneinander."},
 {id:"ham",m:"s",p:"ham",n:"Oberschenkel hinten",sec:40,c:"Sitzen, Beine lang, mit geradem Rücken nach vorne Richtung Füße.",so:["Sitzen, Beine lang nach vorne.","Rücken gerade, aus der Hüfte nach vorne beugen.","Hände Richtung Füße – nicht wippen."],tip:"Lieber gerader Rücken als Hände an den Zehen."},
 {id:"calfs",m:"s",p:"calfs",n:"Waden",sec:30,sd:1,c:"Hände an die Wand, hinteres Bein gestreckt, Ferse bleibt am Boden.",so:["Hände an die Wand, ein Bein nach hinten.","Hinteres Bein gestreckt, Ferse am Boden.","Hüfte nach vorne schieben."],tip:"Gut nach Hampelmann und Sprüngen."},
 {id:"fly",m:"s",p:"fly",n:"Schmetterling",sec:40,c:"Sitzen, Fußsohlen zusammen, Knie sanft Richtung Boden sinken lassen.",so:["Sitzen, Fußsohlen aneinander.","Füße mit den Händen halten.","Knie langsam Richtung Boden sinken lassen."],tip:"Nicht mit den Ellbogen runterdrücken."},
 {id:"twist",m:"s",p:"twist",n:"Liegende Drehung",sec:30,sd:1,c:"Rückenlage, Arme zur Seite, ein Knie über den Körper zur anderen Seite ablegen.",so:["Rückenlage, Arme seitlich als T.","Ein Knie anwinkeln und zur anderen Seite ablegen.","Beide Schultern bleiben am Boden."],tip:"Löst den unteren Rücken."},
 {id:"shoulder",m:"s",p:"shoulder",n:"Schulter",sec:30,sd:1,c:"Einen Arm vor der Brust zur anderen Seite ziehen.",so:["Einen Arm gestreckt vor die Brust.","Mit der anderen Hand am Oberarm heranziehen.","Schulter bleibt unten."],tip:"Gut nach Liegestützen und Handtuch-Übungen."},
 {id:"tri",m:"s",p:"tri",n:"Trizeps",sec:30,sd:1,c:"Einen Arm hinter den Kopf, mit der anderen Hand den Ellbogen sanft ziehen.",so:["Einen Arm hoch, Hand hinter den Kopf zwischen die Schulterblätter.","Mit der anderen Hand den Ellbogen sanft ziehen.","Kopf bleibt aufrecht."],tip:"Nach Dips Pflicht."},
 {id:"sides",m:"s",p:"sides",n:"Seitdehnung",sec:25,sd:1,c:"Beide Arme hoch, Oberkörper zur Seite neigen.",so:["Aufrecht stehen, Arme über den Kopf.","Oberkörper zur Seite neigen.","Nicht nach vorne kippen."],tip:"Atmen in die gedehnte Seite."},
 {id:"towelp",m:"s",p:"shoulder",n:"Handtuch über Kopf",sec:40,need:"Handtuch, ca. 1,20 m oder länger",c:"Handtuch sehr breit greifen. Mit gestreckten Armen über den Kopf bis hinter den Rücken und wieder zurück.",so:["Aufrecht stehen, Handtuch vor der Hüfte sehr breit greifen.","Arme gestreckt lassen und das Handtuch im Bogen über den Kopf bis hinter den Rücken führen.","Langsam auf demselben Weg zurück."],tip:"Geht es nicht rüber? Breiter greifen, nicht mit Kraft drücken."},
 {id:"lwall",m:"s",p:"ham",n:"Beine an der Wand",sec:180,c:"Mit dem Po an die Wand, Beine an der Wand hochstrecken, Rücken flach. Langsam und tief atmen.",so:["Seitlich an die Wand setzen, dann hinlegen und die Beine hochschwingen.","Po an die Wand, Beine gestreckt nach oben, Rücken liegt flach.","Arme locker neben dem Körper, langsam atmen."],tip:"Ideal abends oder nach dem Training. Erst 3 Minuten, später 5 bis 10. Zieht es stark in den Kniekehlen, den Po etwas von der Wand wegrücken."},
 {id:"deep",m:"s",p:"deep",n:"Russenhocke",sec:40,c:"Füße schulterbreit, ganz tief in die Hocke, Ellbogen drücken die Knie auseinander.",so:["Füße etwas breiter als die Schultern.","Ganz tief in die Hocke, Fersen bleiben möglichst am Boden.","Hände zusammen, Ellbogen drücken die Knie auseinander."],tip:"Die Russenhocke – Grillparty-Klassiker und beste Dehnung für Hüfte und Sprunggelenke. Fersen heben ab? Ein Buch drunter ist okay."}
];
const LIBK={};LIB.forEach(x=>LIBK[x.id]=x);
const RK_MODE={h:"⏱ Halten",r:"🔥 Bis zum Limit",r60:"⚡ 60 Sekunden",s:"🧘 Dehnen"};
const MED=["🥉","🥈","🥇","🏆"];
const RT0="2026-12-27",CH0="2026-12-01",TEST=[{id:"pu",alt:"puk"},{id:"plank"},{id:"wallsit"},{id:"hollow"}];
// Dehnübungen für den Ablauf (Sprachansage, Skizze) anmelden
LIB.filter(x=>x.m==="s"&&!x.ex).forEach(x=>{
  const reg=(k,suf,sv)=>{EX[k]={n:x.n+(suf?" – "+suf:""),c:x.c,hold:false,lib:1};SKMAP[k]=x.p;TXT["n_"+k]=x.n+(sv?", "+sv:"")+".";TXT["c_"+k]=x.c};
  if(x.sd){reg(x.id+"L","linke Seite","linke Seite");reg(x.id+"R","rechte Seite","Seitenwechsel")}else reg(x.id)});
const stretchSteps=(x,sec)=>{sec=sec||x.sec;const ks=x.ex||(x.sd?[x.id+"L",x.id+"R"]:[x.id]);return ks.map((k,i)=>[k,sec,i<ks.length-1?5:0])};
const ROUT=[{n:"Kurz-Dehnen",d:"Rücken, Hüfte, Beine, Schultern",l:["catcow","child","hip","ham","quad","shoulder"],sec:30},
 {n:"Komplett-Dehnen",d:"einmal alles von Kopf bis Fuß",l:["catcow","child","cobra","pigeon","hip","quad","ham","calfs","fly","twist","shoulder","towelp","tri","sides","deep"],sec:0}];
// ---------- Extra-Workouts (6.12.2026, Max: „3 Min Upper Body Home Workout“ aus dem Reel – 3 Runden, eigener Beat) ----------
// Freiwillig, noch ohne Punkte – Kandidat für Tages-/Wochen-Challenge oder Tagesworkout im Januar
const XW=[{id:"ub3",n:"Upper Body",d:"Plank Jacks · Liegestütze · Schulter-Tippen · Bergsteiger · Plank · Plank Walk-up – je 20 s Vollgas, 10 s Pause, 3 Runden",
  mus:"upper",rounds:3,on:20,off:10,pause:60,beat:1,l:["ubpj","ubpu","ubst","ubmc","ubpl","ubpw"]},
 // 12.12.2026: nach Reel coach.kenny24 – 6 Varianten, je 10 Wdh. (40 s Zeit), 10 s Pause, 2 Runden (Max)
 // 12.12.2026: Bauchbrenner nach Reel coach.kenny24 („2 minutes abs burner“) – 8 Übungen im Sitzen, Beschreibung von Max
 {id:"bb8",n:"Bauchbrenner",d:"8 Bauchübungen im Sitzen, Hände hinten am Boden – je 10 Wiederholungen (20 s), 5 s Pause, 1 Runde",
  mus:"upper",rounds:1,on:20,off:5,pause:30,reps:10,l:["bb1","bb2","bb3","bb4","bb5","bb6","bb7","bb8"],tip:"Grundposition für alle: auf den Po setzen, Oberkörper zurücklehnen, Hände hinter dem Po am Boden, Finger nach vorne. Die Beine schweben – die Füße dürfen bei manchen Übungen kurz den Boden antippen, aber nie ablegen. Rücken lang, Bauch fest."},
 // 24.12.2026: Bauchbrenner 2 nach Reel arielyu.fit (Max) – 6 Übungen je 20 s, 10 s Pause, 1 Runde
 {id:"bb6",n:"Bauchbrenner 2",d:"6 Bauchübungen am Boden – je 20 s, 10 s Pause, 1 Runde",
  mus:"upper",rounds:1,on:20,off:10,pause:30,l:["bc1","bc2","bc3","bc4","bc5","bc6"],tip:"Lieber langsam und sauber als schnell. In Rückenlage bleibt der untere Rücken am Boden – hebt er ab, Beine höher nehmen. Nicht am Kopf ziehen und ruhig weiteratmen."},
 // 24.12.2026: Bauchbrenner 3 nach Reel grecia.gutierrezz (Max) – 5 Übungen, Füße an der Wand
 {id:"bw5",n:"Bauchbrenner 3",d:"5 Bauchübungen mit den Füßen an der Wand – je 20 s, 10 s Pause, 1 Runde",mus:"upper",rounds:1,on:20,off:10,pause:30,l:["bw1","bw2","bw3","bw4","bw5"],tip:"Po so nah an die Wand, dass die Knie etwa rechtwinklig sind. Kinn leicht zur Brust, nicht am Kopf reißen. Beim Hochkommen ausatmen."},
 // 24.12.2026: Oberkörper ohne Geräte nach Reel violet.faction (Max)
 {id:"ok3",n:"Oberkörper ohne Geräte",d:"3 Übungen für Brust, Schultern und Rücken – je 40 s, 20 s Pause, 3 Runden",mus:"upper",rounds:3,on:40,off:20,pause:60,l:["lsr","ok1","ok2"],tip:"Sauber vor schnell. Wird es zu schwer, kurz absetzen und weitermachen. Beim Pike-Liegestütz nur so tief gehen, wie der Kopf sicher frei bleibt."},
 // 24.12.2026: Schulter-Mobilität (Video igor.system) und Ski-Fit in 4 Stufen (prev:1 = nur über das Menü, nicht in der Liste)
 {id:"sm6",n:"Schulter-Mobilität",d:"6 Übungen in Bauchlage – je 30 s, 10 s Pause, 1 Runde",mus:"stretch",rounds:1,on:30,off:10,pause:30,l:["sm1","sm2","sm3","sm4","sm5","sm6"],tip:"Stirn auf ein Buch oder gefaltetes Handtuch legen, Nacken lang. Du brauchst zwei leichte Bücher. Langsam bewegen, nur so weit, wie es ohne Schmerz geht."},
 ...[["1–2",2,30,30],["3–4",2,40,20],["5–6",3,40,20],["7–8",3,45,15]].map(([w,r,on,off],i)=>({id:"ski"+(i+1),prev:1,n:"Ski-Fit Woche "+w,d:"8 Übungen – je "+on+" s, "+off+" s Pause, "+r+" Runden",mus:"upper",rounds:r,on,off,pause:60,half:["sideL","sideR"],l:["wallsit","sk1","sk2","sk4","sideL","sideR","rb5","sk3"],tip:"Knie zeigen immer in Richtung Zehen. Skispringer in Woche 1 und 2 nur als großer Seitschritt, ohne Sprung."})),
 // 25.12.2026 (Max): Fokus-Workouts Rückenfit und Leg Day
 {id:"rf7",cnt:7,n:"Rückenfit",d:"7 Kräftigungsübungen nur für den Rücken – je 40 s, 15 s Pause, 2 Runden",mus:"upper",rounds:2,on:40,off:15,pause:45,half:["birddogL","birddogR"],l:["birddogL","birddogR","wy","rb5","yhold","row","x_supr","revplank"],tip:"Arme und Brust nur wenige Zentimeter anheben, Blick zum Boden, Nacken lang. Zieht oder sticht es im Rücken: Übung auslassen."},
 // 25.12.2026 (Max): Fokus-Woche Bauch = Bauchbrenner 1, 2 und 3 direkt hintereinander
 {id:"bk3",prev:1,n:"Bauchbrenner komplett",d:"Bauchbrenner 1, 2 und 3 hintereinander – 19 Übungen, je 30 s, 15 s Pause",mus:"upper",rounds:1,on:30,off:15,pause:0,l:["bb1","bb2","bb3","bb4","bb5","bb6","bb7","bb8","bc1","bc2","bc3","bc4","bc5","bc6","bw1","bw2","bw3","bw4","bw5"],tip:"Für die letzten 5 Übungen brauchst du eine freie Wand. Zieht es im unteren Rücken: Beine höher nehmen oder kurz absetzen."},
 {id:"ld6",cnt:6,n:"Leg Day",d:"6 Übungen für Beine und Po – je 45 s, 15 s Pause, 2 Runden",mus:"upper",rounds:2,on:45,off:15,pause:60,half:["x_rdl1L","x_rdl1R"],l:["x_sq","x_lunge","x_rdl1L","x_rdl1R","x_brg","wallsit","x_calfr"],tip:"Knie zeigen immer in Richtung Zehen, Fersen bleiben am Boden. Sauber vor schnell. Beim einbeinigen Kreuzheben darfst du dich mit einer Hand an der Wand abstützen."},
 // 25.12.2026 (Max): Klassik im Januar, Mo/Mi/Fr, gemischt aus allen App-Übungen; Woche 1–2 je 30 s, ab Woche 3 je 40 s (prev:1 = noch nicht in der Liste)
 ...[[1,"a",["x_sq","ubpu","sk2","ubst","wallsit","ubpl"],[]],
 [1,"b",["x_supr","x_brg","trow","sideL","sideR","wy","ubmc"],["sideL","sideR"]],
 [1,"c",["x_jj","sk1","x_dipsr","yhold","bc3","ubpw"],[]],
 [2,"a",["splitL","splitR","lsr","x_calfr","ok2","squat","bb1"],["splitL","splitR"]],
 [2,"b",["birddogL","birddogR","bw1","tpull","bc4","row","xra"],["birddogL","birddogR"]],
 [2,"c",["sk3","x_lunge","lsx","sm1","bw2","ubmc"],[]],
 [3,"a",["xcq","lsf1","x_rdl1L","x_rdl1R","pike","bb2","x_calfr"],["x_rdl1L","x_rdl1R"]],
 [3,"b",["x_superman","bridge1R","bridge1L","curl","bc5","sm2","xbe"],["bridge1R","bridge1L"]],
 [3,"c",["x_sqj","lsk","trow","bb6","bc1","x_jj"],[]],
 [4,"a",["x_bssL","x_bssR","lsd","bridge","xhu","x_boat","wallsit"],["x_bssL","x_bssR"]],
 [4,"b",["revplank","deadbugL","deadbugR","sm5","row","bw3","ubpw"],["deadbugL","deadbugR"]],
 [4,"c",["x_burpee","xsgL","xsgR","lsf3","sm6","bb8","xim"],["xsgL","xsgR"]]].map(([w,k,l,half])=>{const on=w<3?30:40,off=w<3?20:15;return{id:"kj"+w+k,prev:1,cnt:6,n:"Klassik Woche "+w+", "+k.toUpperCase()+": "+{a:"Beine und Drücken",b:"Rücken und Rumpf",c:"Ganzkörper mit Puls"}[k],d:"6 Übungen – je "+on+" s, "+off+" s Pause, 3 Runden",mus:"upper",rounds:3,on,off,pause:60,half,l,tip:"Sauber vor schnell. Liegestütze gehen auch auf den Knien. Zu schwer? In der Erklärung steht immer eine leichtere Variante. Für das Rudern und Ziehen brauchst du ein Handtuch."}}),
 {id:"ls6",n:"Knieliegestütze Spezial",d:"9 Varianten auf den Knien – Fäuste eng, Normal, Fäuste rückwärts, Fäuste breit, Diamant, Breit, mit Rückschieben, 2× Unterarm-Trizeps – je 10 Wdh. (40 s), 5 s Pause, 2 Runden",
  mus:"upper",rounds:2,on:40,off:5,pause:60,reps:10,l:["lsf1","lsk","lsf2","lsf3","lsd","lsw","lsr","lsx","lsc"],tip:"Grundposition: auf den Knien, Füße hinten hoch, Hüfte gebeugt – nur der Oberkörper geht runter. Ziel: je 10 saubere Wiederholungen, schneller geschafft? Kurz halten und durchatmen. Bei den Faust-Übungen auf eine weiche Matte oder ein Handtuch."}];
[["ubpj","Plank Jacks","pj","Hoher Liegestütz. Beine springen auseinander und wieder zusammen – wie ein Hampelmann im Liegen. Hüfte bleibt ruhig."],
 ["ubpu","Liegestütze","push","So viele saubere Liegestütze wie möglich. Notfalls auf den Knien."],
 ["ubst","Schulter-Tippen","taps","Hoher Liegestütz, abwechselnd mit einer Hand die andere Schulter antippen. Hüfte bleibt ruhig."],
 ["ubmc","Bergsteiger","mc","Hoher Liegestütz, Knie abwechselnd schnell zur Brust ziehen."],
 ["ubpl","Plank","plank","Unterarmstütz, Körper eine Linie, Bauch und Po fest."],
 ["ubpw","Plank Walk-up","pw","Aus dem Unterarmstütz nacheinander auf die Hände hochdrücken und wieder runter auf die Unterarme. Hüfte ruhig halten."]
  ,["bb1","Füße zum Po","plank","So geht's: Beide Knie gleichzeitig anziehen, bis die Fersen fast am Po sind, und wieder lang strecken. Die Füße bleiben parallel und berühren sich nicht.","Füße zum Po. Beide Knie gleichzeitig anziehen, Füße parallel, nicht zusammen."],
 ["bb2","Bein hoch und absetzen","plank","So geht's: Abwechselnd ein gestrecktes Bein weit hochheben und wieder runter – unten nur kurz antippen, nicht ablegen. Erst links, dann rechts. 10 Wiederholungen = 5 pro Seite.","Bein hoch und absetzen. Abwechselnd ein gestrecktes Bein hoch."],
 ["bb3","Fersen zusammen zum Po","plank","So geht's: Fersen zusammen. Die Fersen berühren sich die ganze Zeit. Beide Knie gleichzeitig anziehen, bis die Fersen fast am Po sind, dann beide wieder lang strecken.","Fersen zusammen zum Po. Fersen berühren sich, beide Knie anziehen und strecken."],
 ["bb4","Fersen seitlich zum Po","plank","So geht's: Fersen zusammen. Beide Knie anziehen und dabei zur linken Pobacke führen, Beine nach vorne strecken, dann zur rechten Pobacke – dazwischen immer nach vorne. Trifft die seitlichen Bauchmuskeln. 10 Wiederholungen = 5 pro Seite.","Fersen seitlich zum Po. Abwechselnd zur linken und rechten Pobacke, dazwischen nach vorne."],
 ["bb5","Beine gestreckt halten","plank","So geht's: Beide Beine gestreckt und geschlossen hochhalten und dort halten. Ruhig weiteratmen.","Beine gestreckt halten. Beide Beine hoch und halten."],
 ["bb6","Beine auf und zu","plank","So geht's: Beine gestreckt, weit auseinander öffnen und innen wieder zusammenführen. Außen und innen dürfen die Füße kurz den Boden antippen – dazwischen hoch in der Luft.","Beine auf und zu. Gestreckt öffnen, außen und innen kurz antippen."],
 ["bb7","Beine rudern","plank","So geht's: Beine lang und gestreckt, abwechselnd hoch und runter schlagen wie beim Rudern oder Kraulbeinschlag – schnell, aber kontrolliert. Jeder Schlag zählt.","Beine rudern. Gestreckt abwechselnd hoch und runter."],
 ["bb8","Schweben und Bein hoch","plank","So geht's: Beide Beine knapp über dem Boden halten. Abwechselnd ein Bein gestreckt nach oben ziehen und wieder zurück – kein Bein berührt den Boden. 10 Wiederholungen = 5 pro Seite.","Schweben und Bein hoch. Beine knapp über dem Boden, abwechselnd eins hoch."]
  ,["bc1","Spiderman-Plank","plank","So geht's: Hoher Liegestütz, Hände unter den Schultern. Abwechselnd ein Knie außen Richtung Ellbogen ziehen und den Fuß wieder zurückstellen. Körper bleibt eine Linie, der Po wandert nicht hoch.","Spiderman-Plank. Knie abwechselnd außen zum Ellbogen ziehen."],
 ["bc2","Plank mit Hüftkippen","plank","So geht's: Unterarmstütz, Ellbogen unter den Schultern. Die Hüfte abwechselnd nach links und rechts Richtung Boden kippen, dazwischen durch die Mitte. Die Schultern bleiben ruhig.","Plank mit Hüftkippen. Hüfte abwechselnd links und rechts zum Boden."],
 ["bc3","Fahrrad-Crunches","plank","So geht's: Rückenlage, Schultern angehoben, Fingerspitzen locker an den Schläfen. Ein Knie zur Brust ziehen, der gegenüberliegende Ellbogen dreht dazu, das andere Bein lang strecken. Dann wechseln.","Fahrrad-Crunches. Ellbogen zum gegenüberliegenden Knie, anderes Bein strecken."],
 ["bc4","Fersen antippen","plank","So geht's: Rückenlage, Knie angewinkelt, Füße am Boden, Schultern leicht angehoben. Den Oberkörper zur Seite neigen und mit der rechten Hand Richtung rechte Ferse greifen, dann links. Trifft die seitlichen Bauchmuskeln.","Fersen antippen. Schultern hoch, abwechselnd rechts und links zur Ferse greifen."],
 ["bc5","Russian Twist","plank","So geht's: Auf den Po setzen, Oberkörper mit langem Rücken zurücklehnen, Füße knapp über dem Boden. Oberkörper mit den Händen vor der Brust abwechselnd nach links und rechts drehen. Leichter: Fersen am Boden lassen.","Russian Twist. Zurücklehnen, Oberkörper abwechselnd nach links und rechts drehen."],
 ["bc6","Hollow Hold","plank","So geht's: Rückenlage, Arme gestreckt über den Kopf, Beine gestreckt und geschlossen anheben, Schultern vom Boden lösen und halten. Der untere Rücken drückt in den Boden. Leichter: Beine höher oder Knie anwinkeln.","Hollow Hold. Arme und Beine gestreckt hoch, unterer Rücken am Boden, halten."]
 ,["sm1", "Arme seitlich heben", "plank", "So geht's: Bauchlage, Arme gestreckt zur Seite wie ein T, Daumen zeigen nach oben. Beide Arme vom Boden heben, Schulterblätter zusammenziehen, langsam senken.", "Arme seitlich heben. Arme zur Seite, Daumen hoch, Arme heben und langsam senken."]
 ,["sm2", "Großer Armkreis", "plank", "So geht's: Beide Hände an den Hinterkopf, dann die Arme gestreckt über die Seite nach hinten führen, bis die Hände auf dem unteren Rücken liegen. Und wieder zurück. Die Arme bleiben in der Luft.", "Großer Armkreis. Hände vom Hinterkopf über die Seite zum unteren Rücken und zurück."]
 ,["sm3", "Bücher drehen", "plank", "So geht's: In jeder Hand ein leichtes Buch, Arme seitlich gestreckt in der Luft halten. Die Arme langsam ein- und ausdrehen, sodass sich die Bücher drehen.", "Bücher drehen. Bücher seitlich in der Luft halten und langsam drehen."]
 ,["sm4", "Schulterblätter schieben", "plank", "So geht's: Arme schräg nach vorne auf den Boden legen. Die Hände bleiben liegen, nur die Schultern weit nach vorne schieben und wieder zurückziehen.", "Schulterblätter schieben. Hände bleiben liegen, Schultern nach vorne schieben und zurückziehen."]
 ,["sm5", "Armkreis im Wechsel", "plank", "So geht's: Eine Hand am Hinterkopf, die andere auf dem unteren Rücken. Beide Arme über die Seite wechseln, die Arme bleiben in der Luft.", "Armkreis im Wechsel. Eine Hand am Kopf, eine am Rücken, über die Seite wechseln."]
 ,["sm6", "Bücher heben", "plank", "So geht's: Arme mit den Büchern seitlich gestreckt. Vom Boden so hoch heben, wie es geht, und langsam wieder senken.", "Bücher heben. Bücher seitlich hochheben und langsam senken."]
 ,["sk1", "Kniebeuge langsam", "plank", "So geht's: Füße hüftbreit, Arme nach vorne. In 3 Sekunden langsam runter, Brust bleibt hoch, dann zügig hoch.", "Kniebeuge langsam. Kniebeuge. Drei Sekunden runter, zügig hoch."]
 ,["sk2", "Ausfallschritt rückwärts", "plank", "So geht's: Abwechselnd einen großen Schritt nach hinten, das hintere Knie geht kurz über den Boden. Vorne über die ganze Sohle hochdrücken.", "Ausfallschritt rückwärts, Beine im Wechsel."]
 ,["sk3", "Skispringer", "plank", "So geht's: Seitlich von einem Bein aufs andere, weich landen und kurz stabil stehen. Leichter: großer Seitschritt ohne Sprung.", "Skispringer. Seitlich von Bein zu Bein, weich landen."]
 ,["sk4", "Einbeinstand", "plank", "So geht's: Auf einem Bein stehen, Knie leicht gebeugt, Arme zur Seite. Nach der Hälfte das Bein wechseln. Schwerer: Augen zu.", "Einbeinstand. Nach der Hälfte das Bein wechseln."]
 ,["rb5", "Beckenheben", "plank", "So geht's: Rückenlage, Füße aufgestellt. Beim Ausatmen den Po heben, bis Knie, Hüfte und Schultern eine Linie sind, langsam wieder ablegen.", "Beckenheben. Po hoch, langsam ablegen."]
 ,["ok1", "Pike-Liegestütz", "plank", "So geht's: Po weit hoch, Körper wie ein umgedrehtes V, Hände etwas weiter als schulterbreit. Ellbogen beugen und den Kopf langsam vor die Hände Richtung Boden senken, dann hochdrücken. Leichter: Knie etwas beugen oder nicht so tief gehen.", "Pike-Liegestütz. Po hoch, Kopf langsam Richtung Boden, dann hochdrücken."]
 ,["ok2", "Unterarmstütz mit Po hoch", "plank", "So geht's: Unterarmstütz. Füße und Unterarme bleiben fest stehen. Den Po hochschieben und den Oberkörper nach hinten drücken, bis der Kopf zwischen den Armen ist, dann zurück in die Plank.", "Unterarmstütz mit Po hoch. Füße bleiben stehen, Po hochschieben und zurück in die Plank."]
 ,["bw1", "Brücke, Knie zur Brust", "plank", "So geht's: Rückenlage, Beine lang, Fersen hoch an der Wand. Po anheben und oben halten. Abwechselnd ein Knie zur Brust ziehen und den Fuß wieder an die Wand stellen.", "Brücke, Knie zur Brust. Po hoch, Beine lang an die Wand. Abwechselnd ein Knie zur Brust ziehen."]
 ,["bw2", "Crunch durch die Mitte", "plank", "So geht's: Rückenlage, Füße an der Wand, Knie gebeugt. Hände zusammen, Schultern vom Boden heben und die Hände zwischen den Knien durchschieben. Langsam zurück.", "Crunch durch die Mitte. Crunch. Hände zusammen und zwischen den Knien durchschieben."]
 ,["bw3", "Schräger Crunch", "plank", "So geht's: Füße an der Wand. Schultern anheben und mit beiden Händen am rechten Knie vorbei greifen, zurück, dann am linken Knie vorbei.", "Schräger Crunch. Beide Hände abwechselnd rechts und links am Knie vorbei."]
 ,["bw4", "Crunch, Hände zur Decke", "plank", "So geht's: Füße an der Wand, Arme gestreckt nach oben, Hände zusammen. Schultern anheben und die Hände gerade Richtung Decke schieben. Langsam zurück.", "Crunch. Hände gerade zur Decke schieben."]
 ,["bw5", "Seitlich greifen", "plank", "So geht's: Füße an der Wand, Schultern bleiben oben. Den Oberkörper zur Seite neigen und mit der Hand außen am Bein entlang nach vorne greifen, dann die andere Seite.", "Seitlich greifen. Schultern oben lassen, abwechselnd rechts und links nach vorne greifen."]
  // 25.12.2026 (Max): sechs neue Übungen, jeweils mit leichterer Variante im Text
  ,["xcq","Cossack Squat","sqj","So geht's: Sehr breiter Stand. Auf einem Bein tief in die Hocke, das andere Bein bleibt gestreckt. Dann rüber zur anderen Seite. Leichter: nur halb so tief gehen oder an einer Stuhllehne festhalten.","Cossack Squat. Breiter Stand, tief von Seite zu Seite. Leichter: nur halb so tief."]
  ,["xsgL","Einbeinige Kniebeuge zum Stuhl – linkes Bein","sqj","So geht's: Vor einen stabilen Stuhl an der Wand stellen, ein Bein nach vorne strecken. Auf dem anderen Bein langsam runter, bis der Po kurz die Sitzfläche berührt, dann wieder hoch. Leichter: das zweite Bein mit der Ferse am Boden mithelfen lassen.","Einbeinige Kniebeuge zum Stuhl, linkes Bein. Langsam runter, kurz antippen, wieder hoch."]
  ,["xsgR","Einbeinige Kniebeuge zum Stuhl – rechtes Bein","sqj","So geht's: Vor einen stabilen Stuhl an der Wand stellen, ein Bein nach vorne strecken. Auf dem anderen Bein langsam runter, bis der Po kurz die Sitzfläche berührt, dann wieder hoch. Leichter: das zweite Bein mit der Ferse am Boden mithelfen lassen.","Seitenwechsel, rechtes Bein."]
  ,["xim","Iron Mike","sqj","So geht's: Oberarme seitlich waagerecht, Ellbogen 90 Grad gebeugt, Hände nach oben. Tiefer Ausfallschritt, hochspringen, in der Luft die Beine wechseln und weich im anderen Ausfallschritt landen. Leichter: ohne Sprung, abwechselnd nach hinten steigen.","Iron Mike. Arme seitlich, Ellbogen neunzig Grad, von Ausfallschritt zu Ausfallschritt springen. Leichter: ohne Sprung."]
  ,["xhu","Hindu-Liegestütz","push","So geht's: Start mit dem Po weit oben. Kopf und Brust knapp über dem Boden nach vorne durchtauchen, dann Brust hoch und Hüfte tief. Zurück in die Startposition. Leichter: nicht so tief tauchen oder die Knie ablegen.","Hindu-Liegestütz. Po hoch, durchtauchen, Brust hoch. Leichter: Knie ablegen."]
  ,["xbe","Bärengang","mc","So geht's: Auf Hände und Füße, die Knie schweben knapp über dem Boden. Rechte Hand und linker Fuß gehen zusammen, dann andersrum. Vorwärts und rückwärts, wie der Platz reicht. Leichter: auf der Stelle und die Knie zwischendurch kurz ablegen.","Bärengang. Auf Händen und Füßen laufen, Knie knapp über dem Boden."]
  ,["xra","Raupengang","pw","So geht's: Aus dem Stand die Hände vor die Füße setzen, mit den Händen nach vorne laufen, bis du im Liegestütz bist, und wieder zurück. Dann aufrichten. Leichter: Knie beugen und nicht ganz so weit nach vorne laufen.","Raupengang. Mit den Händen nach vorne in den Stütz laufen und zurück."]
  ,["xtb","Tisch-Brücke","bridge","So geht's: Hinsetzen, Hände hinter dem Po aufstellen, Finger zeigen zu den Füßen, Füße hüftbreit am Boden. Hüfte heben, bis Knie, Hüfte und Schultern eine Linie sind, dann langsam senken, ohne den Po abzulegen. Leichter: Hüfte nur halb hoch und zwischendurch absetzen.","Tisch-Brücke. Hände hinter dem Po, Hüfte hoch, bis der Körper wie ein Tisch ist, langsam senken."]
  ,["xrh","Reverse Plank auf den Händen","table","So geht's: Hinsetzen, Beine gestreckt, Hände hinter dem Po unter den Schultern. Hüfte heben, bis der Körper eine gerade Linie ist, und halten. Leichter: Knie beugen oder auf die Unterarme gehen.","Reverse Plank auf den Händen. Beine lang, Hüfte hoch und halten."]
  ,["xbm","Brücken-Marsch","bridge","So geht's: Rückenlage, Füße aufgestellt, Po heben und oben halten. Abwechselnd ein Knie über die Hüfte heben und den Fuß wieder absetzen. Die Hüfte bleibt gerade und sackt nicht ab. Leichter: Fuß nur kurz vom Boden lösen.","Brücken-Marsch. Po bleibt oben, abwechselnd ein Knie anheben."]
  // 26.12.2026 (Reel jones_fitss): drei Liegestütz-Varianten
  ,["xdp","Liegestütz, Füße auf dem Stuhl","push","So geht's: Einen stabilen Stuhl an die Wand stellen. Zehen auf die Sitzfläche, Hände deutlich weiter als schulterbreit am Boden, Körper eine gerade Linie. Runter, bis das Gesicht kurz über dem Boden ist, dann hochdrücken. Der Rücken hängt nicht durch. Leichter: eine niedrigere Stufe nehmen oder normale Liegestütze machen.","Liegestütz mit den Füßen auf dem Stuhl. Körper gerade, langsam runter. Leichter: normale Liegestütze."]
  ,["xip","Liegestütz, Hände auf dem Hocker","push","So geht's: Einen Hocker, eine Bank oder die Couchkante nehmen, die nicht wegrutscht. Mit beiden Händen eng die Kanten greifen, Körper eine gerade Linie. Untere Brust bis kurz über die Kante senken, dann hochdrücken. Leichter: Hände höher, zum Beispiel an die Tischkante oder an die Wand.","Liegestütz mit den Händen auf dem Hocker. Untere Brust zur Kante, dann hochdrücken."]
  ,["xep","Liegestütz, Hände nach außen gedreht","push","So geht's: Hände deutlich weiter als schulterbreit aufsetzen, die Finger zeigen seitlich nach außen. Körper eine gerade Linie. Beim Runtergehen wandern die Ellbogen nach hinten Richtung Füße. Brust bis kurz über den Boden, dann ganz durchstrecken. Zwickt das Handgelenk, die Hände weniger drehen. Leichter: auf den Knien.","Liegestütz mit nach außen gedrehten Händen. Hände weit, Finger zeigen zur Seite, Ellbogen nach hinten. Leichter: auf den Knien."]
  ,["lsf1","Enge Faust-Liegestütze","puk","So geht's: Auf die Fäuste stützen, eng nebeneinander unter der Brust, die Knöchel zeigen nach vorne. Ellbogen nah am Körper, Brust runter bis kurz über die Fäuste, dann hoch – trifft Unterarme und Trizeps.","Enge Faust-Liegestütze. Fäuste eng, Knöchel nach vorne."],
 ["lsk","Knieliegestütze","puk","So geht's: Hände etwas weiter als schulterbreit, Finger nach vorne und leicht nach außen. Ellbogen gehen schräg zur Seite, Brust bis kurz über den Boden, dann hochdrücken.","Knieliegestütze. Hände etwas weiter als schulterbreit, Brust tief."],
 ["lsf2","Faust-Liegestütze rückwärts","puk","So geht's: Auf die Fäuste, etwas breiter und weiter hinten als normal – etwa neben der Brust. Die Knöchel zeigen nach hinten zu den Knien. Ellbogen gehen beim Runtergehen nach hinten. Nur schmerzfrei – drückt es im Handgelenk, normale Faust (Knöchel nach vorne) nehmen.","Faust-Liegestütze rückwärts. Fäuste breiter und weiter hinten, Knöchel zeigen nach hinten."],
 ["lsf3","Breite Faust-Liegestütze","puk","So geht's: Auf die Fäuste, etwas breiter als schulterbreit, Knöchel zeigen nach vorne. Ellbogen gehen zur Seite, Brust tief.","Breite Faust-Liegestütze. Fäuste etwas breiter, Knöchel nach vorne."],
 ["lsd","Diamant-Liegestütze","puk","So geht's: Daumen und Zeigefinger berühren sich unter der Brust und bilden eine Raute. Die Ellbogen gehen beim Runtergehen weit zur Seite – trifft den Trizeps.","Diamant-Liegestütze. Hände bilden unter der Brust eine Raute."],
 ["lsw","Breite Knieliegestütze","puk","So geht's: Hände sehr weit auseinander, ruhig bis neben die Matte, Finger zeigen nach außen. Brust tief, Ellbogen weit zur Seite – trifft Brust und Rücken.","Breite Knieliegestütze. Hände weit auseinander, Brust tief."],
 ["lsr","Liegestütz mit Rückschieben","puk","So geht's: Eine normale Knieliegestütze. Oben angekommen den Po weit nach hinten Richtung Fersen schieben – die Hände bleiben am Boden, bis Arme und Rücken eine Linie sind (wie bei der Dehnung). Dann wieder nach vorne in den Liegestütz und die nächste.","Liegestütz mit Rückschieben. Runter, hoch, dann Po nach hinten, Hände bleiben am Boden."],
 ["lsx","Trizeps mit gefalteten Händen","plank","So geht's: Hände vorne ineinander falten, auf den Unterarmen liegen – wie ein Plank auf den Knien, die Unterarme bilden ein Dreieck. Die Ellbogen vom Boden hochdrücken und wieder ablegen, die Hände bleiben fest liegen. Pure Trizeps-Arbeit.","Trizeps mit gefalteten Händen. Hände gefaltet, Ellbogen hochdrücken und wieder ablegen."],
 ["lsc","Unterarm-Trizeps gekreuzt","plank","So geht's: Ellbogen unter den Schultern auf den Boden, die Unterarme liegen quer voreinander: die linke Faust etwa am rechten Ellbogen und umgekehrt. Ellbogen hochdrücken, die Fäuste bleiben am Boden, dann langsam wieder ablegen.","Unterarm-Trizeps gekreuzt. Fäuste an den Ellbogen, Ellbogen hochdrücken."]
].forEach(([k,n,p,c,s])=>{EX[k]={n,c,hold:k==="xrh"||k==="bb5"||k==="ubpl"||k==="bc6",lib:1};SKMAP[k]=p;TXT["n_"+k]=n+".";TXT["c_"+k]=s||c});
// ---------- Eigenes Workout: alle Übungen wählbar (8.12.2026, Max) – Wiederholungen/Cardio auf Zeit, Extra-Halten, Upper Body, Dehnen ----------
(function(){if(typeof SP_ITEMS==="undefined")return;const XK={};
  const regX=(k,x,suf,n2,hold)=>{EX[k]={n:x.n+(suf?" – "+suf:""),c:x.c,hold:!!hold,lib:1};SKMAP[k]=x.p;TXT["n_"+k]=n2+".";TXT["c_"+k]=x.c;XK[k]=x};
  const sides={bss:1,rdl1:1,bssh:1};
  // Halteübungen, die bisher nur bei den Rekorden standen
  ["boat","bssh","superman"].forEach(id=>{const x=LIBK[id];if(!x)return;
    if(sides[id]){regX("x_"+id+"L",x,"linkes Bein",x.n+", linkes Bein",1);regX("x_"+id+"R",x,"rechtes Bein","Seitenwechsel, rechtes Bein",1);SP_ITEMS.push(["x_"+id,["x_"+id+"L","x_"+id+"R"]])}
    else{regX("x_"+id,x,"","" +x.n,1);SP_ITEMS.push(["x_"+id])}});
  // Wiederholungen & Cardio – auf Zeit, so viele saubere wie möglich
  LIB.filter(x=>x.m==="r"&&!x.u).forEach(x=>{const n2=x.n+", so viele saubere wie möglich";
    if(sides[x.id]){regX("x_"+x.id+"L",x,"linkes Bein",n2+", linkes Bein");regX("x_"+x.id+"R",x,"rechtes Bein","Seitenwechsel, rechtes Bein");SP_ITEMS.push(["x_"+x.id,["x_"+x.id+"L","x_"+x.id+"R"]])}
    else{regX("x_"+x.id,x,"so viele wie möglich",n2);SP_ITEMS.push(["x_"+x.id])}});
  // Upper Body: was es nur dort gibt
  ["ubpj","ubpw","xcq","xim","xhu","xbe","xra","xtb","xrh","xbm","xdp","xip","xep"].forEach(k=>{if(EX[k])SP_ITEMS.push([k])});SP_ITEMS.push(["xsg",["xsgL","xsgR"]]);
  // Dehnen (Hüftbeuger + Brust sind schon drin)
  LIB.filter(x=>x.m==="s"&&!x.ex).forEach(x=>{XK[x.id]=XK[x.id+"L"]=XK[x.id+"R"]=x;SP_ITEMS.push(x.sd?[x.id,[x.id+"L",x.id+"R"]]:[x.id])});
  const d0=spDef;spDef=function(id){const x=XK[spExs(id)[0]];if(x&&x.m==="s")return SP_TIMES.includes(x.sec)?x.sec:30;if(x&&x.m==="r")return 30;return d0(id)};
  window.spInfo=k=>{const x=XK[k];if(!x)return false;
    ask("<b>"+x.n+"</b><br>"+x.c+(x.so?"<ol style='text-align:left;margin:8px 0 0;padding-left:20px'>"+x.so.map(s=>"<li>"+s+"</li>").join("")+"</ol>":"")+(x.tip?"<p class='note' style='margin:8px 0 0'>💡 "+x.tip+"</p>":"")+(x.m==="r"?"<p class='note' style='margin:6px 0 0'>Im eigenen Workout auf Zeit: so viele saubere Wiederholungen wie möglich.</p>":""),()=>{},null,"Okay","Schließen");return true};
})();
function xwSteps(w){const s=[];for(let r=0;r<w.rounds;r++)w.l.forEach((k,j)=>{const last=j===w.l.length-1;const hf=w.half&&w.half.includes(k);s.push([k,hf?Math.round(w.on/2):w.on,last?(r<w.rounds-1?w.pause:0):w.off])});return s}
const xwSec=w=>xwSteps(w).reduce((a,x)=>a+x[1]+x[2],0)+15;
// 12.12.2026: wie oft wer welches Workout geschafft hat (zählt unter Rekorde)
function xwCount(id){const rec=myRec(),k="xw"+id,o=rec[k]||{};rec[k]={b:(o.b||0)+1,bd:todayK(),f:1,fd:o.fd||todayK(),n:(o.n||0)+1};state.ch.rec=rec;rekSave()}
window.xwCount=xwCount;
function xwBoard(id){const k="xw"+id,me=(myRec()[k]||{}).b||0,L=people().map(u=>[u.name,(((u.ch&&u.ch.rec)||{})[k]||{}).b||0]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,5);
  return '<p class="note" style="margin:4px 0 0">Du: <b>'+me+'×</b> geschafft'+(L.length?' · 🏆 '+L.map(x=>x[0]+' '+x[1]+'×').join(', '):'')+'</p>'}
function xwStart(w,go,sun){if(!go){const L=w.l.map((k,i)=>"<li>"+EX[k].n+"</li>").join("");
  // 13.12.2026: kurz – Eckdaten + Los, Übungen und Tipp zum Aufklappen
  ask("<b>"+w.n+"</b><div style=\"margin:6px 0\">"+(w.cnt||w.l.length)+" Übungen · "+(w.rounds>1?w.rounds+" Runden · ":"")+Math.max(1,Math.round(xwSec(w)/60))+" Min · "+(w.reps?"je "+w.reps+" Wdh.":"je "+w.on+" s")+(w.beat?" im Takt":"")+"</div><details style=\"text-align:left;font-size:14px;line-height:1.45\"><summary>Übungen & Tipp</summary><ol style=\"margin:6px 0 0 20px\">"+L+"</ol>"+(w.tip?"<p class=\"note\" style=\"margin:6px 0 0\">💡 "+w.tip+"</p>":"")+"</details>",()=>xwStart(w,1,sun),null,"▶ Los","Abbrechen");return}
  // 12.12.2026: sonntags zählt das Upper Body Workout als Sonntags-Workout (+1)
  if(sun){W.S={t:"Sonntag: "+w.n,s:xwSteps(w),mus:w.mus,tight:1,rounds:w.rounds,per:w.l.length,reps:w.reps,xw:w.id};$("rek").style.display="none";$("rekd").style.display="none";startChk("S");return}
  W.X={t:w.n,s:xwSteps(w),mus:w.mus,tight:1,rounds:w.rounds,per:w.l.length,reps:w.reps,xw:w.id,dt:"✅ "+w.n+" geschafft"+(w.rounds>1?" – "+w.rounds+" Runden":"")+"! Zählt noch nicht für Punkte, aber das brennt."};
  $("rek").style.display="none";$("rekd").style.display="none";startChk("X")}


// ---------- Speicher ----------
const RX=v=>Math.max(0,Math.min(99999,Math.round(+v||0)));
function recMerge(a,b){const o=Object.assign({},a||{});Object.keys(b||{}).forEach(k=>{const x=o[k],y=b[k];if(!x){o[k]=y;return}if(!y)return;
  const f=(x.fd||"9")<=(y.fd||"9")?x:y,bb=(x.b||0)>=(y.b||0)?x:y,hm={};[...(x.h||[]),...(y.h||[])].forEach(h=>hm[h[0]+"|"+h[1]]=h);
  o[k]={b:bb.b,bd:bb.bd,f:f.f,fd:f.fd,n:Math.max(x.n||0,y.n||0),t:Math.max(x.t||0,y.t||0),h:Object.values(hm).sort((p,q)=>p[0]<q[0]?-1:1).slice(-8)}});return o}
// 5.12.2026: Server-Stand gewinnt (Server verliert seit v33 nichts mehr); lokal nur, was der Server noch nicht hat
function tstMerge(a,b){const o=Object.assign({},a||{});Object.keys(b||{}).forEach(k=>{o[k]=Object.assign({},o[k]||{},b[k]||{})});return o}
function myRec(){state.ch=state.ch||{};const m=recMerge(ls("rek",{}),state.ch.rec);state.ch.rec=m;return m}
function myTst(){state.ch=state.ch||{};const m=tstMerge(ls("rekT",{}),state.ch.tst);state.ch.tst=m;return m}
function rekSave(){lsSet("rek",state.ch.rec||{});lsSet("rekT",state.ch.tst||{});save()}
const fmtV=(x,v)=>x.m==="h"?fmtS(v):v+(x.u==="st"?"":" ×");
const fmtVL=(x,v)=>x.m==="h"?fmtS(v):x.u==="st"?"Stufe "+v:v+" Wdh.";
function fmtS(s){s=RX(s);return s<60?s+" s":Math.floor(s/60)+":"+String(s%60).padStart(2,"0")+" min"}
const stp=x=>x.m==="h"?30:(x.st||10);
const tier=(x,v)=>Math.floor((v||0)/stp(x));
// Abzeichen ohne Ende: 🥉 🥈 🥇, danach immer ein Pokal mit der Zahl (Halten in Minuten)
const fmtMin=n=>n*30<60?"30 s":String(n/2).replace(".",",")+" Min";
const badge=(x,n)=>n>0?MED[Math.min(n-1,MED.length-1)]+" "+(x.m==="h"?fmtMin(n):x.u==="st"?"Stufe "+n:(n*stp(x))+"×"):"";
function badgeCount(rec){let n=0;Object.keys(rec||{}).forEach(k=>{if(LIBK[k])n+=tier(LIBK[k],rec[k].b)});return n}
function pct(a,b){return a>0?Math.round((b-a)/a*100):null}

// ---------- Gruppe ----------
function people(){return others.filter(u=>u.name!==state.name).concat(state.name?[{name:state.name,start:state.start,days:state.days,ch:state.ch,me:true}]:[])}
function crowns(){const best={};people().forEach(u=>{const r=(u.ch&&u.ch.rec)||{};Object.keys(r).forEach(k=>{const v=r[k].b||0;if(!v||!LIBK[k])return;if(!best[k]||v>best[k].v)best[k]={v,names:[u.name]};else if(v===best[k].v)best[k].names.push(u.name)})});return best}

// ---------- Zeit unter Spannung ----------
const WSEC={};["A","B","K"].forEach(w=>WSEC[w]=W[w].s.reduce((a,x)=>a+x[1],0));
const CHS=c=>c?c.sec*c.sets*(Array.isArray(c.ex)?c.ex.length:1):0;
function tut(u,from){const days=u.days||{},ch=u.ch||{},st=u.start||START;let s=0;
  Object.keys(days).forEach(k=>{const d=days[k];if(!d||!d.done||k<st||(from&&k<from))return;const w=planFor(k)||"K";s+=Math.round(WSEC[w]*(d.e?.72:1))});
  Object.keys(ch).forEach(k=>{const c=ch[k];if(!c||c.failed||!c.at||(from&&c.at<from))return;const p=k.slice(0,2);
    if(p==="e:")s+=120;else if(p==="d:")s+=CHS(DAILY.find(x=>x.n===c.n));else if(k.slice(0,3)==="wd:")s+=CHS(weeklyFor(weekKey(k.slice(3))))});
  const r=ch.rec||{};if(!from)Object.keys(r).forEach(k=>s+=r[k].t||0);
  return s}
const fmtH=s=>{s=Math.round(s/60);return s<60?s+" Min":Math.floor(s/60)+":"+String(s%60).padStart(2,"0")+" Std."};

// ---------- Oberfläche ----------
document.head.insertAdjacentHTML("beforeend",'<style>'+
 '#rek,#rekd,#rr{display:none;position:fixed;inset:0;background:var(--bg);overflow:auto;padding:20px;z-index:9}#rekd{z-index:10}#rr{z-index:11;text-align:center}'+
 '.rkl{display:grid;grid-template-columns:1fr 1fr;gap:8px}.rkl>div{background:var(--card);border-radius:12px;padding:8px;text-align:center;font-size:13px;cursor:pointer;position:relative}'+
 '.rkl b{display:block;font-size:14px}.rkl small{display:block;color:var(--mut);font-size:12px;margin-top:2px}.rkl .cr{position:absolute;top:6px;right:8px;font-size:16px}'+
 '.rkt{display:flex;gap:6px;overflow-x:auto;margin:0 0 12px;padding-bottom:4px}.rkt .chip{white-space:nowrap;font-size:14px;padding:7px 12px}'+
 '.bdg{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.bdg span{background:#22262e;border-radius:16px;padding:5px 10px;font-size:13px}.bdg span.off{opacity:.35}'+
 '#rrT{font-size:96px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1;margin:14px 0 6px}#rrP{font-size:16px;letter-spacing:2px;font-weight:700;color:var(--warn)}'+
 '#rr.go #rrP{color:var(--acc)}#rrN{font-size:26px;font-weight:800;margin:8px 0 4px}#rrC{color:var(--mut);font-size:15px;min-height:40px;padding:0 6px}#rrI{color:var(--warn);font-size:15px;min-height:22px;margin:4px 0 12px}'+
 '.rrb{width:100%;padding:18px;border:0;border-radius:14px;font-size:19px;font-weight:800;cursor:pointer;background:var(--acc);color:#000;margin-bottom:10px}.rrb.sec{background:#2a2e37;color:var(--fg);font-size:16px;padding:13px}'+
 '.cnt{display:flex;align-items:center;justify-content:center;gap:12px;margin:10px 0 16px}.cnt button{width:64px;height:64px;border-radius:50%;border:0;background:#2a2e37;color:#fff;font-size:30px;font-weight:800;cursor:pointer}.cnt input{width:120px;text-align:center;font-size:44px;font-weight:800;background:#0f1115;color:#fff;border:1px solid #333;border-radius:12px;padding:6px}'+
 '.tst{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #2a2e37;font-size:15px}.tst:last-child{border:0}.tst small{color:var(--mut)}'+
 '.tutb{display:flex;gap:8px}.tutb div{flex:1;background:#22262e;border-radius:10px;padding:8px;text-align:center}.tutb b{display:block;font-size:18px}.tutb span{font-size:11px;color:var(--mut)}'+
'</style>');
document.body.insertAdjacentHTML("beforeend",
 '<div id="rek"><div style="max-width:480px;margin:0 auto"><div class="row" style="justify-content:space-between"><h1>👑 Rekorde &amp; Dehnen</h1><button class="chip" id="rekX">Schließen ✕</button></div>'+
 '<div class="sub" id="rekSub" style="margin-bottom:10px"></div><div class="rkt" id="rekTabs"></div><div id="rekBody"></div></div></div>'+
 '<div id="rekd"><div style="max-width:480px;margin:0 auto"><div class="row" style="justify-content:space-between"><span class="note" id="rekdM"></span><button class="chip" id="rekdX">Zurück ✕</button></div><div id="rekdB"></div></div></div>'+
 '<div id="rr"><div style="max-width:480px;margin:0 auto"><div id="rrP"></div><div id="rrN"></div><svg id="rrSk" class="sk" viewBox="0 0 200 110"></svg><div id="rrC"></div><div id="rrT">0</div><div id="rrI"></div><div id="rrB"></div></div></div>');
// Einstieg unter den Workouts
(function(){const n=$("lvl")&&$("lvl").nextElementSibling;if(n)n.insertAdjacentHTML("afterend",'<button class="wbtn" id="bRek" style="padding:12px 16px"><b style="font-size:16px;margin:0">👑 Rekorde &amp; Dehnen <span style="font-size:12px;color:var(--mut);font-weight:400">· freiwillig</span></b><span id="bRekS"></span></button><div id="tstBox"></div>');
  const c=$("cal")&&$("cal").closest(".card");if(c)c.insertAdjacentHTML("afterend",'<div class="card" id="tutBox"></div>');
  $("tab-rank").insertAdjacentHTML("beforeend",'<div class="card" id="rkTut"></div><div class="card" id="rkRec"></div><div class="card" id="rkTst" style="display:none"></div>');
  const h=[...document.querySelectorAll("#help h2")].find(x=>/Steigern/.test(x.textContent));
  if(h&&h.nextElementSibling)h.nextElementSibling.insertAdjacentHTML("afterend",'<h2>7. Rekorde &amp; Dehnen (freiwillig)</h2><ul><li>Unter dem Workout: <b>„👑 Rekorde &amp; Dehnen“</b>. Über '+LIB.length+' Übungen mit Skizze – Halten auf Zeit, Wiederholungen am Stück, 60-Sekunden-Sprints und Dehnen.</li><li><b>Rekordversuch</b> jederzeit, so oft du willst. Gibt keine Punkte, nur Abzeichen: beim Halten alle 30 s – 🥉 30 s, 🥈 1 Min, 🥇 1,5 Min, danach ein 🏆 für jede weitere halbe Minute (2 Min, 2,5 Min, 3 Min … ohne Ende), bei Wiederholungen alle 5 oder 10.</li><li>Dein erster Versuch bleibt gespeichert – so siehst du, wie viel du zugelegt hast. Wer in der Gruppe vorne liegt, bekommt die 👑.</li><li><b>Fitness-Test:</b> Liegestütze, Plank, Wandsitzen, Hollow Body – am 1.12. Pflicht vor dem ersten Workout, ab 27.12. freiwillig der Abschlusstest Im Ranking zählt nur, um wie viel Prozent du dich verbessert hast.</li><li><b>Dehnen:</b> einzeln oder als Ablauf mit Ansage – zählt nicht, tut aber gut.</li></ul>')})();
$("bRek").onclick=()=>rekOpen("h");$("rekX").onclick=()=>{$("rek").style.display="none"};
$("rekdX").onclick=()=>{$("rekd").style.display="none";if($("rek").style.display!=="none")rekRender()};

let rekTab="h",rkLoop=0;
// Bild zum Zeitpunkt ms: Bewegungsablauf (seq) oder einfaches Hin und Her
function poseAt(P,ms,hold){if(P.seq){const S=P.seq,tot=S.reduce((a,x)=>a+x[1],0);let t=ms%tot,i=0;while(t>S[i][1]){t-=S[i][1];i++}const a=S[(i+S.length-1)%S.length][0],b=S[i][0],x=t/S[i][1],e=x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
  return skDraw(Object.assign({},P,{fr:b===P.s||b===P.e?1:0}),lerpP(a,b,e),false)+'<text x="100" y="12" fill="var(--warn)" font-size="11" font-weight="700" text-anchor="middle">'+S[i][2]+'</text>'}
  const x=hold?1:loopX(ms);return skDraw(P,lerpP(P.s,P.e,x),x>.99)}
function rekOpen(t){rekTab=t||rekTab;$("rek").style.display="block";$("rek").scrollTop=0;rekRender()}
// 13.12.2026: nur sichtbare Figuren und höchstens 20 Bilder/s neu zeichnen (schont schwache Handys)
function inView(el){const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width>0}
function animAll(sel,stopIf){cancelAnimationFrame(rkLoop);const t0=performance.now();let last=-1e9,first=true;const f=now=>{if(stopIf())return;
  if(now-last>=50){last=now;document.querySelectorAll(sel).forEach(el=>{if(!first&&!inView(el))return;const P=POSE[el.dataset.p];if(P)el.innerHTML=poseAt(P,now-t0)});first=false}
  rkLoop=requestAnimationFrame(f)};rkLoop=requestAnimationFrame(f)}
function rekRender(){const rec=myRec(),cr=crowns(),nb=badgeCount(rec),nr=Object.keys(rec).filter(k=>LIBK[k]).length;
  $("rekSub").innerHTML='<details class="note" style="margin:0 0 8px"><summary>Freiwillig · keine Punkte · nur Abzeichen ⓘ</summary>Teste z. B. Plank und Liegestütze am Anfang und am Ende des Monats – so siehst du deinen Fortschritt. Der erste Versuch ist dein Startwert.</details>'+
    (nr?'':'<button class="rrb" id="rekFirst" style="font-size:17px">💪 Liegestütz-Rekord starten</button>')+
    '<span class="note">Bisher: <b>'+nr+'</b> Rekorde · <b>'+nb+'</b> Abzeichen</span>';
  if($("rekFirst"))$("rekFirst").onclick=()=>rekDetail("pu");
  const tabs=[["w","💪 Workouts"],["h","⏱ Halten"],["r","🔥 Bis zum Limit"],["s","🧘 Dehnen"],["t","📏 Test"]];
  $("rekTabs").innerHTML=tabs.map(t=>'<button class="chip'+(t[0]===rekTab?" on":"")+'" data-t="'+t[0]+'">'+t[1]+'</button>').join("");
  $("rekTabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{rekTab=b.dataset.t;rekRender()});
  let h="";
  if(rekTab==="t")h=tstHtml(true);
  else if(rekTab==="w")h='<p class="note" style="margin:0 0 10px">Fertige Workouts mit Ansage, Figuren und eigenem Beat – einfach Handy hinlegen und mitmachen. Freiwillig, zählt noch nicht für Punkte.</p>'+XW.map((w,i)=>w.prev?'':'<button class="wbtn" data-xw="'+i+'" style="padding:12px 16px"><b style="font-size:16px;margin:0">▶ '+w.n+' · ca. '+Math.max(1,Math.round(xwSec(w)/60))+' Min</b><span>'+w.d+'</span></button>'+xwBoard(w.id)).join("")
    +XW.filter(w=>!w.prev).map(w=>'<p class="note" style="margin:14px 0 6px"><b>'+w.n+'</b></p><div class="rkl">'+w.l.map(k=>'<div><svg class="sk ubsk" data-ub="'+k+'" viewBox="0 0 200 110"></svg><b>'+EX[k].n+'</b><small>'+(w.reps?w.reps+' Wdh.':w.on+' s')+(w.beat?' · im Takt':'')+'</small></div>').join("")+'</div>').join("");
  else{if(rekTab==="h")h+='<p class="note" style="margin:0 0 10px">Halten, so lange es sauber geht. Alle 30 s ein Abzeichen.</p>';
    if(rekTab==="r")h+='<p class="note" style="margin:0 0 10px">So viele saubere Wiederholungen wie möglich – ohne Pause. Am Ende eintragen.</p>';
    if(rekTab==="r60")h+='<p class="note" style="margin:0 0 10px">60 Sekunden Vollgas, mitzählen, am Ende eintragen.</p>';
    if(rekTab==="s")h+=ROUT.map((r,i)=>{const sec=routSteps(r).reduce((a,x)=>a+x[1]+(x[2]?14:0),0);return '<button class="wbtn" data-r="'+i+'" style="padding:12px 16px"><b style="font-size:16px;margin:0">▶ '+r.n+' · ca. '+Math.round(sec/60)+' Min</b><span>'+r.d+' – mit Ansage, einfach mitmachen</span></button>'}).join("")+'<p class="note" style="margin:0 0 10px">Oder einzeln: Übung antippen.</p>';
    h+='<div class="rkl">'+LIB.filter(x=>x.m===rekTab).map(x=>{const r=rec[x.id],c=cr[x.id],mine=c&&r&&r.b===c.v;
      return '<div data-k="'+x.id+'">'+(mine&&others.length?'<span class="cr">👑</span>':'')+(window.VFIG&&VFIG.rk(x)?'<svg class="sk" viewBox="0 0 200 110">'+skSvg(VFIG.rk(x),"e")+'</svg>':'<svg class="sk rsk" data-p="'+x.p+'" viewBox="0 0 200 110"></svg>')+'<b>'+x.n+'</b><small>'+(x.m==="s"?(x.sd?x.sec+" s pro Seite":x.sec+" s"):r?(badge(x,tier(x,r.b))||"")+" · Rekord "+fmtV(x,r.b):"noch kein Rekord")+'</small></div>'}).join("")+'</div>'}
  $("rekBody").innerHTML=h;
  $("rekBody").querySelectorAll(".rkl>div[data-k]").forEach(el=>el.onclick=()=>rekDetail(el.dataset.k));
  $("rekBody").querySelectorAll("button[data-r]").forEach(b=>b.onclick=()=>routStart(ROUT[+b.dataset.r]));
  $("rekBody").querySelectorAll("button[data-xw]").forEach(b=>b.onclick=()=>xwStart(XW[+b.dataset.xw]));
  tstBind($("rekBody"));
  animAll("#rek .rsk",()=>$("rek").style.display==="none"||$("rekd").style.display==="block"||$("rr").style.display==="block")
  if(rekTab==="w"&&typeof ubAll==="function")ubAll("#rek .ubsk",()=>$("rek").style.display==="none"||rekTab!=="w"||$("rr").style.display==="block")}
function routSteps(r){const s=[];r.l.forEach(id=>stretchSteps(LIBK[id],r.sec||LIBK[id].sec).forEach(x=>s.push(x.slice())));s.forEach((x,i)=>x[2]=i===s.length-1?0:5);return s}
function routStart(r){W.X={t:r.n,s:routSteps(r),dt:"🧘 "+r.n+" geschafft – zählt nicht für Punkte, aber dein Körper sagt danke."};$("rek").style.display="none";$("rekd").style.display="none";startChk("X")}
function rekDetail(id){const x=LIBK[id],rec=myRec(),r=rec[id],cr=crowns()[id];
  let h='<h2 style="font-size:22px;margin:4px 0 6px">'+x.n+'</h2>'+(window.VFIG&&VFIG.rk(x)?'<div id="rkV"></div>':'<svg class="sk rsk2" data-p="'+x.p+'" viewBox="0 0 200 110"></svg>');
  if(x.need)h+='<p class="note" style="text-align:center">Du brauchst: '+x.need+'</p>';
  if(x.m!=="s"){
    h+='<div class="card" style="margin-top:10px">';
    if(r){const g=pct(r.f,r.b);h+='<div class="tutb"><div><b>'+fmtV(x,r.b)+'</b><span>Rekord ('+r.bd.split("-").reverse().slice(0,2).join(".")+'.)</span></div><div><b>'+fmtV(x,r.f)+'</b><span>Erster Versuch</span></div><div><b>'+(g>0?"+"+g+" %":"–")+'</b><span>Steigerung</span></div></div>'}
    else h+='<p class="note" style="margin:0">Noch kein Versuch – der erste Versuch ist dein Startwert.</p>';
    if(cr&&others.length)h+='<p class="note" style="margin:8px 0 0">👑 Gruppenrekord: <b>'+fmtVL(x,cr.v)+'</b> – '+cr.names.map(esc).join(", ")+'</p>';
    const n=Math.max(tier(x,r&&r.b)+2,4);let bd="";for(let i=1;i<=n;i++)bd+='<span class="'+(r&&tier(x,r.b)>=i?"":"off")+'">'+badge(x,i)+'</span>';
    h+='<div class="bdg">'+bd+'</div><button class="rrb" id="rdGo">▶ Rekordversuch starten</button></div>'}
  else h+='<button class="rrb" id="rdGo" style="margin-top:10px">▶ Dehnen starten · '+(x.sd?x.sec+" s pro Seite":x.sec+" s")+'</button>';
  h+='<h4 style="color:var(--acc);margin:14px 0 6px">So geht\'s</h4><ol style="padding-left:20px">'+x.so.map(s=>'<li style="font-size:15px;line-height:1.5;color:#ddd;margin-bottom:4px">'+s+'</li>').join("")+'</ol><div class="banner info" style="margin-top:12px">💡 '+x.tip+'</div>';
  if(r&&r.h&&r.h.length>1)h+='<h4 style="color:var(--acc);margin:14px 0 6px">Letzte Versuche</h4><p class="note">'+r.h.slice().reverse().map(e=>e[0].split("-").reverse().slice(0,2).join(".")+". "+fmtV(x,e[1])).join(" · ")+'</p>';
  $("rekdM").textContent=RK_MODE[x.m];$("rekd").dataset.k=id;$("rekdB").innerHTML=h;$("rekd").style.display="block";$("rekd").scrollTop=0;
  $("rdGo").onclick=()=>{if(x.m==="s"){W.X={t:x.n,s:stretchSteps(x),dt:"🧘 Gedehnt – zählt nicht für Punkte, tut aber gut."};$("rek").style.display="none";$("rekd").style.display="none";startChk("X")}else rrStart(x)};
  {const v=document.getElementById("rkV");if(v)VFIG.mount(v,VFIG.rk(x))}
  animAll("#rekd .rsk2",()=>$("rekd").style.display==="none"||$("rr").style.display==="block")}
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

// ---------- Rekordversuch ----------
let RR=null;
function rrSay(t){say([{t}],true)}
async function rrStart(x,test){await unlockAudio();lock();
  RR={x,test,ph:"prep",t0:Date.now()+10000,best:((myRec()[x.id]||{}).b)||0,saidRec:false,lastTier:0,v:0};
  $("rr").className="";$("rr").style.display="block";$("rrN").textContent=x.n;$("rrC").textContent=x.c;$("rrI").textContent=RR.best?"Dein Rekord: "+fmtVL(x,RR.best):"Erster Versuch – das wird dein Startwert.";
  rrSay("Rekordversuch: "+x.n+". "+x.c+(x.m==="h"?" Die Zeit läuft, bis du Stopp drückst.":x.m==="r60"?" Sechzig Sekunden. Mitzählen!":" Mitzählen! Am Ende trägst du die Zahl ein.")+" Geh in Position.");
  $("rrB").innerHTML='<button class="rrb sec" id="rrQ">Abbrechen</button>';$("rrQ").onclick=rrQuit;
  clearInterval(RR.iv);RR.iv=setInterval(rrTick,100);rrTick();
  const P=POSE[x.p],t0=performance.now();cancelAnimationFrame(rkLoop);
  const f=now=>{if(!RR||$("rr").style.display==="none")return;const hold=x.m==="h"&&!(RR.ph==="prep"&&(RR.t0-Date.now())>4000);$("rrSk").innerHTML=poseAt(P,now-t0,hold);rkLoop=requestAnimationFrame(f)};rkLoop=requestAnimationFrame(f)}
function rrTick(){if(!RR)return;const x=RR.x,now=Date.now();
  if(RR.ph==="prep"){const r=Math.ceil((RR.t0-now)/1000);$("rrP").textContent="GLEICH GEHT'S LOS";$("rrT").textContent=Math.max(0,r);
    if(r<=3&&r>0&&RR.cd!==r){RR.cd=r;beep(700,.12);if(!quiet)rrSay(String(r))}
    if(now>=RR.t0){RR.ph="go";RR.s0=now;$("rr").className="go";beep(1200,.3);rrSay(x.m==="h"?"Los! Halten!":"Los!");
      $("rrB").innerHTML='<button class="rrb" id="rrS">'+(x.m==="r60"?"⏹ Vorzeitig beenden":"🏁 Stopp – fertig")+'</button>';$("rrS").onclick=rrStop}
    return}
  if(RR.ph!=="go")return;const el=(now-RR.s0)/1000;
  if(x.m==="r60"){const r=Math.max(0,60-el);$("rrP").textContent="MITZÄHLEN!";$("rrT").textContent=Math.ceil(r);
    if(r<=30.05&&!RR.m30){RR.m30=1;rrSay("Noch dreißig Sekunden!")}if(r<=10.05&&!RR.m10){RR.m10=1;rrSay("Noch zehn! Vollgas!")}
    if(r<=0){rrStop();return}return}
  const s=Math.floor(el);$("rrT").textContent=x.m==="h"?(s<60?s:Math.floor(s/60)+":"+String(s%60).padStart(2,"0")):s;
  $("rrP").textContent=x.m==="h"?"HALTEN!":"ZÄHLEN!";
  if(x.m==="h"){const tr=Math.floor(s/30);
    if(RR.best&&s>RR.best&&!RR.saidRec){RR.saidRec=true;beep(1500,.2);rrSay("Neuer Rekord! Weiter!");$("rrI").textContent="🎉 Neuer Rekord läuft!"}
    else if(tr>RR.lastTier){RR.lastTier=tr;beep(1000,.15);rrSay((tr*30<60?"30 Sekunden":fmtMin(tr).replace(" Min"," Minuten").replace(",5"," einhalb"))+"!"+(tr>tier(x,RR.best)?" Neues Abzeichen!":""));if(!RR.saidRec)$("rrI").textContent=badge(x,tr)+" geschafft"}}}
function rrQuit(){if(!RR)return;clearInterval(RR.iv);RR=null;$("rr").style.display="none";say([],true);try{if(wl){wl.release();wl=null}}catch(e){}if($("rekd").style.display==="block")rekDetail($("rekd").dataset.k);else if($("rek").style.display==="block")rekRender()}
function rrStop(){const x=RR.x,el=(Date.now()-RR.s0)/1000;RR.ph="end";RR.el=el;clearInterval(RR.iv);beep(500,.3);
  $("rr").className="";
  if(x.m==="h"){RR.v=Math.floor(el);rrResult()}
  else{$("rrP").textContent=x.m==="r60"?"ZEIT!":"FERTIG";rrSay(x.m==="r60"?"Zeit! Wie viele hast du geschafft?":"Stark! Wie viele hast du geschafft?");
    $("rrT").textContent="";$("rrI").textContent=x.u==="st"?"Höchste komplett geschaffte Stufe:":"Wie viele saubere Wiederholungen?";
    const st0=RR.best||0;$("rrB").innerHTML='<div class="cnt"><button id="rrM">−</button><input id="rrV" inputmode="numeric" maxlength="4" value="'+(x.u==="st"?Math.max(1,st0):0)+'"><button id="rrPl">+</button></div><button class="rrb" id="rrOk">Eintragen</button><button class="rrb sec" id="rrQ">Verwerfen</button>';
    const v=$("rrV");$("rrM").onclick=()=>{v.value=Math.max(0,RX(v.value)-1)};$("rrPl").onclick=()=>{v.value=RX(v.value)+1};
    $("rrOk").onclick=()=>{RR.v=RX(v.value);if(!RR.v&&!RR.test){rrQuit();return}rrResult()};$("rrQ").onclick=rrQuit}}
function rrResult(){const x=RR.x,v=RR.v,rec=myRec(),old=rec[x.id],t=todayK();
  // Starttest: 0 ist erlaubt (1.12.2026) – bei Liegestützen erst fragen, ob es auf den Knien klappt
  if(!v&&RR.test){const ph=RR.test,zero=()=>{tstSet(ph,x.id,0);rekSave();if(typeof save==="function")save();$("rrT").textContent="0";$("rrI").innerHTML="✅ Eingetragen: 0 – völlig okay!<br>Beim Abschlusstest siehst du, was du dazugewonnen hast. 💪";$("rrB").innerHTML='<button class="rrb" id="rrQ">Weiter</button>';$("rrQ").onclick=rrQuit};
    if(x.id==="pu")return ask("💪 <b>Kannst du wirklich keine Liegestütze?</b><br>Das ist völlig okay! Probier es gerne nochmal auf den Knien – das zählt genauso.",()=>{rrQuit();setTimeout(()=>rrStart(LIBK.puk,ph),300)},zero,"Auf den Knien probieren","0 eintragen");
    return ask("<b>Wirklich 0?</b><br>Das ist völlig okay – dann tragen wir 0 ein.",zero,()=>{rrQuit()},"0 eintragen","Nochmal versuchen")}
  if(!v){$("rrT").textContent="0";$("rrB").innerHTML='<button class="rrb sec" id="rrQ">Schließen</button>';$("rrQ").onclick=rrQuit;return}
  const isRec=!old||v>old.b,isFirst=!old,t0=tier(x,old&&old.b),t1=tier(x,v),sec=x.m==="h"?v:x.m==="r60"?60:Math.min(RX(RR.el),600);
  rec[x.id]={b:isRec?v:old.b,bd:isRec?t:old.bd,f:old?old.f:v,fd:old?old.fd:t,n:(old?old.n:0)+1,t:(old?old.t||0:0)+sec,h:[...((old&&old.h)||[]),[t,v]].slice(-8)};
  if(RR.test)tstSet(RR.test,x.id,v);
  state.ch.rec=rec;rekSave();
  const g=old?pct(old.f,v):null,nb=t1>t0?badge(x,t1):"";
  $("rrP").textContent=isFirst?"STARTWERT":isRec?"NEUER REKORD":"GESCHAFFT";$("rrT").textContent=fmtV(x,v).replace(" min","").replace(" s","s");
  $("rrI").innerHTML=(nb?'<span style="font-size:22px">'+nb.split(" ")[0]+'</span> <b>Neues Abzeichen: '+nb+'</b><br>':'')+(isFirst?"Dein erster Wert ist gespeichert. Ab jetzt geht's nur noch hoch.":isRec?"Alter Rekord: "+fmtVL(x,old.b)+(g>0?" · seit dem ersten Versuch +"+g+" %":""):"Rekord bleibt bei "+fmtVL(x,old.b)+". Nächstes Mal!");
  rrSay(isFirst?"Startwert gespeichert!":isRec?"Neuer Rekord! "+(nb?"Und ein neues Abzeichen!":"Stark!"):"Gut gemacht. Rekord bleibt stehen.");if(isRec)beep(1500,.4);
  const cr=crowns()[x.id];if(isRec&&others.length&&cr&&cr.names.includes(state.name))$("rrI").innerHTML+='<br>👑 Gruppenrekord!';
  $("rrB").innerHTML='<button class="rrb" id="rrQ">'+(RR.test?"Weiter zum Test":"Fertig")+'</button>';
  $("rrQ").onclick=()=>{const tt=RR&&RR.test;clearInterval(RR&&RR.iv);RR=null;$("rr").style.display="none";try{if(wl){wl.release();wl=null}}catch(e){}renderMenu();
    if(tt){rekTab="t";rekOpen("t")}else if($("rekd").style.display==="block")rekDetail(x.id);else if($("rek").style.display==="block")rekRender()}}

// ---------- Fitness-Test ----------
function tstPhase(){const T=myTst();return todayK()>=RT0&&tstDone(T.t0)?"t1":"t0"}
const tstDone=o=>!!(o&&TEST.every(e=>o[e.id]!==undefined));
function tstSet(ph,id,v){const T=myTst();T[ph]=T[ph]||{};T[ph][id==="puk"?"pu":id]=v;if(id==="puk"||id==="pu")T[ph].k=id==="puk"?1:0;if(!T[ph].d)T[ph].d=todayK();state.ch.tst=T}
function tstHtml(full){const T=myTst(),ph=tstPhase(),o=T[ph]||{},t=todayK(),done=tstDone(o);
  if(!full&&done)return "";
  const must=ph==="t0"&&t>=CH0,lab=ph==="t0"?(must?"Pflicht vor dem ersten Workout":t<CH0?"ab 1.12. Pflicht vor dem ersten Workout":"freiwillig"):"freiwillig";
  if(!full)return '<div class="banner info" id="tstOpen" style="cursor:pointer;margin-bottom:10px;border:2px solid '+(must?"var(--warn)":"var(--acc)")+'">📏 <b>'+(ph==="t0"?"Starttest":"Abschlusstest")+'</b> <small>('+lab+', ca. 8 Min)</small><br>'+(ph==="t0"?"Wie fit bist du am Start? ":"Wie viel hat der Dezember gebracht? ")+'<b>'+TEST.filter(e=>o[e.id]!==undefined).length+'/4</b> erledigt ›</div>';
  let h='<div class="card"><h3 style="margin-bottom:4px">📏 '+(ph==="t0"?"Starttest":"Abschlusstest")+' <span style="font-size:12px;color:var(--mut);font-weight:400">'+lab+' · ca. 8 Min</span></h3>';
  h+='<p class="note" style="margin:0 0 6px">'+(ph==="t0"?(done?"✅ Starttest erledigt. Ab <b>27.12.</b> gibt es freiwillig den Abschlusstest – dann siehst du, um wie viel Prozent du besser geworden bist."+(t<="2026-12-07"?" Bis 7.12. kannst du einzelne Tests noch wiederholen.":""):"4 Übungen, jeweils bis nichts mehr geht. Dazwischen so lange Pause, wie du brauchst. Ab 27.12. kannst du freiwillig denselben Test nochmal machen – im Ranking zählt nur, um wie viel Prozent du dich verbessert hast."):"Derselbe Test wie am Anfang. Jetzt zeigt sich, was der Dezember gebracht hat!")+'</p>';
  const kk=ph==="t1"?(T.t0&&T.t0.k):o.k;
  TEST.forEach(e=>{const id=e.id==="pu"&&kk?"puk":e.id,x=LIBK[id],v=o[e.id],v0=T.t0&&T.t0[e.id],open=ph==="t1"||v===undefined||t<="2026-12-07";
    const nm=e.id==="pu"?"Liegestütze am Stück"+(kk&&(v!==undefined||ph==="t1")?" (Knie)":""):x.n;
    let sub="";if(ph==="t1"&&v0!==undefined)sub='Start: '+fmtVL(x,v0)+(v!==undefined?" → "+fmtVL(x,v)+" ("+(pct(v0,v)>=0?"+":"")+pct(v0,v)+" %)":"");else if(v!==undefined)sub=fmtVL(x,v);
    h+='<div class="tst"><div>'+(v!==undefined?"✅":"⬜")+' '+nm+(sub?'<br><small>'+sub+'</small>':'')+'</div>'+(open?'<button class="chip" data-tx="'+e.id+'">'+(v!==undefined?"↻":"▶ Start")+'</button>':'')+'</div>'});
  if(ph==="t1"&&done)h+='<p style="margin-top:10px;font-size:17px"><b>Gesamt: '+(tstScore(T)>=0?"+":"")+tstScore(T)+' %</b> gegenüber dem Starttest 💪</p>';
  return h+'</div>'}
function tstScore(T){const a=TEST.map(e=>pct(T.t0[e.id],T.t1[e.id])).filter(v=>v!==null);return a.length?Math.round(a.reduce((p,q)=>p+q,0)/a.length):0}
function tstBind(el){el.querySelectorAll("button[data-tx]").forEach(b=>b.onclick=()=>{const id=b.dataset.tx,ph=tstPhase(),T=myTst();
  if(id==="pu"){if(ph==="t1"){rrStart(LIBK[T.t0.k?"puk":"pu"],ph);return}
    ask("💪 <b>Liegestütze am Stück</b><br>Normal oder auf den Knien? Beim Abschlusstest machst du dieselbe Variante.",()=>rrStart(LIBK.pu,ph),()=>rrStart(LIBK.puk,ph),"Normal","Auf den Knien");return}
  rrStart(LIBK[id],ph)})}

// ---------- Ranking & Startseite ----------
function rekMenu(){const rec=myRec();myTst();const nb=badgeCount(rec),nr=Object.keys(rec).filter(k=>LIBK[k]).length;
  if($("bRekS"))$("bRekS").textContent=LIB.length+" Übungen · Rekordversuch jederzeit · "+(nr?nr+" Rekorde, "+nb+" Abzeichen":"teste deine Fitness – jetzt ersten Rekord aufstellen");
  if($("tstBox")){$("tstBox").innerHTML=tstHtml(false);const o=$("tstOpen");if(o)o.onclick=()=>rekOpen("t")}
  const me={days:state.days,ch:state.ch,start:state.start},m0=todayK().slice(0,8)+"01",all=people().reduce((a,u)=>a+tut(u),0);
  if($("tutBox"))$("tutBox").innerHTML='<h3>⏱ Zeit unter Spannung</h3><div class="tutb"><div><b>'+fmtH(tut(me,m0))+'</b><span>diesen Monat</span></div><div><b>'+fmtH(tut(me))+'</b><span>insgesamt</span></div><div><b>'+fmtH(all)+'</b><span>ganze Gruppe</span></div></div><p class="note" style="margin-top:8px">Alle Sekunden, in denen du gehalten, gedrückt oder gezählt hast – Workouts, Challenges und Rekordversuche (Pausen zählen nicht).</p>'}
function rekRank(){if(!$("rkTut"))return;const P=people(),rows=P.map(u=>({n:u.name,me:!!u.me,s:tut(u)})).sort((a,b)=>b.s-a.s),all=rows.reduce((a,r)=>a+r.s,0);
  $("rkTut").innerHTML='<h3>⏱ Zeit unter Spannung</h3><p class="sub" style="margin-bottom:6px">Zusammen schon <b>'+fmtH(all)+'</b> gehalten 💪</p>'+rows.map(r=>'<div class="tst"'+(r.me?' style="color:var(--acc)"':'')+'><span>'+esc(r.n)+'</span><b>'+fmtH(r.s)+'</b></div>').join("");
  const cr=crowns(),ks=LIB.filter(x=>cr[x.id]);
  $("rkRec").innerHTML='<h3>👑 Rekorde der Gruppe</h3>'+(ks.length?ks.map(x=>'<div class="tst" data-k="'+x.id+'" style="cursor:pointer"><span>'+x.n+'<br><small>'+cr[x.id].names.map(esc).join(", ")+'</small></span><b>'+fmtVL(x,cr[x.id].v)+'</b></div>').join(""):'<p class="note">Noch keine Rekorde. Unter „Training“ → „👑 Rekorde &amp; Dehnen“ den ersten aufstellen!</p>');
  $("rkRec").querySelectorAll("[data-k]").forEach(el=>el.onclick=()=>{rekOpen(LIBK[el.dataset.k].m);rekDetail(el.dataset.k)});
  const ts=P.map(u=>({n:u.name,me:!!u.me,T:(u.ch&&u.ch.tst)||{}})).filter(u=>tstDone(u.T.t0));
  const el=$("rkTst");if(!ts.length){el.style.display="none";return}el.style.display="block";
  const fin=ts.filter(u=>tstDone(u.T.t1)).map(u=>Object.assign(u,{p:tstScore(u.T)})).sort((a,b)=>b.p-a.p);
  el.innerHTML='<h3>📏 Fitness-Test: Verbesserung</h3>'+(fin.length?fin.map((u,i)=>'<div class="tst"'+(u.me?' style="color:var(--acc)"':'')+'><span>'+(["🥇","🥈","🥉"][i]||i+1+".")+" "+esc(u.n)+'</span><b>'+(u.p>=0?"+":"")+u.p+' %</b></div>').join(""):'')+
    '<p class="note" style="margin-top:6px">Starttest gemacht: '+ts.map(u=>esc(u.n)).join(", ")+'. '+(fin.length?"":"Ab 27.12. zählt hier nur die Verbesserung in Prozent – nicht, wer am fittesten ist.")+'</p>'}
{const _rm=renderMenu;renderMenu=function(){_rm.apply(this,arguments);try{rekMenu()}catch(e){console.error(e)}};
 const _rr=renderRank;renderRank=function(){_rr.apply(this,arguments);try{rekRank();rekMenu()}catch(e){console.error(e)}}}
try{renderMenu()}catch(e){}

// ---------- Starttest-Pflicht ab 1.12. (vor dem ersten Workout / der ersten Challenge) ----------
{const _st=start;start=function(k){if(!LDG()&&k!=="X"&&todayK()>=CH0&&!tstDone(myTst().t0)){
  ask("📏 <b>Erst der Starttest!</b><br>Bevor die Challenge losgeht, einmal kurz testen, wo du stehst: 4 Übungen, jeweils so lange bzw. so oft du kannst – ca. 8 Min<br><br>Ab 27.12. kannst du freiwillig den Abschlusstest machen und siehst, um wie viel Prozent du besser geworden bist.",()=>rekOpen("t"),null,"Zum Starttest","Später");return}
  return _st.apply(this,arguments)}}
// 13.12.2026: Links/Rechts – die Figur zeigt eine Seite; für die andere Seite wird sie gespiegelt (grün = rechts)
(function(){const DEP={bridge1:"L",deadbug:"R",birddog:"L",split:"L",hip:"R",pigeon:"L",quad:"L",calfs:"R",twist:"R",shoulder:"L",sides:"R",side:"L",bss:"L",rdl1:"L"};
  const fx=a=>Array.isArray(a)?a.map((v,i)=>i%2?v:200-v):a;
  const mir=(p,fr)=>{if(!p||!p.a)return p;const q=fr?Object.assign({},p,{t:fx(p.t),h:fx(p.h),a:fx(p.a),a2:fx(p.a2),g:fx(p.g),g2:fx(p.g2),f:p.f?[-p.f[0],p.f[1]]:p.f}):p;return Object.assign({},q,{a:q.a2,a2:q.a,g:q.g2,g2:q.g})};
  Object.keys(DEP).forEach(b=>{const P=POSE[b];if(!P)return;const M=Object.assign({},P,{s:mir(P.s,P.fr),e:mir(P.e,P.fr)});if(P.seq)M.seq=P.seq.map(x=>[mir(x[0],P.fr)].concat(x.slice(1)));POSE[b+"_m"]=M});
  Object.keys(SKMAP).forEach(k=>{const b=SKMAP[k],s=(k.match(/([LR])$/)||[])[1];if(s&&DEP[b]&&DEP[b]!==s)SKMAP[k]=b+"_m"});
})();
