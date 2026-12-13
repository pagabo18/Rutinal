# Almacenamiento del navegador lleno al 100 % al abrir la app: antes la app lo tomaba por «sin almacenamiento»,
# no leía nada de lo guardado y se veía vacía (y sin sesión). Ahora lee lo guardado y avisa.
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
TB = sb.tables; TB['templates'] = []
TB['assignments'] = [{'id': 'a1', 'specialist_id': G, 'client_id': U, 'role': 'coach', 'kind': 'routine', 'name': 'Pierna A', 'note': None, 'author_name': 'Gabo', 'status': 'active',
                      'payload': {'id': 'tpl_a1', 'name': 'Pierna A', 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]},
                      'created_at': K(30) + 'T12:00:00Z', 'updated_at': K(30) + 'T12:00:00Z', 'expires_at': None}]
NAMES = "gymRoutines().map(r=>r.name).sort()"
WARN = "(()=>{const w=document.getElementById('app-warn'); return w && !w.hidden && w.offsetParent ? w.innerText : ''})()"
DENTRO = "document.documentElement.classList.contains('auth-ok')"
# Llena el almacenamiento hasta el último carácter (al final, claves de una letra con valor vacío)
FILL = """() => { let i = 0;
  for (const [tag, n] of [['A', 200000], ['B', 20000], ['C', 500], ['D', 20]]) { const s = 'x'.repeat(n); try { for (;;) localStorage.setItem('__relleno' + tag + (i++), s); } catch (e) {} }
  try { for (;;) localStorage.setItem('_' + (i++), ''); } catch (e) {}
  for (const c of 'abcdefghijklmnopqrstuvwxyz') { try { localStorage.setItem(c, ''); } catch (e) { break; } }
  try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return false; } catch (e) { return true; } }"""
FREE = "Object.keys(localStorage).filter(k=>k.startsWith('__relleno')||/^_\\d+$/.test(k)||/^[a-z]$/.test(k)).forEach(k=>localStorage.removeItem(k))"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("try{localStorage.setItem('rutinal_lang','es')}catch(e){}")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg, 'lau', 'secreta9'); pg.wait_for_timeout(2500)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.evaluate("syncNow()"); pg.wait_for_timeout(1200)
    pg.evaluate("S.set('weight_log', {'2026-12-01': 71.5})"); pg.wait_for_timeout(300)
    check('base: con sesión, su rutina asignada y sin avisos', pg.evaluate(DENTRO) and pg.evaluate(NAMES) == ['Pierna A'] and not pg.evaluate(WARN), [pg.evaluate(NAMES), pg.evaluate(WARN)])
    check('el almacenamiento quedó lleno hasta el último carácter', pg.evaluate(FILL))
    # Se abre la app con el almacenamiento lleno
    pg.reload(); pg.wait_for_timeout(3000)
    pg.evaluate("try{closeSheet()}catch(e){}")
    check('lleno al abrir: la sesión sigue', pg.evaluate(DENTRO))
    check('lleno al abrir: se lee lo guardado (rutinas y peso)', pg.evaluate(NAMES) == ['Pierna A'] and pg.evaluate("(S.get('weight_log', {})||{})['2026-12-01']") == 71.5, [pg.evaluate(NAMES), pg.evaluate("S.get('weight_log', null)")])
    w = pg.evaluate(WARN)
    check('lleno al abrir: se avisa que el almacenamiento está lleno', 'almacenamiento' in w.lower() and 'lleno' in w.lower(), w)
    pg.evaluate("S.set('weight_log', Object.assign({}, S.get('weight_log', {}), {'2026-12-02': 71.2}))")
    check('lleno al abrir: lo nuevo se conserva durante la sesión', pg.evaluate("(S.get('weight_log', {})||{})['2026-12-02']") == 71.2)
    # Se libera espacio: lo pendiente se guarda de verdad y el aviso se quita
    pg.evaluate(FREE); pg.evaluate("storageRetry()"); pg.wait_for_timeout(600)
    check('al liberar espacio se guarda lo pendiente y el aviso se quita', not pg.evaluate(WARN) and pg.evaluate("(JSON.parse(localStorage.getItem('weight_log')||'{}'))['2026-12-02']") == 71.2, [pg.evaluate(WARN), pg.evaluate("localStorage.getItem('weight_log')")])
    check('sin errores', not errs, errs[:3])
    b.close()
print('almacenamiento lleno al abrir:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
