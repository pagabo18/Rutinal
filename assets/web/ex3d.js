// Ejercicios en 3D: visor que se abre desde la ficha de un ejercicio («Ver en 3D»).
// - Qué ejercicios tienen animación y sus datos: ex3d_map.js (generado por tools/ex3d/map.py).
// - Reproductor: lib/ex3d/player.js (TalktoFit 3D Exercises + three.js, licencia MIT). Pesa ~580 KB
//   y solo se carga al abrir un ejercicio en 3D.
// - Los movimientos, el cuerpo y las máquinas se descargan de internet la primera vez (de una copia propia
//   del repo de TalktoFit en GitHub, en un commit fijo):
//   ~150 KB por ejercicio, más el cuerpo (~1.3 MB) y la máquina si lleva. No van dentro de la app.

function ex3dFor(dbId) { const m = window.EX3D_MAP; return m && dbId && m.map[dbId] ? m.map[dbId] : null; }
function ex3dT(s) { try { return t(s) || s; } catch (e) { return s; } }

let _ex3dLib = null;
function ex3dLoadLib() {
  if (window.Ex3D) return Promise.resolve(window.Ex3D);
  if (!_ex3dLib) {
    _ex3dLib = new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = 'lib/ex3d/player.js';
      s.onload = () => window.Ex3D ? res(window.Ex3D) : rej(new Error('ex3d'));
      s.onerror = () => { _ex3dLib = null; s.remove(); rej(new Error('ex3d')); };
      document.head.appendChild(s);
    });
  }
  return _ex3dLib;
}
function ex3dCanWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}
// Cuerpo con el que se muestra: el que eligió la última vez; si no, el del perfil de nutrición.
function ex3dSex() {
  const v = S.get('ex3d_sex', null); if (v === 'male' || v === 'female') return v;
  try { return nutriProfile().sex === 'F' ? 'female' : 'male'; } catch (e) { return 'male'; }
}

let _ex3d = null; // el visor abierto: { player, obs }
function ex3dClose() {
  if (!_ex3d) return;
  const x = _ex3d; _ex3d = null;
  try { if (x.obs) x.obs.disconnect(); } catch (e) {}
  try { if (x.player) x.player.dispose(); } catch (e) {}
}

const EX3D_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8l8 4.4v9.6l-8 4.4-8-4.4V7.2z"/><path d="M4 7.2l8 4.4 8-4.4"/><path d="M12 11.6v9.6"/></svg>';
const EX3D_PAUSE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
const EX3D_PLAY = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
function ex3dButton(dbId) { return ex3dFor(dbId) ? `<button class="btn-secondary ex3d-open" id="gym-3d">${EX3D_ICON}<span>Ver en 3D</span></button>` : ''; }

