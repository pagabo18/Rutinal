#!/usr/bin/env python3
"""Genera assets/web/ex3d_map.js: qué ejercicios de Rutinal tienen animación 3D y sus datos.

    python3 tools/ex3d/map.py <carpeta del repo talktofit-3d-exercises>

Lee su data/catalog.json (solo datos: nombres, músculos y errores comunes), las equivalencias
de pairs.py y las traducciones de labels.py. También escribe tools/ex3d/labels.tsv para
tools/i18n/add.py. El repo de origen no se ejecuta ni se copia: los movimientos se descargan
de internet al abrir un ejercicio, fijados al commit COMMIT.
"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from pairs import PAIRS
from labels import MUSCLES, MISTAKES

# Copia propia (fork) de https://github.com/cihataykas/talktofit-3d-exercises: si el original se borra o
# reescribe su historial, los archivos siguen aquí. Para mudarlos a otro servidor basta cambiar `base`.
OWNER_REPO = 'pagabo18/talktofit-3d-exercises'
COMMIT = '61230a8e997d0199d31db7978fc77ba22f13c1dd'  # v2.2.4
WEB = os.path.join(HERE, '..', '..', 'assets', 'web')

if len(sys.argv) != 2:
    sys.exit(__doc__)
cat = {c['name']: c for c in json.load(open(os.path.join(sys.argv[1], 'data', 'catalog.json'), encoding='utf-8'))}
src = open(os.path.join(WEB, 'gym_db.js'), encoding='utf-8').read()
db = {d['n']: d for d in json.loads(src[src.index('['):src.rindex(']') + 1])}

miss = [k for k in PAIRS if k not in db] + [v for v in PAIRS.values() if v not in cat]
if miss:
    sys.exit('Nombres que no existen: %r' % miss)
used = sorted(set(PAIRS.values()), key=lambda n: cat[n]['id'])
M = sorted({m['name'] for n in used for m in cat[n]['muscles']})
L = sorted({m['label'] for n in used for m in cat[n]['mistakes']})
miss = [m for m in M if m not in MUSCLES] + [l for l in L if l not in MISTAKES]
if miss:
    sys.exit('Falta traducir en labels.py: %r' % miss)

ex = {}
for n in used:
    c = cat[n]
    ex[c['id']] = [
        c['name'],
        [[M.index(m['name']), round(m['share'], 2)] for m in c['muscles']],
        [[m['id'], m['region'], L.index(m['label'])] for m in c['mistakes']],
    ]
mp = {db[k]['i']: cat[v]['id'] for k, v in sorted(PAIRS.items())}
out = {
    'base': 'https://raw.githubusercontent.com/%s/%s/data' % (OWNER_REPO, COMMIT),
    'M': [MUSCLES[m][0] for m in M],
    'L': [MISTAKES[l][0] for l in L],
    'ex': ex,
    'map': mp,
}
head = ('// Generado por tools/ex3d/map.py — no editar a mano.\n'
        '// Ejercicios de Rutinal que tienen animación 3D (TalktoFit 3D Exercises, MIT) y sus datos.\n'
        '// base: de dónde se descargan los movimientos (commit fijo). M: músculos. L: errores comunes.\n'
        '// ex: id 3D → [nombre en inglés, [[músculo, fuerza 0–1]…], [[forma, zona del cuerpo, error]…]]\n'
        '// map: id del ejercicio en gym_db.js → id 3D.\n')
with open(os.path.join(WEB, 'ex3d_map.js'), 'w', encoding='utf-8') as f:
    f.write(head + 'window.EX3D_MAP = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
with open(os.path.join(HERE, 'labels.tsv'), 'w', encoding='utf-8') as f:
    f.write('# Generado por map.py: español, inglés, portugués (BR), francés\n')
    for en, (es, pt, fr) in list(MUSCLES.items()) + list(MISTAKES.items()):
        if en in M or en in L:
            f.write('\t'.join([es, en, pt, fr]) + '\n')
print('%d ejercicios de Rutinal -> %d animaciones, %d músculos, %d errores' % (len(mp), len(ex), len(M), len(L)))
