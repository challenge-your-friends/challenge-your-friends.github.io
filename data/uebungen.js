// ---------- Übungen ----------
const EX={
 push:{n:"Liegestütz halten",c:"Brust eine Faust über dem Boden, Ellbogen eng am Körper. Drück den Boden aktiv weg! Notfalls auf den Knien.",hold:true},
 splitL:{n:"Ausfallschritt halten – linkes Bein vorne",c:"Hinteres Knie knapp über dem Boden, Brust hoch. Unten bleiben!",hold:true},
 splitR:{n:"Ausfallschritt halten – rechtes Bein vorne",c:"Hinteres Knie knapp über dem Boden, Brust hoch. Unten bleiben!",hold:true},
 bridge:{n:"Glute Bridge halten",c:"Rückenlage, Füße aufstellen, Po hoch und fest anspannen. Kein Hohlkreuz.",hold:true},
 plank:{n:"Plank",c:"Unterarme unter den Schultern, Körper eine Linie, Bauch und Po fest.",hold:true,long:true},
 burst:{n:"Burst – Türrahmen wegdrücken",c:"In 1 Sekunde von 0 auf 100 – maximal nach außen drücken und dabei ausatmen.",hold:false},
 hollow:{n:"Hollow Body Hold",c:"Unteren Rücken fest in den Boden drücken, Schultern und Füße leicht anheben. Knie angewinkelt ist okay.",hold:true},
 sideL:{n:"Seitstütz – linke Seite",c:"Ellbogen unter der Schulter, Hüfte hoch, Körper eine Linie. Knie am Boden ist okay.",hold:true},
 sideR:{n:"Seitstütz – rechte Seite",c:"Ellbogen unter der Schulter, Hüfte hoch, Körper eine Linie. Knie am Boden ist okay.",hold:true},
 yhold:{n:"Y-Halten",c:"Bauchlage, Arme schräg nach vorne als Y, Daumen hoch. Arme und Brust leicht anheben, Blick zum Boden.",hold:true},
 hipL:{n:"Hüftbeuger-Dehnung – linkes Knie unten",c:"Halbkniestand, Po anspannen, Hüfte leicht nach vorne schieben. Ruhig atmen.",hold:false},
 hipR:{n:"Hüftbeuger-Dehnung – rechtes Knie unten",c:"Halbkniestand, Po anspannen, Hüfte leicht nach vorne schieben. Ruhig atmen.",hold:false},
 chest:{n:"Brustdehnung im Türrahmen",c:"Beide Unterarme hochkant an den Türrahmen, Ellbogen auf Schulterhöhe. Dann ein kleiner Schritt nach vorne durch die Tür.",hold:false},
 palms:{n:"Hände pressen",c:"Handflächen vor der Brust, Ellbogen hoch – mit voller Kraft gegeneinander drücken.",hold:true},
 dips:{n:"Stuhl-Dips halten",c:"Hände auf die Stuhlkante, runter bis die Ellbogen 90° haben – dort halten.",hold:true},
 pike:{n:"Pike halten",c:"Umgedrehtes V, Kopf zwischen den Armen, Schultern aktiv wegdrücken.",hold:true},
 wallsit:{n:"Wandsitzen",c:"Rücken an die Wand, Oberschenkel waagerecht, Knie über den Füßen.",hold:true},
 squat:{n:"Kniebeuge halten",c:"Po nach hinten-unten, Brust hoch, Arme nach vorne. Unten halten.",hold:true},
 calf:{n:"Wadenheben halten",c:"Hände an die Wand, ganz hoch auf die Zehenspitzen und oben halten.",hold:true},
 bridge1L:{n:"Einbeinige Bridge – linkes Bein in der Luft",c:"Po hoch, linkes Bein gestreckt in Verlängerung. Hüfte gerade.",hold:true},
 bridge1R:{n:"Einbeinige Bridge – rechtes Bein in der Luft",c:"Po hoch, rechtes Bein gestreckt in Verlängerung. Hüfte gerade.",hold:true},
 revplank:{n:"Reverse Plank",c:"Rückenlage auf den Unterarmen, Beine gestreckt, Po hoch – Körper eine Linie.",hold:true},
 row:{n:"Ellbogen-Drücken",c:"Rückenlage, Ellbogen neben dem Körper fest in den Boden drücken, bis sich die Brust hebt. Schulterblätter zusammen und halten.",hold:true},
 wy:{n:"W-Halten",c:"Bauchlage, Arme als W, Ellbogen Richtung Hüfte ziehen, Arme und Brust leicht anheben.",hold:true},
 deadbugL:{n:"Dead Bug – rechter Arm, linkes Bein",c:"Rücken fest am Boden, rechten Arm nach hinten und linkes Bein nach vorne lang machen.",hold:true},
 deadbugR:{n:"Dead Bug – linker Arm, rechtes Bein",c:"Rücken fest am Boden, linken Arm nach hinten und rechtes Bein nach vorne lang machen.",hold:true},
 birddogL:{n:"Bird-Dog – linker Arm, rechtes Bein",c:"Vierfüßlerstand, linken Arm und rechtes Bein strecken, Rücken gerade.",hold:true},
 birddogR:{n:"Bird-Dog – rechter Arm, linkes Bein",c:"Vierfüßlerstand, rechten Arm und linkes Bein strecken, Rücken gerade.",hold:true},
 trow:{n:"Handtuch-Rudern",c:"Im Sitzen das Handtuch um beide Füße legen und die Enden greifen. Ellbogen eng nach hinten ziehen, die Füße halten dagegen. Rücken gerade.",hold:true},
 curl:{n:"Bizeps-Halten",c:"Auf ein Ende des Handtuchs stellen, das andere Ende mit beiden Händen greifen. Ellbogen am Körper, mit voller Kraft nach oben ziehen.",hold:true},
 tpull:{n:"Handtuch auseinanderziehen",c:"Handtuch schulterbreit vor der Brust greifen und mit voller Kraft auseinanderziehen. Schulterblätter zusammen.",hold:true}
};
const W={
 A:{t:"Tag A",chair:true,towel:true,s:[["push",20,45],["wallsit",40,40],["push",20,45],["splitL",30,30],["splitR",30,40],["palms",20,30],["bridge",30,30],["dips",20,40],["bridge1L",25,15],["bridge1R",25,40],["tpull",25,40],["pike",20,35],["revplank",20,40],["plank",60,0]]},
 B:{t:"Tag B",towel:true,s:[["burst",5,15],["burst",5,15],["burst",5,15],["burst",5,15],["burst",5,40],["row",30,40],["trow",30,40],["trow",30,40],["yhold",20,30],["wy",20,30],["curl",25,40],["hollow",20,30],["deadbugL",20,10],["deadbugR",20,40],["sideL",25,15],["sideR",25,40],["birddogL",20,10],["birddogR",20,40],["plank",60,0]]},
 K:{t:"Kurztag",s:[["plank",60,20],["squat",30,15],["calf",30,15],["hipL",45,12],["hipR",45,12],["chest",45,0]]}
};
const PLAN={1:"A",2:"K",3:"B",4:"K",5:"A",6:"K",0:null}; // 0 = Sonntag Ruhetag
// A und B wechseln wöchentlich: Woche ab 23.11. A-B-A, die nächste B-A-B usw. – für alle gleich
function swapWeek(k){const d=parse(k);d.setDate(d.getDate()-((d.getDay()+6)%7));return ((Math.round((d-new Date(2026,10,23))/6048e5)%2)+2)%2===1}
function planFor(k){const w=PLAN[parse(k).getDay()];if(!w||w==="K")return w;return swapWeek(k)?(w==="A"?"B":"A"):w}
const API_URL=window.API_URL||"https://script.google.com/macros/s/AKfycbwGcovHvH3oRkxyvEK2DvueCa1sUxNLAFsg6VEz3EYFz_1jFfQvEuqFO0SGS83xN5dF/exec";
const START="2026-11-23";
const CH_START="2026-12-01",CH_END="2026-12-31";
const AFT=()=>todayK()>CH_END; // Dezember-Challenge vorbei: keine Punkteversprechen mehr, XP laufen weiter
let todayW="K",curChal=null,easy=0,noPts=false;
const XMAS=k=>k>="2026-12-24"&&k<="2026-12-26";
const DESC={A:"🪑 Stuhl + Handtuch (ca. 1 m) · Oberkörper und Beine im Wechsel: Liegestütz · Wandsitzen · Ausfallschritt · Hände pressen · Bridge · Dips · Handtuch ziehen · Pike · Reverse Plank · Plank · ca. 12 Min",B:"Handtuch (ca. 1 m) · Bursts · Ellbogen-Drücken · Handtuch-Rudern · Y/W-Halten · Bizeps · Hollow · Dead Bug · Seitstütz · Bird-Dog · Plank · ca. 13 Min",K:"Plank · Kniebeuge · Waden · Hüftbeuger- und Brustdehnung · ca. 6 Min"};
// Ab 1.12. starten alle bei 0: nichts vor dem 1.12. zählt oder muss nachgeholt werden
const MYS=()=>{const s0=state.start||START;if(todayK()>="2027-01-04")return s0>"2027-01-04"?s0:"2027-01-04";return (todayK()>=CH_START&&s0<CH_START)?CH_START:s0};
const rnd=n=>Math.floor(Math.random()*n);
const $=id=>document.getElementById(id);

