# El registro y el calendario (calendario.html)

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

## Registro de celebraciones y cambios de horario

**La agenda de `calendario.html` es el registro único del sitio.** Lo pidió
el documento de cambios del 5 de diciembre de 2026 (punto 0): la barra azul,
la portada, Horarios y el calendario muestran el mismo dato, y para que nunca
se contradigan leen todos de una sola lista. Hoy la leen la barra de las
trece páginas, «Este mes en la parroquia», los avisos de la portada, la
caja de cambios de Horarios, la propia página del calendario y la página
de Avisos. **Con una sola petición por página**: `leerRegistro()` guarda la
promesa y la reparte.

**Está en HTML y no en `data/calendario.json`, a propósito.** El documento
decía «por ejemplo», y el JSON rompía cuatro cosas medidas: el mes no se
veía sin JavaScript, **ni al abrir el archivo con doble clic** —un `fetch` de
un archivo local lo bloquea el navegador—, una coma de más borraba el mes
entero en silencio, y Google y WhatsApp dejaban de ver las celebraciones. Es
la red de seguridad de siempre: el dato está en la página y el código solo lo
reparte. **No pasarlo a JSON** sin resolver esas cuatro.

Los campos del documento, y dónde viven:

| Campo | Dónde |
|---|---|
| `id` | `id` del `<li>`: `2026-12-08-inmaculada`. Es el enlace que se comparte |
| `fecha` · `tipo` · `estado` · `validado` | `data-fecha` · `data-tipo` · `data-estado` · `data-validado` |
| `hora` | **solo** en `.actividad__hora`, como texto. El lector saca la primera hora con una expresión regular |
| `titulo` · `lugar` · `nota` | `.actividad__titulo` · `.actividad__lugar` · `.actividad__nota` |
| `templos` | `<ol class="actividad__templos misas-navidad">`, un `<li>` por templo con la hora en `<strong>` |

**`data-hora` no existe, y se propuso.** La hora ya estaba escrita en el
texto, y tenerla además en un atributo era el mismo dato dos veces en la
misma entrada: justo la contradicción que el registro vino a impedir.

**Un `id` que empieza por un dígito no se puede buscar con
`querySelector("#2026-…")`**: lanza un error de selector. Hay que usar
`getElementById`, que es lo que hace el sitio. Mordió en la primera prueba.

### Los estados

| `data-estado` | Etiqueta | Colores | Contraste |
|---|---|---|---|
| `horario-especial` | HORARIO ESPECIAL | `--azul-medio` sobre `--celeste-claro` | 5,92 |
| `misa-adicional` | MISA ADICIONAL | `--adicional` sobre `--adicional-fondo` | 5,82 |
| `suspendida` | SUSPENDIDA | `--error` sobre `--error-fondo` | 5,21 |
| `por-confirmar` | *(ninguna)* | — | — |

La etiqueta va en 13px/700 y no en los 11–12/800 del documento: 13 es el piso
de los rótulos y el sitio no carga el 800.

**En la franja de la barra superior va en 11px**, con menos relleno: la
parroquia la vio demasiado cargada el 5 de diciembre de 2026 y pidió la
etiqueta más chica. Es la única `.estado` bajo el piso de 13, y se sostiene
porque es negrita, en mayúsculas y lleva al lado el mismo dato en texto.

**`por-confirmar` no está en el documento y hace falta.** El 8, el 24 y el 25
de diciembre son cambios seguros con etiqueta dudosa: sea cual sea la
respuesta de Secretaría sobre la Misa de las 19:00, los tres son «horario
especial» o «misa adicional». Sin estado, la regla 1 de la barra se los
saltaba, y **la barra anunciaba el Aguinaldo del sábado 12 por encima de la
Inmaculada del martes 8**. Con él, cuentan como cambio y salen sin etiqueta,
porque no se sabe qué palabra ponerles. Llevan su `FALTA` y están en
`PENDIENTES.md`.

