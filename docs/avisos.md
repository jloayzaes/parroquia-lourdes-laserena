# Avisos (avisos.html)

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

## Avisos

`avisos.html` es la página de avisos: celebraciones especiales, campañas e
inscripciones. **No hay noticias en este sitio, solo avisos** — decisión del
cliente. No reintroducir la palabra «noticias» en ningún texto.

**Se rehízo dos veces el 5 de diciembre de 2026.** La versión 14 del
documento de cambios (punto 8, «B2 · tarjetas parejas», elegida entre
cuatro) reemplazó la tarjeta por fila de esa misma mañana. De arriba abajo:

1. **Cabecera**: título y bajada, y a la derecha **la cuenta regresiva**
   (`.avisos-cuenta`) con la estrella de ocho puntas: «Faltan **19 días**
   para Nochebuena». La escribe `pintarCuentaRegresiva()` desde la
   actividad del calendario que lleva **`data-destacada="Nochebuena"`**
   —el nombre corto que se lee—; el día mismo dice «Hoy es Nochebuena» y
   al siguiente se apaga. **Para la próxima gran fecha** (el 11 de
   febrero, Semana Santa) se le pone el atributo a su actividad; si hay
   varias, gana la más cercana. Nace con `hidden`.
2. **La barra**: los filtros con su cuenta —Todos · Celebraciones ·
   Campañas · Inscripciones, nacen con `hidden`— y a la derecha el atajo
   «Cambios de horario en {mes} →» (`.avisos-barra__cambios`) a
   `horarios.html#cambios`, en `--adicional` subrayado en `--oro`: es el
   dorado de la caja de Horarios adonde lleva. El HTML dice «este mes» y
   `pintarAtajoCambios()` le pone el mes con `cambiosDelMes()`. **La caja
   `.avisos-cabeza__cambios` no se retiró**: la sigue usando Sacramentos.
3. **La rejilla de tarjetas parejas** (`.avisos-lista`): tres columnas
   (`minmax(300px, 1fr)` en 1120px; a 1024 siguen siendo tres, de 313) y
   una bajo 761px. Toda la página va a 1120, cabecera incluida, para que la
   cuenta regresiva y el atajo caigan sobre el canto de la tercera.
4. **Avisos que ya pasaron** (`.avisos-archivo`), que nace con `hidden`,
   con las piezas en la misma rejilla.

### Las tarjetas parejas

**Miden 420px todas, y nada las agranda.** Cada `<article>` tiene tres
partes: `.aviso__pieza` (la imagen 2:1 con la fecha encima),
`.aviso__cuerpo` (etiquetas y cuánto falta, título, cuándo y dónde, una
frase, y «Ver detalles +») y `.aviso__detalle` (todo lo demás).

- **Lo breve se corta en dos líneas** con `-webkit-line-clamp`, puesto en
  los hijos de `.aviso__textos`, que es un bloque: en un ítem de flex no
  funciona. **Si el título y el cuándo ocupan dos líneas cada uno, a la
  frase no le caben dos**, y quedaba cortada a media línea:
  `ajustarFrases()` cuenta las líneas enteras que caben —dos, una o
  ninguna— y corta ahí, al cargar, al filtrar y al cambiar el ancho. Por
  eso **el cuándo se escribe corto**: «Mar 8 dic · 11:00 hrs. · Templo
  parroquial».
- **El detalle se abre en una ventana grande** (`prepararDetalle()`,
  `.ventana--aviso`): la misma pieza que la del reglamento y la del
  calendario, de 760px, con la pieza arriba entera y debajo el título en
  24px, la frase completa y todo lo demás. **Hasta el 5 de diciembre de
  2026 era una capa del tamaño de la tarjeta**, y la parroquia pidió verla
  en grande: en 420px la Caja Navideña se leía a trozos. El detalle se
  **mueve** a la ventana y vuelve a su tarjeta al cerrar —un comentario le
  guarda el sitio—, así que los botones de copiar, agregar y compartir son
  los mismos. Escape, la equis, «Cerrar» o pinchar fuera la cierran, y el
  foco vuelve al botón. La copia de la pieza no lleva `.ampliable`: en la
  ventana ya se ve entera. **En el teléfono no es ventana**: se abre
  debajo, como pide el documento, y la decide la misma consulta del CSS,
  `(max-width: 760px)`; si cambia el ancho con la ventana abierta, se
  cierra.
