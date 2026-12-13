# Asignarte a ti mismo un entreno como especialista: al guardar una plantilla nueva («Asignármela»),
# con el botón «Para mí» de cada plantilla y con «Tú» en la lista de Asignar.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
SEED="""localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('gym_routines',JSON.stringify([{id:'rc1',name:'Pierna A',createdAt:Date.now(),exercises:[{id:'x1',name:'Sentadilla',sets:[{count:3,reps:'8'}]}]}]));}"""
ok=[]
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ')+name, extra)
mine=lambda: [r for r in sb.tables.get('assignments',[]) if r['client_id']==r['specialist_id'] and r['status']=='active']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    c=b.new_context(viewport={'width':400,'height':860},locale='es'); I=c.new_page(); I.errs=[]; I.on('pageerror',lambda e:I.errs.append(str(e)))
    I.on('dialog',lambda d:d.accept()); I.route('**/*',sb.handle); I.add_init_script(SEED); I.goto('http://localhost:8765/index.html'); I.wait_for_timeout(600)
    I.fill('#auth-user','carlos-coach'); I.fill('#auth-pass','secreta2'); I.click('#auth-submit'); I.wait_for_timeout(1200)
    I.click('[data-who="spec"]'); I.wait_for_timeout(700)
    I.click('nav button[data-tab="sp-templates"]'); I.wait_for_timeout(700)
    # 1) plantilla nueva desde una rutina de su Gym → «Asignármela»
    I.click('#tab-sp-templates [data-tp-new="routine"]'); I.wait_for_timeout(300); I.click('#sheet-save'); I.wait_for_timeout(900)
    check('al guardar ofrece asignártela', I.locator('#ts-me').is_visible() and 'Plantilla guardada' in I.inner_text('#sheet-title'))
    I.screenshot(path='/tmp/g/self_saved.png')
    I.click('#ts-me'); I.wait_for_timeout(1500)
    m=mine()
    check('queda asignada a ti, sin avisos en el chat', len(m)==1 and m[0]['kind']=='routine' and m[0]['name']=='Pierna A' and not sb.tables.get('notes'), m)
    check('se cierra y avisa', not I.evaluate("document.getElementById('sheet').classList.contains('show')") and 'modo Atleta' in I.evaluate("(document.getElementById('toast')||{}).textContent||''"))
    check('ya te aparece como rutina de atleta', any(r.get('assigned') for r in I.evaluate("gymRoutines()")), I.evaluate("gymRoutines().map(r=>[r.name,!!r.assigned])"))
    # 2) «Para mí» desde la lista
    I.wait_for_timeout(800); I.screenshot(path='/tmp/g/self_tab.png')
    n=len(mine()); I.click('#tab-sp-templates [data-tp-me]'); I.wait_for_timeout(1500)
    check('«Para mí» sobre una que ya tienes no la duplica y lo dice', len(mine())==n and 'Ya la tenías' in I.evaluate("(document.getElementById('toast')||{}).textContent||''"), [len(mine()), I.evaluate("(document.getElementById('toast')||{}).textContent||''")])
    print('   botón:', I.evaluate("[...document.querySelectorAll('#tab-sp-templates [data-tp-me]')].map(b=>b.textContent+(b.disabled?' (off)':''))"))
    # 3) «Listo» no asigna
    n=len(mine()); I.click('#tab-sp-templates [data-tp-new="note"]'); I.wait_for_timeout(300); I.fill('#te-name','Metas'); I.fill('#te-text','Camina 30 min'); I.click('#sheet-save'); I.wait_for_timeout(900)
    I.click('#ts-done'); I.wait_for_timeout(700)
    check('«Listo» guarda sin asignarte', len(mine())==n and any(t['name']=='Metas' for t in sb.tables.get('templates',[])))
    # 4) en Asignar, tú sales como «Tú»
    I.click('#tab-sp-templates [data-tp-assign]'); I.wait_for_timeout(800)
    check('en Asignar apareces como «Tú»', I.evaluate("[...document.querySelectorAll('[data-as-c]')].map(x=>x.parentElement.innerText.trim())")[:1]==['Tú'], I.evaluate("[...document.querySelectorAll('[data-as-c]')].map(x=>x.parentElement.innerText.trim())"))
    I.evaluate("closeSheet()")
    # 5) desde la ficha de un atleta no se ofrece (va directo a él)
    check('sin errores', not I.errs, I.errs)
    b.close()
print('RESULTADO', 'PASA' if all(ok) else 'FALLA')
