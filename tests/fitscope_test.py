# Recomendación de cuánto comer: para todo el día o solo para esa comida (con su parte del día).
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
SEED = """localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('food_goal_kcal','2000');
var d=new Date();var k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
var m={};m[k]={breakfast:[{name:'Avena',grams:100,per100g:{kcal:400,protein:13,carbs:67,fat:7}}],lunch:[{name:'Arroz',grams:100,per100g:{kcal:500,protein:7,carbs:100,fat:1}}]};
localStorage.setItem('meal_log',JSON.stringify(m));}"""
POLLO = "{name:'Pechuga de pollo',grams:100,per100g:{kcal:165,protein:31,carbs:0,fat:3.6}}"
left = lambda pg: pg.inner_text('.fit-left')
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('**/*', sb.handle); pg.add_init_script(SEED); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(800)
    login(pg, 'ana', 'secreta1', False); pg.wait_for_timeout(600)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(300)
    pg.evaluate("openPortionEditor(%s,'lunch',-1)" % POLLO); pg.wait_for_timeout(500)
    check('trae Todo el día / Solo Comida', pg.locator('[data-fit-scope]').count() == 2 and 'Solo Comida' in pg.inner_text('.fit-scope'), pg.inner_text('.fit-scope'))
    check('todo el día: te quedan 1100 kcal hoy', left(pg) == 'Te quedan 1100 kcal hoy', left(pg))
    pg.click('[data-fit-scope="meal"]'); pg.wait_for_timeout(300)
    check('solo la comida: 35% = 700 kcal', '35%' in pg.inner_text('.fit-split') and '700' in pg.inner_text('.fit-split'), pg.inner_text('.fit-split'))
    check('te quedan 200 kcal en esta comida', left(pg) == 'Te quedan 200 kcal en esta comida', left(pg))
    mx = pg.evaluate("+(document.getElementById('fit-use')||{dataset:{}}).dataset.g")
    check('recomienda hasta lo que cabe en la comida', 0 < mx <= 125, mx)
    pg.screenshot(path='/tmp/t/fitscope_meal.png', full_page=True)
    pg.click('.portion-meal-chip[data-meal="dinner"]'); pg.wait_for_timeout(300)
    check('al cambiar a Cena se calcula para la cena (25% = 500)', left(pg) == 'Te quedan 500 kcal en esta comida' and 'Solo Cena' in pg.inner_text('.fit-scope'), left(pg))
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
    pg.evaluate("openPortionEditor(%s,'lunch',-1)" % POLLO); pg.wait_for_timeout(400)
    check('se recuerda la elección', 'on' in pg.get_attribute('[data-fit-scope="meal"]', 'class'))
    # Cambiar el reparto
    pg.click('[data-fit-split]'); pg.wait_for_timeout(400)
    pg.fill('[data-split="lunch"]', '50'); pg.wait_for_timeout(100)
    pg.click('#sheet-save'); pg.wait_for_timeout(300)
    check('si no suma 100 no guarda', 'bad' in pg.get_attribute('#split-sum', 'class') and pg.locator('[data-split]').count() == 4)
    pg.fill('[data-split="breakfast"]', '20'); pg.fill('[data-split="dinner"]', '20'); pg.fill('[data-split="snack"]', '10'); pg.wait_for_timeout(100)
    pg.click('#sheet-save'); pg.wait_for_timeout(500)
    check('con el reparto nuevo: comida 50% = 1000, quedan 500', '50%' in pg.inner_text('.fit-split') and left(pg) == 'Te quedan 500 kcal en esta comida', (pg.inner_text('.fit-split'), left(pg)))
    pg.click('[data-fit-scope="day"]'); pg.wait_for_timeout(300)
    check('de vuelta a todo el día', left(pg) == 'Te quedan 1100 kcal hoy' and pg.locator('.fit-split').count() == 0, left(pg))
    check('sin errores', not errs, errs[:3])
    b.close()
print('recomendación por comida:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
