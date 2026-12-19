# Documentos de prueba para el importador general de rutinas (rt_import.js). Se generan aquí; no hay datos de nadie.
import os, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, PageBreak
from reportlab.pdfgen import canvas as rcanvas
G = '/tmp/g'; os.makedirs(G, exist_ok=True)
FB = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'; FR = '/usr/share/fonts/opentype/inter/Inter-Regular.otf'; FS = '/usr/share/fonts/opentype/inter/Inter-SemiBold.otf'
def F(p, n): return ImageFont.truetype(p, n)

# 1) PDF con columna de orden, celdas en varios renglones pegados y descansos en rango (como lo exporta un procesador de texto)
ORDEN = [('Caminadora con inclinación de 3 %', '1', '15–25 min', '—', 'Caminata cómoda, sin correr'),
         ('Flexión de cadera con polea o liga', '3', '15 repeticiones', '45–60 s', 'Movimiento controlado'),
         ('Sentadilla isométrica en pared', '4', '30–45 s', '90–120 s', 'Rodillas aproximadamente a 30–60°'),
         ('Curl isquiotibial en máquina', '3', '12–15 repeticiones', '60–90 s', '2 s al subir y 3 s al bajar'),
         ('Aductores en máquina', '3', '30–45 s', '60 s', 'Contracción isométrica'),
         ('Extensión de rodilla excéntrica en máquina', '3', '8–12 repeticiones', '90–120 s', 'Descenso lento de 3–5 s')]
def pdf_orden(path=G + '/rt_orden.pdf'):
    st = ParagraphStyle('c', fontName='Helvetica', fontSize=11, leading=16)
    rows = [[Paragraph(x, st) for x in ('Orden', 'Ejercicio', 'Series', 'Repeticiones / tiempo', 'Descanso', 'Velocidad o indicaciones')]]
    for i, r in enumerate(ORDEN): rows.append([Paragraph(str(i + 1), st)] + [Paragraph(x, st) for x in r])
    t = Table(rows, colWidths=[45, 90, 43, 86, 63, 105]); t.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('TOPPADDING', (0, 0), (-1, -1), 0), ('BOTTOMPADDING', (0, 0), (-1, -1), 0)]))
    SimpleDocTemplate(path, pagesize=letter, leftMargin=90, topMargin=70).build([t]); return path

# 2) Infografía por fases: barras de color con letra blanca, encabezado oscuro, columna de imágenes y cuadrícula
FASES = [('Fase 1. Activación y control (Semanas 1–2)', 'Disminuir la irritación y activar el pie.', (22, 178, 200),
          [('Short Foot', '3', '10–12\n(5 s contracción)', '5–6/10', '45 s', '2-1-2', 'Mantén el arco, sin flexionar\nlos dedos.'),
           ('Flexión del Hallux\ncon banda', '2', '12', '5–6/10', '45 s', '2-1-2', 'Movimiento corto y cómodo.'),
           ('Separación de dedos', '3', '12\n(3 s sostén)', '5–6/10', '45 s', '2-1-2', 'Abre los dedos.'),
           ('Dorsiflexión de tobillo\ncon banda', '3', '15', '5–6/10', '45 s', '2-0-2', 'Mantén el pie alineado.')]),
         ('Fase 2. Fortalecimiento progresivo (Semanas 3–4)', 'Mejorar la capacidad de carga del pie.', (31, 120, 210),
          [('Extensión de rodilla', '3', '12', '6/10', '60 s', '2-1-2', 'Controla el movimiento.'),
           ('Curl femoral sentado', '3', '12', '6/10', '60 s', '2-1-2', 'Sin rebotes.'),
           ('Puente de glúteo', '3', '15\n(3 s arriba)', '6/10', '45 s', '2-1-2', 'Aprieta glúteos.'),
           ('Abducción lateral\nde cadera', '3', '12 por lado', '6/10', '45 s', '2-1-2', 'Evita rotar el tronco.')]),
         ('Fase 3. Fuerza y retorno funcional (Semanas 5–6)', 'Preparar el pie para saltar.', (110, 200, 225),
          [('Elevación de talones\nbilateral', '3', '12', '6–7/10', '45 s', '2-1-2', 'En suelo plano.'),
           ('Step-up bajo\n(20–30 cm)', '3', '10 por pierna', '6–7/10', '60 s', '2-1-2', 'Controla rodilla y pie.'),
           ('Equilibrio monopodal', '3', '30 s por pierna', '6/10', '45 s', 'Estático', 'Mantén el trípode del pie.'),
           ('Pogo jumps (suave)', '3', '10 contactos', '5–6/10', '45 s', '—', 'Solo si no hay dolor.')])]
