# Agregar atleta en un paso: el especialista crea la cuenta, queda vinculada de una vez y le asigna
# un programa (programado en su semana) y un plan de alimentación. El atleta, al entrar, ve la bienvenida.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok=[]
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ')+name, extra)
sb.add('coachy','secreta9',False,['coach','nutriologo'],'Coach Y'); G=sb.users['coachy']['id']
RT=lambda n:{'name':n,'exercises':[{'id':'e1','name':'Sentadilla','sets':[{'count':3,'reps':'8'}]}]}
sb.tables['templates']=[{'id':'t%d'%i,'owner_id':G,'kind':k,'name':n,'payload':p,'updated_at':'2026-11-%02dT12:00:00Z'%(10+i),'created_at':'2026-11-%02dT12:00:00Z'%(10+i)} for i,(k,n,p) in enumerate([
    ('routine','Fuerza · Día 1 · Torso',RT('Día 1')),('routine','Fuerza · Día 2 · Pierna',RT('Día 2')),('routine','Fuerza · Día 3 · Brazo',RT('Día 3')),
    ('routine','Movilidad',RT('Movilidad')),('diet','Definición · 1600 kcal',{'meals':{},'goal':{'kcal':1600}})])]
def page(b):
    pg=b.new_context(viewport={'width':390,'height':844},locale='es').new_page(); pg.errs=[]; pg.on('pageerror',lambda e:pg.errs.append(str(e))); pg.on('dialog',lambda d:d.accept())
    pg.route('**/*',sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es');"); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700); return pg
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    N=page(b); login(N,'coachy','secreta9'); (N.click('#sync-later') if N.locator('#sync-later').is_visible() else None)
    N.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); N.wait_for_timeout(800)
    N.click('nav button[data-tab="sp-clients"]'); N.wait_for_timeout(900)
    N.click('#sp-invite2' if N.locator('#sp-invite2').count() else '#sp-invite'); N.wait_for_timeout(600)
    check('«Agregar atleta» pregunta primero si ya usa Rutinal', N.locator('[data-add="new"]').count()==1 and N.locator('[data-add="user"]').count()==1)
    N.click('[data-add="new"]'); N.wait_for_timeout(1200)
    check('«Es nueva» abre el formulario', N.locator('#ca-name').count()==1)
    N.fill('#ca-name','Ana López'); N.wait_for_timeout(100)
    check('usuario sugerido desde el nombre', N.input_value('#ca-user')=='ana.lopez', N.input_value('#ca-user'))
    opts=N.evaluate("[...document.querySelectorAll('#ca-rt option')].map(o=>o.textContent)")
    check('el programa aparece como una opción', any(o.startswith('Fuerza · 3') for o in opts), opts)
    N.select_option('#ca-rt', 'p:Fuerza'); N.select_option('#ca-diet', 't4'); N.wait_for_timeout(100)
    check('el botón dice «Crear y asignar»', N.inner_text('#sheet-save')=='Crear y asignar')
    N.click('#sheet-save'); N.wait_for_timeout(1800)
    txt=N.inner_text('#sheet-body')
    check('confirmación: ya es tu atleta', 'Ana ya es tu atleta' in txt and 'ana.lopez' in txt, txt[:120])
    uid=sb.users['ana.lopez']['id']
    ls=[(l['role'],l['status']) for l in sb.links if l['client']==uid]
    check('vínculos activos sin aceptar', sorted(ls)==[('coach','active'),('nutriologo','active')], ls)
    A=[a for a in sb.tables.get('assignments',[]) if a['client_id']==uid]
    check('asignados 3 días del programa y la dieta', sorted(a['name'] for a in A)==['Definición · 1600 kcal','Fuerza · Día 1 · Torso','Fuerza · Día 2 · Pierna','Fuerza · Día 3 · Brazo'], [a['name'] for a in A])
    check('con sus días de la semana', sorted((a['name'],a['payload'].get('dows')) for a in A if a['kind']=='routine')==[('Fuerza · Día 1 · Torso',[1]),('Fuerza · Día 2 · Pierna',[3]),('Fuerza · Día 3 · Brazo',[5])])
    check('WhatsApp con los datos', 'wa.me' in N.get_attribute('#ca-wa','href'))
    import urllib.parse as _u
    _wa = _u.unquote(N.get_attribute('#ca-wa','href').split('text=')[1])
    check('WhatsApp con pasos para iPhone y APK', 'Usuario:' in _wa and 'Contraseña:' in _wa and 'Instalar en iPhone' in _wa and 'https://pagabo18.github.io/Rutinal/ en Safari' in _wa and 'Agregar a pantalla de inicio' in _wa and 'Rutinal.apk' in _wa, _wa)
    pw=txt.split('Contraseña:')[1].split()[0]
    # El atleta entra
    L=page(b); L.fill('#auth-user','ana.lopez'); L.fill('#auth-pass',pw); L.click('#auth-submit'); L.wait_for_timeout(3500)
    t2=L.inner_text('#sheet-body')
    check('bienvenida: quién creó su cuenta', 'Coach Y' in t2 and 'creó tu cuenta' in t2 and 'dejar de compartir' in t2, t2[:120])
    L.click('#wl-ok'); L.wait_for_timeout(1500)
    check('respaldo activado', L.evaluate("syncOn()"))
    sch=L.evaluate("(()=>{const s=gymSchedule(),rs=gymRoutines();return Object.fromEntries(Object.entries(s).map(([k,v])=>[k,(rs.find(r=>r.id===v)||{}).name]))})()")
    check('su semana ya programada', sch=={'1':'Fuerza · Día 1 · Torso','3':'Fuerza · Día 2 · Pierna','5':'Fuerza · Día 3 · Brazo'}, sch)
    check('sin errores', not N.errs and not L.errs, (N.errs+L.errs)[:3])
    b.close()
print('agregar atleta:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
