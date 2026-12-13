# Soltar un PDF en la compu: zona para soltar en Biblioteca y en la ficha del atleta (Plan).
# Soltar un archivo fuera de la zona no debe abrirlo en la pestaña (eso saca al usuario de la app).
import base64, datetime, os
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
os.makedirs('/tmp/t', exist_ok=True)
PDF = '/tmp/t/Programa_soltado.pdf'
W, H = A4
c = canvas.Canvas(PDF, pagesize=A4); y = H - 70
for dn, title, exs in [(1, 'Torso', ['Press de banca con barra', 'Remo con barra']), (2, 'Pierna', ['Sentadilla con barra', 'Peso muerto rumano'])]:
    c.setFont('Helvetica-Bold', 10); c.drawString(60, y, 'Día %d: %s' % (dn, title)); y -= 16
    for cx, tx in [(60, 'Ejercicio'), (280, 'Series'), (330, 'Reps'), (385, 'RIR')]: c.setFont('Helvetica', 9); c.drawString(cx, y, tx)
    y -= 14
    for n in exs:
        for cx, tx in [(60, n), (288, '3'), (328, '8 a 10'), (388, '2')]: c.setFont('Helvetica', 9); c.drawString(cx, y, tx)
        y -= 13
    y -= 18
c.save()
B64 = base64.b64encode(open(PDF, 'rb').read()).decode()
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
T = datetime.date.today()
K = lambda n: (T - datetime.timedelta(days=n)).isoformat()
sb.add('gabo', 'secreta9', True, ['coach', 'nutriologo'], 'Gabo'); G = sb.users['gabo']['id']
sb.add('lau', 'secreta9', False, [], 'Laura'); U = sb.users['lau']['id']
for r in ['coach', 'nutriologo']:
    sb.links.append({'id': 'L' + r, 'spec': G, 'client': U, 'role': r, 'status': 'active', 'code': None, 'accepted_at': K(40) + 'T12:00:00Z', 'created_at': K(40) + 'T12:00:00Z'})
