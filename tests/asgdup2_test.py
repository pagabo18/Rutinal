# Asignar sin duplicar por los demás caminos (no solo la hoja Asignar): «Para mí», asignar un grupo y
# tocar un día de «Su semana». Y los textos bien conjugados cuando quien ya la tiene eres tú.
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
sb.links.append({'id': 'L0', 'spec': G, 'client': U, 'role': 'coach', 'status': 'active', 'code': None, 'accepted_at': K(40) + 'T12:00:00Z', 'created_at': K(40) + 'T12:00:00Z'})
RT = {'id': 'r1', 'name': 'Pierna A', 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]}
def tpl(i, name, **extra): return {'id': i, 'owner_id': G, 'kind': 'routine', 'name': name, 'payload': dict(RT, name=name, **extra), 'updated_at': K(2) + 'T12:00:00Z', 'created_at': K(2) + 'T12:00:00Z'}
TB = sb.tables
# Una rutina suelta y un grupo «Semana» de dos rutinas (lunes y miércoles)
TB['templates'] = [tpl('t0', 'Pierna A'), tpl('t2', 'Semana · Lunes', pkg='Semana', dows=[1]), tpl('t3', 'Semana · Miércoles', pkg='Semana', dows=[3])]
# Laura ya tiene la rutina del lunes del grupo, puesta en martes
TB['assignments'] = [{'id': 'a1', 'specialist_id': G, 'client_id': U, 'role': 'coach', 'kind': 'routine', 'name': 'Semana · Lunes',
                      'payload': dict(RT, name='Semana · Lunes', src='t2', srcAt=K(2) + 'T12:00:00Z', dows=[2], pkg='Semana'), 'note': None, 'author_name': 'Gabo',
                      'status': 'active', 'created_at': K(10) + 'T12:00:00Z', 'updated_at': K(10) + 'T12:00:00Z', 'expires_at': None}]
act = lambda c, name: [a for a in TB['assignments'] if a['client_id'] == c and a['name'] == name and a.get('status', 'active') == 'active']
TOAST = "(document.querySelector('#toast.show')||{}).textContent||''"
SHEET = "document.getElementById('sheet').classList.contains('show')"
MSG = "(document.getElementById('as-msg')||{}).textContent||''"
YO = 'Ya tienes activa esta plantilla; no se duplicó. Para actualizarla o cambiarle los días, abre tu ficha y toca la rutina en el Plan.'
YO_Y_LAURA = 'Tú y Laura ya tienen activa esta plantilla; no se duplicó. Para actualizarla o cambiarle los días, abre la ficha de cada uno y toca la rutina en el Plan.'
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
    def biblioteca():   # entra (o vuelve a entrar) a la Biblioteca: la lista se pinta de nuevo
        pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(300)
        pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(700)
        pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1300)
    def assign(tid, who):   # abre Asignar, marca a esos y guarda
        pg.click('#tab-sp-templates [data-tp-assign="%s"]' % tid); pg.wait_for_timeout(900)
        labels = pg.evaluate("[...document.querySelectorAll('.usr-check')].map(l=>l.innerText.trim())")
        pg.evaluate("document.querySelectorAll('[data-as-c]').forEach(c=>c.checked=false)")
        for w in who: pg.click('[data-as-c="%d"]' % next(i for i, l in enumerate(labels) if w in l))
        pg.click('#sheet-save'); pg.wait_for_timeout(1500)
    biblioteca()
    # 1) «Para mí»: la primera vez la asigna; la segunda no la duplica y lo dice
    pg.click('#tab-sp-templates [data-tp-me="t0"]'); pg.wait_for_timeout(2000)
    check('«Para mí» la asigna', len(act(G, 'Pierna A')) == 1, len(act(G, 'Pierna A')))
    biblioteca()
    pg.click('#tab-sp-templates [data-tp-me="t0"]'); pg.wait_for_timeout(2000)
    toast = pg.evaluate(TOAST)
    check('«Para mí» otra vez no la duplica y lo dice', len(act(G, 'Pierna A')) == 1 and 'Ya la tenías' in toast, [len(act(G, 'Pierna A')), toast])
    # 2) Hoja Asignar marcándote a ti («Tú»): bien conjugado
    biblioteca()
    assign('t0', ['Tú'])
    m = pg.evaluate(MSG)
    check('Asignar a «Tú» cuando ya la tienes: no se duplica y la frase va en segunda persona', len(act(G, 'Pierna A')) == 1 and pg.evaluate(SHEET) and m == YO, [len(act(G, 'Pierna A')), m])
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(400)
    # 3) Tú y Laura: se le asigna a Laura y el aviso dice que tú ya la tenías
    assign('t0', ['Tú', 'Laura'])
    toast = pg.evaluate(TOAST)
    check('mezclado: se asigna a quien le falta', len(act(G, 'Pierna A')) == 1 and len(act(U, 'Pierna A')) == 1, [len(act(G, 'Pierna A')), len(act(U, 'Pierna A'))])
    check('mezclado: el aviso se lee bien', toast == 'Asignada a Laura · Tú ya la tenías', toast)
    # 4) Los dos ya la tienen
    assign('t0', ['Tú', 'Laura'])
    m = pg.evaluate(MSG)
    check('tú y otra persona ya la tienen: la frase se lee bien', m == YO_Y_LAURA and len(act(U, 'Pierna A')) == 1, m)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(400)
    # 5) Asignar un grupo sin reemplazar: la rutina del grupo que Laura ya tenía no se duplica; toma los días del grupo
    pg.click('[data-pkg-assign="Semana"]'); pg.wait_for_timeout(1000)
    pg.click('label.usr-check:has-text("Laura") input'); pg.click('#pk-repl'); pg.wait_for_timeout(100)
    pg.click('#sheet-save'); pg.wait_for_timeout(2400)
    lun, mie = act(U, 'Semana · Lunes'), act(U, 'Semana · Miércoles')
    check('grupo: la que ya tenía no se duplica y queda en el día del grupo', len(lun) == 1 and lun[0]['id'] == 'a1' and lun[0]['payload'].get('dows') == [1], [(a['id'], a['payload'].get('dows')) for a in lun])
    check('grupo: la que le faltaba sí se asigna', len(mie) == 1 and mie[0]['payload'].get('dows') == [3], [(a['id'], a['payload'].get('dows')) for a in mie])
    check('grupo: sus otras rutinas no se tocan', len(act(U, 'Pierna A')) == 1)
    # 6) «Su semana»: tocar un día y elegir de la biblioteca una rutina que ya tiene le suma ese día, no otra copia
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(400)
    pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(1200)
    pg.locator('#tab-sp-clients .sp-row-n', has_text='Laura').first.click(); pg.wait_for_timeout(1800)
    pg.click('#tab-sp-clients [data-sp-t="plan"]'); pg.wait_for_timeout(800)
    pg.click('.spf-dw[data-spf-dw="5"]'); pg.wait_for_timeout(1500)
    pg.click('[data-pick="t:t0"]'); pg.wait_for_timeout(2000)
    pa = act(U, 'Pierna A')
    check('su semana: no hay otra copia y la que tenía ahora va el viernes', len(pa) == 1 and 5 in [int(d) for d in (pa[0]['payload'].get('dows') or [])], [(a['id'], a['payload'].get('dows')) for a in pa])
    check('sin errores', not errs, errs[:3])
    b.close()
print('asignar sin duplicar (otros caminos):', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
