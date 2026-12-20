const slug=new URLSearchParams(location.search).get('sac')
const current=categories.findIndex(c=>c[3].split('/')[2]===slug)
const category=categories[current]
const stories=[
 [
  "homme",
  "Du trajet à vélo au week-end improvisé, gardez vos affaires à portée de main. Choisissez un sac à dos en cuir pour le bureau ou un modèle en toile pour partir plus léger."
 ],
 [
  "hiver",
  "Découvrez nos sacs à dos pour femme, pensés pour vous suivre du bureau aux escapades du week-end. Glissez-y votre livre, vos clés et vos essentiels, puis partez les mains libres. Du petit modèle en cuir au grand sac de voyage, trouvez celui qui vous ressemble."
 ],
 [
  "11",
  "Un goûter, une gourde et quelques trésors à rapporter à la maison. Découvrez les sacs à dos pour enfant, des premières sorties en famille aux journées de classe."
 ],
 [
  "11",
  "Du rose tendre au bleu ciel, laissez votre enfant choisir le sac qui lui ressemble. Comparez les formats selon les cahiers et les petites affaires à emporter."
 ],
 [
  "11",
  "Pour les matins d’école et les mercredis chez les copains, choisissez ensemble un sac adapté à sa taille et à ce qu’il aime emporter."
 ],
 [
  "11",
  "Un petit compagnon pour les sorties à la crèche. Retrouvez les motifs tout doux et les formats mini de notre sélection bébé."
 ],
 [
  "00",
  "Un billet de train, une tenue de rechange et un livre pour la route. Découvrez les sacs à dos de voyage pour une nuit ailleurs ou une longue escapade."
 ],
 [
  "10",
  "Gardez vos essentiels avec vous pendant le vol. Avant de partir, comparez les dimensions du sac rempli aux limites prévues par votre billet."
 ],
 [
  "10",
  "Pour les pulls et les vêtements qui prennent de la place, explorez les sacs de voyage à compression sous vide. Gardez une poche libre pour les affaires du trajet."
 ],
 [
  "01",
  "Votre ordinateur vous suit du bureau au café. Choisissez un format adapté à votre écran et prévoyez de la place pour le chargeur et vos carnets."
 ],
 [
  "11",
  "Pour la première rentrée, pensez à un sac facile à reconnaître et à ouvrir. Doudou, goûter et vêtements de rechange y trouveront leur place."
 ],
 [
  "11",
  "Des premiers cahiers aux classeurs du collège, chaque rentrée change le contenu du sac. Retrouvez nos modèles pour accompagner les journées d’école."
 ],
 [
  "11",
  "Cahiers grand format, trousse et agenda se partagent la place au fil des cours. Découvrez les sacs de collège pour les journées bien remplies."
 ],
 [
  "11",
  "Place aux premiers livres de lecture et aux cahiers d’écriture. Choisissez un sac pour le CP en tenant compte du format demandé par l’école."
 ],
 [
  "01",
  "Emportez ordinateur, dossiers et déjeuner sans multiplier les sacs. Notre sélection pour le travail réunit des silhouettes sobres et des modèles à fermeture roulée."
 ],
 [
  "02",
  "De la salle de sport aux entraînements en plein air, choisissez un sac pour votre tenue, votre gourde et les accessoires de votre discipline."
 ],
 [
  "12",
  "Pour une balade en forêt ou une journée sur les crêtes, adaptez le volume du sac à votre itinéraire. Prévoyez de la place pour l’eau, le pique-nique et une couche chaude."
 ],
 [
  "12",
  "Sur plusieurs jours de marche, chaque objet compte. Retrouvez les grands formats pour répartir vos vêtements et votre matériel d’étape en étape."
 ],
 [
  "12",
  "Des premières remontées à la dernière descente, gardez une place pour vos gants de rechange, votre masque et une boisson."
 ],
 [
  "20",
  "Entre la piste cyclable et le bureau, emportez votre antivol et vos affaires de la journée. Découvrez les formats qui se portent sur le dos à vélo."
 ],
 [
  "20",
  "Pour les chemins de terre et les sorties en sous-bois, prévoyez de quoi boire et une petite trousse de réparation. Explorez nos modèles pour le VTT."
 ],
 [
  "homme",
  "Du trajet quotidien à la virée du dimanche, choisissez un sac à dos moto qui laisse de la place pour vos gants et vos affaires de route."
 ],
 [
  "02",
  "Quand le rythme s’accélère, l’essentiel tient en peu de place. Découvrez les sacs de course pour emporter de l’eau, une collation et vos clés."
 ],
 [
  "02",
  "À chaque séance, retrouvez votre raquette, vos balles et votre tenue dans le même sac. Découvrez notre sélection pour les courts de tennis."
 ],
 [
  "02",
  "Du vestiaire au terrain, rassemblez maillot, crampons et ballon. Choisissez un modèle pour les entraînements de la semaine et les matchs du week-end."
 ],
 [
  "00",
  "Un déjeuner au parc ou une pause au bord du lac ? Découvrez nos sacs isothermes pour emporter boissons et repas lors de vos sorties."
 ],
 [
  "11",
  "Pour la pause de midi et les goûters en sortie scolaire, choisissez un petit sac isotherme adapté à la boîte repas de votre enfant."
 ],
 [
  "30",
  "Entre les averses en ville et les journées au bord de l’eau, découvrez nos sacs à fermeture roulée. Vérifiez le niveau de protection du modèle selon votre activité."
 ],
 [
  "10",
  "Alternez entre portage et roulage au fil des quais et des escaliers. Notre sélection à roulettes accompagne les voyages avec des affaires volumineuses."
 ],
 [
  "21",
  "Des initiales, un motif ou une touche de couleur donnent au sac un caractère personnel. Parcourez les inspirations de notre collection personnalisable."
 ],
 [
  "11",
  "Une étoile ou un motif familier pour reconnaître son sac au premier coup d’œil. Découvrez nos idées de personnalisation pour les petits."
 ],
 [
  "01",
  "Dans les transports et les lieux fréquentés, l’emplacement des ouvertures compte. Explorez les sacs qui privilégient les poches discrètes."
 ],
 [
  "20",
  "Une ouverture qui s’enroule et une silhouette qui change selon le contenu. Du vélo au bureau, découvrez nos sacs roll top."
 ],
 [
  "31",
  "Un téléphone, quelques cartes et un trousseau de clés. Découvrez les petits formats pour les sorties où vous préférez garder les mains libres."
 ],
 [
  "00",
  "Quand une tenue de rechange et une paire de chaussures s’ajoutent aux essentiels, passez au grand format. Comparez nos sacs pour les départs de plusieurs jours."
 ],
 [
  "21",
  "Du camel lumineux au bordeaux profond, explorez les nuances du cuir. Choisissez entre un rabat à boucles et une silhouette plus épurée."
 ],
 [
  "homme",
  "Brun profond ou camel, nos sacs à dos en cuir pour homme se portent avec une veste de travail comme avec une maille de week-end."
 ],
 [
  "dos0",
  "Des lignes souples, des boucles discrètes et des teintes qui se marient à votre vestiaire. Retrouvez nos sacs à dos en cuir pour femme."
 ],
 [
  "dos0",
  "Pour accompagner un manteau long ou une veste ajustée, découvrez des sacs aux lignes nettes, du petit format bordeaux au cuir ivoire."
 ],
 [
  "21",
  "Rabats à boucles, tons patinés et toile olive rappellent les sacs de voyage d’autrefois. Retrouvez ces détails dans notre sélection vintage."
 ],
 [
  "31",
  "Un imprimé léopard suffit à réveiller une tenue unie. Découvrez les petits formats à associer à un trench beige ou à un manteau noir."
 ],
 [
  "01",
  "Pour traverser la ville à pied ou à vélo, découvrez nos sacs pour homme aux teintes sobres, du gris graphite au bleu marine."
 ],
 [
  "00",
  "Préparez les sorties avec bébé en regroupant couches, change et petits accessoires. Choisissez un sac à langer qui laisse les mains libres pour la poussette."
 ],
 [
  "01",
  "Retrouvez nos sacs pour ordinateur femme, du format compact au modèle de bureau. Comparez les dimensions de votre appareil avec celles de la poche intérieure."
 ],
 [
  "01",
  "Du trajet matinal aux déplacements professionnels, explorez les sacs pour ordinateur homme et choisissez le volume nécessaire à vos accessoires."
 ],
 [
  "01",
  "Les grands écrans demandent une ouverture généreuse. Pour votre ordinateur de 17 pouces, comparez aussi la largeur et la profondeur du châssis."
 ],
 [
  "01",
  "Entre espace de travail et mobilité, découvrez les sacs pour ordinateur de 16 pouces. Pensez à inclure l’épaisseur de votre housse dans vos mesures."
 ],
 [
  "01",
  "Pour un ordinateur de 15 pouces, gardez une place pour la souris et le chargeur. Découvrez les modèles de cette sélection pour vos trajets quotidiens."
 ],
 [
  "01",
  "Emportez votre ordinateur de 14 pouces avec un carnet et quelques accessoires. Explorez les formats compacts pour passer du bureau au train."
 ],
 [
  "22",
  "Pour les déplacements avec votre chat, découvrez les sacs de transport avec fenêtres en maille. Comparez leurs dimensions avec la taille de votre compagnon."
 ],
 [
  "32",
  "Pour les trajets avec votre chien, explorez nos sacs de transport. Tenez compte de son gabarit et de son poids pour choisir le modèle adapté."
 ],
 [
  "12",
  "La toile kaki et les poches extérieures donnent le ton de cette collection d’inspiration militaire. Retrouvez les modèles pour organiser votre équipement de terrain."
 ],
 [
  "01",
  "Pour le bureau et les déplacements professionnels, retrouvez nos sacs à dos homme pensés pour accueillir ordinateur, dossiers et essentiels de journée."
 ],
 [
  "30",
  "Sous la pluie en ville comme en sortie, protégez vos affaires avec nos sacs à dos imperméables aux matières déperlantes et fermetures adaptées."
 ],
 [
  "01",
  "Boîtier, objectifs et accessoires trouvent leur place dans des formats structurés et protecteurs pour vos sorties photo."
 ]
]
const [visual,intro]=stories[current]||['hiver','Du petit sac en cuir au grand sac de randonnée, explorez les formes et les matières de la collection hiver.']
const heading=category?'Sacs à dos · '+(category[2]||category[1]):'La collection de sacs à dos'
document.title=heading+' | Atelier du Sac'
$('h1').textContent=heading
$('.heading p').textContent=intro
if(category)$('.crumb').append(' / '+(category[2]||category[1]))
const shortcuts=[
 [1,0,'Femme','Du mini en cuir au sac de ville.'],
 [0,5,'Homme','Des modèles pour la ville et le bureau.'],
 [6,3,'Voyage','Des formats cabine pour partir léger.'],
 [9,1,'Ordinateur','Emportez votre ordinateur au quotidien.'],
 [16,7,'Randonnée','Pour les balades et les longues marches.'],
 [2,9,'Enfant','Pour l’école et les sorties en famille.'],
 [35,6,'Cuir','Des finitions soignées et des tons naturels.']
]
const track=$('#shortcuts')
track.innerHTML=shortcuts.map(([id,i,label,copy])=>`<a href="${collectionUrl(id)}">${photo(i)}<strong>Sacs à dos ${label}</strong><span>${copy}</span></a>`).join('')
document.querySelectorAll('.browse button').forEach((el,k)=>el.onclick=()=>{
 const step=track.children[1].offsetLeft-track.children[0].offsetLeft
 let left=track.scrollLeft+(k?step:-step)
 if(left< -1)left=track.scrollWidth
 else if(left>track.scrollWidth-track.clientWidth+1)left=0
 track.scrollTo({left,behavior:'smooth'})
})
const models=all.filter(i=>!category||tags[i].includes(current))
const filters=$('#filters')
const groups=[]
function facet(title,options,open=false,empty=""){
 const available=options.filter(([,test])=>models.some(test))
 if(!available.length){
  if(empty)filters.insertAdjacentHTML('beforeend',`<details><summary>${title}</summary><p>${empty}</p></details>`)
  return
 }
 const group=groups.push(available)-1
 const rows=available.map(([label,test,swatch],n)=>`<label><input type="checkbox" data-group="${group}" value="${n}">${swatch?`<span class="filter-chip" style="background:${swatch}"></span>`:''}${label}<small>${models.filter(test).length}</small></label>`).join('')
 filters.insertAdjacentHTML('beforeend',title?`<details ${open?'open':''}><summary>${title}</summary>${rows}</details>`:rows)
}
const shades=names.map(name=>name.split(' — ')[1]
 .replace(/^(Cuir|Roll top|Mini|Ourson|Compression|Isotherme|Toile) /,'')
 .replace(/ \d+″$/,'').replace(/^./,c=>c.toUpperCase()))
