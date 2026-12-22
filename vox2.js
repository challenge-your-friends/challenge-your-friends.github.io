// Spruchpaket 2 (22.12.2026) – Wissen, Humor, Motivation. Wird in vox.js eingemischt.
(function(){
const L=s=>s.trim().split("\n").map(x=>x.trim()).filter(Boolean);
const X=(h,t)=>{const o=[];h.forEach(a=>t.forEach(b=>o.push(a+" "+b)));return o};
const N={};
// ---------- Wissen: Körper, Sport, Ernährung, Rekorde ----------
N.wi=L(`
Fun Fact: Der längste Plank dauerte 9 Stunden, 38 Minuten und 47 Sekunden. Josef Šálek aus Tschechien, 2023.
Den Plank-Rekord der Frauen hält DonnaJean Wilde: viereinhalb Stunden. Aufgestellt mit 58 Jahren.
Die Plank-Rekordhalterin ist zwölffache Oma. Und du?
Der Rekord im Wandsitzen liegt bei fast zwölf Stunden. Thienna Ho, 2008. Dagegen ist das hier ein Schnupperkurs.
Eine Kanadierin hat in einer Stunde über 1500 Liegestütze geschafft. Du darfst klein anfangen.
Der größte Muskel deines Körpers ist der Gesäßmuskel. Sitzen ist nicht sein Traumjob.
Der längste Muskel heißt Schneidermuskel. Er läuft von der Hüfte bis unters Knie.
Der kleinste Skelettmuskel sitzt im Ohr. Den musst du heute nicht trainieren.
Du hast über 600 Skelettmuskeln. Ein paar davon merkst du gerade.
Muskeln machen grob ein Drittel des Körpergewichts aus. Pflege sie.
Muskeln verbrauchen auch in Ruhe Energie, mehr als Fett. Ein bisschen Heizung gratis.
Muskeln wachsen nicht beim Training, sondern in der Erholung danach.
Muskelkater kommt nicht von Milchsäure, sondern von winzigen Reizungen in den Muskelfasern.
Muskelkater ist kein Gütesiegel. Training wirkt auch ohne.
Fett an einer bestimmten Stelle wegtrainieren geht nicht. Der Körper entscheidet, wo er es holt.
Ein Sixpack hat jeder. Ob man es sieht, entscheidet vor allem die Küche.
Dein tiefer Bauchmuskel wirkt wie ein Korsett. Er stützt den Rücken.
Deine Wirbelsäule hat 24 bewegliche Wirbel. Ein starker Rumpf hält sie in Form.
Morgens bist du ein kleines Stück größer als abends. Die Bandscheiben saugen sich nachts wieder voll.
Bandscheiben leben von Bewegung. Sie werden quasi durchgeknetet und dabei versorgt.
Ein Erwachsener hat 206 Knochen. Krafttraining tut auch ihnen gut.
Knochen passen sich an Belastung an. Wer trainiert, baut vor.
Pro Fuß hast du 26 Knochen. Zusammen rund ein Viertel aller Knochen.
Dein Herz schlägt am Tag etwa hunderttausendmal. Ganz ohne Motivationssprüche.
Du atmest am Tag rund zwanzigtausendmal. Gerade ein paar Mal besonders bewusst.
Dein Gehirn verbraucht in Ruhe etwa ein Fünftel der Energie. Denken zählt trotzdem nicht als Workout.
Die Weltgesundheitsorganisation rät zu 150 bis 300 Minuten Bewegung pro Woche.
Zweimal Krafttraining pro Woche empfiehlt die WHO. Du bist gerade dabei.
Eine große Auswertung von 2023 zeigt: Halteübungen können den Blutdruck senken.
Beim Halten immer weiteratmen. Luftanhalten treibt den Blutdruck hoch.
Starke Griffkraft gilt in Studien als gutes Zeichen für gesundes Altern.
Ab etwa dreißig baut der Körper langsam Muskeln ab. Training hält dagegen.
Krafttraining lohnt sich in jedem Alter. Auch mit achtzig baut man noch Muskeln auf.
Regelmäßig schlägt heftig. Lieber oft kurz als selten lang.
Zehn Minuten am Tag sind über sechzig Stunden im Jahr.
Sieben bis neun Stunden Schlaf sind die beste legale Leistungssteigerung.
Wenig Schlaf macht Hunger. Ausgeschlafen isst man vernünftiger.
Eiweiß ist der Baustoff für deine Muskeln. Quark, Eier, Linsen, Fleisch, Tofu: alles zählt.
Für normale Erwachsene reichen laut DGE rund 0,8 Gramm Eiweiß pro Kilo Körpergewicht.
Wer über fünf Stunden die Woche trainiert, darf laut DGE auf 1,2 bis 2 Gramm Eiweiß pro Kilo gehen.
Ab 65 braucht der Körper etwas mehr Eiweiß. Oma darf also den Quark haben.
Magerquark hat etwa 12 Gramm Eiweiß pro 100 Gramm. Und ist billiger als jeder Shake.
Ein Ei bringt rund 6 bis 7 Gramm Eiweiß. Kompakt verpackt.
Hähnchenbrust hat gut 20 Gramm Eiweiß pro 100 Gramm. Der Klassiker.
Linsen liefern Eiweiß und Ballaststoffe in einem. Unterschätzt.
Skyr ist im Grunde Islands Antwort auf den Quark.
Eiweiß über den Tag verteilen ist besser als alles auf einmal.
Die Muskeln haben kein Stoppuhr-Fenster von dreißig Minuten. Der ganze Tag zählt.
Fett hat 9 Kilokalorien pro Gramm, Eiweiß und Kohlenhydrate 4.
Alkohol hat 7 Kilokalorien pro Gramm. Fast so viel wie Fett.
Ein halber Liter Bier hat gut 200 Kilokalorien. Prost trotzdem, in Maßen.
Ein Liter Cola enthält über hundert Gramm Zucker. Wasser enthält null.
Flüssige Kalorien machen kaum satt. Wasser ist dein bester Freund.
Die DGE rät zu rund anderthalb Litern trinken am Tag, beim Schwitzen mehr.
Schon etwas Flüssigkeitsmangel kann müde und unkonzentriert machen.
Fünf Portionen Obst und Gemüse am Tag. Gummibärchen zählen leider nicht.
Eine Portion ist ungefähr eine Handvoll. Deine Hand, nicht die vom Riesen.
30 Gramm Ballaststoffe am Tag sind ein gutes Ziel. Vollkorn hilft.
Gemüse füllt den Magen mit wenig Kalorien. Schlauer Trick.
Kohlenhydrate sind nicht böse. Sie sind der Sprit fürs Training.
Fett ist auch nicht böse. Nüsse, Rapsöl und Fisch sind gute Quellen.
Tiefkühlgemüse ist eine gute Sache. Schnell, günstig und voller Vitamine.
Kreatin gehört zu den am besten untersuchten Ergänzungsmitteln. Trotzdem kein Muss.
Kein Pulver ersetzt Schlaf, Essen und Training.
Vitamin D bildet die Haut mit Sonnenlicht. Im Dezember ist da wenig zu holen.
Eine Banane vor dem Training ist ein guter, ehrlicher Snack.
Die Kettlebell kommt aus Russland und heißt dort Girja.
Früher diente die Girja auf russischen Märkten als Gegengewicht an der Waage.
Ein Pud sind rund 16 Kilo. Darum gibt es so viele 16er Kettlebells.
Der Swing trainiert Po, Beinrückseite und Rücken. Die Kraft kommt aus der Hüfte.
Kniebeugen trainierst du jedes Mal, wenn du vom Sofa aufstehst. Nur ohne Ehrgeiz.
Wer viel sitzt, sollte oft aufstehen. Schon kurze Pausen helfen.
Treppe statt Aufzug. Das kleinste Workout der Welt.
Nach dem Essen ein kurzer Spaziergang hilft dem Blutzucker.
Muskeln sind nach Training ein großer Abnehmer für Zucker aus dem Blut.
Bewegung hebt die Stimmung. Das ist gut belegt.
Aufwärmen lohnt sich. Warme Muskeln arbeiten besser.
Dehnen verhindert Muskelkater nicht zuverlässig. Beweglich macht es trotzdem.
Saubere Technik schlägt viele schlechte Wiederholungen.
Die ersten Kraftzuwächse kommen vom Nervensystem. Dein Kopf lernt, die Muskeln zu nutzen.
Nach ein paar Wochen merkst du es. Nach ein paar Monaten sehen es andere.
Neue Gewohnheiten brauchen oft zwei Monate. Du bist auf dem Weg.
Gemeinsam trainieren hält länger durch. Schreib mal jemandem aus dem Ranking.
Schwimmer, Turner, Ringer: Alle trainieren Halteübungen. Du jetzt auch.
Turner halten den Körper als Schiffchen. Genau diese Spannung brauchst du hier.
Ein starker Rücken beginnt vorne: Der Bauch hält mit.
Beim Ausatmen lässt sich der Bauch leichter anspannen.
Schultern mögen Zug genauso wie Druck. Die Mischung macht's.
Der Trizeps ist rund zwei Drittel deines Oberarms. Kleiner Geheimtipp für dicke Arme.
Die Waden heißen auch zweites Herz. Sie pumpen Blut zurück nach oben.
`);
// ---------- Humor ----------
N.hu=L(`
Irgendwo wundert sich gerade ein Sofa, wo du bleibst.
Du siehst sehr sportlich aus. Sagt die App, die dich nicht sehen kann.
Ich würde ja mitmachen, aber mir fehlen die Arme.
Ich zähle mit. Ich schwitze nur nicht.
Falls jemand fragt: Du machst das ständig so.
Deine Nachbarn fragen sich, was das Schnaufen soll.
Der Kühlschrank kann warten. Er läuft nicht weg.
Die Fernbedienung vermisst dich. Sie kommt drüber weg.
Gesichtsausdruck prüfen. Bitte nicht wie beim Steuerberater.
Du darfst fluchen. Aber bitte mit Haltung.
Dein Muskel fragt, ob das abgesprochen war.
Manche bezahlen für sowas ein Studio. Du hast Teppich.
Staubflusen unterm Sofa entdeckt? Danach, nicht jetzt.
Wenn du die Katze siehst: Nicht ablenken lassen.
Das Handy klingelt nicht. Und wenn, du bist gerade wichtig.
Heute Abend erzählst du von drei Stunden Training. Ich schweige.
Ich habe nachgerechnet: Aufgeben spart nur Sekunden.
Atmen ist kostenlos. Nutz das Angebot.
Dein innerer Schweinehund hat eine Beschwerde eingereicht. Abgelehnt.
Die Schwerkraft gibt heute wieder alles. Unverschämt.
Stell dir vor, du wirst gerade gefilmt. Jetzt schön machen.
Du bist der Grund, warum die Couch Vertrauensprobleme hat.
Sportlich betrachtet bist du gerade sehr beschäftigt.
Zittern ist nur dein Körper im Vibrationsmodus.
Kein Muskel wurde vorher gefragt. Das ist Führung.
Wäsche, Abwasch, Steuer: alles egal. Gerade nur du.
Schwitzen ist Glitzer für Sportliche.
Gleich darfst du wieder normal gucken.
Wenn das leicht aussieht, machst du Zauberei oder Unsinn.
Du trainierst gerade für schwere Einkaufstüten.
Irgendwann trägst du alle Getränkekisten auf einmal.
Dein Zukunfts-Ich räumt Umzugskartons wie nichts.
Die Uhr ist nicht kaputt. Sie genießt nur den Moment.
Ich sage nichts zur Haltung. Noch nicht.
Du bist jetzt offiziell schwer beschäftigt. Keine Anrufe.
Sport ist Mord, sagt nur, wer nie Muskelkater überlebt hat.
Der Teppich kennt dich jetzt sehr gut.
Falls die Knie knacken: Das ist der Applaus.
Du hast angefangen. Das war der gemeinste Teil.
Kurze Umfrage an den Bauch: Alles gut? Er sagt nichts.
Heute Held, morgen Muskelkater. Fairer Tausch.
Ich habe schon schlechtere Ausreden gehört als deine nicht genannten.
Wer jetzt an Pizza denkt, trainiert die Willenskraft gleich mit.
Plätzchenzeit. Du baust gerade Guthaben auf. So ungefähr.
Der Weihnachtsbraten weiß noch nicht, mit wem er es zu tun bekommt.
Glühwein zählt nicht als Aufwärmen.
Lebkuchen sind kein Sportgerät. Leider.
Santa trainiert auch. Man sieht es nur nicht.
Du wärst ein sehr guter Weihnachtsbaum. Steht stabil.
Silvester kommt. Du hast den Vorsatz schon erledigt.
`);
// ---------- Schub für den 2. und 3. Durchgang ----------
N.boost=L(`
Du kennst die Übung schon. Jetzt machst du sie besser.
Gleiche Übung, stärkeres Du.
Der erste Durchgang war Übung. Jetzt zählt's.
Hier trennt sich Wollen von Machen. Du machst.
Jetzt kommen die Sekunden, die wirklich etwas verändern.
Müde darfst du sein. Schlampig nicht.
Haltung zuerst. Dann durchziehen.
Du hast das eben geschafft. Also kannst du es jetzt auch.
Dein Kopf will verhandeln. Geh nicht ran.
Ruhig atmen und stur bleiben.
Stark ist, wer beim zweiten Mal genauso sauber arbeitet.
Genau jetzt wächst was.
Nicht schneller, nicht leichter. Einfach dranbleiben.
Ein Atemzug nach dem anderen. Mehr musst du nicht.
Denk nicht an das Ende. Denk an diesen Atemzug.
Du bist weiter als gestern. Halt das fest.
Das Brennen geht vorbei. Der Stolz bleibt.
Spann alles an, was du hast, und lass das Gesicht locker.
Du hast für heute Ja gesagt. Bleib dabei.
Keine Abkürzung. Volle Spannung.
Jetzt zeigt sich Gewohnheit. Du hast sie.
Andere hätten schon aufgehört. Du nicht.
Kopf ruhig, Körper fest.
Lieber sauber und kurz absetzen als krumm durchhalten.
Du führst hier. Nicht die Müdigkeit.
Beiß dich rein. Kontrolliert.
Jede saubere Sekunde landet auf deinem Konto.
Deine Muskeln können mehr, als dein Kopf gerade behauptet.
Zieh durch, als würde jemand zuschauen, der an dich glaubt.
Das ist deine Zeit. Nimm sie dir.
Komm, eine Schippe geht noch.
Bleib lang, bleib stark, bleib dran.
Jetzt nicht schludern. Du bist zu weit gekommen.
Stell dir die Person vor, die du im Sommer sein willst.
Weich wird später. Jetzt bist du fest.
`);
// ---------- Endspurt: die letzten Übungen ----------
N.end=L(`
Endspurt. Nur noch ganz wenig, dann hast du Ruhe.
Du bist auf der Zielgeraden. Nicht austrudeln.
Fast durch. Jetzt noch einmal richtig sauber.
Die letzten Übungen machen den Unterschied.
Jetzt bloß nicht nachlassen. Das Ziel ist greifbar.
So kurz vor Schluss hört keiner auf.
Kratz alles zusammen, was noch da ist.
Gleich hast du Feierabend. Verdien ihn dir ganz.
Jetzt kommt der Teil, auf den du nachher stolz bist.
Schluss wird nicht verwaltet, Schluss wird gewonnen.
Du hast fast alles hinter dir. Den Rest packst du.
Noch einmal Haltung, noch einmal Biss.
Am Ende zeigt sich, wer du bist. Sieht gut aus.
Leere Batterie? Reservetank an.
Das Finale gehört dir.
Nur noch ein paar Atemzüge von der Dusche entfernt.
Wer jetzt sauber bleibt, hat alles richtig gemacht.
Jetzt nicht rechnen. Einfach zu Ende bringen.
Du gehst hier nicht mit fast raus.
Letzte Körner raus. Morgen wachsen neue.
`);
// ---------- kurz (bei kurzen Übungen) ----------
N.kurz=L(`
Fest bleiben.
Ruhig atmen.
Bauch an.
Po fest.
Schön sauber.
Spannung!
Du hast das.
Stark so.
Weiter atmen.
Haltung!
Nicht wackeln.
Gesicht locker.
Schultern tief.
Ganz ruhig.
Genau so.
Bleib dran.
Sieht gut aus.
Kurz, aber fies.
Voll rein.
Mach dich stark.
Zieh durch.
Kopf aus.
Mund locker.
Läuft bei dir.
Jetzt Biss.
Fest wie Beton.
Einatmen. Ausatmen.
Keine Faxen.
Sauber, sauber.
Druck halten.
Du Tier.
Kurz und knackig.
Denk an dich.
Stolz kommt gleich.
Weiter so.
`);
// ---------- Wiederholungs- und Bewegungsübungen: Mitte ----------
N.md=L(`
Hälfte der Zeit. Sauber weiterzählen.
Halbzeit. Lieber sauber als schnell.
Die Hälfte ist rum. Volle Bewegung!
Halbzeit. Finde deinen Rhythmus.
Die Hälfte! Ausatmen bei der Anstrengung.
Halbzeit. Den vollen Weg nutzen.
Die Hälfte hast du. Nicht abkürzen.
Halbzeit. Gleichmäßig weiter.
Halb durch. Jede Wiederholung zählt nur sauber.
Halbzeit! Tempo halten.
Die Hälfte! Kurz durchatmen ist erlaubt, aufhören nicht.
Halbzeit. Bewegung kontrollieren, nicht fallen lassen.
Mitte erreicht. Jetzt mit Köpfchen.
Halbzeit! Du zählst doch mit, oder?
Die Hälfte. Kein Schwung holen.
Halbzeit. Rumpf fest, Rest bewegt sich.
Halb durch! Läuft rund.
Halbzeit. Weiter im Takt.
Die Hälfte! Jetzt nicht schludern.
Halbzeit. Stark gezählt bisher.
`);
N.d10=X(["Noch zehn Sekunden!","Zehn noch!","Letzte zehn!"],L(`
Eine Wiederholung geht immer.
Sauber zu Ende.
Hol noch zwei raus.
Volle Bewegung!
Tempo halten.
Nicht abkürzen.
Gib Gas.
Zähl laut mit.
Du hast Reserven.
Ausatmen und weiter.
Jetzt Endspurt.
Stark bleiben.
`));
N.d5=X(["Noch fünf!","Fünf noch!"],L(`
Einer geht noch.
Vollgas.
Sauber bleiben.
Nicht bremsen.
Zieh durch.
Los, los.
Gleich Pause.
Stark.
`));
N.sw=L(`
Nichts erzwingen. Der Körper gibt nach, wenn er will.
Dehnen darf ziehen, aber nie stechen.
Lass die Schultern schwer werden.
Atme lang aus. Dabei lässt der Muskel los.
Kein Wettkampf. Niemand misst deine Beweglichkeit.
Jeden Tag ein bisschen bringt mehr als einmal ganz viel.
Spür nach, wo es eng ist.
Ruhe ist jetzt die Aufgabe.
Stell dir vor, der Atem geht genau an die Stelle.
Weich werden ist hier ausdrücklich erlaubt.
Entspann den Kiefer. Der hält heimlich immer mit.
Du tust gerade etwas für dein Ich mit siebzig.
Langsam rein, langsam raus.
Gönn dir diese Sekunden ganz.
Beweglichkeit ist auch eine Stärke.
`);
// ---------- Nachschub je Familie ----------
N.fx={
push:L(`Liegestütz trainiert auch den Rumpf. Du planks nebenbei.
Hände unter die Schultern, Finger gespreizt. Das gibt Halt.
Po nicht hängen lassen. Von Kopf bis Knie oder Ferse eine Linie.
Auf den Knien ist keine Schande, sondern sauberes Training.
Schieb die Schulterblätter weg vom Ohr.`),
wallsit:L(`Gewicht auf die Fersen, Rücken flach an die Wand.
Studien zeigen: Wandsitzen kann helfen, den Blutdruck zu senken.
Nicht an die Sekunden denken. Zähl lieber Kacheln.
Skifahrer trainieren so vor dem Urlaub.
Knie nach außen, nicht nach innen kippen.`),
split:L(`Beide Beine arbeiten, nicht nur das vordere.
Hüfte gerade nach vorn. Kein Verdrehen.
Einbeinige Arbeit gleicht Unterschiede zwischen links und rechts aus.
Vordere Ferse bleibt am Boden.
Du stärkst gerade dein Gleichgewicht mit.`),
palms:L(`Atme durch, während du drückst.
Schultern unten lassen, nur die Brust arbeitet hart.
Handballen gegeneinander, nicht die Fingerspitzen.
Zehn Sekunden richtig fest sind mehr wert als eine Minute halbherzig.
Sieht friedlich aus. Ist ein Ringkampf.`),
bridge:L(`Oben bilden Schultern, Hüfte und Knie eine Linie.
Knie hüftbreit, nicht nach innen fallen lassen.
Ein starker Po entlastet Knie und Rücken.
Spür den Po, nicht das Kreuz.
Perfekt nach einem Tag im Autositz.`),
dips:L(`Po dicht am Stuhl vorbei.
Nur so tief, wie die Schulter es mag.
Beine angewinkelt ist leichter. Gestreckt ist fieser.
Der Trizeps drückt jede Tür auf.
Handgelenke gerade, Brust raus.`),
tpull:L(`Schultern nicht hochziehen.
Der obere Rücken hält dich aufrecht. Er freut sich.
Arme auf Brusthöhe, dann nach außen ziehen.
Zieh gleichmäßig, nicht ruckweise.
Gutes Gegenstück zu allem, was du vorne drückst.`),
pike:L(`Hände fest in den Boden, Finger weit.
Po zur Decke schieben, Arme lang.
Die Knie dürfen leicht gebeugt sein.
Kurz hochkommen, wenn dir schwindlig wird.
Schulterkraft hilft beim Überkopfheben im Alltag.`),
revplank:L(`Ellbogen unter die Schultern.
Nicht in den Nacken sinken. Kinn leicht zur Brust.
Die Rückseite wird oft vergessen. Heute nicht.
Po anspannen, als wäre es ein Befehl.
Schultern nach hinten unten.`),
plank:L(`Press die Unterarme in den Boden und alles wird stabiler.
Po und Bauch gleichzeitig anspannen, dann trägt der Rumpf.
Ein sauberer Plank von 30 Sekunden schlägt einen krummen von zwei Minuten.
Zieh in Gedanken die Ellbogen Richtung Füße. Fies, aber wirksam.
Blick knapp vor die Hände, Nacken lang.`),
row:L(`Ellbogen nah am Körper drückt am besten.
Der Kopf bleibt entspannt liegen.
Schulterblätter nach hinten unten.
Hier arbeitet der Rücken, den du nie siehst.
Weiteratmen, auch wenn du drückst.`),
trow:L(`Setz dich groß hin, als zieht dich jemand am Scheitel.
Schultern weg von den Ohren.
Zieh mit den Ellbogen, nicht mit den Händen.
Rudern ist der Gegenzug zum Liegestütz.
Halte den Zug konstant.`),
yhold:L(`Lieber wenig anheben und lang halten.
Po leicht anspannen schont das Kreuz.
Arme wie ein Y, nicht wie ein T.
Stell dir vor, die Fingerspitzen wachsen nach vorn.
Kleine Muskeln, große Aufgabe.`),
wy:L(`Ellbogen Richtung Hosentaschen.
Daumen nach oben öffnet die Schultern.
Nur die Brust anheben, nicht ins Hohlkreuz werfen.
Die Handy-Haltung bekommt gerade Gegenwind.
Ruhig und eng zwischen den Schulterblättern.`),
curl:L(`Stell dich stabil hin, Knie locker.
Nicht nach hinten lehnen. Ehrlich ziehen.
Du bestimmst den Widerstand. Sei nicht zu nett zu dir.
Schultern ruhig, nur die Arme arbeiten.
Kisten schleppen wird gleich leichter.`),
hollow:L(`Kreuz am Boden ist das Wichtigste. Sonst Knie anziehen.
Kinn leicht zur Brust.
Schultern nur ein kleines Stück hoch reicht.
Atme kurz und flach, aber atme.
Turner nennen diese Spannung das A und O.`),
deadbug:L(`Ganz langsam ist hier richtig schwer.
Ausatmen, wenn Arm und Bein lang werden.
Zwischen Kreuz und Boden passt keine Hand.
Kopf bleibt liegen.
Sieht gemütlich aus. Ist Feinarbeit.`),
side:L(`Obere Hand in die Hüfte oder zur Decke.
Schulter aktiv wegdrücken, nicht reinhängen.
Becken nach vorn, nicht nach hinten kippen.
Die seitliche Kette stabilisiert dich beim Tragen.
Eine Seite stärker? Ganz normal.`),
birddog:L(`Ferse nach hinten schieben, nicht hoch.
Daumen zeigt nach oben.
Nur so weit heben, wie die Hüfte ruhig bleibt.
Bauch leicht anziehen, Kreuz bleibt still.
Koordination und Kraft in einem.`),
squat:L(`Gewicht auf Mitte und Ferse.
Knie dürfen über die Zehen, wenn die Ferse unten bleibt.
Bauch fest, Rücken lang.
Du sitzt auf dem unsichtbaren Barhocker.
Kräftige Beine sind Altersvorsorge.`),
calf:L(`Über den großen Zeh hochdrücken.
Ganz oben ist es am härtesten. Genau dort bleiben.
Die Waden mögen auch mal Aufmerksamkeit.
Knie gestreckt, Po fest.
Jogger und Fußballer brauchen genau das.`),
hip:L(`Aufrecht bleiben, dann kommt der Zug vorne an.
Weiches Kissen unters Knie ist erlaubt.
Becken leicht nach hinten kippen.
Langer Tag im Stuhl? Das ist die Antwort.
Beide Seiten gleich lange. Gerecht muss sein.`),
chest:L(`Atme breit in den Brustkorb.
Nicht ins Hohlkreuz ausweichen.
Kopf bleibt über den Schultern.
Nach viel Drücken besonders angenehm.
Höhe verändern trifft andere Fasern.`)};
// ---------- Plank lang ----------
N.ml=L(`
Der Rekord sind über neun Stunden. Du musst nur diese eine Minute.
Unterarme in den Boden, Po fest, weiter.
Denk dir eine Einkaufsliste aus. Und halt.
Zähl rückwärts von zehn. Dann nochmal.
Du bist ein Brett mit Charakter.
Press den Boden weg. Ganz ruhig.
Nichts bewegt sich außer deiner Atmung.
Die nächsten Sekunden sind die wertvollsten.
Stell dir vor, du hältst eine Tür gegen einen Herbststurm.
Kurz Bauchspannung nachladen. Jetzt.
Dein Rumpf lernt gerade Durchhalten.
Die Hüfte bleibt da, wo sie ist. Kein Ausflug.
Du hältst. Der Rest ist Geräusch.
Atme durch die Nase rein, lang durch den Mund raus.
Ein Atemzug. Noch einer. So geht Plank.
Du kannst länger, als du meinst.
Gedanken dürfen wandern, die Hüfte nicht.
Spiel im Kopf dein Lieblingslied. Der Refrain reicht weit.
Bleib stur. Das steht dir.
Halt die Spannung, als würde gleich jemand testen.
Schultern aktiv, nicht reinhängen.
Knie durchdrücken, Fersen lang.
Das ist Training für Körper und Sturkopf.
Jetzt aufhören wäre schade um die Vorarbeit.
Du machst gerade Werbung für dich selbst.
Fest wie ein Stahlträger.
Nur nicht hetzen. Die Zeit macht das für dich.
Dein Sofa weiß nichts von dieser Stärke.
Die Minute hat nur sechzig Sekunden. Versprochen.
Halt, als ginge es um das letzte Plätzchen.
`);
N.ms=L(`
Lass den Atem das Tempo vorgeben.
Jetzt muss nichts mehr stark sein.
Spür die Länge im Muskel.
Schultern sinken, Stirn glatt.
Bleib weich und geduldig.
Ein ruhiger Moment nur für dich.
So fühlt sich Feierabend an.
Atme Ruhe ein, Spannung aus.
Du musst nirgendwo hin.
Der Zug darf langsam nachlassen.
Kleine Bewegungen reichen.
Danke deinem Körper kurz. Er hat geliefert.
`);
// ---------- Kettlebell ----------
N.kb=L(`
Rücken gerade.
Bauch fest.
Saubere Bahn.
Griff sicher, Rest locker.
Ruhig und stark.
Ausatmen beim Kraftpunkt.
Schultern tief.
Nicht hetzen.
Die Kugel folgt dir.
Schöne Bewegung.
Du führst, nicht die Kugel.
Qualität zählt.
Läuft rund.
Handgelenk gerade.
Blick nach vorn.
Eisen liebt Geduld.
Sauber wie im Lehrbuch.
Jede Wiederholung bewusst.
`);
N.kbboost=L(`
Spätere Runden machen dich stark.
Jetzt zählt saubere Technik doppelt.
Müde ist okay. Rücken bleibt gerade.
Du bist im Flow. Bleib drin.
Jede Runde mehr ist ein Level.
Stur bleiben, sauber bleiben.
Dein Rekord schaut schon rüber.
Atmen und weiter.
Hier gewinnt der ruhige Kopf.
Stark wie am Anfang.
`);
N.kbend=L(`
Die Kugel darf jetzt ruhen. Du auch.
Starke Arbeit mit dem Eisen.
Trink ein großes Glas Wasser.
Jetzt Eiweiß und Feierabend.
Dein Rücken und dein Po haben heute richtig gearbeitet.
So sieht ein gutes Training aus.
Morgen merkst du, wo du überall Muskeln hast.
Respekt. Das war Schwerstarbeit.
Beim nächsten Mal ist eine Runde mehr drin.
Kurz ausschütteln, dann stolz sein.
`);
// ---------- Nachschub Ansagen (Bausteine) ----------
N.los=[
 X(["Los!","Start!","Ab jetzt!","Auf!","Hopp!"],L(`Zeig, was du hast.\nSchön sauber.\nRuhig rein.\nDu packst das.\nSpannung an.\nViel Spaß.\nGanz locker.\nMach's gut.\nAb die Post.\nGib ihm.`)),
 X(["Weiter!","Nochmal!","Runde zwei!","Zugabe!","Und wieder!"],L(`Jetzt besser.\nDu kennst den Weg.\nGleiche Qualität.\nKopf aus.\nFest bleiben.\nStark rein.\nDa geht was.\nNicht zögern.\nMit Biss.\nDu bist warm.`)),
 X(["Finale!","Letzte Runde!","Jetzt!","Endspurt!","Alles rein!"],L(`Gib alles.\nKein Zurück.\nZeig's dir.\nVoller Fokus.\nHeldenzeit.\nBeiß zu.\nOhne Gnade.\nKrönung.\nMit Herz.\nJetzt glänzen.`))];
N.stop=[
 X(["Stopp.","Pause.","Locker.","Aus."],L(`Gut gemacht.\nKurz atmen.\nSauber.\nTrink was.\nAusschütteln.\nSchön ruhig.\nDas war gut.\nPrima.\nDurchschnaufen.\nVerdient.`)),
 X(["Stopp.","Pause.","Locker.","Aus."],L(`Stark.\nRespekt.\nRichtig gut.\nDas saß.\nSuper Arbeit.\nAtmen.\nLäuft.\nKlasse.\nWeiter so.\nBärenstark.`)),
 X(["Stopp!","Pause!","Geschafft!","Durch!"],L(`Maschine.\nWeltklasse.\nWahnsinn.\nHammer.\nWie ein Profi.\nBrett.\nEisenhart.\nLegendär.\nChefsache.\nRiesig.`))];
N.half=[
 X(["Halbzeit.","Die Hälfte.","Halb durch.","Mitte erreicht."],L(`Ruhig weiter.\nAlles gut.\nAtmen nicht vergessen.\nSchön stabil.\nDu liegst gut.\nGesicht locker.\nSauber bleiben.\nGenau richtig.\nDer Rest geht auch.\nSpannung halten.\nSieht gut aus.\nGanz entspannt stark.`)),
 X(["Halbzeit!","Die Hälfte!","Halb durch!","Mitte!"],L(`Jetzt nicht weich werden.\nDu bist stärker als eben.\nBiss zeigen.\nKopf über Muskel.\nNichts verschenken.\nHier wächst was.\nBleib stur.\nZweite Hälfte, erste Klasse.\nDran bleiben.\nJetzt wird's wertvoll.\nStark gehalten.\nWeiter so, Kämpfer.`)),
 X(["Halbzeit!","Die Hälfte!","Halb durch!","Mitte!"],L(`Alles, was du hast.\nDu Maschine.\nDas ist dein Finale.\nKein Wackeln jetzt.\nEisern bleiben.\nWie ein Champion.\nDer Rest ist Ehre.\nUnaufhaltsam.\nHart wie Granit.\nJetzt erst recht.\nMach Geschichte.\nVoll durchziehen.`))];
N.m10=[
 X(["Noch zehn.","Zehn Sekunden.","Letzte zehn.","Zehn noch."],L(`Ruhig halten.\nDu kommst hin.\nSchön sauber.\nWeiter atmen.\nFast Pause.\nBleib lang.\nKlappt prima.\nKurz noch.\nGesicht entspannen.\nStabil bleiben.\nGleich locker.\nSehr gut so.`)),
 X(["Noch zehn!","Zehn Sekunden!","Letzte zehn!","Zehn noch!"],L(`Fest bleiben.\nNicht nachgeben.\nBiss!\nDas geht noch.\nSpannung hoch.\nBleib dran.\nJetzt stur sein.\nDu schaffst das.\nKein Absetzen.\nStark halten.\nKopf aus.\nGleich stolz.`)),
 X(["Noch zehn!","Zehn Sekunden!","Letzte zehn!","Zehn noch!"],L(`Alles raus!\nZeig's allen!\nWie ein Fels!\nHeldenmodus!\nKein Millimeter!\nFür dich!\nChampion!\nVoller Druck!\nNichts verschenken!\nJetzt glänzen!\nBrett bleiben!\nDurch bis zum Schluss!`))];
N.p5=[
 X(["Noch fünf.","Fünf noch.","Letzte fünf."],L(`Halten.\nRuhig.\nSauber.\nFast da.\nAtmen.\nGut so.\nGleich locker.\nPrima.`)),
 X(["Noch fünf!","Fünf noch!","Letzte fünf!"],L(`Biss!\nFest!\nDran bleiben!\nStark!\nNicht absetzen!\nDas geht!\nSpannung!\nKomm!`)),
 X(["Noch fünf!","Fünf noch!","Letzte fünf!"],L(`Alles!\nHeld!\nEisern!\nMaschine!\nJetzt!\nFels!\nSieg!\nWahnsinn!`))];
N.pr=X(["Fertig!","Das war's!","Feierabend!","Workout im Kasten!","Haken dran!"],L(`
Trink ein großes Glas Wasser.
Sei ruhig ein bisschen stolz.
Dein Rücken bedankt sich.
Jetzt was mit Eiweiß, und gut ist.
Das Sofa gehört dir wieder.
Morgen wieder, ja?
Du warst stärker als die Ausrede.
Ab unter die Dusche.
So macht man das.
Heute hast du was für dich getan.
Kurz durchatmen und lächeln.
Dein Körper merkt sich das.
Wieder ein Tag auf deiner Seite.
Saubere Leistung.
Das nimmt dir keiner mehr.
Guter Schlaf heute macht daraus Muskeln.
Stark durchgezogen.
Du bist dran geblieben.
Gönn dir was Gutes zu essen.
Das zählt, auch wenn's keiner gesehen hat.
Schreib ruhig in die Gruppe damit.
Jetzt fühlt sich alles leichter an.
Respekt vor dir.
Genau so wird aus Vorsatz Gewohnheit.
`));
// ---------- Nachschlag (Teil 2) ----------
N.wi.push(...L(`
Beim Gehen arbeiten weit über hundert Muskeln zusammen. Beim Plank sind auch ordentlich viele dabei.
Die Hüftbeuger verbinden Oberkörper und Beine. Langes Sitzen hält sie kurz.
Der breite Rückenmuskel ist einer der größten im Oberkörper. Rudern macht ihn glücklich.
Der Trapezmuskel zieht vom Nacken bis zur Mitte des Rückens.
Die Schulter ist das beweglichste große Gelenk. Darum braucht sie kräftige Helfer.
Das Knie ist das größte Gelenk deines Körpers. Starke Oberschenkel schützen es.
Sehnen passen sich langsamer an als Muskeln. Darum steigerst du besser Schritt für Schritt.
Steigern heißt: etwas länger, etwas öfter oder etwas schwerer. Nicht alles auf einmal.
Ruhetage gehören zum Plan. Sie sind kein Schwänzen.
Bei Fieber wird nicht trainiert. Das Herz sagt danke.
Stechender Schmerz heißt aufhören. Brennen im Muskel ist etwas anderes.
Die Atmung nie vergessen: beim Anstrengen aus, beim Lösen ein.
Isometrisch heißt: Der Muskel arbeitet, ohne sich zu bewegen.
Exzentrisch heißt: langsam ablassen. Genau da kann man viel Kraft aufbauen.
Dreißig Sekunden pro Haltung sind ein guter Richtwert beim Dehnen.
Gleichgewicht lässt sich trainieren. Zähneputzen auf einem Bein ist ein Anfang.
Gute Balance hilft, im Alter Stürze zu vermeiden.
Kurze Bewegungspausen im Büro zählen mit.
Haferflocken liefern Ballaststoffe und lange Energie.
Ein paar Nüsse am Tag sind eine gute Gewohnheit. Eine Handvoll, nicht die Tüte.
Hülsenfrüchte mit Getreide ergänzen sich beim Eiweiß. Chili mit Reis, ein Klassiker.
Kartoffeln mit Ei haben eine besonders gute Eiweiß-Kombination.
Körniger Frischkäse ist ein schneller Eiweiß-Snack.
Fisch liefert Eiweiß und gute Fette.
Saftschorle schlägt Saft. Wasser schlägt beides.
Ungesüßter Tee zählt beim Trinken voll mit.
Kaffee zählt auch zur Flüssigkeit. Nur bitte nicht ausschließlich.
Langsam essen lohnt sich. Das Sättigungsgefühl braucht etwa eine Viertelstunde.
Hungrig einkaufen ist die teuerste Diät der Welt.
Vorkochen am Sonntag rettet die Woche.
Ein buntes Gemüse auf dem Teller ist ein gutes Zeichen.
Weißes Brot macht kurz satt, Vollkorn länger.
Crash-Diäten kosten oft Muskeln. Lieber in Ruhe und mit Eiweiß.
Abnehmen entsteht in der Bilanz über Wochen, nicht an einem Abend.
Ein üppiges Weihnachtsessen macht nichts kaputt. Entscheidend sind die vielen normalen Tage.
Schweiß ist kein Maß für verbranntes Fett. Er kühlt nur.
Die Waage schwankt täglich. Meist ist das Wasser.
Der Bauchumfang sagt oft mehr als das Gewicht.
Muskeln sind dichter als Fett. Die Hose merkt das vor der Waage.
Musik kann die Anstrengung leichter wirken lassen.
Selbstgespräche helfen im Sport nachweislich. Sag dir was Nettes.
Ein Ziel aufschreiben macht es verbindlicher.
Die schwerste Wiederholung ist oft die von der Couch zur Matte.
`));
N.hu.push(...L(`
Ich habe dein Potenzial gesehen. Es liegt gerade auf der Matte.
Gleich behauptest du, das war locker.
Deine Muskeln planen eine Demonstration für morgen.
Dein Körper schreibt eine Beschwerde. Formlos reicht.
Die gute Nachricht: Es geht vorbei. Die schlechte: Es kommt die nächste.
Ich würde dir Wasser reichen. Stell dir einfach vor, ich tue es.
Offiziell trainierst du. Inoffiziell verhandelst du mit der Uhr.
Wenn du jetzt stöhnst, klingt das wenigstens professionell.
Der Boden hat heute viel Besuch von deinem Schweiß.
Du hältst das besser durch als jede Warteschleife.
Stell dir vor, die Krankenkasse sieht dich gerade. Begeisterung.
Deine Knie und ich reden später.
Profisportler machen das auch. Die bekommen nur Geld dafür.
Dein Fitnessarmband ist gerührt. Falls du eins hast.
Irgendwer postet gerade sein Essen. Du trainierst.
Jetzt bloß nicht elegant umfallen.
Wer beim Training lächelt, ist entweder fit oder verdächtig.
Muskeln sind das einzige Gepäck, das beim Tragen hilft.
Der Schweinehund sitzt daneben und isst Chips.
Du bist heute dein eigener Personal Trainer. Sehr streng, der Mann.
Nachher steht dir Stolz ausgezeichnet.
Die Matte sagt, du darfst bleiben.
Ich hab's ja nicht so mit Ausreden. Ich höre aber zu und ignoriere sie.
Dein Po und du, ihr werdet noch gute Freunde.
Vorsicht, hier entsteht Angeberwissen für die Familienfeier.
Sag nachher am Tisch beiläufig: Ich hab trainiert.
Weihnachtsmarkt ist auch Ausdauersport, aber der hier zählt mehr.
Die Gans hat Angst. Zu Recht.
Unter dem Weihnachtspulli wird gearbeitet.
Du bist so fleißig, das Christkind macht sich Notizen.
Rentiere trainieren das ganze Jahr. Du holst auf.
Spekulatius verbrennt sich nicht von allein.
`));
N.boost.push(...L(`
Die Anstrengung ist gemietet. Der Fortschritt gehört dir.
Jetzt nicht sparen. Heb dir nichts auf.
Du hast Schlimmeres geschafft als diesen Satz.
Ein sauberer Satz mehr, und du bist ein anderer.
Gib der Übung deine volle Aufmerksamkeit.
Entscheide jetzt, dass du durchziehst. Dann ist die Frage erledigt.
Du musst dich nicht gut fühlen, um gut zu trainieren.
Stell die Ausrede in die Ecke.
Das hier baut Vertrauen in dich selbst.
Fang jede Sekunde neu an.
Jetzt zählt nicht die Laune, sondern die Haltung.
Nimm den nächsten Atemzug und mach weiter.
Halte dein Versprechen an dich.
Disziplin ist, es auch heute sauber zu machen.
Du wirst nicht fertiggemacht. Du machst fertig.
Wenn es schwer wird, wird es wirksam.
Schau, wie weit du seit November gekommen bist.
Du bist hier. Das ist schon die halbe Miete. Jetzt die andere.
Ruhige Gewalt. Kein Gezappel.
Mach aus müde ein trotzdem.
`));
N.end.push(...L(`
Die Ziellinie ist in Sichtweite.
Jetzt das Beste zum Schluss.
Nachher fragst du dich, warum du gezweifelt hast.
Du hast den größten Teil im Sack.
Hier holst du dir den Tag.
Letzter Berg. Oben gibt's Aussicht.
Schließ es ab wie ein Profi.
Fertig wirst du sowieso. Werde stolz fertig.
Noch einmal alle Lampen an.
Danach fällt alles ab. Versprochen.
Die Schlussakte schreibst du selbst.
Nicht am Ende Rabatt geben.
Jetzt kommt das Sahnehäubchen.
So kurz davor wird durchgezogen.
Das letzte Stück läuft über den Willen.
`));
N.ml.push(...L(`
Bauch fest, als käme gleich ein Ball.
Halte die Linie. Niemand verlangt mehr.
Zehn ruhige Atemzüge, und du bist fast da.
Die Arme stehen wie Säulen.
Spann die Beine mit an, das entlastet oben.
Du darfst zittern. Du darfst nicht durchhängen.
Such dir einen Punkt am Boden und bleib dort.
Ganz ruhig. Du hast Zeit.
Jede Sekunde ist gekauft und bezahlt.
Kein Drama. Nur halten.
Stell dir vor, auf deinem Rücken steht eine volle Tasse.
Der Körper meckert früher, als er aufgibt.
Du bist ruhiger als du denkst.
Press Ellbogen und Zehen in den Boden.
Schieb den Gedanken ans Aufhören weiter nach hinten.
`));
N.md.push(...L(`
Halbzeit. Nicht trödeln, nicht hetzen.
Die Hälfte. Jede Bewegung bis zum Ende.
Halbzeit. Kontrolle vor Tempo.
Halb durch. Atmen im Takt.
Die Hälfte! Wie viele hast du schon?
Halbzeit. Jetzt die zweite Ladung.
`));
N.sw.push(...L(`
Du darfst jetzt langsam sein.
Lass das Gewicht sinken, nicht drücken.
Jede Ausatmung schenkt einen Millimeter.
Schön, dass du dir die Zeit nimmst.
Weiche Knie, weicher Atem.
`));
N.kurz.push(...L(`
Voll da sein.
Keine Pause.
Bauch zählt.
Ruhe bewahren.
Los, du Kante.
`));
N.kb.push(...L(`
Rumpf wie Beton.
Mit Gefühl ablassen.
Brust stolz.
Ganz kontrolliert.
Schwung ja, Chaos nein.
Du und das Eisen.
Ruhiger Atem, starke Kugel.
`));
N.kbend.push(...L(`
Kugel weg, Schultern locker.
Heute hast du Kilos bewegt, nicht nur gedacht.
Das Eisen ist beeindruckt.
Noch kurz die Hüftbeuger dehnen, dann ist alles gut.
`));
const ex=(a,h,t)=>a.push(...X(h,L(t)));
ex(N.los[0],["Los!","Start!","Ab jetzt!","Auf!","Hopp!"],`Mit Gefühl.\nIn Ruhe.\nVolle Kraft.\nSitzt das?\nDein Moment.\nErst Haltung.`);
ex(N.los[1],["Weiter!","Nochmal!","Runde zwei!","Zugabe!","Und wieder!"],`Sauberer als eben.\nMehr Spannung.\nGleiches Feuer.\nRuhig Blut.\nJetzt erst recht.\nVoll rein.`);
ex(N.los[2],["Finale!","Letzte Runde!","Jetzt!","Endspurt!","Alles rein!"],`Du gewinnst.\nMach's groß.\nBestform.\nStolz voraus.\nEin letztes Mal.\nOhne Reue.`);
ex(N.stop[0],["Stopp.","Pause.","Locker.","Aus."],`Arme lockern.\nBeine lockern.\nGanz ruhig.\nSchön so.\nGut geatmet.\nSauber gehalten.\nKurz Ruhe.\nLäuft.`);
ex(N.stop[1],["Stopp.","Pause.","Locker.","Aus."],`Sehr stark.\nEchte Arbeit.\nDas zählt.\nStarke Form.\nGroß!\nChapeau.\nDurchatmen.\nSo geht's.`);
ex(N.stop[2],["Stopp!","Pause!","Geschafft!","Durch!"],`Der Hammer.\nUnglaublich.\nBombe.\nEiserner Kopf.\nSpitzenklasse.\nWas ein Satz.\nGroßes Kino.\nVerneigung.`);
ex(N.half[0],["Halbzeit.","Die Hälfte.","Halb durch.","Mitte erreicht."],`Ganz ruhig bleiben.\nDu machst das gut.\nLang und stabil.\nKurz Haltung prüfen.\nWeiter so.\nPo und Bauch fest.\nSchultern locker.\nKein Stress.\nDer Atem führt.\nPasst alles.`);
ex(N.half[1],["Halbzeit!","Die Hälfte!","Halb durch!","Mitte!"],`Jetzt beweisen.\nNicht einknicken.\nDu hast noch Reserven.\nSturkopf an.\nDas bringt dich weiter.\nVoll konzentriert.\nHalt das Niveau.\nSpannung nachladen.\nEr wird leiser, der Schweinehund.\nStark, echt stark.`);
ex(N.half[2],["Halbzeit!","Die Hälfte!","Halb durch!","Mitte!"],`Heute schreibst du Rekorde.\nGanz großes Finale.\nDu bist nicht zu knacken.\nFest wie eine Burg.\nReine Willenskraft.\nSo sehen Sieger aus.\nNimm alles mit.\nDeine Bühne.\nKein Aufgeben.\nHol dir das Ding.`);
ex(N.m10[0],["Noch zehn.","Zehn Sekunden.","Letzte zehn.","Zehn noch."],`Du liegst gut.\nSauber zu Ende.\nLocker atmen.\nDas passt.\nHaltung wahren.\nNur noch kurz.\nBleib so.\nAlles im Griff.\nPo fest.\nBauch fest.`);
ex(N.m10[1],["Noch zehn!","Zehn Sekunden!","Letzte zehn!","Zehn noch!"],`Keine Gnade.\nZäh bleiben.\nNicht zucken.\nDu bist härter.\nVolle Spannung.\nAtmen und halten.\nStur bis Null.\nDa geht was.\nReiß dich rein.\nJetzt stark.`);
ex(N.m10[2],["Noch zehn!","Zehn Sekunden!","Letzte zehn!","Zehn noch!"],`Bis zum Gong!\nUnzerstörbar!\nDein Triumph!\nWie Stahl!\nLegendenzeit!\nMit allem!\nKein Nachlassen!\nDu regierst!\nAuf Sieg!\nBrenn durch!`);
ex(N.p5[0],["Noch fünf.","Fünf noch.","Letzte fünf."],`Locker.\nSchön.\nPasst.\nBleib so.\nSicher.\nWeiter.`);
ex(N.p5[1],["Noch fünf!","Fünf noch!","Letzte fünf!"],`Zäh!\nHalt!\nVolle Kraft!\nJetzt!\nDurch!\nNoch da!`);
ex(N.p5[2],["Noch fünf!","Fünf noch!","Letzte fünf!"],`Stahl!\nHart!\nDeins!\nBrennen!\nGold!\nBiest!`);
ex(N.d10,["Noch zehn Sekunden!","Zehn noch!","Letzte zehn!"],`Voller Weg.
Drei gehen noch.\nNicht schummeln.\nRhythmus halten.\nStark zählen.\nBis zum Schluss.`);
ex(N.d5,["Noch fünf!","Fünf noch!"],`Hau rein.\nZwei gehen noch.\nVolle Kraft.\nSauber landen.`);
ex(N.pr,["Fertig!","Das war's!","Feierabend!","Workout im Kasten!","Haken dran!"],`Ein guter Tag.\nDu lieferst.\nDas macht Laune.\nStreck dich nochmal lang.\nDie Couch ist jetzt verdient.\nHeute warst du vorne.\nDas war ehrliche Arbeit.\nBis morgen.\nSchultern zurück und grinsen.\nDu hast es wieder getan.\nAb in den Kalender damit.\nMerk dir dieses Gefühl.\nEin Baustein mehr.\nDie Matte verneigt sich.\nGroßes Lob von mir.\nDu bist auf einem guten Weg.`);
ex(N.pr,["Stark!","Sauber!","Respekt!"],`Trink erstmal was.\nDas war dein Workout.\nWieder gewonnen gegen den Schweinehund.\nDein Zukunfts-Ich freut sich.\nSo bleibst du fit.\nHeute hast du geliefert.\nGenieß den Rest vom Tag.\nMach morgen da weiter.`);
// ---------- Nachschlag (Teil 3): mehr Wissen und Humor ----------
N.wi.push(...L(`
Zunge, Herz, Wade: Muskeln sind sehr verschieden. Alle mögen Arbeit.
Das Herz ist ein Muskel, den du nicht bewusst steuern kannst. Zum Glück.
Ausdauertraining macht das Herz effizienter. Trainierte haben oft einen niedrigen Ruhepuls.
Deine Lunge hat eine riesige innere Oberfläche. Nutz sie und atme tief.
Schwitzen ist deine eingebaute Klimaanlage.
Beim Zittern wechseln sich Muskelfasern ab. Du näherst dich deiner Grenze.
Es gibt schnelle und langsame Muskelfasern. Halten fordert vor allem Ausdauer.
Wer regelmäßig trainiert, schläft oft besser.
Sport am Abend ist für die meisten in Ordnung. Nur kurz vorm Schlafen nicht völlig auspowern.
Tageslicht am Morgen hilft deiner inneren Uhr.
Lachen spannt den Bauch an. Als Trainingsplan reicht es trotzdem nicht.
Niesen geht kaum mit offenen Augen. Hat nichts mit Sport zu tun, wollte ich nur sagen.
Der Daumen hat eigene Muskeln im Handballen. Du nutzt sie fürs Handy mehr als genug.
Rückenschmerzen mögen meist Bewegung lieber als Schonung. Bei starken Beschwerden zum Arzt.
Langes Sitzen ist auch für Sportliche nicht ideal. Steh öfter mal auf.
Eine volle Getränkekiste ist ein prima Hantelersatz. Sauber heben, Rücken gerade.
Beim Heben aus den Beinen arbeiten, Last nah am Körper.
Krafttraining verbessert auch die Insulinwirkung. Gut für den Stoffwechsel.
Proteinshakes sind Lebensmittel, kein Zaubertrank.
Zucker versteckt sich gern in Soßen, Müsli und Fruchtjoghurt.
Ein Naturjoghurt mit Obst schlägt den fertigen Fruchtjoghurt.
Gewürze statt Zucker: Zimt macht den Quark sofort weihnachtlich.
Rote Linsen sind in zehn Minuten gar. Ausrede weg.
Eine Gemüsesuppe vorweg hilft, beim Hauptgang nicht zu übertreiben.
Alkohol bremst die Erholung der Muskeln und stört den Schlaf.
Nach dem Training ist eine normale Mahlzeit mit Eiweiß völlig ausreichend.
`));
N.hu.push(...L(`
Deine Matte hat angerufen. Sie fühlt sich endlich gebraucht.
Ich würde klatschen, aber siehe oben: keine Arme.
Was in diesem Wohnzimmer passiert, bleibt im Wohnzimmer.
Du schnaufst sehr professionell.
Jetzt nicht zum Spiegel schielen. Später darfst du.
Sollte jemand reinkommen: Weitermachen und wichtig gucken.
Deine Bauchmuskeln haben sich gerade vorgestellt. Sei nett.
Die Zimmerpflanze ist beeindruckt. Sie sagt es nur nicht.
Du bist gerade teurer als jedes Fitnessgerät aus der Fernsehwerbung. Und nützlicher.
Muskelkater ist die Quittung. Bon bitte aufheben.
Der Puls sagt Disco.
Das ist kein rotes Gesicht. Das ist Sportbräune.
Ich habe Zeit. Du auch, du weißt es nur noch nicht.
Morgen die Treppe runter wird ein Erlebnis.
Ganz ehrlich: Ich hätte jetzt auch keine Lust. Du machst es trotzdem. Stark.
`));
N.boost.push(...L(`
Du musst nicht perfekt sein. Du musst nur weitermachen.
Hol dir diesen Satz.
Keine halben Sachen heute.
Sag dir leise: Ich kann das.
Die zweite Luft wartet hinter diesem Atemzug.
Mach es für die Version von dir, die stolz ins neue Jahr geht.
Alles, was du jetzt gibst, bekommst du zurück.
Ruhig, zäh, konzentriert. So geht's.
`));
const V=window.VOX;
["los","stop","half","m10","p5"].forEach(p=>V[p].forEach((a,l)=>a.push(...N[p][l])));
["ml","ms","pr"].forEach(p=>V[p].push(...N[p]));
Object.keys(N.fx).forEach(f=>(V.fx[f]=V.fx[f]||[]).push(...N.fx[f]));
["wi","hu","boost","end","kurz","md","d10","d5","sw","kb","kbboost","kbend"].forEach(p=>V[p]=N[p]);
// Weihnachtliche Sprüche nur im Dezember
if(new Date().getMonth()!==11){const R=/Weihnacht|Plätzchen|Glühwein|Lebkuchen|Santa|Silvester|Rentier|Spekulatius|Christkind|Die Gans|neue Jahr|Dezember|seit November/;
  const f=a=>a.filter(t=>Array.isArray(t)||!R.test(t));
  Object.keys(V).forEach(k=>{if(k==="fx")Object.keys(V.fx).forEach(x=>V.fx[x]=f(V.fx[x]));else V[k]=Array.isArray(V[k][0])?V[k].map(f):f(V[k])})}
})();
