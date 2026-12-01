/* GoBuilder ERP · sección #planes: entrada escalonada de las tarjetas (una sola vez, al entrar en pantalla).
   El estado oculto previo solo existe bajo html.plans-js, que se añade aquí si hay IntersectionObserver y no
   hay prefers-reduced-motion. Respaldo: si el observador no informa en 1,5 s, se quita plans-js y las
   tarjetas quedan visibles. Sin JS todo queda visible. El enlace de «Empezar gratis» no se define aquí:
   está en assets/js/script.js (SIGNUP_URL). */
(function () {
  'use strict';

  var grid = document.querySelector('#planes .plans-grid');
  if (!grid) return;

  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !('IntersectionObserver' in window)) return;

  var root = document.documentElement;
  root.classList.add('plans-js');

  var done = false;
  var fallback = setTimeout(function () {
    if (!done) root.classList.remove('plans-js');
  }, 1500);

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      done = true;
      clearTimeout(fallback);
      grid.classList.add('is-in');
      observer.disconnect();
    });
  }, { threshold: 0.15 });
  observer.observe(grid);
})();


/* Selector Mensual / Anual de Build Pro. Sin JS el selector queda oculto y se ve el precio mensual del HTML.
   Los precios viven solo aquí (PRICES); el texto se formatea en español (coma decimal, espacio antes de «€»). */
(function () {
  'use strict';

  var toggle = document.querySelector('#planes .plans-toggle');
  var card = document.querySelector('#planes .plans-card--pro');
  if (!toggle || !card) return;
  var amount = card.querySelector('[data-plans-amount]');
  var meta = card.querySelector('[data-plans-meta]');
  var saving = card.querySelector('[data-plans-saving]');
  if (!amount || !meta || !saving) return;

  // TODO: confirmar descuento anual del 20 % con el cliente
  var PRICES = { monthly: 39.99, annualTotal: 383.90, annualPerMonth: 31.99, savings: 95.98 };

  var NBSP = '\u00a0';
  var money = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function euros(n) { return money.format(n) + NBSP + '€'; }
  function amountHtml(n) {
    var text = money.format(n);
    var cut = text.lastIndexOf(',');
    return text.slice(0, cut) + '<span class="plans-cents">' + text.slice(cut) + NBSP + '€</span>';
  }

  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var OUT = 'plans-swap-out', IN = 'plans-swap-in';

  function plain(html) { var t = document.createElement('span'); t.innerHTML = html; return t.textContent; }

  function swap(el, html) {
    clearTimeout(el._swap);
    if (plain(html) === el.textContent && !el.classList.contains(OUT)) return;
    if (still) { el.innerHTML = html; el.classList.remove(OUT, IN); return; }
    el.classList.remove(IN);
    el.classList.add(OUT);
    el._swap = setTimeout(function () {
      el.innerHTML = html;
      el.classList.remove(OUT);
      el.classList.add(IN);
      el._swap = setTimeout(function () { el.classList.remove(IN); }, 220);
    }, 170);
  }

  // Espacios duros: la línea solo se parte en los « · », nunca dentro de «IVA incluido» ni «Hasta 3 usuarios».
  var IVA_USERS = 'IVA' + NBSP + 'incluido · Hasta' + NBSP + '3' + NBSP + 'usuarios';

  var VIEWS = {
    monthly: {
      amount: amountHtml(PRICES.monthly),
      meta: IVA_USERS
    },
    annual: {
      amount: amountHtml(PRICES.annualPerMonth),
      meta: euros(PRICES.annualTotal) + '/año, facturado anualmente · ' + IVA_USERS
    }
  };
  var SAVING_TEXT = 'Ahorras ' + euros(PRICES.savings) + ' al año';
  saving.textContent = SAVING_TEXT;

  function show(mode) {
    var view = VIEWS[mode];
    toggle.setAttribute('data-value', mode);
    place();
    card.classList.toggle('is-annual', mode === 'annual');
    swap(amount, view.amount);
    swap(meta, view.meta);
  }

  // Los precios del HTML son el respaldo sin JS: solo se reescriben si difieren (evita anuncios al cargar).
  if (plain(VIEWS.monthly.amount) !== amount.textContent) amount.innerHTML = VIEWS.monthly.amount;

  // La pastilla se coloca midiendo la opción marcada (cada opción mide lo que su texto).
  var thumb = toggle.querySelector('.plans-toggle-thumb');
  function place() {
    var checked = toggle.querySelector('input:checked');
    if (!checked || !thumb) return;
    var opt = checked.parentNode;
    thumb.style.width = opt.offsetWidth + 'px';
    thumb.style.transform = 'translateX(' + opt.offsetLeft + 'px)';
  }

  toggle.hidden = false;
  place();
  requestAnimationFrame(function () { toggle.classList.add('is-ready'); });
  window.addEventListener('resize', place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  toggle.addEventListener('change', function (event) {
    if (event.target && event.target.name === 'plans-billing') show(event.target.value);
  });
})();
