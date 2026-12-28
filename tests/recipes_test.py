# Recetas y plan de alimentación a la medida de los macros (recipes.js):
# - cada receta usa alimentos de la base local y se ajusta a lo que le toca a esa comida;
# - el plan de la semana reparte calorías y proteína entre las comidas, sin repetir de un día al otro;
# - opciones: vegetariana/vegana, cosas a evitar, 3/4/5 comidas, menos carbohidratos, recetas rápidas;
# - ver receta, registrarla en el diario, cambiarla, «no me gusta», lista de compras;
# - fotos ilustrativas de Wikipedia (una consulta, con caché), que se pueden apagar;
#   las miniaturas llegan de thumb.wikimedia.org (antes upload.wikimedia.org): se aceptan las dos y nada de fuera de Wikimedia;
# - quitar el plan (desde la semana o desde la tarjeta), sin tocar las opciones ni lo ya registrado.
import json, base64, urllib.parse
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
SEED = """localStorage.setItem('rutinal_lang', localStorage.getItem('__lang') || 'es');"""
MOCK = "(()=>{const T=new Date('2026-12-05T10:00:00').getTime();const O=Date;const off=T-O.now();class D extends O{constructor(...a){if(a.length===0){super(O.now()+off)}else super(...a)}static now(){return O.now()+off}};window.Date=D;})();"
PNG = base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==')
wiki_calls = []
def wiki(route):
    qs = urllib.parse.parse_qs(urllib.parse.urlparse(route.request.url).query); titles = qs['titles'][0].split('|')
    wiki_calls.append(titles); pages = {}; red = []
    for i, ti in enumerate(titles):
        final = ti
        if ti in ('Milkshake', 'Huevos a la mexicana'): pages[str(-i - 1)] = {'title': ti, 'missing': ''}; continue
        if ti == 'Poke (dish)': final = 'Poke (Hawaiian dish)'; red.append({'from': ti, 'to': final})
        n = len(wiki_calls) * 100 + i
        # Como responde hoy Wikipedia: miniaturas en thumb.wikimedia.org con parámetros; las que no se escalan, en upload.wikimedia.org
        src = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/F%d.jpg/500px-F%d.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail' % (n, n)
        if ti == 'Ceviche': src = 'https://upload.wikimedia.org/wikipedia/commons/a/ab/F%d.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled' % n
        if ti == 'Hummus': src = 'https://wikimedia.org.example.com/F%d.jpg' % n
        if ti == 'Edamame': src = 'http://thumb.wikimedia.org/F%d.jpg' % n
        pages[str(n)] = {'pageid': n, 'title': final, 'pageimage': 'Foto_%d.jpg' % n, 'thumbnail': {'source': src, 'width': 500, 'height': 333}}
    route.fulfill(status=200, content_type='application/json', headers={'access-control-allow-origin': '*'}, body=json.dumps({'query': {'redirects': red, 'pages': pages}}))
