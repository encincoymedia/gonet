---
title: "Series de facturación en facturas y contactos"
section: ventas
order: 2
slug: series-facturacion
status: adaptado
fetched_at: 2026-12-19
seo_title: "Series de facturación por defecto, por contacto y alternativas en GoBuilder"
description: "Configura la numeración de tus facturas en GoBuilder: series predeterminadas de venta, compra y abonos, series personalizadas por contacto y series alternativas."
---

**Cada tipo de documento (facturas de venta, facturas de compra y abonos) tiene su propia serie de facturación predeterminada.** Puedes cambiar estas series y adaptarlas a lo que necesite tu empresa.

Las series son **correlativas**: el número sube solo cada vez que se crea una factura. También puedes hacer que se reinicien automáticamente al empezar cada año.

Para cambiar la serie predeterminada de las facturas de venta, ve a:

**Ventas → Facturas de venta**

1. Haz clic en **+** o ve a **Acciones > Nuevo**.
2. En la ficha de factura, haz clic en el icono de los **tres puntos** del campo **Número**.

Se abrirá entonces la ficha de configuración de la serie.

### Campos de configuración de la serie

- **Último número usado:** el último número que se ha utilizado en la serie. La próxima factura llevará ese número más 1.
- **Parte de texto:** la parte fija de texto de la serie. En una serie como **FV22/00001**, por ejemplo, la parte de texto es **FV**.
- **Separador:** el carácter que separa la parte de texto, el año y la parte numérica.
- **Dígitos en parte núm.:** cuántos dígitos tiene la parte numérica. El sistema rellena con ceros a la izquierda hasta llegar a esa cantidad.
- **Muestra año actual:** incluye el año en curso dentro de la serie.
- **Reiniciar cada año:** vuelve a empezar la numeración de la serie automáticamente cada año.
- **Formato:** la estructura de la serie. De forma predeterminada puede seguir un esquema parecido a **TXT-YY-SEP-NUM**, que combina la parte de texto, el año, el separador y la parte numérica.

Las compras y los abonos funcionan igual: configura su serie desde la factura de cada tipo.

### Series de facturación por contacto

**En GoBuilder puedes asignar a cada contacto sus propias series de compra y de venta.** Así, al generar una factura de ese contacto, el sistema usará su serie personalizada en lugar de la serie predeterminada general.

Para configurar la serie personalizada de un contacto, ve a:

**Contactos → Contactos**

1. En el menú superior, haz clic en **Contactos**.
2. Abre el contacto al que quieres asignar una serie personalizada.
3. Haz clic en **Editar**.
4. Ve a la pestaña **Facturación**.
5. Localiza el desplegable **Series de venta personalizadas** o **Series de compra personalizadas**, según la serie sea para ventas o para compras.
6. Haz clic en el botón de los **tres puntos** del tipo de serie que vas a configurar.
7. Configura la serie y haz clic en **Guardar** para que se apliquen los cambios.

### Series de facturación alternativas

Si llevas varias actividades o necesitas trabajar con más de una serie de facturación, GoBuilder te permite crear variantes de las series.

Para ello, en la propia factura, haz clic en el campo **Serie** y luego en el botón de los **tres puntos**.

![Campo Número de la factura con el botón de los tres puntos resaltado](01.webp)

Se abrirá el menú de **series de facturación**, donde puedes crear, configurar y personalizar las series que tengas.

En esta pantalla puedes:

- Crear series de facturación nuevas.
- Modificar las series que ya existen.
- Elegir una serie para la factura en la que estás.
- Marcar una serie como predeterminada.

![Ventana Seleccionar serie de factura con varias series y los botones Configurar y Establecer serie](02.webp)
