---
title: "Cómo importar facturas de venta desde Excel"
section: importacion
order: 4
slug: importar-facturas-venta
status: adaptado
fetched_at: 2026-12-19
seo_title: "Cómo importar facturas de venta desde Excel a GoBuilder"
description: "Traspasa a GoBuilder tus facturas de venta con la plantilla de Excel: campos obligatorios, códigos de IVA, tipo de documento y cuenta contable."
---

**Si vienes de otro sistema, seguramente quieras traer tus facturas de venta a GoBuilder.** Puedes importarlas por tu cuenta subiendo una plantilla de Excel muy sencilla.

#### Acceso

Para llegar, ve a:

**Ventas → Facturas de venta**

1. En la parte superior de la pantalla, haz clic en **Ventas**.
2. En el menú desplegable, elige **Facturas de venta**.
3. En el listado, haz clic en **Acciones > Importar datos**.

![Menú Acciones del listado de facturas de venta con la opción Importar datos](01.webp)

Se abrirá la pantalla de importación. Después, sigue estos pasos:

1. Haz clic en **Descargar plantilla** para obtener el archivo Excel que tendrás que completar.
2. **Completa la plantilla** con los datos de tus facturas de venta.
3. **Guarda el archivo Excel y ciérralo.**
4. **Vuelve a la pantalla de importación** y arrastra el Excel ya completado a la zona de subida de archivos.
5. Haz clic en **Importar** para que empiece la carga de los datos.

### Campos relevantes de la plantilla

> [!NOTE]
> **Solo son obligatorios estos campos: Código, Código de contacto, Fecha y Total con IVA.**
> Los demás campos relevantes para la facturación que dejes vacíos tomarán sus valores por defecto.

1. **Código:** el código que identifica la factura de venta.
2. **Código de contacto:** el código del cliente al que se emite la factura.
3. **Fecha:** el día en que se emitió la factura.
4. **Código de IVA:** el tipo de IVA de la factura. Admite:
   - **G** => IVA general 21%.
   - **R** => IVA reducido 10%.
   - **SR** => IVA superreducido 4%.
   - **E** => Exento de IVA.
   - **SUPLIDO** => Para servicios que son suplidos.

   Si lo dejas vacío, se aplicará al total el IVA general del 21%.
5. **Tipo:** escribe **1** si es una factura de venta o **2** si es un abono o factura rectificativa.
6. **Total con IVA:** el importe total de la factura, IVA incluido.
7. **Vencimiento:** la fecha en que vence la factura.
8. **Cuenta contable:** la cuenta contable a la que se imputa la factura: **Mercadería** o **Servicios**.
   Si no la indicas, se asignará **Mercadería**.
