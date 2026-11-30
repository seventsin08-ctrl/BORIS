/* Boris Cafe — menu cards, tabs, search, size picker, nav and scroll reveal. */
(() => {
  'use strict';

  const DATA = window.BORIS_MENU || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const peso = (n) => '₱' + Number(n).toLocaleString('en-PH');

  /* Real photos available for specific items (key -> file). */
  const PHOTOS = { signature: 'assets/img/signature-43.webp', pink: 'assets/img/pink-43.webp' };

  /* Designed tiles for items without their own photo yet. */
  const TILES = {
    coffee:    { e: '☕', a: '#6b4a2f', b: '#a87a4f' },
    americano: { e: '🍑', a: '#8a4b2a', b: '#e0a060' },
    biscoff:   { e: '🍪', a: '#7a4a22', b: '#c98a45' },
    matcha:    { e: '🍵', a: '#3f6b35', b: '#8fbf6a' },
    tsokolate: { e: '🍫', a: '#4a2c1e', b: '#8a5a3c' },
    dessert:   { e: '🍰', a: '#b0566a', b: '#f0b4b8' },
    fizz:      { e: '🍓', a: '#c0392b', b: '#f39c6b' },
    pastries:  { e: '🥐', a: '#b07a2a', b: '#e9c46a' },
    flatbread: { e: '🫓', a: '#8a5a2a', b: '#d9a45a' },
    pasta:     { e: '🍝', a: '#a8692a', b: '#efc26a' },
    ramyeon:   { e: '🍜', a: '#b23722', b: '#f08a4b' },
    cocktails: { e: '🍸', a: '#1d2e1b', b: '#4f7a45' },
  };
  const tile = (key, label) => {
    const t = TILES[key] || TILES.coffee;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 225"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.a}"/><stop offset="1" stop-color="${t.b}"/></linearGradient><pattern id="p" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="14" height="28" fill="#fff" fill-opacity=".06"/></pattern></defs><rect width="400" height="225" fill="url(#g)"/><rect width="400" height="225" fill="url(#p)"/><circle cx="200" cy="96" r="58" fill="#fff" fill-opacity=".16"/><text x="200" y="120" font-size="66" text-anchor="middle">${t.e}</text><text x="200" y="198" font-size="18" font-family="Arial Black, Arial" font-weight="900" fill="#fff" fill-opacity=".85" text-anchor="middle" letter-spacing="3">${esc(label.toUpperCase())}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };

  /* Flatten menu data into a list of items. */
  const CATS = Object.keys(DATA).map((k) => [k, DATA[k].label]);
  const ITEMS = [];
  CATS.forEach(([ck]) => {
    DATA[ck].groups.forEach((g) => {
      g.items.forEach((it) => {
        const sizes = it.prices
          ? it.prices.map((p, i) => (p == null ? null : { label: g.cols[i], price: p })).filter(Boolean)
          : null;
        ITEMS.push({
          cat: ck, group: g.name, groupNote: g.note || '', tileKey: g.img, ...it, sizes,
          id: (ck + '-' + it.name).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        });
      });
    });
  });

  const grid = $('[data-menu-grid]');
  const tabsEl = $('[data-tabs]');
  const searchEl = $('[data-search]');
  const extrasEl = $('[data-extras]');
  let activeCat = 'all';
  let query = '';
  const chosen = {};

  const counts = ITEMS.reduce((a, i) => ((a[i.cat] = (a[i.cat] || 0) + 1), a), {});
  tabsEl.innerHTML = [['all', 'All'], ['fave', '★ Faves'], ...CATS]
    .map(([k, l]) => `<button class="tab" role="tab" type="button" data-cat="${k}" aria-selected="${k === 'all'}">${esc(l)}${counts[k] ? `<span class="tab__n">${counts[k]}</span>` : ''}</button>`)
    .join('');

  const SIZE_SHORT = { 'Hot 8oz': 'Hot 8oz', 'Iced 12oz': 'Iced 12oz', 'Iced 16oz': 'Iced 16oz' };

  function card(it, n) {
    const src = PHOTOS[it.img] || tile(it.img || it.tileKey, it.group.replace(/ ·.*/, ''));
    const badge = it.tag === 'best' ? '<span class="card__badge card__badge--best">Best seller</span>'
      : it.tag === 'fave' ? '<span class="card__badge card__badge--fave">Barista’s fave</span>' : '';
    let opts = '', price = '', note = '';
    if (it.sizes) {
      const sel = chosen[it.id] != null ? chosen[it.id] : it.sizes.length - 2 >= 0 ? it.sizes.length - 2 : 0;
      const cur = it.sizes[Math.min(sel, it.sizes.length - 1)];
      opts = it.sizes.length > 1
        ? `<div class="opts" role="group" aria-label="Sizes for ${esc(it.name)}">${it.sizes.map((s, i) => `<button type="button" class="opt" data-opt="${it.id}" data-i="${i}" aria-pressed="${s === cur}">${esc(SIZE_SHORT[s.label] || s.label)}</button>`).join('')}</div>`
        : `<span class="card__note">${esc(cur.label)}</span>`;
      price = peso(cur.price);
    } else if (it.price != null) {
      price = peso(it.price);
    } else if (it.groupNote) {
      note = `<span class="card__note">${esc(it.groupNote.split('—')[1] || it.groupNote)}</span>`;
    }
    return `
      <article class="card" style="animation-delay:${Math.min(n, 10) * 35}ms" data-card="${it.id}">
        <div class="card__img"><img src="${src}" alt="${PHOTOS[it.img] ? esc(it.name) : ''}" loading="lazy" width="400" height="225">${badge}</div>
        <div class="card__body">
          <h4 class="card__title">${esc(it.name)}</h4>
          ${it.desc ? `<p class="card__desc">${esc(it.desc)}</p>` : '<p class="card__desc"></p>'}
          ${opts}
          <div class="card__foot">${price ? `<span class="price" data-price>${price}</span>` : note}</div>
        </div>
      </article>`;
  }

  function renderExtras() {
    const keys = activeCat === 'all' || activeCat === 'fave' ? CATS.map(([k]) => k) : [activeCat];
    const boxes = [];
    keys.forEach((k) => (DATA[k].extras || []).forEach((x) => boxes.push(x)));
    extrasEl.innerHTML = query ? '' : boxes.map((x) => `
      <div class="extras__box"><h4>${esc(x.name)}</h4><ul class="plist">${x.items.map((r) => `<li><span>${esc(r[0])}</span><span>+${r[1]}</span></li>`).join('')}</ul></div>`).join('');
  }

  function renderMenu() {
    const q = query.trim().toLowerCase();
    const list = ITEMS.filter((i) =>
      (activeCat === 'all' || (activeCat === 'fave' ? !!i.tag : i.cat === activeCat)) &&
      (!q || (i.name + ' ' + (i.desc || '') + ' ' + i.group + ' ' + DATA[i.cat].label).toLowerCase().includes(q)));
    let html = '', n = 0;
    if (!q && activeCat !== 'fave') {
      const groups = [];
      list.forEach((i) => { const key = i.cat + '|' + i.group; if (!groups.includes(key)) groups.push(key); });
      groups.forEach((key) => {
        const items = list.filter((i) => i.cat + '|' + i.group === key);
        const g = items[0];
        const sub = activeCat === 'all' ? DATA[g.cat].title : '';
        html += `<div class="menu__cat"><h3>${esc(g.group)} ${sub ? `<small>· ${esc(sub)}</small>` : ''}</h3></div>`;
        if (g.groupNote) html += `<p class="menu__cat" style="margin:-6px 0 0;font-size:.88rem;color:var(--ink-soft)">${esc(g.groupNote)}</p>`;
        html += items.map((i) => card(i, n++)).join('');
      });
    } else {
      html = list.map((i) => card(i, n++)).join('');
    }
    grid.innerHTML = html;
    $('[data-menu-empty]').hidden = list.length > 0;
    renderExtras();
  }

  function setCat(cat) {
    activeCat = cat;
    $$('.tab', tabsEl).forEach((t) => t.setAttribute('aria-selected', String(t.dataset.cat === cat)));
    const t = $(`.tab[data-cat="${cat}"]`, tabsEl);
    if (t) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    renderMenu();
  }

  tabsEl.addEventListener('click', (e) => {
    const t = e.target.closest('.tab'); if (!t) return;
    const deep = grid.getBoundingClientRect().top < 0;
    setCat(t.dataset.cat);
    if (deep) $('#menu').scrollIntoView({ behavior: 'smooth' });
  });
  tabsEl.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const tabs = $$('.tab', tabsEl);
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    next.focus(); setCat(next.dataset.cat);
  });

  let st;
  searchEl.addEventListener('input', () => {
    clearTimeout(st);
    st = setTimeout(() => { query = searchEl.value; if (query && activeCat !== 'all') setCat('all'); else renderMenu(); }, 120);
  });

  grid.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-opt]'); if (!opt) return;
    const id = opt.dataset.opt, idx = Number(opt.dataset.i);
    chosen[id] = idx;
    const item = ITEMS.find((x) => x.id === id);
    const c = opt.closest('.card');
    $$('.opt', c).forEach((o) => o.setAttribute('aria-pressed', String(o === opt)));
    $('[data-price]', c).textContent = peso(item.sizes[idx].price);
  });

  /* Mobile nav */
  const toggle = $('.nav__toggle');
  const links = $('#nav-links');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') { links.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  /* Reveal on scroll */
  function reveal() {
    if (!('IntersectionObserver' in window)) return;
    const els = $$('.reveal, .section__head, .layers li, .faq details, .extras__box');
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
  }

  $('[data-year]').textContent = new Date().getFullYear();
  renderMenu();
  reveal();
})();
