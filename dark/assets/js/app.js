/* Select redesign — shared shell and page logic.
   Data: window.SELECT_DATA (data/products.js). Static translations: window.SELECT_I18N (i18n/i18n.js).
   Everything that would talk to OpenCart (cart, checkout, forms) is demo-only and stays in this browser. */
{
const D = window.SELECT_DATA || {products:[],brands:[],notesEn:{}};
const I = window.SELECT_I18N || {en:{}};
const IMG = 'https://selectplus.com.ua/image/';
const LOGO = 'assets/media/logo.svg?v=50';
const BAN = {
  mes: IMG + 'cache/webp/catalog/banner/mes-bisous-dark-v3-20261102-1869x842.webp',
  fs: IMG + 'catalog/banner/1580x700px%20Filippo%20Sorcinelli-2.webp.desktop.webp',
  men: IMG + 'catalog/banner/1580x700px%20%D0%BC%D1%83%D0%B6%D1%81%D0%BA%D0%BE%D0%B8%CC%86.webp',
  women: IMG + 'catalog/banner/1580x700px%20%D0%B6%D0%B5%D0%BD%D1%81%D0%BA%D0%B8%D0%B8%CC%86.webp',
  studio: IMG + 'about-1-1-1-1.png',
  online: IMG + 'select-studio-online-nov.webp',
  team: IMG + 'catalog/team-select-20261123.webp',
  logo: 'assets/media/logo.svg?v=50'
};
const PHONE = '+38 (073) 833-82-27', PHONE_T = '+380738338227', VIBER = '+380936353020';
const MAP = 'https://maps.app.goo.gl/x69FXbSpBpzNzCs48';
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d }catch(e){ return d } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)) }catch(e){} }
};
let lang = store.get('sel-lang', 'uk');
const en = () => lang === 'en';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => Math.round(n).toLocaleString('uk-UA').replace(/ /g, ' ') + ' ₴';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page;

