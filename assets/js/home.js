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

/* Desarrollo a medida: UNA sola línea de tiempo dirigida por la escritura del código. Se escribe carácter a carácter (28 ms) con
   250 ms de pausa entre líneas; al terminar una línea con data-reveal, se lanza la aparición de su elemento del lienzo (.is-on).
   Nada aparece antes de que su línea esté escrita y no hay temporizadores independientes en el lienzo. Arranca al entrar en
   pantalla (una vez; puede repetirse al volver pasados 12 s o más), el cursor queda parpadeando al final y, con puntero fino, al
   pasar sobre una línea ya escrita se resalta su elemento. Con reduced-motion no se hace nada: el estado base del CSS es el final.
   También ajusta --dev-bleed (sobresaliente derecho de la pantalla) para que nunca haya scroll lateral. */
(() => {
  'use strict';
  const root = document.querySelector('#desarrollo-a-medida.dev');
  const visual = root && root.querySelector('.dev-visual');
  if (!visual) return;

  const panel = root.querySelector('.dev-panel');
  const wide = window.matchMedia('(min-width: 960px)');
  let queued = false;
  const fitBleed = () => {
    queued = false;
    if (!panel) return;
    if (!wide.matches) { panel.style.removeProperty('--dev-bleed'); return; }
    const free = document.documentElement.clientWidth - panel.getBoundingClientRect().right;
    panel.style.setProperty('--dev-bleed', Math.max(0, Math.min(64, Math.floor(free - 16))) + 'px');
  };
  const requestFit = () => { if (!queued) { queued = true; window.requestAnimationFrame(fitBleed); } };
  fitBleed();
  window.addEventListener('resize', requestFit);
  window.addEventListener('load', fitBleed);

  /* ---- Chips 01–04 (.dev-list): cada <li> pasa a <button aria-pressed>; sin JS quedan como texto ---- */
  const chipList = root.querySelector('.dev-list');
  const items = chipList ? [...chipList.children].map(li => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'dev-item';
    b.setAttribute('aria-pressed', 'false');
    b.append(...li.childNodes);
    li.appendChild(b);
    return b;
  }) : [];
  const mark = n => items.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    /* Estado final completo: chip 04 activo y los clics solo cambian el resaltado */
    mark(items.length - 1);
    items.forEach((b, i) => b.addEventListener('click', () => mark(i)));
    return;
  }

  root.classList.add('dev-js');
  const lines = [...visual.querySelectorAll('.dev-ln')];
  const chip = visual.querySelector('[data-dev="chip"]');
  const find = id => visual.querySelector('[data-dev="' + id + '"]');
  const CHAR = 28, PAUSE = 250, REPLAY = 12000;
  let token = 0;
  let state = 'idle';
  let doneAt = 0;

  const sleep = (ms, mine) => new Promise(resolve => setTimeout(() => resolve(mine === token), ms));
  const flash = el => {
    if (!el) return;
    el.classList.add('dev-hl');
    setTimeout(() => el.classList.remove('dev-hl'), 800);
  };
  const appear = id => {
    const el = find(id);
    if (!el) return;
    el.classList.add('is-on');
    flash(el);
  };
  const actions = {
    chip: () => { chip.dataset.state = '1'; chip.classList.add('is-on'); },
    frame: () => appear('frame'),
    loader: () => {
      const loader = find('loader');
      loader.classList.add('is-on');
      setTimeout(() => loader.classList.remove('is-on'), 600);
      chip.dataset.state = '2';
    },
    panel: () => appear('panel'),
    head: () => appear('head'),
    form: () => appear('form'),
    table: () => appear('table'),
    chart: () => appear('chart'),
    done: () => { chip.dataset.state = '3'; }
  };

  /* Fases de los chips: índice de la PRIMERA línea de cada fase. Con las 13 líneas actuales:
     0 → import … useFetch (0–3) · 1 → return ( · <Panel> · <Cabecera /> · <Form /> (4–7) · 2 → <Tabla /> · <Grafico /> (8–9)
     3 → </Panel> · ); · } (10–12). Una fase acaba donde empieza la siguiente. */
  const PHASES = [0, 4, 8, 10];
  const phaseOf = index => PHASES.reduce((n, start, i) => (index >= start ? i : n), 0);
  const phaseEnd = n => (n + 1 < PHASES.length ? PHASES[n + 1] : lines.length) - 1;
  let finished = false;   // la escritura completa llegó al final al menos una vez desde el último reinicio

  const reset = () => {
    token += 1;
    lines.forEach(line => {
      line.classList.remove('is-typing', 'dev-end', 'dev-written');
      line.querySelector('.dev-t').style.maxWidth = '';
    });
    visual.querySelectorAll('.is-on, .dev-hl').forEach(el => el.classList.remove('is-on', 'dev-hl'));
    chip.removeAttribute('data-state');
  };

  /* Estado final de cada data-reveal sin animar (para los saltos): sin destello ni loader visible */
  const settle = id => {
    if (!id) return;
    if (id === 'chip') { chip.dataset.state = '1'; chip.classList.add('is-on'); }
    else if (id === 'loader') chip.dataset.state = '2';
    else if (id === 'done') chip.dataset.state = '3';
    else { const el = find(id); if (el) el.classList.add('is-on'); }
  };
  /* Deja escritas las líneas 0..last (con sus piezas del lienzo) y vacías las siguientes, sin transiciones.
     reset() incrementa token, así que cualquier escritura en curso se detiene en su siguiente espera. */
  const renderUpTo = last => {
    reset();
    visual.classList.add('no-tr');
    lines.forEach((line, index) => {
      if (index > last) return;
      line.classList.add('dev-written');
      line.querySelector('.dev-t').style.maxWidth = 'none';
      settle(line.dataset.reveal);
    });
    lines[last].classList.add('dev-end');
    mark(phaseOf(last));
    void visual.offsetWidth;
    visual.classList.remove('no-tr');
  };

  /* Escribe desde la línea `from` hasta el final. from = 0 reinicia todo; from > 0 continúa sobre lo ya escrito. */
  const run = async (from = 0) => {
    if (from === 0) { reset(); finished = false; }
    else {
      token += 1;
      lines.forEach(line => line.classList.remove('dev-end', 'is-typing'));
    }
    const mine = token;
    state = 'running';
    if (from > 0 && from < lines.length && !(await sleep(PAUSE, mine))) return;
    for (let index = from; index < lines.length; index += 1) {
      const line = lines[index];
      mark(phaseOf(index));
      const target = line.querySelector('.dev-t');
      const text = target.textContent;
      const indent = text.length - text.trimStart().length;
      line.classList.add('is-typing');
      target.style.maxWidth = indent + 'ch';
      for (let count = indent + 1; count <= text.length; count += 1) {
        if (!(await sleep(CHAR, mine))) return;
        target.style.maxWidth = count + 'ch';
      }
      target.style.maxWidth = 'none';
      line.classList.remove('is-typing');
      line.classList.add('dev-written');
      const action = actions[line.dataset.reveal];
      if (action) action();
      if (index < lines.length - 1 && !(await sleep(PAUSE, mine))) return;
    }
    lines[lines.length - 1].classList.add('dev-end');
    mark(PHASES.length - 1);
    state = 'done';
    finished = true;
    doneAt = Date.now();
  };

  /* Arranque al entrar en pantalla; repetición solo si vuelve pasados 12 s desde que terminó */
  let outside = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (state === 'idle' || (state === 'done' && outside && Date.now() - doneAt >= REPLAY)) run();
        outside = false;
      } else {
        outside = true;
      }
    }), {threshold: 0.35}).observe(visual);
  } else {
    run();
  }

  /* ---- Chips: saltan a su fase y pausan; al soltar se continúa desde la línea siguiente a esa fase ----
     hover (solo ratón con puntero fino) y foco de teclado pausan mientras duran; el clic (también táctil) pausa 6 s. */
  const chipFine = window.matchMedia('(hover: hover) and (pointer: fine)');
  let hovered = false, focused = false, holdTimer = 0, pausedAt = -1;
  const jumpTo = n => {
    if (state !== 'paused') state = 'paused';
    pausedAt = phaseEnd(n);
    renderUpTo(pausedAt);
  };
  const resume = () => {
    if (hovered || focused || holdTimer || state !== 'paused') return;
    if (finished) { renderUpTo(lines.length - 1); state = 'done'; return; }   // ya había terminado: estado final completo
    run(pausedAt + 1);
  };
  items.forEach((b, i) => {
    b.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || !chipFine.matches) return;
      hovered = true;
      jumpTo(i);
    });
    b.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse' || !hovered) return;
      hovered = false;
      resume();
    });
    b.addEventListener('focus', () => {
      if (!b.matches(':focus-visible')) return;   // el foco por clic/toque lo gestiona el clic
      focused = true;
      jumpTo(i);
    });
    b.addEventListener('blur', () => {
      if (!focused) return;
      focused = false;
      resume();
    });
    b.addEventListener('click', () => {
      jumpTo(i);
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => { holdTimer = 0; resume(); }, 6000);
    });
  });

  /* Hover sobre una línea ya escrita: resalta su elemento del lienzo */
  const fine = window.matchMedia('(min-width: 960px) and (hover: hover) and (pointer: fine)');
  lines.forEach(line => {
    const id = line.dataset.reveal;
    if (!id) return;
    const target = find(id === 'done' ? 'chip' : id);
    if (!target || id === 'loader') return;
    line.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && fine.matches && line.classList.contains('dev-written')) target.classList.add('dev-hl');
    });
    line.addEventListener('pointerleave', () => target.classList.remove('dev-hl'));
  });

  /* Tilt ±4° con el cursor (solo ratón en escritorio) */
  let timer = 0;
  visual.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || !fine.matches) return;
    clearTimeout(timer);
    visual.classList.add('is-tilt');
  });
  visual.addEventListener('pointermove', event => {
    if (!visual.classList.contains('is-tilt')) return;
    const box = visual.getBoundingClientRect();
    const clamp = value => Math.max(-1, Math.min(1, value));
    visual.style.setProperty('--tx', clamp((event.clientX - box.left) / box.width * 2 - 1).toFixed(3));
    visual.style.setProperty('--ty', clamp((event.clientY - box.top) / box.height * 2 - 1).toFixed(3));
  });
  visual.addEventListener('pointerleave', () => {
    visual.style.setProperty('--tx', 0);
    visual.style.setProperty('--ty', 0);
    timer = setTimeout(() => visual.classList.remove('is-tilt'), 350);
  });
})();

/* Diseño web (.web-*): portátil y móvil dibujados en HTML/CSS. En sus pantallas se dibuja a la vez el wireframe de una web genérica, se
   rellena y se convierte en diseño final. Una única línea de tiempo (rAF) añade clases de fase cumulativas a .web-devices:
   p-draw (dibujo) · p-fill (barras) · p-adapt (el móvil se adapta) · p-design (diseño) · p-hold (pausa + etiquetas) · p-out (fundido).
   La lista 01–04 sigue las fases; hover/foco/clic salta a su fase y pausa el bucle. Sin JS o con reduced-motion queda el diseño final. */
(() => {
  'use strict';
  const section = document.querySelector('#diseno-web.web');
  if (!section) return;
  const dev = section.querySelector('.web-devices');
  const list = section.querySelector('.web-list');
  const scr = section.querySelector('.web-scr');
  const cur = section.querySelector('.web-cur');
  if (!dev || !list) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ---- Lista: botones con aria-pressed ---- */
  const items = [...list.children].map(li => {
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