const tagged=(label,id)=>[label,i=>tags[i].includes(id)]
facet('Disponibilité',[],false,'Les stocks ne sont pas renseignés pour cette collection.')
facet('Prix',[[0,50],[50,80],[80,100],[100,Infinity]].map(([a,b])=>[b===Infinity?'100 € et plus':a+' € à moins de '+b+' €',i=>prices[i]>=a&&prices[i]<b]))
facet('Couleur',[...new Set(shades)].sort((a,b)=>a.localeCompare(b,'fr')).map(label=>
 [label,i=>shades[i]===label,colors[shades.indexOf(label)]]))
facet('Fonction',[6,7,8,9,10,11,14,15,16,19,21,25,27,28,29,31,32,42,49,50,51,53,54].map(id=>
 tagged(categories[id][2]||categories[id][1],id)),false,'Aucune fonction spécifique renseignée pour cette sélection.')
facet('Capacité / Volume',[tagged('Petit format',33),tagged('Grand format',34)],false,'Capacité non renseignée pour cette sélection.')
facet('Pour ordinateur jusqu’à :',[48,47,46,45].map(id=>tagged(categories[id][2].replace('Ordinateur ',''),id)),false,'Aucune taille d’écran précisée dans cette sélection.')
facet('Collection',[0,1,2,35,39].filter(n=>n!==current).map(n=>tagged(categories[n][1],n)))
facet('Usage et public',[
 ['Petit sac femme',i=>tags[i].includes(33)&&tags[i].includes(1)],
 tagged('Ordinateur femme',43),tagged('Ordinateur homme',44),
 ['Randonnée femme',i=>tags[i].includes(16)&&tags[i].includes(1)],
 ['Randonnée homme',i=>tags[i].includes(16)&&tags[i].includes(0)]
])
function previewBag(i){
 show(names[i],`<a href="${productUrl(i)}">${photo(i)}Voir la fiche produit</a><p>${money(i)}</p><button onclick="addBag(${i})">Ajouter au panier</button>`)
}
const womenSelection=current===0?showcase(1,false):null
const menSelection=current===0?showcase(0,true):null
const drawer=$('#filterDrawer')
const sortField=$('#sort')
const choices=[...filters.querySelectorAll('input')]
let applied={selected:[],order:''}
function selection(){
 return {selected:choices.filter(input=>input.checked),order:sortField.value}
}
function displayModels(preview=false){
 const {selected,order}=preview===true?selection():applied
 const list=models.filter(i=>groups.every((options,g)=>{
  const checked=selected.filter(el=>Number(el.dataset.group)===g)
  return !checked.length||checked.some(el=>options[el.value][1](i))
 }))
 const note=$('#sort-note')
 note.textContent=order==='sales'?'Aucune vente enregistrée. Les modèles restent dans l’ordre de la sélection.':
  ['oldest','newest'].includes(order)?'Tri selon l’ordre d’ajout au catalogue, les dates exactes ne sont pas renseignées.':''
 note.hidden=!note.textContent
 const count=list.length+' produit'+(list.length===1?'':'s')
 if(preview===true){
  $('#previewCount').textContent=count
  $('#applyFilters').textContent='Appliquer · '+list.length
  const active=$('#activeChoices')
  active.replaceChildren()
  for(const input of selected){
   const label=groups[input.dataset.group][input.value][0]
   const remove=document.createElement('button')
   remove.type='button'
   remove.textContent=label
   remove.setAttribute('aria-label','Retirer le filtre '+label)
   remove.onclick=()=>{
    const index=[...active.children].indexOf(remove)
    input.checked=false
    displayModels(true)
    const next=active.children[index]||active.lastElementChild||input.closest('details').querySelector('summary')
    next.focus({preventScroll:true})
   }
   active.append(remove)
  }
  filters.querySelectorAll('details:not(.desktop-sort)').forEach(section=>{
   const summary=section.querySelector('summary')
   const n=section.querySelectorAll('input:checked').length
   summary.querySelector('span')?.remove()
   if(n)summary.insertAdjacentHTML('beforeend',`<span>${n}</span>`)
  })
  return
 }
 const relevance=i=>selected.filter(el=>groups[el.dataset.group][el.value][1](i)).length+
  (category?1/(1+tags[i].indexOf(current)):0)+1/tags[i].length
 const compare={
  relevant:(a,b)=>relevance(b)-relevance(a),
  name:(a,b)=>names[a].localeCompare(names[b],'fr'),
  reverse:(a,b)=>names[b].localeCompare(names[a],'fr'),
  up:(a,b)=>prices[a]-prices[b],
  down:(a,b)=>prices[b]-prices[a],
  oldest:(a,b)=>a-b,
  newest:(a,b)=>b-a
 }
 if(compare[order])list.sort(compare[order])
 $('#total').textContent=count
 $('#models').innerHTML=list.map(i=>tile(i)).join('')||'<p>Aucun sac ne correspond à ces filtres.</p>'
 if(womenSelection && list.length){
  const grid=$('#models')
  const columns=getComputedStyle(grid).gridTemplateColumns.split(' ').length
  const cards=Array.from(grid.children)
  const rowEnd=count=>cards[Math.min(cards.length,Math.ceil(count/columns)*columns)-1]
  const first=rowEnd(8)
  const second=rowEnd(24)
  first.after(womenSelection)
  if(second!==first)second.after(menSelection)
  else womenSelection.after(menSelection)
 }
}
if(womenSelection){
 for(const breakpoint of [760,980]){
  matchMedia('(max-width:'+breakpoint+'px)').addEventListener('change',displayModels)
 }
}
function setChoices(state){
 choices.forEach(input=>input.checked=state.selected.includes(input))
 sortField.value=state.order
 displayModels(true)
}
$('#openFilters').onclick=()=>{
 setChoices(applied)
 drawer.showModal()
}
$('#closeFilters').onclick=()=>drawer.close()
drawer.onclick=event=>{
 if(event.target===drawer && event.clientX>=drawer.getBoundingClientRect().right)drawer.close()
}
const mobileFilters=matchMedia('(max-width:760px)')
const sortBar=$('.sort-bar')
const sortNote=$('#sort-note')
const resetFilters=$('#resetFilters')
const availability=filters.firstElementChild
const priceFilter=availability.nextElementSibling
const desktopHeading=document.createElement('div')
desktopHeading.className='desktop-filters'
desktopHeading.innerHTML='<h2>Filtrer et trier</h2>'
const desktopSort=document.createElement('details')
desktopSort.className='desktop-sort'
desktopSort.open=true
const sortLabels={up:'Prix croissant',down:'Prix décroissant',relevant:'Pertinence',newest:'Nouveautés'}
const mainOrders=['up','down','relevant','newest','']
const options=[...sortField.options]
function radioOption(option){
 return `<label><input type="radio" name="desktopOrder" value="${option.value}">${sortLabels[option.value]||option.textContent}</label>`
}
desktopSort.innerHTML='<summary>Trier par</summary>'+
 mainOrders.map(value=>radioOption(options.find(option=>option.value===value))).join('')+
 '<button type="button" aria-expanded="false" aria-controls="extraOrders">Plus d’options</button>'+
 '<div id="extraOrders" hidden>'+options.filter(option=>!mainOrders.includes(option.value)).map(radioOption).join('')+'</div>'
