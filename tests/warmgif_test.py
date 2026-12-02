# Calentamiento y cardio con GIF: cada máquina tiene su animación y los ejercicios de las plantillas de
# calentamiento la suya (o la más parecida por nombre); se ven en la plantilla y al entrenar.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
src = open('wo_test.py').read(); lang = 'es'
exec(src[src.index('SEED3='):src.index('body=lambda')])
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 400, 'height': 860}, locale=lang); pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script(SEED3); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    login(pg, 'ana', 'secreta1', False)
    pg.evaluate("openGymEditor('rc1')"); pg.wait_for_timeout(800)
    pg.click('.cv-ed-list [data-cv-tpl]'); pg.wait_for_timeout(500)
    pg.click('[data-cvw="1"]'); pg.wait_for_timeout(1500)
    n_it = pg.locator('.cvw-it').count(); n_g = pg.locator('.cvw-it img.gym-anim').count()
    check('la plantilla de calentamiento muestra el GIF de sus ejercicios', n_it >= 3 and n_g >= n_it - 1, (n_it, n_g))
    pg.screenshot(path='/tmp/t/warmgif_tpl.png')
    pg.click('#cvw-use'); pg.wait_for_timeout(500); pg.click('#sheet-save'); pg.wait_for_timeout(600)
    pg.evaluate("closeSheet(); openGymWorkout('rc1')"); pg.wait_for_timeout(1500)
    if pg.locator('[data-cv-kind="warmup"] .cv-it').count() == 0 and pg.locator('.cv-addrow, .cv-card-h').count():
        pass
    n_w = pg.locator('[data-cv-kind="warmup"] .cv-it').count(); g_w = pg.locator('[data-cv-kind="warmup"] .cv-it img.gym-anim').count()
    check('al entrenar, el calentamiento trae sus GIF', n_w >= 3 and g_w >= n_w - 1, (n_w, g_w))
    pg.screenshot(path='/tmp/t/warmgif_wo.png')
    names = pg.evaluate("[...document.querySelectorAll('[data-cv-kind=\"warmup\"] .cv-it')].map(x=>x.querySelector('b').textContent+':'+(x.querySelector('img.gym-anim')?x.querySelector('img.gym-anim').src.split('/exercises/')[1].split('/')[0]:'—'))")
    print(names)
    check('cada máquina con su animación (caminadora, bici…)', pg.evaluate("cvGifEx({m:'cinta'}).dbId==='Walking_Treadmill' && cvGifEx({m:'bici'}).dbId==='Bicycling_Stationary' && cvGifEx({m:'libre',name:'Series de aproximación del primer ejercicio'})===null"))
    check('sin errores', not errs, errs[:3])
    b.close()
print('GIF de calentamiento:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