**Hoy no lo lleva ninguna entrada.** El 5 de diciembre de 2026 la parroquia
respondió que en los días especiales la Misa de las 19:00 **no se
mantiene, se cambia**, así que el 8, el 24 y el 25 pasaron a
`horario-especial`. Cada uno lleva una `.actividad__nota` que lo dice
—«Reemplaza a la Misa de las 19:00.»—, porque la etiqueta dice que el
horario cambia pero no qué Misa se pierde. **Esa es la regla para los
próximos días especiales**: horario especial, no misa adicional, salvo que
la parroquia diga otra cosa. El estado se conserva para el próximo caso
dudoso.

**Una suspendida necesita `.actividad__nota`**, y la nota va **primero** en
la barra. El título de una suspensión es la causa —«Fiesta Grande de
Andacollo»—: sin nota se lee como si se suspendiera la fiesta, y con la nota
al final el teléfono la cortaba justo en «no hay Misa». Por eso la nota se
escribe para leerse sola, sin «ese día».

**Y aun así no bastó: la suspensión del 26 de diciembre se retiró el 7 de
diciembre de 2026**, a pedido de la parroquia, porque se seguía leyendo
como si se suspendiera la Fiesta Grande de Andacollo. La fiesta sigue en
el calendario como fiesta de la Iglesia, sin estado ni nota, y salió del
aviso de las Misas de Navidad y de la portada. **Si vuelve a hacer falta
avisar que un día no hay Misa por una fiesta de otro lugar, el título no
puede ser el nombre de la fiesta**: tiene que decir qué pasa aquí.

### La franja de la barra superior

**Nace con el horario de siempre escrito en el HTML** de las trece páginas,
y `iniciarFranja()` solo lo sustituye si encuentra algo más cercano. Sin
JavaScript, sin red o con doble clic se queda el horario habitual, que es
verdad, y que además es la regla 3 del documento. **No vaciar ese texto del
HTML** para que lo escriba el JavaScript.

1. Un cambio (`data-estado`) en los próximos **14 días**. El mismo día manda
   el más grave: suspendida, horario especial, por confirmar, misa adicional.
2. Si no hay, una actividad `parroquia` **con hora** en los próximos **7 días**.
3. Si tampoco, el horario de siempre.

Una entrada sigue en pie **hasta dos horas después de empezar la última de
sus horas**, nunca más allá de la medianoche. «La última» importa: la
Nochebuena empieza a las 18:00 pero la parroquia celebra a las 21:00, y con
la primera hora la barra la retiraba a las 20:00 con cuatro templos por
delante. El lector toma el máximo entre el tramo de `.actividad__hora` y la
lista de templos.

**La hora es la de La Serena**, no la del visitante: `ahoraChile()` usa
`Intl.DateTimeFormat` con `America/Santiago`. «Este mes en la parroquia» usa
la misma función y el mismo `sigueEnPie()`; antes iba por días y a las 09:30
seguía anunciando el Aguinaldo de las 07:00 mientras la barra, en la misma
pantalla, ya había pasado a la Inmaculada.

**Para probar cualquier fecha, `?ahora=2026-12-24T17:00`** al final de la
dirección. Es la única implementación de la regla —`registro.py` valida el
registro pero no la repite, para no tener dos que se contradigan—. Se
comprobó así, el 5 de diciembre de 2026: los bordes de 14 y 7 días por los
dos lados, el minuto exacto de las 13:00 del día 8 y las 23:00 del 24.

**La franja no lleva «Ver detalle»**, tampoco en el escritorio, desde el 5
de diciembre de 2026: la parroquia la vio demasiado cargada. La franja
entera es el enlace, y lo dice el subrayado celeste del texto, que en el
hover pasa a blanco. No reponer el botón.

**En el escritorio la campaña de la derecha se queda «si cabe»**, como dice
el documento: `ajustarBarra()` mide si la barra se partió en dos filas y, si
es así, la retira. Con la suspendida del 26 a 1280px pasaba.

