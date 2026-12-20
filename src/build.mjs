// Statik site üretici. Kullanım:
//   node src/build.mjs                 -> dist/ (GitHub Pages, temiz URL'ler: /istanbul/kadikoy/kebapci-ustam/)
//   node src/build.mjs --explicit-index -> linkler .../index.html ile biter (dosyadan açma / önizleme)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, categories, foods, menuTypes, cities, venues, slides, chains } from './data/seed.mjs';
import './assets/card.js';

const { esc, tl, icon, venueCard } = globalThis.RGCard;
const SRC = dirname(fileURLToPath(import.meta.url));
const OUT = join(SRC, '..', process.argv.includes('--out') ? process.argv[process.argv.indexOf('--out') + 1] : 'dist');
const EXPLICIT = process.argv.includes('--explicit-index');
// 404 sayfası her derinlikte açılabildiği için kök yolu mutlak verilir (özel alan adında '/')
const SITE_BASE = process.argv.includes('--base') ? process.argv[process.argv.indexOf('--base') + 1] : '/';
const sprite = readFileSync(join(SRC, 'assets/sprite.svg'), 'utf8');
const YEAR = 2026;
// Google Tag Manager: gtm.js sayfa yüklendikten sonra boşta yüklenir, LCP/INP'yi etkilemez
const GTM_ID = 'GTM-NG7SMBRT';
const GTM_HEAD = `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
(function(){function l(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';document.head.appendChild(s);}
function w(){'requestIdleCallback' in window?requestIdleCallback(l,{timeout:2000}):setTimeout(l,1);}
document.readyState==='complete'?w():addEventListener('load',w);})();</script>`;
const GTM_BODY = `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden" title="Google Tag Manager"></iframe></noscript>`;

try { rmSync(OUT, { recursive: true, force: true }); } catch (e) { console.warn('Eski çıktı silinemedi, üzerine yazılıyor:', e.code); }
mkdirSync(OUT, { recursive: true });
cpSync(join(SRC, 'assets'), join(OUT, 'assets'), { recursive: true });

const catName = s => categories.find(c => c.slug === s)?.name || s;
const vUrl = v => `${v.city}/${v.district}/${v.slug}/`;
// {menu} segmenti: kategori, yiyecek ve menü türü aynı ad alanını paylaşır
const menuSlugs = [
  ...categories.map(x => ({ ...x, type: 'kategori', label: x.name })),
  ...foods.map(x => ({ ...x, type: 'yemek', label: x.name })),
  ...menuTypes.map(x => ({ ...x, type: 'menu', label: x.name }))
];
const RESERVED = ['mekanlar', 'isletmeler-icin', 'hakkimizda', 'assets', 'api', '404.html', 'sitemap.xml', 'robots.txt'];
{ // Çakışma kontrolü: aynı URL iki farklı sayfaya gidemez
  const seen = new Map();
  const claim = (url, what) => { if (seen.has(url)) throw new Error(`URL çakışması: /${url} -> ${seen.get(url)} ve ${what}`); seen.set(url, what); };
  RESERVED.forEach(r => claim(r + '/', 'sabit sayfa'));
  for (const c of cities) {
    claim(c.slug + '/', 'şehir ' + c.slug);
    menuSlugs.forEach(m => claim(`${c.slug}/${m.slug}/`, m.type + ' ' + m.slug));
    for (const d of c.districts) {
      claim(`${c.slug}/${d.slug}/`, 'ilçe ' + d.slug);
      menuSlugs.forEach(m => claim(`${c.slug}/${d.slug}/${m.slug}/`, m.type + ' ' + m.slug));
      chains.forEach(z => claim(`${c.slug}/${d.slug}/${z.slug}/`, 'zincir ' + z.slug));
      venues.filter(v => v.city === c.slug && v.district === d.slug).forEach(v => claim(vUrl(v), 'mekan ' + v.slug));
    }
  }
}
const cityOf = s => cities.find(c => c.slug === s);
const sitemap = [];

// Göreli link üretici: her sayfa kendi derinliğine göre ../ ekler
const linker = depth => p => {
  let href = '../'.repeat(depth) + p;
  if (EXPLICIT && (p === '' || p.endsWith('/'))) href += 'index.html';
  return href || './';
};

