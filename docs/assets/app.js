/* Restorandan Gelsin · Faz 1 istemci betiği (slider, filtre, sepet, WhatsApp sipariş) */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { esc, tl, icon, venueCard } = window.RGCard;
  const RG = window.RG;
  const BASE = document.body.dataset.base || '';
  const EXPLICIT = document.body.dataset.explicit === '1';
  const link = p => { let h = BASE + p; if (EXPLICIT && (p === '' || p.endsWith('/'))) h += 'index.html'; return h || './'; };
  const catName = s => (RG.categories.find(c => c.slug === s) || {}).name || s;
  const store = {
    get(k, d) { try { const v = localStorage.getItem('rg:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('rg:' + k, JSON.stringify(v)); } catch (e) { /* depolama yok */ } }
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 1800); };

  /* ---------- Modal ---------- */
  let lastFocus = null;
  const openModal = id => { const m = document.getElementById(id); if (!m) return; lastFocus = document.activeElement; m.classList.add('open'); const f = m.querySelector('input:not([readonly]),button,a'); f && f.focus(); };
  const closeModal = m => { m.classList.remove('open'); lastFocus && lastFocus.focus(); };
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) openModal(o.dataset.open);
    const c = e.target.closest('[data-close]'); if (c) closeModal(c.closest('.modal'));
    if (e.target.classList.contains('modal')) closeModal(e.target);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.modal.open').forEach(closeModal); });

  /* ---------- Konum ---------- */
  const setLocLabel = () => {
    const loc = store.get('loc', null), els = $$('[data-loc-label]');
    if (!loc || !els.length) return;
    const c = RG.cities.find(x => x.slug === loc.c); if (!c) return;
    const d = c.districts.find(x => x.slug === loc.d);
    els.forEach(el => { el.textContent = d ? `${d.name}, ${c.name}` : c.name; });
  };
  $$('[data-setloc]').forEach(a => a.addEventListener('click', () => { const [c, d] = a.dataset.setloc.split('|'); store.set('loc', { c, d }); }));
  setLocLabel();
  // Konum seçiliyse ana sayfadaki kategori/yemek linklerini o bölgenin sayfasına yönlendir: /{sehir}/{ilce}/{menu}/
  {
    const l = store.get('loc', null);
    if (l && l.c) $$('[data-menu]').forEach(a => {
      const s = a.dataset.menu;
      const ok = d => RG.venues.some(v => v.city === l.c && (!d || v.district === d) && (v.categories.includes(s) || v.foods.includes(s) || v.menus.includes(s)));
      if (l.d && ok(l.d)) a.href = link(`${l.c}/${l.d}/${s}/`); else if (ok()) a.href = link(`${l.c}/${s}/`);
    });
  }

  /* ---------- Uygulama kabuğu: üst bar gölgesi, sepet sekmesi, paylaş, geri ---------- */
  const top = $('.top');
  if (top) addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 4), { passive: true });
  const drawTabCart = () => {
    const tab = $('[data-tabcart]'); if (!tab) return;
    const last = store.get('lastCart', null), badge = $('.tb-badge', tab);
    if (last && last.n > 0) { tab.href = link(last.path) + '#sepet'; badge.textContent = last.n; badge.hidden = false; }
    else { tab.href = link('mekanlar/'); badge.hidden = true; }
  };
  drawTabCart();
  $('[data-tabcart]')?.addEventListener('click', e => {
    const last = store.get('lastCart', null);
    if (!last || !last.n) { e.preventDefault(); toast('Sepetin boş. Bir mekandan ürün ekle.'); }
  });
  $$('[data-share]').forEach(b => b.addEventListener('click', async () => {
    const data = { title: document.title, url: location.href };
    try { if (navigator.share) { await navigator.share(data); return; } } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(location.href); toast('Link kopyalandı'); } catch (e) { toast(location.href); }
  }));
  $$('[data-back]').forEach(a => a.addEventListener('click', e => {
    if (history.length > 1 && document.referrer && document.referrer.startsWith(location.origin)) { e.preventDefault(); history.back(); }
  }));

  /* ---------- Hero slider ---------- */
  const slider = $('[data-slider]');
  if (slider) {
    const slides = [...slider.children], dots = $$('[data-dots] button');
    let cur = 0, timer = null;
    const go = i => { cur = (i + slides.length) % slides.length; slider.scrollTo({ left: slides[cur].offsetLeft - slides[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' }); };
    const mark = () => { const w = slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : slider.clientWidth; const i = Math.min(slides.length - 1, Math.round(slider.scrollLeft / w)); cur = i; dots.forEach((d, j) => d.setAttribute('aria-current', j === i)); };
    slider.addEventListener('scroll', () => { clearTimeout(slider.t); slider.t = setTimeout(mark, 80); });
    dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
    $('[data-prev]')?.addEventListener('click', () => go(cur - 1));
    $('[data-next]')?.addEventListener('click', () => go(cur + 1));
    const start = () => { if (!reduce) { stop(); timer = setInterval(() => go(cur + 1), 6000); } };
    const stop = () => clearInterval(timer);
    const hero = slider.closest('.hero');
    hero.addEventListener('mouseenter', stop); hero.addEventListener('mouseleave', start);
    hero.addEventListener('focusin', stop); hero.addEventListener('focusout', start);
    hero.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(cur - 1); if (e.key === 'ArrowRight') go(cur + 1); });
    start();
  }

  /* ---------- Yatay raylar ---------- */
  $$('.sec-head').forEach(h => {
    const rail = h.parentElement.querySelector('[data-rail]'); if (!rail) return;
    const step = dir => rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
    h.querySelector('[data-rail-prev]')?.addEventListener('click', () => step(-1));
    h.querySelector('[data-rail-next]')?.addEventListener('click', () => step(1));
  });

  /* ---------- WhatsApp yardımcıları ---------- */
  const waUrl = (num, text) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  const sendWa = (form, url) => {
    const a = form.querySelector('[data-walink]');
    a.href = url; a.hidden = false;
    // Bazı tarayıcılarda (ve önizleme çerçevesinde) yeni pencere engellenebilir; o yüzden link de gösterilir.
    let w = null; try { w = window.open(url, '_blank', 'noopener'); } catch (e) { w = null; }
    if (!w) toast('WhatsApp linki hazır, butona dokun');
  };
  const validate = (form, rules) => {
    let ok = true;
    rules.forEach(([id, test]) => { const el = document.getElementById(id), good = test(el.value.trim()); el.closest('.field').classList.toggle('bad', !good); if (!good && ok) { el.focus(); ok = false; } });
    return ok;
  };
  const telOk = v => v.replace(/\D/g, '').length >= 10;

  /* ---------- Listeleme + filtre ---------- */
  const results = $('[data-results]');
  if (results) {
    const preset = JSON.parse(document.body.dataset.preset || '{}');
    const qs = new URLSearchParams(location.search);
    const multi = k => new Set([...(qs.get(k) || '').split(',').filter(Boolean), ...(preset[k] ? [preset[k]] : [])]);
    const st = {
      q: qs.get('q') || '', sehir: qs.get('sehir') || preset.sehir || '', ilce: qs.get('ilce') || preset.ilce || '',
      kategori: multi('kategori'), menu: multi('menu'), yemek: multi('yemek'),
      zincir: qs.get('zincir') || preset.zincir || '', free: qs.get('ucretsiz') === '1', fast: qs.get('hizli') === '1', min: qs.get('min') || '', sort: qs.get('sirala') || ''
    };
    const q = $('#f-q'), sehir = $('#f-sehir'), ilce = $('#f-ilce'), sort = $('#f-sort'), min = $('#f-min'), free = $('#f-free'), fast = $('#f-fast');
    const fillIlce = () => {
      const c = RG.cities.find(x => x.slug === st.sehir);
      ilce.innerHTML = '<option value="">Tüm ilçeler</option>' + (c ? c.districts.map(d => `<option value="${d.slug}">${esc(d.name)}</option>`).join('') : '');
      ilce.disabled = !c; ilce.value = st.ilce;
    };
    const norm = s => s.toLocaleLowerCase('tr');
    const foodName = s => (RG.foods.find(f => f.slug === s) || {}).name || s;
    const matches = (v, skip) => {
      if (st.q) { const t = norm(st.q); if (![v.name, v.districtName, v.cityName, ...v.categories.map(catName), ...v.foods.map(foodName)].some(x => norm(x).includes(t))) return false; }
      if (st.sehir && v.city !== st.sehir) return false;
      if (st.ilce && v.district !== st.ilce) return false;
      if (st.zincir && v.chain !== st.zincir) return false;
      if (skip !== 'kategori' && st.kategori.size && !v.categories.some(k => st.kategori.has(k))) return false;
      if (skip !== 'menu' && st.menu.size && !v.menus.some(k => st.menu.has(k))) return false;
      if (skip !== 'yemek' && st.yemek.size && !v.foods.some(k => st.yemek.has(k))) return false;
      if (st.free && v.deliveryFee) return false;
      if (st.fast && v.eta[0] > 30) return false;
      if (st.min && v.minOrder > +st.min) return false;
      return true;
    };
    const syncUrl = () => {
      const p = new URLSearchParams();
      if (st.q) p.set('q', st.q);
      if (st.sehir && st.sehir !== preset.sehir) p.set('sehir', st.sehir);
      if (st.ilce && st.ilce !== preset.ilce) p.set('ilce', st.ilce);
      ['kategori', 'menu', 'yemek'].forEach(k => { const vals = [...st[k]].filter(x => x !== preset[k]); if (vals.length) p.set(k, vals.join(',')); });
      if (st.zincir && st.zincir !== preset.zincir) p.set('zincir', st.zincir);
      if (st.free) p.set('ucretsiz', '1'); if (st.fast) p.set('hizli', '1'); if (st.min) p.set('min', st.min); if (st.sort) p.set('sirala', st.sort);
      try { history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '')); } catch (e) { /* önizleme çerçevesi */ }
    };
    const render = () => {
      let list = RG.venues.filter(v => matches(v));
      if (st.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
      if (st.sort === 'eta') list.sort((a, b) => a.eta[0] - b.eta[0]);
      if (st.sort === 'min') list.sort((a, b) => a.minOrder - b.minOrder);
      results.innerHTML = list.map(v => venueCard(v, link, catName)).join('');
      $('[data-empty]').hidden = list.length > 0;
      $('[data-count-total]').textContent = list.length + ' mekan';
      // Her grup için, diğer filtreler sabitken kaç mekan kaldığını göster
      $$('[data-group]').forEach(g => {
        const key = g.dataset.group;
        $$('label', g).forEach(l => {
          const val = $('input', l).value;
          const n = RG.venues.filter(v => matches(v, key) && (key === 'kategori' ? v.categories : key === 'menu' ? v.menus : v.foods).includes(val)).length;
          $('[data-count]', l).textContent = n; l.classList.toggle('zero', !n && !$('input', l).checked);
        });
      });
      // Aktif filtre etiketleri
      const chips = [];
      if (st.q) chips.push(['q', '', `"${st.q}"`]);
      if (st.sehir) chips.push(['sehir', '', RG.cities.find(c => c.slug === st.sehir)?.name]);
      if (st.ilce) chips.push(['ilce', '', RG.cities.find(c => c.slug === st.sehir)?.districts.find(d => d.slug === st.ilce)?.name]);
      if (st.zincir) chips.push(['zincir', '', 'Zincir: ' + (RG.chains.find(z => z.slug === st.zincir) || {}).name]);
      st.kategori.forEach(k => chips.push(['kategori', k, catName(k)]));
      st.menu.forEach(k => chips.push(['menu', k, RG.menuTypes.find(m => m.slug === k)?.name]));
      st.yemek.forEach(k => chips.push(['yemek', k, foodName(k)]));
      if (st.free) chips.push(['free', '', 'Ücretsiz teslimat']);
      if (st.fast) chips.push(['fast', '', '30 dk ve altı']);
      if (st.min) chips.push(['min', '', `Min. ${st.min} ₺ altı`]);
      $$('[data-quick]').forEach(b => {
        const k = b.dataset.quick;
        b.setAttribute('aria-pressed', k === 'free' ? st.free : k === 'fast' ? st.fast : k === 'rating' ? st.sort === 'rating' : st.menu.has(k));
      });
      const fc = $('[data-fcount]'); if (fc) fc.textContent = chips.length || '';
      $('[data-active]').innerHTML = chips.map(([k, v, n]) => `<button type="button" data-k="${k}" data-v="${esc(v)}">${esc(n)}${icon('i-x')}</button>`).join('');
      syncUrl();
    };
    const toUi = () => {
      q.value = st.q; sehir.value = st.sehir; fillIlce(); sort.value = st.sort; min.value = st.min; free.checked = st.free; fast.checked = st.fast;
      $$('[data-group]').forEach(g => $$('input', g).forEach(i => { i.checked = st[g.dataset.group].has(i.value); }));
    };
    q.addEventListener('input', () => { st.q = q.value.trim(); render(); });
    sehir.addEventListener('change', () => { st.sehir = sehir.value; st.ilce = ''; fillIlce(); render(); });
    ilce.addEventListener('change', () => { st.ilce = ilce.value; render(); });
    sort.addEventListener('change', () => { st.sort = sort.value; render(); });
    min.addEventListener('change', () => { st.min = min.value; render(); });
    free.addEventListener('change', () => { st.free = free.checked; render(); });
    fast.addEventListener('change', () => { st.fast = fast.checked; render(); });
    $$('[data-group]').forEach(g => g.addEventListener('change', e => { const s = st[g.dataset.group]; e.target.checked ? s.add(e.target.value) : s.delete(e.target.value); render(); }));
    $('[data-active]').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const { k, v } = b.dataset;
      if (k === 'q') st.q = ''; else if (k === 'sehir') { st.sehir = ''; st.ilce = ''; } else if (k === 'ilce') st.ilce = ''; else if (k === 'zincir') st.zincir = '';
      else if (k === 'free') st.free = false; else if (k === 'fast') st.fast = false; else if (k === 'min') st.min = ''; else st[k].delete(v);
      toUi(); render();
    });
    $$('[data-freset]').forEach(b => b.addEventListener('click', () => {
      Object.assign(st, { q: '', sehir: '', ilce: '', zincir: '', free: false, fast: false, min: '', sort: '' }); ['kategori', 'menu', 'yemek'].forEach(k => st[k].clear()); toUi(); render();
    }));
    $$('[data-quick]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.quick;
      if (k === 'free') st.free = !st.free; else if (k === 'fast') st.fast = !st.fast;
      else if (k === 'rating') st.sort = st.sort === 'rating' ? '' : 'rating';
      else st.menu.has(k) ? st.menu.delete(k) : st.menu.add(k);
      toUi(); render();
    }));
    const fl = $('#filters'), bg = $('.drawer-bg');
    $$('[data-fopen]').forEach(b => b.addEventListener('click', () => { fl.classList.add('open'); bg.classList.add('open'); }));
    $$('[data-fclose]').forEach(b => b.addEventListener('click', () => { fl.classList.remove('open'); bg.classList.remove('open'); }));
    toUi();
    if (location.search) render(); else { syncUrl(); render(); }
  }

  /* ---------- Mekan detay: sepet ---------- */
  const vdataEl = $('#vdata');
  if (vdataEl) {
    const V = JSON.parse(vdataEl.textContent);
    const key = 'cart:' + V.slug;
    let cart = store.get(key, {});
    Object.keys(cart).forEach(id => { if (!V.items[id]) delete cart[id]; });
    const body = $('[data-cart-body]'), cartEl = $('#cart'), bar = $('[data-cbar]');
    const lines = () => Object.entries(cart).filter(([, q]) => q > 0).map(([id, q]) => ({ id, q, ...V.items[id] }));
    const subtotal = () => lines().reduce((s, l) => s + l.p * l.q, 0);
    const count = () => lines().reduce((s, l) => s + l.q, 0);
    const saveLast = () => { const n = count(); const last = store.get('lastCart', null); if (n) store.set('lastCart', { path: V.path, name: V.name, n }); else if (last && last.path === V.path) store.set('lastCart', null); };
    const set = (id, q) => { if (q <= 0) delete cart[id]; else cart[id] = q; store.set(key, cart); saveLast(); draw(); };
    const sheetBg = $('.sheet-bg');
    const openCart = () => { cartEl.classList.add('open'); sheetBg?.classList.add('open'); };
    const closeCart = () => { cartEl.classList.remove('open'); sheetBg?.classList.remove('open'); };

    const drawControls = () => $$('.item').forEach(it => {
      const id = it.dataset.id, q = cart[id] || 0, ctl = $('[data-ctl]', it), name = esc(V.items[id].n);
      ctl.innerHTML = q
        ? `<span class="qty"><button type="button" data-dec="${id}" aria-label="${name} azalt">${icon(q === 1 ? 'i-trash' : 'i-minus')}</button><b>${q}</b><button type="button" data-inc="${id}" aria-label="${name} artır">${icon('i-plus')}</button></span>`
        : `<button class="add" type="button" data-inc="${id}" aria-label="${name} sepete ekle">${icon('i-plus')}</button>`;
    });
    const draw = () => {
      const ls = lines(), sub = subtotal(), fee = ls.length ? V.deliveryFee : 0, short = V.minOrder - sub;
      body.innerHTML = ls.length ? `
        <div class="clines">${ls.map(l => `<div class="cline"><span class="n">${esc(l.n)}</span><span class="p">${tl(l.p * l.q)}</span>
          <span class="step-q"><button type="button" data-dec="${l.id}" aria-label="Azalt">${icon(l.q === 1 ? 'i-trash' : 'i-minus')}</button><b>${l.q}</b><button type="button" data-inc="${l.id}" aria-label="Artır">${icon('i-plus')}</button></span><span class="muted" style="text-align:right;font-size:13px">${tl(l.p)} / adet</span></div>`).join('')}</div>
        <div class="sum"><div><span>Ara toplam</span><span>${tl(sub)}</span></div><div><span>Teslimat</span><span>${fee ? tl(fee) : 'Ücretsiz'}</span></div><div class="t"><span>Toplam</span><span>${tl(sub + fee)}</span></div></div>
        ${short > 0 ? `<div class="minwarn">Minimum sipariş için ${tl(short)} daha ekle</div>` : ''}
        <button class="btn wa block" type="button" data-order ${short > 0 ? 'disabled' : ''} style="min-height:52px">${icon('i-wa')}Sipariş ver</button>
        <button class="linkbtn" type="button" data-clear>Sepeti boşalt</button>
        <div class="note">${icon('i-wa')}<span>Siparişin WhatsApp ile doğrudan ${esc(V.name)} hattına gider. Ödemeyi kapıda yaparsın.</span></div>`
        : `<div class="cempty">${icon('menu', '')}<p><b>Sepetin boş</b><br>Menüden ürün ekleyerek başla.</p><p style="font-size:14px">Minimum sipariş ${tl(V.minOrder)}</p></div>`;
      drawControls();
      const n = count();
      bar.classList.toggle('hide', !n);
      $('[data-cbar-n]').textContent = n; $('[data-cbar-t]').textContent = tl(sub + fee);
    };
    document.addEventListener('click', e => {
      const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
      if (inc) { const id = inc.dataset.inc; const was = cart[id] || 0; set(id, was + 1); if (!was) toast(V.items[id].n + ' sepete eklendi'); }
      if (dec) set(dec.dataset.dec, (cart[dec.dataset.dec] || 0) - 1);
      if (e.target.closest('[data-clear]')) { cart = {}; store.set(key, cart); saveLast(); draw(); }
      if (e.target.closest('[data-order]')) { closeCart(); buildPreview(); openModal('checkout'); }
      if (e.target.closest('[data-copen]')) openCart();
      if (e.target.closest('[data-cclose]')) closeCart();
    });

    // Menü içi arama
    $('#msearch').addEventListener('input', e => {
      const t = e.target.value.trim().toLocaleLowerCase('tr');
      $$('.item').forEach(it => { it.hidden = t && !it.dataset.name.includes(t); });
      $$('.msec').forEach(s => { s.hidden = !$$('.item', s).some(i => !i.hidden); });
    });

    // Sekmeler: görünür bölüme göre aktif sekme
    const tabs = $$('[data-tabs] a');
    const tabObs = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { tabs.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }
    }), { rootMargin: '-140px 0px -60% 0px' });
    $$('.msec').forEach(s => tabObs.observe(s));

    // Sipariş formu ve WhatsApp mesajı
    const form = $('[data-checkout]');
    const saved = store.get('customer', {});
    ['name', 'tel', 'hood', 'addr'].forEach(k => { if (saved[k]) form.elements[k].value = saved[k]; });
    const message = () => {
      const f = form.elements, ls = lines(), sub = subtotal(), fee = V.deliveryFee;
      return [
        `*Yeni sipariş · Restorandan Gelsin*`,
        `Mekan: ${V.name}`,
        ``,
        ...ls.map(l => `${l.q} x ${l.n} = ${tl(l.p * l.q)}`),
        ``,
        `Ara toplam: ${tl(sub)}`,
        `Teslimat: ${fee ? tl(fee) : 'Ücretsiz'}`,
        `*Toplam: ${tl(sub + fee)}*`,
        ``,
        `Ad soyad: ${f.name.value.trim()}`,
        `Telefon: ${f.tel.value.trim()}`,
        `Adres: ${[f.hood.value.trim(), f.addr.value.trim(), f.city.value].filter(Boolean).join(', ')}`,
        `Ödeme: ${f.pay.value}`,
        f.note.value.trim() ? `Not: ${f.note.value.trim()}` : ''
      ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n').trim();
    };
    const buildPreview = () => { $('[data-preview]').textContent = message(); };
    form.addEventListener('input', buildPreview);
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validate(form, [['co-name', v => v.length > 1], ['co-tel', telOk], ['co-addr', v => v.length > 5]])) return;
      const f = form.elements;
      store.set('customer', { name: f.name.value.trim(), tel: f.tel.value.trim(), hood: f.hood.value.trim(), addr: f.addr.value.trim() });
      sendWa(form, waUrl(V.whatsapp, message()));
    });
    draw();
    if (location.hash === '#sepet' && count()) openCart();
    // Kaydırınca beliren kompakt üst bar (mobil)
    const vbar = $('.vbar'), vinfo = $('.vinfo');
    if (vbar && vinfo) {
      const barObs = new IntersectionObserver(([en]) => {
        const on = !en.isIntersecting && en.boundingClientRect.top < 0;
        vbar.classList.toggle('on', on); vbar.setAttribute('aria-hidden', !on);
        $$('[tabindex]', vbar).forEach(x => { x.tabIndex = on ? 0 : -1; });
      });
      barObs.observe(vinfo);
    }
  }

  /* ---------- İşletme başvuru formu ---------- */
  const biz = $('[data-bizform]');
  if (biz) biz.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate(biz, [['b-name', v => v.length > 1], ['b-tel', telOk]])) return;
    const g = id => document.getElementById(id).value.trim();
    const text = `*Mekan başvurusu · Restorandan Gelsin*\nMekan: ${g('b-name')}\nYetkili: ${g('b-person')}\nTelefon: ${g('b-tel')}\nŞehir/ilçe: ${g('b-city')}\nMutfak: ${g('b-cat')}`;
    sendWa(biz, waUrl('902123456789', text));
  });
}
