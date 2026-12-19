---
title: "Cómo importar servicios desde Excel"
section: importacion
order: 3
slug: importar-servicios
status: adaptado
fetched_at: 2026-12-19
seo_title: "Cómo importar servicios desde Excel a GoBuilder"
description: "Importa tus servicios a GoBuilder con la plantilla de Excel y consulta los valores de estado, IVA y grupo contable de cada campo."
---

**Si vienes de otro sistema, seguramente quieras traer tus servicios a GoBuilder.** Puedes hacerlo por tu cuenta subiendo una plantilla de Excel muy sencilla.

#### Acceso

Para llegar, ve a:

**Ventas → Servicios**

1. En la parte superior de la pantalla, haz clic en **Ventas**.
2. En el menú desplegable, elige **Servicios**.
3. En el listado, haz clic en **Acciones > Importar datos**.

![Menú Acciones del listado de servicios con la opción Importar datos](01.webp)

Se abrirá la pantalla de importación. Después, sigue estos pasos:

1. Haz clic en **Descargar plantilla** para obtener el archivo Excel que tendrás que completar.
2. **Completa la plantilla** con los datos de tus servicios.
3. **Guarda el archivo Excel y ciérralo.**
4. **Vuelve a la pantalla de importación** y arrastra el Excel ya completado a la zona de subida de archivos.
5. Haz clic en **Importar** para que empiece la carga de los datos.

### Campos relevantes de la plantilla

> [!NOTE]
> **Solo es obligatorio un campo: Nombre.**
> Si dejas vacíos otros campos importantes para el sistema, como el código, el IVA o el grupo contable, se rellenarán con sus valores por defecto.

1. **Código:** el código del servicio. Si no lo indicas, el sistema le asigna uno automáticamente.
2. **Nombre:** el nombre o la descripción del servicio.
3. **Estado:** escribe **0** si el servicio está activo o **1** si está inactivo.
4. **IVA:** el IVA que lleva el servicio. Puedes usar estos valores:
   - **G** => IVA general 21%.
   - **R** => IVA reducido 10%.
   - **SR** => IVA superreducido 4%.
   - **E** => Exento de IVA.
   - **SUPLIDO** => Para los servicios que son suplidos.
5. **Grupo contable:** el grupo contable del servicio, que puede ser **Mercadería** o **Servicios**.
   En los servicios, el grupo predeterminado es **Servicios**.

Si la plantilla no indica el IVA, el sistema aplicará el IVA general.

Los porcentajes de IVA de este ejemplo son los de España. Si la dirección fiscal de tu empresa está en otro país, se usarán los porcentajes de ese país.