function write(path, html) {
  const file = join(OUT, path.endsWith('/') || path === '' ? path + 'index.html' : path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

function layout({ path, title, desc, body, jsonld, preset, noindex, kind = 'page' }) {
  const depth = path.split('/').filter(Boolean).length - (path.endsWith('/') || path === '' ? 0 : 1);
  const L = noindex ? (p => SITE_BASE + p) : linker(depth);
  if (!noindex) sitemap.push(path);
  const canonical = site.domain + '/' + path;
  const header = `
<div class="demo-note">Faz 1 tasarım önizlemesi · mekanlar, fiyatlar ve telefonlar örnek veridir${EXPLICIT ? ` · <a href="${L('mobil-onizleme.html')}" style="text-decoration:underline">Mobil uygulama görünümü</a>` : ''}</div>
<header class="top"><div class="wrap">
  <a class="brand" href="${L('')}" aria-label="${site.name} ana sayfa"><img src="${L('assets/chef.webp')}" alt="" width="75" height="44" fetchpriority="low"><div><b>Restorandan</b><span>Gelsin</span></div></a>
  <button class="loc" type="button" data-open="locm">${icon('i-pin')}<span class="t" data-loc-label>Konum seç</span>${icon('i-down')}</button>
  <form class="search" action="${L('mekanlar/')}" role="search" data-search>${icon('i-search')}<input name="q" type="search" placeholder="Mekan, yemek veya mutfak ara" aria-label="Ara"></form>
  <nav class="nav"><a class="link" href="${L('mekanlar/')}">Mekanlar</a><a class="link" href="${L('istanbul/kampanyali/')}">Kampanyalar</a>
  <a class="btn" href="${L('isletmeler-icin/')}" aria-label="İşletmeler için">${icon('i-store')}<span class="t">İşletmeler için</span></a></nav>
</div>
<div class="appbar">
  <button class="aloc" type="button" data-open="locm"><small>Teslimat adresi</small><b>${icon('i-pin')}<span data-loc-label>Konum seç</span>${icon('i-down')}</b></button>
  <a class="achef" href="${L('')}" aria-label="${site.name} ana sayfa"><img src="${L('assets/chef.webp')}" alt="" width="75" height="44" fetchpriority="low"></a>
</div>
<div class="msearch"><form class="search" action="${L('mekanlar/')}" role="search" data-search>${icon('i-search')}<input name="q" type="search" placeholder="Mekan, yemek veya mutfak ara" aria-label="Ara"></form></div>
</header>`;
  const footer = `
<footer class="foot"><div class="wrap">
  <div class="cols">
    <div><a class="brand" href="${L('')}"><img src="${L('assets/chef.webp')}" alt="" width="75" height="44" fetchpriority="low"><div><b>Restorandan</b><span>Gelsin</span></div></a>
      <p>Tüketici ile restoranı en hızlı ve en düşük maliyetle buluşturan yerel yemek platformu.</p>
      <p>${icon('i-phone')} ${site.phone}</p></div>
    <div><h2 class="fh">Şehirler</h2><ul>${cities.map(c => `<li><a href="${L(`${c.slug}/`)}">${c.name}</a></li>`).join('')}</ul></div>
    <div><h2 class="fh">İstanbul'da popüler</h2><ul>${popular('istanbul').map(([n, p]) => `<li><a href="${L(p)}">${n}</a></li>`).join('')}</ul></div>
    <div><h2 class="fh">Zincir restoranlar</h2><ul>${chainLinks().map(([n, p]) => `<li><a href="${L(p)}">${n}</a></li>`).join('')}</ul></div>
    <div><h2 class="fh">Kurumsal</h2><ul><li><a href="${L('hakkimizda/')}">Hakkımızda</a></li><li><a href="${L('isletmeler-icin/')}">Mekanını ekle</a></li><li><a href="${L('mekanlar/')}">Tüm mekanlar</a></li></ul></div>
  </div>
  <div class="legal"><span>© ${YEAR} ${site.name}</span><span>Siparişler doğrudan restorana WhatsApp ile iletilir.</span></div>
</div></footer>`;
  const locModal = `
<div class="modal" id="locm" role="dialog" aria-modal="true" aria-labelledby="locm-t"><div class="mbox">
  <div class="mh"><h2 id="locm-t">Nereye sipariş vereceksin?</h2><button class="icon-btn" type="button" data-close aria-label="Kapat">${icon('i-x')}</button></div>
  ${cities.map(c => `<div><h3>${c.name}</h3><div class="chips" style="margin-top:8px"><a class="chip sm" href="${L(`${c.slug}/`)}" data-setloc="${c.slug}|">Tüm ${c.name}</a>${c.districts.map(d => `<a class="chip sm" href="${L(`${c.slug}/${d.slug}/`)}" data-setloc="${c.slug}|${d.slug}">${d.name}</a>`).join('')}</div></div>`).join('')}
</div></div>`;
  return `<!DOCTYPE html>
<html lang="tr"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="claude:search" content="Restorandan Gelsin yemek sipariş platformunun tasarım önizlemesi. Kendi kuryesi olan restoranlar şehir, kategori, menü ve yemeğe göre filtrelenir; mekan sayfasında ürünler sepete eklenir ve sipariş WhatsApp ile restorana gönderilir. Yemeksepeti benzeri pembe ve mürdüm renkli bir arayüz.">
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canonical}">
<meta name="theme-color" content="#4a1942">
<link rel="icon" href="${L('assets/chef.webp')}">
<link rel="manifest" href="${L('manifest.webmanifest')}">
<link rel="apple-touch-icon" href="${L('assets/icon-180.png')}">
<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Gelsin"><meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="preload" href="${L('assets/fonts/fredoka-latin-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${L('assets/fonts/nunito-latin-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${L('assets/styles.css')}">
${EXPLICIT ? '' : GTM_HEAD}
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head><body class="pg-${kind}" data-base="${noindex ? SITE_BASE : '../'.repeat(depth)}" data-explicit="${EXPLICIT ? 1 : 0}"${preset ? ` data-preset='${esc(JSON.stringify(preset))}'` : ''}>
${EXPLICIT ? '' : GTM_BODY}
${sprite}
${header}
<main>${body(L)}</main>
${footer}
${locModal}
<nav class="tabbar" aria-label="Uygulama menüsü">
  <a href="${L('')}"${kind === 'home' ? ' aria-current="page"' : ''}>${icon('i-home')}<span>Keşfet</span></a>
  <a href="${L('mekanlar/')}"${kind === 'list' && !path.endsWith('kampanyali/') ? ' aria-current="page"' : ''}>${icon('i-search')}<span>Ara</span></a>
  <a href="${L('istanbul/kampanyali/')}"${path.endsWith('kampanyali/') ? ' aria-current="page"' : ''}>${icon('i-tag')}<span>Kampanyalar</span></a>
  <a href="${L('mekanlar/')}" data-tabcart${kind === 'venue' ? ' aria-current="page"' : ''}>${icon('i-bag')}<b class="tb-badge" hidden></b><span>Sepet</span></a>
  <button type="button" data-open="morem">${icon('i-grid')}<span>Daha fazla</span></button>
</nav>
<div class="modal sheet" id="morem" role="dialog" aria-modal="true" aria-labelledby="morem-t"><div class="mbox">
  <div class="mh"><h2 id="morem-t">Daha fazla</h2><button class="icon-btn" type="button" data-close aria-label="Kapat">${icon('i-x')}</button></div>
  <div class="mlist">
    <a href="${L('isletmeler-icin/')}">${icon('i-store')}<span><b>Mekanını ekle</b><small>Restoranlar için ücretsiz listeleme</small></span>${icon('i-right')}</a>
    <a href="${L('mekanlar/')}">${icon('i-search')}<span><b>Tüm mekanlar</b><small>Filtreleyerek ara</small></span>${icon('i-right')}</a>
    <a href="${L('hakkimizda/')}">${icon('i-home')}<span><b>Hakkımızda</b><small>${site.name} nedir?</small></span>${icon('i-right')}</a>
  </div>
  <h3>Şehirler</h3><div class="chips">${cities.map(c => `<a class="chip sm" href="${L(`${c.slug}/`)}">${c.name}</a>`).join('')}</div>
</div></div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script defer src="${L('assets/card.js')}"></script>
<script defer src="${L('assets/data.js')}"></script>
<script defer src="${L('assets/app.js')}"></script>
</body></html>`;
}

// ---------- Ana sayfa ----------
const featured = venues.filter(v => v.featured);
const deals = venues.flatMap(v => v.sections.flatMap(s => s.items).filter(i => i.oldPrice).map(i => ({ ...i, v }))).slice(0, 12);
const crumbJson = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.domain + '/' + p })) });

const slideArt = (s, L) => s.art === 'logo'
  ? `<img src="${L('assets/logo-sticker.webp')}" alt="Restorandan Gelsin: yemek kapınızda, sıcak ve taze" width="332" height="422" fetchpriority="high">`
  : `<div class="plate">${s.art.map(a => icon(a, '')).join('')}</div>`;

