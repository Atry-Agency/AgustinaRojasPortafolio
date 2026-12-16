import {email} from './content'
import {icon} from './details'
const theme=document.querySelector<HTMLButtonElement>('#theme')!
const root=document.documentElement
function switchTo(dark:boolean){
 root.classList.toggle('night',dark)
 theme.innerHTML=dark?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M19 19l-1.5-1.5M5 19l1.5-1.5M19 5l-1.5 1.5"/></svg>':'<svg viewBox="0 0 24 24"><path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/></svg>'
 theme.setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro')
 document.querySelector('meta[name="theme-color"]')!.setAttribute('content',dark?'#171719':'#faf9f6')
}
switchTo(localStorage.getItem('ag-theme')==='night')
theme.onclick=()=>{switchTo(!root.classList.contains('night'));localStorage.setItem('ag-theme',root.classList.contains('night')?'night':'day')}
const linkedin='https://www.linkedin.com/search/results/people/?keywords='+encodeURIComponent('Agustina Rojas iacademy latam')
const social=document.querySelector<HTMLElement>('.social')!
social.innerHTML=`<a href="mailto:${email}">${icon('mail')} Email</a>`
if(linkedin){
 const link=`<a title="Buscar a Agustina Rojas de iacademy latam en LinkedIn" aria-label="LinkedIn · Buscar a Agustina Rojas de iacademy latam" href="${linkedin}" rel="noopener" target="_blank"><svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 2h18q1 0 1 1v18q0 1-1 1H3q-1 0-1-1V3q0-1 1-1Z"/><path fill="var(--paper)" d="M5 9h3v10H5zM10 9h3v1.4q1-2 3.5-1.7 3 0 3 4V19h-3v-5q0-2.5-1.6-2.5T13 14v5h-3z"/><circle cx="6.5" cy="6" r="1.65" fill="var(--paper)"/></svg> LinkedIn</a>`
 social.insertAdjacentHTML('afterbegin',link);document.querySelector('.footLinks div:last-child')!.insertAdjacentHTML('beforeend',link)
}
