import {stage} from './story'
import {icon} from './details'
const $=(s:string)=>document.querySelector<HTMLElement>(s)!
const motion=$('#motion'),art=$('.art svg'),visual=$('#board')
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,last=-1
function update(){
 const p=Math.min(scrollY/innerHeight,1)
 art.parentElement!.style.setProperty('--gray',String(Math.max(0,1-p*4)))
 art.style.transform=paused||innerWidth<=730?'':`translateY(${p*22}%) rotate(${p*58}deg) scale(${1+p*.16})`
 const list=Array.from(document.querySelectorAll('#steps article'))
 const idx=list.reduce((n,e,i)=>e.getBoundingClientRect().top<(innerWidth<=730?Math.max(innerHeight*.59,visual.offsetHeight+55):innerHeight*.54)?i:n,0)
 if(idx===last)return
 last=idx
 stage(idx)
 list.forEach((el,i)=>el.classList.toggle('active',i===idx))
 if(!paused)visual.querySelector('.caption')!.animate([{opacity:.5,transform:'translateY(20px) scale(.97)'},{opacity:1,transform:'none'}],{duration:600})
}
function toggle(){document.body.classList.toggle('still',paused);motion.innerHTML=icon(paused?'play':'pause')+(paused?'Activar movimiento':'Pausar movimiento');update()}
motion.onclick=()=>{paused=!paused;toggle()}
addEventListener('pointermove',e=>{if(!paused&&e.pointerType==='mouse')$('.art svg').style.translate=(e.clientX/innerWidth-.5)*40+'px '+(e.clientY/innerHeight-.5)*40+'px'})
export function start(){toggle();document.fonts.ready.then(update);new ResizeObserver(update).observe(document.body);addEventListener('scroll',update,{passive:true});addEventListener('resize',update)}