/* dynamic strings */
const T = {
  uk:{catalog:'Парфумерія',brands:'Бренди',women:'Для неї',men:'Для нього',studio:'Студія',certs:'Сертифікати',faq:'Питання',
      search:'Пошук',cart:'Кошик',wish:'Обране',menu:'Меню',close:'Закрити',from:'від',decant:'розпив',bottle:'флакон',soon:'очікується',
      add:'Додати до кошика',added:'Додано до кошика',empty:'Кошик порожній',total:'Разом',checkout:'Оформити замовлення',
      cartNote:'Демо: замовлення не надсилається. Ціни станом на {d}.',remove:'Прибрати',searchPh:'Назва аромату, бренд або нота',
      noRes:'Нічого не знайдено. Спробуйте інший бренд або ноту.',ml:'мл',items:'ароматів',showMore:'Показати ще',
      unisex:'Унісекс',womenG:'Жіночий',menG:'Чоловічий',wishOn:'Додано в обране',wishOff:'Прибрано з обраного',
      topbar:'Кешбек 5% бонусами для зареєстрованих покупців',topbarLink:'Детальніше',
      bestseller:'Бестселер',pick:'Обрати об’єм',perMl:'за 1 мл',boxFull:'У наборі вже 5 ароматів',boxAdded:'Набір додано до кошика',boxLeft:'Оберіть ще {n}',boxReady:'Набір готовий',inBox:'У наборі',toBox:'У набір',giftHint:'Оберіть відповіді, і тут з’являться три аромати.',giftNone:'Під ці відповіді немає точного збігу. Спробуйте інший бюджет або настрій.',edK:'Набір відкриттів',edH:'5 ароматів по 3 мл',edP:'Знайдіть свій аромат, перш ніж обрати флакон.',edA:'Зібрати набір',hit:'Хіт',recommended:'Рекомендуємо',fullBottle:'Повний флакон',decants:'Розпив із флакона',
      checkoutDemo:'Це концепт сайту: оформлення буде підключене до OpenCart.',sentDemo:'Дякуємо! Це демо, тож нічого не надіслано.',
      results:'{n} ароматів',sortPop:'За популярністю',sortAsc:'Від дешевших',sortDesc:'Від дорожчих',sortAz:'За назвою',
      perMl:'{p} за мл',inStock:'В наявності',one:'Купити в 1 клік',hint:'Натякнути на подарунок',hintDone:'Посилання на аромат скопійовано. Надішліть його близькій людині.',
      phone:'Телефон',send:'Надіслати',oneDone:'Дякуємо! Менеджер передзвонить. Це демо: нічого не надіслано.',
      foot1:'Студія нішевої парфумерії в серці Києва з 2014 року. Лише оригінальна парфумерія від офіційних постачальників.',
      buyers:'Покупцям',shop:'Каталог',visit:'Студія',delivery:'Доставка та оплата',loyalty:'Програма лояльності',original:'Купуйте оригінал',
      returns:'Політика повернення',privacy:'Політика конфіденційності',terms:'Умови використання',address:'вул. Велика Васильківська, 43, Київ',
      hours:'Щодня 11:00–19:00, без вихідних',subscribe:'Новинки та закриті пропозиції',email:'Ваш email',demo:'Концепт редизайну для Select. Ціни станом на {d}.',
      extr:'Екстракти',edp:'Парфумована вода',parf:'Парфуми',edt:'Туалетна вода',boutique:'Бутікова парфумерія',ultra:'Ультранішева',
      novelties:'Новинки',sets:'Подарункові набори',minis:'Фірмові мініатюри',home:'Колекція для дому',sale:'Акції та подарунки',
      forWhom:'Для кого',conc:'Концентрація',coll:'Добірки',allCat:'Увесь каталог',featBrand:'Аромат як сповідь, народжена в тиші',
      descUa:''},
  en:{catalog:'Perfumery',brands:'Brands',women:'For her',men:'For him',studio:'Studio',certs:'Gift cards',faq:'FAQ',
      search:'Search',cart:'Bag',wish:'Wishlist',menu:'Menu',close:'Close',from:'from',decant:'decant',bottle:'bottle',soon:'coming soon',
      add:'Add to bag',added:'Added to bag',empty:'Your bag is empty',total:'Total',checkout:'Checkout',
      cartNote:'Demo: no order is sent. Prices as of {d}.',remove:'Remove',searchPh:'Scent, brand or note',
      noRes:'Nothing found. Try another brand or note.',ml:'ml',items:'scents',showMore:'Show more',
      unisex:'Unisex',womenG:'Women',menG:'Men',wishOn:'Added to wishlist',wishOff:'Removed from wishlist',
      topbar:'5% cashback in bonuses for registered customers',topbarLink:'Learn more',
      bestseller:'Bestseller',pick:'Select size',perMl:'per 1 ml',boxFull:'Your set already has 5 scents',boxAdded:'Set added to the bag',boxLeft:'Choose {n} more',boxReady:'Your set is ready',inBox:'In the set',toBox:'Add to set',giftHint:'Pick your answers and three scents will appear here.',giftNone:'No exact match for these answers. Try another budget or mood.',edK:'Discovery set',edH:'5 scents, 3 ml each',edP:'Find your scent before you choose the bottle.',edA:'Build your set',hit:'Hit',recommended:'Recommended',fullBottle:'Full bottle',decants:'Decants from the bottle',
      checkoutDemo:'This is a design concept: checkout will be connected to OpenCart.',sentDemo:'Thank you! This is a demo, so nothing was sent.',
      results:'{n} scents',sortPop:'Most popular',sortAsc:'Price: low to high',sortDesc:'Price: high to low',sortAz:'By name',
      perMl:'{p} per ml',inStock:'In stock',one:'Buy in 1 click',hint:'Drop a gift hint',hintDone:'Link copied. Send it to someone close.',
      phone:'Phone',send:'Send',oneDone:'Thank you! A manager will call you back. Demo: nothing was sent.',
      foot1:'A niche perfumery studio in the heart of Kyiv since 2014. Only original fragrances from official suppliers.',
      buyers:'Customer care',shop:'Shop',visit:'Studio',delivery:'Delivery & payment',loyalty:'Loyalty programme',original:'Buy original',
      returns:'Returns policy',privacy:'Privacy policy',terms:'Terms of use',address:'43 Velyka Vasylkivska St, Kyiv',
      hours:'Daily 11:00–19:00, no days off',subscribe:'New arrivals and private offers',email:'Your email',demo:'Redesign concept for Select. Prices as of {d}.',
      extr:'Extraits',edp:'Eau de Parfum',parf:'Parfum',edt:'Eau de Toilette',boutique:'Boutique perfumery',ultra:'Ultra-niche',
      novelties:'New arrivals',sets:'Gift sets',minis:'Brand miniatures',home:'Home collection',sale:'Offers & gifts',
      forWhom:'For whom',conc:'Concentration',coll:'Edits',allCat:'Whole catalogue',featBrand:'A scent like a confession, born in silence',
      descUa:'Full description in Ukrainian; the English text is entered per product in the store admin.'}
};
const t = (k, v = {}) => (T[lang][k] ?? T.uk[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
const gName = g => t(g === 'women' ? 'womenG' : g === 'men' ? 'menG' : 'unisex');
const note = n => en() ? (D.notesEn[n] || n) : n;
const fam = p => (en() ? p.family_en : p.family).join(', ');
const ptype = p => en() ? p.type_en : p.type;

/* product helpers */
const byId = id => D.products.find(p => p.id === id);
const bottle = p => { const b = p.sizes.filter(s => !s.decant); return b.find(s => !s.soon) || b[b.length - 1] || p.sizes[p.sizes.length - 1] };
const minDecant = p => { const d = p.sizes.filter(s => s.decant && !s.soon); return d.length ? d[0] : null };
const sizeOf = (p, ml) => p.sizes.find(s => s.ml === ml);
const link = p => `product.html?p=${encodeURIComponent(p.id)}`;
const badgeTxt = b => b ? t(b) : '';
const live = p => p.sizes.filter(s => !s.soon);
const priceRange = p => { const l = live(p); if(!l.length) return t('soon'); const lo = Math.min(...l.map(s => s.price)), hi = Math.max(...l.map(s => s.price)); return lo === hi ? money(lo) : `${money(lo).replace(' ₴', '')} – ${money(hi)}` };
const perMl = p => { const l = live(p); return l.length ? Math.min(...l.map(s => s.price / s.ml)) : 0 };

/* wishlist & cart */
let wish = new Set(store.get('sel-wish', []));
let cart = store.get('sel-cart', []);
const saveCart = () => { store.set('sel-cart', cart); renderCart(); };
function addToCart(id, ml, qty = 1){
  const p = byId(id); if(!p) return;
  const line = cart.find(l => l.id === id && l.ml === ml);
  if(line) line.qty += qty; else cart.push({id, ml, qty});
  saveCart(); toast(t('added')); openDrawer();
}
function toggleWish(id, btn){
  wish.has(id) ? wish.delete(id) : wish.add(id);
  store.set('sel-wish', [...wish]);
  $$(`.wish[data-id="${CSS.escape(id)}"]`).forEach(b => b.setAttribute('aria-pressed', wish.has(id)));
  toast(t(wish.has(id) ? 'wishOn' : 'wishOff')); countBadges();
}

/* icons */
const svg = {
  search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  menu:'<svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h12"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  left:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M15 5l-7 7 7 7"/></svg>',
  right:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M9 5l7 7-7 7"/></svg>'
};

/* product card */
function card(p){
  const b = bottle(p), d = minDecant(p);
  return `<article class="card">
    <div class="ph">${p.badge ? `<span class="badge">${esc(badgeTxt(p.badge))}</span>` : ''}
      <img src="${esc(p.img)}" alt="${esc(p.brand + ' ' + p.name)}" loading="lazy">
      <span class="qv" aria-hidden="true">${t('pick')}</span>
    </div>
    <button class="ico wish" data-id="${esc(p.id)}" aria-pressed="${wish.has(p.id)}" aria-label="${esc(t('wish'))}">${svg.heart}</button>
    <div class="br">${esc(p.brand)}</div>
    <h3>${esc(p.name)}</h3>
    <div class="pr">${priceRange(p)}</div>
    <div class="pm">${perMl(p) ? `${t('from')} ${money(perMl(p))} ${t('perMl')}` : ''}</div>
    <a class="stretch" href="${link(p)}" aria-label="${esc(p.brand + ' ' + p.name)}"></a>
  </article>`;
}

/* ===== shell ===== */
function shell(){
  const cur = page;
  const nav = [
    ['catalog.html', 'catalog', 'catalog'],
    ['brands.html', 'brands', 'brands'],
    ['catalog.html?g=women', 'women', ''],
    ['catalog.html?g=men', 'men', ''],
    ['about.html', 'studio', 'about'],
    ['loyalty.html#cert', 'certs', 'loyalty'],
    ['faq.html', 'faq', 'faq']
  ];
  const mega = `<div class="mega"><div class="mega-in">
    <div><h4>${t('forWhom')}</h4><ul>
      <li><a href="catalog.html?g=women">${t('women')}</a></li><li><a href="catalog.html?g=men">${t('men')}</a></li><li><a href="catalog.html?g=unisex">${t('unisex')}</a></li><li><a href="catalog.html">${t('allCat')}</a></li></ul></div>
    <div><h4>${t('conc')}</h4><ul>
      <li><a href="catalog.html?t=extrait">${t('extr')}</a></li><li><a href="catalog.html?t=parfum">${t('parf')}</a></li><li><a href="catalog.html?t=edp">${t('edp')}</a></li><li><a href="catalog.html?t=edt">${t('edt')}</a></li></ul></div>
    <div><h4>${t('coll')}</h4><ul>
      <li><a href="catalog.html?c=boutique">${t('boutique')}</a></li><li><a href="catalog.html?c=ultra">${t('ultra')}</a></li><li><a href="catalog.html?c=new">${t('novelties')}</a></li><li><a href="catalog.html?c=sets">${t('sets')}</a></li><li><a href="catalog.html?c=home">${t('home')}</a></li><li><a href="catalog.html?c=sale">${t('sale')}</a></li></ul></div>
    <a class="mega-feat" href="catalog.html?b=Filippo%20Sorcinelli"><img src="${BAN.fs}" alt="Filippo Sorcinelli"><span>Filippo Sorcinelli</span></a>
  </div></div>`;
  const navHtml = nav.map(([h, k, pg], i) => i === 0
    ? `<div class="has-mega"><a href="${h}"${cur === pg ? ' aria-current="page"' : ''}>${t(k)}</a>${mega}</div>`
    : `<a href="${h}"${pg && cur === pg ? ' aria-current="page"' : ''}>${t(k)}</a>`).join('');
  const hdr = `<div class="topbar"><a class="tb-t" href="loyalty.html">${t('topbar')}</a><span class="tb-l"> · <a href="loyalty.html">${t('topbarLink')}</a></span></div>
  <header class="hdr"><div class="hdr-in">
    <div class="hdr-l"><button class="ico burger" id="burger" aria-label="${t('menu')}">${svg.menu}</button><button class="ico" data-open="search" aria-label="${t('search')}">${svg.search}</button>
      <div class="lang" role="group" aria-label="Language"><button data-lang="uk" aria-pressed="${!en()}">UA</button><button data-lang="en" aria-pressed="${en()}">EN</button></div></div>
    <a class="logo" href="index.html" aria-label="Select"><img src="${LOGO}" alt="Select" width="116" height="38"></a>
    <div class="hdr-r"><a class="ico hide-s" href="loyalty.html" aria-label="Account">${svg.user}</a>
      <a class="ico hide-s" href="catalog.html?wish=1" aria-label="${t('wish')}">${svg.heart}<span class="count" id="wcount"></span></a>
      <button class="ico" data-open="cart" aria-label="${t('cart')}">${svg.bag}<span class="count" id="ccount"></span></button></div>
  </div><nav class="nav" aria-label="Main">${navHtml}</nav></header>
  <div class="mnav" id="mnav" aria-hidden="true"><div class="mnav-h"><img src="${LOGO}" alt="Select" style="height:30px"><button class="ico" id="mclose" aria-label="${t('close')}">${svg.x}</button></div>
    ${nav.map(([h, k]) => `<a href="${h}">${t(k)}</a>`).join('')}
    <div class="sub" style="margin-top:14px"><a href="delivery.html">${t('delivery')}</a><a href="loyalty.html">${t('loyalty')}</a></div>
    <div class="lang" style="display:inline-flex;margin:22px 0 0" role="group" aria-label="Language"><button data-lang="uk" aria-pressed="${!en()}">UA</button><button data-lang="en" aria-pressed="${en()}">EN</button></div>
    <div class="meta"><p>${t('address')}<br>${t('hours')}</p><p><a href="tel:${PHONE_T}">${PHONE}</a></p></div></div>
  <div class="search" id="search" role="dialog" aria-label="${t('search')}"><button class="ico x" data-close="search" aria-label="${t('close')}">${svg.x}</button>
    <div class="search-in"><input id="sq" type="search" autocomplete="off" placeholder="${t('searchPh')}" aria-label="${t('search')}"><div class="sres" id="sres"></div></div></div>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="drawer" aria-label="${t('cart')}"><div class="dr-h"><h3>${t('cart')}</h3><button class="ico" data-close="cart" aria-label="${t('close')}">${svg.x}</button></div>
    <div class="dr-b" id="drb"></div><div class="dr-f" id="drf"></div></aside>
  <div class="toast" id="toast" role="status"></div>`;
  $('#hdr').innerHTML = hdr;
  const y = new Date().getFullYear();
  $('#ftr').innerHTML = `<footer class="ftr min">
    <div class="wrap">
      <a class="logo" href="index.html"><img src="${LOGO}" alt="Select"></a>
      <nav class="fnav" aria-label="${en() ? 'Footer' : 'Нижнє меню'}"><a href="catalog.html">${t('catalog')}</a><a href="brands.html">${t('brands')}</a><a href="delivery.html">${t('delivery')}</a><a href="loyalty.html">${t('loyalty')}</a><a href="loyalty.html#cert">${t('certs')}</a><a href="faq.html">${t('faq')}</a><a href="about.html">${t('studio')}</a></nav>
      <form class="sub-f" id="subf"><input type="email" required placeholder="${t('subscribe')}" aria-label="${t('email')}"><button aria-label="${t('subscribe')}">→</button></form>
      <p class="fcontact"><a href="${MAP}" target="_blank" rel="noopener">${t('address')}</a><span>${t('hours')}</span><a href="tel:${PHONE_T}">${PHONE}</a></p>
      <p class="fsoc"><a href="viber://chat?number=${VIBER}">Viber</a><a href="https://t.me/${VIBER}" target="_blank" rel="noopener">Telegram</a><a href="https://www.instagram.com/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
    <div class="wrap legal"><span>Select © ${y} · <span class="demo-note">${t('demo', {d: D.asOf})}</span></span>
      <span><a href="https://selectplus.com.ua/umovy-uhody">${t('terms')}</a><a href="https://selectplus.com.ua/polityka-konfidentsiinosti">${t('privacy')}</a><a href="https://selectplus.com.ua/polityka-povernennia">${t('returns')}</a></span></div></footer>`;

  $$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  $('#burger').addEventListener('click', () => { $('#mnav').classList.add('on'); $('#mnav').setAttribute('aria-hidden', 'false') });
  $('#mclose').addEventListener('click', () => { $('#mnav').classList.remove('on'); $('#mnav').setAttribute('aria-hidden', 'true') });
  $$('[data-open="search"]').forEach(b => b.addEventListener('click', openSearch));
  $$('[data-close="search"]').forEach(b => b.addEventListener('click', closeSearch));
  $$('[data-open="cart"]').forEach(b => b.addEventListener('click', openDrawer));
  $$('[data-close="cart"]').forEach(b => b.addEventListener('click', closeDrawer));
  $('#scrim').addEventListener('click', closeDrawer);
  $('#sq').addEventListener('input', runSearch);
  $('#subf').addEventListener('submit', e => { e.preventDefault(); toast(t('sentDemo')); e.target.reset() });
  document.addEventListener('keydown', e => { if(e.key === 'Escape'){ closeSearch(); closeDrawer(); $('#mnav').classList.remove('on') } });
  renderCart(); countBadges();
}
function countBadges(){ const c = cart.reduce((a, l) => a + l.qty, 0); $('#ccount').textContent = c || ''; const w = $('#wcount'); if(w) w.textContent = wish.size || '' }
function openSearch(){ $('#search').classList.add('on'); setTimeout(() => $('#sq').focus(), 30); runSearch() }
function closeSearch(){ $('#search')?.classList.remove('on') }
function runSearch(){
  const q = $('#sq').value.trim().toLowerCase(), box = $('#sres');
  const list = !q ? D.products.filter(p => p.badge).slice(0, 6) : D.products.filter(p => {
    const hay = [p.brand, p.name, ...p.family, ...p.family_en, ...p.top, ...p.mid, ...p.base, ...[...p.top, ...p.mid, ...p.base].map(n => D.notesEn[n] || '')].join(' ').toLowerCase();
    return q.split(/\s+/).every(w => hay.includes(w));
  }).slice(0, 8);
  box.innerHTML = list.length ? list.map(p => `<a href="${link(p)}"><img src="${esc(p.img)}" alt=""><span><b>${esc(p.brand)} ${esc(p.name)}</b><small>${esc(fam(p))}</small></span><span class="pr">${t('from')} ${money(p.sizes[0].price)}</span></a>`).join('') : `<p class="muted">${t('noRes')}</p>`;
}
function openDrawer(){ $('#drawer').classList.add('on'); $('#scrim').classList.add('on') }
function closeDrawer(){ $('#drawer')?.classList.remove('on'); $('#scrim')?.classList.remove('on') }
function renderCart(){
  const b = $('#drb'), f = $('#drf'); if(!b) return;
  cart = cart.filter(l => byId(l.id));
  if(!cart.length){ b.innerHTML = `<p class="empty">${t('empty')}</p>`; f.innerHTML = `<a class="btn block" href="catalog.html">${t('catalog')}</a>`; countBadges(); return }
  let sum = 0;
  b.innerHTML = cart.map((l, i) => { const p = byId(l.id), s = sizeOf(p, l.ml) || p.sizes[0]; sum += s.price * l.qty;
    return `<div class="dr-i"><img src="${esc(p.img)}" alt=""><div><b>${esc(p.brand)} ${esc(p.name)}</b><small>${l.ml} ${t('ml')} · ${t(s.decant ? 'decant' : 'bottle')}</small>
      <div class="qty"><button data-q="${i}" data-d="-1" aria-label="−">−</button><span>${l.qty}</span><button data-q="${i}" data-d="1" aria-label="+">+</button></div></div>
      <div><div class="pr">${money(s.price * l.qty)}</div><button class="rm" data-rm="${i}">${t('remove')}</button></div></div>` }).join('');
  f.innerHTML = `<div class="dr-sum"><span>${t('total')}</span><b>${money(sum)}</b></div><p class="dr-note">${t('cartNote', {d: D.asOf})}</p><button class="btn solid block" id="checkout">${t('checkout')}</button>`;
  $$('[data-q]', b).forEach(x => x.addEventListener('click', () => { const l = cart[+x.dataset.q]; l.qty = Math.max(1, l.qty + +x.dataset.d); saveCart() }));
  $$('[data-rm]', b).forEach(x => x.addEventListener('click', () => { cart.splice(+x.dataset.rm, 1); saveCart() }));
  $('#checkout').addEventListener('click', () => toast(t('checkoutDemo')));
  countBadges();
}
let tt;
function toast(m){ const el = $('#toast'); if(!el) return; el.textContent = m; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2600) }

/* static i18n */
function applyStatic(){
  $$('[data-i18n]').forEach(el => { if(el.dataset.uk === undefined) el.dataset.uk = el.innerHTML; const k = el.dataset.i18n; el.innerHTML = en() && I.en[k] != null ? I.en[k] : el.dataset.uk });
  $$('[data-i18n-ph]').forEach(el => { if(el.dataset.ukPh === undefined) el.dataset.ukPh = el.placeholder; const k = el.dataset.i18nPh; el.placeholder = en() && I.en[k] ? I.en[k] : el.dataset.ukPh });
  document.documentElement.lang = en() ? 'en' : 'uk';
  const tk = document.body.dataset.title; if(tk){ if(!document.body.dataset.ukTitle) document.body.dataset.ukTitle = document.title; document.title = en() && I.en[tk] ? I.en[tk] : document.body.dataset.ukTitle }
}
function setLang(l){ lang = l; store.set('sel-lang', l); render() }

/* delegated clicks */
document.addEventListener('click', e => {
  const w = e.target.closest('.wish'); if(w){ e.preventDefault(); toggleWish(w.dataset.id, w); return }
  const r = e.target.closest('[data-rail]'); if(r){ const rail = document.getElementById(r.dataset.rail); rail.scrollBy({left: (r.dataset.dir === 'l' ? -1 : 1) * rail.clientWidth * .8, behavior: 'smooth'}) }
});

/* reveal */
const ro = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if(x.isIntersecting){ x.target.classList.add('in'); ro.unobserve(x.target) } }), {rootMargin: '0px 0px -8% 0px'}) : null;
function reveal(){ $$('.rv:not(.in)').forEach(el => ro ? ro.observe(el) : el.classList.add('in')) }

