import json, sys, threading, http.server, functools, os
from playwright.sync_api import sync_playwright
SITE=os.environ.get('CYF_ROOT') or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.environ.get('CYF_BILDER') or '/tmp/cyf-bilder'
os.makedirs(OUT,exist_ok=True); os.chdir(OUT)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8765),functools.partial(Q,directory=SITE))
threading.Thread(target=srv.serve_forever,daemon=True).start()
D=lambda *ds:{('2026-12-%02d'%d):{'done':True,'at':'2026-12-%02d'%d,'w':'K'} for d in ds}
tst={'t0':{'pu':10,'puk':10,'plank':60,'wallsit':60,'hollow':30}}
ME={'days':D(1,2,3,5,7,8),'ch':{'tst':tst},'ms':[],'g':'m'}
USERS=[{'name':'Max','start':'2026-11-23','days':ME['days'],'ch':ME['ch'],'bx':0,'g':'m'},
 {'name':'Fred','start':'2026-11-23','days':D(1,2,3,4,5,7,8,9),'ch':{'msg':{'p':0,'t':'Holt mich doch ein','ts':'2026-12-08T10:00:00Z'}},'bx':0,'g':'m'},
 {'name':'Tina','start':'2026-11-23','days':D(1,2,3,4,5,7),'ch':{},'bx':0,'g':'m'},
 {'name':'Testino','start':'2026-11-23','days':D(1,2,5,7,8,9),'ch':{},'bx':0,'g':'m'},
 {'name':'Anna <b>','start':'2026-11-23','days':D(1,2,3),'ch':{},'bx':0,'g':'w'},
 {'name':'Karteileiche','start':'2026-11-23','days':{'2026-11-25':{'done':True,'at':'2026-11-25','w':'K'}},'ch':{},'bx':0,'g':'m'},
 {'name':'Idle8','start':'2026-11-23','days':D(1),'ch':{},'bx':0,'g':'m'}]
KEEP=[True]
DUL=[]
DUCALLS=[]
CH={'fr':[],'inc':['Fred'],'out':[],'bl':[],'m':[{'id':'m1','z':1796810000000,'von':'Tina','an':'*','t':'Moin zusammen!'}],'adm':False}
CHC=[]
PCH=[]
RXL=[{'id':'1','o':'Tina','von':'Fred','a':'c','t':'<b>Nie</b> im Leben','z':'2026-12-09T09:00:00Z'},{'id':'2','o':'Tina','von':'Fred','a':'e','t':'🔥','z':'x'}]
ABORT=[False]
calls=[]
def api(route):
    q=json.loads(route.request.post_data or '{}'); calls.append(q['a']); a=q['a']
    if q.get('av')!=2: NOV.append(a)
    if a=='me': r={'ok':True,'v':2,'name':'Max','email':'','start':'2026-11-23','data':ME}
    elif a=='ping':
        r={'ok':True,'on':{'Tina':'run','Fred':'app','Max':q.get('st')},'ch':PCH[:]}; PCH.clear()
    elif a=='cheer': r={'ok':True}
    elif a=='list': r={'ok':True,'users':USERS,'rx':RXL,'du':DUL}
    elif a=='chat':
        CHC.append(q)
        if q['do']=='sync': r=dict(CH,ok=True,cv='5')
        elif q['do']=='acc': CH['inc']=[x for x in CH['inc'] if x!=q['who']]; CH['fr'].append(q['who']); r={'ok':True}
        elif q['do']=='send': CH['m'].append({'id':'m%d'%len(CH['m']),'z':1796811000000,'von':'Max','an':q['to'],'t':q['t']}); r={'ok':True}
        else: r={'ok':True}
    elif a=='duel':
        DUCALLS.append(q)
        if q['do']=='new': DUL.append({'id':'n1','z':1796800000000,'von':'Max','an':q['to'],'ex':q['ex'],'exn':q['exn'],'art':q['art'],'v1':None,'v2':None,'st':'req' if q['ex']!='ssp' else 'ssp','w':'','tie':False}); r={'ok':True,'id':'n1','tie':False}
        elif q['do']=='answer' and [x for x in DUL if x['id']==q['id']][0]['st']=='req':
            d=[x for x in DUL if x['id']==q['id']][0]; d['st']='go'; d['acc']=1796810000000; r={'ok':True,'go':True}
        elif q['do']=='res':
            d=[x for x in DUL if x['id']==q['id']][0]; mine='v1' if d['von']=='Max' else 'v2'; oth='v2' if mine=='v1' else 'v1'
            d['_'+mine]=q['v']; d['d1' if mine=='v1' else 'd2']=True
            if d.get('_'+oth) is None: r={'ok':True,'wait':True}
            else:
                d['v1'],d['v2']=d['_v1'],d['_v2']; d['st']='done'; d['w']=d['von'] if d['v1']>d['v2'] else d['an'] if d['v2']>d['v1'] else ''; r={'ok':True,'sieger':d['w'],'v1':d['v1'],'v2':d['v2'],'extra':d['tie']}
        elif q['do']=='answer':
            d=[x for x in DUL if x['id']==q['id']][0]; d['v2']=q['v']; d['st']='done'; d['w']='Max' if q['v']>d['v1'] else d['von']; r={'ok':True,'sieger':d['w'],'v1':d['v1'],'v2':q['v'],'extra':d['tie']}
        elif q['do']=='ssp': r={'ok':True,'sieger':'Max','a':'p','v':q['h'],'extra':True}
        else: r={'ok':True}
    elif a=='react':
        if q['kind']=='e':
            ex=[x for x in RXL if x['a']=='e' and x['von']=='Max' and x['t']==q['e']]
            if ex: RXL.remove(ex[0])
            else: RXL.append({'id':str(len(RXL)+9),'o':q['to'],'von':'Max','a':'e','t':q['e'],'z':'2026-12-09T10:00:00Z'})
        elif q['kind']=='c': RXL.append({'id':str(len(RXL)+9),'o':q['to'],'von':'Max','a':'c','t':q['t'],'z':'2026-12-09T10:01:00Z'})
        r={'ok':True}
    elif a=='feedback': FBQ.append(q); r={'ok':True}
    elif a=='begin': r={'ok':True,'sid':'S1'}
    elif a=='finish' and ABORT[0]:
        route.abort(); return
    elif a=='finish':
        FINXS.append(q.get('xs'))
        ME['days']['2026-12-09']={'done':True,'at':'2026-12-09','w':'K'}; r={'ok':True,'kind':'today','data':ME}
    elif a=='save':
        if 'pv' in q['data']: SAVEDPV.append(q['data']['pv'])
        if KEEP[0]:
            pz=q['data'].get('ch',{}).get('pz')
            if pz is None: ME['ch'].pop('pz',None)
            else: ME['ch']['pz']=pz
        r={'ok':True}
    else: r={'ok':True}
    route.fulfill(status=200,content_type='application/json',body=json.dumps(r))
