# La portada (index.html)

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

## La portada

**Se rehízo el 5 de diciembre de 2026, con el documento de cambios** (fase
2, puntos 2, 3, 4, 7, 9, 10 y 11). El orden es:

1. **Hero** (`.hero`): fotografía con un velo de papel en diagonal y el
   horario de siempre, con la línea «Templo parroquial · Av. Balmaceda 1596».
2. **Tres cajas** (`.cajas-inicio`) que montan sobre el canto del hero:
   Confesiones, Secretaría y el Evangelio del día.
3. **Avisos** (`.avisos-inicio`): en el escritorio, un protagonista a la
   izquierda y el listado a la derecha; más angosto, el destacado a lo
   ancho y los breves debajo. Ver «Los avisos de la portada».
4. **Este mes en la parroquia** (`#este-mes`): ver «Calendario del mes».
5. **Aquí hay un lugar para ti** (`.comunidad-inicio`): una celebración
   dentro del templo (`comunidad-inicio.jpg`) y las **cinco categorías de Pastorales** como píldoras, cada
   una a su ancla de `pastorales.html`.
6. **La Patrona** (`.banda-patrona`), con el distintivo de la fiesta del 11
   de febrero. El botón «Programa de la fiesta» está comentado en el HTML
   hasta que el programa exista.
7. **Dónde celebramos** y **el 1 %**, lado a lado (`.cierre-inicio`). Las
   seis comunidades llevan a su ficha de `capillas.html` desde el 5 de
   diciembre de 2026 (punto 21; antes iban a Google Maps, que sigue a un
   clic en «Cómo llegar»), y «Ver las siete comunidades» a la página. La caja del 1 % lleva el sello
   recortado de la pieza oficial (`uno-sello.webp`) sobre una franja en sus
   colores, y lleva al formulario de inscripción y a
   `uno-por-ciento.html#transferencia`.
8. **En video** (`.videos-inicio`): videos de Instagram que se ven en la
   misma página. Ver «Los videos de la portada».
9. **Secretaría** (`#contacto`): horario, teléfono, correo y cómo llegar.
   La caja «Secretaría» de arriba salta aquí.

**Salieron de la portada** la franja del Evangelio, la franja del 1 % con su
banner, los seis accesos «Horarios y contacto» y la rejilla vieja de avisos.
Con los accesos se fue la Adoración de la portada; sigue en Horarios.

### Los videos de la portada

**Desde el 27 de diciembre de 2026**, antes de la Secretaría, la franja
«En video · Lo que vivimos juntos» muestra cuatro videos: tres reels de
Instagram y la Misa de Nochebuena desde Google Drive. El texto va a la
izquierda y las cuatro tarjetas verticales a la derecha (apilado bajo 961px;
en el teléfono las tarjetas corren de lado con el dedo). La sección mide unos
410px de alto a 1280, 370 a 1024 y 460 a 1440.

**Cómo funciona.** Cada tarjeta es un enlace al reel (`data-reel` lleva su
código). Con JavaScript, `iniciarVideos()` abre el reproductor de Instagram
en un visor como el de las fotos (`.visor--reproductor`) y el video se ve
sin salir de la página; sin JavaScript, el enlace abre el reel en
Instagram. **El iframe se crea al abrir y se borra al cerrar**: mientras
nadie toca un video, la portada no baja nada de Instagram, solo las
portadas, y al cerrar el video deja de sonar. Instagram avisa por
`postMessage` el alto de su reproductor (`MEASURE`) y el código se lo pone
al iframe. Se descartó el código oficial de Instagram (`embed.js`): más de
1 MB por video aunque nadie lo mire, y con rastreo.

**Hacen falta dos toques**: uno en la tarjeta, que abre el reproductor, y
otro en el reproductor de Instagram, que no permite reproducir solo.

**Algunos reels no se pueden ver fuera de Instagram**: el reproductor solo
ofrece «Ver en Instagram». Le pasa a la Misa de Nochebuena (`DhX9L8CsKK2`),
que por eso va desde Drive. **Hay que probar cada video nuevo** abriéndolo en
`localhost:8123` antes de subirlo.

