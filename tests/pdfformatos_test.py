# Importar una rutina en PDF en los formatos que un coach escribe de verdad, además de la tabla «de coach»
# y del programa por días que ya se entendían:
#   A) lista con «4x8-10» junto al ejercicio, sin encabezado
#   B) tabla con columnas separadas Ejercicio | Series | Repeticiones | Descanso
#   C) prosa: «Sentadilla: 4 series de 8-10 repeticiones»
#   V) variantes de lista y prosa (viñetas, RIR, descanso, series por tiempo)
#   D) PDF escaneado (una imagen, sin texto)  ·  F) PDF con texto que no es una rutina
# Hallazgos de la auditoría del bloque 3:
#   G) B3-1 series sin número de repeticiones («3xAMRAP», «3 x al fallo», «3xmáx») y el peso junto a las series
#   H) B3-1 renglones con forma de ejercicio que no se entienden: se avisa cuántos y cuáles
#   R) B3-2 un reglamento con «4x4 pagos» y «3 x 2 metros» no es una rutina
#   S) B3-3 superseries: «A1.», «B2)», «C.» no se quedan en el nombre
#   E) B3-4 tabla con encabezados en inglés (Exercise | Sets | Reps | Rest)
# Los PDFs se generan aquí con reportlab (formatos sintéticos: no hay PDFs reales de especialistas a la mano).
import os, tempfile
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright
exec(open('fake_links.py', encoding='utf-8').read())
OUT = os.path.join(tempfile.gettempdir(), 'rutinal_pdfformatos'); os.makedirs(OUT, exist_ok=True)
W, H = A4
def pdf(name, draw):
    path = os.path.join(OUT, name); c = canvas.Canvas(path, pagesize=A4); draw(c); c.save(); return path
def lines(c, rows, x=60, y0=H - 80, dy=16, size=10):
    y = y0
    for r in rows:
        for cx, t in ([(x, r)] if isinstance(r, str) else r): c.setFont('Helvetica', size); c.drawString(cx, y, t)
        y -= dy
EX = [('Sentadilla con barra', 4, '8-10'), ('Prensa de pierna', 3, '10-12'), ('Peso muerto rumano', 3, '10'),
      ('Extensión de cuádriceps', 3, '12-15'), ('Curl femoral acostado', 3, '12-15'), ('Elevación de talones', 4, '15')]
WANT = [[n, '%d×%s' % (s, r)] for n, s, r in EX]
A = pdf('Pierna lista.pdf', lambda c: lines(c, ['Rutina de pierna', ''] + [[(60, n), (330, '%dx%s' % (s, r))] for n, s, r in EX]))
B = pdf('Pierna columnas.pdf', lambda c: lines(c, ['Rutina de pierna', '', [(60, 'Ejercicio'), (300, 'Series'), (370, 'Repeticiones'), (460, 'Descanso')]]
        + [[(60, n), (310, str(s)), (385, r), (465, '90 s')] for n, s, r in EX]))
C = pdf('Pierna prosa.pdf', lambda c: lines(c, ['Rutina de pierna', ''] + ['%d. %s: %d series de %s repeticiones' % (i + 1, n, s, r) for i, (n, s, r) in enumerate(EX)]))
V = pdf('Torso variantes.pdf', lambda c: lines(c, ['Torso · semana 1', 'Calienta 5 minutos antes de empezar.', '',
        '1) Press de banca 4 x 8', '- Remo con barra: 3x10-12 (RIR 2)', '• Dominadas — 3 series x 8 reps, descanso 90 s',
        'Plancha: 3 series de 30 segundos', 'Curl de bíceps 3×12', '', 'Estira al terminar.']))