write('', layout({
  path: '', kind: 'home',
  title: `${site.name} | Mahallendeki restoranlardan online yemek siparişi`,
  desc: 'Kendi kuryesi olan restoranları şehir, kategori ve yemeğe göre keşfet. Menüleri ve fiyatları gör, siparişini WhatsApp ile doğrudan restorana gönder.',
  jsonld: { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.domain + '/', potentialAction: { '@type': 'SearchAction', target: site.domain + '/mekanlar/?q={q}', 'query-input': 'required name=q' } },
  body: L => `
<section class="hero" aria-roledescription="carousel" aria-label="Öne çıkanlar">
  <div class="slides" data-slider>
  ${slides.map((s, i) => `<div class="slide" style="--sbg:${s.bg};--sac:${s.accent}" aria-label="${i + 1} / ${slides.length}"><div class="wrap">
    <div>${i === 0 ? `<h1>${s.title}</h1>` : `<h2>${s.title}</h2>`}<p>${s.text}</p>
    ${i === 0 ? `<form class="hsearch" action="${L('mekanlar/')}" data-hsearch><select name="sehir" aria-label="Şehir"><option value="">Tüm şehirler</option>${cities.map(c => `<option value="${c.slug}">${c.name}</option>`).join('')}</select><input name="q" type="search" placeholder="Ne yemek istersin?" aria-label="Yemek ara"><button class="btn" type="submit">${icon('i-search')}<span>Ara</span></button></form><a class="btn light m-only" href="${L(s.href)}">${s.cta}${icon('i-right')}</a>`
      : `<a class="btn light" href="${L(s.href)}">${s.cta}${icon('i-right')}</a>`}
    </div><div class="art">${slideArt(s, L)}</div></div></div>`).join('')}
  </div>
  <div class="dots" data-dots>${slides.map((_, i) => `<button type="button" aria-label="Slayt ${i + 1}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('')}</div>
  <div class="arrows"><button class="icon-btn" type="button" data-prev aria-label="Önceki">${icon('i-left')}</button><button class="icon-btn" type="button" data-next aria-label="Sonraki">${icon('i-right')}</button></div>
</section>

<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2>Canın ne çekiyor?</h2><p class="muted">Kategorilere göre mekanları keşfet</p></div><a class="more" href="${L('mekanlar/')}">Tümü</a></div>
  <div class="rail">${categories.map(c => `<a class="cat" href="${L('mekanlar/')}?kategori=${c.slug}" data-menu="${c.slug}" style="--tint:${c.tint}"><div class="bub">${icon(c.icon, '')}</div>${c.name}</a>`).join('')}</div>
</div></section>

<section class="sec soft"><div class="wrap">
  <div class="sec-head"><div><h2>Kampanyalı menüler</h2><p class="muted">Restoranların kendi belirlediği fırsat menüleri</p></div>
  <div class="ctrl"><a class="more" href="${L('istanbul/kampanyali/')}">Tümü</a><button class="icon-btn" type="button" data-rail-prev aria-label="Geri">${icon('i-left')}</button><button class="icon-btn" type="button" data-rail-next aria-label="İleri">${icon('i-right')}</button></div></div>
  <div class="rail" data-rail>${deals.map(d => `<a class="mcard" href="${L(vUrl(d.v))}#menuler" style="--vc:${d.v.color}"><div class="thumb">${icon(d.v.icon, '')}</div><div><h3>${esc(d.name)}</h3><small>${esc(d.v.name)} · ${esc(d.v.districtName)}</small><div class="price">${tl(d.price)}<s>${tl(d.oldPrice)}</s></div></div></a>`).join('')}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2>Öne çıkan mekanlar</h2><p class="muted">Kendi kuryesiyle hızlı teslimat yapan, en sevilen restoranlar</p></div>
  <div class="ctrl"><button class="icon-btn" type="button" data-rail-prev aria-label="Geri">${icon('i-left')}</button><button class="icon-btn" type="button" data-rail-next aria-label="İleri">${icon('i-right')}</button></div></div>
  <div class="rail" data-rail>${featured.map(v => venueCard(v, L, catName)).join('')}</div>
</div></section>

<section class="sec soft"><div class="wrap">
  <div class="sec-head"><div><h2>Şehirler</h2><p class="muted">Şehrini ve ilçeni seç, yakınındaki mekanları gör</p></div></div>
  <div class="cities">${cities.map(c => `<div class="city" style="--cc:${c.color}"><a href="${L(`${c.slug}/`)}"><h3>${c.name}</h3><div class="n">${venues.filter(v => v.city === c.slug).length} mekan</div></a>
    <div class="ds">${c.districts.map(d => `<a href="${L(`${c.slug}/${d.slug}/`)}">${d.name}</a>`).join('')}</div></div>`).join('')}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2>Popüler yemekler</h2><p class="muted">Aradığın yemeği yapan mekanları bul</p></div></div>
  <div class="chips">${foods.map(f => `<a class="chip" href="${L('mekanlar/')}?yemek=${f.slug}" data-menu="${f.slug}">${icon(f.icon, '')}${f.name}</a>`).join('')}</div>
</div></section>

<section class="sec soft"><div class="wrap">
  <div class="sec-head"><div><h2>Nasıl çalışır?</h2><p class="muted">Aracı yok, ek komisyon yok: siparişin doğrudan restorana gider</p></div></div>
  <div class="steps">
    <div class="step"><div class="ic">${icon('i-search')}</div><h3>Mekanını bul</h3><p>Şehir, kategori, menü ya da yemeğe göre filtrele.</p></div>
    <div class="step"><div class="ic">${icon('i-bag')}</div><h3>Sepetini doldur</h3><p>Menüleri ve ürünleri güncel fiyatlarıyla sepete ekle.</p></div>
    <div class="step"><div class="ic">${icon('i-wa')}</div><h3>WhatsApp ile gönder</h3><p>Sepetin ve adresin hazır mesaj olarak restorana gider.</p></div>
    <div class="step"><div class="ic">${icon('i-bike')}</div><h3>Kapında öde</h3><p>Restoranın kendi kuryesi getirir, nakit ya da kartla ödersin.</p></div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2>Tüm mekanlar</h2><p class="muted">${venues.length} restoran, ${cities.length} şehir</p></div><a class="more" href="${L('mekanlar/')}">Filtrele</a></div>
  <div class="grid">${venues.slice(0, 8).map(v => venueCard(v, L, catName)).join('')}</div>
</div></section>

<section class="cta"><div class="wrap">
  <div><h2>Restoranın mı var? Siparişleri doğrudan al.</h2>
  <p>Mekanını listele, menünü ve fiyatlarını yayınla. Siparişler WhatsApp hattına gelsin, kendi kuryenle teslim et.</p>
  <ul><li>${icon('i-check')}Ücretsiz listeleme</li><li>${icon('i-check')}Sipariş başına komisyon yok</li><li>${icon('i-check')}Google'da görünür mekan sayfası</li></ul></div>
  <a class="btn light" href="${L('isletmeler-icin/')}">Mekanını ekle${icon('i-right')}</a>
</div></section>`
}));

// ---------- Listeleme sayfaları ----------
function filterVenues(p) {
  return venues.filter(v => (!p.sehir || v.city === p.sehir) && (!p.ilce || v.district === p.ilce) &&
    (!p.kategori || v.categories.includes(p.kategori)) && (!p.yemek || v.foods.includes(p.yemek)) && (!p.menu || v.menus.includes(p.menu)) && (!p.zincir || v.chain === p.zincir));
}

function listing({ path, title, desc, h1, intro, crumbs, preset, seo }) {
  const list = filterVenues(preset);
  write(path, layout({
    path, title, desc, preset, kind: 'list',
    jsonld: [crumbJson(crumbs), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: list.map((v, i) => ({ '@type': 'ListItem', position: i + 1, url: `${site.domain}/${vUrl(v)}` })) }],
    body: L => `
<section class="phead"><div class="wrap">
  <nav class="crumbs" aria-label="Sayfa yolu">${crumbs.map(([n, p], i) => i === crumbs.length - 1 ? `<span>${n}</span>` : `${i ? '<span></span>' : ''}<a href="${L(p)}">${n}</a>`).join('')}</nav>
  <h1>${h1}</h1><p>${intro}</p>
</div></section>
<div class="wrap listing">
  <div class="drawer-bg" data-fclose></div>
  <aside class="filters" id="filters" aria-label="Filtreler">
    <span class="handle" aria-hidden="true"></span>
    <div class="fhead"><h2>Filtrele</h2><button class="linkbtn" type="button" data-freset>Temizle</button></div>
    <input type="search" id="f-q" placeholder="Mekan veya yemek ara" aria-label="Mekan veya yemek ara">
    <div><h3>Konum</h3><div class="two">
      <select id="f-sehir" aria-label="Şehir"><option value="">Tüm şehirler</option>${cities.map(c => `<option value="${c.slug}">${c.name}</option>`).join('')}</select>
      <select id="f-ilce" aria-label="İlçe"><option value="">Tüm ilçeler</option></select></div></div>
    <div><h3>Kategori</h3><div data-group="kategori">${categories.map(c => `<label class="opt"><input type="checkbox" value="${c.slug}">${icon(c.icon, '')}${c.name}<span class="c" data-count></span></label>`).join('')}</div></div>
    <div><h3>Menü</h3><div data-group="menu">${menuTypes.map(m => `<label class="opt"><input type="checkbox" value="${m.slug}">${m.name}<span class="c" data-count></span></label>`).join('')}</div></div>
    <div><h3>Yiyecek</h3><div data-group="yemek">${foods.map(f => `<label class="opt"><input type="checkbox" value="${f.slug}">${icon(f.icon, '')}${f.name}<span class="c" data-count></span></label>`).join('')}</div></div>
    <div><h3>Teslimat</h3>
      <label class="opt"><input type="checkbox" id="f-free">Ücretsiz teslimat</label>
      <label class="opt"><input type="checkbox" id="f-fast">30 dk ve altı</label>
      <select id="f-min" aria-label="Minimum sipariş"><option value="">Minimum sipariş: hepsi</option><option value="150">150 ₺ ve altı</option><option value="200">200 ₺ ve altı</option><option value="300">300 ₺ ve altı</option></select></div>
    <button class="btn block fbtn" type="button" data-fclose>Sonuçları göster</button>
  </aside>
  <section>
    <div class="qbar" role="toolbar" aria-label="Hızlı filtreler"><button class="chip sm" type="button" data-fopen>${icon('i-filter')}Filtrele<b data-fcount></b></button><button class="chip sm" type="button" data-quick="free" aria-pressed="false">Ücretsiz teslimat</button><button class="chip sm" type="button" data-quick="fast" aria-pressed="false">30 dk ve altı</button><button class="chip sm" type="button" data-quick="kampanyali" aria-pressed="false">Kampanyalı</button><button class="chip sm" type="button" data-quick="rating" aria-pressed="false">Puanı yüksek</button></div>
    <div class="toolbar"><span class="count" data-count-total>${list.length} mekan</span>
      <div style="display:flex;gap:8px"><button class="btn ghost fbtn" type="button" data-fopen>${icon('i-filter')}Filtrele</button>
      <select id="f-sort" aria-label="Sırala"><option value="">Önerilen</option><option value="rating">Puana göre</option><option value="eta">Teslimat süresi</option><option value="min">Minimum sipariş</option></select></div></div>
    <div class="active" data-active></div>
    <div class="grid" data-results>${list.map(v => venueCard(v, L, catName)).join('')}</div>
    <div class="empty" data-empty hidden>${icon('tencere', '')}<h3>Bu filtrelere uyan mekan bulamadık</h3><p class="muted">Filtrelerden birkaçını kaldırmayı dene.</p><button class="btn" type="button" data-freset>Filtreleri temizle</button></div>
    ${(seo || []).filter(g => g.links.length).map(g => `<div class="seo-links"><h2>${g.title}</h2><div class="chips">${g.links.map(([n, p]) => `<a class="chip sm" href="${L(p)}">${esc(n)}</a>`).join('')}</div></div>`).join('')}
  </section>
</div>`
  }));
}


// Sayfa kümesi: yalnızca en az bir mekanı olan kombinasyonlar üretilir (boş/ince sayfa yok)
function has(p) { return filterVenues(p).length > 0; }
var menuTitle = (m, c, d) => {
  const where = d ? `${c.name} ${d.name}` : c.name;
  if (m.type === 'menu') return { h1: `${where} ${m.label.toLocaleLowerCase('tr')}`, title: `${where} ${m.label.toLocaleLowerCase('tr')} ve fiyatları`, intro: `${where} bölgesinde ${m.label.toLocaleLowerCase('tr')} sunan restoranlar.` };
  return { h1: `${where} ${m.label.toLocaleLowerCase('tr')} siparişi`, title: `${where} ${m.label} siparişi, en iyi ${m.label.toLocaleLowerCase('tr')} mekanları`, intro: `${where} bölgesine ${m.label.toLocaleLowerCase('tr')} paket servisi yapan restoranlar.` };
};
function menusIn(c, d) { return menuSlugs.filter(m => has({ sehir: c.slug, ilce: d?.slug, [m.type]: m.slug })); }
function popular(city) { const c = cityOf(city); return menusIn(c).filter(m => m.type !== 'menu').slice(0, 7).map(m => [`${c.name} ${m.label}`, `${c.slug}/${m.slug}/`]); }
function chainLinks() { return venues.filter(v => v.chain).reduce((a, v) => { const u = `${v.city}/${v.district}/${v.chain}/`; if (!a.some(x => x[1] === u)) a.push([`${chains.find(z => z.slug === v.chain).name} ${v.districtName}`, u]); return a; }, []).slice(0, 7); }

listing({
  path: 'mekanlar/', title: `Tüm restoranlar ve menüler | ${site.name}`,
  desc: 'Kendi kuryesi olan tüm restoranları şehir, ilçe, kategori, menü ve yemeğe göre filtrele.',
  h1: 'Tüm mekanlar', intro: 'Şehrini, canının çektiği yemeği ya da menü türünü seç.', crumbs: [['Ana sayfa', ''], ['Mekanlar', 'mekanlar/']], preset: {},
  seo: [{ title: 'Şehirlere göre', links: cities.map(c => [c.name, `${c.slug}/`]) }]
});
for (const c of cities) {
  const cityMenus = menusIn(c);
  // /{sehir}/
  listing({
    path: `${c.slug}/`, title: `${c.name} restoranları, online yemek siparişi | ${site.name}`,
    desc: `${c.name}'daki kendi kuryesi olan restoranların menüleri ve fiyatları. Siparişini WhatsApp ile doğrudan restorana ver.`,
    h1: `${c.name} restoranları`, intro: `${c.name} genelinde paket servis yapan mekanlar.`,
    crumbs: [['Ana sayfa', ''], [c.name, `${c.slug}/`]], preset: { sehir: c.slug },
    seo: [{ title: `${c.name} ilçeleri`, links: c.districts.filter(d => has({ sehir: c.slug, ilce: d.slug })).map(d => [`${d.name} restoranları`, `${c.slug}/${d.slug}/`]) },
      { title: `${c.name}'da ne yemek istersin?`, links: cityMenus.map(m => [m.label, `${c.slug}/${m.slug}/`]) }]
  });
  // /{sehir}/{menu}/
  for (const m of cityMenus) {
    const t = menuTitle(m, c);
    listing({
      path: `${c.slug}/${m.slug}/`, title: `${t.title} | ${site.name}`, desc: `${t.intro} Menüleri, fiyatları ve teslimat sürelerini karşılaştır.`,
      h1: t.h1, intro: t.intro, crumbs: [['Ana sayfa', ''], [c.name, `${c.slug}/`], [m.label, `${c.slug}/${m.slug}/`]], preset: { sehir: c.slug, [m.type]: m.slug },
      seo: [{ title: `İlçelere göre ${m.label.toLocaleLowerCase('tr')}`, links: c.districts.filter(d => has({ sehir: c.slug, ilce: d.slug, [m.type]: m.slug })).map(d => [`${d.name} ${m.label}`, `${c.slug}/${d.slug}/${m.slug}/`]) },
        { title: `${c.name}'da diğer seçenekler`, links: cityMenus.filter(x => x !== m).map(x => [x.label, `${c.slug}/${x.slug}/`]) }]
    });
  }
  for (const d of c.districts) {
    if (!has({ sehir: c.slug, ilce: d.slug })) continue;
    const dMenus = menusIn(c, d);
    const dChains = chains.filter(z => venues.some(v => v.chain === z.slug && v.city === c.slug && v.district === d.slug));
    // /{sehir}/{ilce}/
    listing({
      path: `${c.slug}/${d.slug}/`, title: `${d.name} restoranları, ${c.name} yemek siparişi | ${site.name}`,
      desc: `${c.name} ${d.name}'deki restoranların menüleri, fiyatları ve teslimat süreleri.`,
      h1: `${d.name} restoranları`, intro: `${c.name}, ${d.name} bölgesine paket servis yapan mekanlar.`,
      crumbs: [['Ana sayfa', ''], [c.name, `${c.slug}/`], [d.name, `${c.slug}/${d.slug}/`]], preset: { sehir: c.slug, ilce: d.slug },
      seo: [{ title: `${d.name}'de ne yemek istersin?`, links: dMenus.map(m => [m.label, `${c.slug}/${d.slug}/${m.slug}/`]) },
        ...(dChains.length ? [{ title: `${d.name}'deki zincir restoranlar`, links: dChains.map(z => [z.name, `${c.slug}/${d.slug}/${z.slug}/`]) }] : []),
        { title: `${c.name}'daki diğer ilçeler`, links: c.districts.filter(x => x !== d && has({ sehir: c.slug, ilce: x.slug })).map(x => [x.name, `${c.slug}/${x.slug}/`]) }]
    });
    // /{sehir}/{ilce}/{menu}/
    for (const m of dMenus) {
      const t = menuTitle(m, c, d);
      listing({
        path: `${c.slug}/${d.slug}/${m.slug}/`, title: `${t.title} | ${site.name}`, desc: `${t.intro} Menüleri, fiyatları ve teslimat sürelerini karşılaştır.`,
        h1: t.h1, intro: t.intro, crumbs: [['Ana sayfa', ''], [c.name, `${c.slug}/`], [d.name, `${c.slug}/${d.slug}/`], [m.label, `${c.slug}/${d.slug}/${m.slug}/`]],
        preset: { sehir: c.slug, ilce: d.slug, [m.type]: m.slug },
        seo: [{ title: `${d.name}'de diğer seçenekler`, links: dMenus.filter(x => x !== m).map(x => [x.label, `${c.slug}/${d.slug}/${x.slug}/`]) },
          { title: `${c.name} geneli`, links: [[`${c.name} ${m.label}`, `${c.slug}/${m.slug}/`]] }]
      });
    }
    // /{sehir}/{ilce}/{zincir}/
    for (const z of dChains) {
      const others = venues.filter(v => v.chain === z.slug && !(v.city === c.slug && v.district === d.slug));
      listing({
        path: `${c.slug}/${d.slug}/${z.slug}/`, title: `${z.name} ${d.name} şubeleri, menü ve fiyatlar | ${site.name}`,
        desc: `${z.name} ${c.name} ${d.name} şubeleri, menüsü ve fiyatları. WhatsApp ile doğrudan şubeye sipariş ver.`,
        h1: `${z.name} ${d.name} şubeleri`, intro: `${z.name} zincirinin ${d.name} bölgesine servis yapan şubeleri. Sana en yakın şubeyi seç.`,
        crumbs: [['Ana sayfa', ''], [c.name, `${c.slug}/`], [d.name, `${c.slug}/${d.slug}/`], [z.name, `${c.slug}/${d.slug}/${z.slug}/`]],
        preset: { sehir: c.slug, ilce: d.slug, zincir: z.slug },
        seo: others.length ? [{ title: `${z.name} diğer şubeler`, links: others.map(v => [`${v.name} (${v.districtName})`, vUrl(v)]) }] : null
      });
    }
  }
}

