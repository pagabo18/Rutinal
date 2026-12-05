# Filtros de rutinas por tipo, variante, etapa y músculo:
# - el atleta los ve sobre «Mis rutinas» (desde 4 rutinas); se combinan y respetan los grupos;
# - tipo, variante y etapa se eligen en el editor de la rutina (sugeridos, ya usados u «Otro…»);
# - sin ellos, el tipo sale del objetivo o del deporte y la etapa del periodo;
# - en la Biblioteca del especialista filtran rutinas y grupos con lo que escribió.
import datetime
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
EXP = "exercises:[{id:'e',name:'Sentadilla',sets:[{count:3,reps:'8'}]}]"
EXT = "exercises:[{id:'e',name:'Press banca',sets:[{count:3,reps:'8'}]}]"
SEED = """localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('gym_routines',JSON.stringify([
 {id:'r1',name:'Pierna A',createdAt:1,meta:{tipo:'Fuerza',variante:'A',etapa:'Volumen'},%s},
 {id:'r2',name:'Pierna B',createdAt:1,meta:{tipo:'Fuerza',variante:'B',etapa:'Volumen'},%s},
 {id:'r3',name:'Torso A',createdAt:1,meta:{tipo:'Hipertrofia',variante:'A',etapa:'Definición'},%s},
 {id:'r4',name:'Torso viejo',createdAt:1,meta:{objetivo:'Hipertrofia',periodo:'Fase 1'},%s},
 {id:'r5',name:'Libre',createdAt:1,meta:{},%s}]));
localStorage.setItem('gym_groups',JSON.stringify([{id:'g1',name:'Semana A',items:[{rid:'r1',dows:[1]},{rid:'r3',dows:[3]}]}]));}""" % (EXP, EXP, EXT, EXT, EXP)
G = sb.users['carlos-coach']['id']
RT = lambda n, meta, pkg=None: dict({'name': n, 'meta': meta, 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]}, **({'pkg': pkg, 'dows': [1]} if pkg else {}))
sb.tables['templates'] = [{'id': 't%d' % i, 'owner_id': G, 'kind': 'routine', 'name': n, 'payload': RT(n, m, pk), 'updated_at': '2026-11-0%dT12:00:00Z' % (i + 1), 'created_at': '2026-11-0%dT12:00:00Z' % (i + 1)}
                         for i, (n, m, pk) in enumerate([('Pierna fuerza A', {'tipo': 'Fuerza', 'variante': 'A'}, None), ('Pierna fuerza B', {'tipo': 'Fuerza', 'variante': 'B'}, None),
                                                         ('Torso volumen', {'tipo': 'Hipertrofia', 'etapa': 'Volumen'}, None), ('Sin clasificar', {'objetivo': 'Fuerza'}, None), ('En grupo', {'tipo': 'Hipertrofia'}, 'Bloque 1')])]
