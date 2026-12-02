# Comida:
# - «Añadir alimento» trae la opción de escanear el código de barras (para la comida desde la que se abrió);
# - los alimentos se arrastran entre desayuno, comida, cena y snack (mouse, puntitos y mantener presionado).
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
SEED = """localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
var d=new Date();var k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
var m={};m[k]={breakfast:[{name:'Avena',grams:60,per100g:{kcal:380,protein:13,carbs:67,fat:7}},{name:'Huevo',grams:150,per100g:{kcal:150,protein:12.5,carbs:1,fat:11}}],lunch:[{name:'Pollo',grams:200,per100g:{kcal:165,protein:31,carbs:0,fat:3.6}}]};
localStorage.setItem('meal_log',JSON.stringify(m));}"""
names = lambda pg: pg.evaluate("(()=>{const d=mealLog()[keyDate()]||{};return Object.fromEntries(MEALS.map(m=>[m.id,(d[m.id]||[]).map(x=>x.name)]))})()")
def center(pg, sel):
    bb = pg.locator(sel).first.bounding_box(); return bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2
def touch(cdp, typ, x=None, y=None):
    cdp.send('Input.dispatchTouchEvent', {'type': typ, 'touchPoints': [] if typ == 'touchEnd' else [{'x': x, 'y': y}]})
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 400, 'height': 860}, locale='es', has_touch=True); pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script(SEED); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    login(pg, 'ana', 'secreta1', False); pg.wait_for_timeout(600)
    pg.click('nav button[data-tab="comida"]'); pg.wait_for_timeout(600)
    # Escanear desde «Añadir alimento»
    pg.click('.meal-group[data-meal-id="dinner"] [data-mc-add]'); pg.wait_for_timeout(400)
    check('añadir alimento trae Escanear código de barras', pg.locator('#food-scan-in').is_visible())
    pg.evaluate("window._scanCalled=0; window.Android={openBarcodeScanner(){window._scanCalled++}}")
    pg.click('#food-scan-in'); pg.wait_for_timeout(300)
    check('abre el escáner para la cena', pg.evaluate("window._scanCalled") == 1 and pg.evaluate("window._pendingScanMeal") == 'dinner', pg.evaluate("window._pendingScanMeal"))
    pg.evaluate("delete window.Android; closeSheet()"); pg.wait_for_timeout(400)
    check('cada alimento tiene de dónde tomarlo', pg.locator('.meal-item .meal-grip').count() == 3)
    # Mouse: Huevo (desayuno) → cena vacía
    x, y = center(pg, '.meal-group[data-meal-id="breakfast"] .meal-item[data-mi="1"]'); tx, ty = center(pg, '.meal-group[data-meal-id="dinner"]')
    pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x, y + 20, steps=3); pg.mouse.move(tx, ty, steps=8)
    check('al arrastrar se marca la comida de destino', pg.locator('.meal-group.meal-drop[data-meal-id="dinner"]').count() == 1)
    pg.screenshot(path='/tmp/t/food_dnd_drag.png')
    pg.mouse.up(); pg.wait_for_timeout(400)
    n = names(pg)
    check('mouse: Huevo pasa a la cena', n['breakfast'] == ['Avena'] and n['dinner'] == ['Huevo'], n)
    check('no abre el editor al soltar', not pg.evaluate("document.getElementById('backdrop').classList.contains('show')"))
    # Táctil desde los puntitos: Pollo → desayuno, antes de Avena
    cdp = c.new_cdp_session(pg)
    gx, gy = center(pg, '.meal-group[data-meal-id="lunch"] .meal-item[data-mi="0"] .meal-grip'); ax, ay = center(pg, '.meal-group[data-meal-id="breakfast"] .meal-item[data-mi="0"]')
    touch(cdp, 'touchStart', gx, gy)
    for k in range(1, 9): touch(cdp, 'touchMove', gx, gy + (ay - 8 - gy) * k / 8)
    touch(cdp, 'touchEnd'); pg.wait_for_timeout(400)
    n = names(pg)
    check('táctil con los puntitos: Pollo arriba de Avena en desayuno', n['breakfast'] == ['Pollo', 'Avena'] and n['lunch'] == [], n)
    # Mantener presionado: Avena → snack
    vx, vy = center(pg, '.meal-group[data-meal-id="breakfast"] .meal-item[data-mi="1"] .meal-item-name'); sx, sy = center(pg, '.meal-group[data-meal-id="snack"]')
    touch(cdp, 'touchStart', vx, vy); pg.wait_for_timeout(550)
    for k in range(1, 9): touch(cdp, 'touchMove', vx, vy + (sy - vy) * k / 8)
    touch(cdp, 'touchEnd'); pg.wait_for_timeout(400)
    n = names(pg)
    check('mantener presionado: Avena pasa al snack', n['snack'] == ['Avena'] and n['breakfast'] == ['Pollo'], n)
    # Deslizar rápido no mueve nada (es scroll)
    vx, vy = center(pg, '.meal-group[data-meal-id="breakfast"] .meal-item[data-mi="0"] .meal-item-name')
    touch(cdp, 'touchStart', vx, vy)
    for k in range(1, 6): touch(cdp, 'touchMove', vx, vy + 40 * k)
    touch(cdp, 'touchEnd'); pg.wait_for_timeout(300)
    check('deslizar sin mantener no mueve el alimento', names(pg) == n)
    # Un toque normal abre el editor de porción
    pg.click('.meal-group[data-meal-id="dinner"] .meal-item .meal-item-name'); pg.wait_for_timeout(400)
    check('un toque sigue abriendo la porción', 'Huevo' in pg.inner_text('#sheet-title') or pg.locator('.portion-meal-picker').count() == 1, pg.inner_text('#sheet-title'))
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
    pg.screenshot(path='/tmp/t/food_dnd_after.png', full_page=True)
    check('sin errores', not errs, errs[:3])
    b.close()
print('comida arrastrar y escanear:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
