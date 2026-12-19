---
title: "Cómo crear una remesa de pago de facturas de compra"
section: finanzas
order: 4
slug: remesas-pago
status: adaptado
fetched_at: 2026-12-19
seo_title: "Remesas de pago de facturas de compra en GoBuilder"
description: "Agrupa facturas de compra pendientes en una remesa de pago, descarga el fichero SEPA para tu banco y márcalas como pagadas en GoBuilder."
---

Con las remesas de pago agrupas una o varias **facturas de compra pendientes de pago** para gestionarlas a la vez.

En esta pantalla puedes crear una remesa, añadirle las facturas que quieres pagar, descargar el fichero SEPA para mandarlo al banco y marcar las facturas como pagados cuando toque.

## Acceso a remesas de pago

Para usar esta función, entra desde el menú superior en:

**Finanzas → Cobros y pagos → Remesas de pago**

## Listado de remesas de pago

Al entrar en la pantalla de remesas de pago, GoBuilder te enseña el listado de remesas que ya has creado.

En él verás datos como:

- **Número de remesa:** el identificador de la remesa de pago.
- **Fecha:** la fecha que tiene asignada la remesa.
- **Total:** el importe total que incluye la remesa.
- **Pagado:** la parte del importe que ya se ha marcado como pagado.

Para crear una remesa, haz clic en el botón **+**.

![Listado de remesas de pago con el número, la fecha, el total y lo pagado](01.webp)

## Crear una nueva remesa de pago

Al crear una remesa, el sistema te muestra las **facturas de compra pendientes de pago**.

En esa pantalla eliges las facturas que van a entrar en la remesa. Marca solo las que formen parte del pago.

Con las facturas seleccionadas, GoBuilder genera la remesa.

## Ficha de la remesa

La ficha de la remesa recoge los datos principales del pago:

- **Número:** el número que se ha dado a la remesa.
- **Fecha:** la fecha de la remesa.
- **Forma de pago:** el método que se usa; por ejemplo, transferencia.
- **Cuenta bancaria:** la cuenta desde la que se hará el pago.

Debajo tienes el apartado **Facturas en remesa**, con la lista de facturas de compra incluidas.

En cada línea puedes ver el contacto, el importe total, lo que queda por pagar, lo que ya está pagado y la cuenta bancaria asociada.

![Ficha de la remesa con los botones Pagar todo, Descargar XML y Traer facturas, y las facturas incluidas](02.webp)

## Cuenta bancaria del proveedor e IBAN

Para que el fichero SEPA se genere bien, el contacto o proveedor de la factura tiene que tener configurada una **cuenta bancaria con IBAN**.

Si al proveedor le falta el IBAN, el fichero bancario de la remesa no se podrá generar correctamente.

Antes de descargar el fichero SEPA, comprueba que las facturas incluidas tienen bien configurados sus datos bancarios.

## Descargar fichero SEPA

Con la remesa creada y los datos bancarios revisados, haz clic en el botón **Descargar XML**.

Así se genera el fichero SEPA en formato XML, que puedes mandar a tu banco siguiendo el procedimiento que tenga tu entidad.

En el fichero SEPA va la información necesaria para tramitar el pago de las facturas de la remesa.

## Marcar la remesa como pagado

Cuando el pago ya se haya hecho, haz clic en el botón **Pagar todo**.

Con ello, las facturas de la remesa quedan marcadas como pagados, se actualiza el importe pagado y el pago queda registrado en el sistema.

Te recomendamos usar esta opción cuando ya hayas mandado el pago al banco o cuando tengas la confirmación de que se ha hecho bien.

## Acciones sobre facturas incluidas en la remesa

En la lista de facturas de la remesa hay una columna de **Acciones**.

Desde ella puedes hacer acciones concretas sobre cada factura de la remesa, según las opciones que ofrezca el sistema.

## Resumen del proceso

1. Ve a **Finanzas → Cobros y pagos → Remesas de pago**.
2. Haz clic en el botón **+** para crear una remesa.
3. Elige las facturas de compra pendientes que quieres incluir.
4. Revisa la fecha, la forma de pago y la cuenta bancaria.
5. Comprueba que tus proveedors tienen una cuenta bancaria con IBAN.
6. Descarga el fichero SEPA con **Descargar XML**.
7. Cuando se haya hecho el pago, haz clic en **Pagar todo**.
