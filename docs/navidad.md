# Navidad · vestido temporal

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

## Navidad · vestido temporal

**Todo cuelga de `<body class="navidad">`**, en las trece páginas. Para quitarlo
en enero basta con borrar esa clase de las trece: el CSS del apartado 27 y el
token se quedan sin efecto, y no hay ninguna sección que desmontar. Es
deliberado: la parroquia pidió que la Navidad **estuviera en el diseño, no
como un apartado aparte**, así que viste lo que ya existe en vez de añadir un
bloque nuevo.

Qué viste:

| Elemento | Qué le hace |
|---|---|
| `.barra-superior` | pasa a `--navidad-noche` y le sale una estrella de ocho puntas, hecha con `clip-path`: ni imagen ni glifo |
| `.marca` (la cabecera) | lleva el pesebre y el rótulo de la temporada («Tiempo de Navidad»), en **las trece páginas** |

**El pesebre va en la cabecera de las TRECE páginas, no solo en la portada.**
La cabecera es la misma en todo el sitio y el pesebre es parte de ella
mientras dure el vestido navideño; la parroquia lo pidió así el 29 de
noviembre de 2026. Está en `.marca__navidad`, justo detrás del
`<a class="marca__enlace">`.

**Y también en el teléfono, desde el 30 de noviembre de 2026.** Se escondía
bajo 1180px y la parroquia pidió verlo ahí, que es desde donde mira la
mayoría. **No cabe al lado del logo**: en 375px la fila de la marca mide 343
de ancho y el logo más el nombre se llevan 339, quedan 4. Así que baja a una
línea propia dentro de la misma fila —`flex-wrap` en `.marca`, no un bloque
nuevo— separada por un filete.

El pesebre va a **56px entre 461 y 1180, y a 44 por debajo**. Se probó a 44,
56 y 72 mirando el dibujo ampliado: a 44 se lee, aunque pierde el trazo del
establo; a 56 conserva las figuras y la estrella.

**Cuesta alto y conviene tenerlo escrito: la cabecera pasa de 207 a 270px en
un teléfono de 812, del 25 % al 33 % de la pantalla.** Es casi lo que se
peleó en noviembre para bajarla de 280 a 226, así que es una excepción
deliberada y con fecha de término: se va sola en enero al quitar la clase
`navidad` del `<body>`. Si alguna vez molesta, lo que se toca es el alto del
pesebre, no el rótulo.

Al ponerlo en todas se descubrió que en `calendario.html` salía **dos veces**:
una en la cabecera y otra a media portada, y la segunda se leía como un error.
Se quitó la de la portada, y con ella `.portada-seccion--navidad` y
`.navidad__pesebre`, que se quedaron sin uso. La portada de esa página vuelve
a ocupar el ancho entero.

**El pesebre necesita que la cabecera sea de noche, no una placa.** Se probaron
las dos cosas. Sobre el blanco de siempre el dibujo se lava y deja un halo
pálido alrededor, porque es luz dorada. Con una placa oscura detrás el dibujo
se arreglaba, pero quedaba un rectángulo oscuro entre dos cosas claras, es
decir un parche. De noche la cabecera entera, el pesebre deja de ser un
añadido. El logo blanco ya existía —`marca-blanco.png`, el del pie—, así que
no hubo que dibujar nada.

**El azul de marca pasó al oscuro, `#0A1729`.** Es el de la ilustración del
pesebre. Yo recomendé no cambiarlo —a un 10 % de claridad, frente al 24 % del
anterior, deja de leerse como azul— y **la parroquia decidió cambiarlo igual
tras verlo montado**, el 29 de noviembre de 2026. El tono es casi el mismo,
213° contra 215°, así que el resto de la paleta no chocó. Contra el arena sube
de 9,7 a 15,2.

**La Navidad va en tinta azul sobre el crema, no en oro sobre noche.** Se
montó primero con secciones oscuras y pesaba: dos bloques de noche en una
portada que vive de papel cálido. La ilustración se redibujó en el azul de
marca y parece un grabado. Para eso el alfa se saca igual —por luminancia—
pero se le aplica una curva `a**1.45`, que apaga los medios tonos: sin ella el
resplandor del pesebre, que en el original es luz, se convertía en un borrón
oscuro.

