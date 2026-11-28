# Imágenes de los ejercicios en el widget de gym: la foto 'gym_live' lleva los cuadros
# de la base (URL) o la clave de la foto propia, que se manda al teléfono una sola vez.
from playwright.sync_api import sync_playwright
import os, json
exec(open('fake_links.py').read())
lang='es'
PHOTO='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
SEED="""localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('gym_routines',JSON.stringify([{id:'rc1',name:'Pecho / Espalda',createdAt:Date.now()-4*864e5,exercises:[
 {id:'x0',name:'Sin imagen',sets:[{count:1,reps:'10'}]},
 {id:'x1',name:'Press banca',dbId:'Barbell_Bench_Press_-_Medium_Grip',sets:[{count:2,reps:'8'}]},
 {id:'x2',name:'Remo con foto',photo:'%s',sets:[{count:2,reps:'10'}]}]}]));
var sc={};sc[String(new Date().getDay())]='rc1';localStorage.setItem('gym_schedule',JSON.stringify(sc));}""" % PHOTO
FAKE = """
window.__gl=null; window.__img=[]; window.__acts=[];
window.Android = { setGymLive(j){ window.__gl=JSON.parse(j); }, setGymImg(k,d){ window.__img.push([k,d.length]); },
  consumeWidgetActions(){ const a=JSON.stringify(window.__acts); window.__acts=[]; return a; } };
"""
ok=[]
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ')+name, extra)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    c=b.new_context(viewport={'width':400,'height':860},locale=lang); pg=c.new_page(); pg.errs=[]; pg.on('pageerror',lambda e:pg.errs.append(str(e)))
    pg.on('dialog',lambda d:d.accept()); pg.route('**/*',sb.handle); pg.add_init_script(SEED); pg.add_init_script(FAKE); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600)
    login(pg,'ana','secreta1',False)
    pg.wait_for_timeout(1500)
    pg.evaluate("gymLivePush()"); pg.wait_for_timeout(1500)
    g=pg.evaluate("window.__gl"); td=pg.evaluate("String(new Date().getDay())")
    w=g['week'].get(td,{})
    check('sin entrenamiento: la rutina de hoy lleva la imagen del primer ejercicio que tiene', w.get('img') and len(w['img'])==2 and w['img'][0].endswith('/0.jpg') and 'Barbell_Bench_Press' in w['img'][0], w.get('img'))
    check('la base se cargó sola para tener las imágenes', pg.evaluate("!!window.GYM_DB"))
    # entrenamiento en curso
    pg.evaluate("openGymWorkout('rc1', keyDate())"); pg.wait_for_timeout(800)
    pg.click('.gym-set[data-ex="x0"][data-i="0"] .gym-check'); pg.wait_for_timeout(900)
    pg.evaluate("gymRestStop && gymRestStop(); gymLivePush(); gymLivePush()"); pg.wait_for_timeout(500)
    g=pg.evaluate("window.__gl"); im=g.get('imgs',{})
    check('en curso: el ejercicio de la base trae sus dos cuadros', im.get('x1') and len(im['x1'])==2 and im['x1'][1].endswith('/1.jpg'), im.get('x1'))
    check('la foto propia va por clave', im.get('x2') and len(im['x2'])==1 and im['x2'][0].startswith('k:p'), im.get('x2'))
    check('el que no tiene imagen no aparece', 'x0' not in im)
    sent=pg.evaluate("window.__img")
    check('la foto se manda al teléfono una sola vez aunque haya varios envíos', len(sent)==1 and sent[0][0]==im['x2'][0][2:] and sent[0][1]==len(PHOTO), sent)
    check('la foto no viaja dentro de la foto gym_live', 'base64' not in json.dumps(g))
    # reemplazo: la imagen sigue al ejercicio que se hace en su lugar
    pg.evaluate("(()=>{const all=gymLogs(); const lg=all[keyDate()]; lg.swap={x2:{name:'Remo con barra',dbId:'Bent_Over_Barbell_Row'}}; saveGymLogs(all);})()"); pg.wait_for_timeout(300)
    pg.evaluate("gymLivePush()"); pg.wait_for_timeout(300)
    im=pg.evaluate("window.__gl.imgs")
    check('con reemplazo, la imagen es la del ejercicio nuevo', im.get('x2') and 'Bent_Over_Barbell_Row' in im['x2'][0], im.get('x2'))
    # sin la función nativa (APK viejo): no se nombra una foto que el teléfono no tiene
    pg.evaluate("delete window.Android.setGymImg; _gymImgSent.clear(); (()=>{const all=gymLogs(); delete all[keyDate()].swap; saveGymLogs(all);})(); gymLivePush()"); pg.wait_for_timeout(300)
    im=pg.evaluate("window.__gl.imgs")
    check('APK sin setGymImg: la foto propia no se manda ni se nombra', 'x2' not in im and 'x1' in im)
    check('sin errores', not pg.errs, pg.errs)
print('RESULTADO', 'PASA' if all(ok) else 'FALLA')
