# Escáner en iPhone: Safari no trae BarcodeDetector (o lo trae roto), así que se usa ZXing (WebAssembly) local.
# Cámara falsa de Chrome con un EAN-13; también: foto del código, permiso negado y navegador sin cámara.
import os, sys
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
MEDIA = os.environ.get('SCAN_MEDIA', '/tmp/t')
if not os.path.exists(MEDIA + '/ean.y4m'):
    import subprocess; subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scan_media.py'), MEDIA], check=True)
CODE = open(MEDIA + '/code.txt').read().strip()
IOS_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
SEED = "localStorage.setItem('rutinal_lang','es');"
# Open Food Facts falso: responde el producto del código
def off(route):
    u = route.request.url
    if 'openfoodfacts.org/api' in u and CODE in u:
        return route.fulfill(status=200, content_type='application/json', body='{"status":1,"product":{"code":"%s","product_name":"Galletas de prueba","brands":"Marca","nutriments":{"energy-kcal_100g":450,"proteins_100g":6,"carbohydrates_100g":70,"fat_100g":16}}}' % CODE)
    return sb.handle(route)
def start(p, args, ua=IOS_UA, perms=('camera',)):
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'] + args)
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es', user_agent=ua, permissions=list(perms))
    pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('**/*', off); pg.add_init_script(SEED); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg, 'ana', 'secreta1', False); pg.wait_for_timeout(500)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.click('nav button[data-tab="comida"]'); pg.wait_for_timeout(500)
    return b, pg, errs
with sync_playwright() as p:
    # 1) iPhone con BarcodeDetector «roto» (existe pero no detecta nada): se usa ZXing y sí lee
    b, pg, errs = start(p, ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--use-file-for-fake-video-capture=' + MEDIA + '/ean.y4m'])
    pg.evaluate("(() => { window.BarcodeDetector = class { static async getSupportedFormats(){ return ['ean_13'] } async detect(){ return [] } }; })()")
    check('se reconoce como iPhone', pg.evaluate("IS_IOS"))
    reqs = []; pg.on('request', lambda r: reqs.append(r.url))
    pg.evaluate("window._hs = handleScannedBarcode; window._bc = null; handleScannedBarcode = bc => { window._bc = bc; }")
    pg.click('#food-scan-btn'); pg.wait_for_timeout(300)
    check('abre la cámara en vivo, con foto y código a mano', pg.locator('#scan-video').count() == 1 and pg.locator('#scan-photo').count() == 1 and pg.locator('#manual-barcode').count() == 1)
    try: pg.wait_for_function("window._bc", timeout=15000)
    except Exception: pass
    check('lee el EAN-13 del video', pg.evaluate("window._bc") == CODE, pg.evaluate("window._bc"))
    pg.evaluate("handleScannedBarcode = window._hs; closeSheet()"); pg.wait_for_timeout(400)
    pg.click('#food-scan-btn'); pg.wait_for_timeout(250); pg.screenshot(path='/tmp/t/scan_ios_live.png')
    try: pg.wait_for_function("document.getElementById('sheet-title').textContent.includes('Galletas') || !!document.querySelector('#portion-name, .portion-head')", timeout=15000); got = True
    except Exception: got = False
    tx = pg.inner_text('#sheet')
    check('lee el código con la cámara y abre el producto', got and 'Galletas de prueba' in pg.content(), tx[:80].replace('\n', ' | '))
    check('usa el lector local (sin CDN)', any('lib/barcode/zxing_reader.wasm' in u for u in reqs) and not any('jsdelivr' in u for u in reqs), [u for u in reqs if 'wasm' in u or 'jsdelivr' in u])
    check('apaga la cámara al terminar', pg.evaluate("_webScanStream === null"))
    check('sin errores', not errs, errs[:3]); b.close()

    # 2) Permiso de cámara negado: explica cómo permitirla y deja tomar foto del código
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es', user_agent=IOS_UA); pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('**/*', off); pg.add_init_script(SEED + "navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('no','NotAllowedError'));")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700); login(pg, 'ana', 'secreta1', False); pg.wait_for_timeout(500)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.click('nav button[data-tab="comida"]'); pg.wait_for_timeout(500)
    pg.click('#food-scan-btn'); pg.wait_for_timeout(900)
    st = pg.inner_text('#scan-status')
    check('permiso negado: dice cómo permitir la cámara en el iPhone', 'Ajustes' in st and 'Cámara' in st and not pg.locator('.scan-box').is_visible(), st)
    pg.screenshot(path='/tmp/t/scan_ios_denied.png')
    pg.set_input_files('#scan-photo', MEDIA + '/nocode.jpg'); pg.wait_for_timeout(2500)
    check('foto sin código: lo dice y no truena', 'No se vio un código' in pg.inner_text('#scan-status'), pg.inner_text('#scan-status'))
    pg.set_input_files('#scan-photo', MEDIA + '/ean_photo.jpg')
    try: pg.wait_for_function("document.documentElement.innerHTML.includes('Galletas de prueba')", timeout=15000); got = True
    except Exception: got = False
    check('foto del código (girada): lo lee y abre el producto', got)
    check('sin errores', not errs, errs[:3]); b.close()

    # 3) Navegador sin cámara en vivo (p. ej. dentro de otra app): foto o código a mano
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, locale='es', user_agent=IOS_UA); pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('**/*', off); pg.add_init_script(SEED + "Object.defineProperty(navigator,'mediaDevices',{value:undefined});")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700); login(pg, 'ana', 'secreta1', False); pg.wait_for_timeout(500)
    pg.evaluate("try{closeSheet()}catch(e){}"); pg.click('nav button[data-tab="comida"]'); pg.wait_for_timeout(500)
    pg.click('#food-scan-btn'); pg.wait_for_timeout(600)
    check('sin cámara en vivo: ofrece foto y código a mano', not pg.locator('.scan-box').is_visible() and pg.locator('.scan-photo').is_visible() and pg.locator('#manual-barcode').is_visible(), pg.inner_text('#scan-status'))
    pg.fill('#manual-barcode', CODE); pg.click('#manual-scan-btn')
    try: pg.wait_for_function("document.documentElement.innerHTML.includes('Galletas de prueba')", timeout=10000); got = True
    except Exception: got = False
    check('código a mano: abre el producto', got)
    check('sin errores', not errs, errs[:3]); b.close()
print('escáner iPhone:', sum(ok), '/', len(ok)); sys.exit(0 if all(ok) else 1)
