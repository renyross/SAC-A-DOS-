const query=new URLSearchParams(location.search).get('modele')
const item=names.findIndex(name=>name.split(' — ')[0].toLowerCase()===query)
const id=item<0?0:item
const titleOf=i=>names[i].split(' — ')[0]
const variant=i=>names[i].split(' — ')[1]
const ids=tags[id],title=titleOf(id)
const group=ids.findLast(n=>n>1 && ![33,34,43,44].includes(n))??ids[0]
const groupName=categories[group][2]||categories[group][1]
const score=i=>tags[i].reduce((s,n)=>s+(ids.includes(n)?n<2?1:4:0),0)
const related=all.filter(i=>i!==id).sort((a,b)=>score(b)-score(a)||Math.abs(a-id)-Math.abs(b-id))
const recent=[id,...JSON.parse(localStorage.atelierHistory||'[]').filter(i=>all.includes(i)&&i!==id)].slice(0,12)
localStorage.atelierHistory=JSON.stringify(recent)
document.title=names[id]+' | Atelier du Sac'
const heart=i=>`<button data-save="${i}" aria-label="Favori · ${titleOf(i)}" aria-pressed="${saved.includes(i)}" onclick="favorite(${i})"><svg viewBox="0 0 24 24"><path d="M12 21L3 12C-3 5 6 -1 12 6C18 -1 27 5 21 12Z"/></svg></button>`
const faq=(q,a,anchor='')=>`<details id="${anchor}"><summary>${q}</summary><p>${a}</p></details>`
const purpose=[
 [[49,50],'Pour emmener votre compagnon lors de vos déplacements.','Comparez le gabarit et le poids de votre animal avec les dimensions intérieures et la charge admise avant de choisir son sac.'],
 [[2,5,11],'Un compagnon pour les sorties et les journées d’école.','Pour préparer la journée, commencez par le plus grand cahier ou la boîte du goûter. Vérifiez ensuite que le sac reste adapté à la taille de l’enfant.'],
 [[9,14],'Du premier trajet du matin au dernier rendez-vous.','Pour transporter votre équipement, mesurez votre ordinateur avec sa housse et prévoyez la place nécessaire pour le chargeur.'],
 [[16,17,51],'Une silhouette de plein air pour les départs au petit matin.','Préparez vos affaires selon la durée de la marche. Gardez une couche chaude accessible et placez les objets les plus lourds près du dos.'],
 [[15,21],'Pour les jours où le rythme s’accélère.','Choisissez votre équipement en fonction de votre pratique et vérifiez le maintien du sac une fois chargé.'],
 [[6,25,28],'Pour les départs en week-end et les escales imprévues.','Pour une escapade, préparez une tenue de rechange et gardez vos documents à portée de main. En avion, comparez le format du sac aux conditions de votre billet.'],
 [[42],'Un sac pour les premières sorties avec bébé.','Pour les promenades, regroupez le nécessaire de change et gardez un accès rapide aux petites affaires du quotidien.']
].find(([keys])=>keys.some(n=>ids.includes(n)))||[[],'Une silhouette épurée pour traverser la ville les mains libres.','Pour choisir votre format, rassemblez les objets qui vous suivent tous les jours. Prévoyez un peu de place pour les petits imprévus du trajet.']
const description=`Le modèle ${title} se décline ici en version « ${variant(id)} ». ${purpose[1]}`
function carousel(key,label,items,subtitle=''){
 return `<section id="${key}" class="recommendations" aria-labelledby="${key}-title">
 <div class="line"><h2 id="${key}-title">${label}</h2>
 <div class="arrows"><button aria-label="Produits précédents" aria-controls="${key}-list" onclick="moveRecs(this,-1)">←</button><button aria-label="Produits suivants" aria-controls="${key}-list" onclick="moveRecs(this,1)">→</button></div></div>
 ${subtitle?`<p>${subtitle}</p>`:''}
 <div class="rec-list" id="${key}-list">${items.map(i=>tile(i)).join('')}</div>
${key==='recent'?btn('Effacer mon historique','clearRecent()','erase'):''}</section>`
}
function compareBags(){
 const cards=[id,...related.slice(0,2)].map(i=>`<a href="${productUrl(i)}">${photo(i)}<strong>${names[i]}</strong><p>${money(i)}</p><p>${tags[i].map(n=>categories[n][2]||categories[n][1]).join(' · ')}</p></a>`)
 show('Comparer les modèles','<div class="comparison">'+cards.join('')+'</div>',true)
}
function gallery(initial){
 const box=document.createElement('dialog')
 box.className='viewer'
 box.setAttribute('aria-label','Galerie produit')
 const choices=[id,...related.slice(0,5)]
 const views=['Vue entière','Détail haut','Détail bas','Fond uni']
 box.innerHTML=`
 <div class="canvas"></div>
 <button class="exit" aria-label="Fermer la galerie" autofocus>×</button>
 <button class="back" aria-label="Photo précédente">←</button>
 <button class="forward" aria-label="Photo suivante">→</button>
 <div class="magnify"><button aria-label="Réduire">−</button><button aria-label="Réinitialiser le zoom">100 %</button><button aria-label="Agrandir">+</button></div>
 <div class="choice"><button aria-expanded="false" aria-controls="alternatives"></button>
 <div id="alternatives" hidden>${choices.map(i=>`<button title="${names[i]}" aria-label="${names[i]}">${studio(i)}</button>`).join('')}</div>
 <a></a></div>
 <div class="frames"></div>`
 document.body.append(box)
 const find=s=>box.querySelector(s),stage=find('.canvas'),frames=find('.frames')
 const [minus,reset,plus]=find('.magnify').children
 const options=find('#alternatives'),picker=find('.choice button'),productLink=find('.choice a')
 let model=id,frame=initial,scale=1,x=0,y=0,start,moved=false
 const pointers=new Map()
 const clamp=(n,max)=>Math.max(-max,Math.min(n,max))
 function paint(){
  const photoBox=stage.firstElementChild
  const limit=photoBox.offsetWidth*(scale-1)/2
  x=clamp(x,limit);y=clamp(y,limit)
  photoBox.style.transform=`translate(${x}px,${y}px) scale(${scale})`
  stage.style.cursor=scale===1?'zoom-in':'grab'
  reset.textContent=Math.round(scale*100)+' %'
  minus.disabled=scale<=1
  plus.disabled=scale>=4
 }
 function zoom(value,cx=innerWidth/2,cy=innerHeight/2){
  const next=Math.max(1,Math.min(4,value))
  const ratio=next/scale
  const rect=stage.getBoundingClientRect()
  x=x*ratio+(cx-rect.left-rect.width/2)*(1-ratio)
  y=y*ratio+(cy-rect.top-rect.height/2)*(1-ratio)
  scale=next
  paint()
 }
 function view(n){
  frame=(n+views.length)%views.length
  stage.innerHTML=frame===3?photo(model):studio(model)
  stage.setAttribute('aria-label',names[model]+' · '+views[frame])
  Array.from(frames.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===frame))
  scale=frame===1||frame===2?2:1
  x=0;y=(frame===1?1:frame===2?-1:0)*stage.firstElementChild.offsetWidth*.32
  paint()
 }
 function selectModel(i,n=0){
  model=i
  picker.textContent=names[i]+' ⌄'
  productLink.href=productUrl(i)
  productLink.textContent='Voir la fiche · '+money(i)+' ↗'
  productLink.hidden=i===id
  frames.innerHTML=views.map((v,j)=>`<button class="z${j}" aria-label="${v}">${j===3?photo(i):studio(i)}</button>`).join('')
  Array.from(frames.children).forEach((b,j)=>b.onclick=()=>view(j))
  Array.from(options.children).forEach((b,j)=>b.setAttribute('aria-pressed',choices[j]===i))
  view(n)
 }
 picker.onclick=()=>{
  options.hidden=!options.hidden
  picker.setAttribute('aria-expanded',!options.hidden)
 }
 Array.from(options.children).forEach((b,j)=>b.onclick=()=>selectModel(choices[j]))
 find('.exit').onclick=()=>box.close()
 find('.back').onclick=()=>view(frame-1)
 find('.forward').onclick=()=>view(frame+1)
 minus.onclick=()=>zoom(scale-.5)
 plus.onclick=()=>zoom(scale+.5)
 reset.onclick=()=>zoom(1)
 box.onkeydown=e=>{
  const action={ArrowLeft:find('.back'),ArrowRight:find('.forward'),'+':plus,'=':plus,'-':minus,'0':reset}[e.key]
  if(action){e.preventDefault();action.click()}
 }
 stage.onwheel=e=>{e.preventDefault();zoom(scale*Math.exp(-e.deltaY*.002),e.clientX,e.clientY)}
 function gesture(){
  const [a,b]=pointers.values()
  return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)||1}:a
 }
 stage.onpointerdown=e=>{
  if(e.button!==0)return
  stage.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  start=gesture()
  moved=pointers.size>1
 }
 stage.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  const point=gesture(),dx=point.x-start.x,dy=point.y-start.y
  if(!moved&&Math.hypot(dx,dy)<5)return
  moved=true
  if(point.d)zoom(scale*point.d/start.d,point.x,point.y)
  if(scale>1||point.d){x+=dx;y+=dy;paint();start=point}
 }
 stage.onpointerup=stage.onpointercancel=e=>{
  if(!pointers.delete(e.pointerId))return
  if(pointers.size){start=gesture();moved=true;return}
  if(e.type==='pointercancel')return
  const dx=e.clientX-start.x
  if(!moved)zoom(scale>1?1:2,e.clientX,e.clientY)
  else if(scale===1&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(e.clientY-start.y))view(frame-Math.sign(dx))
 }
 box.onclose=()=>{window.removeEventListener('resize',paint);box.remove()}
 box.showModal()
 selectModel(id,initial)
 window.addEventListener('resize',paint)
}
function reveal(anchor){
 const el=document.getElementById(anchor)
 el.open=true
 el.scrollIntoView({behavior:'smooth'})
}
function clearRecent(){
 localStorage.removeItem('atelierHistory')
 $('#recent').remove()
}
const delivery='La boutique est en démonstration. Les commandes et la livraison ne sont pas encore ouvertes.'
$('.pdp').innerHTML=`
<section class="overview">
 <section class="gallery">
 ${[0,1,2].map(n=>`<button class="zoom z${n}" onclick="gallery(${n})" aria-label="Agrandir la photo ${n+1}">${studio(id)}</button>`).join('')}
 <a href="#similar">Produits similaires</a></section>
 <section class="info">
 <nav><a href="index.html">Accueil</a> / <a href="${collectionUrl(group)}">${groupName}</a> / ${title}</nav>
 <div class="line"><h1>${title}</h1>${heart(id)}</div>
 <h2>Sac à dos · ${variant(id)}</h2><p>${purpose[1]}</p><strong>Atelier du Sac</strong>
 <nav class="tabs"><a href="#description">Description</a><button onclick="reveal('specs')">Caractéristiques</button><a href="#questions">Questions</a><a href="#reviews">Avis</a></nav>
 <strong class="price">${money(id)}</strong>
 <p>Modèle sélectionné · <b>${title}</b></p>
 <div class="swatches">${[id,...related.slice(0,5)].map(i=>`<a href="${productUrl(i)}" title="${names[i]}">${studio(i)}</a>`).join('')}</div>
 <p>Version · <b>${variant(id)}</b></p>
 <button class="shipping" onclick="reveal('delivery')">Informations de livraison</button>
 <div class="purchase"><label>Qté <select id="qty" aria-label="Quantité">${Array.from({length:10},(_,i)=>'<option>'+(i+1)+'</option>').join('')}</select></label>
 <button class="buy" onclick="addBag(${id},Number($('#qty').value))">Ajouter au panier</button></div>
 <button class="outline" onclick="compareBags()">Comparer les modèles</button>
 <section id="questions"><h2>Une question sur ce sac ?</h2>
 ${faq('Quel modèle est présenté ?',description)}
 ${faq('Comment choisir le bon format ?',purpose[2])}
 ${faq('Comment offrir ce sac ?','Préparez un mot personnalisé avec notre '+btn('carte de vœux','card()')+'.')}
 ${faq('Comment contacter la boutique ?',btn('Écrire à Atelier du Sac ↗','contact()'))}</section>
 </section>
</section>
<section class="panel" id="description">
 <section><h2>Description</h2><small>Réf. ADS-${String(id+1).padStart(3,'0')}</small><p>${description}</p><p>${purpose[2]}</p></section>
 <section>${faq('Caractéristiques',names[id]+' · '+ids.map(n=>categories[n][2]||categories[n][1]).join(' · '),'specs')}
 ${faq('Dimensions et capacité','Les mesures et la capacité de ce modèle de démonstration restent à confirmer auprès du fournisseur.')}
 ${faq('Livraison',delivery,'delivery')}</section>
</section>
${carousel('similar','Modèles similaires',related.slice(0,5))}
<section id="reviews" aria-label="Avis de démonstration"></section>
${carousel('moments','#AtelierDuSac',[1,6,4,0,3,7,5,2,9],'Des idées pour votre prochaine sortie.')}
<section><h2>Découvrez aussi</h2><nav class="chips"><a href="collection.html">Tous les sacs</a>${ids.slice(0,4).map(n=>`<a href="${collectionUrl(n)}">${categories[n][2]||categories[n][1]}</a>`).join('')}</nav></section>
${carousel('rec','Vous aimerez aussi',related.slice(5,13))}
<section class="gift"><section><h2>Un sac à offrir ?</h2>${btn('Créer une carte de vœux →','card()','buy')}</section></section>
${carousel('recent','Derniers articles vus',recent)}
`
function moveRecs(button,direction){
 const recList=document.getElementById(button.getAttribute('aria-controls'))
 if(recList.children.length<2)return
 const step=recList.children[1].offsetLeft-recList.children[0].offsetLeft
 const end=recList.scrollWidth-recList.clientWidth
 const next=recList.scrollLeft+direction*step
 const left=next>end+2?0:next< -2?end:next
 recList.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
