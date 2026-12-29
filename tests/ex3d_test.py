# Ejercicios en 3D (ex3d.js + lib/ex3d/player.js + ex3d_map.js):
# - la ficha de un ejercicio con animación ofrece «Ver en 3D»; la de uno sin animación, no;
# - el visor carga el reproductor solo al abrirse y dibuja el ejercicio (se cuentan los píxeles pintados);
# - cuerpo de hombre o mujer, velocidad, pausa, un músculo, error común contra forma correcta;
# - al cerrar o cambiar de hoja se suelta el reproductor; sin red avisa y deja reintentar;
# - las equivalencias apuntan a ejercicios que existen en los dos catálogos y todo tiene traducción.
# Los movimientos reales se sirven desde una copia local del repo de origen (variable TTF_DIR, por
# defecto /home/claude/cihataykas/talktofit-3d-exercises). Si no está, la prueba se salta: no hay red.
import os, sys, json, re
from playwright.sync_api import sync_playwright
TTF = os.environ.get('TTF_DIR', '/home/claude/cihataykas/talktofit-3d-exercises')
if not os.path.isfile(os.path.join(TTF, 'data', 'catalog.json')):
    print('SALTADA: falta la copia local de talktofit-3d-exercises (TTF_DIR)'); sys.exit(0)
exec(open('fake_links.py').read())
src = open('wo_test.py').read(); lang = 'es'
exec(src[src.index('SEED3='):src.index('body=lambda')])
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
asked = []; net = {'on': True, 'hold': None}
def data(route):
    path = route.request.url.split('/data/', 1)[1].split('?')[0]; asked.append(path)
    if net['hold'] is not None and path.startswith('clips/'): net['hold'].append(route); return  # se queda esperando, como con mala señal
    f = os.path.realpath(os.path.join(TTF, 'data', path))
    if not net['on'] or not f.startswith(os.path.realpath(TTF) + os.sep) or not os.path.isfile(f): return route.fulfill(status=404, headers={'access-control-allow-origin': '*'}, body='')
    ct = 'application/json' if f.endswith('.json') else 'image/jpeg' if f.endswith('.jpg') else 'application/octet-stream'
    route.fulfill(status=200, headers={'access-control-allow-origin': '*', 'content-type': ct}, body=open(f, 'rb').read())