// ---------- Mekan detay ----------
for (const v of venues) {
  const c = cityOf(v.city);
  const path = vUrl(v);
  const chain = v.chain && chains.find(z => z.slug === v.chain);
  const similar = venues.filter(x => x !== v && (x.city === v.city || x.categories.some(k => v.categories.includes(k)))).slice(0, 4);
  const vdata = { slug: v.slug, path: vUrl(v), name: v.name, whatsapp: v.whatsapp, minOrder: v.minOrder, deliveryFee: v.deliveryFee, city: v.cityName, district: v.districtName,
    items: Object.fromEntries(v.sections.flatMap(s => s.items).map(i => [i.id, { n: i.name, p: i.price }])) };
  const crumbs = [['Ana sayfa', ''], [c.name, `${c.slug}/`], [v.districtName, `${c.slug}/${v.district}/`], ...(chain ? [[chain.name, `${c.slug}/${v.district}/${chain.slug}/`]] : []), [v.name, path]];
  write(path, layout({
    path, kind: 'venue', title: `${v.name}, ${v.districtName} menü ve fiyatları | ${site.name}`,
    desc: `${v.name} (${v.districtName}, ${v.cityName}) menüsü ve güncel fiyatları. ${v.eta[0]}-${v.eta[1]} dk teslimat, minimum sipariş ${tl(v.minOrder)}. WhatsApp ile sipariş ver.`,
    jsonld: [crumbJson(crumbs), {
      '@context': 'https://schema.org', '@type': 'Restaurant', name: v.name, ...(chain ? { brand: { '@type': 'Brand', name: chain.name } } : {}), url: site.domain + '/' + path, telephone: v.phone,
      servesCuisine: v.categories.map(catName), priceRange: '₺₺', openingHours: 'Mo-Su ' + v.hours.replace(/\s/g, ''),
      address: { '@type': 'PostalAddress', streetAddress: v.address, addressLocality: v.districtName, addressRegion: v.cityName, addressCountry: 'TR' },
      aggregateRating: { '@type': 'AggregateRating', ratingValue: v.rating, reviewCount: v.reviews },
      hasMenu: { '@type': 'Menu', hasMenuSection: v.sections.map(s => ({ '@type': 'MenuSection', name: s.name, hasMenuItem: s.items.map(i => ({ '@type': 'MenuItem', name: i.name, description: i.desc, offers: { '@type': 'Offer', price: i.price, priceCurrency: 'TRY' } })) })) }
    }],
    body: L => `
<section class="vhero" style="--vc:${v.color}"><div class="wrap">
  <nav class="crumbs" aria-label="Sayfa yolu">${crumbs.map(([n, p], i) => i === crumbs.length - 1 ? `<span>${esc(n)}</span>` : `${i ? '<span></span>' : ''}<a href="${L(p)}">${esc(n)}</a>`).join('')}</nav>
  ${icon(v.icon, 'art')}
  <div class="vtop"><a class="icon-btn" href="${L(`${c.slug}/${v.district}/`)}" data-back aria-label="Geri">${icon('i-left')}</a><button class="icon-btn" type="button" data-share aria-label="Paylaş">${icon('i-share')}</button></div>
</div></section>
<div class="vbar" aria-hidden="true"><a class="icon-btn" href="${L(`${c.slug}/${v.district}/`)}" data-back tabindex="-1" aria-label="Geri">${icon('i-left')}</a><b>${esc(v.name)}</b><button class="icon-btn" type="button" data-share tabindex="-1" aria-label="Paylaş">${icon('i-share')}</button></div>
<div class="wrap" style="--vc:${v.color}">
  <div class="vinfo">
    <div class="vlogo" aria-hidden="true">${esc(v.name[0])}</div>
    <div><h1>${esc(v.name)}</h1>
      <div class="tags">${v.categories.map(catName).join(' · ')} · ${esc(v.districtName)}, ${esc(v.cityName)}</div>
      <div class="facts">
        <div class="fact">${icon('i-star')}<div><b>${String(v.rating).replace('.', ',')}</b><small>${v.reviews} değerlendirme</small></div></div>
        <div class="fact">${icon('i-clock')}<div><b>${v.eta[0]}-${v.eta[1]} dk</b><small>Teslimat süresi</small></div></div>
        <div class="fact">${icon('i-bag')}<div><b>${tl(v.minOrder)}</b><small>Minimum sipariş</small></div></div>
        <div class="fact">${icon('i-bike')}<div><b>${v.deliveryFee ? tl(v.deliveryFee) : 'Ücretsiz'}</b><small>Kendi kuryesi</small></div></div>
        <div class="fact">${icon('i-wallet')}<div><b>Kapıda ödeme</b><small>Nakit · Kart</small></div></div>
      </div></div>
    <div class="acts"><a class="btn ghost" href="#bilgi">${icon('i-store')}Mekan bilgileri</a><span class="btn ghost" title="${esc(v.phone)}">${icon('i-phone')}${esc(v.phone)}</span></div>
  </div>
  <div class="vlayout">
    <div>
      <nav class="tabs" data-tabs aria-label="Menü bölümleri">${v.sections.map((s, i) => `<a href="#${s.slug}"${i ? '' : ' class="on"'}>${esc(s.name)}</a>`).join('')}</nav>
      <label class="menu-search">${icon('i-search')}<input type="search" id="msearch" placeholder="${esc(v.name)} menüsünde ara"></label>
      ${v.sections.map(s => `<section class="msec" id="${s.slug}"><h2>${esc(s.name)}</h2><div class="items">
        ${s.items.map(i => `<article class="item" data-id="${i.id}" data-name="${esc(i.name.toLocaleLowerCase('tr'))}"><div>
          ${i.menus.length ? `<div class="tagline">${i.menus.map(m => `<span>${esc(menuTypes.find(x => x.slug === m).name)}</span>`).join('')}</div>` : ''}
          <h3>${esc(i.name)}</h3><p>${esc(i.desc)}</p><div class="price">${tl(i.price)}${i.oldPrice ? `<s>${tl(i.oldPrice)}</s>` : ''}</div></div>
          <div class="pic">${icon(i.icon, '')}<span data-ctl><button class="add" type="button" aria-label="${esc(i.name)} sepete ekle">${icon('i-plus')}</button></span></div></article>`).join('')}
      </div></section>`).join('')}
      <section class="info-card" id="bilgi">
        <div><h3>Hakkında</h3><p>${esc(v.description)}</p></div>
        <div><h3>Adres</h3><p>${esc(v.address)}</p></div>
        <div><h3>Çalışma saatleri</h3><p>Her gün ${esc(v.hours)}</p></div>
        <div><h3>Ödeme ve teslimat</h3><p>${v.payment.join(', ')}. Teslimatı mekanın kendi kuryesi yapar.</p></div>
      </section>
    </div>
    <aside class="cart" id="cart" aria-label="Sepet">
      <span class="handle" aria-hidden="true"></span>
      <div style="display:flex;justify-content:space-between;align-items:center"><h2>${icon('i-bag')}Sepetim</h2><button class="icon-btn fbtn" type="button" data-cclose aria-label="Sepeti kapat" style="box-shadow:none;background:var(--soft)">${icon('i-x')}</button></div>
      <div data-cart-body></div>
    </aside>
  </div>
  ${similar.length ? `<section class="sec" style="padding-top:0"><div class="sec-head"><h2>Benzer mekanlar</h2></div><div class="grid">${similar.map(x => venueCard(x, L, catName)).join('')}</div></section>` : ''}
</div>
<div class="sheet-bg" data-cclose></div>
<div class="cbar hide" data-cbar><button class="btn" type="button" data-copen><span>${icon('i-bag')} Sepeti gör (<b data-cbar-n>0</b>)</span><b data-cbar-t>0 ₺</b></button></div>
<div class="modal sheet full" id="checkout" role="dialog" aria-modal="true" aria-labelledby="co-t"><form class="mbox" data-checkout novalidate>
  <div class="mh"><h2 id="co-t">Siparişi tamamla</h2><button class="icon-btn" type="button" data-close aria-label="Kapat">${icon('i-x')}</button></div>
  <p class="muted" style="margin:0">Sepetin ve adres bilgin hazır bir mesaj olarak <b>${esc(v.name)}</b> WhatsApp hattına gönderilir. Ödemeyi teslimatta yaparsın.</p>
  <div class="row2"><div class="field"><label for="co-name">Ad soyad</label><input id="co-name" name="name" autocomplete="name" required><span class="err">Adını yaz</span></div>
  <div class="field"><label for="co-tel">Telefon</label><input id="co-tel" name="tel" type="tel" autocomplete="tel" placeholder="05xx xxx xx xx" required><span class="err">Geçerli bir telefon yaz</span></div></div>
  <div class="row2"><div class="field"><label for="co-city">İl / İlçe</label><input id="co-city" name="city" value="${esc(v.districtName)}, ${esc(v.cityName)}" readonly></div>
  <div class="field"><label for="co-hood">Mahalle</label><input id="co-hood" name="hood" autocomplete="address-level3"></div></div>
  <div class="field"><label for="co-addr">Açık adres</label><textarea id="co-addr" name="addr" autocomplete="street-address" placeholder="Sokak, bina no, kat, daire" required></textarea><span class="err">Adresini yaz</span></div>
  <div class="field"><label for="co-note">Sipariş notu</label><input id="co-note" name="note" placeholder="Zili çalmayın, acısız olsun..."></div>
  <div class="field"><label>Ödeme yöntemi</label><div class="pay"><label><input type="radio" name="pay" value="Kapıda nakit" checked>Kapıda nakit</label><label><input type="radio" name="pay" value="Kapıda kredi kartı">Kapıda kart</label></div></div>
  <details><summary class="muted" style="cursor:pointer;font-weight:700">Gönderilecek mesajı gör</summary><div class="preview" data-preview></div></details>
  <button class="btn wa block" type="submit" style="min-height:54px;font-size:18px">${icon('i-wa')}WhatsApp ile siparişi gönder</button>
  <a class="btn wa block" data-walink hidden href="https://wa.me/${v.whatsapp}" target="_blank" rel="noopener">${icon('i-wa')}WhatsApp'ı aç</a>
</form></div>
<script type="application/json" id="vdata">${JSON.stringify(vdata).replace(/</g, '\\u003c')}</script>`
  }));
}

