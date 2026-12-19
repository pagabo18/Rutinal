# «Poner rutina»: el camino único del especialista para asignar, en tres pasos (para quién · qué rutina · qué días).
# Entra desde Inicio, Atletas y la ficha; sirve para una rutina suelta o una semana completa; lo creado sigue ahí mismo.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
sb.add('coachy', 'secreta9', False, ['coach', 'nutriologo'], 'Coach Y'); G = sb.users['coachy']['id']
sb.add('laura', 'secreta5', name='Laura Díaz'); L = sb.users['laura']['id']
A_ = sb.users['ana']['id']
for i, u in enumerate([A_, L]):
    sb.links.append({'id': 'k%d' % i, 'spec': G, 'client': u, 'role': 'coach', 'status': 'active', 'code': None, 'accepted_at': '2026-11-01T12:00:00Z', 'created_at': '2026-11-01T12:00:00Z'})
sb.users['ana']['seen'] = True; sb.users['laura']['seen'] = True
RT = lambda n, **kw: dict({'name': n, 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]}, **kw)
TB = sb.tables
TB['templates'] = [{'id': 't%d' % i, 'owner_id': G, 'kind': 'routine', 'name': n, 'payload': p, 'updated_at': '2026-11-%02dT12:00:00Z' % (10 + i), 'created_at': '2026-11-%02dT12:00:00Z' % (10 + i)} for i, (n, p) in enumerate([
    ('Pierna pesada', RT('Pierna pesada')), ('Torso', RT('Torso')),
    ('Fase 1 · Día 1', RT('Fase 1 · Día 1', pkg='Fase 1', dows=[1])), ('Fase 1 · Día 2', RT('Fase 1 · Día 2', pkg='Fase 1', dows=[3])), ('Fase 1 · Día 3', RT('Fase 1 · Día 3', pkg='Fase 1', dows=[5]))])]
