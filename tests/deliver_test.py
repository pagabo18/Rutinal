# Que lo asignado sí llegue:
# - «Agregar atleta» pregunta primero si la persona ya usa Rutinal;
# - si ya tiene cuenta se le invita por su usuario: le aparece al abrir la app y acepta con un toque;
# - una cuenta creada por el especialista que nadie ha abierto se marca «No ha entrado», con aviso en su ficha,
#   aviso al asignarle y «Reenviar acceso» (contraseña nueva) mientras no se haya usado.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
sb.add('coachy', 'secreta9', False, ['coach', 'nutriologo'], 'Coach Y'); G = sb.users['coachy']['id']
sb.add('iron_dragon', 'secreta7', name='Héctor Orozco'); H = sb.users['iron_dragon']['id']
RT = lambda n: {'name': n, 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]}
sb.tables['templates'] = [{'id': 't0', 'owner_id': G, 'kind': 'routine', 'name': 'Pierna', 'payload': RT('Pierna'), 'updated_at': '2026-11-10T12:00:00Z', 'created_at': '2026-11-10T12:00:00Z'}]
def page(b):
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); pg.errs = []; pg.on('pageerror', lambda e: pg.errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es');"); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700); return pg
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    N = page(b); login(N, 'coachy', 'secreta9'); (N.click('#sync-later') if N.locator('#sync-later').is_visible() else None)
    N.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); N.wait_for_timeout(800)
    N.click('nav button[data-tab="sp-clients"]'); N.wait_for_timeout(900)
    # --- Cuenta nueva que nadie ha abierto ---
    N.click('#sp-invite2'); N.wait_for_timeout(500)
    check('pregunta si ya usa Rutinal', '¿Esta persona ya usa Rutinal?' in N.inner_text('#sheet-body') and N.locator('[data-add]').count() == 3)
    N.screenshot(path='/tmp/t/del_choose.png')
    N.click('[data-add="new"]'); N.wait_for_timeout(1200)
    N.fill('#ca-name', 'Héctor'); N.click('#sheet-save'); N.wait_for_timeout(1500)
    pw1 = N.inner_text('.usr-cred').split('Contraseña:')[1].strip()
    N.evaluate("closeSheet(); _sp.at=0; tabRenderers['sp-clients']()"); N.wait_for_timeout(1200)
    check('en la lista sale «No ha entrado»', N.locator('.sp-at-row .sp-unseen').count() == 1 and 'Todavía no entra a su cuenta' in N.inner_text('.sp-at-row'), N.inner_text('#sp-list')[:120])
    N.screenshot(path='/tmp/t/del_list.png')
    N.click('.sp-at-row'); N.wait_for_timeout(1800)
    check('su ficha lo explica y ofrece reenviar el acceso', N.locator('.sp-unseen-box').count() == 1 and 'hector' in N.inner_text('.sp-unseen-box') and N.locator('#sp-resend').count() == 1 and N.locator('#sp-other').count() == 1, N.inner_text('.sp-unseen-box')[:200] if N.locator('.sp-unseen-box').count() else '')
    N.screenshot(path='/tmp/t/del_ficha.png')
    # Al asignarle algo, avisa que no lo verá hasta que entre
    N.evaluate("(async()=>{const l=spClients(_sp.links).find(x=>x.username==='hector'); window.__toasts=[]; const o=showToast; showToast=function(m){window.__toasts.push(m); return o.apply(this,arguments)}; await asgInsert(_tpls.find(x=>x.id==='t0')||{id:'t0',kind:'routine',name:'Pierna',payload:{name:'Pierna',exercises:[]}}, [l], null, null);})()")
    N.wait_for_timeout(3200)
    check('al asignarle avisa que todavía no entra', any('todavía no entra' in m for m in N.evaluate("window.__toasts")), N.evaluate("window.__toasts"))
    # Reenviar acceso: contraseña nueva
    N.click('#sp-resend'); N.wait_for_timeout(400); N.click('#sheet-save'); N.wait_for_timeout(900)
    pw2 = N.inner_text('.usr-cred').split('Contraseña:')[1].strip()
    check('reenviar acceso da una contraseña nueva que sí sirve', pw2 != pw1 and sb.users['hector']['pass'] == pw2 and 'wa.me' in N.get_attribute('.ca-wa', 'href'), (pw1, pw2))
    N.screenshot(path='/tmp/t/del_resend.png')
    N.evaluate("closeSheet()")
    # El atleta entra con esa cuenta: deja de salir el aviso y ya no se puede cambiar su contraseña
    A = page(b); A.fill('#auth-user', 'hector'); A.fill('#auth-pass', pw2); A.click('#auth-submit'); A.wait_for_timeout(2500)
    check('el atleta entra con el acceso nuevo', sb.users['hector'].get('seen') is True)
    N.evaluate("_sp.at=0; _sp.client=null; tabRenderers['sp-clients']()"); N.wait_for_timeout(1500)
    check('ya no sale «No ha entrado»', N.locator('.sp-at-row .sp-unseen').count() == 0)
    r = N.evaluate("sbFetch('/functions/v1/athletes',{method:'POST',body:{action:'reset',client_id:'%s',password:'otraclave123'}}).then(x=>x.json())" % sb.users['hector']['id'])
    check('una cuenta ya usada no se puede resetear', r == {'ok': False, 'error': 'in_use'} and sb.users['hector']['pass'] == pw2, r)
    # --- Ya tiene cuenta: invitar por usuario ---
    N.evaluate("spInvite()"); N.wait_for_timeout(500); N.click('[data-add="user"]'); N.wait_for_timeout(400)
    N.fill('#iu-user', 'nadie.aqui'); N.click('#sheet-save'); N.wait_for_timeout(600)
    check('usuario que no existe: lo dice', 'No encontré ese usuario' in N.inner_text('#iu-msg'), N.inner_text('#iu-msg'))
    N.fill('#iu-user', '@Iron_Dragon'); N.screenshot(path='/tmp/t/del_user.png'); N.click('#sheet-save'); N.wait_for_timeout(800)
    pend = [l for l in sb.links if l['client'] == H]
    check('crea la invitación reservada para esa cuenta', len(pend) == 2 and all(l['status'] == 'pending' and l['code'] for l in pend) and 'Héctor Orozco' in N.inner_text('#sheet-body'), N.inner_text('#sheet-body')[:160])
    N.screenshot(path='/tmp/t/del_sent.png')
    N.evaluate("closeSheet()"); N.wait_for_timeout(800)
    check('queda en «Invitaciones sin usar» con su nombre', 'Héctor Orozco' in N.inner_text('#tab-sp-clients'))
    # Al atleta le aparece sola al abrir la app
    B = page(b); B.fill('#auth-user', 'iron_dragon'); B.fill('#auth-pass', 'secreta7'); B.click('#auth-submit'); B.wait_for_timeout(4500)
    if B.locator('#sync-later').is_visible(): B.click('#sync-later'); B.wait_for_timeout(3500)
    txt = B.inner_text('#sheet-body') if B.locator('#rv-ok').count() else ''
    check('al atleta le aparece la invitación al abrir', B.locator('#rv-ok').count() == 1 and 'te invita para acompañarte como' in txt and 'creó tu cuenta' not in txt, txt[:160])
    B.screenshot(path='/tmp/t/del_accept.png')
    B.click('#rv-ok'); B.wait_for_timeout(2000)
    check('acepta con un toque y queda vinculado', all(l['status'] == 'active' for l in sb.links if l['client'] == H) and len([l for l in sb.links if l['client'] == H]) == 2)
    N.evaluate("_sp.at=0; tabRenderers['sp-clients']()"); N.wait_for_timeout(1500)
    check('ya sale en la lista del especialista, sin aviso', 'Héctor Orozco' in N.inner_text('#sp-list') and N.locator('.sp-at-row .sp-unseen').count() == 0, N.inner_text('#sp-list')[:200])
    # Invitar otra vez a quien ya es atleta
    N.evaluate("spInviteUser('iron_dragon')"); N.wait_for_timeout(400); N.click('#sheet-save'); N.wait_for_timeout(800)
    check('si ya es tu atleta, lo dice y no duplica', 'ya es tu atleta' in N.inner_text('#sheet-body') and len([l for l in sb.links if l['client'] == H]) == 2)
    check('sin errores', not N.errs and not A.errs and not B.errs, (N.errs[:2], A.errs[:2], B.errs[:2]))
    b.close()
print('entrega:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
