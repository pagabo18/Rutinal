# Asignar desde la hoja «Asignar»: el especialista ve a quién quedó asignada («Asignada a Laura») y
# volver a asignar la misma plantilla a quien ya la tiene activa no la duplica.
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
sb.add('mar', 'secreta9', False, [], 'Mario'); M = sb.users['mar']['id']
for i, c in enumerate([U, M]):
    sb.links.append({'id': 'L%d' % i, 'spec': G, 'client': c, 'role': 'coach', 'status': 'active', 'code': None, 'accepted_at': K(40) + 'T12:00:00Z', 'created_at': K(40) + 'T12:00:00Z'})
RT = {'id': 'r1', 'name': 'Pierna A', 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]}
TB = sb.tables; TB['assignments'] = []
TB['templates'] = [{'id': 't0', 'owner_id': G, 'kind': 'routine', 'name': 'Pierna A', 'payload': RT, 'updated_at': K(1) + 'T12:00:00Z', 'created_at': K(1) + 'T12:00:00Z'},
                   {'id': 't1', 'owner_id': G, 'kind': 'routine', 'name': 'Torso B', 'payload': dict(RT, name='Torso B'), 'updated_at': K(2) + 'T12:00:00Z', 'created_at': K(2) + 'T12:00:00Z'},
                   {'id': 't2', 'owner_id': G, 'kind': 'note', 'name': 'Calentamiento', 'payload': {'text': 'Calienta 10 minutos antes de entrenar.'}, 'updated_at': K(3) + 'T12:00:00Z', 'created_at': K(3) + 'T12:00:00Z'}]
# Lo que dice la hoja cuando nadie la necesita: que no se duplicó y dónde se actualiza
YA1 = 'Laura ya tiene activa esta plantilla; no se duplicó. Para actualizarla o cambiarle los días, abre su ficha y toca la rutina en el Plan.'
YA2 = 'Laura y Mario ya tienen activa esta plantilla; no se duplicó. Para actualizarla o cambiarle los días, abre la ficha de cada uno y toca la rutina en el Plan.'
YA3 = 'Laura ya tiene activa esta plantilla; no se duplicó. Para actualizarla, abre su ficha y tócala en el Plan.'
act = lambda c, name='Pierna A': [a for a in TB['assignments'] if a['client_id'] == c and a['name'] == name and a.get('status', 'active') == 'active']
TOAST = "(document.querySelector('#toast.show')||{}).textContent||''"
SHEET = "document.getElementById('sheet').classList.contains('show')"
MSG = "(document.getElementById('as-msg')||{}).textContent||''"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg, 'gabo', 'secreta9'); pg.wait_for_timeout(900)
    if pg.locator('#sync-later').count(): pg.click('#sync-later')
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(1500)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(500)
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1200)
    def assign(tid, who, sel='#tab-sp-templates'):   # abre Asignar, marca a esos atletas y guarda
        pg.click('%s [data-tp-assign="%s"]' % (sel, tid)); pg.wait_for_timeout(900)
        labels = pg.evaluate("[...document.querySelectorAll('.usr-check')].map(l=>l.innerText.trim())")
        pg.evaluate("document.querySelectorAll('[data-as-c]').forEach(c=>c.checked=false)")
        for w in who: pg.click('[data-as-c="%d"]' % next(i for i, l in enumerate(labels) if w in l))
        pg.click('#sheet-save'); pg.wait_for_timeout(1300)
    # 1) Primera vez
    assign('t0', ['Laura'])
    toast = pg.evaluate(TOAST)
    check('al asignar avisa a quién quedó', 'Asignada a Laura' in toast and not pg.evaluate(SHEET), toast)
    check('y Laura la tiene una vez', len(act(U)) == 1, len(act(U)))
    # 2) Otra vez a la misma atleta: no se duplica y se le dice por qué
    assign('t0', ['Laura'])
    m = pg.evaluate(MSG)
    check('repetir no la duplica', len(act(U)) == 1, len(act(U)))
    check('y la hoja dice que ya la tiene y dónde se actualiza', pg.evaluate(SHEET) and m == YA1, m)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(400)
    # 3) A dos atletas, una ya la tiene: se asigna solo a quien le falta
    assign('t0', ['Laura', 'Mario'])
    toast = pg.evaluate(TOAST)
    check('se asigna solo a quien le falta', len(act(U)) == 1 and len(act(M)) == 1, [len(act(U)), len(act(M))])
    check('y el aviso lo dice', 'Asignada a Mario' in toast and 'Laura' in toast and 'ya la tenía' in toast, toast)
    # 3b) Las dos ya la tienen: el texto va en plural
    assign('t0', ['Laura', 'Mario'])
    m = pg.evaluate(MSG)
    check('si varios ya la tienen, el texto va en plural', pg.evaluate(SHEET) and m == YA2 and len(act(U)) == 1 and len(act(M)) == 1, m)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(400)
    # 3c) Una plantilla que no es rutina (indicación): sin «cambiarle los días»
    assign('t2', ['Laura'])
    assign('t2', ['Laura'])
    m = pg.evaluate(MSG)
    check('indicación repetida: no se duplica y el texto no habla de días', len(act(U, 'Calentamiento')) == 1 and m == YA3, [len(act(U, 'Calentamiento')), m])
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(400)
    # 4) Otra plantilla sí se puede asignar a la misma atleta
    assign('t1', ['Laura'])
    check('otra plantilla distinta sí se asigna', len(act(U, 'Torso B')) == 1 and 'Asignada a Laura' in pg.evaluate(TOAST), pg.evaluate(TOAST))
    # 5) Si el especialista se la retiró, puede volver a asignarla
    act(U)[0]['status'] = 'ended'
    assign('t0', ['Laura'])
    check('retirada y vuelta a asignar: queda una activa', len(act(U)) == 1 and 'Asignada a Laura' in pg.evaluate(TOAST), [len(act(U)), pg.evaluate(TOAST)])
    # 6) Desde la ficha del atleta → Asignar desde la biblioteca
    pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(1200)
    pg.locator('#tab-sp-clients .sp-row-n', has_text='Laura').first.click(); pg.wait_for_timeout(1800)
    pg.click('#tab-sp-clients [data-sp-t="plan"]'); pg.wait_for_timeout(600)
    pg.click('#sp-assign'); pg.wait_for_timeout(1200)
    pg.click('#sheet-body [data-tp-assign="t0"]'); pg.wait_for_timeout(900)
    pg.click('#sheet-save'); pg.wait_for_timeout(1300)
    m = pg.evaluate(MSG)
    check('desde la ficha tampoco se duplica', len(act(U)) == 1 and m == YA1, [len(act(U)), m])
    # 7) Con muchos atletas el servidor corta la respuesta (max-rows) sin avisar: la consulta de «ya la tiene»
    #    pregunta solo por los atletas elegidos, así que la fila de Laura no se queda fuera
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(400)
    for i in range(3):
        TB['assignments'].append({'id': 'z%d' % i, 'specialist_id': G, 'client_id': 'otro%d' % i, 'role': 'coach', 'kind': 'routine', 'name': 'Otra', 'payload': {'src': 't9'}, 'status': 'active', 'created_at': '2026-01-0%dT10:00:00+00:00' % (i + 1)})
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1200)
    sb.max_rows = 2
    assign('t0', ['Laura'])
    sb.max_rows = None
    m = pg.evaluate(MSG)
    check('con la respuesta del servidor recortada tampoco se duplica', len(act(U)) == 1 and m == YA1, [len(act(U)), m])
    check('sin errores', not errs, errs[:3])
    b.close()
print('asignar sin duplicar:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
