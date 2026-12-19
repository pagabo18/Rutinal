# Grupos de rutinas en el Gym del atleta:
# - guardas la semana que tienes como grupo (rutinas con sus días) y la vuelves a poner de un toque;
# - una rutina puede ir en varios grupos; cada día del grupo lleva una sola rutina;
# - desde el editor de la rutina la mandas a un grupo (o a uno nuevo);
# - lo que el especialista asigna junto (payload.pkg) llega como grupo, sin edición.
import datetime
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
EX = "exercises:[{id:'e',name:'Sentadilla',sets:[{count:3,reps:'8'}]}]"
SEED = """localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('gym_routines',JSON.stringify([
 {id:'r1',name:'Día 1 · Pecho',createdAt:1,%s},{id:'r2',name:'Día 2 · Espalda',createdAt:1,%s},{id:'r3',name:'Día 3 · Pierna',createdAt:1,%s},
 {id:'r4',name:'Pierna B',createdAt:1,%s},{id:'r5',name:'Torso B',createdAt:1,%s}]));
localStorage.setItem('gym_schedule',JSON.stringify({1:'r1',3:'r2',5:'r3'}));}""" % (EX, EX, EX, EX, EX)
G = sb.users['carlos-coach']['id']; U = sb.users['ana']['id']
LINK = ({'id': 'Lc', 'spec': G, 'client': U, 'role': 'coach', 'status': 'active', 'code': None, 'accepted_at': '2026-11-01T12:00:00Z', 'created_at': '2026-11-01T12:00:00Z'})
RT = lambda n, d: {'name': n, 'pkg': 'Hipertrofia', 'dows': d, 'exercises': [{'id': 'e1', 'name': 'Press banca', 'sets': [{'count': 3, 'reps': '8'}]}]}
ASG = [{'id': 'p%d' % i, 'specialist_id': G, 'client_id': U, 'role': 'coach', 'kind': 'routine', 'name': n, 'payload': RT(n, d), 'note': None, 'author_name': 'Carlos', 'status': 'active', 'created_at': '2026-11-2%dT12:00:00Z' % i, 'updated_at': '2026-11-2%dT12:00:00Z' % i, 'expires_at': None}
                            for i, (n, d) in enumerate([('Hipertrofia · Torso', [2]), ('Hipertrofia · Pierna', [4])])]
