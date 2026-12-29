# Ejercicios en 3D

Rutinal muestra «Ver en 3D» en la ficha de los ejercicios que tienen animación en
[TalktoFit 3D Exercises](https://github.com/cihataykas/talktofit-3d-exercises) (MIT).

| Archivo | Qué es |
| --- | --- |
| `player/` | El reproductor web de ese proyecto, copiado sin cambios (commit `61230a8`), con su licencia. |
| `entry.ts`, `package.json` | Lo empaquetan junto con three.js en `assets/web/lib/ex3d/player.js`. |
| `pairs.py` | Equivalencias, hechas a mano, entre los ejercicios de Rutinal y los animados. |
| `labels.py` | Músculos y errores comunes traducidos (es, pt-BR, fr). |
| `map.py` | Genera `assets/web/ex3d_map.js` y `labels.tsv` (para `tools/i18n/add.py`). |

Los movimientos, los cuerpos y las máquinas (~300 MB en total) **no** van en este repo ni en la app:
se descargan al abrir un ejercicio desde `raw.githubusercontent.com`, fijados a un commit (`COMMIT` en `map.py`).
Salen de una copia propia del repo ([pagabo18/talktofit-3d-exercises](https://github.com/pagabo18/talktofit-3d-exercises), un fork
sin cambios), para no depender de que el original siga publicado. Ese fork no se debe borrar ni sincronizar a la fuerza:
la app pide los archivos de ese commit.

## Volver a generar

```bash
cd tools/ex3d && npm ci --ignore-scripts && npm run build      # player.js
git clone --depth 1 https://github.com/pagabo18/talktofit-3d-exercises /tmp/ttf
python3 tools/ex3d/map.py /tmp/ttf                             # ex3d_map.js y labels.tsv
python3 tools/i18n/add.py tools/ex3d/labels.tsv && python3 tools/i18n/gen.py
```

Para agregar un ejercicio: una línea en `pairs.py` (y, si trae un músculo o un error nuevo, su traducción en `labels.py`).
Solo se empareja cuando el movimiento y el equipo son los mismos.
