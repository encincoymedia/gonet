---
title: "Cómo crear un asiento de cierre y apertura de periodo"
section: contabilidad
order: 1
slug: asiento-cierre-apertura
status: adaptado
fetched_at: 2026-12-19
seo_title: "Asiento de cierre, regularización y apertura del ejercicio en GoBuilder"
description: "Genera en GoBuilder el asiento de cierre y regularización del ejercicio y la apertura del año siguiente, y revisa las cuentas regularizables del plan contable."
---

El asiento de cierre y regularización es un proceso contable que se suele hacer cuando termina el ejercicio, es decir, a final de año.

Sirve para cerrar el resultado del ejercicio, regularizar las cuentas que están configuradas para ello y crear la apertura contable del año siguiente.

## ¿Para qué sirve el asiento de cierre y apertura?

Cuando acaba un ejercicio contable, hay que cerrar ciertas cuentas para calcular el resultado del año y dejar preparada la contabilidad del siguiente.

Con este proceso puedes:

- Regularizar las cuentas de ingresos y de gastos.
- Calcular el resultado del ejercicio.
- Cerrar el ejercicio contable.
- Generar el asiento con el que se abre el año siguiente.

En GoBuilder lo generas desde los asientos manuales, pero es el sistema el que crea automáticamente las líneas necesarias a partir de la configuración contable que tengas.

## Acceso a asientos manuales

Para crear el asiento de cierre y regularización, ve desde el menú superior a:

**Contabilidad → Asientos manuales**

En esta pantalla gestionas los asientos contables manuales y, además, puedes lanzar procesos contables especiales, como el cierre y la apertura de periodo.

## Crear el asiento de cierre y apertura

Dentro de **Asientos manuales**, haz clic en el botón **Acciones**.

En el desplegable, elige la opción:

**Acciones → Cierre y apertura de periodo**

![Menú Acciones de Asientos manuales con la opción Cierre y apertura de periodo](01.webp)

Al elegirla, GoBuilder te pedirá el **año** que quieres cerrar.

En cuanto indiques el año, el sistema creará el asiento de cierre y regularización que corresponda y, también, el asiento de apertura del ejercicio siguiente.

![Asiento de cierre y apertura generado con sus cuentas, importes al Debe y al Haber, saldo y fecha](02.webp)

## Configuración de cuentas regularizables

Para que el cierre salga bien, las cuentas tienen que estar configuradas en el plan contable. En GoBuilder, las cuentas que vienen por defecto ya están configuradas.

Puedes revisar esta configuración en:

**Contabilidad → Plan general contable**

En la ficha de cada cuenta del plan contable se indica si esa cuenta se regulariza y cuál es su **cuenta de regularización**.

Esta configuración es importante, porque marca cómo tratará GoBuilder el saldo de cada cuenta al cerrar el ejercicio.

## ¿Qué ocurre si una cuenta no tiene cuenta de regularización?

Si en la ficha del plan contable una cuenta no tiene elegida ninguna cuenta de regularización, su saldo no se regulariza contra otra cuenta.

En ese caso, el saldo se traslada al año siguiente con el asiento de apertura.

Por eso, antes de generar el cierre, conviene comprobar que las cuentas que deben regularizarse están bien configuradas.

## Revisión del asiento generado

Cuando se crea el asiento, GoBuilder te muestra las líneas que ha generado el sistema.

En la pantalla puedes revisar las cuentas que se usan, los importes al **Debe** y al **Haber**, el saldo de cada línea y la fecha contable que tiene asignada.

El asiento tendrá movimientos con la fecha de cierre del ejercicio y movimientos de apertura del ejercicio siguiente, según el caso.

Como en cualquier asiento contable, la diferencia final tiene que ser **0**. Si el asiento está descuadrado, no se podrá guardar.

## Guardar el asiento

Cuando hayas revisado el asiento y el saldo final sea 0, haz clic en **Guardar**.

Al guardarlo, el cierre y la apertura quedarán registrados en la contabilidad de GoBuilder.

## Recomendación antes de hacer el cierre

Antes de generar el asiento de cierre y regularización, te conviene comprobar que la contabilidad del año está completa.

Lo recomendable es verificar que las facturas, compras, cobros, pagos, ajustes e inventario están bien registrados antes de cerrar el ejercicio.

Revisa también la configuración de las cuentas regularizables en el plan contable, porque el resultado del asiento depende de ella.

## Resumen del proceso

El asiento de cierre y regularización se hace normalmente a final de año para cerrar el ejercicio contable y preparar la apertura del siguiente.

Lo encuentras en **Contabilidad → Asientos manuales** y lo generas con **Acciones → Cierre y apertura de periodo**.

El sistema te pide el año, calcula el cierre, crea la apertura del ejercicio siguiente y te enseña el asiento para que lo revises.

Las cuentas que tengan que regularizarse necesitan tener su cuenta de regularización configurada en el plan contable. Las que no la tengan arrastrarán su saldo al ejercicio siguiente.
