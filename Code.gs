/**
 * Workout-Coach – Backend (Google Apps Script)
 * Speichert Benutzer + Fortschritt in einer Google-Tabelle und
 * schickt Erinnerungs-Mails (Mo–Sa) – jede/r wählt in der App: keine, 1 (18 Uhr) oder 2 (7 + 18 Uhr).
 *
 * Einrichtung: einmal die Funktion setup() ausführen, dann
 * "Bereitstellen > Neue Bereitstellung > Web-App", Ausführen als: Ich,
 * Zugriff: Jeder. Die Web-App-URL in index.html bei API_URL eintragen.
 */
// alle Mails zeigen auf die neue Adresse (Umzug am 23.11.2026 vorgezogen)
const APP_LINK = 'https://challenge-your-friends.github.io/';
const PLAN = {1:'Tag A', 2:'Kurztag', 3:'Tag B', 4:'Kurztag', 5:'Tag A', 6:'Kurztag'};
// A und B wechseln wöchentlich (Woche ab 23.11.2026: A-B-A, danach B-A-B usw.)
function planName_(t) { const n = PLAN[dow_(t)]; if (!n || n === 'Kurztag') return n; const wk = Math.round((new Date(weekKey_(t) + 'T12:00:00Z') - new Date('2026-11-23T12:00:00Z')) / 6048e5); return (((wk % 2) + 2) % 2 === 1) ? (n === 'Tag A' ? 'Tag B' : 'Tag A') : n; }
const CH_START = '2026-12-01', CH_END = '2026-12-31';
// Schummel-Schutz: Workouts zählen nur mit Start-/End-Meldung und Mindestdauer
const MIN_SEC = { A: 600, B: 680, K: 290, C: 100, J: 840, F: 480 }; // 25.11.2026: Plank 60 s, kürzere Pausen
const CH_P = { d: 2, w: 5 };
function dstr_(v) { return (v instanceof Date) ? Utilities.formatDate(v, 'Europe/Berlin', 'yyyy-MM-dd') : String(v || ''); }
function weekKey_(k) { return addDays_(k, -((dow_(k) + 6) % 7)); }
function parseData_(o) { let d = {}; try { d = JSON.parse(o.data || '{}'); } catch (e) {} d.days = d.days || {}; d.ch = d.ch || {}; d.ms = d.ms || []; return d; }
function xmas_(k) { return k >= '2026-12-24' && k <= '2026-12-26'; }
function wdOk_(d, k) { const e = d.ch['wd:' + k]; return !!(e && !e.failed); }
// Woche 1 zählt erst ab 1.12. (Di–Sa), die letzte Woche nur bis 31.12. (Mo–Do) – Sonntag ist Bonus, wenn er im Dezember liegt
function wkSkip_(wk, k) { return (k < CH_START && addDays_(wk, 6) >= CH_START) || k > CH_END; }
function weekAward_(d, wk, n, t) {
  for (let i = 0; i < 6; i++) { const k = addDays_(wk, i); if (!wkSkip_(wk, k) && !wdOk_(d, k)) return 'weekday'; }
  const p = (!wkSkip_(wk, addDays_(wk, 6)) && wdOk_(d, addDays_(wk, 6))) ? CH_P.w : CH_P.w - 1, cur = d.ch['w:' + wk];
  if (cur && !cur.failed && (cur.p || 0) >= p) return 'weekday';
  d.ch['w:' + wk] = { p: p, n: n || (cur && cur.n) || '', at: t }; return 'week';
}
function finish_(d, start0, s, t, easy) {
  const y = addDays_(t, -1);
  let start = start0 || '2026-11-23';
  if (t >= CH_START && start < CH_START) start = CH_START;
  if (s.w === 'C') {
    const id = String(s.c || ''), n = String(s.n || '').slice(0, 40);
    // Easter Egg: Dauer-Plank für Gestörte – keine Punkte, nur Abzeichen (zählt immer, auch in der Testphase)
    if (id === 'e:' + t) {
      if (d.ch[id] && !d.ch[id].failed) return 'dup';
      d.ch[id] = { p: 0, n: n, at: t }; return 'egg';
    }
    if (id === 'd:' + t) {
      if (d.ch[id] && !d.ch[id].failed) return 'dup';
      d.ch[id] = { p: dow_(t) === 0 ? 1 : CH_P.d, n: n, at: t }; return 'chal'; // Sonntag: Extra-Challenge +1
    }
    // Sonntag: eine verpasste Tages-Challenge der Woche nachholen (+1), nur eine pro Sonntag
    if (id.slice(0, 2) === 'd:' && dow_(t) === 0) {
      const k = id.slice(2);
      if (!(k < t && k >= addDays_(t, -6) && k >= start)) return 'badchal';
      if (d.ch[id] && !d.ch[id].failed) return 'dup';
      if (Object.keys(d.ch).some(x => x.slice(0, 2) === 'd:' && d.ch[x] && !d.ch[x].failed && d.ch[x].so && d.ch[x].at === t)) return 'dup';
      d.ch[id] = { p: 1, n: n, at: t, so: 1 }; return 'chal';
    }
    // Wochen-Challenge (Regeln ab 29.11.2026): Mo–Sa Pflicht, jeden verpassten Tag am Folgetag nachholbar (dann zweimal machen).
    // Mo–Sa komplett = +4, mit Sonntag = +5. Den Sonntag kann man am Montag nachholen (Challenge der Vorwoche).
    if (id === 'w:' + weekKey_(t)) {
      if (wdOk_(d, t)) return 'dup';
      d.ch['wd:' + t] = { p: 0, at: t };
      return weekAward_(d, weekKey_(t), n, t);
    }
    if (id === 'm:' + y) {
      if (y < start || wdOk_(d, y)) return 'dup';
      d.ch['wd:' + y] = { p: 0, at: t, mk: 1 };
      return weekAward_(d, weekKey_(y), n, t);
    }
    return 'badchal';
  }
  if (t < start) return 'probe';
  const D = () => easy ? { done: true, at: t, w: s.w, e: 1 } : { done: true, at: t, w: s.w };
  // Sonntag (ab 29.11.2026): das erste Workout holt einen verpassten Tag der Woche nach (aus −3 wird +1), nur einer pro Sonntag.
  // Ist nichts verpasst oder schon nachgeholt, zählt es als freiwilliges Sonntags-Workout (+1).
  if (dow_(t) === 0) {
    const used = Object.keys(d.days).some(k => k !== t && d.days[k] && d.days[k].done && d.days[k].at === t);
    if (!used && t <= CH_END) for (let i = 1; i <= 6; i++) { const k = addDays_(t, -i); if (k < start) break; if (!(d.days[k] && d.days[k].done)) { d.days[k] = D(); return 'so:' + k; } }
    if (!(d.days[t] && d.days[t].done)) { d.days[t] = D(); return 'today'; }
    return 'extra';
  }
  if (!(d.days[t] && d.days[t].done)) { d.days[t] = D(); return 'today'; }
  if (dow_(y) !== 0 && y >= start && !(d.days[y] && d.days[y].done)) { d.days[y] = D(); return 'nach'; }
  return 'extra';
}
// ---------- Januar-Challenge 2027 (1.1.2027) ----------
// Mo/Mi/Fr Pflicht (Klassik oder Kettlebell, ein Ranking), Di/Do/Sa Dehnen ohne Punkte, ein Fokus-Workout pro Woche.
// Geschafft +3 (leicht +2, Frauen +3) · am nächsten Tag nachgeholt: volle Punkte · sonntags nachgeholt +2 (leicht +1) · verpasst −2 ·
// alle 3 der Woche +2 · Fokus +3. Gespeichert in ch.jn: {l:{Tag:{at,w,e}}, f:{Wochenmontag:{at,w}}}. Rechnung wie components/januar-punkte.js.
const J_START = '2027-01-04', J_END = '2027-01-31', J_FOKUS = { rf7: 'Rückenfit', bk3: 'Bauchbrenner komplett', ld6: 'Leg Day', ub3: 'Upper Body' };
function jTag_(k) { return k >= J_START && k <= J_END && [1, 3, 5].indexOf(dow_(k)) >= 0; }
function jan_(ch, g, start, tt, base) {
  const J = (ch && ch.jn) || {}, L = J.l || {}, F = J.f || {}, t = tt > J_END ? J_END : tt, y = addDays_(t, -1), st0 = start > J_START ? start : J_START;
  let pts = 0, streak = base || 0, total = 0, pu = 0, wk = 0;
  for (let k = J_START; k <= t; k = addDays_(k, 1)) {
    const dow = dow_(k);
    if (dow === 1) { wk = 0; if (F[k]) { total++; pts += 3; } }
    if (!jTag_(k) || k < st0) continue;
    const d = L[k];
    if (d) { total++; wk++; streak++; if (d.at === k) pu++; pts += (dow_(d.at) === 0 ? 2 : 3) - (d.e && g !== 'w' ? 1 : 0); }
    else if (k < y) { pts -= 2; streak = 0; }
    if (dow === 5 && wk >= 3) pts += 2;
  }
  Object.keys(ch || {}).forEach(x => { const c = ch[x]; if (x.slice(0, 3) === 'du:' && c && c.p && c.at >= J_START && c.at <= J_END) pts += c.p; });
  return { pts, streak, total, pu };
}
function jSo_(ch, start, t) {
  const L = ((ch && ch.jn) || {}).l || {}; if (dow_(t) !== 0 || t < J_START || t > J_END || Object.keys(L).some(k => L[k].at === t)) return '';
  for (let i = 6; i >= 1; i--) { const k = addDays_(t, -i); if (jTag_(k) && k >= start && !L[k]) return k; }
  return '';
}
function janFinish_(d, start0, s, t, easy) {
  const start = start0 || '2026-11-23', J = d.ch.jn = d.ch.jn || {}; J.l = J.l || {}; J.f = J.f || {};
  if (t < J_START || t > J_END) return 'probe';
  const y = addDays_(t, -1), id = s.w === 'F' ? String(s.c || '') : s.c === 'kb' ? 'kb' : 'kl', D = () => easy ? { at: t, w: id, e: 1 } : { at: t, w: id };
  if (s.w === 'F') { if (!J_FOKUS[id]) return 'badchal'; const m = weekKey_(t); if (J.f[m]) return 'extra'; J.f[m] = { at: t, w: id }; return 'fokus'; }
  const ok = k => jTag_(k) && k >= start && !J.l[k];
  if (ok(t)) { J.l[t] = D(); return 'today'; }
  if (ok(y)) { J.l[y] = D(); return 'nach'; }
  const so = jSo_(d.ch, start, t); if (so) { J.l[so] = D(); return 'so:' + so; }
  return 'extra';
}
function jAct_(ch) { const J = (ch && ch.jn) || {}, a = []; ['l', 'f'].forEach(x => Object.keys(J[x] || {}).forEach(k => a.push(J[x][k].at))); return a.sort(); }
function jLast_(ch, k) { return jAct_(ch).filter(x => x <= k).pop() || ''; }
function jKick_(ch, k) { const z = ch && ch.kk; return !!z && z >= J_START && z <= k && !jAct_(ch).some(d => d > z && d <= k); }
function jGrp_(days, ch, t) {
  if (t > J_END) t = J_END; const l = jLast_(ch, t); if (!l) return { inn: false, idle: -1, pz: false, cnt: false, never: true, kick: !!(ch && ch.kk) };
  const idle = dd_(l, t); if (jKick_(ch, t)) return { inn: false, idle: idle, pz: false, cnt: false, kick: true };
  const pz = paused_(days, ch, t); return { inn: pz || idle <= 14, idle: idle, pz: pz, cnt: !pz && idle <= 7 };
}
function jGroupPts_(rank, t) {
  let n = 0;
  for (let k = J_START; k <= t && k <= J_END; k = addDays_(k, 1)) {
    if (!jTag_(k)) continue; const n1 = addDays_(k, 1);
    const m = rank.filter(r => { const l = jLast_(r.ch, n1); return l && dd_(l, n1) <= 8 && (r.start || '2026-11-23') <= k && !paused_(r.days, r.ch, k) && !jKick_(r.ch, k); });
    if (m.length >= 2 && m.every(r => { const d = ((r.ch.jn || {}).l || {})[k]; return d && d.at <= n1; })) n++;
  }
  return n;
}
// Punkte der laufenden Saison: bis 3.1. Dezember, ab 4.1. Januar
function season_(o, t) {
  const c = compute_(o, t); if (t < J_START) return c;
  let g = ''; try { g = JSON.parse(o.data || '{}').g; } catch (e) {}
  const L = ((c.ch.jn || {}).l) || {}, y = addDays_(t, -1), start = dstr_(o.start) || '2026-11-23', ok = k => jTag_(k) && k >= start && !L[k];
  return Object.assign(c, jan_(c.ch, g, start, t, c.streak), { xs: 0, start: start, done: !ok(t) && !ok(y), cbOn: false, openT: ok(t), openY: ok(y), fok: !!((c.ch.jn || {}).f || {})[weekKey_(t)] });
}
// 1.1.2027 (Max): Ab 4.1. bekommt nur Mails/Push, wer seit dem 1.1. in der App war. Wer bis 4.1., 22 Uhr nicht da war, ist raus aus den Listen – mit dem nächsten Öffnen der App wieder drin.
const J_IN = '2027-01-01', J_RAUS = '2027-01-04 22:00';
function jSeen_(o, props) { const f = x => x instanceof Date ? Utilities.formatDate(x, 'Europe/Berlin', 'yyyy-MM-dd') : '', s = String((props || PropertiesService.getScriptProperties().getProperties())['seen_' + o.nameKey] || '').slice(0, 10), u = f(o.updated); return s > u ? s : u; }
function jRaus_(o, props) { return Utilities.formatDate(new Date(), 'Europe/Berlin', 'yyyy-MM-dd HH:mm') >= J_RAUS && jSeen_(o, props) < J_IN; }
// Erinnerungen im Januar: wer trainiert hat (bis 14 Tage Pause); wer noch nie trainiert hat, bis 14 Tage nach dem letzten Öffnen der App
function jMail_(me, t, props) {
  const o = me.row.o; if (me.G.kick || me.G.pz || !o.start) return false; if (!me.G.never) return me.G.inn;
  const s = jSeen_(o, props); return s >= J_IN && t <= addDays_(s > J_START ? s : J_START, 14);
}
function jRemind_(t, abends) {
  const { rows } = rows_(), rank = ranking_(rows, t), act = rank.filter(r => r.G.inn), PM = pushModes_(), SP = PropertiesService.getScriptProperties().getProperties();
  rank.forEach(me => { try {
    const o = me.row.o, pu = PM[o.nameKey]; if (!jMail_(me, t, SP) || !(me.openT || (me.openY && abends))) return;
    const mailOk = o.email && me.mp >= (abends ? 1 : 2), pushOk = pu && (abends || pu >= 2); if (!mailOk && !pushOk) return;
    const tit = !abends ? '☀️ Guten Morgen ' + o.name + '!' : me.openT ? '😢 ' + o.name + ', dein Training ist noch offen!' : '↺ ' + o.name + ', heute noch nachholen!';
    const txt = me.openT ? (abends ? 'Klassik oder Kettlebell, rund 20 Minuten. Heute nicht? Morgen gibt es noch volle Punkte.' : 'Heute ist Trainingstag: Klassik oder Kettlebell, rund 20 Minuten.') : 'Das Training von gestern zählt heute noch voll. Ab morgen sind es −2 Punkte.';
    if (pushOk && pushTo_(o, tit, txt + (abends ? '' : '\n' + placeTxt_(me, act).trim()))) return;
    if (pu && !pushOk) return;
    if (mailOk) MailApp.sendEmail({ to: o.email, subject: tit, body: 'Hey ' + o.name + ',\n\n' + txt + '\n' + placeTxt_(me, act) + '\n👉 ' + APP_LINK + '\n\nZieh durch! 💪', name: 'CYF Challenge' });
  } catch (e) { Logger.log('jRemind ' + e); } });
  archiveCopies_();
}
function jWeekly_(t) {
  const { rows } = rows_(), rank = ranking_(rows, t), act = rank.filter(r => r.G.inn), medal = ['🥇', '🥈', '🥉'], mon = weekKey_(t), gp = jGroupPts_(rank, t), SP = PropertiesService.getScriptProperties().getProperties();
  const table = act.map((r, j) => (medal[j] || (j + 1) + '.') + ' ' + r.name + ' – ' + r.pts + ' Punkte' + (r.streak >= 3 ? ' (🔥 ' + r.streak + ')' : '') + '\n').join('');
  rank.forEach(me => {
    const o = me.row.o; if (!o.email || me.mp === 0 || !jMail_(me, t, SP)) return;
    const L = ((me.ch.jn || {}).l) || {}, n = [0, 2, 4].filter(i => L[addDays_(mon, i)]).length, so = jSo_(me.ch, me.start, t);
    const body = 'Hey ' + o.name + ',\n\ndiese Woche: ' + n + ' von 3 Trainings' + (me.fok ? ' und das Fokus-Workout' : '') + ' 💪\n' + placeTxt_(me, act) +
      (so ? '↺ Heute ist Nachhol-Tag: ein verpasstes Training gibt noch +2 statt −2.\n' : '') + (dow_(t) === 0 && !me.fok ? '⭐ Fokus-Workout noch offen: bis heute Abend +3 (Reiter Challenges).\n' : '') +
      '🏅 Gruppenpunkte: ' + gp + '\n' + (table ? '\n🏆 Ranking\n' + table : '') + '\n👉 ' + APP_LINK + '\n\nZieh durch! 💪';
    const pl = x => 1 + act.filter(y => y.pts > x.pts).length, html = mMail_('🏆 Deine Woche', mP_('Hey ' + o.name + ',\ndiese Woche: ' + n + ' von 3 Trainings' + (me.fok ? ' und das Fokus-Workout' : '') + ' 💪\n' + placeTxt_(me, act).trim()) +
      (so ? mP_('↺ Heute ist Nachhol-Tag: ein verpasstes Training gibt noch +2 statt −2.') : '') + (dow_(t) === 0 && !me.fok ? mP_('⭐ Fokus-Workout noch offen: bis heute Abend +3 (Reiter Challenges).') : '') +
      (act.length ? mH_('Ranking') + mTab_([{ t: 'Platz' }, { t: 'Name' }, { t: '🔥 Serie', r: 1, k: 1 }, { t: 'Punkte', r: 1, b: 1 }], act.map(x => [MED_[pl(x) - 1] || pl(x) + '.', x.name, x.streak >= 3 ? x.streak : '', pkt_(x.pts)]), act.indexOf(me)) : '') + mP_('🏅 Gruppenpunkte: ' + gp));
    MailApp.sendEmail({ to: o.email, subject: '🏆 CYF: deine Wochenübersicht', body: body, htmlBody: html, name: 'CYF Challenge' });
  });
  archiveCopies_();
}

