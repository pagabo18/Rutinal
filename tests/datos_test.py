# Consumo de datos de la sincronización: lo último que cambió no se vuelve a bajar en cada
# sincronización (antes sí, y con una rutina con fotos eran cientos de KB cada vez).
from playwright.sync_api import sync_playwright
import json
from fake_sb import FakeSB
sb=FakeSB(); sb.add('ana','secreta1')
BIG='data:image/jpeg;base64,'+'A'*200000
SEED="""localStorage.setItem('rutinal_lang','es');
if(!localStorage.getItem('__seeded')){localStorage.setItem('__seeded','1');
localStorage.setItem('weight_log',JSON.stringify({'2026-11-20':78.2}));
localStorage.setItem('gym_routines',JSON.stringify([{id:'r1',name:'Con foto',createdAt:1,exercises:[{id:'x1',name:'Remo',photo:'%s',sets:[{count:2,reps:'10'}]}]}]));}""" % BIG
ok=[]
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ')+name, extra)
def new_ctx(b,seed=True):
    ctx=b.new_context(viewport={'width':400,'height':860},locale='es'); pg=ctx.new_page(); pg.errs=[]; pg.on('pageerror',lambda e:pg.errs.append(str(e)))
    pg.on('dialog',lambda d:d.accept()); pg.route('**/*',sb.handle)
    pg.add_init_script(SEED if seed else "localStorage.setItem('rutinal_lang','es');")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600); return pg
def login(pg,u,pw):
    pg.fill('#auth-user',u); pg.fill('#auth-pass',pw); pg.click('#auth-submit'); pg.wait_for_timeout(1200)
def sync(pg,n=1):
    for _ in range(n): pg.evaluate("syncNow()"); pg.wait_for_timeout(500)
def reset(): sb.down_bytes=0; sb.down_vals=0; sb.up_bytes=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    A=new_ctx(b); login(A,'ana','secreta1'); A.click('#sync-on'); A.wait_for_timeout(1500)
    check('primera subida: la rutina con foto está en el servidor', ('uid-ana','gym_routines','') in sb.docs and sb.up_bytes>200000, sb.up_bytes)
    check('lo recién subido no se bajó', sb.down_vals==0, sb.down_vals)
    # 5 sincronizaciones sin cambios: lo último (la rutina de 200 KB) no se vuelve a bajar
    reset(); sync(A,5)
    check('sincronizar sin cambios no baja contenido', sb.down_vals==0 and sb.down_bytes<5000, (sb.down_vals, sb.down_bytes))
    check('ni sube nada', sb.up_bytes==0, sb.up_bytes)
    # un cambio propio chico: se sube y no se vuelve a bajar
    reset(); A.evaluate("(()=>{const w=S.get('weight_log',{}); w['2026-11-22']=77.9; S.set('weight_log',w);})()"); sync(A,4)
    check('cambio propio: se sube una vez y no se baja', sb.docs[('uid-ana','weight_log','2026-11-22')]['value']==77.9 and sb.down_vals==0 and sb.up_bytes<500, (sb.down_vals, sb.down_bytes, sb.up_bytes))
    # editar la rutina: se sube (200 KB) y no regresa
    reset(); A.evaluate("(()=>{const r=gymRoutines(); r[0].name='Con foto 2'; saveGymRoutines(r);})()"); sync(A,4)
    check('editar la rutina con foto: sube una vez, no la baja', sb.docs[('uid-ana','gym_routines','')]['value'][0]['name']=='Con foto 2' and 200000<sb.up_bytes<260000 and sb.down_vals==0, (sb.up_bytes, sb.down_vals, sb.down_bytes))
    # otro dispositivo cambia algo: A sí lo recibe, una sola vez
    B=new_ctx(b,seed=False); login(B,'ana','secreta1'); B.click('#sync-on'); B.wait_for_timeout(1500)
    check('dispositivo nuevo recibe todo', B.evaluate("gymRoutines()[0].name")=='Con foto 2' and B.evaluate("S.get('weight_log',{})['2026-11-22']")==77.9)
    B.evaluate("(()=>{const w=S.get('weight_log',{}); w['2026-11-23']=77.5; S.set('weight_log',w);})()"); sync(B,1)
    B.context.close() # que sus sincronizaciones pendientes no cuenten en lo que sigue
    reset(); sync(A,1)
    check('A recibe el cambio de B', A.evaluate("S.get('weight_log',{})['2026-11-23']")==77.5 and sb.down_vals>=1, sb.down_vals)
    first=sb.down_vals; sync(A,4)
    check('y no lo vuelve a bajar', sb.down_vals==first, (first, sb.down_vals))
    # un cambio que quedó guardado con fecha anterior a lo último visto (estaba a medio guardar): el margen de 5 s lo alcanza
    mx=A.evaluate("JSON.parse(localStorage.getItem('__sync')).pulledAt")
    from datetime import datetime, timedelta
    late=(datetime.fromisoformat(mx)-timedelta(seconds=2)).isoformat()
    sb.docs[('uid-ana','hydration_log','2026-11-23')]={'value':5,'updated_at':late}
    reset(); sync(A,1)
    check('cambio con fecha anterior (dentro del margen) sí llega', A.evaluate("S.get('hydration_log',{})['2026-11-23']")==5, (mx, late))
    v=sb.down_vals; sync(A,3)
    check('y después ya no se baja nada', sb.down_vals==v, (v, sb.down_vals))
    # instalación que viene de la versión anterior (sin fechas guardadas): una bajada y luego nada
    A.evaluate("(()=>{const m=JSON.parse(localStorage.getItem('__sync')); delete m.stamps; localStorage.setItem('__sync',JSON.stringify(m));})()")
    reset(); sync(A,1); v=sb.down_vals; sync(A,3)
    check('al actualizar desde la versión anterior: una bajada y ya', v>=1 and sb.down_vals==v, (v, sb.down_vals))
    # fechas con microsegundos iguales al milisegundo
    check('compara fechas con microsegundos', A.evaluate("[syncTsCmp('2026-11-29T13:55:48.048337+00:00','2026-11-29T13:55:48.048901+00:00')<0, syncTsCmp('2026-11-29T13:55:48.05+00:00','2026-11-29T13:55:48.048901+00:00')>0, syncTsCmp('2026-11-29T13:55:48+00:00','2026-11-29T13:55:48+00:00')===0]")==[True,True,True])
    check('sin errores', not A.errs and not B.errs, (A.errs,B.errs))
    # tras la primera subida, la bajada inicial tampoco repite el contenido

    b.close()
print('RESULTADO', 'PASA' if all(ok) else 'FALLA')
