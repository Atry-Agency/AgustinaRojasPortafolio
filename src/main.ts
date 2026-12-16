import {email,areas,jobs,study,cases,steps} from './content'
import {icon,sticker,palette,decorate} from './details'
import {start} from './art'
import './chat'
const $=(s:string)=>document.querySelector<HTMLElement>(s)!
$('#areas').innerHTML=areas.map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('')
for(const [id,data] of Object.entries({jobs,study}))$('#'+id).innerHTML=data.map(([date,name,desc])=>`<article><small>${date}</small><h4>${name}</h4><p>${desc}</p></article>`).join('')
$('#steps').innerHTML=steps.map(([name,title,desc],i)=>`<article><small>0${i+1} / ${name}</small><h3>${title}</h3><p>${desc}</p></article>`).join('')
const dialog=document.querySelector('dialog')!
dialog.querySelector('button')!.onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
for(const cat of ['Todos',...new Set(cases.map(c=>c.category))]){
 const btn=document.createElement('button');btn.textContent=cat;$('#filters').append(btn)
 btn.onclick=()=>{
 for(const b of document.querySelectorAll('#filters button'))b.setAttribute('aria-pressed',String(b===btn))
 $('#cases').replaceChildren()
 cases.forEach(({brand,title,role,category,sections},i)=>{
 if(cat!=='Todos'&&category!==cat)return
 const row=document.createElement('button')
 row.dataset.case=String(i)
 row.innerHTML=`<small>0${i+1}</small><span>${brand}<em>${title}</em></span><small>${role}</small>${sticker(i,true)}<span aria-hidden="true">${icon('plus')}</span>`
 row.style.setProperty('--petal',palette[i])
 row.onclick=()=>{$('dialog article').innerHTML=`<small>${brand}</small><h2 id="title">${title}</h2>`+sections.map(([a,b])=>`<h4>${a}</h4><p>${b}</p>`).join('');dialog.setAttribute('aria-labelledby','title');dialog.showModal();decorate(i);dialog.scrollTop=0}
 $('#cases').append(row)
 })
 }
 if(cat==='Todos')btn.click()
}
$('#mail').textContent=email;$('#mail').setAttribute('href','mailto:'+email)
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(email);$('#copy').textContent='Correo copiado'}catch{$('#copy').textContent='Seleccioná el correo para copiarlo'}setTimeout(()=>$('#copy').textContent='Copiar correo',2400)}
const menu=$('#menu')
function openNav(open:boolean){menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Cerrar menú':'Menú');$('#nav').classList.toggle('open',open)}
menu.onclick=()=>openNav(menu.getAttribute('aria-expanded')!=='true')
$('#nav').onclick=()=>openNav(false)
addEventListener('keydown',e=>{if(e.key==='Escape')openNav(false)})
document.querySelectorAll<HTMLElement>('.pill').forEach(a=>a.innerHTML='<span>'+a.textContent+'</span><span aria-hidden="true">'+a.dataset.alt+'</span>'+icon(a.hasAttribute('download')?'download':a.closest('header')?'mail':'projects'))
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}))
document.querySelectorAll('section h2,footer h2').forEach(h=>io.observe(h))
start()
$('#heroAsk').insertAdjacentHTML('beforeend',icon('chat'))
const rows=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)),{rootMargin:'-32% 0px -40%'})
function observeRows(){rows.disconnect();document.querySelectorAll('#cases button').forEach(b=>rows.observe(b))}
new MutationObserver(observeRows).observe($('#cases'),{childList:true});observeRows()
document.addEventListener('openCase',e=>{
 const id=(e as CustomEvent).detail
 document.querySelector<HTMLButtonElement>('#filters button')!.click()
 document.querySelector<HTMLButtonElement>('[data-case="'+id+'"]')!.click()
})
const detail=$('dialog')
detail.onscroll=()=>detail.style.setProperty('--turn',detail.scrollTop*.17+'deg')
document.querySelectorAll('#areas summary').forEach(s=>s.insertAdjacentHTML('beforeend',icon('plus')))
const glyphs=['M3 19 10 10l4 4 7-10M15 4h6v6','M4 20 6 14 17 3l4 4-11 11ZM14 6l4 4','M8 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM1 21q0-7 7-7t7 7M15 5q7 4 0 8m2 2q5 1 5 6','M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 15l3 3 5-5']
document.querySelectorAll<HTMLDetailsElement>('#areas details').forEach((d,i)=>{
 d.style.setProperty('--tone',['#ffc05a','#ff9074','#ffa7bf','#a7c8fd'][i])
 d.querySelector('summary')!.insertAdjacentHTML('afterbegin',`<svg class="areaIcon" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" viewBox="0 0 24 24"><path d="${glyphs[i]}"/></svg>`)
})

import './header'
document.addEventListener('click',e=>{if(!(e.target as Element).closest('#nav,#menu'))openNav(false)})
import './editorial'
