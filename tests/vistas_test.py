# Vistas del especialista: detalle de las tarjetas del check-in, Evolución en calendario (Evaluación),
# Registros en calendario, Planes con acciones arriba y filtros, y Plantillas con imagen y filtros.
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
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_context(viewport={'width':390,'height':844},locale='es').new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('dialog',lambda d:d.accept())
    pg.route('**/*',sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es');"); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg,'gabo','secreta9'); pg.wait_for_timeout(800); (pg.click('#sync-later') if pg.locator('#sync-later').count() else None)
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(1000)
    pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(1000)
    def open_tab(t):
        pg.evaluate("t=>{const l=spClients(_sp.links).find(x=>x.username==='lau'); _sp.tab=t; spOpenClient(l,true);}", t); pg.wait_for_timeout(1800)
    # --- Check-ins
    open_tab('checkins')
    check('tarjetas del check-in se pueden tocar', pg.locator('#sp-ck [data-ckd="wAvg"]').count()==1 and pg.locator('#sp-ck .ck-sc[data-ckd="energy"]').count()==1)
    pg.click('#sp-ck [data-ckd="wAvg"]'); pg.wait_for_timeout(500)
    txt=pg.inner_text('#sheet-body')
    check('detalle del peso: explicación, pesajes y semana a semana', 'Promedio de los pesajes' in txt and 'Pesajes de la semana' in txt and 'Semana a semana' in txt, txt[:120])
    pg.click('#sheet-body [data-ckd-go="1"]'); pg.wait_for_timeout(300)
    check('‹ cambia a la semana anterior', pg.locator('#sheet-body .ckd-wk.on[data-ckd-i="1"]').count()==1)
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(200)
    pg.click('#sp-ck [data-ckd="workouts"]'); pg.wait_for_timeout(400)
    check('detalle de entrenos lista las sesiones', 'Sesiones de la semana' in pg.inner_text('#sheet-body') and pg.locator('#sheet-body .ckd-ses').count()>=1)
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(200)
    pg.click('#sp-ck [data-ckd="energy"]'); pg.wait_for_timeout(400)
    check('detalle de una escala', '1 = sin energía' in pg.inner_text('#sheet-body'))
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(200)
    # --- Evaluación
    open_tab('assess')
    check('Evolución con Día, Semana, Mes y Año', pg.locator('#ant-evo [data-aec-mode]').count()==4)
    pg.click('#ant-evo [data-aec-mode="year"]'); pg.wait_for_timeout(300)
    cols=pg.evaluate("[...document.querySelectorAll('#ant-evo .aev-chips button')].map(c=>getComputedStyle(c).getPropertyValue('--mc').trim())")
    check('una gráfica a la vez, cada medida con su color', len(cols)>=2 and len(set(cols))==len(cols) and pg.locator('#ant-evo .aev-c').count()==1, cols)
    c1=pg.evaluate("getComputedStyle(document.querySelector('#ant-evo .aev-c')).getPropertyValue('--mc').trim()")
    pg.locator('#ant-evo .aev-chips button').nth(1).click(); pg.wait_for_timeout(300)
    c2=pg.evaluate("getComputedStyle(document.querySelector('#ant-evo .aev-c')).getPropertyValue('--mc').trim()")
    check('el selector cambia la medida', c1!=c2 and pg.locator('#ant-evo svg.num-line').count()==1, (c1,c2))
    pg.click('#ant-evo [data-aec-mode="month"]'); pg.wait_for_timeout(300)
    check('mes con calendario', pg.locator('#ant-evo .aec-d').count()>=28)
    pg.locator('#ant-evo .aec-d').first.click(); pg.wait_for_timeout(300)
    check('tocar un día lo enfoca en Día', pg.locator('#ant-evo [data-aec-mode="day"].on').count()==1 and pg.locator('#ant-evo .aec-d.on').count()==1)
    pg.click('#ant-evo [data-aec-today]'); pg.wait_for_timeout(300)
    check('«Hoy» muestra la evaluación de hoy', pg.locator('#ant-evo [data-aec-open]').count()==1)
    # --- Registros
    open_tab('logs')
    check('registros en calendario', pg.locator('#sp-logs .aec-d').count()==7 and pg.locator('#sp-logs .aec-d.on').count()==1)
    check('día enfocado con calorías y comidas', pg.locator('#sp-logs .lg-sum').count()==1 and pg.locator('#sp-logs .lg-it').count()>=2)
    check('Comidas solo trae comidas (los entrenos están en Entrenos)', pg.locator('#sp-logs .aec i.g').count()==0)
    pg.click('#sp-logs [data-lg-step="-1"]'); pg.wait_for_timeout(300)
    check('‹ va al día anterior', pg.locator('#sp-logs .aec-d.on').count()==1)
    pg.click('#sp-logs [data-lg-mode="month"]'); pg.wait_for_timeout(300)
    check('vista de mes', pg.locator('#sp-logs .aec-d').count()>=28)
    # --- Planes
    open_tab('plans')
    y_as=pg.evaluate("document.getElementById('sp-assign').getBoundingClientRect().top"); y_c=pg.evaluate("document.querySelector('.pl-row').getBoundingClientRect().top")
    check('Asignar arriba de lo asignado', y_as<y_c)
    grp=pg.evaluate("[...document.querySelectorAll('#sp-tabbody .sp-box-h b')].map(b=>b.textContent)")
    check('agrupado por tipo', len(grp)>=2 and grp[0]=='Entrenamiento', grp)
    rows=pg.evaluate("[...document.querySelectorAll('.pl-row')].map(r=>r.innerText.replace(/\\n/g,' | '))")
    check('cada rutina dice sus días (jueves → Torso A)', any('Torso A' in r and 'Jueves' in r for r in rows), rows)
    # --- Plantillas
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1200)
    y_new=pg.evaluate("document.querySelector('.tpl-new').getBoundingClientRect().top"); y_1=pg.evaluate("document.querySelector('.tpx').getBoundingClientRect().top")
    check('Nueva plantilla arriba', y_new<y_1)
    check('tarjetas con imagen de fondo', pg.evaluate("[...document.querySelectorAll('.tpx .tpl-ph')].every(x=>/url\\(/.test(x.getAttribute('style')||''))"))
    reqs=[]; pg.on('request', lambda r: reqs.append(r.url) if 'templates' in r.url else None)
    pg.click('[data-tpl-g="k"] [data-v="routine"]'); pg.wait_for_timeout(500)
    check('filtro por tipo en plantillas', pg.locator('.tpx').count()==2)
    check('filtrar no vuelve a bajar las plantillas', not reqs, reqs)
    pg.click('[data-tpl-g="tag"] [data-v="Torso/Pierna"]'); pg.wait_for_timeout(400)
    check('filtro por programa', pg.locator('.tpx').count()==1)
    check('sin errores', not errs, errs[:3])
    b.close()
print('vistas:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
