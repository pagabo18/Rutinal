# Las hojas (editor, Asignar, Importar PDF…) según el ancho de pantalla: centradas en compu y tablet,
# a pantalla completa en teléfono. En compu no deben tapar el menú lateral ni quedar pegadas a una esquina.
import datetime
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
T = datetime.date.today()
K = lambda n: (T - datetime.timedelta(days=n)).isoformat()
sb.add('gabo', 'secreta9', True, ['coach', 'nutriologo'], 'Gabo'); G = sb.users['gabo']['id']
sb.add('lau', 'secreta9', False, [], 'Laura'); U = sb.users['lau']['id']
sb.links.append({'id': 'Lcoach', 'spec': G, 'client': U, 'role': 'coach', 'status': 'active', 'code': None, 'accepted_at': K(40) + 'T12:00:00Z', 'created_at': K(40) + 'T12:00:00Z'})
RT = {'id': 'asg_a1', 'name': 'Pierna A', 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]}
TB = sb.tables; TB['assignments'] = []
TB['templates'] = [{'id': 't0', 'owner_id': G, 'kind': 'routine', 'name': 'Pierna A', 'payload': RT, 'updated_at': K(1) + 'T12:00:00Z', 'created_at': K(1) + 'T12:00:00Z'}]
RECT = """(() => { const r = document.getElementById('sheet').getBoundingClientRect(), n = document.querySelector('nav').getBoundingClientRect();
  return { left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height),
           vw: innerWidth, vh: innerHeight, navRight: Math.round(n.right), navBottom: Math.round(n.bottom), vis: getComputedStyle(document.getElementById('sheet')).visibility }; })()"""
def boot(b, w, h):
    pg = b.new_context(viewport={'width': w, 'height': h}, locale='es').new_page(); pg.errs = []
    pg.on('pageerror', lambda e: pg.errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg, 'gabo', 'secreta9'); pg.wait_for_timeout(900)
    if pg.locator('#sync-later').count(): pg.click('#sync-later')
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(1500)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(600)
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1200)
    return pg
def editor(pg):   # la hoja más alta: «+ Rutina» → «Crear rutina nueva»
    pg.click('#tab-sp-templates [data-tp-new="routine"]'); pg.wait_for_timeout(700)
    pg.click('#te-new-routine'); pg.wait_for_timeout(900)
    return pg.evaluate(RECT)
def close(pg):
    for _ in range(3): pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(450)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    # ---- Compu (1440×900): menú lateral a la izquierda ----
    pg = boot(b, 1440, 900)
    r = pg.evaluate(RECT)
    check('compu: cerrada, la hoja queda fuera de la pantalla', r['top'] >= r['vh'], r)
    pg.click('#tab-sp-templates [data-tp-assign="t0"]'); pg.wait_for_timeout(900)
    r = pg.evaluate(RECT)
    check('compu: Asignar sale centrada', abs((r['left'] + r['right']) / 2 - r['vw'] / 2) <= 2 and r['w'] <= 560, r)
    check('compu: no tapa el menú lateral', r['left'] >= r['navRight'], r)
    check('compu: flota separada del borde de abajo, dentro de la pantalla', 0 <= r['top'] and r['bottom'] < r['vh'] - 10, r)
    close(pg)
    r = editor(pg)
    check('compu: el editor de rutinas sale centrado y cabe en la pantalla (su contenido se desplaza adentro)',
          abs((r['left'] + r['right']) / 2 - r['vw'] / 2) <= 2 and r['top'] >= 0 and r['bottom'] <= r['vh'] and r['h'] <= 0.85 * r['vh'] + 1, r)
    close(pg)
    r = pg.evaluate(RECT)
    check('compu: al cerrar vuelve a quedar fuera de la pantalla', r['top'] >= r['vh'], r)
    check('compu: sin errores', not pg.errs, pg.errs[:3]); pg.context.close()
    # ---- Tablet (800×1000): menú abajo ----
    pg = boot(b, 800, 1000)
    pg.click('#tab-sp-templates [data-tp-assign="t0"]'); pg.wait_for_timeout(900)
    r = pg.evaluate(RECT)
    check('tablet: la hoja sale centrada y no ocupa todo el ancho', abs((r['left'] + r['right']) / 2 - r['vw'] / 2) <= 2 and r['w'] <= 640 and r['bottom'] <= r['vh'], r)
    close(pg)
    r = pg.evaluate(RECT)
    check('tablet: cerrada queda fuera de la pantalla', r['top'] >= r['vh'], r)
    check('tablet: sin errores', not pg.errs, pg.errs[:3]); pg.context.close()
    # ---- Teléfono (390×844): página a pantalla completa, como antes ----
    pg = boot(b, 390, 844)
    pg.click('#tab-sp-templates [data-tp-assign="t0"]'); pg.wait_for_timeout(900)
    r = pg.evaluate(RECT)
    check('teléfono: la hoja es una página a pantalla completa', r['left'] == 0 and r['top'] == 0 and r['w'] == r['vw'] and r['h'] == r['vh'], r)
    close(pg)
    r = pg.evaluate(RECT)
    check('teléfono: cerrada no se ve', r['vis'] == 'hidden' and r['left'] >= r['vw'], r)
    check('teléfono: sin errores', not pg.errs, pg.errs[:3])
    b.close()
print('hojas por ancho de pantalla:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
