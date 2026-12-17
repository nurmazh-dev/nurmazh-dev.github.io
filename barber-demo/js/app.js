// Собирает страницу из js/content.js и переключает язык.
// Обычно этот файл менять не нужно.
(() => {
  const S = window.SITE;
  const B = S.business;
  const LABELS = { kk: 'ҚАЗ', ru: 'РУС', en: 'ENG' };
  let lang;

  const $ = (sel) => document.querySelectorAll(sel);
  // Время вида 10:00–21:00 не разрывается на две строки.
  const t = (value) => (typeof value === 'string' ? value : value[lang] ?? value[S.languages[0]])
    .replace(/(\d)–(\d)/g, '$1\u2060–\u2060$2');
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const price = (n) => n.toLocaleString('ru-RU').replace(/\s/g, '\u202f') + '\u00a0' + B.priceCurrency;
  const waLink = (service) => {
    const msg = t(S.text.waMessage) + (service ? ': ' + service : '');
    return 'https://wa.me/' + B.whatsapp + '?text=' + encodeURIComponent(msg);
  };

  function pickLang() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (S.languages.includes(fromUrl)) return fromUrl;
    let saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) { /* приватный режим */ }
    return S.languages.includes(saved) ? saved : S.languages[0];
  }

  function renderLists() {
    const services = document.querySelector('[data-list="services"]');
    services.replaceChildren(...S.services.map((s) => {
      const li = el('li', 'service');
      const info = el('div', 'service-info');
      info.append(el('span', 'service-name', t(s.name)), el('span', 'service-time', s.minutes + ' ' + t(S.text.minutes)));
      const right = el('div', 'service-right');
      const book = el('a', 'service-book', t(S.text.bookShort));
      book.href = waLink(t(s.name));
      book.target = '_blank';
      book.rel = 'noopener';
      right.append(el('span', 'service-price', price(s.price)), book);
      li.append(info, right);
      return li;
    }));

    const team = document.querySelector('[data-list="team"]');
    team.replaceChildren(...S.team.map((m) => {
      const li = el('li', 'member');
      let avatar;
      if (m.photo) {
        avatar = el('img', 'avatar');
        avatar.src = m.photo;
        avatar.alt = m.name;
        avatar.loading = 'lazy';
      } else {
        avatar = el('span', 'avatar', m.name.charAt(0));
        avatar.setAttribute('aria-hidden', 'true');
      }
      const body = el('div');
      const name = el('span', 'member-name', m.name);
      if (S.demo) name.append(' ', el('span', 'tag', t(S.text.sample)));
      body.append(name, el('span', 'member-role', t(m.role)));
      li.append(avatar, body);
      return li;
    }));

    const gallery = document.querySelector('[data-list="gallery"]');
    gallery.replaceChildren(...S.gallery.map((g, i) => {
      const li = el('li', 'shot');
      if (g.src) {
        const img = el('img');
        img.src = g.src;
        img.alt = t(g.caption);
        img.loading = 'lazy';
        li.append(img);
      } else {
        li.classList.add('empty', 'tone' + (i % 4));
        li.append(el('span', 'shot-hint', t(S.text.galleryPlaceholder)));
      }
      li.append(el('span', 'shot-caption', t(g.caption)));
      return li;
    }));

    const reviews = document.querySelector('[data-list="reviews"]');
    reviews.replaceChildren(...S.reviews.map((r) => {
      const li = el('li', 'review');
      li.append(el('span', 'stars', '★★★★★'), el('p', null, t(r.text)));
      const who = el('span', 'review-name', r.name);
      if (S.demo) who.append(' ', el('span', 'tag', t(S.text.sample)));
      li.append(who);
      return li;
    }));
  }

  function setLang(next, save) {
    lang = next;
    document.documentElement.lang = lang;
    document.title = t(S.text.title);
    for (const node of $('[data-t]')) node.textContent = t(S.text[node.dataset.t]);
    for (const a of $('[data-wa]')) a.href = waLink();
    for (const b of $('.langs button')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    renderLists();
    if (save) {
      try { localStorage.setItem('lang', lang); } catch (e) { /* приватный режим */ }
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }
  }

  function init() {
    for (const node of $('[data-brand]')) node.textContent = B.name;
    for (const node of $('[data-year]')) node.textContent = new Date().getFullYear();
    for (const a of $('[data-map]')) a.href = B.map2gis;
    for (const a of $('[data-phone]')) {
      a.textContent = B.phone;
      a.href = 'tel:' + B.phone.replace(/[^\d+]/g, '');
    }
    if (B.instagram) {
      const a = document.querySelector('[data-insta]');
      a.textContent = '@' + B.instagram;
      a.href = 'https://instagram.com/' + encodeURIComponent(B.instagram);
      document.querySelector('[data-insta-row]').hidden = false;
    }
    if (S.madeBy && S.madeBy.name) {
      const a = document.querySelector('[data-made]');
      a.textContent = S.madeBy.name;
      a.href = S.madeBy.url;
      document.querySelector('[data-made-row]').hidden = false;
    }
    document.querySelector('.demo').hidden = !S.demo;

    const langs = document.querySelector('.langs');
    for (const code of S.languages) {
      const b = el('button', null, LABELS[code] || code.toUpperCase());
      b.type = 'button';
      b.dataset.lang = code;
      b.lang = code;
      b.addEventListener('click', () => setLang(code, true));
      langs.append(b);
    }
    setLang(pickLang(), false);
    watchSticky();
  }

  // Нижняя кнопка появляется, когда кнопки записи на экране не видно.
  function watchSticky() {
    const sticky = document.querySelector('.sticky');
    const targets = [...$('.hero [data-wa], .cta [data-wa]')];
    if (!('IntersectionObserver' in window)) { sticky.classList.add('show'); return; }
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target);
      sticky.classList.toggle('show', visible.size === 0);
    });
    targets.forEach((x) => io.observe(x));
  }

  init();
})();
