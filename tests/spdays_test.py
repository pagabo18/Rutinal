# Ficha del atleta → Entrenos: rutina de cada día (se cambia tocando el día) y qué rutinas registró cada semana.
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
doc('gym_routines','',[RT, {'id':'asg_a2','name':'Torso A','exercises':[{'id':'e2','name':'Press banca','sets':[{'count':3,'reps':'8'}]}]}, {'id':'own1','name':'Correr suave','exercises':[]}])
doc('gym_schedule','',{'1':'asg_a1','4':'asg_a2','6':'own1'})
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
    rows = lambda: pg.evaluate("[...document.querySelectorAll('.spf-days .spf-dw')].map(b=>[+b.dataset.spfDw, b.querySelector('.spf-dw-b b').textContent, [...b.querySelectorAll('.spf-dw-b small')].map(x=>x.textContent).pop()||''])")
    r = rows()
    check('rutinas por día, de lunes a domingo', [x[0] for x in r] == [1, 2, 3, 4, 5, 6, 0], r)
    check('lunes Pierna A y jueves Torso A en su semana', r[0][1:] == ['Pierna A', '1 ejercicio'] and r[3][1:] == ['Torso A', '1 ejercicio'], r)
    check('sábado con su propia rutina y martes descanso', r[5][1:] == ['Correr suave', 'Rutina suya'] and r[1][1] == 'Descanso', r)
    pg.screenshot(path='/tmp/t/spdays_card.png')
    # Miércoles → Torso A
    pg.click('.spf-dw[data-spf-dw="3"]'); pg.wait_for_timeout(500)
    check('al tocar un día salen sus rutinas y descanso', pg.locator('[data-pick^="a:"]').count() == 2 and pg.locator('[data-pick="rest"]').count() == 1 and 'Miércoles' in pg.inner_text('#sheet-title'), pg.inner_text('#sheet-title'))
    pg.screenshot(path='/tmp/t/spdays_pick.png')
    pg.click('[data-pick="a:a2"]'); pg.wait_for_timeout(1800)
    pl = {a['id']: a['payload'].get('dows') for a in TB['assignments'] if a['kind'] == 'routine'}
    check('Torso A queda jueves y miércoles; Pierna A sin cambios', sorted(pl['a2'] or []) == [3, 4] and pl['a1'] is None, pl)
    r = rows()
    check('miércoles ya dice Torso A y que se acomoda al abrir', r[2][1:] == ['Torso A', 'Se acomoda cuando abra la app'], r[2])
    # Lunes → Torso A: se quita de Pierna A
    pg.click('.spf-dw[data-spf-dw="1"]'); pg.wait_for_timeout(500); pg.click('[data-pick="a:a2"]'); pg.wait_for_timeout(1800)
    pl = {a['id']: a['payload'].get('dows') for a in TB['assignments'] if a['kind'] == 'routine'}
    check('lunes pasa a Torso A y Pierna A se queda sin lunes', sorted(pl['a2']) == [1, 3, 4] and pl['a1'] == [], pl)
    # Jueves → descanso
    pg.click('.spf-dw[data-spf-dw="4"]'); pg.wait_for_timeout(500); pg.click('[data-pick="rest"]'); pg.wait_for_timeout(1800)
    pl = {a['id']: a['payload'].get('dows') for a in TB['assignments'] if a['kind'] == 'routine'}
    check('jueves de descanso', sorted(pl['a2']) == [1, 3], pl)
    check('jueves ya dice Descanso', rows()[3][1] == 'Descanso', rows()[3])
    # Su propia rutina: no se puede quitar
    pg.click('.spf-dw[data-spf-dw="6"]'); pg.wait_for_timeout(500); pg.click('[data-pick="rest"]'); pg.wait_for_timeout(500)
    check('su propia rutina no se quita', 'solo él o ella' in pg.inner_text('#spf-pick-msg'), pg.inner_text('#spf-pick-msg'))
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
    # Lado del atleta: su semana se acomoda
    a2 = [a for a in TB['assignments'] if a['id'] == 'a2'][0]; a1 = [a for a in TB['assignments'] if a['id'] == 'a1'][0]
    sch = pg.evaluate("""(([a1,a2])=>{const sv=S.get('gym_schedule',{}),sr=S.get('gym_routines',[]); saveGymSchedule({'1':'asg_a1','4':'asg_a2','6':'own1'});
      S.set('gym_routines',[{id:'asg_a1',name:'Pierna A',exercises:[],assigned:{sig:'x'}},{id:'asg_a2',name:'Torso A',exercises:[],assigned:{sig:'y'}},{id:'own1',name:'Correr suave',exercises:[]}]);
      const prev=localStorage.getItem('__asg'); localStorage.setItem('__asg', JSON.stringify([a1,a2].map(a=>Object.assign({author_name:'Gabo'},a)))); asgApplyRoutines();
      const out=gymSchedule(); saveGymSchedule(sv); S.set('gym_routines',sr); if(prev==null) localStorage.removeItem('__asg'); else localStorage.setItem('__asg',prev); return out;})""", [a1, a2])
    check('el atleta queda: lunes y miércoles Torso A, sábado su rutina', sch.get('1') == 'asg_a2' and sch.get('3') == 'asg_a2' and '4' not in sch and sch.get('6') == 'own1', sch)
    # Rutinas por semana (en Entrenos)
    pg.evaluate(op.replace("'plan'","'entrenos'")); pg.wait_for_timeout(1800)
    wk = pg.evaluate("[...document.querySelectorAll('.spf-weeks .spf-wrow')].map(b=>b.innerText.replace(/\\n/g,' | '))")
    check('rutinas por semana con lo que registró', len(wk) >= 2 and 'esta semana' in wk[0] and 'Pierna A' in wk[1], wk[:3])
    lab0 = pg.inner_text('.spf-wk-nav b')
    pg.click('.spf-wrow[data-spf-wkoff="-1"]'); pg.wait_for_timeout(500)
    check('tocar una semana la abre arriba', pg.inner_text('.spf-wk-nav b') != lab0, (lab0, pg.inner_text('.spf-wk-nav b')))
    pg.evaluate("document.querySelector('.spf-weeks').scrollIntoView()"); pg.screenshot(path='/tmp/t/spdays_weeks.png')
    # Viernes: una rutina de la biblioteca, en un toque
    pg.evaluate(op); pg.wait_for_timeout(1800)
    pg.click('.spf-dw[data-spf-dw="5"]'); pg.wait_for_timeout(1500)
    check('la hoja del día trae tu biblioteca', pg.locator('[data-pick^="t:"]').count() >= 2, pg.locator('[data-pick^="t:"]').count())
    pg.fill('#spf-q', 'full'); pg.wait_for_timeout(300)
    check('el buscador filtra', pg.locator('[data-pick^="t:"]').count() == 1)
    pg.screenshot(path='/tmp/t/spdays_sheet.png')
    pg.click('[data-pick^="t:"]'); pg.wait_for_timeout(1800)
    nw = [a for a in TB['assignments'] if a['name'] == 'Full body · A' and a['status'] == 'active']
    check('queda asignada el viernes y recuerda su plantilla', len(nw) == 1 and nw[0]['payload'].get('dows') == [5] and nw[0]['payload'].get('src'), nw and nw[0]['payload'].get('dows'))
    check('viernes en su semana', rows()[4][1] == 'Full body · A', rows()[4])
    pg.screenshot(path='/tmp/t/spdays_plan.png', full_page=True)
    # Permiso de crear rutinas
    check('el permiso arranca apagado', pg.locator('#spf-own').count() == 1 and not pg.is_checked('#spf-own'))
    pg.click('.spf-own-r'); pg.wait_for_timeout(1000)
    check('se enciende y se guarda', all(l.get('own') for l in sb.links if l['client'] == U and l['spec'] == G), [l.get('own') for l in sb.links if l['client'] == U])
    check('sin errores', not errs, errs[:3])
    b.close()
print('rutinas por día y semana:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
