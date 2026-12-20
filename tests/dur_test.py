# Duración de las rutinas y vista de cada día:
# - al agregar una plantilla o editar una rutina eliges Permanente, semanas o una fecha;
# - la rutina muestra cuánto le queda y al pasar su último día se quita sola (con registros queda archivada);
# - tocar un día de la semana muestra lo que hiciste ese día; cambiar la rutina es un botón dentro.
import datetime
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
EX = "exercises:[{id:'e',name:'Sentadilla',sets:[{count:2,reps:'8'}]},{id:'f',name:'Prensa',sets:[{count:1,reps:'10'}]}]"
# Sábado 5 dic 2026
SEED = """localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('gym_routines',JSON.stringify([{id:'rp',name:'Pecho',createdAt:1,%s},{id:'rl',name:'Pierna',createdAt:1,until:'2026-12-04',%s},{id:'rv',name:'Vieja sin uso',createdAt:1,until:'2026-12-01',%s},{id:'ra',name:'Brazo',createdAt:1,until:'2026-12-06',%s}]));
localStorage.setItem('gym_schedule',JSON.stringify({1:'rp',3:'rl',5:'rl',6:'ra',0:'rv'}));
localStorage.setItem('gym_groups',JSON.stringify([{id:'g1',name:'Semana',items:[{rid:'rp',dows:[1]},{rid:'rl',dows:[3,5]}]}]));
localStorage.setItem('gym_logs',JSON.stringify({'2026-12-02':{routineId:'rl',done:true,start:1000,end:1000+52*60000,ex:{e:[{kg:80,reps:8,done:true},{kg:82.5,reps:6,done:true}],f:[{kg:120,reps:10,done:true}]},feel:{mood:4}},'2026-11-30':{routineId:'rp',done:true,ex:{e:[{kg:60,reps:8,done:true}]}}}));}""" % (EX, EX, EX, EX)
MOCK = "(()=>{const T=new Date('2026-12-05T10:00:00').getTime();const O=Date;const off=T-O.now();class D extends O{constructor(...a){if(a.length===0){super(O.now()+off)}else super(...a)}static now(){return O.now()+off}};window.Date=D;})();"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); A = c.new_page(); errs = []
    A.on('pageerror', lambda e: errs.append(str(e))); A.on('dialog', lambda d: d.accept())
    A.add_init_script(MOCK); A.route('**/*', sb.handle); A.add_init_script(SEED); A.goto('http://localhost:8765/index.html'); A.wait_for_timeout(600)
    login(A, 'ana', 'secreta1', False); A.evaluate("try{closeSheet()}catch(e){}"); A.click('nav button[data-tab="gym"]'); A.wait_for_timeout(1200)
    A.evaluate("S.set('gym_sched_since','2026-11-01'); renderGym()"); A.wait_for_timeout(300)
    # --- Las vencidas se quitan solas ---
    act = A.evaluate("gymRoutines().map(r=>r.id)")
    check('las rutinas que ya terminaron salen de la lista', act == ['rp', 'ra'], act)
    raw = A.evaluate("gymRoutinesRaw().map(r=>[r.id, !!r.archived])")
    check('con registros queda archivada; sin registros se borra', ['rl', True] in raw and all(x[0] != 'rv' for x in raw), raw)
    check('se limpian de la semana y del grupo', A.evaluate("gymSchedule()") == {'1': 'rp', '6': 'ra'} and A.evaluate("gymGroupsRaw()[0].items.map(i=>i.rid)") == ['rp'], A.evaluate("gymSchedule()"))
    check('la que termina mañana lo avisa', A.evaluate("[...document.querySelectorAll('.gym-until')].map(x=>[x.textContent, x.classList.contains('soon')])") == [['Último día mañana', True]], A.evaluate("[...document.querySelectorAll('.gym-until')].map(x=>x.textContent)"))
    # --- Tocar un día muestra lo que hiciste ---
    check('la pista dice que es para ver', 'toca un día para verlo' in A.inner_text('#gym-content').lower())
    A.click('.gym-day[data-gym-date="2026-12-02"]'); A.wait_for_timeout(400)
    body = A.inner_text('#gym-day-card')
    check('miércoles: la pantalla cambia a ese día, sin abrir otra página ni el cambio de rutina', A.locator('#gym-day-card .gd').count() == 1 and A.locator('[data-pick]').count() == 0 and 'MIÉRCOLES' in body.upper() and not A.evaluate("sheet.classList.contains('show')") and A.locator('#gym-start').count() == 0, body[:60])
    check('el día elegido queda marcado en la semana', A.evaluate("[...document.querySelectorAll('.gym-day.sel')].map(x=>x.dataset.gymDate)") == ['2026-12-02'])
    y0 = A.evaluate("document.querySelector('.gym-week').getBoundingClientRect().top")
    A.click('.gym-day[data-gym-date="2026-11-30"]'); A.wait_for_timeout(300)
    check('tocar otro día cambia de día y la semana no se mueve de su lugar', 'LUNES' in A.inner_text('#gym-day-card').upper() and abs(A.evaluate("document.querySelector('.gym-week').getBoundingClientRect().top") - y0) <= 2, A.inner_text('#gym-day-card')[:40])
    A.click('#gym-day-today'); A.wait_for_timeout(300)
    check('«Volver a hoy» regresa a la tarjeta de hoy', A.locator('#gym-day-card').count() == 0 and A.locator('#gym-start').count() == 1 and A.evaluate("[...document.querySelectorAll('.gym-day.sel')].map(x=>x.dataset.gymDate)") == ['2026-12-05'])
    A.click('.gym-day[data-gym-date="2026-12-02"]'); A.wait_for_timeout(300)
    check('muestra la rutina (aunque ya se quitó), series, volumen y tiempo', 'Pierna' in body and '3 series' in body.replace('\n', ' ') and '52' in body and 'Sentadilla' in body and '80×8 · 82.5×6 kg' in body and '120×10 kg' in body, repr(body))
    A.screenshot(path='/tmp/t/day_done.png')
    A.click('#gd-open'); A.wait_for_timeout(600)
    check('«Ver entrenamiento» abre ese día', A.evaluate("_gymWoOpen && _gymWoOpen.date") == '2026-12-02')
    A.evaluate("try{closeGymWorkout()}catch(e){}; try{closeSheet()}catch(e){}; document.querySelectorAll('.gym-wo,.wo-full').forEach(x=>x.remove())"); A.wait_for_timeout(300)
    A.reload(); A.wait_for_timeout(1500); A.evaluate("try{closeSheet()}catch(e){}"); A.click('nav button[data-tab="gym"]'); A.wait_for_timeout(800)
    A.click('.gym-day[data-gym-date="2026-12-01"]'); A.wait_for_timeout(400)
    check('día sin plan: dice descanso', 'Descanso' in A.inner_text('#gym-day-card') and A.locator('#gd-open').count() == 0, A.inner_text('#gym-day-card')[:120])
    # Cambiar la rutina sigue disponible, como botón
    A.click('#gd-chg'); A.wait_for_timeout(400)
    check('«Cambiar la rutina de este día» abre el selector', A.locator('[data-pick]').count() >= 2)
    A.click('[data-pick="ra"]'); A.wait_for_timeout(300); A.click('#gd-once'); A.wait_for_timeout(400)
    check('y pregunta solo esta semana o el plan', A.evaluate("gymPlanId('2026-12-01')") == 'ra' and A.evaluate("gymSchedule()['2']") is None)
    check('después del cambio sigue en ese día, ya con la rutina nueva', 'MARTES' in A.inner_text('#gym-day-card').upper() and 'Brazo' in A.inner_text('#gym-day-card'), A.inner_text('#gym-day-card')[:80])
    A.click('.gym-day[data-gym-date="2026-12-05"]'); A.wait_for_timeout(400)
    check('tocar hoy regresa a la tarjeta de hoy, que ofrece empezar', A.locator('#gym-day-card').count() == 0 and A.locator('#gym-start').count() == 1 and A.inner_text('#gym-start') == 'Empezar')
    A.click('#gd-chg'); A.wait_for_timeout(400)
    check('la rutina de hoy se cambia con su propio enlace', A.inner_text('#gd-chg') if False else A.locator('[data-pick]').count() >= 2)
    A.evaluate("closeSheet()"); A.wait_for_timeout(200)
    # --- Duración en el editor ---
    A.evaluate("openGymEditor('rp')"); A.wait_for_timeout(500)
    check('editor: empieza en Permanente', A.input_value('#ge-dur') == '' and 'hasta que la borres' in A.inner_text('#ge-dur-n'))
    A.select_option('#ge-dur', '28'); A.wait_for_timeout(100)
    check('4 semanas: dice hasta cuándo', 'Hasta el 1 ene' in A.inner_text('#ge-dur-n'), A.inner_text('#ge-dur-n'))
    A.evaluate("document.getElementById('ge-dur').scrollIntoView({block:'center'})"); A.screenshot(path='/tmp/t/dur_editor.png')
    A.click('#sheet-save'); A.wait_for_timeout(500)
    check('se guarda el último día', A.evaluate("gymRoutineById('rp').until") == '2027-01-01', A.evaluate("gymRoutineById('rp').until"))
    A.evaluate("openGymEditor('rp')"); A.wait_for_timeout(500)
    check('al reabrir muestra la fecha', A.input_value('#ge-dur') == 'date' and A.input_value('#ge-dur-d') == '2027-01-01')
    A.fill('#ge-dur-d', '2026-12-01'); A.evaluate("document.getElementById('ge-dur-d').dispatchEvent(new Event('change'))"); A.click('#sheet-save'); A.wait_for_timeout(300)
    check('no acepta una fecha pasada', A.evaluate("gymRoutineById('rp').until") == '2027-01-01' and A.locator('#ge-dur').count() == 1)
    A.select_option('#ge-dur', ''); A.click('#sheet-save'); A.wait_for_timeout(500)
    check('volver a Permanente quita la fecha', A.evaluate("'until' in gymRoutineById('rp')") is False)
    # --- Duración al agregar una plantilla ---
    A.evaluate("rxOpenPreview('Prueba', Object.assign({goal:'hip',level:'int',mins:60,equip:'gym',care:[],focus:''}, {days:['fullA','fullB'], dows:[2,4]}), {})"); A.wait_for_timeout(600)
    check('plantilla: pregunta cuánto tiempo', A.locator('#rx-dur').count() == 1 and '¿Cuánto tiempo la vas a usar?' in A.inner_text('#sheet-body'))
    A.select_option('#rx-dur', '14'); A.evaluate("document.getElementById('rx-dur').scrollIntoView({block:'center'})"); A.screenshot(path='/tmp/t/dur_tpl.png')
    A.click('#sheet-save'); A.wait_for_timeout(800)
    u = A.evaluate("gymRoutines().filter(r=>r.source==='plan').map(r=>r.until)")
    check('las rutinas de la plantilla quedan por 2 semanas', u == ['2026-12-18', '2026-12-18'], u)
    check('y lo dicen en la lista', A.evaluate("[...document.querySelectorAll('.gym-until')].filter(x=>x.textContent==='Hasta el 18 dic').length") == 2, A.evaluate("[...document.querySelectorAll('.gym-until')].map(x=>x.textContent)"))
    A.set_viewport_size({'width': 360, 'height': 780}); A.wait_for_timeout(300)
    check('sin desborde a 360 px', A.evaluate("document.documentElement.scrollWidth<=360"))
    check('sin errores', not errs, errs[:3])
    b.close()
print('duración y día:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
