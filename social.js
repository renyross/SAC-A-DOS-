document.querySelectorAll('.social-rail').forEach(rail=>{
 const models=[1,6,4,0,3,7,5,2,9]
 rail.innerHTML=`
  <div class="social-list" id="${rail.id}-list">
   ${models.map(i=>`<a href="${productUrl(i)}">${photo(i)}<strong>${names[i]}</strong></a>`).join('')}
  </div>
  <button aria-controls="${rail.id}-list" aria-label="Modèle précédent" disabled></button>
  <button aria-controls="${rail.id}-list" aria-label="Modèle suivant"></button>`
 const list=rail.firstElementChild
 const [previous,next]=rail.querySelectorAll('button')
 function update(){
  previous.disabled=list.scrollLeft<=1
  next.disabled=list.scrollLeft+list.clientWidth>=list.scrollWidth-1
 }
 function move(direction){
  const step=list.children[1].offsetLeft-list.children[0].offsetLeft
  list.scrollBy({left:step*direction,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 previous.onclick=()=>move(-1)
 next.onclick=()=>move(1)
 list.addEventListener('scroll',update,{passive:true})
 new ResizeObserver(update).observe(list)
 update()
})
