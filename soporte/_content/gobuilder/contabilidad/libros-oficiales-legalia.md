---
title: "Cómo preparar los libros oficiales y exportarlos a Legalia 2"
section: contabilidad
order: 7
slug: libros-oficiales-legalia
status: adaptado
fetched_at: 2026-12-19
seo_title: "Libros oficiales y exportación a Legalia 2 desde GoBuilder"
description: "Prepara en GoBuilder el Libro Diario, Inventarios y Cuentas Anuales y el Libro de Actas, compruébalos y descarga el ZIP para legalizarlos con Legalia 2."
---

En **Contabilidad → Libros oficiales** reúnes los libros de un ejercicio, compruebas que la contabilidad está en orden y descargas un ZIP con los PDF preparados para **Legalia 2**, el programa de Registradores para legalizar libros.

**Importante:** la descarga desde GoBuilder no supone presentar ni legalizar los libros. Ese ZIP solo sirve para aportar tus PDF a Legalia 2; el ZIP definitivo que se presenta en el Registro Mercantil lo genera esa aplicación.

## La pantalla

En la parte superior seleccionas el **ejercicio**, que va del 1 de enero al 31 de diciembre. Bajo el selector aparece un contador (por ejemplo, «0 de 3 completados») y una tarjeta por libro. Para seleccionar un libro, activa **Incluir** en su tarjeta. Las acciones **Comprobar**, **Enviar al gestor** y **Descargar ZIP para Legalia** están en la barra inferior.

## Los tres libros

- **Libro Diario:** todos los movimientos del ejercicio, en orden de fecha y de asiento. GoBuilder lo genera con el informe de contabilidad.
- **Inventarios y Cuentas Anuales:** el balance inicial detallado, las comprobaciones trimestrales, el inventario de cierre y las cuentas anuales.
- **Libro de Actas** (opcional): un PDF final que recoge las actas de las reuniones celebradas en el ejercicio y, si procede, las decisiones del socio único. Si en 2026 se celebra una junta para aprobar las cuentas de 2025, esa junta va en el libro de actas de 2026.

## Datos de cada libro

- **N.º libro:** un número del 1 al 999.
- **Último cierre:** la fecha de cierre del último libro de ese tipo que ya se legalizó. **Si es el primer libro de este tipo, déjala en blanco.** Para cualquier número superior a 1 necesitas esa fecha, porque marca la continuidad de la numeración, y siempre tiene que ser anterior al 1 de enero del ejercicio que estás preparando.
- **He revisado la documentación del libro:** al marcarla declaras que has repasado el ejercicio, los documentos y lo que contienen, y que en el libro está todo lo que corresponde a tu empresa. Si no la marcas, el libro no supera la comprobación.

## Inventarios y Cuentas Anuales: qué pone cada uno

En esta tarjeta se separa lo que calcula GoBuilder de lo que aportas tú.

**GoBuilder lo genera a partir de tu contabilidad:**

- Balance inicial detallado.
- Los cuatro balances de comprobación trimestrales acumulados.
- Inventario de cierre.
- Balance de situación y cuenta de pérdidas y ganancias, según el modelo PGC pymes.
- Estado de cambios en el patrimonio neto, cuando el modelo de informe de tu empresa está configurado.

**Lo aportas tú** (en PDF):

- **Memoria de las cuentas anuales:** la aportas en todos los casos, ya que no sale de la contabilidad.
- **Estado de cambios en el patrimonio neto:** únicamente cuando tu empresa no tiene configurado el modelo de informe; en caso contrario, lo calcula GoBuilder.
- **Otros estados exigibles:** opcional.

Si es tu asesoría quien prepara el libro completo, despliega **Prefiero adjuntar el libro completo** y súbelo: ese PDF reemplaza todo lo anterior y GoBuilder no compone nada.

## Requisitos de los PDF

- Tienen que abrirse **sin contraseña** y sus páginas deben ser legibles.
- Cada documento puede pesar **30 MB** como máximo.
- El conjunto de libros de una descarga no puede pasar de 290 MB. Si los supera, reduce el tamaño de los PDF o descarga los libros por separado.

## Comprobar antes de descargar

El botón **Comprobar** revisa los datos y la contabilidad y te devuelve dos listas.

**Errores** (no podrás descargar hasta corregirlos). Los más frecuentes son:

