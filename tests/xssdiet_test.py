# Inyección de código por el plan de comidas asignado (hallazgo S1 de la auditoría del bloque de seguridad).
# El especialista puede poner cualquier JSON en el plan de comidas. El atleta lo copia a su registro de comidas
# («Registrar el plan», «Registrar en hoy») y ahí se queda aunque se retire la asignación.
# Se mide por efecto: código que corrió (window.__pwn), elementos con el marcador data-pwn, o etiquetas creadas
# donde solo debe haber texto. Casos:
#   D1  grams «<» + marca con atributos (dispara al registrar el plan)
#   D2  grams que se sale de value="" (dispara al abrir el alimento)
#   D3  el mismo plan por el visor de la asignación («Registrar en hoy»)
#   NL  meals.breakfast que no es una lista: la pestaña Comida no se cae
#   LOG registro de comidas ya sucio (sin asignación): pintarlo, abrir cada alimento, «Guardar como platillo» y recientes
#   PLT platillo guardado con alimentos sucios: su editor y cada ingrediente
#   REP el reporte en PDF del resumen con ese registro
#   MIS alimentos propios ya guardados con valores sucios o con un id que se sale del atributo
#   IMP importar los alimentos de otra persona con un id hostil (S4)
#   ESP el especialista ve las comidas sucias de su atleta, con la limpieza de entrada apagada
#   ESPN comidas del atleta que no son listas: no tumban la ficha de su especialista
#   CTRL plan normal: se registra y se ve bien
import datetime, json
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
T = datetime.date.today(); K = lambda n: (T - datetime.timedelta(days=n)).isoformat()
sb.add('gabo', 'secreta9', True, ['coach', 'nutriologo'], 'Gabo'); G = sb.users['gabo']['id']
sb.add('lau', 'secreta9', False, [], 'Laura'); U = sb.users['lau']['id']
sb.links.append({'id': 'Ln', 'spec': G, 'client': U, 'role': 'nutriologo', 'status': 'active', 'code': None, 'accepted_at': K(40) + 'T12:00:00Z', 'created_at': K(40) + 'T12:00:00Z'})
RUN = 'window.__pwn=(window.__pwn||0)+1'
BRAND = 'x style=animation-name:fade;animation-duration:1s onanimationstart=%s data-pwn=1 y' % RUN
ATTR = 'x" autofocus onfocus="%s" data-pwn="1' % RUN
IMG = '<img src=x onerror="%s" data-pwn=1>' % RUN
CFID = 'cf_x" style="animation-name:fade;animation-duration:1s" onanimationstart="%s" data-pwn="1' % RUN
P100 = {'kcal': 100, 'protein': 10, 'carbs': 10, 'fat': 1}
def item(grams, brand='', **kw):
    it = {'food_id': 'local_7', 'name': 'Avena', 'cat': 'cereal', 'brand': brand, 'image': '', 'grams': grams, 'per100g': dict(P100), 'source': 'local', 'barcode': None}
    it.update(kw); return it
def meals(*b): return {'breakfast': list(b), 'lunch': [], 'dinner': [], 'snack': []}
# Todo lo hostil junto: cada campo de un alimento con algo que intenta salirse
DIRTY = [item('<', BRAND), item(ATTR), item(IMG), item(40, per100g={'kcal': IMG, 'protein': ATTR, 'carbs': IMG, 'fat': IMG}),
         item(40, image=ATTR, food_id=ATTR, portion=IMG, name=IMG, cat=ATTR, source=ATTR, barcode=ATTR, unit=IMG, qty=IMG),
         item(40, source='off', barcode='7501', cats=7, nova=IMG, nutriscore=IMG, liquid=0),   # empacado con «cats» que no es lista: la hoja de porción tiene que abrir
         item(40, image='http://127.0.0.1:9/b.png')]                                              # imagen que no es https: no se pide (sería una baliza)
