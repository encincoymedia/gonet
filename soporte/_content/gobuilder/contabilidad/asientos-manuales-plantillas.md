---
title: "Creación de asientos contables manuales y plantillas de asientos"
section: contabilidad
order: 4
slug: asientos-manuales-plantillas
status: adaptado
fetched_at: 2026-12-19
seo_title: "Asientos contables manuales y plantillas de asientos en GoBuilder"
description: "Crea asientos contables manuales cuadrados en GoBuilder y usa plantillas de asientos para no repetir las mismas cuentas en operaciones habituales."
---

En GoBuilder, buena parte de la contabilidad se genera sola. Alrededor del 80% de los asientos contables se crean al registrar las operaciones de siempre, como facturas de venta, facturas de compra, cobros y pagos.

Para lo que no se genera automáticamente, GoBuilder te permite crear **asientos contables manuales**. Esta opción sirve para registrar ajustes, regularizaciones u otros movimientos contables que haya que introducir directamente.

## Acceso a asientos manuales

Para llegar a esta pantalla, ve desde el menú superior a:

**Contabilidad → Asientos manuales**

Aquí ves el listado de asientos manuales que has creado. Si aún no tienes ninguno, GoBuilder te mostrará un aviso de que no hay asientos manuales y podrás crear el primero con el botón **Añadir asiento**.

## Crear un nuevo asiento manual

Al hacer clic en **Añadir asiento**, se abre la ficha para crear el asiento contable.

Arriba del formulario indicas los datos generales del asiento:

- **Código:** el identificador interno del asiento.
- **Descripción:** un texto que describa el asiento; por ejemplo, una liquidación de IVA, un ajuste contable o una regularización.
- **Fecha:** la fecha contable del asiento.

En la parte central introduces las líneas del asiento. Cada línea es una cuenta contable con los importes que se imputan al **Debe** o al **Haber**.

Estas son las columnas principales:

- **Nº Cuenta:** el número de la cuenta contable.
- **Cuenta:** el nombre de la cuenta contable.
- **Debe:** el importe que se carga en el debe.
- **Haber:** el importe que se abona en el haber.
- **Saldo:** la diferencia que resulta en esa línea.
- **Fecha:** la fecha que tiene el movimiento.

Para añadir líneas al asiento, haz clic en **Añadir**. Si has metido alguna línea por error, también puedes eliminarla.

![Ficha de un asiento manual de nómina con sus líneas al Debe y al Haber](01.webp)

## El asiento debe estar cuadrado

Solo puedes guardar un asiento contable si está bien cuadrado, es decir, si la suma total del **Debe** coincide con la suma total del **Haber**.

GoBuilder te enseña la diferencia del asiento en la parte de abajo. Para poder guardarlo, esa diferencia tiene que ser **0**.

Si hay diferencia de saldo, el sistema no te dejará guardar el asiento, porque contablemente estaría descuadrado.

## Uso de plantillas de asiento

Si un asiento se repite a menudo, no hace falta que lo escribas desde cero cada vez. Para eso, GoBuilder te ofrece **plantillas de asientos contables**.

En la pantalla de asientos manuales, abre el botón **Acciones** y elige la opción **Cargar plantilla de asiento**.

Al cargar una plantilla, GoBuilder completa automáticamente las líneas del asiento con la estructura definida en ella. Luego puedes revisar los importes, cambiar lo que necesites y guardar el asiento si está cuadrado.

Te resultará útil para asientos recurrentes o que siguen una estructura parecida, porque no tendrás que introducir a mano las mismas cuentas cada vez.

## Crear y gestionar plantillas de asientos

Las plantillas de asientos se gestionan desde:

**Contabilidad → Menú principal**

Aquí puedes crear todas las plantillas que necesites. Cada una puede incluir las cuentas contables habituales que usarás después al crear un asiento manual.

Cuando la plantilla esté creada, la tendrás disponible en **Acciones → Cargar plantilla de asiento**, dentro de la pantalla de asientos manuales.

![Listado de Plantillas de asientos con nómina, pago de nómina y liquidaciones de IVA](02.webp)

## Otras acciones disponibles

En el menú **Acciones** hay también otras opciones, como:

- **Cierre y apertura de periodo.**
- **Cargar asiento inventario.**

Son procesos contables específicos que se explican en sus propias guías.

![Menú Acciones de Asientos manuales con las opciones Cargar plantilla de asiento, Cierre y apertura de periodo y Cargar asiento inventario](03.webp)

## Resumen del artículo

En la pantalla de asientos manuales registras los movimientos contables que GoBuilder no genera por sí solo.

Para crear bien un asiento, indica una descripción clara, elige la fecha contable adecuada y añade las cuentas necesarias con sus importes en el debe y en el haber.

Antes de guardar, el asiento siempre tiene que quedar cuadrado, con una diferencia de 0.

Para los asientos habituales, te recomendamos usar plantillas: agilizan el trabajo y reducen los errores al introducir cuentas contables que se repiten.
