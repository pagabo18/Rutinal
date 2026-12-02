# Fotos de alimentos: productos del catálogo de México con su foto de Open Food Facts; los genéricos con un ícono de su categoría.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
SEED = """localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
var d=new Date();var k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
var m={};m[k]={breakfast:[{name:'Huevo',grams:100,cat:'huevo',per100g:{kcal:150,protein:12,carbs:1,fat:10}},{name:'Galletas Marías',brand:'Gamesa',grams:30,image:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',per100g:{kcal:450,protein:6,carbs:70,fat:16}}]};
localStorage.setItem('meal_log',JSON.stringify(m));}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('**/*', sb.handle); pg.add_init_script(SEED); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(800)
    login(pg, 'ana', 'secreta1', False); pg.wait_for_timeout(600)
    u = pg.evaluate("offImgUrl('7501055309104','es.12')")
    check('arma la foto de OFF desde el código', u == 'https://images.openfoodfacts.org/images/products/750/105/530/9104/front_es.12.200.jpg', u)
    it = pg.evaluate("(()=>{_offMx={d:{cats:[],p:[['7501055309104','Galletas','Gamesa',[],450,6,70,20,16,null,null,null,0.3,'d',4,0,'es.12']]}}; return offMxItem(0).image})()")
    check('los productos del catálogo traen su foto', it == u, it)
    old = pg.evaluate("(()=>{_offMx={d:{cats:[],p:[['7501055309104','Galletas','Gamesa',[],450,6,70,20,16,null,null,null,0.3,'d',4,0]]}}; return offMxItem(0).image})()")
    check('catálogo viejo sin foto no falla', old == '', old)
    pg.evaluate("_offMx=null")
    pg.click('nav button[data-tab="comida"]'); pg.wait_for_timeout(700)
    th = pg.evaluate("[...document.querySelectorAll('.meal-item .fthumb')].map(x=>[!!x.querySelector('svg'), !!x.querySelector('img')])")
    check('cada alimento registrado tiene miniatura (ícono o foto)', th == [[True, False], [True, True]], th)
    pg.evaluate("document.querySelector('.meal-group[data-meal-id=\"breakfast\"]').scrollIntoView({block:'center'})"); pg.wait_for_timeout(200)
    pg.screenshot(path='/tmp/t/fthumb_meals.png')
    pg.evaluate("localFoodSearch('pollo').length")
    pg.evaluate("openPortionEditor({name:'Pechuga de pollo',cat:'carne',grams:100,per100g:{kcal:165,protein:31,carbs:0,fat:3.6}},'lunch',-1)"); pg.wait_for_timeout(400)
    check('el editor muestra el ícono de la categoría', pg.locator('.portion-img.fthumb svg').count() == 1)
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
    pg.evaluate("openPortionEditor({name:'X',grams:100,image:'https://images.openfoodfacts.org/images/products/no/existe.jpg',per100g:{kcal:100,protein:1,carbs:1,fat:1}},'lunch',-1)"); pg.wait_for_timeout(1500)
    check('si la foto no carga queda el ícono', pg.locator('.portion-img.fthumb img').count() == 0 and pg.locator('.portion-img.fthumb svg').count() == 1)
    check('sin errores', not errs, errs[:3])
    b.close()
print('fotos de alimentos:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