- **Cuánto falta** (`.aviso__cuenta`, `cuantoFalta()`): «A las 07:00» si
  es hoy, «Mañana», «En 3 días»; una campaña, «Quedan 17 días»; el 1 %,
  «Permanente»; en el archivo, «Terminó el mar 8 dic». Reemplazó al
  «Vigente hasta…». **Va en `--adicional` y no en el `#9C6B2E` del
  documento**, que es `--acento`, «dónde estás» y nada más; `--oro` sobre
  blanco da 2,05. Es el mismo caso de las cifras de Nuestra parroquia.
- **La fecha sobre la imagen** (`.aviso__sello`): «DIC 8», «HASTA 22»,
  «TODO AÑO», la escribe el JavaScript y lleva `aria-hidden`, porque la
  fecha ya está en texto en la tarjeta. No intercepta el clic de la foto.
- **Solo el aviso de hoy lleva filete dorado de 2px** (`.aviso--hoy`).
- **Sin JavaScript no hay ventana ni alto fijo**: `.aviso--plegable` la pone
  `prepararDetalle()`, y sin ella la tarjeta enseña todo, una cosa debajo
  de otra, en una rejilla que no estira las tarjetas de una fila.

Medido: a 1440, 1024 y 375 ninguna tarjeta desborda ni corta a media
línea, sin desbordes laterales a 375 y todo lo que se pulsa en 44px o más.

### Los avisos se ordenan, se retiran y se archivan solos

Cada `<article class="aviso">` lleva las mismas marcas que los de la
portada —`data-registro` con los `id` del calendario, o `data-hasta`—, y
además `data-tipo-aviso`: `celebracion`, `campana` o `inscripcion`. **La
regla es una sola para las dos páginas**: `clasificarAvisos()`, que usan
`iniciarAvisosInicio()` e `iniciarAvisos()`. Un aviso sin ninguna de las
dos fechas es permanente (el 1%) y va al final. **El orden del HTML no
importa**: se escribe en cualquiera.

**`data-sin-plazo` es la excepción**, del 30 de diciembre de 2026, con la
Inscripción de Catequesis 2027: está vigente y tiene término, pero la
parroquia todavía no da la fecha. Se ordena con los permanentes, según su
lugar en el HTML, y no dice «Permanente» ni lleva «TODO AÑO» sobre la
imagen, que no serían verdad. **No se retira solo**: al saber la fecha se
cambia por `data-hasta`, en las dos páginas.

**La ficha de ese aviso es un formulario de Google** de la cuenta
`plourdes.comunicaciones` (`forms.gle/53ntowaFYEA4GwCi6`), y el afiche con
el QR es `assets/img/afiche-catequesis-2027.webp`. Va como imagen y no
como PDF porque `.gitignore` deja fuera los PDF.

**Cuánto falta y la fecha de la imagen los calcula el JavaScript** desde
la próxima entrada del registro o el `data-hasta`. No se escriben a mano.

**Un aviso vencido no desaparece, baja al archivo**, con la etiqueta «Ya
pasó» y su enlace funcionando: quien llega con un enlace viejo —uno que se
compartió por WhatsApp— lo encuentra igual, y `irA()` lo abre y lo señala.
Aun así, **conviene borrarlo del archivo al mes siguiente**: lo que caduca
en la portada y en la barra se va solo, pero el HTML de `avisos.html` sigue
creciendo.

**Si el calendario no se puede leer, los avisos con `data-registro` se
quedan como vigentes**, en el orden del HTML. Es mejor un aviso de más que
uno de menos. Sin JavaScript se ve la página entera, con lo plegado
abierto y sin ningún botón muerto: los filtros, «Agregar a mi calendario»,
«Copiar datos de transferencia» y «Compartir» nacen con `hidden`.

`registro.py` revisa los `data-registro` y `data-ics` de `avisos.html` y de
`index.html`, y salta los comentarios: las instrucciones de copiar y pegar
traen un `data-registro="…"` de ejemplo.

### Las etiquetas

| Etiqueta | Clase | Colores |
|---|---|---|
| CELEBRACIÓN | `.estado--celebracion` | `--azul` sobre blanco, con filete `--borde-campo` |
| CAMPAÑA | `.estado--campana` | `--adicional` sobre `--adicional-fondo` (5,82) |
| INSCRIPCIONES ABIERTAS | `.estado--inscripcion` | `--exito` sobre `--exito-fondo` |
| YA PASÓ | `.estado--pasado` | `--texto` sobre `--borde` |

**Campaña e inscripciones reutilizan tokens que ya existían**, porque el
documento pide exactamente esos valores; es el mismo caso de la «misa
adicional». No es que una campaña sea una misa adicional ni que una
inscripción sea un éxito: son los mismos números. **Campaña y misa adicional
se ven iguales**, y así venía en el mockup.

