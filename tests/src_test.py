# La rutina asignada recuerda su plantilla: aviso de cambios, «Actualizar desde la plantilla» y «Guardar también en la plantilla».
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
    # Crear plantilla de rutina: sin el texto confuso de la pestaña Gym
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1000)
    pg.click('#tab-sp-templates [data-tp-new="routine"]'); pg.wait_for_timeout(400)
    tx = pg.inner_text('#sheet-body')
    check('crear rutina sin «tu pestaña Gym»', 'pestaña Gym' not in tx and 'Crear rutina nueva' in tx, tx[:120].replace('\n', ' | '))
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
    pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(900)
    op = "(()=>{const l=spClients(_sp.links).find(x=>x.username==='lau'); _sp.tab='plan'; spOpenClient(l,true);})()"
    pg.evaluate(op); pg.wait_for_timeout(1800)
    pg.click('.spf-dw[data-spf-dw="5"]'); pg.wait_for_timeout(1500)
    pg.click('[data-pick="t:t1"]'); pg.wait_for_timeout(1800)
    a = [x for x in TB['assignments'] if x['name'] == 'Full body · A' and x['status'] == 'active'][0]
    check('la asignación recuerda su plantilla', a['payload'].get('src') == 't1' and a['payload'].get('srcAt'), {k: a['payload'].get(k) for k in ('src', 'srcAt', 'dows')})
    # La plantilla cambia
    t1 = [x for x in TB['templates'] if x['id'] == 't1'][0]
    t1['payload'] = dict(t1['payload'], exercises=t1['payload']['exercises'] + [{'id': 'e9', 'name': 'Remo', 'sets': [{'count': 3, 'reps': '10'}]}])
    t1['updated_at'] = '2099-01-01T00:00:00Z'
    pg.evaluate("_tpls=[]"); pg.evaluate(op); pg.wait_for_timeout(2200)
    row = pg.inner_text('[data-pl-open="%s"]' % a['id'])
    check('el Plan avisa que su plantilla cambió', 'Plantilla actualizada' in row, row.replace('\n', ' | '))
    pg.click('[data-pl-open="%s"]' % a['id']); pg.wait_for_timeout(500)
    check('ofrece actualizar desde la plantilla', pg.locator('[data-pl-act="asg-upd"]').count() == 1)
    pg.click('[data-pl-act="asg-upd"]'); pg.wait_for_timeout(1500)
    a = [x for x in TB['assignments'] if x['id'] == a['id']][0]
    check('trae los ejercicios nuevos y conserva sus días', len(a['payload']['exercises']) == 2 and a['payload'].get('dows') == [5] and a['payload'].get('srcAt') == '2099-01-01T00:00:00Z', (len(a['payload']['exercises']), a['payload'].get('dows')))
    check('ya no marca cambios', 'Plantilla actualizada' not in pg.inner_text('[data-pl-open="%s"]' % a['id']))
    # Editar la rutina del atleta y guardar también en la plantilla
    pg.click('[data-pl-open="%s"]' % a['id']); pg.wait_for_timeout(500)
    pg.click('[data-pl-act="asg-rt"]'); pg.wait_for_timeout(800)
    check('el editor dice solo para Laura y ofrece guardar en la plantilla', 'Solo para' in pg.inner_text('#sheet-body') and pg.locator('[data-also-tpl]').count() == 1)
    pg.check('[data-also-tpl]'); pg.wait_for_timeout(100)
    pg.fill('#gym-edit-name', 'Full body · A') if pg.locator('#gym-edit-name').count() else None
    pg.evaluate("_gymEdit.exercises.push({id:'e10',name:'Plancha',sets:[{count:3,reps:'30 s'}]}); gymDrawEditor(false)"); pg.wait_for_timeout(300)
    check('la casilla sigue marcada al redibujar', pg.is_checked('[data-also-tpl]'))
    pg.click('#sheet-save'); pg.wait_for_timeout(1800)
    t1 = [x for x in TB['templates'] if x['id'] == 't1'][0]
    check('la plantilla también se actualiza', len(t1['payload']['exercises']) == 3 and 'src' not in t1['payload'] and 'dows' not in t1['payload'], [e['name'] for e in t1['payload']['exercises']])
    a = [x for x in TB['assignments'] if x['id'] == a['id']][0]
    check('y la asignación queda al día', len(a['payload']['exercises']) == 3 and a['payload'].get('dows') == [5])
    check('sin errores', not errs, errs[:3])
    b.close()
print('rutina y su plantilla:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
