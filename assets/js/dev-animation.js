/* Animación «del código a la herramienta» (.dev-*) y sus chips 01–04. Compartida por la Home (tarjeta Desarrollo a medida)
   y la landing /desarrollo-a-medida/ (hero). Estilos: assets/css/dev-animation.css.
   Se inicia en cada contenedor con [data-dev-anim] que tenga un .dev-visual dentro (y, opcional, una lista .dev-list de chips).
   Si el contenedor tiene un .dev-panel (Home), ajusta además --dev-bleed. */
/* Desarrollo a medida: UNA sola línea de tiempo dirigida por la escritura del código. Se escribe carácter a carácter (28 ms) con
   250 ms de pausa entre líneas; al terminar una línea con data-reveal, se lanza la aparición de su elemento del lienzo (.is-on).
   Nada aparece antes de que su línea esté escrita y no hay temporizadores independientes en el lienzo. Arranca al entrar en
   pantalla (una vez; puede repetirse al volver pasados 12 s o más), el cursor queda parpadeando al final y, con puntero fino, al
   pasar sobre una línea ya escrita se resalta su elemento. Con reduced-motion no se hace nada: el estado base del CSS es el final.
   También ajusta --dev-bleed (sobresaliente derecho de la pantalla) para que nunca haya scroll lateral. */
(() => {
  'use strict';
  const init = root => {
    const visual = root.querySelector('.dev-visual');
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
  };
  document.querySelectorAll('[data-dev-anim]').forEach(init);
})();
