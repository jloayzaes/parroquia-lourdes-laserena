# Certificados (certificados.html)

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

## Certificados

**Se rehízo el 5 de diciembre de 2026 con el punto 13 del documento de
cambios.** De arriba abajo:

1. **Cómo funciona** (`.como-funciona`): tres pasos antes del formulario.
   Los números van en texto, en la serif y **sin círculo**: los bloques del
   formulario ya llevan el suyo en círculo, y dos series 1-2-3 en círculo
   una encima de otra se leían como la misma.
2. **El formulario en tres bloques**, cada uno un `fieldset` cuya `legend`
   es el encabezado visible —«1 · El certificado», «2 · Quién recibió el
   sacramento», «3 · Cómo te contactamos»—. Una `legend` no se deja
   maquetar; con `float: left; width: 100%` y el `clear` de lo que sigue,
   sí.
3. **La columna de Secretaría**, pegada arriba sobre 960px, con «¿Prefieres
   hacerlo en persona?» al pie (`.aparte__persona`).

**El orden es qué · de quién · quién pide**, que es como lo cuenta una
persona en el mesón. Los cuatro tipos, «¿Dónde se celebró?» y «Fecha del
sacramento» son botones a la vista (`.opciones` / `.opcion`): el `input` de
cada uno sigue ahí y es el que manda, tapado dentro de su etiqueta y
pintado con `:has(:checked)`.

**«En otra parroquia» esconde el resto del formulario**, porque ese
certificado no se pide aquí, y lo **deshabilita**: un campo deshabilitado
no viaja en el correo ni lo pide la validación. Lo mismo la fecha: o se ve
el campo de fecha exacta o el de año, nunca los dos.

**Sin JavaScript se ve todo**, la nota de otra parroquia incluida —por eso
está escrita en condicional— y los dos campos de fecha. **Y por eso esos
dos no llevan `required` en el HTML**: el navegador obligaría a llenar
ambos. Lo demás que es obligatorio sí lo lleva, y sin JavaScript lo valida
el navegador.

### Los errores, junto a su campo

`iniciarCertificados()` pone `novalidate` y valida él. Cada error se
escribe **debajo de su campo** (`.campo__error`, `--error` sobre
`--error-fondo`, 5,21, con filete para no depender del color), **dice cómo
corregirlo** y va enlazado con `aria-describedby`; el campo lleva
`aria-invalid`. En un grupo de botones el error se le anuncia a cada
opción. **El foco va al primero de arriba.** Después del primer intento,
cada campo se vuelve a revisar al escribir, y el error se va en cuanto
deja de serlo.

Lo que revisa y que el navegador no sabía: **el dígito verificador del
RUT** (el de quien recibió el sacramento es opcional, pero si se escribe
se revisa), que el correo tenga arroba y dominio —«Revisa el correo: falta
el dominio (por ejemplo, @gmail.com)», como pide el documento—, que el
teléfono tenga al menos 8 dígitos, que ninguna fecha sea posterior a hoy y
que el año tenga cuatro cifras entre 1900 y el actual.

### El envío

**Cada solicitud lleva un número**, `C-AAAAMMDD-HHMMSS` con la hora de La
Serena. Va en el asunto del correo («Certificado de Bautismo · C-…»), en
un campo propio y en la confirmación. **Se conserva entre reintentos**: si
el primer envío falla, el segundo lleva el mismo. El formato lo arma el
sitio hasta que Secretaría diga cuál usa: está en `PENDIENTES.md`.

`_replyto` lleva el correo de quien pide, para que Secretaría conteste con
«Responder».

**La confirmación ocupa el sitio del formulario y la columna se queda**:
filete verde, «Recibimos tu solicitud», el tipo, el número, el correo al
que se responderá y qué hacer si no llega respuesta. «Hacer otra
solicitud» limpia todo y vuelve al principio.

**Si el envío falla, los datos se quedan** y el aviso dice «No pudimos
enviar tu solicitud. Tus datos siguen aquí: intenta de nuevo o escribe
a…», con el correo enlazado. El aviso recibe el foco.

### La copia al solicitante está apagada, y conviene saber por qué

El documento pide avisar de que se envió una copia al correo. **FormSubmit
no la manda en este formulario**: su `_autoresponse` no funciona con
envíos por AJAX ni con el captcha apagado, y este usa las dos cosas. Queda
`_cc`, que manda a esa dirección el mismo correo que recibe Secretaría,
pero no se ha podido probar sin un envío real.

Por eso hay un interruptor, `COPIA_AL_SOLICITANTE`, al principio de
`sitio.js`, **en `false`**. Con `true` el envío agrega `_cc` y la
confirmación dice «Te enviamos una copia». **Se enciende solo después de
comprobar con un envío autorizado que la copia llega**: la confirmación no
puede afirmar algo que no pasó, por la misma razón por la que se lee el
`success` de FormSubmit.

Medido a 1440: formulario de 1.632px al lado de 458 de columna, página de
2.819. A 360, 4.850. Sin desbordes a 360, y todo lo que se pulsa mide 44 o
más. **Los enlaces de `.datos-icono` medían 22 en el teléfono** —en esta
página y en todas las que usan esa lista— y ahora llegan a 44,4 con 9px de
relleno vertical, sin pisar al de la fila siguiente.

## Formulario de certificados

`certificados.html` envía a FormSubmit, en la constante
`ENDPOINT_CERTIFICADOS` al inicio de `sitio/assets/js/sitio.js`. Si se deja
vacía, el formulario no envía nada y lo avisa en pantalla — es deliberado,
para no perder solicitudes en silencio. Las instrucciones están en `LEEME.md`.

**No basta con que la respuesta sea 200.** FormSubmit contesta con éxito HTTP
aunque la casilla no esté activada todavía, y en ese caso devuelve
`success:"false"` con el motivo en el cuerpo. Por eso el manejador **lee el
JSON** y trata ese caso como error: sin eso la página diría «Solicitud
enviada» sin que hubiera llegado nada, que es el peor fallo posible en un
formulario. Los tres caminos —enviado, casilla sin activar y sin red— se
probaron con `fetch` simulado, sin mandar correo a la parroquia.

El formulario lleva tres campos de FormSubmit: `_captcha` en `false` —el
envío es por AJAX y su pantalla de captcha rompería la respuesta—, `_template`
en `table` para que el correo llegue legible, y **`_honey`, una trampa para
robots**: una casilla escondida que una persona no ve ni puede tabular, y que
si llega llena hace que FormSubmit descarte el envío. **No quitarla**: es la
única defensa antispam del formulario.