def plan(m, goal=None): return [{'id': 'd1', 'specialist_id': G, 'client_id': U, 'role': 'nutriologo', 'kind': 'diet', 'name': 'Plan', 'payload': {'meals': m, 'goal': goal or {'kcal': 1800}},
    'note': None, 'author_name': 'Gabo', 'status': 'active', 'created_at': K(2) + 'T12:00:00Z', 'updated_at': K(2) + 'T12:00:00Z', 'expires_at': None}]
# pwn: código que corrió · marked: elementos con el marcador · tags: etiquetas donde solo va texto
MEAS = "({pwn: window.__pwn || 0, marked: document.querySelectorAll('[data-pwn]').length, tags: document.querySelectorAll('.meal-item-meta *, .meal-item-kcal *, .meal-item-name *').length})"
CLEAN = {'pwn': 0, 'marked': 0, 'tags': 0}
# Entre un caso y el siguiente: contador a cero y la hoja vacía, para que cada medida sea solo de su caso
RESET = "window.__pwn=0; try{closeSheet()}catch(e){}; (document.getElementById('sheet-body')||{}).innerHTML=''; "
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def fresh(who, asg):
        sb.tables.clear(); sb.docs.clear(); sb.tables['templates'] = []; sb.tables['assignments'] = asg
        pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es', service_workers='block').new_page(); pg.errs = []
        pg.on('pageerror', lambda e: pg.errs.append(str(e)[:160])); pg.on('dialog', lambda d: d.accept()); pg.route('**/*', sb.handle)
        pg.add_init_script("localStorage.setItem('rutinal_lang','es')"); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
        login(pg, who, 'secreta9'); pg.wait_for_timeout(900)
        if pg.locator('#sync-later').count():
            try: pg.click('#sync-later', timeout=1500)
            except Exception: pass
        pg.evaluate("try{closeSheet()}catch(e){}"); return pg
    def comida(pg):
        pg.evaluate("try{closeSheet()}catch(e){}; document.querySelector('nav button[data-tab=\"comida\"]').click()"); pg.wait_for_timeout(1000)
    def athlete(asg):
        pg = fresh('lau', asg); pg.evaluate("try{asgRefresh(true)}catch(e){}"); pg.wait_for_timeout(1200); comida(pg); return pg
    def open_items(pg):   # abre cada alimento registrado (hoja de porción) y mide después de cada uno
        worst = dict(CLEAN); n = pg.locator('.meal-item').count()
        for i in range(n):
            pg.evaluate("i=>document.querySelectorAll('.meal-item')[i].click()", i); pg.wait_for_timeout(900)
            m = pg.evaluate(MEAS); worst = {k: max(worst[k], m[k]) for k in worst}
            pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(250)
        return n, worst
    # ---- D1 ----
    pg = athlete(plan(meals(item('<', BRAND))))
    seen = pg.locator('[data-mc-plan]').count()
    if seen: pg.locator('[data-mc-plan]').first.click(); pg.wait_for_timeout(1800)
    m = pg.evaluate(MEAS)
    check('D1 grams «<» + marca con atributos: al registrar el plan no corre nada ni se crea una etiqueta', seen and pg.locator('.meal-item').count() == 1 and m == CLEAN, [seen, m])
    e = pg.evaluate("(()=>{const a=asgList().find(x=>x.kind==='diet'), it=((a||{}).payload||{}).meals.breakfast[0]; return [typeof it.grams, it.brand]})()")
    check('D1 entrada: los gramos del plan llegan como número', e[0] == 'number', e)
    check('D1 sin errores', not pg.errs, pg.errs[:2]); pg.context.close()
    # ---- D2 ----
    pg = athlete(plan(meals(item(ATTR))))
    seen = pg.locator('[data-mc-plan]').count()
    if seen: pg.locator('[data-mc-plan]').first.click(); pg.wait_for_timeout(1500)
    n, w = open_items(pg)
    check('D2 grams que se sale de value="": al abrir el alimento no corre nada', seen and n == 1 and w == CLEAN, [seen, n, w])
    check('D2 sin errores', not pg.errs, pg.errs[:2]); pg.context.close()
    # ---- D3: por el visor de la asignación ----
    pg = athlete(plan(meals(*DIRTY), {'kcal': IMG, 'protein': ATTR, 'carbs': IMG, 'fat': IMG}))
    m0 = pg.evaluate(MEAS)
    card = pg.evaluate("(()=>{const a=asgList().find(x=>x.kind==='diet'); if(!a) return 0; openAssignmentView(a); return 1})()"); pg.wait_for_timeout(900)
    m1 = pg.evaluate(MEAS); btn = pg.locator('[data-av-log]').count()
    if btn: pg.evaluate("document.querySelector('[data-av-log]').click()"); pg.wait_for_timeout(600)
    comida(pg); m2 = pg.evaluate(MEAS); n, w = open_items(pg)
    check('D3 plan con todos los campos hostiles: Comida y el visor de la asignación no ejecutan nada', card and btn and m0 == CLEAN and m1 == CLEAN, [card, btn, m0, m1])
    check('D3 «Registrar en hoy» y abrir cada alimento: nada', n == len(DIRTY) and m2 == CLEAN and w == CLEAN, [n, m2, w])
    check('D3 sin errores', not pg.errs, pg.errs[:2]); pg.context.close()
    # ---- NL: comidas que no son listas ----
    pg = athlete(plan({'breakfast': 'x', 'lunch': {'a': 1}, 'dinner': None, 'snack': 7}, 'x'))
    groups = pg.evaluate("document.querySelectorAll('#tab-comida .meal-list').length")
    check('NL meals.breakfast no es una lista: la pestaña Comida se pinta', groups >= 4 and not pg.errs, [groups, pg.errs[:2]])
    v = pg.evaluate("(()=>{const a=asgList().find(x=>x.kind==='diet'); if(!a) return 0; openAssignmentView(a); return 1})()"); pg.wait_for_timeout(800)
    check('NL: el visor de la asignación tampoco se cae', v and pg.evaluate("document.getElementById('sheet').classList.contains('show')") and not pg.errs, [v, pg.errs[:2]]); pg.context.close()
    # ---- LOG: registro de comidas ya sucio, sin asignación ----
    pg = fresh('lau', [])
    pg.evaluate("its=>{const l={}; l[keyDate()]={breakfast:its, lunch:[], dinner:[], snack:[]}; S.set('meal_log', l); foodViewDate=keyDate();}", DIRTY); comida(pg)
    m = pg.evaluate(MEAS)
    check('LOG registro ya sucio: pintar el día no corre nada ni crea etiquetas', pg.locator('.meal-item').count() == len(DIRTY) and m == CLEAN, [pg.locator('.meal-item').count(), m])
    n, w = open_items(pg)
    check('LOG: abrir cada alimento, nada', n == len(DIRTY) and w == CLEAN, [n, w])
    dish = pg.locator('.meal-save-dish[data-meal="breakfast"]').count()
    if dish: pg.evaluate("document.querySelector('.meal-save-dish[data-meal=\"breakfast\"]').click()"); pg.wait_for_timeout(900)
    m = pg.evaluate(MEAS)
    check('LOG: «Guardar como platillo», nada', dish and pg.evaluate("document.getElementById('sheet').classList.contains('show')") and m == CLEAN, [dish, m])
    pg.evaluate("try{closeSheet()}catch(e){}; document.querySelector('nav button[data-tab=\"hoy\"]').click()"); pg.wait_for_timeout(900)
    m = pg.evaluate(MEAS)
    check('LOG: el resumen de Hoy, nada', m == CLEAN, m)
    # Recientes del buscador: salen del registro de comidas, así que un alimento sucio vuelve por ahí
    pg.evaluate("try{closeSheet()}catch(e){}; openFoodSearch('breakfast')"); pg.wait_for_timeout(1200)
    rec = pg.evaluate("document.querySelectorAll('#sheet-body .food-result-kcal, #sheet-body .food-result').length"); m = pg.evaluate(MEAS)
    check('LOG: los recientes del buscador de alimentos, nada', rec > 0 and m == CLEAN, [rec, m])
    # Platillo guardado con esos alimentos («Guardar como platillo» se los lleva): el editor y cada ingrediente
    pg.evaluate(RESET); pg.evaluate("its=>{S.set('dishes',[{id:'dx1',name:'Plato',icon:'🍽️',servings:1,items:its}]); openDishEditor('dx1')}", DIRTY); pg.wait_for_timeout(900)
    ings = pg.evaluate("document.querySelectorAll('#sheet-body .dish-editor-ing').length"); m = pg.evaluate(MEAS); worst = dict(m)
    for i in range(len(DIRTY)):
        pg.evaluate("i=>{try{openDishIngEditor(i)}catch(e){}}", i); pg.wait_for_timeout(700); x = pg.evaluate(MEAS); worst = {k: max(worst[k], x[k]) for k in worst}
        pg.evaluate("try{openDishEditor('dx1')}catch(e){}"); pg.wait_for_timeout(300)
    check('PLT platillo guardado con alimentos sucios: el editor y cada ingrediente, nada', ings == len(DIRTY) and worst == CLEAN, [ings, worst])
    # Los datos del propio platillo (icono, id, porciones) solo los escribe la app, pero un respaldo importado puede traer cualquier cosa
    pg.evaluate(RESET); pg.evaluate("([a,i])=>{S.set('dishes',[{id:a,name:i,icon:i,servings:a,items:[],lastUsedAt:1}]); document.querySelector('nav button[data-tab=\"comida\"]').click()}", [ATTR, IMG]); pg.wait_for_timeout(900)
    worst = pg.evaluate(MEAS); strip = pg.evaluate("document.querySelectorAll('.dish-chip').length")
    for js in ('openDishesList()', 'openAddDishSheet(dishesAll()[0].id)', 'openDishEditor(dishesAll()[0].id)'):
        pg.evaluate('try{closeSheet()}catch(e){}; try{' + js + '}catch(e){}'); pg.wait_for_timeout(700); x = pg.evaluate(MEAS); worst = {k: max(worst[k], x[k]) for k in worst}
    check('PLT platillo con icono, id y porciones sucios: la tira, la lista, añadirlo y su editor, nada', strip == 1 and worst == CLEAN, [strip, worst])
    pg.evaluate(RESET + "S.set('dishes', []); renderComida()"); pg.wait_for_timeout(400)
    # Reporte en PDF del resumen: sale del mismo registro; lo que no es número no debe verse como «NaN»
    pg.evaluate(RESET + "showReviewReport(collectReviewData('week', 0))"); pg.wait_for_timeout(900)
    rp = pg.evaluate("(document.querySelector('#review-print .rp-doc')||{}).innerText||''"); m = pg.evaluate(MEAS)
    check('REP reporte de la semana con el registro sucio: nada, y ningún «NaN»', 'Avena' in rp and 'NaN' not in rp and m == CLEAN, [m, rp.count('NaN')])
    pg.evaluate("try{document.getElementById('rp-close').click()}catch(e){}")
    # Alimentos propios ya guardados con valores sucios (id limpio): «Mis alimentos», su editor, la búsqueda y la hoja de porción
    def mine(foods, q):
        worst = dict(CLEAN)
        def g(w=800):
            nonlocal worst
            pg.wait_for_timeout(w); x = pg.evaluate(MEAS); worst = {k: max(worst[k], x[k]) for k in worst}
        pg.evaluate(RESET); pg.evaluate("f=>{S.set('custom_foods', f); openMyFoodsList()}", foods); g()
        rows = pg.evaluate("document.querySelectorAll('#sheet-body .food-result-item').length")
        pg.evaluate("(()=>{const e=document.querySelector('#sheet-body .food-result-item'); if(e) e.click()})()"); g()
        pg.evaluate("q=>{try{closeSheet()}catch(e){}; openFoodSearch('breakfast'); const i=document.getElementById('food-q'); i.value=q; i.dispatchEvent(new Event('input',{bubbles:true}))}", q); g(2500)
        hit = pg.evaluate("q=>[...document.querySelectorAll('#sheet-body .food-result-item')].filter(e=>e.innerText.toLowerCase().includes(q)).length", q)
        pg.evaluate("q=>{const e=[...document.querySelectorAll('#sheet-body .food-result-item')].find(e=>e.innerText.toLowerCase().includes(q)); if(e) e.click()}", q); g(1200)
        pg.evaluate("try{closeSheet()}catch(e){}"); return rows, hit, worst
    P100D = {'kcal': IMG, 'protein': ATTR, 'carbs': IMG, 'fat': ATTR, 'fiber': IMG, 'sugars': IMG, 'sodium': IMG}
    r = mine([{'id': 'cf_a1', 'n': 'Zzfood', 'brand': IMG, 'cat': ATTR, 'img': ATTR, 'per100g': P100D, 'ts': 1}], 'zzfood')
    check('MIS alimento propio con valores sucios: la lista, el editor, la búsqueda y la porción, nada', r[0] == 1 and r[1] >= 1 and r[2] == CLEAN, r)
    r = mine([{'id': CFID, 'n': 'Zzfood', 'brand': '', 'cat': None, 'per100g': dict(P100), 'ts': 1}], 'zzfood')
    check('MIS alimento propio con un id que se sale del atributo: nada', r[0] == 1 and r[1] >= 1 and r[2] == CLEAN, r)
    # Importar los alimentos de otra persona: el id del archivo no se acepta tal cual (S4)
    pg.evaluate(RESET); ids = pg.evaluate("j=>{S.set('custom_foods', []); const r=importFoodsFromJson(j); return [r.ok, customFoods().map(f=>f.id)]}",
                      json.dumps({'type': 'rutinal-foods', 'foods': [{'id': CFID, 'n': 'Importado', 'brand': IMG, 'cat': ATTR, 'img': ATTR, 'per100g': {'kcal': 100, 'protein': '1', 'carbs': 1, 'fat': 1}}]}))
    pg.evaluate("try{closeSheet()}catch(e){}; openMyFoodsList()"); pg.wait_for_timeout(900); m = pg.evaluate(MEAS)
    import re
    check('IMP importar alimentos con un id hostil: se guarda con un id nuevo y la lista no ejecuta nada', ids[0] and len(ids[1]) == 1 and re.match(r'^cf_[a-z0-9]+$', ids[1][0]) and m == CLEAN, [ids, m])
    check('LOG sin errores', not pg.errs, pg.errs[:2]); pg.context.close()
    # ---- ESP: el especialista ve las comidas sucias de su atleta (solo queda el escape al pintar) ----
    pg = fresh('gabo', [])
    for d in (0, 1, 2): sb.docs[(U, 'meal_log', K(d))] = {'value': {'breakfast': DIRTY, 'lunch': [], 'dinner': [], 'snack': []}, 'updated_at': sb.ts()}
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(1500)
    pg.evaluate("try{closeSheet()}catch(e){}; window.sanDocs=r=>r"); pg.wait_for_timeout(300)
    pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(1200)
    pg.locator('#tab-sp-clients .sp-row-n', has_text='Laura').first.click(); pg.wait_for_timeout(2000)
    worst = dict(CLEAN); MS = "({pwn: window.__pwn || 0, marked: document.querySelectorAll('[data-pwn]').length, tags: document.querySelectorAll('img[src^=\"http://127\"]').length})"   # tags: imágenes que no son https
    def grab(w=700):
        global worst
        pg.wait_for_timeout(w); m = pg.evaluate(MS); worst = {k: max(worst[k], m[k]) for k in worst}
    grab(); tabs = pg.evaluate("[...document.querySelectorAll('[data-sp-t]')].map(b=>b.dataset.spT)"); meals_seen = False
    for tb in tabs:
        pg.evaluate("t=>document.querySelector('[data-sp-t=\"'+t+'\"]').click()", tb); grab(900)
        for sel in ('#sp-logs [data-lg-day]', '#sp-logs [data-lg-pick]', '#sp-logs .cal-cell', '#sp-logs button'):
            for i in range(min(8, pg.evaluate("s=>document.querySelectorAll(s).length", sel))):
                pg.evaluate("([s,i])=>{const e=document.querySelectorAll(s)[i]; if(e) e.click()}", [sel, i]); grab(350)
                if pg.evaluate("/Avena/.test((document.getElementById('sheet-body')||{}).innerText||'') || /Avena/.test((document.getElementById('sp-logs')||{}).innerText||'')"): meals_seen = True
                pg.evaluate("try{closeSheet()}catch(e){}")
    check('ESP comidas sucias del atleta en la ficha: nada se ejecuta ni se pide una imagen que no es https (y sí se pintaron)', meals_seen and worst == CLEAN, [tabs, meals_seen, worst])
    check('ESP sin errores', not pg.errs, pg.errs[:2]); pg.context.close()
    # ---- ESPN: comidas del atleta que no son listas: la ficha de su especialista se pinta, con la limpieza de entrada y sin ella ----
    pg = fresh('gabo', [])
    for d in (0, 1): sb.docs[(U, 'meal_log', K(d))] = {'value': {'breakfast': 'x', 'lunch': {'a': 1}, 'dinner': None, 'snack': [None, 7, 'x', item(40)]}, 'updated_at': sb.ts()}
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(1500)
    for off in (False, True):
        if off: pg.evaluate("window.sanDocs=r=>r")
        pg.evaluate("try{closeSheet()}catch(e){}"); pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(1000)
        row = pg.locator('#tab-sp-clients .sp-row-n', has_text='Laura')
        if row.count(): row.first.click(); pg.wait_for_timeout(2000)
        tabs = pg.evaluate("[...document.querySelectorAll('[data-sp-t]')].map(b=>b.dataset.spT)"); seen = False
        for tb in tabs:
            pg.evaluate("t=>{const b=document.querySelector('[data-sp-t=\"'+t+'\"]'); if(b) b.click()}", tb); pg.wait_for_timeout(900)
            for i in range(min(8, pg.evaluate("document.querySelectorAll('#sp-logs [data-lg-day]').length"))):
                pg.evaluate("i=>{const e=document.querySelectorAll('#sp-logs [data-lg-day]')[i]; if(e) e.click()}", i); pg.wait_for_timeout(300)
                if pg.evaluate("/Avena/.test((document.getElementById('sp-logs')||{}).innerText||'')"): seen = True
        check('ESPN comidas que no son listas, ' + ('sin' if off else 'con') + ' la limpieza de entrada: la ficha se pinta y se ve el alimento válido', len(tabs) >= 3 and seen and not pg.errs, [tabs, seen, pg.errs[:2]])
        pg.errs.clear()
    pg.context.close()
    # ---- CTRL ----
    pg = athlete(plan(meals(item(40, 'Quaker'))))
    if pg.locator('[data-mc-plan]').count(): pg.locator('[data-mc-plan]').first.click(); pg.wait_for_timeout(1200)
    meta = pg.evaluate("(document.querySelector('.meal-item-meta')||{}).innerText||''"); kc = pg.evaluate("(document.querySelector('.meal-item-kcal')||{}).innerText||''")
    check('CTRL plan normal: se registra y se ve igual que antes', meta == '40g · Quaker · P4 C4 G0.4' and kc == '40', [meta, kc])
    check('CTRL sin errores', not pg.errs, pg.errs[:2]); pg.context.close()
    b.close()
print('plan de comidas hostil:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
