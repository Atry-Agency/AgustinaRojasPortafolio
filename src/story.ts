import {steps} from './content'
const board=document.querySelector<HTMLElement>('#board')!
const accents=['#ff8651','#f08c91','#e7a241','#ff694c','#ed8673','#ee6646']
board.innerHTML=`<figure class="campaign"><img src="/assets/navidad.jpg" alt="Jamón glaseado con piña sobre una mesa navideña" loading="lazy"><div class="campaignBrand">Malerick <span>Navidad · Panamá</span></div><div class="caption"><strong></strong></div></figure><div class="credit">Referencia conceptual generada con IA</div><div class="chapters" role="group" aria-label="Etapas de la campaña">${steps.map(([name],i)=>`<button aria-label="${name}" title="${name}">0${i+1}</button>`).join('')}</div>`
const buttons=board.querySelectorAll('button')
buttons.forEach((b,i)=>b.onclick=()=>{
 const target=document.querySelectorAll('#steps article')[i]
 const top=target.getBoundingClientRect().top+scrollY-(innerWidth<=730?board.offsetHeight+42:innerHeight*.22)
 window.scrollTo({top,behavior:document.body.classList.contains('still')?'instant':'smooth'})
})
export function stage(i:number){
 board.dataset.stage=String(i)
 board.style.setProperty("--angle",(-35+i*22)+"deg")
 board.style.setProperty("--rise",([0,-6,4,-4,3,0][i])+"px")
 board.style.setProperty('--accent',accents[i])
 board.querySelector('.caption strong')!.textContent=steps[i][0]
 board.style.setProperty('--progress',String((i+1)/steps.length))
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
}