/* ===== pages ===== */
const P = {};

P.home = () => {
  const slides = [
    {img: BAN.mes, cap: 'Mes Bisous', sub: en() ? 'Tobacco Flirting With Vanilla' : 'Tobacco Flirting With Vanilla', href: 'catalog.html?b=Mes%20Bisous'},
    {img: BAN.fs, cap: 'Filippo Sorcinelli', sub: t('featBrand'), href: 'catalog.html?b=Filippo%20Sorcinelli'}
  ];
  const fr = $('#frame');
  if(fr){
  const dots = $('#dots'), cap = $('#cap'), go = $('#capgo');
  fr.innerHTML = slides.map((s, i) => `<div class="slide${i ? '' : ' on'}"><img src="${s.img}" alt="${esc(s.cap)}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></div>`).join('');
  dots.innerHTML = slides.map((s, i) => `<button aria-label="${i + 1}" aria-current="${!i}"></button>`).join('');
  let k = 0, timer;
  const show = i => { k = (i + slides.length) % slides.length; $$('.slide', fr).forEach((s, j) => s.classList.toggle('on', j === k)); $$('button', dots).forEach((b, j) => b.setAttribute('aria-current', j === k)); cap.innerHTML = `<small>${esc(slides[k].cap)}</small>${esc(slides[k].sub)}`; go.href = slides[k].href };
  $$('button', dots).forEach((b, j) => b.addEventListener('click', () => { show(j); clearInterval(timer) }));
  show(0);
  if(!matchMedia('not all').matches) timer = setInterval(() => show(k + 1), 7000);
  }
  const best = ['gaba', 'guidance', 'ganymede', 'symphony', 'aventus', 'secret-de-musc', 'reliquia', 'tygar', 'good-girl-gone-bad', 'bois-imperial'];
  const pick = D.products.filter(p => best.some(b => p.id.endsWith(b)));
  $('#best').innerHTML = pick.map(card).join('');
  const tiles = [
    ['catalog.html?g=women', 'women', 'amouage-guidance'], ['catalog.html?g=men', 'men', 'creed-aventus'], ['catalog.html?g=unisex', 'unisex', 'marc-antoine-barrois-ganymede'],
    ['catalog.html?t=extrait', 'extr', 'filippo-sorcinelli-reliquia'], ['catalog.html?b=Louis%20Vuitton', 'boutique', 'louis-vuitton-imagination']
  ];
  if($('#tiles')) $('#tiles').innerHTML = tiles.map(([h, k2, id]) => { const p = byId(id); const n = h.includes('g=') ? D.products.filter(x => x.gender === h.split('=')[1]).length : h.includes('t=') ? D.products.filter(x => x.type === 'Екстракт').length : D.products.filter(x => x.brand === 'Louis Vuitton').length;
    return `<a class="tile" href="${h}"><div class="ti">${p ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : ''}</div><div><small>${n} ${t('items')}</small><br><b>${t(k2)}</b></div></a>` }).join('');
  const mq = (hidden) => D.brands.map(b => `<a href="catalog.html?b=${encodeURIComponent(b.n)}"${hidden ? ' aria-hidden="true" tabindex="-1"' : ''}>${esc(b.n)}</a>`).join('');
  $('#mq').innerHTML = mq(false) + mq(true);
  /* bestseller counter (1 / 3) */
  const rail = $('#best'), bc = $('#bestc');
  const page2 = () => { const n = Math.max(1, Math.round(rail.scrollWidth / rail.clientWidth)); const i = Math.min(n, Math.round(rail.scrollLeft / rail.clientWidth) + 1); bc.textContent = `${i} / ${n}` };
  if(rail && bc){ rail.onscroll = page2; page2() }
  /* scent worlds: live counts */
  $$('[data-n]').forEach(b => { const fs = b.dataset.n.split(','); b.textContent = `(${D.products.filter(p => p.family.some(f => fs.includes(f))).length})` });
  /* discovery set: 5 x 3 ml */
  const box = store.get('sel-box', []).filter(id => byId(id) && sizeOf(byId(id), 3));
  const three = D.products.filter(p => { const s = sizeOf(p, 3); return s && !s.soon });
  const drawBox = () => {
    $('#slots').innerHTML = [0, 1, 2, 3, 4].map(i => { const p = byId(box[i]); return `<li class="${p ? 'on' : ''}">${p ? `<img src="${esc(p.img)}" alt=""><button type="button" data-rm="${esc(p.id)}" aria-label="${esc(t('remove') + ' ' + p.name)}">×</button>` : `<span>${i + 1}</span>`}</li>` }).join('');
    $('#picks').innerHTML = three.map(p => { const on = box.includes(p.id); return `<button type="button" class="pk${on ? ' on' : ''}" data-pk="${esc(p.id)}" aria-pressed="${on}"><img src="${esc(p.img)}" alt="" loading="lazy"><span><small>${esc(p.brand)}</small>${esc(p.name)}</span><em>${money(sizeOf(p, 3).price)}</em><i>${on ? '✓' : '+'}</i></button>` }).join('');
    const sum = box.reduce((a, id) => a + sizeOf(byId(id), 3).price, 0);
    $('#bxsum').textContent = box.length ? `${money(sum)} · ${box.length < 5 ? t('boxLeft', {n: 5 - box.length}) : t('boxReady')}` : t('boxLeft', {n: 5});
    $('#bxadd').disabled = box.length < 5; store.set('sel-box', box);
  };
  if($('#picks')){
    $('#picks').onclick = e => { const b = e.target.closest('[data-pk]'); if(!b) return; const id = b.dataset.pk, i = box.indexOf(id); if(i > -1) box.splice(i, 1); else if(box.length >= 5){ toast(t('boxFull')); return } else box.push(id); drawBox() };
    $('#slots').onclick = e => { const b = e.target.closest('[data-rm]'); if(!b) return; box.splice(box.indexOf(b.dataset.rm), 1); drawBox() };
    $('#bxadd').onclick = () => { box.forEach(id => { const line = cart.find(l => l.id === id && l.ml === 3); if(line) line.qty++; else cart.push({id, ml: 3, qty: 1}) }); box.length = 0; drawBox(); saveCart(); toast(t('boxAdded')); openDrawer() };
    drawBox();
  }
  /* gift finder: three questions, three scents */
  const moods = {warm: ['Східні', 'Гурманські', 'Пряні'], floral: ['Квіткові', 'Мускусні', 'Фруктові'], wood: ['Деревні', 'Шипрові'], fresh: ['Цитрусові', 'Ароматичні', 'Фужерні']};
  const ans = window.__gift || (window.__gift = {});
  const drawGift = () => {
    $$('#gift .q').forEach(q => $$('button', q).forEach(b => b.setAttribute('aria-pressed', ans[q.dataset.q] === b.dataset.v)));
    const out = $('#gres'); if(!out) return;
    if(!ans.g || !ans.m || !ans.b){ out.innerHTML = `<p class="hint">${t('giftHint')}</p>`; return }
    let l = D.products.filter(p => live(p).length && (ans.g === 'any' || p.gender === ans.g || p.gender === 'unisex'));
    const price = p => ans.b === 's' ? (minDecant(p) || {}).price : bottle(p).price;
    if(ans.b === 's') l = l.filter(p => minDecant(p) && minDecant(p).price <= 1000);
    if(ans.b === 'm') l = l.filter(p => !bottle(p).soon && bottle(p).price <= 8000);
    const score = p => p.family.filter(f => moods[ans.m].includes(f)).length * 10 + (p.badge ? 2 : 0) + (p.gender === ans.g ? 1 : 0);
    l = l.filter(p => score(p) >= 10).sort((a, b) => score(b) - score(a) || price(b) - price(a)).slice(0, 3);
    out.innerHTML = l.length ? `<div class="gcards">${l.map(p => `<a class="gc" href="${link(p)}"><span class="gph"><img src="${esc(p.img)}" alt="" loading="lazy"></span><small>${esc(p.brand)}</small><b>${esc(p.name)}</b><em>${ans.b === 's' ? `${minDecant(p).ml} ${t('ml')} · ` : ''}${money(price(p))}</em></a>`).join('')}</div>` : `<p class="hint">${t('giftNone')}</p>`;
  };
  if($('#gift')){ $('#gift').onclick = e => { const b = e.target.closest('.q button'); if(!b) return; const q = b.closest('.q').dataset.q; ans[q] = b.dataset.v; drawGift() }; drawGift() }
};