**Videos de Google Drive.** Para esos casos, la tarjeta acepta
`data-drive="ID"` en vez de `data-reel`, con `href` al archivo de Drive: el
visor abre el reproductor de Drive (`/file/d/ID/preview`) en una caja 9:16.
El archivo tiene que estar compartido con «Cualquier persona con el
enlace», o el visitante verá una página de permiso. La de Nochebuena
(`1LcDAmal6yPmRxrEUjX9LrtPJGj74295d`) se agregó el 27 de diciembre de 2026 y
lleva la portada del reel. El navegador integrado de Claude no la
reproduce (se queda «Cargando»); en Chrome sí: para probar un video de
Drive, usar Chrome.

**Las portadas** (`video-*.jpg`, 360×640) son las que da Instagram en la
etiqueta `og:image` de cada reel: se piden con
`curl -A "facebookexternalhit/1.1" https://www.instagram.com/reel/CÓDIGO/`.
Traen estampado un triángulo blanco en el centro, que tapa `.video__boton`;
la portada se recorta a 3:4. Se convierten con `herramientas/fotos-web.py`.
El `alt` va vacío: el nombre del enlace es «Ver el video: título».

### El aviso emergente

**Desde el 9 de diciembre de 2026 la portada tiene un aviso emergente**
(`.emergente`, al final de `index.html`): hoy la Caja Navideña, con el
diseño que entregó la parroquia como componente de React
(`CajaNavidenaModal.tsx`). **Se tradujo a HTML plano**, porque este sitio
no tiene build: ni Next.js, ni npm, ni `@phosphor-icons/react` —los cuatro
íconos nuevos (`gift`, `bank`, `sparkle`, `copy`) entraron al sprite con
`iconos.py`—. **Los colores sueltos del componente se pasaron a tokens**:
el cielo `#021324` es `--azul`, el oro claro `#F3D58E` es `--oro` (8,0
sobre `--azul`), los celestes sobre la noche son `--celeste-sobre-azul` y
el gris `#5C6F8A` es `--texto-3`. Las esquinas llevan `--radio`.

**Desde la tarde del mismo 9 de diciembre no se abre solo: lo anuncia
una caja flotante** (`.anuncio`, justo antes del emergente en
`index.html`), a pedido de la parroquia, que lo prefería menos invasivo.
La caja aparece a los 1,2 segundos abajo a la izquierda, **no oscurece
ni bloquea la página** y no se lleva el foco: no es un diálogo, es un
`<aside>`. **Es chica y la misma en todo ancho**, como pidió la
parroquia: la ilustración a la izquierda y, al lado, el título, el plazo
y «Cómo participar», en **126px de alto** (360 de ancho en el escritorio).
Se probó primero una versión de 340×301 con antetítulo y lema, y la
parroquia la quiso del tamaño de la del teléfono. «Cómo participar»
**abre el emergente** y retira la caja. La equis la cierra, y Escape
también si el foco está dentro.

**En el teléfono la caja ocupa el lugar de la píldora de Navidad**: a lo
ancho, abajo. Las dos a la vez tapaban
casi un 17 % de la pantalla, y la regla de la píldora es cambiar una
flotante por otra, no sumarlas. Mientras la caja está abierta el `<body>`
lleva `anuncio-abierto` y la píldora queda en `visibility: hidden`; al
cerrarla, vuelve. En el escritorio caben las dos, una a cada lado.
**Si se borra la caja, el emergente vuelve a abrirse solo**: es lo que
hace `iniciarEmergente()` cuando no encuentra `.anuncio`.

Lo que hace el emergente al abrirse: va al centro y con el fondo
oscurecido; en el teléfono sube desde abajo, ocupa la pantalla y se
desplaza por dentro mientras la página queda quieta (`fondoQuieto()`).
**La caja sale una vez por visita** (`sessionStorage`); **«No volver a
mostrar» apaga la caja y el emergente en ese navegador** (`localStorage`). Se cierra con la equis,
«Cerrar», Escape o pinchando fuera, y el foco vuelve a donde estaba si
sigue a la vista; la caja ya se fue, así que desde ella no vuelve. Los
dos se retiran solos el día después de `data-hasta`. Dentro van dos pestañas
(`role="tab"`, con flechas): armar la caja, con los 13 productos y dónde
entregarla, o transferir, con un botón de copiar por dato que avisa en una
región `aria-live`; sin portapapeles los botones no aparecen. **No se
cierra solo**: el primer aviso, del mismo día, se iba a los 5 segundos, y
con pestañas y datos para copiar eso lo haría inservible.

