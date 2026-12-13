# Inyección de código del atleta al especialista (XSS almacenado), puntos C8–C11, P1 y P2 del informe de seguridad.
# El atleta puede escribir cualquier JSON en sus documentos (user_docs) y en sus check-ins; el especialista
# vinculado los lee en la ficha. Aquí se meten valores hostiles donde la app espera números, ids o fotos.
# Las dos capas se prueban por separado:
#   · «entrada»: la ficha tal cual. Además, lo que entra (documentos y check-ins) debe quedar limpio.
#   · «inserción»: se apaga la limpieza de entrada (sanDocs y sanCheckins devuelven lo que reciben) y se
#     recorre la misma ficha: solo queda el escape en el punto donde se pinta.
# Un punto falla si se creó un elemento con el marcador data-pwn, si corrió su onerror o si la pantalla no se pintó.
import sys, json, datetime
exec(open('fake_links.py').read())
def X(tag): return '<img src=x data-pwn="%s" onerror="(window.__xss=window.__xss||[]).push(\'%s\')">' % (tag, tag)
def Q(tag): return 'x" data-pwn="%s" onerror="(window.__xss=window.__xss||[]).push(\'%s\')' % (tag, tag)   # se sale de un atributo
def QX(tag): return 'x">' + X(tag)
today=datetime.date.today(); day=lambda n: (today+datetime.timedelta(days=n)).isoformat()
monday=lambda n: (today-datetime.timedelta(days=today.weekday()+7*n)).isoformat()
ANA=sb.users['ana']['id']; CAR=sb.users['carlos-coach']['id']
sb.links.append({'id':'lc','spec':CAR,'client':ANA,'role':'coach','status':'active','code':None})
SETS=[{'count':3,'reps':'8'}]
def put(key,value,sub=''): sb.docs[(ANA,key,sub)]={'value':value,'updated_at':sb.ts()}
def athlete(s=''):
    """Documentos y check-ins del atleta con valores hostiles. s distingue la pasada."""
    for k in [k for k in sb.docs if k[0]==ANA]: del sb.docs[k]
    put('gym_routines',[{'id':'r1','name':'Pierna A','exercises':[{'id':'e1','name':'Sentadilla','photo':Q('C8'+s),'sets':SETS},{'id':'e2','name':'Peso muerto','sets':SETS}]},
        # P1: rutina que le asignó OTRO especialista y que el atleta guarda en sus documentos
        {'id':'asg_zz','name':'De otro especialista','assigned':{'by':'Nora','role':'fisioterapeuta','sig':'1'},'exercises':[{'id':'z1','name':'Puente','photo':Q('P1'+s),'sets':SETS}]}])
    put('gym_schedule',{'0':'r1','1':'asg_zz','2':'r1','3':'asg_zz','4':'r1','5':'asg_zz','6':'r1'})
    put('goals',[{'id':'g1','type':'custom','title':'Dominadas','target':10,'snap':{'p':QX('C11.w'+s),'c':'2','t':'10'}},
                 {'id':'g2','type':'sessions','target':3,'snap':{'p':X('C11.p'+s),'c':'1','t':'3'}}])
    put('athlete_profile',{'sports':['running'],'level':X('C10.level'+s),'days':X('C10.days'+s),'goal':'Correr 10 km','marks':{}})
    put('act_log',[{'id':'k1','sport':X('C10.sport'+s),'dist_km':5,'time':1560}],day(-1))
    put('gym_logs',{'routineId':'r1','done':True,'start':1,'end':3600001,'ex':{'e1':[{'kg':'80','reps':'8','done':True}]},'feel':{'mood':4,'pain':X('C9.fpain'+s),'rpe':X('C9.frpe'+s)}},day(-2))
    # P2: la fecha (clave del documento) la pone el atleta
    put('gym_logs',{'routineId':'r1','done':True,'ex':{'e1':[{'kg':'82','reps':'8','done':True}]}},day(-1)+'" data-pwn="P2'+s)
    A=lambda f: X('C9.'+f+s)
    auto={'wAvg':78.2,'wN':A('wN'),'wRate':A('wRate'),'workouts':A('workouts'),'planned':A('planned'),'painMax':A('painMax'),'acts':A('acts'),'actKm':A('actKm'),'actMin':A('actMin'),
          'mealDays':A('mealDays'),'kcalAvg':A('kcalAvg'),'kcalGoal':2000,'protAvg':A('protAvg'),'protGoal':150,'stepsAvg':8000,'stepsGoal':9000,'stepsOk':A('stepsOk'),'cardioMin':A('cardioMin'),'cardioGoal':150,'cardioOk':A('cardioOk')}
    data={'auto':auto,'dietAdh':A('dietAdh'),'trainAdh':A('trainAdh'),'sleepH':7,'waist':80,'wins':'Todo bien'}
    for k in ['energy','hunger','sleep','stress','digestion','recovery','mood']: data[k]=A(k)
    prev={'auto':{'wAvg':78.9,'wN':3,'workouts':3,'planned':4},'dietAdh':80,'trainAdh':75,'energy':3,'mood':4}
    sb.tables['checkins']=[{'id':'ck2','client_id':ANA,'week_of':monday(0),'data':data,'created_at':day(0)+'T10:00:00+00:00','updated_at':day(0)+'T10:00:00+00:00','status':'active'},
                           {'id':'ck1','client_id':ANA,'week_of':monday(1),'data':prev,'created_at':day(-7)+'T10:00:00+00:00','updated_at':day(-7)+'T10:00:00+00:00','status':'active'}]
