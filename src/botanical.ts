const beds = [
 ['.hero',18,12],['#revista',23,10],['#metodo',51,13],['footer',63,9]
] as const
const watch=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.isIntersecting)e.target.classList.add('open')
  else if(e.boundingClientRect.top>innerHeight)e.target.classList.remove('open')
 }
},{rootMargin:'0px 0px -8% 0px'})
requestAnimationFrame(()=>beds.forEach(([selector,top,n],i)=>{
 const parent=document.querySelector<HTMLElement>(selector)!
 const flower=document.createElement('div')
 flower.className='botanical '+(i%2?'west':'east')
 flower.setAttribute('aria-hidden','true')
 flower.style.top=top+'%'
 flower.style.color=['#bb3219','#c3375b','#c35816'][i%3]
 const drawing=Array.from({length:n},(_,j)=>`
 <g transform="rotate(${j*360/n+i*11}) scale(${10/n} ${.86+.14*Math.sin(j*1.84+i)})">
 <g class="silk" style="--delay:${j%5*70}ms">
 <path fill="currentColor" fill-opacity=".1" d="M0 0C-4-23-34-52-24-84Q-21-96-12-94Q-3-107 6-98Q26-101 22-73C20-43 3-27 0 0Z"/>
 <path stroke-width=".72" d="M0 0Q-1-46-12-94M0 0C-5-35 10-56 6-98M0 0Q-9-52-21-83M0 0Q12-54 18-84"/>
 </g></g>`).join('')
 flower.innerHTML=`<svg viewBox="-110 -110 220 220" fill="none" stroke="currentColor" stroke-width="1.35">${drawing}<circle r="9" fill="currentColor"/><circle r="14" stroke-dasharray="1 2" stroke-width="5"/></svg>`
 parent.append(flower)
 watch.observe(flower)
}))
