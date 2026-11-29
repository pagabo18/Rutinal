# Especialista principal: el admin ve de quién depende cada atleta, filtra por especialista,
# lo cambia, y los nombres repetidos se distinguen por @usuario.
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
SEED="localStorage.setItem('rutinal_lang','es');"
ok=[]
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ')+name, extra)
sb.add('gabo','secreta9',True,['coach'],'Gabo')
sb.add('emmanuel-fisio','secreta9',False,['fisioterapeuta'],'Emmanuel')
sb.add('emmanuel-coach','secreta9',False,['coach'],'Emmanuel')
sb.add('javi','secreta9',False,[],'Javi'); sb.users['javi'].update(principal='emmanuel-fisio', created_by='emmanuel-fisio')
sb.add('javi-r','secreta9',False,[],'Javi'); sb.users['javi-r'].update(principal='emmanuel-coach')
sb.add('solo','secreta9',False,[],'Sin nadie')
sb.add('viejo','secreta9',False,['coach'],'Viejo'); sb.users['viejo']['active']=False
sb.add('huerfano','secreta9',False,[],'Huérfano'); sb.users['huerfano']['principal']='viejo'
def ctx2(b,seed):
    c=b.new_context(viewport={'width':400,'height':860},locale='es',device_scale_factor=2); pg=c.new_page(); pg.errs=[]; pg.on('pageerror',lambda e:pg.errs.append(str(e)))
    pg.dialogs=[]; pg.on('dialog',lambda d:(pg.dialogs.append(d.message), d.accept())); pg.route('**/*',sb.handle); pg.add_init_script(seed); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(600); return pg