PWN="({x:(window.__xss||[]).slice(), n:[...document.querySelectorAll('[data-pwn]')].map(e=>e.dataset.pwn)})"
def walk(C):
    hit=set(); seen={}
    def grab(w=600):
        C.wait_for_timeout(w); r=C.evaluate(PWN); hit.update(r['x']); hit.update(r['n'])
    C.evaluate("closeSheet(); window.__xss=[]; _spDocs=null; _sp.logs=null; _sp.ckOpen=false; _sp.tab='resumen'; spOpenClient(spOthers(spClients(_sp.links))[0], true)"); grab(2000)
    tabs=C.evaluate("[...document.querySelectorAll('[data-sp-t]')].map(b=>b.dataset.spT)")
    for tb in tabs:
        C.evaluate("document.querySelector('[data-sp-t=\"%s\"]').click()"%tb); grab(900)
        if C.evaluate("!!document.querySelector('.hd-goal')"): seen['C11']=True
        if C.evaluate("[...document.querySelectorAll('.sp-card-n')].some(e=>/Perfil de atleta/.test(e.textContent))"): seen['C10']=True
        if C.evaluate("document.querySelectorAll('.spf-th .gym-media').length>0"): seen['C8']=True
        # P1: la rutina que le asignó otro especialista tiene que haberse pintado, con la miniatura de su ejercicio
        if C.evaluate("[...document.querySelectorAll('.spf-dw')].some(b=>/De otro especialista/.test(b.textContent)&&!!b.querySelector('.spf-th .gym-media'))"): seen['P1']=True
        if C.evaluate("!!document.getElementById('sp-gymcal') && !document.querySelector('#sp-logs input[data-lg-pick]')"): C.evaluate("document.getElementById('sp-gymcal').click()"); grab(900)
        if C.evaluate("!!document.querySelector('#sp-logs input[data-lg-pick]')"): seen['P2']=True
        if C.evaluate("!!document.getElementById('sp-ck-open')"):
            C.evaluate("document.getElementById('sp-ck-open').click()"); grab(1800)
            seen['C9']=C.evaluate("document.querySelectorAll('#sp-ck .ant-c.ck-tap').length>3 && !!document.querySelector('#sp-ck .ck-trr')")
            for i in range(C.evaluate("document.querySelectorAll('#sp-ck [data-ckd]').length")):
                C.evaluate("document.querySelectorAll('#sp-ck [data-ckd]')[%d].click()"%i); grab(350)
                seen['C9d']=seen.get('C9d',False) or C.evaluate("!!document.querySelector('#sheet-body .ckd')")
                C.evaluate("closeSheet()")
        # hojas de un día de «Su semana»
        for i in range(min(2,C.evaluate("document.querySelectorAll('[data-spf-dw]').length"))):
            C.evaluate("document.querySelectorAll('[data-spf-dw]')[%d].click()"%i); grab(700); C.evaluate("closeSheet()")
    seen['tabs']=tabs
    return hit, seen
