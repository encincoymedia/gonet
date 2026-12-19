---
title: "Conciliación bancaria: cómo conciliar movimientos bancarios en GoBuilder"
section: finanzas
order: 5
slug: conciliacion-bancaria
status: adaptado
fetched_at: 2026-12-19
seo_title: "Conciliación bancaria con Norma 43 en GoBuilder ERP"
description: "Importa tus movimientos bancarios (Norma 43 o pegando desde Excel), configura reglas automáticas y concilia cobros, pagos y gastos en GoBuilder."
---

Con la conciliación bancaria comparas los movimientos reales de tu banco con los cobros, los pagos y las facturas que tienes registrados en GoBuilder.

En este proceso puedes **marcar facturas como cobradas o pagadas, vincular movimientos del banco con documentos que ya existen y, cuando haga falta, crear facturas de compra a partir de un movimiento bancario.**

Para empezar una conciliación, primero tienes que importar los movimientos de la cuenta bancaria que quieres revisar.

**Acceso**

Para llegar a las conciliaciones bancarias, ve desde el menú superior a:

**Finanzas > Conciliaciones bancarias**

Ya dentro, elige arriba la **cuenta bancaria** con la que quieres trabajar.

Cada cuenta bancaria tiene sus propios movimientos importados y sus propias conciliaciones.

![Pantalla Conciliaciones bancarias con la cuenta seleccionada y los botones Importar norma43, Importar pegando y Configuración](01.webp)

#### Importar movimientos bancarios

En la pantalla de conciliaciones bancarias puedes importar movimientos de dos maneras:

**Importar Norma 43**

La **Norma 43** es un fichero bancario con los movimientos de una cuenta.

Normalmente lo descargas desde la banca online de tu banco, en opciones como:

- **Movimientos**
- **Extractos**
- **Descarga de ficheros**
- **Exportación bancaria**
- **Norma 43 / Cuaderno 43**

Cuando lo tengas descargado de la web del banco, haz clic en **Importar norma43** y elige el archivo.

GoBuilder leerá el fichero y cargará los movimientos bancarios para que después puedas revisarlos y conciliarlos.

![Ventana Importar Norma 43 para seleccionar o arrastrar el fichero](02.webp)

**Importar pegando movimientos**

Otra opción es copiar los movimientos desde Excel y pegarlos directamente en GoBuilder.

Te vendrá bien si no tienes el fichero Norma 43 o si tu banco te deja exportar los movimientos a Excel.

Para ello, haz clic en **Importar pegando** y pega los movimientos con el formato que te indica el sistema.

![Ventana Importar líneas para pegar los movimientos copiados desde Excel](03.webp)

#### Configuración de conciliación

Antes de ponerte a revisar movimientos, puedes entrar en la configuración haciendo clic en **Configuración**.

En esa ventana ajustas algunos parámetros que ayudan al sistema a conciliar.

**Tolerancia (€)**

La tolerancia es la diferencia máxima que se admite al comparar importes.

Puede venirte bien, por ejemplo, cuando hay pequeñas diferencias por redondeos, comisiones u otros ajustes menores.

Si no quieres admitir ninguna diferencia entre importes, deja la tolerancia en **0,00**.

**Reglas automáticas**

Con las reglas automáticas, GoBuilder reconoce los movimientos bancarios habituales y los vincula a un proveedor.

En esta sección indicas que, cuando el concepto de un movimiento contenga un texto determinado, el sistema le asigne automáticamente un proveedor concreto.

Si, por ejemplo, en el banco te aparece a menudo un cargo con el texto **FLORES LOPEZ SL**, puedes crear una regla para que GoBuilder asigne ese movimiento a su proveedor.

Para crear una regla:

1. Haz clic en **Añadir regla**.
2. En el campo **Si el concepto contiene**, escribe el texto que hay que buscar en el concepto del movimiento.
3. En **Asignar al proveedor**, elige el proveedor que corresponda.
4. Guarda la configuración.

