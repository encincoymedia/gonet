---
title: "Cómo facturar con VeriFactu: borradores, impresión de QR y abonos"
section: impuestos-normativa
order: 2
slug: facturar-verifactu
status: adaptado
fetched_at: 2026-12-19
seo_title: "Facturar con VeriFactu en GoBuilder: borradores, QR, anulaciones y abonos"
description: "Cómo funcionan las facturas con VeriFactu activado en GoBuilder: borradores, envío a la AEAT, QR en la impresión, anulación, abonos y eliminación."
---

Con VeriFactu activado en GoBuilder, una factura de venta puede estar en distintos estados según se haya aprobado y enviado ya a la Agencia Tributaria o no: **Borrador, Enviada y anulada**.

Para ir a las facturas de venta, entra desde el menú superior en:

**Ventas → Facturas de venta**

#### Factura en borrador

![Factura en borrador marcada con una B en el listado](01.webp)

Una factura en borrador es la que todavía no se ha aprobado.

No tiene aún número definitivo y en el listado aparece marcada con una **B**.

Mientras siga en borrador, puedes cambiar sus datos, revisar importes, modificar líneas, corregir el contacto o hacer cualquier otro ajuste antes de aprobarla.

Al crear una factura, GoBuilder te da dos opciones:

- **Guardar borrador:** guarda la factura sin mandarla a la AEAT y sin darle número definitivo.
- **Aprobar:** confirma la factura, le asigna número y, si VeriFactu está activado, la envía a la AEAT.

![Botones Cancelar, Aprobar y Guardar borrador de la factura](02.webp)

#### Factura aprobada y enviada a la AEAT

Al aprobar una factura, se convierte en definitiva.

Si tienes VeriFactu activado, GoBuilder enviará por sí solo el registro de facturación a la AEAT.

En el listado, las facturas que se han enviado bien llevan una **V** a la derecha de su número.

Esa marca te indica que la factura se ha enviado a la Agencia Tributaria dentro del sistema VeriFactu.

Una vez aprobada, ya no puedes modificar la factura con libertad. La normativa exige que los registros de facturación no se puedan alterar, así que cualquier corrección posterior tendrá que hacerse con los mecanismos permitidos, como una factura rectificativa o una anulación.

![Número de factura en el listado con la marca de enviada a la agencia tributaria](03.webp)

### Impresión de facturas con QR VeriFactu

Cuando imprimas una factura emitida con VeriFactu, GoBuilder añadirá el **código QR normativo** que le corresponde.

Ese QR lleva a la web de la Agencia Tributaria, donde se puede verificar la factura.

Así, quien recibe la factura puede comprobar que está bien registrada y que cumple los requisitos de la normativa.

![Factura impresa con el QR tributario y la página de la AEAT que confirma «Factura encontrada»](04.webp)

### Anular una factura

Si emitiste una factura por error, puedes anularla en GoBuilder.

Para ello, abre primero su vista detalle haciendo clic en el **número de factura** dentro del listado de facturas de venta.

Ya en la factura, baja hasta el final de la pantalla y haz clic en **Anular**.

Al anularla, GoBuilder marca la factura como incorrecta y envía a la AEAT el evento que corresponde.

Ten en cuenta que no podrás volver a usar el número de una factura anulada.

La factura queda registrada como anulada y se mantiene la trazabilidad que exige VeriFactu.

![Bloque Anular factura con el botón Anular](05.webp)

### Abonos o facturas rectificativas

Si tienes que corregir una factura que ya está aprobada, no la modifiques directamente.

Lo que corresponde en estos casos es emitir un abono.

En facturas, **abre el desplegable de nuevo y elige Abono de venta**.

![Desplegable del botón + con la opción Abono de venta](06.webp)

Con los abonos corriges facturas anteriores sin perder la trazabilidad y cumpliendo los requisitos de VeriFactu.

Al crear una factura rectificativa, tendrás que indicar el **tipo de rectificación** y vincular la factura o facturas que se rectifican.

GoBuilder te deja elegir el tipo de abono o rectificación; por ejemplo:

- **Por sustitución:** se emite una factura nueva que reemplaza a la anterior.
- **Por diferencias:** se emite una factura solo por la diferencia que hay que corregir.

También tendrás que indicar el **motivo** de la rectificación.

Ese motivo se envía a la AEAT en el registro correspondiente, junto con los datos de la factura rectificada.

![Datos del abono con el tipo de abono Por sustitución o Por diferencias y el botón Añadir facturas a rectificar](07.webp)

#### Añadir facturas a rectificar

En la sección de datos del abono o factura rectificativa, haz clic en **Añadir facturas a rectificar**.

Desde ahí eliges la factura original que quieres corregir y escribes el motivo de la rectificación.

Cuando apruebes la factura rectificativa, GoBuilder enviará a la AEAT la información correspondiente.

### Aspectos importantes a tener en cuenta

- Las facturas en borrador se pueden modificar, porque aún no se han aprobado ni enviado a la AEAT.
- Las facturas aprobadas ya no se pueden modificar libremente.
- Las facturas enviadas a la AEAT llevan una **V** junto a su número.
- Al imprimir una factura, se incluye el QR normativo de VeriFactu.
- Una factura emitida por error se anula desde su vista detalle.
- Una factura que hay que corregir se corrige con una factura rectificativa.
- El número de una factura anulada no se puede reutilizar.

#### Eliminar una factura

**Si la factura está en borrador**, puedes eliminarla en **Ventas → Facturas de venta** de dos maneras:

- Selecciónala y haz clic en el icono de la **papelera**.

  ![Botón de la papelera en la barra de Facturas de venta](08.webp)

- Usa la opción **Eliminar** del botón **Acciones**.

**Si ya está aprobada y trabajas con VeriFactu o TicketBAI**, no se puede eliminar:

- Si la emitiste por error, ábrela y haz clic en **Anular** en su ficha de detalle.
- Si necesitas corregirla, tendrás que emitir una **factura rectificativa**.