const moreOrders=desktopSort.querySelector('button')
function expandOrders(open){
 desktopSort.querySelector('#extraOrders').hidden=!open
 moreOrders.setAttribute('aria-expanded',String(open))
 moreOrders.textContent=open?'Moins d’options':'Plus d’options'
}
moreOrders.onclick=()=>expandOrders(moreOrders.getAttribute('aria-expanded')==='false')
desktopSort.onchange=event=>{sortField.value=event.target.value}
function syncSort(){
 expandOrders(!mainOrders.includes(sortField.value))
 desktopSort.querySelectorAll('input').forEach(input=>input.checked=input.value===sortField.value)
}
function applySelection(){
 applied=selection()
 if(!mobileFilters.matches)syncSort()
 displayModels()
}
function placeFilters(){
 if(drawer.open)drawer.close()
 setChoices(applied)
 if(mobileFilters.matches){
  $('.filter-trigger').append($('#total'))
  desktopHeading.remove()
  desktopSort.remove()
  $('.filter-content').append(sortBar,sortNote,$('#activeChoices'),filters)
  $('.filter-actions').prepend(resetFilters)
  resetFilters.textContent='Tout effacer'
  filters.prepend(availability,priceFilter)
  filters.querySelectorAll('details').forEach(section=>section.open=false)
 }else{
  $('.shop-layout').prepend(filters)
  availability.remove()
  desktopHeading.append(resetFilters)
  $('.results').prepend(sortBar,sortNote)
  sortBar.prepend($('#total'))
  filters.append(priceFilter)
  filters.querySelectorAll('details').forEach(section=>section.open=false)
  filters.prepend(desktopHeading,desktopSort)
  syncSort()
 }
 displayModels()
}
mobileFilters.addEventListener('change',placeFilters)
filters.onchange=sortField.onchange=()=>mobileFilters.matches?displayModels(true):applySelection()
resetFilters.onclick=()=>{
 setChoices({selected:[],order:''})
 if(!mobileFilters.matches)applySelection()
}
$('#applyFilters').onclick=()=>{
 applySelection()
 drawer.close()
}
placeFilters()
function historyBags(){
 const recent=$('#recent')
 if(!recent)return
 const items=JSON.parse(localStorage.atelierHistory||'[]').filter(i=>all.includes(i))
 recent.hidden=!items.length
 recent.innerHTML='<button class="erase">Effacer mon historique</button><h2>Derniers articles vus</h2><div>'+items.map(i=>tile(i,true)).join('')+'</div>'
 recent.querySelector('.erase').onclick=()=>{localStorage.removeItem('atelierHistory');recent.hidden=true}
}
historyBags()
window.addEventListener('pageshow',()=>{saved=JSON.parse(localStorage.atelierSaved||'[]');cart=JSON.parse(localStorage.atelierCart||'[]');persist();historyBags();document.querySelectorAll('[data-save]').forEach(el=>el.setAttribute('aria-pressed',String(saved.includes(+el.dataset.save))))})
$('#advice').innerHTML=`<p>Pour choisir votre <strong>sac à dos</strong>, commencez par réunir les objets que vous emportez le plus souvent. Mesurez le plus encombrant et comparez ses dimensions à celles du compartiment principal.</p>
<h2>Comment bien choisir son sac à dos ?</h2>
<p>Pour le bureau, vérifiez que votre <a href="${collectionUrl(9)}">sac à dos pour ordinateur</a> accueille aussi le chargeur et la housse. Une poche extérieure vous évitera de vider le sac pour retrouver vos clés.</p>
<p>Pour un <a href="${collectionUrl(6)}">voyage</a>, comparez les dimensions du sac rempli aux limites de votre compagnie. Pensez aux poches latérales et aux poignées qui dépassent.</p>
<p>Pour une <a href="${collectionUrl(16)}">randonnée</a>, essayez le sac chargé et ajustez les bretelles. La gourde et le coupe-vent doivent rester faciles à attraper pendant la marche.</p>`
$('#advice').insertAdjacentHTML('beforeend',`
 <details><summary>Quelle capacité choisir pour une journée ?</summary><p>Un petit format de 10 litres peut suffire pour un livre, une gourde et quelques effets personnels. Pour emporter un repas, un ordinateur et une veste, comparez les modèles autour de 20 à 30 litres.</p></details>
 <details><summary>Comment vérifier que mon ordinateur rentre dans le sac ?</summary><p>Mesurez sa largeur, sa hauteur et son épaisseur, housse comprise. Comparez ces mesures avec celles de la poche intérieure. La diagonale de l’écran ne tient pas compte du cadre.</p></details>
 <details><summary>Mon sac peut-il voyager en cabine ?</summary><p>Les dimensions admises dépendent de la compagnie et du billet. Vérifiez si votre tarif inclut un bagage sous le siège ou dans le compartiment supérieur.</p></details>
 <details><summary>Comment entretenir mon sac à dos ?</summary><p>Videz les poches et retirez les poussières avec une brosse douce. Suivez les conseils d’entretien de l’étiquette avant d’utiliser un produit sur le cuir ou la toile.</p></details>
 <h2>Collections associées</h2><nav>${shortcuts.filter(([n])=>n!==current).map(([n,i,label])=>`<a href="${collectionUrl(n)}">Sacs à dos ${label}</a>`).join('')}</nav>`)

