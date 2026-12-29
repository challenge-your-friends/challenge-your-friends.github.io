// CYF-Testumgebung: App + echter Server-Code (Code.gs) mit erfundenen Nutzern, alles nur im Arbeitsspeicher.
// Start: node tests/server.js   → http://127.0.0.1:8770/
// Verbindet sich nie mit der Live-Tabelle, verschickt keine Mails und keine Push-Nachrichten.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const ROOT = path.resolve(process.env.CYF_ROOT || path.join(__dirname, '..')), PORT = +process.env.PORT || 8770;
const REAL = Date; let offset = process.env.CYF_ZEIT ? REAL.parse(process.env.CYF_ZEIT) - REAL.now() : 0;
class TDate extends REAL { constructor(...a) { if (a.length) super(...a); else super(REAL.now() + offset); } static now() { return REAL.now() + offset; } }

// ---------- Nachbau der Google-Dienste ----------
class Sheet {
  constructor(ss, name) { this.ss = ss; this.name = name; this.d = []; }
  getName() { return this.name; } setName(n) { this.name = n; return this; } hideSheet() { return this; } setFrozenRows() { return this; }
  getParent() { return this.ss; } getLastRow() { return this.d.length; } getLastColumn() { return Math.max(0, ...this.d.map(r => r.length)); }
  appendRow(r) { this.d.push(r.map(x => x === undefined || x === null ? '' : x)); return this; } deleteRow(n) { this.d.splice(n - 1, 1); return this; }
  deleteRows(n, c) { this.d.splice(n - 1, c); return this; }
  getDataRange() { return this.getRange(1, 1, Math.max(1, this.getLastRow()), Math.max(1, this.getLastColumn())); }
  copyTo(ss) { const s = new Sheet(ss, 'Kopie ' + this.name); s.d = this.d.map(r => r.slice()); ss.s.push(s); return s; }
  getRange(r, c, h = 1, w = 1) {
    const S = this, put = (i, j, v) => { while (S.d.length < i) S.d.push([]); const z = S.d[i - 1]; while (z.length < j) z.push(''); z[j - 1] = v === undefined || v === null ? '' : v; };
    const R = { getValues: () => Array.from({ length: h }, (_, i) => Array.from({ length: w }, (_, j) => { const v = (S.d[r - 1 + i] || [])[c - 1 + j]; return v === undefined ? '' : v; })),
      getValue: () => R.getValues()[0][0], setValue: v => { put(r, c, v); return R; }, setValues: V => { V.forEach((z, i) => z.forEach((v, j) => put(r + i, c + j, v))); return R; },
      clearContent: () => { for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) put(r + i, c + j, ''); return R; }, setNumberFormat: () => R, setFontWeight: () => R };
    return R;
  }
}
class Book { constructor() { this.s = [new Sheet(this, 'Tabelle1')]; } getId() { return 'TEST'; } getUrl() { return 'test://tabelle'; } getSheets() { return this.s.slice(); }
  getSheetByName(n) { return this.s.find(x => x.name === n) || null; } insertSheet(n) { const x = new Sheet(this, n); this.s.push(x); return x; } deleteSheet(x) { this.s = this.s.filter(y => y !== x); } }
