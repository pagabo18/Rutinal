# Catálogo de plantillas de rutina clasificado: hipertrofia, fuerza, definición, acondicionamiento, resistencia,
# potencia, descarga, movilidad, glúteo, casa y calistenia, exprés, principiantes, salud y deportes.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
src = open('wo_test.py').read(); lang = 'es'
exec(src[src.index('SEED3='):src.index('body=lambda')])
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale=lang); pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script(SEED3); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    login(pg, 'ana', 'secreta1', False); pg.wait_for_timeout(600)
    pg.evaluate("loadGymDb()"); pg.wait_for_timeout(1500)
    bad = pg.evaluate("Object.entries(RX_EX).flatMap(([k,l])=>l.filter(o=>o[1]&&!gymDbById(o[1])).map(o=>k+':'+o[1]))")
    check('cada ejercicio del catálogo existe en la base (tiene GIF)', not bad, bad)
    n = pg.evaluate("RX_SPLITS.length")
    check('muchas más plantillas', n >= 30, n)
    check('todas tienen clasificación válida', pg.evaluate("RX_SPLITS.every(s=>s.cats.length&&s.cats.every(c=>RX_CATS.some(x=>x[0]===c)))"))
    pg.evaluate("openRoutinePlans({})"); pg.wait_for_timeout(500)
    cats = pg.evaluate("[...document.querySelectorAll('[data-rp-g=\"cat\"] button')].map(b=>b.textContent.replace(/\\s*\\d+$/,'').trim())")
    check('clasificaciones como filtros', all(x in cats for x in ['Hipertrofia', 'Fuerza', 'Definición', 'Acondicionamiento', 'Descarga', 'Movilidad', 'Potencia', 'Resistencia', 'Deportes']), cats)
    pg.screenshot(path='/tmp/t/rxcat_1.png')
    pg.click('[data-rp-g="cat"] [data-v="deload"]'); pg.wait_for_timeout(300)
    names = pg.evaluate("[...document.querySelectorAll('[data-rp] b')].map(b=>b.textContent)")
    check('filtro Descarga', len(names) >= 3 and all('escarga' in x for x in names), names)
    pg.screenshot(path='/tmp/t/rxcat_2.png')
    pg.click('[data-rp]'); pg.wait_for_timeout(600)
    dl = pg.evaluate("[...document.querySelectorAll('.rx-ex-d')].map(x=>x.textContent)")
    check('descarga: pocas series y RIR 4', dl and all(('RIR 4' in x) for x in dl[:3]) and all(int(x.split('×')[0]) <= 2 for x in dl), dl[:4])
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
    # acondicionamiento → circuito por tiempo y se guarda en Mis rutinas
    pg.evaluate("_rpF.cat='cond'; openRoutinePlans({})"); pg.wait_for_timeout(400)
    pg.click('[data-rp]:has-text("metabólico")'); pg.wait_for_timeout(600)
    cd = pg.evaluate("[...document.querySelectorAll('.rx-ex-d')].map(x=>x.textContent)")
    check('acondicionamiento por tiempo (40 s)', any('40 s' in x for x in cd), cd[:4])
    before = pg.evaluate("gymRoutines().length")
    pg.click('#sheet-save'); pg.wait_for_timeout(600)
    rs = pg.evaluate("gymRoutines().slice(%d)" % before)
    check('se guardan 3 rutinas en circuito con sus indicaciones', len(rs) == 3 and all(all(e.get('circuit') == 1 for e in r['exercises']) for r in rs) and 'Circuito' in rs[0]['meta']['notas'], [r['name'] for r in rs])
    gr = pg.evaluate("gymGroups().map(g=>[g.items.length, g.items.every(it=>it.dows.length===1)])")
    check('la plantilla de varios días queda como grupo con sus días', gr and gr[-1] == [3, True], gr)
    check('con GIF en sus ejercicios', all(all(e.get('dbId') or e['name'] == 'Burpees' for e in r['exercises']) for r in rs))
    # Deportes desde el catálogo
    pg.evaluate("_rpF.cat='deporte'; openRoutinePlans({})"); pg.wait_for_timeout(400)
    check('Deportes dentro del catálogo', pg.locator('#rp-sport').count() == 1)
    pg.evaluate("closeSheet()")
    # Potencia y movilidad generan bien
    pw = pg.evaluate("rxBuildPlan({goal:'power',level:'int',equip:'gym',mins:60,focus:'',care:[],days:['powerA'],dows:[1]})[0].items.map(i=>i.opt[0]+' '+i.dose.sets+'x'+i.dose.reps)")
    check('potencia: saltos y cargadas primero', 'Salto' in pw[0] and ('clean' in pw[1].lower() or 'press' in pw[1].lower()), pw)
    mb = pg.evaluate("rxToRoutines(rxBuildPlan({goal:'mob',level:'int',equip:'home',mins:30,focus:'',care:[],days:['mobA'],dows:[2]}),{goal:'mob',equip:'home'},'Movilidad')[0]")
    check('movilidad sin calentamiento extra', len(mb.get('warmup', [])) == 0 and len(mb['exercises']) >= 4, [e['name'] for e in mb['exercises']])
    check('sin errores', not errs, errs[:3])
    b.close()
print('catálogo:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
