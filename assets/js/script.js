/* Desplegables nativos y navegación por páginas; sin dependencias. */
(() => {
  'use strict';
  /* Enlace de registro de GoBuilder: se define aquí, una sola vez, y se aplica a todo enlace con data-signup
     («Empezar gratis»). Se abre en la misma pestaña y sin parámetros.
     TODO: URL provisional; cambiar cuando GoBuilder tenga su dominio definitivo. */
  const SIGNUP_URL = 'https://www.gosolutions.ch/gobuilder/Home/Signup';
  document.querySelectorAll('a[data-signup]').forEach(link => link.setAttribute('href', SIGNUP_URL));
})();
(() => {
  'use strict';
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navegacion-principal');
  if (!header || !toggle || !navigation) return;
  const desktop = window.matchMedia('(min-width: 1024px)');
  const label = toggle.querySelector('.menu-label');
  const dropdowns = [...header.querySelectorAll('.nav-dropdown')];
  const closeDropdowns = (except = null) => {
    dropdowns.forEach(dropdown => {
      if (dropdown !== except) {
        dropdown.open = false;
        dropdown.querySelector('summary')?.setAttribute('aria-expanded', 'false');
      }
    });
  };
  const setMenu = expanded => {
    toggle.setAttribute('aria-expanded', String(expanded));
    navigation.hidden = !desktop.matches && !expanded;
    if (label) label.textContent = expanded ? 'Cerrar' : 'Menú';
    if (!expanded) closeDropdowns();
  };
  const syncViewport = () => {
    const focusedInside = navigation.contains(document.activeElement);
    toggle.hidden = desktop.matches;
    setMenu(false);
    if (!desktop.matches && focusedInside) toggle.focus();
    else if (desktop.matches && document.activeElement === toggle) navigation.querySelector('summary, a')?.focus();
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  dropdowns.forEach(dropdown => {
    dropdown.addEventListener('toggle', () => {
      dropdown.querySelector('summary').setAttribute('aria-expanded', String(dropdown.open));
      if (dropdown.open) closeDropdowns(dropdown);
    });
  });
  /* Apertura con hover: solo con ratón en escritorio. Se abre al entrar y se cierra al salir con un
     pequeño retardo (así se puede cruzar el hueco entre el título y el panel). En táctil, móvil y teclado
     sigue funcionando como antes (toque o Enter/Espacio). Un clic de ratón sobre lo ya abierto por hover
     no lo cierra. */
  const hoverMode = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
  const CLOSE_DELAY = 180;
  dropdowns.forEach(dropdown => {
    const summary = dropdown.querySelector('summary');
    let closeTimer = 0;
    let openedByHover = false;
    dropdown.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || !hoverMode.matches) return;
      clearTimeout(closeTimer);
      closeDropdowns(dropdown);
      if (!dropdown.open) { dropdown.open = true; openedByHover = true; }
    });
    dropdown.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse' || !hoverMode.matches) return;
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        if (openedByHover) dropdown.open = false;
        openedByHover = false;
      }, CLOSE_DELAY);
    });
    summary.addEventListener('click', event => {
      // event.detail === 0: activación por teclado, que sí alterna como siempre
      if (hoverMode.matches && event.detail !== 0 && openedByHover) event.preventDefault();
    });
    dropdown.addEventListener('toggle', () => { if (!dropdown.open) openedByHover = false; });
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) {
      const focusedInside = navigation.contains(document.activeElement);
      setMenu(false);
      if (focusedInside && !desktop.matches) toggle.focus();
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const openDropdown = dropdowns.find(dropdown => dropdown.open);
    if (openDropdown) {
      closeDropdowns();
      openDropdown.querySelector('summary').focus();
      event.preventDefault();
    } else if (!desktop.matches && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
      event.preventDefault();
    }
  });
  header.addEventListener('focusout', event => {
    // Sin nuevo destino de foco, esperar al clic exterior para no ocultar
    // el enlace antes de que termine la pulsación del ratón.
    if (event.relatedTarget && !header.contains(event.relatedTarget)) closeDropdowns();
  });
  const currentPath = location.pathname.replace(/\/$/, '') || '/';
  navigation.querySelectorAll('a[href]').forEach(link => {
    const url = new URL(link.href, location.href);
    const path = url.pathname.replace(/\/$/, '') || '/';
    /* Los enlaces a un ancla (p. ej. «Precios» → gobuilder-erp/#planes) no marcan la página como actual. */
    if (path === currentPath && !url.hash) link.setAttribute('aria-current', 'page');
  });
  /* Un enlace a un ancla de la propia página cierra el menú móvil para dejar ver la sección. */
  navigation.addEventListener('click', event => {
    const link = event.target.closest('a[href*="#"]');
    if (!link) return;
    const url = new URL(link.href, location.href);
    if (url.pathname.replace(/\/$/, '') === currentPath && url.hash) setMenu(false);
  });
  desktop.addEventListener('change', syncViewport);
  syncViewport();
})();
