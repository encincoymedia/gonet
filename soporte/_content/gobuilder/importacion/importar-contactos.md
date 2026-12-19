---
title: "Cómo importar contactos desde Excel"
section: importacion
order: 1
slug: importar-contactos
status: adaptado
fetched_at: 2026-12-19
seo_title: "Cómo importar contactos desde Excel a GoBuilder"
description: "Trae tus clientes y proveedores a GoBuilder con la plantilla de Excel: pasos de importación y significado de cada campo (tipo, términos de pago, grupo de IVA)."
---

**Si vienes de otro sistema, seguramente quieras traer tus contactos a GoBuilder.** Puedes hacerlo por tu cuenta subiendo una plantilla de Excel muy sencilla.

#### Acceso

Para llegar, ve a:

**Contactos → Contactos**

1. En la parte superior de la pantalla, haz clic en **Contactos**.
2. En el menú desplegable, elige **Contactos**.
3. En el listado, haz clic en **Acciones > Importar datos**.

![Menú Acciones del listado de contactos con la opción Importar datos](01.webp)

Se abrirá la pantalla de importación. Después, sigue estos pasos:

1. Haz clic en **Descargar plantilla** para obtener el archivo Excel que tendrás que completar.
2. **Completa la plantilla** con los datos de tus contactos.
3. **Guarda el archivo Excel y ciérralo.**
4. **Vuelve a la pantalla de importación** y arrastra el Excel ya completado a la zona de subida de archivos.
5. Haz clic en **Importar** para que empiece la carga de los datos.

![Ventana Importar contactos con el botón Descargar plantilla y la zona para subir el archivo](02.webp)

### Campos relevantes de la plantilla

> [!NOTE]
> **Solo son obligatorios dos campos: Nombre y NIF/CIF.**
> Si dejas vacíos otros campos importantes para el sistema, como Grupo contable, Términos de pago o Grupo de IVA, se rellenarán con sus valores por defecto.

1. **Código:** el código del contacto. Si no lo indicas, el sistema le asigna uno automáticamente.
2. **Nombre:** el nombre o la razón social del contacto.
3. **NIF/CIF:** su número de identificación fiscal.
4. **Tipo:** el tipo de contacto. Escribe **0** para un cliente, **1** para un proveedor, **2** si es a la vez proveedor y cliente, y **3** para un posible cliente.
5. **Términos de pago:** los días que se dan por defecto para pagar las facturas del contacto. Admite: **Sin vencimiento**, **Mismo día**, **7 días**, **10 días**, **15 días**, **1 mes**, **2 meses** o **3 meses**.
6. **Grupo de IVA:** el grupo de IVA del contacto. Si no pones nada, será **ES**, que equivale a nacional con IVA general.
   Estos son los grupos de IVA que más se usan:
   - **ES** => Nacional, IVA general.
   - **ESRET19** => Nacional con retención del 19%.
   - **ESREQ** => Nacional con recargo de equivalencia.
7. **Grupo contable:** el grupo contable que se asigna al contacto: **Nacional**, **Exportación** o **Unión Europea**.
