# Mensajes de error reales cuando el servidor rechaza algo: no es lo mismo «sin internet» que
# «pesa demasiado», «sin permiso» o «falló el servidor». Y eliminar una plantilla no se traga el error.
import datetime, json
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
T = datetime.date.today()
K = lambda n: (T - datetime.timedelta(days=n)).isoformat()
sb.add('gabo', 'secreta9', True, ['coach', 'nutriologo'], 'Gabo'); G = sb.users['gabo']['id']
sb.add('lau', 'secreta9', False, [], 'Laura'); U = sb.users['lau']['id']
LK = {'id': 'Lcoach', 'spec': G, 'client': U, 'role': 'coach', 'status': 'active', 'code': None, 'accepted_at': K(40) + 'T12:00:00Z', 'created_at': K(40) + 'T12:00:00Z'}
sb.links.append(LK)
RT = {'id': 'asg_a1', 'name': 'Pierna A', 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]}
TB = sb.tables; TB['assignments'] = []
TB['templates'] = [{'id': 't0', 'owner_id': G, 'kind': 'routine', 'name': 'Pierna A', 'payload': RT, 'updated_at': K(1) + 'T12:00:00Z', 'created_at': K(1) + 'T12:00:00Z'}]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); errs = []; dialogs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: (dialogs.append((d.type, d.message)), d.accept()))
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg, 'gabo', 'secreta9'); pg.wait_for_timeout(900)
    if pg.locator('#sync-later').count(): pg.click('#sync-later')
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(1500)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(500)
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1200)
    # El servidor contesta `status` + `body` a lo que se le mande a `tabla` con ese método (lo demás sigue al simulador)
    def reject(tabla, method, status, body):
        pg.route('**/rest/v1/' + tabla + '*', lambda route: route.fulfill(status=status, content_type='application/json', headers=sb.H, body=json.dumps(body))
                 if route.request.method == method else sb.handle(route))
    def nota():   # guarda una plantilla de indicaciones y devuelve el mensaje que ve el especialista
        pg.click('#tab-sp-templates [data-tp-new="note"]'); pg.wait_for_timeout(600)
        pg.fill('#te-name', 'Prueba'); pg.fill('#te-text', 'x'); pg.click('#sheet-save'); pg.wait_for_timeout(900)
        m = pg.evaluate("(document.getElementById('te-msg')||{}).textContent||''")
        pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(400)
        return m
    # 1) Pesa demasiado: el servidor rechaza por el límite de tamaño del contenido (check de `payload`)
    reject('templates', 'POST', 400, {'code': '23514', 'message': 'new row for relation "templates" violates check constraint "templates_payload_check"'})
    m = nota(); pg.unroute('**/rest/v1/templates*')
    check('contenido demasiado pesado: lo dice y no culpa al internet', 'pesa demasiado' in m.lower() and 'internet' not in m.lower(), m)
    # 2) Otro rechazo del servidor (500): tampoco es el internet
    reject('templates', 'POST', 500, {'message': 'boom'})
    m = nota(); pg.unroute('**/rest/v1/templates*')
    check('falla del servidor: lo dice y no culpa al internet', 'servidor' in m.lower() and 'internet' not in m.lower(), m)
    # 3) Sin internet de verdad: ahí sí
    pg.route('**/rest/v1/templates*', lambda route: route.abort() if route.request.method == 'POST' else sb.handle(route))
    m = nota(); pg.unroute('**/rest/v1/templates*')
    check('sin internet: pide revisar la conexión', 'internet' in m.lower(), m)
    check('nada de lo rechazado se guardó', [x['name'] for x in TB['templates']] == ['Pierna A'], [x['name'] for x in TB['templates']])
    # 4) Sin permiso: el atleta terminó el vínculo mientras la hoja Asignar estaba abierta
    pg.click('#tab-sp-templates [data-tp-assign="t0"]'); pg.wait_for_timeout(900)
    idx = next(i for i, l in enumerate(pg.evaluate("[...document.querySelectorAll('.usr-check')].map(l=>l.innerText.trim())")) if 'Laura' in l)
    pg.click('[data-as-c="%d"]' % idx); LK['status'] = 'ended'
    pg.click('#sheet-save'); pg.wait_for_timeout(1200)
    m = pg.evaluate("(document.getElementById('as-msg')||{}).textContent||''"); LK['status'] = 'active'
    check('sin permiso: lo dice y no culpa al internet', 'permiso' in m.lower() and 'internet' not in m.lower(), m)
    check('y no se asignó nada', len(TB['assignments']) == 0, len(TB['assignments']))
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(400)
    # 5) Eliminar una plantilla y que el servidor falle: se avisa y la plantilla sigue en la lista
    reject('templates', 'DELETE', 500, {'message': 'boom'}); dialogs.clear()
    pg.click('#tab-sp-templates [data-tp-del="t0"]'); pg.wait_for_timeout(1200); pg.unroute('**/rest/v1/templates*')
    al = [m for t, m in dialogs if t == 'alert']
    check('eliminar que falla: avisa por qué', len(al) == 1 and 'servidor' in al[0].lower(), dialogs)
    check('y la plantilla sigue en la lista', pg.locator('#tab-sp-templates [data-tp-del="t0"]').count() == 1 and len(TB['templates']) == 1)
    dialogs.clear()
    pg.click('#tab-sp-templates [data-tp-del="t0"]'); pg.wait_for_timeout(1200)
    check('eliminar que sí funciona: sin aviso y desaparece', [t for t, m in dialogs] == ['confirm'] and pg.locator('#tab-sp-templates [data-tp-del="t0"]').count() == 0 and len(TB['templates']) == 0, dialogs)
    check('sin errores', not errs, errs[:3])
    b.close()
print('mensajes de error:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