const HEAD = ['name','nameKey','pinHash','salt','token','email','start','data','created','updated'];

let SH_ = null; // pro Ausführung nur einmal öffnen
function sheet_() {
  if (SH_) return SH_;
  const p = PropertiesService.getScriptProperties();
  let id = p.getProperty('SHEET_ID');
  let ss;
  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; } }
  if (!ss) {
    ss = SpreadsheetApp.create('Workout-Coach Daten');
    p.setProperty('SHEET_ID', ss.getId());
  }
  let sh = ss.getSheetByName('Users');
  if (!sh) { sh = ss.getSheets()[0]; sh.setName('Users'); sh.getRange(1,1,1,HEAD.length).setValues([HEAD]); sh.setFrozenRows(1); }
  SH_ = sh;
  return sh;
}

function setup() {
  sheet_();
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('dailyReminder').timeBased().everyDays(1).atHour(18).nearMinute(0).inTimezone('Europe/Berlin').create();
  ScriptApp.newTrigger('morningReminder').timeBased().everyDays(1).atHour(7).nearMinute(0).inTimezone('Europe/Berlin').create();
  ScriptApp.newTrigger('weeklySummary').timeBased().onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(18).nearMinute(0).inTimezone('Europe/Berlin').create();
  Logger.log('Fertig. Tabelle: ' + SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID')).getUrl());
}

function hash_(pin, salt) {
  const b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + ':' + pin, Utilities.Charset.UTF_8);
  return b.map(x => ('0' + (x & 255).toString(16)).slice(-2)).join('');
}
function rows_() {
  const sh = sheet_();
  const v = sh.getDataRange().getValues();
  return { sh, rows: v.slice(1).map((r, i) => { const o = Object.fromEntries(HEAD.map((h, j) => [h, r[j]])); o.start = dstr_(o.start); return { row: i + 2, o: o }; }) };
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function today_() { return Utilities.formatDate(new Date(), 'Europe/Berlin', 'yyyy-MM-dd'); }
// Server-Auslastung pro Tag zählen: busy = Anfrage abgelehnt, slow = über 8 s gewartet (1.12.2026)
function stat_(k, a) { try { const p = PropertiesService.getScriptProperties(), key = k + '_' + today_(), o = JSON.parse(p.getProperty(key) || '{"n":0,"t":[]}');
  o.n++; o.t = o.t.concat(Utilities.formatDate(new Date(), 'Europe/Berlin', 'HH:mm') + ' ' + (a || '')).slice(-15); p.setProperty(key, JSON.stringify(o)); } catch (e) {} }
// Text, der in eine Tabellenzelle geschrieben wird, nie als Formel speichern (=, +, -, @ am Anfang)
function safe_(s) { s = String(s == null ? '' : s); return /^[=+\-@]/.test(s) ? '\u200b' + s : s; }
function validEmail_(e) { return !e || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

function doGet() { return out_({ ok: true, app: 'workout-coach' }); }

function doPost(e) {
  // Ranking nur lesen – braucht keine Sperre (sonst hängt das Ranking, wenn gerade ein anderer Vorgang läuft)
  let q0 = {}; try { q0 = JSON.parse(e.postData.contents || '{}'); } catch (x) {}
  // Alte App-Versionen (ohne av) ab 1.12.2026 0 Uhr sperren – vorher nur mitzählen
  if (!q0.av) return out_({ ok: false, err: 'update', msg: 'Diese App-Version ist veraltet. Bitte neu laden oder die neue App öffnen: ' + APP_LINK });
  // Schnellweg für Online-Status & Anfeuern (ohne die ganze Tabelle zu lesen)
  if (q0.a === 'ping' || q0.a === 'cheer') {
    const c0 = CacheService.getScriptCache(), m0 = q0.token ? c0.get('tk_' + q0.token) : null;
    // 1.12.2026: ohne globale Sperre – Ping/Anfeuern nutzen nur den Cache und blockieren so keine Workouts mehr
    if (m0 && c0.get('allk')) return out_(live_(JSON.parse(m0), q0));
  }
  // 17.12.2026: Push-Text fürs Handy – nur aus dem Cache, ohne Sperre (beim Versand fragen viele gleichzeitig)
  if (q0.a === 'pushtext') { const pt = q0.token ? CacheService.getScriptCache().get('pt_' + q0.token) : null; return out_(pt ? Object.assign({ ok: true }, JSON.parse(pt)) : { ok: false }); }
  // 13.12.2026: Ranking-Liste 20 s zwischenspeichern (jede schreibende Aktion löscht den Zwischenspeicher)
  if (q0.a === 'list' && q0.token && CacheService.getScriptCache().get('tk_' + q0.token)) { const lc = CacheService.getScriptCache().get('lst'); if (lc) return ContentService.createTextOutput(lc).setMimeType(ContentService.MimeType.JSON); }
  const lock = LockService.getScriptLock(), lw0 = Date.now();
  if (q0.a !== 'list' && !(q0.a === 'chat' && q0.do === 'sync') && !lock.tryLock(25000)) { stat_('busy', q0.a); return out_({ ok: false, err: 'Server gerade beschäftigt – bitte gleich nochmal versuchen' }); }
  if (Date.now() - lw0 > 8000) stat_('slow', q0.a);
  try {
    const q = JSON.parse(e.postData.contents || '{}');
    const { sh, rows } = rows_();
    const byToken = t => rows.find(r => t && r.o.token === t);
    const key = String(q.name || '').trim().slice(0, 20).toLowerCase();
    CacheService.getScriptCache().put('allk', JSON.stringify(rows.map(r => r.o.nameKey)), 21600);
    if (q.a === 'ping' || q.a === 'cheer') {
      const r = byToken(q.token);
      if (!r) return out_({ ok: false, err: 'auth' });
      const me = { k: r.o.nameKey, n: r.o.name };
      CacheService.getScriptCache().put('tk_' + q.token, JSON.stringify(me), 21600);
      return out_(live_(me, q));
    }

    if (q.a === 'register') {
      const name = String(q.name || '').trim().slice(0, 20);
      const pin = String(q.pin || '');
      const email = String(q.email || '').trim().slice(0, 100);
      if (name.length < 2) return out_({ ok: false, err: 'Benutzername zu kurz' });
      if (/^[=+\-@]/.test(name)) return out_({ ok: false, err: 'Benutzername darf nicht mit = + - @ beginnen' });
      if (!/^\d{4}$/.test(pin)) return out_({ ok: false, err: 'PIN muss 4 Ziffern haben' });
      if (!validEmail_(email)) return out_({ ok: false, err: 'E-Mail ungültig' });
      if (key === ADMIN_KEY) return out_({ ok: false, err: 'Benutzername ist reserviert' });
      if (rows.some(r => r.o.nameKey === key)) return out_({ ok: false, err: 'Benutzername ist schon vergeben' });
      const salt = Utilities.getUuid(), token = Utilities.getUuid();
      const t = today_();
      const start = t < '2026-11-23' ? '2026-11-23' : t;
      const data = JSON.stringify({ days: {}, ms: [], ch: {} });
      sh.appendRow([name, key, hash_(pin, salt), salt, token, safe_(email), start, data, new Date(), new Date()]);
      return out_({ ok: true, token, name, email, start, data: JSON.parse(data), push: pushInfo_(key) });
    }
    if (q.a === 'login') {
      const cc = CacheService.getScriptCache(), fk = 'pf_' + key, fails = +(cc.get(fk) || 0);
      if (fails >= 5) return out_({ ok: false, err: 'Zu viele falsche Versuche – bitte in 15 Minuten nochmal' });
      const r = rows.find(x => x.o.nameKey === key);
      // 23.12.2026: höchstens 20 falsche PINs pro Name und Tag (Cache hält nur 6 h, darum in den Script-Eigenschaften)
      const sp = PropertiesService.getScriptProperties(), dk = 'pin_' + key, dv = String((r && sp.getProperty(dk)) || '').split('|'), dayF = dv[0] === today_() ? +dv[1] || 0 : 0;
      if (dayF >= 20) return out_({ ok: false, err: 'Heute zu viele falsche Versuche – bitte morgen nochmal' });
      if (!r || hash_(String(q.pin || ''), r.o.salt) !== r.o.pinHash) { cc.put(fk, String(fails + 1), 900); if (r) sp.setProperty(dk, today_() + '|' + (dayF + 1)); return out_({ ok: false, err: 'Name oder PIN falsch' }); }
      cc.remove(fk); if (dayF) sp.deleteProperty(dk);
      return out_({ ok: true, v: 2, token: r.o.token, name: r.o.name, email: r.o.email, start: dstr_(r.o.start), data: parseData_(r.o), push: pushInfo_(key) });
    }
    if (q.a === 'me') {
      const r = byToken(q.token);
      if (!r) return out_({ ok: false, err: 'auth' });
      return out_({ ok: true, v: 2, name: r.o.name, email: r.o.email, start: dstr_(r.o.start), data: parseData_(r.o), push: pushInfo_(r.o.nameKey) });
    }
    if (q.a === 'save') {
      const r = byToken(q.token);
      if (!r) return out_({ ok: false, err: 'auth' });
      // Nur Meilensteine, Spitzenreiter-Ansage und "nicht geschafft" dürfen vom Handy kommen.
      // Trainingstage und Challenge-Punkte setzt ausschließlich der Server (Aktion finish).
      const d = q.data || {}, cd = d.ch || {}, cur = parseData_(r.o), t = today_();
      if (Array.isArray(d.ms)) cur.ms = d.ms.slice(0, 60).map(x => String(x).slice(0, 10));
      if (typeof d.bx === 'number' && isFinite(d.bx)) cur.bx = Math.max(0, Math.min(30, Math.round(d.bx)));
      if (d.g === 'w' || d.g === 'm') cur.g = d.g; // Wertung: Frauen bekommen auf "Leicht" die vollen Punkte
      // 13.12.2026: Ansage/Pause nur löschen, wenn das Handy es ausdrücklich schickt (null) – ein alter Tab löscht sonst fremde Änderungen
      if (cd.msg && cd.msg.t) cur.ch.msg = { p: 0, t: String(cd.msg.t).slice(0, 140), ts: String(cd.msg.ts || new Date().toISOString()).slice(0, 30) };
      else if (cd.msg === null) delete cur.ch.msg;
      // Krank / Pause: Liste [Start, Ende] (Ende leer = läuft noch)
      const okD = v => /^\d{4}-\d\d-\d\d$/.test(String(v || ''));
      if (Array.isArray(cd.pz)) cur.ch.pz = cd.pz.filter(z => Array.isArray(z) && okD(z[0])).slice(-10).map(z => [String(z[0]), okD(z[1]) ? String(z[1]) : '']);
      else if (cd.pz === null) delete cur.ch.pz;
      Object.keys(cd).forEach(k => { const v = cd[k]; if (/^(d|w|wd|m|e):/.test(k) && v && v.failed && v.at === t) cur.ch[k] = { p: 0, n: String((cur.ch[k] || {}).n || v.n || '').slice(0, 40), at: t, failed: true }; });
      [weekKey_(t), weekKey_(addDays_(t, -1))].forEach(k => { const w = cur.ch['w:' + k], so = cur.ch['wd:' + addDays_(k, 6)]; if (w && !w.failed && w.p === 5 && so && so.failed) w.p = 4; }); // Sonntag zurückgegeben: wieder +4
      // Verzicht-Januar (20.12.2026): freiwillig, keine Punkte – {o:['s','a'], s:[Tage], a:[Tage]}, nur Januar-Tage bis heute
      if (cd.vz && typeof cd.vz === 'object') { const V = cd.vz, okJ = x => /^2027-01-\d\d$/.test(String(x || '')) && String(x) <= t;
        const o = (Array.isArray(V.o) ? V.o : []).filter(k => k === 's' || k === 'a').filter((k, i, x) => x.indexOf(k) === i), w = { o: o };
        ['s', 'a'].forEach(k => { w[k] = (Array.isArray(V[k]) ? V[k] : []).map(String).filter(okJ).filter((x, i, a) => a.indexOf(x) === i).sort().slice(0, 31); });
        cur.ch.vz = w; }
      else if (cd.vz === null) delete cur.ch.vz;
      // Rekorde & Fitness-Test (freiwillig, keine Punkte) – nur Zahlen übernehmen
      const n_ = x => Math.max(0, Math.min(99999, Math.round(+x || 0))), d_ = x => String(x || '').slice(0, 10);
      if (cd.rec && typeof cd.rec === 'object') { const o = {}; Object.keys(cd.rec).slice(0, 80).forEach(k => { const v = cd.rec[k]; if (!/^[a-z0-9]{1,12}$/i.test(k) || !v) return;
        o[k] = { b: n_(v.b), bd: d_(v.bd), f: n_(v.f), fd: d_(v.fd), n: n_(v.n), t: n_(v.t), h: (Array.isArray(v.h) ? v.h : []).slice(-8).map(x => [d_(x && x[0]), n_(x && x[1])]) }; });
        // nie Rekorde verlieren: was der Server hat und das Handy nicht (z. B. Handy-Speicher gelöscht), bleibt; Bestwert = Maximum
        const R = cur.ch.rec || {}; Object.keys(R).forEach(k => { if (!o[k]) o[k] = R[k]; else if ((+R[k].b || 0) > o[k].b) { o[k].b = +R[k].b; o[k].bd = R[k].bd; } }); cur.ch.rec = o; }
      if (cd.tst && typeof cd.tst === 'object') { const o = {}, mk = x => x === 't0' || x === 't1' || (/^20\d\d-(0[1-9]|1[0-2])$/.test(x) && x <= t.slice(0, 7)), P = Object.keys(Object.assign({}, cur.ch.tst, cd.tst)).filter(mk).sort().slice(-40); P.forEach(p => { const v = cd.tst[p]; if (!v) return; const w = { d: d_(v.d), k: v.k ? 1 : 0 }; ['pu', 'plank', 'wallsit', 'hollow'].forEach(e => { if (v[e] !== undefined) w[e] = n_(v[e]); }); o[p] = w; });
        // Tests nie löschen; ein vollständiger Starttest (t0) auf dem Server bleibt fest
        const T0 = cur.ch.tst || {}, full = x => x && ['pu', 'plank', 'wallsit', 'hollow'].every(e => x[e] !== undefined);
        P.forEach(p => { if (T0[p] && (!o[p] || (p === 't0' && full(T0[p])))) o[p] = T0[p]; }); cur.ch.tst = o; }
      // Ausdauer (Joggen/Rad/Schwimmen/Schritte/eigene) – selbst eingetragen, keine Punkte
      if (cd.aus && typeof cd.aus === 'object') { const A = cd.aus, k_ = x => String(x || '').replace(/[^a-z0-9]/gi, '').slice(0, 12), f_ = x => Math.max(0, Math.min(1e6, Math.round((+x || 0) * 1000) / 1000)), mo_ = x => /^\d{4}-\d\d$/.test(String(x || '')) ? String(x) : '';
        const m = {}; Object.keys(A.m || {}).filter(x => /^[a-z0-9]{1,12}\|\d{4}-\d\d$/i.test(x)).slice(-150).forEach(x => m[x] = f_(A.m[x]));
        const bb = {}; Object.keys(A.b || {}).slice(0, 20).forEach(x => { const v = A.b[x] || {}; if (k_(x)) bb[k_(x)] = { d: f_(v.d), dd: d_(v.dd), p: f_(v.p), pd: d_(v.pd), mo: f_(v.mo), mk: mo_(v.mk), n: n_(v.n) }; });
        cur.ch.aus = { o: (Array.isArray(A.o) ? A.o : []).slice(0, 10).map(o => [k_(o && o[0]), String((o && o[1]) || '').slice(0, 20), String((o && o[2]) || '').slice(0, 4), o && o[3] === 'n' ? 'n' : 'km']),
          l: (Array.isArray(A.l) ? A.l : []).slice(-150).map(e => [k_(e && e[0]), d_(e && e[1]), k_(e && e[2]), f_(e && e[3]), n_(e && e[4])]), m: m, b: bb }; }
      // Tageszähler (Wiederholungen pro Tag, keine Punkte): {übung:{datum:anzahl}}
      if (cd.zl && typeof cd.zl === 'object') { const z = {}; Object.keys(cd.zl).slice(0, 60).forEach(k => { const e = cd.zl[k]; if (!/^[a-z0-9]{1,12}$/i.test(k) || !e || typeof e !== 'object') return;
        const o = {}; Object.keys(e).filter(x => okD(x)).sort().slice(-120).forEach(x => { const v = Math.max(0, Math.min(5000, Math.round(+e[x] || 0))); if (v) o[x] = v; }); z[k] = o; });
        const Z = cur.ch.zl || {}; ['rta', 'rtb'].forEach(k => { if (Z[k] && z[k]) z[k] = Object.assign({}, Z[k], z[k]); }); Object.keys(Z).forEach(k => { if (!z[k] && Z[k] && Object.keys(Z[k]).length) z[k] = Z[k]; }); cur.ch.zl = z; }
      // Meine Werte (Gewicht, Bauch …): nur für den Nutzer selbst, wird in 'list' nie an andere geschickt
      if (d.pv && typeof d.pv === 'object') { const P = d.pv, nm = v => { v = +v; return isFinite(v) && v > 0 && v < 1000 ? Math.round(v * 10) / 10 : null; }, o = {};
        if (P.sex === 'm' || P.sex === 'w' || P.sex === 'd') o.sex = P.sex; ['h', 'w0', 'wz', 'b0', 'p0'].forEach(k => { const v = nm(P[k]); if (v != null) o[k] = v; });
        if (/^\d{4}-\d{2}-\d{2}$/.test(String(P.d0 || ''))) o.d0 = P.d0;
        o.log = (Array.isArray(P.log) ? P.log : []).filter(e => e && /^\d{4}-\d{2}-\d{2}$/.test(String(e.d || ''))).slice(-200).map(e => { const x = { d: e.d }; ['w', 'b', 'p'].forEach(k => { const v = nm(e[k]); if (v != null) x[k] = v; }); return x; });
        cur.pv = o; }
      const clean = JSON.stringify(Object.assign({ days: cur.days, ms: cur.ms, ch: cur.ch, bx: cur.bx || 0 }, cur.g ? { g: cur.g } : {}, cur.mp === 0 || cur.mp === 1 ? { mp: cur.mp } : {}, cur.pv ? { pv: cur.pv } : {}));
      if (clean.length > 45000) return out_({ ok: false, err: 'zu groß' });
      sh.getRange(r.row, HEAD.indexOf('data') + 1).setValue(clean);
      sh.getRange(r.row, HEAD.indexOf('updated') + 1).setValue(new Date());
      return out_({ ok: true });
    }
    if (q.a === 'begin') {
      const r = byToken(q.token);
      if (!r) return out_({ ok: false, err: 'auth' });
      const w = String(q.w || '');
      if (!MIN_SEC[w]) return out_({ ok: false, err: 'Workout unbekannt' });
      const sid = Utilities.getUuid();
      CacheService.getScriptCache().put('s_' + sid, JSON.stringify({ u: r.o.nameKey, w: w, t: Date.now(), c: String(q.c || '').slice(0, 20), n: String(q.n || '').slice(0, 40) }), 21600);
      return out_({ ok: true, sid: sid });
    }
    if (q.a === 'finish') {
      const r = byToken(q.token);
      if (!r) return out_({ ok: false, err: 'auth' });
      const cache = CacheService.getScriptCache(), raw = cache.get('s_' + q.sid);
      if (!raw && cache.get('f_' + q.sid)) return out_({ ok: true, kind: cache.get('f_' + q.sid), data: parseData_(r.o) }); // schon gezählt, nur die Antwort ging verloren
      if (!raw) { stat_('fin', r.o.name + ' abgelaufen ' + String(q.sid || '-').slice(0, 4)); return out_({ ok: false, err: 'abgelaufen' }); }
      const s = JSON.parse(raw);
      if (s.u !== r.o.nameKey) return out_({ ok: false, err: 'auth' });
      const need = s.w === 'J' && s.c === 'kb' ? 900 : MIN_SEC[s.w];
      if ((Date.now() - s.t) / 1000 < need) { stat_('fin', r.o.name + ' zu schnell ' + s.w + ' ' + Math.round((Date.now() - s.t) / 1000) + 's'); return out_({ ok: false, err: 'zu schnell' }); }
      // Es zählt der Tag, an dem gestartet wurde (Start 23:55, fertig 0:10 → zählt für gestern), wenn innerhalb von 3 Std. fertig
      const tS = Utilities.formatDate(new Date(s.t), 'Europe/Berlin', 'yyyy-MM-dd'), tF = tS; // immer der Starttag, auch wenn die Meldung erst Stunden später ankommt
      const d = parseData_(r.o), isJ = s.w === 'J' || s.w === 'F', kind = (isJ ? janFinish_ : finish_)(d, dstr_(r.o.start), s, tF, !!q.easy);
      // Extra-Sekunden (Plus-Zeit) – entscheiden bei Punktgleichheit; nur wenn das Workout auch entsprechend länger gedauert hat
      const xs = q.easy ? 0 : Math.max(0, Math.min(900, Math.round(+q.xs || 0)));
      if (xs && s.w !== 'C' && !isJ && (Date.now() - s.t) / 1000 >= (MIN_SEC[s.w] || 0) + xs * 0.8) { const tx = tF; d.ch.xs = d.ch.xs || {}; d.ch.xs[tx] = Math.min(5000, (+d.ch.xs[tx] || 0) + xs); }
      sh.getRange(r.row, HEAD.indexOf('data') + 1).setValue(JSON.stringify(d));
      sh.getRange(r.row, HEAD.indexOf('updated') + 1).setValue(new Date());
      SpreadsheetApp.flush(); cache.remove('s_' + q.sid); cache.put('f_' + q.sid, String(kind), 21600); // erst nach dem Schreiben erledigt
      try { if ((isJ ? /^(today|nach)$/.test(kind) : d.days[today_()] && d.days[today_()].done) && cache.get('pt_' + q.token)) cache.put('pt_' + q.token, JSON.stringify({ t: '✅ Workout erledigt', b: 'Für heute bist du durch. Stark!' }), 21600); } catch (x) {}
      return out_({ ok: true, kind: kind, data: d });
    }
    if (q.a === 'email') {
      const r = byToken(q.token);
      if (!r) return out_({ ok: false, err: 'auth' });
      const email = String(q.email || '').trim().slice(0, 100);
      if (!validEmail_(email)) return out_({ ok: false, err: 'E-Mail ungültig' });
      sh.getRange(r.row, HEAD.indexOf('email') + 1).setValue(safe_(email));
      // Mails pro Tag: 0 = keine, 1 = nur 18 Uhr (falls offen), 2 = 7 + 18 Uhr (Standard)
      const mp = Number(q.mp);
      if (mp === 0 || mp === 1 || mp === 2) {
        const d = parseData_(r.o); if (mp === 2) delete d.mp; else d.mp = mp;
        sh.getRange(r.row, HEAD.indexOf('data') + 1).setValue(JSON.stringify(d));
      }
      return out_({ ok: true, email, mp: (mp === 0 || mp === 1) ? mp : 2 });
    }
    if (q.a === 'list') {
      // 23.12.2026: Ranking nur noch für Angemeldete
      const meL = byToken(q.token);
      if (!meL) return out_({ ok: false, err: 'auth' });
      CacheService.getScriptCache().put('tk_' + q.token, JSON.stringify({ k: meL.o.nameKey, n: meL.o.name }), 21600);
      const SP = PropertiesService.getScriptProperties().getProperties();
      const lo = ({ ok: true, users: rows.map(r => {
        let d = {}; try { d = JSON.parse(r.o.data || '{}'); } catch (e) {}
        return { name: r.o.name, start: dstr_(r.o.start), days: d.days || {}, ch: d.ch || {}, bx: +d.bx || 0, g: d.g || '', out: jRaus_(r.o, SP) ? 1 : undefined };
      }), rx: rxList_(rows), du: duelList_() }), js = JSON.stringify(lo);
      if (js.length < 95000) try { CacheService.getScriptCache().put('lst', js, 20); } catch (x) {}
      return ContentService.createTextOutput(js).setMimeType(ContentService.MimeType.JSON);
    }
    if (q.a === 'react') {
      const r = byToken(q.token);
      if (!r) return out_({ ok: false, err: 'auth' });
      return out_(react_(r.o, rows, q));
    }
    if (q.a === 'duel') {
      const r = byToken(q.token);
      if (!r) return out_({ ok: false, err: 'auth' });
      return out_(duel_(r, rows, sh, q));
    }
    if (q.a === 'chat') {
      const r = byToken(q.token);
      if (!r) return out_({ ok: false, err: 'auth' });
      return out_(chat_(r, rows, q));
    }
    if (q.a === 'push') {
      const r = byToken(q.token);
      if (!r) return out_({ ok: false, err: 'auth' });
      return out_(push_(r.o, q));
    }
    if (q.a === 'feedback') {
      const r = byToken(q.token);
      if (!r) return out_({ ok: false, err: 'auth' });
      return out_(feedback_(r.o, q));
    }
    return out_({ ok: false, err: 'unbekannte Aktion' });
  } catch (err) {
    return out_({ ok: false, err: String(err) });
  } finally {
    if (!/^(list|me|ping|cheer|push)$/.test(q0.a || '') && !(q0.a === 'chat' && q0.do === 'sync')) try { CacheService.getScriptCache().remove('lst'); } catch (x) {}
    try { if (!/^(list|me|ping|cheer|begin)$/.test(q0.a || '')) SpreadsheetApp.flush(); } catch (x) {} // sonst liest die nächste Anfrage einen alten Stand
    lock.releaseLock();
  }
}

function addDays_(k, n) {
  const d = new Date(k + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
function dow_(k) { return new Date(k + 'T12:00:00Z').getUTCDay(); }

// gleiche Punkte-Logik wie in der App
function xsSum_(ch, start) { const x = (ch && ch.xs) || {}, a = start && start > CH_START ? start : CH_START; return Object.keys(x).filter(k => k >= a && k <= CH_END).reduce((s, k) => s + (+x[k] || 0), 0); }
function compute_(o, tt) {
  const t = tt > CH_END ? CH_END : tt;
  let data = {}; try { data = JSON.parse(o.data || '{}'); } catch (e) {}
  const days = data.days || {}, ch = data.ch || {};
  let start = o.start || '2026-11-23';
  if (tt >= CH_START && start < CH_START) start = CH_START;
  let pts = 0, streak = 0, total = 0, weekRun = 0, owed = false, cbWk = '';
  for (let k = start; k <= t; k = addDays_(k, 1)) {
    const d = days[k], rest = dow_(k) === 0, past = k < t || tt > CH_END;
    let st = 'open';
    if (d && d.done) { total++; const ez = d.e && data.g !== 'w' ? 1 : 0; pts += rest ? 1 : (d.at === k) ? (3 - ez) * (xmas_(k) ? 2 : 1) : 1 - ez; st = 'done'; if (!rest) { streak++; weekRun++; if (owed && streak >= 3) { owed = false; const wk = weekKey_(k); if (wk !== cbWk) { cbWk = wk; pts += 3; } } } }
    else if (rest) st = 'rest';
    else if (past) { pts -= 3; streak = 0; weekRun = 0; st = 'miss'; owed = true; }
    if (dow_(k) === 6) { if (weekRun >= 6 && st !== 'open') pts += 3; weekRun = 0; }
  }
  Object.keys(ch).forEach(x => { const c = ch[x]; if (c && (c.at || '') >= start && (c.at || '') <= CH_END) pts += (c.p || 0) * (x.slice(0, 2) === 'd:' && xmas_(c.at) ? 2 : 1); });
  return { pts, streak, total, bx: +data.bx || 0, xs: xsSum_(ch, start), mp: (data.mp === 0 || data.mp === 1) ? data.mp : 2, done: !!(days[tt] && days[tt].done), days, ch, cbOn: owed, cbN: Math.min(streak, 3) };
}

// ---------- Aktive Gruppe (ab 1.12.) – gleiche Regeln wie in der App ----------
// dabei = ab 1.12. mind. 1 Workout · >7 Tage ohne Training: zählt nicht bei "Wer fehlt"/Gruppenpunkt · >14 Tage: raus (außer Krank/Pause)
function actKeys_(days) { return Object.keys(days || {}).filter(k => k >= CH_START && days[k] && days[k].done).sort(); }
function lastAct_(days, k) { let l = ''; actKeys_(days).forEach(x => { if (x <= k) l = x; }); return l; }
function dd_(a, b) { return Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / 864e5); }
function paused_(days, ch, k) {
  const z = ch && ch.pz; if (!Array.isArray(z)) return false; const a = actKeys_(days).concat(jAct_(ch));
  return z.some(r => Array.isArray(r) && r[0] && r[0] <= k && (!r[1] || k <= r[1]) && !a.some(d => d > r[0] && d <= k));
}
// Rausgeworfen (ch.kk = Datum): raus aus Ranking, Gruppe und Mails – mit dem nächsten Workout danach wieder dabei
function kicked_(days, ch, k) { const z = ch && ch.kk; return !!z && z <= k && !actKeys_(days).some(d => d > z && d <= k); }
function grp_(days, ch, t) {
  if (t > CH_END) t = CH_END; // nach der Challenge bleibt der Endstand stehen
  if (t < CH_START) return { inn: true, idle: 0, pz: false, cnt: true };
  const l = lastAct_(days, t); if (!l) return { inn: false, idle: -1, pz: false, cnt: false, never: true };
  if (kicked_(days, ch, t)) return { inn: false, idle: dd_(l, t), pz: false, cnt: false, kick: true };
  const idle = dd_(l, t), pz = paused_(days, ch, t);
  return { inn: pz || idle <= 14, idle: idle, pz: pz, cnt: !pz && idle <= 7 };
}
function groupPts_(rank, t) {
  if (t >= J_START) return jGroupPts_(rank, t);
  if (t < CH_START) return 0; let n = 0; const end = t > CH_END ? CH_END : t;
  for (let k = CH_START; k <= end; k = addDays_(k, 1)) {
    if (dow_(k) === 0) continue;
    const m = rank.filter(r => { const l = lastAct_(r.days, k); return l && dd_(l, k) <= 7 && !paused_(r.days, r.ch, k) && !kicked_(r.days, r.ch, k); });
    if (m.length >= 2 && m.every(r => r.days[k] && r.days[k].done && r.days[k].at === k)) n++;
  }
  return n;
}
function ranking_(rows, t) {
  return rows.filter(r => r.o.name).map(r => { const c = season_(r.o, t); return Object.assign({ row: r }, c, { name: r.o.name, G: t >= J_START ? jGrp_(c.days, c.ch, t) : grp_(c.days, c.ch, t) }); })
    .sort((a, b) => b.pts - a.pts || (t >= J_START ? b.pu - a.pu : 0) || b.xs - a.xs || b.streak - a.streak);
}
// Zusatzzeilen für alle Mails: Platz, Wer fehlt, Comeback, Warnung
function list_(a, max) { return a.slice(0, max).join(', ') + (a.length > max ? ' +' + (a.length - max) : ''); }
function placeTxt_(me, act) {
  const i = act.indexOf(me);
  if (i < 0) return me.G.never ? 'Du bist noch nicht im Ranking – mach dein erstes Workout, dann bist du dabei.\n' : 'Du bist gerade nicht im Ranking (' + me.G.idle + ' Tage ohne Training). Mit dem nächsten Workout bist du sofort wieder drin.\n';
  // 13.12.2026: bei gleichen Punkten entscheiden die Extra-Sekunden (wie in der App)
  const ah = (y, x) => y.pts > x.pts || (y.pts === x.pts && y.pu === undefined && (y.xs || 0) > (x.xs || 0));
  const pl = 1 + act.filter(x => ah(x, me)).length, up = act.filter(x => x.pts > me.pts).sort((a, b) => a.pts - b.pts)[0];
  return 'Du: Platz ' + pl + ' von ' + act.length + ' mit ' + me.pts + ' Punkten' + (me.streak >= 3 ? ', Serie 🔥 ' + me.streak : '') + '.\n' +
    (up ? 'Bis Platz ' + (1 + act.filter(x => x.pts > up.pts).length) + ' fehlen dir ' + (up.pts - me.pts + 1) + ' Punkte.\n' : '');
}
function whoTxt_(me, rank, t) {
  if (dow_(t) === 0) return '';
  const cnt = rank.filter(r => r.G.cnt); if (cnt.length < 2) return '';
  const done = cnt.filter(r => r.done), miss = cnt.filter(r => !r.done && r !== me).map(r => r.name);
  return '👥 Heute durch: ' + done.length + ' von ' + cnt.length + (miss.length ? ' – es fehlen: ' + list_(miss, 6) : '') + '\n';
}
function extraTxt_(me, t) {
  let s = '';
  if (me.cbOn && t >= (me.row.o.start || '')) s += '🔁 Comeback-Mission: ' + me.cbN + ' von 3 – noch ' + (3 - me.cbN) + ' Workout' + (3 - me.cbN === 1 ? '' : 's') + ' in Folge, dann gibt\'s +3 zurück.\n';
  if (t >= CH_START && me.G.inn && !me.G.pz && me.G.idle > 7) s += '⚠️ ' + me.G.idle + ' Tage ohne Training! Noch ' + (15 - me.G.idle) + ' Tag' + (15 - me.G.idle === 1 ? '' : 'e') + ', dann fliegst du aus Ranking und Gruppe. Krank? In der App unter „Mehr“ → „Krank / Pause“ drücken.\n';
  return s;
}

// Ab 2.12.: Wer seit dem 1.12. kein einziges Workout gemacht hat, ist nicht dabei und bekommt keine Mails mehr (am 1.12. noch alle).
function outM_(me, t) { return !!me.G.kick || (t > CH_START && !!me.G.never && (me.row.o.start || '') < CH_START); } // neu ab 1.12. Angemeldete bekommen weiter Mails
// Dezember-Feedback (28.–31.12.): wer schon abgeschickt hat (Blatt "Feedback", Art = Feedback Dezember / Januar)
function jsvDoneNames_() {
  const n = {};
  try { const fs = sheet_().getParent().getSheetByName('Feedback'); if (fs) fs.getDataRange().getValues().slice(1).forEach(r => { if (r[3] === FB_KIND.januar) n[String(r[1])] = 1; }); } catch (e) { Logger.log('Feedback-Liste: ' + e); }
  return n;
}
const JSV_PUSH_FROM = '2026-12-28', JSV_PUSH_TO = '2026-12-31';
function dailyReminder() {
  try { duelSettleDaily(); } catch (e) {}
  const t = today_();
  const dow = dow_(t);
  if (t >= addDays_(J_START, 6) && t <= J_END && dow === 0) { jDuellTipp_(t); return; }
  if (t >= J_START && t <= J_END && dow !== 0) return jRemind_(t, true);
  if (dow === 0 || t > CH_END) return; // Sonntag Ruhetag / Challenge vorbei
  const y = addDays_(t, -1);
  const { rows } = rows_();
  const rank = ranking_(rows, t), act = rank.filter(r => r.G.inn);
  const PM = pushModes_();
  const jsvT = t >= JSV_PUSH_FROM && t <= JSV_PUSH_TO, jsvD = jsvT ? jsvDoneNames_() : {};
  const jsvLine = t === JSV_PUSH_TO ? '\n📝 Letzter Tag fürs Dezember-Feedback – 3 Minuten in der App!' : '\n📝 Dezember-Feedback noch offen – bitte bis 31.12. (3 Min.)';
  rank.forEach(me => {
    const o = me.row.o;
    const pu = PM[o.nameKey], fbOpen = jsvT && !jsvD[o.name];
    if (pu && fbOpen && me.done && !outM_(me, t)) { pushTo_(o, '💪 Danke fürs Training, ' + o.name + '!', 'Jetzt noch 3 Minuten fürs Dezember-Feedback? Bitte bis 31.12. – das entscheidet, wie der Januar wird.'); return; }
    if (((!o.email || me.mp < 1) && !pu) || !o.start || t < o.start || me.done || me.G.pz || outM_(me, t)) return;
    const missedY = dow_(y) !== 0 && y >= o.start && !(me.days[y] && me.days[y].done) && !(t >= CH_START && y < CH_START);
    if (pu) {
      const cnt = rank.filter(r => r.G.cnt), dn = cnt.filter(r => r.done).length;
      const ok = pushTo_(o, '😢 ' + o.name + ', dein Workout ist noch offen!', planName_(t) + ' – sonst morgen −3.' + (missedY ? ' Gestern verpasst: heute 2× = 4 Punkte zurück.' : '') + (fbOpen ? jsvLine : '') + (cnt.length > 1 ? '\nHeute schon durch: ' + dn + ' von ' + cnt.length + '.' : ''));
      if (ok || !o.email || me.mp < 1) return; // Push hat nicht geklappt: Mail als Ersatz
    }
    let body = 'Hey ' + o.name + ',\n\n' +
      'dein ' + planName_(t) + ' ist noch offen' + (t < CH_START ? ' (Testphase).' : ' – sonst morgen −3.') + ' 😢\n';
    if (missedY) body += '↺ Gestern verpasst: heute 2× trainieren = 4 Punkte zurück.\n';
    body += extraTxt_(me, t) + whoTxt_(me, rank, t) + placeTxt_(me, act);
    body += '\n👉 ' + APP_LINK + '\n\nZieh durch! 💪';
    MailApp.sendEmail({ to: o.email, subject: '😢 ' + o.name + ', vergiss nicht dein Workout!', body: body, name: 'Workout-Coach' });
  });
  archiveCopies_();
}

function weeklySummary() {
  const t = today_();
  if (t >= J_START && t <= J_END) return jWeekly_(t);
  if (t > addDays_(CH_END, 1)) return;
  const { rows } = rows_();
  const rank = ranking_(rows, t), act = rank.filter(r => r.G.inn);
  const medal = ['🥇', '🥈', '🥉'];
  const mon = addDays_(t, -6), gp = groupPts_(rank, t);
  let table = '';
  act.forEach((r, j) => { table += (medal[j] || (j + 1) + '.') + ' ' + r.name + ' – ' + r.pts + ' Punkte (' + (r.streak >= 3 ? '🔥 ' + r.streak + ', ' : '') + r.total + (r.total === 1 ? ' Workout' : ' Workouts') + (r.G.pz ? ', ⏸ Pause' : '') + ')\n'; });
  rank.forEach(me => {
    const o = me.row.o;
    if (!o.email || me.mp === 0 || outM_(me, t)) return;
    let week = 0; for (let k = mon; k <= t; k = addDays_(k, 1)) if (me.days[k] && me.days[k].done) week++;
    const i = act.indexOf(me);
    let miss = '', used = false;
    for (let k = mon; k < t; k = addDays_(k, 1)) { if (k >= (o.start || '') && k >= CH_START && !(me.days[k] && me.days[k].done) && !miss) miss = k; }
    Object.keys(me.days || {}).forEach(k => { if (k !== t && me.days[k] && me.days[k].done && me.days[k].at === t) used = true; });
    let body = 'Hey ' + o.name + ',\n\ndiese Woche: ' + week + ' Workouts 💪\n' + placeTxt_(me, act) +
      (i === 0 ? 'Du führst! 🏆\n' : '') + extraTxt_(me, t) +
      (dow_(t) === 0 && miss && !used ? '↺ Heute ist Nachhol-Tag: 1 verpasster Tag lässt sich noch zurückholen (aus −3 wird +1).\n' : '') +
      (t >= CH_START ? '🏅 Gruppenpunkte: ' + gp + '\n' : '') +
      (table ? '\n🏆 Ranking\n' + table : '') + '\n👉 ' + APP_LINK + '\n\nZieh durch! 💪';
    MailApp.sendEmail({ to: o.email, subject: '🏆 Workout-Challenge: deine Wochenübersicht', body: body, name: 'Workout-Coach' });
  });
  archiveCopies_();
}

function morningReminder() {
  const t = today_();
  const dow = dow_(t);
  if (t >= J_START && t <= J_END && dow !== 0) return jRemind_(t, false);
  if (dow === 0 || t > CH_END) return;
  const { rows } = rows_();
  const rank = ranking_(rows, t), act = rank.filter(r => r.G.inn);
  const PM = pushModes_();
  rank.forEach(me => {
    const o = me.row.o;
    const pu = PM[o.nameKey];
    if (((!o.email || me.mp < 2) && !pu) || !o.start || t < o.start || me.G.pz || outM_(me, t)) return;
    if (pu) {
      if (pu < 2) return; // nur der 18-Uhr-Push gewünscht
      if (pushTo_(o, '☀️ Guten Morgen ' + o.name + '!', 'Heute: ' + planName_(t) + ' (max. 15 Min.).\n' + placeTxt_(me, act).trim()) || !o.email || me.mp < 2) return;
    }
    const body = 'Guten Morgen ' + o.name + '! ☀️\n\nHeute: ' + planName_(t) + ' (max. 15 Min.).\n' +
      placeTxt_(me, act) + extraTxt_(me, t) + '\n👉 ' + APP_LINK + '\n\nZieh durch! 💪';
    MailApp.sendEmail({ to: o.email, subject: '☀️ Denk an dein Workout heute, ' + o.name + '!', body: body, name: 'Workout-Coach' });
  });
  archiveCopies_();
}

// Kopien der Mails an andere landen (weil über Max' Gmail verschickt) in seinem Postfach (Gesendet) – die kommen in den Papierkorb (30 Tage wiederherstellbar).
const OWNER = 'm.spitthoff@googlemail.com'; // Max – Absender aller Mails
function normMail_(s) {
  const m = String(s || '').match(/<([^>]+)>/); let a = (m ? m[1] : String(s || '')).trim().toLowerCase();
  const p = a.split('@'); if (p.length !== 2) return a;
  let dom = p[1] === 'googlemail.com' ? 'gmail.com' : p[1], loc = p[0];
  if (dom === 'gmail.com') loc = loc.split('+')[0].replace(/\./g, '');
  return loc + '@' + dom;
}
function archiveCopies_(tage) {
  try {
    if (!tage) { Utilities.sleep(30000); planAufraeumen_(); } // 26.11.2026: länger warten + 2. Durchgang
    const me = normMail_(OWNER);
    GmailApp.search('in:sent subject:(Workout OR CYF) newer_than:' + (tage || 2) + 'd -in:trash', 0, 200).forEach(t => {
      const forOthers = t.getMessages().every(m => String(m.getTo()).split(',').every(x => normMail_(x) !== me));
      if (forOthers) t.moveToTrash();
    });
  } catch (e) { Logger.log('Archivieren fehlgeschlagen: ' + e); }
}

// 2. Aufräum-Durchgang 15 Min. nach jeder Mailrunde (fängt Kopien ab, die Gmail beim 1. Mal noch nicht gefunden hat)
function planAufraeumen_() {
  try {
    ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'aufraeumenNach').forEach(t => ScriptApp.deleteTrigger(t));
    ScriptApp.newTrigger('aufraeumenNach').timeBased().after(15 * 60 * 1000).create();
  } catch (e) { Logger.log('Aufräum-Trigger fehlgeschlagen: ' + e); }
}
function aufraeumenNach() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'aufraeumenNach').forEach(t => ScriptApp.deleteTrigger(t));
  archiveCopies_(1);
}

