const banners = [...document.querySelectorAll('.banner, .holiday-pair')]
function switchBanner(index, alternate) {
  const panel = banners[index]
  const source = banners[alternate ? 5-index : index]
  panel.querySelector('.scene').style.cssText = source.dataset.crop
  panel.querySelector('h2').textContent = source.dataset.title
  panel.querySelector('.caption button').onclick = () => index === 2 !== alternate ? select(2,0) : detail(1)
  panel.querySelector('.pages').classList.toggle('second', alternate)
  panel.querySelector('.next').onclick = () => switchBanner(index,!alternate)
}
banners.slice(2).forEach((panel,n)=>{
  panel.dataset.crop=panel.querySelector('.scene').style.cssText
  panel.dataset.title=panel.querySelector('h2').textContent
  panel.querySelector('.motion').remove()
  panel.insertAdjacentHTML('beforeend','<div class="pages"><button aria-label="Visuel suivant" class="next" onclick="switchBanner('+(n+2)+',true)">›</button></div>')
})
function rotate(i,step){
 const rail=$('#list'+i+' .grid')
 const cards=[...rail.children]
 const next=(Number(rail.dataset.pos||0)+step+cards.length)%cards.length
 rail.dataset.pos=next
 if(step>0)rail.append(cards[0])
 else rail.prepend(cards.at(-1))
 rail.parentElement.style.setProperty('--pos',next/(cards.length-1)*100+'%')
}
const journal=$('.journal')
const stories=[
 ['Mode','Le sac à dos sur les podiums','defile.jpg',()=>show('Le sac à dos sur les podiums','<p>Sur une jupe plissée aux couleurs vives, un petit sac noir dessine une ligne nette. Porté sur une épaule, il laisse le tissu accompagner le mouvement de la marche.</p><p>Pour retrouver ce contraste au quotidien, associez une veste ample à un sac structuré. Le cuir ivoire éclaire les tons kaki, tandis que le bordeaux se détache sur le gris.</p>'+btn('Découvrir la collection cuir','collection(35)','primary'))],
 ['La maison','Le guide Atelier du Sac','',guide],
 ['Collection','La collection d’hiver','hiver.jpg',()=>select(2,0)],
 ['Correspondance','Un mot pour les fêtes','dos2.jpg',card],
 ['Sélection','Le cuir à la ville','dos0.jpg',()=>collection(35)]
]
journal.setAttribute('aria-labelledby','journal-heading')
journal.innerHTML=`<h2 id="journal-heading">Le journal Atelier du Sac</h2>
<div class="editorial">
 ${stories.map(([type,name,image],i)=>`<button class="story" aria-label="${name}">
 ${image?`<img loading="lazy" src="${image}" alt="">`:'<span class="monogram"><b>ATELIER DU SAC</b><small>LE GUIDE</small></span>'}
 </button>`).join('')}
 <button class="story-arrow previous" aria-label="Article précédent"></button>
 <button class="story-arrow following" aria-label="Article suivant"></button>
</div>
<button class="story-caption" aria-live="polite"></button>`
const cards=[...journal.querySelectorAll('.story')]
const storyCaption=journal.querySelector('.story-caption')
let storyIndex=0
function turnStory(direction){
 storyIndex=(storyIndex+direction+stories.length)%stories.length
 cards.forEach((card,i)=>{
  const offset=(i-storyIndex+7)%5-2
  card.dataset.offset=offset
  card.tabIndex=offset===0?0:-1
  card.setAttribute('aria-hidden',offset!==0)
  card.onclick=()=>offset?turnStory(offset):stories[i][3]()
 })
 const [type,name,,action]=stories[storyIndex]
 storyCaption.innerHTML=`<small>${type}</small>${name}`
 storyCaption.onclick=action
}
journal.querySelector('.previous').onclick=()=>turnStory(-1)
journal.querySelector('.following').onclick=()=>turnStory(1)
journal.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault()
 turnStory(e.key==='ArrowRight'?1:-1)
 if(cards.includes(e.target))cards[storyIndex].focus({preventScroll:true})
}
let touchX
journal.ontouchstart=e=>touchX=e.touches[0].clientX
journal.ontouchend=e=>{
 const dx=e.changedTouches[0].clientX-touchX
 if(Math.abs(dx)>50)turnStory(dx<0?1:-1)
}
turnStory(0)
const notice = document.getElementById('notice')
function fitHero() {
  document.documentElement.style.setProperty('--notice-height', notice.getBoundingClientRect().height + 'px')
}
fitHero()
const heroObserver=new ResizeObserver(fitHero)
heroObserver.observe(notice)
new IntersectionObserver(([entry])=>{document.querySelector('.letter').hidden=entry.isIntersecting}).observe(document.querySelector('footer'))


const homeHeader = document.querySelector('body > header')
function updateHomeHeader() {
  homeHeader.classList.toggle('scrolled', window.scrollY > notice.offsetHeight)
}
window.addEventListener('scroll', updateHomeHeader, {passive:true})
window.addEventListener('pageshow', updateHomeHeader)
new ResizeObserver(updateHomeHeader).observe(notice)
updateHomeHeader()