res=[]
def verdict(name, pref, hit, seen=True):
    bad=sorted(t for t in hit if any(t.startswith(p) for p in pref))
    ok=bool(seen) and not bad; res.append(ok)
    print(('ok    ' if ok else 'FALLA ')+name+('' if ok else ('  → se ejecutó/creó: '+', '.join(bad) if bad else '  → la pantalla no se pintó')))
PTS=[('C8 foto de ejercicio del atleta (Plan)',['C8'],['C8']),('C9 datos del check-in (tarjetas, tabla y detalle)',['C9'],['C9','C9d']),('C10 perfil y actividad del atleta',['C10'],['C10']),
     ('C11 progreso de un objetivo',['C11'],['C11']),('P1 rutina de otro especialista en los documentos del atleta',['P1'],['P1']),('P2 fecha del registro en un atributo',['P2'],['P2'])]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    C=new_ctx(b,'es',False); login(C,'carlos-coach','secreta2')
    if C.locator('[data-who="spec"]').count(): C.click('[data-who="spec"]')
    C.wait_for_timeout(2500); C.wait_for_load_state('load'); C.wait_for_timeout(800)
    C.click('nav button[data-tab="sp-clients"]'); C.wait_for_timeout(1500)
    # ---------- 1) Entrada ----------
    athlete(''); hit,seen=walk(C); print('pestañas:', seen['tabs'])
    for name,pref,sk in PTS: verdict('entrada   '+name, [x for x in pref], hit, all(seen.get(k) for k in sk))
    L1=C.evaluate("""(async()=>{const tag=/<[A-Za-z\\/!?]/, o={};
      const deep=v=>typeof v==='string'?tag.test(v):v&&typeof v==='object'?Object.keys(v).some(k=>/[<>"']/.test(k)||deep(v[k])):false;
      const rows=(_spDocs&&_spDocs.rows)||[], val=k=>(rows.find(r=>r.key===k&&!r.sub)||{}).value;
      o.documentos_sin_etiquetas=rows.length>3&&!deep(rows);
      const rs=val('gym_routines')||[]; o.foto=rs.length===2&&rs.every(r=>r.exercises.every(e=>!e.photo||/^data:image\\//.test(e.photo)));
      const g=val('goals')||[]; o.avance_objetivo=g.length===2&&g.every(x=>!x.snap||typeof x.snap.p==='number');
      const ap=val('athlete_profile')||{}; o.perfil=(ap.level==null||/^[^<>"']*$/.test(ap.level))&&(ap.days==null||typeof ap.days==='number')&&!!ap.sports;
      o.fecha=rows.every(r=>!/[<>"']/.test(r.sub||''));
      let ck=null; try{ ck=sanCheckins(await sbRest('checkins?select=id,week_of,data,created_at,updated_at&client_id=eq.'+encodeURIComponent(_sp.client.client_id)+'&order=week_of.desc&limit=26')); }catch(e){}
      const d=ck&&ck[0]&&ck[0].data;
      o.checkin=!!d&&!deep(ck)&&Object.keys(d.auto).every(k=>d.auto[k]==null||typeof d.auto[k]==='number')&&['dietAdh','trainAdh','energy','mood'].every(k=>d[k]==null||typeof d[k]==='number');
      return o})()""")
    for k,v in L1.items(): res.append(bool(v)); print(('ok    ' if v else 'FALLA ')+'entrada   queda limpio al entrar: '+k)
    # ---------- 2) Inserción: sin la limpieza de entrada ----------
    C.evaluate("window.sanDocs=r=>r; window.sanCheckins=r=>r")
    athlete('s'); hit,seen=walk(C)
    for name,pref,sk in PTS: verdict('inserción '+name, [x for x in pref], hit, all(seen.get(k) for k in sk))
    print('errs', C.errs)
    b.close()
print('%d/%d'%(sum(res),len(res)))
sys.exit(0 if all(res) else 1)
