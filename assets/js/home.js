/* Solo las anclas corporativas; la navegación compartida procede de GoBuilder. */
(() => {
  'use strict';
  const navigation = document.querySelector('#navegacion-principal');
  const toggle = document.querySelector('.menu-toggle');
  if (!navigation || !toggle) return;
  navigation.querySelectorAll('a[href*="#"]').forEach(link => {
    link.removeAttribute('aria-current');
  });
  navigation.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    if (toggle.getAttribute('aria-expanded') === 'true') toggle.click();
    navigation.querySelectorAll('details[open]').forEach(item => { item.open = false; });
    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    target?.focus({preventScroll: true});
  });
})();

/* Hero · tarjetas de servicios: la tarjeta con ratón o foco se abre; al salir vuelve a abrirse la primera.
   El spotlight sigue al cursor solo con puntero fino. La primera nace abierta en el HTML. */
(() => {
  'use strict';
  const group = document.querySelector('.hs');
  if (!group) return;
  const cards = [...group.querySelectorAll('.hs-card')];
  const open = card => cards.forEach(item => item.classList.toggle('is-open', item === card));
  cards.forEach(card => {
    card.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') open(card); });
    card.addEventListener('focus', () => open(card));
    card.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', (event.clientX - box.left) + 'px');
      card.style.setProperty('--my', (event.clientY - box.top) + 'px');
    });
  });
  group.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !group.contains(document.activeElement)) open(cards[0]);
  });
  group.addEventListener('focusout', event => {
    if (!group.contains(event.relatedTarget)) open(cards[0]);
  });
})();

/* Soluciones: (1) el portátil entra con el scroll solo en vertical y escala (--p de 0 a 1, rAF + scroll pasivo; al llegar a 1
   se añade .is-landed y se quita el transform, así queda nítido); (2) los beneficios aparecen escalonados al entrar en pantalla
   (IntersectionObserver, una sola vez). Sin JS o con reduced-motion todo queda visible en su posición final. */
(() => {
  'use strict';
  const root = document.querySelector('#soluciones.sol');
  const stage = root && root.querySelector('.sol-stage');
  const laptop = stage && stage.querySelector('.sol-laptop-in');
  if (!stage || !laptop) return;
  const calls = [...stage.querySelectorAll('.sol-call')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  root.classList.add('sol-js');
  const land = () => { root.classList.add('is-landed'); laptop.style.removeProperty('--p'); };
  if (reduce.matches) { land(); calls.forEach(call => call.classList.add('is-in')); return; }

  let ticking = false;
  const update = () => {
    ticking = false;
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    const box = stage.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (viewport * 0.95 - box.top) / (viewport * 0.5)));
    laptop.style.setProperty('--p', progress.toFixed(3));
    if (progress >= 1) {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      land();
    }
  };
  const request = () => { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } };
  window.addEventListener('scroll', request, {passive: true});
  window.addEventListener('resize', request);
  update();

  const list = stage.querySelector('.sol-calls');
  const reveal = () => calls.forEach((call, index) => setTimeout(() => call.classList.add('is-in'), index * 140));
  if ('IntersectionObserver' in window && list) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      reveal();
    }, {threshold: 0.2});
    observer.observe(list);
  } else {
    reveal();
  }
})();

/* Soluciones: lista de beneficios como acordeón (un ítem abierto; el primero por defecto). Hover con puntero fino (retardo
   de 120 ms), clic/tap y teclado. Cada título es un <button> con aria-expanded y aria-controls; el panel es una región con
   aria-labelledby. */
(() => {
  'use strict';
  const root = document.querySelector('#soluciones.sol');
  if (!root) return;
  const items = [...root.querySelectorAll('.sol-call')];
  if (items.length < 2) return;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const triggers = items.map((item, index) => {
    const label = item.querySelector('.sol-trig');
    const body = item.querySelector('.sol-acc');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sol-trig';
    button.id = 'sol-trig-' + index;
    button.setAttribute('aria-controls', 'sol-acc-' + index);
    button.innerHTML = label.innerHTML;
    label.replaceWith(button);
    body.id = 'sol-acc-' + index;
    body.setAttribute('role', 'region');
    body.setAttribute('aria-labelledby', button.id);
    return button;
  });
  let current = -1;
  const open = index => {
    if (index === current) return;
    current = index;
    items[index].classList.add('is-in');
    items.forEach((item, i) => {
      const on = i === index;
      item.classList.toggle('is-open', on);
      triggers[i].setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  };
  let timer = 0;
  items.forEach((item, index) => {
    triggers[index].addEventListener('click', () => { clearTimeout(timer); open(index); });
    triggers[index].addEventListener('focus', () => item.classList.add('is-in'));
    item.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || !fine.matches) return;
      clearTimeout(timer);
      timer = setTimeout(() => open(index), 120);
    });
    item.addEventListener('pointerleave', () => clearTimeout(timer));
    triggers[index].addEventListener('keydown', event => {
      let next = -1;
      if (event.key === 'ArrowDown') next = (index + 1) % items.length;
      else if (event.key === 'ArrowUp') next = (index - 1 + items.length) % items.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = items.length - 1;
      if (next < 0) return;
      event.preventDefault();
      triggers[next].focus();
    });
  });
  open(0);
})();