// ---------- Online-Status & Anfeuern (nur im Cache, nichts wird dauerhaft gespeichert) ----------
function live_(me, q) {
  const c = CacheService.getScriptCache(), now = Date.now();
  if (q.a === 'ping') {
    // 12.12.2026: beim Training auch Art, Übung und Restzeit (nur im Cache, 2 Min.)
    const dd = (q.st === 'run' && q.d && typeof q.d === 'object') ? { w: String(q.d.w || '').slice(0, 40), x: String(q.d.x || '').slice(0, 40), r: Math.max(0, Math.min(7200, Math.round(+q.d.r || 0))), p: q.d.p ? 1 : 0 } : null;
    c.put('on_' + me.k, JSON.stringify({ s: q.st === 'run' ? 'run' : 'app', t: now, n: me.n, d: dd }), 120);
    const td = today_(); if (c.get('sd_' + me.k) !== td) { c.put('sd_' + me.k, td, 21600); try { PropertiesService.getScriptProperties().setProperty('seen_' + me.k, td + ' ' + Utilities.formatDate(new Date(), 'Europe/Berlin', 'HH:mm')); } catch (e) {} }
    let ch = []; const raw = c.get('ch_' + me.k);
    if (raw) { try { ch = JSON.parse(raw); } catch (e) {} c.remove('ch_' + me.k); }
    let keys = []; try { keys = JSON.parse(c.get('allk') || '[]'); } catch (e) {}
    const got = keys.length ? c.getAll(keys.map(k => 'on_' + k)) : {}, on = {}, od = {};
    Object.keys(got).forEach(k => { try { const o = JSON.parse(got[k]); if (now - o.t < 75000) { on[o.n] = o.s; if (o.s === 'run' && o.d) od[o.n] = Object.assign({ a: now - o.t }, o.d); } } catch (e) {} });
    return { ok: true, ch: ch, on: on, od: od, cv: c.get('cv') || '0' };
  }
  const to = String(q.to || '').trim().toLowerCase();
  if (to === me.k) return { ok: false, err: 'Selbst anfeuern zählt nicht 😉' };
  let o = null; try { o = JSON.parse(c.get('on_' + to) || 'null'); } catch (e) {}
  if (!o || o.s !== 'run' || now - o.t > 75000) return { ok: false, err: 'Trainiert gerade nicht mehr' };
  const lk = 'cl_' + me.k + '_' + to; if (c.get(lk)) return { ok: false, err: 'Schon angefeuert – alle 2 Minuten möglich' };
  c.put(lk, '1', 120);
  let ch = []; try { ch = JSON.parse(c.get('ch_' + to) || '[]'); } catch (e) {}
  ch.push({ von: me.n, t: now }); c.put('ch_' + to, JSON.stringify(ch.slice(-20)), 3600);
  return { ok: true };
}

