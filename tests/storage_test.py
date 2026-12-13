# Avisos cuando algo no se pudo guardar o respaldar:
#  A) Almacenamiento del navegador lleno: lo guardado no se pierde durante la sesión, se avisa, y al liberar
#     espacio queda guardado de verdad.
#  B) Un documento demasiado pesado para el respaldo: no se da por subido, Ajustes deja de decir solo
#     «activado», y una bajada de otro dispositivo no pisa lo que aún no se respaldó.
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
def asg(i, name, d): return {'id': i, 'specialist_id': G, 'client_id': U, 'role': 'coach', 'kind': 'routine', 'name': name, 'note': None, 'author_name': 'Gabo', 'status': 'active',
                             'payload': {'id': 'tpl_' + i, 'name': name, 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]},
                             'created_at': K(d) + 'T12:00:00Z', 'updated_at': K(d) + 'T12:00:00Z', 'expires_at': None}
TB = sb.tables; TB['templates'] = []; TB['assignments'] = [asg('a1', 'Pierna A', 30)]
NAMES = "gymRoutines().map(r=>r.name).sort()"
WARN = "(()=>{const w=document.getElementById('app-warn'); return w && !w.hidden && w.offsetParent ? w.innerText : ''})()"
FILL = """() => { let i = 0;
  for (const [tag, n] of [['A', 200000], ['B', 20000], ['C', 500], ['D', 20]]) { const s = 'x'.repeat(n); try { for (;;) localStorage.setItem('__relleno' + tag + (i++), s); } catch (e) {} } }"""
