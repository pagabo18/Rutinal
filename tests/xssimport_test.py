# S5: un respaldo importado puede traer la copia de una rutina asignada tal como la guardó una versión anterior,
# con el id de un ejercicio hostil. Los tres caminos de importar (archivo abierto con la app, Ajustes → Importar y
# «Deshacer importación») escribían gym_routines sin limpiar y la marca __asgv seguía puesta, así que la limpieza
# en sitio (asgResan) no corría; y el entreno ponía ese id sin escapar en cuatro atributos.
# Se prueban las dos capas por separado:
#   · «entrada»: tras importar por cada camino y recargar, lo guardado queda limpio y el entreno no ejecuta nada.
#   · «guardado»: el id hostil ya está en una rutina propia (no pasa por ninguna limpieza): solo lo para el escape.
# Falla si corre el onerror, si aparece un elemento con data-pwn, si el entreno no se pinta o si hay errores de página.
import os, json, copy, datetime, tempfile
from playwright.sync_api import sync_playwright
exec(open('fake_links.py', encoding='utf-8').read())
T = datetime.date.today(); K = lambda n: (T - datetime.timedelta(days=n)).isoformat()
B = 'x"><img src=x onerror="window.__pwn=(window.__pwn||0)+1" data-pwn=1>'
sb.add('gabo', 'secreta9', True, ['coach'], 'Gabo'); G = sb.users['gabo']['id']
sb.add('lau', 'secreta9', False, [], 'Laura'); U = sb.users['lau']['id']
sb.links.append({'id': 'Lcoach', 'spec': G, 'client': U, 'role': 'coach', 'status': 'active', 'code': None, 'accepted_at': K(40) + 'T12:00:00Z', 'created_at': K(40) + 'T12:00:00Z'})
RT = {'id': 'x', 'name': 'Pierna A', 'dows': [0, 1, 2, 3, 4, 5, 6], 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'tempo': '3-1-1', 'sets': [{'count': 3, 'reps': '8'}]}, {'id': 'e2', 'name': 'Peso muerto', 'sets': [{'count': 3, 'reps': '10'}]}]}
ASG = [{'id': 'a1', 'specialist_id': G, 'client_id': U, 'role': 'coach', 'kind': 'routine', 'name': 'Pierna A', 'payload': RT, 'note': None, 'author_name': 'Gabo', 'status': 'active',
        'created_at': K(2) + 'T12:00:00Z', 'updated_at': K(2) + 'T12:00:00Z', 'expires_at': None}]
MEAS = "({pwn: window.__pwn || 0, marked: document.querySelectorAll('[data-pwn]').length})"
ID0 = "(() => { const r = (JSON.parse(localStorage.getItem('gym_routines') || '[]')).find(x => x.assigned); return r ? String(r.exercises[0].id) : null; })()"
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
def start(b):
    sb.tables.clear(); sb.docs.clear(); sb.tables['assignments'] = copy.deepcopy(ASG); sb.tables['templates'] = []; sb.tables['checkins'] = []
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, locale='es', service_workers='block'); pg = ctx.new_page(); pg.errs = []
    pg.on('pageerror', lambda e: pg.errs.append(str(e)[:140])); pg.on('dialog', lambda d: d.accept()); pg.route('**/*', sb.handle)
    pg.add_init_script("localStorage.setItem('rutinal_lang','es');")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg, 'lau', 'secreta9'); pg.wait_for_timeout(900)
    try:
        if pg.locator('#sync-later').count(): pg.click('#sync-later', timeout=1500)
    except Exception: pass
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.evaluate("try{asgRefresh(true)}catch(e){}"); pg.wait_for_timeout(1500)
    return ctx, pg
def backup(pg, dirty):
    exp = json.loads(pg.evaluate("JSON.stringify(buildFullExport())"))
    for r in exp.get('gym_routines') or []:
        if dirty and r.get('assigned') and r.get('exercises'): r['exercises'][0]['id'] = B
    return exp
