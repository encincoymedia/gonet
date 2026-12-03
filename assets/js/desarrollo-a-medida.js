/* Landing «Desarrollo a medida». La animación del hero y sus chips vienen de dev-animation.js, el proceso de
   gobuilder-v2-process.js y el hover de las FAQ de home.js; aquí solo la medición:
   cta_click (location: hero / final), chip_interact (capacidad del chip del hero), faq_open (pregunta) y click_gobuilder
   (location: bloque04 / bloque07). Solo se envían a window.dataLayer si existe: esta página no carga ninguna analítica. Si se
   usa una con cookies, debe cargarse tras el consentimiento. */
(() => {
  'use strict';
  const SERVICE = 'desarrollo-a-medida';
  const track = (event, params) => {
    if (Array.isArray(window.dataLayer)) window.dataLayer.push(Object.assign({ event }, params));
  };

  document.querySelectorAll('a[data-cta]').forEach(link => {
    link.addEventListener('click', () => track('cta_click', { location: link.dataset.cta, servicio: SERVICE }));
  });
  document.querySelectorAll('a[data-gobuilder]').forEach(link => {
    link.addEventListener('click', () => track('click_gobuilder', { location: link.dataset.gobuilder, page: SERVICE }));
  });

  /* Chips del hero: dev-animation.js los convierte en botones; se mide el clic (también táctil y teclado) */
  const chips = document.querySelector('.hero-dev-chips');
  if (chips) chips.addEventListener('click', event => {
    const chip = event.target.closest('.dev-item');
    if (chip) track('chip_interact', { chip: chip.textContent.trim(), page: SERVICE });
  });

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
      track('faq_open', { question, page: SERVICE });
    });
  });
})();