**En el teléfono la franja sustituye a la campaña**, y la barra mide 79–82px
en vez de los 110 que medía con la campaña. Toda la franja es el enlace
—47–50px de alto, sobre los 44 táctiles—, y el
texto se corta a dos líneas con `line-clamp` en un hijo de bloque, no en el
flex. Medido a 360, 375 y 390: lo que se pierde es siempre el final del
lugar o del motivo, nunca la fecha, la hora ni el «no hay Misa».

**Una suspendida o un horario especial llevan a Horarios**, a
`horarios.html#cambio-<id>`, y el resto a su ficha del calendario. Lo pide
el documento: esos dos cambian lo que el visitante vino a buscar. Esa fila la
dibuja el JavaScript después de cargar, así que el navegador no la encuentra
solo; la busca `irAlCambio()`, también entre las fechas agrupadas de una
misma fila. Si la fecha ya pasó, deja al visitante en la caja.

### Antes de subir un cambio al registro

```bash
python3 herramientas/registro.py
```

Termina con error ante un `id` repetido o que no empieza por su fecha, una
fecha imposible, un estado mal escrito o una suspendida sin nota, y avisa de
los cambios sin `data-validado`. Se probó con un registro roto a propósito:
atrapa los cuatro.

## Calendario del mes

`calendario.html` publica las celebraciones, conmemoraciones y fiestas del mes
en curso: lo que no cabe en Horarios porque no se repite cada semana. Es,
además, **el registro del sitio** (ver el apartado anterior).

**Se rehízo el 5 de diciembre de 2026 con el punto 6 del documento de
cambios.** La cuadrícula de siete columnas se fue entera, HTML, CSS y
JavaScript (`.calendario`, `.con-calendario`, `.actividad__dia`,
`.calendario__dia--previo`). De arriba abajo:

1. **Lo próximo** (`.proximo`): banda azul con la siguiente actividad de
   tipo `parroquia` que sigue en pie, su fecha en oro —«Hoy» si es hoy—,
   la hora, el lugar, quién la organiza, «Ver detalle» y «Compartir».
2. **Cambios de horario este mes** (`.cambios-mes`): tarjetas con un filete
   del color de su estado, cada una a su actividad, y un enlace a
   `horarios.html#por-dia`. Usa `cambiosDelMes()`, la misma función de la
   caja de Horarios, así que las dos dicen lo mismo.
3. **La agenda por semanas**, con cuatro filtros encima, y al lado **el mes
   de un vistazo** y la caja de dudas con Secretaría.

**Quién organiza no tiene campo propio**: `pintarProximo()` lo saca del
texto con `/(Organiza[n]?\s[^.]+)\./`. Si el texto de una actividad no
empieza la frase con «Organiza» u «Organizan», la banda va sin esa línea, y
no pasa nada más.

**La agenda se reorganiza en su sitio.** El HTML sigue siendo la lista
plana de `<li class="actividad">`, que es lo único que se edita;
`iniciarCalendario()` crea las semanas (`.agenda__semana`, de domingo a
sábado) y **mueve** cada `<li>` a la suya. Sin JavaScript se ve la lista
plana, entera, en el orden escrito: es la red de seguridad de siempre. **Sin
JavaScript la lista no enseña la fecha de cada actividad**, porque el día
lo escribía y lo sigue escribiendo el código; venía de antes y no se tocó.

**Las semanas se nombran por el Adviento** (`semanasDe()`): el IV domingo
es el último antes del 25, y el I, tres semanas antes. La semana que
contiene el 25 es «4ª semana de Adviento y Navidad» —si el 25 cae en
domingo, la semana es de Navidad—, la que empieza después es «Octava de
Navidad», y cualquier otra, «Semana del … al …». En enero no hay que
cambiar nada: las semanas sin Adviento llevan su rango.

**Dos formas de fila, y la decide el tipo.** Lo `parroquia` y todo lo que
tiene `data-estado` es una **ficha**: caja blanca, etiqueta de estado, hora
y lugar en una línea, y tres acciones —«Ver detalle», «Agregar a mi
calendario», «Compartir»—. Su texto se esconde y sale en la ventana de
detalle. Lo `liturgia` es una **fila sin caja** con su texto a la vista:
son fiestas de la Iglesia, no algo a lo que haya que ir a una hora.
`.actividad--destacada` ya no hace nada y puede quitarse del HTML.