P.catalog = () => {
  const qs = new URLSearchParams(location.search);
  const typeMap = {extrait: 'Екстракт', parfum: 'Парфуми', edp: 'Парфумована вода', edt: 'Туалетна вода'};
  const st = window.__catState || (window.__catState = {
    g: new Set(qs.get('g') ? [qs.get('g')] : []), t: new Set(qs.get('t') && typeMap[qs.get('t')] ? [typeMap[qs.get('t')]] : []),
    b: new Set(qs.get('b') ? [qs.get('b')] : []), f: new Set(qs.get('f') ? qs.get('f').split(',') : []), min: '', max: '', sort: 'pop', shown: 12, chip: qs.get('c') || 'all', wish: qs.get('wish') === '1'
  });
  const chips = [['all', 'allCat'], ['new', 'novelties'], ['boutique', 'boutique'], ['ultra', 'ultra'], ['sets', 'sets'], ['minis', 'minis'], ['home', 'home'], ['sale', 'sale']];
  $('#chips').innerHTML = chips.map(([k, l]) => `<button class="chip" data-chip="${k}" aria-pressed="${st.chip === k}">${t(l)}</button>`).join('');
  const famKeys = [...new Set(D.products.flatMap(p => p.family))].sort((a, b) => a.localeCompare(b, 'uk'));
  const brands = [...new Set(D.products.map(p => p.brand))].sort();
  const cnt = (fn) => D.products.filter(fn).length;
  const grp = (key, title, items, open) => `<details class="fg" ${open ? 'open' : ''}><summary>${title}</summary>${items.map(([v, l, n]) => `<label><input type="checkbox" data-f="${key}" value="${esc(v)}" ${st[key].has(v) ? 'checked' : ''}> ${esc(l)}<span class="cnt">${n}</span></label>`).join('')}</details>`;
  $('#filters').innerHTML = `<div class="sheet-h"><span class="kicker">${en() ? 'Filters' : 'Фільтри'}</span><button class="ico" id="fclose" aria-label="${t('close')}">${svg.x}</button></div>` +
    grp('g', en() ? 'Gender' : 'Стать', [['women', t('womenG')], ['men', t('menG')], ['unisex', t('unisex')]].map(([v, l]) => [v, l, cnt(p => p.gender === v)]), true) +
    grp('t', en() ? 'Type' : 'Тип', ['Екстракт', 'Парфуми', 'Парфумована вода'].map(v => [v, en() ? ({'Екстракт': 'Extrait de Parfum', 'Парфуми': 'Parfum', 'Парфумована вода': 'Eau de Parfum'})[v] : v, cnt(p => p.type === v)]), true) +
    grp('f', en() ? 'Scent family' : 'Тип аромату', famKeys.map(v => [v, en() ? D.products.find(p => p.family.includes(v)).family_en[D.products.find(p => p.family.includes(v)).family.indexOf(v)] : v, cnt(p => p.family.includes(v))]), false) +
    grp('b', en() ? 'Brand' : 'Бренд', brands.map(v => [v, v, cnt(p => p.brand === v)]), false) +
    `<details class="fg" open><summary>${en() ? 'Bottle price, ₴' : 'Ціна флакона, ₴'}</summary><div class="range"><input class="field" id="pmin" inputmode="numeric" placeholder="${en() ? 'from' : 'від'}" value="${esc(st.min)}" aria-label="min"><input class="field" id="pmax" inputmode="numeric" placeholder="${en() ? 'to' : 'до'}" value="${esc(st.max)}" aria-label="max"></div></details>` +
    `<div style="padding:18px 0"><button class="btn ghost block" id="freset">${en() ? 'Reset filters' : 'Скинути фільтри'}</button></div>`;
  $('#sort').innerHTML = [['pop', 'sortPop'], ['asc', 'sortAsc'], ['desc', 'sortDesc'], ['az', 'sortAz']].map(([v, l]) => `<option value="${v}" ${st.sort === v ? 'selected' : ''}>${t(l)}</option>`).join('');
  const draw = () => {
    let list = D.products.filter(p => (!st.g.size || st.g.has(p.gender)) && (!st.t.size || st.t.has(p.type)) && (!st.b.size || st.b.has(p.brand)) && (!st.f.size || p.family.some(f => st.f.has(f))) &&
      (!st.min || bottle(p).price >= +st.min) && (!st.max || bottle(p).price <= +st.max) && (!st.wish || wish.has(p.id)));
    if(st.sort === 'asc') list.sort((a, b) => bottle(a).price - bottle(b).price);
    if(st.sort === 'desc') list.sort((a, b) => bottle(b).price - bottle(a).price);
    if(st.sort === 'az') list.sort((a, b) => (a.brand + a.name).localeCompare(b.brand + b.name));
    if(st.sort === 'pop') list.sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
    $('#n').textContent = t('results', {n: list.length});
    const ed = `<a class="edcard" href="index.html#box"><img src="assets/media/discovery-box.webp" alt="" loading="lazy"><span class="ed-t"><small>${t('edK')}</small><b>${t('edH')}</b><em>${t('edP')}</em><span class="ul">${t('edA')}</span></span></a>`;
    const cards = list.slice(0, st.shown).map(card); if(cards.length > 6 && $('#grid').dataset.ed !== '0') cards.splice(6, 0, ed);
    $('#grid').innerHTML = list.length ? cards.join('') : `<p class="none">${t('noRes')}</p>`;
    $('#more').style.display = list.length > st.shown ? '' : 'none';
    const h = $('#cat-h'); if(h){ const g = [...st.g][0], b = [...st.b][0]; h.textContent = st.wish ? t('wish') : b ? b : g === 'women' ? t('women') : g === 'men' ? t('men') : g === 'unisex' ? t('unisex') : t('catalog') }
  };
  $('#filters').onchange = e => { const c = e.target; if(c.dataset.f){ c.checked ? st[c.dataset.f].add(c.value) : st[c.dataset.f].delete(c.value); st.shown = 12; draw() } };
  $('#filters').oninput = e => { if(e.target.id === 'pmin') st.min = e.target.value.replace(/\D/g, ''); if(e.target.id === 'pmax') st.max = e.target.value.replace(/\D/g, ''); draw() };
  $('#freset').onclick = () => { ['g', 't', 'b', 'f'].forEach(k => st[k].clear()); st.min = st.max = ''; st.wish = false; P.catalog() };
  $('#fclose').onclick = () => $('#filters').classList.remove('on');
  $('#fbtn').onclick = () => $('#filters').classList.add('on');
  $('#sort').onchange = e => { st.sort = e.target.value; draw() };
  $('#more').onclick = () => { st.shown += 12; draw() };
  $('#chips').onclick = e => { const b = e.target.closest('[data-chip]'); if(!b) return; st.chip = b.dataset.chip; $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); toast(en() ? 'In the live store this opens the OpenCart category.' : 'У робочому магазині тут відкриється категорія OpenCart.') };
  draw();
};

