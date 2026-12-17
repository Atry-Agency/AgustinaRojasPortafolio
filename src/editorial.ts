import {icon} from './details'
const notes=[
 ['iAcademy','Educación digital','Una buena','pregunta.','Un tema puede ocupar un curso entero. Una publicación tiene que elegir por dónde empezar.','Para planificar contenido educativo, empiezo por una duda concreta. Esa decisión ayuda a elegir el ejemplo y a separar lo esencial de lo que puede esperar a la próxima pieza.','Criterio editorial','¿Qué puede explicar alguien después de leer esta publicación?',0,'#ff795c'],
 ['ATRY Agency','Identidad visual','Antes del','logo.','La identidad también se lee en el orden en que contamos las cosas.','En ATRY Agency trabajo el diseño y el marketing juntos. Para presentar un servicio, empiezo por la pregunta del cliente. Después decido qué frase va primero, qué merece una imagen y qué puedo quitar.','La primera mirada','Si alguien lee una sola frase, ¿entiende qué podemos hacer por su proyecto?',3,'#62cde5'],
 ['Dixcar','Marketing y ventas','Saber','escuchar.','Una consulta de venta también puede ser el comienzo de una pieza de contenido.','En Dixcar combiné la atención al cliente con la gestión de redes. Una pregunta que aparece una y otra vez en el mostrador es una buena pista para decidir qué explicar en la próxima publicación.','Desde el mostrador','¿Qué necesita saber una persona antes de hacer su pedido?',2,'#ffb339'],
 ['La Casa de la Milanesa','Redes sociales','A la','mesa.','Para comunicar un restaurante, conviene pensar primero en la ocasión.','Una comida de trabajo y una cena entre amigos pueden compartir menú. Lo que cambia es el motivo para elegir el lugar. Esa diferencia orienta el tono de la publicación.','Comunicación digital','¿Para qué momento del día estamos escribiendo?',1,'#ff4b33']
] as const
const mag=document.querySelector<HTMLElement>('#revista')!
mag.innerHTML=`<div class="mast"><span>Notas de marketing</span><i>AR Journal</i><span>Edición 01</span></div><div class="spread" aria-live="polite"></div><div class="pages" role="group" aria-label="Elegir artículo">${notes.map(([name],i)=>`<button aria-label="Leer ${name}">0${i+1}</button>`).join('')}</div>`
const spread=mag.querySelector<HTMLElement>('.spread')!
const pages=mag.querySelectorAll('button')
function read(i:number){
 const [name,topic,title,word,lead,body,label,prompt,id,tint]=notes[i]
 mag.style.setProperty('--sheet',tint)
 spread.innerHTML=`<div class="coverStory" style="color:${'#181716'}"><small>0${i+1} &nbsp; / &nbsp; ${topic}</small><h3>${title}<br><i>${word}</i></h3><span>${name}</span></div><div class="column"><p>${lead}</p><p>${body}</p><div><small>${label}</small><blockquote>${prompt}</blockquote></div><button>Ver caso de estudio ${icon('plus')}</button></div>`
 pages.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 spread.querySelector('button')!.onclick=()=>document.dispatchEvent(new CustomEvent('openCase',{detail:id}))
}
const book=document.createElement('div')
book.className='book'
spread.before(book);book.append(spread)
let current=0,busy=false
const still=()=>document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches
function copyPage(source:Element,tint:string){
 const copy=source.cloneNode(true) as HTMLElement
 copy.style.setProperty('--sheet',tint)
 copy.removeAttribute('aria-live')
 copy.inert=true;copy.setAttribute('aria-hidden','true')
 return copy
}
function prepare(to:number,dir:number){
 const mobile=mag.classList.contains('reading')&&matchMedia('(max-width:730px)').matches
 const height=spread.offsetHeight
 const old=copyPage(spread,notes[current][9])
 const layer=document.createElement('div')
 layer.className='turnLayer';layer.inert=true;layer.setAttribute('aria-hidden','true')
 const leaf=document.createElement('div')
 leaf.className='leaf '+(dir>0?'forward':'backward')
 const front=mobile?old:old.children[dir>0?1:0] as HTMLElement
 front.style.setProperty('--sheet',notes[current][9])
 if(!mobile)front.remove()
 front.classList.add('face','recto')
 const back=document.createElement('div')
 back.className='face verso'
 if(!still()){
  read(to)
  const h=Math.max(height,spread.offsetHeight)
  book.style.height=h+'px';spread.style.height='100%'
  if(!mobile){
   const fixed=old.firstElementChild as HTMLElement
   fixed.classList.add('fixedPage');fixed.style.setProperty('--sheet',notes[current][9])
   layer.append(fixed)
   const next=copyPage(spread.children[dir>0?0:1],notes[to][9])
   next.classList.add('face','verso');leaf.append(next)
  }else leaf.append(back)
  leaf.append(front);layer.append(leaf);book.append(layer)
 }
 const strips:HTMLElement[]=[]
 const width=book.clientWidth/(mobile?1:2)
 const count=width<420?16:28
 const step=width/count
 if(leaf.isConnected){
  const faces=Array.from(leaf.children)
  leaf.replaceChildren()
  for(let n=0;n<count;n++){
   const strip=document.createElement('div')
   strip.className='fold'
   strip.style.width=(step+.65)+'px'
   const pos=dir>0?n:count-n-1
   for(const face of faces){
    const backSide=face.classList.contains('verso')
    const surface=document.createElement('div')
    surface.className='skin'+(backSide?' reverse':'')
    const print=face.cloneNode(true) as HTMLElement
    print.style.width=width+'px'
    print.style.left=-(backSide?count-1-pos:pos)*step+'px'
    surface.append(print);strip.append(surface)
   }
   strips.push(strip);leaf.append(strip)
  }
 }
 let progress=0
 function move(value:number){
  progress=Math.min(1,Math.max(0,value))
  const bend=Math.sin(progress*Math.PI)
  let x=dir>0?0:width,z=0
  const angle=progress*Math.PI
  const lift=Math.min(28,width*.065)*bend
  strips.forEach((strip,n)=>{
   const u=(n+.5)/count
   const theta=angle+bend*(u-.5)*1.55
   const dx=dir*step*Math.cos(theta),dz=step*Math.sin(theta)
   strip.style.transform=`translate3d(${x+dx/2-step/2}px,${-lift*u*u}px,${z+dz/2}px) rotateY(${-dir*theta}rad)`
   const light=(v:number)=>{
    const k=Math.cos((angle+bend*(v-.5)*1.55)*2.5+v*1.8)
    return 'rgb('+(k>0?'255 252 239':'48 21 7')+' / '+(bend*.29*Math.abs(k))+')'
   }
   strip.style.setProperty('--l',light(dir>0?n/count:(n+1)/count))
   strip.style.setProperty('--r',light(dir>0?(n+1)/count:n/count))
   x+=dx;z+=dz
  })
  layer.style.setProperty('--shadow',String(bend*.38))
  layer.style.setProperty('--edge',((dir>0?1:-1)*Math.cos(angle)*50+50)+'%')
 }
 function finish(commit:boolean,speed=0){
  busy=true
  const from=progress,end=commit?1:0,start=performance.now()
  const duration=still()?0:Math.max(230,Math.abs(end-from)*(width<420?710:930)/(1+Math.min(speed,1.5)*.52))
  function frame(now:number){
   const t=duration?Math.min(1,(now-start)/duration):1
   move(from+(end-from)*(from===0?t*t*(3-2*t)+.065*Math.sin(Math.PI*t)**2:1-(1-t)**3))
   if(t<1){requestAnimationFrame(frame);return}
   if(commit)current=to
   read(current);layer.remove();book.style.height='';spread.style.height='';busy=false
  }
  frame(start)
 }
 return {move,finish}
}
let drag:{x:number,y:number,id:number,time:number,dir:number,turn?:ReturnType<typeof prepare>}|undefined
let discovered=false
pages.forEach((b,i)=>b.onclick=()=>{
 discovered=true
 if(!busy&&!drag&&current!==i)prepare(i,Math.sign(i-current)).finish(true)
})
book.onpointerdown=e=>{
 if(busy||!e.isPrimary||e.button!==0||(e.target as Element).closest('button,a'))return
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,time:e.timeStamp,dir:0}
}
book.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const dx=drag.x-e.clientX,dy=drag.y-e.clientY
 if(!drag.turn){
  if(Math.max(Math.abs(dx),Math.abs(dy))<9)return
  if(Math.abs(dx)<Math.abs(dy)*1.25){drag=undefined;return}
  discovered=true
  book.setPointerCapture(e.pointerId)
  drag.dir=Math.sign(dx)
  drag.turn=prepare((current+drag.dir+notes.length)%notes.length,drag.dir)
 }
 drag.turn.move(dx*drag.dir/book.clientWidth)
}
function release(e:PointerEvent){
 if(!drag||e.pointerId!==drag.id)return
 const distance=(drag.x-e.clientX)*drag.dir
 const commit=e.type==='pointerup'&&(distance>book.clientWidth*.26||(distance>36&&e.timeStamp-drag.time<300))
 drag.turn?.finish(commit,Math.abs(distance)/Math.max(1,e.timeStamp-drag.time));drag=undefined
}
book.onpointerup=book.onpointercancel=book.onlostpointercapture=release
book.onpointerleave=e=>{if(!drag?.turn)release(e)}
read(0)