// ---------- Duelle (Blatt "Duelle") ----------
// Wer herausfordert, legt vor. Der Gegner hat 24 Std. zum Kontern. Höherer Wert gewinnt, gleicher Wert = unentschieden.
// Sind beide punktgleich, geht es um +1 Extrapunkt (je Spieler 1× pro Woche). Ablehnen geht; beim Punkt-Duell kann man stattdessen einen Münzwurf vorschlagen, dem der Herausforderer zustimmen muss.
const DU_H = ['id', 'zeit', 'von', 'vonName', 'an', 'anName', 'ex', 'exName', 'art', 'v1', 'v2', 'status', 'sieger', 'extra', 'woche', 'fertig', 'sspAn', 'sspVon', 'runde'];
const SSP_ = { s: 'Schere', t: 'Stein', p: 'Papier' }, SSP_WIN_ = { s: 'p', t: 's', p: 't' };
function duSheet_() {
  const ss = sheet_().getParent(); let s = ss.getSheetByName('Duelle');
  if (!s) { s = ss.insertSheet('Duelle'); s.appendRow(DU_H); s.setFrozenRows(1); }
  else if (s.getLastColumn() < DU_H.length) s.getRange(1, 1, 1, DU_H.length).setValues([DU_H]);
  return s;
}
function duRows_(s) {
  const now = Date.now();
  return s.getDataRange().getValues().slice(1).map((r, i) => {
    const o = { row: i + 2 }; DU_H.forEach((h, j) => o[h] = r[j]); o.st0 = o.status;
    o.ms = o.zeit instanceof Date ? o.zeit.getTime() : (Date.parse(o.zeit) || 0);
    if (o.status === 'open' && now - o.ms > 864e5) o.status = 'expired';
    // Neuer Ablauf (1.12.2026): Anfrage 'req' (24 Std. zum Annehmen), dann 'go' – beide machen die Übung blind, 24 Std. ab Annahme
    if (o.status === 'req' && now - o.ms > 864e5) o.status = 'expired';
    if (o.status === 'go') { const acc = o.fertig instanceof Date ? o.fertig.getTime() : (Date.parse(o.fertig) || o.ms);
      if (now - acc > 864e5) { const a = o.v1 !== '', b = o.v2 !== ''; if (!a && !b) o.status = 'expired'; else if (a !== b) { o.status = 'done'; o.sieger = a ? o.vonName : o.anName; o.noshow = 1; } } }
    if (o.status === 'coin' && now - o.ms > 2 * 864e5) o.status = 'declined';
    if (o.status === 'ssp' && now - o.ms > 3 * 864e5) o.status = 'declined';
    return o;
  });
}
function duSet_(s, o, vals) { Object.keys(vals).forEach(k => s.getRange(o.row, DU_H.indexOf(k) + 1).setValue(vals[k])); }
// 1.1.2027 (Max): Punkte-Duell im Januar – jeder setzt 1 Punkt, der Sieger bekommt beide (+1/−1, Gesamtpunkte bleiben gleich).
// Übung zufällig aus den Klassik-Workouts (ohne Geräte), gezogen erst beim Annehmen. extra = 2 heißt Einsatz-Duell. Stechen bis 2 Tage nach Ende.
const J_DU = { plank: ['Plank', 'h'], push: ['Liegestütz unten halten', 'h'], wallsit: ['Wandsitzen', 'h'], hollow: ['Hollow Body', 'h'], side: ['Seitstütz', 'h'], bridge1: ['Einbeinige Bridge', 'h'], squat: ['Kniebeuge halten', 'h'], split: ['Ausfallschritt halten', 'h'], yhold: ['Y-Halten', 'h'], table: ['Reverse Plank', 'h'], pike: ['Pike halten', 'h'], boat: ['V-Sitz (Boot)', 'h'], superman: ['Superman', 'h'],
  pu: ['Liegestütze', 'r'], sq: ['Kniebeugen', 'r'], lunge: ['Ausfallschritte', 'r'], situp: ['Sit-ups', 'r'], vup: ['Klappmesser (V-Ups)', 'r'], rdl1: ['Einbeiniges Kreuzheben', 'r'], supr: ['Superman-Heben', 'r'], mc: ['Bergsteiger', 'r'], taps: ['Schulter-Tippen', 'r'], burpee: ['Burpees', 'r'], sqj: ['Strecksprung-Kniebeugen', 'r'] };
