# Importador general de rutinas (rt_import.js): cualquier tabla con encabezado, en PDF o en imagen.
# - PDF con texto: columnas en otro orden, celdas en varios renglones pegados, «Sets x Reps», RIR, tabla que sigue en otra página;
# - imágenes (el texto se lee en el navegador con Tesseract): infografía por fases con encabezado oscuro, barras de color,
#   columna de fotos y cuadrícula; captura sencilla de dos días; la misma como foto girada; lista «3x12»;
# - PDF escaneado; mensajes cuando no hay rutina o el navegador no puede leer imágenes; plantillas del especialista.
# Los documentos se generan en rt_fixtures.py. Si existen /tmp/g/plan_fases.jpg y /tmp/g/tabla_orden.pdf (archivos reales,
# que no están en el repositorio) también se comprueban.
import os, sys, unicodedata
from playwright.sync_api import sync_playwright
import rt_fixtures as fx
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
def fold(s): return ''.join(c for c in unicodedata.normalize('NFD', str(s).lower().replace('–', '-')) if unicodedata.category(c) != 'Mn')
F = {f.__name__: f() for f in (fx.pdf_orden, fx.img_fases, fx.img_simple, fx.img_foto, fx.img_lista, fx.pdf_scan, fx.pdf_sr, fx.pdf_2pag)}
ROUT = "gymRoutines().map(r=>({n:r.name,m:r.meta,ex:r.exercises.map(e=>({n:e.name,c:e.sets[0].count,r:e.sets[0].reps,sn:e.sets[0].note||'',rpe:e.rpe||'',rir:e.rir||'',rest:e.rest||'',tempo:e.tempo||'',notes:e.notes||'',ph:!!e.photo&&e.photo.indexOf('data:image/jpeg')===0,timed:gymIsTimed(e)}))}))"
def rows(r): return [[e['n'], e['c'], e['r']] for e in r['ex']]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def session(user='ana', pw='secreta1', spec=False, lang='es'):
        c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es'); A = c.new_page()
        A.on('pageerror', lambda e: errs.append(str(e))); A.on('dialog', lambda d: d.accept())
        A.route('**/*', sb.handle); A.add_init_script("localStorage.setItem('rutinal_lang','%s');" % lang); A.goto('http://localhost:8765/index.html'); A.wait_for_timeout(600)
        login(A, user, pw, False) if not spec else login(A, user, pw); return A
    errs = []
    A = session(); A.evaluate("try{closeSheet()}catch(e){}"); A.click('nav button[data-tab="gym"]'); A.wait_for_timeout(800)
    def imp(path, wait=40):
        A.evaluate("(()=>{try{closeSheet()}catch(e){}; return 1})()"); A.wait_for_timeout(250); A.set_input_files('#gym-pdf-input', path)
        for i in range(wait * 4):
            A.wait_for_timeout(250)
            if A.evaluate("!!document.getElementById('pp-name') || !!document.querySelector('#sheet-body .empty')"): break
        return A.inner_text('#sheet-body')
    def save(name=None):
        A.evaluate("saveGymRoutines([]); S.set('gym_groups', [])")
        if name is not None: A.fill('#pp-name', name)
        A.click('#sheet-save'); A.wait_for_timeout(700); return A.evaluate(ROUT)

    # --- Celdas: cómo se interpreta cada una ---
    u = A.evaluate("""[rtParseReps('10–12 (5 s contracción)'), rtParseReps('30 s por pierna'), rtParseReps('15–25 min'), rtParseReps('15 repeticiones'), rtParseReps('12 por lado'), rtParseReps('8/lado'), rtParseReps('10 contactos'), rtParseReps('AMRAP'), rtParseReps('20 m'),
      rtParseSets('3'), rtParseSets('3-4'), rtParseSets('4 x 6-8'), rtParseSets('3 series de 30 s'), rtParseSets('Reglas'),
      rtParseRest('45–60 s'), rtParseRest('2 min'), rtParseRest('90'), rtParseRest('A5 s'), rtParseRest('—'),
      rtParseInt('5–6/10'), rtParseInt('RIR 2'), rtParseInt('1-2', true), rtParseInt('70 %'), rtParseTempo('2-1-2'), rtParseTempo('3010'), rtParseTempo('Estático')]""")
    check('repeticiones, tiempos y aclaraciones', [(x['reps'], x['note']) for x in u[:9]] == [('10-12', '5 s contracción'), ('30 s', 'por pierna'), ('15-25 min', ''), ('15', ''), ('12', 'por lado'), ('8', 'por lado'), ('10', 'contactos'), ('AMRAP', ''), ('20 m', '')], u[:9])
    check('series solas, en rango y «series x repeticiones»', u[9].get('count') == 3 and u[10].get('count') == 3 and u[10].get('range') == '3-4' and (u[11]['count'], u[11]['reps']) == (4, '6-8') and (u[12]['count'], u[12]['reps']) == (3, '30 s') and u[13].get('bad'), u[9:14])
    check('descansos', u[14:19] == ['45-60 s', '2 min', '90 s', '45 s', ''], u[14:19])
    check('intensidad (RPE o RIR) y tempo', u[19] == {'rpe': '5-6'} and u[20] == {'rir': '2'} and u[21] == {'rir': '1-2'} and 'note' in u[22] and u[23] == {'tempo': '2-1-2'} and u[24] == {'tempo': '3-0-1-0'} and u[25] == {'note': 'Estático'}, u[19:])

    # --- PDF con columna de orden y celdas en varios renglones pegados ---
    txt = imp(F['pdf_orden'])
    check('PDF de tabla: encuentra la rutina y sus 6 ejercicios', 'Encontré' in txt and '1 rutina' in txt.replace('\n', ' ') and '6 ejercicios' in txt.replace('\n', ' ') and 'NOMBRE DE LA RUTINA' in txt.upper(), txt[:90])
    check('el nombre sale del archivo', A.input_value('#pp-name') == 'rt orden', A.input_value('#pp-name'))
    R = save('Rodilla')
    e = R[0]['ex'] if R else []
    check('una rutina con el nombre escrito', len(R) == 1 and R[0]['n'] == 'Rodilla' and len(e) == 6, [r['n'] for r in R])
    check('nombres en varios renglones, completos', [x['n'] for x in e] == [r[0] for r in fx.ORDEN], [x['n'] for x in e])
    check('series, repeticiones y tiempos', [(x['c'], x['r']) for x in e] == [(1, '15-25 min'), (3, '15'), (4, '30-45 s'), (3, '12-15'), (3, '30-45 s'), (3, '8-12')], [(x['c'], x['r']) for x in e])
    check('descansos e indicaciones', [x['rest'] for x in e] == ['', '45-60 s', '90-120 s', '60-90 s', '60 s', '90-120 s'] and e[0]['notes'] == 'Caminata cómoda, sin correr' and e[2]['notes'] == 'Rodillas aproximadamente a 30–60°' and e[3]['notes'] == '2 s al subir y 3 s al bajar', [x['notes'] for x in e])
    check('los ejercicios por tiempo quedan como tales', e[2]['timed'] and e[4]['timed'] and not e[1]['timed'])
    check('una sola rutina no crea grupo', A.evaluate("gymGroups().length") == 0)

    # --- PDF en inglés, «Sets x Reps» y RIR ---
    txt = imp(F['pdf_sr']); R = save()
    e = R[0]['ex'] if R else []
    check('inglés con «Sets x Reps»: nombre, series y repeticiones', len(R) == 1 and R[0]['n'] == 'Lower body workout' and [(x['n'], x['c'], x['r']) for x in e] == [('Back squat', 4, '6-8'), ('Romanian deadlift', 3, '10'), ('Walking lunge', 3, '12'), ('Leg curl', 3, '12-15'), ('Plank', 3, '45 s')], rows(R[0]) if R else R)
    check('RIR, descanso y notas', [x['rir'] for x in e] == ['2', '1-2', '2', '1', ''] and e[0]['rest'] == '2-3 min' and e[0]['notes'] == 'Brace hard' and e[4]['timed'], [(x['rir'], x['rest']) for x in e])

    # --- Tabla que sigue en la segunda página ---
    imp(F['pdf_2pag']); R = save('Larga')
    check('la tabla que sigue en otra página se junta', len(R) == 1 and len(R[0]['ex']) == 44 and R[0]['ex'][43]['n'].endswith('44') and R[0]['ex'][40]['c'] == 2 + 40 % 3, len(R[0]['ex']) if R else 0)

    # --- Infografía por fases (imagen) ---
    txt = imp(F['img_fases'])
    flat = txt.replace('\n', ' ')
    check('imagen por fases: 3 rutinas y 12 ejercicios', '3 rutinas' in flat and '12 ejercicios' in flat and 'No pude leer' not in flat, flat[:120])
    check('el nombre del documento, no el del logotipo', A.input_value('#pp-name') == 'Plan de Entrenamiento en Gimnasio', A.input_value('#pp-name'))
    check('la vista previa trae las fotos de la columna «Imagen»', A.evaluate("document.querySelectorAll('#sheet-body img.pp-ph').length") == 12)
    R = save()
    names = [r['n'] for r in R]
    check('cada fase es una rutina con su título', len(R) == 3 and fold(names[0]).startswith('fase 1. activacion y control') and fold(names[1]).startswith('fase 2. fortalecimiento progresivo'), names)
    check('el periodo y el objetivo de la fase se guardan', R and R[0]['m']['periodo'] == 'Semanas 1–2' and fold(R[0]['m']['objetivo']).startswith('disminuir la irritacion') and R[1]['m']['periodo'] == 'Semanas 3–4', [r['m'].get('periodo') for r in R])
    got = [[(fold(x['n']), x['c'], x['r'], fold(x['sn'])) for x in r['ex']] for r in R]
    exp = [[(fold(r[0].replace('\n', ' ')), int(r[1])) for r in rr] for _, _, _, rr in fx.FASES]
    check('los 12 nombres y sus series', [[(a, c) for a, c, _, _ in g] for g in got] == exp, [[(a, c) for a, c, _, _ in g] for g in got])
    check('repeticiones, con sus aclaraciones', [(r, n) for _, _, r, n in got[0]] == [('10-12', '5 s contraccion'), ('12', ''), ('12', '3 s sosten'), ('15', '')] and [(r, n) for _, _, r, n in got[2]] == [('12', ''), ('10', 'por pierna'), ('30 s', 'por pierna'), ('10', 'contactos')], got[2])
    a = [x for r in R for x in r['ex']]
    check('RPE, descanso y tempo', [x['rpe'] for x in a] == ['5-6'] * 4 + ['6'] * 4 + ['6-7', '6-7', '6', '5-6'] and [x['rest'] for x in a] == ['45 s'] * 4 + ['60 s', '60 s', '45 s', '45 s', '45 s', '60 s', '45 s', '45 s'] and [x['tempo'] for x in a] == ['2-1-2'] * 3 + ['2-0-2'] + ['2-1-2'] * 6 + ['', ''], [(x['rpe'], x['rest'], x['tempo']) for x in a])
    check('lo que no es número se guarda como nota («Estático») y las observaciones también', 'Estático' in a[10]['notes'] and fold(a[1]['notes']).startswith('movimiento corto') and a[11]['tempo'] == '', (a[10]['notes'], a[1]['notes']))
    check('cada ejercicio conserva su foto', all(x['ph'] for x in a))
    check('el texto de después de la tabla no se vuelve ejercicio', not any('criterios' in fold(x['n']) or 'dolor' in fold(x['n']) for x in a))
    g = A.evaluate("gymGroups().map(g=>[g.name, g.items.length])")
    check('las fases quedan juntas en un grupo', g == [['Plan de Entrenamiento en Gimnasio', 3]], g)

    # --- Captura sencilla de dos días, la misma como foto, y lista ---
    exp2 = [[(fold(n), int(s), r.split(' ')[0] if 'por' in r else r) for n, s, r, _, _ in rr] for _, rr in fx.DIAS]
    for key, what in (('img_simple', 'captura'), ('img_foto', 'foto girada y comprimida'), ('pdf_scan', 'PDF escaneado')):
        txt = imp(F[key]); R = save()
        got = [[(fold(x['n']), x['c'], x['r']) for x in r['ex']] for r in R]
        bad = sum(1 for gd, ed in zip(got, exp2) for g1, e1 in zip(gd, ed) if g1 != e1) + abs(sum(map(len, got)) - 11)
        check('%s: dos días con sus 11 ejercicios' % what, len(R) == 2 and fold(R[0]['n']).startswith('dia 1') and 'pierna' in fold(R[0]['n']) and fold(R[1]['n']).startswith('dia 2') and [len(g1) for g1 in got] == [6, 5], [r['n'] for r in R])
        check('%s: series y repeticiones%s' % (what, '' if key == 'img_simple' else ' (se tolera un error, marcado)'), bad == 0 if key == 'img_simple' else bad <= 1, [g1 for gd, ed in zip(got, exp2) for g1, e1 in zip(gd, ed) if g1 != e1])
        if key == 'img_simple':
            a = [x for r in R for x in r['ex']]
            check('captura: descansos, notas y «por lado»', [x['rest'] for x in a] == [r[3] for _, rr in fx.DIAS for r in rr] and a[0]['notes'] == 'Baja controlado' and a[3]['sn'] == 'por lado' and a[5]['timed'], [x['rest'] for x in a])
            check('captura: el nombre del documento', A.evaluate("gymGroups()[0].name") == 'Rutina de fuerza')
    txt = imp(F['img_lista']); R = save('Mi lista')
    got = [[(fold(x['n']), x['c'], x['r']) for x in r['ex']] for r in R]
    check('lista «3x12»: dos rutinas con sus títulos', len(R) == 2 and fold(R[0]['n']).startswith('rutina a') and 'torso' in fold(R[0]['n']) and fold(R[1]['n']).startswith('rutina b'), [r['n'] for r in R])
    check('lista: ejercicios, series y repeticiones', got == [[('press de banca', 4, '8-10'), ('remo con barra', 4, '10'), ('press militar', 3, '12'), ('curl de biceps', 3, '12-15'), ('plancha', 3, '40 s')], [('sentadilla', 5, '5'), ('peso muerto rumano', 3, '10'), ('zancadas', 3, '12'), ('elevacion de talones', 4, '15')]], got)
    check('lista: el descanso escrito en el renglón', R and R[0]['ex'][2]['rest'] == '90 s', R[0]['ex'][2] if R else '')

    # --- Sin rutina, y navegador que no puede leer imágenes ---
    from PIL import Image
    Image.new('RGB', (600, 400), (200, 180, 150)).save('/tmp/g/rt_nada.png')
    txt = imp('/tmp/g/rt_nada.png')
    check('una imagen sin rutina lo dice', 'No encontré una rutina en esta imagen' in txt, txt[:80])
    A.evaluate("(()=>{window._s=rtOcrSupported; window.rtOcrSupported=()=>false; return 1})()")
    txt = imp(F['img_simple'], 4)
    check('si el navegador no puede leer imágenes, lo dice y pide el PDF', 'no puede leer el texto de una imagen' in txt and 'PDF' in txt, txt[:90])
    A.evaluate("(()=>{window.rtOcrSupported=window._s; return 1})()")
    check('el selector acepta PDF e imágenes', 'image/*' in A.get_attribute('#gym-pdf-input', 'accept') and 'pdf' in A.get_attribute('#gym-pdf-input', 'accept'))
    check('el motor de lectura solo se descarga al usarlo', A.evaluate("!![...document.scripts].find(s=>/lib\\/ocr\\/tesseract/.test(s.src))") and 'lib/ocr' not in open('../assets/web/sw.js').read())

    # --- Archivos reales (solo si están en esta máquina) ---
    if os.path.exists('/tmp/g/plan_fases.jpg'):
        txt = imp('/tmp/g/plan_fases.jpg'); R = save()
        a = [x for r in R for x in r['ex']]
        check('plan real por fases: 3 rutinas, 13 ejercicios, series y repeticiones exactas', len(R) == 3 and [(x['c'], x['r']) for x in a] == [(3, '10-12'), (2, '12'), (3, '12'), (3, '15'), (3, '12'), (3, '12'), (3, '15'), (3, '15'), (3, '12'), (3, '12'), (3, '10'), (3, '30 s'), (3, '10')], [(x['c'], x['r']) for x in a])
        check('plan real: títulos de las tres fases y fotos', [fold(r['n'])[:7] for r in R] == ['fase 1.', 'fase 2.', 'fase 3.'] and all(x['ph'] for x in a) and 'No pude leer' not in txt, [r['n'] for r in R])
    if os.path.exists('/tmp/g/tabla_orden.pdf'):
        imp('/tmp/g/tabla_orden.pdf'); R = save('Real')
        check('PDF real de tabla: 8 ejercicios completos', len(R) == 1 and [(x['c'], x['r'], x['rest']) for x in R[0]['ex']] == [(1, '15-25 min', ''), (3, '15', '45-60 s'), (3, '15', '45-60 s'), (3, '15', '45-60 s'), (4, '30-45 s', '90-120 s'), (3, '12-15', '60-90 s'), (3, '30-45 s', '60 s'), (3, '8-12', '90-120 s')], rows(R[0]) if R else R)

    # --- Especialista: la imagen se guarda como plantillas ---
    sb.add('coachx', 'secreta9', True, ['coach'], 'Coach X')
    B = session('coachx', 'secreta9', True)
    (B.click('#sync-later') if B.locator('#sync-later').is_visible() else None); B.wait_for_timeout(600); B.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); B.wait_for_timeout(700)
    B.click('nav button[data-tab="sp-templates"]'); B.wait_for_timeout(1100)
    check('el botón del especialista dice «PDF o foto»', B.inner_text('#tp-rx-pdf') == 'Importar PDF o foto')
    with B.expect_file_chooser() as fc: B.click('#tp-rx-pdf')
    fc.value.set_files(F['img_simple'])
    for i in range(120):
        B.wait_for_timeout(250)
        if B.evaluate("!!document.getElementById('pp-name')"): break
    B.fill('#pp-name', 'Fuerza'); B.click('#sheet-save'); B.wait_for_timeout(1500)
    tp = [(r['name'], len(r['payload']['exercises'])) for r in sb.tables.get('templates', [])]
    check('especialista: una plantilla por día, con el prefijo', len(tp) == 2 and tp[0][0].startswith('Fuerza · ') and 'PIERNA' in tp[0][0].upper() and [n for _, n in tp] == [6, 5], tp)
    # --- En inglés ---
    C = session('ana', 'secreta1', False, 'en'); C.evaluate("try{closeSheet()}catch(e){}"); C.click('nav button[data-tab="gym"]'); C.wait_for_timeout(800)
    C.set_input_files('#gym-pdf-input', F['pdf_orden']); C.wait_for_timeout(1500)
    txt = C.inner_text('#sheet-body').replace('\n', ' ')
    check('en inglés la vista previa está traducida', 'I found' in txt and '1 routine' in txt and '6 exercises' in txt and C.inner_text('#sheet-title') == 'Import routine', txt[:80])
    check('sin errores de JavaScript', errs == [], errs[:3])
    b.close()
print('\n%d/%d' % (sum(ok), len(ok)))
raise SystemExit(0 if all(ok) else 1)
