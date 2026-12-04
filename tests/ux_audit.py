# Auditoría automática de UX/UI (atleta): objetivos táctiles, letra chica, contraste, desbordes, nombres accesibles.
import json, sys
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
OUT = '/tmp/aud'
SEED = """localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
var d=new Date();var K=n=>{var x=new Date(d);x.setDate(x.getDate()-n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
var m={};m[K(0)]={breakfast:[{name:'Avena con plátano',grams:250,cat:'cereal',per100g:{kcal:120,protein:4,carbs:22,fat:2}},{name:'Huevo revuelto',grams:150,cat:'huevo',per100g:{kcal:150,protein:12,carbs:1,fat:10}}],lunch:[{name:'Pechuga de pollo a la plancha',grams:200,cat:'carne',per100g:{kcal:165,protein:31,carbs:0,fat:3.6}},{name:'Arroz blanco cocido',grams:180,cat:'cereal',per100g:{kcal:130,protein:2.7,carbs:28,fat:0.3}}]};
m[K(1)]={lunch:[{name:'Tacos de bistec',grams:300,cat:'platillo',per100g:{kcal:210,protein:12,carbs:20,fat:9}}]};
localStorage.setItem('meal_log',JSON.stringify(m));localStorage.setItem('food_goal_kcal','2200');
var R=[{id:'r1',name:'Torso A',exercises:[{id:'e1',name:'Press de banca',sets:[{count:4,reps:'8-10'}],rest:'90 s'},{id:'e2',name:'Remo con barra',sets:[{count:4,reps:'8-10'}]},{id:'e3',name:'Plancha',sets:[{count:3,reps:'30-45 s'}]}]},{id:'r2',name:'Pierna A',exercises:[{id:'e4',name:'Sentadilla',sets:[{count:4,reps:'6-8'}]},{id:'e5',name:'Peso muerto rumano',sets:[{count:3,reps:'10'}]}]}];
localStorage.setItem('gym_routines',JSON.stringify(R));var s={};s[d.getDay()]='r1';s[(d.getDay()+1)%7]='r2';s[(d.getDay()+3)%7]='r1';localStorage.setItem('gym_schedule',JSON.stringify(s));
var L={};[2,4,7,9].forEach((n,i)=>{L[K(n)]={routineId:i%2?'r2':'r1',done:true,ex:i%2?{e4:[{kg:80+i*2.5,reps:8,done:true},{kg:80,reps:8,done:true}]}:{e1:[{kg:60+i*2.5,reps:10,done:true},{kg:60,reps:9,done:true}],e2:[{kg:50,reps:10,done:true}]}}});localStorage.setItem('gym_logs',JSON.stringify(L));
var W={};[0,3,7,10,14,21].forEach((n,i)=>{W[K(n)]=78.4+i*0.3});localStorage.setItem('weight_log',JSON.stringify(W));}"""
JS = r"""
(() => {
  const vis = el => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); if (r.width < 1 || r.height < 1 || cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity < 0.05) return false;
    if (r.bottom < 0 || r.top > innerHeight * 6) return false; for (let p = el; p; p = p.parentElement) { const c = getComputedStyle(p); if (c.display === 'none' || c.visibility === 'hidden') return false; } return true; };
  const root = document.getElementById('backdrop') && document.getElementById('backdrop').classList.contains('show') ? document.getElementById('sheet') : document.body;
  const lab = el => (el.getAttribute('aria-label') || el.innerText || el.getAttribute('placeholder') || el.getAttribute('title') || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  const sel = el => (el.id ? '#' + el.id : el.className && typeof el.className === 'string' ? el.tagName.toLowerCase() + '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : el.tagName.toLowerCase());
  const out = { small: [], tiny: [], noname: [], over: [], contrast: [], inzoom: [] };
  // objetivos táctiles
  root.querySelectorAll('button, a[href], input:not([type=hidden]), select, textarea, [role=button], [data-pick]').forEach(el => {
    if (!vis(el) || el.disabled) return; if (el.closest('nav') && root !== document.body) return;
    let r = el.getBoundingClientRect(); const lb = el.closest('label'); if (lb && (el.type === 'checkbox' || el.type === 'radio' || el.type === 'file')) r = lb.getBoundingClientRect();
    let ew = r.width, eh = r.height; const af = getComputedStyle(el, '::after'); if (af.content && af.content !== 'none' && af.position === 'absolute') { ew = Math.max(ew, parseFloat(af.width) || 0); eh = Math.max(eh, parseFloat(af.height) || 0); }
    if (eh < 40 || ew < 40) out.small.push([sel(el), lab(el), Math.round(ew) + '×' + Math.round(eh)]);
    if (!lab(el) && el.tagName !== 'INPUT' && el.tagName !== 'SELECT' && el.tagName !== 'TEXTAREA') out.noname.push([sel(el), Math.round(r.width) + '×' + Math.round(r.height)]);
    if ((el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') && !['checkbox', 'radio', 'file', 'range'].includes(el.type) && parseFloat(getComputedStyle(el).fontSize) < 16) out.inzoom.push([sel(el), lab(el), getComputedStyle(el).fontSize]);
    if ((el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') && !['checkbox','radio','file','hidden'].includes(el.type) && !el.getAttribute('aria-label') && !el.closest('label') && !(el.id && document.querySelector('label[for="' + el.id + '"]')) && !el.getAttribute('placeholder')) out.noname.push([sel(el), 'campo sin etiqueta']);
  });
  // texto: tamaño y contraste
  const lum = c => { const a = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; };
  const parse = s => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(',').map(x => parseFloat(x)); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
  const bgOf = el => { let acc = null; for (let p = el; p; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.backgroundImage && cs.backgroundImage !== 'none') return null; const c = parse(cs.backgroundColor); if (c && c[3] > 0) { if (c[3] >= 0.99) { if (!acc) return c; const a = acc[3]; return [acc[0] * a + c[0] * (1 - a), acc[1] * a + c[1] * (1 - a), acc[2] * a + c[2] * (1 - a), 1]; } if (!acc) acc = c; } } return [255, 255, 255, 1]; };
  const seen = new Set();
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const n = w.currentNode, tx = n.nodeValue.trim(); if (tx.length < 2) continue; const el = n.parentElement; if (!el || !vis(el) || seen.has(el)) continue; seen.add(el);
    if (el.closest('svg, script, style, option')) continue;
    const cs = getComputedStyle(el), fs = parseFloat(cs.fontSize);
    if (fs < 11) out.tiny.push([sel(el), tx.slice(0, 30), fs + 'px']);
    const fg = parse(cs.color), bg = bgOf(el); if (!fg || !bg) continue;
    const a = fg[3], f = [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a)];
    const l1 = lum(f), l2 = lum(bg), cr = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    const big = fs >= 18.66 || (fs >= 14 && +cs.fontWeight >= 700);
    if (cr < (big ? 3 : 4.5)) out.contrast.push([sel(el), tx.slice(0, 30), cr.toFixed(2), fs + 'px', cs.color]);
  }
  // desborde horizontal
  const W = document.documentElement.clientWidth;
  root.querySelectorAll('*').forEach(el => { if (!vis(el)) return; const r = el.getBoundingClientRect(); if (r.right > W + 2 || r.left < -2) { let sc = false; for (let p = el.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') { sc = true; break; } } if (!sc) out.over.push([sel(el), Math.round(r.left) + '→' + Math.round(r.right)]); } });
  if (document.documentElement.scrollWidth > W + 1) out.over.push(['<html>', 'scrollWidth ' + document.documentElement.scrollWidth]);
  return out;
})()
"""
def run(vw, vh, tag, shots):
    res = {}
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        c = b.new_context(viewport={'width': vw, 'height': vh}, locale='es', device_scale_factor=2 if shots else 1); pg = c.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
        pg.route('**/*', sb.handle); pg.add_init_script(SEED); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(900)
        def snap(name, full=True):
            pg.wait_for_timeout(450); res[name] = pg.evaluate(JS)
            if shots: pg.screenshot(path='%s/%s_%s.png' % (OUT, tag, name), full_page=full)
        snap('00_bienvenida')
        login(pg, 'ana', 'secreta1', False); pg.wait_for_timeout(700); pg.evaluate("try{closeSheet()}catch(e){}"); pg.wait_for_timeout(300)
        pg.click('nav button[data-tab="hoy"]'); snap('01_hoy')
        pg.click('nav button[data-tab="comida"]'); snap('02_comida')
        pg.click('.meal-group[data-meal-id="dinner"] [data-mc-add]'); snap('03_anadir_alimento', False)
        pg.fill('#food-q', 'pollo'); pg.wait_for_timeout(1200); snap('04_buscar_pollo', False)
        pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
        pg.click('.meal-group[data-meal-id="lunch"] .meal-item .meal-item-name >> nth=0'); snap('05_porcion', False)
        pg.evaluate("document.getElementById('sheet-body').scrollTop=600"); snap('05b_porcion_abajo', False)
        pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
        pg.click('nav button[data-tab="gym"]'); snap('06_gym')
        pg.evaluate("openGymWorkout('r1', keyDate(), 'e1')"); snap('07_entreno', False)
        pg.evaluate("document.getElementById('sheet-body').scrollTop=500"); snap('07b_entreno_abajo', False)
        pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
        pg.evaluate("openGymEditor('r1')"); snap('08_editor_rutina', False)
        pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
        pg.click('nav button[data-tab="mas"]'); snap('09_mas')
        for name, key in [('10_ajustes', 'ajustes'), ('11_perfil_atleta', 'athlete'), ('12_objetivos', 'goals'), ('13_nutricion', 'nutri'), ('14_cal', 'cal'), ('15_pomo', 'pomo'), ('16_resumen_dia', 'daysum'), ('17_personalizar_hoy', 'hoylayout'), ('18_vinculos', 'links')]:
            try:
                pg.click('nav button[data-tab="mas"]'); pg.wait_for_timeout(300)
                if not pg.locator('[data-mas="%s"]' % key).count(): continue
                pg.click('[data-mas="%s"] >> nth=0' % key); pg.wait_for_timeout(500)
                sheet = pg.evaluate("document.getElementById('backdrop').classList.contains('show')")
                snap(name, not sheet)
                if sheet: pg.evaluate("closeSheet()"); pg.wait_for_timeout(300)
            except Exception as e: print('skip', name, str(e)[:80])
        res['_errs'] = errs
        b.close()
    return res
if __name__ == '__main__':
    r = run(390, 844, 'ip', True); json.dump(r, open(OUT + '/ip.json', 'w'), ensure_ascii=False, indent=1)
    r2 = run(360, 640, 'sm', True); json.dump(r2, open(OUT + '/sm.json', 'w'), ensure_ascii=False, indent=1)
    for tag, rr in (('390', r), ('360', r2)):
        print('==', tag, 'errores JS:', rr.get('_errs'))
        for k, v in rr.items():
            if k.startswith('_'): continue
            print('%-22s chicos %-3d sin-nombre %-3d letra<11 %-3d contraste %-3d desborde %-3d' % (k, len(v['small']), len(v['noname']), len(v['tiny']), len(v['contrast']), len(v['over'])))
