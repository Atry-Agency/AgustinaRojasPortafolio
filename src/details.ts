import mark from './ar.svg?raw'
import ribbon from './ribbon.svg?raw'
const paths:Record<string,string>={
projects:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
mail:'M2 5h20v14H2zM2 6l10 8L22 6',
download:'M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6',
chat:'M21 11a9 8 0 0 1-9 8H9l-6 3 1-7a9 8 0 1 1 17-4ZM8 11h.1m4 0h.1m4 0h.1',
plus:'M4 12h16M12 4v16',close:'M5 5l14 14M19 5 5 19',mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 6v4',
send:'M2 10 22 2l-8 20-3-9-9-3Zm9 3L22 2',home:'M3 10l9-8 9 8v11h-7v-7h-4v7H3z',
pause:'M8 5v14M16 5v14',play:'M6 4v16l14-8z'}
export const icon=(id:string)=>`<svg class="icon ${id==="close"?"dismiss":id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[id]}"/></svg>`
const el=(s:string)=>document.querySelector<HTMLElement>(s)!
const logo=el('.logo')
logo.innerHTML=mark;logo.setAttribute('aria-label','Agustina Rojas · Inicio')
function draw(){logo.classList.remove('draw');void logo.offsetWidth;logo.classList.add('draw')}
logo.onclick=draw;draw()
el('.art').innerHTML=ribbon
el('.edge a').innerHTML=icon('mouse')+'Seguí explorando'
el('.end a').innerHTML='Volver al inicio '+icon('home')
document.querySelectorAll('.close').forEach(b=>b.innerHTML=icon('close'))
el('form button').innerHTML=icon('send')