img = Image.new('RGB', (1000, 700), 'white'); d = ImageDraw.Draw(img)
for i, (n, s, r) in enumerate(EX): d.text((60, 60 + i * 40), '%s  %dx%s' % (n, s, r), fill='black')
ip = os.path.join(OUT, 'scan.png'); img.save(ip)
D = pdf('Pierna escaneada.pdf', lambda c: c.drawImage(ip, 40, H - 500, width=500, height=350))
F = pdf('Carta del gimnasio.pdf', lambda c: lines(c, ['Estimado socio:', 'Le recordamos que el gimnasio cierra el 25 de diciembre.', 'El horario de enero será de 6:00 a 22:00.', 'Gracias por su preferencia.']))
G = pdf('Empuje.pdf', lambda c: lines(c, ['Empuje', 'Press de banca 4x8 @ 60 kg', 'Fondos 3xAMRAP', 'Dominadas 3 x al fallo', 'Plancha 3xmáx', 'Aperturas con mancuerna 3x12-15 lento', 'Tríceps en polea 4 x 12 / 20 kg']))
HH = pdf('Brazo.pdf', lambda c: lines(c, ['Brazo', 'Curl con barra 4x10', 'Press francés 4x10', 'Martillo 3 x doce', 'Curl concentrado 2x15', 'Extensión en polea: tres series de 12']))
R = pdf('Reglamento.pdf', lambda c: lines(c, ['Reglamento del gimnasio', 'La membresía cuesta 4x4 pagos de 300 pesos.', 'Casilleros: 3 x 2 metros, piso 2.', 'Tel. 33 1234 5678 · horario 6-22', 'Clases: 3 series de pagos al año.']))
SS = pdf('Brazo superseries.pdf', lambda c: lines(c, ['Día de brazo', 'A1. Curl con barra 4x10', 'A2. Press francés 4x10', 'B1) Curl martillo 3x12', 'B2) Extensión en polea 3x12', 'C. Curl concentrado 2x15']))
EN = pdf('Push day.pdf', lambda c: lines(c, ['Push day', '', [(60, 'Exercise'), (300, 'Sets'), (370, 'Reps'), (460, 'Rest')],
        [(60, 'Bench press'), (310, '4'), (385, '8'), (465, '90s')], [(60, 'Overhead press'), (310, '3'), (385, '10'), (465, '60s')], [(60, 'Lateral raise'), (310, '3'), (385, '15'), (465, '45s')]]))
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
ED = "(typeof _gymEdit!=='undefined'&&_gymEdit&&document.querySelector('.gym-editor'))?_gymEdit.exercises.map(e=>[e.name,gymSetsText(e.sets)]):null"
FULL = "(typeof _gymEdit!=='undefined'&&_gymEdit&&document.querySelector('.gym-editor'))?_gymEdit.exercises.map(e=>[e.name,gymSetsText(e.sets),e.rir||'',e.rest||'']):null"
BODY = "document.getElementById('sheet-body').innerText.replace(/\\n+/g,' | ')"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
    def page():
        pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); pg.errs = []
        pg.on('pageerror', lambda e: pg.errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
        pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')")
        pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700); return pg
    # ---- Atleta: Gym → Importar PDF ----
    pg = page()
    login(pg, 'ana', 'secreta1', False); pg.wait_for_timeout(700); pg.evaluate("try{closeSheet()}catch(e){}")
    pg.click('nav button[data-tab="gym"]'); pg.wait_for_timeout(600)
    def imp(path):
        pg.evaluate("try{closeSheet()}catch(e){}; try{_gymEdit=null}catch(e){}"); pg.wait_for_timeout(300)
        pg.set_input_files('#gym-pdf-input', path); pg.wait_for_timeout(3000)
    imp(B); r = pg.evaluate(FULL)
    check('B tabla por columnas: los 6 ejercicios con series y repeticiones', r and [x[:2] for x in r] == WANT, r)
    check('B tabla por columnas: el descanso de su columna', r and all(x[3] == '90 s' for x in r), r and [x[3] for x in r])
    check('B: la rutina se llama como el PDF', pg.locator('#ge-name').count() and pg.input_value('#ge-name') == 'Pierna columnas', pg.locator('#ge-name').count() and pg.input_value('#ge-name'))
    imp(A); r = pg.evaluate(ED)
    check('A lista «4x8-10»: los 6 ejercicios, cada uno por separado', r == WANT, r)
    imp(C); r = pg.evaluate(ED)
    check('C prosa «4 series de 8-10 repeticiones»: los 6 ejercicios', r == WANT, r)
    imp(V); r = pg.evaluate(FULL)
    check('V variantes: viñetas, «x» con espacios, RIR, descanso y series por tiempo', r == [['Press de banca', '4×8', '', ''], ['Remo con barra', '3×10-12', '2', ''],
          ['Dominadas', '3×8', '', '90 s'], ['Plancha', '3×30 s', '', ''], ['Curl de bíceps', '3×12', '', '']], r)
    check('V: la plancha queda como ejercicio por tiempo', r and pg.evaluate("gymIsTimed(_gymEdit.exercises[3]) && !gymIsTimed(_gymEdit.exercises[0])"))
    if pg.locator('.gym-editor').count(): pg.click('#sheet-save'); pg.wait_for_timeout(800)
    check('V: se guarda como rutina', pg.evaluate("gymRoutines().map(r=>[r.name,r.exercises.length])") == [['Torso variantes', 5]], pg.evaluate("gymRoutines().map(r=>[r.name,r.exercises.length])"))
    # ---- Hallazgos de la auditoría ----
    NOTES = "(typeof _gymEdit!=='undefined'&&_gymEdit&&document.querySelector('.gym-editor'))?_gymEdit.exercises.map(e=>[e.name,gymSetsText(e.sets),e.notes||'']):null"
    imp(G); r = pg.evaluate(NOTES)
    check('G «3xAMRAP», «3 x al fallo», «3xmáx»: ningún ejercicio se pierde', r and [x[:2] for x in r] == [['Press de banca', '4×8'], ['Fondos', '3×AMRAP'], ['Dominadas', '3×fallo'], ['Plancha', '3×máx'],
          ['Aperturas con mancuerna', '3×12-15'], ['Tríceps en polea', '4×12']], r)
    check('G: el peso queda en las notas del ejercicio, no en el nombre ni en las repeticiones', r and r[0][2] == 'Peso: 60 kg' and r[-1][2] == 'Peso: 20 kg' and r[4][2] == 'lento', r and [x[2] for x in r])
    if pg.locator('.gym-editor').count(): pg.click('#sheet-save'); pg.wait_for_timeout(800)
    sv = pg.evaluate("(gymRoutines().find(r=>r.name==='Empuje')||{exercises:[]}).exercises.map(e=>[e.name,gymSetsText(e.sets)])")
    check('G: al guardar, las series sin número siguen ahí', sv[1:4] == [['Fondos', '3×AMRAP'], ['Dominadas', '3×fallo'], ['Plancha', '3×máx']], sv)
    imp(HH); r = pg.evaluate(ED); w = pg.evaluate("(document.querySelector('.gym-import-warn')||{}).innerText||''")
    check('H renglones que no se entienden: entran los 3 que sí', r == [['Curl con barra', '4×10'], ['Press francés', '4×10'], ['Curl concentrado', '2×15']], r)
    check('H: avisa que 2 renglones no se entendieron y dice cuáles', '2' in w and 'no se entendieron' in w and 'Martillo 3 x doce' in w and 'tres series de 12' in w, w)
    imp(B); w = pg.evaluate("document.querySelectorAll('.gym-import-warn').length")
    check('H: si todo se entendió, no hay aviso', w == 0, w)
    imp(R); t = pg.evaluate(BODY)
    check('R reglamento con «4x4 pagos» y «3 x 2 metros»: no reconoce el formato', 'No reconozco' in t and pg.locator('.gym-editor').count() == 0, t[:160])
    imp(SS); r = pg.evaluate("(typeof _gymEdit!=='undefined'&&_gymEdit&&document.querySelector('.gym-editor'))?_gymEdit.exercises.map(e=>[e.name,gymSetsText(e.sets),e.circuit==null?null:e.circuit]):null")
    check('S superseries: «A1.», «B2)» y «C.» no quedan en el nombre', r and [x[:2] for x in r] == [['Curl con barra', '4×10'], ['Press francés', '4×10'], ['Curl martillo', '3×12'], ['Extensión en polea', '3×12'], ['Curl concentrado', '2×15']], r)
    check('S: A1 y A2 quedan en un circuito, B1 y B2 en otro, y el que va solo en ninguno', r and [x[2] for x in r] == [1, 1, 2, 2, None], r and [x[2] for x in r])
    imp(EN); r = pg.evaluate(FULL)
    check('E encabezados en inglés: los 3 ejercicios con series, repeticiones y descanso', r and [[x[0], x[1]] for x in r] == [['Bench press', '4×8'], ['Overhead press', '3×10'], ['Lateral raise', '3×15']] and all(x[3] for x in r), r)
    # Cuando no se puede
    imp(D); t = pg.evaluate(BODY)
    check('D escaneado: dice que es una imagen sin texto', 'escanead' in t and 'no trae texto' in t, t[:200])
    imp(F); t = pg.evaluate(BODY)
    check('F texto que no es rutina: dice que no reconoce el formato (y no que está escaneado)', 'No reconozco' in t and 'escanead' not in t, t[:200])
    check('F: ofrece crearla a mano o elegir otro PDF', pg.locator('#pdf-manual').count() == 1 and pg.locator('#pdf-other').count() == 1)
    if pg.locator('#pdf-manual').count(): pg.click('#pdf-manual'); pg.wait_for_timeout(700)
    check('F: «crearla a mano» abre el editor con el nombre del PDF ya puesto', pg.locator('.gym-editor').count() == 1 and pg.input_value('#ge-name') == 'Carta del gimnasio' and pg.evaluate("_gymEdit.exercises.length") == 0 and 'ejercicios' not in pg.evaluate("(document.querySelector('.gym-import-ok')||{}).innerText||''"),
          pg.locator('#ge-name').count() and pg.input_value('#ge-name'))
    check('sin errores (atleta)', not pg.errs, pg.errs[:3])
    pg.context.close()
    # ---- Especialista: Biblioteca → PDF ----
    sb.add('coachx', 'secreta9', True, ['coach'], 'Coach X')
    pg = page()
    login(pg, 'coachx', 'secreta9'); (pg.click('#sync-later') if pg.locator('#sync-later').is_visible() else None); pg.wait_for_timeout(700)
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(800)
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1200)
    def imp2(path):
        pg.evaluate("try{closeSheet()}catch(e){}; try{_gymEdit=null}catch(e){}"); pg.wait_for_timeout(300)
        with pg.expect_file_chooser() as fc: pg.click('#tp-rx-pdf')
        fc.value.set_files(path); pg.wait_for_timeout(3000)
    imp2(B); r = pg.evaluate(ED)
    check('especialista, B: los 6 ejercicios en el editor', r == WANT, r)
    if pg.locator('.gym-editor').count(): pg.click('#sheet-save'); pg.wait_for_timeout(1200)
    tp = [(x['name'], len(x['payload'].get('exercises', []))) for x in sb.tables.get('templates', [])]
    check('especialista, B: queda guardada en su biblioteca', tp == [('Pierna columnas', 6)], tp)
    imp2(D); t = pg.evaluate(BODY)
    check('especialista, D escaneado: lo dice y ofrece crearla a mano', 'escanead' in t and pg.locator('#pdf-manual').count() == 1, t[:200])
    if pg.locator('#pdf-manual').count(): pg.click('#pdf-manual'); pg.wait_for_timeout(700)
    check('especialista, D: el editor abre con el nombre del PDF', pg.locator('.gym-editor').count() == 1 and pg.input_value('#ge-name') == 'Pierna escaneada', pg.locator('#ge-name').count() and pg.input_value('#ge-name'))
    check('sin errores (especialista)', not pg.errs, pg.errs[:3])
    b.close()
print('formatos de PDF:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