def img_fases(path=G + '/rt_fases.png'):
    W, H = 1224, 1150; im = Image.new('RGB', (W, H), 'white'); d = ImageDraw.Draw(im); navy = (16, 42, 92)
    d.rectangle((0, 0, W, 118), fill=navy); d.text((420, 26), 'Plan de Entrenamiento en Gimnasio', font=F(FB, 30), fill='white'); d.text((420, 68), 'Readaptación del pie', font=F(FR, 24), fill='white')
    d.rounded_rectangle((30, 135, 1000, 205), 30, fill=(252, 236, 200)); d.text((110, 150), 'Frecuencia', font=F(FB, 18), fill=navy); d.text((110, 174), '3 sesiones por semana', font=F(FR, 16), fill=navy)
    xs = [15, 205, 395, 478, 650, 798, 895, 998, 1209]; heads = ['Ejercicio', 'Imagen', 'Series', 'Repeticiones / Tiempo', 'Intensidad (RPE)', 'Descanso', 'Tempo', 'Observaciones']
    y = 225; rnd = random.Random(4)
    for title, sub, col, rows in FASES:
        d.rounded_rectangle((15, y, 530, y + 36), 14, fill=col); d.rectangle((530, y, W - 15, y + 36), fill=(205, 232, 250))
        d.text((30, y + 7), title, font=F(FS, 19), fill='white'); d.text((555, y + 8), sub, font=F(FS, 15), fill=navy)
        y += 42; d.rectangle((15, y, W - 15, y + 34), fill=navy)
        for i, h in enumerate(heads): f = F(FB, 15); w = d.textlength(h, font=f); d.text(((xs[i] + xs[i + 1]) / 2 - w / 2, y + 8), h, font=f, fill='white')
        for x in xs[1:-1]: d.line((x, y, x, y + 34), fill='white', width=1)
        y += 34
        for r in rows:
            rh = 46; cells = [r[0], None] + list(r[1:])
            for i, c in enumerate(cells):
                if c is None:   # «foto»: formas de color, sin texto
                    for k in range(3): x0 = xs[1] + 30 + rnd.randint(0, 90); d.ellipse((x0, y + 6 + rnd.randint(0, 10), x0 + 46, y + 38), fill=(rnd.randint(150, 235), rnd.randint(150, 215), rnd.randint(140, 200)))
                    d.rectangle((xs[1] + 60, y + 24, xs[1] + 150, y + 34), fill=(40, 120, 220)); continue
                lines = c.split('\n'); f = F(FS if i == 0 else FR, 15); lh = 17; ty = y + rh / 2 - lh * len(lines) / 2
                for k, ln in enumerate(lines):
                    w = d.textlength(ln, font=f); x = xs[i] + 13 if i in (0, 7) else (xs[i] + xs[i + 1]) / 2 - w / 2
                    d.text((x, ty + k * lh), ln, font=f, fill=(20, 30, 50))
            for x in xs: d.line((x, y, x, y + rh), fill=(120, 130, 150), width=1)
            y += rh; d.line((15, y, W - 15, y), fill=(120, 130, 150), width=1)
        y += 16
    d.rounded_rectangle((15, y + 6, 340, y + 110), 10, fill=navy); d.text((80, y + 20), 'Criterios de Progresión', font=F(FB, 19), fill='white'); d.text((60, y + 52), 'Dolor ≤ 2/10 durante el ejercicio', font=F(FR, 14), fill='white')
    d.rounded_rectangle((356, y + 6, 606, y + 110), 10, fill=(252, 236, 200)); d.text((418, y + 20), 'Reglas de Dolor', font=F(FB, 19), fill=navy); d.text((400, y + 52), '0–2/10: continuar', font=F(FR, 14), fill=navy)
    im.save(path); return path

# 3) Captura sencilla: dos días, sin cuadrícula, con otros encabezados
DIAS = [('DÍA 1 - PIERNA', [('Sentadilla trasera', '4', '8-10', '2 min', 'Baja controlado'), ('Prensa inclinada', '3', '12', '90 s', ''), ('Peso muerto rumano', '3', '10', '90 s', 'Espalda neutra'),
                            ('Zancadas caminando', '3', '12 por lado', '60 s', ''), ('Elevación de talones', '4', '15', '45 s', 'Pausa arriba'), ('Plancha frontal', '3', '40 s', '45 s', '')]),
        ('DÍA 2 - EMPUJE', [('Press de banca', '4', '6-8', '2 min', ''), ('Press militar', '3', '8-10', '90 s', 'Sin arquear'), ('Fondos en paralelas', '3', '10', '90 s', ''),
                            ('Elevaciones laterales', '3', '15', '45 s', ''), ('Extensión de tríceps', '3', '12', '60 s', 'Codos fijos')])]