- Falta la razón social, o el NIF de la empresa no pasa la comprobación de formato y de dígito de control.
- El ejercicio aún no ha terminado: podrás descargarlo cuando esté cerrado.
- No has marcado que revisaste la documentación de algún libro.
- No se ha subido la memoria, otro documento obligatorio de Inventarios o el PDF del libro completo.
- Hay asientos descuadrados; se indica cuál es el asiento y la diferencia en euros.
- Hay movimientos sin una cuenta auxiliar activa.
- Los mismos problemas de facturas, bases e IVA que ya señala **Informes de contabilidad**.

**Avisos** (no bloquean, pero tienes que leerlos). Por ejemplo: un aviso de que las cuentas anuales siguen el modelo PGC pymes, para que confirmes si encaja con tu empresa; que el ejercicio no tiene movimientos contables; y un recordatorio para que compruebes en Legalia el Registro de destino, los datos de quien presenta y la numeración histórica. Para seguir adelante con avisos, marca **He revisado los avisos y quiero continuar con la descarga**.

## Descargar el ZIP

Al hacer clic en **Descargar ZIP para Legalia**, GoBuilder prepara los libros y te baja `Libros<ejercicio>.ZIP`, que contiene un PDF para cada libro. Cada archivo lleva el nombre con el que Legalia lo reconoce: `DIARIO_001.PDF`, `INV_CUEN_001.PDF` y `ACTASCON_001.PDF`, en los que la cifra final corresponde al número de libro.

Si la contabilidad cambia mientras se genera el paquete, GoBuilder lo detecta, no te entrega el ZIP y te pide repetir la comprobación y la descarga; así evitas libros que combinen dos estados diferentes de la contabilidad.

## Enviar los libros a tu gestoría

Selecciona los libros y haz clic en **Enviar al gestor**. Cuando se superan las comprobaciones, verás el editor de correo que ya conoces del apartado Impuestos: el ZIP va adjunto y el destinatario es el email de tu gestoría. Antes de enviarlo puedes cambiar el destinatario, el asunto y el mensaje. Si no tienes configurado un correo de gestor, puedes escribirlo directamente en ese editor. Mandar el correo no presenta los libros ni los marca como completados.

## Qué se hace después en Legalia 2

1. Baja **Legalia 2** de la página de descargas de Registradores e instálala; el apartado se llama «Legalización digital de libros · Legalia». Funciona en Windows; usa siempre la versión vigente.
2. Descomprime el ZIP que descargaste de GoBuilder.
3. En Legalia, crea una legalización en Formulario → Nuevo y completa los datos de la empresa, el Registro y el presentante.
4. Ve a Edición → Datos de Libros y, por cada PDF, añádelo y completa tipo, número, apertura, cierre y fecha del último libro legalizado.
5. Corrige los errores que te señale Legalia y genera en ella el **ZIP final de presentación**, que lleva los datos y las huellas digitales de los libros.
6. Presenta el ZIP final, ya sea desde Legalia o desde la presentación telemática de Registradores, con la opción «Presentar libros». Para ello necesitas un certificado electrónico y estar dado de alta en el servicio.
7. Guarda los justificantes: los libros tal cual se presentaron, el ZIP final, el acuse y la certificación de legalización.

Enlaces oficiales: [descarga de Legalia 2](https://www.registradores.org/documentacion-y-descargas/manuales-y-descargas) y [manual de uso](https://www.registradores.org/documents/33383/147547/manualUsoLegalia.pdf).

## Marcar un libro como completado

Un libro se marca como completado **después** de hacer el trámite, no al descargarlo. GoBuilder solo te deja hacerlo si el libro ya está preparado y has confirmado que revisaste su documentación. Cuando un libro está completado, queda bloqueado y sus datos ya no se pueden modificar.

## Plazos y otras obligaciones

Por norma general, tienes **cuatro meses desde el cierre** para legalizar los libros: con cierre a 31 de diciembre, el límite es el 30 de abril del año siguiente. Si tu ejercicio cierra en otra fecha, prepara los libros con tu asesoría. No tener actividad no te exime de llevar la contabilidad. El depósito de las cuentas anuales es otro trámite distinto, que se prepara con D2. Tu gestoría te puede confirmar si tienes más obligaciones, por ejemplo, llevar el libro registro de socios, el de acciones nominativas o el de contratos con el socio único.