/* Desarrollo a medida: la animación del código y sus chips están en assets/js/dev-animation.js (compartida con /desarrollo-a-medida/). */

/* Diseño web (.web-*): portátil y móvil dibujados en HTML/CSS. En sus pantallas se dibuja a la vez el wireframe de una web genérica, se
   rellena y se convierte en diseño final. Una única línea de tiempo (rAF) añade clases de fase cumulativas a .web-devices:
   p-draw (dibujo) · p-fill (barras) · p-adapt (el móvil se adapta) · p-design (diseño) · p-hold (pausa + etiquetas) · p-out (fundido).
   La lista 01–04 sigue las fases; hover/foco/clic salta a su fase y pausa el bucle. Sin JS o con reduced-motion queda el diseño final. */
(() => {
  'use strict';
  const section = document.querySelector('#diseno-web.web, .hero-web');
  if (!section) return;
  const dev = section.querySelector('.web-devices');
  const list = section.querySelector('.web-list');
  const scr = section.querySelector('.web-scr');
  const cur = section.querySelector('.web-cur');
  if (!dev) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ---- Lista: botones con aria-pressed ---- */
  /* La lista es opcional: la landing de Diseño web usa la animación sin lista */
  const items = (list ? [...list.children] : []).map(li => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'web-item';
    b.setAttribute('aria-pressed', 'false');
    b.append(...li.children);
    li.textContent = '';
    li.appendChild(b);
    return b;
  });
  const mark = n => items.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));

  if (reduced || !scr || !cur) {
    /* Estático: diseño final en ambos dispositivos; la lista solo resalta el ítem */
    mark(2);
    items.forEach((b, i) => b.addEventListener('click', () => mark(i)));
    return;
  }
  section.classList.add('web-js');

  /* ---- Línea de tiempo (ms) ---- */
  const PH = { draw: 400, fill: 3400, adapt: 5400, design: 6300, hold: 8300, out: 11300, total: 12000 };
  /* Instante al que salta cada ítem (estado al final de su fase) */
  const JUMP = [PH.adapt - 100, PH.adapt + 600, PH.hold - 50, PH.hold + 1400];
  const itemAt = t => (t < PH.adapt ? 0 : t < PH.design ? 1 : t < PH.hold ? 2 : 3);
  /* Clics del cursor en el portátil: [instante, x, y] en unidades de 1000 de ancho (coinciden con el retardo de cada bloque: --g * 160 ms) */
  const D = PH.design;
  const CLICKS = [[D, 700, 30], [D + 480, 220, 215], [D + 1120, 730, 215], [D + 1440, 500, 440], [D + 1760, 640, 552]];
  const MOVE = 300;

  let T = 0, ci = 0, cj = 0, hovered = false, holdMs = 0, started = false, inView = false, tabVisible = !document.hidden, raf = 0, last = 0, shown = -1;

  const setClasses = (t, instant) => {
    dev.classList.toggle('p-draw', t >= PH.draw);
    dev.classList.toggle('p-fill', t >= PH.fill);
    dev.classList.toggle('p-adapt', t >= PH.adapt && t < PH.design);
    dev.classList.toggle('p-design', t >= PH.design);
    dev.classList.toggle('p-hold', t >= PH.hold);
    dev.classList.toggle('p-out', t >= PH.out);
    dev.classList.toggle('p-cur', !instant && t >= CLICKS[0][0] - MOVE - 100 && t < PH.hold);
    const n = itemAt(t);
    if (n !== shown) { shown = n; mark(n); }
  };
  const placeCursor = (x, y) => {
    const u = scr.clientWidth / 1000;
    cur.style.transform = 'translate(' + (x * u).toFixed(1) + 'px,' + (y * u).toFixed(1) + 'px)';
  };
  const click = () => {
    cur.classList.remove('is-click');
    void cur.offsetWidth;
    cur.classList.add('is-click');
  };
  /* Salto instantáneo (reinicio del bucle o salto desde la lista): sin transiciones */
  const jump = t => {
    dev.classList.add('no-tr');
    T = t;
    ci = CLICKS.findIndex(c => c[0] - MOVE > t); if (ci < 0) ci = CLICKS.length;
    cj = CLICKS.findIndex(c => c[0] > t); if (cj < 0) cj = CLICKS.length;
    cur.classList.remove('is-click');
    placeCursor(900, 330);
    setClasses(t, true);
    void dev.offsetWidth;
    dev.classList.remove('no-tr');
  };

  const advance = dt => {
    if (hovered) return;
    if (holdMs > 0) { holdMs -= dt; return; }
    T += dt;
    if (T >= PH.total) { jump(0); return; }
    setClasses(T, false);
    while (ci < CLICKS.length && T >= CLICKS[ci][0] - MOVE) { placeCursor(CLICKS[ci][1], CLICKS[ci][2]); ci++; }
    while (cj < CLICKS.length && T >= CLICKS[cj][0]) { click(); cj++; }
  };
  const tick = now => {
    raf = requestAnimationFrame(tick);
    const dt = last ? Math.min(80, now - last) : 16;
    last = now;
    advance(dt);
  };
  const update = () => {
    const run = started && inView && tabVisible;
    if (run && !raf) { last = 0; raf = requestAnimationFrame(tick); }
    else if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  };

  /* ---- Lista: salta a su fase y pausa el bucle mientras el cursor (o el foco) está encima ---- */
  items.forEach((b, i) => {
    b.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || !fine.matches) return;
      hovered = true;
      jump(JUMP[i]);
    });
    b.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') hovered = false; });
    b.addEventListener('focus', () => { hovered = true; jump(JUMP[i]); });
    b.addEventListener('blur', () => { hovered = false; });
    b.addEventListener('click', () => { jump(JUMP[i]); holdMs = 6000; });
  });

  /* ---- Entrada con el scroll (una vez), pausa fuera de pantalla y con la pestaña oculta ---- */
  jump(0);
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      inView = entry.isIntersecting;
      if (entry.intersectionRatio >= 0.2 && !dev.classList.contains('is-in')) {
        dev.classList.add('is-in');
        setTimeout(() => { started = true; update(); }, 1100);
      }
    });
    update();
  }, { threshold: [0, 0.2, 0.5] });
  io.observe(dev);
  document.addEventListener('visibilitychange', () => { tabVisible = !document.hidden; update(); });

  /* ---- Parallax sutil con el cursor (solo ratón): portátil ±4 px, móvil ±10 px ---- */
  let parTimer = 0;
  dev.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || !fine.matches) return;
    clearTimeout(parTimer);
    dev.classList.add('is-par');
  });
  dev.addEventListener('pointermove', event => {
    if (!dev.classList.contains('is-par')) return;
    const box = dev.getBoundingClientRect();
    const clamp = v => Math.max(-1, Math.min(1, v));
    dev.style.setProperty('--px', clamp((event.clientX - box.left) / box.width * 2 - 1).toFixed(3));
    dev.style.setProperty('--py', clamp((event.clientY - box.top) / box.height * 2 - 1).toFixed(3));
  });
  dev.addEventListener('pointerleave', () => {
    dev.style.setProperty('--px', 0);
    dev.style.setProperty('--py', 0);
    parTimer = setTimeout(() => dev.classList.remove('is-par'), 380);
  });
})();

/* Preguntas frecuentes: con ratón, al pasar por una pregunta se despliega su respuesta y se cierran las demás (acordeón).
   Se usa pointermove con 120 ms de intención, no pointerenter, para que el desplazamiento del contenido al abrir/cerrar
   no despliegue en cascada la pregunta que queda bajo el cursor sin que este se mueva. El clic sigue funcionando como siempre
   (táctil y teclado incluidos). Al salir de la lista queda abierta la última. */
(() => {
  'use strict';
  const list = document.querySelector('#preguntas-frecuentes .faq-list');
  if (!list) return;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const items = [...list.querySelectorAll('details')];
  let timer = 0;
  let pending = null;
  const openOnly = target => items.forEach(item => { item.open = item === target; });
  items.forEach(item => {
    item.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !fine.matches || item.open || pending === item) return;
      clearTimeout(timer);
      pending = item;
      timer = setTimeout(() => {
        pending = null;
        if (item.matches(':hover')) openOnly(item);
      }, 120);
    });
    item.addEventListener('pointerleave', () => {
      if (pending !== item) return;
      clearTimeout(timer);
      pending = null;
    });
  });
})();
