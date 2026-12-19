---
title: "Cómo configurar y activar VeriFactu en GoBuilder"
section: impuestos-normativa
order: 1
slug: activar-verifactu
status: adaptado
fetched_at: 2026-12-19
seo_title: "Cómo configurar y activar VeriFactu en GoBuilder ERP"
description: "Activa VeriFactu en GoBuilder con certificado digital o acuerdo de representación para enviar tus registros de facturación a la AEAT con QR y encadenado."
---

VeriFactu es el sistema con el que se envían los registros de facturación a la Agencia Tributaria. En GoBuilder puedes configurar y activar esta normativa para que tus facturas emitidas lleguen correctamente a la AEAT, se encadenen y lleven el código QR automático en su cabecera, tal como exige la ley y la normativa que entrará en vigor en 2027.

Para llegar, ve en el menú superior a:

**Finanzas → Normativa fiscal**

### Configurar VeriFactu

En la pantalla de **Normativa fiscal** encontrarás el bloque de **VeriFactu**, con el estado en que se encuentra su configuración.

Si todavía no lo has activado, verás que aparece como **Desactivado**.

Desde esta pantalla puedes habilitar VeriFactu de dos maneras:

![Pantalla Normativa fiscal con el bloque VeriFactu desactivado y la pestaña de registros de facturación](01.webp)

#### 1. Configurar mediante certificado digital

La primera opción consiste en subir un certificado digital de la FNMT.

Para ello, arrastra el certificado digital a la zona indicada y escribe la clave del certificado.

En cuanto se valide el certificado, GoBuilder podrá usarlo para firmar los registros de facturación y enviarlos a la AEAT.

#### 2. Configurar mediante acuerdo de representación

La segunda opción es firmar un **acuerdo de representación**.

Con este acuerdo, GoBuilder puede enviar los registros de facturación en nombre de tu empresa.

Esto es posible porque el proveedor del sistema es **colaborador social de la AEAT** mediante un acuerdo de colaboración.

Si eliges esta vía para activar VeriFactu, descarga el PDF del acuerdo desde la pantalla de configuración, complétalo con los datos que se piden y fírmalo digitalmente.

Cuando el acuerdo se haya revisado y validado, el sistema dejará VeriFactu habilitado.

### Activación en el sistema

Cuando hayas subido el certificado o firmado el acuerdo de representación, solo te queda hacer clic en los tres puntos y luego **en Activar Verifactu.**

![Menú de los tres puntos del bloque VeriFactu con la opción Activar Verifactu](02.webp)

A partir de ese momento, las facturas que emitas desde GoBuilder se enviarán automáticamente a la AEAT.

El sistema generará el código de la Agencia Tributaria que corresponda, quedará constancia del envío de cada factura y en el centro de cada una aparecerá automáticamente un QR tributario.

### Pestaña Registros de facturación

En la pestaña **Registros facturación** aparecen las facturas que se han enviado a la AEAT.

En esta tabla puedes consultar datos como:

- **Número de factura**
- **Fecha de expedición**
- **Fecha de envío del registro**
- **Contacto**
- **Código AEAT**
- **Tipo de operación**
- **Estado del envío**
- **Descripción**
- **Código QR**

Aquí puedes comprobar qué facturas se han enviado bien y ver el código que ha generado la AEAT para cada una.

Si el estado es **Correcto**, significa que el registro se ha enviado y la AEAT lo ha aceptado.

### Pestaña Eventos

En la pestaña **Eventos** verás las acciones relacionadas con la facturación y con VeriFactu.

Se registran operaciones como la creación y la modificación de facturas, además de otros eventos importantes del sistema vinculados a los documentos enviados.

Funciona como un histórico de control: te permite ver qué acciones se han hecho, sobre qué documento, en qué fecha y con qué contacto o NIF.

### Pestaña Declaración responsable

La pestaña **Declaración responsable** contiene la certificación del sistema según la normativa VeriFactu.

Esta declaración certifica que el sistema está adaptado a los requisitos de la normativa VeriFactu y los cumple, de acuerdo con el **Real Decreto 1007/2023**.

La declaración acredita que GoBuilder está preparado para funcionar con los requisitos técnicos que se exigen a los sistemas informáticos de facturación.
