# Servicios y ventanas de contenido (servicios.html)

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

## Servicios

**Se rehízo el 5 de diciembre de 2026 con el punto 14 del documento de
cambios.** De arriba abajo:

1. **«¿Falleció un ser querido?»** (`.urgente`): lo urgente primero. Dos
   botones —llamar y escribir— y dos pasos sobre `--celeste-muy-claro`:
   consultar en Secretaría y designar a un representante de la familia.
   **Tarjeta blanca y sin color de alerta**, como pide el documento, por
   respeto al momento que vive la familia. No ponerle rojo ni oro.
2. **El índice** (`.indice-servicios`): cuatro tarjetas que saltan a cada
   ficha. La cuarta, **Unción de los enfermos**, sale de la página —es un
   sacramento, no un servicio— y por eso va en celeste y con flecha a
   `sacramentos.html#sac-uncion`. Son las únicas que se levantan al pasar
   por encima: son enlaces.
3. **Funerales y velatorios**, **Intenciones de Misa** y **Coronas de
   Caridad** (`.servicio`), con sus datos clave en tarjetas
   (`.datos-clave`, cuatro y tres por fila; dos bajo 1100px y una en el
   teléfono). Los `id` siguen siendo `ser-funerales`, `ser-intenciones` y
   `ser-coronas`, porque los enlazan los trece menús.
4. **«Coordinación en Secretaría»**: la misma barra `.secretaria` de la
   portada y de Sacramentos.

**El valor del velatorio dice cuándo y de qué depende, nunca cuánto**: «Según
24 o 48 horas · se consulta en Secretaría y se paga al registrar el
servicio». Es la regla de los precios.

**Coronas de Caridad no lleva borde punteado ni corchetes**, aunque el
mockup los dibuja: lo que falta no se enseña. Dice lo único cierto, que se
consulta en Secretaría, y sus dos huecos siguen en `PENDIENTES.md`. Cuando
llegue el contenido, se cambia esa frase y la del índice.

Medido a 360 con el reglamento abierto: sin desbordes y todo lo que se
pulsa en 44px o más.

## Ventanas de contenido

**Un botón abre en una ventana un trozo de la propia página** (`[data-abre]`
apunta por `id` a un `[class="ventana-fuente"]`). Es para lo que hay que
poder consultar y no hay que leer de paso. Hoy lo usa una sola cosa, el
reglamento de la sala velatoria en `servicios.html`. (El detalle de los
avisos usa la misma ventana, con su propio código: ver Avisos.)

**La red de seguridad es la del calendario, al revés.** El contenido está en
el HTML y **se ve**; solo cuando `iniciarVentanas()` ha podido montar la
ventana lo esconde y enseña el botón, que nace con `hidden`. Si el
JavaScript no corre, el reglamento se lee entero en la página y no falta
nada. **No invertirlo**: un botón que no abre nada es peor que un texto
largo.

**El contenido se MUEVE a la ventana, no se copia.** Una copia duplicaría
los `id` de dentro y dejaría dos textos que mantener. Un nodo comentario le
guarda el sitio y lo devuelve al cerrar; se comprobó abriendo y cerrando
tres veces que vuelve a su posición exacta entre hermanos.

**La ventana es la misma pieza que la de detalle del calendario** —comparte
`.detalle`, `.detalle__panel` y `.detalle__cerrar`, y por tanto el fondo, la
equis, Escape, pinchar fuera y el foco de vuelta—. Lo propio es
`.ventana__panel`, que es más ancho (760 contra 520), y que el contenido
viene del HTML en vez de escribirse en el JavaScript. **Si se toca el
aspecto de una, se toca el de las dos, y eso es lo correcto.**

**`fondoQuieto()` detiene el fondo y ahora también le quita el foco.** Las
tres ventanas del sitio paraban el scroll de detrás pero no el tabulador:
con Tab se salía del diálogo hacia enlaces que el visitante no ve. `inert`
sobre `.pagina` lo resuelve, y la ventana cuelga de `<body>`, fuera de
`.pagina`, así que marcarla entera es seguro.

### El reglamento de la sala velatoria

**Desde el 5 de diciembre de 2026 va en dos capas.** El documento de cambios
pide un desplegable con cada punto resumido en una línea, y deja el texto
completo para «una página o un PDF aparte». No se hizo PDF: el texto
completo ya estaba en la ventana, que es una página aparte sin serlo. Así
que en la ficha va un `.desplegable` con los quince puntos en una línea
(`.reglas-breves`, a dos columnas), y al pie de esa lista el botón «Leer el
reglamento completo» abre la ventana de siempre. **Los resúmenes salen del
texto de la parroquia y no agregan nada; si cambia un punto, se cambian los
dos.** Sin JavaScript se ven las dos capas, una tras otra.

Son **los quince puntos del documento que entregó la parroquia**, completos.
Antes la ficha mostraba **seis** resumidos y aun así se llevaba la mitad de
su alto: 496px de 1.071. En una ventana cabe entero y en la ficha queda un
botón de 63.

Lo que entró y antes no estaba: alimentos, estacionamiento, responsabilidad
por daños y pertenencias, la colecta en las exequias y el pago del salón.

**Del pago se publica el cuándo, no el cuánto.** El documento trae los dos
valores, de 24 y de 48 horas, y **no van al sitio**: ver la primera de las
reglas de redacción. El punto conserva el tramo —que el valor depende de si
son 24 o 48 horas— y remite a Secretaría, que es lo que de verdad le sirve a
una familia.

**Los dos contactos de coro del punto 15 sí se publican**, y la razón es que
**ya estaban publicados**: la ficha de Bautismo trae los mismos dos nombres y
números desde antes. Se habían omitido aquí por ser contactos particulares, y
al medir Sacramentos se vio que el sitio decía las dos cosas a la vez. La
parroquia decidió el 30 de noviembre de 2026 dejarlos en los dos sitios.

**Son el mismo dato en dos páginas**, así que si cambia un número hay que
tocar `servicios.html` y `sacramentos.html`.

El texto sigue al documento de cerca y **no se inventa nada**: al pasarlo a
la web solo se cambió «Templo Santo» por «el templo» y se pasó el futuro
jurídico («deberá mantenerse») al presente, que es como habla el resto del
sitio.
