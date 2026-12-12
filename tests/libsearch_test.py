# El buscador de Biblioteca filtra al escribir (antes solo al pulsar Enter o salir del campo), sin perder
# el foco ni cambiar el campo por otro: cambiarlo a media escritura corta los acentos del teclado.
import datetime
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
T = datetime.date.today()
K = lambda n: (T - datetime.timedelta(days=n)).isoformat()
sb.add('gabo', 'secreta9', True, ['coach', 'nutriologo'], 'Gabo'); G = sb.users['gabo']['id']
RT = {'id': 'r1', 'name': 'x', 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]}
TB = sb.tables; TB['assignments'] = []
TB['templates'] = [{'id': 't%d' % i, 'owner_id': G, 'kind': k, 'name': n, 'payload': p, 'updated_at': K(i) + 'T12:00:00Z', 'created_at': K(i) + 'T12:00:00Z'}
                   for i, (k, n, p) in enumerate([('routine', 'Pierna A', RT), ('routine', 'Full body A', RT), ('routine', 'Torso B', RT), ('routine', 'Torso C', RT),
                                                  ('diet', 'Volumen 2800 kcal', {'meals': {}, 'goal': {'kcal': 2800}})])]
ROWS = "[...document.querySelectorAll('#tab-sp-templates .tpx.tpr b')].map(b=>b.textContent).sort()"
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
    check('base: se ven las 5 plantillas', len(pg.evaluate(ROWS)) == 5, pg.evaluate(ROWS))
    pg.click('#sp-tq'); pg.evaluate("document.getElementById('sp-tq').__mismo = 1")
    pg.keyboard.type('tor', delay=40); pg.wait_for_timeout(400)
    check('filtra al escribir, sin Enter', pg.evaluate(ROWS) == ['Torso B', 'Torso C'], pg.evaluate(ROWS))
    st = pg.evaluate("(()=>{const i=document.getElementById('sp-tq'); return [document.activeElement===i, i.__mismo===1, i.value]})()")
    check('el campo sigue siendo el mismo, con el foco y lo escrito', st == [True, True, 'tor'], st)
    pg.keyboard.type('so c', delay=40); pg.wait_for_timeout(400)
    check('seguir escribiendo afina el filtro', pg.evaluate(ROWS) == ['Torso C'] and pg.evaluate("document.getElementById('sp-tq').value") == 'torso c', pg.evaluate(ROWS))
    pg.keyboard.type('zzz', delay=40); pg.wait_for_timeout(400)
    check('sin coincidencias lo dice', pg.evaluate(ROWS) == [] and 'Nada coincide' in pg.inner_text('#tab-sp-templates'))
    for _ in range(10): pg.keyboard.press('Backspace')
    pg.wait_for_timeout(400)
    check('al borrar vuelven todas', len(pg.evaluate(ROWS)) == 5 and pg.evaluate("document.getElementById('sp-tq').value") == '', pg.evaluate(ROWS))
    # lo filtrado sigue funcionando: los botones de la lista responden
    pg.keyboard.type('pierna', delay=40); pg.wait_for_timeout(400)
    pg.click('#tab-sp-templates [data-tp-assign="t0"]'); pg.wait_for_timeout(900)
    check('los botones de la lista filtrada funcionan (abre Asignar)', pg.evaluate("document.getElementById('sheet').classList.contains('show')") and 'Pierna A' in pg.inner_text('#sheet-body'))
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(400)
    pg.click('#tab-sp-templates [data-tpl-g="k"] [data-v="routine"]'); pg.wait_for_timeout(600)
    check('el filtro por tipo respeta lo buscado', pg.evaluate(ROWS) == ['Pierna A'] and pg.evaluate("document.getElementById('sp-tq').value") == 'pierna', pg.evaluate(ROWS))
    check('sin errores', not errs, errs[:3])
    b.close()
print('buscador de biblioteca:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