const expand=document.createElement('button')
expand.className='expandNote'
expand.textContent='Ampliar lectura'
expand.setAttribute('aria-pressed','false')
expand.onclick=()=>{
 if(busy||drag)return
 discovered=true
 const expanded=mag.classList.toggle('reading')
 expand.setAttribute('aria-pressed',String(expanded))
 expand.textContent=expanded?'Ver doble página':'Ampliar lectura'
 book.scrollIntoView({block:'start',behavior:still()?'instant':'smooth'})
}
mag.querySelector('.pages')!.after(expand)

import {mountCover} from './journal-cover'
mountCover(mag,i=>{
 if(busy||drag)return
 discovered=true
 current=i;read(i)
 book.scrollIntoView({block:'center',behavior:still()?'instant':'smooth'})
})

let previousY=scrollY
function previewTurn(){
 const down=scrollY>previousY
 previousY=scrollY
 if(discovered||still()){removeEventListener('scroll',previewTurn);return}
 if(!down||busy||drag||current!==0||book.contains(document.activeElement))return
 const rect=book.getBoundingClientRect()
 if(rect.top>innerHeight*.19||rect.bottom<Math.min(rect.height,innerHeight)*.68)return
 discovered=true
 removeEventListener('scroll',previewTurn)
 prepare(1,1).finish(true)
}
addEventListener('scroll',previewTurn,{passive:true})
