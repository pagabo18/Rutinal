# Ejercicios por tiempo (plancha, circuitos de 40 s):
# - la serie se anota en segundos, sin kg/lb, reps, RIR ni tempo;
# - el temporizador da 5 s para acomodarte, cuenta lo que falta y al terminar marca la serie;
# - el resumen del día muestra los segundos.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
SEED = """localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('gym_routines',JSON.stringify([{id:'rc1',name:'Core',tempo:'3-1-2',createdAt:Date.now(),exercises:[
 {id:'x1',name:'Plancha',sets:[{count:2,reps:'30-45 s'}]},
 {id:'x2',name:'Crunch',sets:[{count:2,reps:'15'}]},
 {id:'x3',name:'Hollow hold',sets:[{count:1,reps:''}]}]}]));}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); A = c.new_page(); errs = []
    A.on('pageerror', lambda e: errs.append(str(e))); A.on('dialog', lambda d: d.accept())
    A.route('**/*', sb.handle); A.add_init_script(SEED); A.goto('http://localhost:8765/index.html'); A.wait_for_timeout(600)
    login(A, 'ana', 'secreta1', True); A.evaluate("try{closeSheet()}catch(e){}"); A.wait_for_timeout(300)
    det = A.evaluate("[gymSecOf('30-45 s'), gymSecOf('40 s'), gymSecOf('10 min'), gymSecOf('30\"'), gymSecOf('8-10'), gymSecOf('10 sentadillas'), gymSecOf('30 m')]")
    check('lee segundos y minutos, no reps ni metros', det == [30, 40, 600, 30, 0, 0, 0], det)
    tm = A.evaluate("gymRoutines()[0].exercises.map(gymIsTimed)")
    check('plancha y hollow van por tiempo, crunch no', tm == [True, False, True], tm)
    A.evaluate("openGymWorkout('rc1','','x1')"); A.wait_for_timeout(600)
    hdr = A.evaluate("[...document.querySelectorAll('.gym-ex.open .gym-set-h > div')].map(d=>d.textContent.trim())")
    check('encabezado en segundos', hdr == ['Serie', 'Segundos', '5 s para acomodarte', 'Hecho'], hdr)
    f = A.evaluate("[...document.querySelectorAll('.gym-ex.open .gym-set[data-ex] .gym-in')].map(i=>i.dataset.f)")
    check('sin kg, reps, RIR ni tempo', f == ['sec', 'sec'], f)
    check('sin kg/lb ni tempo arriba', A.locator('.gym-ex.open [data-gym-exunit], .gym-ex.open [data-gym-tempo]').count() == 0)
    ph = A.evaluate("document.querySelector('.gym-ex.open [data-f=sec]').placeholder")
    check('trae los segundos del plan', ph == '30', ph)
    # Temporizador de 6 s (se escribe para no esperar 30)
    A.fill('.gym-ex.open .gym-set[data-i="0"] [data-f=sec]', '6')
    A.click('.gym-ex.open .gym-set[data-i="0"] [data-gym-tmr]'); A.wait_for_timeout(1200)
    st = A.evaluate("[document.querySelector('#gym-tmr [data-ph]').textContent, document.querySelector('#gym-tmr [data-n]').textContent, document.getElementById('gym-tmr').classList.contains('go')]")
    check('primero 5 s para acomodarte', st[0] == 'Prepárate' and st[1] in ('4', '3') and not st[2], st)
    A.screenshot(path='/tmp/t/timed_prep.png')
    A.wait_for_timeout(5000)
    st = A.evaluate("[document.querySelector('#gym-tmr [data-ph]').textContent, +document.querySelector('#gym-tmr [data-n]').textContent, document.getElementById('gym-tmr').classList.contains('go')]")
    check('luego cuenta lo que falta de la serie', st[0] == 'Aguanta' and 1 <= st[1] <= 6 and st[2], st)
    A.screenshot(path='/tmp/t/timed_go.png')
    A.wait_for_timeout(5000)
    check('al terminar se cierra', A.locator('#gym-tmr').count() == 0)
    s0 = A.evaluate("gymLogs()[keyDate()].ex.x1[0]")
    check('marca la serie con sus segundos', s0.get('done') and s0.get('sec') == '6', s0)
    # Cancelar no marca nada
    A.click('.gym-ex.open .gym-set[data-i="1"] [data-gym-tmr]'); A.wait_for_timeout(800)
    A.click('#gym-tmr [data-x]'); A.wait_for_timeout(300)
    s1 = A.evaluate("(gymLogs()[keyDate()].ex.x1[1]||{})")
    check('cancelar no marca la serie', A.locator('#gym-tmr').count() == 0 and not s1.get('done'), s1)
    # Palomear sin temporizador usa los segundos del plan
    A.click('.gym-ex.open .gym-set[data-i="1"] .gym-check'); A.wait_for_timeout(300)
    s1 = A.evaluate("gymLogs()[keyDate()].ex.x1[1]")
    check('palomear a mano guarda los segundos del plan', s1.get('done') and s1.get('sec') == '30', s1)
    A.evaluate("closeSheet()"); A.wait_for_timeout(300)
    txt = A.evaluate("dayReportHtml(dayData({gym_logs:gymLogs(),gym_routines:gymRoutines()}, keyDate()))")
    check('resumen del día en segundos', '6 s' in txt and '30 s' in txt and 'kg×' not in txt, txt[txt.find('Plancha'):txt.find('Plancha')+300])
    # Las plantillas ya no ponen RIR a la plancha
    d = A.evaluate("(()=>{const p=rxBuildPlan({goal:'hip',level:'int',equip:'gym',mins:90,days:['fullA','fullB','fullC','upperA','lowerA','push','pull','legs']});return p.flatMap(d=>d.items).filter(it=>/plancha|hollow/i.test(it.opt[0])).map(it=>[it.dose.reps,it.dose.rir])})()")
    check('plantilla: plancha en segundos sin RIR', d and all(x[0] == '30-45 s' and not x[1] for x in d), d)
    check('sin errores', not errs, errs[:3])
    b.close()
print('ejercicios por tiempo:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
