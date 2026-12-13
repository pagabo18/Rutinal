# Mensajes con una referencia mal formada (S6 del informe de seguridad).
# Un mensaje puede llevar adjunto un resumen del día o algo asignado (columna `ref`, un JSON que escribe quien lo
# manda). La otra parte lo lee en el chat. Con `ref = {t:'day', date:'x'}` la lista del chat tronaba al pintarse
# (RangeError al dar formato a una fecha que no lo es) y la conversación entera dejaba de verse, también cuando
# el mensaje llegaba con el chat abierto (aviso en vivo → _ntReload).
# Dos capas, probadas por separado, en los dos lados (especialista y atleta):
#   · «entrada»: la referencia se limpia al llegar (solo las dos formas que manda la app; lo demás se descarta).
#   · «inserción»: con la limpieza apagada (sanNotes devuelve lo que recibe), una fila mala no tumba la lista.
# Un punto falla si la lista no se pintó completa, si se creó un elemento con el marcador data-pwn, si corrió
# su onerror o si hubo un error de página.
import sys, json, datetime
exec(open('fake_links.py').read())
def X(tag): return '<img src=x data-pwn="%s" onerror="(window.__xss=window.__xss||[]).push(\'%s\')">' % (tag, tag)
def QX(tag): return 'x">' + X(tag)
today=datetime.date.today(); day=lambda n: (today+datetime.timedelta(days=n)).isoformat()
ANA=sb.users['ana']['id']; CAR=sb.users['carlos-coach']['id']
sb.links.append({'id':'lc','spec':CAR,'client':ANA,'role':'coach','status':'active','code':None})
GOOD=[('ok-dia',{'t':'day','date':day(-1)}),('ok-gym',{'t':'day','date':day(-2),'mode':'gym'}),('ok-asg',{'t':'asg','kind':'routine','name':'Pierna A'})]
def bad(s):
    return [('fecha',{'t':'day','date':'x'}),('fecha9',{'t':'day','date':'9999-99-99'}),('fechanum',{'t':'day','date':5}),('sinfecha',{'t':'day'}),
            ('fechaobj',{'t':'day','date':{'a':X('fobj'+s)}}),('fechatag',{'t':'day','date':QX('fecha'+s)}),('modo',{'t':'day','date':day(-3),'mode':X('modo'+s)}),
            ('asg',{'t':'asg','kind':X('kind'+s),'name':X('name'+s)}),('asgobj',{'t':'asg','kind':'constructor','name':{'a':X('nobj'+s)}}),
            ('cadena',X('str'+s)),('lista',[X('arr'+s)]),('numero',7),('tipo',{'t':X('t'+s)}),('cuerpo',None)]