# Lo que se ve en el visor: cuántos píxeles difieren del fondo, su color medio y una huella de la imagen
import io, hashlib
from PIL import Image
def shot(pg):
    pg.evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
    im = Image.open(io.BytesIO(pg.locator('#ex3d-stage').screenshot())).convert('RGB').resize((200, 200)); px = list(im.getdata()); bg = px[0]
    fg = [q for q in px if abs(q[0] - bg[0]) + abs(q[1] - bg[1]) + abs(q[2] - bg[2]) > 36]; n = len(fg) or 1
    return {'n': len(fg), 'r': sum(q[0] for q in fg) / n, 'g': sum(q[1] for q in fg) / n, 'b': sum(q[2] for q in fg) / n, 'h': hashlib.md5(im.tobytes()).hexdigest()[:10]}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    c = b.new_context(viewport={'width': 400, 'height': 860}, locale=lang, device_scale_factor=2, service_workers='block'); pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('**/*', sb.handle); pg.route(re.compile(r'https://raw\.githubusercontent\.com/pagabo18/talktofit-3d-exercises/.*'), data)
    pg.add_init_script(SEED3); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    login(pg, 'ana', 'secreta1', False)

    # --- Equivalencias ---
    cat = {x['id']: x for x in json.load(open(os.path.join(TTF, 'data', 'catalog.json'), encoding='utf-8'))}
    pg.evaluate("loadGymDb()"); pg.wait_for_timeout(1200)
    m = pg.evaluate("(()=>{const M=window.EX3D_MAP, ids=new Set(GYM_DB.map(e=>e.i)); return {n:Object.keys(M.map).length, ex:Object.keys(M.ex).length, noDb:Object.keys(M.map).filter(k=>!ids.has(k)), noEx:Object.values(M.map).filter(v=>!M.ex[v]), base:M.base, map:M.map, exd:M.ex, M:M.M, L:M.L}})()")
    check('las equivalencias apuntan a ejercicios que existen en Rutinal', m['n'] >= 300 and m['noDb'] == [] and m['noEx'] == [], (m['n'], m['ex']))
    miss = [v for v in m['exd'] if v not in cat or not os.path.isfile(os.path.join(TTF, 'data', 'clips', v + '-male.bin')) or not os.path.isfile(os.path.join(TTF, 'data', 'clips', v + '-female.bin'))]
    check('y a movimientos que existen para los dos cuerpos', miss == [] and len(m['exd']) >= 280, miss[:3])
    same = all(len(m['exd'][k][1]) == len(cat[k]['muscles']) and [x[0] for x in m['exd'][k][2]] == [x['id'] for x in cat[k]['mistakes']] and [x[1] for x in m['exd'][k][2]] == [x['region'] for x in cat[k]['mistakes']] for k in m['exd'])
    check('con sus músculos y errores en el mismo orden que el catálogo', same)
    check('los datos se piden a un commit fijo de la copia propia', re.fullmatch(r'https://raw\.githubusercontent\.com/pagabo18/talktofit-3d-exercises/[0-9a-f]{40}/data', m['base']) is not None, m['base'])
    check('sentadilla, press de banca, peso muerto, dominadas y curl tienen 3D', all(pg.evaluate("id=>!!ex3dFor(id)", i) for i in ['Barbell_Squat', 'Barbell_Bench_Press_-_Medium_Grip', 'Barbell_Deadlift', 'Pullups', 'Dumbbell_Bicep_Curl', 'Leg_Press', 'Wide-Grip_Lat_Pulldown', 'Triceps_Pushdown']))
    check('un ejercicio sin equivalente no ofrece 3D', pg.evaluate("ex3dFor('Atlas_Stones')") is None and pg.evaluate("ex3dButton('Atlas_Stones')") == '' and pg.evaluate("ex3dFor(null)") is None)

    # --- Ficha → Ver en 3D ---
    pg.evaluate("()=>{const all=gymRoutines(); all[0].exercises[0].dbId='Barbell_Bench_Press_-_Medium_Grip'; all[0].exercises[1].dbId='Atlas_Stones'; saveGymRoutines(all)}")
    ids = pg.evaluate("gymRoutines()[0].exercises.slice(0,2).map(e=>e.id)")
    check('el reproductor no se carga hasta que se usa', pg.evaluate("typeof window.Ex3D") == 'undefined' and asked == [])
    pg.evaluate("openGymExerciseInfo('rc1','%s')" % ids[1]); pg.wait_for_timeout(700)
    check('la ficha de un ejercicio sin animación no trae el botón', pg.locator('#gym-3d').count() == 0)
    pg.evaluate("openGymExerciseInfo('rc1','%s')" % ids[0]); pg.wait_for_timeout(700)
    name = pg.inner_text('#sheet-title')
    check('la ficha de un ejercicio con animación ofrece «Ver en 3D»', pg.locator('#gym-3d').count() == 1 and 'Ver en 3D' in pg.inner_text('#gym-3d'))
    pg.click('#gym-3d'); pg.wait_for_function("document.getElementById('ex3d-stage') && document.getElementById('ex3d-stage').classList.contains('ready')", timeout=30000); pg.wait_for_timeout(400)
    a = shot(pg)
    check('el visor abre con el nombre del ejercicio y dibuja el cuerpo', pg.inner_text('#sheet-title') == name and a and a['n'] > 1500, a)
    check('pidió el movimiento, el cuerpo, la piel y el equipo de ese ejercicio', 'clips/barbell-bench-press-male.bin' in asked and any(x.startswith('rigs/') and x.endswith('.bin') for x in asked) and 'skins/male.jpg' in asked and any(x.startswith('equipment/') for x in asked), asked[:8])
    body = pg.inner_text('#sheet-body')
    check('muestra músculos, errores comunes, velocidad y el crédito', all(x in body for x in ['Músculos', 'Todos', 'Pecho', 'Errores comunes', 'Los codos se abren', '0.5×', 'Hombre', 'Mujer', 'TalktoFit 3D Exercises', 'gym3d', 'MIT']), body[:160].replace('\n', ' | '))
    pg.screenshot(path='/tmp/g/ex3d_1.png')
    f0 = pg.evaluate("_ex3d.player.frame"); pg.wait_for_timeout(500); f1 = pg.evaluate("_ex3d.player.frame")
    check('la animación avanza', f1 != f0 and pg.evaluate("_ex3d.player.playing") is True, (f0, f1))
    pg.click('#ex3d-pp'); pg.wait_for_timeout(150); f0 = pg.evaluate("_ex3d.player.frame"); pg.wait_for_timeout(400)
    check('pausa la detiene y vuelve a correr al tocar de nuevo', pg.evaluate("_ex3d.player.frame") == f0 and pg.evaluate("_ex3d.player.playing") is False and pg.get_attribute('#ex3d-pp', 'aria-label') == 'Reproducir')
    pg.click('#ex3d-pp'); pg.wait_for_timeout(300)
    pg.click('[data-ex3d="speed"] button[data-v="0.5"]'); pg.wait_for_timeout(100)
    check('la velocidad cambia', pg.evaluate("_ex3d.player.speed") == 0.5 and pg.evaluate("document.querySelector('[data-ex3d=\"speed\"] .on').dataset.v") == '0.5')

    # --- Un músculo, error común y forma correcta ---
    pg.click('#ex3d-pp'); pg.wait_for_timeout(200); pg.evaluate("_ex3d.player.seek(20)"); allm = shot(pg)
    pg.click('[data-ex3d="mus"] button[data-v="2"]'); pg.wait_for_timeout(200); one = shot(pg)
    check('elegir un músculo cambia lo que se pinta', one['h'] != allm['h'] and pg.evaluate("document.querySelector('[data-ex3d=\"mus\"] .on').dataset.v") == '2', (allm['h'], one['h']))
    pg.click('[data-ex3d="mis"] button[data-v="0"]'); pg.wait_for_timeout(1500); pg.evaluate("_ex3d.player.seek(20)"); bad = shot(pg)
    check('un error común muestra la comparación «Con el error / Forma correcta»', pg.is_visible('#ex3d-cmp') and pg.evaluate("document.querySelector('[data-ex3d=\"cmp\"] .on').dataset.v") == '1' and pg.locator('[data-ex3d="mus"] .on').count() == 0 and bad['h'] != one['h'])
    pg.screenshot(path='/tmp/g/ex3d_2.png')
    pg.click('[data-ex3d="cmp"] button[data-v="0"]'); pg.wait_for_timeout(1500); pg.evaluate("_ex3d.player.seek(20)"); good = shot(pg)
    check('la forma correcta se ve distinta del error (y la marca pasa de rojo a verde)', good['h'] != bad['h'] and bad['r'] - bad['g'] > good['r'] - good['g'], (round(bad['r'] - bad['g'], 1), round(good['r'] - good['g'], 1)))
    pg.click('[data-ex3d="mis"] button[data-v="0"]'); pg.wait_for_timeout(300)
    check('tocar otra vez el error lo quita y vuelve a «Todos»', not pg.is_visible('#ex3d-cmp') and pg.evaluate("document.querySelector('[data-ex3d=\"mus\"] .on').dataset.v") == '0')

    # --- Cuerpo de mujer ---
    pg.click('[data-ex3d="sex"] button[data-v="female"]'); pg.wait_for_function("window._w=(window._w||0)+1, document.getElementById('ex3d-stage').classList.contains('ready') && _ex3d.player.frames>0", timeout=30000); pg.wait_for_timeout(500)
    check('cambia al cuerpo de mujer y lo recuerda', 'clips/barbell-bench-press-female.bin' in asked and 'skins/female.jpg' in asked and pg.evaluate("S.get('ex3d_sex')") == 'female' and pg.evaluate("ex3dSex()") == 'female' and shot(pg)['n'] > 1200)
    check('conserva la velocidad elegida', pg.evaluate("_ex3d.player.speed") == 0.5)

    # --- Volver, cerrar y soltar el reproductor ---
    pg.click('#ex3d-back'); pg.wait_for_timeout(500)
    check('«Volver» regresa a la ficha y suelta el reproductor', pg.locator('#gym-3d').count() == 1 and pg.evaluate("_ex3d") is None and pg.locator('#ex3d-cv').count() == 0)
    pg.click('#gym-3d'); pg.wait_for_function("document.getElementById('ex3d-stage').classList.contains('ready')", timeout=30000)
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(400)
    check('cerrar la hoja también lo suelta', pg.evaluate("_ex3d") is None)
    pg.evaluate("openGymExerciseInfo('rc1','%s')" % ids[0]); pg.wait_for_timeout(600); pg.click('#gym-3d'); pg.wait_for_function("document.getElementById('ex3d-stage').classList.contains('ready')", timeout=30000)
    pg.evaluate("openSheet('Otra', '<p>otra hoja</p>')"); pg.wait_for_timeout(400)
    check('abrir otra hoja encima también', pg.evaluate("_ex3d") is None)
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)

    # --- Con máquina, y sin red ---
    pg.evaluate("()=>{const all=gymRoutines(); all[0].exercises[0].dbId='Leg_Press'; saveGymRoutines(all)}")
    n0 = len(asked); pg.evaluate("openGymExerciseInfo('rc1','%s')" % ids[0]); pg.wait_for_timeout(600); pg.click('#gym-3d'); pg.wait_for_function("document.getElementById('ex3d-stage').classList.contains('ready')", timeout=30000); pg.wait_for_timeout(400)
    lp = shot(pg)
    check('un ejercicio de máquina trae su máquina y se dibuja', any('gym-leg-press' in x for x in asked[n0:]) and lp['n'] > 2500, (lp['n'], [x for x in asked[n0:] if 'gym-' in x][:3]))
    pg.screenshot(path='/tmp/g/ex3d_3.png')
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
    net['on'] = False
    pg.evaluate("()=>{const all=gymRoutines(); all[0].exercises[0].dbId='Barbell_Deadlift'; saveGymRoutines(all)}")
    pg.evaluate("openGymExerciseInfo('rc1','%s')" % ids[0]); pg.wait_for_timeout(600); pg.click('#gym-3d'); pg.wait_for_timeout(1500)
    check('sin conexión avisa y deja reintentar', 'No se pudo cargar la animación' in pg.inner_text('#ex3d-msg') and pg.evaluate("document.getElementById('ex3d-msg').classList.contains('retry')") and not pg.is_visible('#ex3d-pp'))
    net['on'] = True; pg.click('#ex3d-msg'); pg.wait_for_function("document.getElementById('ex3d-stage').classList.contains('ready')", timeout=30000); pg.wait_for_timeout(300)
    check('al reintentar con conexión, carga', shot(pg)['n'] > 1200 and pg.inner_text('#ex3d-msg') == '')
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
    net['hold'] = []; pg.evaluate("openEx3D('Barbell_Curl',{})"); pg.wait_for_timeout(1000); first = pg.inner_text('#ex3d-msg'); pg.wait_for_timeout(3600); slow = pg.inner_text('#ex3d-msg')
    held = net['hold']; net['hold'] = None
    for r in held: data(r)
    pg.wait_for_function("document.getElementById('ex3d-stage').classList.contains('ready')", timeout=30000)
    check('con mala señal avisa que sigue descargando, y al terminar se quita el aviso', first == 'Cargando animación…' and len(held) == 1 and 'Descargando' in slow and '2 MB' in slow and pg.inner_text('#ex3d-msg') == '' and not pg.is_visible('#ex3d-msg'), slow)
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
    check('sin WebGL lo dice en vez de fallar', pg.evaluate("(()=>{const o=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(k){return /webgl/.test(k)?null:o.apply(this,arguments)}; openEx3D('Barbell_Squat',{}); const t=document.getElementById('ex3d-msg').textContent; HTMLCanvasElement.prototype.getContext=o; closeSheet(); return t})()") == 'Tu dispositivo no puede mostrar 3D.')

    # --- Traducciones ---
    pg.add_init_script("localStorage.setItem('rutinal_lang','en')"); pg.reload(); pg.wait_for_timeout(1500)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.evaluate("loadGymDb()"); pg.wait_for_timeout(1000)
    same = pg.evaluate("(()=>{const M=window.EX3D_MAP; return M.M.concat(M.L).filter(s=>ex3dT(s)===s)})()")
    check('todos los músculos y errores tienen traducción al inglés', same == [], same[:4])
    pg.evaluate("openEx3D('Barbell_Squat', {})"); pg.wait_for_function("document.getElementById('ex3d-stage').classList.contains('ready')", timeout=30000); pg.wait_for_timeout(500)
    body = pg.inner_text('#sheet-body')
    check('en inglés el visor está traducido', all(x in body for x in ['Muscles', 'All', 'Quads', 'Common mistakes', 'Knees cave in', 'Drag to rotate', '3D animation:', 'MIT license']) and 'Músculos' not in body and 'Errores' not in body, body[:200].replace('\n', ' | '))
    pg.evaluate("closeSheet()")
    check('sin errores de JavaScript', errs == [], errs[:3])
    c.close()

    # --- PWA: lo ya visto queda guardado para verlo sin conexión (service worker) ---
    c = b.new_context(viewport={'width': 400, 'height': 860}, locale=lang, service_workers='allow'); net['on'] = True
    c.route('**/*', sb.handle); c.route(re.compile(r'https://raw\.githubusercontent\.com/pagabo18/talktofit-3d-exercises/.*'), data)
    pg = c.new_page(); pg.add_init_script(SEED3); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(1500); pg.reload(); pg.wait_for_timeout(1500)
    login(pg, 'ana', 'secreta1', False); pg.evaluate("loadGymDb()"); pg.wait_for_timeout(1200)
    n0 = len(asked); pg.evaluate("openEx3D('Barbell_Squat',{})"); pg.wait_for_function("document.getElementById('ex3d-stage').classList.contains('ready')", timeout=30000); pg.wait_for_timeout(800)
    n1 = len(asked); kept = pg.evaluate("caches.open('rutinal-ex3d').then(c=>c.keys()).then(k=>k.map(r=>r.url.split('/data/')[1]))")
    check('en la PWA los archivos del ejercicio quedan guardados', pg.evaluate("!!navigator.serviceWorker.controller") and n1 > n0 and 'clips/barbell-squat-male.bin' in kept and len(kept) >= n1 - n0 - 1, (n1 - n0, len(kept)))
    pg.evaluate("closeSheet()"); pg.wait_for_timeout(300); net['on'] = False
    pg.evaluate("openEx3D('Barbell_Squat',{})"); pg.wait_for_function("document.getElementById('ex3d-stage').classList.contains('ready')", timeout=30000)
    check('y se vuelve a ver sin conexión, sin pedir nada a la red', len(asked) == n1 and shot(pg)['n'] > 1500, len(asked) - n1)
    check('las cachés de fotos y de 3D sobreviven a una actualización de la app', "k !== 'rutinal-gym-img' && k !== 'rutinal-ex3d'" in open('../assets/web/sw.js', encoding='utf-8').read())
    b.close()
print('\n%d/%d' % (sum(ok), len(ok)))
sys.exit(0 if all(ok) else 1)
