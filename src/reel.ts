import './reel.css'
const clips:Record<string,string[]>={
 iacademy:['#ff9566','#ffced9','Aprender','empieza','preguntando.'],
 milanesa:['#ff6049','#ffc17a','Hoy','comemos','juntos.'],
 dixcar:['#ffc078','#fff0d3','Una idea,','puntada','a puntada.'],
 atry:['#62cde5','#effcff','Una marca.','Una voz.','ATRY.']
}
export function reel(key:string){
 const [a,b,...words]=clips[key]
 return `<span aria-hidden="true" class="miniFilm" style="--a:${a};--b:${b}">${words.map((w,i)=>`<strong style="--beat:${i*2}s">${w}</strong>`).join('')}<small>DEMO</small></span>`
}
export function screen(key:string,name:string,read?:()=>void){
 const modal=document.createElement('dialog')
 modal.className='screening sample'
 modal.setAttribute('aria-label','Maqueta animada de '+name)
 modal.innerHTML=`<div><span>${name} · Demo</span><button>Cerrar</button></div>${reel(key)}<div><button aria-pressed="false">Pausar</button>${read?'<button>Leer nota</button>':''}</div>`
 document.body.append(modal)
 const [exit,pause,note]=modal.querySelectorAll('button')
 exit.onclick=()=>modal.close()
 pause.onclick=()=>{
 const paused=modal.classList.toggle('paused')
 pause.textContent=paused?'Reanudar':'Pausar'
 pause.setAttribute('aria-pressed',String(paused))
 }
 if(note)note.onclick=()=>{modal.close();read?.()}
 modal.onclose=()=>modal.remove()
 modal.onclick=e=>{if(e.target===modal)modal.close()}
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)pause.click()
 modal.showModal()
}