// ---------- İçerik sayfaları ----------
write('isletmeler-icin/', layout({
  path: 'isletmeler-icin/', title: `Restoranını ücretsiz listele | ${site.name}`,
  desc: 'Kendi kuryesi olan restoranlar için ücretsiz listeleme. Menünü yayınla, siparişleri doğrudan WhatsApp ile al.',
  body: L => `
<section class="phead"><div class="wrap"><nav class="crumbs"><a href="${L('')}">Ana sayfa</a><span>İşletmeler için</span></nav>
<h1>Restoranını listele, siparişi doğrudan al</h1><p>Aracı platform komisyonu ödemeden, kendi kuryenle yerel müşterine ulaş.</p></div></section>
<div class="wrap"><div class="steps" style="margin:32px 0">
  <div class="step"><div class="ic">${icon('i-store')}</div><h3>Mekan sayfan</h3><p>Google'da bulunabilen, menü ve fiyatlarının yer aldığı sayfa.</p></div>
  <div class="step"><div class="ic">${icon('i-wa')}</div><h3>WhatsApp siparişi</h3><p>Sepet ve adres hazır mesaj olarak hattına düşer.</p></div>
  <div class="step"><div class="ic">${icon('i-bike')}</div><h3>Kendi kuryen</h3><p>Teslimat ve ödeme tamamen senin kontrolünde.</p></div>
</div>
<form class="mbox" style="margin:0 auto 60px;box-shadow:var(--shadow)" data-bizform novalidate>
  <h2>Başvuru formu</h2>
  <div class="row2"><div class="field"><label for="b-name">Mekan adı</label><input id="b-name" required><span class="err">Mekan adını yaz</span></div>
  <div class="field"><label for="b-person">Yetkili</label><input id="b-person" autocomplete="name"></div></div>
  <div class="row2"><div class="field"><label for="b-tel">Telefon</label><input id="b-tel" type="tel" required><span class="err">Telefon yaz</span></div>
  <div class="field"><label for="b-city">Şehir / ilçe</label><input id="b-city"></div></div>
  <div class="field"><label for="b-cat">Mutfak</label><select id="b-cat">${categories.map(c => `<option>${c.name}</option>`).join('')}</select></div>
  <button class="btn wa block" type="submit">${icon('i-wa')}Başvuruyu WhatsApp ile gönder</button>
  <a class="btn wa block" data-walink hidden href="https://wa.me/${site.whatsapp}" target="_blank" rel="noopener">${icon('i-wa')}WhatsApp'ı aç</a>
</form></div>`
}));