const jZiehe_ = () => { const K = Object.keys(J_DU); return K[Math.floor(Math.random() * K.length)]; };
const jDuOk_ = t => t >= J_START && t <= addDays_(J_END, 2);
function jPush_(rows, key, tit, txt) { try { const r = rows.find(x => x.o.nameKey === key); if (r && pushModes_()[key]) pushTo_(r.o, tit, txt); } catch (e) { Logger.log('jPush ' + e); } }
// Punkte nach einem Duell: Dezember-Regel +1, Einsatz-Duell +1/−1
function duWin_(sh, rows, d, w, t, txt) {
  if (+d.extra !== 2) return duPoint_(sh, rows, w, d.id, t > CH_END ? CH_END : t, 'Duell-Extrapunkt (' + d.exName + txt + ')');
  const at = t > J_END ? J_END : t, l = w === d.von ? d.an : d.von, wn = w === d.von ? d.vonName : d.anName, ln = w === d.von ? d.anName : d.vonName;
  duPoint_(sh, rows, w, d.id, at, 'gegen ' + ln + ' gewonnen', 1); duPoint_(sh, rows, l, d.id, at, 'gegen ' + wn + ' verloren', -1);
}
// Sonntags 18 Uhr ab 10.1.: Punktgleiche Paare bekommen ein Duell vorgeschlagen (je Person höchstens eins)
function jDuellTipp_(t) {
  const { rows } = rows_(), D = duRows_(duSheet_()), wk = 'w' + weekKey_(t), busy = {};
  D.forEach(x => { if (+x.extra && !/^(expired|declined)$/.test(x.status) && (x.woche === wk || /^(req|go)$/.test(x.status))) busy[x.von] = busy[x.an] = 1; });
  const L = ranking_(rows, t).filter(r => r.G.inn && !r.G.pz && r.pts > 0 && !busy[r.row.o.nameKey]), out = [];
  for (let i = 0; i + 1 < L.length; i++) if (L[i].pts === L[i + 1].pts) {
    const a = L[i], b = L[i + 1], pl = 1 + L.filter(x => x.pts > a.pts).length; i++; out.push([a.name, b.name]);
    [[a, b], [b, a]].forEach(z => jPush_(rows, z[0].row.o.nameKey, '⚔️ Jetzt ' + z[1].name + ' überholen!', 'Ihr habt beide ' + z[0].pts + ' Punkte. Fordere ' + z[1].name + ' zum ' + (t >= J_END ? 'Stechen, Ablehnen geht nicht mehr' : 'Duell') + ': Jeder setzt 1 Punkt, der Sieger bekommt beide. Ranking → ⚔️'));
  }
  return out;
}
function duPoint_(sh, rows, key, id, t, n, p) {
  const r = rows.find(x => x.o.nameKey === key); if (!r) return;
  const d = parseData_(r.o); d.ch['du:' + id] = { p: p || 1, at: t, n: String(n).slice(0, 40) };
  sh.getRange(r.row, HEAD.indexOf('data') + 1).setValue(JSON.stringify(d));
  sh.getRange(r.row, HEAD.indexOf('updated') + 1).setValue(new Date());
}
// 13.12.2026: „Gegner nicht angetreten“ fest speichern und den Extrapunkt vergeben (lief vorher nur in der Anzeige)
function duSettle_(s, D, sh, rows) {
  const t0 = today_(), t = t0 > CH_END && t0 < J_START ? CH_END : t0; D.filter(x => x.st0 === 'go' && x.status === 'done' && x.noshow).forEach(x => {
    duSet_(s, x, { status: 'done', sieger: x.sieger, fertig: new Date() });
    if (+x.extra) { const w = x.sieger === x.vonName ? x.von : x.an; duWin_(sh, rows, x, w, t, ', nicht angetreten'); }
    x.st0 = 'done'; });
}
function duelSettleDaily() { const lk = LockService.getScriptLock(); if (!lk.tryLock(20000)) return; try { const { sh, rows } = rows_(), s = duSheet_(); duSettle_(s, duRows_(s), sh, rows); } finally { lk.releaseLock(); } }
function duel_(r, rows, sh, q) {
  const t = today_(), s = duSheet_(), D = duRows_(s), me = r.o, mk = me.nameKey;
  duSettle_(s, D, sh, rows);
  const pair = (x, a, b) => (x.von === a && x.an === b) || (x.von === b && x.an === a);
  if (q.do === 'new') {
    const to = String(q.to || '').trim().toLowerCase(), o = rows.find(x => x.o.nameKey === to);
    if (!o || to === mk) return { ok: false, err: 'Gegner nicht gefunden' };
    if (q.ex === 'ssp') {
      if (!SSP_[q.h]) return { ok: false, err: 'Schere, Stein oder Papier wählen' };
      if (D.some(x => /^(open|ssp|req|go)$/.test(x.status) && pair(x, mk, to))) return { ok: false, err: 'Zwischen euch läuft schon ein Duell' };
      const sid = Utilities.getUuid().slice(0, 8);
      s.appendRow([sid, new Date(), mk, me.name, to, o.o.name, 'ssp', 'Schere-Stein-Papier', 'ssp', 0, '', 'ssp', '', 0, 'w' + weekKey_(t), '', '', q.h, 1]);
      return { ok: true, id: sid, tie: false };
    }
    const pot = q.ex === 'zufall', ex = String(q.ex || '').slice(0, 20), exn = safe_(String(q.exn || '').slice(0, 40)), art = ['h', 'r', 'st'].indexOf(q.art) >= 0 ? q.art : 'h';
    if (!/^[a-z0-9]+$/.test(ex)) return { ok: false, err: 'Ungültige Übung' };
    if (D.some(x => /^(open|ssp|req|go)$/.test(x.status) && pair(x, mk, to))) return { ok: false, err: 'Zwischen euch läuft schon ein Duell' };
    if (D.filter(x => /^(open|req|go)$/.test(x.status) && x.von === mk).length >= 3) return { ok: false, err: 'Du hast schon 3 offene Duelle' };
    const wk = 'w' + weekKey_(t), pa = season_(me, t).pts, pb = season_(o.o, t).pts;
    // 6.12.2026: je Spieler nur 1 Punkte-Duell pro Woche (abgelaufene/abgelehnte zählen nicht)
    const used = k => t >= J_END ? D.some(x => +x.extra === 2 && /^(req|go)$/.test(x.status) && (x.von === k || x.an === k)) : D.some(x => +x.extra && x.woche === wk && !/^(expired|declined)$/.test(x.status) && (x.von === k || x.an === k));
    if (pot) {
      if (!jDuOk_(t)) return { ok: false, err: 'Punkte-Duelle gibt es nur während der Challenge' };
      if (pa !== pb) return { ok: false, err: 'Ihr seid nicht mehr punktgleich' };
      if (used(mk)) return { ok: false, err: t >= J_END ? 'Dein letztes Duell läuft noch' : 'Dein Punkte-Duell für diese Woche ist schon gelaufen' };
      if (used(to)) return { ok: false, err: o.o.name + (t >= J_END ? ' ist noch in einem Duell' : ' hatte diese Woche schon ein Punkte-Duell') };
      const pid = Utilities.getUuid().slice(0, 8);
      if (t >= J_END) { // Stechen (Max, 1.1.2027): ab 31.1. kein Ablehnen, läuft sofort
        const e = jZiehe_();
        s.appendRow([pid, new Date(), mk, me.name, to, o.o.name, e, J_DU[e][0], J_DU[e][1], '', '', 'go', '', 2, wk, new Date()]);
        jPush_(rows, to, '⚔️ Stechen gegen ' + me.name + '!', 'Ihr seid punktgleich, du musst antreten: ' + J_DU[e][0] + '. Du hast 24 Stunden. Jeder setzt 1 Punkt, der Sieger bekommt beide.');
        return { ok: true, id: pid, tie: true, ex: e, exn: J_DU[e][0] };
      }
      s.appendRow([pid, new Date(), mk, me.name, to, o.o.name, 'zufall', 'Zufallsübung', 'h', '', '', 'req', '', 2, wk, '']);
      jPush_(rows, to, '⚔️ ' + me.name + ' fordert dich zum Punkte-Duell!', 'Ihr habt beide ' + pa + ' Punkte. Jeder setzt 1 Punkt, der Sieger bekommt beide. Du hast 24 Stunden zum Annehmen.');
      return { ok: true, id: pid, tie: true };
    }
    const tie = t <= CH_END && pa === pb && !used(mk) && !used(to);
    const id = Utilities.getUuid().slice(0, 8);
    s.appendRow([id, new Date(), mk, me.name, to, o.o.name, ex, exn, art, '', '', 'req', '', tie ? 1 : 0, wk, '']);
    return { ok: true, id: id, tie: tie };
  }
  const d = D.find(x => String(x.id) === String(q.id || ''));
  if (!d) return { ok: false, err: 'Duell nicht gefunden' };
  if (q.do === 'answer' && d.status === 'req') {
    if (d.an !== mk) return { ok: false, err: 'Das Duell ist nicht für dich' };
    if (d.ex === 'zufall') {
      const e = jZiehe_();
      duSet_(s, d, { status: 'go', fertig: new Date(), ex: e, exName: J_DU[e][0], art: J_DU[e][1] });
      jPush_(rows, d.von, '⚔️ ' + me.name + ' hat angenommen!', 'Ausgelost: ' + J_DU[e][0] + '. Du hast 24 Stunden.');
      return { ok: true, go: true, ex: e, exn: J_DU[e][0] };
    }
    duSet_(s, d, { status: 'go', fertig: new Date() });
    return { ok: true, go: true };
  }
  if (q.do === 'res') {
    const isV = d.von === mk, isA = d.an === mk;
    if (!isV && !isA) return { ok: false, err: 'Das Duell ist nicht für dich' };
    if (d.status !== 'go') return { ok: false, err: d.status === 'req' ? 'Die Herausforderung ist noch nicht angenommen' : d.status === 'expired' ? 'Zu spät – das Duell ist abgelaufen' : 'Das Duell ist schon entschieden' };
    if ((isV && d.v1 !== '') || (isA && d.v2 !== '')) return { ok: false, err: 'Du hast schon deinen Versuch gemacht' };
    const v = Math.round(+q.v || 0); if (!(v >= 0 && v < 100000)) return { ok: false, err: 'Ungültiger Wert' };
    const other = isV ? d.v2 : d.v1;
    if (other === '') { duSet_(s, d, isV ? { v1: v } : { v2: v }); return { ok: true, wait: true }; }
    const v1 = isV ? v : +d.v1, v2 = isA ? v : +d.v2, w = v1 > v2 ? d.von : v2 > v1 ? d.an : '', wn = w === d.von ? d.vonName : w === d.an ? d.anName : '';
    duSet_(s, d, { v1: v1, v2: v2, status: 'done', sieger: wn, fertig: new Date() });
    if (w && +d.extra) duWin_(sh, rows, d, w, t, '');
    return { ok: true, sieger: wn, v1: v1, v2: v2, extra: !!(+d.extra) };
  }
  if (q.do === 'answer') {
    if (d.an !== mk) return { ok: false, err: 'Das Duell ist nicht für dich' };
    if (d.status !== 'open') return { ok: false, err: d.status === 'expired' ? 'Zu spät – das Duell ist abgelaufen' : 'Das Duell ist schon entschieden' };
    const v = Math.round(+q.v || 0); if (!(v >= 0 && v < 100000)) return { ok: false, err: 'Ungültiger Wert' };
    const w = v > +d.v1 ? mk : v < +d.v1 ? d.von : '', wn = w === mk ? me.name : w === d.von ? d.vonName : '';
    duSet_(s, d, { v2: v, status: 'done', sieger: wn, fertig: new Date() });
    if (w && +d.extra) duWin_(sh, rows, d, w, t, '');
    return { ok: true, sieger: wn, v1: +d.v1, v2: v, extra: !!(+d.extra) };
  }
  if (q.do === 'decline') {
    if (d.an !== mk || (d.status !== 'open' && d.status !== 'req')) return { ok: false, err: 'Geht nicht mehr' };
    if (+d.extra === 2 && t >= J_END) return { ok: false, err: 'Stechen: Ablehnen geht nicht mehr, du musst antreten' };
    const coin = !!q.coin && +d.extra === 1, ssp = !coin && +d.extra === 1 && !!SSP_[q.ssp];
    duSet_(s, d, ssp ? { status: 'ssp', sspAn: q.ssp, sspVon: '', runde: 1, fertig: new Date() } : { status: coin ? 'coin' : 'declined', fertig: new Date() });
    return { ok: true, coin: coin, ssp: ssp };
  }
  if (q.do === 'ssp') {
    const isV = d.von === mk, isA = d.an === mk;
    if ((!isV && !isA) || d.status !== 'ssp') return { ok: false, err: 'Geht nicht mehr' };
    if ((isV && !q.ok) || q.no) { duSet_(s, d, { status: 'declined', fertig: new Date() }); return { ok: true }; }
    if (!SSP_[q.h]) return { ok: false, err: 'Schere, Stein oder Papier wählen' };
    if ((isV && d.sspVon) || (isA && d.sspAn)) return { ok: false, err: 'Du hast schon gewählt – warte auf den anderen' };
    const a = isA ? q.h : String(d.sspAn), v = isV ? q.h : String(d.sspVon);
    if (!a || !v) { duSet_(s, d, isV ? { sspVon: q.h } : { sspAn: q.h }); return { ok: true, wait: true }; }
    if (a === v && +d.extra && (+d.runde || 1) >= 2) {
      const cw = Math.random() < 0.5 ? d.von : d.an, cwn = cw === d.von ? d.vonName : d.anName;
      duSet_(s, d, { sspAn: a, sspVon: v, status: 'sspcoin', sieger: cwn, fertig: new Date() });
      duPoint_(sh, rows, cw, d.id, t, 'Münzwurf-Extrapunkt (nach 2× SSP)');
      return { ok: true, draw: true, coin: true, h: a, sieger: cwn };
    }
    if (a === v) { duSet_(s, d, { sspAn: '', sspVon: '', runde: (+d.runde || 1) + 1 }); return { ok: true, draw: true, h: a }; }
    const w = SSP_WIN_[v] === a ? d.von : d.an, wn = w === d.von ? d.vonName : d.anName;
    duSet_(s, d, { sspAn: a, sspVon: v, status: 'sspdone', sieger: wn, fertig: new Date() });
    if (+d.extra) duPoint_(sh, rows, w, d.id, t, 'Schere-Stein-Papier-Extrapunkt');
    return { ok: true, sieger: wn, a: a, v: v, extra: !!(+d.extra) };
  }
  if (q.do === 'coin') {
    if (d.von !== mk || d.status !== 'coin') return { ok: false, err: 'Geht nicht mehr' };
    if (!q.ok) { duSet_(s, d, { status: 'declined' }); return { ok: true }; }
    const w = Math.random() < 0.5 ? d.von : d.an, wn = w === d.von ? d.vonName : d.anName;
    duSet_(s, d, { status: 'coindone', sieger: wn, fertig: new Date() });
    duPoint_(sh, rows, w, d.id, t, 'Münzwurf-Extrapunkt');
    return { ok: true, sieger: wn };
  }
  return { ok: false, err: 'unbekannt' };
}
function duelList_() {
  const s = sheet_().getParent().getSheetByName('Duelle'); if (!s) return [];
  return duRows_(s).slice(-120).map(x => ({ id: String(x.id), z: x.ms, von: String(x.vonName), an: String(x.anName), ex: String(x.ex), exn: String(x.exName), art: String(x.art), v1: x.status === 'go' || x.status === 'req' || x.v1 === '' ? null : +x.v1, v2: x.status === 'go' || x.v2 === '' ? null : +x.v2, d1: x.v1 !== '', d2: x.v2 !== '', ns: !!x.noshow, acc: x.status === 'go' ? (x.fertig instanceof Date ? x.fertig.getTime() : Date.parse(x.fertig) || x.ms) : 0, st: String(x.status), w: String(x.sieger || ''), tie: !!(+x.extra), pot: +x.extra === 2, sa: /^ssp(done|coin)$/.test(x.status) ? String(x.sspAn) : !!x.sspAn, sv: /^ssp(done|coin)$/.test(x.status) ? String(x.sspVon) : !!x.sspVon, rd: +x.runde || 0 }));
}

