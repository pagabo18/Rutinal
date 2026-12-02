# Plan del atleta → Alimentación: metas y plan de comidas en una tarjeta; Cambiar dice qué reemplaza.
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
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')"); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    login(pg, 'gabo', 'secreta9'); pg.wait_for_timeout(800); (pg.click('#sync-later') if pg.locator('#sync-later').count() else None)
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(800)
    pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(900)
    op = "(()=>{const l=spClients(_sp.links).find(x=>x.username==='lau'); _sp.tab='plan'; spOpenClient(l,true);})()"
    pg.evaluate(op); pg.wait_for_timeout(1800)
    rows = lambda: pg.evaluate("[...document.querySelectorAll('.spf-food-r')].map(r=>r.innerText.replace(/\\n/g,' | '))")
    r = rows()
    check('tarjeta Alimentación con metas y comidas', len(r) == 2 and 'Metas · Definición' in r[0] and '1600 kcal' in r[0] and 'Sin plan de comidas' in r[1], r)
    pg.evaluate("document.querySelector('.spf-food').scrollIntoView({block:'center'})"); pg.screenshot(path='/tmp/t/spfood_card.png')
    # Plan de comidas nuevo: no reemplaza nada
    pg.click('#spf-food-change'); pg.wait_for_timeout(1200)
    check('Cambiar muestra planes y metas', pg.locator('[data-food-tp]').count() == 2, pg.locator('[data-food-tp]').count())
    pg.click('[data-food-tp="t2"]'); pg.wait_for_timeout(500)
    check('sin plan anterior no dice que reemplaza', 'reemplaza' not in pg.inner_text('#sheet-body').lower() and 'le asignas' in pg.inner_text('#sheet-body').lower())
    pg.click('#sheet-save'); pg.wait_for_timeout(1500)
    act = [a for a in TB['assignments'] if a['kind'] == 'diet' and a['status'] == 'active']
    check('queda asignado el plan de comidas', len(act) == 1 and act[0]['name'] == 'Volumen · 2800 kcal', [a['name'] for a in act])
    check('la tarjeta lo muestra', 'Volumen · 2800 kcal' in rows()[1], rows())
    # Metas: reemplazo con aviso
    TB['templates'].append({'id': 't9', 'owner_id': G, 'kind': 'targets', 'name': 'Metas · Mantener', 'payload': {'kcal': 2200, 'protein': 140, 'carbs': 250, 'fat': 70}, 'updated_at': K(0) + 'T12:00:00Z', 'created_at': K(0) + 'T12:00:00Z'})
    pg.click('#spf-food-change'); pg.wait_for_timeout(1200)
    pg.fill('#spf-fq', 'mantener'); pg.wait_for_timeout(300)
    check('el buscador filtra', pg.locator('[data-food-tp]').count() == 1)
    pg.click('[data-food-tp="t9"]'); pg.wait_for_timeout(500)
    tx = pg.inner_text('#sheet-body')
    check('dice qué reemplaza y cuánto cambia', 'reemplaza' in tx.lower() and 'Metas · Definición' in tx and '+600 kcal' in tx, tx.replace('\n', ' | '))
    pg.screenshot(path='/tmp/t/spfood_replace.png')
    pg.click('#sheet-save'); pg.wait_for_timeout(1500)
    act = [a for a in TB['assignments'] if a['kind'] == 'targets' and a['status'] == 'active']
    check('las metas nuevas reemplazan a las anteriores', len(act) == 1 and act[0]['name'] == 'Metas · Mantener', [a['name'] for a in act])
    # Editar metas a mano
    pg.click('[data-spf-food-edit="%s"]' % act[0]['id']); pg.wait_for_timeout(500)
    pg.fill('[data-tg="kcal"]', '2400'); pg.click('#spf-tg-auto'); pg.wait_for_timeout(100)
    pg.click('#sheet-save'); pg.wait_for_timeout(1500)
    pl = [a for a in TB['assignments'] if a['id'] == act[0]['id']][0]['payload']
    check('editar metas guarda kcal y macros', pl['kcal'] == 2400 and pl['protein'] == 180 and pl['carbs'] == 240 and pl['fat'] == 80, pl)
    check('sin errores', not errs, errs[:3])
    b.close()
print('alimentación del atleta:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
