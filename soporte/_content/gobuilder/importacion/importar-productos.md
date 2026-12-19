---
title: "Cómo importar productos desde Excel"
section: importacion
order: 2
slug: importar-productos
status: adaptado
fetched_at: 2026-12-19
seo_title: "Cómo importar productos desde Excel a GoBuilder"
description: "Carga tu catálogo de productos en GoBuilder con la plantilla de Excel y conoce los códigos de estado, IVA y grupo contable que admite."
---

**Si vienes de otro sistema, seguramente quieras traer tus productos a GoBuilder.** Puedes hacerlo por tu cuenta subiendo una plantilla de Excel muy sencilla.

#### Acceso

Para llegar, ve a:

**Inventario → Productos**

1. En la parte superior de la pantalla, haz clic en **Inventario**.
2. En el menú desplegable, elige **Productos**.
3. En el listado, haz clic en **Acciones > Importar datos**.

![Menú Acciones del listado de productos con la opción Importar datos](01.webp)

Se abrirá la pantalla de importación. Después, sigue estos pasos:

1. Haz clic en **Descargar plantilla** para obtener el archivo Excel que tendrás que completar.
2. **Completa la plantilla** con los datos de tus productos.
3. **Guarda el archivo Excel y ciérralo.**
4. **Vuelve a la pantalla de importación** y arrastra el Excel ya completado a la zona de subida de archivos.
5. Haz clic en **Importar** para que empiece la carga de los datos.

### Campos relevantes de la plantilla

> [!NOTE]
> **Solo es obligatorio un campo: Nombre.**
> Si dejas vacíos otros campos importantes para el sistema, como el código, el IVA o el grupo contable, se rellenarán con sus valores por defecto.

1. **Código:** el código o SKU del producto. Si no lo indicas, el sistema le asigna uno automáticamente.
2. **Nombre:** el nombre o la descripción del producto.
3. **Estado:** escribe **0** si el producto está activo o **1** si está inactivo.
4. **IVA:** el IVA que lleva el producto. Puedes usar estos valores:
   - **G** => IVA general 21%.
   - **R** => IVA reducido 10%.
   - **SR** => IVA superreducido 4%.
   - **E** => Exento de IVA.
   - **SUPLIDO** => Para los productos que son suplidos.
5. **Grupo contable:** el grupo contable del producto, que puede ser **Mercadería** o **Servicios**.
   En los productos, el grupo predeterminado es **Mercadería**.

Si la plantilla no indica el IVA, el sistema aplicará el IVA general.

Los porcentajes de IVA de este ejemplo son los de España. Si la dirección fiscal de tu empresa está en otro país, se usarán los porcentajes de ese país.
