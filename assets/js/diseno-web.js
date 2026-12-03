/* Landing «Diseño web». La animación del hero y el hover de las FAQ vienen de home.js; aquí:
   1. Proceso: el raíl se rellena y los 5 pasos se encienden en orden al entrar en pantalla (una vez).
      Sin JS o con prefers-reduced-motion se ve el estado final.
   2. Medición: cta_click (location: hero / bloque05 / final), scroll_75 y faq_open (con la pregunta).
      Solo se envían a window.dataLayer si existe: esta página no carga ninguna analítica. Si se usa una con cookies,
      debe cargarse tras el consentimiento. */
(() => {
  'use strict';

  /* ---- 1. Proceso ---- */
  const steps = document.querySelector('#proceso .dw-steps');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (steps && !reduced && 'IntersectionObserver' in window) {
    steps.querySelectorAll('.dw-step').forEach((step, i) => step.style.setProperty('--i', i));
    document.documentElement.classList.add('dw-js');
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        /* También al recargar con el bloque ya por encima del viewport */
        const above = entry.rootBounds && entry.boundingClientRect.bottom < entry.rootBounds.top;
        if (!entry.isIntersecting && !above) return;
        steps.classList.add('is-run');
        io.disconnect();
      });
    }, { threshold: 0.25 });
    io.observe(steps);
  }

  /* ---- 2. Medición ---- */
  const track = (event, params) => {
    if (Array.isArray(window.dataLayer)) window.dataLayer.push(Object.assign({ event }, params));
  };

  document.querySelectorAll('a[data-cta]').forEach(link => {
    link.addEventListener('click', () => track('cta_click', { location: link.dataset.cta, servicio: 'diseno-web' }));
  });

  let scrolled = false;
  const onScroll = () => {
    if (scrolled) return;
    const root = document.documentElement;
    const max = root.scrollHeight - window.innerHeight;
    if (max > 0 && window.scrollY / max >= 0.75) {
      scrolled = true;
      track('scroll_75', { page: 'diseno-web' });
      window.removeEventListener('scroll', onScroll);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Una vez por pregunta y visita; la primera viene abierta por defecto y no cuenta hasta que se reabre */
  const seen = new Set();
  document.querySelectorAll('#preguntas-frecuentes details').forEach(item => {
    let ready = !item.open;
    item.addEventListener('toggle', () => {
      if (!item.open) { ready = true; return; }
      if (!ready) return;
      const question = item.querySelector('summary').textContent.trim();
      if (seen.has(question)) return;
      seen.add(question);
      track('faq_open', { question });
    });
  });
})();
