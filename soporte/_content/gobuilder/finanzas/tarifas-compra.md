---
title: "Cómo configurar tarifas de compra"
section: finanzas
order: 1
slug: tarifas-compra
status: adaptado
fetched_at: 2026-12-19
seo_title: "Cómo configurar tarifas de compra por proveedor en GoBuilder"
description: "Crea tarifas de compra con precios pactados, asígnalas a tus proveedores y deja que GoBuilder aplique esos precios al registrar sus facturas de compra."
---

Las **tarifas de compra** sirven para fijar precios concretos para los proveedores o contactos a los que compras productos o servicios.

Te resultan útiles cuando un proveedor tiene precios acordados, tarifas especiales o condiciones concretas que hay que aplicar al registrar sus facturas de compra.

### Acceso a tarifas de compra

Para configurar las tarifas de compra, ve desde el menú superior a:

**Finanzas > Tarifas > Tarifas de compra**

En esta pantalla puedes ver las tarifas que ya tienes, crear otras nuevas, editarlas o borrar las que ya no uses.

### Crear una nueva tarifa de compra

Para crear una tarifa, haz clic en el botón **Nuevo**, que tiene el icono **+**.

Se abrirá la ficha de la tarifa, donde tienes que indicar sus datos principales:

- **Código:** el identificador interno de la tarifa.
- **Descripción:** un nombre que la describa; por ejemplo, «Tarifa proveedor», «Tarifa compra especial» o «Tarifa pactada».

Bajo estos datos está el detalle de la tarifa, donde añades los artículos o conceptos que tendrán un precio de compra propio.

![Ficha de una tarifa de compra con su código, su descripción y las líneas de precios](01.webp)

### Añadir precios a la tarifa

En la tabla de la parte inferior añades los conceptos que forman parte de esta tarifa de compra.

En cada línea sueles indicar:

- **Código:** el código del artículo o concepto.
- **Descripción:** el nombre del producto o servicio.
- **Precio unitario:** el precio de compra que se aplicará cuando uses ese concepto con esta tarifa.
- **Ajustar % de precio:** te permite aplicar ajustes de precio en porcentaje cuando haga falta.

Para añadir líneas, usa la opción **Añadir** o los botones de la tabla.

Cuando tengas configurados los artículos y sus precios, haz clic en **Guardar**.

### Asignar una tarifa de compra a un contacto

Para que la tarifa se aplique sola, tienes que asignarla al contacto que corresponda.

Abre la ficha del contacto o proveedor y ve a la pestaña **Facturación**.

Ahí verás el campo **Tarifa de compra**. En su desplegable, elige la tarifa que quieres aplicar a ese contacto.

Después, haz clic en **Guardar** en la ficha del contacto.

![Pestaña Facturación de la ficha del contacto con el desplegable Tarifa de compra](02.webp)

### Aplicación automática de precios en facturas de compra

Con la tarifa ya asignada, GoBuilder usará esos precios al registrar facturas de compra de ese proveedor o contacto.

Cuando añadas conceptos o artículos a la factura de compra, si el producto está en la tarifa asignada, tomará automáticamente el precio que tiene en ella.

Así evitas errores al teclear y trabajas con precios de proveedor personalizados sin tener que cambiarlos en cada factura.

### Buscar artículos de una tarifa en la factura

En la pantalla de líneas de factura tienes la opción **Buscar de tarifa**.

Con este botón buscas y añades solo los productos o conceptos que forman parte de la tarifa de compra asignada al contacto.

Te resultará muy práctico cuando quieras registrar una compra solo con los artículos que pactaste con ese proveedor, sin elegir por error conceptos que no tocan ni precios que no se acordaron.

![Botones Buscar artículo, Buscar stock y Buscar de tarifa en las líneas de factura](03.webp)

### Resumen

En líneas generales, funciona así:

1. Crea la tarifa en **Finanzas > Tarifas > Tarifas de compra**.
2. Añade los productos, conceptos y precios que correspondan.
3. Asigna la tarifa al contacto en su pestaña **Facturación**.
4. Crea o registra la factura de compra del contacto o proveedor.
5. Añade los conceptos como siempre o usa el botón **Buscar de tarifa**.

Así, GoBuilder aplicará por sí solo los precios de compra personalizados que hayas definido para ese proveedor.
