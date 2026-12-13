# Inyección de código del especialista al atleta (XSS almacenado), puntos C1–C7 y P4 del informe de seguridad.
# El servidor deja que un especialista vinculado escriba cualquier JSON en assignments.payload. Aquí se meten
# valores hostiles donde la app espera números, ids, unidades o fotos y se recorre la app del atleta.
# Cada punto se revisa dos veces, porque las dos capas se prueban por separado:
#   · «entrada»: el dato llega del servidor (asgRefresh). Además de no ejecutarse, debe quedar limpio al guardarse.
#   · «guardado»: el dato ya está en el teléfono (localStorage) y no vuelve a pasar por la entrada: solo lo para
#     el escape en el punto donde se pinta.
# Un punto falla si se creó un elemento con el marcador data-pwn, si corrió su onerror o si la pantalla no se pintó.
import sys, os, json, datetime
exec(open('fake_links.py').read())
def X(tag): return '<img src=x data-pwn="%s" onerror="(window.__xss=window.__xss||[]).push(\'%s\')">' % (tag, tag)
def Q(tag): return 'x" data-pwn="%s" onerror="(window.__xss=window.__xss||[]).push(\'%s\')' % (tag, tag)   # se sale de un atributo
def QX(tag): return 'x">' + X(tag)
day=lambda n: (datetime.date.today()+datetime.timedelta(days=n)).isoformat()
ANA=sb.users['ana']['id']; CAR=sb.users['carlos-coach']['id']; NOR=sb.users['nora']['id']
sb.links.append({'id':'lc','spec':CAR,'client':ANA,'role':'coach','status':'active','code':None})
sb.links.append({'id':'ln','spec':NOR,'client':ANA,'role':'nutriologo','status':'active','code':None})
def asg(i,kind,name,payload,spec=CAR,role='coach'):
    return {'id':'a%d'%i,'kind':kind,'name':name,'payload':payload,'note':None,'author_name':'Carlos','role':role,'status':'active',
            'client_id':ANA,'specialist_id':spec,'created_at':'2026-12-01T10:00:%02d+00:00'%i,'expires_at':None}
SETS=[{'count':3,'reps':'8'}]
def server(s=''):
    return [
      asg(1,'goal','Dominadas',{'type':'custom','title':'Dominadas','target':10,'start':0,'cur':2,'unit':X('C1'+s)}),
      asg(2,'goal','Sesiones',{'type':'sessions','target':3,'weeks':{'length':X('P4'+s)}}),
      asg(3,'routine','Torso hostil',{'exercises':[{'id':'e1','name':'Press banca','photo':Q('C2'+s),'circuit':X('C6'+s),'sets':SETS},
                                                   {'id':QX('C5'+s),'name':'Remo con barra','circuit':X('C6'+s),'sets':SETS}]}),
      asg(4,'phase','Fases del plan',{'phases':[{'id':'p1','type':'cut','name':X('C3'+s),'start':day(-3),'end':day(30)}]}),
      asg(5,'targets','Metas',{'kcal':2000,'protein':X('C4p'+s),'carbs':X('C4c'+s),'fat':X('C4f'+s)},NOR,'nutriologo'),
    ]
