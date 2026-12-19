---
title: "Cómo crear una remesa de cobro y descargar el fichero SEPA en GoBuilder"
section: finanzas
order: 3
slug: remesas-cobro-sepa
status: adaptado
fetched_at: 2026-12-19
seo_title: "Remesas de cobro y fichero SEPA en GoBuilder"
description: "Agrupa facturas de venta pendientes en una remesa de cobro, descarga el fichero SEPA en XML para tu banco y marca las facturas como cobradas en GoBuilder."
---

Con las remesas de cobro agrupas una o varias **facturas de venta pendientes de cobro** para gestionarlas a la vez.

En esta pantalla puedes crear una remesa, añadirle las facturas que quieres cobrar, descargar el fichero SEPA para mandarlo al banco y marcar las facturas como cobrados cuando toque.

## Acceso a remesas de cobro

Para usar esta función, entra desde el menú superior en:

**Finanzas → Cobros y pagos → Remesas de cobro**

## Listado de remesas de cobro

Al entrar en la pantalla de remesas de cobro, GoBuilder te enseña el listado de remesas que ya has creado.

En él verás datos como:

- **Número de remesa:** el identificador de la remesa de cobro.
- **Fecha:** la fecha que tiene asignada la remesa.
- **Total:** el importe total que incluye la remesa.
- **Cobrado:** la parte del importe que ya se ha marcado como cobrado.

Para crear una remesa, haz clic en el botón **+**.

![Listado de remesas de cobro con el número, la fecha, el total y lo cobrado](01.webp)

## Crear una nueva remesa de cobro

Al crear una remesa, el sistema te muestra las **facturas de venta pendientes de cobro**.

En esa pantalla eliges las facturas que van a entrar en la remesa. Marca solo las que formen parte del cobro.

Con las facturas seleccionadas, GoBuilder genera la remesa.

## Ficha de la remesa

La ficha de la remesa recoge los datos principales del cobro:

- **Número:** el número que se ha dado a la remesa.
- **Fecha:** la fecha de la remesa.
- **Forma de cobro:** el método con el que se hace el cobro.
- **Cuenta bancaria:** la cuenta de la empresa en la que se gestionará el cobro.

Debajo tienes el apartado **Facturas en remesa**, con la lista de facturas de venta incluidas.

En cada línea puedes ver el número de factura, el contacto, el importe total, lo que queda por cobrar, lo que ya está cobrado y la cuenta bancaria asociada.

![Ficha de la remesa con los botones Cobrar todo, Descargar XML y Traer facturas, y las facturas incluidas](02.webp)

## Cuenta bancaria del cliente e IBAN

Para que el fichero SEPA se genere bien, el contacto o cliente de la factura tiene que tener configurada una **cuenta bancaria con IBAN**.

Si al cliente le falta el IBAN, el fichero bancario de la remesa no se podrá generar correctamente.

Antes de descargar el fichero SEPA, comprueba que los clientes de las facturas incluidas tienen bien configurados sus datos bancarios.

## Descargar fichero SEPA

Con la remesa creada y los datos bancarios revisados, haz clic en el botón **Descargar XML**.

Así se genera el fichero SEPA en formato XML, que puedes mandar a tu banco siguiendo el procedimiento que tenga tu entidad.

En el fichero SEPA va la información necesaria para tramitar el cobro de las facturas de la remesa.

## Marcar la remesa como cobrado

Cuando el cobro ya se haya hecho, puedes usar la opción **Cobrar todo**.

Con ello, las facturas de la remesa quedan marcadas como cobrados, se actualiza el importe cobrado y el cobro queda registrado en el sistema.

Te recomendamos usar esta opción cuando ya hayas mandado el cobro al banco o cuando tengas la confirmación de que se ha hecho bien.

## Acciones sobre facturas incluidas en la remesa

En la lista de facturas de la remesa hay una columna de **Acciones**.

Desde ella puedes hacer acciones concretas sobre cada factura de la remesa, según las opciones que ofrezca el sistema.

## Resumen del proceso

1. Ve a **Finanzas → Cobros y pagos → Remesas de cobro**.
2. Haz clic en el botón **+** para crear una remesa.
3. Elige las facturas de venta pendientes que quieres incluir.
4. Revisa la fecha, la forma de cobro y la cuenta bancaria.
5. Comprueba que tus clientes tienen una cuenta bancaria con IBAN.
6. Descarga el fichero SEPA con **Descargar XML**.
7. Cuando se haya hecho el cobro, marca la remesa como cobrada.
