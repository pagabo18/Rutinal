# Tempo por serie y kg/lb por ejercicio:
# - cada serie tiene su casilla de tempo, ya llena con el tempo del plan (se guarda al palomear la serie);
# - cada ejercicio elige kg o lb; se guarda en la rutina y en el registro del día;
# - el registro guarda siempre en kg; el historial y el especialista lo ven en la unidad con que se anotó;
# - en el editor de rutina se elige la unidad por ejercicio y las cargas recomendadas se convierten.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
SEED = """localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('gym_routines',JSON.stringify([{id:'rc1',name:'Pierna A',tempo:'',createdAt:Date.now(),exercises:[
 {id:'x1',name:'Sentadilla',tempo:'3-1-2',sets:[{count:3,reps:'8'}]},
 {id:'x2',name:'Prensa',sets:[{count:2,reps:'10'}],loads:[100,100]}]}]));}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); A = c.new_page(); errs = []
    A.on('pageerror', lambda e: errs.append(str(e))); A.on('dialog', lambda d: d.accept())
    A.route('**/*', sb.handle); A.add_init_script(SEED); A.goto('http://localhost:8765/index.html'); A.wait_for_timeout(600)
    login(A, 'ana', 'secreta1', True); A.evaluate("try{closeSheet()}catch(e){}"); A.wait_for_timeout(300)
    A.evaluate("openGymWorkout('rc1','','x1')"); A.wait_for_timeout(600)
    hdr = A.evaluate("[...document.querySelectorAll('.gym-ex.open .gym-set-h > div')].map(d=>d.textContent.trim())")
    check('encabezado con columna Tempo', hdr == ['Serie', 'kg', 'Reps', 'RIR', 'Tempo', 'Hecho'], hdr)
    ph = A.evaluate("[...document.querySelectorAll('.gym-ex.open .gym-in[data-f=tempo]')].map(i=>i.placeholder)")
    check('cada serie trae el tempo del plan', ph == ['3-1-2'] * 3, ph)
    check('ya no hay kg/lb general arriba', A.locator('[data-gym-unit]').count() == 0)
    check('kg/lb dentro del ejercicio', A.locator('.gym-ex.open [data-gym-exunit]').count() == 2)
    A.fill('.gym-ex.open .gym-set[data-i="0"] [data-f=kg]', '60'); A.fill('.gym-ex.open .gym-set[data-i="0"] [data-f=reps]', '8')
    A.click('.gym-ex.open .gym-set[data-i="0"] .gym-check'); A.wait_for_timeout(300)
    A.fill('.gym-ex.open .gym-set[data-i="1"] [data-f=kg]', '60'); A.fill('.gym-ex.open .gym-set[data-i="1"] [data-f=reps]', '7')
    A.fill('.gym-ex.open .gym-set[data-i="1"] [data-f=tempo]', '2 0 1'); A.wait_for_timeout(100)
    A.click('.gym-ex.open .gym-set[data-i="1"] .gym-check'); A.wait_for_timeout(300)
    s = A.evaluate("gymLogs()[keyDate()].ex.x1.map(x=>x.tempo)")
    check('tempo del plan al palomear y el escrito limpio', s[:2] == ['3-1-2', '2-0-1'], s)
    # Prensa en lb
    A.click('[data-gym-toggle="x2"]'); A.wait_for_timeout(400)
    A.click('.gym-ex.open [data-gym-exunit="x2"][data-u="lb"]'); A.wait_for_timeout(400)
    check('la rutina recuerda lb en ese ejercicio', A.evaluate("gymRoutines()[0].exercises.find(e=>e.id==='x2').unit") == 'lb')
    check('Sentadilla sigue en kg', A.evaluate("gymUnitOf(gymRoutines()[0].exercises[0])") == 'kg')
    hdr2 = A.evaluate("document.querySelector('.gym-ex.open .gym-set-h > div:nth-child(2)').textContent")
    rec = A.evaluate("document.querySelector('.gym-ex.open .gym-rec-v').innerText")
    check('encabezado y carga recomendada en lb', hdr2 == 'lb' and '220.5' in rec, (hdr2, rec))
    A.fill('.gym-ex.open .gym-set[data-i="0"] [data-f=kg]', '310'); A.fill('.gym-ex.open .gym-set[data-i="0"] [data-f=reps]', '10')
    A.click('.gym-ex.open .gym-set[data-i="0"] .gym-check'); A.wait_for_timeout(300)
    lg = A.evaluate("gymLogs()[keyDate()]")
    kg = float(lg['ex']['x2'][0]['kg'])
    check('se guarda en kg y recuerda que se anotó en lb', abs(kg - 140.6) < 0.1 and lg.get('exU', {}).get('x2') == 'lb' and lg['exU'].get('x1') == 'kg', (kg, lg.get('exU')))
    A.screenshot(path='/tmp/t/tempo_unit_wo.png')
    A.evaluate("closeSheet()"); A.wait_for_timeout(300)
    # Resumen del día y progreso por ejercicio en la unidad de cada uno
    txt = A.evaluate("dayReportHtml(dayData({gym_logs:gymLogs(),gym_routines:gymRoutines()}, keyDate()))")
    if True:
        check('resumen del día: lb en Prensa, kg en Sentadilla, con tempo', '310 lb' in txt and '60 kg' in txt and 'tempo 2-0-1' in txt, txt[txt.find('dr-sets'):txt.find('dr-sets')+400])
    idx = A.evaluate("exLogIndex({gym_logs:gymLogs(),gym_routines:gymRoutines()}).map(it=>[it.name,it.unit])")
    check('progreso por ejercicio con su unidad', sorted(idx) == [['Prensa', 'lb'], ['Sentadilla', 'kg']], idx)
    # Editor: unidad por ejercicio y cargas convertidas
    A.evaluate("openGymEditor('rc1')"); A.wait_for_timeout(500); A.click('[data-ge-open="x1"]'); A.wait_for_timeout(300)
    A.fill('.ge-ex[data-id="x1"] [data-f="loads"]', '60, 60'); A.select_option('.ge-ex[data-id="x1"] [data-f="unit"]', 'lb'); A.wait_for_timeout(400)
    v = A.input_value('.ge-ex[data-id="x1"] [data-f="loads"]')
    check('al cambiar a lb las cargas se convierten', v == '132.3, 132.3', v)
    A.click('#sheet-save'); A.wait_for_timeout(500)
    ex1 = A.evaluate("gymRoutines()[0].exercises[0]")
    check('editor guarda unidad y cargas en kg', ex1.get('unit') == 'lb' and [float(x) for x in ex1.get('loads', [])] == [60, 60], (ex1.get('unit'), ex1.get('loads')))
    check('sin errores', not errs, errs[:3])
    b.close()
print('tempo y unidades:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
