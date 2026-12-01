# Entreno compacto: un solo «+ más» por serie, dolor solo en la primera serie (o si ya hubo dolor),
# comentario del ejercicio plegado, imagen más chica y fichas sin deformarse.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
SEED="""localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('gym_routines',JSON.stringify([{id:'r1',name:'Torso',createdAt:1,exercises:[
 {id:'x1',name:'Press banca',dbId:'Barbell_Bench_Press_-_Medium_Grip',rest:'90 s',sets:[{count:3,reps:'8'}]},
 {id:'x2',name:'Remo',rest:'90 s',sets:[{count:3,reps:'10'}]}]}]));}"""
ok=[]
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ')+name, extra)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_context(viewport={'width':390,'height':844},locale='es').new_page(); pg.errs=[]; pg.on('pageerror',lambda e:pg.errs.append(str(e))); pg.on('dialog',lambda d:d.accept())
    pg.route('**/*',sb.handle); pg.add_init_script(SEED); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg,'ana','secreta1',False); pg.wait_for_timeout(700); pg.evaluate("try{closeSheet()}catch(e){}")
    pg.evaluate("openGymWorkout('r1')"); pg.wait_for_timeout(900)
    t=pg.inner_text('.gym-set[data-ex="x1"][data-i="0"] .gym-set-target')
    check('cada serie dice solo «+ más»', '+ más' in t and 'técnica' not in t and 'nota' not in t, t)
    hs=pg.evaluate("[...document.querySelectorAll('.gym-chips > *')].map(c=>Math.round(c.getBoundingClientRect().height))")
    check('las fichas del ejercicio quedan de una línea', hs and max(hs)<30, hs)
    check('imagen más chica', pg.evaluate("Math.round(document.querySelector('.gym-ex-hero img').getBoundingClientRect().height)")<=150)
    check('comentario del ejercicio plegado', pg.locator('[data-ex-note="x1"]').count()==0 and pg.locator('[data-ex-note-open="x1"]').count()==1)
    check('sin la explicación repetida', pg.locator('.gym-set-hint').count()==0)
    pg.click('[data-ex-note-open="x1"]'); pg.wait_for_timeout(200)
    check('se abre al tocarlo', pg.locator('[data-ex-note="x1"]').is_visible())
    pg.fill('[data-ex-note="x1"]','Codo raro'); pg.wait_for_timeout(300)
    pg.evaluate("closeSheet(); openGymWorkout('r1')"); pg.wait_for_timeout(700)
    check('con texto se ve abierto al volver', pg.locator('[data-ex-note="x1"]').count()==1 and pg.input_value('[data-ex-note="x1"]')=='Codo raro')
    # dolor
    pg.click('.gym-set[data-ex="x1"][data-i="0"] .gym-check'); pg.wait_for_timeout(400)
    check('primera serie: pregunta el dolor', pg.locator('.set-pain').count()==1)
    pg.click('[data-set-pain-x]'); pg.wait_for_timeout(300)
    pg.click('.gym-set[data-ex="x1"][data-i="1"] .gym-check'); pg.wait_for_timeout(400)
    check('segunda serie sin dolor previo: no pregunta', pg.locator('.set-pain').count()==0)
    # otro ejercicio: su primera serie sí pregunta; si marca dolor, la siguiente también
    pg.evaluate("closeSheet(); openGymWorkout('r1', keyDate(), 'x2')"); pg.wait_for_timeout(600)
    pg.click('.gym-set[data-ex="x2"][data-i="0"] .gym-check'); pg.wait_for_timeout(400)
    check('primera serie de otro ejercicio: pregunta', pg.locator('.set-pain').count()==1)
    pg.click('.set-pain [data-set-pain="x2:0:4"], .set-pain button:has-text("4")'); pg.wait_for_timeout(400)
    pg.click('.gym-set[data-ex="x2"][data-i="1"] .gym-check'); pg.wait_for_timeout(400)
    check('si hubo dolor, sigue preguntando', pg.locator('.set-pain').count()==1, pg.evaluate("JSON.stringify((gymLogs()[keyDate()].ex.x2||[]).map(s=>s.pain))"))
    pg.click('[data-set-pain-x]') if pg.locator('[data-set-pain-x]').count() else None; pg.wait_for_timeout(200)
    pg.click('.gym-set[data-ex="x2"][data-i="2"] .gym-set-target'); pg.wait_for_timeout(300)
    check('tocar el número abre técnica, nota y dolor', pg.locator('.set-pain').count()==1 and pg.locator('[data-set-note="x2:2"]').count()==1)
    check('sin errores', not pg.errs, pg.errs)
    b.close()
print('RESULTADO', 'PASA' if all(ok) else 'FALLA')