write('hakkimizda/', layout({
  path: 'hakkimizda/', title: `Hakkımızda | ${site.name}`, desc: `${site.name}, tüketici ile restoranı en hızlı ve düşük maliyetle buluşturan yerel yemek platformudur.`,
  body: L => `<section class="phead"><div class="wrap"><nav class="crumbs"><a href="${L('')}">Ana sayfa</a><span>Hakkımızda</span></nav><h1>Hakkımızda</h1></div></section>
<div class="wrap prose"><p>${site.name}, kendi paket servisi ve kurye ekibi olan restoranları tek bir yerde listeleyen yerel bir yemek platformudur. Amacımız tüketici ile üreticiyi en hızlı ve en düşük maliyetle buluşturmak.</p>
<h2>Bugün</h2><p>Mekanları keşfet, menülerini ve fiyatlarını gör, siparişini WhatsApp üzerinden doğrudan restorana gönder.</p>
<h2>Yakında</h2><p>Platform üzerinden online sipariş takibi, kurye hizmeti ve online ödeme.</p></div>`
}));

write('404.html', layout({
  path: '404.html', noindex: true, title: `Sayfa bulunamadı | ${site.name}`, desc: 'Aradığın sayfa bulunamadı.',
  body: L => `<div class="wrap" style="padding:60px 20px;text-align:center"><div class="empty">${icon('tencere', '')}<h1>Bu tencere boş çıktı</h1><p class="muted">Aradığın sayfa taşınmış ya da hiç olmamış olabilir.</p><a class="btn" href="${L('')}">Ana sayfaya dön</a></div></div>`
}));