# Lo mismo, pero ya guardado en el teléfono como datos propios (no pasa por la entrada)
STORED="""(()=>{const G=%s;
  S.set('goals',[{id:'gb',type:'custom',title:'Dominadas',target:10,start:0,cur:2,unit:G.c1,created:keyDate()},{id:'gb2',type:'sessions',target:3,weeks:{length:G.p4},created:keyDate()}]);
  S.set('gym_routines',[{id:'rb',name:'Torso guardado',exercises:[{id:'b1',name:'Press banca',photo:G.c2,circuit:G.c6,sets:[{count:3,reps:'8'}]},{id:G.c5,name:'Remo con barra',circuit:G.c6,sets:[{count:3,reps:'8'}]}]}]);
  S.set('phases',[{id:'pb',type:'cut',name:G.c3,start:G.d0,end:G.d1}]);
  window.assignedTargets=()=>({kcal:2000,protein:G.c4p,carbs:G.c4c,fat:G.c4f});
})()""" % json.dumps({'c1':X('C1s'),'p4':X('P4s'),'c2':Q('C2s'),'c6':X('C6s'),'c5':QX('C5s'),'c3':X('C3s'),'c4p':X('C4ps'),'c4c':X('C4cs'),'c4f':X('C4fs'),'d0':day(-3),'d1':day(30)})
PWN="({x:(window.__xss||[]).slice(), n:[...document.querySelectorAll('[data-pwn]')].map(e=>e.dataset.pwn)})"
def walk(A, rid):
    """Recorre las pantallas del atleta. Devuelve (marcadores que dispararon, pantallas que sí se pintaron)."""
    hit=set(); seen={}
    def grab(w=500):
        A.wait_for_timeout(w); r=A.evaluate(PWN); hit.update(r['x']); hit.update(r['n'])
    tab=lambda t: A.evaluate("document.querySelector('nav button[data-tab=\"%s\"]').click()"%t)
    A.evaluate("closeSheet()"); tab('hoy'); A.evaluate("renderHoyDash()"); grab()
    seen['C1']=A.evaluate("!!document.querySelector('[data-hd-goals] .hd-goal')")
    A.evaluate("openGoals()"); grab(); seen['P4']=A.evaluate("document.querySelectorAll('#sheet-body [data-goal]').length>=2")
    A.evaluate("closeSheet()"); tab('gym'); grab(900)
    seen['C2']=A.evaluate("document.querySelectorAll('[data-gym-open]').length>0")
    A.evaluate("document.querySelector('[data-gym-open=\"%s\"]').click()"%rid); grab(900)
    seen['C5']=seen['C6']=A.evaluate("document.querySelectorAll('.gym-ex').length>=2")
    A.evaluate("typeof closeGymWorkout==='function'&&closeGymWorkout()"); A.evaluate("openGymEditor(%s)"%json.dumps(rid)); grab(700)
    seen['C5e']=A.evaluate("document.querySelectorAll('.ge-ex').length>=2")
    A.evaluate("document.querySelectorAll('[data-ge-open]').forEach(b=>b.click())"); grab(500)
    A.evaluate("_gymEdit=null"); tab('mas'); A.evaluate("renderMas()"); grab()
    seen['C3']=A.evaluate("!!document.querySelector('#tab-mas .mas-card')")
    tab('comida'); A.evaluate("renderComida()"); grab(900)
    seen['C4']=A.evaluate("(()=>{const t=calcNutriTargets(nutriProfile()); return !!t.assigned})()")
    tab('habitos'); grab(600); seen['C4']=seen['C4'] and A.evaluate("document.querySelectorAll('#tab-habitos .meta').length>0")
    tab('editar'); A.evaluate("renderEditNutri()"); grab(600); seen['C4']=seen['C4'] and A.evaluate("!!document.querySelector('.nutri-sum-macro')")
    A.evaluate("closeSheet()")
    return hit, seen
