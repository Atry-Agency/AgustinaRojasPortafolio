import {email,areas,jobs,study,cases} from './content'
const get=(s:string)=>document.querySelector<HTMLElement>(s)!
const panel=get('aside'),ask=get('#ask'),input=document.querySelector('input')!,log=get('[role=log]')
let opener:HTMLElement
get('#footChat').onclick=()=>show(true)
function show(v:boolean){if(v)opener=document.activeElement as HTMLElement;panel.hidden=!v;heroAsk.setAttribute('aria-expanded',String(v));ask.setAttribute('aria-expanded',String(v));(v?input:opener||heroAsk).focus({preventScroll:true})}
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
 ['produccion rodaje guion tomas','Para la propuesta navideña de Malerick, Agustina dividió la producción en escenas, eligió referencias y ordenó los ingredientes, la utilería y las tomas.','Recorrer el proceso','#metodo'],
 ['metodologia proceso metodo','Primero define el objetivo. Después investiga, elige el mensaje y escribe el guion. En la propuesta de Malerick podés explorar cómo pasa de un producto a una escena familiar.','Ver las seis etapas','#metodo'],
 ['marketing diseno creativa creatividad branding','En ATRY Agency, Agustina lleva la identidad visual y el marketing. En Bright Concept combina estrategia, guiones y coordinación de producción.','Ver proyectos','#proyectos'],
 ['cv curriculum resume descargar','Podés descargar el resumen de su trayectoria y formación.','Descargar CV','/Agustina-Rojas.pdf'],
 ['contacto contactar correo mail email escribir contratar','Podés escribirle a '+email,'Escribirle','mailto:'+email],
 ['liderazgo equipo lidera bright',areas[2][1],'Ver perfil','#perfil'],
 ['formacion estudios estudio universidad idiomas ingles educacion',study.map(s=>s[2]).join('. '),'Ver formación','#study'],
 ['experiencia trayectoria trabajo empresas',jobs.map(j=>j[1]+' · '+j[0]).join('. '),'Ver recorrido','#trayectoria'],
 ['metodo proceso metodologia estrategia',areas[0][1],'Explorar proceso','#metodo'],
 ['proyectos campanas marcas clientes','Podés explorar cómo plantea un rodaje para Malerick, cómo trabaja la identidad de ATRY Agency o cómo organiza contenidos para iAcademy.','Ver proyectos','#proyectos'],
 ['perfil reclutador resumen habilidades agustina hola','Agustina es licenciada en Mercadeo y Publicidad. Lidera un equipo de marketing en Bright Concept y cursa un máster en Dirección de Marketing.','Conocer su perfil','#perfil']]
function send(q:string){
 const words=norm(q).split(/\W+/)
 const tags=['navidad malerick','pide','iacademy','algodon manos','milanesa','dixcar bordados','atry agency']
 const id=words.includes('pide')?1:tags.findIndex(t=>t.split(' ').some(k=>words.some(w=>near(w,k))))
 const item=cases[id]
 const hit=words.some(w=>/salario|sueldo|edad|telefono|disponibilidad|linkedin|metricas/.test(w))?undefined:item?['',['Para Navidad, Agustina escribió guiones y organizó las tomas, los ingredientes y la utilería para contar una historia familiar alrededor del jamón picnic de Malerick.','En Pide Malerick, el trabajo se centró en que la marca estuviera presente en el momento de elegir el producto en tienda.','En iAcademy planificó contenidos educativos y coordinó el trabajo creativo en Bright Concept.','Para Manos de Algodón organizó el calendario editorial y desarrolló contenidos de producto e interacción.',jobs[1][2],jobs[2][2],'Agustina se encarga del diseño, la identidad visual y el marketing de ATRY Agency. Trabaja tanto el mensaje de los servicios como su presentación gráfica.'][id],'Abrir caso de '+item.brand,'#proyectos']:topics.find(([keys])=>keys.split(' ').some(k=>words.some(w=>near(w,k))))
 const color=id===6?'#50cdf1':id===0?'#ff875e':hit?.[3]==='#metodo'?'#ffbc48':hit?.[3]==='#perfil'?'#ffa1c2':'#ff9b70'
 panel.style.setProperty('--chat',color)
 panel.classList.remove('pulse');void panel.offsetWidth;panel.classList.add('pulse')
 const p=document.createElement('p');p.style.setProperty('--bubble',color);p.className='question';p.textContent=q;log.append(p)
 const reply=document.createElement('p');reply.textContent=hit?.[1]??'No tengo ese dato confirmado. Podés consultarlo directamente con Agustina.'
 const a=document.createElement('a');a.href=hit?.[3]??'mailto:'+email;a.textContent=hit?.[2]??'Consultar por correo';if(a.href.endsWith('.pdf'))a.download='';a.onclick=e=>{show(false);if(item&&hit){e.preventDefault();document.dispatchEvent(new CustomEvent("openCase",{detail:id}))}};reply.style.setProperty('--bubble',color);reply.append(a);log.append(reply);input.value=''
 suggest(id===6?['Diseño','Liderazgo','Contacto']:id===0?['Rodaje','Proceso','Pide Malerick']:hit?.[3]==='#metodo'?['Malerick','Liderazgo','ATRY Agency']:['ATRY Agency','Malerick','Proceso','CV','Contacto'])
 log.scrollTop=log.scrollHeight
}
function suggest(options:string[]){
 get('#suggest').replaceChildren()
 for(const q of options){const b=document.createElement('button');b.textContent=q;b.onclick=()=>send(q);get('#suggest').append(b)}
}
suggest(['ATRY Agency','Malerick','Proceso','CV','Contacto'])
document.querySelector('form')!.onsubmit=e=>{e.preventDefault();if(input.value.trim())send(input.value.trim())}
