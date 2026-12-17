import {reel,screen} from './reel'
import './archive.css'
import {cases} from './content'
import ribbon from './ribbon.svg?url'
const records=[
 ['iacademy','iAcademy','Una pregunta antes del guion','¿Qué necesita entender el alumno? Esa pregunta ordena el guion y ayuda a decidir qué contar con palabras y qué mostrar en pantalla.','#ee5237'],
 ['milanesa','La Casa de la Milanesa','De las redes a la mesa','En La Casa de la Milanesa trabajé en la comunicación del restaurante en redes y coordiné acciones con el equipo de marketing.','#c33423'],
 ['dixcar','Dixcar','La conversación después del post','En Dixcar combiné la gestión de redes con la atención al cliente y las ventas. Conocí los dos lados de una publicación, desde planificar el mensaje hasta responder las consultas.','#c35b24'],
 ['atry','ATRY Agency','Una voz para la agencia','Diseño la identidad de ATRY y llevo su marketing. Trabajo el texto, la tipografía y el color en conjunto para que se entienda qué ofrece cada servicio.','#21809a']
]
const archive=document.createElement('div')
archive.id='archivo'
archive.innerHTML=`<div class="folioHead"><h3>Archivo <i>creativo</i></h3><div role="group" aria-label="Seleccionar marca">${records.map(r=>`<button>${r[1]}</button>`).join('')}</div></div><div class="folioBody" aria-live="polite"></div>`
document.querySelector('#revista')!.before(archive)
const sheet=archive.querySelector<HTMLElement>('.folioBody')!
const tabs=archive.querySelectorAll('button')
function show(i:number){
 const [key,name,title,copy,color]=records[i]
 const cut=document.querySelectorAll<HTMLButtonElement>('.issue .cut')[[0,3,2,1][i]]
 const video=cut?.querySelector('video')
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 archive.style.setProperty('--folder',color)
 sheet.innerHTML=`<div class="studio">
 <button class="dossier" aria-label="Abrir caso de ${name}"><small>AR &nbsp; / &nbsp; 0${i+1}</small><strong>${name}</strong><span>${cases[i].title}</span></button>
 <button class="print" aria-label="Reproducir ${name}">${video?`<img alt="" src="${video?.poster|| (key==='atry'?'./assets/atry-agency.png':ribbon)}">`:reel(key)}<i>${video?'Video':'Demo'} N.º 0${i+1}</i>
 <svg viewBox="0 0 30 70" fill="none" stroke="#777" stroke-width="3"><path d="M4 28V13C4-1 25-1 25 13V54C25 70 8 70 8 54V19C8 10 19 10 19 19V48"/></svg></button>
 <button class="stub" aria-label="Ver la nota de ${name}">AR JOURNAL &nbsp; / &nbsp; 0${[1,4,3,2][i]}</button>
 <span class="proof"><img src="${ribbon}" alt=""><b>Estudio de color</b></span>
 <span class="chips"><b></b><b></b><b></b></span>
 <span class="tape">Agustina Rojas</span></div>
 <div class="folioText"><small>0${i+1} &nbsp; / &nbsp; ${name}</small><h4>${title}</h4><p>${copy}</p>
 <button class="openFile">Ver caso</button><button class="playFile">${video?"Ver video":"Ver demo"}</button></div>`
 const read=()=>document.dispatchEvent(new CustomEvent('openCase',{detail:i}))
 sheet.querySelector<HTMLButtonElement>('.openFile')!.onclick=read
 const play=()=>video?cut.click():screen(key,name)
 sheet.querySelector<HTMLButtonElement>('.print')!.onclick=play
 sheet.querySelector<HTMLButtonElement>('.dossier')!.onclick=read
 sheet.querySelector<HTMLButtonElement>('.stub')!.onclick=()=>{
 document.querySelectorAll<HTMLButtonElement>('.pages button')[[0,3,2,1][i]].click()
 document.querySelector('.book')!.scrollIntoView({block:'center'})
 }
 sheet.querySelector('.playFile')?.addEventListener('click',play)
}
tabs.forEach((b,i)=>b.onclick=()=>show(i))
requestAnimationFrame(()=>show(0))
