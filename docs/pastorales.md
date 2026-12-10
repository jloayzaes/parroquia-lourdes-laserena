# Pastorales (pastorales.html)

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

## Pastorales

**Se rehízo el 5 de diciembre de 2026 con el punto 15 del documento de
cambios**: cinco áreas desplegables, una abierta a la vez, con un buscador
arriba. Reemplazó a la lista completa con índice lateral que saltaba entre
categorías. De arriba abajo:

1. **Portada con la celebración de Inicio** (`.portada-foto--comunidad`),
   la misma foto de «Aquí hay un lugar para ti», desde el 5 de diciembre
   de 2026 a petición de la parroquia. Antes llevaba la asamblea, que se
   queda en el 1 %. Ver «La portada con fotografía», más abajo.
2. **El buscador** (`.buscador`), que filtra por el nombre del grupo —o del
   área: «música» trae los siete— mientras se escribe, sin tildes ni
   mayúsculas, y abre todas las áreas donde hay algo. Dice cuántos encontró
   en una región `role="status"`. Al vaciarlo vuelve el área que estaba
   abierta.
3. **Las cinco áreas** (`.area`), en una columna de 880px. La cabecera
   lleva el número de grupos en un círculo, el nombre en Petrona 22, una
   línea de descripción y el signo + o −.
4. **Una línea de cierre**: para sumarse a un grupo, Secretaría o el
   teléfono, que va enlazado.

**Sin JavaScript se ven las cinco abiertas** y la cabecera es un `<h2>`
quieto; `iniciarPastorales()` mete el botón dentro, con `aria-expanded`, y
enciende el buscador, que nace con `hidden`. Es la red de seguridad de
siempre: no queda ningún control muerto.

**Una sola abierta: Catequesis, o la del ancla con que se llega.** El ancla
puede ser un área o un grupo de dentro (`#grupo-misioneros-uno`, al que
enlaza la página del 1 %), y el JavaScript abre su área y baja hasta él.
**Las anclas cambiaron el 5 de diciembre de 2026**: `#juvenil` pasó a
`#jovenes` y `#ministerios` a `#espiritualidad`, que son las que pide el
documento, en los trece menús y en las píldoras de la portada. **Las viejas
siguen funcionando** —`ALIAS` en `iniciarPastorales()`— para los enlaces
que ya circulan. Los nombres visibles de las áreas no cambiaron.

**Al abrir un área, su cabecera se queda donde se pinchó.** Si la abierta
estaba más arriba, al cerrarse la de abajo subía cientos de píxeles y
quedaba fuera de la pantalla; se compensa con un `scrollBy`.

**Una línea por grupo**, como pide el documento: el nombre, debajo en gris
a quién convoca y quién coordina. **No lleva «Quiero participar»**: hasta
el 5 de diciembre de 2026 cada grupo tenía uno, un `mailto:` a Secretaría
con el grupo en el asunto, y la parroquia pidió quitar el correo. Para
sumarse se pasa por Secretaría o se llama, como dice la línea de cierre.
No reponer el correo por grupo.

**«A quién convoca» solo lo tienen los siete grupos con descripción**, y es
un resumen de esa descripción, no un dato nuevo: «Padres y padrinos que se
preparan para un Bautismo», «Niños de primer y segundo año»… El mockup lo
inventaba para algunos otros y no se copió. Los 22 que faltan llevan su
`FALTA` y están en `PENDIENTES.md`, junto con **el día, la hora y el lugar
de reunión**, que van en esa misma línea gris cuando lleguen.

**Las siete descripciones largas ya no se ven.** El documento las deja
«en una página propia de cada grupo más adelante»; mientras tanto están
**en un comentario dentro de cada fila**, enteras, para no perderlas.

La etiqueta de quién coordina sigue la regla de siempre —Coordinador,
Coordinadora, Coordinadores, Matrimonio coordinador—, no el «Coordina:»
neutro del mockup.

**Se retiraron enteras**, HTML, CSS y JavaScript: el índice `.indice`, la
lista `.lista-pastorales` con sus filas `.pastoral*`, los encabezados
`.categoria*` con sus badges, y la franja de inscripción del final. Con los
badges se fueron tres íconos del sprite: `cross`, `hand-heart` y
`music-notes`.

Medido: 2.122px a 1440 con Catequesis abierta, sin desbordes a 360 y todo lo
que se pulsa en 44px o más.
