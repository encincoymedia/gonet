---
title: "Cómo configurar documentos personalizados"
section: informes-documentos
order: 2
slug: documentos-personalizados
status: adaptado
fetched_at: 2026-12-19
seo_title: "Plantillas de documentos personalizados con campos dinámicos en GoBuilder"
description: "Crea plantillas de Word con campos dinámicos para que GoBuilder genere tus facturas, recibos o contratos con datos reales y los envíe por email o WhatsApp."
---

### ¿Cómo configurar la impresión de documentos personalizada?

**GoBuilder incluye una completa herramienta de gestión documental con la que generas documentos personalizados a partir de los datos del programa.** Después puedes imprimirlos en PDF, enviarlos por email o WhatsApp y firmarlos.

**En esta guía te explicamos, paso a paso, cómo configurar e importar los documentos que usas a diario**, para que se generen y se envíen de forma automática y tu gestión documental sea más eficaz.

Puedes configurar distintos tipos de documento, como recibos, contratos o el documento de LOPD para clientes. En este ejemplo vamos a configurar un documento de factura; el proceso es el mismo si quieres configurar documentos en contactos.

#### Acceso

1. **Haz clic en Ventas**, en el menú superior.
2. **Haz clic en Facturas de venta.**
3. **En el listado de facturas, elige la factura que quieres imprimir.**
4. **Haz clic en el icono de la impresora o en Acciones/Imprimir.**

![Barra de herramientas de Facturas de venta con el botón de la impresora resaltado](01.webp)

**Se abrirá la ventana de impresión de documentos, donde verás algunos documentos predeterminados del sistema.** Puedes usarlos tal cual o descargarlos para modificarlos o ver cómo están hechos.

![Ventana Documentación con las plantillas disponibles y sus acciones](02.webp)

### Subir una plantilla personalizada

Veamos con un ejemplo cómo se sube una plantilla de impresión personalizada.

**Haz clic en subir plantilla para abrir la ventana de importación.**

![Ventana Nueva plantilla con el campo Nombre, la zona Subir archivo y las opciones de envío](03.webp)

### Campos dinámicos de plantilla de Word

Haz clic en el botón **Ver campos de la plantilla de Word** para abrir el listado de campos que puedes usar en esa plantilla.

![Botón Ver campos de la plantilla de Word](04.webp)

En esta ventana puedes consultar los distintos campos dinámicos y copiar el que te haga falta.

Basta con hacer clic en el campo que quieras: su código se copia solo y puedes pegarlo en tu plantilla de Word, en el punto donde quieres que GoBuilder ponga ese dato.

![Ventana Campos de Plantilla Word con los campos de la factura agrupados](05.webp)

### Reemplazar los campos estáticos de tu plantilla por los campos dinámicos

Ahora tienes que cambiar los **datos escritos a mano** en tu plantilla de Word (el nombre del cliente, la dirección, la fecha o los importes, por ejemplo) por los **campos dinámicos de GoBuilder que les correspondan**.

Con estos campos, GoBuilder completa el documento automáticamente con los **datos reales** cada vez que genera la plantilla.

Sigue estos pasos:

1. Abre en tu ordenador el **documento de Word** que vas a usar como plantilla.
2. Busca el dato que quieres sustituir; por ejemplo, el nombre del cliente.
3. Vuelve a la ventana de **campos dinámicos de GoBuilder** y copia el campo que le corresponde.
4. Pega el campo en tu documento de Word, justo donde quieres que se muestre el dato.
5. Haz lo mismo con todos los campos que quieras automatizar.

Por ejemplo, si en tu documento el nombre del cliente está escrito a mano, bórralo y pega en su lugar el **campo dinámico correspondiente**.

Cuando acabes, guarda el documento de Word y ciérralo.

Así queda un documento de Word ya preparado como plantilla:

![Plantilla de Word de un recibo de pago con campos dinámicos entre corchetes](06.webp)

### Subir plantilla de Word y configurar envíos

Con la plantilla ya preparada con campos dinámicos, el sistema puede leerlos y sustituirlos por los datos del programa.

Ahora solo te queda subir la plantilla.

Para ello, **vuelve a la ventana «Nueva plantilla» y arrastra el documento de Word modificado al recuadro «subir archivo».**

> [!NOTE]
> **En la pestaña «opciones de envío» puedes personalizar el asunto o el cuerpo del mensaje que se mostrará cuando envíes tu plantilla por email o WhatsApp.**
> Usa también aquí los campos dinámicos para que los envíos sean todavía más personalizados.

**Haz clic en Guardar para crear la plantilla y empezar a usarla.**

### Insertar tablas dinámicas

Algunas impresiones llevan tablas asociadas. Es el caso de las facturas, que incluyen una lista de líneas de factura.

**En esos casos, inserta una tabla en tu documento de Word y coloca en una de sus filas los campos dinámicos que quieras mostrar.**

![Plantilla de Word de una factura con una tabla de líneas que usa campos dinámicos](07.webp)

En el ejemplo, la tabla tiene dos filas: en la primera va la cabecera y en la segunda, los campos dinámicos de las líneas de factura.