**Bajo unos 1000px el texto caía sobre el velo de la Virgen**, y la
ilustración ancha lleva un degradado de noche desde la izquierda
(`.emergente__portada::before`) que el componente no tenía.

**Los productos y la cuenta están también en `avisos.html`**: si cambia
un dato, se cambia en los dos. Nace con `hidden`, así que sin JavaScript no
aparece, y no falta nada. `iniciarEmergente()` la cuelga de `<body>`, fuera
de `.pagina`, porque `fondoQuieto()` deja `.pagina` en `inert`. **Abre en
un solo paso, sin `requestAnimationFrame`**: en una pestaña de fondo ese
cuadro no llega, y la página quedaba en `inert` detrás de un velo
transparente. **Para otro aviso emergente** se cambia el contenido,
`data-hasta` y `data-clave`; si la clave no cambia, quien marcó «No volver
a mostrar» no lo verá.

### Los avisos se ordenan y se retiran solos

Cada `<article class="aviso-inicio">` dice de dónde saca sus fechas:

- **`data-registro`** lleva los `id` de sus entradas del calendario,
  separados por espacio. El aviso sigue en pie mientras alguna siga en pie
  (`sigueEnPie()`, la misma regla de la barra) y toma de ellas su estado.
- **`data-hasta="AAAA-MM-DD"`**, para una campaña que no está en el
  calendario: se va al día siguiente.

`iniciarAvisosInicio()` quita los pasados y ordena por fecha. Si dos
coinciden, va primero el que tiene estado y después el de hora más
temprana. **El primero pasa a ser el destacado.** Si no queda ninguno, la
sección se esconde entera. Un aviso que es hoy lleva la etiqueta «Hoy» en
oro, más la del estado si tiene.

**Sin JavaScript se ve el orden escrito en el HTML**, con el primero
destacado: por eso se escribe en el orden en que deberían verse hoy.
`registro.py` avisa si un `data-registro` nombra un `id` que no está en el
calendario. Pasa en dos casos: una errata, o un mes que ya se fue.

«Ver todos los avisos (N)» **se cambia a mano**: N son los avisos de
`avisos.html`.

**Las miniaturas se recortan a 2:1** (`object-fit: cover`). Ver el apartado
de Avisos: es un cambio de regla, y las piezas nuevas se piden en
1600×800.

### Los avisos de la portada

**El 10 de diciembre de 2026 volvió el protagonista a la izquierda**, a
pedido de la parroquia, con la condición de que la sección no creciera.
Desde 961px: el protagonista en un tercio del ancho (dos quintos entre
961 y 1180), con la pieza 2:1 arriba y debajo la etiqueta, la fecha, el
título en 22px, el dato y los dos botones; **sin la frase larga**. A la
derecha, el listado con los demás avisos.

**El listado reparte el alto del protagonista en filas iguales**
(`grid-auto-rows: 1fr`), así que nunca deja media columna vacía, que era
el defecto de la primera versión. El protagonista abarca tantas filas
como avisos hay en el listado, contando los hijos de la rejilla con
`:has()`. **Con menos avisos las filas son más altas y la miniatura crece
con ellas**: 168px con tres, 240 con dos y 320 con uno (112, 168 y 240
entre 961 y 1180). **Con un solo aviso vigente** no hay listado, y el
destacado va a lo ancho y horizontal, como bajo 961px.

| A 1280 | Alto de la sección |
|---|---|
| Primera versión, protagonista en 3/5 (hasta el 9 dic.) | 817px |
| Destacado a lo ancho (9 dic.) | 582px |
| **Protagonista en 1/3, con dos avisos en el listado** | **574px** |
| Con tres (a 1440) | 628px |
| Con uno | 543px |
| Sin listado | 446px |

