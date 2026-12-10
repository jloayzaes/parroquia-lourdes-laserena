# Nuestra parroquia (historia, patrona, sacerdotes, capillas)

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

## Nuestra parroquia

**Se rehízo el 5 de diciembre de 2026 con los puntos 17 a 21 del documento
de cambios.** Son cuatro páginas —`historia.html`, `patrona.html`,
`sacerdotes.html` y `capillas.html`— y hasta ese día las tres primeras
compartían el mismo título, «Una comunidad de fe al servicio de La Serena»,
y unas pestañas en las que Comunidades no estaba.

**Una franja blanca común bajo el menú** (`.subnav`): la ruta de navegación
(«Inicio / Nuestra parroquia / …», `nav.ruta`) y las cuatro páginas
(`.subnav__lista`). La actual lleva `aria-current="page"` y el subrayado en
`--acento`, que da 4,6 sobre blanco. Las cuatro van en 700 siempre, así que
encender una no mueve la fila. **Es HTML repetido en las cuatro páginas**,
como la cabecera: un cambio va en las cuatro. Las pestañas viejas
(`.pestanas`, `.pestana`) se retiraron, HTML y CSS.

**Los textos largos de la parroquia no se perdieron: van en un comentario.**
El documento pide páginas compactas —tres párrafos en Historia, dos y una
cita en la Patrona, una línea por comunidad—, así que el relato entero que
entregó la parroquia quedó en un comentario al final del `<main>` de
Historia y de la Patrona, y la historia de cada comunidad dentro de su
ficha. Es el mismo trato que las descripciones de Pastorales. **Los
resúmenes salen de esos textos y no agregan nada.**

### Nuestra historia

Apertura en dos columnas: el relato breve con **tres cifras** (1961 · 7
templos · 29 grupos) y, al lado, **el templo ayer y hoy en un comparador**.
Debajo, **los cinco hitos en una fila** (`.hitos`, `auto-fit` con mínimo
de 170px y no los 190 del documento: con 190, a 1024 la quinta tarjeta
quedaba sola debajo), y el cierre: la frase en Petrona cursiva sobre
celeste y, al lado, adónde seguir.

**El comparador (`.comparador`) tiene red de seguridad**: sin JavaScript
son las dos fotos lado a lado con su rótulo debajo. `iniciarComparador()`
las superpone (`.comparador--vivo`), enseña el deslizador —que nace con
`hidden`— y escribe su valor en `--corte`, que recorta la de los ochenta
con `clip-path`. También se puede arrastrar sobre la foto, pero **el
control de verdad es el `<input type="range">`**: el que alcanza el
teclado y lee el lector de pantalla. Las dos fotos son 4:5. **Mide el 40 %
del ancho, entre 400 y 560px** (`clamp()` en la columna de `.apertura`),
**y 500 de alto, que no cambia**: eran 400x500 y la parroquia lo pidió
más ancho, no más alto, el 5 de diciembre de 2026. Así que a 1440 la foto
se recorta un poco por arriba y por abajo (`cover`). A 1024 sigue en
400x500, para no dejar el texto en 360, y bajo 961px vuelve al 4:5 con
400 como máximo.

**Los dos Cristos quedan a la misma altura**, a pedido de la parroquia:
la foto de los ochenta se apoya arriba y la de hoy se sube un 22,5 % del
ancho del marco (`object-position` con `cqw`, el marco es contenedor).
**El ángulo no tiene arreglo**: las fotos se tomaron desde lugares
distintos, y alinear también el Cristo de lado a lado exigiría dejar
media foto vacía o ampliar la de hoy a más del doble. Voltear la antigua
sería falsear un documento. Solo pasa cuando sobra foto por arriba y por
abajo, es decir con el marco más ancho que 4:5 (a 1440); a 1024 y en el
teléfono el marco es 4:5 justo y no hay nada que mover. **Lo que lo
arreglaría de verdad es una foto de hoy tomada desde el mismo punto que
la antigua**, de frente a la fachada y en vertical. **La foto de
los ochenta mide 465px de ancho**, así que a 547 ya se agranda: si llega
un escaneo mejor, conviene reemplazarla. **No les va
`.ampliable`**: el clic de la foto es del comparador.

**«Cuenta pública» no se enseña**: el mockup la dibuja con borde punteado
y «[Se publica cuando esté aprobada]». Es un `FALTA` y va en
`PENDIENTES.md`; cuando llegue, entra como tercer enlace del cierre.

### Nuestra Patrona

