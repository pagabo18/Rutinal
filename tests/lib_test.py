# Biblioteca compacta (filas, filtros que no se cortan, Semanas) e Inicio «Sin plan».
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
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
sb.add('mar', 'secreta9', False, [], 'Mario'); M = sb.users['mar']['id']
sb.links.append({'id': 'Lmar', 'spec': G, 'client': M, 'role': 'coach', 'status': 'active', 'code': None, 'accepted_at': K(5) + 'T12:00:00Z', 'created_at': K(5) + 'T12:00:00Z'})
TB['templates'].append({'id': 'tp1', 'owner_id': G, 'kind': 'routine', 'name': 'Semana fuerza · A', 'payload': dict(RT, pkg='Semana fuerza', dows=[1]), 'updated_at': K(0) + 'T12:00:00Z', 'created_at': K(0) + 'T12:00:00Z'})
TB['templates'].append({'id': 'tp2', 'owner_id': G, 'kind': 'routine', 'name': 'Semana fuerza · B', 'payload': dict(RT, pkg='Semana fuerza', dows=[4]), 'updated_at': K(0) + 'T12:00:00Z', 'created_at': K(0) + 'T12:00:00Z'})
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')"); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    login(pg, 'gabo', 'secreta9'); pg.wait_for_timeout(800); (pg.click('#sync-later') if pg.locator('#sync-later').count() else None)
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(800)
    # Inicio: Mario no tiene rutina
    pg.click('nav button[data-tab="sp-home"]'); pg.wait_for_timeout(1500)
    np_ = pg.evaluate("[...document.querySelectorAll('[data-sp-plan]')].map(b=>b.innerText.replace(/\\n/g,' | '))")
    check('Inicio: Sin plan con Mario y lo que le falta', len(np_) == 1 and 'Mario' in np_[0] and 'sin rutina' in np_[0], np_)
    pg.screenshot(path='/tmp/t/lib_home.png', full_page=True)
    pg.click('[data-sp-plan]'); pg.wait_for_timeout(1800)
    check('Armar abre su Plan', pg.locator('.spf-days').count() == 1 and 'Mario' in pg.inner_text('#tab-sp-clients'))
    # Biblioteca
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1200)
    check('se llama Biblioteca', 'Biblioteca' in pg.inner_text('#tab-sp-templates .sp-hello') and 'Biblioteca' in pg.inner_text('nav button[data-tab="sp-templates"]'))
    hs = pg.evaluate("[...document.querySelectorAll('.tpx.tpr')].map(x=>Math.round(x.getBoundingClientRect().height))")
    check('filas compactas', hs and max(hs) <= 170, hs)
    over = pg.evaluate("[...document.querySelectorAll('#tab-sp-templates .tpl-nb, #tab-sp-templates .pl-chips button')].filter(x=>x.getBoundingClientRect().right>window.innerWidth+1).length")
    check('nada se corta a la derecha', over == 0, over)
    names = pg.evaluate("[...document.querySelectorAll('.tpx.tpr b')].map(b=>b.textContent)")
    check('las rutinas de una semana no salen sueltas', not any('Semana fuerza' in n for n in names), names)
    pg.screenshot(path='/tmp/t/lib_all.png', full_page=True)
    pg.click('[data-tpl-g="k"] [data-v="week"]'); pg.wait_for_timeout(500)
    check('pestaña Semanas muestra el paquete', pg.locator('.pkg-card').count() == 1 and pg.locator('.tpx.tpr').count() == 0)
    pg.click('[data-tpl-g="k"] [data-v="diet"]'); pg.wait_for_timeout(500)
    check('pestaña de planes de comidas', pg.locator('.tpx.tpr').count() == 1 and pg.locator('.pkg-card').count() == 0)
    check('sin errores', not errs, errs[:3])
    b.close()
print('biblioteca e inicio:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
