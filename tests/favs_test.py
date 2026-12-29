# Favoritos en «Añadir alimento» y la entrada única de horario en Más:
# - la estrella fija un alimento; los favoritos salen arriba, antes de Recientes, y no se repiten abajo;
# - un favorito se abre con la última cantidad registrada; se puede fijar desde Recientes o desde la búsqueda;
# - quitar la estrella lo regresa a Recientes; el tope es de 40; se respalda con la cuenta;
# - en Más, Bloques, Imprevistos y Categorías son una sola entrada («Horario») que abre Editar.
import sys
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
SEEDF = """localStorage.setItem('rutinal_lang', localStorage.getItem('__lang') || 'es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
var day=function(n){var d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
var m={};
m[day(0)]={breakfast:[{name:'Avena',grams:60,per100g:{kcal:380,protein:13,carbs:67,fat:7}},{name:'Huevo',grams:150,per100g:{kcal:150,protein:12.5,carbs:1,fat:11}}],lunch:[{name:'Pollo',grams:200,per100g:{kcal:165,protein:31,carbs:0,fat:3.6}}]};
m[day(1)]={dinner:[{name:'Avena',grams:40,per100g:{kcal:380,protein:13,carbs:67,fat:7}},{name:'Yogur griego',brand:'Marca X',grams:170,per100g:{kcal:60,protein:10,carbs:4,fat:0.4}}]};
localStorage.setItem('meal_log',JSON.stringify(m));}"""
names = "[...document.querySelectorAll('#food-res > *')].map(e=>e.classList.contains('food-recent-h')?'#'+e.textContent:e.classList.contains('food-result-item')?e.querySelector('.food-result-name').textContent.trim()+(e.querySelector('.food-fav-btn.on')?'*':''):e.classList.contains('food-fav-hint')?'(pista)':'?')"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 400, 'height': 860}, locale='es', device_scale_factor=2); pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept()); pg.route('**/*', sb.handle)
    pg.add_init_script(SEEDF); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    login(pg, 'ana', 'secreta1', False); pg.evaluate("try{closeSheet()}catch(e){}"); pg.click('nav button[data-tab="comida"]'); pg.wait_for_timeout(500)

    # --- Sin favoritos ---
    pg.evaluate("openFoodSearch('lunch')"); pg.wait_for_timeout(400)
    l0 = pg.evaluate(names)
    check('sin favoritos se ven los recientes con su estrella vacía y una pista', l0[0] == '#Recientes' and set(l0[1:5]) == {'Pollo', 'Huevo', 'Avena', 'Yogur griego'} and l0[-1] == '(pista)' and pg.locator('#food-res .food-fav-btn').count() == 4 and pg.locator('#food-res .food-fav-btn.on').count() == 0, l0)
    box = pg.evaluate("(()=>{const r=document.querySelector('#food-res .food-fav-btn').getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)]})()")
    check('la estrella mide 44 px al tacto y tiene nombre para lectores de pantalla', box == [44, 44] and pg.get_attribute('#food-res .food-fav-btn', 'aria-label') == 'Agregar a favoritos' and pg.get_attribute('#food-res .food-fav-btn', 'aria-pressed') == 'false', box)

    # --- Fijar desde Recientes ---
    pg.locator('#food-res .food-result-item', has_text='Yogur griego').locator('.food-fav-btn').click(); pg.wait_for_timeout(200)
    l1 = pg.evaluate(names)
    check('tocar la estrella lo sube a Favoritos sin abrir el alimento', l1[:3] == ['#Favoritos', 'Yogur griego*', '#Recientes'] and 'Yogur griego' not in l1[3:] and '(pista)' not in l1 and pg.inner_text('#sheet-title') == 'Añadir alimento', l1)
    pg.locator('#food-res .food-result-item', has_text='Avena').locator('.food-fav-btn').click(); pg.wait_for_timeout(200)
    l2 = pg.evaluate(names)
    check('los favoritos conservan el orden en que se fijaron y no se repiten en Recientes', l2[:4] == ['#Favoritos', 'Yogur griego*', 'Avena*', '#Recientes'] and sorted(l2[4:]) == ['Huevo', 'Pollo'], l2)
    st = pg.evaluate("[foodFavs().map(f=>f.name), foodIsFav({name:'AVENA'}), foodIsFav({name:'Yogur griego'}), foodIsFav({name:'Yogur griego',brand:'marca x'}), SYNC_WHOLE.includes('food_favs')]")
    check('se guardan por nombre y marca, y se respaldan con la cuenta', st == [['Yogur griego', 'Avena'], True, False, True, True], st)
    pg.screenshot(path='/tmp/g/favs_1.png')

    # --- Abrir un favorito: última cantidad registrada ---
    sub = pg.locator('#food-res .food-fav', has_text='Avena').locator('.food-result-brand').inner_text()
    check('el favorito propone la última cantidad que registraste (60 g de hoy, no los 40 g de ayer)', sub.startswith('60 g'), sub)
    pg.locator('#food-res .food-fav', has_text='Avena').locator('.food-result-info').click(); pg.wait_for_timeout(500)
    g = pg.evaluate("(()=>{const i=document.querySelector('#sheet-body input[type=number], #sheet-body input[inputmode=decimal], #sheet-body input[inputmode=numeric]');return [document.getElementById('sheet-title').textContent, i?i.value:null]})()")
    check('tocar el renglón abre el alimento para registrarlo', 'Avena' in pg.inner_text('#sheet-body') and g[1] is not None and float(g[1]) == 60, g)
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(200)

    # --- Fijar desde la búsqueda ---
    pg.evaluate("openFoodSearch('lunch')"); pg.wait_for_timeout(300); pg.fill('#food-q', 'arroz'); pg.wait_for_timeout(1500)
    first = pg.locator('#food-res .food-result-item').first; nm = first.locator('.food-result-name').inner_text().split('\n')[0].strip()
    first.locator('.food-fav-btn').click(); pg.wait_for_timeout(200)
    check('desde la búsqueda la estrella se llena y el resultado no se abre', first.locator('.food-fav-btn.on').count() == 1 and first.get_attribute('class') is not None and pg.inner_text('#sheet-title') == 'Añadir alimento' and pg.evaluate("foodFavs().length") == 3 and first.locator('.food-fav-btn').get_attribute('aria-label') == 'Quitar de favoritos', nm)
    pg.fill('#food-q', ''); pg.wait_for_timeout(300)
    l3 = pg.evaluate(names)
    check('y al borrar la búsqueda aparece entre los favoritos, con 100 g', len(l3) >= 4 and l3[0] == '#Favoritos' and l3[3].endswith('*') and pg.evaluate("foodFavs()[2].grams") == 100, l3[:5])

    # --- Quitar ---
    pg.locator('#food-res .food-fav', has_text='Yogur griego').locator('.food-fav-btn').click(); pg.wait_for_timeout(200)
    l4 = pg.evaluate(names)
    check('quitar la estrella lo regresa a Recientes', 'Yogur griego*' not in l4 and 'Yogur griego' in l4[l4.index('#Recientes'):] and pg.evaluate("foodFavs().map(f=>f.name)")[0] == 'Avena', l4)
    r = pg.evaluate("(()=>{const keep=S.get('food_favs');const l=[];for(let i=0;i<40;i++)l.push({name:'F'+i,grams:100,per100g:{kcal:100,protein:1,carbs:1,fat:1}});S.set('food_favs',l);const a=foodFavToggle({name:'Uno más',per100g:{kcal:1,protein:0,carbs:0,fat:0}});const n=foodFavs().length;const b=foodFavToggle({name:'F3'});const c=foodFavToggle({name:'Foto',image:'data:image/png;base64,AAAA',per100g:{kcal:1,protein:0,carbs:0,fat:0}});const img=foodFavs().find(f=>f.name==='Foto').image;S.set('food_favs',keep);return [a,n,b,c,img]})()")
    check('con 40 no deja agregar más, y las fotos propias no se copian al respaldo', r == [None, 40, False, True, ''], r)
    pg.evaluate("S.set('food_favs', [{name:'Roto'}, null, {name:'Bien',grams:50,per100g:{kcal:100,protein:1,carbs:1,fat:1}}])")
    check('datos dañados no rompen la lista', pg.evaluate("foodFavs().map(f=>f.name)") == ['Bien'])
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(200)

    # --- Más: una sola entrada para el horario ---
    pg.click('nav button[data-tab="mas"]'); pg.wait_for_timeout(400)
    rows = pg.evaluate("[...document.querySelectorAll('#mas-content .mas-row')].filter(r=>getComputedStyle(r).display!=='none').map(r=>r.dataset.mas)")
    txt = pg.inner_text('#mas-content')
    check('Más ya no tiene renglones sueltos de Imprevistos y Categorías', 'imprs' not in rows and 'cats' not in rows and rows.count('blocks') == 1 and 'Horario' in txt and 'Bloques, imprevistos y categorías' in txt, len(rows))
    allrows = pg.evaluate("[...document.querySelectorAll('#mas-content .mas-row')].map(r=>r.dataset.mas)")
    check('y conserva Nutrición, Metas, Ajustes y lo demás (Hábitos sigue ahí; se oculta solo si ese módulo está apagado)', all(k in rows for k in ['nutri', 'plan', 'ajustes', 'hoylayout', 'links', 'sync', 'logout', 'pomo', 'cal', 'athlete', 'goals', 'phases']) and 'habits' in allrows and len(allrows) == 19, rows)
    ics = pg.evaluate("[...document.querySelectorAll('#mas-content .mas-row .mas-ic')].map(i=>i.innerHTML)")
    check('cada renglón sigue con su propio ícono', len(set(ics)) == len(ics), len(ics))
    pg.screenshot(path='/tmp/g/favs_mas.png', full_page=True)
    pg.click('[data-mas="blocks"]'); pg.wait_for_timeout(400)
    chips = pg.evaluate("[...document.querySelectorAll('#edit-mode .chip')].map(c=>c.dataset.v+(c.classList.contains('selected')?'*':''))")
    check('«Horario» abre Editar en Bloques, con Imprevistos y Categorías a un toque', pg.evaluate("document.querySelector('main section.active').id") == 'tab-editar' and chips[:4] == ['blocks*', 'habits', 'imprs', 'cats'], chips)
    pg.click('#edit-mode .chip[data-v="imprs"]'); pg.wait_for_timeout(200); a = pg.evaluate("getComputedStyle(document.getElementById('edit-imprs')).display")
    pg.click('#edit-mode .chip[data-v="cats"]'); pg.wait_for_timeout(200); bb = pg.evaluate("getComputedStyle(document.getElementById('edit-cats')).display")
    check('y desde ahí se llega a Imprevistos y a Categorías', a != 'none' and bb != 'none', (a, bb))

    # --- En inglés ---
    pg.evaluate("localStorage.setItem('__lang','en')"); pg.reload(); pg.wait_for_timeout(1300); pg.evaluate("try{closeSheet()}catch(e){}")
    pg.click('nav button[data-tab="comida"]'); pg.wait_for_timeout(400); pg.evaluate("openFoodSearch('lunch')"); pg.wait_for_timeout(500)
    en = pg.inner_text('#food-res'); lab = pg.get_attribute('#food-res .food-fav .food-fav-btn', 'aria-label')
    check('en inglés: Favorites, Recent y el nombre de la estrella', 'FAVORITES' in en.upper() and 'RECENT' in en.upper() and lab == 'Remove from favorites', (en[:60].replace('\n', ' | '), lab))
    pg.evaluate("closeSheet()"); pg.click('nav button[data-tab="mas"]'); pg.wait_for_timeout(400)
    check('y la entrada de Más también', 'Blocks, unexpected events and categories' in pg.inner_text('#mas-content'))
    check('sin errores de JavaScript', errs == [], errs[:3])
    b.close()
print('\n%d/%d' % (sum(ok), len(ok)))
sys.exit(0 if all(ok) else 1)
