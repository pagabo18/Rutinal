# Importar una «rutina sola» en el formato de tabla «de coach»: Circuito | Ejercicio | Series/Reps | Peso,
# con la foto de cada ejercicio debajo de su nombre y los datos generales arriba de la tabla.
# Es el formato original del importador (gymParsePdfPages); la prueba vieja (tests/desactualizadas/gym_test.py)
# dependía de un PDF que no está en el repositorio. Aquí el PDF se genera con reportlab: es sintético, hecho
# con la forma de ese formato, no un PDF real de un especialista.
import os, tempfile
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright
exec(open('fake_links.py', encoding='utf-8').read())
OUT = os.path.join(tempfile.gettempdir(), 'rutinal_rutinapdf'); os.makedirs(OUT, exist_ok=True)
W, H = A4
XC, XE, XS, XP = 50, 110, 330, 450   # columnas: circuito, ejercicio, series/reps, peso
# (circuito, nombre, series, peso)
EX = [(1, 'Sentadilla con barra', ['3x10-12', '1x8 negativas'], 'RIR 2'), (1, 'Zancada con mancuernas', ['3x12'], 'RIR 2-3'),
      (2, 'Prensa de pierna', ['4x10'], 'RPE 8'), (2, 'Curl femoral acostado', ['3x12-15'], 'RIR 1'), (3, 'Elevación de talones de pie', ['4x15'], 'RIR 1')]
def photo(i):
    im = Image.new('RGB', (280, 200), (40 + i * 35, 110, 200 - i * 30)); d = ImageDraw.Draw(im)
    d.ellipse((90, 30, 190, 130), fill=(250, 220, 60)); d.rectangle((60, 140, 220, 180), fill=(20, 20, 20))
    p = os.path.join(OUT, 'ex%d.png' % i); im.save(p); return p
def build(path):
    c = canvas.Canvas(path, pagesize=A4)
    def txt(x, y, s, size=10, bold=False): c.setFont('Helvetica-Bold' if bold else 'Helvetica', size); c.drawString(x, H - y, s)
    def header(y):
        for x, s in ((XC, 'Circuito'), (XE, 'Ejercicio'), (XS, 'Series/Reps'), (XP, 'Peso')): txt(x, y, s, 10, True)
    txt(XC, 90, 'Objetivo: Hipertrofia'); txt(XC, 106, 'Músculos: Pierna'); txt(XC, 122, 'Descanso: 90 s entre series'); txt(XC, 138, 'Tempo: 3-1-1')
    y = 170; header(y); y += 26
    for i, (circ, name, sets, load) in enumerate(EX):
        if i == 3: c.showPage(); y = 110; header(y); y += 26
        txt(XC + 14, y, str(circ)); txt(XE, y, name, 10, True); txt(XP, y, load)
        for k, s in enumerate(sets): txt(XS, y + k * 16, s)
        c.drawImage(photo(i), XE, H - (y + 14 + 100), width=140, height=100)
        y += 160
    c.save(); return path
