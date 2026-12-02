# Paquetes de semana: varias rutinas con sus días que se asignan juntas.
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
doc('gym_routines','',[dict(RT,assigned={'by':'Gabo'}), {'id':'asg_a2','name':'Torso A','assigned':{'by':'Gabo'},'exercises':[{'id':'e2','name':'Press banca','sets':[{'count':3,'reps':'8'}]}]}])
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
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1200)
    check('sección de paquetes de semana', pg.locator('.pkg-sec').count() == 1 and pg.locator('.pkg-card').count() == 0)
    pg.click('[data-pkg-new]'); pg.wait_for_timeout(500)
    check('editor con un selector por día', pg.locator('[data-pk-d]').count() == 7)
    pg.fill('#pk-name', 'Semana fuerza')
    pg.select_option('[data-pk-d="1"]', label='Full body · A'); pg.select_option('[data-pk-d="3"]', label='Torso/Pierna · Pierna A'); pg.select_option('[data-pk-d="5"]', label='Full body · A')
    pg.screenshot(path='/tmp/t/pkg_editor.png')
    pg.click('#sheet-save'); pg.wait_for_timeout(1500)
    pk = sorted([(t['name'], sorted(t['payload'].get('dows', [])), t['payload'].get('pkg')) for t in TB['templates'] if (t['payload'] or {}).get('pkg')])
    check('se guardan sus rutinas con días', pk == [('Semana fuerza · A', [1, 5], 'Semana fuerza'), ('Semana fuerza · Pierna A', [3], 'Semana fuerza')], pk)
    check('aparece el paquete', pg.locator('.pkg-card').count() == 1)
    wk = pg.evaluate("[...document.querySelectorAll('.pkg-card .pkg-week span')].map(s=>s.innerText.replace(/\\n/g,' '))")
    check('se ve la semana: lun A, mié Pierna A, vie A', wk[0] == 'Lun A' and wk[2] == 'Mié Pierna A' and wk[4] == 'Vie A' and wk[1] == 'Mar —', wk)
    pg.evaluate("document.querySelector('.pkg-sec').scrollIntoView()"); pg.wait_for_timeout(300); pg.screenshot(path='/tmp/t/pkg_card.png')
    # Asignar la semana a Laura (reemplaza sus rutinas tuyas)
    pg.click('[data-pkg-assign="Semana fuerza"]'); pg.wait_for_timeout(1000)
    pg.click('label.usr-check:has-text("Laura") input'); pg.wait_for_timeout(100)
    pg.screenshot(path='/tmp/t/pkg_assign.png')
    pg.click('#sheet-save'); pg.wait_for_timeout(2000)
    act = sorted([(a['name'], sorted(a['payload'].get('dows', []))) for a in TB['assignments'] if a['kind'] == 'routine' and a['status'] == 'active'])
    check('Laura queda con la semana del paquete', act == [('Semana fuerza · A', [1, 5]), ('Semana fuerza · Pierna A', [3])], act)
    check('sus rutinas anteriores se terminan', all(a['status'] == 'ended' for a in TB['assignments'] if a['id'] in ('a1', 'a2')))
    # Se ve en su ficha, día por día
    pg.evaluate("(()=>{const l=spClients(_sp.links).find(x=>x.username==='lau'); _sp.tab='entrenos'; spOpenClient(l,true);})()"); pg.wait_for_timeout(1800)
    r = pg.evaluate("[...document.querySelectorAll('.spf-days .spf-dw')].map(b=>b.querySelector('.spf-dw-b b').textContent)")
    check('ficha: lun A, mié Pierna A, vie A', r[0] == 'Semana fuerza · A' and r[2] == 'Semana fuerza · Pierna A' and r[4] == 'Semana fuerza · A' and r[3] == 'Descanso', r)
    # Sin reemplazar: otra semana solo libera los días que choca
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1200)
    pg.click('[data-pkg-edit="Semana fuerza"]'); pg.wait_for_timeout(500)
    pg.fill('#pk-name', 'Semana B'); pg.select_option('[data-pk-d="1"]', ''); pg.select_option('[data-pk-d="5"]', ''); pg.select_option('[data-pk-d="2"]', label='A')
    pg.click('#sheet-save'); pg.wait_for_timeout(1500)
    pk = sorted([(t['name'], sorted(t['payload'].get('dows', []))) for t in TB['templates'] if (t['payload'] or {}).get('pkg')])
    check('editar reemplaza las rutinas del paquete', pk == [('Semana B · A', [2]), ('Semana B · Pierna A', [3])], pk)
    pg.click('[data-pkg-assign="Semana B"]'); pg.wait_for_timeout(1000)
    pg.click('label.usr-check:has-text("Laura") input'); pg.click('#pk-repl'); pg.wait_for_timeout(100)
    pg.click('#sheet-save'); pg.wait_for_timeout(2000)
    act = sorted([(a['name'], sorted(a['payload'].get('dows', []))) for a in TB['assignments'] if a['kind'] == 'routine' and a['status'] == 'active'])
    check('sin reemplazar: la anterior deja libre el miércoles', act == [('Semana B · A', [2]), ('Semana B · Pierna A', [3]), ('Semana fuerza · A', [1, 5]), ('Semana fuerza · Pierna A', [])], act)
    msgs = [n for n in TB.get('notes', []) if 'Te asigné la semana' in (n.get('body') or '')]
    check('le avisa por el chat', len(msgs) >= 1, [n.get('body') for n in msgs][:1])
    # Al crear un atleta, el paquete sale como programa con sus días
    o = pg.evaluate("caRoutineOptions(_tpls).progs.map(p=>[p.label, p.tps.map(t=>t.payload.dows)])")
    check('crear atleta: el paquete con sus días', ['Semana B · 2 días', [[2], [3]]] in o, o)
    check('sin errores', not errs, errs[:3])
    b.close()
print('paquetes de semana:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
