import {email} from './content'
import {icon} from './details'
const theme=document.querySelector<HTMLButtonElement>('#theme')!
const root=document.documentElement
import './bloom.css'
const petals=(count:number)=>Array.from({length:count},(_,i)=>
 `<path style="--lag:${i*32}ms" transform="rotate(${360*i/count} 16 16)" d="M16 12C5 0 27 0 16 12Z"/>`).join('')
const bud='<path d="M16 20C10 20 6 15 6 7Q12 7 16 13Q20 7 26 7C26 15 22 20 16 20ZM16 20V29M16 27Q9 27 7 22Q13 22 16 27ZM11 8L16 3L21 8"/>'
function switchTo(on:boolean){
 root.classList.toggle('bloom',on)
 theme.innerHTML=`<svg aria-hidden="true" viewBox="0 0 32 32">${on?bud:petals(7)+'<circle cx="16" cy="16" r="4"/>'}</svg>`
 theme.title=on?'Volver al estilo original':'Activar modo floral'
 theme.setAttribute('aria-label',theme.title)
 document.querySelector('meta[name="theme-color"]')!.setAttribute('content',on?'#fff5eb':'#faf9f6')
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('sprout',e.isIntersecting)))
document.querySelectorAll('.label').forEach((el,i)=>{
 el.insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" class="floret" viewBox="0 0 32 32" fill="currentColor">${petals(7+i)}<circle cx="16" cy="16" r="3.6" fill="#74241a"/></svg>`)
 observer.observe(el)
})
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
