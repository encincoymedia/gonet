---
title: "Cómo crear un asiento de inventario físico"
section: contabilidad
order: 2
slug: asiento-inventario-fisico
status: adaptado
fetched_at: 2026-12-19
seo_title: "Asiento de inventario físico y variación de existencias en GoBuilder"
description: "Genera en GoBuilder el asiento de inventario a partir de los movimientos de stock y su coste para reflejar la variación de existencias de un periodo."
---

El asiento de inventario físico sirve para reflejar en la contabilidad cómo han variado las existencias en un periodo concreto.

En GoBuilder puedes generarlo automáticamente a partir de los **movimientos de stock** y del **coste de esos movimientos**. Así, el sistema calcula el asiento que hace falta para registrar en contabilidad la variación del inventario.

## ¿Para qué sirve el asiento de inventario?

El asiento de inventario se usa para ajustar la contabilidad al valor real de las existencias.

En el día a día, GoBuilder registra movimientos de stock cada vez que haces compras, ventas o ajustes de inventario. Aun así, puede que tengas que registrar en contabilidad la variación de existencias con un asiento específico.

Este asiento se suele usar en los cierres contables:

- Al cerrar el ejercicio.
- Al cerrar un trimestre, si quieres revisar cómo ha evolucionado el inventario.
- Cuando el gestor o el responsable de contabilidad necesita reflejar en contabilidad la variación de existencias.

La idea es que la contabilidad recoja bien el valor del inventario y cómo ha variado en el periodo elegido.

## Acceso a asientos manuales

Para crear el asiento de inventario, ve desde el menú superior a:

**Contabilidad → Asientos manuales**

En esta pantalla gestionas los asientos contables manuales y también puedes cargar algunos asientos automáticos que prepara el sistema.

## Cargar asiento de inventario

Dentro de la pantalla de **Asientos manuales**, haz clic en el botón **Acciones**.

En el desplegable, elige la opción:

**Acciones → Cargar asiento inventario**

Al elegirla, GoBuilder te pedirá el periodo con el que quieres calcular el asiento.

Puedes elegir un periodo concreto, como un trimestre, o dejar el año completo, que es la opción por defecto.

![Asiento de inventario generado con las cuentas de mercaderías y variación de existencias](01.webp)

## Cálculo del asiento

Cuando eliges el periodo, GoBuilder vuelve a calcular los movimientos de stock de ese intervalo teniendo en cuenta su coste.

Con esos datos, el sistema crea las líneas del asiento de inventario.

En la ficha del asiento verás las cuentas contables que correspondan, los importes al **Debe** y al **Haber**, el saldo de cada línea y la fecha del movimiento.

El asiento puede incluir, por ejemplo, cuentas de mercaderías y cuentas de variación de existencias, según la configuración contable que uses.

## Revisión antes de guardar

Antes de guardar el asiento, es importante que compruebes que los datos son correctos.

En la pantalla aparecen las líneas que ha generado el sistema, así que puedes verificar cómo queda el asiento.

Como cualquier asiento contable, tiene que estar cuadrado: la suma total del **Debe** debe ser igual a la suma total del **Haber**.

GoBuilder te muestra la diferencia en la parte de abajo del asiento. Para poder guardarlo, esa diferencia tiene que ser **0**.

Si hay diferencia de saldo, el sistema no te dejará guardar el asiento.

## Guardar el asiento

Cuando hayas revisado el asiento y esté bien cuadrado, haz clic en **Guardar**.

Al guardarlo, quedará registrado en la contabilidad de GoBuilder como un asiento manual creado a partir del inventario.

## Recomendación

Para que el asiento de inventario salga bien, los movimientos de stock y sus costes tienen que estar correctamente registrados antes de generarlo.

Si hay productos sin coste, movimientos incompletos o ajustes de stock pendientes, puede que el asiento no refleje bien la situación real del inventario.

## Resumen del artículo

El asiento de inventario físico sirve para registrar en contabilidad la variación de existencias de un periodo.

Lo encuentras en **Contabilidad → Asientos manuales** y lo generas con **Acciones → Cargar asiento inventario**.

El sistema te pide un periodo, vuelve a calcular los movimientos de stock y sus costes, y crea automáticamente las líneas del asiento.

Antes de guardarlo, el asiento siempre tiene que estar cuadrado, con una diferencia de **0**.