FREE = "Object.keys(localStorage).filter(k=>k.startsWith('__relleno')).forEach(k=>localStorage.removeItem(k))"
doc = lambda: sorted(r.get('name') for r in (sb.docs.get((U, 'gym_routines', '')) or {}).get('value') or [])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg, 'lau', 'secreta9'); pg.wait_for_timeout(2500)      # atleta vinculada: el respaldo se activa solo
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.evaluate("syncNow()"); pg.wait_for_timeout(1200)
    check('base: respaldo activado, una rutina asignada y sin avisos', pg.evaluate("syncOn()") and pg.evaluate(NAMES) == ['Pierna A'] and not pg.evaluate(WARN), [pg.evaluate(NAMES), pg.evaluate(WARN)])
    # ---------- A) almacenamiento lleno ----------
    pg.evaluate(FILL)
    TB['assignments'].append(asg('nueva1', 'RUTINA NUEVA', 0))
    pg.evaluate("asgRefresh(true)"); pg.wait_for_timeout(1500)
    check('lleno: la rutina recién asignada sí aparece', pg.evaluate(NAMES) == ['Pierna A', 'RUTINA NUEVA'], pg.evaluate(NAMES))
    w = pg.evaluate(WARN)
    check('lleno: se avisa que el almacenamiento está lleno', 'almacenamiento' in w.lower() and 'lleno' in w.lower(), w)
    pg.evaluate("S.set('weight_log', Object.assign({}, S.get('weight_log', {}), {'2026-12-01': 71.5}))")
    check('lleno: lo que el atleta guarda no se pierde durante la sesión', pg.evaluate("(S.get('weight_log', {})||{})['2026-12-01']") == 71.5, pg.evaluate("S.get('weight_log', null)"))
    pg.click('nav button[data-tab="gym"]'); pg.wait_for_timeout(700)
    check('lleno: la rutina nueva se ve en Gym', 'RUTINA NUEVA' in pg.inner_text('#tab-gym'))
    # se libera espacio: lo pendiente se guarda de verdad y el aviso se quita
    pg.evaluate(FREE); pg.evaluate("typeof storageRetry === 'function' && storageRetry()"); pg.wait_for_timeout(600)
    check('al liberar espacio se quita el aviso', not pg.evaluate(WARN), pg.evaluate(WARN))
    saved = pg.evaluate("[JSON.parse(localStorage.getItem('gym_routines')||'[]').map(r=>r.name).sort(), (JSON.parse(localStorage.getItem('weight_log')||'{}'))['2026-12-01']]")
    check('y lo pendiente queda guardado en el dispositivo', saved == [['Pierna A', 'RUTINA NUEVA'], 71.5], saved)
    pg.reload(); pg.wait_for_timeout(2500)
    check('sigue ahí al volver a abrir la app', pg.evaluate(NAMES) == ['Pierna A', 'RUTINA NUEVA'] and not pg.evaluate(WARN), pg.evaluate(NAMES))
    # ---------- B) documento demasiado pesado para el respaldo ----------
    pg.evaluate("syncNow()"); pg.wait_for_timeout(1200)
    STATUS = "(document.getElementById('btn-acct-sync')||{}).innerText||''"
    check('respaldo al día antes de la rutina pesada', doc() == ['Pierna A', 'RUTINA NUEVA'] and pg.evaluate("Object.keys(syncMeta().dirty||{}).length") == 0 and 'activado' in pg.evaluate(STATUS), [doc(), pg.evaluate(STATUS)])
    pg.evaluate("""async () => { const foto = 'data:image/jpeg;base64,' + 'A'.repeat(20000);
      const r = { id: 'pdf1', name: 'Rutina con fotos', source: 'pdf', exercises: Array.from({ length: 18 }, (_, i) => ({ id: 'e' + i, name: 'Ejercicio ' + i, photo: foto, sets: [{ count: 3, reps: '10' }] })) };
      saveGymRoutines(gymRoutinesRaw().concat([r])); await syncNow(); }"""); pg.wait_for_timeout(1200)
    check('pesado: de verdad pasa del límite y el servidor no lo tiene', pg.evaluate("localStorage.getItem('gym_routines').length") > 300000 and doc() == ['Pierna A', 'RUTINA NUEVA'], doc())
    check('pesado: no se da por subido (sigue pendiente)', 'gym_routines|' in pg.evaluate("Object.keys(syncMeta().dirty||{})"), pg.evaluate("Object.keys(syncMeta().dirty||{})"))
    st = pg.evaluate(STATUS)
    check('pesado: Ajustes ya no dice solo «activado»', 'sin respaldar' in st.lower(), st)
    w = pg.evaluate(WARN)
    check('pesado: se avisa que las rutinas no se respaldaron', 'rutinas' in w.lower() and 'respald' in w.lower(), w)
    pg.evaluate("openSyncSheet(false)"); pg.wait_for_timeout(500)
    sh = pg.inner_text('#sheet-body')
    check('pesado: la hoja de respaldo explica qué falta y por qué', 'rutinas' in sh.lower() and 'pesan demasiado' in sh.lower(), sh[-260:].replace('\n', ' | '))
    pg.click('#sync-now'); pg.wait_for_timeout(1500)
    m = pg.evaluate("(document.getElementById('sync-msg')||{}).textContent||''")
    check('pesado: «Sincronizar ahora» no dice que todo está al día', 'todo está al día' not in m.lower() and m != '', m)
    pg.evaluate("try{closeSheet()}catch(e){}")
    # otro dispositivo sube su lista: no debe pisar la rutina que aún no se respaldó
    sb.docs[(U, 'gym_routines', '')] = {'value': [{'id': 'otra1', 'name': 'De otro dispositivo', 'exercises': []}], 'updated_at': sb.ts()}
    pg.evaluate("syncNow()"); pg.wait_for_timeout(1500)
    check('pesado: una bajada no pisa lo que no se pudo respaldar', 'Rutina con fotos' in pg.evaluate(NAMES), pg.evaluate(NAMES))
    # se aligera (se borra la rutina pesada): se respalda y el aviso se quita
    pg.evaluate("(async()=>{ saveGymRoutines(gymRoutines().filter(r=>r.id!=='pdf1')); await syncNow(); })()"); pg.wait_for_timeout(1500)
    st = pg.evaluate(STATUS)
    check('al aligerar se respalda y el aviso se quita', doc() == ['Pierna A', 'RUTINA NUEVA'] and pg.evaluate("Object.keys(syncMeta().dirty||{}).length") == 0 and 'sin respaldar' not in st.lower() and not pg.evaluate(WARN), [doc(), st, pg.evaluate(WARN)])
    # una clave que se llame como algo heredado de Object no se toma por «pendiente de guardar»
    check('claves con nombre heredado (constructor, toString) no cuentan como pendientes', pg.evaluate("lsRaw('constructor') === null && lsRaw('toString') === null"))
    check('sin errores', not errs, errs[:3])
    b.close()
print('avisos de guardado y respaldo:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
