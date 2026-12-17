import {cases} from './content'
import {icon} from './details'
import './projects.css'

const editions=[
 ['#ff795c','Comunicación digital','Cómo organizar contenido educativo','Estrategia y coordinación creativa'],
 ['#ff4b33','Redes sociales','La comunicación digital de un restaurante','Community management'],
 ['#ffb339','Marketing y ventas','Del contenido a la atención al cliente','Gestión de redes y ventas'],
 ['#62cde5','Identidad y marketing','Una voz para los servicios digitales','Identidad visual y marketing']
]
const list=document.querySelector<HTMLElement>('#cases')!
const filters=document.querySelector<HTMLElement>('#filters')!
const dialog=document.querySelector('dialog')!
const article=dialog.querySelector('article')!
const number=(i:number)=>String(i+1).padStart(2,'0')
const org=(i:number)=>i===0?'Bright Concept':i===3?'ATRY Agency':'Experiencia previa'
function open(i:number){
 const item=cases[i]
 const [color,title,headline,role]=editions[i]
 dialog.style.setProperty('--accent',color)
 dialog.style.setProperty('--case-ink','#191817')
 dialog.setAttribute('aria-labelledby','title')
 const extra=i===3?'<a href="https://atryagency.com/" target="_blank" rel="noopener">Visitar ATRY Agency</a>':i===0?'<a href="#metodo">Explorar las seis etapas del proceso</a>':''
 article.innerHTML=`<div class="caseTop"><div class="caseMeta">Caso ${number(i)} &nbsp; / &nbsp; ${org(i)}</div>
 <h2 id="title">${item.brand}</h2><div class="caseRole">${title} · ${role}</div></div>
 <div class="caseCopy"><h3>${headline}</h3>
 ${item.sections.map(([key,copy])=>`<div class="caseNote"><strong>${key}</strong><p>${copy}</p></div>`).join('')}
 ${i===3?'<div class="brandSample"><img src="./assets/atry-agency.png" alt="ATRY Agency"></div>':''}
 <div class="caseEnd">${extra}<button>Siguiente caso · ${cases[(i+1)%cases.length].brand} ${icon('plus')}</button></div></div>`
 article.querySelector('button')!.onclick=()=>open((i+1)%cases.length)
 article.querySelector('a')?.addEventListener('click',()=>dialog.close())
 if(!dialog.open)dialog.showModal()
 dialog.querySelector('button')!.focus({preventScroll:true})
 dialog.scrollTop=0
}
dialog.querySelector('button')!.onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
document.addEventListener('openCase',e=>open((e as CustomEvent).detail))
const categories=['Todos','Agencia','Marca','Experiencia previa']
categories.forEach((cat,index)=>{
 const btn=document.createElement('button')
 btn.textContent=['Todos','Bright Concept','ATRY Agency','Experiencia previa'][index]
 filters.append(btn)
 btn.onclick=()=>{
  filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)))
  list.replaceChildren()
  cases.forEach(({brand,category},i)=>{
   if(index&&category!==cat)return
   const [color,title,,role]=editions[i]
   const row=document.createElement('button')
   row.dataset.case=String(i);row.style.setProperty('--accent',color)
   row.setAttribute('aria-haspopup','dialog')
   row.innerHTML=`<small>${number(i)}</small><div class="client">${brand}<div>${title}</div></div><div class="discipline">${role}</div>${i===3?'<img class="agencySymbol" src="./assets/atry-symbol.png" alt="">':''}${icon('plus')}`
   row.onclick=()=>open(i);list.append(row)
  })
 }
 if(!index)btn.click()
})