RT = {'id': 'asg_a1', 'name': 'Pierna A', 'exercises': [{'id': 'e1', 'name': 'Sentadilla', 'sets': [{'count': 3, 'reps': '8'}]}]}
TB = sb.tables; TB['assignments'] = []
TB['templates'] = [{'id': 't0', 'owner_id': G, 'kind': 'routine', 'name': 'Pierna A', 'payload': RT, 'updated_at': K(1) + 'T12:00:00Z', 'created_at': K(1) + 'T12:00:00Z'}]
# Suelta un archivo sobre el elemento `sel` como lo hace el navegador (dragover + drop con dataTransfer)
DROP = """([sel, b64, name, type]) => {
  const bin = atob(b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  const dt = new DataTransfer(); dt.items.add(new File([u8], name, { type }));
  const tgt = document.querySelector(sel); if (!tgt) return { missing: sel };
  const over = new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt });
  const drop = new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt });
  tgt.dispatchEvent(over); tgt.dispatchEvent(drop);
  return { over: over.defaultPrevented, drop: drop.defaultPrevented };
}"""
SHEET = "document.getElementById('sheet').classList.contains('show')"
def boot(b, user, spec, **ctx):
    pg = b.new_context(locale='es', **ctx).new_page(); pg.errs = []
    pg.on('pageerror', lambda e: pg.errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es')")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg, user, 'secreta9'); pg.wait_for_timeout(900)
    if pg.locator('#sync-later').count(): pg.click('#sync-later')
    pg.evaluate("try{closeSheet()}catch(e){}" + ("; spSetMode(true)" if spec else '')); pg.wait_for_timeout(800)
    return pg
def close(pg):
    for _ in range(2): pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(300)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = boot(b, 'gabo', True, viewport={'width': 1440, 'height': 900})
    # ---- Biblioteca ----
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1200)
    Z = '#tab-sp-templates [data-pdf-drop]'
    check('Biblioteca: hay una zona para soltar PDFs y lo dice', pg.locator(Z).count() == 1 and pg.locator(Z).is_visible() and 'arrastra' in pg.inner_text(Z).lower(), pg.locator(Z).count())
    r = pg.evaluate(DROP, ['nav', B64, 'rutina.pdf', 'application/pdf']); pg.wait_for_timeout(500)
    check('soltar fuera de la zona no saca de la app (el navegador no abre el archivo)', r.get('over') and r.get('drop'), r)
    check('soltar fuera de la zona no importa nada', not pg.evaluate(SHEET))
    r = pg.evaluate(DROP, [Z, base64.b64encode(b'hola').decode(), 'notas.txt', 'text/plain']); pg.wait_for_timeout(500)
    toast = pg.evaluate("(document.querySelector('#toast.show')||{}).textContent||''")
    check('soltar algo que no es PDF avisa y no importa', r.get('drop') and not pg.evaluate(SHEET) and 'PDF' in toast, [r, toast])
    r = pg.evaluate(DROP, [Z, B64, 'Programa_soltado.pdf', 'application/pdf']); pg.wait_for_timeout(3500)
    txt = pg.inner_text('#sheet-body') if pg.evaluate(SHEET) else ''
    check('soltar un PDF en la zona abre la vista previa del importador', r.get('drop') and pg.locator('#pp-name').count() == 1 and 'Día 2 · Pierna' in txt, [r, txt[:80]])
    if pg.locator('#pp-name').count(): pg.click('#sheet-save'); pg.wait_for_timeout(1500)
    names = [x['name'] for x in TB['templates']]
    check('y al guardar quedan las plantillas', names[1:] == ['Programa soltado · Día 1 · Torso', 'Programa soltado · Día 2 · Pierna'], names)
    close(pg)
    try:
        with pg.expect_file_chooser(timeout=3000) as fc: pg.click(Z, timeout=3000)
        picked = True
    except Exception: picked = False
    check('un clic en la zona abre el selector de archivos', picked)
    # ---- Ficha del atleta → Plan ----
    pg.click('nav button[data-tab="sp-clients"]'); pg.wait_for_timeout(1200)
    pg.locator('#tab-sp-clients .sp-row-n', has_text='Laura').first.click(); pg.wait_for_timeout(1800)
    pg.click('#tab-sp-clients [data-sp-t="plan"]'); pg.wait_for_timeout(800)
    ZF = '#tab-sp-clients [data-pdf-drop]'
    check('Ficha → Plan: hay una zona para soltar PDFs', pg.locator(ZF).count() == 1 and pg.locator(ZF).is_visible(), pg.locator(ZF).count())
    n0 = len(TB['templates'])
    r = pg.evaluate(DROP, [ZF, B64, 'Fase_2.pdf', 'application/pdf']); pg.wait_for_timeout(3500)
    txt = pg.inner_text('#sheet-body') if pg.evaluate(SHEET) else ''
    check('Ficha: soltar un PDF abre la vista previa', r.get('drop') and pg.locator('#pp-name').count() == 1 and 'Día 1 · Torso' in txt, [r, txt[:80]])
    if pg.locator('#pp-name').count(): pg.click('#sheet-save'); pg.wait_for_timeout(1800)
    txt = pg.inner_text('#sheet-body') if pg.evaluate(SHEET) else ''
    check('Ficha: al guardar sigue en la biblioteca «Para: Laura» con lo importado', len(TB['templates']) == n0 + 2 and 'Laura' in txt and 'Fase 2 · Día 1 · Torso' in txt, [len(TB['templates']) - n0, txt[:80]])
    close(pg)
    check('sin errores', not pg.errs, pg.errs[:3])
    pg.context.close()
    # ---- Teléfono (pantalla táctil): no se ofrece arrastrar ----
    pg = boot(b, 'gabo', True, viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True)
    pg.click('nav button[data-tab="sp-templates"]'); pg.wait_for_timeout(1200)
    zc = pg.locator(Z).count()
    check('teléfono: la zona para soltar no se muestra y sigue el botón Importar PDF', (zc == 0 or not pg.locator(Z).first.is_visible()) and pg.locator('#tp-rx-pdf').is_visible(), zc)
    check('teléfono: sin errores', not pg.errs, pg.errs[:3])
    b.close()
print('soltar pdf:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