sb.tables['templates'].append({'id': 'd1', 'owner_id': G, 'kind': 'diet', 'name': 'Volumen 2800', 'payload': {'meals': {}, 'goal': {'kcal': 2800}}, 'updated_at': '2026-11-09T12:00:00Z', 'created_at': '2026-11-09T12:00:00Z'})
names = lambda pg: pg.evaluate("[...document.querySelectorAll('#gym-content .gym-routine-name')].map(x=>x.textContent)")
fsel = lambda pg, a: pg.evaluate("[...document.querySelectorAll('[%s]')].map(s=>[s.getAttribute('%s'), [...s.options].map(o=>o.value).filter(Boolean)])" % (a, a))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); A = c.new_page(); errs = []
    A.on('pageerror', lambda e: errs.append(str(e))); A.on('dialog', lambda d: d.accept())
    A.route('**/*', sb.handle); A.add_init_script(SEED); A.goto('http://localhost:8765/index.html'); A.wait_for_timeout(600)
    login(A, 'ana', 'secreta1', False); A.evaluate("try{closeSheet()}catch(e){}"); A.click('nav button[data-tab="gym"]'); A.wait_for_timeout(1500)
    f = fsel(A, 'data-gym-f')
    check('filtros con los valores que hay (tipo y etapa también del objetivo y el periodo)', f == [['tipo', ['Fuerza', 'Hipertrofia']], ['variante', ['A', 'B']], ['etapa', ['Definición', 'Fase 1', 'Volumen']], ['musc', ['Pecho', 'Pierna']]], f)
    check('sin filtro se ven todas', len(names(A)) == 5 and A.locator('.gym-fcount').count() == 0)
    A.select_option('[data-gym-f="tipo"]', 'Fuerza'); A.wait_for_timeout(300)
    check('tipo Fuerza: 2 rutinas, cada una donde va', names(A) == ['Pierna A', 'Pierna B'] and A.locator('.gym-grp').count() == 1 and A.locator('.gym-grp-b .gym-routine').count() == 1 and A.inner_text('.gym-fcount').replace('\n', ' ') == '2 de 5 rutinas', names(A))
    A.select_option('[data-gym-f="variante"]', 'B'); A.wait_for_timeout(300)
    check('se combinan: Fuerza + B', names(A) == ['Pierna B'] and A.locator('.gym-grp').count() == 0 and A.locator('.gym-fsel.on').count() == 2, names(A))
    A.screenshot(path='/tmp/t/filt_gym.png')
    A.select_option('[data-gym-f="etapa"]', 'Definición'); A.wait_for_timeout(300)
    check('sin coincidencias lo dice', names(A) == [] and 'Ninguna rutina coincide' in A.inner_text('#gym-content'))
    A.click('[data-gym-f-clear]'); A.wait_for_timeout(300)
    check('quitar filtros', len(names(A)) == 5 and A.locator('.gym-fsel.on').count() == 0)
    A.select_option('[data-gym-f="tipo"]', 'Hipertrofia'); A.wait_for_timeout(300)
    check('el objetivo cuenta como tipo si no hay uno escrito', names(A) == ['Torso A', 'Torso viejo'], names(A))
    A.select_option('[data-gym-f="tipo"]', ''); A.select_option('[data-gym-f="musc"]', 'Pecho'); A.wait_for_timeout(300)
    check('por músculo', names(A) == ['Torso A', 'Torso viejo'], names(A))
    A.select_option('[data-gym-f="musc"]', ''); A.wait_for_timeout(200)
    check('la rutina muestra su clasificación', A.evaluate("[...document.querySelectorAll('.gym-cls')].map(x=>x.textContent)")[:2] == ['Fuerza · A · Volumen', 'Hipertrofia · A · Definición'], A.evaluate("[...document.querySelectorAll('.gym-cls')].map(x=>x.textContent)"))
    # Editor: elegir de la lista y escribir uno propio
    A.evaluate("openGymEditor('r5')"); A.wait_for_timeout(500)
    op = A.evaluate("[...document.getElementById('ge-c-etapa').options].map(o=>o.value)")
    check('opciones: sugeridas y las que ya usa', op[0] == '' and 'Volumen' in op and 'Descarga' in op and op[-1] == '__new' and 'Fase 1' not in op, op)
    A.select_option('#ge-c-tipo', 'Fuerza'); A.select_option('#ge-c-variante', '__new'); A.wait_for_timeout(100)
    check('«Otro…» abre el campo para escribir', A.locator('#ge-c-variante-t').is_visible() and not A.locator('#ge-c-tipo-t').is_visible())
    A.fill('#ge-c-variante-t', '  Casa   con ligas '); A.evaluate("document.getElementById('ge-c-etapa').scrollIntoView({block:'center'})"); A.screenshot(path='/tmp/t/filt_editor.png')
    A.click('#sheet-save'); A.wait_for_timeout(500)
    m = A.evaluate("gymRoutineById('r5').meta")
    check('se guarda en la rutina', m.get('tipo') == 'Fuerza' and m.get('variante') == 'Casa con ligas' and 'etapa' not in m and A.evaluate("!('_cn' in gymRoutineById('r5'))"), m)
    check('la variante nueva ya es opción del filtro y del editor', 'Casa con ligas' in dict(fsel(A, 'data-gym-f'))['variante'] and A.evaluate("gymClsOptions('variante','').includes('Casa con ligas')"))
    A.evaluate("openGymEditor('r5')"); A.wait_for_timeout(400); A.select_option('#ge-c-tipo', ''); A.click('#sheet-save'); A.wait_for_timeout(400)
    check('se puede quitar', 'tipo' not in A.evaluate("gymRoutineById('r5').meta"))
    A.set_viewport_size({'width': 360, 'height': 780}); A.wait_for_timeout(300)
    check('sin desborde a 360 px', A.evaluate("document.documentElement.scrollWidth<=360"))
    check('atleta: sin errores', not errs, errs[:3])
    c.close()
    # ---- Especialista: Biblioteca ----
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); pg = c.new_page(); errs2 = []
    pg.on('pageerror', lambda e: errs2.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')"); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    login(pg, 'carlos-coach', 'secreta2'); pg.wait_for_timeout(800); (pg.click('#sync-later') if pg.locator('#sync-later').count() else None)
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(800)
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1500)
    rows = lambda: pg.evaluate("[...document.querySelectorAll('.tpx.tpr .tpr-b b')].map(x=>x.textContent)")
    f = fsel(pg, 'data-tpl-f')
    check('biblioteca: filtros solo con lo escrito', f == [['tipo', ['Fuerza', 'Hipertrofia']], ['variante', ['A', 'B']], ['etapa', ['Volumen']]], f)
    pg.select_option('[data-tpl-f="tipo"]', 'Fuerza'); pg.wait_for_timeout(500)
    check('biblioteca: tipo Fuerza deja 2 rutinas y esconde lo demás', sorted(rows()) == ['Pierna fuerza A', 'Pierna fuerza B'] and pg.locator('.pkg-card').count() == 0, rows())
    pg.select_option('[data-tpl-f="variante"]', 'B'); pg.wait_for_timeout(500)
    check('biblioteca: se combinan', rows() == ['Pierna fuerza B'], rows())
    pg.screenshot(path='/tmp/t/filt_lib.png')
    pg.click('[data-tpl-f-clear]'); pg.wait_for_timeout(500)
    pg.select_option('[data-tpl-f="tipo"]', 'Hipertrofia'); pg.wait_for_timeout(500)
    check('biblioteca: también filtra los grupos', rows() == ['Torso volumen'] and pg.evaluate("[...document.querySelectorAll('.pkg-card .pkg-h b')].map(x=>x.textContent)") == ['Bloque 1'], rows())
    pg.click('[data-tpl-f-clear]'); pg.wait_for_timeout(500)
    check('biblioteca: al quitar filtros vuelve todo', len(rows()) == 4 and pg.locator('.pkg-card').count() == 1, rows())
    check('biblioteca: la fila muestra tipo y variante', 'Fuerza' in pg.evaluate("[...document.querySelectorAll('.tpx.tpr')].find(r=>r.textContent.includes('Pierna fuerza B')).querySelector('.tpl-tags').textContent"))
    check('especialista: sin errores', not errs2, errs2[:3])
    b.close()
print('filtros de rutinas:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
