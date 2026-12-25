// Single page app: i collegamenti interni cambiano pagina senza ricaricare. Senza JavaScript il sito funziona lo stesso.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], cache = new Map(), still = matchMedia('(prefers-reduced-motion: reduce)'), base = new URL('.', document.currentScript.src).pathname;
  const parts = window.PARTI = window.PARTI || {}; document.documentElement.classList.add('js');
  /** Testi dello script, scritti nella pagina dal costruttore nella lingua giusta. */
  const words = e => { const s = JSON.parse(e.dataset.s || '{}'); return (k, v = {}) => s[k].replace(/\{(\w+)\}/g, (_, x) => v[x]); };
  /** Tema scelto da chi visita: scuro se non dice altro. Resta solo nel suo browser. */
  const root = document.documentElement, paint = () => { const l = root.dataset.theme === 'light'; $('.tb')?.setAttribute('aria-pressed', l); $('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue('--bg').trim(); };
  const start = () => { paint(); $$('[data-w]').forEach(e => { if (!e.dataset.on) { e.dataset.on = 1; parts[e.dataset.w]?.(e, words(e)); } }); };
  const load = u => { if (!cache.has(u)) cache.set(u, fetch(u).then(r => { if (!r.ok) throw r; return r.text(); }).catch(e => { cache.delete(u); throw e; })); return cache.get(u); };
  /** Solo le pagine di questo sito: gli altri programmi stanno sullo stesso dominio, in altre cartelle. */
  const inside = a => a && a.origin === location.origin && a.pathname.startsWith(base) && !a.target && !a.hasAttribute('download') && /(\.html|\/)$/.test(a.pathname) && location.protocol !== 'file:';
  let last = 0;
  async function go(u, push) {
    const id = ++last; let d; try { d = new DOMParser().parseFromString(await load(u), 'text/html'); } catch { location.href = u; return; }
    if (id !== last) return; if (push) { history.replaceState({ y: scrollY }, ''); history.pushState({ y: 0 }, '', u); }
    const swap = () => { document.title = d.title; document.documentElement.lang = d.documentElement.lang; document.body.dataset.page = d.body.dataset.page; document.body.classList.remove('open');
      for (const s of ['link[rel=canonical]', 'meta[name=description]']) $(s)?.replaceWith($(s, d)); for (const id of ['top', 'main', 'others', 'foot']) document.getElementById(id).replaceWith(document.adoptNode(d.getElementById(id))); $('.skip').replaceWith($('.skip', d));
      const h = location.hash && document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); else scrollTo({ top: push ? 0 : history.state?.y || 0, behavior: 'instant' }); start(); };
    if (document.startViewTransition && !still.matches) await document.startViewTransition(swap).updateCallbackDone; else swap();
    const h1 = $('main h1'); if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); } $('#say').textContent = document.title;
  }
  addEventListener('click', e => {
    if (e.target.closest('.tb')) { root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'; try { localStorage.setItem('tema', root.dataset.theme); } catch { } paint(); return; }
    const m = e.target.closest('.mb'); if (m) { const o = document.body.classList.toggle('open'); m.setAttribute('aria-expanded', o); if (o) $('#nav a')?.focus(); return; }
    const z = e.target.closest('a.zoom'); if (z && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); big(z); return; }
    const a = e.target.closest('a'); if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || !inside(a)) return; const u = new URL(a.href); if (u.pathname === location.pathname && u.hash) return; e.preventDefault(); if (u.pathname === location.pathname) { scrollTo({ top: 0 }); document.body.classList.remove('open'); return; } go(u.href, true);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('open')) { document.body.classList.remove('open'); const m = $('.mb'); m?.setAttribute('aria-expanded', false); m?.focus(); } });
  addEventListener('pointerover', e => { const a = e.target.closest?.('a'); if (inside(a)) load(a.href.split('#')[0]).catch(() => { }); }); addEventListener('popstate', () => go(location.href, false)); history.scrollRestoration = 'manual';
  /** Immagine ingrandita, con frecce per scorrere le altre. */
  function big(z) {
    const t = words(document.body), L = $$('main a.zoom'); let i = L.indexOf(z); const d = document.createElement('dialog'); d.className = 'big'; d.innerHTML = `<img alt=""><div><button type="button" data-d="-1">${t('prev')}</button><p aria-live="polite"></p><button type="button" data-d="1">${t('next')}</button><button type="button" data-x>${t('close')}</button></div>`;
    const show = () => { const m = $$('img', L[i]), g = m.find(x => x.offsetWidth) || m[0]; $('img', d).src = g.src; $('img', d).alt = g.alt; $('p', d).textContent = g.alt; }, move = n => { i = (i + n + L.length) % L.length; show(); }; show(); document.body.append(d); d.showModal();
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (b?.dataset.d) move(+b.dataset.d); else if (b || e.target === d) d.close(); }); d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); }); d.addEventListener('close', () => { d.remove(); z.focus(); });
  }
  addEventListener('DOMContentLoaded', start);
})();
PARTI.lab = (e, t) => {
  const ul = e.querySelector('#labl'), say = e.querySelector('#labn'), add = e.querySelector('#add'), maps = ['Germany', 'PEI', 'Washington', 'Russia'], col = ['green', 'yellow', 'sky', 'red']; let k = 0;
  add.addEventListener('click', () => { const i = ul.children.length, li = document.createElement('li'); li.className = `t new ${col[k % 4]}`; li.innerHTML = `<h2>${maps[k % 4]}</h2><p>${t('ports', { a: 27015 + i * 2, b: 27016 + i * 2 })}</p><p>${t('own')}</p>`; ul.append(li); k++; say.textContent = t('ready', { n: i + 1 }); add.disabled = i > 10; });
};
