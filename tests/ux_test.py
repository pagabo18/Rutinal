# Auditoría UX/UI (dic 2026): Guardar a la vista en la porción, recientes, pie de comidas en un renglón,
# contraste del texto secundario, íconos distintos en Más y nutrición sin desbordes en pantallas chicas.
import sys
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
SEED = """localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
var d=new Date();var K=n=>{var x=new Date(d);x.setDate(x.getDate()-n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
var m={};m[K(0)]={breakfast:[{name:'Avena con plátano',grams:250,cat:'cereal',per100g:{kcal:120,protein:14,carbs:122,fat:12}},{name:'Huevo revuelto',grams:150,cat:'huevo',per100g:{kcal:150,protein:112,carbs:101,fat:110}}]};
m[K(1)]={lunch:[{name:'Tacos de bistec',grams:300,cat:'platillo',per100g:{kcal:210,protein:12,carbs:20,fat:9}},{name:'Huevo revuelto',grams:100,cat:'huevo',per100g:{kcal:150,protein:12,carbs:1,fat:10}}]};
localStorage.setItem('meal_log',JSON.stringify(m));localStorage.setItem('food_goal_kcal','2200');}"""
LUM = "(c=>{const a=c.match(/[\\d.]+/g).slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]})"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for vw, vh in ((390, 844), (360, 640)):
        c = b.new_context(viewport={'width': vw, 'height': vh}, locale='es'); pg = c.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.route('**/*', sb.handle); pg.add_init_script(SEED); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
        login(pg, 'ana', 'secreta1', False); pg.wait_for_timeout(500); pg.evaluate("try{closeSheet()}catch(e){}")
        pg.click('nav button[data-tab="comida"]'); pg.wait_for_timeout(500)
        T = '%d px: ' % vw
        # Pie de la comida: macros y acciones en un solo renglón (con macros de tres cifras)
        ys = pg.evaluate("[...document.querySelectorAll('.meal-group[data-meal-id=\"breakfast\"] .mc-foot > *')].filter(x=>x.offsetParent).map(x=>{const r=x.getBoundingClientRect();return [Math.round(r.top+r.height/2), Math.round(r.right)]})")
        check(T + 'pie de la comida en un renglón y sin salirse', max(y for y, _ in ys) - min(y for y, _ in ys) <= 6 and max(r for _, r in ys) <= vw, ys)
        emp = pg.evaluate("(()=>{const g=document.querySelector('.meal-group[data-meal-id=\"dinner\"]');const c=g.querySelector('.mc-head .mc-cam').getBoundingClientRect(),l=g.querySelector('.mc-log').getBoundingClientRect();return [Math.abs((c.top+c.height/2)-(l.top+l.height/2)), g.querySelector('.mc-foot .mc-cam').offsetParent===null]})()")
        check(T + 'comida vacía: la foto va junto a Registrar', emp[0] <= 6 and emp[1], emp)
        # Añadir alimento: recientes (sin repetir, el más nuevo primero, con la última cantidad)
        pg.click('.meal-group[data-meal-id="dinner"] [data-mc-add]'); pg.wait_for_timeout(500)
        rec = pg.evaluate("[...document.querySelectorAll('.food-recent')].map(x=>x.querySelector('.food-result-name').textContent+'|'+x.querySelector('.food-result-brand').textContent)")
        check(T + 'recientes sin repetir y con su última cantidad', rec == ['Huevo revuelto|150 g', 'Avena con plátano|250 g', 'Tacos de bistec|300 g'], rec)
        pg.fill('#food-q', 'po'); pg.wait_for_timeout(500)
        check(T + 'al buscar se quitan los recientes', pg.locator('.food-recent').count() == 0)
        pg.fill('#food-q', ''); pg.wait_for_timeout(300)
        pg.click('.food-recent >> nth=2'); pg.wait_for_timeout(500)
        # Editar porción: Añadir/Guardar visible sin bajar
        vis = pg.evaluate("(()=>{const r=document.getElementById('portion-save').getBoundingClientRect();return [Math.round(r.top), Math.round(r.bottom), innerHeight, document.getElementById('sheet-body').scrollHeight > document.getElementById('sheet-body').clientHeight]})()")
        check(T + 'Añadir a la vista aunque la hoja sea larga', vis[1] <= vis[2] and vis[0] > 0 and vis[3], vis)
        check(T + 'abre con la última cantidad', pg.input_value('#portion-grams') == '300')
        pg.click('#portion-save'); pg.wait_for_timeout(500)
        n = pg.evaluate("(mealLog()[keyDate()].dinner||[]).map(x=>x.name+' '+x.grams)")
        check(T + 'se registra en la cena', n == ['Tacos de bistec 300'], n)
        # Contraste del texto secundario (WCAG AA 4.5:1) en claro y en oscuro
        cr = pg.evaluate("(()=>{const L=%s, out=[];for(const th of ['light','dark']){document.documentElement.setAttribute('data-theme',th);const cs=getComputedStyle(document.documentElement);const d=document.createElement('div');document.body.appendChild(d);const col=v=>{d.style.color='var('+v+')';return getComputedStyle(d).color};const a=L(col('--text-3'));for(const bg of ['--bg','--surface','--surface-2']){const b=L(col(bg));out.push(+((Math.max(a,b)+.05)/(Math.min(a,b)+.05)).toFixed(2))}d.remove()}document.documentElement.setAttribute('data-theme','light');return out})()" % LUM)
        check(T + 'texto secundario con contraste ≥ 4.5', min(cr) >= 4.5, cr)
        # Más: cada renglón con su propio ícono
        pg.click('nav button[data-tab="mas"]'); pg.wait_for_timeout(500)
        ic = pg.evaluate("[...document.querySelectorAll('#mas-content .mas-row .mas-ic svg')].map(s=>s.innerHTML)")
        check(T + 'Más: íconos distintos', len(ic) >= 15 and len(set(ic)) >= len(ic) - 2, (len(ic), len(set(ic))))
        pg.click('[data-mas="nutri"]'); pg.wait_for_timeout(600)
        check(T + 'Nutrición sin desborde horizontal', pg.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1"), pg.evaluate("document.documentElement.scrollWidth"))
        check(T + 'sin errores', not errs, errs[:3])
        c.close()
    b.close()
print('ux:', sum(ok), '/', len(ok)); sys.exit(0 if all(ok) else 1)
