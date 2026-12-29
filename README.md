# Rutinal

App Android local-first para organizar tu día, tus hábitos, tu Pomodoro y tu nutrición. Fork limpio de Organizame, sin widgets ni sync con Google Calendar. WebView + puente nativo.

**Versión actual: v1.9.7** (versionCode 20)

## Qué incluye

### Hoy
Card del bloque activo con progreso, hidratación (0/8 vasos), racha global y siguiente bloque.

### Hábitos
Por categoría con racha, weekly achievements y estadísticas de 30 días.
**Hábito automático "Cumplí mi meta nutricional"**: se marca solo al final del día si tus totales caen dentro de tu tolerancia configurada (strict / balanced / flex). Cuenta hacia tu racha global.

### Pomodoro
Timer con historial por categoría.

### Comida (mejorado en v1.5)
- **Anillos concéntricos** de kcal, proteína, carbos y grasa con % vs meta
- Estado **over-goal >100%** con pulso animado
- **Base local de ~680 alimentos** (huevo, claras, cortes de carne, platillos mexicanos...) con macros USDA (cortes de carne, quesos, comida rápida, dulces y platillos mexicanos, bebidas): resultados instantáneos y sin conexión
- **Búsqueda local + USDA + Open Food Facts en paralelo** (Foundation, SR Legacy, FNDDS + Branded), con traducción ES→EN de frases ("clara de huevo" → "egg white")
- Badges LOCAL / USDA / OFF en cada resultado
- **Escáner de código de barras**: nativo (CameraX + ML Kit) en el build Gradle, y **escáner web con la cámara del WebView** (BarcodeDetector) como fallback universal; entrada manual como último recurso
- **Barcode**: OFF primero, USDA GTIN (coincidencia exacta) como fallback
- **Mis platillos**: guarda combinaciones frecuentes
- **v1.8**: copiar comidas de ayer, tendencias (kcal 14 días, promedios, peso), porciones naturales (pieza/taza/cucharada), fotos en tus alimentos, pausa de racha (vacaciones), correlaciones hábitos×nutrición, Pomodoro hereda la categoría del bloque, recordatorio de comida, respaldo automático semanal, abrir JSON compartidos, widget de hábitos y Hábitos en dos columnas en plegables
- **v1.9**: 4 widgets rediseñados con modo oscuro (Ahora con progreso, Hábitos interactivo con toggles, Comida con kcal/macros, Pomodoro con cuenta regresiva en vivo y play/pausa) + modo Temporizador en la pestaña Pomo
- **Metas editables (v1.7)**: cálculo con Mifflin-St Jeor / Katch-McArdle, proteína ISSN, panel de evidencia, y override manual de kcal y macros
- **Mis alimentos (v1.6)**: crea alimentos propios con macros y categoría, renombra los que no tienen foto, y compártelos/impórtalos en JSON entre dispositivos
- Editor de porción con macros por gramo

