/* Centro de ayuda: buscador con índice JSON, «Ver todos» en las secciones y lightbox de imágenes. Sin dependencias. */
(() => {
  'use strict';

  /* ---------- Buscador ---------- */
  const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let indexPromise = null;

  function loadIndex(root) {
    if (!indexPromise) {
      indexPromise = fetch(`${root}search-index.json`)
        .then(r => (r.ok ? r.json() : []))
        .then(items => items.map(it => ({ ...it, ft: fold(it.t), fs: fold(it.s), fx: fold(it.x) })))
        .catch(() => []);
    }
    return indexPromise;
  }

  // Resalta los términos en un texto ya escapado, sin tener en cuenta acentos ni mayúsculas.
  function highlight(text, terms) {
    const folded = fold(text);
    const ranges = [];
    terms.forEach(t => {
      let i = folded.indexOf(t);
      while (i !== -1) { ranges.push([i, i + t.length]); i = folded.indexOf(t, i + t.length); }
    });
    if (!ranges.length) return esc(text);
    ranges.sort((a, b) => a[0] - b[0]);
    let out = '';
    let pos = 0;
    ranges.forEach(([a, b]) => {
      if (a < pos) return;
      out += esc(text.slice(pos, a)) + '<mark>' + esc(text.slice(a, b)) + '</mark>';
      pos = b;
    });
    return out + esc(text.slice(pos));
  }

  function snippet(item, terms) {
    const i = Math.max(0, ...terms.map(t => item.fx.indexOf(t)));
    const start = Math.max(0, i - 50);
    const raw = item.x.slice(start, start + 150);
    return (start > 0 ? '…' : '') + highlight(raw, terms) + (start + 150 < item.x.length ? '…' : '');
  }

  function search(items, query, product) {
    const terms = fold(query).split(/\s+/).filter(t => t.length > 1);
    if (!terms.length) return { terms, results: [] };
    const results = [];
    items.forEach(it => {
      if (product && it.p !== product) return;
      let score = 0;
      for (const t of terms) {
        if (it.ft.includes(t)) score += 10;
        else if (it.fs.includes(t)) score += 4;
        else if (it.fx.includes(t)) score += 1;
        else return; // todos los términos deben aparecer
      }
      if (it.ft.includes(terms.join(' '))) score += 15;
      results.push({ it, score });
    });
    results.sort((a, b) => b.score - a.score || a.it.t.localeCompare(b.it.t, 'es'));
    return { terms, results: results.slice(0, 8) };
  }

  document.querySelectorAll('[data-search]').forEach(box => {
    const root = box.dataset.root || './';
    const product = box.dataset.product || '';
    const input = box.querySelector('input');
    const list = box.querySelector('[role="listbox"]');
    const status = box.querySelector('[data-search-status]');
    let active = -1;

    const options = () => [...list.querySelectorAll('[role="option"]')];
    const setActive = i => {
      const opts = options();
      opts.forEach((o, j) => o.setAttribute('aria-selected', String(j === i)));
      active = i;
      if (opts[i]) { input.setAttribute('aria-activedescendant', opts[i].id); opts[i].scrollIntoView({ block: 'nearest' }); }
      else input.removeAttribute('aria-activedescendant');
    };
    const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); setActive(-1); };
    const open = () => { list.hidden = false; input.setAttribute('aria-expanded', 'true'); };

    async function update() {
      const q = input.value.trim();
      if (q.length < 2) { close(); list.innerHTML = ''; status.textContent = ''; return; }
      const items = await loadIndex(root);
      if (input.value.trim() !== q) return;
      const { terms, results } = search(items, q, product);
      list.innerHTML = results.length
        ? results.map(({ it }, i) => `<a class="sp-search-result" id="sp-r-${i}" role="option" aria-selected="false" href="${root}${it.u}"><span class="sp-search-result-meta">${product ? '' : esc(it.pn) + ' · '}${esc(it.s)}</span><span class="sp-search-result-title">${highlight(it.t, terms)}</span><span class="sp-search-result-snippet">${snippet(it, terms)}</span></a>`).join('')
        : `<p class="sp-search-empty">No hay guías que coincidan con «${esc(q)}». Prueba con otras palabras o <a href="${root}../contacto/">contacta con nosotros</a>.</p>`;
      status.textContent = results.length ? `${results.length} resultados` : 'Sin resultados';
      active = -1;
      open();
    }

    input.addEventListener('focus', () => loadIndex(root));
    input.addEventListener('input', update);
    input.addEventListener('keydown', e => {
      const opts = options();
      if (e.key === 'ArrowDown' && opts.length) { e.preventDefault(); if (list.hidden) open(); setActive((active + 1) % opts.length); }
      else if (e.key === 'ArrowUp' && opts.length) { e.preventDefault(); setActive(active <= 0 ? opts.length - 1 : active - 1); }
      else if (e.key === 'Enter') {
        const target = opts[active] || (opts.length === 1 ? opts[0] : null);
        if (target) { e.preventDefault(); window.location.href = target.href; }
      } else if (e.key === 'Escape') { if (!list.hidden) { e.preventDefault(); close(); } }
    });
    document.addEventListener('click', e => { if (!box.contains(e.target)) close(); });
    box.addEventListener('focusout', e => { if (!box.contains(e.relatedTarget)) close(); });
  });

  /* ---------- «Ver todos» en las cards de sección ---------- */
  document.querySelectorAll('[data-show-all]').forEach(button => {
    const label = button.textContent;
    button.addEventListener('click', () => {
      const card = button.closest('.sp-section-card');
      const expanded = button.getAttribute('aria-expanded') === 'true';
      card.querySelectorAll('[data-extra]').forEach(li => { li.hidden = expanded; });
      button.setAttribute('aria-expanded', String(!expanded));
      button.textContent = expanded ? label : 'Ver menos';
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.querySelector('[data-lightbox]');
  if (lightbox) {
    const img = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('button');
    let opener = null;
    const close = () => {
      lightbox.hidden = true;
      document.body.classList.remove('sp-no-scroll');
      img.removeAttribute('src');
      opener?.focus();
    };
    document.querySelectorAll('.sp-zoom').forEach(link => {
      link.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        opener = link;
        const thumb = link.querySelector('img');
        img.src = link.href;
        img.alt = thumb?.alt || '';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', thumb?.alt || 'Imagen ampliada');
        lightbox.hidden = false;
        document.body.classList.add('sp-no-scroll');
        closeBtn.focus();
      });
    });
    lightbox.addEventListener('click', e => { if (e.target !== img) close(); });
    document.addEventListener('keydown', e => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); }
    });
  }
})();