let book, props, cache, mails, pushes, triggers, logs;
function leeren() { book = new Book(); props = { SHEET_ID: 'TEST' }; cache = new Map(); mails = []; pushes = []; triggers = []; logs = []; }
const signed = b => Array.from(b, x => x > 127 ? x - 256 : x), buf = x => typeof x === 'string' ? Buffer.from(x, 'utf8') : Buffer.from(Array.from(x, y => y & 255));
function fmt(d, tz, f) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value]));
  return f.replace(/yyyy|MM|dd|HH|mm|ss/g, k => ({ yyyy: p.year, MM: p.month, dd: p.day, HH: p.hour, mm: p.minute, ss: p.second })[k]);
}
const P = { getProperty: k => k in props ? props[k] : null, setProperty: (k, v) => { props[k] = String(v); return P; }, setProperties: o => { Object.keys(o).forEach(k => props[k] = String(o[k])); return P; }, deleteProperty: k => { delete props[k]; return P; }, getProperties: () => Object.assign({}, props), getKeys: () => Object.keys(props) };
const C = { get: k => { const e = cache.get(k); if (!e) return null; if (e.x < TDate.now()) { cache.delete(k); return null; } return e.v; }, put: (k, v, s = 600) => { cache.set(k, { v: String(v), x: TDate.now() + s * 1000 }); }, remove: k => { cache.delete(k); }, getAll: a => { const o = {}; a.forEach(k => { const v = C.get(k); if (v !== null) o[k] = v; }); return o; }, putAll: (o, s) => Object.keys(o).forEach(k => C.put(k, o[k], s)) };
const trig = fn => { const t = { getHandlerFunction: () => fn }, b = new Proxy({}, { get: (_, k) => k === 'create' ? () => { triggers.push(t); return t; } : () => b }); return b; };
const dienste = () => ({
  Date: TDate, console,
  SpreadsheetApp: { openById: id => { if (id !== 'TEST') throw new Error('Testumgebung: fremde Tabelle gesperrt'); return book; }, create: () => book, flush() {} },
  PropertiesService: { getScriptProperties: () => P }, CacheService: { getScriptCache: () => C },
  LockService: { getScriptLock: () => ({ tryLock: () => true, waitLock() {}, releaseLock() {}, hasLock: () => true }) },
  ContentService: { MimeType: { JSON: 'json', TEXT: 'text' }, createTextOutput: t => ({ t, setMimeType() { return this; }, getContent() { return t; } }) },
  Logger: { log: x => { logs.push(String(x)); } },
  MailApp: { sendEmail: (...a) => { mails.push(typeof a[0] === 'object' ? a[0] : { to: a[0], subject: a[1], body: a[2] }); }, getRemainingDailyQuota: () => 100 - mails.length },
  GmailApp: { search: () => [] },
  UrlFetchApp: { fetch: (u) => { pushes.push(u); return { getResponseCode: () => 201, getContentText: () => '' }; } },
  ScriptApp: { WeekDay: { SUNDAY: 0, MONDAY: 1 }, getProjectTriggers: () => triggers.slice(), deleteTrigger: t => { triggers = triggers.filter(x => x !== t); }, newTrigger: trig },
  Utilities: { Charset: { UTF_8: 'utf8' }, DigestAlgorithm: { SHA_256: 'sha256' }, getUuid: () => crypto.randomUUID(), sleep() {}, formatDate: fmt,
    computeDigest: (_, x) => signed(crypto.createHash('sha256').update(buf(x)).digest()), computeHmacSha256Signature: (v, k) => signed(crypto.createHmac('sha256', buf(k)).update(buf(v)).digest()),
    base64EncodeWebSafe: x => buf(x).toString('base64').replace(/\+/g, '-').replace(/\//g, '_'), newBlob: s => ({ getBytes: () => signed(buf(s)) }) }
});
// wie bei Google: jede Ausführung startet mit frischen Variablen
let code; function laden() { code = new vm.Script(fs.readFileSync(path.join(ROOT, 'Code.gs'), 'utf8'), { filename: 'Code.gs' }); }
function lauf(expr, arg) { const c = vm.createContext(Object.assign(dienste(), { __a: arg })); code.runInContext(c); return vm.runInContext(expr, c); }
const api = q => JSON.parse(lauf('doPost({postData:{contents:__a}})', JSON.stringify(Object.assign({ av: 2 }, q))).t);

// ---------- erfundene Nutzer ----------
const PIN = '0000', tag = n => fmt(new REAL(TDate.now() + n * 864e5), 'Europe/Berlin', 'yyyy-MM-dd');
function saeen() {
  leeren(); laden();
  // Name, trainierte Tage (rückwärts gezählt, 1 = gestern), Wertung
  [['TestMax', [1, 2, 3, 4, 5, 6, 7, 8], 'm'], ['Fake-Fred', [1, 2, 4, 5], 'm'], ['Test-Tina', [1, 2, 3, 5, 6, 8, 9], 'w'], ['Pausen-Paul', [12, 13], 'm'], ['Neue-Nele', [], 'w']].forEach(([n, t, g]) => {
    const r = api({ a: 'register', name: n, pin: PIN, email: n.toLowerCase() + '@example.com' }); if (!r.ok) throw new Error(n + ': ' + r.err);
    const s = book.getSheetByName('Users'), z = s.d[s.d.length - 1], days = {}; t.forEach(i => { days[tag(-i)] = { done: true, at: tag(-i), w: 'K' }; });
    z[6] = '2026-11-23'; z[7] = JSON.stringify({ days, ms: [], ch: { tst: { t0: { d: tag(-14), k: 0, pu: 10, plank: 60, wallsit: 60, hollow: 30 } } }, g });
  });
}

// ---------- Webserver ----------
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.webp': 'image/webp', '.gif': 'image/gif', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.css': 'text/css', '.svg': 'image/svg+xml' };
const LIVE = /https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec/g;
const BAND = '<div style="position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#c00;color:#fff;font:700 11px sans-serif;text-align:center;padding:2px;pointer-events:none">TESTVERSION · erfundene Nutzer</div>';
function web(rq, rs) {
  const u = new URL(rq.url, 'http://x'), send = (c, t, b, h) => { rs.writeHead(c, Object.assign({ 'Content-Type': t, 'Cache-Control': 'no-store' }, h)); rs.end(b); };
  if (u.pathname === '/__api' && rq.method === 'POST') { let b = ''; rq.on('data', x => b += x); rq.on('end', () => { try { send(200, MIME['.json'], lauf('doPost({postData:{contents:__a}})', b).t); } catch (e) { send(500, MIME['.json'], JSON.stringify({ ok: false, err: String(e) })); } }); return; }
  let f = path.normalize(path.join(ROOT, decodeURIComponent(u.pathname))); if (f !== ROOT && !f.startsWith(ROOT + path.sep)) return send(403, 'text/plain', 'nein');
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) return send(404, 'text/plain', 'nicht gefunden');
  const x = path.extname(f); let b = fs.readFileSync(f);
  if (x === '.html' || x === '.js') { b = b.toString('utf8').replace(LIVE, '/__api'); if (x === '.html') b = b.replace(/<\/body>/i, () => BAND + '</body>'); }
  // connect-src 'self': selbst wenn irgendwo noch eine Live-Adresse steht, blockt der Browser sie
  send(200, MIME[x] || 'application/octet-stream', b, x === '.html' ? { 'Content-Security-Policy': "connect-src 'self' blob: data:" } : {});
}
const start = (port = PORT) => new Promise(ok => { saeen(); const s = http.createServer(web); s.listen(port, '127.0.0.1', () => ok(s)); });
module.exports = { start, saeen, api, lauf, PIN, tag, vor: ms => { offset += ms; }, stelle: iso => { offset = REAL.parse(iso) - REAL.now(); }, get mails() { return mails; }, get pushes() { return pushes; }, get book() { return book; }, get logs() { return logs; } };
if (require.main === module) start().then(() => console.log('CYF-Testversion: http://127.0.0.1:' + PORT + '/  ·  Nutzer: TestMax, Fake-Fred, Test-Tina, Pausen-Paul, Neue-Nele (PIN steht in tests/server.js)'));