**«Agregar a mi calendario» baja un `.ics` hecho en el navegador**
(`descargarIcs()`), sin servidor. La hora se pasa a UTC con la zona de La
Serena (`aUTC()`), así que el teléfono la pone bien esté donde esté; dura
una hora desde la última hora conocida, y una actividad sin hora es de día
entero. **Una suspendida no lo lleva**: no es algo a lo que se vaya.

**Lo que ya pasó se esconde y se resume** debajo de la agenda: «Ya pasaron:
… y 12 más», con un botón para volver a verlas. «Pasó» es la regla de la
barra (`sigueEnPie()`), no el cambio de día.

**Los filtros** son cuatro —Todo el mes, En la parroquia, Fiestas de la
Iglesia y Cambios de horario— y, como los días de Horarios, nacen con
`hidden` dentro de `.filtros` y los monta el JavaScript.

**Un enlace a una actividad siempre llega**: `irA()` atiende el `#id` de la
dirección, también al cambiarlo, y si un filtro la esconde vuelve a «Todo
el mes»; si ya pasó, la enseña igual. La señala con
`.actividad--senalada` y le pasa el foco. Por eso «Ver detalle» de la
portada y de la barra siguen yendo a `calendario.html#id`.

**El mes de un vistazo** (`.vistazo`) es una rejilla de siete columnas
**que empieza en lunes**, como cualquier calendario de pared en Chile,
aunque la agenda vaya de domingo a sábado como el año litúrgico. Cada día
con actividad es un enlace a la primera de ese día, y lleva un punto:

| Punto | Cuándo |
|---|---|
| Rojo (`--cambio`) | alguna actividad del día está suspendida o en horario especial |
| Azul (`--parroquia`) | si no, alguna es de la parroquia (misa adicional y por confirmar caen aquí) |
| Celeste (`--liturgia`) | solo fiestas de la Iglesia |

**Sus casillas miden 38px de ancho en un teléfono de 360**, por debajo de
los 44 táctiles: siete columnas no dan más en esa caja. Llegan a 44 de alto,
y cada día está también en la agenda, con su fila entera para pinchar.

**La nota de los horarios por confirmar va encima de la agenda**
(`.calendario__nota`), debajo de los filtros: es una advertencia sobre lo
que se está mirando.

**El calendario puede empezar antes del día 1, con `data-desde`.** Hoy vale
`2026-11-29`, el primer domingo de Adviento: partir en el 1 de diciembre
dejaba fuera el domingo que abre el tiempo. El atributo solo tira hacia atrás
—el último día lo fija siempre `data-mes`— y si no hace falta, se borra y el
calendario vuelve a empezar el día 1. La agenda **ordena por fecha completa y
no por número de día**: con el mes a caballo entre noviembre y diciembre,
ordenar por el día suelto manda el 29 de noviembre detrás del 28 de
diciembre.

**Y puede terminar después, con `data-hasta` (AAAA-MM)**: alarga el
calendario hasta el último día de ese mes. Desde el 27 de diciembre de 2026
vale `2027-01`, a pedido de la parroquia, para que a fin de mes se vea
también enero; el título pasó a «Diciembre y enero en la parroquia» y el
filtro «Todo el mes» se llama «Todo». Tope de tres meses. Las semanas
toman el Adviento y la Navidad **del año de cada semana** (`semanasDe()`):
con el final en 2027, calcularlos con el año del final rompía los nombres
de diciembre. Un trozo final de un solo día no se llama «Semana del 31 al
31»: lleva el nombre del día. **El mes de un vistazo tiene una hoja por
mes**, con dos flechas de 44px en la cabeza (`.vistazo__flecha`, el
`i-caret-down` girado); abre en el mes de hoy, y la flecha sin destino va
deshabilitada.

