---
title: "Cómo crear y configurar bienes de inversión"
section: contabilidad
order: 3
slug: bienes-inversion
status: adaptado
fetched_at: 2026-12-19
seo_title: "Bienes de inversión y amortizaciones en GoBuilder ERP"
description: "Registra en GoBuilder vehículos, maquinaria e instalaciones como bienes de inversión, configura su amortización y contabiliza las cuotas pendientes."
---

Con los **bienes de inversión** registras y controlas los activos de tu empresa que se usan a lo largo de varios ejercicios, como vehículos, maquinaria, instalaciones u otros elementos que hay que amortizar en contabilidad.

En esta sección puedes ver el coste de cada bien, revisar las amortizaciones que quedan pendientes, registrar amortizaciones y consultar los movimientos contables que se han generado.

### Acceso a Bienes de inversión

Para llegar a esta pantalla, ve a:

**Contabilidad → Bienes de inversión**

### Listado de bienes de inversión

Al entrar verás el listado de bienes de inversión que tienes registrados en GoBuilder.

En el listado aparecen datos básicos de cada bien, como el **código**, el **nombre** y la **descripción**.

Desde esta pantalla también puedes:

- **Crear un nuevo bien de inversión**, con el botón de alta.
- **Editar o consultar un bien existente**, abriendo su ficha de detalle.
- **Eliminar registros**, si hace falta.
- **Imprimir informe** de bienes de inversión.
- **Filtrar la información** del listado para encontrar un bien concreto.

![Listado de Bienes de inversión con los botones Acciones e Imprimir Informe](01.webp)

### Editar o crear un bien de inversión

Al crear o editar un bien de inversión se abre una ficha con los datos principales del activo y su configuración contable y fiscal.

![Ficha de un bien de inversión con los datos de amortización, contables y fiscales](02.webp)

#### Datos principales

- **Nombre:** el nombre con el que se identifica el bien de inversión.
- **Descripción:** una descripción más completa del bien.
- **Código:** el código interno que identifica al bien.

#### Datos de amortización

- **Tipo de amortización:** el sistema con el que se calcula la amortización. Puede ser **% Lineal Anual** o **Lineal Anual**.
- **% de amortización:** el porcentaje anual que se usa para calcular la amortización cuando el tipo es **% Lineal Anual**.
- **Periodo de amortización:** cada cuánto se calculan las amortizaciones; por ejemplo, cada mes.
- **Fecha de inicio:** la fecha a partir de la cual se empieza a calcular la amortización.

A partir de esta información, GoBuilder prepara el calendario de amortizaciones que le quedan al bien.

#### Datos contables y fiscales

- **Grupo contable:** el grupo o la cuenta contable del bien de inversión; por ejemplo, vehículos, maquinaria u otro grupo que tengas configurado.
- **IVA:** el tipo de IVA del bien.
- **Precio de coste:** lo que costó inicialmente el bien de inversión.

#### Otros datos

- **Proveedor:** el proveedor vinculado al bien, si lo hay.
- **Estado:** en qué situación está el bien ahora; por ejemplo, activo.
- **Categoría:** una categoría interna para el bien, si la usas.
- **Fecha de enajenación:** cuándo se vendió, se dio de baja o se retiró el bien, si es el caso.
- **Actividad:** la actividad a la que se vincula el bien, si tu empresa trabaja con varias actividades.

### Ficha de detalle del bien de inversión

Al entrar en un bien de inversión se abre su ficha de detalle. Arriba tienes un resumen con sus datos principales:

- **Nombre del bien**.
- **Código**.
- **Coste total**.
- **Importe amortizado**.
- **Porcentaje amortizado**.
- **Fecha de inicio**.
- **Fecha de fin** prevista según la amortización configurada.

En esta ficha también tienes el botón **Ver contabilidad**, para consultar los movimientos contables del bien.

![Ficha de detalle del bien con el coste, lo amortizado, las fechas y la pestaña Pendiente de amortizar](03.webp)

### Pestañas disponibles en la ficha

La ficha del bien de inversión está organizada en varias pestañas:

- **Pendiente de amortizar:** las amortizaciones previstas que aún no se han registrado.
- **Coste:** los costes del bien, que normalmente vienen de las facturas de compra vinculadas.
- **Amortizado:** las amortizaciones que ya se han registrado.
- **Notas:** para añadir información interna sobre el bien.
- **Documentación:** para consultar o adjuntar documentación del bien de inversión.

### Registrar amortizaciones

En la pestaña **Pendiente de amortizar** aparecen las amortizaciones que ha calculado el sistema según la configuración del bien.

Desde aquí puedes registrar amortizaciones de forma automática. Cuando lo haces, la amortización pasa a la pestaña **Amortizado** y se crean los movimientos contables que le corresponden.

Así controlas qué parte del bien ya está amortizada y qué importes quedan pendientes.

### Costes y facturas de compra

En la pestaña **Coste** puedes ver los importes vinculados al bien de inversión.

Estos costes pueden venir de las facturas de compra relacionadas con el bien. De este modo, puedes comprobar de dónde sale el coste total que se usa para calcular la amortización.

### Amortizaciones registradas

Las amortizaciones que ya están contabilizadas aparecen en la pestaña **Amortizado**.

Cada amortización registrada genera sus movimientos contables, de forma que el valor contable del bien y el importe pendiente de amortizar están siempre al día.
