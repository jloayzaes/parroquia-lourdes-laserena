# Horarios (horarios.html)

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

## Horarios

**Se rehízo el 5 de diciembre de 2026 con el punto 5 del documento de
cambios.** De arriba abajo:

1. **Cambios de horario en {mes}** (`.cambios`). **Se abre en una
   ventana desde el 5 de diciembre de 2026**, a pedido de la parroquia:
   en la página queda un botón dorado (`.cambios-boton`) con el título,
   «Hay N cambios al horario habitual de Misa», la etiqueta «Hoy» si toca
   y «Ver cambios →», y la caja entera se **mueve** a la ventana grande
   (`crearVentana()`, la misma pieza del detalle de los avisos) y vuelve
   al cerrar. **Si no hay cambios, no hay botón**: la caja se queda en la
   página con su única línea. Sin JavaScript, o si el calendario no se
   puede leer, la caja se ve como siempre. `#cambios` y
   `#cambio-<id>` —la barra, el atajo de Avisos— abren la ventana y, el
   segundo, señalan la fila. **Destacada en dorado**
   desde la versión 12 del documento de cambios (punto 5.1, 5 de
   diciembre de 2026): filete de 2px en `--oro`, sombra `--sombra-oro`, y
   una cabecera en `--oro-fondo` con línea `--oro-linea` que lleva la
   estrella de ocho puntas —el mismo `clip-path` de la barra y de la
   píldora—, el título, «Validado por Secretaría…» a la derecha y la
   leyenda. Las filas van sobre blanco. **La estrella va fuera del `<h2>`**:
   `iniciarCambios()` le reescribe el `textContent` al título y la
   borraría. En el teléfono el título lleva `flex: 1 1 0` para quedarse
   al lado de la estrella cuando parte en dos líneas. Contraste en la
   cabecera: título 16,8, leyenda 7,3, «Validado» 5,3. La caja se
   llena sola desde el registro: entra todo lo que tiene `data-estado` y
   sigue en pie, del mes en curso, más lo de los próximos 14 días. Si eso
   cruza de mes, el título dice «en diciembre y enero». Las entradas
   repetidas van en una sola fila, «Sáb 12 y 19 dic». La Nochebuena
   despliega sus siete templos en rejilla. Sin cambios, dice «Este mes no
   hay cambios: rige el horario habitual». **Sin JavaScript enseña un
   enlace al calendario**, porque el dato vive allí.
2. **Horario habitual por día** (`.por-dia`), con siete botones
   `aria-pressed`. Abre en el día de hoy en La Serena. En el teléfono los
   botones van en cuatro columnas con el nombre corto, porque siete en fila
   a 360px no llegan a los 44px.
3. **Confesiones, Adoración y Secretaría**: las tres cajas de siempre, en
   sus tres tonos. Reconciliación suma «Más sobre este sacramento» y
   Secretaría el correo.
4. **Horario de cada templo**: la rejilla de cajas de siempre, ahora con
   título visible.

**El orden lo fijó la parroquia el 5 de diciembre de 2026**: el botón de
los cambios, el horario por día justo debajo —es lo que se viene a
buscar—, después las tres cajas y al final la rejilla por templo. Sin
JavaScript el horario por día no aparece y las tres cajas quedan
debajo de la caja de cambios, que es lo que había antes.

**El selector de días no tiene datos propios, y eso es lo importante.** Lee
las Misas de la rejilla por templo (`data-dias` en cada
`.caja-horario__misa`) y lo demás de las tres cajas (`data-otro`, y
`data-dias` en cada `.acceso__horario`). Un horario se escribe una sola vez
en la página: **si cambia, se cambia el texto y el `data-dias` de la
rejilla**, y el selector lo recoge solo. `data-cerrada` en la caja de
Secretaría es lo que hace que diga «Cerrada» los días sin atención. La
sección nace con `hidden`: sin JavaScript no aparece, y la rejilla de abajo
dice lo mismo.

**Si el día elegido tiene un cambio esta semana, se anuncia encima de las
tarjetas**: «Este martes 8: Solemnidad de la Inmaculada Concepción · 11:00
hrs. · Templo parroquial». Es la mejora opcional del documento, y la
semana se cuenta de hoy a seis días más.

**«Validado por Secretaría · actualizado el…» solo aparece si hay fecha.**
Sale del `data-validado` más reciente de los cambios que se ven, y hoy no
lo lleva ninguno. Escribir «validado» sin que Secretaría lo haya hecho
sería afirmar algo falso, así que la línea espera.

