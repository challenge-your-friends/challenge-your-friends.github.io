# Ganze App im Browser gegen die Testumgebung (tests/server.js mit echtem Code.gs): python3 tests/e2e.py
import os,re,subprocess,sys,time,urllib.request
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__)); PIN=re.search(r"const PIN = '(\d{4})'",open(H+'/server.js').read()).group(1)
OUT=os.environ.get('CYF_BILDER') or '/tmp/cyf-bilder'; os.makedirs(OUT,exist_ok=True); bad=0
def chk(n,c,i=''):
    global bad; bad+=not c; print('  ok  ' if c else '  FAIL',n,'' if c else i)
for k,(name,zeit) in enumerate([('Dezember','2026-12-29T10:00:00+01:00'),('Silvester','2026-12-31T23:50:00+01:00'),('Januar','2027-01-04T10:00:00+01:00')]):
    port=8771+k; sv=subprocess.Popen(['node',H+'/server.js'],env=dict(os.environ,PORT=str(port),CYF_ZEIT=zeit),stdout=subprocess.DEVNULL); base='http://127.0.0.1:%d/'%port
    try:
        for _ in range(50):
            try: urllib.request.urlopen(base+'config.js').read(); break
            except Exception: time.sleep(.1)
        with sync_playwright() as p:
            b=p.chromium.launch(channel='chrome',args=['--no-sandbox']); cx=b.new_context(viewport={'width':390,'height':800},service_workers='block',timezone_id='Europe/Berlin'); pg=cx.new_page(); err=[]; fremd=[]
            pg.on('pageerror',lambda e:err.append(str(e))); pg.on('request',lambda r:fremd.append(r.url) if r.url.startswith('http') and not r.url.startswith(base) else None)
            cx.route(lambda u:u.startswith('http') and not u.startswith(base),lambda r:r.abort())
            pg.clock.install(time=zeit); pg.goto(base); pg.clock.run_for(1500); pg.wait_for_timeout(500)
            print(name); chk('Login-Seite da',pg.is_visible('#login'))
            pg.click('#lgIn'); pg.fill('#lgName','TestMax'); pg.fill('#lgPin',PIN); pg.click('#lgGo')
            for _ in range(8): pg.wait_for_timeout(300); pg.clock.run_for(700)
            chk('Anmeldung klappt',not pg.is_visible('#login'),pg.inner_text('#lgErr'))
            chk('Eigene Trainingstage geladen',pg.evaluate("Object.keys(state.days||{}).length")==8,pg.evaluate("Object.keys(state.days||{}).length"))
            chk('Ranking geladen',pg.evaluate("(typeof RK!=='undefined'&&RK||[]).length")>=1)
            chk('Kein NaN/undefined auf der Seite',not re.search(r'\bNaN\b|\bundefined\b',pg.inner_text('body')))
            chk('Keine Verbindung nach außen',not fremd,fremd[:3]); chk('Keine JS-Fehler',not err,err[:3]); chk('TESTVERSION-Band sichtbar','TESTVERSION' in pg.inner_text('body'))
            pg.screenshot(path=OUT+'/e2e_%s.png'%name); b.close()
    finally: sv.terminate()
print('FEHLER:',bad); sys.exit(1 if bad else 0)
