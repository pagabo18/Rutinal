# Importar un programa de varios días en PDF (formato de coach: Indicaciones, Progresión, Distribución semanal,
# Abdomen para ciertos días, Cardio y pasos, y por cada día su tabla Ejercicio | Series | Reps | RIR con
# «Indicaciones especiales»). El PDF se genera aquí con contenido de ejemplo.
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from playwright.sync_api import sync_playwright
exec(open('fake_links.py').read())
PDF='/tmp/t/Programa_fase_2.pdf'
import os; os.makedirs('/tmp/t', exist_ok=True)
W,H=A4
c=canvas.Canvas(PDF,pagesize=A4); y=[H-70]
def line(txt,x=59,size=7.5,bold=False,dy=10):
    c.setFont('Helvetica-Bold' if bold else 'Helvetica',size); c.drawString(x,y[0],txt); y[0]-=dy
def row(cells,dy=10):
    for x,t in cells: c.setFont('Helvetica',7.5); c.drawString(x,y[0],t)
    y[0]-=dy
def newpage(): c.showPage(); y[0]=H-60
line('INDICACIONES',212,bold=True,dy=12)
line('Calentamiento: 5 minutos de cardio leve para entrar en calor.')
y[0]-=8; line('Descansos entre series: idealmente 2-3 minutos.'); line('No menos de 1:30 minutos.')
y[0]-=8; line('Cadencia: la fase excéntrica dura entre 2-4 segundos en todos los ejercicios.')
y[0]-=12; line('PROGRESIÓN (bloque de 6 semanas)',bold=True); line('Semana 1: deja 1-2 reps más en reserva.'); line('Semanas 2-6: sube el peso al llegar al tope del rango.')
y[0]-=12; line('DISTRIBUCIÓN SEMANAL',190,bold=True)
for d,t in [('Lunes','Día 1: Torso'),('Martes','OFF'),('Miércoles','Día 2: Pierna'),('Jueves','OFF'),('Viernes','Día 3: Brazo y hombro'),('Sábado','OFF'),('Domingo','OFF')]: row([(110,d),(189,t)])
y[0]-=10; line('ABDOMEN 2 DÍAS SEMANALES (días 1 y 3, al final)',151,bold=True)
row([(147,'Ejercicio'),(272,'Series'),(321,'Reps'),(378,'RIR')]); row([(59,'Crunch en polea'),(280,'3'),(318,'10 a 15'),(381,'0')])
y[0]-=10; line('CARDIO Y PASOS',205,bold=True)
row([(153,'Tipo'),(275,'Días'),(317,'Tiempo'),(367,'Intensidad')],dy=14)
row([(59,'Pasos diarios'),(279,'7'),(309,'9,000-11,000'),(371,'Caminar')],dy=14)
row([(59,'Bicicleta fija'),(279,'4'),(318,'30 min'),(368,'Moderada')])
def day(n,title,exs,tips):
    y[0]-=20; line('Entrenamiento Personalizado',190,bold=True); line(f'Día {n}: {title}',188,bold=True)
    row([(147,'Ejercicio'),(272,'Series'),(321,'Reps'),(378,'RIR')])
    for e in exs: row([(59,e[0]),(280,e[1]),(318,e[2]),(378,e[3])])
    y[0]-=8; line('INDICACIONES ESPECIALES',194,bold=True,dy=14)
    for t in tips: line('• '+t,dy=20)
newpage()
day(1,'Torso',[('Press de banca con barra','4','6 a 8','2-1'),('Remo con barra','4','8 a 10','1'),('Elevaciones laterales con mancuerna','3','12 a 15','0')],
    ['Press de banca: escápulas juntas y pies firmes.','Respira entre series y anota tus cargas.'])
day(2,'Pierna',[('Sentadilla con barra','4','6 a 8','2'),('Peso muerto rumano','3','8 a 10','2-1'),('Curl femoral acostado','3','10 a 12','0')],
    ['Peso muerto rumano: cadera hacia atrás y espalda neutra.'])
newpage()
day(3,'Brazo y hombro',[('Curl con barra Z','3','8 a 12','0'),('Extensión de tríceps en polea','3','10 a 15','0'),('Press militar con mancuernas','3','8 a 12','1')],
    ['Curl: sin balanceo del torso.'])
