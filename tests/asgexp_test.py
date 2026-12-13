# Una asignación vencida no cuenta como «ya la tiene»: el atleta ya no la ve, así que reutilizarla lo deja
# sin nada. Asignar un grupo y tocar un día de «Su semana» deben dejarle una asignación viva. Y la que sí
# está viva y se reutiliza en un grupo toma la vigencia elegida en la hoja del grupo.
import datetime
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
T = datetime.date.today()
K = lambda n: (T - datetime.timedelta(days=n)).isoformat()
NOW = datetime.datetime.utcnow()
ISO = lambda h: (NOW + datetime.timedelta(hours=h)).strftime('%Y-%m-%dT%H:%M:%S.000Z')
sb.add('gabo', 'secreta9', True, ['coach'], 'Gabo'); G = sb.users['gabo']['id']
sb.add('lau', 'secreta9', False, [], 'Laura'); U = sb.users['lau']['id']
sb.links.append({'id': 'L0', 'spec': G, 'client': U, 'role': 'coach', 'status': 'active', 'code': None, 'accepted_at': K(40) + 'T12:00:00Z', 'created_at': K(40) + 'T12:00:00Z'})
RT = {'id': 'r1', 'name': 'Pierna A', 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]}
def tpl(i, name, **extra): return {'id': i, 'owner_id': G, 'kind': 'routine', 'name': name, 'payload': dict(RT, name=name, **extra), 'updated_at': K(2) + 'T12:00:00Z', 'created_at': K(2) + 'T12:00:00Z'}
def asg(i, name, src, exp, **extra): return {'id': i, 'specialist_id': G, 'client_id': U, 'role': 'coach', 'kind': 'routine', 'name': name,
    'payload': dict(RT, name=name, src=src, srcAt=K(2) + 'T12:00:00Z', **extra), 'note': None, 'author_name': 'Gabo',
    'status': 'active', 'created_at': K(10) + 'T12:00:00Z', 'updated_at': K(10) + 'T12:00:00Z', 'expires_at': exp}
TB = sb.tables
# Una rutina suelta y un grupo «Semana» de dos rutinas (lunes y miércoles)
TB['templates'] = [tpl('t0', 'Pierna A'), tpl('t2', 'Semana · Lunes', pkg='Semana', dows=[1]), tpl('t3', 'Semana · Miércoles', pkg='Semana', dows=[3])]
# Laura tuvo la suelta y la del lunes, pero ya vencieron (siguen «active» en el servidor); la del miércoles
# sigue viva y vence en dos días
TB['assignments'] = [asg('a0', 'Pierna A', 't0', ISO(-24), dows=[4]),
                     asg('a1', 'Semana · Lunes', 't2', ISO(-24), dows=[2], pkg='Semana'),
                     asg('a2', 'Semana · Miércoles', 't3', ISO(48), dows=[6], pkg='Semana')]
