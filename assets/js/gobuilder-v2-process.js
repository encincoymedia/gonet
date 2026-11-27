/* GoBuilder ERP (borrador v2) · sección «Cada etapa de tu obra, conectada».
   Microinteracciones sin librerías:
   1. Relleno del raíl central según el scroll.
   2. Activación única de cada paso (.is-in) al entrar en pantalla.
   3. Inclinación 3D de la ilustración + parallax de chips (solo puntero fino, escritorio).
   Mejora progresiva: sin JS (o con prefers-reduced-motion) todo se ve en su estado final. */
(() => {
  'use strict';

  const list = document.querySelector('#como-funciona .pv-timeline');
  if (!list) return;

  const steps = [...list.querySelectorAll('.pv-step')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Con movimiento reducido (o sin IntersectionObserver) no se oculta nada: estado final. */
  if (reduced.matches || !('IntersectionObserver' in window)) {
    steps.forEach(step => step.classList.add('is-in'));
    return;
  }

  /* Activa los estados "previos a la animación" del CSS. Síncrono, antes del primer scroll. */
  document.documentElement.classList.add('pv-js');

  /* ---- 1. Raíl: el relleno crece con el scroll ------------------------------------- */
  const nodes = steps.map(step => step.querySelector('.pv-node'));
  const firstNode = nodes[0];
  const lastNode = nodes[nodes.length - 1];
  let railVisible = true;   /* se corrige con el observer de abajo */
  let railTicking = false;
  let lastRailTop = -1;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const updateRail = () => {
    railTicking = false;
    const listBox = list.getBoundingClientRect();
    const first = firstNode.getBoundingClientRect();
    const last = lastNode.getBoundingClientRect();
    const startY = first.top + first.height / 2;          /* centro del 1.er nodo */
    const endY = last.top + last.height / 2;              /* centro del último nodo */
    const railTop = startY - listBox.top;                 /* donde nace el raíl dentro de la lista */
    const railLength = listBox.height - railTop;
    const reference = window.innerHeight * 0.7;           /* "línea de lectura" al 70 % del viewport */
    const filled = clamp(reference - startY, 0, endY - startY);

    if (Math.abs(railTop - lastRailTop) > 0.5) {          /* ajuste fino si el texto altera la altura */
      list.style.setProperty('--pv-rail-top', `${railTop.toFixed(1)}px`);
      lastRailTop = railTop;
    }
    list.style.setProperty('--pv-progress', (filled / railLength).toFixed(4));
  };

  const requestRail = () => {
    if (railTicking || !railVisible) return;
    railTicking = true;
    requestAnimationFrame(updateRail);
  };

  /* Solo se calcula mientras la lista está cerca del viewport */
  new IntersectionObserver(entries => {
    railVisible = entries[entries.length - 1].isIntersecting;
    requestRail();
  }, { rootMargin: '200px 0px' }).observe(list);

  window.addEventListener('scroll', requestRail, { passive: true });
  window.addEventListener('resize', () => { lastRailTop = -1; railVisible = true; requestRail(); });
  updateRail();

  /* ---- 2. Activación única de cada paso -------------------------------------------- */
  /* Se observa el nodo: el paso se activa cuando llega a la "línea de lectura" (70 %),
     que es donde también llega el relleno del raíl. */
  let stepsReported = false;
  const stepObserver = new IntersectionObserver((entries, observer) => {
    stepsReported = true;
    entries.forEach(entry => {
      /* También se activa si el nodo ya quedó por encima del viewport (recarga con scroll) */
      const above = entry.rootBounds && entry.boundingClientRect.top < entry.rootBounds.top;
      if (!entry.isIntersecting && !above) return;
      entry.target.closest('.pv-step').classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -30% 0px', threshold: 0 });
  nodes.forEach(node => stepObserver.observe(node));
  /* Respaldo: si el navegador nunca avisa (observador que no dispara), se muestran todos los pasos a los 1,5 s. */
  setTimeout(() => { if (!stepsReported) steps.forEach(step => step.classList.add('is-in')); }, 1500);

  /* ---- 3. Inclinación 3D + parallax de chips (puntero fino, escritorio) ------------ */
  const MAX_TILT = 8;                                      /* grados */
  const CHIP_SHIFT = 14;                                   /* px de parallax */
  const fine = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');

  list.querySelectorAll('.pv-art').forEach(art => {
    const tilt = art.querySelector('.pv-tilt');
    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      tilt.style.setProperty('--pv-ry', `${(x * MAX_TILT).toFixed(2)}deg`);
      tilt.style.setProperty('--pv-rx', `${(-y * MAX_TILT).toFixed(2)}deg`);
      tilt.style.setProperty('--pv-cx', `${(x * CHIP_SHIFT).toFixed(1)}px`);
      tilt.style.setProperty('--pv-cy', `${(y * CHIP_SHIFT).toFixed(1)}px`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(apply); };
    const reset = () => { x = 0; y = 0; schedule(); };

    art.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !fine.matches || reduced.matches) return;
      const box = art.getBoundingClientRect();
      x = clamp((event.clientX - box.left) / box.width - 0.5, -0.5, 0.5) * 2;   /* -1..1 */
      y = clamp((event.clientY - box.top) / box.height - 0.5, -0.5, 0.5) * 2;
      schedule();
    });
    art.addEventListener('pointerleave', reset);
    fine.addEventListener('change', reset);
  });
})();
