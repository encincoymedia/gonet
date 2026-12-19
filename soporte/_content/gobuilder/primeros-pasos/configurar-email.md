---
title: "Cómo configurar tu email en GoBuilder"
section: primeros-pasos
order: 4
slug: configurar-email
status: adaptado
fetched_at: 2026-12-19
seo_title: "Configurar tu email SMTP (y Gmail) en GoBuilder ERP"
description: "Vincula tu correo personal o corporativo a GoBuilder por SMTP para enviar facturas y documentos desde tu propia dirección, también con Gmail."
---

### Cómo configurar tu email personal o corporativo

**Si vinculas tu correo personal a GoBuilder, podrás enviar facturas y otros documentos desde tu propia dirección.**

Si no configuras ningún correo, los emails saldrán desde la cuenta interna de GoBuilder.

La cuenta de correo se configura en el apartado de integración:

#### Acceso

1. **Haz clic en el icono de usuario**, en la parte superior derecha de la pantalla.
2. **Haz clic en Integración.**
3. **Haz clic en el recuadro Email SMTP.**

Se abrirá entonces la pantalla de configuración de correo:

1. **Email:** la cuenta de correo que quieres vincular; por ejemplo, info@tuempresa.com.
2. **Contraseña:** la contraseña de esa cuenta.
3. **Servidor de salida:** el servidor SMTP de salida de tu proveedor de correo.
4. **Puerto de salida:** el puerto de salida de tu servidor de correo.
5. **SSL o TLS:** si la cuenta usa SSL o TLS.
6. **Email CC:** si escribes una dirección aquí, irá en copia en todos los correos que se envíen desde la cuenta en GoBuilder.
7. **Email CCO:** si escribes una dirección aquí, irá en copia oculta en todos los correos que se envíen desde la cuenta en GoBuilder.

Cuando hayas completado Email, Contraseña, Servidor de salida y Puerto de salida, y hayas indicado si es SSL o TLS, **haz clic en Guardar**.

### Configurar Cuenta de Gmail

Si vas a enviar desde Gmail, tu cuenta de Google tiene que tener [**activada la verificación en dos pasos**](https://support.google.com/accounts/answer/185839), y tendrás que [**generar una contraseña de aplicación específica**](https://support.google.com/accounts/answer/185833) para conectar el correo con GoBuilder.

1. Activa la verificación en dos pasos.
2. Crea una contraseña de aplicación para Gmail.
3. Abre la configuración de email de GoBuilder.
4. Indica **Servidor**: smtp.gmail.com y **Puerto** 587, marca SSL y escribe tu email y la contraseña de aplicación.

![Configuración de email con Gmail: servidor de salida smtp.gmail.com, puerto 587 y SSL marcado](01.webp)

### Datos del servidor de correo

Si no conoces los parámetros de tu proveedor de correo para vincular tu email, consúltalos en su web. Por ejemplo, aquí tienes los de [Ionos](https://www.ionos.es/ayuda/correo/temas-generales/datos-necesarios-para-configurar-clientes-de-correo/) o [Gmail](https://support.google.com/a/answer/176600?hl=es).