def img_simple(path=G + '/rt_simple.png', heads=('Ejercicio', 'Series', 'Reps', 'Descanso', 'Notas'), days=DIAS, W=1080):
    H = 150 + sum(110 + 58 * len(r) for _, r in days); im = Image.new('RGB', (W, H), (250, 250, 250)); d = ImageDraw.Draw(im)
    d.text((40, 40), 'Rutina de fuerza', font=F(FB, 44), fill=(15, 15, 15)); xs = [40, 430, 560, 720, 860]; y = 130
    for title, rows in days:
        d.text((40, y), title, font=F(FB, 30), fill=(15, 15, 15)); y += 52
        for i, h in enumerate(heads): d.text((xs[i], y), h, font=F(FS, 24), fill=(110, 110, 118))
        y += 44
        for k, r in enumerate(rows):
            if k % 2 == 0: d.rectangle((28, y - 8, W - 28, y + 46), fill=(240, 240, 242))
            for i, c in enumerate(r): d.text((xs[i], y + 4), c, font=F(FR, 25), fill=(20, 20, 24))
            y += 58
        y += 14
    im.save(path); return path
# 4) La misma captura como foto: algo girada, movida y comprimida
def img_foto(path=G + '/rt_foto.jpg'):
    im = Image.open(img_simple()).convert('RGB'); bg = Image.new('RGB', (im.width + 120, im.height + 120), (188, 184, 176)); bg.paste(im, (60, 60))
    bg = bg.rotate(1.1, resample=Image.BICUBIC, fillcolor=(188, 184, 176)).filter(ImageFilter.GaussianBlur(0.8)); bg = Image.blend(bg, Image.new('RGB', bg.size, (120, 120, 120)), 0.12)
    bg.save(path, quality=62); return path
# 5) Lista sin tabla
LISTA = ['Rutina A - Torso', '1. Press de banca 4x8-10', '2. Remo con barra: 4 x 10', '3. Press militar 3x12, descanso 90 s', '4. Curl de bíceps 3 x 12-15', '5. Plancha 3x40 s',
         'Rutina B - Pierna', '1. Sentadilla 5x5', '2. Peso muerto rumano 3x10', '3. Zancadas 3x12 por lado', '4. Elevación de talones 4x15']
def img_lista(path=G + '/rt_lista.png'):
    im = Image.new('RGB', (900, 90 + 62 * len(LISTA)), 'white'); d = ImageDraw.Draw(im); y = 40
    for ln in LISTA:
        t = ln.startswith('Rutina'); d.text((50, y + (16 if t else 0)), ln, font=F(FB if t else FR, 34 if t else 30), fill=(10, 10, 10)); y += 78 if t else 58
    im.save(path); return path
# 6) PDF escaneado: una página que es solo una imagen
def pdf_scan(path=G + '/rt_scan.pdf'):
    src = img_simple(); im = Image.open(src); c = rcanvas.Canvas(path, pagesize=letter); w = 520; h = w * im.height / im.width
    c.drawImage(src, 46, 792 - 50 - h, width=w, height=h); c.save(); return path
# 7) PDF en inglés con «Sets x Reps» en una sola columna y RIR
SR = [('Back squat', '4 x 6-8', '2', '2-3 min', 'Brace hard'), ('Romanian deadlift', '3 x 10', '1-2', '90 s', ''), ('Walking lunge', '3 x 12', '2', '60 s', 'Per side'), ('Leg curl', '3 x 12-15', '1', '60 s', ''), ('Plank', '3 x 45 s', '', '45 s', '')]
def pdf_sr(path=G + '/rt_sr.pdf'):
    c = rcanvas.Canvas(path, pagesize=letter); c.setFont('Helvetica-Bold', 16); c.drawString(60, 730, 'Lower body workout'); y = 690; xs = [60, 230, 320, 380, 460]
    c.setFont('Helvetica-Bold', 10)
    for i, h in enumerate(('Exercise', 'Sets x Reps', 'RIR', 'Rest', 'Notes')): c.drawString(xs[i], y, h)
    c.setFont('Helvetica', 10); y -= 20
    for r in SR:
        for i, v in enumerate(r): c.drawString(xs[i], y, v)
        y -= 18
    c.save(); return path
# 8) Tabla larga que sigue en la segunda página sin repetir el encabezado
def pdf_2pag(path=G + '/rt_2pag.pdf', n=44):
    c = rcanvas.Canvas(path, pagesize=letter); y = 720; xs = [60, 300, 370, 450]
    c.setFont('Helvetica-Bold', 10)
    for i, h in enumerate(('Ejercicio', 'Series', 'Repeticiones', 'Descanso')): c.drawString(xs[i], y, h)
    c.setFont('Helvetica', 10); y -= 20
    for k in range(n):
        if y < 70: c.showPage(); c.setFont('Helvetica', 10); y = 740
        for i, v in enumerate(('Ejercicio de prueba ' + chr(65 + k % 26) + str(k + 1), str(2 + k % 3), str(8 + k % 5), '%d s' % (45 + 15 * (k % 3)))): c.drawString(xs[i], y, v)
        y -= 16
    c.save(); return path
if __name__ == '__main__':
    for f in (pdf_orden, img_fases, img_simple, img_foto, img_lista, pdf_scan, pdf_sr, pdf_2pag): print(f())
