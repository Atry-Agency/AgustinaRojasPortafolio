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
export const palette=['#ff6046','#ffc437','#96a4ff','#ffadcf','#ffa641','#6cd8bd','#ff6848']
const marks=[
'<path d="M50 3 61 35 96 36 68 57 79 93 50 71 20 93 32 57 4 36 39 35Z"/><path d="m50 24 4 21 20 1-17 9 5 16-12-10-14 10 7-17-16-8 19-1Z" fill="var(--petal)"/>',
'<path d="M11 35h29L83 12v65L40 55H11ZM21 56l10 31h16l-9-31M40 35v20M90 29q12 16 0 31"/><path fill="var(--petal)" d="M49 39 74 26v37L49 51Z"/>',
'<path d="M5 22Q27 14 50 32Q73 14 95 22V80Q73 72 50 89Q27 72 5 80ZM50 32V89M15 38l24 8M15 51l24 8M61 46l23-8M61 59l23-8"/><path d="m50 2 3 9 10 3-10 3-3 9-3-9-10-3 10-3Z"/>',
'<path d="M50 88 10 50C-11 18 28 1 50 28 71 1 111 18 90 50Z"/><path d="M25 35Q30 20 42 34M36 54Q50 70 64 54" fill="none"/>',
'<circle cx="50" cy="50" r="45"/><circle cx="50" cy="50" r="34"/><path fill="var(--petal)" d="M23 57Q12 39 44 26T77 49Q71 78 45 74Z"/><path d="M36 44l6 1m11 14 7-5m-24 6 3-3m19-18 5 3"/>',
'<g transform="rotate(-24 50 50)"><path d="M25 11h50v12H25zM25 77h50v12H25zM31 23h38v54H31z"/><path d="m31 32 38 7-38 8 38 8-38 8 38 8M69 70q28 6 23-21" fill="none"/></g>',
'<path fill="#171717" d="M5 67 41 13h17L95 67 77 85 49 44 22 85Z"/><path d="M12 54 30 36 70 76 52 94Z" stroke="none"/>']
export function sticker(i:number,inList=false){
 if(i<2&&!inList)return ""
 if(i===6)return '<img class="stamp s6" src="/assets/atry-symbol.png" alt="">'

 return `<svg class="stamp s${i}" viewBox="-5 -5 110 110" aria-hidden="true" fill="#fffaf0" stroke="#171717" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.5">${marks[i]}</svg>`
}
const words=['Nochebuena','En tienda','Aprender','A mano','A la mesa','Puntada','ATRY']
export function decorate(i:number){
 const d=el('dialog'),article=el('dialog article')
 d.style.setProperty('--petal',palette[i]);d.dataset.theme=String(i)
 d.classList.remove('alive')
 if(i===6)article.insertAdjacentHTML('afterbegin','<div class="cover agencyCover"><img src="/assets/atry-agency.png" alt="ATRY Agency"></div>')
 else article.insertAdjacentHTML('afterbegin',`<div class="cover" aria-hidden="true"><b>${words[i]}</b>${sticker(i)}<svg viewBox="0 0 300 100" class="ink"><path pathLength="1" d="${['M10 72Q98 7 140 56T270 20','M16 60 80 23 56 80 184 12 144 78 290 32','M14 80Q110 25 270 30M65 82Q135 45 240 48','M5 45Q62 2 88 56T167 48T250 52T298 43','M26 66C-12 4 292 -6 285 43S70 106 36 60Q8 27 238 19','M4 55Q98 1 150 52T250 43Q270 12 210 40T285 62','M15 81 88 17 159 81 226 17 290 81'][i]}"/></svg></div>`)
 if(i===6)article.insertAdjacentHTML('beforeend','<a class="agencyLink" href="https://atryagency.com/" target="_blank" rel="noopener">Visitar ATRY Agency</a>')
 const io=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('reveal',e.isIntersecting)),{root:d,rootMargin:'0px 0px -5%'})
 article.querySelectorAll('h4,p').forEach((p,j)=>{if(!(j%2))p.insertAdjacentHTML('beforeend',sticker(i));io.observe(p)})
 d.addEventListener('close',()=>io.disconnect(),{once:true})
 requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('alive')))
}
