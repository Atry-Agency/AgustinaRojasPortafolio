import './interactions.css'
const alternatives:Record<string,string>={
 'Ampliar vista':'Ver en grande','Ver caso':'Abrir ficha','Ver demo':'Reproducir','Ver video':'Reproducir','Leer la edición':'Abrir revista','Leer nota':'Ver artículo',
 'Ampliar lectura':'Leer en grande','Ver doble página':'Volver a la revista','Cerrar':'Volver','Pausar':'Poner pausa','Reanudar':'Continuar',
 'Copiar correo':'Guardar email','Consultar a IAtry':'Hacé tu pregunta','IAtry':'Chat','Asistente de ATRY':'Preguntame acá',
 'Pausar movimiento':'Detener animación','Reanudar movimiento':'Activar animación','Volver al inicio':'Volver arriba','Seguí explorando':'Conocé mi perfil',
 'Todos':'Ver todo','Experiencia previa':'Ver trayectoria','Descargar CV':'Guardar PDF','Email':'Escribir','LinkedIn':'Ver perfil',
 'Contacto':'Escribime','Proceso':'Ver etapas','Liderazgo':'Equipo','Diseño':'Identidad','CV':'Ver CV',
 'Visitar ATRY Agency':'Conocer la agencia','Explorar las seis etapas del proceso':'Ver cómo trabajo'
}
const selector='.enlarge,.folioHead button,.folioText button,.screening button,.base button,.expandNote,#copy,#motion,#footChat,#ask,#heroAsk small,.edge a,.end a,.social a,#filters button,#suggest button,.caseEnd :is(a,button),.footLinks a,.discipline,.print i'
function roll(el:HTMLElement){
 if(el.querySelector('.roll'))return
 const node=Array.from(el.childNodes).find(n=>n.nodeType===3&&n.textContent?.trim())
 const label=node?.textContent?.trim()
 if(!node||!label)return
 let alt=alternatives[label]
 if(el.matches('.discipline'))alt='Ver caso'
 else if(el.matches('.print i'))alt='Reproducir'
 else if(el.matches('.caseEnd button'))alt=label.replace('Siguiente caso ·','Ver')
 else if(el.matches('.folioHead button,#filters button,#suggest button')&&!alt)alt='Ver '+label
 if(!alt)return
 const box=document.createElement('span')
 box.className='roll'
 const first=document.createElement('span'),second=document.createElement('span')
 first.textContent=label;second.textContent=alt;second.setAttribute('aria-hidden','true')
 box.append(first,second);node.replaceWith(box)
}
document.querySelectorAll<HTMLElement>(selector).forEach(roll)
new MutationObserver(records=>{
 for(const {target,addedNodes} of records){
  if(target instanceof HTMLElement&&target.matches(selector))roll(target)
  addedNodes.forEach(n=>{
   if(!(n instanceof HTMLElement)||n.classList.contains('roll'))return
   if(n.matches(selector))roll(n)
   n.querySelectorAll<HTMLElement>(selector).forEach(roll)
  })
 }
}).observe(document.body,{childList:true,subtree:true})