live = lambda a: not a.get('expires_at') or a['expires_at'] > datetime.datetime.utcnow().isoformat()   # lo que el servidor le deja ver al atleta
act = lambda name: [a for a in TB['assignments'] if a['client_id'] == U and a['name'] == name and a.get('status', 'active') == 'active' and live(a)]
hrs = lambda iso: (datetime.datetime.strptime(iso[:19], '%Y-%m-%dT%H:%M:%S') - datetime.datetime.utcnow()).total_seconds() / 3600
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def page():
        pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); pg.errs = []
        pg.on('pageerror', lambda e: pg.errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
        pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')")
        pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700); return pg
    pg = page()
    login(pg, 'gabo', 'secreta9'); pg.wait_for_timeout(900)
    if pg.locator('#sync-later').count(): pg.click('#sync-later')
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(1500)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(500)
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1300)
    def grupo(ttl):   # asigna el grupo «Semana» a Laura, sin reemplazar, con esa vigencia
        pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(300)
        pg.click('[data-pkg-assign="Semana"]'); pg.wait_for_timeout(1000)
        pg.click('label.usr-check:has-text("Laura") input'); pg.click('#pk-repl'); pg.select_option('#pk-ttl', ttl); pg.wait_for_timeout(100)
        pg.click('#sheet-save'); pg.wait_for_timeout(2400)
    # 1) Grupo, vigencia «Permanente»
    grupo('')
    lun, mie = act('Semana · Lunes'), act('Semana · Miércoles')
    check('grupo: la que tenía vencida no se reutiliza: queda una viva en el día del grupo', len(lun) == 1 and lun[0]['id'] != 'a1' and lun[0]['payload'].get('dows') == [1], [(a['id'], a['payload'].get('dows'), a.get('expires_at')) for a in lun])
    check('grupo: la que tenía viva no se duplica y toma el día del grupo', len(mie) == 1 and mie[0]['id'] == 'a2' and mie[0]['payload'].get('dows') == [3], [(a['id'], a['payload'].get('dows')) for a in mie])
    check('grupo: la reutilizada toma la vigencia elegida (permanente)', len(mie) == 1 and mie[0].get('expires_at') is None, [a.get('expires_at') for a in mie])
    # 2) Otra vez, ahora por una semana: las dos ya están vivas, se reutilizan y vencen en una semana
    grupo('7d')
    lun, mie = act('Semana · Lunes'), act('Semana · Miércoles')
    check('grupo otra vez: no se duplica ninguna', len(lun) == 1 and len(mie) == 1, [len(lun), len(mie)])
    check('grupo otra vez: las reutilizadas toman la vigencia elegida (1 semana)', all(a.get('expires_at') and 167 < hrs(a['expires_at']) < 169 for a in lun + mie), [a.get('expires_at') for a in lun + mie])
    # 3) «Su semana»: la vencida no se ofrece como «ya asignada» y elegirla de la biblioteca deja una viva ese día
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(400)
    pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(1200)
    pg.locator('#tab-sp-clients .sp-row-n', has_text='Laura').first.click(); pg.wait_for_timeout(1800)
    pg.click('#tab-sp-clients [data-sp-t="plan"]'); pg.wait_for_timeout(800)
    jue = pg.evaluate("document.querySelector('.spf-dw[data-spf-dw=\"4\"] .spf-dw-b').innerText.replace(/\\n+/g,' | ')")
    check('su semana: el jueves, que era de la vencida, ya no la muestra como si la tuviera', 'Pierna A' not in jue and 'Descanso' in jue, jue)
    pg.click('.spf-dw[data-spf-dw="5"]'); pg.wait_for_timeout(1500)
    check('su semana: la vencida no sale entre las «ya asignadas»', pg.locator('[data-pick="a:a0"]').count() == 0 and pg.locator('[data-pick^="a:"]').count() == 2, pg.evaluate("[...document.querySelectorAll('[data-pick^=\"a:\"]')].map(b=>b.dataset.pick)"))
    pg.click('[data-pick="t:t0"]'); pg.wait_for_timeout(2000)
    pa = act('Pierna A')
    check('su semana: queda una asignación viva el viernes', len(pa) == 1 and pa[0]['id'] != 'a0' and [int(d) for d in (pa[0]['payload'].get('dows') or [])] == [5], [(a['id'], a['payload'].get('dows'), a.get('expires_at')) for a in pa])
    check('sin errores (especialista)', not pg.errs, pg.errs[:3])
    pg.context.close()
    # 4) Laura abre su app: ve las tres
    A = page()
    login(A, 'lau', 'secreta9'); A.wait_for_timeout(900)
    if A.locator('#sync-later').count(): A.click('#sync-later')
    A.evaluate("try{closeSheet()}catch(e){}"); A.evaluate("asgRefresh(true)"); A.wait_for_timeout(1500)
    ve = sorted(A.evaluate("gymRoutines().filter(r=>r.assigned).map(r=>r.name)"))
    check('la atleta ve las tres rutinas', ve == ['Pierna A', 'Semana · Lunes', 'Semana · Miércoles'], ve)
    check('sin errores (atleta)', not A.errs, A.errs[:3])
    b.close()
print('asignaciones vencidas no se reutilizan:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