def workout(pg, rid=None):
    """Abre el entreno y toca lo que pinta el id: tempo, unidad y escalas. Devuelve la medición."""
    hits = []
    def m():
        try: r = pg.evaluate(MEAS)
        except Exception: r = {'pwn': -1, 'marked': -1}
        hits.append((r['pwn'], r['marked']))
    def ev(js, wait=800):
        try: pg.evaluate(js)
        except Exception: pass
        pg.wait_for_timeout(wait)
    m(); ev("try{closeSheet()}catch(e){}", 300); ev("(() => { const b = document.querySelector('nav button[data-tab=\"gym\"]'); if (b) b.click(); })()", 1000); m()
    ev("(() => { const r = (JSON.parse(localStorage.getItem('gym_routines') || '[]')).find(x => %s); if (r) openGymWorkout(r.id); })()" % ("x.id === %s" % json.dumps(rid) if rid else 'x.assigned'), 1600); m()
    painted = pg.evaluate("document.querySelectorAll('[data-gym-tempo], [data-gym-exunit]').length")
    ev("(() => { const b = document.querySelector('[data-gym-tempo]'); if (b) b.click(); })()"); m()
    ed = pg.evaluate("document.querySelectorAll('[data-gym-tempo-in]').length")
    ev("(() => { const b = document.querySelector('[data-gym-tempo-ok]'); if (b) b.click(); })()"); m()
    ev("(() => { const b = document.querySelector('[data-gym-exunit][data-u=\"lb\"]'); if (b) b.click(); })()"); m()
    ev("(() => { const b = document.querySelector('.gym-sc'); if (b) b.click(); })()"); m()
    return {'pwn': max(h[0] for h in hits), 'marked': max(h[1] for h in hits), 'painted': painted, 'tempo_ed': ed}
def clean(i): return i is not None and not any(c in i for c in '<>"\'= ')   # sin nada con qué salirse de un atributo
def verdict(tag, pg, w, stored=True):
    i = pg.evaluate(ID0) if stored else None
    check(tag + ': al abrir el entreno no se ejecuta nada ni se crea ningún elemento', w['pwn'] == 0 and w['marked'] == 0, w)
    check(tag + ': el entreno sí se pintó (tempo, unidad) y el tempo se pudo abrir', w['painted'] > 0 and w['tempo_ed'] > 0, w)
    if stored: check(tag + ': lo guardado quedó limpio', clean(i), repr(i)[:70])
    check(tag + ': sin errores de página', not pg.errs, pg.errs[:2])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
    # ---- I1: archivo de respaldo abierto con la app (window.onImportFile) ----
    ctx, pg = start(b); exp = backup(pg, True)
    try:
        with pg.expect_navigation(timeout=8000): pg.evaluate("t => { setTimeout(() => window.onImportFile(t), 50); }", json.dumps(exp))
    except Exception as e: print('   no vi la recarga:', str(e)[:80])
    pg.wait_for_timeout(2500); verdict('I1 archivo abierto con la app', pg, workout(pg)); ctx.close()
    # ---- I2: Ajustes → Importar (#file-import) ----
    ctx, pg = start(b); exp = backup(pg, True)
    f = os.path.join(tempfile.gettempdir(), 'rutinal_respaldo_sucio.json'); open(f, 'w', encoding='utf-8').write(json.dumps(exp))
    try:
        with pg.expect_navigation(timeout=8000): pg.set_input_files('#file-import', f)
    except Exception as e: print('   no vi la recarga:', str(e)[:80])
    pg.wait_for_timeout(2500); verdict('I2 Ajustes → Importar', pg, workout(pg)); ctx.close()
    # ---- I3: «Deshacer importación»: lo que se restaura es el estado anterior, que puede venir sucio ----
    ctx, pg = start(b); exp = backup(pg, True)
    pg.evaluate("d => S.set('__lastPreImportBackup', { at: new Date().toISOString(), data: d })", {k: v for k, v in exp.items() if not k.startswith('__')})
    try:
        with pg.expect_navigation(timeout=8000): pg.evaluate("setTimeout(() => document.getElementById('btn-undo-import').click(), 50)")
    except Exception as e: print('   no vi la recarga:', str(e)[:80])
    pg.wait_for_timeout(2500); verdict('I3 Deshacer importación', pg, workout(pg)); ctx.close()
    # ---- G: el id hostil ya guardado en una rutina propia (no pasa por la entrada): segunda capa ----
    ctx, pg = start(b)
    pg.evaluate("id => S.set('gym_routines', (S.get('gym_routines', []) || []).concat([{ id: 'own1', name: 'Propia', exercises: [{ id: id, name: 'Remo', tempo: '2-0-2', sets: [{ count: 3, reps: '8' }] }] }]))", B)
    verdict('G id hostil ya guardado', pg, workout(pg, 'own1'), stored=False); ctx.close()
    # ---- Control: un respaldo sin tocar se importa y el entreno funciona igual ----
    ctx, pg = start(b); exp = backup(pg, False)
    try:
        with pg.expect_navigation(timeout=8000): pg.evaluate("t => { setTimeout(() => window.onImportFile(t), 50); }", json.dumps(exp))
    except Exception as e: print('   no vi la recarga:', str(e)[:80])
    pg.wait_for_timeout(2500); w = workout(pg)
    check('CTRL respaldo limpio: el entreno se pinta y el id del ejercicio no cambia', w['painted'] > 0 and w['tempo_ed'] > 0 and pg.evaluate(ID0) == 'e1' and not pg.errs, [w, pg.evaluate(ID0), pg.errs[:2]])
    ctx.close(); b.close()
print('respaldo importado:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
