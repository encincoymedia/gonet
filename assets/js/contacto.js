/* Contacto: formulario cualificado.
   - Preselecciona el servicio con ?servicio=diseno-web (u otro valor del <select>).
   - Muestra el bloque «Sobre tu web» solo para Diseño web y «Sobre tu proyecto» solo para Desarrollo a medida (sin JS se ven
     los dos).
   - Valida en el navegador, envía y registra form_submit (en window.dataLayer, si existe), con la opción de «¿Qué necesitas?».
   Envío: si FORM_ENDPOINT tiene una URL se hace POST (FormData) a ese servidor; mientras esté vacío, se abre el correo del
   visitante con la solicitud redactada para info@gonet.com. */
(() => {
  'use strict';
  const FORM_ENDPOINT = '';            /* URL del servicio de formularios */
  const TO = 'info@gonet.com';

  const form = document.getElementById('ct-form');
  if (!form) return;
  const service = form.elements.servicio;
  const blocks = [[form.querySelector('[data-ct-web]'), 'diseno-web'], [form.querySelector('[data-ct-dev]'), 'desarrollo-a-medida']];
  const error = form.querySelector('[data-ct-error]');
  const done = document.querySelector('[data-ct-done]');

  /* ---- Servicio preseleccionado por la URL ---- */
  const wanted = new URLSearchParams(location.search).get('servicio');
  if (wanted && [...service.options].some(o => o.value === wanted)) service.value = wanted;

  /* Cada bloque solo se ve con su servicio; deshabilitado, sus campos no se validan ni se envían */
  const syncBlocks = () => blocks.forEach(([block, value]) => {
    if (!block) return;
    const on = service.value === value;
    block.hidden = !on;
    block.disabled = !on;
  });
  service.addEventListener('change', syncBlocks);
  syncBlocks();

  /* ---- Validación ---- */
  const labelOf = field => {
    if (field.name === 'privacidad') return 'aceptar la política de privacidad';
    const l = form.querySelector('label[for="' + field.id + '"]');
    return l ? l.firstChild.textContent.trim().toLowerCase() : field.name;
  };
  const check = () => {
    const bad = [...form.elements].filter(el => el.willValidate && !el.disabled && !el.checkValidity());
    form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
    bad.forEach(el => el.setAttribute('aria-invalid', 'true'));
    return bad;
  };
  form.addEventListener('input', event => {
    if (event.target.getAttribute('aria-invalid') && event.target.checkValidity()) event.target.removeAttribute('aria-invalid');
  });

  /* ---- Envío ---- */
  const track = (event, params) => {
    if (Array.isArray(window.dataLayer)) window.dataLayer.push(Object.assign({ event }, params));
  };
  const summary = data => {
    const rows = [
      ['Nombre', data.get('nombre')], ['Empresa', data.get('empresa')], ['Email', data.get('email')], ['Teléfono', data.get('telefono')],
      ['Servicio', service.options[service.selectedIndex].text],
      ['Tipo de proyecto', data.get('tipo')], ['Web actual', data.get('web_actual')],
      ['Presupuesto orientativo', data.get('presupuesto')], ['Plazo', data.get('plazo')],
      ['Qué necesita', data.get('necesidad')], ['Programas que usan', data.get('programas')],
      ['Tamaño de la empresa', data.get('tamano')], ['Cuándo empezar', data.get('inicio')]
    ].filter(r => r[1]);
    return rows.map(r => r[0] + ': ' + r[1]).join('\n') + '\n\n' + data.get('mensaje');
  };
  const finish = text => {
    if (text) done.querySelector('[data-ct-done-text]').textContent = text;
    form.hidden = true;
    done.hidden = false;
    done.focus();
  };

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const bad = check();
    if (bad.length) {
      error.textContent = 'Revisa estos campos: ' + bad.map(labelOf).join(', ') + '.';
      error.hidden = false;
      bad[0].focus();
      return;
    }
    error.hidden = true;
    const data = new FormData(form);
    const params = { servicio: service.value };
    if (data.get('necesidad')) params.necesidad = data.get('necesidad');
    track('form_submit', params);

    if (FORM_ENDPOINT) {
      const button = form.querySelector('[type="submit"]');
      button.disabled = true;
      try {
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
        finish('Hemos recibido tu solicitud. Te responderemos en 48 h laborables.');
      } catch (e) {
        error.textContent = 'No se ha podido enviar. Inténtalo de nuevo o escríbenos a ' + TO + '.';
        error.hidden = false;
        button.disabled = false;
      }
      return;
    }

    const subject = 'Solicitud de propuesta · ' + service.options[service.selectedIndex].text + ' · ' + data.get('empresa');
    location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(summary(data));
    finish();
  });
})();