**Las cajas «Otros horarios» se quedan en sus tres tonos**, aunque el
documento dice «tarjeta blanca». Esa frase describe las cajas de la portada
vieja, y los tonos de Horarios los pidió la parroquia el 29 de noviembre.

**La sección «Horarios por templo» es una rejilla de cajas**
(`.rejilla-horarios`), y cada caja **es un enlace entero** a su comunidad en
Capillas. Ha tenido tres formas en un día, y las medidas explican por qué:

| Forma | Bloque | Página |
|---|---|---|
| Siete fichas con fotografía | 2.588px (1.871 de foto) | 4,2 pantallas |
| Listado a todo el ancho | 1.521px | 3,2 pantallas |
| **Rejilla de cajas** | **564px** | **2,2 pantallas** |

**El cambio de fondo no es de tamaño sino de reparto: la caja no cuenta la
comunidad, la anuncia.** Nombre, hora y dónde queda; la foto, la historia y
el mapa están en Capillas, a un clic, y por eso la caja entera se pincha.

**La caja se pincha sin anidar enlaces**, con el `::after` del nombre
cubriéndola, igual que las tarjetas de aviso. Si alguna vez se agrega otro
enlace dentro de una caja, hay que levantarlo con `position: relative` o
quedará debajo de esa capa.

**La parroquia es la excepción y ocupa la fila entera** (`grid-column: 1 /
-1`). **Desde el 3 de diciembre de 2026 enlaza como las demás**, a
`capillas.html#cap-parroquia`: hasta entonces era la única que no lo hacía,
y el motivo era que no tenía ficha adonde llevar. Ya la tiene. El `::after`
del nombre cubre la caja entera, columna de celebraciones especiales
incluida, y el gesto de levantarse se enciende solo, porque lo gobierna
`.caja-horario:has(.caja-horario__enlace)`. Lleva dentro sus celebraciones
especiales, en una segunda columna a partir de 1024px; apiladas dejaban dos
tercios de una caja de 1368px en blanco, y la caja bajó de 398 a 211px.

Se probó darle `span 2` en vez de la fila entera y **no sirve**: las celdas
de una misma fila igualan altura, así que la caja que le quedaba al lado se
estiraba a 398px para 148 de contenido.

**La hora va en 24px** (`.caja-horario__hora`), el mismo tratamiento que en
Capillas: es el dato que se viene a buscar. Encogerlo deshace la mejora.

**«Otros horarios» son tres cajas con tres tonos**: Reconciliación en crema
(`#F4EADA`), Adoración en oro (`#F7EBCE`) y Secretaría en el celeste de
siempre. Lo pidió la parroquia el 29 de noviembre de 2026 y **rompe la regla
de que el color no crea jerarquía**, que hasta entonces mandaba en el sitio.

Se acotó el daño de tres maneras, y conviene mantenerlas:

- **Los tonos son fondos, nunca textos.** El texto sigue siendo el azul y los
  grises de siempre.
- **`--acento` no se toca.** El ítem activo del menú sigue siendo lo único de
  ese color, que es de lo que vivía.
- **El gris de la aclaración sube dentro de estas cajas.** `--texto-3` da
  4,30 sobre el crema y 4,33 sobre el oro, por debajo del mínimo; dentro de
  `.caja-otro` pasa a `--texto`, que da 6,54 y 6,58.

El ostensorio dorado es **un archivo aparte**,
`icono-adoracion-oro.png`, recoloreado del celeste original píxel a píxel: se
cambió solo el color del círculo y ni el dibujo blanco ni el alfa se tocaron,
así que no perdió un solo borde. El original sigue ahí por si se vuelve atrás.

Las tres llevan el mismo relieve que las cajas de horario —esquina redonda y
sombra— y **no se levantan al pasar por encima**, porque no se pinchan.

**Y usan por dentro el patrón de las tarjetas de acceso de la portada**: el
ícono junto al título en vez de ocupando un renglón propio, y el día en línea
compartida con la hora en vez de cada uno en su fila. Es exactamente la misma
corrección que allá bajó la tarjeta de 338 a 220px, y aquí bajó las cajas de
**377 a 257px sin quitar un solo dato**. Por eso `.acceso p.acceso__hora` y
`.acceso p.acceso__lugar` llevan ahora también `.caja-otro`: es un patrón
compartido, no dos parecidos.

**Las clases `.templo*` y `.horario*` se retiraron enteras**, HTML y CSS. Si
alguna vez vuelve una de esas formas, hay que recuperarla del historial, no
reinventarla a medias.