res=[]
def verdict(name, tags, hit, seen=True):
    bad=sorted(t for t in tags if t in hit)
    ok=seen and not bad; res.append(ok)
    print(('ok    ' if ok else 'FALLA ')+name+('' if ok else ('  → se ejecutó/creó: '+', '.join(bad) if bad else '  → la pantalla no se pintó')))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    A=new_ctx(b,'es',True); login(A,'ana','secreta1')
    # ---------- 1) Entrada: llega del servidor ----------
    sb.tables['assignments']=server(); A.evaluate("asgRefresh(true)"); A.wait_for_timeout(1500)
    hit,seen=walk(A,'asg_a3')
    for pt,tags,sk in [('C1 unidad/meta de objetivo (Hoy y hoja)',['C1'],'C1'),('C2 foto de ejercicio',['C2'],'C2'),('C3 nombre de fase (Más)',['C3'],'C3'),
                       ('C4 metas de macros (Comida)',['C4p','C4c','C4f'],'C4'),('C5 id de ejercicio (entreno y editor)',['C5'],'C5'),('C6 etiqueta de circuito',['C6'],'C6'),('P4 length falso en semanas cumplidas',['P4'],'P4')]:
        verdict('entrada  '+pt, tags, hit, seen[sk] and seen.get('C5e',True))
    # C7: kcal en el visor de la asignación y en su resumen
    sb.tables['assignments']=[asg(6,'targets','Metas',{'kcal':X('C7'),'protein':X('C7p'),'carbs':1,'fat':1},NOR,'nutriologo')]
    A.evaluate("asgRefresh(true)"); A.wait_for_timeout(1200)
    A.evaluate("(()=>{const a=asgList().find(x=>x.kind==='targets'); openAssignmentView(a); document.getElementById('sheet-body').insertAdjacentHTML('beforeend','<div id=sumx>'+asgSummary('targets',a.payload)+'</div>')})()"); A.wait_for_timeout(500)
    r=A.evaluate(PWN); verdict('entrada  C7 kcal en el visor de la asignación', ['C7','C7p'], set(r['x'])|set(r['n']), A.evaluate("!!document.getElementById('sumx')"))
    # Capa de entrada: lo que quedó guardado no trae etiquetas ni tipos falsos
    sb.tables['assignments']=server(); A.evaluate("closeSheet(); asgRefresh(true)"); A.wait_for_timeout(1500)
    L1=A.evaluate("""(()=>{const tag=/<[A-Za-z\\/!?]/, o={};
      const deep=v=>typeof v==='string'?tag.test(v):v&&typeof v==='object'?Object.keys(v).some(k=>tag.test(k)||deep(v[k])):false;
      const r=gymRoutines().find(x=>x.assigned)||{exercises:[]}, g=goalsAll().filter(x=>x.assigned), ph=phasesAll().filter(x=>x.assigned), tg=assignedTargets()||{};
      o.sin_etiquetas=!deep(asgList())&&!deep(r)&&!deep(g)&&!deep(ph);
      o.foto=r.exercises.length===2&&r.exercises.every(e=>!e.photo||/^data:image\\//.test(e.photo));
      o.ids=r.exercises.length===2&&r.exercises.every(e=>/^[A-Za-z0-9_-]+$/.test(e.id));
      o.circuito=r.exercises.every(e=>e.circuit==null||Number.isInteger(e.circuit));
      o.objetivo=g.length===2&&g.every(x=>typeof x.target==='number'&&!(x.weeks&&!Array.isArray(x.weeks)))&&g.every(x=>!x.unit||x.unit.length<=12);
      o.metas=['kcal','protein','carbs','fat'].every(k=>typeof tg[k]==='number');
      return o})()""")
    for k,v in L1.items(): res.append(bool(v)); print(('ok    ' if v else 'FALLA ')+'entrada  queda limpio al guardarse: '+k)
    # ---------- 2) Guardado: ya está en el teléfono ----------
    sb.tables['assignments']=[]; A.evaluate("asgRefresh(true)"); A.wait_for_timeout(1200)
    A.evaluate("window.__xss=[]"); A.evaluate(STORED)
    hit,seen=walk(A,'rb')
    for pt,tags,sk in [('C1 unidad/meta de objetivo (Hoy y hoja)',['C1s'],'C1'),('C2 foto de ejercicio',['C2s'],'C2'),('C3 nombre de fase (Más)',['C3s'],'C3'),
                       ('C4 metas de macros (Comida)',['C4ps','C4cs','C4fs'],'C4'),('C5 id de ejercicio (entreno y editor)',['C5s'],'C5'),('C6 etiqueta de circuito',['C6s'],'C6'),('P4 length falso en semanas cumplidas',['P4s'],'P4')]:
        verdict('guardado '+pt, tags, hit, seen[sk] and seen.get('C5e',True))
    A.evaluate("""(()=>{window.__xss=[]; const a={kind:'targets',name:'Metas',payload:%s}; openAssignmentView(a); document.getElementById('sheet-body').insertAdjacentHTML('beforeend','<div id=sumx>'+asgSummary('targets',a.payload)+'</div>')})()""" % json.dumps({'kcal':X('C7s'),'protein':X('C7ps'),'carbs':1,'fat':1})); A.wait_for_timeout(500)
    r=A.evaluate(PWN); verdict('guardado C7 kcal en el visor de la asignación', ['C7s','C7ps'], set(r['x'])|set(r['n']), A.evaluate("!!document.getElementById('sumx')"))
    # ---------- 3) Copia hecha antes del arreglo ----------
    # El teléfono ya tenía la asignación hostil guardada tal cual (__asg) y copiada a sus rutinas, y el atleta le
    # añadió un ejercicio a su copia. Al abrir la versión nueva, aunque no haya red, la copia se limpia en sitio:
    # lo hostil ya no está y su ejercicio se conserva; al volver la conexión tampoco se pierde.
    A.evaluate("""(()=>{const rows=%s, a=rows.find(x=>x.kind==='routine'); localStorage.removeItem('__asgv'); localStorage.setItem('__asg',JSON.stringify(rows));
      const c=Object.assign({},JSON.parse(JSON.stringify(a.payload)),{id:'asg_'+a.id,name:a.name,assigned:{by:'Carlos',role:'coach',sig:asgSig(a),until:null}});
      c.exercises.push({id:'mio',name:'Curl que añadió el atleta',sets:[{count:2,reps:'12'}]}); S.set('gym_routines',[c]);})()""" % json.dumps([r for r in server('m') if r['kind']=='routine']))
    CLEAN="(()=>{const r=gymRoutines().find(x=>x.id==='asg_a3'); return !!r&&r.exercises.length===3&&r.exercises.some(e=>e.id==='mio')&&r.exercises.every(e=>(!e.photo||/^data:image\\//.test(e.photo))&&/^[A-Za-z0-9_-]+$/.test(e.id)&&(e.circuit==null||Number.isInteger(e.circuit)))})()"
    # NO_RESAN=1 apaga la limpieza en sitio, para comprobar que estos checks la prueban: con ella apagada deben fallar
    if os.environ.get('NO_RESAN'): A.evaluate("window.asgResan=()=>{}")
    sb.net=False; A.evaluate("window.__xss=[]; asgRefresh(true)"); A.wait_for_timeout(800)   # sin recargar: un service worker serviría otra copia de la app
    v=A.evaluate(CLEAN); res.append(bool(v)); print(('ok    ' if v else 'FALLA ')+'guardado copia vieja de una asignación: se limpia al abrir sin conexión y conserva lo que editó el atleta')
    # Todavía sin conexión: se pinta la copia (lista de Gym, entreno y editor). Si se limpió en sitio, en la página no queda ni
    # rastro del marcador como atributo (data-pwn=…); sin esa limpieza el escape lo deja inofensivo, pero su texto sigue ahí.
    A.evaluate("document.querySelector('nav button[data-tab=\"gym\"]').click()"); A.wait_for_timeout(900)
    A.evaluate("(()=>{const b=document.querySelector('[data-gym-open=\"asg_a3\"]'); if(b) b.click()})()"); A.wait_for_timeout(900)
    painted=A.evaluate("document.querySelectorAll('.gym-ex').length>=3"); left=[A.evaluate("/data-pwn=(?:&quot;|\")C[256]m/.test(document.documentElement.innerHTML)")]
    A.evaluate("typeof closeGymWorkout==='function'&&closeGymWorkout(); openGymEditor('asg_a3')"); A.wait_for_timeout(700)
    left.append(A.evaluate("/data-pwn=(?:&quot;|\")C[256]m/.test(document.documentElement.innerHTML)")); r=A.evaluate(PWN)
    A.evaluate("_gymEdit=null"); A.evaluate("document.querySelector('nav button[data-tab=\"hoy\"]').click()"); A.wait_for_timeout(500)
    v=painted and not any(left) and not [t for t in r['x']+r['n'] if t.endswith('m')]; res.append(v)
    print(('ok    ' if v else 'FALLA ')+'guardado copia vieja de una asignación: pintada sin conexión, en la página no queda nada del valor hostil', '' if v else [painted, left])
    sb.net=True; sb.tables['assignments']=[r for r in server('m') if r['kind']=='routine']; A.evaluate("asgRefresh(true)"); A.wait_for_timeout(1500)
    v=A.evaluate(CLEAN); res.append(bool(v)); print(('ok    ' if v else 'FALLA ')+'guardado copia vieja de una asignación: al volver la conexión sigue limpia y con lo que editó el atleta')
    # ---------- 4) La copia vuelve sucia por el respaldo (S2) ----------
    # Otro teléfono del mismo atleta, todavía con la versión anterior, sube al respaldo sus copias sin limpiar. Este
    # teléfono ya hizo su limpieza de una sola vez: al bajarlas tiene que limpiarlas otra vez. También el objetivo
    # ya logrado, que conserva «by» pero ya no «assigned».
    once=A.evaluate("localStorage.getItem('__asgv')")
    def putdoc(key,value): sb.docs[(ANA,key,'')]={'value':value,'updated_at':sb.ts()}
    AS={'by':'Carlos','role':'coach','sig':'zz','until':None}
    putdoc('gym_routines',[{'id':'asg_a9','name':'Bajada','assigned':AS,'exercises':[{'id':QX('C5p'),'name':'Remo','photo':Q('C2p'),'circuit':X('C6p'),'sets':SETS}]},
                           {'id':'mia','name':'Propia del atleta','exercises':[{'id':'m1','name':'Curl < 10 kg','sets':SETS}]}])
    putdoc('goals',[{'id':'asg_a8','type':'custom','title':'Vigente','target':10,'unit':X('C1p'),'created':day(-9),'assigned':AS},
                    {'id':'asg_a7','type':'custom','title':'Logrado','target':10,'unit':X('C1q'),'created':day(-9),'done':day(-1),'by':'Carlos','weeks':{'length':X('P4p')}}])
    putdoc('phases',[{'id':'p9','type':'cut','name':X('C3p'),'start':day(-3),'end':day(30),'kcal':X('C3k'),'assigned':AS}])
    # En ese momento las asignaciones no se pueden leer (falla esa petición): así se ve que lo que baja del respaldo se
    # limpia por sí mismo. Con las asignaciones legibles, el bloque 1 además retira la copia que ya no tiene asignación viva.
    NOASG=lambda r: r.abort(); A.route('**/rest/v1/assignments*', NOASG)
    A.evaluate("window.__xss=[]; syncEnable()"); A.wait_for_timeout(1500)
    S2=A.evaluate("""(()=>{const tag=/<[A-Za-z\\/!?]/, o={};
      const deep=v=>typeof v==='string'?tag.test(v):v&&typeof v==='object'?Object.keys(v).some(k=>tag.test(k)||deep(v[k])):false;
      const rs=S.get('gym_routines',[])||[], r=rs.find(x=>x.id==='asg_a9'), mine=rs.find(x=>x.id==='mia'), g=S.get('goals',[])||[], gv=g.find(x=>x.id==='asg_a8'), gd=g.find(x=>x.id==='asg_a7'), ph=(S.get('phases',[])||[]).find(x=>x.id==='p9');
      o['llegó la bajada']=!!r&&!!mine&&!!gv&&!!gd&&!!ph;
      o['rutina asignada']=!!r&&!deep(r)&&r.exercises.every(e=>/^[A-Za-z0-9_-]+$/.test(e.id)&&!e.photo&&(e.circuit==null||Number.isInteger(e.circuit)));
      o['la rutina propia del atleta no se toca']=!!mine&&mine.exercises[0].name==='Curl < 10 kg';
      o['objetivo vigente']=!!gv&&!deep(gv)&&String(gv.unit||'').length<=12;
      o['objetivo ya logrado']=!!gd&&!deep(gd)&&String(gd.unit||'').length<=12&&!(gd.weeks&&!Array.isArray(gd.weeks));
      o['fase']=!!ph&&!deep(ph)&&(ph.kcal==null||typeof ph.kcal==='number');
      const snap=()=>JSON.stringify([S.get('gym_routines',0),S.get('goals',0),S.get('phases',0)]), s0=snap(); try{asgResan(true)}catch(e){}
      o['limpiar otra vez no cambia nada']=snap()===s0;
      return o})()""")
    res.append(once=='2'); print(('ok    ' if once=='2' else 'FALLA ')+'respaldo  la limpieza de una sola vez ya había corrido en este teléfono')
    for k,v in S2.items(): res.append(bool(v)); print(('ok    ' if v else 'FALLA ')+'respaldo  copia sucia que baja del respaldo: '+k)
    A.unroute('**/rest/v1/assignments*', NOASG); A.evaluate("asgRefresh(true)"); A.wait_for_timeout(1500)
    v=A.evaluate("""(()=>{const tag=/<[A-Za-z\\/!?]/;
      const deep=v=>typeof v==='string'?tag.test(v):v&&typeof v==='object'?Object.keys(v).some(k=>tag.test(k)||deep(v[k])):false;
      const rs=S.get('gym_routines',[])||[], g=S.get('goals',[])||[], ph=S.get('phases',[])||[];
      return !rs.concat(g,ph).some(x=>x&&(x.assigned||x.by)&&deep(x)) && rs.some(x=>x.id==='mia')})()""")
    res.append(v); print(('ok    ' if v else 'FALLA ')+'respaldo  con las asignaciones legibles: lo asignado queda limpio o se retira, lo propio se queda')
    sb.net=True
    v=not A.errs; res.append(v); print(('ok    ' if v else 'FALLA ')+'sin errores de página', '' if v else A.errs[:2])
    b.close()
print('%d/%d'%(sum(res),len(res)))
sys.exit(0 if all(res) else 1)