P.product = () => {
  const qs = new URLSearchParams(location.search);
  const p = byId(qs.get('p')) || byId('creed-aventus') || D.products[0];
  document.title = `${p.brand} ${p.name} — Select`;
  const st = window.__pState && window.__pState.id === p.id ? window.__pState : (window.__pState = {id: p.id, ml: bottle(p).ml, qty: 1, img: 0});
  if(sizeOf(p, st.ml)?.soon) st.ml = (p.sizes.find(s => !s.soon) || p.sizes[0]).ml;
  $('#crumb').innerHTML = `<a href="index.html">Select</a><span>/</span><a href="catalog.html">${t('catalog')}</a><span>/</span><a href="catalog.html?b=${encodeURIComponent(p.brand)}">${esc(p.brand)}</a>`;
  const imgs = [p.img];
  $('#gal').innerHTML = `<div class="thumbs">${imgs.map((s, i) => `<button aria-current="${i === 0}" aria-label="${i + 1}"><img src="${esc(s)}" alt=""></button>`).join('')}</div><div class="main-ph"><img id="mainimg" src="${esc(p.img)}" alt="${esc(p.brand + ' ' + p.name)}"></div>`;
  const bottles = p.sizes.filter(s => !s.decant), decs = p.sizes.filter(s => s.decant);
  const szBtn = s => `<button class="sz" data-ml="${s.ml}" aria-pressed="${s.ml === st.ml}" ${s.soon ? 'disabled' : ''}><b>${s.ml} ${t('ml')}</b><small>${s.soon ? t('soon') : money(s.price)}</small></button>`;
  const cur = sizeOf(p, st.ml);
  $('#pi').innerHTML = `<a class="br" href="catalog.html?b=${encodeURIComponent(p.brand)}">${esc(p.brand)}</a>
    <h1>${esc(p.name)}</h1>
    <div class="meta-row"><span>${esc(ptype(p))}</span><span>${esc(gName(p.gender))}</span><span>${esc(fam(p))}</span><span class="instock">● ${t('inStock')}</span></div>
    <div class="price" id="price">${money(cur.price * st.qty)}</div>
    <div class="per" id="per">${cur.ml} ${t('ml')} · ${t(cur.decant ? 'decant' : 'bottle')} · ${t('perMl', {p: money(cur.price / cur.ml)})}</div>
    ${bottles.length ? `<div class="sz-group">${t('fullBottle')}</div><div class="sizes">${bottles.map(szBtn).join('')}</div>` : ''}
    ${decs.length ? `<div class="sz-group">${t('decants')}</div><div class="sizes">${decs.map(szBtn).join('')}</div>` : ''}
    <div class="buy"><div class="qty"><button id="qm" aria-label="−">−</button><span id="qv">${st.qty}</span><button id="qp" aria-label="+">+</button></div><button class="btn solid" id="addb">${t('add')}</button></div>
    <div class="alt-acts"><button id="oneb">${t('one')}</button><button id="hintb">${t('hint')}</button><button class="wish" data-id="${esc(p.id)}" aria-pressed="${wish.has(p.id)}" style="width:auto;height:auto;position:static;text-decoration:underline">${t('wish')}</button></div>
    <form class="oneclick" id="onef"><input class="field" type="tel" required placeholder="+380" aria-label="${t('phone')}"><button class="btn">${t('send')}</button></form>
    <div class="perks">
      <div><svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/></svg><span><b>${en() ? 'Nova Poshta, 1–2 days' : 'Нова Пошта, 1–2 дні'}</b>${en() ? 'To a branch or to your door, at Nova Poshta rates.' : 'На відділення або кур’єром до дверей, за тарифами Нової Пошти.'}</span></div>
      <div><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg><span><b>${en() ? 'Express in Kyiv' : 'Експрес по Києву'}</b>${en() ? 'Uklon delivery within about an hour. Ask a manager.' : 'Доставка Uklon орієнтовно за годину. Уточніть у менеджера.'}</span></div>
      <div><svg viewBox="0 0 24 24"><path d="M4 10l8-6 8 6v10H4z"/><path d="M10 20v-6h4v6"/></svg><span><b>${en() ? 'Try it at the studio' : 'Спробуйте у студії'}</b>${en() ? 'Reserve online and pick up at 43 Velyka Vasylkivska.' : 'Забронюйте онлайн і заберіть на Великій Васильківській, 43.'}</span></div>
    </div>`;
  const update = () => { const s = sizeOf(p, st.ml); $('#price').textContent = money(s.price * st.qty); $('#per').textContent = `${s.ml} ${t('ml')} · ${t(s.decant ? 'decant' : 'bottle')} · ${t('perMl', {p: money(s.price / s.ml)})}`; $$('.sz').forEach(b => b.setAttribute('aria-pressed', +b.dataset.ml === st.ml)); $('#qv').textContent = st.qty };
  $$('.sz').forEach(b => b.addEventListener('click', () => { st.ml = +b.dataset.ml; update() }));
  $('#qm').onclick = () => { st.qty = Math.max(1, st.qty - 1); update() };
  $('#qp').onclick = () => { st.qty++; update() };
  $('#addb').onclick = () => addToCart(p.id, st.ml, st.qty);
  $('#oneb').onclick = () => $('#onef').classList.toggle('on');
  $('#onef').onsubmit = e => { e.preventDefault(); toast(t('oneDone')); e.target.reset(); e.target.classList.remove('on') };
  $('#hintb').onclick = async () => { try{ await navigator.clipboard.writeText(p.src) }catch(e){} toast(t('hintDone')) };
  const nl = a => a.map(note).join(', ') || '—';
  $('#pyr').innerHTML = [['top', en() ? 'Top notes' : 'Верхні ноти'], ['mid', en() ? 'Heart notes' : 'Серце'], ['base', en() ? 'Base notes' : 'База']].map(([k, l]) => `<div><h4><i></i>${l}</h4><p>${esc(nl(p[k]))}</p></div>`).join('');
  $('#story').innerHTML = `<div><span class="kicker">${en() ? 'About the scent' : 'Про аромат'}</span><h2 style="margin-top:12px">${esc(p.brand)}<br><em style="color:var(--gold)">${esc(p.name)}</em></h2></div><div>${en() ? `<p>${esc(p.brand)} ${esc(p.name)}: ${esc(fam(p).toLowerCase())} ${esc(ptype(p).toLowerCase())}, ${esc(gName(p.gender).toLowerCase())}.</p><p class="muted" style="font:14px var(--sans)">${t('descUa')}</p>` : `<p>${esc(p.desc)}</p>`}</div>`;
  const rel = D.products.filter(x => x.id !== p.id && (x.brand === p.brand || x.family.some(f => p.family.includes(f)))).slice(0, 8);
  $('#rel').innerHTML = rel.map(card).join('');
};