FLAGS = "(pl=>{const f={meat:0,fish:0,dairy:0,egg:0,gluten:0,nuts:0,pork:0,honey:0};Object.values(pl.days).forEach(d=>Object.values(d).forEach(e=>{const x=rcFlags(rcById(e.r));Object.keys(f).forEach(k=>{if(x[k])f[k]++})}));return f})"
DEV = "(pl=>Object.values(pl.days).map(d=>{const t=rcDayTotal(d);return [Math.abs(t.kcal-pl.t.kcal)/pl.t.kcal,Math.abs(t.protein-pl.t.protein)/pl.t.protein]}))"
def t_en(pg, s): return pg.evaluate('s=>t(s)', s)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); A = c.new_page(); errs = []
    accept = lambda d: d.accept()
    A.on('pageerror', lambda e: errs.append(str(e))); A.on('dialog', accept)
    A.add_init_script(MOCK); A.route('**/*', sb.handle)
    A.route('https://en.wikipedia.org/**', wiki); img_hosts = []
    def img(r): img_hosts.append(urllib.parse.urlparse(r.request.url).hostname); r.fulfill(status=200, content_type='image/png', body=PNG)
    A.route('https://upload.wikimedia.org/**', img); A.route('https://thumb.wikimedia.org/**', img)
    A.add_init_script(SEED); A.goto('http://localhost:8765/index.html'); A.wait_for_timeout(600)
    login(A, 'ana', 'secreta1', False); A.evaluate("try{closeSheet()}catch(e){}"); A.click('nav button[data-tab="comida"]'); A.wait_for_timeout(900)

    # --- Datos de las recetas ---
    d = A.evaluate("""(()=>{const bad=[];RC_RECIPES.forEach(r=>{r.ing.forEach(i=>{if(!rcFood(i[0]))bad.push(r.id+':'+i[0]);if(!'PCFVX'.includes(i[2])||!(i[1]>0))bad.push(r.id+' rol')});if(r.steps.length<2||!r.ph||!r.n||!/^[blds]+$/.test(r.meals)||!(r.min>0))bad.push(r.id)});
      const c={b:0,l:0,d:0,s:0};RC_RECIPES.forEach(r=>[...r.meals].forEach(m=>c[m]++));
      return {n:RC_RECIPES.length,ids:new Set(RC_RECIPES.map(r=>r.id)).size,bad,c,units:Object.keys(RC_UNIT).filter(n=>!rcFood(n))}})()""")
    check('todas las recetas usan alimentos de la base y están completas', d['bad'] == [] and d['units'] == [] and d['ids'] == d['n'], d)
    check('hay recetas de sobra para cada comida', d['n'] >= 85 and d['c']['b'] >= 20 and d['c']['l'] >= 40 and d['c']['d'] >= 40 and d['c']['s'] >= 15, d['c'])
    fl = A.evaluate("['l_pollo_arroz','l_salmon','b_yogur','l_tofu_salteado','b_omelette','l_cerdo_verde','l_seitan'].map(id=>{const f=rcFlags(rcById(id));return Object.keys(f).filter(k=>f[k]).join(',')})")
    check('cada receta sabe si lleva carne, pescado, lácteos, huevo, gluten, frutos secos o cerdo', fl == ['meat', 'fish', 'dairy,gluten,nuts,honey', '', 'dairy,egg,gluten', 'meat,pork', 'gluten'], fl)

    # --- Ajuste de una receta a la meta de la comida ---
    sc = A.evaluate("(()=>{const r=rcById('l_pollo_arroz'),a=rcScale(r,{kcal:500,protein:40,carbs:50,fat:14},{}),b=rcScale(r,{kcal:900,protein:60,carbs:110,fat:24},{});return [a,b]})()")
    check('la misma receta crece o se achica según la meta', abs(sc[0]['kcal'] - 500) < 40 and abs(sc[0]['protein'] - 40) <= 4 and abs(sc[1]['kcal'] - 900) < 60 and abs(sc[1]['protein'] - 60) <= 5 and sc[1]['g'][0] > sc[0]['g'][0] * 1.3, sc)
    un = A.evaluate("(()=>{const out=[];RC_RECIPES.forEach(r=>{const s=rcScale(r,{kcal:560,protein:42,carbs:56,fat:18},{});r.ing.forEach((i,k)=>{const u=RC_UNIT[i[0]];if(u){const n=s.g[k]/u[0],st=u[3]?0.5:1;if(Math.abs(n/st-Math.round(n/st))>0.01||n<st)out.push(r.id+':'+i[0]+':'+s.g[k])}else if(s.g[k]<1)out.push(r.id+':'+i[0])})});return out})()")
    check('huevos, tortillas y rebanadas salen en piezas enteras; lo demás nunca en cero', un == [], un[:5])
    fit = A.evaluate("(()=>{const T={kcal:2000,protein:150,carbs:200,fat:67},o={};['breakfast','lunch','dinner','snack'].forEach(m=>{const tg=rcPart(T,{breakfast:.25,lunch:.35,dinner:.25,snack:.15}[m]);const l=RC_RECIPES.filter(r=>r.meals.includes(RC_LETTER[m])).map(r=>rcScale(r,tg,{}));o[m]=[l.filter(x=>Math.abs(x.kcal-tg.kcal)/tg.kcal<=.08&&Math.abs(x.protein-tg.protein)/tg.protein<=.15).length,l.length]});return o})()")
    check('la mayoría de las recetas alcanza la meta de su comida (±8 % kcal, ±15 % proteína)', all(v[0] >= v[1] * 0.75 for v in fit.values()), fit)

    # --- Tarjeta y preguntas ---
    card = A.inner_text('#rc-card')
    check('la pestaña Comida ofrece crear el plan', 'Plan de alimentación' in card and 'Crear mi plan' in card and 'Ver recetas' in card, card[:90])
    A.click('#rc-new'); A.wait_for_timeout(400)
    body = A.inner_text('#sheet-body')
    check('pregunta cómo comes, qué evitas, cuántas comidas, el reparto y el tiempo', all(x.upper() in body.upper() for x in ['¿Cómo comes?', 'Vegana', '¿Algo que evites?', 'Gluten', 'Comidas al día', 'Menos carbohidratos', '15 minutos o menos']), body[:120])
    prev = A.evaluate("[...document.querySelectorAll('.rc-prev-r')].map(x=>x.innerText.replace(/\\s+/g,' '))")
    check('antes de crear muestra lo que le toca a cada comida', len(prev) == 4 and '500 kcal' in prev[0] and 'P 38' in prev[0] and '700 kcal' in prev[1] and '300 kcal' in prev[3], prev)
    check('y avisa que la proteína va repartida', 'no en una sola' in body)
    A.click('[data-rc-g="meals"] [data-v="5"]'); A.wait_for_timeout(150)
    check('con 5 comidas el reparto cambia al momento', A.evaluate("document.querySelectorAll('.rc-prev-r').length") == 5)
    A.click('[data-rc-g="meals"] [data-v="4"]'); A.wait_for_timeout(100)
    check('el botón dice «Crear mi plan»', A.inner_text('#sheet-save') == 'Crear mi plan')
    A.click('#sheet-save'); A.wait_for_timeout(700)

    # --- El plan ---
    pl = A.evaluate("rcPlan()")
    days = sorted(pl['days'].keys())
    check('el plan cubre 7 días desde hoy, con 4 comidas', days[0] == '2026-12-05' and len(days) == 7 and all(sorted(pl['days'][k].keys()) == ['breakfast', 'dinner', 'lunch', 'snack'] for k in days), days)
    dev = A.evaluate(DEV + "(rcPlan())")
    check('cada día queda a ±5 % de las calorías y ±6 % de la proteína', all(x[0] <= 0.05 and x[1] <= 0.06 for x in dev), [[round(a, 3), round(b, 3)] for a, b in dev])
    share = A.evaluate("Object.values(rcPlan().days).map(d=>{const t=rcDayTotal(d);return [Math.max(...Object.values(d).map(e=>e.p))/t.protein, Math.min(d.breakfast.p,d.lunch.p,d.dinner.p)/t.protein]})")
    check('la proteína no se concentra en una comida (máx. 45 % y cada principal ≥ 18 %)', all(a <= 0.45 and bb >= 0.18 for a, bb in share), [[round(a, 2), round(bb, 2)] for a, bb in share])
    rep = A.evaluate("(()=>{const pl=rcPlan(),ks=Object.keys(pl.days).sort();let same=0,dup=0;ks.forEach((k,i)=>{const d=pl.days[k],ids=Object.values(d).map(e=>e.r);if(new Set(ids).size!==ids.length)dup++;if(i)Object.keys(d).forEach(s=>{if(pl.days[ks[i-1]][s]&&pl.days[ks[i-1]][s].r===d[s].r)same++})});const all=new Set();ks.forEach(k=>Object.values(pl.days[k]).forEach(e=>all.add(e.r)));return [same,dup,all.size]})()")
    check('no repite la misma receta dos días seguidos ni dos veces en un día, y varía', rep[0] == 0 and rep[1] == 0 and rep[2] >= 16, rep)
    body = A.inner_text('#sheet-body')
    check('la semana se ve por días, con la meta y el total del día', A.evaluate("document.querySelectorAll('[data-rc-day]').length") == 7 and 'Este día' in body and 'Tu meta' in body and 'Hoy' in body and 'Lista de compras' in body, body[:80])
    A.wait_for_timeout(400)
    imgs = A.evaluate("document.querySelectorAll('#sheet-body .rc-ph img').length")
    check('las recetas traen foto', imgs >= 3 and len(wiki_calls) >= 1 and all(len(x) <= 50 for x in wiki_calls), (imgs, [len(x) for x in wiki_calls]))
    cache = A.evaluate("(()=>{const c=S.get('rc_ph2',{});return [Object.keys(c).length, c['Milkshake']&&c['Milkshake'].u, !!(c['Poke (dish)']&&c['Poke (dish)'].u), !!rcPhotoOf(rcById('b_licuado')), !!rcPhotoOf(rcById('b_mexicana'))]})()")
    check('la consulta se guarda; si un título no tiene foto se usa el siguiente, y las redirecciones cuentan', cache[0] >= 80 and cache[1] == '' and cache[2] and cache[3] and cache[4], cache)
    n0 = len(wiki_calls); A.evaluate("rcPhotoLoad()"); A.wait_for_timeout(200)
    check('no vuelve a consultar lo que ya tiene', len(wiki_calls) == n0)
    hosts = A.evaluate("(()=>{const c=S.get('rc_ph2',{}),h={};Object.values(c).forEach(e=>{if(e.u){const x=new URL(e.u).hostname;h[x]=(h[x]||0)+1}});return [h, c['Hummus'].u, c['Edamame'].u, [...document.querySelectorAll('#sheet-body .rc-ph img')].filter(i=>i.complete&&i.naturalWidth>0).length, rcPhOk('https://thumb.wikimedia.org/a.jpg'), rcPhOk('https://evilwikimedia.org/a.jpg'), rcPhOk('javascript:alert(1)')]})()")
    check('acepta las miniaturas del servidor nuevo de Wikimedia (thumb.) y las del anterior (upload.)', hosts[0].get('thumb.wikimedia.org', 0) >= 70 and hosts[0].get('upload.wikimedia.org', 0) >= 1 and 'thumb.wikimedia.org' in img_hosts and hosts[3] >= 3, (hosts[0], hosts[3]))
    check('y nada que no sea de Wikimedia por https', hosts[1] == '' and hosts[2] == '' and hosts[4] is True and hosts[5] is False and hosts[6] is False and set(hosts[0]) <= {'thumb.wikimedia.org', 'upload.wikimedia.org'}, hosts[1:])
    old = A.evaluate("(async()=>{S.set('rc_ph',{Oatmeal:{u:'',f:'',t:Date.now()}});S.del('rc_ph2');await rcPhotoLoad();return [localStorage.getItem('rc_ph'), !!rcPhotoOf(rcById('b_avena'))]})()")
    check('la caché vieja, que había guardado todo como «sin foto», se descarta y se vuelve a consultar', old[0] is None and old[1] is True and len(wiki_calls) > n0, old)

    # --- Una receta del plan ---
    A.click('#sheet-body [data-rc-open="breakfast"]'); A.wait_for_timeout(400)
    e = A.evaluate("rcPlan().days['2026-12-05'].breakfast")
    body = A.inner_text('#sheet-body'); title = A.inner_text('#sheet-title')
    check('la receta muestra sus macros, la meta de la comida, ingredientes y pasos', title == A.evaluate("rcById('%s').n" % e['r']) and 'Esta receta' in body and 'Meta de esta comida' in body and 'INGREDIENTES' in body.upper() and 'PREPARACIÓN' in body.upper() and A.evaluate("document.querySelectorAll('.rc-ing li').length") >= 3 and A.evaluate("document.querySelectorAll('.rc-steps li').length") >= 2, title)
    check('con el crédito de la foto', 'commons.wikimedia.org/wiki/File:' in A.evaluate("document.getElementById('rc-credit').innerHTML") and A.evaluate("!!document.querySelector('.rc-ph.hero img')"))
    check('el botón registra en esa comida', A.inner_text('#rc-log') == 'Registrar en Desayuno')
    A.click('#rc-log'); A.wait_for_timeout(500)
    log = A.evaluate("mealLog()['2026-12-05'].breakfast")
    kc = sum(i['per100g']['kcal'] * i['grams'] / 100 for i in log)
    check('registrarla pone sus ingredientes en el diario de ese día', len(log) >= 3 and all(i['source'] == 'recipe' and i['recipe_id'] == e['r'] and i['grams'] > 0 for i in log) and abs(kc - e['k']) < 12, (len(log), round(kc), e['k']))
    check('y la comida queda marcada como registrada', A.evaluate("rcPlan().days['2026-12-05'].breakfast.done") == 1 and 'Registrada' in A.inner_text('#sheet-body'))
    A.evaluate("closeSheet()"); A.wait_for_timeout(300)
    card = A.inner_text('#rc-card')
    check('la tarjeta de Comida muestra el plan de hoy', 'Ver semana' in card and 'Registrada' in card and A.evaluate("document.querySelectorAll('#rc-card [data-rc-open]').length") == 4, card[:120])
    check('y el total de comida del día ya cuenta el desayuno', abs(int(A.inner_text('#food-total-kcal').replace(',', '')) - e['k']) < 12, A.inner_text('#food-total-kcal'))

    # --- Cambiar receta ---
    A.click('#rc-week'); A.wait_for_timeout(300)
    l0 = A.evaluate("rcPlan().days['2026-12-05'].lunch.r")
    A.click('[data-rc-swap="lunch"]'); A.wait_for_timeout(400)
    l1 = A.evaluate("rcPlan().days['2026-12-05']")
    check('cambiar pone otra receta que no está ya ese día', l1['lunch']['r'] != l0 and len(set(x['r'] for x in l1.values())) == 4 and abs(l1['lunch']['k'] - 700) < 60, (l0, l1['lunch']['r'], l1['lunch']['k']))
    seen = set([l0, l1['lunch']['r']])
    for i in range(5):
        A.click('[data-rc-swap="lunch"]'); A.wait_for_timeout(200); seen.add(A.evaluate("rcPlan().days['2026-12-05'].lunch.r"))
    check('cada cambio trae una distinta', len(seen) == 7, len(seen))
    # elegir de la lista
    A.click('#sheet-body [data-rc-open="dinner"]'); A.wait_for_timeout(300); A.click('#rc-pick'); A.wait_for_timeout(400)
    rows = A.evaluate("[...document.querySelectorAll('#rc-list [data-rc-rid]')].map(x=>x.dataset.rcRid)")
    check('la lista trae las recetas de esa comida, ajustadas', len(rows) >= 40 and A.evaluate("document.querySelector('[data-rc-meal].on').dataset.rcMeal") == 'dinner' and 'Meta de esta comida' in A.inner_text('#sheet-body'), len(rows))
    A.fill('#rc-q', 'salmon'); A.wait_for_timeout(200)
    vis = A.evaluate("[...document.querySelectorAll('#rc-list [data-rc-rid]')].filter(x=>x.style.display!=='none').map(x=>x.dataset.rcRid)")
    check('se puede buscar por nombre o ingrediente', vis == ['l_salmon'], vis)
    A.click('[data-rc-rid="l_salmon"]'); A.wait_for_timeout(300); A.click('#rc-use'); A.wait_for_timeout(400)
    dn = A.evaluate("rcPlan().days['2026-12-05'].dinner")
    check('«Usar en mi plan» la pone en esa comida, ajustada a su meta', dn['r'] == 'l_salmon' and abs(dn['k'] - 500) < 45 and abs(dn['p'] - 38) <= 5, dn)

    # --- No me gusta ---
    tgt = A.evaluate("(()=>{const pl=rcPlan();return pl.days['2026-12-07'].lunch.r})()")
    A.click('[data-rc-day="2026-12-07"]'); A.wait_for_timeout(300); A.click('#sheet-body [data-rc-open="lunch"]'); A.wait_for_timeout(300); A.click('#rc-no'); A.wait_for_timeout(500)
    left = A.evaluate("(()=>{const pl=rcPlan();let n=0;Object.values(pl.days).forEach(d=>Object.values(d).forEach(e=>{if(e.r==='%s')n++}));return [n, rcPrefs().no]})()" % tgt)
    check('«No me gusta» la quita de todo el plan y de los siguientes', left[0] == 0 and left[1] == [tgt], left)

    # --- Lista de compras ---
    A.click('#rc-shop'); A.wait_for_timeout(400)
    shop = A.evaluate("rcShopping(rcPlan())"); body = A.inner_text('#sheet-body')
    exp = A.evaluate("(()=>{const pl=rcPlan();let s=0;Object.keys(pl.days).forEach(k=>Object.values(pl.days[k]).forEach(e=>{if(!e.done)e.g.forEach(g=>s+=g)}));return s})()")
    check('la lista de compras suma lo que falta de la semana, por grupo', len(shop) >= 25 and sum(x['g'] for x in shop) <= exp + 3 * len(shop) and 'VERDURAS' in body.upper() and A.evaluate("document.querySelectorAll('.rc-shop').length") == len(shop), (len(shop), exp))
    check('lo cocido se apunta como se compra: crudo', not any(x['n'] in ('Pechuga de pollo (cocida)', 'Arroz blanco cocido', 'Pasta integral cocida') for x in shop) and all(x['g'] % 5 == 0 for x in shop), [x['n'] for x in shop][:6])
    eggs = [x for x in shop if x['n'] == 'Tortilla de maíz']
    check('lo que va por pieza dice cuántas', not eggs or (eggs[0]['un'] >= 1 and 'tortillas' in body), eggs[:1])
    A.click('.rc-shop input'); A.wait_for_timeout(150)
    check('lo marcado se recuerda', len(A.evaluate("Object.keys(rcPlan().shop||{})")) == 1)
    A.click('#rc-back'); A.wait_for_timeout(300)

    # --- Opciones: vegana, evitar, 5 y 3 comidas, menos carbohidratos, rápidas ---
    def plan(prefs, seed=5):
        return A.evaluate("(()=>{const p=Object.assign({diet:'omni',avoid:[],style:'mine',meals:4,time:'any',no:[]},%s);const pl=rcBuildPlan(p,'2026-12-07',7,%d);return {f:%s(pl),dev:%s(pl),n:Object.keys(pl.days['2026-12-07']).sort(),t:pl.t,mx:Math.max(...Object.values(pl.days).flatMap(d=>Object.values(d).map(e=>rcById(e.r).min))),c:Object.values(pl.days).map(d=>rcDayTotal(d).carbs)}})()" % (json.dumps(prefs), seed, FLAGS, DEV))
    v = plan({'diet': 'vegan'})
    check('vegana: sin carne, pescado, lácteos, huevo ni miel', all(v['f'][k] == 0 for k in ['meat', 'fish', 'dairy', 'egg', 'honey']) and all(x[0] <= 0.07 for x in v['dev']), v['f'])
    check('y aun así llega a la proteína (±10 %)', all(x[1] <= 0.10 for x in v['dev']), [round(x[1], 3) for x in v['dev']])
    v = plan({'diet': 'veg'});  check('vegetariana: sin carne ni pescado', v['f']['meat'] == 0 and v['f']['fish'] == 0 and all(x[0] <= 0.06 and x[1] <= 0.12 for x in v['dev']), v['f'])
    v = plan({'diet': 'pesc'}); check('sin carne pero con pescado', v['f']['meat'] == 0 and v['f']['fish'] > 0, v['f'])
    v = plan({'avoid': ['dairy', 'gluten', 'pork']}); check('evita lo que se pide (lácteos, gluten, cerdo)', v['f']['dairy'] == 0 and v['f']['gluten'] == 0 and v['f']['pork'] == 0 and all(x[0] <= 0.06 for x in v['dev']), v['f'])
    v = plan({'meals': 5}); check('5 comidas: dos colaciones', v['n'] == ['breakfast', 'dinner', 'lunch', 'snack', 'snack2'] and all(x[0] <= 0.05 and x[1] <= 0.07 for x in v['dev']), v['n'])
    v = plan({'meals': 3}); check('3 comidas: sin colación y con todo el día repartido', v['n'] == ['breakfast', 'dinner', 'lunch'] and all(x[0] <= 0.05 and x[1] <= 0.07 for x in v['dev']), v['n'])
    v = plan({'style': 'lowcarb'})
    check('menos carbohidratos: 25 % de las calorías, mismas calorías y proteína', v['t']['carbs'] == 125 and v['t']['protein'] == 150 and v['t']['kcal'] == 2000 and v['t']['fat'] > 67 and all(cc <= 150 for cc in v['c']) and all(x[0] <= 0.07 and x[1] <= 0.08 for x in v['dev']), (v['t'], v['c']))
    v = A.evaluate("(()=>{const pw=p=>{const pl=rcBuildPlan(Object.assign({diet:'omni',avoid:[],style:'mine',meals:4,time:'any',no:[]},p),'2026-12-07',7,4);let a=0,b=0;Object.values(pl.days).forEach(d=>Object.values(d).forEach(e=>{const f=rcFlags(rcById(e.r));if(f.powder)a++;if(f.vpowder)b++}));return [a,b,%s(pl).every(x=>x[0]<=0.06&&x[1]<=0.1)]};return [pw({powder:false}),pw({}),pw({diet:'vegan',powder:false}),pw({avoid:['dairy']})]})()" % DEV)
    check('sin proteína en polvo no propone licuados con ella, y aun así ajusta', v[0][0] == 0 and v[0][2] and v[2][0] == 0 and v[2][2], v)
    check('la proteína vegetal en polvo solo sale para veganos o sin lácteos', v[1][1] == 0 and v[3][0] == v[3][1], v)
    v = plan({'time': 'quick'}); check('rápidas: nada de más de 15 minutos', v['mx'] <= 15 and all(x[0] <= 0.06 for x in v['dev']), v['mx'])
    for kc, pr in ((1400, 105), (3200, 200)):
        r = A.evaluate("(()=>{const o=fitGoalInfo;window.fitGoalInfo=()=>({t:{kcal:%d,protein:%d,carbs:%d,fat:%d},goal:'cut',kind:'cut'});const pl=rcBuildPlan(rcPrefs(),'2026-12-07',7,3);window.fitGoalInfo=o;return %s(pl)})()" % (kc, pr, round((kc - pr * 4 - kc * 0.28) / 4), round(kc * 0.28 / 9), DEV))
        check('con metas de %d kcal también ajusta' % kc, all(x[0] <= 0.06 and x[1] <= 0.08 for x in r), [[round(a, 3), round(bb, 3)] for a, bb in r])
    # sin recetas posibles: lo dice en vez de armar un plan vacío
    A.evaluate("S.set('meal_prefs', Object.assign(rcPrefs(), {no: RC_RECIPES.filter(r=>r.meals.includes('s')).map(r=>r.id)})); rcOpenPrefs()"); A.wait_for_timeout(300)
    A.click('#sheet-save'); A.wait_for_timeout(300)
    check('si con las opciones no hay recetas para una comida, lo dice', 'no hay recetas para' in A.inner_text('#rc-msg') and 'Snack' in A.inner_text('#rc-msg'), A.inner_text('#rc-msg'))
    A.evaluate("S.set('meal_prefs', Object.assign(rcPrefs(), {no: []}))")
    # por la pantalla: vegana + 5 comidas, sin fotos
    A.evaluate("rcOpenPrefs()"); A.wait_for_timeout(300)
    A.click('[data-rc-g="diet"] [data-v="vegan"]'); A.click('[data-rc-g="meals"] [data-v="5"]'); A.click('[data-rc-g="avoid"] [data-v="nuts"]'); A.click('#rc-photos'); A.wait_for_timeout(100)
    check('ya con plan, el botón dice «Hacer plan nuevo»', A.inner_text('#sheet-save') == 'Hacer plan nuevo')
    A.click('#sheet-save'); A.wait_for_timeout(600)
    st = A.evaluate("[rcPrefs(), " + FLAGS + "(rcPlan()), Object.keys(rcPlan().days['2026-12-05']).length, S.get('rc_photos_off'), document.querySelectorAll('#sheet-body .rc-ph img').length, document.querySelectorAll('#sheet-body .rc-ph').length]")
    check('las opciones se guardan y el plan nuevo las respeta', st[0]['diet'] == 'vegan' and st[0]['meals'] == 5 and st[0]['avoid'] == ['nuts'] and st[1]['meat'] + st[1]['fish'] + st[1]['dairy'] + st[1]['egg'] + st[1]['nuts'] == 0 and st[2] == 5, (st[0], st[1]))
    check('con las fotos apagadas no se muestra ninguna', st[3] is True and st[4] == 0 and st[5] == 5, st[3:])
    A.click('#sheet-body [data-rc-open="lunch"]'); A.wait_for_timeout(300)
    check('sin foto, la receta no deja el hueco', A.evaluate("getComputedStyle(document.querySelector('.rc-ph.hero')).display") == 'none' and A.inner_text('.rc-name') == A.inner_text('#sheet-title'))
    A.click('#rc-back'); A.wait_for_timeout(300)
    order = A.evaluate("[...document.querySelectorAll('#sheet-body [data-rc-open]')].map(x=>x.dataset.rcOpen)")
    check('con 5 comidas las colaciones van entre las principales', order == ['breakfast', 'snack', 'lunch', 'snack2', 'dinner'], order)
    A.click('#sheet-body [data-rc-open="snack2"]'); A.wait_for_timeout(300); A.click('#rc-log'); A.wait_for_timeout(400)
    check('la segunda colación se registra en Snack', len(A.evaluate("mealLog()['2026-12-05'].snack")) >= 2 and A.evaluate("rcPlan().days['2026-12-05'].snack2.done") == 1)
    A.evaluate("closeSheet()"); A.wait_for_timeout(200)

    # --- Recetas sueltas, otro día y sincronización ---
    A.evaluate("S.set('rc_photos_off', false); S.set('meal_prefs', {diet:'omni',avoid:[],style:'mine',meals:4,time:'any',no:[]}); setFoodViewDate('2026-12-20')"); A.wait_for_timeout(400)
    card = A.inner_text('#rc-card')
    check('un día fuera del plan lo dice y deja ver el plan', 'no cubre este día' in card and 'Ver mi plan' in card, card[:80])
    A.click('#rc-browse'); A.wait_for_timeout(400); A.click('[data-rc-meal="lunch"]'); A.wait_for_timeout(300); A.click('[data-rc-rid="l_fajitas"]'); A.wait_for_timeout(300)
    check('una receta suelta se registra en el día que se está viendo', A.inner_text('#rc-log') == 'Registrar en Comida' and A.evaluate("!document.getElementById('rc-chg')"))
    A.click('#rc-log'); A.wait_for_timeout(400)
    lg = A.evaluate("(mealLog()['2026-12-20']||{}).lunch||[]")
    check('y queda en el diario de ese día', len(lg) >= 5 and lg[0]['recipe_id'] == 'l_fajitas', len(lg))
    A.evaluate("closeSheet(); const pl=rcPlan(); const o={}; Object.keys(pl.days).forEach(k=>{o[rcDateAdd(k,-30)]=pl.days[k]}); pl.days=o; rcSavePlan(pl); setFoodViewDate('2026-12-05')"); A.wait_for_timeout(400)
    card = A.inner_text('#rc-card')
    check('cuando el plan ya pasó, ofrece hacer otro', 'ya terminó' in card and 'Hacer plan nuevo' in card, card[:80])
    check('el plan y las opciones se sincronizan con la cuenta', A.evaluate("SYNC_WHOLE.includes('meal_plan') && SYNC_WHOLE.includes('meal_prefs') && !SYNC_WHOLE.includes('rc_ph')"))

    # --- Quitar el plan ---
    check('con el plan vencido, la tarjeta deja quitarlo', A.evaluate("!!document.getElementById('rc-del2')") and 'Quitar plan' in card)
    A.evaluate("rcSavePlan(rcBuildPlan(rcPrefs(),'2026-12-05',7,3)); renderComida()"); A.wait_for_timeout(300)
    A.click('#rc-week'); A.wait_for_timeout(400)
    check('la semana tiene «Quitar plan» junto a «Hacer plan nuevo»', A.inner_text('#rc-del') == 'Quitar plan' and A.inner_text('#rc-redo') == 'Hacer plan nuevo')
    asked = []; A.remove_listener('dialog', accept); A.once('dialog', lambda d: (asked.append(d.message), d.dismiss()))
    A.click('#rc-del'); A.wait_for_timeout(300)
    check('pregunta antes, y si dices que no, el plan sigue', len(asked) == 1 and 'Quitar tu plan' in asked[0] and A.evaluate("!!rcPlan()") and A.evaluate("!!document.getElementById('rc-del')"), asked)
    A.on('dialog', accept); prefs0 = A.evaluate("JSON.stringify(rcPrefs())"); logged0 = A.evaluate("JSON.stringify(mealLog())")
    A.click('#rc-del'); A.wait_for_timeout(500)
    card = A.inner_text('#rc-card')
    check('al aceptar, el plan se quita y la tarjeta vuelve a ofrecer crearlo', A.evaluate("rcPlan()") is None and A.evaluate("localStorage.getItem('meal_plan')") is None and 'Crear mi plan' in card and 'Quitar plan' not in card and A.evaluate("!document.getElementById('sheet').classList.contains('open') || !document.getElementById('rc-del')"), card[:80])
    check('tus opciones y lo que ya registraste en Comida se quedan', A.evaluate("JSON.stringify(rcPrefs())") == prefs0 and A.evaluate("JSON.stringify(mealLog())") == logged0 and len(A.evaluate("mealLog()['2026-12-05'].breakfast")) >= 3)
    A.evaluate("localStorage.setItem('__sync', JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('__sync')||'{}'),{dirty:{}}))); rcSavePlan(rcBuildPlan(rcPrefs(),'2026-12-05',7,3)); rcClearPlan()")
    check('quitarlo también se respalda en la cuenta', A.evaluate("!syncOn() || 'meal_plan|' in (syncMeta().dirty||{})"), A.evaluate("[syncOn(), Object.keys(syncMeta().dirty||{})]"))

    # --- En inglés ---
    A.evaluate("localStorage.setItem('__lang','en'); localStorage.setItem('rutinal_lang','en'); S.set('meal_plan', null)"); A.reload(); A.wait_for_timeout(1200)
    A.evaluate("try{closeSheet()}catch(e){}"); A.click('nav button[data-tab="comida"]'); A.wait_for_timeout(700)
    card = A.inner_text('#rc-card')
    check('en inglés la tarjeta está traducida', 'Meal plan' in card and 'Create my plan' in card, card[:80])
    A.evaluate("rcSavePlan(rcBuildPlan(rcPrefs(),'2026-12-05',7,2)); renderComida(); rcOpenPlan()"); A.wait_for_timeout(500)
    check('y «Quitar plan» también', A.inner_text('#rc-del') == 'Remove plan' and t_en(A, '¿Quitar tu plan de alimentación? Lo que ya registraste en Comida se queda.').startswith('Remove your meal plan?') and t_en(A, 'Plan de alimentación quitado') == 'Meal plan removed', A.inner_text('#rc-del'))
    A.evaluate("closeSheet()")
    A.evaluate("rcSavePlan(rcBuildPlan(rcPrefs(),'2026-12-05',7,2)); rcSet('2026-12-05','breakfast','b_avena'); renderComida(); rcOpenRecipe({dk:'2026-12-05',key:'breakfast'})"); A.wait_for_timeout(600)
    body = A.inner_text('#sheet-body')
    check('la receta, sus pasos y las piezas también', A.inner_text('#sheet-title') == 'Oatmeal with banana and protein' and 'Cook the oats with the milk' in body and 'Log to Breakfast' in body and ('scoop' in body or 'piece' in body), body[:200])
    untr = A.evaluate("RC_RECIPES.flatMap(r=>[r.n].concat(r.steps)).filter(s=>t(s)===s && s!=='Chili con carne')")
    check('todas las recetas y pasos tienen traducción', untr == [], untr[:3])
    check('sin errores de JavaScript', errs == [], errs[:3])
    b.close()
print('\n%d/%d' % (sum(ok), len(ok)))
raise SystemExit(0 if all(ok) else 1)