// opts: { title, back }
function openEx3D(dbId, opts) {
  opts = opts || {};
  const id = ex3dFor(dbId), M = window.EX3D_MAP; if (!id) return;
  const e = M.ex[id], mus = e[1], mis = e[2], shares = mus.map(m => m[1]);
  ex3dClose();
  const st = { sex: ex3dSex(), speed: 1, mus: 0, mis: -1, wrong: true, playing: true };
  const chip = (v, label, on) => `<button type="button" data-v="${v}"${on ? ' class="on"' : ''} translate="no">${escapeHtml(label)}</button>`;
  openSheet(opts.title || (typeof gymDbName === 'function' && gymDbName(dbId)) || e[0], `<div class="ex3d">
    <div class="ex3d-stage" id="ex3d-stage">
      <canvas id="ex3d-cv"></canvas>
      <button type="button" class="ex3d-msg" id="ex3d-msg" translate="no"></button>
      <button type="button" class="ex3d-pp" id="ex3d-pp" hidden>${EX3D_PAUSE}</button>
    </div>
    <div class="ex3d-hint">Arrastra para girar · pellizca para acercar · toca un músculo</div>
    <div class="ex3d-row">
      <div class="pl-chips" data-ex3d="sex">${chip('male', ex3dT('Hombre'), st.sex === 'male')}${chip('female', ex3dT('Mujer'), st.sex === 'female')}</div>
      <div class="pl-chips" data-ex3d="speed">${chip('1', '1×', true)}${chip('0.5', '0.5×')}${chip('0.25', '0.25×')}</div>
    </div>
    <div class="ex3d-sec">Músculos</div>
    <div class="pl-chips wrap" data-ex3d="mus">${chip(0, ex3dT('Todos'), true)}${mus.map((m, i) => chip(i + 1, ex3dT(M.M[m[0]]))).join('')}</div>
    ${mis.length ? `<div class="ex3d-sec">Errores comunes</div>
    <div class="pl-chips wrap" data-ex3d="mis">${mis.map((m, i) => chip(i, ex3dT(M.L[m[2]]))).join('')}</div>
    <div class="ex3d-cmp" id="ex3d-cmp" hidden><div class="pl-chips" data-ex3d="cmp">${chip(1, ex3dT('Con el error'), true)}${chip(0, ex3dT('Forma correcta'))}</div></div>` : ''}
    <div class="fit-note ex3d-note">Animación de referencia hecha por computadora: es una guía, no sustituye a tu entrenador. Se descarga de internet la primera vez.</div>
    <div class="gym-credit">Animación 3D: <span translate="no">TalktoFit 3D Exercises</span> · máquinas: <span translate="no">gym3d</span> · licencia MIT</div>
    ${opts.back ? '<button class="btn-secondary" id="ex3d-back">‹ Volver</button>' : ''}
  </div>`);
  const sb = document.getElementById('sheet-body'); sb.scrollTop = 0;
  const cv = document.getElementById('ex3d-cv'), msg = document.getElementById('ex3d-msg'), stage = document.getElementById('ex3d-stage'), pp = document.getElementById('ex3d-pp');
  const group = k => sb.querySelector(`[data-ex3d="${k}"]`);
  const mark = (k, v) => { const g = group(k); if (g) g.querySelectorAll('button').forEach(b => b.classList.toggle('on', v !== null && b.dataset.v === String(v))); };
  const say = (txt, retry) => { msg.textContent = txt ? ex3dT(txt) : ''; msg.hidden = !txt; msg.classList.toggle('retry', !!retry); stage.classList.toggle('ready', !txt); };
  const bk = document.getElementById('ex3d-back'); if (bk) bk.addEventListener('click', () => { ex3dClose(); opts.back(); });
  if (!ex3dCanWebGL()) { say('Tu dispositivo no puede mostrar 3D.'); return; }

  const mine = _ex3d = { player: null, obs: null };
  // Si la hoja se cierra o cambia de contenido, se suelta el reproductor (deja de dibujar y libera la memoria).
  if (typeof sheetCtx !== 'undefined' && sheetCtx) sheetCtx.onClose = () => { if (_ex3d === mine) ex3dClose(); };
  try { mine.obs = new MutationObserver(() => { if (_ex3d === mine && !cv.isConnected) ex3dClose(); }); mine.obs.observe(sb, { childList: true }); } catch (err) {}

  const apply = () => {
    const p = mine.player; if (!p) return;
    p.speed = st.speed;
    if (st.mis >= 0) p.compare({ id: mis[st.mis][0], region: mis[st.mis][1] }, st.wrong); else { p.compare(null); p.select(st.mus); }
    if (st.playing) p.play(); else p.pause();
  };
  const setMus = i => { st.mus = i; st.mis = -1; mark('mus', i); mark('mis', null); const c = document.getElementById('ex3d-cmp'); if (c) c.hidden = true; apply(); };
  let loading = 0;
  const load = async () => {
    const turn = ++loading; say('Cargando animación…');
    // Con mala señal la primera descarga (el cuerpo y su piel, ~2 MB) tarda: se avisa para que no parezca trabado.
    const slow = setTimeout(() => { if (_ex3d === mine && turn === loading && !stage.classList.contains('ready')) say('Descargando… La primera vez son unos 2 MB y puede tardar con mala señal.'); }, 4000);
    try {
      const lib = await ex3dLoadLib(); if (_ex3d !== mine || turn !== loading) return;
      if (!mine.player) mine.player = new lib.ExercisePlayer(cv, { data: M.base, onMuscle: i => { if (_ex3d === mine && i <= mus.length) setMus(i === st.mus ? 0 : i); } });
      const ok = await mine.player.load(id, st.sex, shares); if (_ex3d !== mine || turn !== loading || ok === false) return;
      apply(); say(''); pp.hidden = false;
    } catch (err) {
      if (_ex3d === mine && turn === loading) say('No se pudo cargar la animación. Revisa tu conexión y toca para reintentar.', true);
    } finally { clearTimeout(slow); }
  };
  msg.addEventListener('click', () => { if (msg.classList.contains('retry')) load(); });
  pp.addEventListener('click', () => { st.playing = !st.playing; pp.innerHTML = st.playing ? EX3D_PAUSE : EX3D_PLAY; pp.setAttribute('aria-label', ex3dT(st.playing ? 'Pausar' : 'Reproducir')); apply(); });
  pp.setAttribute('aria-label', ex3dT('Pausar'));
  sb.querySelectorAll('[data-ex3d] button').forEach(b => b.addEventListener('click', () => {
    const k = b.parentElement.dataset.ex3d, v = b.dataset.v;
    if (k === 'sex') { if (v === st.sex) return; st.sex = v; S.set('ex3d_sex', v); mark('sex', v); load(); }
    else if (k === 'speed') { st.speed = +v; mark('speed', v); apply(); }
    else if (k === 'mus') setMus(+v);
    else if (k === 'mis') {
      if (st.mis === +v) return setMus(0);
      st.mis = +v; st.wrong = true; st.mus = 0; mark('mis', v); mark('mus', null); mark('cmp', 1); document.getElementById('ex3d-cmp').hidden = false; apply();
    } else if (k === 'cmp') { st.wrong = v === '1'; mark('cmp', v); apply(); }
  }));
  load();
}