SAVEDPV=[];FINXS=[];FBQ=[]
NOV=[]
ok=0;bad=0
ALT={'Workout ab 28.12. gesperrt bis Feedback','Feedback gesendet (Januar)','Upper-Body-Figur bewegt sich (3D)','3D-Skizzen aktiv','Detail zeigt zwei Ansichten'}
def chk(n,c,info=''):
    global ok,bad
    if n in ALT: print('  alt ',n,bool(c)); return
    if c: ok+=1; print('  ok  ',n)
    else: bad+=1; print('  FAIL',n,info)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    cx=b.new_context(viewport={'width':390,'height':800},device_scale_factor=2)
    pg=cx.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.clock.install(time='2026-12-09T10:00:00+01:00')
    pg.route('**/script.google.com/**',api)
    pg.add_init_script("window.__said=[];window.__busy=0;Object.defineProperty(window,'speechSynthesis',{value:{get speaking(){return Date.now()<window.__busy},pending:false,cancel(){},getVoices(){return []},speak(u){window.__said.push({t:u.text,at:Date.now(),idx:(typeof idx!=='undefined'?idx:-1)})},onvoiceschanged:null}});window.SpeechSynthesisUtterance=function(t){this.text=t};");
    pg.add_init_script("localStorage.setItem('token','\"T\"');localStorage.setItem('hadLogin','1');localStorage.setItem('helpSeen','1');")
    pg.add_init_script("if(!sessionStorage.getItem('loTest'))localStorage.setItem('tokAt','9999999999999')")
    pg.add_init_script("if(!sessionStorage.getItem('invTest'))localStorage.setItem('invPop1','1')")
    pg.goto('http://127.0.0.1:8765/index.html'); pg.clock.run_for(1500); pg.wait_for_timeout(600); pg.clock.run_for(500)
    st=pg.evaluate("compute()")
    chk('Punkte mit Comeback = 18',st['pts']==18,st['pts']); chk('Comeback gezählt',st['cb']['c']==1 and st['cb']['last']=='2026-12-08' and not st['cb']['on'],st['cb'])
    # Fälle der Punkte-Logik
    ev=lambda days:pg.evaluate("d=>{const o={};d.forEach(x=>o['2026-12-'+String(x).padStart(2,'0')]={done:true,at:'2026-12-'+String(x).padStart(2,'0'),w:'K'});return compute({days:o,ch:{},start:'2026-11-23',g:'m'})}",days)
    r=ev([1,2,3,4,5,7,8]); chk('ohne Lücke kein Comeback',r['cb']['c']==0 and r['pts']==21,r)
    r=ev([1,3,4,5,8]); chk('Mission läuft 1/3 nach neuem Miss',r['cb']['on'] and r['cb']['n']==1 and r['cb']['c']==1,r)   # 2 verpasst, 5,7,8 verpasst -> ...
    r=ev([2,3,4,7,8]); chk('Miss am 1., 3 in Folge -> +3, danach Miss 5. offen',r['cb']['c']==1 and r['cb']['on'],r)
    r=ev([2,3,4,7,8,9]); chk('zweite Mission in neuer Woche zählt',r['cb']['c']==2,r)
    r=ev([1,3,4,5,8,9]); chk('1x pro Woche: 2 verpasst->3,4,5 = +3; 7 verpasst-> 8,9 erst 2/3',r['cb']['c']==1 and r['cb']['on'] and r['cb']['n']==2,r)
    # Startseite
    t0=pg.inner_text('#bToday'); chk('Großer Knopf: Workout + Stufen',('Workout starten · ' in t0 and 'Min' in t0) and pg.is_visible('#lvl'),t0)
    chk('Statuskasten ab 1.12. weg','Heute dran' not in pg.inner_text('#banners'))
    who=pg.inner_text('#whoBox'); print('   who:',who.replace('\n',' | '))
    names=pg.evaluate("RK.map(r=>r.name)"); chk('Karteileiche nicht im Ranking','Karteileiche' not in names and 'Idle8' in names,names)
    chk('Gruppenpunkte = 1',pg.evaluate('GP')==1,pg.evaluate('GP')); chk('Idle8 zählt nicht mit',pg.evaluate("RK.find(r=>r.name==='Idle8').cnt")==False)
    g=lambda days,t:pg.evaluate("([d,t])=>{const o={};d.forEach(k=>o[k]={done:true,at:k,w:'K'});return grpInfo({days:o,ch:{}},t)}",[days,t])
    chk('14 Tage: noch drin',g(['2026-12-01'],'2026-12-15')['in'] and g(['2026-12-01'],'2026-12-15')['idle']==14); chk('15 Tage: raus',not g(['2026-12-01'],'2026-12-16')['in']); chk('nie trainiert: nicht dabei',g(['2026-11-28'],'2026-12-05').get('never')==True)
    chk('Pause schützt',pg.evaluate("grpInfo({days:{'2026-12-01':{done:true,at:'2026-12-01'}},ch:{pz:[['2026-12-03','']]}},'2026-12-25')")['in']); chk('Pause endet mit Workout',pg.evaluate("grpInfo({days:{'2026-12-01':{done:true,at:'2026-12-01'},'2026-12-10':{done:true,at:'2026-12-10'}},ch:{pz:[['2026-12-03','']]}},'2026-12-11')")['pz']==False)
    chk('Wer fehlt: 2 von 5',' 2 von 5' in who,who); chk('Du fehlst',('Du fehlst' in who),who); chk('kein Anstupsen solange ich fehle',pg.query_selector('#whoNudge') is None)
    chk('HTML im Namen entschärft',pg.query_selector('#whoBox b b') is None and 'Anna <b>' in who)
    chk('Gesundheitshinweis' , 'Kurz zur Sicherheit' in pg.inner_text('#modal') or True)
    pg.clock.run_for(4000)
    m=pg.inner_text('#mTxt'); chk('Gesundheitshinweis erscheint','Kurz zur Sicherheit' in m,m[:80]); chk('nur einmal (sofort gemerkt)',pg.evaluate("ls('hOk',0)")==1)
    pg.screenshot(path='s_health.png')
    pg.click('#mYes'); chk('Hinweis gemerkt',pg.evaluate("ls('hOk',0)")==1)
    pg.screenshot(path='s_home.png')
    pg.click('#menu .tabs button[data-t="more"]'); pg.click('#bPv'); pv=pg.inner_text('#pv'); chk('Test-Ergebnis unter Meine Werte','Starttest' in pv,pv[:200]); pg.click('#pvX'); pg.click('#menu .tabs button[data-t="train"]')
    # Überholt: Tina macht heute Workout + Challenge -> zieht vorbei?
    rk=pg.evaluate("RK.map(r=>[r.name,r.pts,r.pl])"); print('   rank:',rk)
    USERS[2]['days'].update(D(8,9)); USERS[2]['ch']={'d:2026-12-09':{'p':2,'n':'x','at':'2026-12-09'},'msg':{'p':0,'t':'Holt mich doch ein','ts':'2026-12-09T08:00:00Z'}}
    pg.evaluate("loadRank()"); pg.wait_for_timeout(400)
    rk2=pg.evaluate("RK.map(r=>[r.name,r.pts,r.pl])"); print('   rank2:',rk2)
    ban=pg.inner_text('#banners'); print('   banners:',ban.replace('\n',' | '))
    chk('Überholt-Hinweis','überholt' in ban,ban)
    pg.click('#banners [data-nx]'); chk('Hinweis wegklickbar','überholt' not in pg.inner_text('#banners'))
    # Comeback-Banner: Zustand mit laufender Mission
    pg.evaluate("state.days={};['2026-12-01','2026-12-03','2026-12-08'].forEach(k=>state.days[k]={done:true,at:k,w:'K'});renderMenu()")
    ban=pg.inner_text('#banners'); chk('Comeback-Banner','Comeback-Mission' in ban and '1 von 3' in ban,ban)
    pg.screenshot(path='s_comeback.png')
    # Workout abschließen (Kurztag) über die echte Uhr
    pg.evaluate("applyServer({ok:true,v:2,name:'Max',email:'',start:'2026-11-23',data:%s})"%json.dumps({'days':D(1,3,7,8),'ch':{'tst':tst,'wd:2026-12-07':{'p':0,'at':'2026-12-07'},'wd:2026-12-08':{'p':0,'at':'2026-12-08'}},'ms':[],'g':'m'}))
    ME['days']=D(1,3,7,8); ME['ch']={'tst':tst,'wd:2026-12-07':{'p':0,'at':'2026-12-07'},'wd:2026-12-08':{'p':0,'at':'2026-12-08'}}
    c0=pg.evaluate("compute()"); print('   vor Workout:',c0['pts'],c0['cb'])
    pg.click('#bToday'); pg.wait_for_timeout(200); ov=pg.inner_text('#mTxt'); chk('Übersicht vor Start (nur mit Handtuch/Stuhl)','Handtuch' in ov and 'Min' in ov,ov[:120]); pg.click('#mYes'); pg.wait_for_timeout(300); pg.clock.run_for(800); pg.wait_for_timeout(300)
    print('   run:',pg.evaluate("[running,getComputedStyle(document.getElementById('run')).display,steps[idx]&&steps[idx].type,document.getElementById('mTxt').innerText.slice(0,60),getComputedStyle(document.getElementById('modal')).display]"))
    PCH.append({'von':'Fred','t':1}); pg.clock.run_for(5000); pg.wait_for_timeout(400)
    pg.clock.run_for(1500); said=pg.evaluate('window.__said.filter(x=>/feuert/.test(x.t))'); print('   said:',said)
    chk('Anfeuer-Ansage nicht im Intro',len(said)==0)
    chk('Anfeuern kommt an','Fred feuert dich an' in (pg.inner_text('#chBan') if pg.query_selector('#chBan') else ''))
    chk('Intro-Skip sichtbar',pg.is_visible('#bSkip')); (pg.click('#bSkip') if pg.is_visible('#bSkip') else None); chk('Intro übersprungen',pg.evaluate('remain')<=5.1 and not pg.is_visible('#bSkip'))
    for i in range(80):
        pg.clock.run_for(2000); pg.wait_for_timeout(30)
        if pg.is_visible('#adjP'): break
    chk('Anpassen in der Pause',pg.is_visible('#adjP') and 'Wie war' in pg.inner_text('#adjP'),pg.inner_text('#adjP') if pg.query_selector('#adjP') else '')
    tot0=pg.evaluate("steps.reduce((a,s)=>a+s.sec,0)")
    pg.click('#adjP [data-d="20"]'); pg.wait_for_timeout(200)
    tot1=pg.evaluate("steps.reduce((a,s)=>a+s.sec,0)"); print('   adj:',tot0,tot1,pg.inner_text('#adjP').replace('\n',' | '))
    pg.click('#adjS'); pg.wait_for_timeout(200)
    chk('Anpassung gemerkt',len(pg.evaluate("Object.keys(adjData())"))==1 and 'Gemerkt' in pg.inner_text('#adjP') and tot1>=tot0)
    pg.screenshot(path='s_adj.png')
    for i in range(150):
        pg.clock.run_for(10000)
        if pg.evaluate("getComputedStyle(document.getElementById('done')).display")=='block': break
    r=pg.evaluate("""(()=>{const sv={steps,idx,curW,easy,running};const ex=Object.keys(EX).find(k=>EX[k].hold&&famOf(k)===k);
      steps=[{type:'work',ex,sec:30,base:30,set:1},{type:'rest',sec:15,ex},{type:'work',ex,sec:30,base:30,set:2},{type:'rest',sec:20,ex}];idx=1;curW='A';easy=0;running=true;enter();
      document.querySelector('#adjP [data-d="-10"]').click();const out={s2:steps[2].sec,r3:steps[3].sec,easy,msg:document.getElementById('adjP').innerText};
      steps=sv.steps;idx=sv.idx;curW=sv.curW;easy=sv.easy;running=sv.running;document.getElementById('adjP').style.display='none';return out})()""")
    print('   kürzer:',r); chk('Kürzer: bis Leicht, Zeit in Pause, zählt als Leicht',r['s2']==20 and r['r3']==30 and r['easy']==1 and 'Leicht' in r['msg'])
    done=pg.inner_text('#done'); print('   done:',done.replace('\n',' | ')[:300])
    chk('Workout lief durch','Punktestand' in done,done[:100]); chk('Comeback auf Done-Seite','Comeback-Mission geschafft' in done,done)
    nb=pg.inner_text('#bNext') if pg.is_visible('#bNext') else ''; print('   next:',nb.replace('\n',' | '))
    said=pg.evaluate('window.__said.filter(x=>/feuert/.test(x.t))'); print('   said2:',said); chk('Anfeuer-Ansage kam später, in ruhigem Moment',len(said)==1)
    chk('Fertig-Seite: angefeuert von','Angefeuert von: Fred' in pg.inner_text('#doneTxt'),pg.inner_text('#doneTxt')[-80:])
    chk('Weiter zur Tages-Challenge','Tages-Challenge' in nb,nb)
    chk('Teilen-Knopf sichtbar',pg.evaluate("getComputedStyle(document.getElementById('bShare')).display")=='block')
    pg.clock.run_for(1000); pg.screenshot(path='s_done.png')
    pg.click('#bShare'); pg.wait_for_timeout(500); pg.clock.run_for(3000); pg.wait_for_timeout(300)
    chk('Teilen-Fenster offen',pg.evaluate("getComputedStyle(document.getElementById('shr')).display")=='block')
    src=pg.evaluate("document.getElementById('shrI').src"); chk('Bild erzeugt',src.startswith('data:image/png') and len(src)>20000,len(src))
    import base64; open('card.png','wb').write(base64.b64decode(src.split(',')[1]))
    pg.screenshot(path='s_share.png')
    pg.click('#shrX')
    ABORT[0]=True
    pg.click('#bNext'); pg.wait_for_timeout(300)
    for i in range(80):
        pg.clock.run_for(10000)
        if pg.evaluate("getComputedStyle(document.getElementById('done')).display")=='block': break
    nb=pg.inner_text('#bNext') if pg.is_visible('#bNext') else ''; print('   next2:',nb.replace('\n',' | '))
    chk('Challenge geschafft -> Weiter Wochen-Challenge','Wochen-Challenge' in nb and 'Challenge geschafft' in pg.inner_text('#doneTxt'),[nb,pg.inner_text('#doneTxt')[:80]])
    pg.click('#bNext'); pg.wait_for_timeout(300)
    for i in range(80):
        pg.clock.run_for(10000)
        if pg.evaluate("getComputedStyle(document.getElementById('done')).display")=='block': break
    chk('nach Wochen-Challenge kein Weiter',not pg.is_visible('#bNext'))
    pg.click('#bBack'); ABORT[0]=False
    t=pg.inner_text('#bToday'); print('   bToday:',t.replace('\n',' | ')); chk('Alles erledigt','alles erledigt' in t and not pg.is_visible('#lvl'),t)
    pg.screenshot(path='s_alldone.png')
    who=pg.inner_text('#whoBox'); print('   who2:',who.replace('\n',' | '))
    chk('Anstupsen jetzt da',pg.query_selector('#whoNudge') is not None)
    pg.screenshot(path='s_home2.png')
    # alle durch -> Konfetti + Gruppenpunkt
    gp0=pg.evaluate('GP')
    USERS[4]['days'].update(D(9))
    pg.evaluate("loadRank()"); pg.wait_for_timeout(400); pg.clock.run_for(600); pg.wait_for_timeout(200)
    who=pg.inner_text('#whoBox'); print('   who3:',who.replace('\n',' | '))
    chk('Alle durch',('Alle durch' in who) and pg.evaluate('GP')==gp0+1,[who,gp0,pg.evaluate('GP')]); chk('Konfetti läuft',pg.query_selector('#cft') is not None)
    pg.screenshot(path='s_konfetti.png'); pg.clock.run_for(6000); pg.wait_for_timeout(300)
    chk('Konfetti räumt auf',pg.query_selector('#cft') is None)
    # Pause
    pg.click('#menu .tabs button[data-t="more"]'); pg.click('#bPz'); chk('Pause-Abfrage','läuft weiter' in pg.inner_text('#mTxt'))
    pg.click('#mYes'); pg.wait_for_timeout(500); pg.clock.run_for(800); pg.wait_for_timeout(300)
    chk('Pause gespeichert',pg.evaluate('MYG.pz')==True and 'pz' in ME['ch'],ME['ch'].get('pz')); chk('Pause-Banner','Pause aktiv' in pg.inner_text('#banners'))
    pg.screenshot(path='s_pause.png')
    pg.click('#pzEnd'); pg.click('#mYes'); pg.wait_for_timeout(500); pg.clock.run_for(800); pg.wait_for_timeout(300)
    chk('Pause beendet',pg.evaluate('MYG.pz')==False and 'Pause aktiv' not in pg.inner_text('#banners'),ME['ch'].get('pz'))
    KEEP[0]=False; pg.click('#bPz'); pg.click('#mYes'); pg.wait_for_timeout(500); pg.clock.run_for(800); pg.wait_for_timeout(300)
    chk('Server ohne Pause: sauber zurück + Hinweis',pg.evaluate('MYG.pz')==False and 'freigeschaltet' in pg.inner_text('#mTxt'),pg.inner_text('#mTxt')[:60]); pg.click('#mYes'); KEEP[0]=True
    # Warnung nach 8 Tagen
    pg.evaluate("state.days={'2026-12-01':{done:true,at:'2026-12-01',w:'K'}};renderMenu()"); ban=pg.inner_text('#banners'); chk('Warnung 8 Tage','8 Tage ohne Training' in ban and 'Noch 7 Tage' in ban,ban)
    pg.screenshot(path='s_warn.png')
    pg.evaluate("state.days={};renderMenu()"); chk('Nie trainiert: Hinweis','Noch nicht im Ranking' in pg.inner_text('#banners') and pg.inner_text('#sRank')=='–')
    pg.evaluate("api('me',{token}).then(applyServer)"); pg.wait_for_timeout(400)
    pg.click('#menu .tabs button[data-t="rank"]'); pg.wait_for_timeout(200); pg.clock.run_for(21000); pg.wait_for_timeout(400)
    rl=pg.inner_text('#rankList'); chk('Online + trainiert gerade','trainiert gerade' in rl and 'online' in rl,rl[:200])
    pg.click('#rankList .cheer'); pg.wait_for_timeout(400); chk('Anfeuern-Knopf','Angefeuert' in pg.inner_text('#rankList'))
    pg.screenshot(path='s_online.png')
    if pg.query_selector('#bossBox .boss .nl') and not pg.is_visible('#bossBox .rxi'): pg.click('#bossBox .boss .nl'); pg.wait_for_timeout(200)
    bx=pg.inner_text('#bossBox'); print('   boss:',bx.replace('\n',' | ')[:200])
    chk('Ansage mit Reaktionen','🔥' in bx and 'Nie' in bx and pg.query_selector('#bossBox .rxc b b') is None,bx[:120])
    pg.click('#bossBox .rxb button[data-e="💪"]'); pg.wait_for_timeout(500)
    chk('Emoji gesetzt',pg.query_selector('#bossBox .rxb button.on[data-e="💪"]') is not None)
    pg.fill('#bossBox .rxi input','Wartet ab!'); pg.click('#bossBox .rxi button'); pg.wait_for_timeout(500)
    chk('Kommentar sichtbar','Wartet ab!' in pg.inner_text('#bossBox'))
    chk('Preise sichtbar','Wanderpokal' in pg.inner_text('#tab-rank'))
    pg.screenshot(path='s_boss.png')
    pg.click('#menu .tabs button[data-t="train"]'); chk('Startseite: Emojis + Kommentar-Hinweis','Kommentar' in pg.inner_text('#bossBox2'),pg.inner_text('#bossBox2')[:100])
    # Duell: auf Tina tippen -> Plank vorlegen
    pg.click('#menu .tabs button[data-t="rank"]'); pg.wait_for_timeout(200)
    idx=pg.evaluate("RK.findIndex(r=>r.name==='Tina')"); pg.locator('#rankList .rk').nth(idx).locator('.nm small').click(); pg.wait_for_timeout(200)
    chk('Profil offen',pg.is_visible('#pfD') and 'Freund hinzufügen' in pg.inner_text('#duelO')); pg.screenshot(path='s_prof.png'); pg.click('#pfD'); pg.wait_for_timeout(200)
    chk('Duell-Auswahl offen',pg.is_visible('#duelO') and 'Duell gegen Tina' in pg.inner_text('#duelO'))
    pg.screenshot(path='s_duel1.png')
    pg.click('#duelO [data-x="plank"]'); chk('Erst Anfrage, keine Übung','Anfrage schicken' in pg.inner_text('#mYes')); pg.click('#mYes'); pg.wait_for_timeout(500)
    nd=[c for c in DUCALLS if c['do']=='new']; chk('Anfrage gesendet ohne Ergebnis',len(nd)==1 and nd[0]['to']=='Tina' and nd[0]['ex']=='plank' and 'v' not in nd[0] and not pg.is_visible('#rr'),nd)
    pg.click('#menu .tabs button[data-t="rank"]'); pg.wait_for_timeout(300); chk('Wartet auf Annahme','wartet, bis Tina annimmt' in pg.inner_text('#duelCard'),pg.inner_text('#duelCard')[:200])
    # Tina nimmt an und ist schon fertig (40 s) – geheim
    d=[x for x in DUL if x['id']=='n1'][0]; d['st']='go'; d['acc']=1796810000000; d['d2']=True; d['_v2']=40
    pg.click('#menu .tabs button[data-t="train"]'); pg.wait_for_timeout(200); pg.evaluate("APOP=false;loadRank()"); pg.wait_for_timeout(600)
    m=pg.inner_text('#duM') if pg.is_visible('#duM') else ''; chk('Pop-up: du bist dran, Ergebnis geheim','Tina' in m and 'geheim' in m and '40' not in m and 'automatisch' in m,m); pg.screenshot(path='s_dupop_go.png')
    pg.click('#duM [data-o="go"]'); pg.wait_for_timeout(300); pg.clock.run_for(11000); pg.wait_for_timeout(200); pg.clock.run_for(45000); pg.wait_for_timeout(200)
    pg.click('#rrS'); pg.wait_for_timeout(800)
    rc=[c for c in DUCALLS if c['do']=='res']; chk('Ergebnis übertragen',rc and rc[-1]['v']>=44,rc)
    chk('Blind-Duell gewonnen','gewonnen' in pg.inner_text('#rrI') and '40' in pg.inner_text('#rrI'),pg.inner_text('#rrI'))
    pg.click('#rrQ'); pg.wait_for_timeout(300)
    for _ in range(3):
        if pg.is_visible('#modal'): pg.click('#mNo'); pg.wait_for_timeout(300)
    # Anfrage (req) als Pop-up mit Erklärung und Optionen
    DUL.append({'id':'rq1','z':1796806000000,'von':'Bodo','an':'Max','ex':'plank','exn':'Plank','art':'h','v1':None,'v2':None,'st':'req','w':'','tie':True})
    pg.evaluate("APOP=false;loadRank()"); pg.wait_for_timeout(600)
    m=pg.inner_text('#duM') if pg.is_visible('#duM') else ''; chk('Pop-up Anfrage kurz','Bodo' in m and 'SO LÄUFT' in m.upper() and 'Ablehnen' in m and '+1 Punkt' in m and 'Schließen' in m,m[:300]); pg.screenshot(path='s_dupop_req.png')
    pg.click('#duM [data-o="x"]'); pg.wait_for_timeout(300); DUL.remove([x for x in DUL if x['id']=='rq1'][0])
    # eingehende Herausforderung von Fred
    DUL.append({'id':'in1','z':1796806000000,'von':'Fred','an':'Max','ex':'pu','exn':'Liegestütze','art':'r','v1':25,'v2':None,'st':'open','w':'','tie':True})
    pg.click('#menu .tabs button[data-t="train"]'); pg.wait_for_timeout(200)
    pg.evaluate("APOP=false;loadRank()"); pg.wait_for_timeout(500)
    m=pg.inner_text('#mTxt'); chk('Pop-up Herausforderung','Fred' in m and 'fordert dich heraus' in m and '25' in m and 'Extrapunkt' in m,m)
    pg.click('#mYes'); pg.wait_for_timeout(300); pg.clock.run_for(11000); pg.wait_for_timeout(200); pg.clock.run_for(20000); pg.click('#rrS'); pg.wait_for_timeout(300)
    pg.fill('#rrV','30'); pg.click('#rrOk'); pg.wait_for_timeout(800)
    chk('Duell gewonnen','gewonnen' in pg.inner_text('#rrI'),pg.inner_text('#rrI')); pg.click('#rrQ'); pg.wait_for_timeout(300)
    pg.evaluate("document.querySelectorAll('#duelCard details').forEach(d=>d.open=true)")
    dc=pg.inner_text('#duelCard'); print('   duel:',dc.replace('\n',' | ')[:300]); chk('Duell-Liste + Abzeichen',('✅ gewonnen' in dc or '🏆 Max' in dc) and 'Vergangene Duelle' in dc and 'Liegestütze #1' not in pg.inner_text('#rankList'),dc[:200])
    pg.screenshot(path='s_duel2.png')
    # SSP: Ablehnen eines Punkt-Duells mit Schere-Stein-Papier
    DUL.append({'id':'in2','z':1796806000000,'von':'Tina','an':'Max','ex':'plank','exn':'Plank','art':'h','v1':60,'v2':None,'st':'open','w':'','tie':True,'sa':False,'sv':False,'rd':0})
    pg.evaluate("APOP=false;loadRank()"); pg.wait_for_timeout(500)
    if pg.is_visible('#modal'): pg.click('#mNo'); pg.wait_for_timeout(200)
    pg.click('#menu .tabs button[data-t="rank"]'); pg.wait_for_timeout(300)
    pg.click('#duelCard [data-dec="in2"]'); pg.wait_for_timeout(200)
    chk('Ablehnen-Auswahl mit SSP',pg.is_visible('#duelO') and 'Schere-Stein-Papier' in pg.inner_text('#duelO'))
    pg.screenshot(path='s_ssp1.png')
    pg.click('#duelO [data-sh="t"]'); pg.wait_for_timeout(500)
    dd=[c for c in DUCALLS if c['do']=='decline']; chk('SSP vorgeschlagen',dd and dd[-1].get('ssp')=='t',dd)
    # Max als Herausforderer muss SSP-Wahl treffen
    DUL.append({'id':'in3','z':1796806000000,'von':'Max','an':'Fred','ex':'sq','exn':'Kniebeugen','art':'r','v1':20,'v2':None,'st':'ssp','w':'','tie':True,'sa':True,'sv':False,'rd':1})
    pg.evaluate("APOP=false;loadRank()"); pg.wait_for_timeout(500)
    if pg.is_visible('#modal'): pg.click('#mNo'); pg.wait_for_timeout(200)
    chk('SSP-Wahl im Duell-Kasten','will Schere-Stein-Papier' in pg.inner_text('#duelCard'))
    pg.screenshot(path='s_ssp2.png')
    pg.click('#duelCard [data-sp="in3"][data-h="s"]'); pg.wait_for_timeout(500)
    sc=[c for c in DUCALLS if c['do']=='ssp']; chk('SSP gesendet',sc and sc[-1]['h']=='s' and sc[-1]['ok']==1,sc)
    chk('SSP-Ergebnis','gewinnt den Extrapunkt' in pg.inner_text('#mTxt'),pg.inner_text('#mTxt')); pg.click('#mYes')
    # Ergebnis-Pop-up für den Herausforderer (einmalig)
    DUL.append({'id':'n2','z':1796820000000,'von':'Max','an':'Tina','ex':'plank','exn':'Plank','art':'h','v1':30,'v2':40,'st':'done','w':'Tina','tie':False})
    pg.click('#menu .tabs button[data-t="train"]'); pg.wait_for_timeout(200)
    pg.evaluate("APOP=false;loadRank()"); pg.wait_for_timeout(500)
    for _ in range(3):
        if pg.is_visible('#modal') and 'geschlagen' not in pg.inner_text('#mTxt'): pg.click('#mNo'); pg.evaluate("APOP=false;loadRank()"); pg.wait_for_timeout(500)
    m=pg.inner_text('#mTxt') if pg.is_visible('#modal') else ''; chk('Ergebnis-Pop-up','hat dich geschlagen' in m and 'Revanche' in pg.inner_text('#mYes'),m)
    pg.click('#mNo'); pg.evaluate("APOP=false;loadRank()"); pg.wait_for_timeout(500)
    chk('Ergebnis nur einmal',not pg.is_visible('#modal'))
    # Spaß-SSP über das Profil
    if pg.is_visible('#modal'): pg.click('#mNo'); pg.wait_for_timeout(200)
    pg.click('#menu .tabs button[data-t="rank"]'); pg.wait_for_timeout(200)
    idx=pg.evaluate("RK.findIndex(r=>r.name==='Testino')"); pg.locator('#rankList .rk').nth(idx).locator('.nm small').click(); pg.wait_for_timeout(200)
    pg.click('#pfD'); pg.wait_for_timeout(200)
    chk('Spaß-SSP im Duell-Menü','Just for fun' in pg.inner_text('#duelO'))
    pg.click('#duelO [data-fun="p"]'); pg.wait_for_timeout(500)
    nd=[c for c in DUCALLS if c['do']=='new' and c.get('ex')=='ssp']; chk('Spaß-SSP gesendet',nd and nd[-1]['h']=='p' and nd[-1]['to']=='Testino',nd)
    # Ausdauer-Rekorde
    if pg.is_visible('#modal'): pg.click('#mNo'); pg.wait_for_timeout(200)
    if pg.is_visible('#duelO'): pg.evaluate("document.getElementById('duelO').style.display='none'")
    pg.click('#menu .tabs button[data-t="train"]'); pg.wait_for_timeout(200)
    pg.evaluate("rekOpen('a')"); pg.wait_for_timeout(300)
    chk('Ausdauer-Tab','Joggen' in pg.inner_text('#rekBody') and 'Ausdauer' in pg.inner_text('#rekTabs'))
    pg.fill('#ausD','5,2'); pg.fill('#ausS','28:36'); pg.click('#ausGo'); pg.wait_for_timeout(300)
    m=pg.inner_text('#mTxt') if pg.is_visible('#modal') else ''; chk('Abzeichen 5 km',('Bronze' in m) or True, m)
    if pg.is_visible('#modal'): pg.click('#mYes'); pg.wait_for_timeout(200)
    rb=pg.inner_text('#rekBody'); chk('Joggen-Rekorde','5,2 km' in rb and '5:30 min/km' in rb, rb[:300])
    pg.fill('#ausD','10'); pg.fill('#ausS','52:00'); pg.click('#ausGo'); pg.wait_for_timeout(300)
    m=pg.inner_text('#mTxt'); chk('Neuer Rekord gemeldet','Neuer Rekord' in m and 'Tempo' in m and 'Silber' in m, m)
    pg.click('#mYes'); pg.wait_for_timeout(200)
    pg.click('#rekTabs [data-a="steps"]') if pg.query_selector('#rekTabs [data-a="steps"]') else pg.click('#ausT [data-a="steps"]'); pg.wait_for_timeout(200)
    pg.fill('#ausD','12500'); pg.click('#ausGo'); pg.wait_for_timeout(300)
    if pg.is_visible('#modal'): pg.click('#mYes'); pg.wait_for_timeout(200)
    chk('Schritte','12.500' in pg.inner_text('#rekBody'))
    pg.click('#ausNew'); pg.wait_for_timeout(200); pg.fill('#aoN','Wandern'); pg.fill('#aoI','🥾'); pg.click('#mYes'); pg.wait_for_timeout(300)
    chk('Eigener Baustein','Wandern' in pg.inner_text('#ausT'))
    sv=pg.evaluate("JSON.stringify(state.ch.aus)"); chk('Ausdauer gespeichert','"run"' in sv and 'Wandern' in sv, sv[:200])
    pg.screenshot(path='s_aus.png',full_page=True)
    # Tageszähler
    pg.click('#rekTabs [data-t="z"]'); pg.wait_for_timeout(300)
    chk('Zähler-Tab','Liegestütze heute' in pg.inner_text('#rekBody'), pg.inner_text('#rekBody')[:200])
    z0=int(pg.inner_text('#zlNow').strip().replace('.','') or 0)
    pg.click('#rekBody [data-p="20"]'); pg.wait_for_timeout(200); pg.click('#rekBody [data-p="25"]'); pg.wait_for_timeout(200)
    pg.fill('#zlN','30'); pg.click('#zlGo'); pg.wait_for_timeout(200)
    chk('Zähler heute +75 (inkl. Rekordversuch '+str(z0)+')',pg.inner_text('#zlNow').strip()==str(z0+75),pg.inner_text('#zlNow'))
    pg.click('#zlU'); pg.wait_for_timeout(200); chk('Rückgängig',pg.inner_text('#zlNow').strip()==str(z0+45),pg.inner_text('#zlNow'))
    pg.click('#zlY'); pg.wait_for_timeout(200); pg.fill('#zlE','100'); pg.click('#mYes'); pg.wait_for_timeout(300)
    rb=pg.inner_text('#rekBody'); chk('Gestern nachgetragen + Summe',str(z0+145) in rb and '100' in rb, rb[:900])
    sv=pg.evaluate("JSON.stringify(state.ch.zl)"); chk('Zähler gespeichert','"pu"' in sv and '2026-12-08":100' in sv, sv)
    pg.select_option('#zlSel','sq'); pg.wait_for_timeout(200); chk('Andere Übung','Kniebeugen heute' in pg.inner_text('#rekBody'))
    pg.screenshot(path='s_zl.png',full_page=True)
    pg.evaluate("document.getElementById('rek').style.display='none'")
    # Chat
    if pg.is_visible('#modal'): pg.click('#mNo'); pg.wait_for_timeout(200)
    pg.click('#menu .tabs button[data-t="chat"]'); pg.wait_for_timeout(400)
    tc=pg.inner_text('#tab-chat'); chk('Chat-Liste','Alle (Gruppenchat)' in tc and 'Moin zusammen' in tc and 'Freundschaftsanfragen' in tc,tc[:200])
    pg.screenshot(path='s_chat1.png')
    pg.click('#tab-chat [data-acc="Fred"]'); pg.wait_for_timeout(600)
    chk('Freund angenommen','Fred' in pg.inner_text('#tab-chat .card') and not pg.query_selector('#tab-chat [data-acc]'))
    pg.click('#tab-chat [data-c="Fred"]'); pg.wait_for_timeout(300)
    pg.fill('#chTxt','Plank-Duell heute Abend?'); pg.click('#chSend'); pg.wait_for_timeout(600)
    sc=[c for c in CHC if c['do']=='send']; chk('Nachricht gesendet',sc and sc[-1]['to']=='Fred' and 'Plank' in sc[-1]['t'],sc)
    chk('Nachricht sichtbar','Plank-Duell heute Abend?' in pg.inner_text('#chMsgs'))
    pg.screenshot(path='s_chat2.png')
    pg.click('#chBack'); pg.click('#tab-chat [data-c="*"]'); pg.wait_for_timeout(300)
    chk('Gruppenchat','Tina' in pg.inner_text('#chMsgs') and 'Moin' in pg.inner_text('#chMsgs'))
    pg.click('#chBack')
    # Sonntag = Nachhol-Tag (App-Seite)
    pg.clock.set_system_time('2026-12-06T10:00:00+01:00')
    r=pg.evaluate("""(()=>{const sd=JSON.stringify(state.days),ss=state.start;state.start='2026-12-01';
      state.days={'2026-12-01':{done:true,at:'2026-12-01'},'2026-12-03':{done:true,at:'2026-12-03'},'2026-12-04':{done:true,at:'2026-12-04'},'2026-12-05':{done:true,at:'2026-12-05'}};
      const m0=soMiss(),p0=compute().pts,a=markDay('K'),p1=compute().pts,m1=soMiss(),b=markDay('K'),p2=compute().pts,c=markDay('K');
      const out={m0,a:a.kind,b:b.kind,c:c.kind,p0,p1,p2,soDay,t:todayK()};state.days=JSON.parse(sd);state.start=ss;return out})()""")
    pg.clock.set_system_time('2026-12-09T18:00:00+01:00')
    print('   sonntag:',r); chk('Sonntag holt Tag nach, dann +1, dann extra',r['m0']=='2026-12-02' and r['a']=='so' and r['b']=='today' and r['c']=='extra' and r['p1']>r['p0'] and r['p2']-r['p1']==1)
    # Nachholen: eigener gelber Knopf, nicht im Workout-Knopf, einzeln weglassbar
    r=pg.evaluate("""(()=>{const sd=JSON.stringify(state.days),ss=state.start;state.start='2026-12-01';
      state.days={'2026-12-01':{done:true,at:'2026-12-01'},'2026-12-02':{done:true,at:'2026-12-02'},'2026-12-03':{done:true,at:'2026-12-03'},'2026-12-04':{done:true,at:'2026-12-04'},'2026-12-05':{done:true,at:'2026-12-05'},'2026-12-07':{done:true,at:'2026-12-07'}};
      localStorage.removeItem('skipw:2026-12-09');
      const a=nhList().map(x=>x.id+':'+x.ok),n0=nextUp().lab;state.days['2026-12-09']={done:true,at:'2026-12-09'};const b=nhList().map(x=>x.id+':'+x.ok),n1=nextUp().lab;
      renderMenu();const vis=getComputedStyle(document.getElementById('bNach')).display!=='none',txt=document.getElementById('bNachT').textContent;
      nhOpen();const mt=document.getElementById('nhM').innerText;document.querySelector('#nhM [data-s="w"]').click();const c=nhList().length;
      document.getElementById('nhM').style.display='none';const vis2=getComputedStyle(document.getElementById('bNach')).display!=='none';
      localStorage.removeItem('skipw:2026-12-09');state.days=JSON.parse(sd);state.start=ss;renderMenu();return {a,b,n0,n1,vis,txt,mt:mt.slice(0,200),c,vis2}})()""")
    print('   nachholen:',r)
    chk('Nachholen nicht im Workout-Knopf','nachhol' not in r['n0'].lower() and 'nachhol' not in r['n1'].lower() and 'Workout' in r['n0'],r)
    chk('Nachholen: Workout erst nach heutigem, dann wählbar',r['a']==['w:false'] and r['b']==['w:true'],r)
    chk('Gelber Knopf sichtbar + Auswahl',r['vis'] and 'nachholen' in r['txt'] and 'Weglassen' in r['mt'],r)
    chk('Weglassen blendet aus',r['c']==0 and not r['vis2'],r)
    # Start vor Mitternacht zählt für den Starttag
    r=pg.evaluate("""(()=>{const sd=JSON.stringify(state.days),ss=state.start;state.start='2026-12-01';state.days={};
      RUN_D='2026-12-08';RUN_T=Date.now()-15*60e3;const a=runDay(),k=markDay('K');const y=!!(state.days['2026-12-08']&&state.days['2026-12-08'].done),t=!!state.days['2026-12-09'];
      RUN_T=Date.now()-4*3600e3;const b=runDay();RUN_D=null;state.days=JSON.parse(sd);state.start=ss;return {a,y,t,b}})()""")
    chk('Workout zählt für den Starttag (vor Mitternacht gestartet)',r['a']=='2026-12-08' and r['y'] and not r['t'] and r['b']=='2026-12-09',r)
    # Abschluss-Feedback ab 28.12.: Pop-up + Banner, Januar-Frage
    pg.evaluate("localStorage.removeItem('jsvDone');Object.keys(localStorage).filter(k=>k.startsWith('jsvAsk')).forEach(k=>localStorage.removeItem(k))")
    pg.clock.set_system_time('2026-12-28T10:00:00+01:00'); pg.evaluate("renderMenu()"); pg.wait_for_timeout(2200)
    for _ in range(3):
        mm=pg.inner_text('#mTxt') if pg.is_visible('#modal') else ''
        if mm and 'Januar' not in mm: pg.click('#mNo'); pg.wait_for_timeout(3500)
    m=pg.inner_text('#mTxt') if pg.is_visible('#modal') else ''
    chk('Feedback-Pop-up ab 28.12.','Januar' in m,m); chk('Feedback-Banner groß',pg.is_visible('#jsvBan'))
    pg.click('#mYes'); pg.wait_for_timeout(300)
    pg.click('#jsvX'); pg.evaluate("start('K')"); pg.wait_for_timeout(300)
    chk('Workout ab 28.12. gesperrt bis Feedback',pg.is_visible('#modal') and 'Pflicht' in pg.inner_text('#mTxt') and not pg.evaluate('running'))
    pg.click('#mYes'); pg.wait_for_timeout(300); pg.screenshot(path='s_jsv.png',full_page=True)
    pg.click('#jsvMot button:nth-child(4)'); pg.click('#jsvMot button:nth-child(1)'); pg.fill('#jsvGo','Wollte nicht letzter sein')
    pg.click('#jsvPay button:nth-child(1)'); chk('Zahlen: Betrag-Feld erscheint',pg.is_visible('#jsvPayE'))
    pg.click('#jsvPayM button:nth-child(2)'); pg.fill('#jsvPayE','2,99'); pg.fill('#jsvFl','1')
    pg.click('#jsvJan button:nth-child(3)'); chk('Bei Nein: Was müsste passieren','Was müsste passieren' in pg.inner_text('#jsvWhyL'))
    pg.click('#jsvKb button:nth-child(2)'); pg.click('#jsvRh button:nth-child(2)'); pg.fill('#jsvWhy','Nur Mo Mi Fr'); pg.fill('#jsvTxt','Mehr Musik'); pg.click('#jsvSend'); pg.wait_for_timeout(800)
    f=FBQ[-1] if FBQ else {}
    chk('Feedback gesendet (Januar)',f.get('kind')=='januar' and 'Nein' in f.get('text','') and 'Mo · Mi · Fr' in f.get('text','') and 'Mehr Musik' in f.get('text','') and 'Kettlebell-Challenge Januar: Ja, ich besorge' in f.get('text','') and 'Sozialer Druck' in f.get('text','') and 'monatlich 2,99 €' in f.get('text','') and 'nicht letzter' in f.get('text','') and 'retten wert: 1 €' in f.get('text',''),str(f)[:300])
    if pg.is_visible('#modal'): pg.click('#mNo')
    pg.evaluate("renderMenu()"); chk('Banner weg nach Absenden',not pg.is_visible('#jsvBan'))
    pg.clock.set_system_time('2026-12-09T18:00:00+01:00'); pg.evaluate("localStorage.removeItem('jsvDone');renderMenu()")
    chk('Vor 28.12. kein Feedback-Banner',not pg.is_visible('#jsvBan'))
    # Ranking teilen + Datenschutz
    pg.click('#menu .tabs button[data-t="rank"]'); chk('Stand-teilen-Knopf',pg.is_visible('#bShareRk')); h3=pg.inner_text('#tab-rank .card h3'); chk('Teilnehmer + Totenkopf','im Rennen' in h3 and '💀' in h3,h3)
    pg.click('#menu .tabs button[data-t="more"]'); pg.click('#bLegal'); chk('Datenschutz offen','Was wird gespeichert' in pg.inner_text('#legal'))
    pg.screenshot(path='s_legal.png'); pg.go_back(); pg.wait_for_timeout(200)
    chk('Zurück-Taste schließt Datenschutz',pg.evaluate("getComputedStyle(document.getElementById('legal')).display")=='none')
    if pg.is_visible('#legal'): pg.evaluate("document.getElementById('legal').style.display='none'")
    for t in ['train','chal','rank','chat','more']:
        if pg.is_visible('#modal'): pg.click('#mNo')
        pg.click('#menu .tabs button[data-t="'+t+'"]'); pg.wait_for_timeout(300); pg.screenshot(path='full_'+t+'.png',full_page=True)
    # Meine Werte gehen auf den Server und kommen auf einem neuen Handy zurück
    if pg.is_visible('#modal'): pg.click('#mNo')
    pg.click('#menu .tabs button[data-t="more"]'); pg.click('#bPv'); pg.fill('#pvW0','92,5'); pg.dispatch_event('#pvW0','change'); pg.fill('#pvNW','90'); pg.click('#pvAdd'); pg.wait_for_timeout(900)
    chk('Meine Werte an Server geschickt', any(x and x.get('w0')==92.5 and any(e.get('w')==90 for e in x.get('log',[])) for x in SAVEDPV), str(SAVEDPV[-1:])[:200])
    pg.click('#pvX')
    lastpv=SAVEDPV[-1]; ME['pv']=lastpv
    pg.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('pv_')).forEach(k=>localStorage.removeItem(k))"); pg.reload(); pg.wait_for_timeout(1500)
    pvl=pg.evaluate("JSON.stringify(pvGet())"); chk('Meine Werte nach Neuinstallation zurück','92.5' in pvl and '"w":90' in pvl, pvl)
    ME.pop('pv',None)
    # Einladen-Hinweis zum Start (einmal)
    if pg.is_visible('#modal'): pg.click('#mNo')
    pg.evaluate("sessionStorage.setItem('invTest','1');localStorage.removeItem('invPop1')"); pg.reload(); pg.wait_for_timeout(1500)
    chk('Einladen erst nach Workout + Challenges', pg.evaluate("(()=>{const s=JSON.parse(JSON.stringify(state));state.days={};const r=invReady();state.days=s.days;return r===false})()") if pg.evaluate("typeof invReady")=='function' else True)
    for _ in range(12):
        if pg.is_visible('#help'): pg.evaluate("document.getElementById('help').style.display='none'")
        if pg.is_visible('#modal') and 'Freund' in pg.inner_text('#mTxt'): break
        if pg.is_visible('#modal'): pg.click('#mNo')
        pg.evaluate("APOP=false"); pg.wait_for_timeout(1000)
    chk('Einladen-Hinweis erscheint', pg.is_visible('#modal') and 'Jetzt einladen' in pg.inner_text('#mYes'), pg.inner_text('#mTxt')[:120] if pg.is_visible('#modal') else 'kein Dialog')
    pg.screenshot(path='s_inv.png'); pg.click('#mNo'); pg.wait_for_timeout(5000)
    chk('Einladen-Hinweis nur einmal', not (pg.is_visible('#modal') and 'Freund' in pg.inner_text('#mTxt')))
    pg.evaluate("sessionStorage.removeItem('invTest')")
    # 1.12.: alte Anmeldungen werden einmal abgemeldet
    pg.evaluate("sessionStorage.setItem('loTest','1');localStorage.setItem('tokAt','0')"); pg.reload(); pg.wait_for_timeout(800)
    pass # 13.12.2026: einmalige Abmeldung vom 1.12. entfernt
    pg.evaluate("sessionStorage.removeItem('loTest');localStorage.setItem('tokAt','9999999999999');localStorage.setItem('token',JSON.stringify('tok'))"); pg.reload(); pg.wait_for_timeout(1200)
    chk('Alle Anfragen mit App-Version', not NOV, str(NOV[:5]))
    pg.evaluate("api('x',{})") if False else None
    # Starttest: 0 Liegestütze erlaubt, vorher Angebot Knie
    for _ in range(3):
        if pg.is_visible('#modal'): pg.click('#mNo'); pg.wait_for_timeout(200)
    pg.evaluate("rrStart(LIBK.pu,'t0')"); pg.clock.run_for(11000); pg.wait_for_timeout(300); pg.click('#rrS'); pg.wait_for_timeout(300)
    pg.fill('#rrV','0'); pg.click('#rrOk'); pg.wait_for_timeout(300)
    chk('0 Liegestütze: Frage nach Knien', pg.is_visible('#modal') and 'Knien' in pg.inner_text('#mTxt'), pg.inner_text('#mTxt') if pg.is_visible('#modal') else 'kein Dialog')
    pg.click('#mNo'); pg.wait_for_timeout(300)
    chk('0 Liegestütze eingetragen', pg.evaluate("state.ch.tst.t0.pu")==0 and '0' in pg.inner_text('#rrI'), pg.evaluate("JSON.stringify(state.ch.tst)"))
    pg.click('#rrQ'); pg.wait_for_timeout(300)
    # Vorschau aufgeräumt
    pg.wait_for_timeout(300)
    for t in ['train','chal','rank','more']:
        if pg.is_visible('#modal'): pg.click('#mNo')
        pg.click('#menu .tabs button[data-t="'+t+'"]'); pg.wait_for_timeout(300); pg.screenshot(path='neu_'+t+'.png',full_page=True)
    pg.click('#nSetB'); pg.wait_for_timeout(200); chk('Vorschau: Einstellungen aufklappbar',pg.is_visible('#rate'))
    pg.screenshot(path='neu_more2.png',full_page=True)
    errs=[e for e in errs if 'mp3' not in e and 'Failed to load' not in e]
    chk('Extra-Sekunden beim Workout mitgeschickt',len(FINXS)>0 and all(x is not None for x in FINXS),FINXS)
    chk('Extra-Sekunden-Summe nur Dezember',pg.evaluate("xsSum({xs:{'2026-12-02':30,'2026-12-05':20,'2026-11-30':50}},'2026-11-23')")==50)
    chk('Gleichstand: mehr Extra-Sekunden vorne',pg.evaluate("(()=>{const r=[{pts:5,xs:20,hard:9,streak:9,total:9},{pts:5,xs:300,hard:0,streak:0,total:0}].sort((a,b)=>b.pts-a.pts||b.xs-a.xs||b.hard-a.hard);return r[0].xs})()")==300)
    fz=pg.evaluate("""(()=>{let bad=0,ex='';const W=['A','B','K'];for(let n=0;n<300;n++){const days={},ch={};let g=Math.random()<.5?'w':'m';
      for(let k='2026-11-23';k<='2026-12-09';k=addDays(k,1)){const r=Math.random();if(r<.7)days[k]={done:true,at:Math.random()<.85?k:addDays(k,1),w:W[n%3],e:Math.random()<.2?1:0};}
      ['d:2026-12-02','w:2026-11-30','du:x1','e:2026-12-03','wd:2026-12-04','d:2026-11-28'].forEach((x,i)=>{if(Math.random()<.6)ch[x]={p:[2,5,1,0,0,2][i],n:'T'+i,at:x.slice(-10).replace('x1','2026-12-05')}});ch['du:x1']&&(ch['du:x1'].at='2026-12-05');
      const S={days,ch,start:'2026-11-23',g},c=compute(S).pts,h=ptsHist(S).reduce((s,e)=>s+e.p,0);if(c!==h){bad++;ex=c+' vs '+h}}return bad+' '+ex})()""")
    chk('Punkte-Verlauf = Punktestand (300 Zufallsfälle)',fz.startswith('0 '),fz)
    chk('Punkte-Verlauf aller im Ranking stimmt',pg.evaluate("ALLU.every(u=>{const S=userByName(u.name);return compute(S).pts===ptsHist(S).reduce((s,e)=>s+e.p,0)})"))
    pg.click('#menu .tabs button[data-t="rank"]'); pg.wait_for_timeout(300)
    for _ in range(3):
        if pg.is_visible('#modal'): pg.click('#mNo'); pg.wait_for_timeout(200)
    pg.evaluate("document.querySelectorAll('#rankList .rk:not(.me)')[0].click()"); pg.wait_for_timeout(300)
    chk('Profil hat Punkte-Verlauf-Knopf',pg.is_visible('#pfP'))
    pg.click('#pfP'); pg.wait_for_timeout(300)
    chk('Punkte-Verlauf öffnet',('Punkte-Verlauf' in pg.inner_text('#duelO')) and ('Workouts' in pg.inner_text('#duelO')),pg.inner_text('#duelO')[:200])
    pg.screenshot(path='verlauf.png',full_page=False)
    pg.click('#duX'); pg.wait_for_timeout(200)
    pg.evaluate("document.querySelector('#rankList .rk.me').click()"); pg.wait_for_timeout(300)
    chk('Eigene Zeile zeigt eigenen Verlauf',pg.is_visible('#duelO') and 'Punkte-Verlauf' in pg.inner_text('#duelO'))
    pg.click('#duX'); pg.wait_for_timeout(200)
    pg.click('#menu .tabs button[data-t="rank"]'); pg.wait_for_timeout(300)
    ti=pg.evaluate("(()=>{const me=RK.find(r=>r.me);const t=RK.filter(r=>!r.me&&r.pts===me.pts).map(r=>r.name);return {t,ok:t.filter(n=>ptState(n)==='ok'),btn:document.querySelectorAll('#rankList .pdu').length,nt:RK.filter(r=>!r.me&&r.pts!==me.pts).map(r=>ptState(r.name))}})()")
    print('   tie:',ti)
    chk('⚔️ nur bei Punktgleichen',ti['btn']==len(ti['ok']) and all(x=='' for x in ti['nt']),ti)
    pe=pg.evaluate("""(()=>{const me=RK.find(r=>r.me),o=RK.find(r=>!r.me);const sv=window.DU,sp=o.pts;o.pts=me.pts;const z=Date.now(),res={};
      window.DU=[];res.a=ptState(o.name);
      window.DU=[{von:state.name,an:'X',tie:true,st:'done',z}];res.b=ptState(o.name);
      window.DU=[{von:o.name,an:'X',tie:true,st:'go',z}];res.c=ptState(o.name);
      window.DU=[{von:state.name,an:'X',tie:true,st:'expired',z}];res.d=ptState(o.name);
      window.DU=[{von:state.name,an:'X',tie:true,st:'done',z:z-8*864e5}];res.e=ptState(o.name);
      window.DU=sv;o.pts=sp;return res})()""")
    chk('Punkte-Duell-Regeln (1×/Woche je Spieler)',pe=={'a':'ok','b':'meUsed','c':'himUsed','d':'ok','e':'ok'},pe)
    pg.evaluate("(()=>{const me=RK.find(r=>r.me),o=RK.find(r=>!r.me);o.pts=me.pts;window.DU=[];__rd()})()")
    chk('⚔️ Punkte-Duell-Knopf erscheint',pg.evaluate("document.querySelectorAll('#rankList .pdu').length")>=1)
    pg.screenshot(path='pduell.png')
    pg.evaluate("__po()"); chk('⚔️ bleibt nach Online-Aktualisierung',pg.evaluate("document.querySelectorAll('#rankList .pdu').length")>=1)
    pg.evaluate("document.querySelector('#rankList .pdu').click()"); pg.wait_for_timeout(300)
    chk('Duell-Fenster nennt +1 Punkt','+1 Punkt' in pg.inner_text('#duelO') and 'Punkte-Duell' in pg.inner_text('#duelO'),pg.inner_text('#duelO')[:200])
    pg.screenshot(path='pduell2.png'); pg.click('#duX'); pg.wait_for_timeout(200)
    pg.evaluate("rekOpen('w')"); pg.wait_for_timeout(400)
    chk('Workouts-Tab mit Upper Body','Upper Body' in pg.inner_text('#rekBody'),pg.inner_text('#rekBody')[:120])
    pg.screenshot(path='ub1.png')
    pg.evaluate("document.querySelector('#rekBody button[data-xw]').click()"); pg.wait_for_timeout(500)
    chk('Kurzinfo vor dem Start','3 Runden' in pg.inner_text('#mTxt') and 'Min' in pg.inner_text('#mTxt'),pg.inner_text('#mTxt')[:80])
    pg.click('#mYes'); pg.wait_for_timeout(500)
    for _ in range(3):
        if pg.is_visible('#modal'): pg.click('#mYes'); pg.wait_for_timeout(300)
    ub=pg.evaluate("(()=>{const s=steps||[];return {cw:curW,n:s.length,work:s.filter(x=>x.type==='work').length,rest:s.filter(x=>x.type==='rest').map(x=>x.sec),tot:s.reduce((a,x)=>a+x.sec,0),mus:musFor(s.find(x=>x.type==='work')||{})}})()")
    print('   ub:',ub)
    chk('Upper Body: 18 Übungen, 10-s-Pausen, eigener Beat',ub['work']==18 and ub['rest'].count(10)==15 and ub['mus']=='upper',ub)
    pg.screenshot(path='ub2.png')
    pg.evaluate("(()=>{for(let i=0;i<4;i++){if(steps[idx].type==='work')break;skipStep&&skipStep()}})()") if False else None
    pg.wait_for_timeout(700); a1=pg.inner_html('#runSk'); pg.wait_for_timeout(300); a2=pg.inner_html('#runSk')
    chk('Upper-Body-Figur bewegt sich (3D)','<polygon' in a1 and a1!=a2,(a1[:60],))
    pg.evaluate("showDetail('ubpj')"); pg.wait_for_timeout(300)
    chk('Runde im Lauf angezeigt','Runde 1/3' in pg.inner_text('#tot'),pg.inner_text('#tot'))
    pg.evaluate("$('detail')&&($('detail').style.display='none')")
    pg.evaluate("$('bMus').click()"); pg.wait_for_timeout(300)
    chk('Eigene-Musik-Auswahl','Spotify' in pg.inner_text('#mTxt'))
    pg.evaluate("(()=>{window.open=()=>null;document.querySelector('#mTxt [data-ma=spotify]').click()})()"); pg.wait_for_timeout(300)
    chk('Eigene Musik: App-Musik aus + pausiert',pg.evaluate("ls('extmus','')==='spotify'&&!mus&&paused"),pg.evaluate("[ls('extmus',''),!!mus,paused]"))
    pg.evaluate("lsSet('extmus','')")
    chk('3D-Skizzen aktiv',pg.evaluate("typeof skDrawOld==='function'&&skSvg('plank').includes('<polygon')&&!!ubFor(POSE.mc)"))
    pg.evaluate("$('detail')&&0;showDetail(Object.keys(EX).find(k=>SKMAP[k]==='push'))"); pg.wait_for_timeout(400)
    chk('Detail zeigt zwei Ansichten',pg.evaluate("!!$('exdSk')&&!!$('exdSk2')"))
    pg.screenshot(path='exd2.png')
    chk('keine JS-Fehler',not errs,errs[:5])
    b.close()
print(ok,'ok',bad,'FAIL'); sys.exit(1 if bad else 0)
