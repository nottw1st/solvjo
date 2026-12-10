const $ = selector => document.querySelector(selector);
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem('solvjo.' + key)) ?? fallback; }
  catch { return fallback; }
};
const save = (key, value) => localStorage.setItem('solvjo.' + key, JSON.stringify(value));
let language = read('language', 'en');
const t = (en, de) => language === 'de' ? de : en;
const money = n => new Intl.NumberFormat(language === 'de' ? 'de-DE' : 'en-DE', {style:'currency', currency:'EUR'}).format(n);
const lookup = id => products.find(p => p.id === id);
let cart = read('cart', []);
cart = Array.isArray(cart) ? cart.filter(row => lookup(row.id)?.sizes.includes(row.size) && Number.isSafeInteger(row.qty) && row.qty > 0) : [];
const total = () => cart.reduce((sum,row) => sum + lookup(row.id).price * row.qty,0);
function updateCart() {
  save('cart', cart);
  $('#count').textContent = cart.reduce((sum,row) => sum + row.qty,0) || '';
}
const link = (route,label) => '<a href="#/' + route + '">' + label + '</a>';
const page = (title,body,narrow=true) => '<section class="wrap '+(narrow?'narrow':'')+'"><h1>'+title+'</h1>'+body+'</section>';
const card = p => '<a class="card" href="#/product/'+p.id+'"><img loading="lazy" src="'+p.photos[0]+'" alt="'+p.title+'"><span>'+p.title+'</span>'+money(p.price)+'</a>';
const information = {
  legal:['Impressum','SØLV·JO ist ein Demo-Shop von Jonas.'],
  privacy:['Datenschutz','Warenkorb, Region und Sprache werden lokal in deinem Browser gespeichert. Eingaben in Demo-Formularen werden beim Absenden verworfen.'],
  terms:['AGB','Alle Artikel und Preise dienen der Demonstration. Ein Testabschluss löst keinen Kaufvertrag aus.'],
  returns:['Widerruf','Im Demo-Shop werden keine kostenpflichtigen Bestellungen ausgelöst.'],
  shipping:['Versand & Lieferung','Kostenloser Versand ab 100 € und lokale Zustellung rund um Herrsching (30 km) sind Teil der Shop-Vorlage. Demo-Bestellungen werden nicht versandt.']
};
function chrome() {
  document.documentElement.lang = language;
  $('#nav').innerHTML = link('','Home')+link('collection',t('Shop the collection','Kollektion'))+link('contact',t('Contact','Kontakt'))+link('about',t('About us','Über uns'));
  $('#region').textContent = 'EUR / '+language.toUpperCase();
  $('#footer-links').innerHTML = link('search',t('Search','Suche'))+Object.entries(information).map(([id,[label]])=>link(id,label)).join('')+link('contact','Kontakt');
  updateCart();
}
function catalog(search) {
  $('#main').innerHTML = page(search?t('Search','Suche'):t('Shop the collection','Kollektion'),(search?'<input class="query" type="search" aria-label="Produktsuche" placeholder="'+t('Search products','Produkte suchen')+'">':'')+'<div class="grid"></div>',false);
  function filter() {
    const query = $('.query')?.value.trim().toLowerCase() || '';
    const matches = products.filter(p=>p.title.toLowerCase().includes(query));
    $('.grid').innerHTML = matches.map(card).join('') || t('No results found.','Keine Produkte gefunden.');
  }
  filter();
  if(search) { $('.query').oninput=filter; $('.query').focus(); }
}
function product(p) {
  const sizes=p.sizes.map((s,i)=>'<label><input type="radio" name="size" value="'+s+'" '+(i===0?'checked':'')+'><span>'+s+'</span></label>').join('');
  $('#main').innerHTML='<section class="wrap product"><div><img id="photo" src="'+p.photos[0]+'" alt="'+p.title+'">'+p.photos.map((src,i)=>'<button class="thumb" data-photo="'+i+'" aria-label="'+(i?'Rückansicht':'Vorderansicht')+'"><img src="'+src+'" alt=""></button>').join('')+'</div><article><h1>'+p.title+'</h1><p>'+money(p.price)+'</p><form id="add"><label>'+t('Size','Größe')+'</label><div class="variants">'+sizes+'</div><button class="solid">'+t('Add to cart','In den Warenkorb')+'</button></form><hr><p class="description"></p></article></section>';
  $('.description').textContent=p.description.trim();
  document.querySelectorAll('.thumb').forEach(button=>button.onclick=()=>$('#photo').src=p.photos[Number(button.dataset.photo)]);
  $('#add').onsubmit=e=>{
    e.preventDefault();
    const size=new FormData(e.target).get('size');
    const row=cart.find(r=>r.id===p.id && r.size===size);
    if(row)row.qty++;else cart.push({id:p.id,size,qty:1});
    updateCart();location.hash='/cart';
  };
}
function basket() {
  if(!cart.length)return page(t('Your cart is empty','Dein Warenkorb ist leer'),link('collection',t('Continue shopping','Weiter einkaufen')));
  const rows=cart.map((row,i)=>{
    const p=lookup(row.id);
    return '<div class="row"><img src="'+p.photos[0]+'" alt=""><div>'+link('product/'+p.id,p.title)+'<br>'+row.size+' · '+money(p.price)+'</div><button data-row="'+i+'" data-step="-1" aria-label="Menge verringern">−</button>'+row.qty+'<button data-row="'+i+'" data-step="1" aria-label="Menge erhöhen">+</button></div>';
  }).join('');
  return page(t('Your cart','Dein Warenkorb'),rows+'<p class="subtotal">'+t('Subtotal','Zwischensumme')+' '+money(total())+'</p><a class="solid" href="#/checkout">'+t('Test checkout','Test-Checkout')+'</a>');
}
function render() {
  chrome();
  $('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');
  const [route,id]=location.hash.replace(/^#\/?/,'').split('/');
  const main=$('#main');
  if(!route) main.innerHTML='<section class="hero"><picture><source media="(max-width:800px)" srcset="assets/mobile.jpg"><img src="assets/hero.jpg" alt="SØLV·JO – Be yourself. Be SØLV·JO."></picture><a href="#/collection">'+t('Shop the Collection','Kollektion entdecken')+' —&gt;</a></section>';
  else if(route==='search'||route==='collection')catalog(route==='search');
  else if(route==='product' && lookup(id))product(lookup(id));
  else if(route==='cart')main.innerHTML=basket();
  else if(route==='checkout')main.innerHTML=cart.length?page('Test-Checkout','<p>'+t('Order total','Bestellsumme')+' <strong>'+money(total())+'</strong></p><p>'+t('Simulation only. No payment or delivery.','Simulation ohne Zahlung oder Lieferung.')+'</p><button class="solid" id="order">'+t('Complete test order','Testbestellung abschließen')+'</button>'):basket();
  else if(route==='complete')main.innerHTML=page(t('Test order complete','Testbestellung abgeschlossen'),'<p>'+t('Your simulated order is complete.','Deine Bestellung wurde simuliert.')+'</p>'+link('collection',t('Continue shopping','Weiter einkaufen')));
  else if(route==='about')main.innerHTML=page(t('About us','Über uns'), `
    <h2>Eine Idee. Ein Traum. Eine eigene Marke.</h2>
    <p>Jonas wollte die Kleidung entwerfen, die er selbst gern trägt. Angefangen hat es mit einer Frage: Wie müsste ein Hoodie sitzen, damit er morgens immer wieder nach genau diesem greift?</p>
    <p>Aus dieser Idee ist SØLV·JO entstanden. Vom ersten Entwurf bis zum fertigen Stück gibt es viele kleine Entscheidungen. Wie weit darf ein Shirt fallen? Welcher Stoff fühlt sich auch nach einem langen Tag noch gut an? Und wo kommt der Schriftzug am besten zur Geltung?</p>
    <h2>Unser Name erzählt unsere Geschichte.</h2>
    <p>SØLV bedeutet Silber. Wir mögen daran, wie schlicht es aussieht und wie es das Licht einfängt. JO steht für Jonas. Die beiden Buchstaben sind seine Unterschrift unter den Entwürfen.</p>
    <p><em>My ideas. My signature.</em></p>
    <p>Wie du die Sachen trägst, ist deine Geschichte. Vielleicht kombinierst du das weite Shirt mit deiner ältesten Jeans oder leihst dir den rosa Hoodie und gibst ihn am liebsten gar nicht mehr zurück. Genau solche Lieblingsstücke möchten wir machen.</p>
    <p>be yourself. be sølv·jo.</p>`);
  else if(route==='contact')main.innerHTML=page(t('Contact','Kontakt'),'<form class="fields" id="contact"><label>Name<input required></label><label>Email<input type="email" required></label><label>'+t('Message','Nachricht')+'<textarea rows="5" required></textarea></label><button class="solid">'+t('Test message','Nachricht testen')+'</button><output></output></form>');
  else if(route==='account')main.innerHTML=page(t('Account','Konto'),'<p>'+t('You are browsing as a demo guest.','Du bist als Demo-Gast unterwegs.')+'</p>'+link('cart',t('View cart','Warenkorb ansehen')));
  else if(Object.hasOwn(information,route))main.innerHTML=page(information[route][0],'<p>'+information[route][1]+'</p>');
  else main.innerHTML=page('404',link('','Home'));
  document.title=(main.querySelector('h1')?.textContent || 'Streetwear')+' | SØLV·JO';
  window.scrollTo(0,0);
}
$('#main').addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(button?.hasAttribute('data-step')){
    const i=Number(button.dataset.row);cart[i].qty+=Number(button.dataset.step);
    if(cart[i].qty===0)cart.splice(i,1);
    render();
  } else if(button?.id==='order' && cart.length){cart=[];updateCart();location.hash='/complete';}
});
$('#main').addEventListener('submit',e=>{
  if(e.target.id!=='contact')return;
  e.preventDefault();e.target.reset();e.target.querySelector('output').textContent=t('Demo complete. Your message was discarded.','Demo abgeschlossen. Deine Nachricht wurde verworfen.');
});
$('#newsletter').onsubmit=e=>{e.preventDefault();e.target.reset();$('#newsletter-status').textContent=t('Test complete. No email was stored.','Test abgeschlossen. Deine E-Mail wurde verworfen.');};
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#region').onclick=()=>{$('#lang').value=language;$('#country').value=read('country','Germany');$('#settings').showModal();};
$('#settings form').onsubmit=()=>{language=$('#lang').value;save('language',language);save('country',$('#country').value);render();};
window.addEventListener('hashchange',render);
render();
