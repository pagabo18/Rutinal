// Rutinal · importador general de rutinas (PDF con texto, PDF escaneado o foto).
//
// Lee cualquier tabla que tenga un renglón de encabezado reconocible (Ejercicio, Series, Repeticiones/Tiempo,
// Intensidad, Descanso, Tempo, Observaciones… en el orden que sea) y, si no hay tabla, listas del tipo
// «Sentadilla 3x12». No depende de posiciones fijas:
//   1) agrupa el texto en renglones y busca los encabezados por sus palabras;
//   2) las columnas salen de los huecos del texto entre un encabezado y el siguiente;
//   3) los renglones de la tabla se separan por el espacio entre ellos o, si van pegados, por la columna
//      de series/orden; las celdas en varios renglones se juntan;
//   4) cada celda se interpreta según su columna (10–12 (5 s) · 30 s por pierna · 5–6/10 · 45–60 s · 2-1-2).
// Cada tabla es una rutina; su nombre es el título que tiene encima (Fase 1…, Día 2…).
// En fotos y PDF escaneados el texto se lee en el teléfono con Tesseract (lib/ocr): una pasada a toda la página
// y una segunda, columna por columna, para los números sueltos que la primera no ve.

const rtFold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const rtNorm = s => String(s || '').replace(/\s+/g, ' ').trim();
const RT_KW = [   // es, en, pt y fr
  ['name', /^(ejercicios?|exercises?|exercicios?|exercices?|movimientos?|actividad(es)?)$/],
  ['order', /^(orden|order|ordem|ordre|num|numero|n[°º]|#)$/],
  ['img', /^(imagen|imagenes|imagem|image|foto|fotos|photo|ilustracion|demo|video|referencia)$/],
  ['sets', /^(series?|sets?|vueltas?|rondas?|rounds?)$/],
  ['reps', /^(repeticiones|repeticion|repeticoes|repetitions?|reps?|tiempo|tempo de execucao|time|temps|duracion|duracao|duration|duree|dosis|dosificacion|volumen)$/],
  ['load', /^(carga|peso|weight|load|charge|poids|kg|lbs?|resistencia|kilos)$/],
  ['int', /^(intensidad|intensidade|intensity|intensite|rpe|rir|esfuerzo|effort)$/],
  ['rest', /^(descansos?|pausa|rest|repos|intervalo|recuperacion|recuperacao|reposo)$/],
  ['tempo', /^(tempo|cadencia|cadence|velocidad|velocidade|ritmo|rythme)$/],
  ['notes', /^(observaciones?|observacoes|notas?|notes?|remarques?|indicaciones?|comentarios?|comments?|tecnica|claves?|cues|descripcion|description|detalles?|instrucciones|instructions|tips)$/],
];
const RT_CONN = /^(o|y|de|del|por|x|en|la|el|e|u|a)$/;
function rtWordCls(w) { const k = rtFold(w).replace(/[^a-z0-9#°º]+/g, ''); if (!k) return null; for (const [c, re] of RT_KW) if (re.test(k)) return c; return null; }
function rtLabelCls(text) {
  const cs = new Set(); rtNorm(text).split(/[\s/]+/).forEach(w => { const c = rtWordCls(w); if (c) cs.add(c); });
  if (cs.has('name')) return 'name';
  if (cs.has('sets') && cs.has('reps')) return 'sr';
  for (const c of ['notes', 'rest', 'int', 'tempo', 'load', 'sets', 'reps', 'order', 'img']) if (cs.has(c)) return c;
  return 'other';
}
const RT_NUMCOLS = { sets: 1, reps: 1, reps2: 1, sr: 1, int: 1, rest: 1, tempo: 1, load: 1 };
const RT_EMPTY = /^[\s\-–—_.·|/]*$|^(n\/?a|na|ninguno|no aplica)$/i;
const RT_TITLE = /^(fase|d[ií]a|semana|bloque|rutina|sesi[oó]n|etapa|parte|circuito|week|day|phase|workout|entrenamiento|lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)\b/i;

function rtItems(raw) {
  return (raw || []).filter(it => it && it.str && it.str.trim() && (it.h || 0) > 0).map(it => {
    const h = it.h, y0 = it.top, x0 = it.x, x1 = it.x + Math.max(it.w || 0, 1);
    return { t: rtNorm(it.str), x0, x1, y0, y1: y0 + h, cy: y0 + h / 2, cx: (x0 + x1) / 2, h, c: it.c == null ? 100 : it.c };
  });
}
function rtMedian(a) { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; }
function rtLines(its, tol) {
  const s = its.slice().sort((a, b) => a.cy - b.cy || a.x0 - b.x0), out = [];
  s.forEach(it => {
    const L = out[out.length - 1];
    if (L && Math.abs(L.cy - it.cy) <= tol) { L.its.push(it); L.cy += (it.cy - L.cy) / L.its.length; L.y0 = Math.min(L.y0, it.y0); L.y1 = Math.max(L.y1, it.y1); }
    else out.push({ cy: it.cy, y0: it.y0, y1: it.y1, its: [it] });
  });
  out.forEach(L => { L.its.sort((a, b) => a.x0 - b.x0); L.text = rtNorm(L.its.map(i => i.t).join(' ')); });
  return out;
}

// ---- Encabezados: uno o varios renglones seguidos hechos casi solo de palabras de encabezado ----
function rtHeaderBands(lines, hm) {
  const info = L => {
    let kw = 0, n = 0, dig = false; const cls = new Set();
    L.its.forEach(it => it.t.split(/[\s/]+/).forEach(w => {
      if (!/[a-z0-9]/i.test(w)) return;
      const c = rtWordCls(w);
      if (c) { kw++; n++; cls.add(c); } else { if (/\d/.test(w)) dig = true; if (!RT_CONN.test(rtFold(w)) && w.replace(/[^a-z0-9áéíóúñ]/gi, '').length > 1) n++; }
    }));
    return { ok: kw > 0 && kw >= n * 0.5 && (!dig || kw >= 4), cls };   // un número suelto (ruido de lectura) no descarta un encabezado con 4 palabras o más
  };
  const bands = []; let cur = null;
  lines.forEach((L, i) => {
    const f = info(L);
    if (f.ok && cur && L.y0 - cur.y1 < 0.9 * hm) { cur.lines.push(L); cur.y1 = Math.max(cur.y1, L.y1); f.cls.forEach(c => cur.cls.add(c)); cur.last = i; }
    else if (f.ok) { cur = { lines: [L], y0: L.y0, y1: L.y1, cls: new Set(f.cls), first: i, last: i }; bands.push(cur); }
    else cur = null;
  });
  return bands.map(b => {
    // Etiquetas: en cada renglón se parten por huecos; las de renglones distintos que se enciman son la misma
    const labels = [];
    b.lines.forEach((L, li) => {
      const row = [];
      L.its.forEach(it => {
        const last = row[row.length - 1], gap = last ? it.x0 - last.x1 : 1e9;
        // «Repeticiones / Tiempo»: la diagonal pega lo de sus dos lados
        if (/^[\/&+]$/.test(it.t)) { if (last && gap <= 0.9 * hm) { last.x1 = Math.max(last.x1, it.x1); last.glue = 1; } return; }
        if (!/[a-z0-9]/i.test(it.t)) return;
        const c = rtLabelCls(it.t), lc = last ? rtLabelCls(last.t) : null;
        if (last && (last.glue ? gap <= 0.9 * hm : gap <= 0.6 * hm && !(c !== 'other' && lc !== 'other' && c !== lc && gap > 0.25 * hm))) { last.t += ' ' + it.t; last.x1 = Math.max(last.x1, it.x1); last.glue = 0; }
        else row.push({ t: it.t, x0: it.x0, x1: it.x1 });
      });
      row.forEach(r => {
        const hit = li ? labels.find(l => Math.min(l.x1, r.x1) - Math.max(l.x0, r.x0) >= 0.3 * Math.min(l.x1 - l.x0, r.x1 - r.x0)) : null;
        if (hit) { hit.t += ' ' + r.t; hit.x0 = Math.min(hit.x0, r.x0); hit.x1 = Math.max(hit.x1, r.x1); } else labels.push(r);
      });
    });
    for (let i = labels.length - 1; i >= 0; i--) if (rtLabelCls(labels[i].t) === 'other' && !/[a-záéíóúñ]{3}/i.test(labels[i].t)) labels.splice(i, 1);   // ruido
    labels.sort((a, c) => a.x0 - c.x0);
    // «Repeticiones» y «Tiempo» pegados son una sola columna aunque no se haya leído la diagonal
    for (let i = 0; i + 1 < labels.length; i++) { const a = labels[i], c = labels[i + 1]; if (rtLabelCls(a.t) === 'reps' && rtLabelCls(c.t) === 'reps' && c.x0 - a.x1 < 2.2 * hm && /tiempo|duraci/i.test(a.t + ' ' + c.t)) { a.t += ' / ' + c.t; a.x1 = c.x1; labels.splice(i + 1, 1); i--; } }
    const seen = {};
    labels.forEach(l => { l.t = rtNorm(l.t); let c = rtLabelCls(l.t); if (seen[c]) c = c === 'reps' ? 'reps2' : c === 'notes' ? 'notes' : 'other'; seen[c] = 1; l.cls = c; l.rir = /\brir\b/i.test(l.t); });
    return { y0: b.y0, y1: b.y1, labels, cls: new Set(labels.map(l => l.cls)) };
  }).filter(b => b.labels.length >= 2 && (b.cls.has('sets') || b.cls.has('reps') || b.cls.has('sr')) && (b.cls.has('name') || b.cls.size >= 3)
    || b.labels.length >= 4 && b.cls.has('name') && b.cls.size >= 4);
}

// ---- Celdas ----
function rtFixNum(s) { return String(s || '').replace(/(^|[\s(])A(?=\d)/g, '$14').replace(/(\d)A(?=$|[\s)])/g, '$14').replace(/(^|[\s(])[lI](?=\d)/g, '$11').replace(/(\d)[oO](?=$|[\s)])/g, '$10').replace(/(\d)[A-Za-z](?=\d)/g, '$1'); }
function rtRange(s) { return rtNorm(s).replace(/\s*(?:–|—|-|\ba\b|\bal\b|~)\s*/g, '-'); }
function rtCleanName(s) {
  return rtNorm(String(s || '').replace(/^\s*(?:\d{1,2}\s*[.)\-:]|[•·▪●*\-–]+)\s*/, '').replace(/\s*[|_]+\s*/g, ' ')).replace(/^[^A-Za-zÁÉÍÓÚÑáéíóúñ0-9(]+/, '').replace(/[\s:;,\-–|]+$/, '').replace(/\s+[a-zA-Z"'°]$/, '');
}
// «10–12 (5 s contracción)» → { reps: '10-12', note: '5 s contracción' } · «30 s por pierna» → { reps: '30 s', note: 'por pierna' }
function rtParseReps(txt) {
  let s = rtFixNum(rtNorm(String(txt || '').replace(/[|]/g, ' ')));
  if (!s || RT_EMPTY.test(s)) return null;
  const m = s.match(/^(?:x\s*)?(\d+(?:[.,]\d+)?(?:\s*(?:–|—|-|\ba\b|\bal\b)\s*\d+(?:[.,]\d+)?)?)\s*(segundos?|segs?\b|secs?\b|s\b|"|''|minutos?|mins?\b|['′]|metros?|mts?\b|m\b|km\b)?\.?\s*(.*)$/i);
  if (!m) {
    if (/^(amrap|al fallo|fallo|m[aá]x(imo|imas)?\b.*|hasta el fallo)$/i.test(s)) return { reps: s, note: '' };
    return { reps: '', note: s, bad: true };
  }
  const u = rtFold(m[2] || ''), unit = !u ? '' : /^(s|seg|sec|"|'')/.test(u) ? ' s' : /^(min|'|′)/.test(u) ? ' min' : /^km/.test(u) ? ' km' : ' m';
  let note = rtNorm((m[3] || '').replace(/^[\s,;:\-–]+/, '').replace(/^(?:\/|c\/)\s*/i, 'por ').replace(/\b(repeticiones|repetici[oó]n|reps?|veces)\b\.?/ig, ' ').replace(/^\(([^()]*)\)$/, '$1').replace(/^[\s,;:\-–/]+|[\s,;:\-–]+$/g, ''));
  note = rtNorm(note.replace(/^\/\s*/, 'por ').replace(/^c\/\s*/i, 'por ').replace(/^\((.*)\)$/, '$1').replace(/\b(\d+)\s*s([a-záéíóúñ]{4,})/i, '$1 s $2').replace(/^\(|\)$/g, ''));
  return { reps: rtRange(m[1]).replace(/,/g, '.') + unit, note };
}
function rtParseSets(txt) {
  const s = rtFixNum(rtNorm(String(txt || '').replace(/[|\[\]]/g, ' ')));
  if (!s || RT_EMPTY.test(s)) return null;
  const sr = s.match(/^(\d{1,2})\s*(?:x|×|series?\s*(?:de|x)|sets?\s*(?:of|x)|vueltas?\s*de)\s*(.+)$/i);
  if (sr) { const r = rtParseReps(sr[2]); if (r && !r.bad) return { count: +sr[1], reps: r.reps, note: r.note }; }
  const m = s.match(/^(\d{1,2})(?:\s*(?:–|—|-|a)\s*(\d{1,2}))?\s*(series?|sets?|vueltas?|rondas?)?$/i);
  if (!m || +m[1] < 1 || +m[1] > 20) return { bad: true };
  return { count: +m[1], range: m[2] ? m[1] + '-' + m[2] : '' };
}
function rtParseRest(txt) {
  let s = rtFixNum(rtNorm(String(txt || '').replace(/[|]/g, ' '))); if (!s || RT_EMPTY.test(s)) return '';
  s = s.replace(/(\d)\s*s(eg(undos?)?)?\b\.?/ig, '$1 s').replace(/(\d)\s*(min(utos?)?|['′])\.?/ig, '$1 min');
  if (/^\d+(\s*-\s*\d+)?$/.test(rtRange(s))) s = rtRange(s) + ' s';
  return /\d/.test(s) ? rtRange(s).replace(/(\d)-(\d)/g, '$1-$2') : s;
}
function rtParseInt(txt, rir) {
  const s = rtNorm(String(txt || '').replace(/[|]/g, ' ')); if (!s || RT_EMPTY.test(s)) return {};
  let m = s.match(/\brir\s*[:=]?\s*(\d+(?:[.,]\d+)?(?:\s*[-–]\s*\d+(?:[.,]\d+)?)?)/i); if (m) return { rir: rtRange(m[1]) };
  m = s.match(/^(?:rpe\s*[:=]?\s*)?(\d+(?:[.,]\d+)?(?:\s*[-–]\s*\d+(?:[.,]\d+)?)?)\s*(?:\/\s*10)?$/i);
  if (m && parseFloat(m[1]) <= 10) return rir ? { rir: rtRange(m[1]) } : { rpe: rtRange(m[1]) };
  return { note: s };
}
function rtParseTempo(txt) {
  const s = rtNorm(String(txt || '').replace(/[|]/g, ' ')); if (!s || RT_EMPTY.test(s)) return {};
  const m = s.match(/^(\d)\s*[-–:\/., ]\s*(\d)\s*[-–:\/., ]\s*(\d)(?:\s*[-–:\/., ]\s*(\d))?$/);
  if (m) return { tempo: [m[1], m[2], m[3]].concat(m[4] ? [m[4]] : []).join('-') };
  if (/^\d{3,4}$/.test(s)) return { tempo: s.split('').join('-') };
  return { note: s };
}

// ---- Una tabla: columnas, renglones y ejercicios ----
function rtTable(its, band, yEnd, hm, tpl) {
  let cols = band.labels.map(l => ({ cls: l.cls, label: l.t, x0: l.x0, x1: l.x1, rir: l.rir }));
  // Encabezado incompleto (texto que no se leyó): se completa con el de otra tabla del mismo documento si coincide
  if (tpl && tpl.length >= cols.length && tpl !== band.labels) {
    const hit = cols.filter(c => c.cls !== 'other').every(c => tpl.some(t => t.cls === c.cls && (Math.min(t.x1, c.x1) - Math.max(t.x0, c.x0) > 0 || Math.abs((t.x0 + t.x1) / 2 - (c.x0 + c.x1) / 2) < 3 * hm)));
    if (hit && cols.filter(c => c.cls !== 'other').length >= 2) cols = tpl.map(t => ({ cls: t.cls, label: t.label, x0: t.x0, x1: t.x1, rir: t.rir, b0: t.b0, b1: t.b1, tpl: 1 }));
  }
  const body = its.filter(it => it.cy > band.y1 && it.cy < yEnd);
  if (!cols.some(c => c.cls === 'name')) {
    const first = cols[0], left = Math.min.apply(null, body.map(i => i.x0).concat([first.x0]));
    if (first.cls === 'other') first.cls = 'name';
    else if (first.cls === 'order' && cols[1] && cols[1].cls === 'other') cols[1].cls = 'name';
    else if (first.x0 - left > 3 * hm) cols.unshift({ cls: 'name', label: '', x0: left, x1: first.x0 - hm });
    else return null;
  }
  const setB = bs => cols.forEach((c, i) => { c.b0 = i ? bs[i - 1] : -1e9; c.b1 = i < cols.length - 1 ? bs[i] : 1e9; });
  if (!cols[0].tpl) setB(cols.slice(0, -1).map((c, i) => (c.x1 + cols[i + 1].x0) / 2));
  const colOf = it => cols.find(c => it.cx >= c.b0 && it.cx < c.b1) || cols[cols.length - 1];
  const build = () => {
    const st = body.filter(it => { const c = colOf(it); it.col = c; return c.cls !== 'img' && c.cls !== 'other'; });
    const lines = rtLines(st, 0.4 * hm);
    lines.forEach(L => {
      let nums = 0, anchor = false;
      L.its.forEach(it => { if (!/\d/.test(it.t)) return; if (it.col.cls === 'sets' || it.col.cls === 'sr' || (it.col.cls === 'order' && /^\d{1,2}[.)]?$/.test(it.t))) anchor = true; if (RT_NUMCOLS[it.col.cls]) nums++; });
      L.anchor = anchor || nums >= 2;
    });
    // Bloques por espacio vertical; un bloque con varios renglones «ancla» se parte por ellos
    const blocks = []; let cur = null;
    lines.forEach(L => { if (cur && L.y0 - cur.y1 <= 0.55 * hm) { cur.lines.push(L); cur.y1 = Math.max(cur.y1, L.y1); } else { cur = { lines: [L], y0: L.y0, y1: L.y1 }; blocks.push(cur); } });
    const rows = [];
    blocks.forEach(b => {
      const an = b.lines.map((L, i) => L.anchor ? i : -1).filter(i => i >= 0);
      if (an.length <= 1) { rows.push(b.lines); return; }
      if (an[0] === 0) an.forEach((a, k) => rows.push(b.lines.slice(a, k + 1 < an.length ? an[k + 1] : b.lines.length)));
      else { const cut = an.slice(0, -1).map((a, k) => (b.lines[a].cy + b.lines[an[k + 1]].cy) / 2); const gs = an.map(() => []); b.lines.forEach(L => { let k = 0; while (k < cut.length && L.cy > cut[k]) k++; gs[k].push(L); }); gs.forEach(g => { if (g.length) rows.push(g); }); }
    });
    return rows.map(ls => {
      const cells = {}, y0 = Math.min.apply(null, ls.map(l => l.y0)), y1 = Math.max.apply(null, ls.map(l => l.y1));
      ls.forEach(L => L.its.forEach(it => { const k = cols.indexOf(it.col); (cells[k] = cells[k] || []).push(it.t); }));
      return { y0, y1, cells, lines: ls };
    });
  };
  const cell = (r, cls) => { const out = []; cols.forEach((c, k) => { if (c.cls === cls && r.cells[k]) out.push(rtNorm(r.cells[k].join(' '))); }); return rtNorm(out.join(' ')); };
  const exOf = r => {
    const name = rtCleanName(cell(r, 'name')); if (name.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, '').length < 3) return null;
    const sT0 = cell(r, 'sets'); if (RT_TITLE.test(name) && /^\S+\s+\d{1,2}\b/.test(name) && !(rtParseSets(sT0) || {}).count) return null;   // «Fase 2…», «Día 3…»: título de la tabla siguiente
    const ex = { name, sets: [], rir: '', rpe: '', rest: '', tempo: '', notes: '', _miss: {} }, notes = [];
    let bad = 0, good = 0, cnt = 0, reps = '', snote = '';
    const sT = cell(r, 'sets') || cell(r, 'sr'), sv = rtParseSets(sT);
    if (sv && sv.bad) bad++; else if (sv) { good++; cnt = sv.count; if (sv.reps) { reps = sv.reps; snote = sv.note || ''; } if (sv.range) notes.push(sv.range + ' series'); }
    const rT = cell(r, 'reps'), rv = rtParseReps(rT);
    if (rv && rv.bad) { bad++; } else if (rv) { good++; reps = rv.reps; snote = rv.note; }
    const r2 = rtParseReps(cell(r, 'reps2')); if (r2 && !r2.bad) { if (!reps) { reps = r2.reps; snote = r2.note; } else snote = rtNorm([snote, r2.reps, r2.note].filter(Boolean).join(' · ')); good++; } else if (r2 && r2.note) notes.push(r2.note);
    const iv = rtParseInt(cell(r, 'int'), (cols.find(c => c.cls === 'int') || {}).rir); if (iv.rir) { ex.rir = iv.rir; good++; } if (iv.rpe) { ex.rpe = iv.rpe; good++; } if (iv.note) notes.push('Intensidad: ' + iv.note);
    const restT = cell(r, 'rest'); ex.rest = rtParseRest(restT); if (ex.rest) { if (/\d/.test(ex.rest)) good++; else { notes.push('Descanso: ' + ex.rest); ex.rest = ''; } }
    const tv = rtParseTempo(cell(r, 'tempo')); if (tv.tempo) { ex.tempo = tv.tempo; good++; } if (tv.note) notes.push((/[a-z]{3}/i.test(tv.note) && !/\d/.test(tv.note) ? 'Tempo: ' : '') + tv.note);
    const ld = cell(r, 'load'); if (ld && !RT_EMPTY.test(ld)) notes.push('Carga: ' + ld);
    const nt = cell(r, 'notes'); if (nt && !RT_EMPTY.test(nt)) notes.unshift(nt);
    cols.forEach((c, k) => { if (c.cls === 'other' && r.cells[k] && c.label && /[a-záéíóúñ]{3}/i.test(c.label) && !c.junk) { const v = rtNorm(r.cells[k].join(' ')); if (v && !RT_EMPTY.test(v)) notes.push(c.label + ': ' + v); } });
    if (!cnt && cols.some(c => c.cls === 'sets' || c.cls === 'sr')) ex._miss.sets = 1; if (!reps && cols.some(c => c.cls === 'reps' || c.cls === 'sr')) ex._miss.reps = 1;
    ex.sets = [{ count: cnt || 0, reps, note: snote || '' }];
    ex.notes = rtNorm(notes.join(' · ')).replace(/(\d)\s+([–-])\s+(\d)/g, '$1$2$3').replace(/^\|\s*/, ''); ex._bad = bad; ex._good = good; ex._y0 = r.y0; ex._y1 = r.y1;
    return ex;
  };
  const scan = () => {
    const rows = build(), list = []; let end = band.y1, missed = 0;
    for (const r of rows) {
      const ex = exOf(r);
      const ok = ex && ex._good > 0;
      if (ok) { list.push(ex); end = r.y1; missed = 0; continue; }
      // Renglón que no es de ejercicio: un rótulo suelto se tolera; dos seguidos (o uno con números inválidos) cierran la tabla
      const onlyName = ex && !ex._bad && Object.keys(r.cells).length === 1;
      if (onlyName && !missed && list.length) { missed++; continue; }
      if (list.length || missed) break;
      missed++;
      if (missed > 2) break;
    }
    return { list, end };
  };
  let res = scan();
  if (!res.list.length) return null;
  // Afinar los límites de columna con los huecos reales del texto de la tabla y volver a leer
  if (!cols[0].tpl) {
    const inT = body.filter(it => it.cy <= res.end + 0.5 * hm && cols.indexOf(colOf(it)) >= 0);
    const bs = cols.slice(0, -1).map((c, i) => {
      const n = cols[i + 1], lo = (c.x0 + c.x1) / 2, hi = (n.x0 + n.x1) / 2, prov = (c.x1 + n.x0) / 2;
      const iv = inT.filter(it => it.x1 > lo && it.x0 < hi && it.c >= 60).map(it => [it.x0, it.x1]).sort((a, b2) => a[0] - b2[0]);
      let best = null, at = lo;
      const tryGap = (a, b2) => { if (b2 - a < 0.25 * hm) return; const w = b2 - a, mid = (a + b2) / 2; if (!best || w > best.w + 0.01) best = { w, mid }; };
      iv.forEach(([a, b2]) => { if (a > at) tryGap(at, a); at = Math.max(at, b2); });
      if (hi > at) tryGap(at, hi);
      return best ? best.mid : prov;
    });
    setB(bs); res = scan(); if (!res.list.length) return null;
  }
  return { cols, ex: res.list, y0: band.y0, hy1: band.y1, y1: res.end, x0: Math.min.apply(null, cols.map(c => c.x0)), x1: Math.max.apply(null, cols.map(c => c.x1)) };
}

// ---- Listas sin tabla: «Sentadilla 3x12», «Plancha: 3 series de 30 s» ----
function rtParseList(lines) {
  const RE = /^(?:\d{1,2}\s*[.)\-]\s*|[•·▪●*\-–]\s*)?(.{3,60}?)[\s:.\-–—|]+(\d{1,2})\s*(?:x|×|series?\s*(?:de|x)\s*|sets?\s*(?:of|x)\s*)\s*(\d[^,;|]*?)(?:[,;|]\s*(.*))?$/i;
  const days = []; let cur = null;
  lines.forEach(L => {
    const s = L.text; if (!s) return;
    const m = s.match(RE), r = m ? rtParseReps(m[3]) : null;
    if (m && r && !r.bad && /[a-záéíóúñ]{3}/i.test(m[1])) {
      if (!cur) { cur = { title: '', ex: [] }; days.push(cur); }
      const ex = { name: rtCleanName(m[1]), sets: [{ count: +m[2], reps: r.reps, note: '' }], rir: '', rpe: '', rest: '', tempo: '', notes: '', _miss: {} }, extra = rtNorm([r.note, m[4]].filter(Boolean).join(' · '));
      const rest = extra.match(/(?:descanso|pausa|rest)\s*:?\s*([\d:.,\-– ]+\s*(?:s|seg|min|')?)/i); if (rest) ex.rest = rtParseRest(rest[1]);
      const rpe = extra.match(/\brpe\s*:?\s*([\d.,\-–]+)/i); if (rpe) ex.rpe = rtRange(rpe[1]);
      const rir = extra.match(/\brir\s*:?\s*([\d.,\-–]+)/i); if (rir) ex.rir = rtRange(rir[1]);
      ex.notes = rtNorm(extra.replace(/(?:descanso|pausa|rest)\s*:?\s*[\d:.,\-– ]+\s*(?:s|seg|min|')?/i, '').replace(/\br(pe|ir)\s*:?\s*[\d.,\-–]+/ig, '').replace(/^[\s·,;]+|[\s·,;]+$/g, ''));
      cur.ex.push(ex); return;
    }
    if (RT_TITLE.test(s) && s.length <= 60 && !/\d\s*(x|×)\s*\d/i.test(s)) { cur = { title: s, ex: [] }; days.push(cur); }
  });
  return days.filter(d => d.ex.length);
}

// ---- Documento completo ----
function rtParsePages(pages) {
  const tables = [], loose = []; let docName = '', listLines = [];
  const prelim = pages.map(pg => { const its = rtItems(pg.items), hm = rtMedian(its.filter(i => /[a-z]{2}/i.test(i.t)).map(i => i.h)) || 10, lines = rtLines(its, 0.4 * hm); return { its, hm, lines, bands: rtHeaderBands(lines, hm) }; });
  // Primera vuelta sin plantilla; la tabla con el encabezado más completo sirve de referencia para las que se leyeron a medias
  let ref = null;
  prelim.forEach(p => p.bands.forEach((b, bi) => { const tb = rtTable(p.its, b, bi + 1 < p.bands.length ? p.bands[bi + 1].y0 : 1e9, p.hm, null); if (!tb) return; const k = tb.cols.filter(c => c.cls !== 'other').length; if (!ref || k > ref.k) ref = { k, cols: tb.cols.map(c => Object.assign({}, c)) }; }));
  let lastCols = null;
  prelim.forEach((p, pi) => {
    const { its, hm, lines, bands } = p; let prevEnd = -1e9;
    listLines = listLines.concat(lines);
    if (!docName) {   // el renglón más grande de arriba es el nombre del documento
      const top = lines.filter(L => !bands.length || L.y1 < bands[0].y0).slice(0, 12).filter(L => /[a-záéíóúñ]{4}/i.test(L.text));
      // (un logotipo también es grande: solo vale un renglón que hable de la rutina)
      const big = top.filter(L => /\b(plan|rutina|programa|entrenamiento|training|workout|ejercicios|rehabilitaci[oó]n|protocolo|sesi[oó]n|fisioterapia de|fuerza|hipertrofia)\b/i.test(L.text)).sort((a, b) => rtMedian(b.its.map(i => i.h)) - rtMedian(a.its.map(i => i.h)))[0];
      if (big && rtMedian(big.its.map(i => i.h)) > 1.15 * hm) { const bh = rtMedian(big.its.map(i => i.h)); docName = rtNorm(big.its.filter(i => i.h > 0.45 * bh && i.c >= 60).map(i => i.t).join(' ')).slice(0, 60); }
    }
    // La tabla de la página anterior puede seguir aquí sin repetir el encabezado
    if (pi && lastCols && tables.length) {
      const y1 = bands.length ? bands[0].y0 : 1e9, top0 = lines.length ? lines[0].y0 - 1 : 0;
      const tb = rtTable(its, { y0: top0, y1: top0, labels: lastCols.map(c => ({ t: c.label, cls: c.cls, x0: c.x0, x1: c.x1, rir: c.rir })) }, y1, hm, lastCols);
      if (tb && tb.ex.length) { const prev = tables[tables.length - 1]; tb.ex.forEach(e => { e._cont = 1; }); prev.ex = prev.ex.concat(tb.ex); prevEnd = tb.y1; }
    }
    bands.forEach((b, bi) => {
      const yEnd = bi + 1 < bands.length ? bands[bi + 1].y0 : 1e9;
      const known = b.labels.filter(l => l.cls !== 'other').length;
      const tb = rtTable(its, b, yEnd, hm, ref && known < ref.k ? ref.cols : null);
      if (!tb) return;
      lastCols = tb.cols.map(c => Object.assign({}, c));
      // Título: lo que hay entre la tabla anterior y este encabezado, lo más cercano primero
      const above = lines.filter(L => L.y1 <= b.y0 + 0.3 * hm && L.y0 > prevEnd && b.y0 - L.y1 < 7 * hm && /[a-záéíóúñ]{3}/i.test(L.text)).reverse();
      let title = '', sub = '';
      const segsOf = L => { const sg = []; L.its.filter(i => i.c >= 50 && /[a-z0-9]/i.test(i.t)).forEach(it => { const l = sg[sg.length - 1]; if (l && it.x0 - l.x1 < 2.2 * hm) { l.t += ' ' + it.t; l.x1 = it.x1; } else sg.push({ t: it.t, x0: it.x0, x1: it.x1 }); }); return sg.map(s => rtNorm(s.t.replace(/^[^A-Za-zÁÉÍÓÚÑáéíóúñ0-9]+/, '').replace(/[\s|]+$/, ''))).filter(s => s.length > 2); };
      for (const L of above) { const sg = segsOf(L), t1 = sg.find(s => RT_TITLE.test(s)); if (t1) { title = t1; sub = sub || sg.filter(s => s !== t1).join(' '); break; } }
      if (!title && above[0]) { const sg = segsOf(above[0]); if (sg.length && sg[0].length <= 70) { title = sg[0]; sub = sg.slice(1).join(' '); } }
      const per = title.match(/\(([^()]*semanas?[^()]*)\)/i) || title.match(/\b(semanas?\s*\d+(?:\s*[-–a]\s*\d+)?)/i);
      tb.title = title; tb.sub = sub; tb.periodo = per ? rtNorm(per[1]).replace(/(\d)\s*[-–]\s*(\d)/, '$1–$2') : ''; tb.page = pi; tb.hm = hm;
      tb.titleBand = { y0: Math.max(prevEnd + 0.3 * hm, b.y0 - 4.5 * hm), y1: b.y0 - 0.15 * hm };
      tables.push(tb); prevEnd = tb.y1;
    });
    // Texto después de la última tabla de la página: indicaciones generales
    if (bands.length && prevEnd > 0) lines.filter(L => L.y0 > prevEnd + hm).forEach(L => { const s = rtNorm(L.its.filter(i => i.c >= 60 && /[a-z0-9áéíóúñ]{2}/i.test(i.t)).map(i => i.t).join(' ')); if (s.length > 12) loose.push(s); });
  });
  tables.forEach(tb => { const cnt = {}; tb.ex.forEach(e => { const c = e.sets[0].count; if (c) cnt[c] = (cnt[c] || 0) + 1; }); const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0]; if (top && cnt[top] >= 2) tb.ex.forEach(e => { if (e._miss.sets && !e.sets[0].count) { e.sets[0].count = +top; e._guess = 1; } }); });
  let days;
  if (tables.length) days = tables.map((tb, i) => ({ n: i + 1, name: tb.title || '', title: tb.title || '', objetivo: tb.sub || '', periodo: tb.periodo || '', ex: tb.ex, tb }));
  else days = rtParseList(listLines).map((d, i) => ({ n: i + 1, name: d.title, title: d.title, objetivo: '', periodo: '', ex: d.ex, tb: null }));
  if (days.length > 1 && days.some(d => rtFold(d.title).replace(/[^a-z0-9]/g, '') === rtFold(docName).replace(/[^a-z0-9]/g, ''))) docName = '';
  return { name: docName, days, notes: loose.slice(0, 14).join('\n').slice(0, 900), tables };
}
// Programa en el formato que ya usa la vista previa de «Importar PDF»
function rtToProgram(parsed, fallbackName) {
  const many = parsed.days.length > 1;
  const days = parsed.days.map((d, i) => ({ n: i + 1, name: d.name || (many ? `${t('Rutina')} ${i + 1}` : (parsed.name || fallbackName || t('Rutina importada'))), title: d.title || '', objetivo: d.objetivo, periodo: d.periodo,
    ex: d.ex.map(ex => { const o = { name: ex.name, sets: ex.sets.map(s => ({ count: s.count || 1, reps: s.reps, note: s.note })), rir: ex.rir, rpe: ex.rpe, rest: ex.rest, tempo: ex.tempo, notes: ex.notes, photo: ex.photo || null }; if (ex._miss && (ex._miss.sets || ex._miss.reps)) o._check = 1; return o; }), tips: [], extra: [] }));
  return { days, sched: {}, abs: { days: [], ex: [] }, meta: { calentamiento: '', descanso: '', notas: parsed.notes || '', extra: '' }, goal: {}, cardioNotes: [], generic: true, name: parsed.name || '' };
}

// ================= Lectura de texto en imágenes (Tesseract en el teléfono) =================
let _rtOcr = null;
function rtOcrSupported() {
  try { return typeof WebAssembly === 'object' && typeof DecompressionStream === 'function' && WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11])); } catch (e) { return false; }
}
function rtOcrLoad() {
  if (_rtOcr) return _rtOcr;
  const add = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('ocr_load')); document.head.appendChild(s); });
  _rtOcr = (async () => {
    if (!window.TesseractCore) await add('lib/ocr/tesseract-core-simd-lstm.wasm.js');
    if (!window.RT_OCR_SPA) await add('lib/ocr/spa.js');
    const M = await window.TesseractCore();
    const gz = Uint8Array.from(atob(window.RT_OCR_SPA), c => c.charCodeAt(0));
    const data = new Uint8Array(await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    M.FS.writeFile('spa.traineddata', data);
    const api = new M.TessBaseAPI();
    if (api.Init(null, 'spa', 1)) throw new Error('ocr_init');
    return { M, api };
  })();
  _rtOcr.catch(() => { _rtOcr = null; });
  return _rtOcr;
}
const rtTick = () => new Promise(r => setTimeout(r, 16));
// Texto de un lienzo → palabras con su caja (en píxeles del lienzo)
async function rtOcrCanvas(cv, psm) {
  const { M, api } = await rtOcrLoad();
  const blob = await new Promise(r => cv.toBlob(r, 'image/png')), bytes = new Uint8Array(await blob.arrayBuffer());
  M.FS.writeFile('/input', bytes);
  api.SetVariable('tessedit_pageseg_mode', String(psm || 11));
  if (api.SetImageFile(1, 0) === 1) throw new Error('ocr_image');
  api.Recognize(null);
  const out = [];
  String(api.GetTSVText(0) || '').split('\n').forEach(l => { const p = l.split('\t'); if (p[0] !== '5') return; const s = (p[11] || '').trim(); if (!s) return; out.push({ str: s, x: +p[6], top: +p[7], w: +p[8], h: +p[9], c: +p[10] }); });
  return out;
}
// Recorte en gris, ampliado y con el contraste estirado (para letra clara sobre color)
function rtCrop(src, x0, y0, x1, y1, scale, stretch) {
  x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(src.width, Math.ceil(x1)); y1 = Math.min(src.height, Math.ceil(y1));
  const w = x1 - x0, h = y1 - y0; if (w < 8 || h < 8) return null;
  const cv = document.createElement('canvas'); cv.width = Math.round(w * scale); cv.height = Math.round(h * scale);
  const g = cv.getContext('2d', { willReadFrequently: true }); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(src, x0, y0, w, h, 0, 0, cv.width, cv.height);
  const im = g.getImageData(0, 0, cv.width, cv.height), d = im.data, hist = new Uint32Array(256);
  for (let i = 0; i < d.length; i += 4) { const v = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8; d[i] = d[i + 1] = d[i + 2] = v; hist[v]++; }
  if (stretch) {
    const n = d.length / 4, cut = n * 0.01; let lo = 0, hi = 255, a = 0;
    for (; lo < 255 && (a += hist[lo]) < cut; lo++); a = 0; for (; hi > 0 && (a += hist[hi]) < cut; hi--);
    if (hi - lo > 20) { const k = 255 / (hi - lo); for (let i = 0; i < d.length; i += 4) { const v = Math.max(0, Math.min(255, (d[i] - lo) * k)); d[i] = d[i + 1] = d[i + 2] = v; } }
  }
  if (stretch === 2) rtDeline(d, cv.width, cv.height);
  if (stretch === 3 || stretch === 4) rtStretchSegs(d, cv.width, cv.height);
  if (stretch === 4) for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = 255 - d[i];
  g.putImageData(im, 0, 0);
  return { cv, x0, y0, scale };
}
// Una franja con tramos de distinto fondo (barra de color + zona clara): cada tramo se estira por separado
function rtStretchSegs(d, W, H) {
  const col = new Float32Array(W);
  for (let x = 0; x < W; x++) { const hs = new Uint16Array(16); for (let y = 0; y < H; y += 2) hs[d[(y * W + x) * 4] >> 4]++; let m = 0; for (let v = 1; v < 16; v++) if (hs[v] > hs[m]) m = v; col[x] = m; }
  const segs = []; let a = 0;
  for (let x = 1; x <= W; x++) {
    if (x < W && Math.abs(col[x] - col[a]) < 2) continue;
    // un cambio de tono solo cuenta si se sostiene (no una letra)
    let run = 0; while (x + run < W && Math.abs(col[x + run] - col[a]) >= 2 && run < 3 * H) run++;
    if (x < W && run < 1.5 * H) continue;
    segs.push([a, x]); a = x;
  }
  if (!segs.length || segs[segs.length - 1][1] < W) segs.push([a, W]);
  segs.forEach(([x0, x1]) => {
    if (x1 - x0 < H) return;
    const hist = new Uint32Array(256); let n = 0; for (let y = 0; y < H; y++) for (let x = x0; x < x1; x++) { hist[d[(y * W + x) * 4]]++; n++; }
    let lo = 0, hi = 255, acc = 0; const cut = n * 0.01; for (; lo < 255 && (acc += hist[lo]) < cut; lo++); acc = 0; for (; hi > 0 && (acc += hist[hi]) < cut; hi--);
    if (hi - lo < 24) return; const k = 255 / (hi - lo);
    for (let y = 0; y < H; y++) for (let x = x0; x < x1; x++) { const i = (y * W + x) * 4, v = Math.max(0, Math.min(255, (d[i] - lo) * k)); d[i] = d[i + 1] = d[i + 2] = v; }
  });
}
// Borra las líneas de la tabla dentro de un recorte (columnas o filas de un solo tono distinto al fondo):
// con ellas el lector confunde un «12» solo con una raya
function rtDeline(d, W, H) {
  const hist = new Uint32Array(256); for (let i = 0; i < d.length; i += 4) hist[d[i]]++;
  let bg = 255, top = 0; for (let v = 0; v < 256; v++) if (hist[v] > top) { top = hist[v]; bg = v; }
  const paint = (x, y) => { const k = (y * W + x) * 4; d[k] = d[k + 1] = d[k + 2] = bg; };
  for (let x = 0; x < W; x++) {
    let sum = 0; for (let y = 0; y < H; y++) sum += d[(y * W + x) * 4]; const m = sum / H;
    if (Math.abs(m - bg) < 16) continue;
    let dev = 0; for (let y = 0; y < H; y++) dev += Math.abs(d[(y * W + x) * 4] - m);
    if (dev / H < 12) for (let y = 0; y < H; y++) paint(x, y);
  }
  for (let y = 0; y < H; y++) {
    let sum = 0; for (let x = 0; x < W; x++) sum += d[(y * W + x) * 4]; const m = sum / W;
    if (Math.abs(m - bg) < 16) continue;
    let dev = 0; for (let x = 0; x < W; x++) dev += Math.abs(d[(y * W + x) * 4] - m);
    if (dev / W < 12) for (let x = 0; x < W; x++) paint(x, y);
  }
}
// Dónde cortar la página en franjas sin partir un renglón: la fila con menos bordes cerca del corte ideal
function rtCuts(cv, step) {
  const g = cv.getContext('2d', { willReadFrequently: true }), W = cv.width, H = cv.height, cuts = [0];
  for (let y = step; y < H - step * 0.4; y += step) {
    const a = Math.max(0, Math.round(y - step * 0.12)), hgt = Math.min(H - a, Math.round(step * 0.24)), d = g.getImageData(0, a, W, hgt).data;
    let best = y, bv = 1e9;
    for (let r = 0; r < hgt; r++) { let e = 0, o = r * W * 4; for (let x = 4; x < W; x += 2) if (Math.abs(d[o + x * 4] - d[o + x * 4 - 8]) > 36) e++; if (e < bv) { bv = e; best = a + r; } }
    cuts.push(best);
  }
  cuts.push(H); return cuts;
}
// Franjas de color (encabezados y barras de título con letra clara): filas cuyo tono dominante no es el del fondo de la página
function rtColorBands(cv) {
  const g = cv.getContext('2d', { willReadFrequently: true }), W = cv.width, H = cv.height, d = g.getImageData(0, 0, W, H).data;
  const all = new Uint32Array(16), dom = new Int8Array(H), step = Math.max(1, Math.floor(W / 600));
  for (let y = 0; y < H; y++) {
    const c = new Uint32Array(16); let n = 0;
    for (let x = 0; x < W; x += step) { const v = d[(y * W + x) * 4] >> 4; c[v]++; n++; }
    let m = 0; for (let v = 1; v < 16; v++) if (c[v] > c[m]) m = v;
    dom[y] = c[m] / n >= 0.5 ? m : -1; for (let v = 0; v < 16; v++) all[v] += c[v];
  }
  let bg = 0; for (let v = 1; v < 16; v++) if (all[v] > all[bg]) bg = v;
  // Una franja empieza con una fila dominada (≥ 50 %) por un tono que no es el fondo y sigue mientras ese tono se mantenga (≥ 25 %):
  // en las filas del texto la letra ocupa buena parte del ancho
  const out = []; let cur = null;
  for (let y = 0; y < H; y++) {
    const c = new Uint32Array(16); let n = 0; for (let x = 0; x < W; x += step) { c[d[(y * W + x) * 4] >> 4]++; n++; }
    const strong = dom[y] >= 0 && Math.abs(dom[y] - bg) >= 2;
    if (cur && y - cur[1] <= 3 && (strong ? Math.abs(dom[y] - cur[2]) <= 1 : (c[cur[2]] + (c[cur[2] - 1] || 0) + (c[cur[2] + 1] || 0)) / n >= 0.25)) { cur[1] = y; continue; }
    if (strong) { cur = [y, y, dom[y]]; out.push(cur); }
  }
  return out;
}
// Página (lienzo) → { w, h, items } en coordenadas del lienzo original; `say` recibe el avance
async function rtOcrPage(src, say) {
  // Capturas chicas se amplían; fotos de cámara se reducen (unos 8 megapíxeles como máximo) para que el teléfono no tarde de más
  const S = Math.max(0.35, Math.min(3, 2400 / src.width, 9000 / src.height, Math.sqrt(8.5e6 / (src.width * src.height))));
  const full = rtCrop(src, 0, 0, src.width, src.height, S, false);
  const cuts = rtCuts(full.cv, 760), items = [];
  for (let i = 0; i + 1 < cuts.length; i++) {
    if (say) say(Math.round(100 * i / (cuts.length - 1) * 0.6)); await rtTick();
    const part = document.createElement('canvas'); part.width = full.cv.width; part.height = cuts[i + 1] - cuts[i];
    part.getContext('2d').drawImage(full.cv, 0, cuts[i], part.width, part.height, 0, 0, part.width, part.height);
    (await rtOcrCanvas(part, 11)).forEach(w => { if (!/^[\/\-–—]$/.test(w.str) || w.c < 40) { if (w.c < 55 && !rtWordCls(w.str)) return; if (!/[a-z0-9áéíóúñ]/i.test(w.str)) return; } items.push({ str: w.str, x: w.x / S, top: (w.top + cuts[i]) / S, w: w.w / S, h: w.h / S, c: w.c }); });
  }
  // Las franjas de color se leen aparte, recortadas y con el contraste estirado: ahí suelen estar los encabezados
  const hm0 = rtMedian(items.filter(i => /[a-z]{3}/i.test(i.str)).map(i => i.h)) || 14, add = [];
  const bands = rtColorBands(full.cv).map(b => [b[0] / S, b[1] / S]).filter(b => b[1] - b[0] >= 0.9 * hm0 && b[1] - b[0] <= 6 * hm0).slice(0, 14);
  for (const b of bands) {
    await rtTick();
    const sc = Math.max(1, Math.min(3.2, 36 / hm0)), cr = rtCrop(src, 0, b[0] - 2, src.width, b[1] + 2, sc, true); if (!cr) continue;
    let ws = []; try { ws = await rtOcrCanvas(cr.cv, 6); } catch (e) { continue; }
    ws.forEach(w => { if (w.str !== '/' && (w.c < 60 || !/[a-z0-9áéíóúñ]/i.test(w.str))) return; let top = cr.y0 + w.top / sc, h = w.h / sc; if (h > 1.8 * hm0) { top += (h - 1.2 * hm0) / 2; h = 1.2 * hm0; } add.push({ str: w.str, x: cr.x0 + w.x / sc, top, w: w.w / sc, h, c: w.c, kind: 'band' }); });
  }
  return { w: src.width, h: src.height, items: rtMergeWords(items, add), src, bands };
}
// Lo nuevo reemplaza a lo que ya había en el mismo lugar si se leyó con igual o más seguridad
function rtMergeWords(old, add) {
  const over = (o, n) => Math.min(o.x + o.w, n.x + n.w) - Math.max(o.x, n.x) > 0.3 * Math.min(o.w, n.w) && Math.min(o.top + o.h, n.top + n.h) - Math.max(o.top, n.top) > 0.4 * Math.min(o.h, n.h);
  const keep = old.filter(o => !add.some(n => n.c > o.c - 3 && over(o, n)));
  return keep.concat(add.filter(n => !keep.some(o => over(o, n))));
}
// Segunda pasada: títulos, encabezados y columnas de cada tabla, recortados y ampliados
async function rtOcrRefine(page, parsedTables, say) {
  const src = page.src, jobs = [];
  parsedTables.forEach(tb => {
    const pad = 0.2 * tb.hm, sc = Math.max(1, Math.min(3.2, 36 / tb.hm)), xa = Math.max(0, tb.x0 - 6 * tb.hm), xb = Math.min(src.width, tb.x1 + 12 * tb.hm);
    jobs.push({ kind: 'title', hm: tb.hm, sc, x0: 0, x1: src.width, y0: tb.titleBand.y0, y1: tb.titleBand.y1, psm: 6 });
    if (!(page.bands || []).some(b => b[0] <= tb.y0 + 0.3 * tb.hm && b[1] >= tb.hy1 - 0.3 * tb.hm)) jobs.push({ kind: 'head', sc, x0: xa, x1: xb, y0: tb.y0 - 0.6 * tb.hm, y1: tb.hy1 + 0.6 * tb.hm, psm: 6, ya: tb.y0, yb: tb.hy1 });
    tb.cols.forEach((c, k) => {
      const miss = c.cls === 'sets' ? tb.ex.some(e => e._miss.sets) : c.cls === 'reps' ? tb.ex.some(e => e._miss.reps) : c.cls === 'rest' ? tb.ex.some(e => !e.rest) : c.cls === 'tempo' ? tb.ex.some(e => !e.tempo) : c.cls === 'int' ? tb.ex.some(e => !e.rpe && !e.rir) : false;
      if (!(c.cls === 'name' || c.cls === 'sets' || c.cls === 'sr' || c.cls === 'reps' || miss)) return;
      const b0 = k ? c.b0 : Math.max(0, tb.x0 - 6 * tb.hm), b1 = k < tb.cols.length - 1 ? c.b1 : xb;
      let x0 = b0 + pad, x1 = b1 - pad;
      if (c.cls !== 'notes') {   // el límite por texto puede abarcar parte de la celda vecina (fotos, líneas): se ciñe a lo que ya se leyó
        const mine = page.items.filter(it => { const cx = it.x + it.w / 2, cy = it.top + it.h / 2; return cx >= b0 && cx < b1 && cy > tb.hy1 && cy < tb.y1 + tb.hm && it.c >= 75; });
        const lo = Math.min.apply(null, mine.map(i => i.x).concat([c.x0])), hi = Math.max.apply(null, mine.map(i => i.x + i.w).concat([c.x1]));
        x0 = Math.max(x0, lo - 1.3 * tb.hm); x1 = Math.min(x1, hi + 1.3 * tb.hm); c.sx0 = x0; c.sx1 = x1;
      }
      jobs.push({ kind: 'col', hm: tb.hm, sc, cls: c.cls, x0, x1, y0: tb.hy1 + 0.25 * tb.hm, y1: tb.y1 + 0.8 * tb.hm, psm: 6 });
    });
  });
  const add = [];
  for (let i = 0; i < jobs.length; i++) {
    const j = jobs[i]; if (say) say(60 + Math.round(30 * i / jobs.length)); await rtTick();
    const cr = rtCrop(src, j.x0, j.y0, j.x1, j.y1, j.sc, j.kind === 'col' ? 2 : j.kind === 'title' ? 3 : true); if (!cr) continue;
    let ws = []; try { ws = await rtOcrCanvas(cr.cv, j.psm); } catch (e) { continue; }
    if (j.kind === 'title') {   // letra clara sobre una barra de color: también en negativo; de cada palabra queda la lectura más segura
      const neg = rtCrop(src, j.x0, j.y0, j.x1, j.y1, j.sc, 4); let w2 = []; try { w2 = await rtOcrCanvas(neg.cv, j.psm); } catch (e) {}
      ws = rtMergeWords(ws.map(w => Object.assign({}, w)), w2);
    }
    ws.forEach(w => {
      if (w.str !== '/' && (w.c < 60 || !/[a-z0-9áéíóúñ]/i.test(w.str))) return;
      let top = cr.y0 + w.top / j.sc, h = w.h / j.sc;
      if (j.kind === 'head') { const a = Math.max(top, j.ya), b2 = Math.min(top + h, j.yb); if (b2 - a < 3) return; top = a; h = b2 - a; }   // la caja no se sale del renglón del encabezado
      else if (h > 1.8 * j.hm) { top += (h - 1.2 * j.hm) / 2; h = 1.2 * j.hm; }   // cajas demasiado altas (texto sobre color): al alto de un renglón
      add.push({ str: w.str, x: cr.x0 + w.x / j.sc, top, w: w.w / j.sc, h, c: w.c, kind: j.kind });
    });
  }
  return { w: page.w, h: page.h, src, bands: page.bands, items: rtMergeWords(page.items, add) };
}
// Tercera pasada: las celdas de series o repeticiones que siguen vacías se leen una por una
async function rtOcrCells(page, tables, say) {
  const src = page.src, jobs = [];
  tables.forEach(tb => tb.ex.forEach(ex => ['sets', 'reps'].forEach(k => {
    if (!ex._miss[k] || ex._cont) return;
    const c = tb.cols.find(x => x.cls === k); if (!c || jobs.length >= 40) return;
    const lab0 = c.x0 - 1.3 * tb.hm, lab1 = c.x1 + 1.3 * tb.hm, x0 = Math.max(c.b0 + 0.2 * tb.hm, Math.min(lab0, c.b0 + 0.5 * (c.b1 - c.b0) - 3 * tb.hm)), x1 = Math.min(c.b1 - 0.2 * tb.hm, Math.max(lab1, c.b0 + 0.5 * (c.b1 - c.b0) + 3 * tb.hm));
    jobs.push({ x0, x1, y0: ex._y0 - 0.35 * tb.hm, y1: ex._y1 + 0.35 * tb.hm, sc: Math.max(1, Math.min(3.2, 36 / tb.hm)), hm: tb.hm, k });
  })));
  const add = [];
  for (let i = 0; i < jobs.length; i++) {
    const j = jobs[i]; if (say) say(90 + Math.round(9 * i / jobs.length)); if (i % 4 === 0) await rtTick();
    // Hasta tres intentos por celda: renglón, bloque y un tamaño menor
    const okW = w => w.c >= 60 && (j.k === 'sets' ? /^\d{1,2}$/.test(rtFixNum(w.str)) : /\d/.test(w.str));
    let cr = null, ws = [];
    for (const [psm, k] of [[j.y1 - j.y0 > 2.6 * j.hm ? 6 : 7, 1], [6, 1], [7, 0.7]]) {
      cr = rtCrop(src, j.x0, j.y0, j.x1, j.y1, Math.max(1, j.sc * k), 2); if (!cr) break;
      try { ws = await rtOcrCanvas(cr.cv, psm); } catch (e) { ws = []; }
      if (ws.some(okW)) break;
    }
    if (!cr) continue;
    const sc2 = cr.scale;
    ws.forEach(w => {
      if (w.c < 60 || !/[a-z0-9áéíóúñ]/i.test(w.str) || (j.k === 'sets' && !okW(w))) return; let top = cr.y0 + w.top / sc2, h = w.h / sc2; if (h > 1.8 * j.hm) { top += (h - 1.2 * j.hm) / 2; h = 1.2 * j.hm; } add.push({ str: w.str, x: cr.x0 + w.x / sc2, top, w: w.w / sc2, h, c: w.c, kind: 'cell', job: i });
    });
  }
  // Lo que se leyó en una celda manda sobre lo que hubiera ahí (por eso estaba marcada como ilegible)
  const hitJobs = jobs.filter((j, i) => add.some(n => n.job === i));
  const old = page.items.filter(o => { const cx = o.x + o.w / 2, cy = o.top + o.h / 2; return !hitJobs.some(j => cx > j.x0 && cx < j.x1 && cy > j.y0 && cy < j.y1); });
  return { w: page.w, h: page.h, src, bands: page.bands, items: old.concat(add) };
}
function rtLoadImage(file) {
  return new Promise((res, rej) => { const url = URL.createObjectURL(file), img = new Image(); img.onload = () => { const cv = document.createElement('canvas'); cv.width = img.naturalWidth; cv.height = img.naturalHeight; cv.getContext('2d').drawImage(img, 0, 0); URL.revokeObjectURL(url); res(cv); }; img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('image')); }; img.src = url; });
}
// Fotos de los ejercicios: la celda de la columna «Imagen» de cada renglón
function rtPhotos(parsed, pages) {   // pages[i].src: lienzo de la página; pages[i].srcScale: su escala respecto a las coordenadas del texto
  parsed.tables.forEach(tb => {
    const k = tb.cols.findIndex(c => c.cls === 'img'), src = pages[tb.page] && pages[tb.page].src; if (k < 0 || !src || typeof gymCropPhoto !== 'function') return;
    const c = tb.cols[k];
    tb.ex.forEach((ex, i) => {
      const prev = i ? tb.ex[i - 1]._y1 : tb.hy1, next = i + 1 < tb.ex.length ? tb.ex[i + 1]._y0 : tb.y1 + (ex._y1 - ex._y0);
      const top = Math.max(prev, (prev + ex._y0) / 2 - 0.2 * tb.hm), bottom = Math.min(next, (ex._y1 + next) / 2 + 0.2 * tb.hm);
      try { ex.photo = gymCropPhoto(src, { x0: c.b0 + 1, x1: c.b1 - 1, top, bottom }, pages[tb.page].srcScale || 1) || null; } catch (e) { ex.photo = null; }
    });
  });
}
// Importar una foto o las páginas (ya como lienzos) de un PDF escaneado
async function rtImportCanvases(canvases, say) {
  const pages = [];
  for (let i = 0; i < canvases.length; i++) {
    const tell = p => say && say(Math.round((i * 100 + p) / canvases.length));
    let pg = await rtOcrPage(canvases[i], tell);
    const first = rtParsePages([pg]);
    if (first.tables.length) {
      pg = await rtOcrRefine(pg, first.tables, tell);
      const second = rtParsePages([pg]);
      if (second.tables.some(tb => tb.ex.some(e => e._miss.sets || e._miss.reps))) pg = await rtOcrCells(pg, second.tables, tell);
    }
    pages.push(pg);
  }
  const parsed = rtParsePages(pages);
  rtPhotos(parsed, pages);
  return parsed;
}