A 1024, con tres en el listado, 606px. **«Ver todos los avisos (N)» se
queda arriba a la derecha**: se probó como una caja al final del listado
y la parroquia prefirió el enlace de siempre, que no ocupa alto.

Bajo 961px no cambió nada: lo que sigue describe ese diseño, que nació
el 9 de diciembre de 2026 y entonces era también el del escritorio.

#### El destacado a lo ancho (bajo 961px, y con un solo aviso)


**Se rehízo el 9 de diciembre de 2026**, a pedido de la parroquia: la
sección era demasiado grande. El destacado bajaba por la columna
izquierda con la pieza a 810px de ancho y los breves quedaban a la derecha
con media columna vacía. Ahora **el destacado va a lo ancho y en
horizontal** —la pieza a la izquierda, al 44 % del ancho y hasta 560px, y
el texto a la derecha— y **los breves van en una fila debajo**. Solo en la
portada: `avisos.html` no cambió.

| Ancho | Antes | Ahora |
|---|---|---|
| 1280 (3 avisos) | 817px | 582px |
| 1440 (4 avisos) | — | 590px |
| 1024 (4 avisos) | — | 564px |
| 820 (3 avisos) | — | 469px |
| 375 | 994px | 819px |

**La pieza del destacado ocupa el alto de la tarjeta** con `cover`, así
que su proporción la decide el texto de al lado. Para que quede cerca de
2:1 se va quitando texto al angostar: a 1440 y 1280 lleva la frase (a dos
líneas) y los botones; **bajo 1180px, sin la frase**; **bajo 960px, sin los
botones**, porque la tarjeta entera ya es el enlace y «Compartir» sigue en
Avisos. Medido: 2,00 a 1440, 1,81 a 1280, 1,82 a 1024 y 2,00 a 820. **Si
se agrega texto al destacado, hay que volver a medir esa proporción**: con
los botones a 820 caía a 1,44 y se comía los bordes de la pieza.

**Las columnas de la fila se ajustan solas a cuántos breves quedan**, con
`:has()`: tres, dos o uno. Funciona porque `iniciarAvisosInicio()`
**retira** los vencidos del HTML en vez de esconderlos. Bajo 960px van de
a dos, y en el teléfono en una columna, con el destacado apilado (la pieza
arriba en 2:1), la miniatura en 96px y **solo tres avisos**: el cuarto
queda a un toque en «Ver todos los avisos».

### El hero y la Patrona, apilados bajo 961px

El velo ya no es parejo: es un **degradado a 105°** que pasa de papel casi
opaco a transparente hacia el 62 % del ancho. El texto se ata a ese ancho
con `max-width: min(…, 42%)`, porque si pasa del 46 % cae sobre la
fotografía sin velo. Medido con un script que compone el degradado sobre la
foto con la geometría del navegador:

- Hero: 12,4–13,2 a 1440 y 7,6–8,2 a 1024.
- Patrona: el párrafo a 1024 es lo más justo, con 4,57.

**Por debajo de 961px no hay manera de que pase**: la columna del 42 % es
tan estrecha que el texto parte en cinco líneas, y al ensancharla el
párrafo de la Patrona cae a 2,7. Así que **se apilan**. La foto va arriba,
en un `::before` de `clamp(240px, 40vw, 380px)` con un fundido vertical
al papel, y el texto va debajo, sobre el papel liso. A 760 o menos el
`::before` cambia a las fotos `-movil.jpg`.

`.hero__lugar` va en `--azul` y no en `--texto`: a 1024 el gris daba 3,55
sobre el velo.

### Las tres cajas en el teléfono

Bajo 761px son **tres columnas compactas**, no tres filas: solo el ícono y
el título en 14px, sin apoyo ni flecha. Miden 108px de alto y entre 89 y
113 de ancho, y la primera pantalla sigue enseñando el horario de Misa.

## La portada con fotografía