rowtxt=lambda G,u: G.evaluate("u=>{const i=_authUsers.findIndex(x=>x.username===u); const r=document.querySelector('[data-usr=\"'+i+'\"]'); return r?r.innerText.replace(/\\n+/g,' | '):null}", u)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    G=ctx2(b,SEED); G.fill('#auth-user','gabo'); G.fill('#auth-pass','secreta9'); G.click('#auth-submit'); G.wait_for_timeout(1500); G.evaluate("closeSheet()")
    G.evaluate("openAuthUsers()"); G.wait_for_timeout(1200); G.screenshot(path='/tmp/g/pr_admin.png')
    a=rowtxt(G,'javi'); b2=rowtxt(G,'javi-r')
    check('los dos Javi se distinguen por su principal', 'Principal: Emmanuel (@emmanuel-fisio)' in a and 'Principal: Emmanuel (@emmanuel-coach)' in b2, (a, b2))
    check('el especialista muestra cuántos atletas tiene', '1 atleta' in rowtxt(G,'emmanuel-fisio'))
    check('atleta sin principal: «Sin especialista»', 'Sin especialista' in rowtxt(G,'solo'))
    h=rowtxt(G,'huerfano')
    check('principal desactivado: se ve y cuenta como sin especialista', '(desactivado)' in h and 'Sin especialista' in h, h)
    check('a un especialista no se le marca «Sin especialista»', 'Sin especialista' not in rowtxt(G,'emmanuel-coach'))
    nosp=[k for k,v in sb.users.items() if not v['specs'] and not v['admin'] and not (v.get('principal') and sb.users.get(v['principal'],{}).get('active'))]
    opts=G.evaluate("[...document.querySelectorAll('#usr-f option')].map(o=>o.textContent)")
    check('filtro con los especialistas activos y sus conteos', any('Atletas de Emmanuel (@emmanuel-fisio) (1)' in o for o in opts) and any(o=='Atletas sin especialista (%d)' % len(nosp) for o in opts) and not any('viejo' in o for o in opts), opts)
    G.select_option('#usr-f','emmanuel-coach'); G.wait_for_timeout(1000)
    shown=G.evaluate("[...document.querySelectorAll('[data-usr]')].map(r=>_authUsers[+r.dataset.usr].username)")
    check('filtrar por especialista muestra solo sus atletas', shown==['javi-r'], shown)
    G.select_option('#usr-f','-'); G.wait_for_timeout(1000)
    shown=G.evaluate("[...document.querySelectorAll('[data-usr]')].map(r=>_authUsers[+r.dataset.usr].username)")
    check('filtro «sin especialista»', sorted(shown)==sorted(nosp) and 'javi' not in shown, shown)
    G.screenshot(path='/tmp/g/pr_filtro.png')
    # reasignar al huérfano
    G.click('[data-usr="%d"]' % G.evaluate("_authUsers.findIndex(x=>x.username==='huerfano')")); G.wait_for_timeout(600)
    sel=G.evaluate("document.getElementById('ue-princ').value"); o2=G.evaluate("[...document.querySelectorAll('#ue-princ option')].map(o=>o.textContent)")
    check('el editor muestra el principal desactivado y los activos', sel=='viejo' and '@viejo (desactivado)' in o2 and 'Emmanuel (@emmanuel-coach)' in o2, o2)
    G.screenshot(path='/tmp/g/pr_editor.png')
    G.select_option('#ue-princ','emmanuel-coach'); G.click('#sheet-save'); G.wait_for_timeout(1500)
    check('se guarda el nuevo principal', sb.users['huerfano']['principal']=='emmanuel-coach' and G.evaluate("_authFilter")=='-')
    # editar sin tocar el principal no lo manda (no choca con un principal desactivado)
    sb.users['huerfano']['principal']='viejo'; sb.saved_principal=None
    G.evaluate("openAuthUsers()"); G.wait_for_timeout(1200)
    G.click('[data-usr="%d"]' % G.evaluate("_authUsers.findIndex(x=>x.username==='huerfano')")); G.wait_for_timeout(600)
    G.fill('#ue-note','tel 123'); G.click('#sheet-save'); G.wait_for_timeout(1500)
    check('editar otra cosa no toca el principal', sb.saved_principal is None and sb.users['huerfano']['principal']=='viejo' and sb.users['huerfano']['note']=='tel 123')
    # quitarlo
    G.click('[data-usr="%d"]' % G.evaluate("_authUsers.findIndex(x=>x.username==='huerfano')")); G.wait_for_timeout(600)
    G.select_option('#ue-princ',''); G.click('#sheet-save'); G.wait_for_timeout(1500)
    check('se puede dejar sin principal', sb.users['huerfano']['principal'] is None)
    # uno nuevo con principal
    G.evaluate("openAuthUsers()"); G.wait_for_timeout(1200); G.click('#usr-new'); G.wait_for_timeout(500)
    G.fill('#ue-user','javi-3'); G.fill('#ue-name','Javi'); G.select_option('#ue-princ','emmanuel-fisio'); G.click('#sheet-save'); G.wait_for_timeout(1500)
    check('alta con principal y creador', sb.users.get('javi-3',{}).get('principal')=='emmanuel-fisio' and sb.users['javi-3']['created_by']=='gabo')
    # error del servidor
    G.evaluate("openAuthUsers()"); G.wait_for_timeout(1200)
    G.click('[data-usr="%d"]' % G.evaluate("_authUsers.findIndex(x=>x.username==='solo')")); G.wait_for_timeout(600)
    sb.users['emmanuel-coach']['active']=False
    G.select_option('#ue-princ','emmanuel-coach'); G.click('#sheet-save'); G.wait_for_timeout(1200)
    check('si el especialista ya no está activo, avisa', 'especialista con acceso activo' in G.inner_text('#ue-msg'), G.inner_text('#ue-msg'))
    sb.users['emmanuel-coach']['active']=True
    # borrar especialista con atletas avisa
    G.evaluate("_authFilter=''; openAuthUsers()"); G.wait_for_timeout(1200)
    G.click('[data-usr="%d"]' % G.evaluate("_authUsers.findIndex(x=>x.username==='emmanuel-fisio')")); G.wait_for_timeout(600)
    G.click('#ue-del'); G.wait_for_timeout(1500)
    check('al borrar un especialista avisa cuántos atletas quedan sin principal', any('quedan sin especialista principal: 2' in d for d in G.dialogs), G.dialogs[-1:])
    # listas del especialista y del atleta: @usuario y «Principal»
    h=G.evaluate("""spRowHtml({name:'Javi',username:'javi-r',principal:true,roles:['coach'],ids:[],keys:[]},0)+'|'+spRowHtml({name:'Javi',username:'javi',principal:false,roles:['coach'],ids:[],keys:[]},1)+'|'+spRowHtml({name:'luis',username:'luis',roles:['coach'],ids:[],keys:[]},2)""")
    parts=h.split('|')
    check('lista de atletas: @usuario y «Principal» solo si lo es', '@javi-r' in parts[0] and 'Principal' in parts[0] and '@javi<' in parts[1] and 'Principal' not in parts[1] and '@luis' not in parts[2], '')
    check('sin errores', not G.errs, G.errs)
print('RESULTADO', 'PASA' if all(ok) else 'FALLA')
