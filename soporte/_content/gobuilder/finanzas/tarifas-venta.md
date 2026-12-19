---
title: "Cómo configurar tarifas de venta"
section: finanzas
order: 2
slug: tarifas-venta
status: adaptado
fetched_at: 2026-12-19
seo_title: "Cómo configurar tarifas de venta por cliente en GoBuilder"
description: "Define tarifas de venta con precios especiales, asígnalas a tus clientes y GoBuilder aplicará esos precios automáticamente en sus facturas."
---

Las **tarifas de venta** sirven para fijar precios concretos para determinados clientes o contactos.

Te resultan útiles cuando un cliente tiene precios acordados, cuando trabajas con empresas colaboradoras o con cualquier contacto al que quieras aplicar una lista de precios distinta de la tarifa general.

### Acceso a tarifas de venta

Para configurar las tarifas de venta, ve desde el menú superior a:

**Finanzas > Tarifas > Tarifas de venta**

En esta pantalla puedes ver las tarifas que ya tienes, crear otras nuevas, editarlas o borrar las que ya no uses.

### Crear una nueva tarifa de venta

Para crear una tarifa, haz clic en el botón **Nuevo**, que tiene el icono **+**.

Se abrirá la ficha de la tarifa, donde tienes que indicar sus datos principales:

- **Código:** el identificador interno de la tarifa.
- **Descripción:** un nombre que la describa; por ejemplo, «Tarifa promotora», «Tarifa especial» o «Mi tarifa».

Bajo estos datos está el detalle de la tarifa, donde añades los artículos o conceptos que tendrán un precio propio.

![Ficha de una tarifa de venta con su código, su descripción y las líneas de precios](01.webp)

### Añadir precios a la tarifa

En la tabla de la parte inferior añades los conceptos que forman parte de esta tarifa de venta.

En cada línea sueles indicar:

- **Código:** el código del artículo o concepto.
- **Descripción:** el nombre del producto o servicio.
- **Precio unitario:** el precio que se aplicará cuando uses ese concepto con esta tarifa.
- **Ajustar % de precio:** te permite aplicar ajustes de precio en porcentaje cuando haga falta.

Para añadir líneas, usa la opción **Añadir** o los botones de la tabla.

Cuando tengas configurados los artículos y sus precios, haz clic en **Guardar**.

### Asignar una tarifa de venta a un contacto

Para que la tarifa se aplique sola, tienes que asignarla al contacto que corresponda.

Abre la ficha del contacto y ve a la pestaña **Facturación**.

Ahí verás el campo **Tarifa de venta**. En su desplegable, elige la tarifa que quieres aplicar a ese contacto.

Después, haz clic en **Guardar** en la ficha del contacto.

![Pestaña Facturación de la ficha del contacto con el desplegable Tarifa de venta](02.webp)

### Aplicación automática de precios en facturas

Con la tarifa ya asignada, GoBuilder usará esos precios al crear facturas para ese contacto.

Cuando añadas conceptos o artículos a la factura, si el producto está en la tarifa asignada, tomará automáticamente el precio que tiene en ella.

Así evitas errores al teclear y trabajas con precios personalizados sin tener que cambiarlos en cada factura.

### Buscar artículos de una tarifa en la factura

En la pantalla de líneas de factura tienes la opción **Buscar de tarifa**.

Con este botón buscas y añades solo los productos o conceptos que forman parte de la tarifa de venta asignada al contacto.

Te resultará muy práctico cuando quieras facturar solo los artículos pactados en una tarifa concreta, sin elegir por error conceptos que no tocan ni precios que no se acordaron.

![Botones Buscar artículo, Buscar stock y Buscar de tarifa en las líneas de factura](03.webp)

### Resumen

En líneas generales, funciona así:

1. Crea la tarifa en **Finanzas > Tarifas > Tarifas de venta**.
2. Añade los productos, conceptos y precios que correspondan.
3. Asigna la tarifa al contacto en su pestaña **Facturación**.
4. Crea la factura del contacto.
5. Añade los conceptos como siempre o usa el botón **Buscar de tarifa**.

Así, GoBuilder aplicará por sí solo los precios personalizados que hayas definido para ese cliente.