c.save()
ok=[]
def check(name, cond, extra=''):
    ok.append(bool(cond)); print(('OK ' if cond else 'FALLA ')+name, extra)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_context(viewport={'width':390,'height':844},locale='es').new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('dialog',lambda d:d.accept())
    pg.route('**/*',sb.handle); pg.add_init_script("localStorage.setItem('rutinal_lang','es');"); pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(700)
    login(pg,'ana','secreta1',False); pg.wait_for_timeout(700); pg.evaluate("try{closeSheet()}catch(e){}")
    pg.click('nav button[data-tab="gym"]'); pg.wait_for_timeout(600)
    pg.set_input_files('#gym-pdf-input', PDF); pg.wait_for_timeout(3500)
    txt=pg.inner_text('#sheet-body')
    check('reconoce el programa de 3 días', 'programa de\n3' in txt or 'programa de 3' in txt, txt[:80])
    check('nombre del programa desde el archivo', pg.input_value('#pp-name')=='Programa fase 2', pg.input_value('#pp-name'))
    check('muestra los días con su día de la semana', 'Día 1 · Torso' in txt and 'Día 3 · Brazo y hombro' in txt and 'lun' in txt.lower() and 'vie' in txt.lower())
    pg.click('#sheet-save'); pg.wait_for_timeout(1200)
    R=pg.evaluate("gymRoutines().map(r=>({n:r.name, ex:r.exercises.map(e=>[e.name,e.sets[0].count,e.sets[0].reps,e.rir,e.notes]), m:r.meta}))")
    check('3 rutinas', [r['n'] for r in R]==['Día 1 · Torso','Día 2 · Pierna','Día 3 · Brazo y hombro'], [r['n'] for r in R])
    d1=R[0]['ex']
    check('series, reps y RIR', d1[0][:4]==['Press de banca con barra',4,'6-8','2-1'], d1[0])
    check('abdomen al final de los días 1 y 3', d1[-1][0]=='Crunch en polea' and R[2]['ex'][-1][0]=='Crunch en polea' and all(e[0]!='Crunch en polea' for e in R[1]['ex']))
    check('la indicación especial va a su ejercicio', 'escápulas juntas' in d1[0][4], d1[0][4])
    check('la que no nombra ejercicio va a la rutina', 'Respira entre series' in R[0]['m']['extra'])
    check('calentamiento, descanso y progresión', 'cardio leve' in R[0]['m']['calentamiento'] and '1:30' in R[0]['m']['descanso'] and 'PROGRESIÓN' in R[0]['m']['notas'], R[0]['m']['descanso'])
    sch=pg.evaluate("(()=>{const s=gymSchedule(),rs=gymRoutines();return Object.fromEntries(Object.entries(s).map(([k,v])=>[k,(rs.find(r=>r.id===v)||{}).name]))})()")
    check('programada en la semana', sch=={'1':'Día 1 · Torso','3':'Día 2 · Pierna','5':'Día 3 · Brazo y hombro'}, sch)
    gg=pg.evaluate("gymGroups().map(g=>[g.name, g.items.map(it=>[gymRoutineById(it.rid).name.split(' · ')[0], it.dows]), gymGroupActive(g)])")
    check('el programa queda como grupo en uso, con sus días', gg==[['Programa fase 2', [['Día 1',[1]],['Día 2',[3]],['Día 3',[5]]], True]], gg)
    g=pg.evaluate("S.get('cardio_goal',null)")
    check('metas de pasos y cardio', g and g.get('steps')==9000 and g.get('min')==30, g)
    # Especialista: el mismo PDF se guarda como plantillas con el nombre del programa de prefijo
    sb.add('coachx','secreta9',True,['coach'],'Coach X')
    pg2=b.new_context(viewport={'width':390,'height':844},locale='es').new_page(); pg2.on('pageerror',lambda e:errs.append(str(e))); pg2.on('dialog',lambda d:d.accept())
    pg2.route('**/*',sb.handle); pg2.add_init_script("localStorage.setItem('rutinal_lang','es');"); pg2.goto('http://localhost:8765/index.html'); pg2.wait_for_timeout(700)
    login(pg2,'coachx','secreta9'); (pg2.click('#sync-later') if pg2.locator('#sync-later').is_visible() else None); pg2.wait_for_timeout(700); pg2.evaluate("try{closeSheet()}catch(e){}; spSetMode(true)"); pg2.wait_for_timeout(800)
    pg2.click('nav button[data-tab="sp-templates"]'); pg2.wait_for_timeout(1200)
    with pg2.expect_file_chooser() as fc: pg2.click('#tp-rx-pdf')
    fc.value.set_files(PDF); pg2.wait_for_timeout(3500)
    check('especialista: vista previa sin programar semana', pg2.locator('#pp-sched').count()==0 and 'Día 2 · Pierna' in pg2.inner_text('#sheet-body'))
    pg2.click('#sheet-save'); pg2.wait_for_timeout(1500)
    names=[r['name'] for r in sb.tables.get('templates',[])]
    check('especialista: 3 plantillas con prefijo del programa', names==['Programa fase 2 · Día 1 · Torso','Programa fase 2 · Día 2 · Pierna','Programa fase 2 · Día 3 · Brazo y hombro'], names)
    check('sin errores', not errs, errs[:3])
    b.close()
print('programa pdf:', sum(ok), '/', len(ok)); import sys; sys.exit(0 if all(ok) else 1)
