# Las rutinas asignadas se reponen siempre: al abrir la app, al revisar asignaciones aunque la lista no
# haya cambiado, y después de una bajada del respaldo que pisó la lista de rutinas (otra sesión del mismo
# atleta subió su lista sin ellas). Antes solo se reponían cuando cambiaba la lista de asignaciones.
import datetime
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
T = datetime.date.today()
K = lambda n: (T - datetime.timedelta(days=n)).isoformat()
sb.add('gabo', 'secreta9', True, ['coach'], 'Gabo'); G = sb.users['gabo']['id']
sb.add('lau', 'secreta9', False, [], 'Laura'); U = sb.users['lau']['id']
sb.links.append({'id': 'Lcoach', 'spec': G, 'client': U, 'role': 'coach', 'status': 'active', 'code': None, 'accepted_at': K(40) + 'T12:00:00Z', 'created_at': K(40) + 'T12:00:00Z'})
def rt(name): return {'id': 'tpl_' + name, 'name': name, 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]}
def asg(i, name, d): return {'id': i, 'specialist_id': G, 'client_id': U, 'role': 'coach', 'kind': 'routine', 'name': name, 'payload': rt(name), 'note': None, 'author_name': 'Gabo',
                             'status': 'active', 'created_at': K(d) + 'T12:00:00Z', 'updated_at': K(d) + 'T12:00:00Z', 'expires_at': None}
TB = sb.tables; TB['templates'] = []
TB['assignments'] = [asg('a1', 'Pierna A', 30), asg('a2', 'Torso A', 29)]
MIA = {'id': 'mia1', 'name': 'Mi rutina', 'exercises': [{'id': 'm1', 'name': 'Dominadas', 'sets': [{'count': 3, 'reps': '6'}]}]}
NAMES = "gymRoutines().map(r=>r.name).sort()"
TODAS = ['Mi rutina', 'Pierna A', 'Torso A']
# Lo que deja otra sesión del mismo atleta que no tenía las asignadas: su lista de rutinas, sin ellas
STRIP = "localStorage.setItem('gym_routines', JSON.stringify(JSON.parse(localStorage.getItem('gym_routines')||'[]').filter(r=>!String(r.id).startsWith('asg_'))))"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    # Atleta ya vinculada: al entrar se le activa el respaldo solo (hoja «Bienvenida»)
    login(pg, 'lau', 'secreta9'); pg.wait_for_timeout(2500)
    pg.evaluate("try{closeSheet()}catch(e){}")
    check('el respaldo está activado', pg.evaluate("syncOn()"))
    pg.evaluate("(async()=>{ saveGymRoutines(gymRoutines().concat([%s])); const s=gymSchedule(); s['1']='asg_a1'; saveGymSchedule(s); await syncNow(); })()" % __import__('json').dumps(MIA)); pg.wait_for_timeout(1200)
    doc = lambda: sorted(r.get('name') for r in (sb.docs.get((U, 'gym_routines', '')) or {}).get('value') or [])
    check('base: el atleta ve sus dos rutinas asignadas y la suya, y están en su respaldo', pg.evaluate(NAMES) == TODAS and doc() == TODAS, [pg.evaluate(NAMES), doc()])
    # 1) Otra sesión sube la lista sin las asignadas; este dispositivo baja ese respaldo
    sb.docs[(U, 'gym_routines', '')] = {'value': [MIA], 'updated_at': sb.ts()}
    pg.evaluate("syncNow()"); pg.wait_for_timeout(1500)
    check('tras bajar un respaldo que las pisó, las asignadas se reponen', pg.evaluate(NAMES) == TODAS, pg.evaluate(NAMES))
    check('sin duplicarlas', pg.evaluate("gymRoutines().filter(r=>String(r.id).startsWith('asg_')).length") == 2)
    check('y el día que tenía programado sigue igual', pg.evaluate("gymSchedule()['1']") == 'asg_a1', pg.evaluate("gymSchedule()"))
    pg.evaluate("syncNow()"); pg.wait_for_timeout(1200)
    check('el respaldo vuelve a quedar con las asignadas', doc() == TODAS, doc())
    # 2) La lista de asignaciones no cambió, pero las rutinas ya no están en la lista local
    pg.evaluate(STRIP); pg.evaluate("asgRefresh(true)"); pg.wait_for_timeout(1200)
    check('al revisar asignaciones se reponen aunque la lista no haya cambiado', pg.evaluate(NAMES) == TODAS, pg.evaluate(NAMES))
    # 3) Al abrir la app
    pg.evaluate(STRIP); pg.reload(); pg.wait_for_timeout(2500)
    check('al abrir la app se reponen', pg.evaluate(NAMES) == TODAS, pg.evaluate(NAMES))
    # 4) Lo que el especialista retiró no revive
    TB['assignments'][1]['status'] = 'ended'
    pg.evaluate("asgRefresh(true)"); pg.wait_for_timeout(1200); pg.evaluate("syncNow()"); pg.wait_for_timeout(1200)
    check('una asignación retirada sale y no revive', pg.evaluate(NAMES) == ['Mi rutina', 'Pierna A'], pg.evaluate(NAMES))
    check('sin errores', not errs, errs[:3])
    b.close()
print('reponer rutinas asignadas:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
