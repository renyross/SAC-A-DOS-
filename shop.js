const $=s=>document.querySelector(s), dialog=$('dialog'), body=$('article')
const names=['Marais — Cuir bordeaux','Bureau — Noir','Rive — Roll top beige','Escale — Bleu marine','Fauve — Mini léopard','Héritage — Cuir camel','Opéra — Cuir ivoire','Alpage — Vert forêt','Clémentine — Rose','Azur — Bleu ciel','Métro — Gris graphite','Sommet — Orange','Sprint — Rouge','Route — Noir','Bivouac — Olive','Nuage — Mini blanc']
const tags=[[1,33,35,37,38],[0,1,9,14,41],[0,1,14,32,41],[0,1,6,34],[1,33,40],[0,1,35,36,37,39,41],[1,35,37,38],[0,1,16],[2,3,4,10,33],[2,3,4,11,13],[0,1,14,32,41],[0,1,16,17,34],[0,1,15],[0,1,21],[0,1,16,39],[1,33]]
const prices=[69,99,75,49,59,89,55,95,89,85,69,95,65,55,59,49]
const extraModels=[
 ['Nino — Ourson crème',35,[2,3,4,5,10,33],'#e8d5b9'],
 ['Transit — Anthracite',99,[0,1,6,7,34,54],'#343238'],
 ['Altitude — Compression olive',119,[0,1,6,8,34],'#5e633d'],
 ['Campus — Bordeaux',59,[2,3,4,11,12],'#742839'],
 ['Glacier — Bleu',89,[0,1,15,18],'#31589e'],
 ['Cadence — Jaune',69,[0,1,15,19],'#ded626'],
 ['Sentier — Vert',79,[0,1,15,19,20],'#344b38'],
 ['Élan — Noir',65,[0,1,15,22],'#191919'],
 ['Court — Marine',79,[0,1,15,23],'#223359'],
 ['Stade — Rouge',55,[0,1,15,24],'#be262a'],
 ['Prairie — Isotherme sauge',49,[6,25],'#9da995'],
 ['Goûter — Jaune',29,[2,25,26,33],'#f4c136'],
 ['Rivage — Bleu',85,[0,1,27,32],'#17628d'],
 ['Départ — Marine',119,[6,28,34],'#242d44'],
 ['Flore — Toile sable',65,[1,29],'#cfac83'],
 ['Étoile — Rose',39,[2,3,4,29,30],'#e099b5'],
 ['Passage — Noir',89,[0,1,14,31,41,54],'#161618'],
 ['Cocon — Taupe',79,[0,1,42],'#a9917e'],
 ['Misty — Gris',69,[49],'#89898a'],
 ['Paco — Sable',79,[50],'#c9b396'],
 ['Terrain — Kaki',95,[0,1,51],'#585b38'],
 ['Atlas — Marine 17″',105,[0,1,9,14,34,45],'#222d43'],
 ['Ligne — Gris 16″',95,[0,1,9,14,46],'#abaeb3'],
 ['Quai — Noir 15″',89,[0,1,9,14,47,54],'#161616'],
 ['Muse — Ivoire 14″',85,[0,1,9,14,48],'#efeadf'],
 ['Horizon — Orange',95,[0,1,6,34],'#d66f30'],
 ['Richelieu — Cuir brun',149,[0,1,9,14,35,36,37],'#513129'],
 ['Lilas — Lavande',49,[2,3,4,10,11,13],'#b4a0ce'],
 ['Sully — Marine',95,[0,1,14,41],'#1f314e'],
 ['Pivoine — Rose',35,[2,3,4,5,10],'#e4adbe'],
 ['Dune — Sable',89,[0,1,6,16],'#c6af8a'],
 ['Auteuil — Camel',129,[0,1,35,36,37,38],'#b37140']
]
for(const [name,price,ids] of extraModels){names.push(name);prices.push(price);tags.push(ids)}
for(const ids of tags){
 if(ids.includes(9)){
  if(ids.includes(1))ids.push(43)
  if(ids.includes(0))ids.push(44)
 }
 if(ids.includes(14)&&ids.includes(0))ids.push(52)
 if(ids.includes(27)||ids.includes(32))ids.push(53)
}
tags[1].push(54)
const colors=['#602231','#191919','#d2b796','#24304a','#ae7950','#965125','#eee2cc','#46533c','#efacbf','#8fb6d3','#555','#ed7214','#bd2424','#111','#666746','#fff',...extraModels.map(row=>row[3])]
const all=names.map((_,i)=>i)
let saved=JSON.parse(localStorage.atelierSaved||'[]'), cart=JSON.parse(localStorage.atelierCart||'[]')
function persist(){localStorage.atelierSaved=JSON.stringify(saved);localStorage.atelierCart=JSON.stringify(cart);$('#count').textContent=cart.length||''}
persist()
const btn=(label,action,cl='')=>`<button class="${cl}" onclick="${action}">${label}</button>`
const photo=i=>`<span class="photo" style="--sheet:url(${i<16?(i<8?"dos1":"dos3"):"gamme"+Math.floor((i-16)/8)}.jpg);--x:${i%4*100/3}%;--y:${i%8<4?0:100}%"></span>`
function grid(ids){return ids.length?'<div class="grid">'+ids.map(i=>btn(photo(i)+names[i], 'detail('+i+')','product')).join('')+'</div>':'<p>Aucun modèle disponible pour cette sélection.</p>'+btn('Voir tous les sacs','collection(-1)')}
const sets=[
['La sélection cadeaux','Du cuir bordeaux à la toile sable, découvrez les sacs à dos d’Atelier du Sac pour cet hiver.','Femme','Homme',[0,1,2,3,4,6],[5,10,13,14,1,7]],
['Un mot pour les fêtes','Un petit sac pour les premiers jours d’école, un modèle compact pour les sorties en ville.','Petits formats','Enfant',[4,8,9,15,0,16],[8,9,16,19,27,31]],
['La collection d’hiver','De la première neige sur les sentiers aux promenades en ville, trouvez le sac à dos qui vous accompagne cet hiver.','Plein air','Ville',[7,11,14,12,13],[0,1,2,5,6,10]],
['Le sac Bureau','Des sacs à dos pour les trajets du quotidien et les départs en week-end.','Au quotidien','En voyage',[10,5,6,13,1,2],[3,7,11,14,2]]]
function select(i,n,scroll=true){
 if(i===0){
  const hero=$('main .banner')
  hero.classList.toggle('for-him',n===1)
  hero.querySelectorAll('.caption button').forEach((b,j)=>b.setAttribute('aria-pressed',j===n))
  hero.querySelectorAll('.scene img').forEach((img,j)=>img.setAttribute('aria-hidden',j!==n))
 }
 const s=sets[i],el=$('#list'+i)
 el.innerHTML='<div class="intro"><small class="mobile-label">'+s[2+n]+'</small><h2 class="'+(i===2?'':'mobile-label')+'">'+(i===2?'Collections de sacs à dos':s[0])+'</h2><p>'+s[1]+'</p>'+[0,1].map(j=>btn(s[2+j],'select('+i+','+j+',false)',j===n?'active':'')).join('')+'</div>'+grid(s[4+n])
 const rail=document.createElement('div')
 rail.className='rail'
 rail.append(el.querySelector('.grid'))
 rail.insertAdjacentHTML('beforeend','<button class="next" aria-label="Sac suivant" onclick="rotate('+i+',1)">›</button>')
 el.append(rail)
 if(scroll)el.scrollIntoView({behavior:'smooth'})
}
function motion(b){
 const scene=b.parentElement.firstChild,paused=scene.style.animationPlayState==='paused'
 scene.style.animationPlayState=paused?'running':'paused'
 b.textContent=paused?'Ⅱ':'▶';b.ariaLabel=paused?'Pause':'Lecture'
}
if(!document.body.classList.contains('catalog'))sets.forEach((s,i)=>{
 if(i===1){
  const panels=['femme','homme'].map((who,k)=>`
   <div><a href="${collectionUrl(1-k)}">Cadeaux pour ${who}</a>
   <a href="${collectionUrl(33)}">Petits cadeaux</a></div>`).join('')
  $('main').insertAdjacentHTML('beforeend',`<section class="holiday-pair" id="cadeaux" aria-label="Cadeaux de fêtes">${panels}</section><section id="list1"></section>`)
  select(1,0,false)
  return
 }
 const crop=['','--height:304%;--top:0%','--height:304%;--top:-102%','--height:304%;--top:-204%'][i]
 const h=i?'h2':'h1'
 const actions=[btn('Pour elle','select(0,0,false)')+btn('Pour lui','select(0,1,false)'),null,btn('Découvrir','select(2,0)'),btn('Découvrir','detail(1)')]
 $('main').insertAdjacentHTML('beforeend',`<section class="banner"><div class="scene ${i?'crop':''}" style="${crop}"><img src="${i?'dos2.jpg':'hero-femme.jpg'}" alt="" loading="${'eager'}"></div><div class="caption"><${h}>${s[0]}</${h}>${i?'':`<p>${s[1]}</p>`}${actions[i]}</div><button class="motion" aria-label="Pause" onclick="motion(this)">Ⅱ</button></section><section id="list${i}"></section>`)
 if(i===0){
  const scene=$('main .scene')
  scene.insertAdjacentHTML('afterend',`<h1 class="hero-collections">
   <a href="${collectionUrl(1)}">Sac à dos femme</a>
   <a href="${collectionUrl(0)}">Sac à dos homme</a>
  </h1>`)
  scene.firstElementChild.alt='Femme portant un sac à dos en cuir camel'
  scene.insertAdjacentHTML('beforeend','<img class="male" src="hero-homme.jpg" alt="Homme portant un sac à dos en cuir marron">')
 }
 select(i,0,false)
})
function show(title,html,wide=false){
 dialog.querySelector('header')?.remove()
 dialog.classList.toggle('wide',wide);body.innerHTML='<h2>'+title+'</h2>'+html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
dialog.onclick=e=>{if(e.target===dialog&&(dialog.querySelector('.dropdown')||e.clientX<dialog.getBoundingClientRect().left))dialog.close()}
function link(i,label){
 const c=categories[i]
 return `<a href="${collectionUrl(i)}">${label||c[5]}</a>`
}
const families=menuTree.map(([name])=>name)
$('.families').innerHTML=families.map((name,i)=>btn(name,'menu('+i+')')).join('')
const narrowMenu=matchMedia('(max-width:700px)')
function bindMenuHover(header){
 header.querySelectorAll('.families button').forEach((button,index)=>{
  let openTimer
  button.addEventListener('pointerenter',event=>{
   if(event.pointerType!=='mouse'||narrowMenu.matches)return
   openTimer=setTimeout(()=>{
    if(!button.matches(':hover')||narrowMenu.matches)return
    if(!dialog.open||dialog.contains(button)&&!button.classList.contains('active'))menu(index)
   },100)
  })
  button.addEventListener('pointerleave',()=>clearTimeout(openTimer))
 })
}
bindMenuHover($('body > header'))
let closeMenuTimer
dialog.addEventListener('pointerover',event=>{
 clearTimeout(closeMenuTimer)
 if(event.pointerType!=='mouse'||narrowMenu.matches||event.target!==dialog)return
 const dropdown=dialog.querySelector('.dropdown')
 if(dropdown)closeMenuTimer=setTimeout(()=>{
  if(dialog.open&&dropdown.isConnected&&dialog.matches(':hover')&&!narrowMenu.matches)dialog.close()
 },180)
})
dialog.addEventListener('close',()=>clearTimeout(closeMenuTimer))
const highlights=[
 [['Sélection homme',0,'homme.jpg'],['Cuir homme',36,'hero-homme.jpg']],
 [['Sélection femme',1,'dos0.jpg'],['Ordinateur femme',43,'une0.jpg',1]],
 [['Sacs de voyage',6,'une0.jpg',0],['Bagage cabine',7,'une1.jpg',0]],
 [['Sacs d’école',11,'une1.jpg',1],['Collège',12,'dos2.jpg',2]],
 [['Sport',15,'une0.jpg',2],['Randonnée',16,'une1.jpg',2]],
 [['Cuir',35,'une2.jpg',1],['Imperméable',53,'une3.jpg',0]]
]
function updateHighlights(index){
 const cards=dialog.querySelector('.features')
 if(cards.dataset.family===String(index))return
 cards.dataset.family=index
 cards.innerHTML='<h3>À la une</h3>'+highlightCards(index)
}
function highlightCards(index,mobile=false){
 return highlights[index].map(([title,target,src,row])=>{
  const style=row===undefined?'':`--slice:${row*50}%;--scale:320%`
  if(mobile)return `<a class="feature" href="${collectionUrl(target)}">
   <span class="feature-photo"><img loading="lazy" src="${src}" alt="" style="${style}"></span>
   ${title}<span class="card-arrow" aria-hidden="true">→</span></a>`
  const content=`<span class="feature-photo"><img src="${src}" alt="" style="${style}"></span>${title}<span aria-hidden="true">↗</span>`
  return `<button class="feature" onclick="collection(${target})">${content}</button>`
 }).join('')
}
function chooseFamily(index,clicked=false){
 const panel=dialog.querySelector('.sublinks')
 const rows=[...dialog.querySelectorAll('.sections button')]
 if(!panel)return
 panel.dataset.index=String(index)
 panel.hidden=false
 updateHighlights(index)
 const cards=dialog.querySelector('.features')
 if(cards)cards.scrollLeft=0
 panel.setAttribute('aria-label',families[index])
 panel.innerHTML='<h3>'+families[index]+'</h3>'+familyLinks(families[index])
 rows.forEach((button,i)=>button.setAttribute('aria-expanded',String(i===index)))
 if(narrowMenu.matches)dialog.querySelectorAll('.mobile-families > details')[index].open=true
 dialog.querySelectorAll('.families button').forEach((button,i)=>button.classList.toggle('active',i===index))
}
narrowMenu.addEventListener('change',()=>{
 const panel=dialog.querySelector('.sublinks')
 if(dialog.open && panel)chooseFamily(Number(panel.dataset.index))
})
function menu(index=0){
 if(dialog.open && dialog.querySelector('.dropdown')){
  chooseFamily(index)
  dialog.scrollTop=0
  return
 }
 const rows=families.map((name,i)=>`<button aria-controls="subcategories" onclick="chooseFamily(${i},true)" onmouseenter="if(!narrowMenu.matches && matchMedia('(hover:hover)').matches)chooseFamily(${i})" onkeydown="if(event.key==='ArrowRight'){chooseFamily(${i});document.querySelector('.sublinks a').focus()}"><span>${name}</span></button>`).join('')
 const accordion=menuTree.map(([name,groups],i)=>`
  <details name="bag-family">
   <summary>${name}</summary>
   <div class="family-panel">
    <div class="family-cards">${highlightCards(i,true)}</div>
    ${groups.map(([title,items])=>`<details>
     <summary>${title}</summary>
     ${items.map(([id,label])=>link(id,label)).join('')}
    </details>`).join('')}
   </div>
  </details>`).join('')
 show('Sacs à dos',`<section class="dropdown">
  <button type="button" class="mobile-search" onclick="searchBags()"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16L21 21"/></svg><span>Que cherches-tu aujourd’hui ?</span></button>
  <nav class="mobile-families" aria-label="Collections">${accordion}</nav>
  <section class="left-menu">
   <h3>Nos collections</h3>
   <div class="sections">${rows}</div>
   <button class="all-bags" onclick="collection(-1)">Tous les sacs à dos <span>→</span></button>
  </section>
  <nav class="sublinks" id="subcategories"></nav>
  <section class="features"></section>
 </section>`,true)
 const bar=$('header').cloneNode(true)
 bar.querySelector('#count').removeAttribute('id')
 const toggle=document.createElement('button')
 toggle.className='close-nav'
 bar.querySelector('.tools').append(toggle)
 toggle.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 4L20 20M4 20L20 4"/></svg><span>Fermer</span>'
 toggle.setAttribute('aria-label','Fermer le menu')
 toggle.onclick=()=>dialog.close()
 dialog.prepend(bar)
 bindMenuHover(bar)
 chooseFamily(index)
 bar.querySelector('.families').scrollLeft=$('body > header .families').scrollLeft
 toggle.focus({preventScroll:true})
}
function collectionUrl(i){
 return 'collection.html'+(categories[i]?'?sac='+categories[i][3].split('/')[2]:'')
}
function collection(i){location.href=collectionUrl(i)}
const legacy=categories.findIndex(c=>'#'+c[3]===location.hash)
if(legacy>=0)location.replace(collectionUrl(legacy))
function productUrl(i){return 'produit.html?modele='+encodeURIComponent(names[i].split(' — ')[0].toLowerCase())}
function detail(i){location.href=productUrl(i)}
function favorite(i){
 saved=saved.includes(i)?saved.filter(j=>j!==i):saved.concat(i)
 persist()
 document.querySelectorAll('[data-save="'+i+'"]').forEach(el=>el.setAttribute('aria-pressed',String(saved.includes(i))))
}
const money=i=>prices[i].toLocaleString('fr-FR',{style:'currency',currency:'EUR'})
const studio=i=>`<span class="shot" role="img" aria-label="${names[i]}" style="background-image:url(studio${Math.floor(i/8)}.jpg);background-position:${i%4*100/3}% ${i%8<4?0:100}%"></span>`
function addBag(i,quantity=1){
 cart.push(...Array(quantity).fill(i))
 persist()
 const affinity=j=>tags[j].reduce((sum,t)=>sum+(tags[i].includes(t)?t<2?1:4:0),0)
 const suggestions=all.filter(j=>!cart.includes(j)).sort((a,b)=>affinity(b)-affinity(a)).slice(0,4)
 const rows=suggestions.map(j=>{
  const [name,version]=names[j].split(' — ')
  return `<section class="extra-bag">
   <a href="${productUrl(j)}">${studio(j)}<span><strong>${name}</strong>${version}<strong>${money(j)}</strong></span></a>
   <button onclick="addBag(${j})" aria-label="Ajouter ${name} au panier"><svg viewBox="0 0 24 24"><path d="M12 20H3L5 7H19L20 13M9 10V6a3 3 0 0 1 6 0v4M18 14v8M14 18h8"/></svg></button>
  </section>`
 }).join('')
 show('Ajout au panier',`<section class="added-scroll">
  <h3 role="status"><svg viewBox="0 0 24 24"><path d="M4 13l6 6L20 5"/></svg>Votre article a été ajouté au panier</h3>
  <a class="added-item" href="${productUrl(i)}">${studio(i)}<span><strong>Atelier du Sac</strong>${names[i]}<strong>${money(i)}</strong>Quantité · ${quantity}</span></a>
  ${rows?'<h3>Pour compléter votre sélection</h3>'+rows:''}
 </section>
 <div class="added-actions">
  <button onclick="dialog.close()">Continuer mes achats</button>
  <button onclick="basket()">Voir mon panier (${cart.length})</button>
 </div>`)
}
function favorites(){show('Mes favoris',saved.length?grid(saved):'Aucun favori pour le moment.')}
function basket(){show('Mon panier',cart.length?cart.map((i,j)=>'<p>'+names[i]+' · '+prices[i]+' € '+btn('Retirer','cart.splice('+j+',1);persist();basket()')+'</p>').join('')+'<h3>Total '+cart.reduce((a,i)=>a+prices[i],0)+' €</h3><p>Boutique en démonstration. Les commandes sont désactivées.</p>':'Votre panier est vide.')}
function searchBags(){show('Rechercher','<input type="search" placeholder="Nom, couleur, matière…" oninput="filterBags(this.value)"><div id="results">'+grid(all)+'</div>');$('input').focus()}
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function filterBags(q){$('#results').innerHTML=grid(all.filter(i=>clean('sac à dos '+names[i]+' '+tags[i].map(j=>categories[j].slice(1,3).join(' ')+' '+categories[j][5]).join(' ')).includes(clean(q.trim()))))}
function contact(){show('Nous contacter','<a href="mailto:contact@atelierdusac.fr">contact@atelierdusac.fr ↗</a>')}
function card(){show('Votre carte de vœux','<textarea rows="6" maxlength="350" aria-label="Message">Joyeuses fêtes !</textarea>'+btn('Télécharger ma carte','downloadCard()','primary'))}
function downloadCard(){
 const c=document.createElement('canvas'),x=c.getContext('2d');c.width=1200;c.height=1000
 x.fillStyle='#e2e8ef';x.fillRect(0,0,1200,1000);x.fillStyle='#17263b';x.textAlign='center';x.font='bold 44px Arial, sans-serif';x.fillText('ATELIER DU SAC',600,140);x.font='bold 38px Arial, sans-serif'
 const lines=$('textarea').value.split('\n').flatMap(l=>l.match(/.{1,44}(?:\s|$)|.{1,44}/gu)||[''])
 lines.forEach((l,i)=>x.fillText(l,600,250+i* Math.min(60,700/lines.length),1050))
 const a=document.createElement('a');a.href=c.toDataURL();a.download='voeux.png';a.click()
}
function guide(){show('Quel sac à dos choisir ?', '<p>Pour voyager en cabine, comparez les dimensions du sac rempli aux limites de votre compagnie, poches et poignées comprises.</p>'+link(6)+'<p>Pour le travail, mesurez la largeur et la hauteur de votre ordinateur, puis vérifiez les dimensions intérieures du compartiment.</p>'+link(9)+'<p>Pour une randonnée, essayez le sac chargé. Ajustez les bretelles et vérifiez que le dos du sac reste près du corps quand vous marchez.</p>'+link(16))}

function personalSpace(){
 show('Mon espace','<p>Retrouvez votre sélection sur cet appareil.</p>'+btn('Mes favoris ('+saved.length+')','favorites()','primary')+btn('Mon panier ('+cart.length+')','basket()','primary')+btn('Nous contacter','contact()'))
}

function footerInfo(key){
 const sections={
  privacy:['Données personnelles','Vos favoris, votre panier et votre historique de consultation sont conservés dans ce navigateur. Ils ne sont pas envoyés à un serveur par cette démonstration.'],
  storage:['Cookies et stockage','Cette version utilise le stockage local du navigateur pour mémoriser vos sélections. Elle ne dépose pas de cookies publicitaires.'],
  credits:['Crédits et mentions légales','Atelier du Sac est une boutique de démonstration. Les visuels du catalogue ont été générés par IA. Les coordonnées de l’éditeur et de l’hébergeur restent à préciser avant publication.'],
  sales:['Conditions de vente','La boutique ne prend pas encore de commandes. Les prix sont indicatifs. Les paiements, la livraison et les retours ne sont pas activés.'],
  access:['Accessibilité','Utilisez la touche Tab pour parcourir les liens et les boutons, Entrée pour les activer et Échap pour fermer les fenêtres. Le carrousel des avis comporte une commande de pause.'],
  products:['Informations produits','Les images et les caractéristiques sont des exemples. Les dimensions, les matières et les limites de charge restent à confirmer par les fournisseurs.'],
  settings:['Paramètres de confidentialité','Vous pouvez effacer votre historique de consultation sans modifier vos favoris ni votre panier.']
 }
 const [heading,text]=sections[key]
 const action=key==='settings'?btn('Effacer mon historique','forgetViewed()','primary'):['privacy','storage'].includes(key)?btn('Paramètres de confidentialité',"footerInfo('settings')",'primary'):''
 show(heading,'<p>'+text+'</p>'+action)
}
function forgetViewed(){
 localStorage.removeItem('atelierHistory')
 $('#recent')?.remove()
 show('Historique effacé','<p>Vos favoris et votre panier sont conservés.</p>')
}
async function copyPage(button){
 try{
  await navigator.clipboard.writeText(location.href)
  button.textContent='Lien copié ✓'
  setTimeout(()=>button.textContent='Copier le lien',2200)
 }catch{
  show('Copier le lien','<input readonly aria-label="Adresse de la page">')
  const field=body.querySelector('input')
  field.value=location.href
  field.select()
 }
}
function emailPage(){
 location.href='mailto:?subject='+encodeURIComponent(document.title)+'&body='+encodeURIComponent(location.href)
}

function tile(i,history=false){
 const [name,tone]=names[i].split(' — ')
 return `<div class="bag-card">
 <a href="${productUrl(i)}">${photo(i)}<div class="bag-info"><i style="background:${colors[i]}"></i><strong>${name}</strong><span>${tone||''}</span><b>${money(i)}</b></div></a>
 <button data-save="${i}" aria-label="Favori · ${name}" aria-pressed="${saved.includes(i)}" onclick="favorite(${i})"><svg viewBox="0 0 24 24"><path d="M12 21L3 12C-3 5 6 -1 12 6C18 -1 27 5 21 12Z"/></svg></button>
 ${history?`<button class="quick" aria-label="Aperçu de ${name}" onclick="previewBag(${i})"><svg viewBox="0 0 24 24"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button><button class="buy" onclick="addBag(${i})">Ajouter au panier</button>`:''}</div>`
}