![Ventana Configuración de conciliación con la tolerancia y una regla automática](04.webp)

A partir de entonces, cuando importes un movimiento cuyo concepto encaje con esa regla, GoBuilder te podrá proponer ese proveedor automáticamente.

Además, si al confirmar la conciliación el movimiento es un gasto que aún no tiene factura, GoBuilder podrá crear por sí solo una factura de compra para ese proveedor.

Es muy práctico para gastos que se repiten, como suministros, seguros, cuotas, servicios externos u otros pagos habituales que siempre aparecen en el banco con un concepto parecido.

#### Conciliación automática

Tras importar los movimientos, GoBuilder analiza el extracto y busca coincidencias con la información que tienes en el sistema.

El sistema te puede proponer automáticamente:

- **Cobros de facturas de venta**
- **Pagos de facturas de compra o gastos**
- **Creación de nuevos gastos o facturas de compra**, si el movimiento encaja con una regla automática que hayas configurado.

Estas propuestas te ayudan a ir más rápido, pero la conciliación no se confirma hasta que tú la revisas y la aceptas.

#### Pantalla de conciliación

Al abrir los movimientos importados, la pantalla aparece dividida en dos zonas.

A la izquierda está el **extracto bancario**, con los movimientos que has importado del banco.

De cada movimiento ves el concepto, la fecha, el importe y su estado de conciliación, entre otros datos.

A la derecha tienes el detalle del movimiento seleccionado y las coincidencias que ha encontrado GoBuilder.

Si eliges, por ejemplo, un pago del banco, GoBuilder te puede mostrar una factura de compra o un gasto con ese mismo importe. Y si el movimiento encaja con una regla automática, también te puede proponer crear un gasto nuevo para el proveedor asignado.

![Pantalla de conciliación con el extracto bancario a la izquierda y las coincidencias a la derecha](05.webp)

**Revisar las sugerencias**

Cuando seleccionas un movimiento del extracto bancario, GoBuilder te enseña las sugerencias que tiene.

Pueden ser:

- **Una factura que ya existe**, para dejarla como cobrada o pagada.
- **Un gasto ya registrado**, para vincularlo al movimiento bancario.
- **Crear nuevo gasto**, si el movimiento es un pago que aún no está registrado en GoBuilder.

Antes de confirmar, asegúrate de que el documento propuesto se corresponde de verdad con el movimiento seleccionado.

#### Conciliar manualmente

Si la sugerencia automática no es la buena, puedes cambiar la conciliación a mano.

Busca documentos con el campo de búsqueda de la derecha o arrastra movimientos o documentos para vincularlos con el movimiento bancario que corresponda.

También puedes elegir varios documentos para conciliarlos con un mismo movimiento; por ejemplo, cuando un pago del banco reúne varias facturas o varios gastos.

Abajo, GoBuilder te muestra el importe conciliado frente al importe total del movimiento, para que compruebes si lo que has seleccionado cuadra.

**Crear un nuevo gasto desde un movimiento**

Si el movimiento bancario es un gasto que todavía no está en GoBuilder, usa la opción **Crear nuevo gasto**.

Con ella generas una factura de compra o un gasto a partir del propio movimiento.

Si hay una regla automática configurada para ese concepto, GoBuilder podrá asignarle directamente el proveedor.

#### Confirmar la conciliación

Cuando hayas comprobado que el movimiento y el documento elegido son correctos, haz clic en **Conciliar seleccionados**.

Así el movimiento bancario queda vinculado a la factura, el cobro, el pago o el gasto que corresponda.

Cuando acabes de revisar los movimientos, haz clic en **Aceptar conciliación** para confirmar el proceso.

Si quieres que el sistema vuelva a buscar coincidencias, usa el botón **Actualizar sugerencias**.

Los movimientos que no puedas conciliar en ese momento pueden quedarse pendientes para revisarlos más tarde.