### Gym
- **Rutinas** con ejercicios, circuitos (mismo número = alternar), series×reps por bloque (`2x10-15, 1x15-20`), RIR, RPE, tempo, descanso y notas
- **Importar PDF del coach**: lee la tabla (Circuito / Ejercicio / Series/Reps / Peso), las indicaciones (objetivo, calentamiento, descanso, cadencia) y recorta la foto de cada ejercicio del PDF. Usa pdf.js 3.11 (`lib/pdfjs`, Apache-2.0) en el hilo principal para funcionar en el WebView
- **Semana**: asigna una rutina a cada día y la pestaña muestra la de hoy
- **Registro de cargas** por serie (kg × reps, ✓), "última vez", temporizador de descanso, alternancia automática en circuitos, historial y "Compartir cargas" para mandárselas al coach
- **Seguimiento (criterios de fisioterapia)**: frecuencia, intensidad (%1RM con 1RM estimado por Epley, RIR, RPE) y volumen; descanso 2–3 min; densidad (kg/min); dolor por ejercicio y por sesión con escala NPRS y fatiga con RPE; "¿cómo te sentiste?" al terminar; sugerencia de progresar / mantener / regresar (cada 2–3 semanas, una sola variable) y aviso si cambias más de una variable; pantalla de Progreso con gráficas
- **Base de ejercicios**: [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (873 ejercicios, dominio público) en `gym_db.js`, con búsqueda en español o inglés, músculos, equipo, instrucciones e imágenes inicio/fin animadas (se cachean para verlas sin conexión)

### Calendario
Vista mensual con bloques, hábitos e imprevistos.

### Editar
Bloques, hábitos, imprevistos, categorías, plan de 8 semanas, nutrición (perfil + macros + tolerancia), ajustes.

### Ajustes de nutrición
Perfil (sexo, edad, altura, peso, %grasa, actividad, objetivo), split de macros (equilibrado / alto proteína / low carb), tolerancia. Campo para pegar tu USDA API key personal.

### General
- **Modo oscuro / claro / sistema**
- **Multilenguaje**: es, en, pt-BR, fr
- **Exportar / importar / restablecer** JSON
- **Local-first**: todo vive en localStorage + SharedPreferences

## PWA (iPhone, Android y PC desde el navegador)

`assets/web` se publica en GitHub Pages como PWA instalable: manifest + service worker con modo offline. En iPhone: Safari → Compartir → "Agregar a pantalla de inicio". Requiere activar Pages en el repo (Settings → Pages → Source: GitHub Actions; el repo debe ser público en plan gratuito). La PWA no incluye widgets ni alarmas exactas (eso es exclusivo del APK).

## Estructura

```
rutinal/
├── AndroidManifest.xml
├── assets/web/
│   ├── index.html          # UI completa (HTML + CSS + JS)
│   └── i18n.js             # Traducciones runtime
├── src/com/pagabo18/rutinal/
│   ├── MainActivity.java
│   ├── WebAppInterface.java
│   ├── BarcodeScannerActivity.java   # CameraX + ML Kit
│   └── ...
├── res/
├── android-gradle/         # Proyecto Gradle para builds firmados
│   ├── build.gradle
│   ├── settings.gradle
│   └── app/
│       ├── build.gradle    # versionCode 5, versionName "1.4"
│       └── src/
├── releases/
│   ├── Rutinal-v1.4.apk    # 22 MB, firmado
│   └── Rutinal-v1.4.aab    # 12 MB, para Play Store
└── build.sh                # Script legacy (aapt manual)
```

## Build firmado v1.4

Requiere JDK 17, Android SDK build-tools 34.0.0 y Gradle 8.5.

```bash
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
export ANDROID_HOME=/ruta/a/android-sdk
export PATH=$JAVA_HOME/bin:$ANDROID_HOME/build-tools/34.0.0:$PATH

# Configura tu keystore
export RUTINAL_KEYSTORE_PATH=/ruta/a/tu-upload.keystore
export RUTINAL_KEYSTORE_PASS='tu-password'

# Copia los assets web al proyecto gradle
rm -rf android-gradle/app/src/main/assets/web
cp -r assets/web android-gradle/app/src/main/assets/web

# Build
cd android-gradle
gradle assembleRelease bundleRelease --no-daemon
```

Los artefactos salen en:
- `android-gradle/app/build/outputs/apk/release/app-release.apk`
- `android-gradle/app/build/outputs/bundle/release/app-release.aab`

## Acceso (usuario y contraseña)

La app pide iniciar sesión al abrir. Las cuentas las crea el administrador desde **Más → Ajustes → Administrar usuarios** (alta, contraseña nueva, desactivar, eliminar). No hay registro público.

- Backend: proyecto de Supabase `rutinal`, con Supabase Auth y la tabla `public.profiles` (ver `supabase/rutinal_profiles.sql`). El sistema de acceso propio que hubo antes se eliminó (`supabase/rutinal_drop_old_access.sql`).
- La sesión se guarda en el dispositivo y se verifica en línea al abrir la app; sin conexión sigue funcionando hasta 14 días. Al desactivar o eliminar un usuario, pierde el acceso en la siguiente verificación.
- Los datos de la app siguen siendo locales: el servidor solo conoce usuario, contraseña cifrada y fechas de acceso.
- Límite conocido: el código es público, así que el login frena el uso normal de la app publicada, no a quien copie y modifique el código.

## Respaldo en la nube (sincronización)

Opcional y con consentimiento (Editar → Ajustes → Cuenta → Respaldo en la nube). La app sigue leyendo y escribiendo en el dispositivo; `S.set`/`S.del` anotan qué cambió y el motor de sincronización sube esos documentos a `public.user_docs` (uno por clave y, en registros diarios, uno por día) y baja los cambios de otros dispositivos. En conflicto gana lo último que llega al servidor, por documento. Los datos locales pertenecen a una sola cuenta: si otra cuenta inicia sesión en el dispositivo, se pide borrar los datos locales antes de continuar. Esquema y permisos en `supabase/rutinal_sync_links.sql`.

## Especialistas y atletas

Editar → Ajustes → Cuenta → Especialistas y atletas. Un especialista (cuenta con especialidad de coach, nutriólogo o fisioterapeuta) genera un código de invitación; el atleta lo escribe, ve qué va a compartir y acepta. Cualquiera de los dos puede terminar el vínculo. El especialista ve a sus atletas con indicadores de los últimos 7 días (último registro, comidas, entrenamientos, dolor máximo) y una ficha de solo lectura de 30 días. Qué puede leer cada rol lo decide el servidor (`private.role_keys` y la política de `user_docs` en `supabase/rutinal_sync_links.sql`): coach → entrenamientos, rutinas y peso; nutriólogo → comidas, metas, agua y peso; fisioterapeuta → entrenamientos y rutinas.

## Modo especialista

Las cuentas con especialidad tienen arriba un selector Atleta / Especialista (y al iniciar sesión se pregunta "¿Quién eres hoy?"). El modo especialista cambia la navegación a cuatro pantallas propias, basadas en los diseños de v0: **Inicio** (atletas activos, invitaciones, avisos, actividad reciente), **Atletas** (búsqueda, lista y ficha con pestañas Planes / Progreso / Registros), **Plantillas** (biblioteca, crear y asignar) y **Notas** (conversaciones por atleta). En Ajustes → Cuenta solo queda lo del atleta: sus especialistas y el código de invitación.

## Plantillas, asignaciones y notas

El especialista guarda plantillas en Especialistas y atletas → Mis plantillas: **rutina** (una rutina de su pestaña Gym), **plan de alimentación** (el menú de un día de su pestaña Comida), **metas de nutrición** e **indicaciones**. Al asignarla a uno o varios atletas se entrega una copia (`public.assignments`); un plan o unas metas nuevas reemplazan a los anteriores del mismo especialista. El atleta las recibe al sincronizar: la rutina aparece en su Gym marcada como asignada, las metas pasan a ser su meta diaria, y el plan y las indicaciones se ven en la tarjeta "De tus especialistas" de Hoy (el plan permite registrar cada comida en el día). Cada vínculo tiene un hilo de notas. Qué puede asignar cada rol lo valida el servidor (`supabase/rutinal_templates.sql`); al terminar un vínculo se terminan sus asignaciones.

## APIs de nutrición

- **USDA FoodData Central**: `api.nal.usda.gov/fdc/v1/foods/search`. Con `DEMO_KEY` funciona con rate limit compartido; para uso intensivo registra una key gratis en [api.data.gov/signup](https://api.data.gov/signup/) y pégala en **Editar → Ajustes → USDA API key**.
- **Open Food Facts**: código de barras con `world.openfoodfacts.org/api/v3/product/{código}` (respaldo v2) y búsqueda por texto. Sin key.
- **Catálogo de México (Open Food Facts)**: `.github/workflows/off-catalog.yml` corre cada semana, filtra el volcado de OFF a los productos vendidos en México con tabla nutricional (`tools/build_off_mx.py`) y publica `off_mx.json` en la rama `off-data`. La app lo descarga una vez, lo guarda en IndexedDB y lo usa para buscar marcas en español, leer códigos de barras sin conexión y sugerir alternativas de la misma categoría. Datos © Open Food Facts, licencia ODbL.
- **Sellos NOM-051**: se calculan en el dispositivo con la tabla nutricional (Tabla 6 de la norma) y se muestran como "estimados".

## Permisos requeridos

- `INTERNET`, `VIBRATE`
- `POST_NOTIFICATIONS` (Android 13+)
- `SCHEDULE_EXACT_ALARM` / `USE_EXACT_ALARM`
- `RECEIVE_BOOT_COMPLETED`
- `CAMERA` (barcode scanner)

## Changelog

### v1.4 (jul 2026)
- Anillos concéntricos con % y estado over-goal
- Hábito automático "Cumplí mi meta nutricional"
- Búsqueda USDA estratificada + merge con OFF
- Barcode con fallback USDA GTIN
- 25+ strings i18n nuevos (es/en/pt-BR/fr)
- Fix crítico i18n: `dataset` no admite guiones → camelCase

### v1.3
- Sistema de nutrición base con perfil y macros
- Editor de porción con macros por gramo

### v1.0
- Fork limpio de Organizame sin widgets ni Google Calendar

## Licencia

MIT

## Tablero de Hoy (atleta)

Arriba de la pestaña **Hoy** hay un tablero con saludo y tres tarjetas: el entrenamiento programado (con botón *Empezar/Continuar*), la comida del día contra la meta de calorías y el peso actual (toca para registrarlo). Usa los mismos datos que Gym, Comida y el perfil de nutrición; si un nutriólogo asignó metas, se usan esas.

## Registro de entrenamiento

La pantalla de entrenamiento muestra cada ejercicio como tarjeta con tabla **Serie / carga / Reps / Hecho**, botón *+ Agregar serie* (series extra además de las prescritas), temporizador de descanso (automático al marcar una serie o manual) y *Terminar entrenamiento* siempre visible. Se conservan RIR, RPE, tempo, dolor (NPRS), esfuerzo por ejercicio, reemplazo de ejercicio y el cierre de "cómo te sentiste".

Las cargas se pueden ver en **kg o lb** (selector arriba de la pantalla, clave `gym_unit`). Los registros se guardan siempre en kg; la conversión es solo de presentación, así el especialista y el historial no cambian al alternar la unidad.

## Páginas a pantalla completa

En teléfono (menos de 640 px de ancho) las hojas que antes subían desde abajo ahora son páginas completas: flecha de regreso a la izquierda, título centrado y *Guardar* a la derecha. El botón "atrás" de Android cierra la página en vez de salir de la app (se usa una entrada del historial mientras hay una página abierta). En tableta y escritorio siguen siendo un panel centrado.

### Cargas recomendadas por serie

Cada ejercicio puede llevar `loads`: la carga recomendada de cada serie, en kg (si hay menos cargas que series, la última se repite). Se capturan en el editor de rutina ("Carga recomendada por serie") y, para un atleta concreto, desde su ficha en modo especialista: **Planes → Cargas por serie** en la rutina asignada. Eso cambia solo la copia de ese atleta (se guarda en la asignación) y su app actualiza las cargas en la siguiente consulta, sin tocar lo que ya registró. En el entrenamiento aparecen como "Carga recomendada" y como valor sugerido de cada serie.

### Plantillas de entrenamiento por categoría
`openRoutinePlans` (pro.js) muestra 35 plantillas (`RX_SPLITS`) filtrables por categoría (`RX_CATS`: hipertrofia, fuerza, definición, acondicionamiento, resistencia, potencia, descarga, movilidad, glúteo y pierna, casa y calistenia, exprés, principiantes y salud), por días a la semana y por equipo, más las rutinas por deporte. Las de descarga usan la mitad de series y RIR 4; las de acondicionamiento y resistencia guardan cada día como circuito por tiempo con sus indicaciones (`rxGoalNote`). Prueba: `tests/rxcat_test.py`.

### Ejercicios por tiempo y temporizador de la serie
Si la serie se mide en segundos (`30-45 s`, `40 s`, `1 min`) o el ejercicio es isométrico (plancha, hollow…), `gymIsTimed` cambia la fila: solo segundos y un botón de temporizador, sin kg/lb, reps, RIR ni tempo. `gymSetTimer` da 5 s para acomodarte, cuenta lo que falta de la serie y al terminar guarda los segundos (`sec`) y marca la serie (que arranca el descanso normal). Prueba: `tests/timed_test.py`.

### Ficha del atleta → Entrenos: rutinas por día y por semana
«Rutinas por día» (`spfDaysHtml`, `spfDayMap`) muestra de lunes a domingo qué rutina le toca: las tuyas (con los días de la asignación), las suyas y las de otro especialista. Al tocar un día (`spfPickDay`) eliges una de las rutinas que le asignaste o descanso; se guarda en `payload.dows` de las asignaciones y su semana de Gym se acomoda al abrir la app. «Rutinas por semana» (`spfWeeksHtml`) lista lo que registró en las últimas 8 semanas; tocar una la abre en la semana de arriba. Prueba: `tests/spdays_test.py`.

### Importar cualquier rutina: PDF o foto (dic 2026)
`assets/web/rt_import.js`. «Importar PDF o foto» (atleta y especialista) acepta PDF e imágenes y ya no depende de un formato fijo.

- **Qué reconoce**: cualquier tabla con un renglón de encabezado (Ejercicio, Orden, Imagen, Series, Repeticiones/Tiempo, Series x Reps, Carga, Intensidad/RPE/RIR, Descanso, Tempo, Observaciones/Indicaciones… en español, inglés, portugués o francés, en el orden que sea) y, si no hay tabla, listas del tipo «Sentadilla 3x12». Los dos formatos de PDF anteriores (programa por días y tabla del coach) siguen entrando por su analizador de siempre; el general se usa cuando encuentra más ejercicios.
- **Cómo** (`rtParsePages`): agrupa el texto en renglones, busca encabezados por sus palabras (`rtHeaderBands`), saca las columnas de los huecos reales del texto entre un encabezado y el siguiente, y separa los renglones de la tabla por el espacio entre ellos o, si van pegados, por la columna de series/orden; las celdas en varios renglones se juntan. Cada celda se interpreta según su columna: `10–12 (5 s contracción)`, `30 s por pierna`, `15–25 min`, `5–6/10`, `45–60 s`, `2-1-2`; lo que no es número se guarda como nota. La tabla termina donde deja de haber renglones de ejercicio.
- **Varias tablas = varias rutinas** (Fase 1, Día 2…): cada una toma el título que tiene encima, su periodo («Semanas 1–2») y su objetivo, y quedan juntas en un grupo. Una tabla que sigue en otra página sin repetir el encabezado se junta. Si un encabezado se leyó a medias, se completa con el de otra tabla del mismo documento.
- **Fotos y PDF escaneados**: el texto se lee en el teléfono con Tesseract (`assets/web/lib/ocr`: motor WASM con el binario dentro del .js y datos de español comprimidos; se cargan con `<script>` solo al usarlos, así funciona también en la app de Android, que abre desde `file://`). No se envía la imagen a ningún servidor. Pasadas: (1) la página completa, en franjas; (2) las franjas de color —encabezados y barras con letra clara—, recortadas y con el contraste estirado; (3) por tabla, el título, el encabezado y cada columna de números, borrando antes las líneas de la cuadrícula (`rtDeline`); (4) las celdas de series o repeticiones que sigan vacías, una por una. Lo que no se logra leer queda marcado en la vista previa («No pude leer…») en vez de inventarse en silencio: las series toman el valor más común de la tabla y el ejercicio se resalta.
- **Fotos de los ejercicios**: si la tabla tiene columna «Imagen», se recorta la celda de cada renglón y queda como foto del ejercicio.
- **Límites**: necesita SIMD de WebAssembly (Android actual, iOS 16.4+); si no, lo dice y pide el PDF. Lee letra impresa y derecha: no manuscrita, ni fotos muy inclinadas o de lado.
- Pruebas: `tests/rtimport_test.py` (documentos generados en `tests/rt_fixtures.py`).

### Grupos de rutinas (dic 2026)
Un grupo junta varias rutinas con sus días para no buscarlas una por una. Antes se llamaban «paquetes de semana» y solo los tenía el especialista.

**Atleta (Gym).** Clave `gym_groups` (se respalda con la cuenta): `[{ id, name, items:[{ rid, dows:[getDay…] }], createdAt }]`. Una rutina puede estar en varios grupos y cada día del grupo lleva una sola rutina.
- «Mis rutinas» muestra cada grupo como bloque que se abre (`gymGroups`, `renderGym`): su semana, «Usar esta semana» (`gymGroupUse`, deja la semana de Gym como dice el grupo y cuenta las faltas desde hoy) y «Editar grupo» (`openGymGroupEditor`). Las demás rutinas quedan en «Sin grupo».
- Debajo de la semana: «Grupo en uso» con «Cambiar» (`openGymGroupPick`), o «Guardar semana como grupo» cuando la semana no coincide con ninguno. Un grupo está en uso cuando la semana es exactamente la suya (`gymGroupActive`).
- Mientras un grupo propio está en uso, lo que cambias en la semana (un día de la tira o los días de una rutina) se guarda en él (`gymGroupFollow`).
- El editor de rutina tiene el campo «Grupo» (uno existente o «Nuevo grupo…»).
- Un PDF con programa de varios días y las plantillas o el asistente de varios días quedan guardados como grupo (`gymGroupAdd`).
- Lo que el especialista asigna como grupo llega con `payload.pkg` y se ve agrupado, con su nombre y sin edición.

**Especialista (Biblioteca).** Un grupo son plantillas de rutina con el mismo `payload.pkg` (o el mismo prefijo «Nombre · …») y sus días en `payload.dows`; sin cambios en la base de datos.
- «+ Grupo» en «Crear» y la sección «Grupos de rutinas» (`pkgSectionHtml`, pro.js). El editor (`openPkgEditor`) es una lista con casillas y los días de cada rutina (`grpPickHtml`, la misma del atleta).
- Las rutinas sueltas que marcas entran al grupo sin duplicarse (PATCH, conservan su id y el `src` de lo ya asignado); una que ya está en otro grupo se copia; al quitarla vuelve a quedar suelta. «Desagrupar» conserva las rutinas y «Eliminar grupo y sus rutinas» las borra.
- «Asignar grupo» (`openPkgAssign`) crea una asignación por rutina con sus días, opcionalmente termina las rutinas que ya le habías asignado (o les quita los días que chocan) y avisa por el chat. En la ficha del atleta, «Asignar un grupo» (`spfPickWeek`). Al crear un atleta, los grupos aparecen como programas con sus días.

Pruebas: `tests/grp_test.py` (atleta) y `tests/pkg_test.py` (especialista).

### Repertorio de rutinas por equipo (dic 2026)
El catálogo de plantillas (pro.js) pasa de 37 a 63 divisiones y de 4 a 11 equipos: **612 rutinas** contando cada división con cada equipo que la puede armar, más «Otra variante» y el cambio de ejercicio (⇄) en la vista previa.
- **Equipo** (`RX_EQUIP`): gimnasio, mancuernas, calistenia, sin equipo y los nuevos solo Smith, solo barra, gimnasio en casa (barra + mancuernas + dominadas), kettlebells, bandas, máquinas y poleas. Cada ejercicio lleva letras de equipo (`G D B K P R S T C M`) y puede tener varias; `rxOptions` ordena primero lo propio del equipo.
- **Ejercicios**: `RX_TAG_ADD` da letras nuevas a los que ya estaban; `RX_EX_ADD` y `RX_EX_ADD2` suman ~230 opciones (trapecio, aductores y antebrazo como patrones nuevos).
- **Divisiones nuevas**: culturismo (pecho-bíceps / espalda-tríceps / pierna-hombro, pecho-tríceps / espalda-bíceps, pierna dividida, un grupo por día), alta frecuencia (cuerpo completo 4 y 5 días), torso/pierna 5 y 6, empuje/tracción, potencia + hipertrofia, especialización (brazos, hombro, pecho, espalda, pierna), fuerza por levantamiento y powerbuilding, definición 5 y 6 días.
- **Solo se ofrece lo que se puede armar** (`rxFeasible`): cada día junta al menos 4 ejercicios distintos, con un básico, y la mayoría del equipo elegido. El navegador muestra el equipo como chips con su conteo.

Prueba: `tests/rxcat_test.py`.

### Calorías y macros: método 2 (dic 2026)
Auditoría del cálculo: el reposo (Mifflin-St Jeor / Katch-McArdle) estaba bien; lo que inflaba la meta era el factor de actividad de una sola pregunta («Alto» 1.725, «Atleta» 1.9), el superávit de 20% y la proteína por kilo de peso total en personas con mucha grasa. El déficit de 15% además quedaba corto.
- **Factor de actividad** (`nutriPal`): `NUTRI_NEAT` (tu día sin ejercicio: 1.35 / 1.45 / 1.60 / 1.75) + `NUTRI_TRAIN` (0 / +0.04 / +0.09 / +0.14 / +0.19). Si hay pasos de los últimos 14 días, la entrevista marca sola «Tu día» (`nutriStepsNeat`).
- **Calorías**: bajar 10 / 20 / 25% según `cutPace` (`NUTRI_PACE`), ganar +8% o +15% (`NUTRI_V2`). Piso al bajar: 1200 (mujeres) / 1500 (hombres) (`nutriKcalFloor`). El resumen dice el cambio de peso esperado por semana (`weekKg`).
- **Proteína y grasa** por kilo de un peso de referencia (`nutriRefWeight`: masa magra si hay % de grasa; peso ajustado con IMC > 27.5). Proteína 2.0 / 1.6 / 1.8 / 1.6 g/kg (máx. 40% de las kcal); grasa 0.8–1.0 g/kg dentro de 20–35% de las kcal; el resto, carbohidratos. Los repartos elegidos a mano se respetan.
- **Perfiles viejos** (sin `v: 2`) siguen con el cálculo anterior hasta que el usuario acepta «Usar el cálculo nuevo» (muestra antes y después), toca «Tu día»/«Entrenas»/«Ritmo» o rehace la entrevista.
- **Gasto real** (`nutriRealTdee`): con 21 días, ≥ 14 de comida completa y peso al inicio y al final, estima el gasto como lo comido menos el cambio de peso (7,700 kcal/kg), acotado a ±25% de la fórmula. Se ofrece como sugerencia (`tdeeReal`).

Prueba: `tests/nutri2_test.py`.

### Duración de las rutinas, vista del día y entrega (dic 2026)
- **Duración**: `routine.until` (último día). Se elige al importar un PDF, al agregar una plantilla y en el editor (`gymDurHtml`): Permanente, 1/2/4/8 semanas o una fecha. Al pasar ese día `gymExpire` la quita de la lista, la semana y los grupos (con registros queda archivada para el historial).
- **Tocar un día** de la semana abre lo que pasó ese día (`openGymDay`): estado, rutina, series con peso, volumen y tiempo. Cambiar la rutina es un botón dentro (`gymDayChange`).
- **Entrega al atleta** (`supabase/rutinal_delivery.sql`, función `athletes`): «Agregar atleta» pregunta si ya usa Rutinal; si ya tiene cuenta se invita por usuario (`rutinal_invite_user`) y le aparece sola al abrir la app. Una cuenta creada por el especialista que nadie ha abierto se marca «No ha entrado» (`seen` en `rutinal_my_links`), con aviso en la ficha y al asignar, y «Reenviar acceso» (acción `reset`, solo si la cuenta no se ha usado).
- **«Poner rutina»** (`spAssignRoutine`, pro.js): camino único del especialista en tres pasos (para quién · qué rutina · qué días), desde Inicio, Atletas y la ficha. Sirve para una rutina suelta o una semana completa; importar PDF, crear o elegir prehecha siguen en el mismo camino (`_arAfter`).

Pruebas: `tests/dur_test.py`, `tests/deliver_test.py`, `tests/put_test.py`.

### Semana: plan fijo, cambios de esta semana y lo que se hizo (dic 2026)
**Tocar un día cambia de día** (20 dic): la tarjeta de arriba pasa a ser la de ese día (`_gymDay`, `gymDayParts`): qué tocaba, qué hiciste, «Ver entrenamiento» y «Cambiar la rutina de este día», sin abrir otra página. El día elegido queda marcado en la tira, que no se mueve de su lugar al cambiar; «Volver a hoy» o tocar hoy regresa. La rutina de hoy se cambia con «Cambiar la rutina de hoy», bajo su tarjeta.

- **Plan:** `gym_schedule` (rutina por día de la semana). Solo cambia con «Cambiar el plan», el editor de la rutina o un grupo.
- **Cambios de una fecha:** `gym_week[fecha] = { rid }` (solo esa semana; `rid: null` = descanso) y `{ cov, by }` (la rutina de ese día se cubrió el día `cov` con la rutina `by`). Se respalda con la cuenta y guarda 60 días. `gymPlanId(fecha)` da la rutina que toca; la usan la tarjeta de hoy, Inicio y las faltas.
- **Tira de la semana** (`gymDayState`): verde = entrenó lo del plan; amarillo = hizo otra, la cubrió con otra o se cambió solo esta semana (muestra «→ Brazo»); rojo = pasó y no se hizo; azul = hoy. Leyenda debajo.
- **Tocar un día** pregunta «Solo esta semana» o «Cambiar el plan». Volver a la rutina del plan solo quita el cambio.
- **Sustitutas:** si hay una falta pendiente y hoy terminas una rutina distinta a la de hoy, la falta más reciente queda cubierta (`gymAutoCover`). El aviso «Te faltó» tiene «Hice otra». Un día en que entrenaste otra rutina no cuenta como falta.

Prueba: `tests/wkst_test.py`.

### Filtros de rutinas: tipo, variante, etapa y músculo (dic 2026)
Cada rutina puede llevar `meta.tipo`, `meta.variante` y `meta.etapa` (texto libre de hasta 30 letras). Se eligen en el editor de rutina, en «Clasificación»: sugeridos (`GYM_CLS_PRE`), los que ya usas u «Otro…» para escribir uno. Sirve igual para las rutinas del atleta y para las plantillas del especialista.
- **Atleta (Gym).** Desde 4 rutinas, sobre «Mis rutinas» salen los filtros que separan la lista (`gymFacetOpts`, `gymFacetBarHtml`): Tipo, Variante, Etapa y Músculo. Se combinan; con uno puesto solo se ven las rutinas que coinciden, dentro de su grupo. Si la rutina no trae tipo, cuenta su deporte o su objetivo; si no trae etapa, su periodo (así las de PDF ya se pueden filtrar). El músculo sale de los ejercicios.
- **Especialista (Biblioteca).** Los mismos filtros, solo con lo que escribiste (`strict`; el objetivo ya se filtra con las etiquetas). Filtran rutinas y grupos; cada fila muestra su tipo, variante y etapa.

Prueba: `tests/filt_test.py`.

### Plan del atleta y permiso de crear rutinas
La pestaña Plan de la ficha empieza con «Su semana» (`spfDaysHtml`): lunes a domingo con la rutina de cada día, sus ejercicios y miniaturas. Tocar un día (`spfPickDay`) abre una hoja con la rutina que tiene (editar ejercicios, cargas), las ya asignadas, la biblioteca con buscador, «Crear desde cero» (queda en ese día y en la biblioteca), «Prehechas» y descanso; un toque la deja puesta y avisa por el chat. «Asignar un grupo» (`spfPickWeek`) elige un grupo de rutinas. La asignación nueva guarda `payload.src` con la plantilla de origen.

El atleta siempre puede crear, importar (PDF) y editar sus rutinas: el permiso «Puede crear sus propias rutinas» se retiró (`gymLock()` devuelve null; la columna `links.can_own_routines` queda en la base sin uso). Si cambia un ejercicio en el entreno, el especialista lo ve como «⇄ en lugar de». Prueba: `tests/spdays_test.py`.

### Alimentación del atleta, Biblioteca e Inicio «Sin plan»
En el Plan del atleta (nutriólogo), la tarjeta «Alimentación» (`spfFoodHtml`, pro.js) junta sus metas y su plan de comidas. «Cambiar» (`spfFoodPick`) lista tus planes y metas en filas con buscador y, antes de asignar, muestra qué reemplaza y cuántas kcal cambia; «Editar» abre el editor del plan o las metas (`spfTargetsSheet`, que también crea metas a mano sin pasar por la biblioteca).

La pestaña Plantillas ahora es «Biblioteca»: botones «Crear» en chips que no se cortan, filtros que se acomodan en renglones, filas compactas (miniatura, nombre, resumen y botones chicos) y la pestaña «Grupos» con los grupos de rutinas (sus rutinas ya no salen sueltas). En Inicio, «Sin plan» lista a los atletas sin rutina (coach/fisio) o sin alimentación (nutriólogo); «Armar» abre su Plan. Pruebas: `tests/spfood_test.py`, `tests/lib_test.py`.

### La rutina asignada y su plantilla
Al asignar desde una plantilla, la asignación guarda `payload.src` (id de la plantilla) y `payload.srcAt` (su versión) con `asgWithSrc`. Si la plantilla cambia después, el Plan marca la fila con «Plantilla actualizada» (`spfSrcMark`) y la hoja de la fila ofrece «Actualizar desde «…»» (`spfSrcApply`: trae ejercicios y series, conserva días y nombre). Al editar la rutina de un atleta, el editor dice «Solo para …» y, si vino de una plantilla, ofrece «Guardar también en la plantilla». Crear una plantilla de rutina ya no menciona la pestaña Gym. Prueba: `tests/src_test.py`.

### Escáner en iPhone y auditoría UX/UI (dic 2026)
**Escáner web.** Safari no trae `BarcodeDetector` (o lo trae roto), así que `scanDetector()` usa el nativo solo fuera de iOS y, donde no hay, ZXing en WebAssembly servido desde la app (`assets/web/lib/barcode/`: `barcode-detector` 3.2.5 + `zxing-wasm` 3.1.8, MIT; `loadZxing` fija `locateFile` para no usar CDN). La hoja «Escanear código» trae cámara en vivo (enfoque continuo, zoom y linterna si el teléfono los ofrece), «Tomar foto del código» (`scanFromPhoto`) y el código a mano; `scanCamError` explica el permiso bloqueado. El APK sigue con su escáner nativo. Prueba: `tests/scan_ios_test.py` (cámara falsa de Chrome con un EAN-13 generado por `tests/scan_media.py`).

**Auditoría.** `tests/ux_audit.py` recorre 21 pantallas del atleta a 390 y 360 px y cuenta objetivos táctiles chicos, letra menor a 11 px, contraste menor a 4.5:1, desbordes y controles sin nombre (capturas en `/tmp/aud`). Correcciones: `--text-3` más oscuro en claro y oscuro; letra mínima de 11 px; áreas táctiles de 44 px con `::after` (sin cambiar el diseño); barra fija Eliminar/Guardar en la porción (`.portion-bar`); «Recientes» en Añadir alimento (`foodRecents`); pie de cada comida en un renglón; íconos distintos en Más; Nutrición sin desborde a 360 px; `aria-label` en controles; fecha del encabezado con `Intl`. La pantalla de entreno no cambia de diseño. Prueba: `tests/ux_test.py`.

**Favoritos y Más (dic 2026).** En «Añadir alimento» cada renglón tiene una estrella: los alimentos fijados salen arriba, en **Favoritos**, antes de Recientes, con la última cantidad registrada (`foodFavs`, `foodFavToggle`, `foodLastLogged`; clave `food_favs`, hasta 40, se respalda con la cuenta; las fotos propias no se copian). En Más, Bloques, Imprevistos y Categorías son una sola entrada, **Horario**, que abre Editar (ahí se cambia entre los tres con las pestañas de arriba). Prueba: `tests/favs_test.py`.

## Comida (rediseño)
### Ejercicios en 3D (dic 2026)
La ficha de un ejercicio (`openGymExerciseInfo`) ofrece **Ver en 3D** cuando el ejercicio tiene animación en [TalktoFit 3D Exercises](https://github.com/cihataykas/talktofit-3d-exercises) (MIT): 349 de los 876 ejercicios de la base, que usan 304 animaciones. El visor (`assets/web/ex3d.js`, `openEx3D`) deja girar el cuerpo, elegir hombre o mujer, bajar la velocidad, pausar, ver un solo músculo y comparar cada **error común** contra la forma correcta.
- **Qué va en la app**: el reproductor empaquetado con three.js (`assets/web/lib/ex3d/player.js`, ~580 KB, se carga solo al abrir un ejercicio en 3D), las equivalencias y textos (`assets/web/ex3d_map.js`, generado) y las licencias (`lib/ex3d/LICENSE.txt`).
- **Qué se descarga**: el movimiento (~150 KB), el cuerpo (~1.3 MB, una vez por cuerpo), la piel y la máquina si lleva, desde `raw.githubusercontent.com` fijado a un commit, de una copia propia del repo (`pagabo18/talktofit-3d-exercises`, fork sin cambios). En la PWA el service worker los guarda (`rutinal-ex3d`, últimos 150 archivos) y lo ya visto se abre sin conexión; en el APK queda a cargo de la caché del WebView.
- **Equivalencias**: hechas a mano en `tools/ex3d/pairs.py` (solo cuando coinciden movimiento y equipo). Cómo regenerar todo: `tools/ex3d/README.md`.
- **Límites**: los movimientos están calculados por código, no grabados de una persona; es una guía. Los datos salen del fork propio, así que no dependen de que el repo original siga publicado; ese fork no se debe borrar. GitHub no es un servidor de archivos para mucho tráfico: si la app crece, se mudan a un almacenamiento propio cambiando `OWNER_REPO`/`base` en `tools/ex3d/map.py`. No se ha medido el rendimiento en un teléfono real.
- Prueba: `tests/ex3d_test.py` (usa una copia local del repo de origen, `TTF_DIR`; si no está, se salta).

### Recetas y plan de alimentación a la medida (dic 2026)
`assets/web/recipes.js`. La pestaña Comida tiene la tarjeta **Plan de alimentación**: «Crear mi plan» hace unas preguntas (cómo comes, qué evitas, 3/4/5 comidas, reparto de macros, tiempo para cocinar, si usas proteína en polvo) y arma 7 días de recetas.

- **Recetas** (`RC_RECIPES`, 89): cada una es una lista de alimentos de `food_db.js` con cantidad base y papel: `P` proteína, `C` carbohidratos, `F` grasa (se ajustan), `V` verdura y `X` fijo. Si lleva carne, pescado, lácteos, huevo, gluten, frutos secos, cerdo o proteína en polvo se deduce de sus ingredientes (`rcFlags`), así que una receta nueva queda clasificada sola.
- **Reparto**: a cada comida le toca su parte de la meta del día (`rcSlots` usa el «Reparto del día» que ya existía: 25/35/25/15; con 3 comidas la colación se reparte, con 5 hay dos). Calorías, proteína, carbohidratos y grasa se reparten igual, así que la proteína queda distribuida en todas las comidas.
- **Ajuste** (`rcScale`): resuelve cuánto poner de los grupos P, C y F para acercarse a la meta de esa comida (mínimos cuadrados con topes; el error se mide en calorías y la proteína pesa más). Lo que va por pieza (huevos, tortillas, rebanadas, cucharaditas; `RC_UNIT`) se redondea a piezas y el resto se reajusta. Lo que faltó o sobró en una comida se compensa en la siguiente del mismo día (hasta 20 %).
- **Plan** (`rcBuildPlan`, guardado en `meal_plan`; opciones en `meal_prefs`; ambos se sincronizan): elige para cada comida la receta que mejor ajusta, penalizando repetir en la semana, repetir la de ayer y repetir el mismo tipo de proteína en el día. «Cambiar» trae la siguiente mejor; «Elegir otra de la lista» abre todas las de esa comida ya ajustadas; «No me gusta» la saca del plan y de los siguientes.
- **Estilos**: «Mis macros» usa las metas tal cual. «Menos carbohidratos» conserva calorías y proteína, baja los carbohidratos a 25 % de las calorías y pasa el resto a grasa. No hay más estilos a propósito: en los ensayos comparativos, las dietas con nombre dan resultados parecidos cuando calorías y proteína son iguales (DIETFITS, JAMA 2018; Ge et al., BMJ 2020), y lo que cambia el resultado es poder seguirlas. Por eso las preferencias (vegana, vegetariana, sin carne, cosas a evitar) filtran recetas en vez de cambiar las metas.
- **Registrar**: una receta se registra en el diario de comida con sus ingredientes y cantidades (`source: 'recipe'`). **Lista de compras** (`rcShopping`): lo que falta de la semana, por grupo, con piezas; lo que la receta pide cocido (pollo, arroz, pasta) se anota en crudo.
- **Fotos**: ilustrativas, de Wikipedia/Wikimedia Commons. Cada receta tiene uno o más títulos de artículo (`ph`); una sola consulta sin llave trae la miniatura de todos (`rcPhotoLoad`), se guarda 30 días en `rc_ph2` y la receta enlaza al archivo en Commons para el crédito. Si no hay foto o no hay conexión, no se muestra nada. Se apagan en las opciones del plan. Las miniaturas llegan hoy de `thumb.wikimedia.org` (antes `upload.wikimedia.org`); se acepta cualquier servidor `*.wikimedia.org` por https (`rcPhOk`). La primera versión solo aceptaba `upload.` y por eso no mostraba casi ninguna foto: la caché vieja (`rc_ph`) se descarta. Las pruebas usan una respuesta simulada con la forma real; los 93 títulos y la carga de las fotos se revisaron contra Wikipedia desde un navegador (dic 2026).
- **Quitar el plan**: «Quitar plan» en la semana (y en la tarjeta cuando el plan ya terminó) borra `meal_plan` tras confirmar; las opciones (`meal_prefs`) y lo registrado en el diario se quedan (`rcAskRemove`, `rcClearPlan`).
- Pruebas: `tests/recipes_test.py`.

**Fotos de alimentos.** El catálogo de México (`tools/build_off_mx.py`) guarda la foto de frente de cada producto como «idioma.revisión» (columna 17); la app arma la URL de Open Food Facts con `offImgUrl`. Los alimentos sin foto (base local, USDA) muestran un ícono de línea de su categoría (`FOOD_CAT_ICON`, `foodThumbHtml`), también en la lista de comidas del día; si una foto no carga, queda el ícono. Prueba: `tests/fthumb_test.py`.

**Cuánto comer: todo el día o solo esta comida.** La tarjeta de recomendación del editor de porción tiene «Todo el día / Solo <comida>» (`fitScope`, se recuerda en `fit_scope`). En «Solo», las metas son la parte del día que le toca a esa comida (`fitMealSplit`, 25/35/25/15 por defecto, editable en «Cambiar reparto» → `meal_split`) y solo cuenta lo que ya hay en esa comida (`fitCtx`); al cambiar de comida se recalcula. Prueba: `tests/fitscope_test.py`.

**Escanear y arrastrar.** «Añadir alimento» incluye «Escanear código de barras» (lo escaneado va a la comida desde la que se abrió). Los alimentos se mueven entre desayuno, comida, cena y snack arrastrándolos: en el teléfono desde los puntitos o manteniendo presionado; con mouse, arrastrando (`foodDnD`, `foodMoveItem`). Prueba: `tests/food_dnd_test.py`.


La pestaña Comida abre con la tarjeta **Meta diaria** (calorías objetivo, lo que falta o lo que se pasó, y barras de proteína, carbos y grasa) en lugar de los anillos. Cada comida es una tarjeta con icono, calorías, alimentos, macros y botón para añadir; las que están vacías muestran *+ Registrar* y, si el nutriólogo asignó una dieta, el plan de esa comida con *Registrar el plan*. Al final hay una tarjeta de **Agua** que usa la misma cuenta que Hábitos.

## Estilo unificado en el resto de pestañas

Hábitos, Reloj, Calendario, Gym y Editar usan el mismo lenguaje visual que las pantallas rediseñadas: títulos de pestaña, tarjetas redondeadas, selectores tipo píldora (Día/Semana/Mes, Lista/Por horas, Pomodoro/Temporizador, Tema) y la tarjeta de hidratación igual a la de agua en Comida. En **Editar → Ajustes** cada sección es una tarjeta y la cuenta aparece primero, con inicial, nombre, usuario y rol.

## Barra inferior de 5 pestañas y "Más"

En teléfono y tableta (menos de 1024 px) la barra inferior muestra **Hoy · Comida · Gym · Hábitos · Más**. Reloj, Calendario y Editar siguen existiendo como pantallas, pero se entra desde **Más**, que reúne: perfil (lleva a Ajustes), herramientas (Reloj, Calendario), tu contenido (Bloques, Hábitos, Imprevistos, Categorías, Nutrición, Metas semanales) y cuenta (Ajustes, Especialistas y atletas, Respaldo en la nube, Cerrar sesión). Cada una de esas pantallas tiene un regreso "‹ Más". En modo especialista la barra es Inicio · Atletas · Plantillas · Notas · Más. En escritorio se conserva la barra lateral con todas las pestañas.

### Ficha del atleta: resumen semanal, gráficas y PDF

La pestaña **Progreso** de la ficha (modo especialista) trae ahora 8 semanas de datos y muestra: resumen de los últimos 7 días contra los 7 anteriores, y gráficas según la especialidad. Coach y fisioterapeuta ven entrenamientos y volumen por semana, dolor y esfuerzo por sesión y 1RM estimado por ejercicio; el nutriólogo ve calorías y proteína por día (14 días) con la línea de la meta, que es la asignada por él si existe. **Copiar resumen** lo deja como texto para pegar en un mensaje y **Guardar PDF** imprime el reporte (impresión nativa en la app, diálogo de impresión en el navegador).

## Chat entre especialista y atleta

Las "notas" por vínculo ahora son un **chat**: burbujas por autor, separadores por día, barra de escritura fija abajo y actualización cada 12 s mientras está abierto. Los mensajes siguen en `public.notes` (solo los ven las dos partes del vínculo); la migración `supabase/rutinal_chat.sql` agrega `ref`, la referencia opcional a algo asignado.

- **Adjuntos**: al asignar una plantilla (o cambiar las cargas por serie) queda un mensaje en el chat con la rutina, dieta, metas o indicaciones adjuntas. El atleta toca el adjunto para abrirlo. Con **+**, el especialista asigna una plantilla desde el chat y el atleta elige sobre qué rutina o plan pregunta.
- **No leídos**: punto rojo en *Mensajes* (especialista) o en *Hoy* (atleta), y en cada conversación. Lo "visto" se guarda en el dispositivo (`__nt_seen`), no en el servidor.
- **Dónde está**: el atleta ve la tarjeta *Mensajes* en Hoy con cada especialista; el especialista tiene la pestaña *Mensajes* y el botón *Mensajes* en la ficha de cada atleta.
- No hay notificaciones con la app cerrada: los mensajes nuevos se revisan al abrir la app, al volver a ella y cada 2 minutos.

### Avisos de mensajes con la app cerrada (solo APK)

No se usa un servicio de push. `ChatPollReceiver` se despierta cada ~15 minutos con una alarma, pregunta al servidor por mensajes nuevos que no haya escrito la propia cuenta y muestra una notificación. Detalles:

- Usa una **sesión propia**, distinta a la del WebView (si compartieran el refresh token se invalidarían entre sí). La app la crea al iniciar sesión o desde **Ajustes → Avisos de mensajes** (pide la contraseña) y la entrega con `Android.chatEnable(json)`. Se guarda en `SharedPreferences` (`rutinal_chat`).
- `Android.chatMeta` pasa los nombres de cada conversación y los textos traducidos; `Android.chatSeen` evita avisar de lo que la app ya mostró. Con la app a la vista no se avisa.
- Al cerrar sesión se llama `Android.chatDisable()`, que borra la sesión guardada y la cierra en el servidor. Si el servidor rechaza la sesión (cuenta desactivada, etc.), el revisor se apaga solo.
- Límites: el aviso puede tardar 15 minutos o más (el ahorro de batería de Android retrasa las alarmas) y en la PWA no existe.

### Editor de dieta

Las plantillas de plan de alimentación se arman en un editor propio (`openDietEditor`): nombre, las cuatro comidas con sus alimentos y gramos, buscador integrado (mis alimentos, base local, USDA y Open Food Facts) y el total del día fijo abajo. También permite copiar un día del registro propio como punto de partida, editar plantillas ya guardadas y, desde la ficha del atleta (**Planes → Editar**), ajustar el plan ya asignado solo para esa persona; ese cambio le llega a su app y queda avisado en el chat.

### Gráficas con degradado

Las barras (`gymBarsSvg`, `spBars`) y las áreas bajo las líneas (`gymLineSvg`, `spWeightChart`) usan un degradado vertical generado con `svgGrad(color, de, a)`. Cada gráfica define su propio `<linearGradient>` dentro del SVG, así también salen en el PDF.

## Editor de rutinas, resumen semanal, agenda y fotos

- **Editor de rutinas**: las plantillas de rutina se crean y editan en el editor completo (`openRoutineEditorFor`), sin armarlas antes en el Gym propio. Desde la ficha del atleta, **Planes → Editar** cambia la rutina ya asignada solo para esa persona; su app reemplaza su copia conservando el mismo id, así que sus registros no se pierden (`asgSig` detecta el cambio).
- **Tu semana**: tarjeta en Hoy con entrenamientos, días con comidas (y promedio contra la meta), hábitos y cambio de peso de los últimos 7 días.
- **Agenda**: tabla `public.appointments` (ver `supabase/rutinal_agenda_photos.sql`). Cualquiera de las dos partes de un vínculo activo puede agendar, cambiar o cancelar; cada movimiento deja un mensaje en el chat. Se abre desde Más → Agenda, la tarjeta "Próxima cita" de Hoy, el inicio del especialista y el botón *Cita* de la ficha. No hay recordatorios con la app cerrada.
- **Fotos de progreso**: bucket privado `progress` y tabla `public.progress_photos`. La foto se reduce a 1280 px en JPEG antes de subirla. Solo la ve su dueño; sus especialistas ven únicamente las marcadas como compartidas (`shared`), y nadie más. Se abren desde Más → Fotos de progreso; el especialista las ve en la pestaña Progreso de la ficha.

### Unidades y recordatorio de citas

- **Unidades** (Más → Ajustes): peso corporal (`body_unit`) y cargas del gym (`gym_unit`) en kg o lb. Todo se guarda en kg; la conversión es de presentación. El perfil de nutrición y las tendencias de comida siguen en kg.
- **Recordatorio de citas** (solo APK): la app entrega las citas próximas con `Android.setAppointments(json)` y `ApptReminderReceiver` programa un aviso 30 minutos antes de cada una (se reprograma al reiniciar el teléfono y se cancela al cerrar sesión). Solo conoce las citas que la app ya descargó, así que una cita agendada por la otra persona se avisa después de abrir la app al menos una vez.

## Una sola relación por persona, con varios servicios

Si alguien es a la vez tu coach y tu nutriólogo, aparece **una sola vez** con sus servicios como insignias: una conversación, una ficha y una entrada en las listas. Por dentro sigue habiendo una fila de `public.links` por servicio (los permisos de cada especialidad no cambian); la app los agrupa por persona con `linkGroup` (`spClients` para mis atletas, `mySpecialists` para mis especialistas).

- **Invitación**: el especialista elige los servicios y sale un solo código (`rutinal_invite_many`, ver `supabase/rutinal_multi_service.sql`). La vista previa muestra todos los servicios y la unión de lo que podrá ver; al aceptar se activan juntos. Un código nuevo para alguien que ya es tu atleta le suma servicios a la misma relación.
- **Ficha y plantillas**: la ficha muestra lo de todos los servicios y solo se pueden asignar los tipos de plantilla que esos servicios permiten; cada asignación se guarda con el servicio que le corresponde (`asgRoleFor`).
- **Chat**: se leen juntos los mensajes de todos los vínculos de la pareja y los nuevos se escriben en el más antiguo.
- **Terminar**: "Dejar de compartir" o "Terminar vínculo" cierra todos los servicios con esa persona.

## Herramientas profesionales (`assets/web/pro.js`)

**Evaluación antropométrica.** En la ficha del atleta, pestaña *Evaluación* (y en *Más → Composición corporal* para el propio atleta). Se capturan peso, talla, edad, sexo, 10 pliegues, 11 perímetros, 3 diámetros, FC en reposo y presión arterial; cada pliegue acepta varias tomas (promedio de 2, mediana de 3). La app calcula:

- IMC y rango de peso saludable; índice cintura-cadera, cintura-talla y riesgo por cintura.
- % de grasa por Durnin-Womersley, Jackson-Pollock 3 y 7, Faulkner, Yuhasz y perímetros (Marina de EE. UU.), con conversión de Siri, promedio de métodos y referencia de Deurenberg.
- Masa grasa, masa libre de grasa, IMG, IMLG (y normalizado), masa muscular de Lee, área muscular del brazo, sumatorias de 6 y 8 pliegues.
- Somatotipo de Heath-Carter.
- Gasto en reposo por Mifflin-St Jeor, Harris-Benedict revisada, Katch-McArdle y Cunningham, promedio y gasto total con factor de actividad.
- Peso objetivo para un % de grasa meta y zonas de frecuencia cardiaca (Tanaka y Karvonen).

Cada evaluación se compara con la anterior, hay gráficas de evolución y se puede guardar en PDF. Tabla `assessments` (`supabase/rutinal_assessments.sql`).

**Sistema de equivalentes.** Un plan de alimentación puede ser un menú con gramos o un plan por equivalentes (grupos y aportes del Sistema Mexicano de Alimentos Equivalentes). El especialista llena el cuadro por grupo y comida y ve la adecuación contra la meta; el atleta ve cuántos equivalentes le tocan en cada comida, abre la lista de intercambios y registra lo que eligió.

**Dietas prehechas.** Se elige el tipo (equilibrada, alta en proteína, volumen, baja en carbohidratos) y las calorías; la app arma el plan por equivalentes y se puede ajustar antes de guardarlo o asignarlo.

**Peso con tendencia.** La tarjeta de peso de Hoy muestra el promedio de los últimos 7 días y el ritmo de cambio por semana (% del peso) contra los 7 días anteriores.

**Check-in semanal.** El atleta con especialista ve en Hoy su check-in de la semana: datos automáticos de sus registros más escalas de 1 a 5 (energía, hambre, sueño, estrés, digestión, recuperación, ánimo), cumplimiento de dieta y entreno, sueño, pasos, cardio, cintura y texto libre. El especialista lo ve en la pestaña *Check-ins* de la ficha, comparado con la semana anterior y con una tabla de las últimas 8 semanas, y responde; en su Inicio aparece la lista de check-ins por revisar. Tablas `checkins` y `checkin_reviews` (`supabase/rutinal_checkins.sql`).

**Deportes.** *Más → Perfil de atleta*: se eligen los deportes que se practican, nivel, objetivo y marcas; los campos de marcas dependen de los deportes elegidos. En Gym, la sección *Cardio y otros deportes* registra sesiones de running, ciclismo, natación, box, funcional, Hyrox, calistenia, escalada, fisio, caminata, yoga, deporte de equipo u otro: cada deporte pide sus propios datos (distancia, tiempo, rounds, grado, estaciones de Hyrox, dolor antes y después…) y calcula ritmo o velocidad. *Rutinas por deporte* agrega rutinas base a Mis rutinas. Las actividades de la semana se incluyen en el check-in. Se guardan en `act_log` y `athlete_profile`.

**Objetivos y logros.** En Más → Objetivos y logros (y tarjeta en Hoy): peso objetivo, % de grasa, récord en un ejercicio, kilómetros acumulados por deporte, marca de tiempo, sesiones por semana u objetivo libre. El avance se calcula solo con lo registrado (`weight_log`, `gym_logs`, `act_log`, última evaluación) y al llegar al 100 % pasa a Logros con su fecha. Se guarda en `goals` y se respalda en la nube.

**Fases del plan.** En Más → Fases del plan (y tarjeta en Hoy): etapas con fechas (volumen, definición, mantenimiento, recomposición, dieta inversa, semana pico, descarga, competencia, transición), con calorías/macros y ritmo de peso opcionales. Mientras dura una fase con calorías, esas son la meta diaria de Comida (mandan sobre las metas asignadas y el perfil). El ritmo se compara con el promedio de 7 días. Se guarda en `phases`.

**Objetivos y fases desde el especialista.** En la ficha del atleta → Planes: «Poner objetivo» y «Fases del plan» crean asignaciones `goal` y `phase` (coach y nutriólogo; fisioterapeuta solo objetivos). En el teléfono del atleta se copian a `goals`/`phases` marcadas como asignadas (no las puede borrar ni editar). En Progreso el especialista ve la fase en curso y los objetivos con el avance que calculó la app del atleta (`snap`).

**Foto del plato y porciones con la mano.** En Comida: «Foto del plato» (o la cámara de cada comida) sube la foto al bucket privado `meals` y la registra en `meal_photos` para ese día y comida; la ve el nutriólogo en Registros. «Con la mano» estima macros por palmas, puñados, pulgares y puños (valores aproximados del método de la mano) y los registra como alimentos del día.

**Recuperar contraseña (sin correo).** Ajustes → Cuenta → «Código de recuperación» genera un código de un solo uso (en la base solo queda su huella). En la pantalla de acceso, «¿Olvidaste tu contraseña?» pide usuario + código + contraseña nueva y llama a la función pública `recover` (`verify_jwt = false`); 5 fallos bloquean 30 minutos. Sin código, el usuario puede dejar un aviso que el administrador ve en Usuarios («Pidió contraseña nueva»). SQL en `supabase/rutinal_recovery.sql`.

**Fotos de progreso por pose.** Cada foto lleva su pose (frente, perfil, espalda o libre; columna `pose`). En Fotos de progreso hay un comparador lado a lado por pose con dos fechas a elegir. El check-in semanal tiene tres casillas (frente, perfil, espalda) que suben la foto ya compartida; el especialista las ve en la revisión junto a la foto anterior de la misma pose.

**Bioimpedancia (Tanita, InBody…).** En la evaluación de composición corporal hay una sección para copiar lo que da el equipo: % de grasa (entra como método «Bioimpedancia / equipo»), masa muscular, agua, grasa visceral, masa ósea, metabolismo basal, edad metabólica y ángulo de fase, más el modelo. Salen en el reporte con su cambio, en la evolución y en «Tu cuerpo». No hay conexión automática con la báscula.

**Altas por el especialista y límite de atletas.** El administrador crea a los especialistas; cada especialista crea las cuentas de sus atletas desde «Agregar atleta» (función `athletes`), que quedan con una invitación reservada: al entrar, el atleta decide si acepta compartir. Cada especialista tiene un límite de atletas activos (`profiles.athlete_limit`, 5 por omisión; los administradores no tienen límite) que el administrador cambia en Usuarios. Lo hace cumplir el disparador `links_guard` en la base, también para invitaciones por código. SQL en `supabase/rutinal_athlete_limit.sql`.

**Registro propio y especialistas verificados.** En la pantalla de acceso, «Crear cuenta» registra a un atleta (función pública `signup`: usuario, contraseña de 8+, correo opcional, aceptación del aviso de privacidad; límite de 5 registros por IP por hora y 60 en total, campo trampa para bots). Para ser especialista: Ajustes → Cuenta → «Soy especialista» envía una solicitud (cédula obligatoria para nutriólogo y fisioterapeuta); el administrador la ve en Usuarios, la verifica en el Registro Nacional de Profesionistas de la SEP y la aprueba. El atleta ve «Cédula verificada» o «Sin verificar» en la invitación y en sus especialistas. Pendiente: inicio con Google (requiere credenciales de Google Cloud) y envío de correos (requiere SMTP propio).

**RIR y técnicas por serie.** En el entrenamiento cada serie tiene RIR (`gym_logs[día].ex[id][i].rir`) y, tocando el número de serie, técnicas con ícono (`tags`): aproximación, negativas, parciales, isométrico, drop set, rest-pause, myo-reps, cluster, forzadas, al fallo. En la rutina se marcan las técnicas planeadas por ejercicio (`exercises[].tech`). Ejercicios seguidos con el mismo número de circuito se muestran como biserie (2), triserie (3) o circuito (4+). El especialista ve RIR e íconos en el historial del atleta.

**Tiempo real y vigencia.** La app abre un canal de Supabase Realtime (WebSocket, sin librería; `rtStart` en `pro.js`) para `notes` y `assignments`: mensajes y asignaciones llegan en segundos; la revisión periódica queda de respaldo. Al asignar se elige vigencia (permanente, horas, días o fecha); `assignments.expires_at` y la política RLS del atleta ocultan lo vencido, y la app retira la rutina vencida aunque esté sin conexión. SQL en `supabase/rutinal_realtime_expiry.sql`.

**Plantillas de rutina y asistente.** En Gym → «Plantillas» (y en Plantillas del especialista): divisiones prehechas (cuerpo completo, AB torso/pierna, Push Pull Legs de 3 y 6 días, Arnold, Weider, PHUL, 5×5, glúteo, casa) y un asistente por reglas que arma la semana según objetivo, días, nivel, equipo, tiempo, enfoque y zonas a cuidar. Usa un catálogo de ejercicios por patrón de movimiento con su imagen (`RX_EX` en `pro.js`), prescribe series, reps, RIR y descanso por objetivo, permite cambiar cada ejercicio (⇄) y programa la semana. No usa IA: la versión con IA necesita una llave de API guardada como secreto en Supabase.

**Rutinas de otros deportes.** En el editor de rutina, *Tipo de rutina* permite elegir running, natación, ciclismo, box, Hyrox, etc. además de Gimnasio. Esas rutinas se escriben como series × distancia o tiempo («8x400 m», «1x2 km», «4x3 min»); al entrenarlas cada serie registra tiempo, distancia o reps y RPE en lugar de peso, y al terminar se suma la distancia y el tiempo y queda como actividad en `act_log` (con `rid` de la rutina). El especialista las encuentra en Plantillas → Rutinas prehechas → *Otros deportes* para guardarlas y asignarlas como cualquier rutina.

**Instrucciones de ejercicios en el idioma de la app.** `gym_steps.js` trae los pasos en español de los ejercicios del catálogo del asistente; en inglés se usan los originales de free-exercise-db. Para el resto, si el navegador tiene traducción integrada (Chrome con la API Translator) se traducen y se guardan en el dispositivo; si no, se muestran en inglés con un aviso.

**Récords del atleta (vista del especialista).** En Atletas → ficha → Progreso, la tarjeta *Récords* muestra por ejercicio el mejor 1RM estimado, la mejor serie con su fecha, el cambio desde el primer registro y una línea de tendencia; marca «Nuevo récord» si es de los últimos 7 días. Para running, ciclismo y natación muestra la distancia más larga y el mejor ritmo. Sustituye a la tarjeta anterior de 1RM estimado.

**Progreso por ejercicio.** En Gym → Progreso, en la ficha de cada ejercicio («Ver mi progreso en este ejercicio») y, para el especialista, en Progreso del atleta (botón y filas de Récords), cada ejercicio tiene su registro: 1RM estimado, mejor 1RM, cambio en el periodo y sesiones; línea de 1RM estimado y peso más alto; líneas de repeticiones por serie (una por número de serie); línea de RIR promedio con puntos por nivel de esfuerzo (0 al fallo, 1–2, 3 o más); línea de volumen por sesión, y la bitácora de cada sesión con sus series, RIR y dolor. Se puede ver últimas 8, últimas 20 o todo. Los ejercicios se agrupan por nombre (`exLogIndex`, `openExLog` en `pro.js`). Todas las gráficas son de líneas y usan el color del grupo muscular del ejercicio (pierna, pecho, espalda, hombro, brazo, core; `exGrpCol`). Las series vacías (0×0) y los RIR fuera de 0–10 no cuentan (`exCleanSets`).

**Resumen del entrenamiento con líneas.** El resumen del día y su imagen para compartir muestran una gráfica de líneas con el cambio del 1RM estimado de cada ejercicio en sus sesiones anteriores hasta hoy (`dayProgSeries`), cada línea en el color de su grupo muscular (con guiones si dos ejercicios comparten grupo), y una leyenda con el % de cambio. Cada ejercicio lleva un punto de su color.

**Volumen por semana por grupo muscular.** En Gym → Progreso y en el Progreso del atleta que ve el especialista, el volumen semanal es una gráfica de líneas: una línea por grupo muscular en su color y el total punteado, con el volumen de esta semana y el cambio contra la anterior (`volByGroup`, `volGroupChartHtml` en `pro.js`). Calorías, proteína y entrenamientos por semana siguen en barras.

**Resumen del día y compartir.** En Hoy, «Resumen del día», y en el entrenamiento, «Compartir resumen», abren un resumen con gráficas: series, volumen, minutos de entrenamiento y de cardio, volumen por ejercicio, series de cada ejercicio con RIR y dolor, 1RM estimado contra la vez anterior, calentamiento y cardio, cómo te sentiste, actividades (running, natación…), comida con calorías y macros contra la meta, agua, peso y hábitos. Se puede ver «Todo el día» o «Solo entrenamiento» y cambiar de día. *Compartir imagen* genera un PNG de 1080 px (en el APK con `Android.shareImage` y el proveedor `ShareFileProvider`; en la web con el menú de compartir o descarga). *Enviar a mi especialista* manda un mensaje al chat con una tarjeta (`ref: {t:'day', date}`) que al especialista le abre el mismo resumen con los datos del atleta. *Copiar como texto* queda como respaldo (`dayData`, `dayReportHtml`, `dayImageCanvas` en `pro.js`).

**Resumen con progreso para el coach.** El resumen del entrenamiento compara con la vez anterior (`dayData` → `gym.cmp`): cambio de volumen, series y minutos contra la última vez que se hizo esa rutina; cuántos ejercicios subieron, quedaron igual o bajaron (primero por 1RM estimado; si casi no cambió, por volumen; sin peso, por repeticiones); récords (mejor 1RM estimado o mayor peso de todo el historial); series hechas de las planeadas y ejercicios sin hacer, y aviso de dolor de 4 o más en alguna serie. Cada ejercicio muestra su cambio («▲ +5 kg · −2 reps») y lo que hizo la vez anterior; tocarlo abre su registro con gráficas. Lo mismo va en la imagen para compartir y en el texto. Al terminar un entrenamiento se abre este resumen. «Enviar a mi especialista» ahora deja escribir un mensaje y elegir a quién (para el entrenamiento, coach o fisio por defecto); el mensaje del chat lleva el titular del progreso (`daySendText`, `dayCmpLine`). El especialista lo abre desde el chat con «Responderle» y «Volver», puede moverse entre días, cambiar entre día completo y entrenamiento y tocar un ejercicio para ver su registro; para comparar y detectar récords lee hasta un año de entrenamientos del atleta (`spDaySummary`).

**Hoy y Hábitos.** Hoy es solo el tablero (entrenamiento, comida, check-in, cuerpo, citas, asignaciones). Lo de rutina diaria y hábitos vive en la pestaña Hábitos: bloque en curso («Ahora»), hidratación, racha, hábitos del día, «Tu día» (bloques del horario con «+ Nuevo») y «Reportar imprevisto» (`renderDayBlocks`).

**El especialista es su propio atleta.** Toda cuenta con especialidad queda vinculada consigo misma para los tres servicios (coach, nutriólogo y fisioterapeuta): aparece primero en Atletas como «Tú», y desde su ficha puede asignarse cualquier plantilla (rutina, plan de alimentación, metas, objetivos y fases), aunque no sea de su especialidad, y ver su propio progreso. Lo asignado le aparece en el modo Atleta. Ese vínculo no ocupa lugar en el límite de atletas, no cuenta en «Atletas activos» ni en los avisos, y no tiene mensajes, citas ni «Terminar vínculo». En la base: `rutinal_self_link()` y los cambios en `athletes_active`, `rutinal_slots_for` y `links_guard` (`supabase/rutinal_self_athlete.sql`, ya aplicado).

**Calentamiento y cardio en la rutina.** En el editor de rutina hay secciones *Calentamiento* (antes de los ejercicios) y *Cardio* (al final). Cada elemento es una máquina o un ejercicio libre con sus propios campos: caminadora (tiempo, velocidad, inclinación, distancia, pulso), elíptica (tiempo, resistencia, zancadas/min…), bicicleta fija, escaladora, remo, air bike, cuerda, caminata o trote, y movilidad u otro ejercicio con nombre libre; velocidad en km/h o mph. Al entrenar se ve el objetivo, se escribe lo que se hizo y se marca como hecho (si no se escribe nada se guarda el objetivo). Se guarda en `r.warmup` / `r.cardio` y en `gym_logs[fecha].cv`; cuenta en la notificación del entrenamiento, en el resumen al terminar, en Compartir y en los Registros del especialista. Una rutina puede ser solo de cardio. Además, en cualquier entrenamiento de hoy aparecen «+ Calentamiento» al inicio y «+ Cardio» al final para agregar máquinas ese día aunque la rutina no las traiga (también en rutinas asignadas); se guardan en `gym_logs[fecha].cvx`. Las rutinas del asistente traen 5–10 min de calentamiento y, con objetivo de perder grasa, 20 min de cardio (`CV_MACHINES`, `cvWorkoutHtml` en `pro.js`).

**Plantillas de calentamiento.** Doce calentamientos prehechos (`CV_WARMUPS` en `pro.js`): general, torso, empuje, jalón, pierna y glúteo, activación de glúteo, cuerpo completo, cuidado de hombro, espalda baja y core, antes de correr, en casa sin equipo y rápido. Cada uno es una lista de elementos de calentamiento normales (máquina con minutos, o ejercicio de movilidad con repeticiones y una nota). Se usan desde tres lugares: en el editor de rutina («Plantillas de calentamiento», que reemplaza o se agrega al calentamiento de la rutina; el mismo editor sirve para las plantillas del especialista), durante el entrenamiento (al agregar calentamiento, solo para ese día: va a `lg.cvx` y no cambia la rutina) y en las rutinas que arman las plantillas prehechas y el asistente, que ahora traen el calentamiento que le toca a cada día (`rxWarmupFor`; sin gimnasio usan el de casa). Los nombres y notas se guardan en el idioma de la app al momento de usarlos (`cvWarmupItems`).

**Animación correcta al importar un PDF.** Al importar la rutina del coach cada ejercicio se vincula solo con la base de ejercicios (`gymBestMatch`). Antes bastaba con que coincidiera el equipo («máquina», «smith»), así que «Aductor máquina» podía quedar con la animación de un peso muerto. Ahora solo se vincula si coincide el movimiento (si no, queda sin animación y se puede vincular a mano), se usa el grupo de la rutina para desempatar (en día de pierna «press» es prensa, «curl» es femoral y «extensión» es de pierna) y el diccionario reconoce aductor, abductor y desplante. Las rutinas ya importadas se corrigen solas una vez (`gymRelinkImported`): solo cambian los ejercicios que seguían con el vínculo automático de antes; los que se vincularon a mano no se tocan.

**Ejercicios en español.** Los nombres de la base de ejercicios vienen en inglés. `tools/gym_names_es.py` arma el nombre en español de cada uno con reglas (movimiento + zona del cuerpo + postura o variante + equipo, más una lista de nombres fijos) y escribe `assets/web/gym_names_es.js`; hoy cubre 675 de 876, y el resto se sigue mostrando en inglés en vez de inventar una traducción a medias. Con la app en español, el buscador muestra el nombre en español (y el inglés debajo), y busca sobre ese nombre, los músculos y el equipo (`gymEsScore`): acepta plurales, sinónimos (zancada, flexiones, gemelos, liga…) y palabras a medio escribir; si todo lo que se escribió está en el nombre, ese resultado va primero. La búsqueda en inglés y la vinculación automática al importar un PDF no cambian. Al agregar o reemplazar un ejercicio desde la base se guarda con su nombre en español (`gymDbName`), y los reemplazos se reconocen por el ejercicio de la base, no por el nombre guardado (`gymSwKey`), para no partir su historial. Para regenerar los nombres: `python3 tools/gym_names_es.py --report`.

**Comentarios en series y ejercicios.** Durante el entrenamiento, al tocar el número de una serie se puede escribir un comentario de esa serie (junto a la técnica y el dolor), y cada ejercicio tiene un campo de comentario. Se guardan en el registro del día (`gym_logs[fecha].ex[ejercicio][serie].note` y `gym_logs[fecha].exNote[ejercicio]`) y aparecen en el resumen del entrenamiento (app, texto e imagen), en el registro de cada ejercicio y en los registros que ve el especialista.

**Datos del atleta en la vista del especialista.** Lo que escribe el atleta (peso, repeticiones, dolor, RPE, ánimo) llega al especialista desde la nube, así que nunca se inserta tal cual en el HTML: los números pasan por `feelNum` o se convierten, y el texto por `escapeHtml`.

**Atrás y barras del sistema.** En las hojas que se abren desde otra (instrucciones desde el entrenamiento, buscar o reemplazar ejercicio…) el botón «atrás» del teléfono y la flecha de arriba regresan a la anterior en lugar de cerrar todo. La barra de estado y la de navegación siguen el tema claro u oscuro (`theme-color` en la PWA y `Android.setSystemBars` en el APK).

**Foto del ejercicio en grande.** En el ejercicio abierto del entrenamiento la foto se muestra a todo lo ancho bajo el nombre (miniaturas de 56 px en los cerrados); tocarla abre la ficha del ejercicio con la animación y las instrucciones. Dentro de la ficha, y en las listas para buscar o reemplazar ejercicios, tocar la imagen la abre a pantalla completa: se anima o se ve cada posición quieta y se acerca ×2 tocándola. Se cierra con ✕ o con «atrás», que regresa a la ficha (`openImgViewer`).

**Dolor por serie.** Al marcar una serie aparece «Dolor en la serie N» (escala NPRS 0–10, con «Ahora no» para saltarlo); el ejercicio se queda abierto hasta contestar y luego pasa al siguiente. También se edita tocando el número de la serie. Se guarda en `gym_logs[fecha].ex[id][i].pain`; con 7 o más aparece un aviso para bajar la carga o detenerse. El especialista lo ve junto a cada serie en Registros y cuenta para el «Dolor máximo (7 días)». El dolor y esfuerzo por ejercicio y por sesión siguen como antes.

**Rutina que faltó.** Las rutinas siguen fijas por día de la semana, pero si una rutina programada en lo que va de la semana no se hizo (ni ese día ni después), Gym y Hoy muestran «Te faltó» con *Hacerla hoy* u *Omitir*. Hacerla hoy usa el día de hoy; si hoy tocaba otra, esa queda como pendiente para después. Solo se guarda un entrenamiento por día, así que la app avisa antes de reemplazar uno ya registrado. Las faltas se cuentan desde que se programó la semana (`gym_sched_since`) y las omitidas se guardan en `gym_missed_skip`; el especialista ve «Sin hacer (7 días)» en la ficha del atleta (`gymMissedFrom` en `pro.js`).

**Entrenamiento fuera de la app (APK).** Desde que marcas la primera serie y hasta terminar, Rutinal muestra una notificación fija visible en la pantalla de bloqueo con el ejercicio y la serie que siguen, la carga objetivo (la que escribiste, la recomendada o la de la última vez) y la cuenta del descanso; trae botones *Serie hecha*, *+30 s* y *Saltar*, y al terminar el descanso avisa con vibración aunque la app esté cerrada. El widget *Entrenamiento* (pantalla de inicio; en los equipos que lo permiten, también en la de bloqueo) muestra lo mismo, y sin entrenamiento en curso muestra la rutina que toca hoy. El botón *Ventana flotante* del entrenamiento la abre en picture-in-picture sobre otras apps; en Chrome de escritorio abre una ventanita siempre visible con los mismos botones. Lo que se toque fuera se registra en `gym_logs` al volver a la app (cola `widget_actions`, acciones `gym_set` y `gym_rest`). El JS manda la foto del entrenamiento con `Android.setGymLive()` (`GymLive.java`, `GymWidgetProvider.java`, `GymLiveReceiver.java`); se apaga en Ajustes → *Entrenamiento fuera de la app* y deja de mostrarse si pasan 3 horas sin actividad. En iPhone (PWA) no hay widgets ni notificaciones fijas: Apple no lo permite a las apps web.

**Widgets rediseñados y pantalla de bloqueo (APK).** Los cinco widgets (Hábitos, Comida, Ahora, Pomodoro y Entrenamiento) comparten ahora el mismo diseño: etiqueta en mayúsculas, dato principal grande, barra de avance redondeada en el color neutro del tema (`res/drawable/widget_progress.xml`), esquinas de 22dp y botones de 42–44dp. El de Hábitos muestra primero los pendientes, los hechos tachados, el avance del día (`2/5` y barra) y solo las filas que caben según su tamaño (`rowsThatFit`); el de Pomodoro usa botones con ícono en vez de símbolos de texto. Todos declaran `widgetCategory="home_screen|keyguard"`, descripción y vista previa. En la pantalla de bloqueo: (1) en Samsung, los widgets de terceros se agregan con Good Lock > LockStar (One UI de fábrica solo deja los de Samsung); en Android 16 QPR1 o posterior con widgets de pantalla de bloqueo, aparecen en su selector; sus botones funcionan sin desbloquear porque son broadcasts. (2) La notificación del entrenamiento pide ser una actualización en vivo de Android 16 (`android.requestPromotedOngoing` y el permiso `POST_PROMOTED_NOTIFICATIONS`), con lo que en Samsung con One UI 8 sale en la Now Bar. (3) Opcional y apagado de fábrica: Ajustes > «Hábitos en la pantalla de bloqueo» muestra una notificación fija y silenciosa con el avance y hasta tres botones para marcar los pendientes (`HabitsLive`). Nada de esto se pudo probar aquí en un teléfono: se verificó que compila y que los recursos son válidos.

**Widget de entrenamiento con los valores de la serie (APK).** Con 3 filas de alto o más, el widget «Entrenamiento» muestra la serie que sigue como la fila de series de la app: peso (en kg o lb, según tu unidad), repeticiones y RIR, cada uno con botones − y + (Android no deja escribir con teclado dentro de un widget). Vienen llenos con lo que ya escribiste, la carga recomendada o lo de la última vez; el peso sube de 2.5 kg o 5 lb. «✓ Serie hecha» registra la serie con esos valores, arranca el descanso y pasa a la siguiente; si cambiaste el peso y la siguiente serie es del mismo ejercicio con el mismo peso previsto, arranca con el que acabas de usar. En 2 filas se queda la vista compacta de antes. La foto que la app manda al teléfono (`gymLiveQueue`) lleva `kg`, `reps`, `rir`, `u`, `st` y `p` por serie; los ajustes viven en `GymLive` (`adjust`) y viajan en la acción `gym_set` con `vals: true`, que `gymLiveVals` aplica al registro.

**Hoy y Gym más simples.** Hoy pasó de nueve tarjetas a lo esencial: «Hoy» (la rutina con Empezar o, si toca descanso, qué sigue y cuándo), «Tu día» (comida, pasos y cardio en una sola tarjeta con su barra y si va en meta), «Pendientes» solo cuando hay algo (el check-in de la semana, la respuesta a tu check-in, mensajes sin leer), la próxima cita, y «Tu progreso» (peso, su línea de los últimos registros, el cambio de la semana y de 3 meses, y «+ Peso»). Se quitaron las tarjetas que repetían información: «Tu cuerpo» con 16 medidas (está en Más → Composición corporal), «Tu semana», «Comida de hoy» y «Cardio y pasos» por separado, la lista «De tus especialistas» (las rutinas están en Gym y la dieta en Comida; solo quedan las Indicaciones) y la tarjeta de mensajes, que ahora es un botón junto al saludo con punto si hay algo nuevo. «Personalizar Hoy» y «Resumen del día» se movieron a Más. En Gym se conservan la semana con la rutina de cada día y las tarjetas con foto; los tres botones de rutinas son un solo «+», cada tarjeta muestra hasta dos grupos musculares (+N), «de Gabo» se dice una vez en el título, el historial muestra tres con «Ver todo el historial» y Cardio y otros deportes es una fila con lo de la semana que abre el detalle. La pantalla del entrenamiento no cambió.

**Tempo por serie y kg o lb por ejercicio.** Al entrenar, cada serie tiene su casilla de tempo junto a peso, reps y RIR. Ya viene con el tempo del plan del ejercicio (o de la rutina): si se palomea sin tocarla se guarda ese, y si la persona hizo otro lo escribe (3 1 2, 3/1/2 o 3-1-2 quedan como 3-1-2). La unidad ya no es una sola para toda la rutina: cada ejercicio tiene su kg | lb (por ejemplo, barra en kg y máquina en lb). Quien arma la rutina la elige en el editor (al cambiarla, las cargas recomendadas se muestran convertidas) y el atleta la puede cambiar al entrenar; queda guardada en la rutina para las siguientes veces. El registro sigue guardando el peso en kg y anota en `exU` con qué unidad se escribió cada ejercicio, así el resumen del día, el progreso por ejercicio, lo que se comparte y lo que ve el especialista salen en esa unidad, con el tempo de cada serie. Pruebas: `tests/tempo_unit_test.py`.

**Especialista: Inicio, Atletas y ficha más simples.** Inicio muestra solo lo que pide acción: una lista «Por atender» con una fila por atleta (check-ins sin responder, mensaje sin leer, dolor alto, días sin registrar; «Responder» abre sus check-ins), la próxima cita y los mensajes sin leer, cada uno en una fila y solo si hay. Se quitaron los contadores, «Actividad reciente» y los botones que repetían la barra; «Agregar atleta» es el botón + arriba, igual en Atletas. La lista de Atletas dice el estado de cada persona en palabras («Registró hoy · 3 entrenos en 7 días», «Sin registros desde hace 5 días»), tiene el filtro «Por atender» y abajo «Tú como atleta». La ficha tiene un encabezado compacto (nombre, servicios y último registro; Mensajes con punto si hay algo nuevo; ⋯ con Agendar cita, Asignar, Copiar o guardar en PDF el resumen y Terminar vínculo) y cinco pestañas: **Resumen** (el check-in pendiente con Responder, que despliega los check-ins ahí mismo; tres números de los últimos 7 días; el peso por semana y la fase y objetivos), **Entrenos** (todo lo del gimnasio junto: la semana con la rutina que tocaba cada día y si la hizo, con ‹ › para semanas anteriores; resumen, aviso de dolor, sus sesiones con las series clave, el tempo y cuánto cambió cada ejercicio contra la vez pasada —al tocar una se ve cada serie con peso, reps, RIR y tempo, el plan, sus notas, «Comentar» y «Ajustar rutina»—; volumen por semana, récords, progreso por ejercicio, calendario de entrenos y cardio), **Comidas** (el calendario de registros, solo comidas), **Cuerpo** (Nueva evaluación y PDF, la evolución con una sola gráfica y un selector de medida, los cuatro números clave de la última evaluación con su cambio, «Todos los cálculos» que abre el reporte completo, el historial y las fotos) y **Plan** (un solo «Asignar», lo asignado agrupado en Entrenamiento, Alimentación, Objetivos y Fases con sus días; cada fila abre sus opciones: editar, cargas por serie o quitar).

**Gráficas con números.** Las gráficas de línea con una sola serie (`gymLineSvg` y `exLineSvg`) escriben el valor de cada punto (sin encimarse: si dos quedan muy juntos se escribe el más reciente) y, cuando son 12 puntos o menos, el cambio contra el anterior debajo, en verde si va en la dirección buena y en rojo si no (`num.goodDown`; el peso usa el objetivo de nutrición: definir → bajar es bueno, subir → subir es bueno). El peso por semana (`weightWeeksHtml`, en Hoy y en la ficha) y el volumen por semana llevan al pie tres números para comparar: esta semana, la pasada y el cambio. La gráfica morada de peso en las tendencias de Comida pasó a esta misma línea azul con números. Pruebas: `tests/sp_ficha_test.py` y `tests/vistas_test.py`.

**GIF en plantillas y rutinas sin vincular.** Si un ejercicio no tiene animación vinculada (plantillas escritas a mano, importadas de PDF, por deporte o creadas antes de que cargara la base), la app busca la más parecida por nombre (`gymAutoDbId`) y muestra su GIF en las tarjetas de Plantillas (una tira con los primeros ejercicios), en el editor de rutina, en Gym, al entrenar, en la ficha del ejercicio y en la notificación del entrenamiento. Solo se muestra: la rutina guardada no cambia, y si alguien vincula otra animación a mano, esa manda. Las rutinas de otros deportes no se buscan. Pruebas: `tests/tplimg_test.py`.

**Días de la semana al asignar una rutina.** Al asignar una rutina, el especialista marca qué días le toca (Lun a Dom); van en la asignación (`payload.dows`) y el atleta la ve programada esos días en su semana de Gym. Lo que el especialista eligió manda sobre ese día; los demás días del atleta no se tocan, y si no se elige ninguno, el atleta decide cuándo hacerla. Después se cambian desde la ficha → Plan → la rutina → «Cambiar días»: se guarda en la asignación, le llega un aviso en el chat y, al abrir la app, la rutina se quita de los días que ya no van y se pone en los nuevos (`asgApplyDows`). Pruebas: `tests/dows_test.py`.

**GIF en el calentamiento y el cardio.** Cada máquina tiene su animación (caminadora, elíptica, bici fija, escaladora, remo, cuerda, caminata o trote; `CV_GIF_M`) y los ejercicios de las plantillas de calentamiento la suya (`CV_GIF_N`: círculos de brazos, gato-camello, sentadilla sin peso, aperturas con banda…). Los ejercicios libres que escribe la persona se buscan por nombre. Se ven en el detalle de cada plantilla de calentamiento y al entrenar, junto a cada ejercicio. «Series de aproximación del primer ejercicio» no lleva GIF. Pruebas: `tests/warmgif_test.py`.

**Hábitos apagado de inicio.** La sección Hábitos ya no aparece en la barra de abajo ni en Más (estorbaba): la barra queda en Hoy, Comida, Gym y Más. Quien la quiera la enciende en Más → Ajustes → Personalizar (`MOD_DEFAULT_OFF` en `pro.js`; las secciones de esa lista solo se ven si se encienden). Pruebas: `tests/habitsoff_test.py`.

**Agregar atleta en un paso.** «Agregar atleta» abre directo la hoja para crear su cuenta: con el nombre se llena el usuario (Ana López → ana.lopez) y la contraseña sale sola; se eligen los servicios y, de una vez y opcional, una rutina o un programa completo (las plantillas que comparten prefijo, «Fuerza · Día 1…», cuentan como un programa), un plan de alimentación y metas. La cuenta queda vinculada en ese momento —la función `athletes` crea los vínculos activos, ya no una invitación por aceptar— y se le asigna lo elegido; un programa lleva en cada día `dows` y, al recibirlo, la app del atleta lo programa en los días libres de su semana. Después: «Enviar por WhatsApp», «Copiar datos» y «Ver su ficha». Al entrar por primera vez, el atleta ve quién creó su cuenta, qué ve de sus registros y cómo dejar de compartir, y el respaldo en la nube se activa solo. Quien ya tiene cuenta sigue entrando con código («Ya tiene cuenta: darle un código»). (`spCreateAthlete`, `caRoutineOptions`, `welcomeLinked`.) Prueba: `tests/addathlete_test.py`.

**Importar un programa de varios días en PDF.** Además del PDF de una sola rutina (series «3x10-12»), la app reconoce el formato de programa por días: indicaciones generales, progresión, «Distribución semanal» (Lunes → Día 1…), un bloque de abdomen para ciertos días, «Cardio y pasos» y, por cada día, «Día N: título» con su tabla Ejercicio | Series | Reps | RIR e «Indicaciones especiales». Sale una vista previa con todos los días, su día de la semana y sus ejercicios; al guardar crea una rutina por día («Día 1 · Espalda A…»), agrega el abdomen al final de los días que dice, pone cada indicación especial en el ejercicio que nombra (las demás quedan en las indicaciones de la rutina), guarda calentamiento, descansos y progresión, la programa en la semana y, si se elige, toma la meta de pasos y de minutos de cardio. En modo Especialista se importa desde Plantillas («Importar PDF») y queda como una plantilla por día con el nombre del programa de prefijo. Si el PDF no tiene ese formato se usa el lector de siempre. (`gymParsePdfProgram`, `gymProgramPreview`, `gymPickPdf`.) Prueba: `tests/programa_pdf_test.py` (genera un PDF de ejemplo).

**Detalle de cada tarjeta del check-in.** En el check-in (vista del atleta en Más → Check-ins y del especialista en la ficha) cada tarjeta y cada escala de «Cómo se sintió» se toca y abre su detalle: qué significa, el valor con el cambio contra la semana anterior, el desglose día por día de esos 7 días (pesajes con su gráfica, sesiones con series, volumen, RPE y dolor, calorías y proteína por día contra la meta, pasos y cardio), lo que registró la app junto a lo que reporta el atleta (cumplimiento de dieta y entreno), una línea semana a semana y la lista de todas las semanas. Con ‹ › se cambia de semana sin cerrar. Cada métrica tiene un color fijo (`MET_COL`) que se repite en Evaluación. (`ckDetailHtml`, `ckWireDetail`, `CK_INFO`.)

**Evolución de la evaluación en modo calendario.** En Evaluación (especialista y Más → Composición corporal) arriba del reporte está «Evolución» con Día · Semana · Mes · Año, flechas, «Hoy» y selector de fecha al tocar el título. El calendario marca los días con evaluación (punto negro) y con pesaje (azul); al tocar un día se enfoca ese día y, en Año, al tocar un mes se abre el mes. En Día salen los valores de ese día (o los últimos registrados, tenues) con su cambio y el botón para ver esa evaluación; en los demás, una gráfica por métrica en el periodo con su color (peso azul, % de grasa naranja, masa libre de grasa verde, masa muscular verde esmeralda, cintura cian, pliegues ámbar, grasa visceral rojo) y una línea punteada en el día enfocado. El peso suma los pesajes diarios. El PDF conserva las gráficas de siempre, ya con colores. (`antEvoPaint`.)

**Registros del atleta en calendario.** La pestaña Registros de la ficha es un calendario (Semana o Mes) con un día enfocado: cada día marca si comió en meta (verde), abajo (ámbar) o arriba (rojo) y si entrenó. Del día enfocado salen las calorías contra la meta con barra, proteína, carbohidratos y grasa con su meta, y cada comida como tarjeta con sus alimentos (icono por grupo de alimento, gramos, macros y kcal) y sus fotos; abajo, el entreno del día con sus series. ‹ › del día avanzan de uno en uno. (`spLogsPaint`.)

**Planes del atleta con acciones arriba y filtros.** En la pestaña Planes de la ficha, «Asignar plantilla», «Poner objetivo» y «Fases del plan» van hasta arriba. Lo asignado se filtra por tipo y por día de la semana (según el calendario de rutinas del atleta) y se ordena por recientes, antiguos, nombre, tipo o día; cada rutina muestra en qué días la tiene. (`spPlanFilter`.)

**Plantillas con imagen y filtros.** En Plantillas y en «Mis plantillas» (al asignar), «Nueva plantilla» queda hasta arriba como fila de tarjetas con imagen. Las plantillas se filtran por tipo y luego por programa, enfoque muscular u objetivo de la dieta (definición, mantenimiento, volumen, baja en carbohidratos) y se ordenan por recientes, nombre o tipo. Cada tarjeta lleva imagen de fondo: las rutinas usan las fotos del gym según el grupo muscular y las dietas, metas, indicaciones, objetivos y fases usan ilustraciones propias (`img/tpl-*.svg`). Filtrar no vuelve a bajar las plantillas. (`tplClass`, `tplBrowserHtml`.)

**Entreno compacto.** En la pantalla del entrenamiento la imagen del ejercicio mide 140 px (antes 210), cada serie dice solo «+ más» (al tocar el número se abren técnica, comentario y dolor), el comentario del ejercicio queda plegado en «+ Comentario del ejercicio» (se ve abierto si ya tiene texto) y ya no se repite la explicación de las series. La pregunta de dolor sale en la primera serie hecha de cada ejercicio y, en las siguientes, solo si ya hubo dolor en ese ejercicio. Prueba: `tests/wocompact_test.py`.

**Tempo en cada ejercicio durante el entrenamiento.** En la pantalla del entrenamiento, todo ejercicio de gimnasio muestra «Tempo» (el suyo, o el de la rutina si no tiene propio; «Tempo +» si no hay). Se toca para escribirlo o cambiarlo ahí mismo («Listo» o Enter); se normaliza a guiones (3 1 2 → 3-1-2) y vacío lo quita. Se guarda en el ejercicio de la rutina para las siguientes veces; en una rutina asignada, si el especialista la cambia, gana su versión. En deportes no aparece. Prueba: `tests/tempo_test.py`.

**Asignarte a ti mismo un entreno (modo Especialista).** Al guardar una plantilla nueva desde Plantillas (rutina nueva, rutina de tu Gym, prehechas, deportes o indicaciones) sale «Plantilla guardada» con «Asignármela», «Asignar a atletas» y «Listo». «Asignármela» la asigna a tu propio vínculo de atleta (lo crea si falta), sin aviso en el chat, y te aparece en tu modo Atleta. Cada plantilla de la pestaña y de «Mis plantillas» tiene además «Para mí». En la lista de Asignar apareces como «Tú». Si la creas desde la ficha de un atleta no se ofrece: va directo a él. (`tplSaved`, `asgToSelf`, `asgInsert`, `showToast`.) Prueba: `tests/selfasg_test.py`.

**Consumo de datos.** La sincronización vuelve a mirar un margen de 5 s antes de lo último que vio (por si algo estaba a medio guardar en el servidor). Antes bajaba otra vez el contenido de ese margen en cada sincronización —al abrir y cerrar la app, cada 5 minutos y tras cada cambio—, y si lo último era una rutina con fotos eran cientos de KB cada vez. Ahora `syncPull` pide primero solo las fechas (`select=key,sub,updated_at`) y baja el contenido únicamente de lo que el dispositivo no tiene: `__sync.stamps` guarda las fechas ya vistas y las de lo que este dispositivo subió (`syncPush` usa `return=representation` con `select=key,sub,updated_at`). Las fechas se comparan con microsegundos (`syncTsCmp`). En modo especialista, la ficha de un atleta reutiliza por 2 minutos los documentos ya bajados al cambiar de pestaña o volver de una hoja (`_spDocs`); abrirlo desde la lista los baja de nuevo. Lo que sí usa datos, una sola vez: las imágenes de los ejercicios (40–75 KB cada una, dos por ejercicio; el widget guarda su propia copia), el catálogo de alimentos de México (~0.5 MB, se renueva cada semana al buscar alimentos) y el APK (~1.4 MB por actualización). Prueba: `tests/datos_test.py`.

**Especialista principal de cada atleta.** Cada cuenta guarda quién la creó (`profiles.created_by`, no cambia) y de qué especialista depende ahora (`profiles.principal_id`). El principal se asigna solo a cuentas de atleta (sin especialidades ni admin): al crearla desde la app del especialista es quien la creó; si el atleta se registró solo, es el primer especialista cuya invitación acepta. Si el atleta termina el vínculo con su principal, pasa al especialista activo más antiguo que le quede, o a nadie. Si el principal se desactiva, sus atletas siguen activos y lo conservan; si se borra, quedan sin principal. Todo esto lo hace el trigger `links_principal` (`supabase/rutinal_principal.sql`); los usuarios no pueden escribir en `profiles`. En Usuarios (admin) cada atleta dice «Principal: Nombre (@usuario)», cada especialista cuántos atletas tiene, los que no tienen principal activo salen como «Sin especialista», y arriba se filtra por «Atletas de…» o «Atletas sin especialista». El principal se cambia en el editor del usuario (`admin-users`, acción `save` con `principal`; solo se manda si cambió); al dar de alta desde el admin, `created_by` es el administrador. Para distinguir nombres repetidos (dos «Javi», dos «Emmanuel»), las listas del especialista y del atleta muestran también el @usuario, que es único, y la etiqueta «Principal» donde aplica (`rutinal_my_links` devuelve `principal` y `created_by_me`). Prueba: `tests/princ_test.py`.

**Imagen del ejercicio en el widget de entrenamiento (APK).** Con 3 filas de alto o más, el widget «Entrenamiento» muestra a la izquierda la imagen del ejercicio que sigue (sin entrenamiento en curso, la del primer ejercicio con imagen de la rutina de hoy). Las de la base de ejercicios alternan sus dos posiciones cada segundo, como en la app (`ViewFlipper`); la foto propia del ejercicio (PDF o cámara) sale fija. Con imagen, el nombre puede ocupar dos renglones. Si el ejercicio no tiene imagen, o mientras se descarga, el widget queda como antes. La foto `gym_live` lleva `imgs` (por ejercicio de la cola) y `week[día].img`: las URL de la base, que el teléfono descarga una vez, o `k:clave` para la foto propia, que la app manda una sola vez por sesión con `Android.setGymImg(clave, dataUrl)` para no repetirla en cada envío. `GymImages` las guarda recortadas en cuadrado, de 192 px y con esquinas redondeadas, en `files/gw_img` (conserva las 80 usadas más recientemente). Si la base de ejercicios aún no se cargó, `gymLivePush` la carga y vuelve a mandar la foto. Prueba: `tests/gwimg_test.py`.

**Cardio y pasos (tarjeta en Hoy).** Debajo del entrenamiento de hoy hay una tarjeta con la meta diaria de pasos y de minutos de cardio (por defecto 8,000 pasos y 30 min; 0 quita esa meta). Los minutos salen de las actividades de cardio registradas y del cardio hecho en la rutina del día. Los pasos se anotan a mano o, en la app de Android, se cuentan solos con el contador de pasos del teléfono (`Sensor.TYPE_STEP_COUNTER`): se activa desde la tarjeta, pide el permiso de actividad física y no usa ubicación ni servicio en primer plano. `StepCounter` guarda la última lectura del sensor y reparte la diferencia por día; se lee al abrir la app, cada hora, poco antes de medianoche y al refrescar los widgets. El número puede diferir un poco del de Samsung Health o Google Fit (no se lee de ellos). Al tocar la tarjeta se ven los últimos 7 días, las metas y el cardio de hoy. Datos: `steps_log` (por día) y `cardio_goal`, ambos en el respaldo; los pasos también salen en el resumen del día. Se puede ocultar en Más → Módulos. Coach y fisioterapeuta los leen gracias a la migración `rutinal_role_keys_steps` (ya aplicada; `supabase/rutinal_role_keys_steps.sql`).

**Hoy a tu gusto.** Al final de Hoy, «Personalizar esta pantalla» (también en Más → Módulos) abre una hoja para ordenar las tarjetas —arrastrando desde el asa o con las flechas— y apagar las que no se quieran ver; «Volver al orden original» lo deshace. No se borra nada: una tarjeta apagada sigue en su sección, y las de un módulo apagado conservan su lugar para cuando se vuelva a encender. El orden y las ocultas se guardan en `app_prefs` (`hoyOrder`, `hoyOff`), así que viajan con el respaldo; `hoyLayout()` los lee y `renderHoyDash` pinta las tarjetas en ese orden (`HOY_BLOCKS` es la lista).

**Widget «Cardio y pasos» y aviso de meta (APK).** Widget 4×1 (también disponible para pantalla de bloqueo) con los pasos y los minutos de cardio de hoy contra la meta; la barra se pone verde al cumplirla y al tocarlo abre Hoy. Las metas, los minutos y los textos llegan en el espejo `widget_cardio` de `state_json` (`__syncWidgets`); con el contador del teléfono activo, los pasos salen de `StepCounter` y se actualizan con la app cerrada. Tras cada lectura del sensor, `CardioWidgetProvider.checkStepGoal` manda una notificación —una sola vez al día— cuando los pasos llegan a la meta (canal «Metas del día»). Se apaga en la hoja de Cardio y pasos con «Avisarme al cumplir la meta de pasos» (`cardio_goal.notify = false`). Como el sensor se lee cada hora con la app cerrada, el aviso puede llegar con hasta una hora de retraso. La meta de minutos de cardio no avisa: se cumple al registrar dentro de la app.

**El historial ya no se pierde al borrar.** Los registros (`gym_logs`) guardan ids, no nombres, así que antes, al borrar una rutina, quitar un ejercicio o recibir una rutina nueva del especialista, esas sesiones desaparecían de Progreso, del historial por ejercicio y de los resúmenes. Ahora lo borrado que tiene series hechas no se elimina de `gym_routines`: la rutina queda con `archived` y el ejercicio con `gone` (sin foto, para no cargar el respaldo). Lo que no tiene registros sí se borra. `gymRoutines()` devuelve solo lo vigente (`gymActiveOf`), así que las archivadas no salen en listas, horario, Hoy ni widgets; el historial lee la lista completa (`gymRoutinesRaw`, `gymRoutineHist`, y `D.gym_routines` en la vista del especialista). El marcado ocurre en un solo lugar, `saveGymRoutines` → `gymArchiveMerge`, que también cubre las rutinas asignadas que el especialista cambia o retira. Un día pasado de una rutina archivada se puede seguir abriendo desde el historial.

**Contraseñas fáciles de adivinar.** Al registrarse, crear un usuario (administrador), crearle la cuenta a un atleta, cambiar la contraseña propia o recuperarla con código, la app pide mínimo 8 caracteres y rechaza las adivinables: palabras y secuencias comunes aunque lleven números o símbolos alrededor (`password1`, `Rutinal2026!`, `qwerty123`), solo números cortos, un carácter o bloque repetido, y el propio usuario (`gabo1234`). La regla es `passWeak` en `pro.js` (lista `PASS_COMMON`) y los formularios la usan vía `authPassMsg`. La lista de adivinables se revisa en la app; el servidor solo exige el mínimo de 8 caracteres (funciones `signup`, `admin-users`, `athletes` y `recover`). El cambio de contraseña propia pasa por Supabase Auth, cuyo mínimo se ajusta en su panel, y la revisión contra contraseñas filtradas requiere el plan Pro. Las contraseñas que ya existen no cambian.

**Pruebas y traducciones dentro del repo.** `tests/` trae las pruebas de extremo a extremo (Playwright + Chrome, con Supabase simulado; no tocan datos reales) y `./tests/run_all.sh` las corre todas; las que quedaron desactualizadas están aparte en `tests/desactualizadas/` (ver `tests/README.md`). `tools/i18n/tr_map.py` es la fuente de las traducciones adicionales: se agregan filas con `tools/i18n/add.py` y `tools/i18n/gen.py` regenera `assets/web/i18n_extra.js` (no se edita a mano).

**Pasos y cardio en la ficha del atleta.** En Progreso, el especialista ve la tarjeta «Cardio y pasos»: la tira de los últimos 7 días, el promedio de pasos y los minutos de cardio con la meta del atleta y cuántos días la cumplió, y una gráfica de líneas de pasos de las últimas 4 semanas con su meta punteada (`cardioClientHtml`, `cardioWeek`). El «Resumen de la semana» (y «Copiar resumen») suma dos renglones: pasos por día y minutos de cardio, cada uno contra la semana anterior. En el check-in semanal, los pasos y el cardio que registró la app viajan en `auto` (`stepsAvg`, `stepsOk`, `cardioMin`, `cardioOk`…): aparecen en «Lo que ya registraste», sirven de sugerencia en los campos manuales y, si el atleta los deja en blanco, son los que ve el especialista.

**Personalizar.** En Ajustes se apagan las secciones que no se usan y se activa «Solo palomear ejercicios». Preferencias en `app_prefs`.
