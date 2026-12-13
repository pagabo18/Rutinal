# Las metas y fases asignadas se reponen siempre, igual que las rutinas: al revisar asignaciones aunque la
# lista no haya cambiado, al abrir la app y después de una bajada del respaldo que las pisó.
# Antes solo se reponían cuando cambiaba la lista de asignaciones.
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
def asg(i, kind, name, payload, d): return {'id': i, 'specialist_id': G, 'client_id': U, 'role': 'coach', 'kind': kind, 'name': name, 'payload': payload, 'note': None, 'author_name': 'Gabo',
                                           'status': 'active', 'created_at': K(d) + 'T12:00:00Z', 'updated_at': K(d) + 'T12:00:00Z', 'expires_at': None}
TB = sb.tables; TB['templates'] = []
TB['assignments'] = [asg('g1', 'goal', 'Dormir 8 horas', {'type': 'custom', 'title': 'Dormir 8 horas', 'target': 8, 'unit': 'h'}, 20),
                     asg('p1', 'phase', 'Fases del plan', {'phases': [{'id': 'f1', 'type': 'bulk', 'start': K(10), 'end': K(-50)}, {'id': 'f2', 'type': 'cut', 'start': K(-51), 'end': K(-110)}]}, 19)]
MIA = {'id': 'mia', 'type': 'custom', 'title': 'Leer', 'target': 10, 'created': K(5)}
# Lo que ve el atleta: sus metas asignadas, la suya, y sus fases asignadas
GOALS = "[goalsAll().filter(g=>g.assigned).map(g=>g.id).sort(), goalsAll().filter(g=>!g.assigned).map(g=>g.id)]"
PHASES = "(S.get('phases', [])||[]).filter(p=>p.assigned).map(p=>p.type).sort()"
OKG, OKP = [['asg_g1'], ['mia']], ['bulk', 'cut']
# Lo que deja otra sesión del mismo atleta que no las tenía: sus listas sin lo asignado
STRIP = "S.set('goals', goalsAll().filter(g=>!g.assigned)); S.set('phases', (S.get('phases', [])||[]).filter(p=>!p.assigned))"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg, 'lau', 'secreta9'); pg.wait_for_timeout(2500)      # atleta vinculada: el respaldo se activa solo
    pg.evaluate("try{closeSheet()}catch(e){}")
    pg.evaluate("(async()=>{ goalsSave(goalsAll().concat([%s])); await syncNow(); })()" % __import__('json').dumps(MIA)); pg.wait_for_timeout(1500)
    check('base: el atleta tiene su meta asignada, la suya y sus dos fases', pg.evaluate(GOALS) == OKG and pg.evaluate(PHASES) == OKP, [pg.evaluate(GOALS), pg.evaluate(PHASES)])
    # 1) La lista de asignaciones no cambió, pero las metas y fases ya no están en este dispositivo
    pg.evaluate(STRIP); pg.evaluate("asgRefresh(true)"); pg.wait_for_timeout(1500)
    check('al revisar asignaciones se reponen aunque la lista no haya cambiado', pg.evaluate(GOALS) == OKG and pg.evaluate(PHASES) == OKP, [pg.evaluate(GOALS), pg.evaluate(PHASES)])
    # 2) Al abrir la app
    pg.evaluate(STRIP); pg.reload(); pg.wait_for_timeout(2800)
    check('al abrir la app se reponen', pg.evaluate(GOALS) == OKG and pg.evaluate(PHASES) == OKP, [pg.evaluate(GOALS), pg.evaluate(PHASES)])
    # 3) Otra sesión sube sus listas sin lo asignado; este dispositivo baja ese respaldo
    pg.evaluate("syncNow()"); pg.wait_for_timeout(1500)
    sb.docs[(U, 'goals', '')] = {'value': [MIA], 'updated_at': sb.ts()}
    sb.docs[(U, 'phases', '')] = {'value': [], 'updated_at': sb.ts()}
    pg.evaluate("syncNow()"); pg.wait_for_timeout(2000)
    check('tras bajar un respaldo que las pisó, se reponen', pg.evaluate(GOALS) == OKG and pg.evaluate(PHASES) == OKP, [pg.evaluate(GOALS), pg.evaluate(PHASES)])
    check('sin duplicarlas', pg.evaluate("goalsAll().length") == 2 and pg.evaluate("(S.get('phases', [])||[]).length") == 2, [pg.evaluate("goalsAll().length"), pg.evaluate("(S.get('phases', [])||[]).length")])
    # 4) Lo que el especialista retiró no revive
    TB['assignments'][0]['status'] = 'ended'
    pg.evaluate("asgRefresh(true)"); pg.wait_for_timeout(1500)
    check('una meta retirada sale y no revive', pg.evaluate(GOALS) == [[], ['mia']] and pg.evaluate(PHASES) == OKP, [pg.evaluate(GOALS), pg.evaluate(PHASES)])
    check('sin errores', not errs, errs[:3])
    b.close()
print('reponer metas y fases asignadas:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