El tipo va escrito en el HTML; el «Hoy» y el estado de horario los pone el
JavaScript desde la próxima entrada del registro, como en la portada.

### Lo que lleva cada tarjeta

- **`.aviso__fecha`** es el cuándo y dónde de lo breve, corto y en una
  línea si se puede. Cuando es una fecha concreta va en `<time>`.
- **`.aviso__filas`** es una `<dl>` con el rótulo chico en mayúsculas a la
  izquierda y el dato en `<strong>`. Es la «regla clave» del documento:
  **la hora, el lugar y la fecha van siempre en texto**, aunque la pieza ya
  los traiga impresos.
- **`.lista-visto`** es la lista con visto. El visto es un dibujo en CSS y
  por eso puede ir en celeste. `--dos` reparte las trece cosas de la caja
  en dos columnas.
- **`.desplegable`** pliega lo largo. Sin JavaScript el título es un `<h3>`
  y todo se ve; `iniciarDesplegables()` le mete un botón con
  `aria-expanded` dentro del título y esconde el cuerpo. Es la red de
  seguridad de Pastorales.
- **`.aviso__acciones`** lleva una acción principal según el caso, una
  secundaria y «Compartir», que es un enlace subrayado en azul medio y no
  en el `--acento` del mockup: ese color es «dónde estás» y nada más.

**«Agregar a mi calendario» baja un solo `.ics` con un evento por fecha**:
`data-ics` lleva los `id`, y `descargarIcs()` acepta ahora una lista. Se
salta lo que ya pasó y las suspendidas, y si no queda nada el botón no
aparece. Las Misas de Navidad agregan el 24 y el 25, no el 26.

**«Copiar datos de transferencia»** (`data-copiar` con el `id` de la
tabla) copia una línea por dato. Si el navegador no deja copiar, abre el
desplegable y lleva la vista a la tabla, para copiarla a mano.

### La pieza se recorta a 2:1, y es una regla que cambió

Hasta el 5 de diciembre de 2026 `avisos.html` enseñaba cada pieza entera,
porque la parroquia notó que «se ven cortados». El documento de cambios
pide el mismo 2:1 aquí y en la portada. **Las piezas nuevas se piden en
1600×800**, con lo importante dentro del 80 % central; las dos 16:9 que
quedaban —la Caja y los Aguinaldos— se reemplazaron el mismo 5 de
diciembre por versiones en 1600×800 que entregó la parroquia, así que hoy
**las cinco piezas son 2:1 y el recorte no se come nada**.
**Al pincharla se ve entera** (`.ampliable`): la tarjeta de esta página no
es un enlace, así que el clic de la foto no tiene otro dueño.

**El filete bajo la pieza no es decoración**: la Caja y el 1% son casi
blancas por el canto, y sobre la tarjeta blanca no se veía dónde acababan.

**Al incorporar una pieza nueva hay que pedirla del tamaño y nunca
agrandarla al exportar**: el primer intento subió una de 900×450 a
1.100×550, y la parroquia lo notó enseguida. Tampoco sirve recortar el
afiche de WhatsApp, que baja las piezas a 900 de ancho.

### El contenido de cada aviso

**Celebración de Término de Año (29 de diciembre de 2026)**, para los
agentes pastorales: Misa de las 19:00 en el templo parroquial y luego un
compartir. Se agregó el 27 de diciembre. **El regalo de $5.000 sí se
publica**, autorizado por la parroquia ese día como algo con fecha de
término. Primero llegó solo el afiche vertical y se publicó con un arreglo
provisional; el mismo día la parroquia mandó la pieza 2:1, que es la que va.

**`data-grande`** en el `<img>` de una pieza hace que el visor abra otra
imagen en vez de la pieza (`iniciarVisor()` lo lee): sirve si algún día
llega un afiche vertical y no hay tiempo de esperar la pieza 2:1. El visor
centra la imagen (`align-items: center` en `.visor__figura`): con el
estirado de flex, una imagen vertical quedaba sobre una caja blanca a lo
ancho.


Hay **cinco avisos vigentes**: las Misas de Aguinaldos, la Solemnidad de la
Inmaculada Concepción, la Campaña Caja Navideña 2026, las Misas de Navidad y
el 1%. **Los cinco llevan pieza de campaña**, entregada por la parroquia
entre el 30 de noviembre y el 3 de diciembre de 2026.

