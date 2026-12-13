# El service worker guarda para usar sin conexión todo lo que la app carga de su propio sitio:
# cada archivo de SHELL existe, y la librería para leer PDFs (lib/pdfjs) está en la lista.
# No abre navegador: lee sw.js e index.html.
import os, re, sys
ok = []
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ') + name, extra)
WEB = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'web')
sw = open(os.path.join(WEB, 'sw.js'), encoding='utf-8').read()
html = open(os.path.join(WEB, 'index.html'), encoding='utf-8').read()
shell = re.findall(r"'(\./[^']*)'", sw[sw.index('const SHELL'):sw.index('];', sw.index('const SHELL'))])
falta = [f for f in shell if f != './' and not os.path.isfile(os.path.join(WEB, f[2:]))]
check('todo lo que está en SHELL existe (si falta uno, la instalación del caché falla entera)', shell and not falta, falta)
pdf = sorted(set(re.findall(r"'(lib/pdfjs/[^']+)'", html)))
check('la app carga la librería de PDF de su propio sitio', pdf == ['lib/pdfjs/pdf.min.js', 'lib/pdfjs/pdf.worker.min.js'], pdf)
fuera = [f for f in pdf if './' + f not in shell]
check('la librería de PDF está en SHELL: importar un PDF funciona sin conexión', not fuera, fuera)
check('sin repetidos en SHELL', len(shell) == len(set(shell)))
print('caché sin conexión:', sum(ok), '/', len(ok)); sys.exit(0 if all(ok) else 1)
