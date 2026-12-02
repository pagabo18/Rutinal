# Permiso del atleta: con «Puede crear sus propias rutinas» apagado, el atleta solo entrena lo asignado.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
sb.add('gabo', 'secreta9', True, ['coach'], 'Gabo'); G = sb.users['gabo']['id']
sb.add('lau', 'secreta9', False, [], 'Laura'); U = sb.users['lau']['id']
sb.links.append({'id': 'Lc', 'spec': G, 'client': U, 'role': 'coach', 'status': 'active', 'code': None, 'accepted_at': '2026-11-01T12:00:00Z', 'created_at': '2026-11-01T12:00:00Z'})
SEED = """localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('gym_routines',JSON.stringify([{id:'asg_a1',name:'Pierna A',assigned:{by:'Gabo'},exercises:[{id:'e1',name:'Sentadilla',sets:[{count:3,reps:'8'}]}]},{id:'own1',name:'Mi rutina',exercises:[{id:'e2',name:'Curl',sets:[{count:3,reps:'12'}]}]}]));
localStorage.setItem('gym_schedule',JSON.stringify({'1':'asg_a1','3':'own1','0':'asg_a1','2':'asg_a1','4':'asg_a1','5':'asg_a1','6':'asg_a1'}));}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script(SEED); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    check('sin sesión puede crear', pg.evaluate("gymLock()") is None)
    login(pg, 'lau', 'secreta9'); pg.wait_for_timeout(600); (pg.click('#sync-later') if pg.locator('#sync-later').count() else None)
    pg.evaluate("try{closeSheet()}catch(e){}; _asgLast=0; asgRefresh(true)"); pg.wait_for_timeout(1500)
    lk = pg.evaluate("gymLock()")
    check('su coach lo tiene apagado', lk and lk.get('lock') and lk.get('by') == 'Gabo', lk)
    pg.click('nav button[data-tab="gym"]'); pg.wait_for_timeout(800)
    check('no hay botón para agregar rutinas', pg.locator('#gym-sport, #gym-new, #gym-import').count() == 0)
    check('no se editan las rutinas', pg.locator('[data-gym-edit]').count() == 0)
    names = pg.evaluate("[...document.querySelectorAll('.gym-routine-name')].map(x=>x.textContent)")
    check('solo ve las asignadas', names == ['Pierna A'], names)
    check('dice quién le asigna', 'de Gabo' in pg.inner_text('#gym-content') or 'te las asigna Gabo' in pg.inner_text('#gym-content'))
    wk = pg.evaluate("document.querySelector('.gym-day[data-gym-dow=\"3\"] .gym-day-v').textContent")
    check('su rutina propia sale de la semana', wk == '—', wk)
    pg.click('.gym-day[data-gym-dow="1"]'); pg.wait_for_timeout(400)
    check('la semana no se cambia', not pg.evaluate("document.getElementById('backdrop').classList.contains('show')"))
    pg.evaluate("openGymEditor(null)"); pg.wait_for_timeout(400)
    check('el editor no abre', not pg.evaluate("document.getElementById('backdrop').classList.contains('show')"))
    pg.evaluate("openRoutineHub()"); pg.wait_for_timeout(400)
    check('las plantillas no abren', not pg.evaluate("document.getElementById('backdrop').classList.contains('show')"))
    check('su rutina propia sigue guardada', pg.evaluate("gymRoutinesRaw().some(r=>r.id==='own1')"))
    pg.screenshot(path='/tmp/t/lock_gym.png', full_page=True)
    pg.evaluate("openGymWorkout('asg_a1', keyDate())"); pg.wait_for_timeout(800)
    check('en el entreno no hay Editar rutina', pg.locator('#gym-edit').count() == 0)
    check('pero sí puede reemplazar un ejercicio', pg.locator('[data-gym-swap]').count() >= 1)
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
    # El coach lo enciende
    for l in sb.links:
        if l['client'] == U: l['own'] = True
    pg.evaluate("_asgLast=0; asgRefresh(true)"); pg.wait_for_timeout(1500)
    check('al encenderlo vuelve todo', pg.evaluate("gymLock()") is None and pg.locator('#gym-sport').count() == 1 and pg.locator('[data-gym-edit]').count() == 2, pg.locator('[data-gym-edit]').count())
    check('sin errores', not errs, errs[:3])
    b.close()
print('permiso del atleta:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