// ---------- Mobil önizleme vitrini (yalnızca önizleme derlemesinde) ----------
if (EXPLICIT) {
  const L = linker(0);
  const screens = [['Keşfet', ''], ['İlçe listesi ve hızlı filtreler', 'istanbul/kadikoy/'], ['Mekan, menü ve sepet', 'istanbul/kadikoy/kebapci-ustam/'], ['Zincir şubeleri', 'istanbul/kadikoy/burger-atolyesi/']];
  writeFileSync(join(OUT, 'mobil-onizleme.html'), `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mobil uygulama görünümü | ${site.name}</title>
<meta name="claude:search" content="Restorandan Gelsin mobil web arayüzünün telefon çerçeveleri içinde tıklanabilir önizlemesi: keşfet ekranı, ilçe listesi, mekan menüsü ve sepet, zincir şubeleri.">
<meta name="robots" content="noindex"><link rel="stylesheet" href="assets/styles.css">
<style>body{background:#2e0f2a;color:#fff;margin:0}.sh{max-width:1700px;margin:0 auto;padding:28px 20px 40px}.sh h1{color:#fff;font-size:clamp(28px,3.4vw,42px)}.sh>p{color:#f2dbe8;max-width:70ch;margin:8px 0 22px}
.phones{display:flex;gap:28px;overflow-x:auto;padding:6px 4px 20px;scroll-snap-type:x mandatory}.ph{flex:none;scroll-snap-align:start;text-align:center}
.frame{width:332px;height:706px;border-radius:44px;background:#111;padding:12px;box-shadow:0 30px 60px rgba(0,0,0,.45);position:relative}.frame::before{content:"";position:absolute;top:18px;left:50%;transform:translateX(-50%);width:96px;height:24px;border-radius:14px;background:#111;z-index:2}
.scr{width:100%;height:100%;border-radius:34px;overflow:hidden;background:#fff}.scr iframe{width:390px;height:800px;border:0;transform:scale(.789);transform-origin:0 0}
.ph b{display:block;margin-top:14px;font-family:"Fredoka",sans-serif;font-size:18px}.ph a{color:#ffb3cc;font-size:14px;text-decoration:underline}
.notes{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:10px}.notes div{background:rgba(255,255,255,.08);border-radius:16px;padding:14px 16px;color:#f2dbe8;font-size:15px}.notes b{color:#fff;display:block;font-family:"Fredoka",sans-serif;font-size:17px;margin-bottom:4px}</style></head>
<body><div class="sh"><h1>Mobil web, uygulama düzeninde</h1>
<p>Telefonların içi tıklanabilir: kaydırın, filtreleyin, sepete ürün ekleyin ve siparişi tamamlama ekranını açın. Faz 2'deki mobil uygulama aynı ekran yapısını ve bileşenleri kullanacak.</p>
<div class="phones">${screens.map(([n, p]) => `<div class="ph"><div class="frame"><div class="scr"><iframe src="${L(p)}" title="${n}" loading="lazy"></iframe></div></div><b>${n}</b><a href="${L(p)}">Tam ekran aç</a></div>`).join('')}</div>
<div class="notes"><div><b>Alt sekme çubuğu</b>Keşfet, Ara, Kampanyalar, Sepet ve Daha fazla. Sepet sekmesi son sepeti rozetle gösterir.</div>
<div><b>Adres önce</b>Üstte uygulamalardaki gibi teslimat adresi seçici, altında sabit arama.</div>
<div><b>Alttan açılan paneller</b>Filtreler, sepet ve konum seçimi alttan açılır; sipariş formu tam ekran açılır.</div>
<div><b>Mekan ekranı</b>Tam genişlik kapak, geri ve paylaş butonları, kaydırınca beliren kompakt başlık, sabit sepet çubuğu.</div>
<div><b>Ana ekrana ekle</b>PWA manifesti ile site telefona uygulama gibi kurulabilir (ikon, tam ekran, tema rengi).</div></div>
</div></body></html>`);
}

// ---------- Veri ve SEO dosyaları ----------
const summary = venues.map(({ sections, description, payment, address, ...rest }) => rest);
writeFileSync(join(OUT, 'assets/data.js'), `window.RG=${JSON.stringify({ categories, foods, menuTypes, cities, chains, venues: summary })};\n`);
mkdirSync(join(OUT, 'api'), { recursive: true });
writeFileSync(join(OUT, 'api/venues.json'), JSON.stringify(venues, null, 1));
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map(p => `  <url><loc>${site.domain}/${p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap.xml\n`);
writeFileSync(join(OUT, '.nojekyll'), '');
writeFileSync(join(OUT, 'manifest.webmanifest'), JSON.stringify({
  name: site.name, short_name: 'Gelsin', lang: 'tr', start_url: './', scope: './', display: 'standalone',
  background_color: '#ffffff', theme_color: '#4a1942', description: site.tagline,
  icons: [{ src: 'assets/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' }, { src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }]
}, null, 1));
console.log(`${sitemap.length} sayfa üretildi -> ${OUT}${EXPLICIT ? ' (explicit index)' : ''}`);