def fill(rows):
    """rows: [(etiqueta, ref)]. Autores alternados: lo hostil le llega a los dos lados."""
    T=sb.tables.setdefault('notes',[]); n0=len(T)
    for i,(tag,ref) in enumerate(rows):
        r={'id':'n%d'%(n0+i),'link_id':'lc','author_id':(ANA,CAR)[(n0+i)%2],'body':('m-'+tag) if tag!='cuerpo' else X('body')+' m-cuerpo','created_at':'%sT10:%02d:%02d+00:00'%(day(0),(n0+i)//60,(n0+i)%60),'status':'active'}
        if ref is not None: r['ref']=ref
        T.append(r)
PWN="({x:(window.__xss||[]).slice(), n:[...document.querySelectorAll('[data-pwn]')].map(e=>e.dataset.pwn)})"
LIST="""(()=>{const l=document.getElementById('nt-list'); if(!l) return {n:-1,t:'',refs:[]};
  return {n:l.querySelectorAll('.nt-w').length, t:l.innerText, refs:[...l.querySelectorAll('.nt-refc')].map(e=>e.innerText.replace(/\\s+/g,' ').trim())}})()"""
res=[]
def check(name, ok, why=''):
    res.append(bool(ok)); print(('ok    ' if ok else 'FALLA ')+name+('' if ok or not why else '  → '+str(why)))
def painted(pg, who, total, tags):
    pg.wait_for_timeout(900); L=pg.evaluate(LIST); P=pg.evaluate(PWN)
    miss=[t for t in tags if ('m-'+t) not in L['t']]
    check(who+' la conversación se pinta entera (%d mensajes)'%total, L['n']==total and not miss, 'pintados %s, faltan %s'%(L['n'],miss[:6]))
    check(who+' no se ejecuta ni se crea nada', not P['x'] and not P['n'], P)
    want=['Resumen del día','Resumen del entrenamiento','Rutina · Pierna A']
    check(who+' las referencias bien formadas se siguen viendo', all(any(w in r for r in L['refs']) for w in want), L['refs'])
    return L
def open_spec(C):
    C.evaluate("closeSheet()"); C.wait_for_timeout(300)
    C.click('nav button[data-tab="sp-notes"]'); C.wait_for_timeout(1200); C.click('[data-sp-note="0"]'); C.wait_for_timeout(1200)
def open_ath(A):
    A.evaluate("closeSheet()"); A.wait_for_timeout(300)
    A.evaluate("msgRefresh(true)"); A.wait_for_timeout(1200); A.click('#hd-chat'); A.wait_for_timeout(1200)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    C=new_ctx(b,'es',False); login(C,'carlos-coach','secreta2')
    if C.locator('[data-who="spec"]').count(): C.click('[data-who="spec"]')
    C.wait_for_timeout(2500); C.wait_for_load_state('load'); C.wait_for_timeout(800)
    A=new_ctx(b,'es',False); login(A,'ana','secreta1'); A.evaluate("closeSheet()"); A.wait_for_timeout(800)
    # ---------- 1) Entrada ----------
    fill([('primero',None)]+GOOD)
    # Especialista: tiene el chat abierto y lo hostil le llega en vivo (lo mismo que hace el aviso del servidor)
    open_spec(C)
    L=C.evaluate(LIST); check('entrada   especialista: antes de lo hostil, el chat abre con sus 4 mensajes', L['n']==4, L['n'])
    B=bad(''); fill(B+[('ultimo',None)]); total=len(sb.tables['notes']); tags=['primero','ultimo']+[t for t,_ in GOOD]+[t for t,_ in B]
    C.evaluate("window.__xss=[]; typeof _ntReload==='function' && _ntReload()")
    painted(C,'entrada   especialista (llega con el chat abierto):',total,tags)
    # Atleta: abre el chat con todo ya ahí
    open_ath(A); A.evaluate("window.__xss=window.__xss||[]")
    painted(A,'entrada   atleta (abre el chat):',total,tags)
    # Lo que entra queda limpio
    L1=C.evaluate("""(async()=>{ if(typeof sanNotes!=='function') return {hay_limpieza_de_entrada:false};
      const rs=sanNotes(await sbRest('notes?select=id,author_id,body,ref,created_at&link_id=eq.lc&order=created_at.asc&limit=300')), o={hay_limpieza_de_entrada:true};
      const tag=/<[A-Za-z\\/!?]/, okDate=d=>typeof d==='string'&&/^\\d{4}-\\d{2}-\\d{2}$/.test(d)&&!isNaN(new Date(d+'T00:00:00'));
      const refs=rs.map(r=>r.ref).filter(r=>r!=null);
      o.no_se_pierden_mensajes=rs.length===%d;
      o.solo_dos_formas=refs.every(r=>r&&typeof r==='object'&&!Array.isArray(r)&&(r.t==='day'||r.t==='asg'));
      o.fecha_de_verdad=refs.filter(r=>r.t==='day').every(r=>okDate(r.date)&&(r.mode==='day'||r.mode==='gym'));
      o.asignado_texto_y_tipo_conocido=refs.filter(r=>r.t==='asg').every(r=>typeof r.name==='string'&&!tag.test(r.name)&&(r.kind===''||Object.prototype.hasOwnProperty.call(ASG_KINDS,r.kind)));
      o.las_buenas_se_conservan=refs.filter(r=>r.t==='day').length===3&&refs.some(r=>r.t==='asg'&&r.kind==='routine'&&r.name==='Pierna A')&&refs.some(r=>r.t==='day'&&r.mode==='gym');
      return o})()"""%total)
    for k,v in L1.items(): check('entrada   queda limpio al entrar: '+k, v)
    # Tocar una referencia sigue abriendo lo suyo; la del modo hostil abre el resumen sin ejecutar nada
    def tap(pg, who, word):
        i=pg.evaluate("[...document.querySelectorAll('#nt-list .nt-w')].findIndex(w=>w.innerText.includes('m-%s'))"%word)
        ok=i>=0 and pg.evaluate("(()=>{const c=document.querySelectorAll('#nt-list .nt-w')[%d].querySelector('.nt-refc'); if(!c) return false; c.click(); return true})()"%i)
        pg.wait_for_timeout(1500); ttl=pg.inner_text('#sheet-title') if ok else ''; P=pg.evaluate(PWN)
        check('entrada   %s: tocar la referencia de «m-%s» abre el resumen'%(who,word), ok and 'Resumen' in ttl and not P['x'] and not P['n'], (ok,ttl,P))
    tap(A,'atleta','ok-dia'); open_ath(A); tap(A,'atleta','modo')
    tap(C,'especialista','ok-dia'); open_spec(C); tap(C,'especialista','modo')
    # ---------- 2) Inserción: sin la limpieza de entrada ----------
    for pg in (C,A): pg.evaluate("window.sanNotes=r=>r; window.__xss=[]")
    sb.tables['notes']=[]; fill([('primero',None)]+GOOD); B=bad('s'); fill(B+[('ultimo',None)]); total=len(sb.tables['notes'])
    open_spec(C); painted(C,'inserción especialista:',total,tags)
    open_ath(A); painted(A,'inserción atleta:',total,tags)
    check('sin errores de página (especialista)', not C.errs, C.errs[:3]); check('sin errores de página (atleta)', not A.errs, A.errs[:3])
    print('errs', C.errs, A.errs)
    b.close()
print('%d/%d'%(sum(res),len(res)))
sys.exit(0 if all(res) else 1)
