---
title: "Cómo gestionar vencimientos, cobros y pagos"
section: finanzas
order: 7
slug: vencimientos-cobros-pagos
status: adaptado
fetched_at: 2026-12-19
seo_title: "Vencimientos, cobros, pagos y facturas impagadas en GoBuilder"
description: "Entiende los estados de pago de tus facturas en GoBuilder, filtra las impagadas, reparte vencimientos y registra cobros y pagos de una o varias facturas."
---

En GoBuilder, el estado de cobro de cada factura se calcula automáticamente a partir de su **vencimiento** y de los **cobros o pagos registrados**. Gracias a eso, sabes en todo momento qué tienes pendiente, qué ha vencido y qué te queda por pagar a tus proveedores.

## Los cuatro estados de la columna Pago

En **Ventas → Facturas de venta** (y también en **Compras → Facturas de compra**), la columna **Pago** muestra una de estas cuatro etiquetas:

- **Pendiente:** aún no se ha cobrado nada y todavía no ha llegado el vencimiento.
- **Parcial:** se ha cobrado una parte, inferior al total, y todavía no ha llegado el vencimiento.
- **Pagado:** lo cobrado llega al total de la factura.
- **Impagado:** el vencimiento ya pasó y la factura no está cobrada por completo.

Dicho de otro modo, **la factura cambia de «Pendiente» a «Impagado» por sí sola al día siguiente de su vencimiento**, sin que tengas que marcar nada. Y en cuanto registras el cobro completo, pasa a «Pagado».

## Ver las facturas impagadas

1. Ve a **Ventas → Facturas de venta**.
2. Haz clic en el **embudo de la columna «Pago»**, marca **Impagado** y acepta.
3. Si quieres limitarlo a un periodo, elige un rango en el botón de fechas de la cabecera: **Año actual**, **Año anterior**, **Desde siempre**, **Hoy** o **Últimos 6 meses**. Si buscas deudas antiguas, quédate con **Desde siempre**.

Combínalo, si quieres, con el embudo de la columna **Trimestre**, donde las facturas se agrupan por año y trimestre (como «2026 4T»). Así tienes el **listado de facturas impagadas de un trimestre**: Pago = Impagado y Trimestre = el que quieras ver. Para condiciones más complejas, usa el enlace Crear filtro que hay debajo del listado.

Al pie del listado verás el número de filas y la suma de los totales filtrados, es decir, el importe de la deuda que estás consultando.

## Poner el vencimiento: 7, 14, 30 o 90 días

En la ficha de la factura, el campo **Vencimiento** abre un calendario con accesos rápidos. Haz clic en **7**, **14**, **30** o **90** y la fecha se calcula sola con esos días; con Hoy se pone la fecha del día. También puedes elegir cualquier otra fecha en el calendario.

### Repartir la factura en varios vencimientos

Si el pago es a 30-60-90, haz clic en **Múltiples fechas**. Se abrirá una tabla en la que cada fila es un vencimiento con su **porcentaje** sobre el total:

- Añadir fecha crea una fila nueva.
- Añadir vencimiento a 30 días añade una fila ya calculada 30 días después de la anterior.
- Los porcentajes tienen que **sumar exactamente el 100 %**; hasta que no sea así, el botón Finalizado no te dejará aceptar.

Por ejemplo, para un 30-60-90 te bastan tres filas al 33,33 %, 33,33 % y 33,34 %, o el reparto que pactes con el cliente. En los **presupuestos**, el campo solo admite una fecha: los vencimientos múltiples son para las facturas de venta y de compra.

## Registrar el cobro o el pago desde la factura

Entra en la factura y elige la opción de cobro, que tiene el icono de una moneda. Se abrirá la ventana **Crear cobro** con cuatro datos:

- **Importe:** aparece propuesto lo que queda pendiente. Si indicas menos, la factura pasará a **Parcial**.
- **Fecha:** de forma predeterminada, la de hoy. Si cae en un periodo que ya está cerrado, GoBuilder te avisa y no te deja guardarlo.
- **Forma de pago:** la que tenga configurada la empresa por defecto.
- **Cuenta bancaria:** la asociada a esa forma de pago o, si no hay ninguna, la cuenta que tengas como predeterminada.

Puedes anotar varios cobros en la misma factura (por ejemplo, uno por vencimiento) y borrar desde esa misma ventana un cobro que hayas metido mal. El estado de la columna Pago se vuelve a calcular en el acto.

### Cobrar varias facturas de una vez

En el listado, selecciona las facturas y abre la misma opción de cobro: GoBuilder registrará el cobro en todas ellas con la misma fecha y la misma forma de pago. Es lo más cómodo cuando un cliente te paga varias facturas con una única transferencia.

## Cobrar y pagar por remesa bancaria

Si el cobro o el pago se hace a través del banco, no tienes que ir factura por factura:

- [Cómo crear una remesa de cobro y descargar el fichero SEPA](../remesas-cobro-sepa/), para domiciliar los recibos de tus clientes.
- [Cómo crear una remesa de pago de facturas de compra](../remesas-pago/), para pagar a tus proveedores en un solo envío.
- [Conciliación bancaria](../conciliacion-bancaria/), para cuadrar los movimientos del banco con tus facturas. La conciliación no tiene en cuenta las facturas ya pagadas, los borradores ni las anuladas.

## Consejos

- Si una factura aparece como **Impagado** pero ya te la han pagado, lo que te falta es registrar el cobro: el estado no se cambia a mano.
- Al emitir la factura, comprueba que el **vencimiento** es el real. Tanto el estado de la columna Pago como las remesas se basan en esa fecha.
- Para seguir la deuda de un cliente, combina el embudo de la columna **Contacto** con el filtro de Pago.
