---
title: "Plan de cuentas: cómo configurar el plan general contable"
section: contabilidad
order: 6
slug: plan-de-cuentas
status: adaptado
fetched_at: 2026-12-19
seo_title: "Cómo configurar el plan de cuentas (PGC) en GoBuilder"
description: "Consulta y configura las cuentas mayores y auxiliares del plan general contable en GoBuilder: IVA, cuenta de regularización y sumatorios."
---

En el **Plan de cuentas**, que también se llama **Plan General Contable**, consultas y configuras las cuentas contables que usa GoBuilder.

En esta pantalla verás las cuentas contables principales y las auxiliares, con sus importes acumulados en el **Debe** y en el **Haber**.

Para llegar, ve a:

**Contabilidad → Plan de cuentas**

## Listado del plan de cuentas

El listado muestra las cuentas contables que tienes configuradas en el sistema.

De cada cuenta ves su número, su nombre, su tipo y los importes acumulados en las columnas **Debe** y **Haber**.

Hay dos tipos de cuenta:

- **Mayor:** una cuenta principal o que agrupa a otras.
- **Auxiliar:** una cuenta menor con la que trabajas directamente en GoBuilder.

Las **cuentas auxiliares** son las que se usan normalmente en el día a día del sistema, como la **30000001**, la **30000002**, etc.

![Listado del plan de cuentas con el número, el nombre, el tipo y los importes al Debe y al Haber](01.webp)

## Acciones disponibles sobre una cuenta

Con el botón **Acciones** de cada línea puedes hacer varias cosas con la cuenta seleccionada:

- **Nuevo:** crear una cuenta contable nueva.
- **Editar:** abrir la ficha de la cuenta para cambiar sus datos.
- **Eliminar:** borrar la cuenta, si procede.
- **Crear cuenta auxiliar:** crear una cuenta auxiliar que dependa de esa cuenta.
- **Marcar/Desmarcar:** seleccionar o quitar la selección de la cuenta.

La opción **Crear cuenta auxiliar** te viene bien cuando necesitas añadir una cuenta de trabajo concreta dentro de una cuenta mayor.

## Crear o editar una cuenta contable

Al crear o editar una cuenta se abre su ficha de configuración.

En ella indicas los datos principales:

- **Nº:** el número de la cuenta contable.
- **Nombre:** un nombre que la describa.
- **Tipo:** si es una cuenta mayor o una cuenta auxiliar.

### Configuración de la cuenta

En el apartado de configuración puedes fijar otros parámetros de la cuenta.

- **IVA de la cuenta:** para vincular un tipo de IVA a la cuenta, si corresponde.
- **Cuenta de regularización:** la cuenta en la que se regularizará el importe a final de año, si esta cuenta tiene que regularizarse.
- **Sumatorio desde:** la cuenta con la que empieza el rango de acumulación.
- **Sumatorio hasta:** la cuenta con la que termina el rango de acumulación.

Los campos **Sumatorio desde** y **Sumatorio hasta** permiten que los informes agrupen importes dentro de un rango concreto de cuentas.

Una cuenta mayor puede usarlos, por ejemplo, para acumular en los informes los importes de varias cuentas auxiliares o relacionadas.

![Ficha de la cuenta 30000001 Mercaderías con su tipo, IVA, cuenta de regularización y sumatorios](02.webp)

## Consultar los movimientos de una cuenta

En el listado del plan de cuentas también puedes ver el detalle de los movimientos contables de una cuenta.

Solo tienes que hacer clic en el importe de las columnas **Debe** o **Haber**.

Se abrirá una ventana con los movimientos contables de esa cuenta, donde puedes comprobar de dónde salen los importes acumulados.
