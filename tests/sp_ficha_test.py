# Ficha del atleta más simple (especialista): Inicio «Por atender», lista con estado en palabras, y la ficha
# con Resumen · Entrenos · Comidas · Cuerpo · Plan; gráficas de línea con el valor de cada punto y el cambio.
import datetime
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok=[]
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ')+name, extra)
T=datetime.date.today()
K=lambda n: (T-datetime.timedelta(days=n)).isoformat()
sb.add('gabo','secreta9',True,['coach','nutriologo'],'Gabo'); G=sb.users['gabo']['id']
sb.add('lau','secreta9',False,[],'Laura'); U=sb.users['lau']['id']
for r in ['coach','nutriologo']:
    sb.links.append({'id':'L'+r,'spec':G,'client':U,'role':r,'status':'active','code':None,'accepted_at':K(40)+'T12:00:00Z','created_at':K(40)+'T12:00:00Z'})
now=datetime.datetime.utcnow().isoformat()+'+00:00'
def doc(k,sub,v): sb.docs[(U,k,sub)]={'value':v,'updated_at':now}
RT={'id':'asg_a1','name':'Pierna A','exercises':[{'id':'e1','name':'Sentadilla','sets':[{'count':3,'reps':'8'}]}]}
doc('gym_routines','',[RT, {'id':'asg_a2','name':'Torso A','exercises':[{'id':'e2','name':'Press banca','sets':[{'count':3,'reps':'8'}]}]}])
doc('gym_schedule','',{'1':'asg_a1','4':'asg_a2'})
doc('food_goal_kcal','',1600)
food={'food_id':'local_7','name':'Pechuga de pollo (cocida)','cat':'carne','brand':'','image':'','per100g':{'kcal':165,'protein':31,'carbs':0,'fat':3.6},'source':'local','barcode':None}
for i in range(0,12):
    doc('weight_log',K(i),round(72-i*0.1,1))
    doc('meal_log',K(i),{'breakfast':[],'lunch':[dict(food,grams=300,ts=0)],'dinner':[dict(food,grams=500+i*10,ts=0)],'snack':[]})
    if i%2==0: doc('gym_logs',K(i),{'routineId':'asg_a1','done':True,'start':1,'end':3600001,'feel':{'rpe':7},'ex':{'e1':[{'kg':'60','reps':'8','done':True,'rir':'2'}]*3}})
TB=sb.tables
TB['assignments']=[{'id':'a1','specialist_id':G,'client_id':U,'role':'coach','kind':'routine','name':'Pierna A','payload':RT,'note':None,'author_name':'Gabo','status':'active','created_at':K(30)+'T12:00:00Z','updated_at':K(30)+'T12:00:00Z','expires_at':None},
    {'id':'a2','specialist_id':G,'client_id':U,'role':'coach','kind':'routine','name':'Torso A','payload':RT,'note':None,'author_name':'Gabo','status':'active','created_at':K(29)+'T12:00:00Z','updated_at':K(29)+'T12:00:00Z','expires_at':None},
    {'id':'a3','specialist_id':G,'client_id':U,'role':'nutriologo','kind':'targets','name':'Metas · Definición','payload':{'kcal':1600,'protein':120,'carbs':150,'fat':50},'note':None,'author_name':'Gabo','status':'active','created_at':K(28)+'T12:00:00Z','updated_at':K(28)+'T12:00:00Z','expires_at':None}]
wk=lambda n: (T-datetime.timedelta(days=T.weekday()+7*n)).isoformat()
TB['checkins']=[{'id':'c%d'%n,'client_id':U,'week_of':wk(n),'data':{'auto':{'wAvg':72-n*0.5,'wN':5,'workouts':3,'planned':3,'mealDays':6,'kcalGoal':1600,'kcalAvg':1550},'energy':3+n%2,'hunger':3,'sleep':4,'dietAdh':80,'trainAdh':90},'created_at':K(7*n)+'T20:00:00Z','updated_at':K(7*n)+'T20:00:00Z'} for n in range(3)]
TB['assessments']=[{'id':'s%d'%n,'client_id':U,'author_id':G,'taken_on':K(30*n),'data':{'sex':'F','age':30,'weight':72+n*2,'height':165,'gi':{'waist':80+n*2},'biaVisceral':6+n},'created_at':K(30*n)+'T12:00:00Z','updated_at':K(30*n)+'T12:00:00Z'} for n in range(3)]
TB['templates']=[{'id':'t%d'%i,'owner_id':G,'kind':k,'name':n,'payload':p,'updated_at':K(i)+'T12:00:00Z','created_at':K(i)+'T12:00:00Z'} for i,(k,n,p) in enumerate([
    ('routine','Torso/Pierna · Pierna A',RT),('routine','Full body · A',RT),('diet','Volumen · 2800 kcal',{'meals':{}, 'goal':{'kcal':2800}}),('targets','Metas · Definición',{'kcal':1600,'protein':120,'carbs':150,'fat':50})])]
