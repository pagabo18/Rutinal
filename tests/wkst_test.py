# Semana: el plan fijo y lo que de verdad pasó cada día.
# - Verde: entrenaste lo del plan. Amarillo: hiciste otra, se cubrió con otra o se cambió solo esta semana.
#   Rojo: pasó y no se hizo. Azul: hoy.
# - Al tocar un día: «Solo esta semana» (no cambia el plan) o «Cambiar el plan».
# - Si faltó una y hoy terminas otra distinta a la de hoy, la que faltó queda cubierta (deja de salir «Te faltó»).
# - Botón «Hice otra» en el aviso de falta.
import datetime
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
# Sábado 5 dic 2026; semana del lunes 30 nov al domingo 6 dic
TODAY = datetime.date(2026, 12, 5)
K = lambda n: (TODAY - datetime.timedelta(days=n)).isoformat()
EX = "exercises:[{id:'e',name:'Sentadilla',sets:[{count:1,reps:'8'}]}]"
SEED = """localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('gym_routines',JSON.stringify([{id:'rp',name:'Pecho',createdAt:1,%s},{id:'rl',name:'Pierna',createdAt:1,%s},{id:'ra',name:'Brazo',createdAt:1,%s},{id:'re',name:'Espalda',createdAt:1,%s}]));
localStorage.setItem('gym_schedule',JSON.stringify({1:'rp',2:'re',3:'rl',5:'rl',6:'rp'}));
localStorage.setItem('gym_sched_since','2026-11-01');
const L={}; L['%s']={routineId:'rp',done:true,ex:{}}; L['%s']={routineId:'ra',done:true,ex:{}};
localStorage.setItem('gym_logs',JSON.stringify(L));}""" % (EX, EX, EX, EX, K(5), K(4))
# lun K5 Pecho hecho (verde) · mar K4 Espalda→ hizo Brazo (amarillo) · mié K3 Pierna no (rojo) · vie K1 Pierna no (rojo) · sáb hoy Pecho
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); A = c.new_page(); errs = []
    A.on('pageerror', lambda e: errs.append(str(e))); A.on('dialog', lambda d: d.accept())
    A.add_init_script("(()=>{const T=new Date('2026-12-05T10:00:00').getTime();const O=Date;const off=T-O.now();class D extends O{constructor(...a){if(a.length===0){super(O.now()+off)}else super(...a)}static now(){return O.now()+off}};window.Date=D;})();")
    A.route('**/*', sb.handle); A.add_init_script(SEED); A.goto('http://localhost:8765/index.html'); A.wait_for_timeout(600)
    login(A, 'ana', 'secreta1', False); A.evaluate("try{closeSheet()}catch(e){}"); A.click('nav button[data-tab="gym"]'); A.wait_for_timeout(1200)
    st = lambda: A.evaluate("[...document.querySelectorAll('.gym-week .gym-day')].map(d=>[d.className.replace('gym-day','').replace(/\\bhas\\b/,'').replace(/\\bsel\\b/,'').trim().replace(/\\s+/g,' '), d.querySelector('.gym-day-v').textContent, (d.querySelector('.gym-day-s')||{}).textContent||''])")
    A.evaluate("S.set('gym_sched_since','2026-11-01'); renderGym()"); A.wait_for_timeout(300)
    w = st()
    check('colores de la semana', [x[0] for x in w] == ['st-ok', 'st-sub', 'st-miss', '', 'st-miss', 'today', ''], w)
    check('el reemplazado muestra la que hiciste', w[1][1:] == ['Espalda', '→ Brazo'], w[1])
    check('leyenda con los 4 estados', A.evaluate("[...document.querySelectorAll('.gym-wleg span')].map(s=>s.textContent)") == ['Hecho', 'Reemplazado', 'No se hizo', 'Hoy'])
    A.screenshot(path='/tmp/t/wk_colors.png')
    check('aviso de la Pierna que faltó, con «Hice otra»', 'Pierna' in A.inner_text('.miss-card') and A.locator('[data-miss-sub]').count() == 1)
    # Hoy hace Brazo en lugar de lo que toca: al terminar, la Pierna que faltó queda cubierta
    A.evaluate("(()=>{const l=gymLogs(); l[keyDate()]={routineId:'ra',ex:{e:[{done:true}]}}; saveGymLogs(l); gymAutoCover('ra', keyDate()); renderGym();})()"); A.wait_for_timeout(400)
    w = st()
    check('la falta más reciente queda cubierta (amarilla) y hoy amarillo', w[4][0] == 'st-sub' and w[2][0] == 'st-miss' and w[5][0] == 'today st-sub' and w[5][2] == '→ Brazo', w)
    check('ya no sale «Te faltó» de esa fecha', A.evaluate("gymMissed().map(m=>m.date)") == [K(3)], A.evaluate("gymMissed().map(m=>m.date)"))
    # «Hice otra» para la del miércoles
    A.click('[data-miss-sub]'); A.wait_for_timeout(300); A.click('[data-pick="ra"]'); A.wait_for_timeout(500)
    check('«Hice otra» cubre sin abrir el entrenamiento si ya está registrada', A.evaluate("gymMissed().length") == 0 and st()[2][0] == 'st-sub' and A.locator('.miss-card').count() == 0, st()[2])
    # Cambiar un día solo esta semana
    A.click('.gym-day[data-gym-dow="0"]'); A.wait_for_timeout(300); A.click('#gd-chg'); A.wait_for_timeout(300); A.click('[data-pick="re"]'); A.wait_for_timeout(300)
    check('pregunta si es solo esta semana', A.locator('#gd-once').count() == 1 and A.locator('#gd-plan').count() == 1)
    A.screenshot(path='/tmp/t/wk_ask.png')
    A.click('#gd-once'); A.wait_for_timeout(400)
    check('solo esta semana: el plan no cambia y el día sale amarillo', A.evaluate("gymSchedule()['0']") is None and A.evaluate("gymPlanId('2026-12-06')") == 're' and st()[6][0] == 'st-sub' and st()[6][1] == 'Espalda', st()[6])
    check('la semana siguiente vuelve el plan', A.evaluate("gymPlanId('2026-12-13')") is None)
    A.click('.gym-day[data-gym-dow="0"]'); A.wait_for_timeout(300); A.click('#gd-chg'); A.wait_for_timeout(300); A.click('[data-pick=""]'); A.wait_for_timeout(400)
    check('regresar a lo del plan quita el cambio sin preguntar', A.locator('#gd-once').count() == 0 and st()[6][0] == '' and A.evaluate("'rid' in (gymWeekX()['2026-12-06']||{})") is False)
    # Cambiar el plan
    A.click('.gym-day[data-gym-dow="4"]'); A.wait_for_timeout(300); A.click('#gd-chg'); A.wait_for_timeout(300); A.click('[data-pick="ra"]'); A.wait_for_timeout(300); A.click('#gd-plan'); A.wait_for_timeout(400)
    check('cambiar el plan: todas las semanas', A.evaluate("gymSchedule()['4']") == 'ra' and A.evaluate("gymPlanId('2026-12-10')") == 'ra')
    # Hoy: cambiar solo hoy cambia la tarjeta de hoy
    A.click('.gym-day[data-gym-dow="6"]'); A.wait_for_timeout(300); A.click('#gd-chg'); A.wait_for_timeout(300); A.click('[data-pick="rl"]'); A.wait_for_timeout(300); A.click('#gd-once'); A.wait_for_timeout(400)
    check('la tarjeta de hoy sigue el cambio de esta semana', A.evaluate("gymTodayRoutine().id") == 'rl')
    # Falta en un día cambiado solo esta semana cuenta con la rutina de ese día
    A.evaluate("(()=>{const w=gymWeekX(); w['%s']={rid:'re'}; saveGymWeekX(w);})()" % K(2))
    check('las faltas usan la rutina de esa semana', [m['rid'] for m in A.evaluate("gymMissed()")] == ['re'], A.evaluate("gymMissed()"))
    A.set_viewport_size({'width': 360, 'height': 780}); A.wait_for_timeout(300)
    check('sin desborde a 360 px', A.evaluate("document.documentElement.scrollWidth<=360"))
    A.evaluate("document.documentElement.setAttribute('data-theme','dark')"); A.wait_for_timeout(200); A.evaluate("document.querySelector('.gym-week').scrollIntoView({block:'center'})"); A.screenshot(path='/tmp/t/wk_dark.png')
    A.wait_for_timeout(1500)
    U = sb.users['ana']['id']
    check('gym_week se respalda con la cuenta', A.evaluate("SYNC_WHOLE.includes('gym_week')"))
    check('sin errores', not errs, errs[:3])
    b.close()
print('semana real:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