// Les sélections éditoriales restent indépendantes du tri et des filtres.
function showcase(id,overlay){
 const items=all.filter(i=>tags[i].includes(id)).slice(0,10)
 const title='Sacs à dos '+(categories[id][2]||categories[id][1])
 const copy=stories[id][1]
 const picture=id===0?'hero-homme':id===1?'hero-femme':'hiver'
 const row=document.createElement('section')
 row.className='showcase '+(overlay?'campaign':'edit')
 const imageOnly=overlay&&id===0
 if(imageOnly)row.setAttribute('aria-label',title)
 else row.setAttribute('aria-labelledby','selection-'+id)
 const caption=`<div><h2 id="selection-${id}">${title}</h2><p>${copy}</p></div>`
 const mobileTitle=imageOnly?'Pour le quotidien':title
 const mobileCopy=imageOnly?'Découvrez les modèles Bureau et Rive, puis faites défiler les sacs pour comparer les formats et les coloris.':copy
 const giftBanner=id===0?`<div class="holiday-pair mobile-gifts">
  <div class="gift-homme">
   <a href="${collectionUrl(id)}">Cadeaux pour homme</a>
   <a href="${collectionUrl(33)}">Petits cadeaux</a>
  </div>
 </div>`:''
 if(id===1)row.classList.add('women-showcase')
 const controls=`<div class="steps">
  <button aria-label="Produit précédent">‹</button><button aria-label="Produit suivant">›</button>
 </div>`
 row.innerHTML=`<a class="feature" href="${id===current?'#models':collectionUrl(id)}">
  <img loading="lazy" src="${picture}.jpg" alt="">
  ${overlay&&!imageOnly?caption+'<span>Voir la collection</span>':id===1?'<span class="mobile-collection-link">Voir la collection</span>':''}
 </a>
 <div class="selection">
  ${giftBanner}
  <div class="mobile-copy">
   <small>${id<2?categories[id][1]:'Collection'}</small>
   <h2>${mobileTitle}</h2>
   <p id="description-${id}">${mobileCopy}</p>
   <button hidden aria-controls="description-${id}" aria-expanded="false">Voir plus</button>
  </div>
  ${overlay?'':`<div class="selection-head">${caption}${controls}</div>`}
  <div class="line" tabindex="0">${items.map(i=>tile(i)).join('')}</div>
  ${overlay?controls:''}
 </div>`
 row.querySelector('.feature').setAttribute('aria-label','Voir la collection '+title)
 const line=row.querySelector('.line')
 const description=row.querySelector('.mobile-copy p')
 const more=description.nextElementSibling
 more.onclick=()=>{
  const expanded=description.classList.toggle('expanded')
  more.setAttribute('aria-expanded',String(expanded))
  more.textContent=expanded?'Voir moins':'Voir plus'
 }
 new ResizeObserver(()=>{
  more.hidden=!description.classList.contains('expanded')&&description.scrollHeight<=description.clientHeight+1
 }).observe(description)
 row.querySelectorAll('.steps button').forEach((button,index)=>{
  button.onclick=()=>{
   const step=line.children[1].offsetLeft-line.children[0].offsetLeft
   const end=line.scrollWidth-line.clientWidth
   const left=index?(line.scrollLeft>=end-1?0:line.scrollLeft+step)
                   :(line.scrollLeft<=1?end:line.scrollLeft-step)
   line.scrollTo({left})
  }
 })
 return row
}
const featured=current>=0&&models.length>=3?current:1
if(!menSelection){
 $('.shop-layout').before(showcase(featured,true))
 $('.shop-layout').after(showcase(0,false))
}