sched = lambda pg: pg.evaluate("gymSchedule()")
grps = lambda pg: pg.evaluate("gymGroupsRaw().map(g=>[g.name, g.items.map(it=>[it.rid, it.dows.slice().sort()])])")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); A = c.new_page(); errs = []; dlg = []
    A.on('pageerror', lambda e: errs.append(str(e))); A.on('dialog', lambda d: (dlg.append(d.message), d.accept()))
    A.route('**/*', sb.handle); A.add_init_script(SEED); A.goto('http://localhost:8765/index.html'); A.wait_for_timeout(600)
    login(A, 'ana', 'secreta1', True); A.evaluate("try{closeSheet()}catch(e){}"); A.click('nav button[data-tab="gym"]'); A.wait_for_timeout(500)
    check('sin grupos: la lista sigue plana', A.locator('.gym-routine').count() == 5 and A.locator('.gym-grp').count() == 0)
    check('botones para agrupar', A.locator('#gym-grp-new').count() == 1 and A.locator('#gym-grp-save').count() == 1 and A.locator('#gym-grp-pick').count() == 0)
    # Guardar la semana de ahora como grupo: llega ya marcada
    A.click('#gym-grp-save'); A.wait_for_timeout(400)
    pre = A.evaluate("grpPickValue().map(v=>[v.id, v.dows])")
    check('el grupo nuevo empieza con la semana actual', pre == [['r1', [1]], ['r2', [3]], ['r3', [5]]], pre)
    A.click('#sheet-save'); A.wait_for_timeout(200)
    check('pide nombre', A.inner_text('#gg-msg') != '' and grps(A) == [])
    A.fill('#gg-name', 'Semana A'); A.screenshot(path='/tmp/t/grp_editor.png'); A.click('#sheet-save'); A.wait_for_timeout(500)
    check('se guarda con rutinas y días', grps(A) == [['Semana A', [['r1', [1]], ['r2', [3]], ['r3', [5]]]]], grps(A))
    check('queda en uso y abierto con sus 3 rutinas', A.locator('.gym-grp.open .gym-grp-on').count() == 1 and A.locator('.gym-grp-b .gym-routine').count() == 3)
    check('las demás en «Sin grupo»', A.locator('.gym-grp-loose').count() == 1 and A.locator('.gym-routine').count() == 5)
    check('la semana dice qué grupo está en uso', 'Semana A' in A.inner_text('.gym-week-gn') and A.locator('#gym-grp-save').count() == 0)
    A.screenshot(path='/tmp/t/grp_gym.png', full_page=True)
    # Otro grupo: una rutina puede repetirse en otro grupo; un día solo lleva una rutina
    A.click('#gym-grp-new'); A.wait_for_timeout(400)
    for rid in ('r2', 'r3'): A.click('[data-grp-r="%s"] .grp-c input' % rid)
    A.click('[data-grp-r="r1"] [data-dow="1"]'); A.click('[data-grp-r="r1"] [data-dow="6"]')
    A.click('[data-grp-r="r4"] .grp-c input'); A.click('[data-grp-r="r4"] [data-dow="2"]')
    A.click('[data-grp-r="r5"] .grp-c input'); A.click('[data-grp-r="r5"] [data-dow="2"]'); A.click('[data-grp-r="r5"] [data-dow="4"]')
    v = A.evaluate("grpPickValue().map(v=>[v.id, v.dows])")
    check('al marcar un día en otra rutina se quita de la anterior', v == [['r1', [6]], ['r4', []], ['r5', [2, 4]]], v)
    A.click('[data-grp-r="r4"] [data-dow="1"]')
    check('contador de rutinas y días', A.inner_text('#grp-count').replace('\n', ' ') == '3 rutinas · 4 días a la semana', A.inner_text('#grp-count'))
    A.fill('#gg-name', 'semana a'); A.click('#sheet-save'); A.wait_for_timeout(200)
    check('no repite nombre', len(grps(A)) == 1 and A.inner_text('#gg-msg') != '')
    A.fill('#gg-name', 'Semana B'); A.click('#sheet-save'); A.wait_for_timeout(500)
    check('segundo grupo guardado sin cambiar la semana', grps(A)[1] == ['Semana B', [['r1', [6]], ['r4', [1]], ['r5', [2, 4]]]] and sched(A) == {'1': 'r1', '3': 'r2', '5': 'r3'}, grps(A))
    # Usar el otro grupo de un toque
    check('el nuevo queda abierto con «Usar esta semana»', A.locator('[data-gym-grp] [data-grp-use]').count() == 1)
    A.click('[data-grp-use]'); A.wait_for_timeout(500)
    check('la semana queda como el grupo B', sched(A) == {'1': 'r4', '2': 'r5', '4': 'r5', '6': 'r1'}, sched(A))
    on = A.evaluate("[...document.querySelectorAll('.gym-grp')].map(g=>[g.querySelector('.gym-grp-t b').textContent, !!g.querySelector('.gym-grp-on')])")
    check('B en uso, A no', on == [['Semana A', False], ['Semana B', True]], on)
    check('las faltas se cuentan desde hoy', A.evaluate("S.get('gym_sched_since','')===keyDate()") and not dlg, dlg)
    wk = A.evaluate("[...document.querySelectorAll('.gym-week .gym-day-v')].map(x=>x.textContent)")
    check('tira de la semana', wk == ['Pierna B', 'Torso B', '—', 'Torso B', '—', 'Día 1', '—'], wk)
    # Cambiar de grupo desde la semana
    A.click('#gym-grp-pick'); A.wait_for_timeout(400)
    check('lista de grupos con el que está en uso marcado', A.locator('.pkg-pick').count() == 2 and A.locator('.pkg-pick.cur').count() == 1)
    A.screenshot(path='/tmp/t/grp_pick.png')
    A.click('.pkg-pick:not(.cur)'); A.wait_for_timeout(500)
    check('vuelve a la semana A', sched(A) == {'1': 'r1', '3': 'r2', '5': 'r3'}, sched(A))
    # Con un grupo propio en uso, cambiar un día en la tira de la semana se guarda en el grupo
    A.click('.gym-day[data-gym-dow="2"]'); A.wait_for_timeout(300); A.click('#gd-chg'); A.wait_for_timeout(300); A.click('[data-pick="r4"]'); A.wait_for_timeout(300); A.click('#gd-plan'); A.wait_for_timeout(400)
    g = dict((n, it) for n, it in grps(A))
    check('el grupo en uso sigue a la semana', ['r4', [2]] in g['Semana A'] and A.locator('.gym-grp-on').count() == 1 and 'Semana A' in A.inner_text('.gym-week-gn'), g['Semana A'])
    A.click('.gym-day[data-gym-dow="2"]'); A.wait_for_timeout(300); A.click('#gd-chg'); A.wait_for_timeout(300); A.click('[data-pick=""]'); A.wait_for_timeout(300); A.click('#gd-plan'); A.wait_for_timeout(400)
    check('quitar el día lo quita del grupo', ['r4', []] in dict((n, it) for n, it in grps(A))['Semana A'] and sched(A) == {'1': 'r1', '3': 'r2', '5': 'r3'}, grps(A))
    A.evaluate("(()=>{const l=gymGroupsRaw(); l[0].items=l[0].items.filter(it=>it.rid!=='r4'); saveGymGroups(l); renderGym();})()"); A.wait_for_timeout(200)
    # Semana cambiada desde fuera: ningún grupo en uso; al usar uno avisa
    A.evaluate("(()=>{const s=gymSchedule(); s['0']='r4'; saveGymSchedule(s); renderGym();})()"); A.wait_for_timeout(300)
    check('semana a mano: ninguno en uso y se puede guardar', A.locator('.gym-grp-on').count() == 0 and A.locator('#gym-grp-save').count() == 1 and A.inner_text('#gym-grp-pick') == 'Usar un grupo')
    A.click('#gym-grp-pick'); A.wait_for_timeout(300); A.click('[data-grp-pick] >> nth=0'); A.wait_for_timeout(500)
    check('avisa antes de cambiar una semana sin guardar', len(dlg) == 1 and sched(A) == {'1': 'r1', '3': 'r2', '5': 'r3'}, dlg)
    # Editar el grupo en uso: la semana lo sigue
    A.click('[data-grp-edit] >> nth=0'); A.wait_for_timeout(400)
    A.click('[data-grp-r="r1"] [data-dow="6"]'); A.click('#sheet-save'); A.wait_for_timeout(500)
    check('editar el grupo en uso mueve la semana', sched(A) == {'1': 'r1', '3': 'r2', '5': 'r3', '6': 'r1'} and A.locator('.gym-grp-on').count() == 1, sched(A))
    # Desde el editor de la rutina: mandarla a un grupo y a uno nuevo
    A.evaluate("openGymEditor('r4')"); A.wait_for_timeout(500)
    check('la rutina muestra su grupo', A.evaluate("document.getElementById('ge-grp').selectedOptions[0].textContent") == 'Semana B')
    A.select_option('#ge-grp', label='Semana A'); A.click('#ge-days .chip[data-d="2"]'); A.click('#sheet-save'); A.wait_for_timeout(500)
    g = dict((n, it) for n, it in grps(A))
    check('cambia de grupo con sus días', ['r4', [2]] in g['Semana A'] and all(x[0] != 'r4' for x in g['Semana B']), g)
    A.evaluate("openGymEditor('r5')"); A.wait_for_timeout(500)
    A.select_option('#ge-grp', '__new'); A.wait_for_timeout(100)
    check('pide el nombre del grupo nuevo', A.locator('#ge-grp-name').is_visible())
    A.fill('#ge-grp-name', 'Descarga'); A.click('#sheet-save'); A.wait_for_timeout(500)
    g = dict((n, it) for n, it in grps(A))
    check('grupo nuevo desde la rutina', g.get('Descarga') == [['r5', []]] and g['Semana B'] == [['r1', [6]]], g)
    # Una rutina nueva se propone para el grupo en uso; una plantilla de varios días queda como grupo
    A.evaluate("openGymEditor(null)"); A.wait_for_timeout(400)
    check('rutina nueva: propone el grupo en uso', A.evaluate("document.getElementById('ge-grp').selectedOptions[0].textContent") == 'Semana A')
    A.evaluate("closeSheet()"); A.wait_for_timeout(200)
    # Borrar una rutina la saca de sus grupos; borrar un grupo no borra rutinas
    A.evaluate("openGymEditor('r5')"); A.wait_for_timeout(400); A.click('#ge-delete'); A.wait_for_timeout(500)
    check('rutina borrada sale del grupo', dict((n, it) for n, it in grps(A))['Descarga'] == [], grps(A))
    A.evaluate("openGymGroupEditor(gymGroupsRaw().find(g=>g.name==='Semana B').id)"); A.wait_for_timeout(400); A.click('#gg-del'); A.wait_for_timeout(500)
    check('borrar grupo deja las rutinas', [n for n, _ in grps(A)] == ['Semana A', 'Descarga'] and A.evaluate("gymRoutines().length") == 4)
    # Lo que asigna el especialista como grupo llega agrupado y sin edición
    sb.links.append(LINK); sb.tables['assignments'] = ASG; A.reload(); A.wait_for_timeout(2500); A.evaluate("try{closeSheet()}catch(e){}"); A.click('nav button[data-tab="gym"]'); A.wait_for_timeout(800)
    pk = A.evaluate("gymGroups().filter(g=>g.ro).map(g=>[g.name, g.by, g.items.map(it=>it.dows)])")
    check('grupo asignado por el especialista', pk == [['Hipertrofia', 'Carlos', [[2], [4]]]], pk)
    A.evaluate("(()=>{const g=gymGroups().find(g=>g.ro); _gymGrpOpen={}; _gymGrpOpen[g.id]=true; renderGym();})()"); A.wait_for_timeout(300)
    box = A.locator('.gym-grp.open')
    check('sin botón de editar, con su semana sin el prefijo', box.locator('[data-grp-edit]').count() == 0 and 'de Carlos' in box.locator('.gym-grp-t small').inner_text() and box.evaluate("e=>[...e.querySelectorAll('.pkg-week span.on b')].map(b=>b.textContent)") == ['Torso', 'Pierna'], box.inner_text()[:200])
    A.screenshot(path='/tmp/t/grp_asg.png', full_page=True)
    # Se respalda con la cuenta
    A.wait_for_timeout(1500)
    check('gym_groups se sincroniza', (U, 'gym_groups', '') in sb.docs, [k for k in sb.docs if k[0] == U][:6])
    # 360 px: sin desborde
    A.set_viewport_size({'width': 360, 'height': 780}); A.wait_for_timeout(300)
    check('sin desborde a 360 px', A.evaluate("document.documentElement.scrollWidth<=360"))
    check('sin errores', not errs, errs[:3])
    b.close()
print('grupos del atleta:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
