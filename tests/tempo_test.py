# Tempo en todos los ejercicios durante el entrenamiento: se toca, se escribe y queda en la rutina.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok=[]
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ')+name, extra)
SEED="""localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('gym_routines',JSON.stringify([
 {id:'r1',name:'Pecho',tempo:'',createdAt:1,exercises:[{id:'x1',name:'Press banca',sets:[{count:3,reps:'8'}]},{id:'x2',name:'Aperturas',tempo:'2-0-2',sets:[{count:3,reps:'12'}]}]},
 {id:'r2',name:'Pierna',tempo:'3-1-1',createdAt:2,exercises:[{id:'y1',name:'Sentadilla',sets:[{count:3,reps:'8'}]}]},
 {id:'r3',name:'Correr',meta:{sport:'running'},createdAt:3,exercises:[{id:'z1',name:'Intervalos',sets:[{count:4,reps:'400 m'}]}]}]));}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_context(viewport={'width':400,'height':860},locale='es').new_page(); pg.errs=[]; pg.on('pageerror',lambda e:pg.errs.append(str(e))); pg.on('dialog',lambda d:d.accept())
    pg.route('**/*',sb.handle); pg.add_init_script(SEED); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(800)
    login(pg,'ana','secreta1',False); pg.wait_for_timeout(800); pg.evaluate("try{closeSheet()}catch(e){}")
    chip=lambda ex: pg.evaluate("e=>{const c=document.querySelector('[data-ex-card=\"'+e+'\"] [data-gym-tempo]'); return c?c.innerText.replace(/\\s+/g,' ').trim():null}", ex)
    pg.evaluate("openGymWorkout('r1')"); pg.wait_for_timeout(700)
    check('un ejercicio sin tempo tiene «Tempo +» para ponerlo', chip('x1')=='Tempo +', chip('x1'))
    pg.click('[data-ex-card="x1"] [data-gym-tempo]'); pg.wait_for_timeout(300)
    check('al tocarlo se abre para escribir', pg.locator('[data-gym-tempo-in="x1"]').is_visible() and 'Segundos al bajar' in pg.inner_text('[data-ex-card="x1"]'))
    pg.screenshot(path='/tmp/g/tempo_edit.png')
    pg.fill('[data-gym-tempo-in="x1"]','3 1 2'); pg.click('[data-gym-tempo-ok="x1"]'); pg.wait_for_timeout(400)
    check('se guarda normalizado y se ve', chip('x1')=='Tempo 3-1-2' and pg.evaluate("gymRoutines().find(r=>r.id==='r1').exercises[0].tempo")=='3-1-2', chip('x1'))
    pg.screenshot(path='/tmp/g/tempo_done.png')
    # el otro ejercicio con tempo: se cambia con Enter
    pg.evaluate("document.querySelector('[data-ex-card=\"x2\"]') || document.querySelector('[data-gym-open=\"x2\"], [data-ex-open=\"x2\"]')")
    pg.evaluate("closeSheet(); openGymWorkout('r1', keyDate(), 'x2')"); pg.wait_for_timeout(600)
    check('el que ya tenía tempo lo muestra', chip('x2')=='Tempo 2-0-2', chip('x2'))
    pg.click('[data-ex-card="x2"] [data-gym-tempo]'); pg.wait_for_timeout(200); pg.fill('[data-gym-tempo-in="x2"]','4/0/1/0'); pg.press('[data-gym-tempo-in="x2"]','Enter'); pg.wait_for_timeout(400)
    check('se cambia con Enter', chip('x2')=='Tempo 4-0-1-0', chip('x2'))
    # vacío lo quita
    pg.click('[data-ex-card="x2"] [data-gym-tempo]'); pg.wait_for_timeout(200); pg.fill('[data-gym-tempo-in="x2"]',''); pg.click('[data-gym-tempo-ok="x2"]'); pg.wait_for_timeout(300)
    check('vacío lo quita', chip('x2')=='Tempo +' and pg.evaluate("gymRoutines().find(r=>r.id==='r1').exercises[1].tempo")=='')
    # queda para la próxima vez
    pg.evaluate("closeSheet(); openGymWorkout('r1')"); pg.wait_for_timeout(600)
    check('al volver a abrir sigue ahí', chip('x1')=='Tempo 3-1-2', chip('x1'))
    # tempo de la rutina: se ve como el del ejercicio y se puede cambiar solo para ese
    pg.evaluate("closeSheet(); openGymWorkout('r2')"); pg.wait_for_timeout(600)
    check('sin tempo propio usa el de la rutina', chip('y1')=='Tempo 3-1-1', chip('y1'))
    pg.click('[data-ex-card="y1"] [data-gym-tempo]'); pg.wait_for_timeout(200)
    check('al editarlo propone el de la rutina', pg.get_attribute('[data-gym-tempo-in="y1"]','placeholder')=='3-1-1')
    pg.fill('[data-gym-tempo-in="y1"]','2-1-2'); pg.click('[data-gym-tempo-ok="y1"]'); pg.wait_for_timeout(300)
    check('cambia solo ese ejercicio', chip('y1')=='Tempo 2-1-2' and pg.evaluate("gymRoutines().find(r=>r.id==='r2').tempo")=='3-1-1')
    # deportes: sin tempo
    pg.evaluate("closeSheet(); openGymWorkout('r3')"); pg.wait_for_timeout(600)
    check('en deportes (correr) no aparece', pg.locator('[data-gym-tempo]').count()==0)
    check('sin errores', not pg.errs, pg.errs)
    b.close()
print('RESULTADO', 'PASA' if all(ok) else 'FALLA')
