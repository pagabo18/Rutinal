# Mensajes de error reales en los demás accesos al servidor (no solo plantillas y asignaciones): cuando el
# servidor sí contestó (sin permiso, falló, pesa demasiado) ya no se dice «revisa tu internet».
# Cubre: entrar (perfil), la ficha del atleta (sus documentos) y «Sincronizar ahora» (subir y bajar el respaldo).
import datetime, json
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
TB = sb.tables; TB['templates'] = []; TB['assignments'] = []
INTERNET, SERVIDOR, PERMISO, PESA = 'internet', 'El servidor no pudo completar esto', 'No tienes permiso', 'Pesa demasiado'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    # El servidor contesta `status` + `body` a lo que se le mande a `ruta` con ese método (lo demás sigue al simulador)
    def reject(ruta, method, status, body):
        pg.route('**/rest/v1/' + ruta + '*', lambda route: route.fulfill(status=status, content_type='application/json', headers=sb.H, body=json.dumps(body))
                 if route.request.method == method else sb.handle(route))
    def allow(ruta): pg.unroute('**/rest/v1/' + ruta + '*')
    # 1) Entrar: el servidor falla al dar el perfil
    reject('profiles', 'GET', 500, {'message': 'internal'})
    pg.fill('#auth-user', 'gabo'); pg.fill('#auth-pass', 'secreta9'); pg.click('#auth-submit'); pg.wait_for_timeout(1500)
    m = pg.evaluate("(document.getElementById('auth-msg')||{}).textContent||''")
    check('entrar con el servidor fallando: no culpa al internet', SERVIDOR in m and INTERNET not in m, m)
    allow('profiles')
    login(pg, 'gabo', 'secreta9'); pg.wait_for_timeout(900)
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(1500)
    pg.evaluate("syncEnable()"); pg.wait_for_timeout(1500)      # respaldo activado, para probar «Sincronizar ahora»
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(500)
    # 2) Ficha del atleta: el servidor niega sus documentos (vínculo terminado) o falla
    def ficha():
        pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(500)
        pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(1200)
        pg.evaluate("_spDocs = null")
        pg.locator('#tab-sp-clients .sp-row-n', has_text='Laura').first.click(); pg.wait_for_timeout(1800)
        m = pg.evaluate("(document.querySelector('#tab-sp-clients .auth-msg')||{}).textContent||''")
        if pg.locator('#sp-back').count(): pg.click('#sp-back'); pg.wait_for_timeout(600)
        return m
    reject('user_docs', 'GET', 403, {'code': '42501', 'message': 'permission denied for table user_docs'})
    m = ficha()
    check('ficha sin permiso: lo dice', PERMISO in m and INTERNET not in m, m)
    allow('user_docs'); reject('user_docs', 'GET', 500, {'message': 'internal'})
    m = ficha()
    check('ficha con el servidor fallando: lo dice', SERVIDOR in m and INTERNET not in m, m)
    allow('user_docs')
    # 3) «Sincronizar ahora»: el servidor rechaza la subida o la bajada
    def sincronizar():
        pg.evaluate("S.set('weight_log', Object.assign({}, S.get('weight_log', {}), {['2026-12-' + String(10 + Math.floor(Math.random() * 18))]: 70 + Math.random()}))")
        pg.evaluate("openSyncSheet()"); pg.wait_for_timeout(500)
        pg.click('#sync-now'); pg.wait_for_timeout(1800)
        m = pg.evaluate("(document.getElementById('sync-msg')||{}).textContent||''")
        pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(300)
        return m
    reject('user_docs', 'POST', 500, {'message': 'internal'})
    m = sincronizar()
    check('sincronizar con el servidor fallando al subir: lo dice', SERVIDOR in m and 'conectar' not in m, m)
    allow('user_docs'); reject('user_docs', 'POST', 400, {'code': '23514', 'message': 'new row for relation "user_docs" violates check constraint "user_docs_size"'})
    m = sincronizar()
    check('sincronizar y el servidor dice que pesa demasiado: lo dice', PESA in m, m)
    allow('user_docs'); reject('user_docs', 'GET', 403, {'code': '42501', 'message': 'permission denied'})
    m = sincronizar()
    check('sincronizar sin permiso al bajar: lo dice', PERMISO in m and 'conectar' not in m, m)
    allow('user_docs')
    m = sincronizar()
    check('con el servidor bien, sincroniza', 'Listo' in m, m)
    # 4) Sin conexión de verdad sigue diciendo que no se pudo conectar
    sb.net = False
    m = sincronizar()
    check('sin red de verdad: sigue diciendo que no se pudo conectar', 'conectar' in m, m)
    sb.net = True
    check('sin errores', not errs, errs[:3])
    b.close()
print('errores reales en otros accesos:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
