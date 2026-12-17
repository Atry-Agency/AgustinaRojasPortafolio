import {email,areas,jobs,study,cases} from './content'
const get=(s:string)=>document.querySelector<HTMLElement>(s)!
const panel=get('aside'),ask=get('#ask'),input=document.querySelector('input')!,log=get('[role=log]')
let opener:HTMLElement
get('#footChat').onclick=()=>show(true)
const compact=matchMedia('(max-width:730px), (pointer:coarse) and (max-width:1100px)')
const viewport=window.visualViewport
let frame=0
function fitChat(){
 if(panel.hidden)return
 const h=viewport?.height??innerHeight
 panel.style.setProperty('--visible',h+'px')
 panel.style.setProperty('--lift',Math.max(0,innerHeight-h-(viewport?.offsetTop??0))+'px')
 panel.classList.toggle('short',h<345)
 if(document.activeElement===input)log.scrollTop=log.scrollHeight
}
function scheduleFit(){cancelAnimationFrame(frame);frame=requestAnimationFrame(fitChat)}
viewport?.addEventListener('resize',scheduleFit)
viewport?.addEventListener('scroll',scheduleFit)
window.addEventListener('resize',scheduleFit)
input.addEventListener('focus',scheduleFit)
function show(v:boolean){
 if(v)opener=document.activeElement as HTMLElement
 else input.blur()
 panel.hidden=!v
 heroAsk.setAttribute('aria-expanded',String(v))
 ask.setAttribute('aria-expanded',String(v))
 if(v){
  fitChat()
  if(compact.matches)get('aside .close').focus({preventScroll:true})
  else input.focus({preventScroll:true})
  log.scrollTop=log.scrollHeight
 }else (opener||heroAsk).focus({preventScroll:true})
}
const heroAsk=get('#heroAsk')
heroAsk.onclick=()=>show(true)
new IntersectionObserver(([e])=>ask.classList.toggle('visible',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(heroAsk)
ask.onclick=()=>show(panel.hidden)
get('aside .close').onclick=()=>show(false)
addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)show(false)})
const norm=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
function near(a:string,b:string){
 if(a===b)return true
 if(b.length<5||Math.abs(a.length-b.length)>1)return false
 let d=Array.from({length:b.length+1},(_,i)=>i)
 for(const c of a){const r=[d[0]+1];for(let j=1;j<=b.length;j++)r.push(Math.min(d[j]+1,r[j-1]+1,d[j-1]+Number(c!==b[j-1])));d=r}
 return d[b.length]<=1
}
const topics=[
 ['produccion rodaje guion tomas metodologia proceso metodo','En iAcademy, Agustina parte de una pregunta del alumno, organiza los temas y coordina el contenido con el equipo creativo.','Recorrer el proceso','#metodo'],
 ['marketing diseno creativa creatividad branding','En ATRY Agency, Agustina lleva la identidad visual y el marketing. En Bright Concept combina estrategia, guiones y coordinación de producción.','Ver proyectos','#proyectos'],
 ['cv curriculum resume descargar','Podés descargar el resumen de su trayectoria y formación.','Descargar CV','./Agustina-Rojas.pdf'],
 ['contacto contactar correo mail email escribir contratar','Podés escribirle a '+email,'Escribirle','mailto:'+email],
 ['liderazgo equipo lidera bright',areas[2][1],'Ver perfil','#perfil'],
 ['formacion estudios estudio universidad idiomas ingles educacion',study.map(s=>s[2]).join('. '),'Ver formación','#study'],
 ['experiencia trayectoria trabajo empresas',jobs.map(j=>j[1]+' · '+j[0]).join('. '),'Ver recorrido','#trayectoria'],
 ['metodo proceso metodologia estrategia',areas[0][1],'Explorar proceso','#metodo'],
 ['proyectos campanas marcas clientes','Podés explorar cómo trabaja la identidad de ATRY Agency o cómo organiza contenidos para iAcademy.','Ver proyectos','#proyectos'],
 ['perfil reclutador resumen habilidades agustina hola','Agustina es licenciada en Mercadeo y Publicidad. Lidera un equipo de marketing en Bright Concept y cursa un máster en Dirección de Marketing.','Conocer su perfil','#perfil']]
function send(q:string){
 const words=norm(q).split(/\W+/)
 const tags=['iacademy','milanesa','dixcar bordados','atry agency']
 const id=tags.findIndex(t=>t.split(' ').some(k=>words.some(w=>near(w,k))))
 const item=cases[id]
 const hit=words.some(w=>/salario|sueldo|edad|telefono|disponibilidad|linkedin|metricas/.test(w))?undefined:item?['',['En iAcademy planificó contenidos educativos y coordinó el trabajo creativo en Bright Concept.',jobs[1][2],jobs[2][2],'Agustina se encarga del diseño, la identidad visual y el marketing de ATRY Agency. Trabaja tanto el mensaje de los servicios como su presentación gráfica.'][id],'Abrir caso de '+item.brand,'#proyectos']:topics.find(([keys])=>keys.split(' ').some(k=>words.some(w=>near(w,k))))
 const color=id>=0?['#ff795c','#ff91a7','#ffb339','#62cde5'][id]:hit?.[3]==='#metodo'?'#ffbc48':hit?.[3]==='#perfil'?'#ffa1c2':'#ff9b70'
 panel.style.setProperty('--chat',color)
 panel.classList.remove('pulse');void panel.offsetWidth;panel.classList.add('pulse')
 const p=document.createElement('p');p.style.setProperty('--bubble',color);p.className='question';p.textContent=q;log.append(p)
 const reply=document.createElement('p');reply.textContent=hit?.[1]??'No tengo ese dato confirmado. Podés consultarlo directamente con Agustina.'
 const a=document.createElement('a');a.href=hit?.[3]??'mailto:'+email;a.textContent=hit?.[2]??'Consultar por correo';if(a.href.endsWith('.pdf'))a.download='';a.onclick=e=>{show(false);if(item&&hit){e.preventDefault();document.dispatchEvent(new CustomEvent("openCase",{detail:id}))}};reply.style.setProperty('--bubble',color);reply.append(a);log.append(reply);input.value=''
 suggest(id===3?['Diseño','Liderazgo','Contacto']:id===0?['Proceso','Liderazgo','Dixcar']:hit?.[3]==='#metodo'?['iAcademy','Liderazgo','ATRY Agency']:['ATRY Agency','iAcademy','Proceso','CV','Contacto'])
 log.scrollTop=log.scrollHeight
}
function suggest(options:string[]){
 get('#suggest').replaceChildren()
 for(const q of options){const b=document.createElement('button');b.textContent=q;b.onclick=()=>send(q);get('#suggest').append(b)}
}
suggest(['ATRY Agency','iAcademy','Proceso','CV','Contacto'])
document.querySelector('form')!.onsubmit=e=>{e.preventDefault();if(input.value.trim())send(input.value.trim())}