**Una frase que la pieza ya dice no se repite debajo.** Las dos piezas de
Navidad traen su bajada impresa —«Prepararemos juntos la Navidad…», «Ven a
cantarle al Niño Jesús…»— y se siguen viendo con el recorte. El mockup del
documento las repetía en el resumen de los Aguinaldos; se dejó fuera por
esta regla.

**El texto de la Caja Navideña lo escribió la parroquia** y llegó el 1 de
diciembre de 2026. Se publica entero, en sus tres párrafos, salvo los
**emoji** —el sitio no usa ninguno— y la frase que repetía la bajada
impresa en la pieza. **No resumirlo**: el resumen corto es el de la
portada.

**El monto de la caja sí se publica**: «Prefiero aportar $25.000 por caja»
es la excepción de las campañas con fecha de término (ver las reglas de
redacción). **Los datos de la cuenta van como texto, no como imagen**: la
parroquia entregó también la pieza con la cuenta y no se publicó, porque un
número en una imagen no se puede copiar, no lo lee un lector de pantalla y
se teclea mal. **Ojo: la cuenta de la Caja no es la del 1%.** La Caja va a
la 12800002948 y el 1% a la 12800002921.

**Las cajas se entregan en Secretaría, en su horario de atención**, lo
confirmó la parroquia el 5 de diciembre de 2026. Es la fila «Entrega» del
aviso, y lleva el horario escrito: **si cambia el horario de Secretaría,
hay que cambiarlo también aquí.**

**Las Misas de Navidad están en DOS sitios y eso hay que saberlo**:
`avisos.html#aviso-misas-navidad`, que es adonde lleva la píldora flotante,
y la actividad del 24 en `calendario.html`. Si cambia un horario hay que
tocar los dos. Son siete templos el 24 —de 18:00 a 21:00— y uno solo el 25.
Los siete van en `.misas-navidad--rejilla`, la misma rejilla sobre celeste
del calendario.

**El nombre de cada templo lleva a su dirección**, en el aviso y en el
calendario: `.enlace-lugar`, un enlace en azul medio con filete celeste.
Las seis comunidades van a su ficha de Capillas (`capillas.html#cap-…`) y
la parroquia a **`capillas.html#cap-parroquia`**. **Va subrayado y no solo
en azul**: con catorce claridades del mismo azul, el color no alcanza a
decir que algo se pincha. En el teléfono el relleno de `.misas-navidad`
sube de 7 a 11 para que cada renglón llegue a los 44px táctiles.

**En el aviso la hora NO va en 24px**, y es la excepción a la regla del
sitio: aquí hay siete, y destacar las siete es no destacar ninguna.

**El Retablo Navideño NO va en ese aviso**, a petición de la parroquia: el
aviso es de Misas y el Retablo es una presentación. Vive solo en el
calendario, el 22. **No reponerlo en el aviso.**

**La Inmaculada es en el templo parroquial, no en la gruta.** Lo corrigió
la parroquia el 5 de diciembre de 2026, y con eso se fueron del aviso, de
la portada y del calendario la gruta, el «al aire libre» y la lista de
sombrero, agua y bloqueador, que solo tenían sentido afuera. La pieza
también se corrigió ese día: la nueva ya no trae «Gruta de la parroquia»
ni ningún lugar. Conserva el dibujo de una gruta, que es la de Lourdes y
no dice dónde es la Misa.

La Misa de las 11:00 reemplaza a la de las 19:00 ese día: es horario
especial, no misa adicional. Lo confirmó la parroquia el 5 de diciembre de
2026.

Antes de estos estuvieron la kermés del 13 de septiembre y la inscripción de
pymes, que se retiraron al caducar. Los ejemplos que traía el handoff eran
inventados y se sacaron: **no volver a poner avisos de muestra en el sitio
publicado**. Si no queda ningún aviso vigente, la lista dice «No hay avisos
vigentes por ahora» y no deja plantillas a la vista.

Cada aviso tiene `id` (`aviso-caja-navidena`…) para que la tarjeta de la
portada, la píldora y los enlaces compartidos lleven al correcto.
`avisos.html` lleva un comentario con las instrucciones de copiar y pegar
para quien edite sin ser programador: mantenerlo al día si cambia la
estructura.

**Con la tarjeta vieja se retiraron** `.aviso--portada`, `.aviso__portada`,
`.aviso__dos`, `.aviso__foto`, `.rejilla--avisos`, `.lista-caja` y
`.lista-pasos`, HTML y CSS. **Con las tarjetas parejas** se fueron
`.aviso__vigencia` y la tarjeta por fila de dos columnas. Si vuelve alguna, hay que recuperarla del
historial.
