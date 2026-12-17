import './studio.css'
import './compact.css'
import {reel,screen} from './reel'
import ribbon from './ribbon.svg?url'
const profile=document.createElement('div')
profile.id='ficha'
const portrait=Object.values(import.meta.glob<string>('./media/retrato.{jpg,jpeg,png,webp}',{eager:true,query:'?url',import:'default'}))[0]
profile.innerHTML=`<div class="portraitPrint"><img src="${portrait||ribbon}" alt="${portrait?'Agustina Rojas':''}"><i>Agustina Rojas</i></div>
<div class="bioFile"><small>Ficha personal &nbsp; / &nbsp; AR</small><dl>
<dt>Base</dt><dd>Montevideo, Uruguay</dd><dt>Formación</dt><dd>Mercadeo y Publicidad</dd><dt>Idiomas</dt><dd>Español e inglés</dd></dl></div>`
document.querySelector('#perfil>div:last-child')!.append(profile)
const section=document.createElement('div')
section.id='camara'
const icons:Record<string,string>={
 play:'M7 4 20 12 7 20Z',pause:'M8 5V19M16 5V19',prev:'M15 5 8 12 15 19',next:'M9 5 16 12 9 19',
 power:'M12 2V11M6 5A9 9 0 1 0 18 5',expand:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15'}
const icon=(name:string)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`
section.innerHTML=`<div class="cameraText"><h3>Detrás de cámara</h3><p>Elegí una pieza con los controles de la cámara. Tocá la pantalla para verla en movimiento.</p><div class="clipName" aria-live="polite"></div><button class="enlarge">Ampliar vista</button></div>
<div class="cameraFrame"><div class="compact" role="group" aria-label="Cámara interactiva">
<div class="shutter"></div><div class="eyepiece"></div><i class="lamp"></i><div class="grip"></div><div class="speaker"></div>
<div class="bezel"><button class="lcd"></button><i>Agustina</i></div>
<button class="power" aria-label="Apagar cámara">${icon('power')}</button>
<button class="zoom" aria-label="Ampliar vista">${icon('expand')}</button>
<div class="dial"><button aria-label="Anterior">${icon('prev')}</button><button class="toggle"></button><button aria-label="Siguiente">${icon('next')}</button></div>
<button class="disp" aria-label="Información en pantalla" aria-pressed="true">DISP.</button>
<button class="caseKey" aria-label="Ver caso de la pieza">CASE</button>
<div class="screw"></div><div class="grooves"></div></div></div>`
document.querySelector('#archivo')!.after(section)
const get=(s:string)=>section.querySelector<HTMLElement>(s)!
const lcd=get('.lcd'),body=get('.compact'),power=get('.power')
const names=['iAcademy','La Casa de la Milanesa','Dixcar','ATRY Agency']
const keys=['iacademy','milanesa','dixcar','atry']
let index=0,on=true,playing=false,video:HTMLVideoElement|null=null
function state(active:boolean){
 playing=active
 body.classList.toggle('playing',active)
 body.classList.toggle('paused',!active)
 get('.toggle').innerHTML=icon(active?'pause':'play')
 for(const b of [lcd,get('.toggle')])b.setAttribute('aria-label',active?'Pausar':'Reproducir '+names[index])
}
function render(){
 video?.pause()
 const entry=document.querySelectorAll<HTMLVideoElement>('.issue .cut')[[0,3,2,1][index]]
 const source=entry?.querySelector('video')
 lcd.innerHTML=`${source?'<video playsinline preload="metadata"></video>':reel(keys[index])}<span class="lcdInfo">0${index+1} / 04 <i></i></span><span class="playGlass">${icon('play')}</span>`
 video=lcd.querySelector('video')
 if(video&&source){
 video.src=source.src;video.poster=source.poster
 video.onended=()=>state(false)
 video.onpause=()=>{if(video?.paused)state(false)}
 }
 get('.clipName').textContent=(source?'Video':'Demo')+' 0'+(index+1)+' / '+names[index]
 state(false)
}
function stop(){video?.pause();state(false)}
function toggle(){
 if(playing)return stop()
 state(true)
 video?.play().catch(stop)
}
lcd.onclick=get('.toggle').onclick=toggle
function step(n:number){index=(index+n+4)%4;render()}
get('[aria-label="Anterior"]').onclick=()=>step(-1)
get('[aria-label="Siguiente"]').onclick=()=>step(1)
body.onkeydown=e=>{
 if(!on||!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault();step(e.key==='ArrowLeft'?-1:1)
}
power.onclick=()=>{
 stop();on=!on
 body.classList.toggle('off',!on)
 power.setAttribute('aria-label',on?'Apagar cámara':'Encender cámara')
 section.querySelectorAll('button').forEach(b=>{if(b!==power)b.disabled=!on})
}
get('.disp').onclick=()=>{
 const hidden=body.classList.toggle('cleanLCD')
 get('.disp').setAttribute('aria-pressed',String(!hidden))
}
get('.caseKey').onclick=()=>{
 stop()
 document.dispatchEvent(new CustomEvent('openCase',{detail:index}))
}
body.onpointermove=e=>{
 if(e.pointerType!=='mouse')return
 const box=body.getBoundingClientRect()
 body.style.setProperty('--shine',((e.clientX-box.left)/box.width*75+10)+'%')
}
body.onpointerleave=()=>body.style.removeProperty('--shine')
get('.enlarge').onclick=get('.zoom').onclick=()=>{
 stop()
 if(video)document.querySelectorAll<HTMLButtonElement>('.issue .cut')[[0,3,2,1][index]].click()
 else screen(keys[index],names[index])
}
new IntersectionObserver(([e])=>{if(!e.isIntersecting&&playing)stop()}).observe(body)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()})
requestAnimationFrame(render)