P.brands = () => {
  const q = ($('#bq')?.value || '').trim().toLowerCase();
  const list = D.brands.filter(b => !q || b.n.toLowerCase().includes(q));
  const letter = n => /^[0-9]/.test(n) ? '0–9' : n[0].toUpperCase();
  const groups = {}; list.forEach(b => (groups[letter(b.n)] ||= []).push(b));
  const all = ['0–9', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  $('#az').innerHTML = all.map(l => `<a href="#L${l === '0–9' ? '0' : l}" class="${groups[l] ? '' : 'off'}">${l}</a>`).join('');
  $('#bl').innerHTML = Object.keys(groups).length ? all.filter(l => groups[l]).map(l => `<div class="bl" id="L${l === '0–9' ? '0' : l}"><h3>${l}</h3><ul>${groups[l].map(b => `<li><a href="catalog.html?b=${encodeURIComponent(b.n)}">${esc(b.n)}${b.count ? `<small>${b.count}</small>` : ''}</a></li>`).join('')}</ul></div>`).join('') : `<p class="none">${t('noRes')}</p>`;
  const bq = $('#bq'); if(bq && !bq.dataset.b){ bq.dataset.b = 1; bq.addEventListener('input', P.brands) }
};

P.faq = () => {
  const q = $('#fq'); if(!q || q.dataset.b) return; q.dataset.b = 1;
  q.addEventListener('input', () => { const v = q.value.trim().toLowerCase(); let n = 0; $$('.qa').forEach(d => { const hit = !v || d.textContent.toLowerCase().includes(v); d.hidden = !hit; if(hit) n++; if(v && hit) d.open = true }); $('#fnone').hidden = n > 0 });
};

P.loyalty = () => {
  const amts = [1000, 2000, 3000, 5000, 10000, 15000];
  const st = window.__cert || (window.__cert = {a: 3000});
  const box = $('#amts');
  box.innerHTML = amts.map(a => `<button type="button" aria-pressed="${a === st.a}" data-a="${a}">${money(a)}</button>`).join('');
  const upd = () => { $('#camt').textContent = money(st.a); $$('#amts button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.a === st.a)); $('#cown').value = st.a };
  box.onclick = e => { const b = e.target.closest('[data-a]'); if(b){ st.a = +b.dataset.a; upd() } };
  $('#cown').oninput = e => { const v = +e.target.value.replace(/\D/g, ''); if(v){ st.a = v; $('#camt').textContent = money(v); $$('#amts button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.a === v)) } };
  $('#cto').oninput = e => $('#ctoname').textContent = e.target.value || (en() ? 'for someone special' : 'для особливої людини');
  $('#certf').onsubmit = e => { e.preventDefault(); if(st.a < 1000){ toast(en() ? 'Gift cards start at 1 000 ₴.' : 'Сертифікат від 1 000 ₴.'); return } $('#cok').classList.add('on') };
  upd();
  const calc = () => { const s = +($('#lsum').value.replace(/\D/g, '') || 0); const use = $('#luse').checked && s >= 1000 ? Math.min(s * .3, +($('#lbal').value.replace(/\D/g, '') || 0)) : 0; const cb = (s - use) * .05; $('#lout').innerHTML = `${en() ? 'Bonuses used' : 'Списано бонусів'}: <b>${money(use)}</b><br>${en() ? 'You pay' : 'До сплати'}: <b>${money(s - use)}</b><br>${en() ? 'Cashback earned' : 'Нараховано кешбеку'}: <b style="color:var(--gold)">${Math.round(cb).toLocaleString('uk-UA').replace(/ /g, ' ')} ${en() ? 'bonuses' : 'бонусів'}</b>` };
  ['lsum', 'lbal', 'luse'].forEach(id => $('#' + id).oninput = calc); $('#luse').onchange = calc; calc();
};

P.about = () => {};
P.delivery = () => {};

/* forms marked demo */
function demoForms(){ $$('form[data-demo]').forEach(f => { if(f.dataset.b) return; f.dataset.b = 1; f.addEventListener('submit', e => { e.preventDefault(); const ok = f.querySelector('.ok'); if(ok){ ok.classList.add('on') } else toast(t('sentDemo')) }) }) }

function render(){
  shell(); applyStatic();
  (P[page] || (() => {}))();
  demoForms(); reveal();
  $$('[data-img]').forEach(el => { el.src = BAN[el.dataset.img] || el.src });
  dispatchEvent(new Event('sel:render'));
}
render();
/* sticky header: compact once the page moves */
let compact = null;
const hh = () => { const h = $('#hdr'); if(h) document.documentElement.style.setProperty('--hh', Math.round(h.getBoundingClientRect().height) + 'px') };
const onHdrScroll = () => { const c = scrollY > 60; if(c !== compact){ compact = c; document.body.classList.toggle('scrolled', c); setTimeout(hh, 420) } };
addEventListener('scroll', onHdrScroll, {passive: true}); addEventListener('resize', hh); onHdrScroll(); hh();
}
