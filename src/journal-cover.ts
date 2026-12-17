import ribbon from './ribbon.svg?url'
import './journal-cover.css'

// Add retrato.jpg and iacademy.mp4, atry.mp4, dixcar.mp4 or milanesa.mp4 here.
const media=import.meta.glob<string>('./media/*.{jpg,jpeg,webp,png,mp4,webm,vtt}',{eager:true,query:'?url',import:'default'})
function file(name:string,extensions:string[]){
 return extensions.map(ext=>media['./media/'+name+'.'+ext]).find(Boolean)
}
const photo=file('retrato',['webp','jpg','jpeg','png'])
const entries=[
 ['iacademy','iAcademy','Una buena','pregunta.'],
 ['atry','ATRY Agency','Antes del','logo.'],
 ['dixcar','Dixcar','Saber','escuchar.'],
 ['milanesa','La Casa de la Milanesa','A la','mesa.']
]
export function mountCover(mag:HTMLElement,select:(i:number)=>void){
 const cover=document.createElement('div')
 cover.className='issue'
 cover.innerHTML=`<div class="issueLine"><span>Marketing &nbsp; / &nbsp; Dirección creativa</span><span>Vol. 01 &nbsp; · &nbsp; 2026</span></div>
 <h2>AR JOURNAL</h2>
 <div class="issueGrid">
 <div class="issuePhoto ${photo?'portraitReady':''}"><img loading="lazy" src="${photo||ribbon}" alt="${photo?'Agustina Rojas':''}"></div>
 <div class="issueBy">Agustina Rojas</div>
 ${entries.map(([key,brand,title,word],i)=>{
 const clip=file(key,['mp4','webm'])
 const poster=file(key,['jpg','jpeg','webp','png'])
 return `<button class="cut cut${i}" aria-label="${clip?'Reproducir video de':'Leer nota de'} ${brand}">
 <small>0${i+1} &nbsp; / &nbsp; ${brand}</small><span>${title}<br><i>${word}</i></span>
 ${clip?`<div class="clipPreview"><video muted loop playsinline preload="metadata" ${poster?'poster="'+poster+'"':''} src="${clip}"></video><b>Ver video</b></div>`:i===1||i===2?`<div class="crop"><img src="${ribbon}" loading="lazy" alt=""></div>`:''}</button>`
 }).join('')}
 </div><div class="issueLine base"><span class="barcode" aria-hidden="true"></span><span>Notas de marketing</span><button>Leer la edición</button></div>`
 mag.querySelector('.mast')!.replaceWith(cover)
 new IntersectionObserver(([entry])=>cover.classList.toggle("inView",entry.isIntersecting),{threshold:.25}).observe(cover)
 cover.querySelectorAll<HTMLButtonElement>('.cut').forEach((button,i)=>{
  const preview=button.querySelector('video')
  const [key,name]=entries[i]
  if(!preview){button.onclick=()=>select(i);return}
  button.onpointerenter=e=>{if(e.pointerType==='mouse'&&!document.body.classList.contains('still'))preview.play().catch(()=>{})}
  button.onpointerleave=()=>preview.pause()
  button.onclick=()=>{
   preview.pause()
   const modal=document.createElement('dialog')
   modal.className='screening';modal.setAttribute('aria-label',name)
   const captions=file(key,['vtt'])
   modal.innerHTML=`<button>Cerrar</button><video controls playsinline src="${preview.src}">${captions?`<track kind="captions" default src="${captions}" srclang="es" label="Español">`:''}</video>`
   document.body.append(modal);modal.showModal()
   const player=modal.querySelector('video')!
   player.play().catch(()=>{})
   modal.querySelector('button')!.onclick=()=>modal.close()
   modal.onclick=e=>{if(e.target===modal)modal.close()}
   modal.onclose=()=>{player.pause();modal.remove();button.focus({preventScroll:true})}
  }
 })
 cover.querySelector<HTMLButtonElement>('.base button')!.onclick=()=>select(0)
}