TB['assignments'] = [{'id': 'a1', 'specialist_id': G, 'client_id': A_, 'role': 'coach', 'kind': 'routine', 'name': 'Vieja', 'payload': RT('Vieja', dows=[1, 4]), 'note': None, 'author_name': 'Coach Y', 'status': 'active', 'created_at': '2026-11-20T12:00:00Z', 'updated_at': '2026-11-20T12:00:00Z', 'expires_at': None}]
act = lambda cid: sorted([(a['name'], sorted((a['payload'] or {}).get('dows', []))) for a in TB['assignments'] if a['client_id'] == cid and a['kind'] == 'routine' and a['status'] == 'active'])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')"); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    login(pg, 'coachy', 'secreta9'); pg.wait_for_timeout(800); (pg.click('#sync-later') if pg.locator('#sync-later').is_visible() else None)
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(1200)
    # --- Desde Inicio: los tres pasos ---
    check('Inicio tiene «Poner rutina a un atleta»', pg.locator('#tab-sp-home #sp-put-h').count() == 1)
    pg.click('#sp-put-h'); pg.wait_for_timeout(1200)
    steps = lambda: pg.evaluate("[...document.querySelectorAll('.ar-steps li')].map(l=>[l.className, l.querySelector('span').textContent])")
    check('paso 1: para quién', steps() == [['on', 'Para quién'], ['', 'Qué rutina'], ['', 'Qué días']] and pg.locator('.ar-ath').count() == 3 and 'Tú' in pg.inner_text('#ar-who'), pg.inner_text('#ar-who'))
    pg.screenshot(path='/tmp/t/put_1.png')
    pg.click('#sheet-save'); pg.wait_for_timeout(300)
    check('pide elegir a alguien', pg.inner_text('#ar-msg') != '')
    pg.click('.ar-ath:has-text("Ana") input'); pg.click('#sheet-save'); pg.wait_for_timeout(500)
    check('paso 2: semanas completas y rutinas sueltas, con importar, crear y prehechas', steps()[1][0] == 'on' and pg.locator('[data-ar-p]').count() == 1 and pg.locator('[data-ar-t]').count() == 2 and pg.locator('.ar-new button').count() == 3 and 'Ana' in pg.inner_text('.ar-q'), pg.inner_text('.ar-q'))
    pg.screenshot(path='/tmp/t/put_2.png')
    pg.click('[data-ar-t="t0"]'); pg.wait_for_timeout(400)
    check('paso 3: días, vigencia y un botón con su nombre', steps()[2][0] == 'on' and pg.locator('#ar-dows').count() == 1 and pg.inner_text('#sheet-save') == 'Poner a Ana' and 'Pierna pesada' in pg.inner_text('.ar-sum'), pg.inner_text('#sheet-save'))
    pg.click('#ar-dows [data-dow="1"]'); pg.click('#ar-dows [data-dow="5"]')
    pg.screenshot(path='/tmp/t/put_3.png')
    pg.click('#sheet-save'); pg.wait_for_timeout(1500)
    check('queda puesta en sus días y la anterior deja libre el lunes', act(A_) == [('Pierna pesada', [1, 5]), ('Vieja', [4])], act(A_))
    check('pantalla de listo: a quién y que le llega', pg.inner_text('#sheet-title') == 'Listo' and 'Ana' in pg.inner_text('.ar-res') and 'La ve al abrir la app' in pg.inner_text('.ar-res'), pg.inner_text('#sheet-body')[:200])
    check('le avisa por el chat', any('Te puse la rutina Pierna pesada' in (n.get('body') or '') for n in TB.get('notes', [])), [n.get('body') for n in TB.get('notes', [])][-1:])
    pg.screenshot(path='/tmp/t/put_done.png')
    # «Poner otra» regresa al paso 2 con la misma persona; ahora una semana completa
    pg.click('#ar-more'); pg.wait_for_timeout(400)
    pg.click('[data-ar-p="Fase 1"]'); pg.wait_for_timeout(400)
    check('semana completa: un selector de días por rutina y «quitar las anteriores»', pg.locator('.pkg-as').count() == 3 and pg.locator('#ar-repl').is_checked())
    pg.click('#sheet-save'); pg.wait_for_timeout(2000)
    check('la semana completa reemplaza lo anterior', act(A_) == [('Fase 1 · Día 1', [1]), ('Fase 1 · Día 2', [3]), ('Fase 1 · Día 3', [5])], act(A_))
    pg.click('#ar-see'); pg.wait_for_timeout(1800)
    wk = pg.evaluate("[...document.querySelectorAll('.spf-days .spf-dw')].map(b=>b.querySelector('.spf-dw-b b').textContent)")
    check('«Ver su semana» abre su Plan con la semana puesta', pg.locator('[data-sp-t="plan"].on').count() == 1 and wk[0] == 'Fase 1 · Día 1' and wk[2] == 'Fase 1 · Día 2', wk)
    # --- Desde la ficha: sin paso 1 ---
    check('la ficha tiene «Poner rutina» siempre a la vista', pg.locator('#sp-put').count() == 1 and pg.locator('#sp-week-pkg').count() == 0)
    pg.screenshot(path='/tmp/t/put_ficha.png')
    pg.click('#sp-put'); pg.wait_for_timeout(1000)
    check('desde la ficha empieza en «Qué rutina»', steps()[0][0] == 'done' and steps()[1][0] == 'on' and pg.locator('[data-ar-go]').count() == 0, steps())
    # Crear nueva: se guarda en la biblioteca y sigue al paso 3
    pg.click('#ar-blank'); pg.wait_for_timeout(600)
    pg.fill('#ge-name', 'Movilidad express'); pg.evaluate("gymEditorSync(); _gymEdit.exercises.push({id:'n1',name:'Gato-camello',sets:[{count:2,reps:'10',note:''}],circuit:null}); gymDrawEditor(true)"); pg.wait_for_timeout(300); pg.click('#sheet-save'); pg.wait_for_timeout(1500)
    check('lo creado sigue en el mismo camino', pg.locator('#ar-dows').count() == 1 and 'Movilidad express' in pg.inner_text('.ar-sum') and any(t['name'] == 'Movilidad express' for t in TB['templates']), pg.inner_text('#sheet-body')[:120])
    pg.click('#sheet-save'); pg.wait_for_timeout(1500)
    check('sin días también se asigna', ('Movilidad express', []) in act(A_), act(A_))
    pg.click('#ar-end'); pg.wait_for_timeout(600)
    # --- Desde Atletas, a varias personas ---
    pg.evaluate("_sp.client=null"); pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(1200)
    if pg.locator('#sp-back').count(): pg.click('#sp-back'); pg.wait_for_timeout(800)
    check('Atletas tiene «Poner rutina»', pg.locator('#sp-put-l').count() == 1)
    pg.click('#sp-put-l'); pg.wait_for_timeout(1000)
    pg.click('.ar-ath:has-text("Ana") input'); pg.click('.ar-ath:has-text("Laura") input'); pg.click('#sheet-save'); pg.wait_for_timeout(400)
    pg.click('[data-ar-t="t1"]'); pg.wait_for_timeout(400)
    check('con varias personas el botón lo dice', pg.inner_text('#sheet-save') == 'Poner a 2 atletas')
    pg.click('#ar-dows [data-dow="2"]'); pg.click('#sheet-save'); pg.wait_for_timeout(2000)
    check('queda puesta a las dos', ('Torso', [2]) in act(A_) and act(L) == [('Torso', [2])], (act(A_), act(L)))
    # Regresar tocando un paso
    pg.click('#ar-more'); pg.wait_for_timeout(300); pg.click('[data-ar-go="0"]'); pg.wait_for_timeout(300)
    check('tocar un paso hecho regresa a él, con lo elegido', steps()[0][0] == 'on' and pg.locator('.ar-ath input:checked').count() == 2)
    pg.evaluate("closeSheet()")
    pg.set_viewport_size({'width': 360, 'height': 780}); pg.wait_for_timeout(300)
    check('sin desborde a 360 px', pg.evaluate("document.documentElement.scrollWidth<=360"))
    check('sin errores', not errs, errs[:3])
    b.close()
print('poner rutina:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