// ---------- Freunde & Chat (Blätter "Freunde" und "Nachrichten") ----------
// Einzelchats nur unter Freunden (Anfrage muss angenommen werden), dazu ein Gruppenchat "Alle" (an = '*').
const FR_H = ['a', 'b', 'status', 'von', 'zeit'], MSG_H = ['id', 'zeit', 'von', 'vonName', 'an', 'text', 'status'];
function shX_(name, H) {
  const ss = sheet_().getParent(); let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); s.appendRow(H); s.setFrozenRows(1); }
  return s;
}
function shRows_(s, H) { return s.getDataRange().getValues().slice(1).map((r, i) => { const o = { row: i + 2 }; H.forEach((h, j) => o[h] = r[j]); return o; }); }
function cvBump_() { CacheService.getScriptCache().put('cv', String(Date.now()), 21600); }
function chat_(r, rows, q) {
  const me = r.o, mk = me.nameKey, nm = {}; rows.forEach(x => nm[x.o.nameKey] = x.o.name);
  const fs = shX_('Freunde', FR_H), F = shRows_(fs, FR_H);
  const pk = k => mk < k ? [mk, k] : [k, mk];
  const pair = k => { const p = pk(k); return F.find(x => x.a === p[0] && x.b === p[1]); };
  const setPair = (k, st, von) => { const f = pair(k), p = pk(k); if (f) fs.getRange(f.row, 3, 1, 3).setValues([[st, von, new Date()]]); else fs.appendRow([p[0], p[1], st, von, new Date()]); cvBump_(); };
  const keyOf = n => String(n || '').trim().toLowerCase();
  if (q.do === 'sync') {
    const mine = F.filter(x => x.a === mk || x.b === mk).map(x => ({ k: x.a === mk ? x.b : x.a, st: x.status, von: x.von }));
    const blk = mine.filter(x => x.st === 'block' && x.von === mk).map(x => x.k);
    const ms = shX_('Nachrichten', MSG_H);
    const M = shRows_(ms, MSG_H).filter(x => x.status !== 'del' && (x.an === '*' || x.an === mk || x.von === mk) && blk.indexOf(x.von) < 0).slice(-400);
    return { ok: true, cv: CacheService.getScriptCache().get('cv') || '0',
      fr: mine.filter(x => x.st === 'ok').map(x => nm[x.k] || x.k),
      inc: mine.filter(x => x.st === 'pending' && x.von !== mk).map(x => nm[x.k] || x.k),
      out: mine.filter(x => x.st === 'pending' && x.von === mk).map(x => nm[x.k] || x.k),
      bl: blk.map(k => nm[k] || k), adm: mk === ADMIN_KEY,
      m: M.map(x => ({ id: String(x.id), z: x.zeit instanceof Date ? x.zeit.getTime() : Date.parse(x.zeit) || 0, von: String(x.vonName), an: x.an === '*' ? '*' : (nm[x.an] || String(x.an)), t: String(x.text).replace(/^\u200b/, '') })) };
  }
  if (q.do === 'send') {
    const t = String(q.t || '').replace(/\s+$/, '').slice(0, 500); if (!t.trim()) return { ok: false, err: 'Leere Nachricht' };
    let an = '*';
    if (q.to !== '*') { an = keyOf(q.to); const f = pair(an); if (!nm[an] || !f || f.status !== 'ok') return { ok: false, err: 'Nur mit Freunden möglich' }; }
    const c = CacheService.getScriptCache(), rk = 'rl_' + mk, n = +(c.get(rk) || 0);
    if (n >= 15) return { ok: false, err: 'Kurz durchatmen – zu viele Nachrichten in einer Minute' };
    c.put(rk, String(n + 1), 60);
    const id = Utilities.getUuid().slice(0, 10);
    shX_('Nachrichten', MSG_H).appendRow([id, new Date(), mk, me.name, an, safe_(t), '']); cvBump_();
    return { ok: true, id: id };
  }
  if (q.do === 'del' || q.do === 'report') {
    const ms = shX_('Nachrichten', MSG_H), x = shRows_(ms, MSG_H).find(y => String(y.id) === String(q.id || ''));
    if (!x) return { ok: false, err: 'Nachricht nicht gefunden' };
    if (q.do === 'del') { if (x.von !== mk && mk !== ADMIN_KEY) return { ok: false, err: 'Nur eigene Nachrichten' }; ms.getRange(x.row, 7).setValue('del'); cvBump_(); return { ok: true }; }
    ms.getRange(x.row, 7).setValue('gemeldet von ' + me.name); return { ok: true };
  }
  const k = keyOf(q.who); if (!nm[k] || k === mk) return { ok: false, err: 'Person nicht gefunden' };
  const f = pair(k), st = f ? f.status : '';
  if (q.do === 'req') {
    if (st === 'ok') return { ok: true, st: 'ok' };
    if (st === 'block') return { ok: false, err: 'Geht leider nicht' };
    if (st === 'pending' && f.von !== mk) { setPair(k, 'ok', f.von); return { ok: true, st: 'ok' }; }
    if (st === 'pending') return { ok: true, st: 'pending' };
    setPair(k, 'pending', mk); return { ok: true, st: 'pending' };
  }
  if (q.do === 'acc') { if (st !== 'pending' || f.von === mk) return { ok: false, err: 'Keine offene Anfrage' }; setPair(k, 'ok', f.von); return { ok: true }; }
  if (q.do === 'dec' || q.do === 'unf') { if (st === 'block') return { ok: true }; setPair(k, 'no', mk); return { ok: true }; }
  if (q.do === 'block') { setPair(k, 'block', mk); return { ok: true }; }
  if (q.do === 'unblock') { if (st === 'block' && f.von === mk) setPair(k, 'no', mk); return { ok: true }; }
  return { ok: false, err: 'unbekannt' };
}

// ---------- Reaktionen & Kommentare auf die Ansage vom Spitzenreiter (Blatt "Reaktionen") ----------
const RX_EMO = ['👍', '🔥', '😂', '💪', '💀', '👑'], ADMIN_KEY = 'machermax';
function rxSheet_() {
  const ss = sheet_().getParent(); let s = ss.getSheetByName('Reaktionen');
  if (!s) { s = ss.insertSheet('Reaktionen'); s.appendRow(['id', 'zeit', 'an', 'ansage', 'von', 'vonKey', 'art', 'text']); s.setFrozenRows(1); }
  return s;
}
function react_(me, rows, q) {
  const to = String(q.to || '').trim().toLowerCase(), ts = String(q.ts || ''), tk = 'ts:' + ts;
  const own = rows.find(r => r.o.nameKey === to); if (!own) return { ok: false, err: 'Ansage nicht gefunden' };
  const d = parseData_(own.o); if (!d.ch.msg || d.ch.msg.ts !== ts) return { ok: false, err: 'Die Ansage ist nicht mehr aktuell' };
  const c = CacheService.getScriptCache(), ck = 'rx_' + me.nameKey, n = +(c.get(ck) || 0);
  if (n >= 80) return { ok: false, err: 'Heute schon sehr viel reagiert – morgen wieder 🙂' };
  c.put(ck, String(n + 1), 21600);
  const sh = rxSheet_(), v = sh.getDataRange().getValues();
  if (q.kind === 'e') {
    const e = String(q.e || ''); if (RX_EMO.indexOf(e) < 0) return { ok: false, err: 'Emoji unbekannt' };
    for (let i = v.length - 1; i >= 1; i--) if (v[i][2] === to && String(v[i][3]) === tk && v[i][5] === me.nameKey && v[i][6] === 'e' && v[i][7] === e) { sh.deleteRow(i + 1); return { ok: true, off: true }; }
    sh.appendRow([Utilities.getUuid(), new Date(), to, tk, me.name, me.nameKey, 'e', e]); return { ok: true };
  }
  if (q.kind === 'c') {
    let t = String(q.t || '').replace(/\s+/g, ' ').trim().slice(0, 140); if (!t) return { ok: false, err: 'Bitte etwas schreiben' };
    if (/^[=+\-@]/.test(t)) t = '\u200b' + t;
    sh.appendRow([Utilities.getUuid(), new Date(), to, tk, me.name, me.nameKey, 'c', t]); return { ok: true };
  }
  if (q.kind === 'd') {
    const id = String(q.id || '');
    for (let i = 1; i < v.length; i++) if (v[i][0] === id && (v[i][5] === me.nameKey || me.nameKey === ADMIN_KEY)) { sh.deleteRow(i + 1); return { ok: true }; }
    return { ok: false, err: 'Nicht gefunden' };
  }
  return { ok: false, err: 'unbekannt' };
}
function rxList_(rows) {
  const s = sheet_().getParent().getSheetByName('Reaktionen'); if (!s) return [];
  const cur = {};
  rows.forEach(r => { let d = {}; try { d = JSON.parse(r.o.data || '{}'); } catch (e) {} if (d.ch && d.ch.msg && d.ch.msg.ts) cur[r.o.nameKey] = { tk: 'ts:' + d.ch.msg.ts, name: r.o.name }; });
  return s.getDataRange().getValues().slice(1).filter(x => cur[x[2]] && cur[x[2]].tk === String(x[3])).slice(-300)
    .map(x => ({ id: String(x[0]), o: cur[x[2]].name, von: String(x[4]), a: String(x[6]), t: String(x[7]).replace(/^\u200b/, ''), z: x[1] instanceof Date ? x[1].toISOString() : String(x[1]) }));
}

// Feedback-Button & Umfrage: landet in der Tabelle (Blatt "Feedback") und als Mail bei Max (Antworten gehen direkt an die Person)
const FB_KIND = { frage: '❓ Frage', idee: '💡 Idee', problem: '🐞 Problem', lob: '👍 Lob', umfrage: '📝 Umfrage Testphase', januar: '🗓️ Feedback Dezember / Januar' };
function feedback_(o, q) {
  const kind = FB_KIND[q.kind] ? q.kind : 'idee';
  const text = String(q.text || '').trim().slice(0, 2000);
  const s = (q.survey && typeof q.survey === 'object') ? q.survey : null;
  const lst = v => (Array.isArray(v) ? v : []).slice(0, 40).map(x => String(x).slice(0, 60));
  const sv = s ? { note: Math.max(0, Math.min(5, Math.round(+s.note || 0))), geschafft: String(s.geschafft || '').slice(0, 30), umfang: String(s.umfang || '').slice(0, 30), schwer: lst(s.schwer), leicht: lst(s.leicht), app: String(s.app || '').slice(0, 1000) } : null;
  if (!text && !sv) return { ok: false, err: 'Bitte etwas schreiben' };
  const c = CacheService.getScriptCache(), ck = 'fb_' + o.nameKey, n = +(c.get(ck) || 0);
  if (n >= 15) return { ok: false, err: 'Heute schon sehr viel Feedback – morgen wieder 🙂' };
  c.put(ck, String(n + 1), 21600);
  const ss = sheet_().getParent();
  let fs = ss.getSheetByName('Feedback');
  if (!fs) { fs = ss.insertSheet('Feedback'); fs.appendRow(['Zeit', 'Name', 'E-Mail', 'Art', 'Text', 'Note (1–5)', 'Workouts geschafft', 'Umfang', 'Zu schwer', 'Zu leicht', 'App/Anmerkungen']); fs.setFrozenRows(1); }
  fs.appendRow([new Date(), o.name, safe_(o.email || ''), FB_KIND[kind], safe_(text), sv ? sv.note || '' : '', safe_(sv ? sv.geschafft : ''), safe_(sv ? sv.umfang : ''), safe_(sv ? sv.schwer.join(', ') : ''), safe_(sv ? sv.leicht.join(', ') : ''), safe_(sv ? sv.app : '')]);
  let body = FB_KIND[kind] + ' von ' + o.name + (o.email ? ' (' + o.email + ')' : ' (keine E-Mail hinterlegt)') + '\n\n';
  if (sv) body += 'Note für die App: ' + (sv.note ? '⭐'.repeat(sv.note) + ' (' + sv.note + '/5)' : '–') + '\nWorkouts geschafft: ' + (sv.geschafft || '–') + '\nUmfang: ' + (sv.umfang || '–') +
    '\nZu schwer: ' + (sv.schwer.join(', ') || '–') + '\nZu leicht: ' + (sv.leicht.join(', ') || '–') + '\nApp / Anmerkungen: ' + (sv.app || '–') + '\n\n';
  if (text) body += text + '\n\n';
  body += (o.email ? 'Einfach auf diese Mail antworten – die Antwort geht direkt an ' + o.name + '.\n' : '') + 'Alles gesammelt im Blatt „Feedback“: ' + ss.getUrl();
  const m = { to: OWNER, subject: '💬 CYF-Feedback: ' + FB_KIND[kind] + ' von ' + o.name, body: body, name: 'CYF Feedback' };
  if (o.email) m.replyTo = o.email;
  try { MailApp.sendEmail(m); } catch (e) { Logger.log('Feedback-Mail fehlgeschlagen: ' + e); }
  return { ok: true };
}