PDF = build(os.path.join(OUT, 'Dia 1 pierna.pdf'))
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
ED = "(typeof _gymEdit!=='undefined'&&_gymEdit&&document.querySelector('.gym-editor'))?_gymEdit.exercises.map(e=>[e.name,e.circuit,gymSetsText(e.sets),e.rir||'',e.rpe||'',/^data:image\\/jpeg/.test(e.photo||'')]):null"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
    def page():
        pg = b.new_context(viewport={'width': 390, 'height': 844}, locale='es').new_page(); pg.errs = []
        pg.on('pageerror', lambda e: pg.errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
        pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')")
        pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700); return pg
    WANT = [['Sentadilla con barra', 1, '3×10-12 · 1×8 negativas', '2', ''], ['Zancada con mancuernas', 1, '3×12', '2-3', ''], ['Prensa de pierna', 2, '4×10', '', '8'],
            ['Curl femoral acostado', 2, '3×12-15', '1', ''], ['Elevación de talones de pie', 3, '4×15', '1', '']]
    # ---- Atleta: Gym → Importar PDF ----
    pg = page()
    login(pg, 'ana', 'secreta1', False); pg.wait_for_timeout(700); pg.evaluate("try{closeSheet()}catch(e){}")
    pg.click('nav button[data-tab="gym"]'); pg.wait_for_timeout(600)
    pg.set_input_files('#gym-pdf-input', PDF)
    try: pg.wait_for_function("()=>document.querySelector('.gym-editor')", timeout=30000)
    except Exception: pass
    pg.wait_for_timeout(800); r = pg.evaluate(ED)
    check('tabla de coach: los 5 ejercicios (dos páginas) con circuito, series, RIR y RPE', r and [x[:5] for x in r] == WANT, r and [x[:5] for x in r])
    check('tabla de coach: cada ejercicio trae su foto recortada del PDF', r and all(x[5] for x in r), r and [x[5] for x in r])
    name = pg.input_value('#ge-name') if pg.locator('#ge-name').count() else None
    check('la rutina se llama «Día 1 · Pierna» (día del nombre del archivo + músculos del PDF)', name == 'Día 1 · Pierna', name)
    m = pg.evaluate("_gymEdit ? [_gymEdit.tempo, (_gymEdit.meta||{}).objetivo, (_gymEdit.meta||{}).descanso] : null")
    check('datos generales: tempo, objetivo y descanso', m == ['3-1-1', 'Hipertrofia', '90 s entre series'], m)
    note = pg.evaluate("(document.querySelector('.gym-import-ok')||{}).innerText||''")
    check('aviso: «Revisa lo que encontré…» con 5 ejercicios', '5' in note and 'ejercicios' in note, note)
    if pg.locator('.gym-editor').count(): pg.click('#sheet-save'); pg.wait_for_timeout(900)
    sv = pg.evaluate("gymRoutines().map(r=>[r.name,r.exercises.length,r.exercises.every(e=>!!e.photo)])")
    check('se guarda con sus 5 ejercicios y sus fotos', sv == [['Día 1 · Pierna', 5, True]], sv)
    pg.evaluate("(()=>{const b=document.querySelector('[data-gym-open]'); if(b) b.click()})()"); pg.wait_for_timeout(900)
    n = pg.evaluate("document.querySelectorAll('.gym-ex').length"); sets = pg.evaluate("document.querySelectorAll('.gym-set[data-ex]').length")
    tot = pg.evaluate("gymRoutines()[0].exercises.reduce((k,e)=>k+gymTotalSets(e),0)")
    check('al abrirla para entrenar se ven los 5 ejercicios; el primero, abierto, con sus 4 series (18 entre todos)', n == 5 and sets == 4 and tot == 18, [n, sets, tot])
    check('sin errores (atleta)', not pg.errs, pg.errs[:3])
    pg.context.close()
    # ---- Especialista: Biblioteca → PDF ----
    sb.add('coachx', 'secreta9', True, ['coach'], 'Coach X')
    pg = page()
    login(pg, 'coachx', 'secreta9'); (pg.click('#sync-later') if pg.locator('#sync-later').is_visible() else None); pg.wait_for_timeout(700)
    pg.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg.wait_for_timeout(800)
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1200)
    with pg.expect_file_chooser() as fc: pg.click('#tp-rx-pdf')
    fc.value.set_files(PDF)
    try: pg.wait_for_function("()=>document.querySelector('.gym-editor')", timeout=30000)
    except Exception: pass
    pg.wait_for_timeout(800); r = pg.evaluate(ED)
    check('especialista: los 5 ejercicios en el editor, con foto', r and [x[:5] for x in r] == WANT and all(x[5] for x in r), r)
    if pg.locator('.gym-editor').count(): pg.click('#sheet-save'); pg.wait_for_timeout(1500)
    tp = [(x['name'], len(x['payload'].get('exercises', [])), all(bool(e.get('photo')) for e in x['payload'].get('exercises', []))) for x in sb.tables.get('templates', [])]
    check('especialista: queda guardada en su biblioteca con las fotos', tp == [('Día 1 · Pierna', 5, True)], tp)
    check('sin errores (especialista)', not pg.errs, pg.errs[:3])
    b.close()
print('rutina sola en PDF:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
