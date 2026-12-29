# CYF – Regeln für jede Änderung

**main = LIVE.** Jeder Push auf `main` ist nach 1–2 Minuten bei allen Nutzern. `test` = Testversion, geht nicht live.

## Ablauf
1. Auf dem Zweig `test` (oder einem eigenen Zweig) arbeiten, nie direkt auf `main`.
2. Testen: `sh tests/alles.sh`. Von Hand ansehen: `node tests/server.js` → http://127.0.0.1:8770/ (anderes Datum: `CYF_ZEIT=2027-01-04T10:00:00+01:00`).
3. „Fertig“ gilt nur mit Beweis: Testausgabe plus Screenshot der geänderten Stelle. „Müsste gehen“ zählt nicht.
4. Vor größeren Änderungen prüft ein zweiter, frischer Agent nur auf Fehler.
5. Erst wenn alles grün ist und Max die Änderung freigegeben hat: nach `main` übernehmen, 2 Minuten warten, live prüfen. Bei Fehlern sofort per Revert zurück.

## Daten
- Entwickelt und getestet wird nur mit erfundenen Nutzern aus `tests/server.js`. Nie echte Nutzerdaten ins Repo, es ist öffentlich.
- Die Live-Tabelle nie zum Testen benutzen, nie Zeilen löschen oder überschreiben. Blatt `Users`, Spalten C–E (PIN-Hash, Salt, Token): niemals lesen.
- Vor Änderungen an `Code.gs` oder am Datenformat: Kopie der Tabelle in den Drive-Ordner „CYF Sicherungen“ legen und mit dem Original vergleichen.
- `Code.gs` geht nicht mit dem Push live, sondern wird extra in Apps Script veröffentlicht. App und Server müssen zusammenpassen.
- Schlüssel in localStorage nicht umbenennen.

## Nicht verschieben oder umbenennen
`sw.js`, `push.js`, `manifest.webmanifest`, `config.js`, `kb.html`, `ern.html`, `kbw.js`, `ernw.js`, Icons. Bei geänderten Dateien `?v=` hochzählen.
