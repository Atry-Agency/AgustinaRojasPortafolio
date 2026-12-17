import {email,areas,jobs,study,steps} from './content'
import {icon} from './details'
import {start} from './art'
import './chat'
const $=(s:string)=>document.querySelector<HTMLElement>(s)!
$('#areas').innerHTML=areas.map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('')
for(const [id,data] of Object.entries({jobs,study}))$('#'+id).innerHTML=data.map(([date,name,desc])=>`<article><small>${date}</small><h4>${name}</h4><p>${desc}</p></article>`).join('')
$('#steps').innerHTML=steps.map(([name,title,desc],i)=>`<article><small>0${i+1} / ${name}</small><h3>${title}</h3><p>${desc}</p></article>`).join('')
import './projects'
$('#mail').textContent=email;$('#mail').setAttribute('href','mailto:'+email)
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(email);$('#copy').textContent='Correo copiado'}catch{$('#copy').textContent='Seleccioná el correo para copiarlo'}setTimeout(()=>$('#copy').textContent='Copiar correo',2400)}
const menu=$('#menu')
function openNav(open:boolean){menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Cerrar menú':'Menú');$('#nav').classList.toggle('open',open)}
menu.onclick=()=>openNav(menu.getAttribute('aria-expanded')!=='true')
$('#nav').onclick=()=>openNav(false)
addEventListener('keydown',e=>{if(e.key==='Escape')openNav(false)})
document.querySelectorAll<HTMLElement>('.pill').forEach(a=>a.innerHTML='<span>'+a.textContent+'</span><span aria-hidden="true">'+a.dataset.alt+'</span>'+icon(a.hasAttribute('download')?'download':a.closest('header')?'mail':'projects'))
start()
$('#heroAsk').insertAdjacentHTML('beforeend',icon('chat'))
document.querySelectorAll('#areas summary').forEach(s=>s.insertAdjacentHTML('beforeend',icon('plus')))
const glyphs=['M3 19 10 10l4 4 7-10M15 4h6v6','M4 20 6 14 17 3l4 4-11 11ZM14 6l4 4','M8 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM1 21q0-7 7-7t7 7M15 5q7 4 0 8m2 2q5 1 5 6','M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 15l3 3 5-5']
document.querySelectorAll<HTMLDetailsElement>('#areas details').forEach((d,i)=>{
 d.style.setProperty('--tone',['#ffc05a','#ff9074','#ffa7bf','#ff4b33'][i])
 d.querySelector('summary')!.insertAdjacentHTML('afterbegin',`<svg class="areaIcon" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" viewBox="0 0 24 24"><path d="${glyphs[i]}"/></svg>`)
})

import './header'
document.addEventListener('click',e=>{if(!(e.target as Element).closest('#nav,#menu'))openNav(false)})
import './editorial'
import './archive'
import './interactions'
import './studio'