// einmalig: alte Kopien der letzten 14 Tage aufräumen
function aufraeumen() { archiveCopies_(14); }
// ---------- Tagesbericht für Max, täglich 23:30 (1.12.2026) ----------
function tagesberichtText_(t) {
  t = t || today_(); const { rows } = rows_(), P = PropertiesService.getScriptProperties(), props = P.getProperties();
  const L = rows.filter(r => !jRaus_(r.o, props)).map(r => { const d = parseData_(r.o), seen = String(props['seen_' + r.o.nameKey] || ''), upd = r.o.updated instanceof Date ? Utilities.formatDate(r.o.updated, 'Europe/Berlin', 'yyyy-MM-dd') : '';
    const cre = r.o.created instanceof Date ? Utilities.formatDate(r.o.created, 'Europe/Berlin', 'yyyy-MM-dd') : '';
    const tst = d.ch && d.ch.tst && d.ch.tst.t0 || {}, tn = ['pu', 'plank', 'wallsit', 'hollow'].filter(k => tst[k] !== undefined).length;
    const dec = Object.keys(d.days || {}).filter(k => k >= CH_START && d.days[k] && d.days[k].done).length;
    return { n: r.o.name, wo: !!(d.days && d.days[t] && d.days[t].done) || jAct_(d.ch).indexOf(t) >= 0, app: seen.slice(0, 10) === t || upd === t, neu: cre === t, tn: tn, dec: dec, any: dec > 0 || upd >= CH_START || seen.slice(0, 10) >= CH_START }; });
  const A = L.filter(x => x.wo), B = L.filter(x => !x.wo && x.app), C = L.filter(x => !x.wo && !x.app && x.any), D = L.filter(x => !x.any), N = L.filter(x => x.neu);
  const j = a => a.map(x => x.n).join(', ') || '–', st = k => { try { return JSON.parse(P.getProperty(k + '_' + t) || '{"n":0,"t":[]}'); } catch (e) { return { n: 0, t: [] }; } };
  const bu = st('busy'), sl = st('slow');
  return 'CYF Tagesbericht ' + t.split('-').reverse().join('.') + '\n\n' +
    '✅ Trainiert (' + A.length + '): ' + j(A) + '\n\n' +
    '👀 In der App, aber kein Workout (' + B.length + '): ' + (B.map(x => x.n + (x.tn < 4 ? ' (Starttest ' + x.tn + '/4)' : '')).join(', ') || '–') + '\n\n' +
    '😴 Im Dezember dabei, heute nicht da (' + C.length + '): ' + j(C) + '\n\n' +
    '💤 Seit 1.12. gar nicht da (' + D.length + '): ' + j(D) + '\n\n' +
    '🆕 Neu registriert heute: ' + j(N) + '\n\n' +
    '🖥️ Server: ' + (bu.n ? bu.n + '× „beschäftigt“ abgelehnt (' + bu.t.join(', ') + ')' : 'keine Ablehnungen') + ' · ' + (sl.n ? sl.n + '× über 8 s Wartezeit' : 'keine langen Wartezeiten') + '\n';
}
function tagesbericht() { MailApp.sendEmail({ to: OWNER, subject: '📊 CYF Tagesbericht ' + today_().split('-').reverse().join('.'), body: tagesberichtText_(), name: 'CYF Challenge' }); }
function tagesberichtVorschau() { Logger.log(tagesberichtText_()); }
// einmal im Editor ausführen: täglich ca. 23:30 bis Ende Dezember
function planTagesbericht() {
  ScriptApp.getProjectTriggers().filter(x => x.getHandlerFunction() === 'tagesbericht').forEach(x => ScriptApp.deleteTrigger(x));
  ScriptApp.newTrigger('tagesbericht').timeBased().atHour(23).nearMinute(30).everyDays(1).inTimezone('Europe/Berlin').create();
}

// ---------- Siegerehrung 1.1.2027 + Sicherung 30.11. (29.11.2026) ----------
function bestRun_(days) { let b = 0, c = 0; for (let k = CH_START; k <= CH_END; k = addDays_(k, 1)) { if (dow_(k) === 0) continue; if (days[k] && days[k].done) { c++; if (c > b) b = c; } else c = 0; } return b; }
function finalStats_() {
  const t = addDays_(CH_END, 1), { rows } = rows_(), rank = ranking_(rows, t).filter(r => !r.G.never);
  const s = sheet_().getParent().getSheetByName('Duelle'), D = s ? duRows_(s) : [], du = {};
  const add = (n, k) => { n = String(n || ''); if (!n) return; du[n] = du[n] || { dw: 0, dn: 0, sw: 0, sn: 0 }; du[n][k]++; };
  D.forEach(x => { const z = dstr_(x.zeit); if (z < CH_START || z > CH_END || !/^(done|coindone|sspdone|sspcoin)$/.test(x.status)) return;
    const fun = x.ex === 'ssp'; [x.vonName, x.anName].forEach(n => add(n, fun ? 'sn' : 'dn')); if (x.sieger) add(x.sieger, fun ? 'sw' : 'dw'); });
  rank.forEach(r => { r.du = du[r.name] || { dw: 0, dn: 0, sw: 0, sn: 0 }; r.best = bestRun_(r.days);
    r.pu = Object.keys((r.ch.zl && r.ch.zl.pu) || {}).filter(k => k >= CH_START && k <= CH_END).reduce((a, k) => a + (+r.ch.zl.pu[k] || 0), 0);
    r.chN = Object.keys(r.ch).filter(k => /^(d|w|m):/.test(k) && r.ch[k] && !r.ch[k].failed && (r.ch[k].p || 0) > 0 && (r.ch[k].at || '') >= CH_START && (r.ch[k].at || '') <= CH_END).length; });
  return { rank, gp: groupPts_(rank, t) };
}
function finalText_(me, F) {
  const r = F.rank, medal = ['🥇', '🥈', '🥉'], top = (k, lab) => { const m = Math.max(0, ...r.map(x => k(x))); return m ? lab + ': ' + r.filter(x => k(x) === m).map(x => x.name).join(', ') + ' (' + m + ')\n' : ''; };
  const ahead = (y, x) => y.pts > x.pts || (y.pts === x.pts && (y.xs || 0) > (x.xs || 0)), plc = x => 1 + r.filter(y => ahead(y, x)).length;
  let table = ''; r.forEach(x => { const p = plc(x); table += (medal[p - 1] || p + '.') + ' ' + x.name + ' – ' + x.pts + ' Punkte' + (r.some(y => y !== x && y.pts === x.pts) && x.xs ? ' (⏱ +' + Math.round(x.xs / 60) + ' Min extra)' : '') + '\n'; });
  const i = plc(me) - 1, d = me.du;
  return 'Hey ' + me.name + ',\n\ndie CYF Challenge ist vorbei – danke fürs Durchziehen! 💪\n\n🏆 Endstand\n' + table +
    '\n📊 Dein Dezember\nPlatz ' + (i + 1) + ' von ' + r.length + ' · ' + me.pts + ' Punkte\n' + me.total + ' Workouts · längste Serie 🔥 ' + me.best + '\n' +
    me.chN + ' Challenges geschafft\n⚔️ Duelle: ' + d.dw + ' von ' + d.dn + ' gewonnen' + (d.sn ? ' · ✂️ Schere-Stein-Papier: ' + d.sw + ' von ' + d.sn : '') + '\n' + (me.pu ? '🔢 Liegestütze gezählt: ' + me.pu + '\n' : '') +
    '\n🎖️ Sonderwertung\n' + top(x => x.total, '💪 Meiste Workouts') + top(x => x.best, '🔥 Längste Serie') + top(x => x.chN, '⚡ Challenge-König') +
    top(x => x.du.dw, '⚔️ Duell-König') + top(x => x.du.sw, '✂️ SSP-König') + top(x => x.pu, '🔢 Liegestütz-König') + (r.some(x => x.pu) ? '🔢 Liegestütze der Gruppe zusammen: ' + r.reduce((a, x) => a + x.pu, 0) + '\n' : '') + (F.gp ? '👥 Gruppenpunkte gemeinsam: ' + F.gp + '\n' : '') +
    '\n🥇 Wanderpokal + 20 € Gutschein Getränke Spitthoff · 🥈 Kiste nach Wahl · 🥉 Sixpack – die Übergabe klären wir persönlich.\n\nFrohes neues Jahr!\nMax';
}
// ---------- Mails als Tabelle (2.1.2027, Max): helles Layout, das in jedem Mailprogramm und auf dem Handy passt ----------
function mE_(v) { return String(v === null || v === undefined ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function mH_(t) { return '<h2 style="font-size:18px;margin:24px 0 8px;color:#111">' + mE_(t) + '</h2>'; }
function mP_(t) { return '<p style="font-size:15px;line-height:1.5;margin:8px 0;color:#222">' + mE_(t).replace(/\n/g, '<br>') + '</p>'; }
// K = Spalten [{t: Titel, r: 1 = rechts, b: 1 = fett, k: 1 = klein und grau}], Z = Zeilen (Arrays), ich = Nummer der hervorgehobenen Zeile
function mTab_(K, Z, ich) {
  const c = (x, i, kopf, bg) => { const k = K[i] || {}, tag = kopf ? 'th' : 'td'; return '<' + tag + ' style="padding:' + (kopf ? '6px 5px' : '8px 5px') + ';text-align:' + (k.r ? 'right' : 'left') + ';font-size:' + (kopf ? '12px' : k.k ? '13px' : '15px') + ';font-weight:' + (kopf ? '600' : k.b ? '700' : '400') + ';color:' + (kopf || k.k ? '#666' : '#111') + ';border-bottom:1px solid ' + (kopf ? '#bbb' : '#e6e6e6') + ';' + (k.r ? 'white-space:nowrap;' : '') + (bg ? 'background:' + bg + ';' : '') + '">' + mE_(x) + '</' + tag + '>'; };
  return '<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:4px 0 8px">' + (K.some(k => k.t) ? '<tr>' + K.map((k, i) => c(k.t || '', i, true)).join('') + '</tr>' : '') +
    Z.map((z, j) => '<tr>' + z.map((x, i) => c(x, i, false, j === ich ? '#e3f9ec' : '')).join('') + '</tr>').join('') + '</table>';
}
function mMail_(titel, inhalt) { return '<div style="background:#f3f4f6;padding:14px 8px"><div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;padding:18px 16px;font-family:Arial,Helvetica,sans-serif;color:#222"><h1 style="font-size:22px;margin:0 0 6px;color:#111">' + mE_(titel) + '</h1>' + inhalt + '<p style="margin:22px 0 4px;text-align:center"><a href="' + APP_LINK + '" style="background:#1fae63;color:#fff;text-decoration:none;font-weight:700;font-size:16px;padding:12px 22px;border-radius:10px;display:inline-block">App öffnen</a></p></div></div>'; }
function fPl_(r) { const ah = (y, x) => y.pts > x.pts || (y.pts === x.pts && (y.xs || 0) > (x.xs || 0)); return x => 1 + r.filter(y => ah(y, x)).length; }
const MED_ = ['🥇', '🥈', '🥉'], pkt_ = n => String(n).replace('-', '−');
function finalHtml_(me, F) {
  const r = F.rank, pl = fPl_(r), gl = x => r.some(y => y !== x && y.pts === x.pts) && x.xs, zs = r.some(gl), d = me.du;
  const K = [{ t: 'Platz' }, { t: 'Name' }, { t: 'Punkte', r: 1, b: 1 }].concat(zs ? [{ t: 'Extra-Min*', r: 1, k: 1 }] : []);
  const Z = r.map(x => [MED_[pl(x) - 1] || pl(x) + '.', x.name, pkt_(x.pts)].concat(zs ? [gl(x) ? '+' + Math.round(x.xs / 60) : ''] : []));
  const top = (k, lab) => { const m = Math.max(0, ...r.map(k)), w = r.filter(x => k(x) === m).map(x => x.name); return m ? [[lab, w.length > 5 ? w.slice(0, 4).join(', ') + ' und ' + (w.length - 4) + ' weitere' : w.join(', '), m]] : []; };
  return mMail_('🏆 Endstand & Siegerehrung', mP_('Hey ' + me.name + ',\ndie CYF Challenge ist vorbei. Danke fürs Durchziehen! 💪') +
    mH_('Endstand') + mTab_(K, Z, r.indexOf(me)) + (zs ? '<p style="font-size:12px;color:#666;margin:0">* Bei gleichen Punkten entscheiden die zusätzlichen Trainingsminuten.</p>' : '') +
    mH_('📊 Dein Monat') + mTab_([{}, { r: 1, b: 1 }], [['Platz', pl(me) + ' von ' + r.length], ['Punkte', pkt_(me.pts)], ['💪 Workouts', me.total], ['🔥 Längste Serie', me.best], ['⚡ Challenges geschafft', me.chN], ['⚔️ Duelle gewonnen', d.dw + ' von ' + d.dn]].concat(d.sn ? [['✂️ Schere-Stein-Papier', d.sw + ' von ' + d.sn]] : [], me.pu ? [['🔢 Liegestütze', me.pu]] : [])) +
    mH_('🎖️ Sonderwertung') + mTab_([{}, { k: 1 }, { r: 1, b: 1 }], [].concat(top(x => x.total, '💪 Workouts'), top(x => x.best, '🔥 Serie'), top(x => x.chN, '⚡ Challenges'), top(x => x.du.dw, '⚔️ Duelle'), top(x => x.du.sw, '✂️ SSP'), top(x => x.pu, '🔢 Liegestütze'))) +
    mH_('👥 Alle zusammen') + mTab_([{}, { r: 1, b: 1 }], [['🔢 Liegestütze', r.reduce((a, x) => a + x.pu, 0)], ['🏅 Gruppenpunkte', F.gp || 0]]) +
    (F.preis ? mH_('🎁 Preise') + mTab_([{}, {}], F.preis) + mP_('Die Übergabe klären wir persönlich.') : '') + mP_((F.gruss || '') + 'Max'));
}
function uebersichtHtml_(F) {
  const r = F.rank, pl = fPl_(r), n = { r: 1, k: 1 };
  return mMail_('🏆 Endstand auf einen Blick', mTab_([{ t: '' }, { t: 'Name' }, { t: 'Punkte', r: 1, b: 1 }, Object.assign({ t: '💪' }, n), Object.assign({ t: '🔥' }, n), Object.assign({ t: '⚡' }, n), Object.assign({ t: '⚔️' }, n), Object.assign({ t: '✂️' }, n), Object.assign({ t: '🔢' }, n)],
    r.map(x => [MED_[pl(x) - 1] || pl(x) + '.', x.name, pkt_(x.pts), x.total, x.best, x.chN, x.du.dn ? x.du.dw + '/' + x.du.dn : '–', x.du.sn ? x.du.sw + '/' + x.du.sn : '–', x.pu || '–'])) +
    '<p style="font-size:13px;line-height:1.6;color:#666;margin:10px 0 0">💪 Workouts · 🔥 längste Serie · ⚡ Challenges · ⚔️ Duelle gewonnen/gespielt · ✂️ Schere-Stein-Papier gewonnen/gespielt · 🔢 Liegestütze</p>');
}
function finalMail() {
  const F = finalStats_(); F.preis = [['🥇', 'Wanderpokal + 20 € Gutschein Getränke Spitthoff'], ['🥈', 'Kiste nach Wahl'], ['🥉', 'Sixpack']]; F.gruss = 'Frohes neues Jahr!\n';
  F.rank.forEach(me => { const o = me.row.o; if (!o.email || me.mp === 0) return;
    MailApp.sendEmail({ to: o.email, subject: '🏆 CYF Challenge: Endstand & Siegerehrung', body: finalText_(me, F), htmlBody: finalHtml_(me, F), name: 'CYF Challenge' }); });
  // Max bekommt immer die Gesamtübersicht
  MailApp.sendEmail({ to: OWNER, subject: '🏆 CYF Endstand (Übersicht)', body: F.rank.map((x, j) => (j + 1) + '. ' + x.name + ' – ' + x.pts + ' P · ' + x.total + ' WO · Serie ' + x.best + ' · ' + x.chN + ' Ch · Duelle ' + x.du.dw + '/' + x.du.dn + ' · SSP ' + x.du.sw + '/' + x.du.sn).join('\n'), htmlBody: uebersichtHtml_(F), name: 'CYF Challenge' });
  archiveCopies_();
}
function finalVorschau() { const F = finalStats_(); Logger.log(F.rank.length ? finalText_(F.rank[0], F) : 'niemand im Ranking'); }
// Sicherung: kopiert alle Blätter als "Sicherung …" in dieselbe Tabelle
function sicherung() {
  const ss = sheet_().getParent(), z = Utilities.formatDate(new Date(), 'Europe/Berlin', 'dd.MM. HH:mm');
  ss.getSheets().filter(x => !/^Sicherung/.test(x.getName())).forEach(x => x.copyTo(ss).setName('Sicherung ' + z + ' ' + x.getName()).hideSheet());
}
// einmal im Editor ausführen: Sicherung 31.12. 23:30, Siegerehrung 2.1.2027 10:00 (am 1.1. darf der 31.12. noch nachgeholt werden)
function planFinal() {
  ScriptApp.getProjectTriggers().filter(x => /^(finalMail|sicherung)$/.test(x.getHandlerFunction())).forEach(x => ScriptApp.deleteTrigger(x));
  ScriptApp.newTrigger('sicherung').timeBased().at(new Date('2026-12-31T23:30:00+01:00')).create();
  ScriptApp.newTrigger('finalMail').timeBased().at(new Date('2027-01-02T10:00:00+01:00')).create();
}

// Test: zeigt die Mail im Ausführungsprotokoll, ohne etwas zu senden
function testMailVorschau() {
  const t = today_();
  const rank = ranking_(rows_().rows, t);
  Logger.log(rank.map((r, i) => (i + 1) + '. ' + r.name + ' ' + r.pts + ' Pkt, Serie ' + r.streak).join('\n') || 'noch keine Benutzer');
}

// ---------- Push-Erinnerungen (17.12.2026) ----------
// Wer Push eingeschaltet hat, bekommt Mo–Sa Push statt Mail. Klappt kein Push, geht automatisch die Mail raus.
// Freigabe: '*' = alle (seit 17.12.2026), sonst Liste der Benutzer (nameKey, klein geschrieben).
const PUSH_FOR = ['*'];
const PU_H = ['nameKey', 'endpoint', 'modus', 'zeit'];
const PU_HOST = /^https:\/\/(fcm\.googleapis\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)*push\.services\.mozilla\.com|([a-z0-9-]+\.)*notify\.windows\.com)\/\S+$/i;
function pushOk_(key) { return PUSH_FOR.indexOf('*') >= 0 || PUSH_FOR.indexOf(String(key)) >= 0; }
function puRows_() { return shRows_(shX_('Push', PU_H), PU_H).filter(x => x.nameKey !== ''); }
function pushModes_() { const m = {}; try { puRows_().forEach(x => { if (pushOk_(x.nameKey)) m[x.nameKey] = +x.modus === 1 ? 1 : 2; }); } catch (e) { Logger.log('Push-Liste: ' + e); } return m; }
function pushInfo_(key) {
  if (!pushOk_(key)) return null;
  try { const my = puRows_().filter(x => String(x.nameKey) === String(key)); return { k: vapid_().pub, n: my.length, m: my.length ? (+my[0].modus === 1 ? 1 : 2) : 0, e: my.map(x => String(x.endpoint).slice(-24)) }; } catch (e) { Logger.log('Push-Info: ' + e); return null; }
}
function push_(o, q) {
  if (!pushOk_(o.nameKey)) return { ok: false, err: 'Push ist noch nicht freigeschaltet' };
  const s = shX_('Push', PU_H), ep = String(q.ep || '').slice(0, 1000), m = +q.m === 1 ? 1 : 2;
  const del = f => puRows_().filter(f).reverse().forEach(x => s.deleteRow(x.row));
  if (q.do === 'on') {
    if (!PU_HOST.test(ep)) return { ok: false, err: 'Push-Adresse unbekannt' };
    del(x => String(x.endpoint) === ep); // ein Handy gehört immer nur zu einem Benutzer
    const old = puRows_().filter(x => x.nameKey === o.nameKey); if (old.length >= 5) s.deleteRow(old[0].row);
    s.appendRow([o.nameKey, ep, m, new Date()]);
    puRows_().filter(x => x.nameKey === o.nameKey).forEach(x => s.getRange(x.row, 3).setValue(m));
    return { ok: true, sent: q.test ? pushTo_(o, '✅ Push ist an', 'So sieht deine Erinnerung ab jetzt aus, ' + o.name + '.') : false };
  }
  if (q.do === 'off') { del(x => x.nameKey === o.nameKey && (!ep || String(x.endpoint) === ep)); return { ok: true }; }
  if (q.do === 'mode') { puRows_().filter(x => x.nameKey === o.nameKey).forEach(x => s.getRange(x.row, 3).setValue(m)); return { ok: true }; }
  if (q.do === 'test') return pushTo_(o, '💪 Test-Push', 'Klappt! So kommt deine Erinnerung an.') ? { ok: true } : { ok: false, err: 'Push kam nicht durch – bitte aus- und wieder einschalten' };
  return { ok: false, err: 'unbekannt' };
}
// true = mindestens ein Handy hat die Nachricht angenommen. Abgemeldete Handys fliegen aus der Liste.
function pushTo_(o, title, body) {
  let ok = false;
  try {
    const my = puRows_().filter(x => x.nameKey === o.nameKey); if (!my.length) return false;
    CacheService.getScriptCache().put('pt_' + o.token, JSON.stringify({ t: title, b: body }), 21600);
    const s = shX_('Push', PU_H);
    my.reverse().forEach(x => { try {
      const c = pushSend_(String(x.endpoint));
      if (c >= 200 && c < 300) ok = true; else Logger.log('Push ' + o.name + ': HTTP ' + c);
      if (c === 404 || c === 410) s.deleteRow(x.row);
    } catch (e) { Logger.log('Push ' + o.name + ': ' + e); } });
  } catch (e) { Logger.log('Push ' + o.name + ': ' + e); }
  return ok;
}
let PJ_ = {}; // Ausweis pro Push-Dienst, einmal je Ausführung
function pushSend_(ep) {
  const aud = ep.match(/^https:\/\/[^\/]+/)[0];
  if (!PJ_[aud]) PJ_[aud] = vapidJwt_(aud);
  return UrlFetchApp.fetch(ep, { method: 'post', headers: { Authorization: 'vapid t=' + PJ_[aud] + ', k=' + vapid_().pub, TTL: '14400', Urgency: 'high' }, payload: '', muteHttpExceptions: true, followRedirects: false }).getResponseCode();
}
// --- Schlüssel & Unterschrift (P-256). Der geheime Schlüssel entsteht auf dem Server und liegt nur in den Skripteigenschaften. ---
const B_ = x => BigInt(x), EP_ = B_('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff'), EN_ = B_('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551');
const EG_ = [B_('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'), B_('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5')];
const O_ = B_(0), I_ = B_(1);
function md_(a, m) { const r = a % m; return r < O_ ? r + m : r; }
function inv_(a, m) { let r0 = m, r1 = md_(a, m), t0 = O_, t1 = I_; while (r1 > O_) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [t0, t1] = [t1, t0 - q * t1]; } return md_(t0, m); }
function ecDbl_(p) { const [x, y, z] = p; if (y === O_ || z === O_) return [O_, I_, O_]; const P = EP_, d = md_(z * z, P), g = md_(y * y, P), b = md_(x * g, P), a = md_(B_(3) * (x - d) * (x + d), P), x3 = md_(a * a - B_(8) * b, P);
  return [x3, md_(a * (B_(4) * b - x3) - B_(8) * g * g, P), md_(B_(2) * y * z, P)]; }