**`.portada-foto` es la portada de sección con foto y velo diagonal**, la
misma receta del hero de Inicio y de la Patrona: papel casi opaco a la
izquierda que se abre hacia la derecha a 105°. La usan el 1 % con la asamblea
(`--asamblea`), Pastorales con la celebración de Inicio (`--comunidad`) y
la Patrona con la gruta (`--gruta`). Cada foto es un modificador porque la
`url()` va escrita en el CSS, y lleva **tres reglas**: la de escritorio, la
del `::before` apilado bajo 961px y la de `-movil` bajo 761. Con `--alta`
sube de 300 a 380px. Si cambia la foto, cambian también los dos
`<link rel="preload">` de la página.

**`--comunidad` es 4:3 en una banda de 300px**, así que se recorta mucho:
`center 48%` deja las caras del grupo de delantales rojos, y el sacerdote
y el acólito quedan bajo el velo de la izquierda; en el teléfono, apilada,
se ven enteros. Medido con el degradado de verdad: 7,4–16,4 a 1440 y
7,3–16,5 a 1024.

**El texto va atado al 38 %, no al 42 % del hero**: la asamblea es una
foto más cargada y a 1024 la bajada de Pastorales caía a 4,72. En el 38 %
da 7,55. Medido con el degradado de verdad sobre las cajas de las líneas
de texto: 6,7–14 en las dos páginas, a 1024 y a 1440.

Bajo 961px se apila como el hero: la foto arriba en un `::before` con el
fundido vertical, y en el teléfono la versión `-movil.jpg`.

## Evangelio del día

**Desde el 5 de diciembre de 2026 es la tercera caja bajo el hero**
(`.caja-inicio--palabra`), junto a Confesiones y Secretaría, en el azul de
marca con el ícono y la flecha en oro. Antes era una franja propia
(`.franja-palabra`), que se retiró con el CSS. Lleva a **Vatican News**
(`vaticannews.va/es/evangelio-de-hoy.html`), cuya página se titula
literalmente «Evangelio y lecturas del día».

**Es un enlace, no una copia, y eso no es pereza.** Los textos litúrgicos
tienen dueño: la traducción pertenece a una conferencia episcopal, y copiarla
al sitio sería republicarla sin licencia. Es la misma regla por la que no se
publicó la fotografía de Getty. **No reemplazar el enlace por el texto
pegado** sin que la parroquia consiga permiso.

**Si se prefiere la traducción que se usa en Chile**, la Conferencia
Episcopal publica el suyo en `iglesia.cl/santo_evangelio.php`, y basta con
cambiar el `href`. Se eligió Vatican News porque la parroquia lo propuso y
porque su página trae el Evangelio **y** las lecturas, que es lo que se pidió.

**La fecha la escribe `iniciarFechaHoy()` con la hora de La Serena**
(`ahoraChile()`, así que también obedece a `?ahora=`): «Sábado 5 de
diciembre». No hay nada que mantener. Sin JavaScript la caja dice «Lecturas
de hoy», que es verdad igual.

**Y en el pie de las trece páginas**, al final de «En el sitio», para que se
alcance desde cualquier parte y no solo desde la portada. Es el único enlace
del pie que sale del sitio, por eso abre en pestaña nueva.

**No se puso como botón flotante, y conviene saber por qué**: ese sitio ya lo
ocupa el atajo al calendario (`.flotante`). Dos píldoras a la vez tapan
**145px** del alto de un teléfono —67 cada una más el hueco, el 17 % de una
pantalla de 844—, y la regla del atajo nació justamente de pelear ese alto,
que ya se bajó de 111 a 67. Si algún día se quiere flotando, hay que
**cambiar una por otra**, no sumarlas.

**Tampoco entró en la barra superior.** En escritorio sobran 820px y cabría,
pero en el teléfono la barra ya mide 71px en dos líneas —el teléfono se
esconde ahí justamente por eso— y un tercer dato la dejaría en tres, sobre
una cabecera que costó bajar de 280 a 226px.

**Va bajo el hero porque es lo único del sitio que cambia todos los días**:
quien entra por la mañana a mirar el horario de Misa se la encuentra sin
buscarla.