sb.add('marco','secreta9',False,[],'Marco Ruiz'); M=sb.users['marco']['id']
sb.links.append({'id':'Lm','spec':G,'client':M,'role':'coach','status':'active','code':None,'accepted_at':K(10)+'T12:00:00Z','created_at':K(10)+'T12:00:00Z'})
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')"); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    login(pg, 'gabo', 'secreta9'); pg.wait_for_timeout(800); (pg.click('#sync-later') if pg.locator('#sync-later').count() else None)
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(1200)
    # Inicio
    pg.click('nav button[data-tab="sp-home"]'); pg.wait_for_timeout(1200)
    home = pg.inner_text('#tab-sp-home')
    check('Inicio: «Por atender» con una fila por atleta', pg.locator('#tab-sp-home .sp-at-row[data-sp-open]').count() == 2 and 'Por atender' in home, home[:160].replace('\n', ' | '))
    check('Inicio: sin contadores ni «Actividad reciente»', 'Actividad reciente' not in home and 'Invitaciones pendientes' not in home and pg.locator('#tab-sp-home .sp-stat').count() == 0)
    check('Inicio: botón + para agregar atleta', pg.locator('#tab-sp-home #sp-invite.sp-round').count() == 1)
    # Lista
    pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(1000)
    lst = pg.inner_text('#sp-list')
    check('Atletas: estado en palabras', 'Sin registros' in lst or 'Registró' in lst, lst[:120].replace('\n', ' | '))
    check('Atletas: filtro «Por atender»', pg.locator('[data-lf="att"]').count() == 1)
    pg.click('[data-lf="att"]'); pg.wait_for_timeout(600)
    check('el filtro deja a quien necesita algo', pg.locator('#sp-list .sp-at-row').count() >= 1)
    pg.click('[data-lf=""]'); pg.wait_for_timeout(600)
    # Ficha
    pg.evaluate("(()=>{const l=spClients(_sp.links).find(x=>x.username==='lau'); _sp.tab='checkins'; spOpenClient(l,true);})()"); pg.wait_for_timeout(1800)
    tabs = pg.evaluate("[...document.querySelectorAll('[data-sp-t]')].map(b=>b.textContent.trim())")
    check('Ficha: cinco pestañas', tabs == ['Resumen', 'Entrenos', 'Comidas', 'Cuerpo', 'Plan'], tabs)
    check('la pestaña vieja «checkins» abre Resumen', pg.evaluate("_sp.tab") == 'resumen')
    check('encabezado: mensajes y ⋯, sin «Terminar vínculo» abajo', pg.locator('#sp-c-notes').count() == 1 and pg.locator('#sp-c-more').count() == 1 and pg.locator('#sp-c-end').count() == 0)
    check('Resumen: tres números de la semana', pg.locator('#sp-tabbody .spf-tile').count() == 3)
    check('Resumen: peso por semana con números y pie', pg.locator('#sp-tabbody svg.num-line').count() >= 1 and pg.locator('#sp-tabbody .num-foot > span').count() == 3)
    ckb = pg.inner_text('#sp-ck-open')
    vis1 = pg.locator('#sp-ck').is_visible()
    check('Resumen: desde «checkins» los check-ins ya vienen abiertos', vis1)
    pg.click('#sp-ck-open'); pg.wait_for_timeout(1200); vis2 = pg.locator('#sp-ck').is_visible()
    check('Resumen: check-in pendiente con Responder despliega los check-ins ahí mismo', 'Responder' in ckb and vis1 != vis2, (ckb.replace('\n', ' | '), vis1, vis2))
    # Entrenos
    pg.click('[data-sp-t="entrenos"]'); pg.wait_for_timeout(800)
    check('Entrenos: semana de 7 días', pg.locator('.spf-week .spf-day').count() == 7)
    days = pg.evaluate("[...document.querySelectorAll('.spf-day')].map(d=>d.className.replace('spf-day','').trim()+':'+d.querySelector('small').textContent)")
    check('cada día dice qué rutina tocaba y si se hizo', any(d.startswith('ok') for d in days), days)
    check('volumen por semana con números', pg.locator('.sp-card:has-text("Volumen por semana") svg.num-line').count() == 1)
    pg.click('.spf-ses'); pg.wait_for_timeout(600)
    sh = pg.inner_text('#sheet-body')
    check('la sesión muestra peso, reps, RIR y tempo por serie', all(x in sh.upper() for x in ['PESO', 'REPS', 'RIR', 'TEMPO']) and 'Comentar' in sh, sh[:120].replace('\n', ' | '))
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(400)
    pg.click('#spf-prev'); pg.wait_for_timeout(300)
    check('semana anterior', pg.evaluate("_sp.wkOff") == -1 and not pg.locator('#spf-next').is_disabled())
    # Plan
    pg.click('[data-sp-t="plan"]'); pg.wait_for_timeout(600)
    check('Plan: un solo «Asignar» y filas agrupadas', pg.locator('#sp-assign').count() == 1 and pg.locator('[data-pl-open]').count() >= 1 and pg.locator('#sp-tabbody .sp-card-btns').count() == 0)
    pg.click('[data-pl-open]'); pg.wait_for_timeout(500)
    check('tocar una fila abre sus opciones', 'Quitar' in pg.inner_text('#sheet-body'))
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(400)
    # Cuerpo
    pg.click('[data-sp-t="cuerpo"]'); pg.wait_for_timeout(1500)
    check('Cuerpo: una gráfica a la vez con selector', pg.locator('.aev-chips button').count() >= 2 and pg.locator('.aev-c').count() == 1)
    check('Cuerpo: números clave de la última evaluación', pg.locator('#sp-assess .spf-tile').count() >= 3)
    pg.click('#ant-all'); pg.wait_for_timeout(600)
    check('«Todos los cálculos» abre el reporte completo', 'Somatotipo' in pg.inner_text('#sheet-body') or '% de grasa' in pg.inner_text('#sheet-body'))
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(400)
    # ⋯
    pg.click('#sp-c-more'); pg.wait_for_timeout(500)
    mo = pg.inner_text('#sheet-body')
    check('⋯ tiene cita, asignar, resumen y terminar vínculo', all(x in mo for x in ['Agendar cita', 'Asignar plantilla', 'Copiar resumen', 'Terminar vínculo']), mo.replace('\n', ' | '))
    check('sin errores', not errs, errs[:3])
    b.close()
print('ficha:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
