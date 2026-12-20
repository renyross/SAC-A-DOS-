const examples=[
 ['Camille D.',5,'2 semaines','Je voulais garder les mains libres dans le train. Avec ce sac, je peux enfin tenir mon café et présenter mon billet en même temps.'],
 ['Sophie L.',4,'1 mois','Je l’ai offert à ma sœur. La couleur lui plaît beaucoup. J’aurais aimé pouvoir ajouter un petit mot au colis.'],
 ['Élodie R.',5,'2 mois','J’hésitais entre deux modèles. Les photos de près m’ont aidée à choisir et la couleur correspond bien à ce que j’imaginais.'],
 ['Alex M.',5,'3 mois','Je le prends pour mes trajets à vélo. Même avec mon manteau, je règle les bretelles en quelques secondes.'],
 ['Lou B.',5,'3 mois','Premier week-end avec ce sac, entre le métro et les petites rues de Lyon. J’ai apprécié de pouvoir le porter toute la journée.'],
 ['Nora P.',5,'4 mois','J’ai choisi ce modèle pour sa forme. J’aime surtout les finitions et la façon dont le sac se tient quand je le pose.']
]
const average=examples.reduce((sum,r)=>sum+r[1],0)/examples.length
function reviewCard(i,full=false){
 const [author,score,date,message]=examples[i]
 return `<section class="review-card">
 <strong aria-label="${score} sur 5"><span aria-hidden="true">${'★'.repeat(score)}<i>${'★'.repeat(5-score)}</i></span> ${score}</strong>
 <p>${message}</p>
 ${full?'':`<button onclick="readReviews(${i})" aria-label="Lire l’avis de ${author}">Lire l’avis</button>`}
 <small><span>${author.toUpperCase()}</span>Il y a ${date}</small></section>`
}
function readReviews(index){
 const ids=index===undefined?examples.map((_,i)=>i):[index]
 show('Avis de démonstration','<p>Exemples fictifs · Aucun avis client publié.</p>'+ids.map(i=>reviewCard(i,true)).join(''))
}
const reviewArea=$('#reviews')
const summary=reviewArea.closest("#communaute") ? "" : `
<section class="review-summary">
 <section><h3>Note globale</h3>
 <div class="average"><b>${average.toFixed(1).replace('.',',')}</b><span>/ 5</span>
 <div><span aria-hidden="true" style="--score:${average*20}%">★★★★★</span>Sur ${examples.length} avis fictifs</div></div>
 <div class="demo"><b>Démonstration</b> Aucun avis client publié</div></section>
 <section><h3>Répartition des notes</h3>
 ${[5,4,3,2,1].map(n=>{
 const percent=Math.round(examples.filter(r=>r[1]===n).length*100/examples.length)
 return `<div class="rating">${n} <i>★</i><span><b style="width:${percent}%"></b></span><em>${percent} %</em></div>`
 }).join('')}</section>
</section>`
reviewArea.innerHTML=`${summary}
<h2>L’avis de nos clients${summary ? "" : " · Avis fictifs"}</h2>
<div class="review-tools"><button onclick="readReviews()">Lire tous les avis</button>
 <button id="review-pause"></button>
 <button aria-label="Avis précédent" onclick="slideReview(-1)">←</button>
 <button aria-label="Avis suivant" onclick="slideReview(1)">→</button></div>
<div class="review-window"><div class="review-track">${examples.map((_,i)=>reviewCard(i)).join('')}</div></div>`
const strip=$('.review-track'), pauseButton=$('#review-pause')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduced.matches, timer, moving=false, visible=false
function scheduleReview(){
 clearTimeout(timer)
 pauseButton.textContent=paused?'▶ Reprendre':'Ⅱ Pause'
 if(!paused && visible && !document.hidden && !moving)
  timer=setTimeout(()=>{
   if(document.querySelector('dialog[open]')||strip.matches(':hover,:focus-within'))scheduleReview()
   else slideReview(1)
  },4000)
}
async function slideReview(direction){
 if(moving)return
 moving=true
 clearTimeout(timer)
 const distance=strip.children[1].offsetLeft-strip.children[0].offsetLeft
 if(direction<0)strip.prepend(strip.lastElementChild)
 if(!reduced.matches){
  const shift='translateX(-'+distance+'px)'
  const frames=direction>0?['none',shift]:[shift,'none']
  await strip.animate({transform:frames},{duration:550,easing:'ease-in-out'}).finished
 }
 if(direction>0)strip.append(strip.firstElementChild)
 moving=false
 scheduleReview()
}
pauseButton.onclick=()=>{paused=!paused;scheduleReview()}
strip.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')clearTimeout(timer)})
strip.addEventListener('pointerleave',scheduleReview)
strip.addEventListener('focusin',()=>clearTimeout(timer))
strip.addEventListener('focusout',scheduleReview)
document.addEventListener('visibilitychange',scheduleReview)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;scheduleReview()}).observe(strip)
scheduleReview()