**Al cambiar de mes se tocan dos cosas y tienen que coincidir**: el `<h1>`
y el `data-mes`. La página lleva un comentario con las instrucciones de
copiar y pegar, como `avisos.html`; mantenerlo al día si cambia la
estructura.

**Lo que dura más que el calendario va en `.calendario__anuncio`**, una
caja blanca con el ícono de la iglesia encima de los filtros. Desde el 27
de diciembre de 2026 dice que en **enero y febrero** hay Misa en la
Delegación Municipal de Avenida del Mar, **los domingos a las 12:30 hrs.,
desde el 10 de enero**. Los domingos de enero están además en la lista,
uno por uno (`2027-01-10-misa-delegacion`…), como actividades de la
parroquia **sin `data-estado`**: no cambian ninguna Misa, y con estado
habrían pasado por delante del Término de Año en la barra. Al llegar
febrero se agregan sus domingos; al terminar, se borra el párrafo.

**Las Misas de las 19:00 del 31 de diciembre y del 1 de enero se
suspenden** (lo dijo la parroquia el 27 de diciembre de 2026): dos
`suspendida` con título «Fin de año» y «Año Nuevo» y la nota «No hay Misa
de las 19:00.». Esos días no hay otra Misa: las capillas celebran sábados
y domingos. **Como son cambios, ganan la barra**: desde ese día la barra
anuncia la suspensión del 31 y no el Término de Año del 29, que sigue en
«Lo próximo», en la portada y en Avisos.

**No hay flechas a noviembre ni a enero**, aunque el documento las dibuja:
no existen esas páginas, y serían dos enlaces muertos arriba de todo. Si
algún día se archivan los meses, se agregan.

Las fichas con texto abren una **ventana de detalle** (`.detalle`), que
sigue las mismas reglas que el visor de fotografías: Escape, botón o pinchar
fuera, y el foco vuelve a donde se pinchó. **El foco se pide con
`enfocarPronto()`, que espera dos cuadros de pantalla**: en el mismo tick la
ventana sigue en `visibility: hidden` y el navegador ignora el `focus()`, así
que el teclado se quedaba detrás del diálogo; y con un solo cuadro fallaba la
primera apertura, porque hasta entonces no se había pintado nunca. La
ventana clona el lugar y el texto con `copiar()`, que conserva los enlaces y
los saltos de línea.

**Una actividad en varios templos lleva su lista, `.actividad__templos`.**
Desde el 5 de diciembre de 2026 las siete Misas de Nochebuena son una
`<ol>` con la hora en `<strong>` —la misma pieza `.misas-navidad` del aviso—
y no siete renglones dentro del texto. El motivo es el registro: la barra
necesita saber cuál es **la última** hora para no retirar el aviso a las
20:00 con la Misa de las 21:00 por delante, y de un texto corrido no se
puede sacar. En la ficha se ve entera, en rejilla sobre celeste claro.

`.actividad__texto` y `.detalle__texto` siguen en `white-space: pre-line`,
por si un texto necesita un salto de línea. **Ojo al editar**: el renglón
del HTML se ve.

**El día de la semana lo escribe el JavaScript desde `data-fecha`**, en la
agenda, en el vistazo y en la ventana, así que ahí no hay nada que
equivocar. Donde sí se equivoca es **a mano, en los avisos**: el 3 de
diciembre de 2026 el aviso decía «miércoles 24» y el 24 de diciembre de
2026 es **jueves**. Al escribir una fecha a mano conviene comprobarla:

```bash
python3 -c "import datetime; print(datetime.date(2026,12,24).strftime('%A'))"
```

**La portada no tiene copia de las actividades.** El bloque «Este mes en la
parroquia» (`#este-mes`) y el atajo flotante las traen con **una sola** lectura
de `calendario.html`: `iniciarProximas()` hace el `fetch` y reparte. Es a
propósito: con dos listas separadas se termina como se terminó con la kermés de
septiembre. Si la petición falla, el bloque se queda con su título y su botón,
que es lo que de verdad hace falta, `.proximas` sin hijos no ocupa alto y la
píldora no aparece: nunca un hueco ni un error.

