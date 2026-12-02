# Hábitos ya no está en la barra de abajo ni en Más (estorbaba); se puede encender en Más → Personalizar.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
src = open('wo_test.py').read(); lang = 'es'
exec(src[src.index('SEED3='):src.index('body=lambda')])
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale=lang); pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script(SEED3); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    login(pg, 'ana', 'secreta1', False); pg.wait_for_timeout(800)
    nav = pg.evaluate("[...document.querySelectorAll('nav button')].filter(b=>b.offsetParent).map(b=>b.dataset.tab)")
    check('la barra ya no tiene Hábitos', 'habitos' not in nav and nav == ['hoy', 'comida', 'gym', 'mas'], nav)
    pg.click('nav button[data-tab="mas"]'); pg.wait_for_timeout(500)
    check('Más tampoco lo muestra', pg.locator('.mas-row[data-mas="habits"]:visible').count() == 0)
    pg.screenshot(path='/tmp/t/habitsoff.png')
    pg.evaluate("modSet('habitos', true)"); pg.wait_for_timeout(300)
    nav2 = pg.evaluate("[...document.querySelectorAll('nav button')].filter(b=>b.offsetParent).map(b=>b.dataset.tab)")
    check('se puede volver a encender', 'habitos' in nav2, nav2)
    pg.evaluate("modSet('habitos', false)"); pg.wait_for_timeout(300)
    check('y apagar otra vez', 'habitos' not in pg.evaluate("[...document.querySelectorAll('nav button')].filter(b=>b.offsetParent).map(b=>b.dataset.tab)"))
    check('sin errores', not errs, errs[:3])
    b.close()
print('hábitos fuera:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
