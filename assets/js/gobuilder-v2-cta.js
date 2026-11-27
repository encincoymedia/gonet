/* GoBuilder ERP (borrador v2) · tarjeta de foto del CTA de #precios. Compatible con Safari >= 13.
   - Entrada: una sola vez, al entrar en pantalla (IntersectionObserver). El estado oculto previo solo
     existe bajo html.pc-js, que se añade aquí si hay IntersectionObserver y no hay reduced-motion.
     Respaldo: si el observador no informa en 1,5 s se quita pc-js y la tarjeta queda visible.
   - Tilt (+-8 grados) y brillo de cristal siguiendo el puntero sobre TODO el panel, con lerp en rAF.
   El script solo escribe variables CSS en la tarjeta (--pc-nx / --pc-ny de -1 a 1 y --pc-gx / --pc-gy);
   el CSS compone el transform. Tilt solo con (hover: hover), (pointer: fine) y >= 1024px.
   Con prefers-reduced-motion todo queda estático. Sin JS la tarjeta queda visible en reposo. */
(function () {
  'use strict';

  var panel = document.querySelector('#precios .pricing-panel');
  var shot = panel && panel.querySelector('.pc-shot');
  var card = shot && shot.querySelector('.pc-card');
  var photo = shot && shot.querySelector('.pc-photo');
  if (!card || !photo) return;

  /* matchMedia compatible con Safari < 14 (sin addEventListener en MediaQueryList) */
  function onChange(mql, fn) {
    if (mql.addEventListener) mql.addEventListener('change', fn);
    else if (mql.addListener) mql.addListener(fn);
  }

  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var root = document.documentElement;

  /* ---- Entrada al hacer scroll (una vez) ---- */
  if (!still.matches && 'IntersectionObserver' in window) {
    root.classList.add('pc-js');
    var reported = false;
    var io = new IntersectionObserver(function (entries) {
      reported = true;
      var visible = false;
      for (var i = 0; i < entries.length; i++) if (entries[i].isIntersecting) visible = true;
      if (!visible) return;
      io.disconnect();
      shot.classList.add('pc-in');                  /* lanza la animación de entrada (keyframes) */
    }, { threshold: 0.25 });
    io.observe(shot);
    /* Respaldo: si el navegador nunca avisa, se quita el estado oculto. */
    setTimeout(function () { if (!reported) root.classList.remove('pc-js'); }, 1500);
  }

  /* ---- Tilt + brillo ---- */
  var fine = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  var tx = 0, ty = 0, cx = 0, cy = 0, frame = 0, bound = false;

  function loop() {
    cx += (tx - cx) * 0.1;
    cy += (ty - cy) * 0.1;
    card.style.setProperty('--pc-nx', cx.toFixed(4));
    card.style.setProperty('--pc-ny', cy.toFixed(4));
    if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
      frame = requestAnimationFrame(loop);
    } else {
      frame = 0;
      if (tx === 0 && ty === 0) {                   /* vuelta al reposo completada */
        shot.classList.remove('pc-active');
        card.style.removeProperty('--pc-nx');
        card.style.removeProperty('--pc-ny');
      }
    }
  }
  function kick() { if (!frame) frame = requestAnimationFrame(loop); }

  function onMove(ev) {
    var r = panel.getBoundingClientRect();
    tx = Math.max(-1, Math.min(1, ((ev.clientX - r.left) / r.width - 0.5) * 2));
    ty = Math.max(-1, Math.min(1, ((ev.clientY - r.top) / r.height - 0.5) * 2));
    var g = photo.getBoundingClientRect();
    card.style.setProperty('--pc-gx', (((ev.clientX - g.left) / g.width) * 100).toFixed(1) + '%');
    card.style.setProperty('--pc-gy', (((ev.clientY - g.top) / g.height) * 100).toFixed(1) + '%');
    shot.classList.add('pc-active');
    kick();
  }
  function onLeave() { tx = 0; ty = 0; kick(); }

  function sync() {
    if (fine.matches && !bound) {
      panel.addEventListener('pointermove', onMove);
      panel.addEventListener('pointerleave', onLeave);
      bound = true;
    } else if (!fine.matches && bound) {
      panel.removeEventListener('pointermove', onMove);
      panel.removeEventListener('pointerleave', onLeave);
      bound = false;
      tx = ty = cx = cy = 0;
      shot.classList.remove('pc-active');
      card.style.removeProperty('--pc-nx');
      card.style.removeProperty('--pc-ny');
    }
  }
  onChange(fine, sync);
  sync();
})();
