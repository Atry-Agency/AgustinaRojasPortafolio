import {email} from './content'
import {icon} from './details'
const theme=document.querySelector<HTMLButtonElement>('#theme')!
const root=document.documentElement
import './bloom.css'
const jasmine=Array.from({length:5},(_,i)=>`<path transform="rotate(${i*72} 16 16)" d="M16 17C9 13 10 6 17 1.5C18 6 25 9 16 17Z"/>`).join('')+'<circle cx="16" cy="16" r="2.5"/>'
const summer=['#ff4823','#ff7e2e','#ffaf37','#ff5839','#ff3873','#ff6692','#ff9264','#ff394d'].map((color,i)=>`<ellipse transform="rotate(${i*45} 16 16)" cx="16" cy="8" rx="4" ry="7" fill="${color}"/>`).join('')+'<circle cx="16" cy="16" r="4.6" fill="#ffdf73"/>'
function switchTo(on:boolean){
 root.classList.toggle('bloom',on)
 theme.innerHTML=`<svg aria-hidden="true" viewBox="0 0 32 32">${on?jasmine:summer}</svg>`
 theme.title=on?'Volver al estilo original':'Activar modo floral'
 theme.setAttribute('aria-label',theme.title)
 document.querySelector('meta[name="theme-color"]')!.setAttribute('content',on?'#fff5eb':'#faf9f6')
}
switchTo(localStorage.getItem('ag-theme')==='bloom')
theme.onclick=()=>{
 const on=!root.classList.contains('bloom')
 localStorage.setItem('ag-theme',on?'bloom':'day')
 if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches)return switchTo(on)
 const r=theme.getBoundingClientRect()
 root.style.setProperty('--origin',`${r.x+r.width/2}px ${r.y+r.height/2}px`)
 document.startViewTransition(()=>switchTo(on))
}
const linkedin='https://www.linkedin.com/search/results/people/?keywords='+encodeURIComponent('Agustina Rojas iacademy latam')
const social=document.querySelector<HTMLElement>('.social')!
social.innerHTML=`<a href="mailto:${email}">${icon('mail')} Email</a>`
if(linkedin){
 const link=`<a title="Buscar a Agustina Rojas de iacademy latam en LinkedIn" aria-label="LinkedIn · Buscar a Agustina Rojas de iacademy latam" href="${linkedin}" rel="noopener" target="_blank"><svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 2h18q1 0 1 1v18q0 1-1 1H3q-1 0-1-1V3q0-1 1-1Z"/><path fill="var(--paper)" d="M5 9h3v10H5zM10 9h3v1.4q1-2 3.5-1.7 3 0 3 4V19h-3v-5q0-2.5-1.6-2.5T13 14v5h-3z"/><circle cx="6.5" cy="6" r="1.65" fill="var(--paper)"/></svg> LinkedIn</a>`
 social.insertAdjacentHTML('afterbegin',link);document.querySelector('.footLinks div:last-child')!.insertAdjacentHTML('beforeend',link)
}
import './botanical'