La portada es una `.portada-foto--gruta` (ver «La portada con
fotografía»), con el distintivo del 11 de febrero —`p.distintivo`, que
dejó de ser solo de la banda de la portada— y «Visitar la gruta», que baja
a la franja de visita. **«Programa de la fiesta» está comentado**, igual
que en la portada: se enciende cuando exista el programa. Medido con el
degradado de verdad: 10,1–16 a 1440 y 13,8–16 a 1024.

Debajo, el relato y la foto de la gruta en dos columnas de igual alto, con
**la cita en una tarjeta** (`.cita-tarjeta`, `figure` + `blockquote` +
`figcaption`) que ocupa el alto que le sobra a la columna. Después tres
tarjetas breves (`.breves`) y la franja de cierre (`.visita`, `#visita`):
la oración y «Visita la gruta de la parroquia». **Su horario de visita es
un `FALTA`.**

### Sacerdotes

Tres tarjetas con el cargo en una etiqueta `.estado` —«PÁRROCO» en
`--azul`, «VICARIO PARROQUIAL» en celeste— y el nombre. **Sin foto
mientras no llegue: no se dibuja un círculo vacío**, por la misma razón
por la que se quitaron los marcadores rayados. Cuando llegue va como
`img.sacerdote__foto`, circular, de 112px; el comentario de la página dice
cómo. La línea de presentación es opcional y también es un `FALTA`. La
nota del Pbro. Juan Carlos Álvarez —párroco de La Higuera— se conserva.

**Las tarjetas ya no se levantan al pasar por encima**: no se pinchan.
`.sacerdote` salió de las dos listas de reglas del gesto.

Debajo, **«¿Necesitas hablar con un sacerdote?»** (`.hablar`): Confesión
y Unción llevan a su ficha de Sacramentos, y «Otras consultas» no es un
enlace sino una caja con el teléfono y el correo, porque son dos acciones
y una tarjeta-enlace solo puede hacer una.

### Comunidades

1. **El filtro por día** (`.filtro-dias`, con las píldoras `.filtro` del
   calendario y de Avisos): Todos · Martes a viernes · Sábado · Domingo,
   con `aria-pressed`. Nace con `hidden` y lo enciende
   `iniciarComunidades()`; la segunda frase de la bajada, «Elige el día…»,
   también, porque sin filtro no tiene sentido.
2. **La parroquia** (`.sede`, `#cap-parroquia`), a todo el ancho y siempre
   visible, con sus dos casillas de horario. **La del día elegido se
   resalta** (`.sede__misa--elegida`); el sábado cae en «Martes a sábado».
3. **El rótulo** (`#comunidades-rotulo`), que cambia con el filtro y se
   anuncia con `aria-live`: «Santuario y capillas», «… con Misa el
   domingo» o «De martes a viernes, solo hay Misa en la parroquia».
4. **La rejilla** (`.rejilla-comunidades`): seis fichas de tres en fondo
   —dos bajo 1100px, una bajo 760—, con la foto en 2:1, la etiqueta de
   tipo, la hora en 24px, una línea de historia, la dirección, quién
   coordina y «Cómo llegar →» y «Horario por día».

**Cada ficha dice sus días en `data-dias`** (`semana`, `sab`, `dom`): si
cambia el horario de una comunidad, se cambia el texto y ese atributo. **Un
enlace a una ficha que el filtro escondió vuelve a «Todos»**, como en el
calendario: el enlace siempre llega. **Los `id` no cambiaron**
(`cap-parroquia`, `cap-santuario`…): los usan el aviso de Navidad, el
calendario, Horarios y, desde ese mismo día, «Dónde celebramos» de la
portada.

**Las etiquetas de tipo son `.estado`**: «Santuario» con los valores de
«misa adicional», que son el dorado que pide el documento, y «Capilla» con
los de «horario especial». **Los días van en plural**, «Sábados» y
«Domingos», aunque el mockup los escribe en singular: es la regla de
redacción de los horarios que se repiten. Y la etiqueta de quién coordina
sigue la de siempre —Coordinador, Coordinadora—, no el «Coordina:» del
mockup.

**«Ver las 7 en el mapa →» no está**: no existe un mapa con las siete, y
un enlace a ninguna parte es peor que ninguno. Es un `FALTA`; cuando haya
mapa, va a la derecha de los botones del filtro.

**Se retiraron** `.lista-comunidades`, `.comunidad*` y su gesto de
levantarse y de zoom, y el ícono `user`, que solo usaban esas fichas.

Medido a 360: sin desbordes en las cuatro páginas y todo lo que se pulsa
en 44px o más; sin JavaScript se ve todo y no queda ningún control.