function ecAdd_(p, q) { if (p[2] === O_) return q; if (q[2] === O_) return p; const P = EP_, a = md_(p[2] * p[2], P), b = md_(q[2] * q[2], P), u1 = md_(p[0] * b, P), u2 = md_(q[0] * a, P), s1 = md_(p[1] * q[2] * b, P), s2 = md_(q[1] * p[2] * a, P);
  if (u1 === u2) return s1 === s2 ? ecDbl_(p) : [O_, I_, O_]; const h = md_(u2 - u1, P), r = md_(s2 - s1, P), h2 = md_(h * h, P), h3 = md_(h * h2, P), v = md_(u1 * h2, P), x = md_(r * r - h3 - B_(2) * v, P);
  return [x, md_(r * (v - x) - s1 * h3, P), md_(h * p[2] * q[2], P)]; }
function ecMul_(k) { let r = [O_, I_, O_], a = [EG_[0], EG_[1], I_]; while (k > O_) { if (k & I_) r = ecAdd_(r, a); a = ecDbl_(a); k >>= I_; } const i = inv_(r[2], EP_), i2 = md_(i * i, EP_); return [md_(r[0] * i2, EP_), md_(r[1] * i2 * i, EP_)]; }
function hx_(n) { return n.toString(16).padStart(64, '0'); }
function hb_(h) { const o = []; for (let i = 0; i < h.length; i += 2) { const v = parseInt(h.substr(i, 2), 16); o.push(v > 127 ? v - 256 : v); } return o; }
function bn_(b) { return B_('0x' + b.map(x => ('0' + (x & 255).toString(16)).slice(-2)).join('')); }
function b64u_(b) { return Utilities.base64EncodeWebSafe(b).replace(/=+$/, ''); }
let VA_ = null;
function vapid_() {
  if (VA_) return VA_;
  const p = PropertiesService.getScriptProperties(); let d = p.getProperty('VAPID_D'), pub = p.getProperty('VAPID_PUB');
  if (!d || !pub) {
    let seed = ''; for (let i = 0; i < 6; i++) seed += Utilities.getUuid();
    d = hx_(md_(bn_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, seed, Utilities.Charset.UTF_8)), EN_ - I_) + I_);
    const q = ecMul_(B_('0x' + d)); pub = b64u_(hb_('04' + hx_(q[0]) + hx_(q[1])));
    p.setProperties({ VAPID_D: d, VAPID_PUB: pub });
  }
  return VA_ = { d: d, pub: pub };
}
function vapidJwt_(aud) {
  const u = s => b64u_(Utilities.newBlob(s).getBytes()), m = u('{"typ":"JWT","alg":"ES256"}') + '.' + u(JSON.stringify({ aud: aud, exp: Math.floor(Date.now() / 1000) + 43200, sub: APP_LINK }));
  const d = vapid_().d, db = hb_(d), D = B_('0x' + d), e = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, m, Utilities.Charset.UTF_8), z = bn_(e);
  for (let c = 0; ; c++) { // Zufallszahl k fest aus Schlüssel + Nachricht abgeleitet, nie zweimal für verschiedene Nachrichten gleich
    const k = bn_(Utilities.computeHmacSha256Signature(e.concat([c]), db)); if (k === O_ || k >= EN_) continue;
    const r = md_(ecMul_(k)[0], EN_); if (r === O_) continue;
    const s = md_(inv_(k, EN_) * (z + r * D), EN_); if (s === O_) continue;
    return m + '.' + b64u_(hb_(hx_(r) + hx_(s)));
  }
}
// einmal im Editor ausführen: holt die Google-Freigabe für den Push-Versand und legt den Schlüssel an (verschickt nichts)
function pushEinrichten() { const c = UrlFetchApp.fetch('https://fcm.googleapis.com/', { muteHttpExceptions: true }).getResponseCode(); Logger.log('Push bereit. Dienst erreichbar: HTTP ' + c + ' · Schlüssel: ' + vapid_().pub.slice(0, 12) + '…'); }

// ---------- Verzicht-Januar (20.12.2026): Push um 22 Uhr an alle Teilnehmer, die heute noch nicht abgehakt haben ----------
// Einmal im Editor ausführen: vzEinrichten()
function vzPush() {
  const t = today_(); if (t < '2027-01-01' || t > '2027-01-31') return;
  const N = { s: '🍬 Keine Süßigkeiten', a: '🍺 Kein Alkohol' };
  rows_().rows.forEach(r => { try {
    if (!r.o.name || !pushOk_(r.o.nameKey)) return;
    const v = parseData_(r.o).ch.vz; if (!v || !Array.isArray(v.o) || !v.o.length) return;
    const open = v.o.filter(k => N[k] && !(Array.isArray(v[k]) && v[k].indexOf(t) >= 0)); if (!open.length) return;
    pushTo_(r.o, '🚫 Verzicht-Januar: heute geschafft?', open.map(k => N[k]).join(' · ') + ' – kurz in der App abhaken.');
  } catch (e) { Logger.log('vzPush ' + r.o.name + ': ' + e); } });
}
function vzEinrichten() {
  ScriptApp.getProjectTriggers().filter(x => x.getHandlerFunction() === 'vzPush').forEach(x => ScriptApp.deleteTrigger(x));
  ScriptApp.newTrigger('vzPush').timeBased().everyDays(1).atHour(22).nearMinute(0).inTimezone('Europe/Berlin').create();
  Logger.log('Verzicht-Push täglich um 22 Uhr eingerichtet (läuft nur im Januar 2027).');
}

// ---------- Monats-Check (2.1.2027, Max): Push am letzten Tag des Monats um 19 Uhr, wenn Gewicht/Bauch für den Monat noch fehlen ----------
// Einmal im Editor ausführen: mcEinrichten()
function mcPush() {
  const t = today_(); if (addDays_(t, 1).slice(8) !== '01') return;
  const M = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'][+t.slice(5, 7) - 1], a = addDays_(t, -3), PM = pushModes_();
  rows_().rows.forEach(r => { try {
    if (!r.o.name || !PM[r.o.nameKey]) return;
    const v = parseData_(r.o).pv || {}; if ((v.log || []).some(e => e && e.d >= a)) return;
    pushTo_(r.o, '📈 Monats-Check ' + M, 'Werte aktualisieren und Abschlusstest machen? Geht auch noch morgen und übermorgen.');
  } catch (e) { Logger.log('mcPush ' + r.o.name + ': ' + e); } });
}
function mcEinrichten() {
  ScriptApp.getProjectTriggers().filter(x => x.getHandlerFunction() === 'mcPush').forEach(x => ScriptApp.deleteTrigger(x));
  ScriptApp.newTrigger('mcPush').timeBased().everyDays(1).atHour(19).nearMinute(0).inTimezone('Europe/Berlin').create();
  Logger.log('Monats-Check-Push eingerichtet: täglich 19 Uhr, verschickt nur am Monatsletzten.');
}
