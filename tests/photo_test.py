# Fotos de ejercicios ligeras: las que se recortan de un PDF y las que sube el usuario salen a 200 px como
# máximo, y las que ya estaban guardadas más pesadas se aligeran solas cuando por ellas la lista de rutinas
# no cabe en el respaldo (antes se quedaba sin respaldar).
import datetime
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
sb.add('lau', 'secreta9', False, [], 'Laura'); U = sb.users['lau']['id']
# Tamaño real (ancho, alto) de una foto guardada como data URL
DIMS = "async u => { const i = new Image(); i.src = u; await i.decode(); return [i.width, i.height]; }"
# Foto como las que guardaba la app hasta ahora: 300 px de lado mayor, JPEG 0.66
OLD = """async n => { const img = new Image(); img.src = '/img/' + n + '.jpg'; await img.decode();
  const k = 300 / Math.max(img.width, img.height), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', 0.66); }"""
doc = lambda: (sb.docs.get((U, 'gym_routines', '')) or {}).get('value') or []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg, 'lau', 'secreta9', True); pg.wait_for_timeout(1200)
    pg.evaluate("try{closeSheet()}catch(e){}")
    # 1) Foto recortada de un PDF: una página (a escala 2) con la foto del ejercicio en su celda
    u = pg.evaluate("""async () => { const img = new Image(); img.src = '/img/ph-squat.jpg'; await img.decode();
      const cv = document.createElement('canvas'); cv.width = 1300; cv.height = 900; const g = cv.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, 1300, 900); g.drawImage(img, 100, 100, 640, 360);
      return gymCropPhoto(cv, { x0: 40, x1: 400, top: 40, bottom: 250 }, 2); }""")
    d = pg.evaluate(DIMS, u)
    check('PDF: la foto recortada mide 200 px como máximo', u.startswith('data:image/jpeg') and max(d) <= 200 and max(d) >= 190, d)
    check('PDF: y pesa menos de 5 500 caracteres (antes ~7 300)', len(u) < 5500, len(u))
    # 2) Foto que sube el usuario a un ejercicio suyo
    pg.evaluate("saveGymRoutines([{ id: 'r1', name: 'Mi rutina', exercises: [{ id: 'e1', name: 'Dominadas', sets: [{ count: 3, reps: '6' }] }] }])")
    pg.evaluate("openGymExerciseInfo('r1', 'e1')"); pg.wait_for_timeout(700)
    pg.set_input_files('#gym-photo', 'fixtures/foto1.jpg'); pg.wait_for_timeout(1200)
    u = pg.evaluate("gymRoutines()[0].exercises[0].photo || ''")
    d = pg.evaluate(DIMS, u) if u else [0, 0]
    check('foto subida por el usuario: 200 px como máximo', u.startswith('data:image/jpeg') and 0 < max(d) <= 200, [d, len(u)])
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.evaluate("syncNow()"); pg.wait_for_timeout(1200)
    # 3) Rutinas guardadas con fotos de las de antes (300 px): juntas no caben en el respaldo
    olds = [pg.evaluate(OLD, n) for n in ['ph-bench', 'ph-deadlift', 'ph-gym', 'ph-pullup', 'ph-squat']]
    pg.evaluate("""olds => { const rs = gymRoutinesRaw();
      for (let r = 0; r < 4; r++) rs.push({ id: 'pdf' + r, name: 'Rutina PDF ' + r, source: 'pdf',
        exercises: Array.from({ length: 12 }, (_, i) => ({ id: 'x' + r + '_' + i, name: 'Ejercicio ' + i, photo: olds[(r + i) % olds.length], sets: [{ count: 3, reps: '10' }] })) });
      saveGymRoutines(rs); }""", olds)
    n0 = pg.evaluate("localStorage.getItem('gym_routines').length")
    check('antes de sincronizar: 48 fotos de 300 px pasan del límite del respaldo', n0 > 300000, n0)
    pg.evaluate("syncNow()"); pg.wait_for_timeout(4000)
    n1 = pg.evaluate("localStorage.getItem('gym_routines').length")
    names = sorted(r.get('name') for r in doc())
    check('las fotos se aligeran solas y la lista sí se respalda', names == ['Mi rutina'] + ['Rutina PDF %d' % i for i in range(4)] and n1 < 300000, [names, n1])
    st = pg.evaluate("[Object.keys(syncMeta().dirty||{}), (document.getElementById('btn-acct-sync')||{}).innerText||'']")
    check('no queda nada pendiente ni aviso de «sin respaldar»', st[0] == [] and 'sin respaldar' not in st[1].lower(), st)
    ph = pg.evaluate("gymRoutines().flatMap(r => r.exercises.map(e => e.photo || ''))")
    dims = [pg.evaluate(DIMS, x) for x in ph[1:9]]
    check('ninguna foto se pierde: siguen las 49, ahora de 200 px como máximo', len(ph) == 49 and all(x.startswith('data:image/jpeg') for x in ph) and all(0 < max(d) <= 200 for d in dims), [len(ph), dims[:3]])
    check('y en el servidor quedaron las mismas fotos', sum(1 for r in doc() for e in r.get('exercises', []) if str(e.get('photo', '')).startswith('data:image/jpeg')) == 49)
    # 4) Si ni aligeradas caben, la lista queda pendiente; no se vuelven a revisar las mismas fotos en cada intento
    pg.evaluate("""() => { const rs = gymRoutinesRaw(), slim = [...new Set(rs.flatMap(r => r.exercises.map(e => e.photo)).filter(Boolean))];
      for (let r = 0; r < 3; r++) rs.push({ id: 'mas' + r, name: 'Otra ' + r,
        exercises: Array.from({ length: 12 }, (_, i) => ({ id: 'm' + r + '_' + i, name: 'Ejercicio ' + i, photo: slim[(r + i) % slim.length], sets: [{ count: 3, reps: '10' }] })) });
      saveGymRoutines(rs);
      window.__slims = 0; const o = gymPhotoSlim; gymPhotoSlim = async u => { window.__slims++; return o(u); }; }""")
    pg.evaluate("syncNow()"); pg.wait_for_timeout(3000)
    c1 = pg.evaluate("window.__slims")
    st = pg.evaluate("[localStorage.getItem('gym_routines').length, Object.keys(syncMeta().dirty||{}), (document.getElementById('btn-acct-sync')||{}).innerText||'']")
    check('85 fotos ya ligeras no caben: se revisan una vez y la lista queda pendiente, con aviso', c1 > 0 and st[0] > 300000 and st[1] == ['gym_routines|'] and 'sin respaldar' in st[2].lower(), [c1, st])
    pg.evaluate("syncNow()"); pg.wait_for_timeout(2500); pg.evaluate("syncNow()"); pg.wait_for_timeout(2500)
    c2 = pg.evaluate("window.__slims")
    check('los siguientes intentos de respaldo no vuelven a decodificar las fotos', c2 == c1, [c1, c2])
    # …pero si la lista cambia (llega una foto de las de antes), sí se vuelve a revisar
    pg.evaluate("u => { const rs = gymRoutinesRaw(); rs[rs.length - 1].exercises[0].photo = u; saveGymRoutines(rs); }", olds[0])
    pg.evaluate("syncNow()"); pg.wait_for_timeout(3000)
    last = pg.evaluate("gymRoutinesRaw().slice(-1)[0].exercises[0].photo")
    check('si la lista cambia se vuelve a revisar', pg.evaluate("window.__slims") > c2 and max(pg.evaluate(DIMS, last)) <= 200, [pg.evaluate("window.__slims"), c2])
    check('sin errores', not errs, errs[:3])
    b.close()
print('fotos ligeras:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
