# Cálculo de calorías y macros (método 2):
# - la actividad se pregunta en dos partes (tu día + entrenas) y el factor sale más conservador;
# - al bajar grasa eliges ritmo (10, 20 o 25%) y no se baja del piso de calorías;
# - la proteína y la grasa usan un peso de referencia cuando hay mucha grasa corporal;
# - los perfiles viejos no cambian solos: se ofrece el cálculo nuevo con el antes y después;
# - con 3 semanas de comida y peso registrados se sugiere el gasto real.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
OLD = "{sex:'M',age:30,heightCm:175,weightKg:78,bodyFatPct:null,activity:'moderate',goal:'cut',macroSplit:'auto',tolerance:'flex',manualKcal:null}"
def page(b, seed):
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); pg.errs = []; pg.on('pageerror', lambda e: pg.errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es'); if(!localStorage.getItem('__s')){localStorage.setItem('__s','1');" + seed + "}")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600); login(pg, 'ana', 'secreta1', False); pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(300); return pg
T = lambda pg, js: pg.evaluate("(()=>{const t=calcNutriTargets(%s,true); return [t.kcal,t.protein,t.carbs,t.fat,t.tdee,t.pal,t.weekKg,!!t.floored]})()" % js)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    A = page(b, "localStorage.setItem('nutri_profile',JSON.stringify(%s));" % OLD)
    # --- Números ---
    check('perfil viejo: no cambia solo', T(A, OLD)[:5] == [2278, 156, 241, 77, 2680], T(A, OLD))
    v2 = lambda **kw: "Object.assign(%s,{v:2,neat:'desk',train:'3-4',cutPace:'mod'},%s)" % (OLD, __import__('json').dumps(kw))
    check('oficina + 3–4 días, bajar a ritmo medio', T(A, v2()) == [1992, 156, 202, 62, 2490, 1.44, -0.45, False], T(A, v2()))
    check('ritmo suave y rápido', T(A, v2(cutPace='slow'))[0] == 2241 and T(A, v2(cutPace='fast'))[0] == 1868, (T(A, v2(cutPace='slow'))[0], T(A, v2(cutPace='fast'))[0]))
    check('más movimiento y más entrenamiento suben el factor', T(A, v2(neat='active', train='5-6'))[5] == 1.74 and T(A, v2(neat='heavy', train='7+'))[5] == 1.94)
    check('mantener y ganar', T(A, v2(goal='maintain'))[:4] == [2490, 125, 340, 70] and T(A, v2(goal='gain_lean'))[:4] == [2689, 140, 357, 78] and T(A, v2(goal='gain_fast'))[0] == 2864, (T(A, v2(goal='maintain')), T(A, v2(goal='gain_lean'))))
    r = T(A, v2(weightKg=120, heightCm=178, age=40, train='1-2'))
    check('con mucho peso la proteína no se dispara (peso de referencia)', r[1] == 179 and r[0] == 2355, r)
    r = T(A, v2(sex='F', weightKg=48, heightCm=150, age=45, train='0', cutPace='fast'))
    check('piso de 1200 kcal en mujeres', r[0] == 1200 and r[7] is True, r)
    r = T(A, v2(bodyFatPct=35, weightKg=100))
    check('con % de grasa usa la masa magra para la proteína', r[1] < 170, r)
    g = T(A, v2(macroSplit='low_carb'))
    check('los repartos elegidos a mano se respetan', g[0] == 1992 and g[3] > 62, g)
    check('grasa siempre entre 20 y 35% de las kcal', all(0.195 <= T(A, v2(**kw))[3] * 9 / T(A, v2(**kw))[0] <= 0.355 for kw in [dict(), dict(goal='gain_fast', neat='heavy', train='7+'), dict(sex='F', weightKg=50, heightCm=155, train='0')]))
    # --- Editor: aviso con antes y después ---
    A.click('nav button[data-tab="mas"]'); A.wait_for_timeout(400); A.click('[data-mas="nutri"]'); A.wait_for_timeout(600)
    txt = A.inner_text('#nutri-upd') if A.locator('#nutri-upd').count() else ''
    check('ofrece el cálculo nuevo con el antes y el después', '1992 kcal' in txt and '2278' in txt, txt[:200])
    check('la meta sigue igual hasta aceptarlo', A.inner_text('.nutri-sum-num') == '2278')
    A.screenshot(path='/tmp/t/nu_upd.png')
    A.click('#nutri-upd-ok'); A.wait_for_timeout(500)
    check('al aceptar queda el cálculo nuevo', A.inner_text('.nutri-sum-num') == '1992' and A.evaluate("nutriProfile().v") == 2 and A.locator('#nutri-upd').count() == 0 and A.evaluate("S.get('food_goal_kcal')") == 1992)
    check('dice el ritmo esperado', 'Bajarías' in A.inner_text('.nutri-sum-week') and 'por semana' in A.inner_text('.nutri-sum-week'), A.inner_text('.nutri-sum-week'))
    check('dos preguntas de actividad y ritmo', A.locator('#nutri-neat .nutri-opt').count() == 4 and A.locator('#nutri-train .chip').count() == 5 and A.locator('#nutri-pace .chip').count() == 3 and A.locator('#nutri-act').count() == 0)
    A.evaluate("document.querySelector('#nutri-neat').scrollIntoView({block:'start'}); window.scrollBy(0,-80)"); A.wait_for_timeout(200); A.screenshot(path='/tmp/t/nu_edit.png')
    A.click('#nutri-train .chip[data-v="5-6"]'); A.wait_for_timeout(400)
    check('cambiar «Entrenas» recalcula', A.inner_text('.nutri-sum-num') == '2061', A.inner_text('.nutri-sum-num'))
    A.click('#nutri-goal .chip[data-v="maintain"]'); A.wait_for_timeout(400)
    check('sin bajar de peso no sale el ritmo', A.locator('#nutri-pace').count() == 0 and 'Peso estable' in A.inner_text('.nutri-sum-week'))
    # --- Entrevista ---
    A.click('#nutri-wizard-btn'); A.wait_for_timeout(400)
    titles = []
    for _ in range(12):
        titles.append(A.inner_text('.wiz-title'))
        if A.inner_text('.wiz-title') == '¿Cuál es tu objetivo?': A.click('.wiz-choice[data-v="cut"]')
        if A.inner_text('.wiz-title') == '¿Cómo es tu día?': A.click('.wiz-choice[data-v="light"]'); A.screenshot(path='/tmp/t/nu_wiz.png')
        if A.inner_text('.wiz-title') == '¿Cuántos días entrenas?': A.click('.wiz-choice[data-v="3-4"]')
        if A.inner_text('.wiz-title') == '¿Qué tan rápido quieres bajar?': A.click('.wiz-choice[data-v="slow"]')
        if A.inner_text('#wiz-next') == 'Guardar': break
        A.click('#wiz-next'); A.wait_for_timeout(250)
    check('la entrevista pregunta día, entrenamiento y ritmo', all(x in titles for x in ['¿Cómo es tu día?', '¿Cuántos días entrenas?', '¿Qué tan rápido quieres bajar?']) and 'Nivel de actividad física' not in titles, titles)
    check('el resumen dice el factor y el ritmo', '×1.54' in A.inner_text('.wiz-sum-sub') and 'Bajarías' in A.inner_text('.wiz-summary'), A.inner_text('.wiz-sum-sub'))
    A.screenshot(path='/tmp/t/nu_sum.png')
    A.click('#wiz-next'); A.wait_for_timeout(500)
    pr = A.evaluate("nutriProfile()")
    check('guarda el perfil nuevo', pr.get('v') == 2 and pr['neat'] == 'light' and pr['train'] == '3-4' and pr['cutPace'] == 'slow' and A.inner_text('.nutri-sum-num') == str(round(round(1729 * 1.54) * 0.9)), (pr.get('neat'), A.inner_text('.nutri-sum-num')))
    check('editor: sin errores', not A.errs, A.errs[:3])
    # --- Gasto real con registros ---
    SEED = """const d=n=>{const x=new Date(Date.now()-n*864e5);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
      localStorage.setItem('nutri_profile',JSON.stringify(Object.assign(%s,{v:2,neat:'desk',train:'3-4',cutPace:'mod'})));
      const ml={}, wl={}; for(let i=1;i<=21;i++){ ml[d(i)]={lunch:[{name:'Comida',grams:1000,per100g:{kcal:220,protein:15,carbs:25,fat:7}}]}; }
      [21,19,17,15].forEach(i=>wl[d(i)]=78.0); [7,5,3,1].forEach(i=>wl[d(i)]=78.0);
      localStorage.setItem('meal_log',JSON.stringify(ml)); localStorage.setItem('weight_log',JSON.stringify(wl));""" % OLD
    B = page(b, SEED)
    r = B.evaluate("nutriRealTdee()")
    check('gasto real: come 2200 y no cambia de peso → ~2200', r and r['kcal'] == 2200 and r['formula'] == 2490 and r['days'] == 21, r)
    B.click('nav button[data-tab="mas"]'); B.wait_for_timeout(400); B.click('[data-mas="nutri"]'); B.wait_for_timeout(600)
    check('lo sugiere con sus datos', B.locator('#nutri-real').count() == 1 and '2200' in B.inner_text('#nutri-real') and '2490' in B.inner_text('#nutri-real'), B.inner_text('#nutri-real')[:200] if B.locator('#nutri-real').count() else '')
    B.screenshot(path='/tmp/t/nu_real.png')
    B.click('#nutri-real-ok'); B.wait_for_timeout(500)
    check('al aceptarlo la meta parte de ese gasto', B.inner_text('.nutri-sum-num') == '1760' and 'con tus registros' in B.inner_text('.nutri-sum-sub'), B.inner_text('.nutri-sum-num'))
    B.click('#nutri-real-off'); B.wait_for_timeout(500)
    check('se puede volver a la fórmula', B.inner_text('.nutri-sum-num') == '1992')
    check('pocos registros: no sugiere nada', B.evaluate("(()=>{const m=mealLog(); Object.keys(m).slice(0,10).forEach(k=>delete m[k]); S.set('meal_log',m); return nutriRealTdee()})()") is None)
    B.set_viewport_size({'width': 360, 'height': 780}); B.wait_for_timeout(300)
    check('sin desborde a 360 px', B.evaluate("document.documentElement.scrollWidth<=360"))
    check('sin errores', not B.errs, B.errs[:3])
    b.close()
print('nutrición método 2:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