**Sobre fondo de noche hay que volver a medir, y no basta con el texto
propio.** El enlace «Horarios» de dentro de una bajada conservaba el azul medio
de siempre y quedaba en **2,71**. Los enlaces dentro de lo navideño van en oro
**y subrayados**, porque el color por sí solo no puede ser lo único que
distinga un enlace.

**Las tarjetas no se quedan blancas sobre la noche.** Pierden la caja y quedan
con filete dorado: rectángulos claros flotando sobre un fondo oscuro se leen
como parches, que es lo mismo que pasaba con los accesos sobre el campo azul.

**«Tiempo de Adviento» va en la serif y en cursiva.** Es el rótulo que
acompaña al pesebre en la cabecera de la portada (`.marca__temporada`), y es
la única pieza del sitio que no usa el rótulo de 13px en versalitas
espaciadas: la ilustración es un grabado a pluma y una grotesca en mayúsculas
al lado se lee como una etiqueta administrativa pegada a un dibujo. La
cursiva de Petrona tiene el mismo gesto manuscrito que el trazo del pesebre.
Va en `--azul`, la misma tinta del dibujo, no en `--azul-medio`, para que
rótulo e ilustración se lean como una sola pieza (15,16 sobre el arena).
**Es la segunda excepción a que la cursiva sea solo de las citas**, y dura lo
que dure el vestido navideño: se va con la clase `navidad` del `<body>`.

**El rótulo cambió con la fecha:** dijo «Tiempo de Adviento» del 29 de
noviembre al 24 de diciembre, y dice «Tiempo de Navidad» desde el 27 de
diciembre de 2026 (se cambió con dos días de atraso). Se va en enero con el
resto del vestido.

**La estrella de Belén va en oro, y el resto del dibujo en azul.** La pidió
la parroquia el 3 de diciembre de 2026. No contradice lo de más arriba: lo
que se lavaba sobre el papel era el **dibujo entero** en oro, donde el trazo
fino de las figuras perdía la forma; un solo punto de oro dentro de un
dibujo azul se enciende, y le da al pesebre el centro que no tenía. Se
comprobó a los tres tamaños reales —88px en escritorio, 56 en tableta y 44
en el teléfono— y se lee en los tres.

**Está pintada en los dos archivos, no en el CSS.** Se aísla por piezas
sueltas: con un recorrido de los píxeles con alfa, la estrella es **la
segunda pieza por tamaño** —la primera es el establo con las figuras y el
suelo, y el resto son los puntos del cielo—, así que se le cambia el RGB
dejando el alfa, igual que cuando el dibujo entero pasó al azul. Son 4.001
píxeles en el archivo grande y 1.692 en el del teléfono.

El oro es `--navidad-oro` (#D9A441), el mismo de la estrella de la barra
superior y de la píldora de Navidad: las tres estrellas de la temporada son
del mismo oro. **Sobre el papel da 2,05 de contraste y da igual**: es un
dibujo, no un texto. Si alguna vez se le quiere poner texto en oro sobre el
papel, eso sí hay que medirlo.

**No hace falta renombrar el archivo al repintarlo.** Vercel sirve los
estáticos con `cache-control: public, max-age=0, must-revalidate`, así que
el navegador revalida en cada visita y el cambio se ve enseguida. Es la
razón por la que `versionar-assets.py` solo versiona el CSS y el
JavaScript.

**La ilustración del pesebre la entregó la parroquia.** Venía con su fondo liso
`#0A1729`, y se recortó a transparencia midiendo cuánto más claro es cada píxel
que ese fondo, no con un recorte por color: así el resplandor del pesebre y el
halo de la estrella se conservan en vez de quedar con un borde duro. Está en
WebP con transparencia, 880 y 560px; **la cabecera no usa ninguno de los
dos** desde el 5 de diciembre de 2026, sino `-320.webp` y `-220.webp`, que
salen del de 880 con `fotos-web.py`. El dibujo se ve a 88px de alto en el
escritorio y a 44–56 en el teléfono: los de antes pesaban 156 y 71 KB en
las trece páginas para eso, y los de ahora 29 y 17. **No usar la imagen de archivo que se
propuso primero**: era de Getty, con marca de agua, y publicarla sin licencia
expone a la parroquia a una reclamación.
