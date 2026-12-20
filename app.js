const products = [
  {id:'powder',name:'Caramin Extracts Alkalised Cocoa Powder',category:'Cocoa',image:'cocoa-powder',extra:'cocoa-powder-detail',tag:'Cocoa collection',sizes:[['100g',192],['500g',null],['1kg',null]],description:'Alkalised cocoa powder with a smooth, rich flavour for baking and beverages. Medium fat 10–12%.'},
  {id:'butter',name:'Cocoa Butter',category:'Cocoa',image:'cocoa-butter',back:'cocoa-butter-back',sizes:[['500g',995]],description:'Unrefined, food-grade cocoa butter for bean-to-bar chocolate and baking.'},
  {id:'beans',name:'Cocoa Beans',category:'Cocoa',image:'cocoa-beans',back:'cocoa-beans-back',sizes:[['Pack size to be confirmed',null]],description:'Cocoa beans from the Caramin collection. Pack size and price will be confirmed.'},
  {id:'pepper',name:'Idukki Black Pepper',category:'Spices',image:'black-pepper',back:'black-pepper-back',sizes:[['100g',291],['500g',577]],description:'Single-origin dry black pepper from the high ranges of Idukki.'},
  {id:'cardamom',name:'Green Cardamom',category:'Spices',image:'cardamom',back:'cardamom-back',sizes:[['1kg',4750]],description:'Handpicked green cardamom pods from Kerala, with a distinctive aroma.'},
  {id:'mace',name:'Mace Flower',category:'Spices',image:'mace',back:'mace-back',sizes:[['500g',1659]],description:'Aromatic mace flower, also known as javitri, for biryani and curries.'},
  {id:'clove',name:'Whole Cloves',category:'Spices',sizes:[['1kg',1250]],description:'Whole dried cloves from Kerala with a strong aroma.'}
];
const slides = [
  {title:'Chocolate<br>&amp; Cocoa.',kicker:'FROM THE WESTERN GHATS',description:'Explore Caramin’s cocoa collection, crafted for rich flavour in every cup and creation.',image:'cocoa-powder',base:'#462920',rgb:'70,41,32',label:'Explore Chocolate & Cocoa',filter:'Cocoa'},
  {title:'Cocoa<br>Beans.',kicker:'THE COCOA COLLECTION',description:'Discover Caramin cocoa beans for your next chocolate creation.',image:'cocoa-beans',base:'#4a271d',rgb:'74,39,29',label:'Shop cocoa',filter:'Cocoa'},
  {title:'Cocoa<br>Butter.',kicker:'THE COCOA COLLECTION',description:'Explore food-grade cocoa butter for chocolate making and baking.',image:'cocoa-butter',base:'#c7baa1',rgb:'199,186,161',label:'Shop cocoa butter',filter:'Cocoa',light:true},
  {title:'Idukki Black<br>Pepper.',kicker:'THE SPICE COLLECTION',description:'Explore aromatic single-origin black pepper from Idukki.',image:'black-pepper',base:'#171714',rgb:'23,23,20',label:'Explore spices',filter:'Spices'},
  {title:'Green<br>Cardamom.',kicker:'THE SPICE COLLECTION',description:'Discover the distinctive aroma of Kerala green cardamom.',image:'cardamom',base:'#163520',rgb:'22,53,32',label:'Explore spices',filter:'Spices'},
  {title:'Mace<br>Flower.',kicker:'THE SPICE COLLECTION',description:'Explore aromatic mace flower from the Caramin spice collection.',image:'mace',base:'#742010',rgb:'116,32,16',label:'Explore spices',filter:'Spices'}
];
const $ = s => document.querySelector(s);
const money = n => n == null ? 'Price coming soon' : '₹' + n.toLocaleString('en-IN');
const photo = name => 'assets/' + name + '.webp';
let filter='Cocoa', slide=0, selected=null, panel=null, lastFocus=null, timer;
let cart=[];
try {
  const saved=JSON.parse(localStorage.getItem('caramin-bag') || '[]');
  if(Array.isArray(saved)) cart=saved.filter(c=>products.some(p=>p.id===c.id && p.sizes.some(s=>s[0]===c.size && s[1]!=null)) && Number.isInteger(c.qty) && c.qty>0 && c.qty<=99);
} catch {}
function saveCart(){try{localStorage.setItem('caramin-bag',JSON.stringify(cart))}catch{} updateCount()}
function updateCount(){$('.bag-count').textContent=cart.reduce((n,c)=>n+c.qty,0)}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('show'),2200)}
const cloveArt='<svg viewBox="0 0 120 110" aria-hidden="true" fill="none"><g transform="rotate(-27 40 55)"><path d="M35 38 Q39 63 36 89 Q40 97 44 89 Q42 61 47 38Z"/><path d="M35 38 Q27 32 30 24 Q35 19 40 23 Q46 17 51 24 Q54 32 47 38Z"/><path d="M35 38 Q41 42 47 38 M40 44 L40 83"/></g><g transform="translate(38 7) rotate(24 40 55)"><path d="M35 38 Q39 63 36 89 Q40 97 44 89 Q42 61 47 38Z"/><path d="M35 38 Q27 32 30 24 Q35 19 40 23 Q46 17 51 24 Q54 32 47 38Z"/><path d="M35 38 Q41 42 47 38 M40 44 L40 83"/></g></svg>';
function art(p){return p.image ? '<img src="'+photo(p.image)+'" alt="'+p.name+' packaging" loading="lazy">' : '<div class="placeholder-art">'+cloveArt+'<span>Cloves</span><small>CARAMIN EXTRACTS</small></div>'}
function render(){
  let list=products.filter(p=>filter==='All'||p.category===filter);
  const sort=$('#sort').value;
  if(sort==='name') list.sort((a,b)=>a.name.localeCompare(b.name));
  if(sort==='low'||sort==='high') list.sort((a,b)=>{
    const x=a.sizes[0][1],y=b.sizes[0][1];
    if(x==null)return y==null?0:1;
    if(y==null)return -1;
    return sort==='low'?x-y:y-x;
  });
  $('#product-grid').innerHTML=list.map(p=>'<article class="product-card"><button class="product-photo" data-product="'+p.id+'" aria-label="View '+p.name+'">'+art(p)+(p.tag?'<span class="product-tag">'+p.tag+'</span>':'')+'</button><div class="product-info"><div class="product-category">'+p.category+'</div><h3>'+p.name+'</h3><span class="price '+(p.sizes[0][1]==null?'pending':'')+'">'+money(p.sizes[0][1])+'</span><div class="card-actions"><button class="card-view" data-product="'+p.id+'">View product</button><button class="card-add" data-add="'+p.id+'" '+(p.sizes[0][1]==null?'disabled':'')+'>Add to bag</button></div></div></article>').join('');
  document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b.dataset.filter===filter);b.setAttribute('aria-pressed',String(b.dataset.filter===filter))});
}
function setFilter(f){
  filter=f;
  $('#collection-title').textContent=f==='Cocoa'?'Chocolate & Cocoa':f==='Spices'?'Spices':'All products';
  $('#collection-description').textContent=f==='Cocoa'?'Explore cocoa essentials for chocolate making, baking and beverages.':f==='Spices'?'Explore aromatic whole spices from Kerala.':'Browse the full Caramin collection.';
  render()
}
function showSlide(i){
  slide=(i+slides.length)%slides.length;
  const s=slides[slide],hero=$('.hero');
  hero.classList.toggle('light-slide',!!s.light);
  hero.style.setProperty('--hero-base',s.base);hero.style.setProperty('--hero-rgb',s.rgb);
  $('#hero-image').src=photo(s.image);$('#hero-image').alt='Caramin '+s.filter.toLowerCase()+' packaging';
  $('#hero-title').innerHTML=s.title;$('#hero-kicker').textContent=s.kicker;$('#hero-description').textContent=s.description;
  $('#hero-shop').innerHTML=s.label+' <span aria-hidden="true">↗</span>';$('#slide-number').textContent='0'+(slide+1);
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    [$('.hero-copy'),$('#hero-image')].forEach(el=>el.animate([{opacity:.25},{opacity:1}],{duration:450,easing:'ease-out'}));
  }
}
function closePanel(){
  $('#overlay').hidden=true;$('#drawer').hidden=true;$('#product-modal').hidden=true;document.body.style.overflow='';panel=null;
  if(lastFocus && lastFocus.isConnected)lastFocus.focus();
}
function openPanel(kind){
  if(!panel)lastFocus=document.activeElement;
  panel=kind;$('#overlay').hidden=false;$('#drawer').hidden=kind==='product';$('#product-modal').hidden=kind!=='product';document.body.style.overflow='hidden';
  const root=kind==='product'?$('#product-modal'):$('#drawer');
  root.querySelector('.close-btn').focus();
}
function detail(id){
  if(panel)closePanel();
  location.hash='product/'+id;
}
function cartPanel(){
  $('#drawer-title').textContent='Shopping bag';
  const total=cart.reduce((n,c)=>n+products.find(p=>p.id===c.id).sizes.find(s=>s[0]===c.size)[1]*c.qty,0);
  $('#drawer-content').innerHTML=cart.length?cart.map((c,i)=>{
    const p=products.find(p=>p.id===c.id),price=p.sizes.find(s=>s[0]===c.size)[1];
    return '<div class="cart-row">'+(p.image?'<img src="'+photo(p.image)+'" alt="">':'')+'<div><strong>'+p.name+'</strong><p>'+c.size+' · '+money(price)+'</p><div class="qty"><button data-qty="'+i+'" data-change="-1" aria-label="Decrease quantity">−</button>'+c.qty+'<button data-qty="'+i+'" data-change="1" aria-label="Increase quantity">+</button></div></div></div>';
  }).join('')+'<div class="cart-total"><span>Subtotal</span><span>'+money(total)+'</span></div><p>Shopping preview only. Payments and order processing are not available yet.</p><button class="gold-btn" id="continue-shop">Continue shopping</button>':'<p>Your bag is empty.</p><button class="gold-btn" id="continue-shop">Explore products</button>';
  openPanel('bag');
}
function searchPanel(){
  $('#drawer-title').textContent='Search products';
  $('#drawer-content').innerHTML='<input class="search-input" id="search-input" type="search" placeholder="Search cocoa, spices…" aria-label="Search products"><div id="search-results"></div>';
  openPanel('search');searchResults('');$('#search-input').focus();
}
function searchResults(q){
  const found=products.filter(p=>(p.name+' '+p.category).toLowerCase().includes(q.trim().toLowerCase()));
  $('#search-results').innerHTML=found.length?found.map(p=>'<button class="search-row" data-product="'+p.id+'">'+(p.image?'<img src="'+photo(p.image)+'" alt="">':'')+'<strong>'+p.name+'</strong></button>').join(''):'<p>No matching products.</p>';
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');if(!b)return;
  if(b.dataset.add){
    const p=products.find(x=>x.id===b.dataset.add),s=p?.sizes[0];
    if(!s||s[1]==null)return;
    const item=cart.find(c=>c.id===p.id&&c.size===s[0]);
    if(item){if(item.qty<99)item.qty++}else cart.push({id:p.id,size:s[0],qty:1});
    saveCart();toast('Added to your bag');return;
  }
  if(b.classList.contains('brand')){setFilter('Cocoa');showSlide(0)}
  if(b.dataset.filter)setFilter(b.dataset.filter);
  if(b.dataset.nav){setFilter(b.dataset.nav);$('#mobile-nav').hidden=true}
  if(b.dataset.product)detail(b.dataset.product);
  if(b.id==='search-open')searchPanel();
  if(b.id==='bag-open')cartPanel();
  if(b.id==='menu-open')$('#mobile-nav').hidden=!$('#mobile-nav').hidden;
  if(b.id==='prev-slide')showSlide(slide-1);
  if(b.id==='next-slide')showSlide(slide+1);
  if(b.id==='hero-shop'){setFilter(slides[slide].filter);$('#shop').scrollIntoView({behavior:'smooth'})}
  if(b.classList.contains('close-btn')||b.id==='continue-shop')closePanel();
  if(b.id==='hero-view')viewImage(slides[slide].image,slides[slide].title.replace(/<br>/g,' ').replace(/&amp;/g,'&'));
  if(b.dataset.zoom==='product' && selected?.image)viewImage(selected.image,selected.name);
  if(b.id==='image-close')$('#image-viewer').close();
  if(b.id==='add-bag' && selected){
    const s=selected.sizes[Number($('#size').value)];if(s[1]==null)return;
    const item=cart.find(c=>c.id===selected.id&&c.size===s[0]);
    if(item){if(item.qty<99)item.qty++}else cart.push({id:selected.id,size:s[0],qty:1});
    saveCart();closePanel();toast('Added to your bag');
  }
  if(b.dataset.qty!==undefined){
    const c=cart[Number(b.dataset.qty)];if(!c)return;
    c.qty=Math.min(99,c.qty+Number(b.dataset.change));cart=cart.filter(x=>x.qty>0);saveCart();cartPanel();
  }
});
document.addEventListener('change',e=>{
  if(e.target.id==='sort')render();
  if(e.target.id==='size'&&selected){
    const price=selected.sizes[Number(e.target.value)][1];$('#detail-price').textContent=money(price);$('#add-bag').disabled=price==null;
  }
});
document.addEventListener('input',e=>{if(e.target.id==='search-input')searchResults(e.target.value)});
$('#overlay').addEventListener('click',closePanel);
document.addEventListener('keydown',e=>{
  if($('#image-viewer').open)return;
  if(!panel)return;
  if(e.key==='Escape')closePanel();
  if(e.key==='Tab'){
    const root=panel==='product'?$('#product-modal'):$('#drawer');
    const nodes=[...root.querySelectorAll('button:not([disabled]),input,select,a[href]')].filter(n=>n.offsetParent!==null);
    if(!nodes.length)return;
    if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes[nodes.length-1].focus()}
    else if(!e.shiftKey&&document.activeElement===nodes[nodes.length-1]){e.preventDefault();nodes[0].focus()}
  }
});
render();updateCount();
function viewImage(image,name){
  $('#full-image').src=photo(image);
  $('#full-image').alt=name+' packaging';
  $('#image-viewer').showModal();
}
$('#image-viewer').addEventListener('click',e=>{if(e.target===$('#image-viewer'))$('#image-viewer').close()});
function viewCurrentSlide(){viewImage(slides[slide].image,slides[slide].title.replace(/<br>/g,' ').replace(/&amp;/g,'&'))}
$('.hero-art').addEventListener('click',viewCurrentSlide);
$('.hero-art').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();viewCurrentSlide()}});
$('#modal-content').addEventListener('click',e=>{if(e.target.id==='detail-photo'&&selected?.image)viewImage(selected.image,selected.name)});
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
let autoSlide=null, focusHero=false, userPaused=false;
function scheduleSlides(){
  clearInterval(autoSlide);
  if(!motionPreference.matches && !focusHero && !userPaused && !document.hidden){
    autoSlide=setInterval(()=>showSlide(slide+1),2500);
  }
}
const heroElement=$('.hero');
heroElement.addEventListener('focusin',()=>{focusHero=true;scheduleSlides()});
heroElement.addEventListener('focusout',e=>{if(!heroElement.contains(e.relatedTarget)){focusHero=false;scheduleSlides()}});
document.addEventListener('visibilitychange',scheduleSlides);
motionPreference.addEventListener('change',scheduleSlides);
document.querySelectorAll('#prev-slide,#next-slide').forEach(b=>b.addEventListener('click',scheduleSlides));
$('#pause-slide').addEventListener('click',()=>{
  userPaused=!userPaused;
  $('#pause-slide').textContent=userPaused?'▶':'Ⅱ';
  $('#pause-slide').setAttribute('aria-pressed',String(userPaused));
  $('#pause-slide').setAttribute('aria-label',userPaused?'Resume automatic slides':'Pause automatic slides');
  scheduleSlides();
});
scheduleSlides();
let galleryImages=[],galleryIndex=0;
function renderProductPage(){
  const match=location.hash.match(/^#product\/([a-z-]+)$/);
  const p=match?products.find(x=>x.id===match[1]):null;
  document.body.classList.toggle('product-view',!!p);
  $('#product-page').hidden=!p;
  if(!p){selected=null;return}
  if(panel)closePanel();
  selected=p;
  galleryImages=[p.image,p.back,p.extra].filter(Boolean);
  galleryIndex=0;
  $('#product-page-content').innerHTML='<div class="product-page-layout"><div class="page-gallery">'+
    (galleryImages.length?'<div class="gallery-stage"><button class="gallery-zoom" id="page-zoom" aria-label="Enlarge product image"><img id="page-image" src="'+photo(galleryImages[0])+'" alt="'+p.name+' packaging"></button></div><div class="page-gallery-nav"><button id="gallery-prev" aria-label="Previous image">←</button><div class="gallery-thumbs">'+galleryImages.map((im,i)=>'<button data-thumb="'+i+'" aria-label="Product image '+(i+1)+'" aria-pressed="'+(i===0)+'"><img src="'+photo(im)+'" alt=""></button>').join('')+'</div><button id="gallery-next" aria-label="Next image">→</button></div>':art(p))+
    '</div><div class="page-purchase"><div class="product-category">'+p.category+'</div><h1>'+p.name+'</h1><p>'+p.description+'</p><div class="page-price price" id="detail-price">'+money(p.sizes[0][1])+'</div><label for="size">Pack size</label><select class="size-select" id="size">'+p.sizes.map((s,i)=>'<option value="'+i+'">'+s[0]+(s[1]==null?' · price pending':'')+'</option>').join('')+'</select><button class="gold-btn" id="add-bag" '+(p.sizes[0][1]==null?'disabled':'')+'>Add to bag ↗</button><p class="purchase-note">Shopping preview · Payments are unavailable.</p></div></div>';
  $('.page-purchase').insertAdjacentHTML('beforeend','<section class="about-product"><h2>About this product</h2><p>'+p.description+'</p><p><strong>Pack sizes</strong> · '+p.sizes.map(s=>s[0]).join(', ')+'</p></section>');
  window.scrollTo(0,0);
}
function showGallery(i){
  if(!galleryImages.length)return;
  galleryIndex=(i+galleryImages.length)%galleryImages.length;
  $('#page-image').src=photo(galleryImages[galleryIndex]);
  $('#page-image').alt=selected.name+' · image '+(galleryIndex+1);
  document.querySelectorAll('[data-thumb]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.thumb)===galleryIndex)));
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.thumb!==undefined)showGallery(Number(b.dataset.thumb));
  if(b.id==='gallery-prev')showGallery(galleryIndex-1);
  if(b.id==='gallery-next')showGallery(galleryIndex+1);
  if(b.id==='page-zoom'&&selected)viewImage(galleryImages[galleryIndex],selected.name);
});
window.addEventListener('hashchange',renderProductPage);
renderProductPage();
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}});
  },{threshold:0.08});
  document.querySelectorAll('.story,.site-footer').forEach(el=>{el.classList.add('reveal-ready');observer.observe(el)});
}