**El bloque es una caja celeste a dos columnas** (`.este-mes`): título,
bajada y botón a la izquierda, tres tarjetas `.proxima` a la derecha. Bajo
960px se apila. Va detrás de los avisos, a mitad de portada.

**Qué tres actividades enseña lo decide `elegirProximas()`**: primero las de
tipo `parroquia` que siguen en pie, **agrupadas por título** —las tres Misas
de Aguinaldo son una tarjeta con «también sáb 12 y 19»—; si no llegan a
tres, se completan con las de `liturgia` del mes. Una suspendida pone su nota
delante del lugar, por la misma razón que en la barra.

Cada tarjeta lleva «Ver detalle», que va a `calendario.html#id` (el `id` del
`<li>`), y **«Compartir»**, que nace con `hidden` y la enciende
`activarCompartir()`. Usa `navigator.share` en el teléfono; donde no existe,
copia el enlace y lo dice en una región `aria-live`; si tampoco se puede
copiar, lo enseña en un `prompt()`.

**El atajo flotante (`.flotante`) va solo en la portada**, nunca en las otras
doce: una píldora fija en trece páginas tapa contenido más de lo que ayuda.
Muestra la actividad más próxima y **se esconde en los dos sitios donde
estorbaría**: sobre el hero, donde taparía los botones de Misa, y junto al pie,
donde taparía los datos de contacto. Si no hay ninguna actividad próxima no
aparece nunca, porque nace con `hidden` y solo se enseña al encontrar una.

**Mientras dure la Navidad la píldora no es la del calendario.** Desde el 3
de diciembre de 2026 lleva a las Misas de Navidad, con rótulo «Navidad» en
oro y la estrella de ocho puntas de la barra superior —el mismo `clip-path`,
ni imagen ni glifo—. El fondo no cambia y no es casualidad: `--azul` y
`--navidad-noche` son el mismo `#0A1729` desde que la parroquia cambió el
azul de marca, así que lo único que hay que vestir es el detalle. El oro da
**8,00** sobre esa noche.

**Y su red de seguridad va al revés.** La píldora de siempre nace con
`hidden` porque su texto se lo escribe el JavaScript, y enseñarla vacía
sería el error; la navideña trae el texto en el HTML, así que nace
**visible** y el JavaScript solo la esconde sobre el hero y junto al pie. Si
el JavaScript no corre, el aviso más importante del mes se ve igual.
`.flotante--navidad.flotante--oculto` lleva dos clases y por eso le gana a
`.flotante--visible`, que lleva una.

El atributo es `data-fijo`: con él `iniciarProximas()` no le escribe nada y
solo la pasa por `vigilarPastilla()`, sin esperar a la lectura de
`calendario.html`. El bloque «Este mes en la parroquia» sigue leyéndolo
igual que siempre.

**Se retiró el 27 de diciembre de 2026**, a pedido de la parroquia: las
Misas del 24 y 25 ya habían pasado. Desde entonces está la píldora de
siempre, con la actividad más próxima. El CSS de `.flotante--navidad` sigue
en `sitio.css` por si vuelve el año que viene.

En el teléfono va **en una sola fila y con el texto a dos líneas como mucho**.
Con `flex-wrap` el rótulo, el texto y la flecha caían en tres líneas y llegaba
a 111px, el 14 % de una pantalla de 812; así se queda en 67. Y ojo:
**`-webkit-line-clamp` no funciona dentro de un contenedor flex**, porque el
`display: -webkit-box` del hijo se convierte en bloque. El recorte va por
`max-height`.

**Lo que hay publicado son diecisiete entradas reales**, del 29 de
noviembre al 28 de diciembre de 2026. Ya no queda ninguna de muestra. Lo
que sí falta son **algunos horarios y lugares**: van como `<!-- FALTA: el
lugar -->` y la nota de encima de la agenda lo dice.
