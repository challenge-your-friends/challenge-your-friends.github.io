// Spruchpaket 3 (2.1.2027, Max): Sprüche passen jetzt zur Übung, Wissen wird angekündigt, keine Ernährungstipps mehr mitten im Training.
// Gruppen: druck (Brust, Schultern, Trizeps), bein (Beine, Po), rumpf (Bauch, unterer Rücken), zug (oberer Rücken, Bizeps), kb (Kettlebell), all (überall), dehn
(function(){
const V=window.VOX;if(!V)return;
const L=s=>s.trim().split("\n").map(x=>x.trim()).filter(Boolean);
const WI=(an,s)=>L(s).map((t,i)=>an[i%an.length]+" "+t);
V.h_druck=L(`
Du drückst gerade die Erde weg. Sie nimmt es sportlich.
Der Boden hat angefangen. Zeig ihm, wer hier drückt.
Deine Arme wollten heute eigentlich nur das Handy halten.
Brust raus, Ausreden weg.
Wenn die Arme zittern, winken sie nur.
Der Boden kommt dir entgegen? Nein, du sinkst.
Irgendwo klemmt ein Gurkenglas. Es hat jetzt Angst.
Gleich fühlen sich deine Arme an wie gekochte Spaghetti.
Zähneputzen morgen wird ein Abenteuer.
Deine Schultern möchten bitte kurz mit dem Chef sprechen.
Der Trizeps meldet sich. Er klingt leicht beleidigt.
Nicht den Boden küssen. Ihr kennt euch kaum.
Stell dir vor, unter dir liegt eine Torte. Nicht reinfallen.
T-Shirts sitzen bald anders. Das ist keine Drohung.
`);
V.h_bein=L(`
Deine Oberschenkel haben eine Gruppe gegründet. Ohne dich.
Morgen nimmst du die Treppe rückwärts.
Wackelpudding ist auch eine Konsistenz.
Der Aufzug wird dich morgen sehr vermissen. Oder du ihn.
Brennt es? Dann ist jemand zu Hause.
Dein Po arbeitet heute mal, statt nur zu sitzen.
Die Beine tragen dich den ganzen Tag. Jetzt beschweren sie sich.
Tief runter. Da unten ist die Aussicht schöner.
Stell dir einen Stuhl vor. Und jetzt: kein Stuhl.
Morgen setzt du dich mit Geräusch hin.
Deine Knie machen Musik? Nenn es Rhythmus.
Der Boden ist Lava. Die Beine offenbar auch.
Beine wie Baumstämme. Im Moment eher Birke im Wind.
Nach dem Workout gehst du wie ein Cowboy. Steht dir.
`);
V.h_rumpf=L(`
Dein Bauch hat gerade nach der Gewerkschaft gefragt.
Irgendwo da unten ist ein Sixpack. Wir klopfen nur an.
Jetzt bitte nicht lachen. Das wäre eine Extra-Übung.
Lachen tut morgen weh. Plane ernste Gespräche.
Der Bauch zittert. Er freut sich bestimmt.
Spannung wie im Krimi, nur tiefer.
Fest wie ein Brett. Wackelbrett zählt auch.
Dein Bauch dachte, heute wäre Ruhetag. Niedlich.
Niemand hat gesagt, dass es hübsch aussehen muss.
Du bist jetzt ein Regalbrett. Ein sehr tapferes.
Die Körpermitte hat Spätschicht.
Bauch einziehen gilt nicht. Anspannen schon.
Husten wird morgen spannend.
Der Waschbrettbauch ist bestellt. Lieferzeit unklar.
`);
V.h_zug=L(`
Dein Rücken sagt danke. Er sagt es nur leise.
Zieh die Schultern von den Ohren weg. Die hören auch so.
Schulterblätter zusammen, als klemmt da ein Geldschein.
So gerade stehst du sonst nur beim Passfoto.
Dein Schreibtisch hat dich krumm gemacht. Hol es dir zurück.
Der Rücken sieht dich nie. Er arbeitet trotzdem.
Gleich bist du zwei Zentimeter größer. Gefühlt.
Arme wie ein Flugzeug. Bitte nicht abheben.
Hinten stark sieht vorne gut aus.
Dein Nacken hat heute frei. Locker lassen.
Einkaufstüten in einem Gang: bald kein Problem mehr.
Der Bizeps posiert schon heimlich.
`);
V.h_kb=L(`
Die Kugel hat nicht gezuckt. Du schon. Trotzdem stark.
Die Kugel ist schwer, aber du bist sturer.
Sie sieht aus wie eine Handtasche und benimmt sich wie ein Elefant.
Nicht loslassen. Der Fernseher schaut schon ganz nervös.
Die Kugel hat heute mehr Luftweg als du Schritte.
Ein Ball mit Henkel. Wer denkt sich so was aus?
Die Kugel bekommt auch eine Pause. Sie hat es nicht verdient, du schon.
Der Boden bittet darum, sanft abzusetzen.
Die Nachbarn unten fragen sich, ob du bowlst.
Morgen hebst du die Kaffeetasse mit Respekt.
Dein Po hat gerade gemerkt, dass er gemeint ist.
Die Kugel wird nicht leichter. Du wirst nur besser.
Griff wie ein Schraubstock. Gurkengläser, zieht euch warm an.
Das Eisen ist kalt. Du offenbar nicht mehr.
`);
const A=["Wusstest du?","Kleines Angeberwissen:","Fun Fact:"];
V.w_druck=WI(["Fun Fact zum Drücken:","Wissen für die Arme:","Wusstest du?"],`
Eine Kanadierin hat in einer Stunde über 1500 Liegestütze geschafft. Du darfst klein anfangen.
Der Trizeps macht rund zwei Drittel deines Oberarms aus. Nicht der Bizeps.
Die Schulter ist dein beweglichstes großes Gelenk. Darum braucht sie starke Helfer.
Beim Liegestütz arbeitet der Bauch voll mit. Zwei Übungen zum Preis von einer.
Schultern mögen Ziehen genauso wie Drücken. Darum machen wir beides.
Langsam ablassen macht besonders stark. Runter zählt also auch.
`);
V.w_bein=WI(["Wissen für die Beine:","Fun Fact von unten:","Wusstest du?"],`
Der größte Muskel deines Körpers ist der Po. Sitzen ist nicht sein Traumjob.
Im Wandsitzen hat eine Frau fast zwölf Stunden geschafft. Deins ist ein Schnupperkurs.
Die Waden heißen auch zweites Herz. Sie pumpen Blut zurück nach oben.
Der längste Muskel heißt Schneidermuskel. Er läuft von der Hüfte bis unters Knie.
Das Knie ist dein größtes Gelenk. Starke Oberschenkel schützen es.
Kniebeugen machst du jedes Mal, wenn du vom Sofa aufstehst. Nur ohne Ehrgeiz.
Jeder Fuß hat 26 Knochen. Zusammen rund ein Viertel aller Knochen.
`);
V.w_rumpf=WI(["Wissen für den Bauch:","Fun Fact für die Körpermitte:","Wusstest du?"],`
Der Plank-Rekord liegt bei über neuneinhalb Stunden. Du bist gleich fertig.
Den Plank-Rekord der Frauen stellte DonnaJean Wilde mit 58 auf. Viereinhalb Stunden.
Ein Sixpack hat jeder. Manche halten es nur gut versteckt.
Dein tiefer Bauchmuskel wirkt wie ein Korsett. Er stützt den Rücken.
Deine Wirbelsäule hat 24 bewegliche Wirbel. Ein starker Bauch hält sie in Form.
Beim Ausatmen lässt sich der Bauch leichter anspannen. Probier es gleich.
Turner nennen diese Körperspannung Schiffchen. Ahoi.
Nur am Bauch abnehmen geht nicht. Der Körper sucht sich die Stelle selbst aus.
`);
V.w_zug=WI(["Wissen für den Rücken:","Fun Fact von hinten:","Wusstest du?"],`
Der Trapezmuskel zieht vom Nacken bis zur Mitte des Rückens. Darum ist er so oft verspannt.
Der breite Rückenmuskel ist einer der größten im Oberkörper. Rudern macht ihn glücklich.
Eine gute Haltung kommt vor allem von hinten.
Starke Griffkraft gilt in Studien als gutes Zeichen für gesundes Altern.
Morgens bist du etwas größer als abends. Die Bandscheiben füllen sich nachts wieder auf.
`);
V.w_kb=WI(["Kettlebell-Wissen:","Fun Fact zur Kugel:","Wusstest du?"],`
Die Kettlebell kommt aus Russland und heißt dort Girja.
Früher war sie ein Gewicht für die Marktwaage. Bis jemand damit angeben wollte.
Alte Kettlebells wurden in Pud gewogen. Ein Pud sind rund 16 Kilo.
Beim Swing kommt die Kraft aus der Hüfte. Die Arme sind nur das Seil.
Eine Kettlebell trainiert deinen Griff bei jeder Übung mit.
Der Schwerpunkt liegt neben der Hand. Darum muss dein Bauch ständig mitarbeiten.
`);
V.w_all=WI(A,`
Muskeln wachsen nicht beim Training, sondern in der Erholung danach.
Du hast über 600 Muskeln. Ein paar davon merkst du gerade.
Der kleinste Muskel sitzt im Ohr. Der hat heute frei.
Muskelkater kommt von winzigen Rissen im Muskel, nicht von Milchsäure.
Musik lässt Anstrengung leichter wirken.
Selbstgespräche helfen beim Sport wirklich. Sag dir was Nettes.
Isometrisch heißt: Der Muskel arbeitet, ohne sich zu bewegen. Klingt faul, ist es nicht.
Dein Herz schlägt am Tag etwa hunderttausendmal. Ganz ohne Motivationssprüche.
Wenn du zitterst, wechseln sich deine Muskelfasern ab. Teamarbeit.
Krafttraining wirkt in jedem Alter. Auch mit achtzig wächst noch was.
`);
V.w_dehn=WI(["Kurz zum Dehnen:"],`
Dreißig Sekunden pro Haltung sind ein guter Richtwert.
Beim Ausatmen kommst du meist ein Stück tiefer.
Es darf ziehen, aber nicht stechen.
Gegen Muskelkater hilft Dehnen kaum. Beweglich macht es trotzdem.
Wer viel sitzt, hat oft kurze Hüftbeuger. Die freuen sich besonders.
`);
V.h_all=(V.hu||[]).filter(t=>!/der Mann|Steuerberater/.test(t));
// Welche Gruppe arbeitet gerade am meisten? (aus muskel.js)
window.voxGr=k=>{let t="";try{t=(window.MUSK?MUSK(window.VFN&&VFN(k)||k)||MUSK(String(k).replace(/1?[LR]$/,"")):"")}catch(e){}
  t=(t.split("</b>")[1]||"").trim();
  return/^(Oberschenkel|Po\b|Waden|Hüftbeuger)/.test(t)?"bein":/^(Brust|Trizeps|Schultern)/.test(t)?"druck":/^(Bauch|seitlicher Bauch|unterer Rücken)/.test(t)?"rumpf":/^(oberer Rücken|hintere Schulter|breiter Rücken|Bizeps|Unterarme)/.test(t)?"zug":""};
})();
