# Sitio web · Parroquia Nuestra Señora de Lourdes (La Serena)

Sitio parroquial público. **Todo se escribe en español** (es-CL): el contenido,
los comentarios del código y los nombres de clases.

El público objetivo son **personas de mediana edad y jóvenes**, con manejo
digital normal. *(Corregido el 26 de noviembre de 2026: hasta entonces este
archivo decía «adultos mayores y personas con poca experiencia digital», y esa
premisa frenó decisiones de diseño durante meses. No volver a esa redacción.)*

Eso **no** rebaja la accesibilidad, que sigue siendo requisito del cliente:
contraste AA, 17px de cuerpo mínimo, áreas táctiles de 44px. Lo que cambia es el
techo: el sitio puede permitirse interacción, movimiento y un acabado más
ambicioso, en vez de resolverlo todo por la vía más conservadora.

## Qué se publica

Solo la carpeta `sitio/`. Es HTML, CSS y JavaScript planos: **no hay build, no
hay dependencias, no hay que instalar nada**. Se abre con doble clic o con:

```bash
python3 -m http.server 8123 --directory sitio
```

`design_handoff_sitio_parroquia_lourdes/` es el **handoff de diseño original**
(Claude Design). Su `README.md` es la especificación: tokens, tipografía,
espaciados, comportamiento de cada pantalla y contenidos confirmados por la
parroquia. **Leerlo antes de tocar cualquier decisión visual.**

`LEEME.md` es la guía para quien mantenga el sitio sin ser programador.

## Estructura

```
sitio/
├── index.html                        Inicio
├── historia.html · patrona.html · sacerdotes.html    Nuestra parroquia
├── horarios.html · avisos.html · sacramentos.html · servicios.html
├── certificados.html · capillas.html · pastorales.html
├── uno-por-ciento.html               1% a mi Iglesia
└── assets/{css/sitio.css, js/sitio.js, img/}
```

## La regla que más importa

**La cabecera, el menú y el pie están duplicados en las 13 páginas.** Es el
precio de no tener build. Cualquier cambio en un elemento compartido —un dato de
contacto, un ítem del menú, el pie— hay que aplicarlo en **las trece**, no en una.

El menú tiene **nueve botones**: Inicio · Nuestra parroquia ▾ · Horarios ·
**Calendario** · Sacramentos ▾ · Pastorales ▾ · **Servicios** ▾ ·
**Certificados** · Avisos.

**«Nuestra parroquia» despliega cuatro opciones desde el 5 de diciembre
de 2026**: Nuestra historia · Nuestra Patrona · Sacerdotes · Comunidades
(punto 17 del documento de cambios). Hasta ese día llevaba además el rótulo
«Nuestras comunidades» con los siete templos debajo; los templos están
ahora a un clic, en la rejilla de `capillas.html`, y con ellos se fue el
rótulo de grupo `.menu__grupo`, HTML y CSS.

**`iniciarMenuAlto()` se queda aunque el motivo se fue.** Nació porque
con siete templos el panel medía 589px y en **1024x768** se salía 110px
por abajo: escribe en `--panel-alto` lo que queda hasta el borde y el CSS
lo corta con `overflow-y`. Con cuatro opciones ya no hace falta, pero
Sacramentos tiene siete y no cuesta nada. **La regla va dentro del
`@media (min-width: 1024px)`**: en el teléfono el panel es un acordeón de
filas de 56px y un tope de alto se las comería.

**En el teléfono el menú termina en dos atajos** (`.menu__atajos`),
«Llamar a Secretaría» en azul medio y «1% a mi Iglesia» en el rojo de la
campaña, a lo ancho y de 52px o más. Los pide el punto 22. En el
escritorio no se ven: el teléfono está en la barra de arriba y el 1 % en
la portada y en el pie. El botón del menú dice «Abrir menú» o «Cerrar
menú» en su `aria-label`, y **Escape devuelve el foco al botón** si estaba
dentro del panel: antes lo dejaba en un enlace que acababa de
desaparecer.

**Se llama «Servicios», a secas.** Era «Servicios y trámites» hasta el 30 de
noviembre de 2026 y la parroquia lo acortó. De paso la fila del menú bajó de
905 a 834px, así que en 1024 hay 142px de holgura en vez de 71.

**El orden lo fijó la parroquia el 30 de noviembre de 2026**: Pastorales junto
a Sacramentos —lo que se celebra y quiénes lo sostienen— y Certificados justo
antes de Avisos. `.menu__item--derecha` pasó con ese cambio de Pastorales a
**Servicios**, que es el desplegable que quedó más a la derecha:
esa clase ancla el panel por su canto derecho para que no se salga, así que
**al reordenar el menú hay que moverla al último desplegable**. Calendario va detrás de Horarios a propósito: uno
es lo que se repite cada semana y el otro lo que pasa este mes.

**Eran diez hasta el 29 de noviembre de 2026** y la parroquia pidió juntar
los que se repetían, así que bajaron a ocho. **El 30 volvió Certificados a
botón propio**, por decisión de la parroquia: es un trámite que se busca por
su nombre, no una subsección de Servicios. Capillas sí se quedó dentro de
«Nuestra parroquia», y desde el 5 de diciembre de 2026 se llama
«Comunidades» ahí.

**Horarios y Calendario se quedaron fuera a propósito.** Se evaluó juntarlos
en un «Celebraciones ▾» y se descartó: son las dos cosas que más se vienen a
buscar, y esconder el horario de Misa tras un toque es exactamente lo que no
debe pasar.

**Avisos cierra la fila** y se distingue solo por el peso
(`.menu__enlace--destacado`): mismo azul parroquial que los demás, en negrita, sin
fondo ni ícono. Es deliberadamente sutil —se probó como botón celeste y el cliente
lo pidió más discreto—, así que no volver a agregarle caja, color propio ni ícono.
Cuando está activo sigue la regla general: celeste con subrayado inset.

**El menú es horizontal hasta 1024px, no hasta 1180.** Con nueve botones y
el hueco en 30px la fila mide **881px**, así que en 1024 quedan 976 de sitio
y **95px de holgura**.

El hueco llegó a bajar a 24 el día que entró el noveno botón, cuando la fila
medía 954 y sobraban 22px. Al acortar «Servicios y trámites» a «Servicios»
esa misma tarde la fila cayó a 833 y el apretón dejó de hacer falta, así que
volvió a 30. **Si alguna vez deja de caber, lo primero que se toca es el
hueco, no el quiebre**: el quiebre está en 1024 justamente porque una tableta
en horizontal mide eso, y subirlo volvería a esconder el menú ahí. El quiebre estaba en 1180 por costumbre, no por medida: incluso
con los diez botones de antes la fila cabía desde 1014px, de modo que entre
1015 y 1179 se escondía tras la hamburguesa un menú que cabía entero. Esa
franja no es rara —una tableta en horizontal son 1024— y esconder los
destinos cuando no hace falta es lo contrario de lo que necesita quien entra
a buscar el horario de Misa.

**Al agregar o renombrar un botón hay que volver a medir la fila**, y subir
el quiebre si deja de caber. Se mide sumando el ancho de los `.menu__item`
más los huecos de 30px, y comparándolo con el ancho de pantalla menos 48 de
canaleta.

**El activo y el `aria-current` no son lo mismo.** La clase
`.menu__item--activo` marca el botón de la sección en que estás —en
`capillas.html` se enciende «Nuestra parroquia»—, mientras que
`aria-current="page"` va **solo en el enlace que apunta a la página en la que
estás**, sea el botón de arriba o uno de dentro del desplegable. Antes se
ponía siempre en el de arriba, y en `patrona.html` eso le decía al lector de
pantalla que «Nuestra parroquia» era la página actual cuando apuntaba a
`historia.html`.

Conviene hacerlo con un script en vez de a mano:

```bash
cd sitio && python3 - <<'PY'
import glob
for f in glob.glob("*.html"):
    s = open(f, encoding="utf-8").read()
    s = s.replace("texto viejo", "texto nuevo")
    open(f, "w", encoding="utf-8").write(s)
PY
```

Lo mismo vale para los datos que se repiten dentro del contenido: el horario de
Secretaría y el teléfono aparecen en varias páginas.

**La barra superior y el pie llevan el mismo azul, `--azul`.** Son las dos
franjas oscuras que cierran la página por arriba y por abajo, y con dos tonos
distintos no se leían como un par: la de arriba, en `--azul-medio`, quedaba a
medio camino entre el pie y el papel. Si cambia el fondo del pie, cambia
también el de la barra.

## Convenciones

- **Ancho**: el sitio ocupa la pantalla completa. Los fondos (barra superior,
  hero, portadas de sección, franjas, pie) llegan de borde a borde; el contenido
  se detiene en `--ancho-contenido` (1400px) y se centra. El mecanismo es la
  variable `--canaleta`, que se usa como padding lateral en vez de `--lateral`.
  Al crear una sección nueva a todo el ancho, usar `padding: X var(--canaleta)`.
- **Colores**: siempre vía variables CSS del bloque `:root` en `sitio.css`
  (`var(--azul)`, `var(--celeste)`, `var(--borde)`…). Nunca un hex suelto.

  La paleta entera vive en once grados de tono, del 206° al 217°: es un solo
  azul en catorce claridades. Eso le da unidad, pero significa que **el color no
  puede crear jerarquía** —si todo es el mismo azul, nada destaca por ser
  azul—. La jerarquía la hacen el tamaño, el peso y el espaciado; el color solo
  separa lo oscuro de lo claro. Antes de agregar un token nuevo conviene
  preguntarse si no hay ya uno que haga lo mismo: `--texto-2` y `--pie-texto` se
  eliminaron por eso, porque eran indistinguibles de `--texto` y de
  `--celeste-sobre-azul`.

  Tres tokens tienen un uso acotado y no son grises de propósito general:

  | Token | Solo para |
  |---|---|
  | `--pendiente` | `[POR COMPLETAR]` y marcadores de foto. Para texto secundario real va `--texto-3`. |
  | `--error` · `--error-fondo` | Algo salió mal. Hoy: el aviso del formulario de certificados. |
  | `--exito` · `--exito-fondo` | Algo salió bien. Hoy: el visto y el recuadro de la confirmación de envío. **Y la etiqueta «INSCRIPCIONES ABIERTAS» de Avisos**, porque el documento pide justo esos dos valores. |
  | `--acento` | **Dónde estás**, y nada más. |
  | `--oro` | **Hoy**: la etiqueta «Hoy», la fecha de la actividad de hoy en «Este mes», y la caja del Evangelio. Es el mismo `#D9A441` de las estrellas de Navidad, y `--navidad-oro` apunta a él. Como fondo lleva texto `--azul` (8,0); como texto solo va sobre `--azul`. **Y el filete de la caja de cambios de Horarios**, con la estrella de su cabecera. |
  | `--oro-fondo` · `--oro-linea` · `--sombra-oro` | **Solo la caja «Cambios de horario» de Horarios**: el fondo de su cabecera, la línea bajo ella y su sombra cálida. El documento de cambios (versión 12) reserva el dorado para ese bloque. |
  | `--adicional` · `--adicional-fondo` | La etiqueta «misa adicional» de un cambio de horario, **y la de «CAMPAÑA» en Avisos**, que el documento pide con los mismos valores. **También el dorado de las cifras y los años de Nuestra parroquia** y la etiqueta «SANTUARIO» de Comunidades: el mockup los pide en dorado, `--oro` sobre blanco da 2,05 y `--acento` es «dónde estás»; `--adicional` da 6,9. Las otras dos etiquetas reutilizan `--azul-medio`/`--celeste-claro` y `--error`/`--error-fondo`, que son exactamente los valores que pide el documento de cambios. |

  `--acento` (`#9C6B2E`) es el **único color cálido del sitio** y la única
  excepción a que todo sea azul. Sale de la fotografía de la propia parroquia:
  las tejas del techo y las llamas de los cirios de las acuarelas. Marca una
  sola cosa —el ítem activo del menú, la pestaña activa y la categoría activa
  del índice— y su fuerza viene justamente de eso: es lo único no azul en la
  pantalla. **Repartirlo por antetítulos o enlaces lo convierte en un segundo
  color de marca y deja de marcar nada**; se probó así y se descartó.

  **No está en el manual de identidad y aun así se queda**: la parroquia lo
  confirmó el 26 de noviembre de 2026, después de ver las tres versiones. Si
  algún día se actualiza el manual, este es el color que habría que agregarle.

  Error y éxito están desaturados a propósito: al lado de este azul, un rojo o
  un verde vivos se leen como un cuerpo extraño. **Sin ellos el formulario no
  comunicaba**: el mensaje de error tenía exactamente el mismo estilo que una
  nota informativa.
- **Clases**: en español, estilo BEM suave — `.templo__nombre`,
  `.ficha--invertida`, `.indice__enlace--activo`.
- **Tipografía**: solo **Nunito Sans** (Google Fonts, OFL). Reemplazó a
  Montserrat el 26 de noviembre de 2026, por decisión de la parroquia: sigue la
  línea de Vatican News, que usa Museo Sans —de pago—, y Nunito Sans es su
  equivalente libre. El documento original está en
  `tipografia-web-nunito-sans.md`; venía escrito para un proyecto Next.js con
  Tailwind, así que **las secciones 2, 3 y 5 no aplican aquí**: este sitio no
  tiene build. Lo que sí aplica —la familia, los grosores, la escala y las
  reglas de redacción visual— está traducido a `sitio.css`.

  **El cuerpo son 16px, no 17.** Se midió el tamaño dominante de las tres
  referencias —Vatican News 15px, Cedarcrest 16, Holy Family 16— y el sitio
  estaba en 18, herencia del público equivocado que este archivo daba por bueno
  hasta noviembre de 2026. Bajó a 16, el secundario a 15 y los rótulos a 13, y
  el sitio pasó de 40,8 a 37,6 pantallas.

  **Dos excepciones a 17px, y tienen motivo medido**: `.acceso p` y
  `.texto-tarjeta` viven en columnas estrechas, y a 16 su línea bajaba a
  47–53 caracteres, por debajo del rango cómodo. (Eran tres hasta que
  `.aviso-tarjeta` se fue con la portada vieja.)

  **Bajar el cuerpo obliga a acotar la medida.** Hay `max-width: 32em` en el
  texto de lectura y 34em en `.aclaracion`, que va en 15px y por eso necesita
  más em para la misma línea. Hoy el sitio está entre 55 y 73 caracteres por
  línea, con 67 de media, y ningún párrafo pasa de 75.

  **No usar la unidad `ch`**: mide el ancho del glifo «0», que en Nunito Sans
  vale 0,6em, así que `68ch` daban 652px. En noviembre de 2026 había ocho
  reglas con `ch` y cuatro de ellas —`.bajada`, `.categoria__bajada`,
  `.ficha__descripcion` y `.exito p`— llevaban su propia `max-width` **por
  debajo** de la regla general y con la misma especificidad, así que la
  anulaban sin que se notara. Si se agrega un selector a esa regla, revisar
  que no tenga otra `max-width` más abajo.

  **Y medir la línea bien, que es donde se falló dos veces seguidas.** Contar
  el total de caracteres y dividirlo entre el número de líneas **siempre da de
  menos**, porque la última línea casi nunca está llena: así salió un «65 de
  media» cuando la cifra real era 84. Lo que hay que contar son los caracteres
  de una línea llena, recorriendo el texto con un `Range` hasta que el rectángulo
  salta de fila:

  ```js
  const r = document.createRange(); r.setStart(nodo, 0);
  for (let i = 1; i <= nodo.textContent.length; i++) {
    r.setEnd(nodo, i);
    const rc = [...r.getClientRects()].filter(x => x.width > 0);
    if (rc.length > 1 && rc[rc.length-1].top > rc[0].top) return i - 1;
  }
  ```

  **Grosores: 300, 400, 600 y 700.** No hay 200 ni 500, y no se piden al CDN.
  El contraste lo da el grosor, no una segunda familia.

  | px | Peso | Interl. | Rol | En móvil |
  |---|---|---|---|---|
  | 44 | 300 + `<strong>` 700 | 1.1 | Título mayor: hero y portada de sección | 32 |
  | 32 | 300 | 1.2 | Título de sección | 26 |
  | 24 | 600 | 1.25 | Cifra destacada: hora de Misa, dato grande | 22 |
  | 21 | 700 | 1.25 | Título de tarjeta, de ficha, de templo | 19 |
  | 21 | 300 | 1.35 | Frase destacada: franja del 1 %, bajada del hero | 19 |
  | 20 | 300 *itálica* | 1.35 | Cita | 18 |
  | 16 | 400 | 1.65 | **Cuerpo** | 16 |
  | 15 | 600 | 1.4 | **Menú** | 17 |
  | 15 | 400 | 1.65 | Contenido secundario: aclaraciones, ayudas, subtítulos | 15 |
  | 13 | 600 | 1.4 | Dato, etiqueta y botón | 13 |
  | 13 | 600 | 1.4 | **Antetítulo** · `letter-spacing: .25em` | 12 |
  | 13 | 400 | 1.5 | Solo accesorio: crédito del pie y marcadores de foto | 13 |

  **Los botones también van en 15px, no en 13.** Un botón no es una
  etiqueta: es lo que hay que pulsar, y a 13 junto a un cuerpo de 16 se leía
  como un pie de foto. Cayó en el mismo arrastre que el menú, cuando el cuerpo
  bajó a 16 y todos los 14px del sitio pasaron a 13 de una pasada. Y había un
  efecto colateral que nadie vio: **`.boton--pequeno` quedó midiendo MÁS que
  el botón normal**, porque se quedó en los 14 de cuando la base eran 14. Con
  la base en 15 vuelve a ser más chico. `.boton--grande` subió de 17 a 18.

  **El menú va en 15px y no en los 13 del resto de los rótulos.** Quedó en 13
  por arrastre cuando el cuerpo bajó a 16 y todos los 14px del sitio pasaron a
  13 de una pasada: el menú se fue con ellos aunque no es un rótulo, es la
  navegación. Las referencias lo tienen bastante más grande —Vatican News en
  18/500, Cedarcrest en 16/400—, y 15 en peso 600 queda ópticamente cerca de
  ese 16/400. (Las cuentas de ancho que traía esta línea quedaron viejas al
  pasar el menú a ocho botones: hoy la fila mide 843px y el quiebre está en
  1024. Ver el apartado del menú, más arriba.)

  **La única excepción al peso 300 es `.banda-patrona h2`**, que va en 600. La
  parroquia pidió dos veces que ese título fuera más grueso, primero con
  Montserrat y otra vez con Nunito Sans: sobre la fotografía un 300 cuesta de
  leer. Su `<strong>` sigue en 700, así que las dos mitades casi no se
  distinguen; se aceptó a cambio de que el título se lea.

  **Las mayúsculas sostenidas quedan solo en el antetítulo.** El menú, los
  botones, las pestañas y todos los rótulos van en minúscula normal, y sin
  `letter-spacing`. **Eso solo encogió el menú de 1076px a 821px**, que es la
  razón por la que la fila de entonces cabía holgada; el recuento de botones
  que seguía a esta frase quedó viejo y se quitó.

  El `letter-spacing` solo sobrevive en tres sitios: el antetítulo (`.25em`),
  los títulos mayores (`-.01em`) y los dos lockups de marca.

  **La etiqueta de estado (`.estado`) es la excepción a las dos reglas**:
  va en mayúsculas y con `.04em`, porque así la pide el documento de
  cambios del 5 de diciembre de 2026 —«HORARIO ESPECIAL», «MISA
  ADICIONAL», «SUSPENDIDA»—. Ver el apartado del registro. **La fecha de
  un aviso de la portada (`.aviso-inicio__fecha`) es la otra**, por el
  mismo documento: 13px/700 en mayúsculas con `.04em`. Lo mismo vale en
  `avisos.html` para los rótulos HORA / LUGAR de `.aviso__filas` y la
  fecha sobre la imagen (`.aviso__sello`). **`.aviso__fecha` ya no**: desde
  las tarjetas parejas es el «cuándo y dónde», en 15px/700 y minúscula.

  `body` lleva `font-variant-numeric: lining-nums tabular-nums`, para que los
  horarios y los teléfonos queden alineados en columna.

  **El documento es referencia, no ley**, y donde choca con lo que ya estaba
  medido gana lo medido. Dos casos concretos:

  - Su «nota y texto secundario» en **13px** se subió a **17px** donde el texto
    es contenido real —`.aclaracion`, `.campo__ayuda`, `.ficha__subtitulo`,
    `.formulario__nota`—, porque el mínimo de 17px del cuerpo es un requisito
    de la parroquia y ahí dentro no hay notas al pie sino frases como «Si aún
    no estás bautizado, puedes prepararte…». Los 13px quedan para el crédito
    del pie y los marcadores de foto.
  - Su paleta (sección 3) **no se aplicó a los textos**: ver el apartado de
    colores. El celeste y el azul medio que propone no alcanzan el mínimo AA.

  **Pendiente del documento:** su sección 1 dice que el logotipo es siempre la
  imagen SVG oficial (símbolo + nombre) y que el nombre de la parroquia nunca se
  reescribe en Nunito Sans. Hoy la cabecera y el pie sí lo escriben como texto
  al lado del dibujo. Falta que la parroquia entregue ese SVG.

  **Íconos**: los 26 dibujos de Phosphor Thin, pero **ya no por CDN**: van
  como símbolos SVG dentro de cada página, entre `<!-- ICONOS -->` y
  `<!-- /ICONOS -->`. Costaban **160 KB** de hoja de estilo y tipografía para
  26 dibujos; el sprite son **4,8 KB comprimidos por página**. El punto de
  equilibrio está en 34 páginas visitadas, así que solo saldría peor para
  alguien que recorriera el sitio dos veces y media seguidas.

  El `<i>` se conserva a propósito —`<i class="ico"><svg><use href="#i-church">`—
  para no tocar las dieciséis reglas de CSS que ya le daban tamaño y color.
  El SVG de dentro mide 1em, así que hereda el `font-size` de siempre.

  *(La regla `.badge > svg` se retiró el 5 de diciembre de 2026 con los
  dibujos a mano de Sacramentos. Lo que sigue explica por qué llevaba el `>`,
  y vale si vuelve.)*

  **`.badge > svg` lleva el `>` a propósito, y quitarlo borra seis íconos.**
  Esa regla viste los dibujos hechos a mano —los anillos, el cirio, la
  paloma— con `fill: none; stroke: #fff; stroke-width: 8`. Los del sprite
  cuelgan de un `<i class="ico">` dentro del mismo badge, así que sin el `>`
  la regla también los alcanzaba: el relleno lo salvaba `i.ico svg`, que
  gana por peso, pero **`stroke` no lo pisaba nadie**. Y como el trazo de
  Phosphor Thin mide exactamente 8 sobre 256, el contorno blanco se comía la
  línea entera y el ícono quedaba blanco sobre tarjeta blanca: se veía un
  fantasma. Afectaba a las seis tarjetas de acceso de la portada y a los
  badges de Sacramentos y Servicios.

  **Y enseña qué hay que medir**: el tamaño, el color de relleno y que el
  símbolo exista no bastan. Un ícono se puede borrar sin cambiar de tamaño ni
  de relleno, solo con un `stroke` heredado del grosor de su propio trazo.
  La comprobación tiene que mirar también `stroke` y `fill: none`.

  **El JavaScript también inyecta íconos, y se quedaron atrás.** La migración
  al sprite tocó solo el HTML, así que cuatro `<i class="ph-thin ph-…">` de
  `sitio.js` sobrevivieron sin tipografía detrás: el reloj y el alfiler de la
  ventana de detalle del calendario y, peor, **la equis de cerrar de las dos
  ventanas modales**, que dejó un botón vacío. La comprobación de los 403
  íconos no lo vio porque contaba los de las páginas, no los que se crean al
  pinchar. Ahora `herramientas/iconos.py` lee también `assets/js/*.js` y avisa
  si encuentra una clase `ph-`.

  **Y el CSS se quedó atrás en un sitio más, que tardó un día en verse.** El
  botón del menú en el teléfono lleva dos íconos, la hamburguesa y la equis, y
  las tres reglas que los turnaban apuntaban a `.ph-x` y `.ph-list`. Sin esas
  clases no acertaban a nada, así que **el botón enseñaba los dos a la vez, en
  las trece páginas y en todo ancho de teléfono**. Hoy el HTML los distingue
  con `.menu__ico-abrir` y `.menu__ico-cerrar`. La comprobación de íconos no
  lo vio porque mira que existan, que se vean y que no los borre un trazo
  heredado; **un par que se turna hay que medirlo distinto: que en cada estado
  uno de los dos esté escondido.**

  **Y se retiran los que dejan de usarse.** Al pasar el reglamento a una
  ventana, su lista de seis puntos con ícono se convirtió en texto numerado y
  dejó sin uso `flame`, `house-line`, `microphone`, `plant` y `prohibit`: 2,6
  KB de los 13,3 del sprite, en las trece páginas. Son 21 íconos y el sprite
  pesa **3,8 KB comprimidos** en vez de 4,7. `iconos.py` los lista como «sin
  usar» y basta con borrar su SVG de `herramientas/iconos/` y volver a
  correrlo; si alguna vez hacen falta, `--traer` los baja otra vez.

  **Para agregar un ícono:**

  ```bash
  python3 herramientas/iconos.py --traer nombre-del-icono
  python3 herramientas/iconos.py
  ```

  El primero lo baja del paquete oficial a `herramientas/iconos/`; el segundo
  reescribe el sprite en las trece páginas y avisa si alguna usa un ícono que
  no está guardado.
  Varias excepciones, todas porque Phosphor no tiene el glifo. **Dibujadas
  aquí, en SVG en línea** con el mismo trazo de 8 sobre un `viewBox` de 256: el
  calendario-con-reloj del horario de Secretaría en la cabecera, los **anillos**
  de Matrimonio —que usan una máscara para abrir el hueco donde uno cruza al
  otro— y el **cirio** de Bautismo. **Los anillos y el cirio se retiraron el
  5 de diciembre de 2026** con los badges de Sacramentos, igual que la paloma
  y el cáliz: hoy solo queda el calendario-con-reloj.

  **Entregadas por la parroquia**: el ostensorio de Adoración
  (`assets/img/icono-adoracion.png`, que reemplaza al badge entero) y el
  **cáliz** de Primera Comunión (`icono-primera-comunion.png`, que va dentro del
  badge con `.badge__dibujo`). Los dibujos llegan como línea oscura sobre
  blanco y hay que convertirlos: recortar a la caja del dibujo, engrosar el
  trazo —el suyo es unas cuatro veces más fino que el de Phosphor y a 38px
  desaparece— y guardarlo en blanco con transparencia. El script está en el
  historial del commit que los incorporó.

  Si hace falta otro ícono compuesto, seguir estos patrones antes que mezclar
  familias.

  La **paloma de Confirmación** es la quinta excepción y llegó dibujada desde la
  parroquia, en un SVG que traía un texto al pie: se recortó ese texto, se
  normalizó el trazado a un `viewBox` de 256 y se centró. Es un contorno
  *relleno*, no un trazo, y su línea es más fina que la de Phosphor, así que a
  tamaño de ícono se desvanecía. Se corrige con `.badge svg.paloma`, que le
  agrega `stroke` para engrosarla y le da un 69 % del badge en vez del 55 %,
  porque es una figura ancha y con mucho aire. *(Retirada el 5 de diciembre
  de 2026 con los badges de Sacramentos: la ficha lleva la acuarela.)*
- **Esquinas: `--radio`, hoy 6px.** Esta línea decía «sin `border-radius` en
  tarjetas ni botones», heredado del documento de tipografía, y **era falso
  desde hacía tiempo**: el CSS aplica `var(--radio)` en 23 reglas. Corregido el
  29 de noviembre de 2026 al comprobarlo. El redondeo se cambia en un solo
  sitio, el token. Los círculos perfectos de los badges van aparte.
- **Interacción.** El movimiento es corto, con una sola curva
  (`var(--curva)`), y siempre dentro de `prefers-reduced-motion`. Hay cuatro
  gestos y no más: las tarjetas suben 3px con sombra más alta al pasar por
  encima, la foto de un aviso hace un zoom del 4 %, las piezas aparecen al
  entrar en pantalla, y el menú se queda fijo arriba al despegarse.

  **El revelado lleva red de seguridad y hay que conservarla.** Esconde las
  piezas con `opacity: 0` hasta que el observador las ve; si ese observador no
  dispara, el contenido se queda invisible y la página está rota. Por eso: lo
  que ya está a la vista al cargar no se esconde nunca, y a los 2,5 segundos se
  muestra todo pase lo que pase. Una animación que no ocurre es un detalle;
  contenido que no aparece, no.

  **`.pagina` lleva `overflow-x: clip`, no `hidden`.** Los dos cortan igual lo
  que se sale de ancho, pero `hidden` convierte al elemento en contenedor de
  scroll y eso anula el `position: sticky` del menú. Fue exactamente lo que
  pasó al montarlo.

- **El papel es el crema del arzobispado, `#F8F4EE`.** Hasta el 29 de
  noviembre de 2026 era el arena `#F1EBE0`. La parroquia prefirió el del
  arzobispado tras verlos juntos, y los números acompañan: el cuerpo sube de
  6,57 a **7,11**, el gris de las aclaraciones de 4,32 a **4,68** y el
  separador `--papel-linea` se ve más, de 1,38 a **1,49**. Lo que se pierde es
  el canto de las tarjetas blancas, que baja de 1,19 a **1,10**: por eso la
  tarjeta se apoya en la sombra y no en el salto de tono, y por eso **no se
  puede quitar la sombra de las tarjetas** sin que se fundan con la página.

  El valor salió de medir su hoja de estilo, no de mirar una captura: su
  `body` va en `#FBFAF8` y sus secciones en `#F8F4EE`, muchas veces como
  degradado `180deg` entre los dos. Se tomó el de las secciones. De paso
  confirmó el azul: el suyo es `#0A1628` y el nuestro `#0A1729`.

- **Línea fina entre secciones, pero solo donde hace falta.** Va entre dos
  secciones que comparten fondo, que es donde no se ve dónde termina una y
  empieza la otra: `.portada-seccion + .bloque` y dos `.bloque` seguidos. Si
  la de arriba es una banda de color o una fotografía, **el canto ya está
  ahí** y una línea encima sería un segundo borde sobre el mismo sitio; de
  ahí los `:not(.bloque--blanco):not(.bloque--celeste)`.

  Esos `:not()` también sirven para ganarle en peso a
  `.bloque + .bloque { padding-top: 0 }`, que es la regla que pega las dos
  secciones y que aquí hay que deshacer: una línea pegada al texto de abajo
  no separa, aprieta. El color es `--papel-linea`, el filete que va sobre la
  página; `--borde` es el de dentro de las tarjetas blancas y aquí se
  perdería.

- **Al cambiar el fondo hay que volver a medir el contraste.** Pasar la página
  de blanco a arena rompió tres cosas en silencio, porque todo estaba medido
  contra blanco: las aclaraciones caían a 4,32, el `[POR COMPLETAR]` a 2,65 y
  **siete separadores quedaban en 1,00 sobre el arena, es decir invisibles**
  —los de Capillas, las pestañas, la línea de tiempo y el encabezado de
  categoría—. Por eso existe `--papel-linea`: la línea que va sobre la página,
  distinta de `--borde`, que va dentro de las tarjetas blancas. Si algún día
  cambia `--papel`, se repite la medición de los dos tokens y de los siete
  selectores.

- **Ya no queda ningún marcador rayado.** Eran once y se fueron todos: cuatro en
  Capillas y Horarios, tres en Sacerdotes, el resto antes. Mientras no llegue la
  fotografía, la ficha va sin imagen —`.capilla--sin-foto`,
  `.sacerdote--sin-foto`—. Un recuadro a rayas al lado de fichas con foto real
  se lee como una imagen rota, y sobre el arena, siendo azul frío, peor todavía.
  **No reintroducirlos.**

- **El espacio manda: antes de dejar algo en una sola columna, preguntarse si
  cabe en dos.** Es una regla que pidió la parroquia el 29 de noviembre de
  2026, con el reglamento de la sala velatoria como ejemplo: seis puntos
  cortos, uno debajo de otro, dentro de un bloque a todo el ancho. Medían
  580px y obligaban a desplazarse para leer seis frases que caben de un
  vistazo; en dos columnas son 285.

  Para eso están `.ayuda-lista--dos` y `.datos-icono--dos`, y
  `.datos-icono--tres` para lo que de verdad es una línea corta: los cinco
  datos de Secretaría en la ficha de funerales ocupaban tres filas de dos,
  con la mitad de la última vacía; en tres son dos filas y el bloque bajó de
  130 a 91px. Su corte está en **1100px**, no en 760, y su regla **va después
  del bloque de 760**, que también fija `--tres` en dos columnas: los dos
  pesan igual y gana el que va después. Escrito al revés se queda en dos
  columnas a cualquier ancho, que es lo que pasó al montarlo. **Dos columnas
  fijas, no `auto-fit`**: con un mínimo de 300px, a 1440 salían tres columnas
  y la línea bajaba a unos 40 caracteres. Bajo 760px vuelven a una.

  Dos trampas, las dos ya pisadas:

  - El filete separa **filas**, y con dos columnas «el anterior» ya no es «el
    de arriba»: `li + li` le ponía borde al primero de la columna derecha. Se
    le quita a los dos primeros con `:nth-child(-n + 2)`, y **tiene que ser
    así y no con una regla de menos peso**: `.ayuda-lista--dos li` lleva una
    clase y un elemento, y pierde contra `.ayuda-lista li + li`, que lleva una
    clase y dos. Escrito al revés, el filete desaparece entero.
  - Si se vuelve a `auto-fit`, el mínimo va como `minmax(min(300px, 100%),
    1fr)`. Con `minmax(300px, 1fr)` a secas, en un hueco más angosto que 300px
    la columna se queda en 300 y desborda: pasó en el teléfono, dentro del
    recuadro celeste del velatorio, y sacó la ficha entera 25px de la pantalla.

  No vale para cualquier lista: las de dentro de una tarjeta —las pastorales,
  las fichas de sacramentos— se quedan en una columna, porque ahí la columna
  ya es estrecha.

- **Densidad de scroll: medir antes de apretar.** Se hizo una pasada completa y
  el reparto es claro: en Horarios y Sacramentos **las imágenes son el 63–68 %
  del alto**; en el resto manda el texto. Apretar el padding de sección y el
  relleno de todas las tarjetas aportó **apenas un 2 %**. El sitio no tiene
  grasa de maquetación, tiene contenido, así que a partir de aquí recortar
  márgenes empieza a recortar legibilidad.

  Lo que sí funcionó: **bajar la foto de las tarjetas de templo de 46/30 a
  46/18** —se llevaba 438 de los 723px de la tarjeta, para tres líneas de
  texto— que dejó Horarios un 13 % más corta. Y, más tarde, quitarla del
  todo: ver el apartado de Horarios. La lección de las dos veces es la
  misma, **la fotografía es lo que pesa**, y conviene preguntarse si aporta
  algo que no esté ya en otra página. Y quitar repeticiones: el dato de
  inscripción estaba cinco veces en Sacramentos, además de la barra superior y
  de la bajada de esa misma página.

  **Comunidades pasó a una rejilla de tres el 5 de diciembre de 2026**, con
  el punto 21 del documento de cambios. Hasta entonces esta línea decía «se
  queda a todo el ancho, una comunidad por fila; no reintentarlo», y era
  decisión de la parroquia; el documento de cambios es posterior y la
  revierte. Ver el apartado «Nuestra parroquia».

- **La parroquia va primera en Comunidades, y no es una séptima comunidad.**
  Entró el 3 de diciembre de 2026, a petición de la parroquia, y lo que lo
  decidió fue algo que apareció solo: al enlazar los siete templos del aviso
  de Navidad, seis fueron a su ficha de Capillas y el séptimo tuvo que irse a
  una caja de Horarios. **Siete nombres y dos destinos** es la página diciendo
  que faltaba una ficha.

  **Con la ficha, dos enlaces cambiaron de destino**: el nombre de la
  parroquia en el aviso de Navidad y en el calendario ya no va a Horarios sino
  a `capillas.html#cap-parroquia`, y **la caja ancha de Horarios ya enlaza**.
  Si alguna vez se quita la ficha, hay que deshacer esos dos enlaces:
  quedarían apuntando a un ancla que no existe.

- **Un nombre que llega de dos maneras**: la parroquia escribe a veces
  «Capilla Los Sagrados Corazones», y es la misma que el sitio llama
  **«Capilla Sagrado Corazón de Jesús y María»** (`cap-sagrado-corazon`).
  Confirmado el 3 de diciembre de 2026, al publicar las Misas de Navidad.
  **En el sitio va siempre el nombre largo**; si llega en la forma corta, se
  traduce, no se crea una comunidad nueva.

- **Ojo con la procedencia de las fotos.** La del Sagrado Corazón llegó a la
  parroquia de terceros y hay motivo para dudar de que la tomara alguien: las
  tres versiones que se recibieron muestran el mismo lienzo de la Jornada
  Nacional de la Juventud **de 2023**, y la primera traía «© 2025 Google»
  repetido encima, es decir, era Street View. Se advirtió dos veces y **la
  parroquia decidió publicarla igual**; es su sitio y su riesgo. Si algún día
  llega una foto propia, conviene reemplazarla. El metadato no sirve para
  distinguirlas: las dos llegaron en PNG y ninguna conserva EXIF.

- **La portada se rehízo el 5 de diciembre de 2026** según el documento de
  cambios, y con eso se fueron el ritmo de superficies, la franja del 1 %
  con el banner de la campaña, los seis accesos «Horarios y contacto» y la
  franja del Evangelio. Ver el apartado «La portada», más abajo. **Las
  lecciones que dejaron siguen valiendo**: antes de darle color a un bloque
  que no se separa, comprobar que tiene encabezado; la hora se queda en
  24px; y en un `flex-direction: column` el `flex-basis` pasa a ser alto.
  Las clases `.acceso*` siguen en el CSS porque Horarios las usa en sus
  cajas de «Otros horarios».

- **Los avisos caducan, y nadie avisa.** En noviembre de 2026 el sitio seguía
  anunciando la kermés del 13 de septiembre en la barra de las doce páginas,
  en la portada y en Avisos, más una inscripción de pymes cerrada el 11 de
  septiembre. Al quitar un aviso hay que mirar **los tres sitios**: la barra
  (`herramientas/aviso-barra.py`), la tarjeta de la portada y la ficha de
  `avisos.html`. **Desde el 5 de diciembre de 2026 la portada se retira
  sola**: cada aviso lleva `data-registro` o `data-hasta`. Ver «La portada».

- **El fondo lleva grano, no líneas.** `.pagina` combina el arena con un ruido
  fractal en SVG al 5,5 % de opacidad. Un plano liso se lee frío por más cálido
  que sea el tono, pero **la primera versión usaba líneas finas y se veían como
  rayas**: lo que funciona es una textura sin dirección. Se probaron cinco
  fondos —liso, grano, puntos, degradado y líneas— y la parroquia eligió el
  grano. Va embebido en el CSS, así que no cuesta una petición.

- **La cabecera en móvil está apretada a propósito.** Ocupaba 280px, el 34 % de
  la pantalla, antes de que empezara el contenido; se bajó a 226px, y hoy
  vuelve a 270 **solo mientras dure el vestido navideño**, porque la
  parroquia pidió ver el pesebre también en el teléfono: ver el apartado de
  Navidad. Medida sin Navidad, la cabecera son 207px en un iPhone de 375. El teléfono
  sale de la barra en el teléfono —está en la tarjeta «Comunícate» y completo en
  el pie—, el logo baja a 50px y la fila del menú a 52px, que sigue sobre el
  mínimo táctil de 44. **No quitar la palabra «Menú»**: va en la misma fila que
  la hamburguesa, no ahorra un solo píxel de alto, y el botón solo con el ícono
  se entiende peor.

- **La barra superior tiene dos mitades y cada una tiene su dueño.** La
  izquierda —el horario de Misa— la reescribe sola la franja del registro
  desde el 5 de diciembre de 2026, con el cambio de horario más cercano:
  ver el apartado del registro. La derecha —la campaña— sigue siendo de
  `aviso-barra.py`, y se retira sola cuando la franja la empuja a una
  segunda fila (`.barra-superior--apretada`). **Una celebración no se pone
  con `aviso-barra.py`**: se pone en el calendario y la barra la encuentra.

- **El aviso de la barra superior se cambia con una herramienta**, no a mano.
  Hoy dice «Campaña Caja Navideña · hasta el 22 de diciembre» y **hay que
  quitarlo el 22 de diciembre**.

  La herramienta estuvo rota desde la migración al sprite y nadie lo vio
  porque la barra llevaba meses sin aviso: ponía `<i class="ph-thin
  ph-calendar-dot">`, una clase de la tipografía de Phosphor que salió del
  sitio en noviembre de 2026, así que habría dejado un ícono fantasma en las
  trece páginas. Y solo sabía **reemplazar** un aviso existente, no
  insertarlo donde no había ninguno, de modo que con la barra vacía no hacía
  nada. Arreglada el 30 de noviembre: usa el símbolo del sprite y se ancla al
  comentario del hueco.

  **En el teléfono el aviso es caro.** La barra pasa de 71 a 110px y la
  cabecera entera a 309, el 38 % de una pantalla de 812. Son 110 porque el
  texto se parte en dos líneas: la parroquia pidió el 1 de diciembre de 2026
  que dijera «Campaña Caja Navideña» y no solo «Caja Navideña», y esa palabra
  cuesta 19px de alto en el teléfono (con el rótulo corto eran 91). **Antes
  de alargar el aviso de la barra conviene medir el teléfono**, que es donde
  se nota. Y es otra razón para sacarlo a tiempo.

  ```bash
  python3 herramientas/aviso-barra.py "Misa de Navidad · 24 de diciembre 20:00" "avisos.html#aviso-navidad"
  python3 herramientas/aviso-barra.py --quitar
  ```

  Está repetido en las doce páginas, que es exactamente cómo se termina con un
  aviso de septiembre en noviembre.

- **La foto de la asamblea ya no lleva el velo blanco al 30 %.** Sigue en
  la portada del 1 % (`uno-asamblea.jpg`), y en la de Inicio la reemplazó
  otra: ver el párrafo siguiente. Lo que el velo enseñó sigue siendo
  cierto: **para calmar una foto ruidosa se aclara, no se desatura**.

- **«Aquí hay un lugar para ti» tiene foto propia desde el 5 de diciembre
  de 2026**: `comunidad-inicio.jpg` (1448×1086) y `-movil.jpg` (900×675),
  una celebración dentro del templo —el sacerdote, un acólito y un grupo
  de mujeres con delantales rojos—, entregada por la parroquia. Lleva el
  degradado que pide el documento de cambios: blanco hacia el texto,
  transparente hacia el otro lado. Hasta ese día usaba la asamblea del 1 %,
  una franja de 1600×506 que en esa caja perdía más de la mitad del ancho. **El
  `alt` describe la escena y no nombra al grupo**: no se sabe cuál es, y
  no se inventa.

- **Visor de fotografías.** Cualquier `<img class="ampliable">` se abre en
  grande. El `alt` hace de pie de foto, así que no se escribe el texto dos
  veces —y eso es un motivo más para que el `alt` describa de verdad—. Se
  cierra con Escape, con el botón o pinchando fuera, y devuelve el foco a la
  foto de origen. **No ponérselo a la foto de una tarjeta de aviso**: esa
  tarjeta entera ya es un enlace y el clic tiene dueño.

  **Abre el `src`, no el `currentSrc`**: con `srcset` el teléfono baja la
  versión angosta, y ampliar esa sería ampliar la chica. El `src` es siempre
  la grande. Y cerrado lleva `visibility: hidden`, no solo `opacity: 0`: así
  estuvo hasta el 5 de diciembre de 2026 y su botón «Cerrar», transparente,
  era la última parada del tabulador en toda página con fotos.

- **Versionado de los assets.** `sitio.css` y `sitio.js` se enlazan con `?v=`
  más el hash de su contenido. Sin eso, quien ya visitó el sitio puede seguir
  viendo el CSS viejo durante días, porque nada le dice al navegador que
  caducó. **Correr `python3 herramientas/versionar-assets.py` antes de cualquier
  commit que toque esos dos archivos**; la versión se calcula sola.
- En hover de menú y pestañas se engruesa con `text-shadow`, **nunca** con
  `font-weight`: cambiar el peso mueve el layout.

## La portada

**Se rehízo el 5 de diciembre de 2026, con el documento de cambios** (fase
2, puntos 2, 3, 4, 7, 9, 10 y 11). El orden es:

1. **Hero** (`.hero`): fotografía con un velo de papel en diagonal y el
   horario de siempre, con la línea «Templo parroquial · Av. Balmaceda 1596».
2. **Tres cajas** (`.cajas-inicio`) que montan sobre el canto del hero:
   Confesiones, Secretaría y el Evangelio del día.
3. **Avisos** (`.avisos-inicio`): uno destacado a lo ancho y hasta tres
   breves en una fila debajo. Ver «Los avisos de la portada, más bajos».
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
8. **Secretaría** (`#contacto`): horario, teléfono, correo y cómo llegar.
   La caja «Secretaría» de arriba salta aquí.

**Salieron de la portada** la franja del Evangelio, la franja del 1 % con su
banner, los seis accesos «Horarios y contacto» y la rejilla vieja de avisos.
Con los accesos se fue la Adoración de la portada; sigue en Horarios.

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

### Los avisos de la portada, más bajos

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

## 1% a mi Iglesia

**Se rehízo el 5 de diciembre de 2026 con el punto 16 del documento de
cambios**, con la identidad de la campaña —la de la caja del 1 % de la
portada, los tokens `--uno-*`—. De arriba abajo: la portada con la
asamblea y los dos botones de la campaña (`.boton-uno`, rojo y blanco con
filete dorado); la franja amarilla con el sello de 136px (96 en el
teléfono); «En qué consiste» al lado de «Tu aporte nos ayuda a» en cuatro
tarjetas con ícono rojo; «Cómo aportar» en dos pasos; los datos para
transferir sobre el papel de la campaña, y «¿Tienes dudas?».

**Los textos son los de la parroquia**, no los del mockup, salvo tres
destinos acortados para caber en una tarjeta. Salió la frase destacada en
celeste del medio, que el documento no trae.

**«Copiar todos los datos»** es el mismo `activarCopiar()` de la Caja
Navideña, con `data-copiado` para que el botón diga «✓ Datos copiados». El
visto no se lee en voz alta: la región viva lo quita.

**El ancla es `#transferir`, como pide el documento, y `#transferencia`
sigue existiendo** en la lista de datos: la enlazan la portada, Avisos y los
enlaces ya compartidos. **Ojo: esta cuenta es la del 1 %, no la de la Caja
Navideña.**

**El RUT de la cuenta es 81.779.306-1**, entregado por la parroquia el 5
de diciembre de 2026 (el dígito verificador cuadra). **Falta si hay que
mandar comprobante**, y no se enseña: el mockup lo dibuja con corchetes;
aquí va como `FALTA` y en `PENDIENTES.md`.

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

## El pie

Cuatro columnas desde el 5 de diciembre de 2026 (punto 23): **la marca**
(logo, nombre, la línea de la Arquidiócesis e Instagram), **Información de
contacto**, **Nuestra parroquia** —sus cuatro páginas— y **En el sitio**,
que es el resto de la navegación. Debajo, la línea de crédito.

**«Comunidades» salió de «En el sitio»** al entrar la columna de Nuestra
parroquia, que es donde vive. Y **«1% a mi Iglesia» va en `--oro` y
subrayado** (`.pie__uno`): sobre `--azul` da 8,0, y el subrayado es para que
el color no sea lo único que lo distinga.

**La columna de la marca es la más ancha** (`1.5fr`): el nombre tiene que
caber en una línea al lado del dibujo y pide unos 265px. Con las cuatro
columnas parejas se partía en «Nuestra Señora de / Lourdes». **Bajo 1180px
el pie pasa a dos por dos**, y bajo 760 a una columna con los enlaces en
dos.

**La columna de Instagram se eliminó el 29 de noviembre de 2026.** Se llamaba
«Redes sociales» y gastaba 388px de ancho y 212 de alto para **un solo
enlace**. Instagram bajó con la marca, que es donde le corresponde —es
identidad, no una sección—.

**Los enlaces del pie eran los únicos del sitio por debajo del mínimo táctil.**
Medían 26px de alto cuando la parroquia pidió 44, y son justo los que más se
pulsan desde un teléfono: tocar el número para llamar, tocar la dirección
para abrir el mapa. Se agrandan con **relleno vertical y no con
`min-height`**: el enlace tiene que seguir siendo `inline-block` para que el
correo pueda partirse por su `<wbr>`, y un `min-height` sobre un elemento en
línea no hace nada. El hueco de la lista baja de 14 a 2px, porque ahora
separa el relleno. Hoy los doce enlaces miden exactamente 44.

El precio es que en el teléfono el pie pasó de 673 a 911px con la primera
navegación, y a **1.144px** con la columna de Nuestra parroquia: casi una
pantalla y media en un teléfono de 812. Se aceptó a cambio de tener los
enlaces al alcance abajo, donde el menú queda lejísimos. Si molesta, lo
primero que se toca es el relleno táctil, no la navegación.

**El pie es idéntico en las trece páginas** y conviene que siga siéndolo: se
comprueba con un hash del bloque `<footer>` de cada una.

## Reglas de redacción que pidió la parroquia

- **Ningún precio se publica.** Ni aranceles, ni valores, ni «desde $…»,
  venga el dato de donde venga —incluso de un documento oficial de la
  parroquia, como el reglamento de la sala velatoria, que trae los valores de
  24 y 48 horas—. Se dice **qué** hay que pagar y **cuándo**, y que el valor
  se consulta en la Secretaría; el monto, nunca. Lo pidió la parroquia el 29
  de noviembre de 2026. Decir que algo **no** tiene costo sí se puede —las
  intenciones por los enfermos—, porque eso no es un precio.

  **La excepción son las campañas con fecha de término.** El aviso de la Caja
  Navideña publica los $25.000 que vale una caja, autorizado por la parroquia
  el 30 de noviembre de 2026. El motivo de la regla es que un precio en una
  página web envejece solo; una campaña que termina el 22 de diciembre se va
  con el aviso. **No extender la excepción a un servicio permanente**, que es
  justo lo que la regla vino a impedir.
- **«Parroquia», nunca «parroquia matriz».** Es una sola parroquia con un
  santuario y cinco capillas; la distinción entre ellos se mantiene, pero sin
  esa palabra.
- **Los días van en plural** cuando el horario se repite cada semana:
  «Sábados 19:00 hrs.», «Domingos 11:00 hrs.». En español solo cambian sábado y
  domingo; lunes a viernes son invariables. Los rangos se dejan como están
  («martes a sábado»), porque «martes a sábados» no es correcto. El singular se
  reserva para una celebración con fecha propia: «Domingo 13 de septiembre».
- **El sacramento se llama «Reconciliación · Confesión»**, en el menú, en la
  ficha y en las tarjetas de Inicio y Horarios.
- **«Unción de los enfermos»**, con minúscula en «enfermos».
- En las fichas de sacramentos con catequesis el campo es **«Duración de la
  catequesis»**, no «Destinatarios» ni «¿A quién está dirigido?». La edad y las
  condiciones para participar van en «Requisitos».
- Unción y Reconciliación **no llevan** Destinatarios, Requisitos ni Documentos.
- Las fichas de pastorales **no llevan** frecuencia de reunión, actividades ni
  cantidad de integrantes.
- Las capillas **no publican horario de atención**, solo el de la Santa Misa.

## Datos con ícono

Todo dato de contacto o de horario va acompañado de su ícono, siempre el mismo:

| Dato | Ícono |
|---|---|
| Días de atención | `ph-calendar-blank` |
| Horas | `ph-clock` |
| Dirección | `ph-map-pin` |
| Teléfono | `ph-phone` |
| Correo | `ph-envelope-simple` |
| Coordinador o coordinadora | `ph-user` |

La estructura es `.datos-icono`, una lista donde cada `<li>` lleva el ícono y un
`<span>`. Está en Horarios, Sacramentos, Servicios, Certificados y Pastorales:
**si se agrega un bloque de contacto nuevo, usar esa misma lista.** Los días y
las horas van en líneas separadas, cada una con su ícono.

`.aclaracion` es la nota que acompaña a un dato: un punto más chica y en gris
medio. Con `--cursiva` para la aclaración de la Misa de San Carlo Acutis.

## Contenido pendiente

**Lo que falta no se enseña.** El 29 de noviembre de 2026, con el sitio ya en
su dominio, la parroquia pidió quitar de la vista los `[POR COMPLETAR]`: a un
visitante le dicen que la página está a medio hacer. Ahora cada hueco va como
comentario en el HTML, que solo lee quien edita el archivo:

```html
<!-- FALTA: el lugar -->
```

Y **todos están listados en `PENDIENTES.md`**, en la raíz, con su cuenta. Ese archivo
es el único sitio donde queda constancia, así que **al abrir un hueco nuevo hay
que ponerle su comentario y sumarlo ahí**, y al completarlo, borrar el
comentario y tacharlo en la lista. La clase `.pendiente` del CSS se conserva
para los marcadores de fotografía, que siguen usándola.

**No inventar** requisitos, documentos, nombres de coordinadores ni horarios:
si el dato no está, se deja el hueco. Cuando quitar el dato deja una etiqueta
sola —un «Coordinador/a» sin nombre—, se quita también la etiqueta: un rótulo
sin valor no informa de nada.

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

**Al cambiar de mes se tocan dos cosas y tienen que coincidir**: el `<h1>`
y el `data-mes`. La página lleva un comentario con las instrucciones de
copiar y pegar, como `avisos.html`; mantenerlo al día si cambia la
estructura.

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

**EN ENERO:** en `index.html` la píldora de siempre está justo debajo,
comentada. Se borra el bloque navideño y se descomenta.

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

## Sacramentos

**Se rehízo el 5 de diciembre de 2026 con el punto 12 del documento de
cambios**: un selector arriba y **una ficha a la vez** debajo. Reemplazó a
la rejilla de cuatro columnas con despliegue, que a su vez había
reemplazado el 30 de noviembre a siete fichas horizontales. De arriba
abajo:

1. **Cabecera**: título y bajada, y a la derecha el atajo «Todo se
   gestiona en Secretaría», que salta a la barra de abajo. Es la misma
   pieza que «Cambios de horario» en Avisos (`.avisos-cabeza*`).
2. **«¿Qué sacramento te interesa?»** (`.selector-sac`): siete botones con
   la acuarela en un círculo de 72px y el nombre, con `aria-pressed`.
3. **La ficha** (`.ficha-sac`): cabecera con la acuarela en 120px, el
   nombre en Petrona 34 y la definición; la banda de pasos sobre
   `--celeste-muy-claro` («Cómo empezar · Qué llevar · Dónde se
   gestiona»); «Plazos y preparación» y «Bueno saber»; y las acciones.
4. **«Inscripciones y consultas»** (`#inscripciones`), que es la misma
   barra `.secretaria` de la portada.

| | Escritorio (1440) | Teléfono (375) |
|---|---|---|
| Rejilla de cuatro, cerrada | 2.401px | 3.529px |
| **Una ficha a la vez** | **1.879–2.220px** | **3.366–4.249px** |

En el teléfono la página es más larga que la rejilla cerrada, pero ya no
hay que abrir nada para leer: la rejilla, abierta, medía bastante más.

**Sin JavaScript se ven las siete fichas, una debajo de otra**, y el
selector son enlaces a cada una: es un índice. `iniciarSacramentos()`
cambia los enlaces por botones y esconde las fichas que no se eligieron.
Es la red de seguridad de siempre. **No escribir los botones en el
HTML**.

**Los `id` siguen siendo `sac-bautismo`, `sac-confesion`…**, aunque el
documento escribe `sacramentos.html#bautismo`: son los que enlazan los
trece menús y la caja de Confesiones de Horarios. Al llegar con uno se
elige esa ficha y se lleva la vista a ella. Al elegir con un botón, la
dirección se reescribe con `replaceState`, así que «Compartir esta ficha»
y un enlace copiado de la barra llevan a la ficha que se está viendo. **Si
la ficha queda por debajo del 55 % de la pantalla, se baja hasta ella**:
en el teléfono el selector mide 264px y, sin eso, tocar un botón no
cambiaba nada a la vista.

**Los pasos se numeran solos**, con un contador de CSS. Cuatro fichas no
tienen «Qué llevar» —tres porque faltan los documentos y dos porque no los
llevan nunca—, y ahí «Dónde se gestiona» pasa a ser el 2. **Un paso sin
dato se borra entero**: la regla de siempre, un rótulo sin valor no
informa de nada. Lo mismo con «Plazos y preparación» y «Bueno saber»: la
Unción no tiene ninguno de los dos.

**Reconciliación y Unción no llevan «Qué llevar»**, aunque el documento le
pone a Reconciliación «No necesitas documentos». Es la regla de la
parroquia de que esas dos fichas no llevan Documentos, y «Cómo empezar» ya
dice que no hace falta inscribirse. En Reconciliación el tercer paso se
llama «Dónde se celebra», porque no se gestiona nada.

**«Solicitar un certificado», no «de bautismo» ni «de matrimonio».** El
mockup ponía el del propio sacramento, pero no es el que le hace falta a
quien lo pide: los padrinos traen el de confirmación o de matrimonio, y
los novios el de bautismo. Va a `certificados.html`.

**La acuarela va en un círculo, pero entera.** Se midió hasta dónde llega
el dibujo desde el centro, y en Catequesis de adultos alcanza 1,06 veces
el medio lado: un círculo a sangre le comía el borde. Va con un 4 % de
relleno y el blanco de la acuarela rellena el resto. **El relleno va en px
—`calc(var(--lado) * .04)`—, no en %**: un `padding` en porcentaje se mide
contra el ancho del contenedor, y en la cabecera de la ficha eran 44px que
dejaban el dibujo en un punto.

**En el teléfono el selector va en dos columnas y en horizontal**, con el
dibujo a 36px. A 44 no cabía «Reconciliación», que mide 92px en 14/700 y
se salía de la caja a 360; a 36 le quedan 94. Por debajo de eso se parte
la palabra (`overflow-wrap: anywhere`) antes que salirse.

**Se retiraron con la rejilla**: `.rejilla-sacramentos`, `.sacramento*`,
el índice `.anclas` y los cuatro dibujos de los badges —el cirio, los
anillos, la paloma y el cáliz—, con sus reglas `.badge > svg`,
`.badge > svg.paloma` y `.badge__dibujo`. `icono-primera-comunion.png`
sigue en `assets/img`, sin uso. Si vuelve alguno, está en el historial.

### Bautismo y Matrimonio

**Su contenido viene de un documento de propuesta que entregó la parroquia**
el 30 de noviembre de 2026, y es el único de los siete sacramentos que lo
tiene. Qué trajo de nuevo:

- La catequesis prebautismal **es para los padrinos**, que antes no se decía.
- La reserva se pide **presencialmente**, con un mes de anticipación en
  Bautismo y dos en Matrimonio.
- Los documentos de Matrimonio en **cuatro grupos** —cada novio, testigos del
  expediente, testigos de la ceremonia o padrinos, novios extranjeros— en vez
  de dos campos apretados.
- Que en la Secretaría «se inicia la inscripción y se coordinan los detalles
  de la celebración». Era un cierre propio (`.sacramento__cierre`); desde el
  5 de diciembre de 2026 es el paso «Dónde se gestiona» de estas dos fichas.

Y tres decisiones de la parroquia tomadas con ese documento a la vista:

- **Los contactos de coro no se publican.** Salieron de Bautismo, de
  Matrimonio y del punto 15 del reglamento de la sala velatoria. Es la
  tercera vuelta de este dato en un día —se omitieron, luego se pusieron
  porque Bautismo ya los traía, y ahora se quitan de los tres sitios porque
  lo pide la nota del documento—, así que **no reponerlos sin que la
  parroquia lo pida por escrito otra vez**.
- **El sitio dice «Secretaría Parroquial», no «Oficina».** El documento usa
  «Oficina»; se adaptó, porque «Secretaría» está en 53 lugares de las trece
  páginas, menú y pie incluidos.
- **De Matrimonio salieron tres datos que el documento no trae**: los
  horarios de ceremonia (12:00 o 16:30), la llegada de los invitados media
  hora antes, y la regla de que a la salida solo se permiten pétalos
  naturales. Estaban publicados y eran reales; la parroquia optó por dejar la
  ficha con lo que trae el documento. **Están en el historial**, en el commit
  anterior a este, por si se quieren devolver.

## Ilustraciones de los sacramentos

Las siete llevan ilustración (`assets/img/sacramento-*.jpg`): acuarelas
cuadradas sobre **fondo blanco**, entregadas por la parroquia, exportadas a
720×720 y unos 55 KB. Van en un círculo (`.selector-sac__dibujo` y
`.ficha-sac__dibujo`) con `object-fit: contain`, no `cover`: como el fondo
de la ilustración es blanco, se ven enteras sin costura, y recortarlas
cortaría el cirio o la rama que acompañan al símbolo. **No se recortan a
formato apaisado**: el motivo ocupa entre el 76 y el 85 % del alto.

El orden del selector y del desplegable del menú lo fijó la parroquia:
**Bautismo · Primera Comunión · Confirmación · Catequesis de adultos ·
Matrimonio · Reconciliación · Unción**. Ya no hay alternancia que recalcular
al reordenar: era de la ficha horizontal y se fue con ella.

## Coordinador, coordinadora, coordinadores

La etiqueta se escribe según quién coordina, no en genérico: **Coordinador** si
es un hombre, **Coordinadora** si es una mujer, **Coordinadoras** si son dos
mujeres y **Coordinadores** si hay un hombre y una mujer. Donde coordina un
matrimonio la etiqueta es **Matrimonio coordinador** —Pastoral de Migrantes,
Pastoral de Redes Sociales y el Coro Matrimonio Rodríguez Gallardo—. Mientras el
nombre esté sin confirmar se deja **Coordinador/a**.

## Fotografías

**El sitio sirve WebP desde el 5 de diciembre de 2026** (punto 24 del
documento de cambios). El original JPG o PNG se queda en `assets/img/` como
pieza maestra y `herramientas/fotos-web.py` saca de él el `.webp`, más una
versión angosta para el teléfono en las que lo necesitan (`-460`, `-440`,
`-240`, `-800`…). Ver «Rendimiento», más abajo. **Al reemplazar una foto se
reemplaza el original con el mismo nombre y se corre la herramienta**; si es
nueva, además se suma a su lista `FOTOS`.

Lo que sigue es la historia de cómo llegaron las fotos, y vale igual con
`.webp` donde dice `.jpg`. Todas las fotos eran marcadores rayados con su medida:

```html
<div class="foto" style="--alto:300px" aria-hidden="true">FOTO PRINCIPAL<br>Capilla Corpus Christi<br>460×300</div>
```

Al llegar la foto real se reemplaza el bloque completo por un `<img>` con `alt`
descriptivo, `width`/`height` (evitan el salto de layout mientras carga) y
`loading="lazy"` si está bajo el pliegue:

```html
<img class="capilla__foto" src="assets/img/capilla-corpus-christi.jpg"
     alt="Fachada roja y blanca con techo de zinc y campanario de ladrillo"
     width="920" height="600" loading="lazy">
```

El `alt` **describe la foto**, no repite el nombre que ya está en el `<h3>` de al
lado: quien usa lector de pantalla ya escuchó el nombre.

Las clases `.templo__foto` (Horarios) e `img.capilla__foto` (Capillas) llevan
`object-fit: cover`, así que la foto se recorta al hueco sin deformarse. Aun así
conviene entregar el recorte hecho, porque **cada templo se muestra en dos huecos
de proporción muy distinta**:

| Página | Hueco | Se exporta a |
|---|---|---|
| Capillas y Horarios | relación 46/30 | 920×600 |
| Horarios · ficha de la parroquia | banda de 1400×400 en escritorio | 1400×400 y 920×600 |

La ficha de la parroquia ocupa las dos columnas y por eso lleva **banda ancha**,
pero bajo 960px vuelve a una columna y esa banda deja el Cristo del frontis en
una franja. Ahí `<picture>` cambia al archivo de 920×600, y el CSS le devuelve
la proporción 46/30. **Es el único sitio con dos archivos para la misma foto**:
si se agrega otra ficha ancha, conviene repetir el patrón.

La banda de Horarios es tan apaisada que no cabe una torre entera: hay que elegir
qué franja se ve. Para eso está `herramientas/recortar-fotos.py`, que hace los
dos recortes de una vez:

```bash
python3 herramientas/recortar-fotos.py "~/Downloads/Santiago Apóstol.png" capilla-santiago --centro 0.45
```

`--centro` va de 0 a 1 sobre el alto del original y decide qué franja sobrevive.
**Hay que mirar el resultado**: si cortó la torre o la cruz, se repite con otro
valor. Cuando el original viene vertical —como el de San Joaquín— la banda queda
en una franja angosta, así que conviene centrarla en el elemento reconocible
(ahí, la cruz vidriada).

Peso: JPEG con calidad 80, entre 50 y 110 KB por archivo.

Exportar al doble de la medida indicada (retina) y comprimir.

**Y ojo con la orientación EXIF, que es un falso visto.**
`aviso-uno-por-ciento.jpg` guardaba 800×600 con la etiqueta de orientación 6,
así que Pillow leía 800×600 —y la comprobación daba por buena la medida
declarada— mientras el navegador la rotaba y pintaba 600×800. La tarjeta se
estiraba a 1.077px de alto sin que nada avisara. **La comprobación tiene que
pasar la imagen por `ImageOps.exif_transpose()` antes de medirla**, y al
incorporar una fotografía conviene hornear la rotación en los píxeles y
borrar el EXIF, que es lo que se hizo con esa.

**El `width`/`height` del `<img>` tiene que ser la medida REAL del archivo.**
No es decoración: es lo que reserva el hueco mientras la foto carga, y si
miente, la página salta cuando llega. `uno-asamblea.jpg` declaraba 1600x900 y
mide 1600x506 —reservaba un 78 % de alto de más— y nadie lo vio hasta que se
comprobo archivo por archivo. Conviene repetir esa comprobacion al reemplazar
fotos: recorrer los `<img>` de las trece paginas, abrir cada archivo con
Pillow y comparar su tamano con lo que declara el HTML.

**Ojo con `aspect-ratio`**: si el `<img>` trae atributos `width`/`height`, el
navegador los usa como alto y el `aspect-ratio` del CSS no se aplica. Hay que
agregar `height: auto` en la regla. Pasó en el par de la historia y en la gruta.

La banda de la Patrona enseña una regla que vale para cualquier foto de fondo:
**el velo se diseña contra la composición de la foto, no en abstracto**. Ahí la
gruta está al centro y la Virgen a la altura del 56 % del ancho, así que tanto un
velo parejo —el que había— como uno denso al centro la tapaban. La solución fue
correr el texto a la izquierda y abrir el velo hacia la derecha. Y el ancho del
texto va en **porcentaje**, `min(660px, 46%)`: con 660px fijos, en una pantalla
de 1024 el texto llegaba al 64 % del ancho, ya dentro de la zona transparente,
y el contraste caía a 2,5:1. Medir solo a 1440px no basta.

Sobre las **tres** fotos de fondo va un **velo blanco**, no azul: la parroquia lo
pidió así para que la fotografía se vea. Por eso el texto de esas bandas va
en `--azul` y `--azul-medio`, y sus botones son el relleno normal y
`.boton--linea-azul`. Son el hero de la portada, la banda de la Patrona y la
portada de Pastorales y del 1 %: la de Pastorales con la celebración de
Inicio y la del 1 % con la asamblea del domingo. *(La
del 1 % llevaba un velo blanco parejo hasta el 5 de diciembre de 2026; hoy
es la `.portada-foto` diagonal y sus botones son los de la campaña.)*

Los velos con **degradado horizontal** —más denso donde va el texto, más
transparente donde está el motivo— se vuelven en contra en el teléfono, porque
ahí el texto ocupa todo el ancho y termina cayendo sobre la parte clara. En el
quiebre de 760px hay que pasarlos a un degradado vertical parejo.

**El velo y el color del texto se ajustan juntos.** El texto de estas bandas va
en `--azul`, no en `--azul-medio`: con el azul medio no queda margen para
transparentar el velo sin bajar del mínimo AA. Antes de tocar la opacidad de un
velo hay que medir, porque el promedio engaña —lo que decide es el píxel más
oscuro bajo el texto—:

```bash
python3 herramientas/medir-velos.py     # ver el encabezado del archivo
```

El script compone el velo sobre la foto con la misma geometría del navegador.
Así se detectó que el horario de la portada estaba en 4,37:1 pese a *parecer*
legible. Hoy las tres bandas están entre 5,1 y 6,9:1. Si alguna vez se vuelve al velo oscuro, hay que devolver
también los textos a blanco y los botones a `--blanco` y `--linea-blanca`.

El hero de `index.html` y la banda de la Patrona son **fondo de sección**, en
`.hero` y `.banda-patrona` de `sitio.css`. Van a 1600px de ancho y con calidad
68, porque encima llevan un velo oscuro que tapa el detalle fino, y **tienen una
versión chica para el teléfono** (`-movil.jpg`, 900px) que se cambia en el
quiebre de 760px: pesan un tercio y en un celular no se nota la diferencia. Si
se agrega otro fondo de sección, conviene repetir ese par.

**Se reemplazaron el 5 de diciembre de 2026 por versiones más nítidas** de
las mismas tomas, que entregó la parroquia en 1672×941. Las de escritorio
siguen en 1600×900; las del teléfono pasaron de 900×600 a **900×506**,
porque se conservó el cuadro 16:9 entero —el `::before` las recorta con
`cover` igual—. **Y se volvió a medir el contraste, porque una foto nueva
lo cambia aunque sea la misma toma**: el hero queda en 12,5–13,2 a 1440 y
7,5–8,9 a 1024; la Patrona, con el párrafo a 1024 en **6,82** (antes 6,80).
Ojo al medirlo: hay que tomar las cajas de **las líneas de texto**
(`Range.getClientRects()`), no la del párrafo. La del párrafo llega al
borde derecho de su `max-width`, donde ya no hay letras pero el velo ya se
abrió, y ahí daba un falso 4,37. Y `medir-velos.py` trata el velo como
horizontal: para estas dos bandas conviene componer el degradado a 105°
de verdad, que es lo que se hizo esta vez.

## Accesibilidad (requisito del cliente, no opcional)

- Cuerpo mínimo **17px**. Contraste AA (4.5:1) en todo texto pequeño.
- **Los colores del sitio son los medidos aquí, no los del documento de
  tipografía.** Su sección 3 reproduce la paleta del manual de identidad, y dos
  de esos valores no sirven para texto: el celeste `#6E9CC9` que propone para
  los antetítulos da **2,89:1** y el azul medio `#5C82AB` para datos y
  etiquetas da **4,01:1**, los dos bajo el mínimo que el propio documento exige
  en su sección 8. Siguen vigentes `--celeste: #5083B6` y
  `--azul-medio: #2C5F92`. Del manual sí se tomaron los dos grises de texto,
  porque mejoran: `--texto: #44536B` (7,79:1) y `--texto-3: #5C6F8A` (5,13:1).
  Si alguna vez se quiere el antetítulo en celeste de verdad, `#507191` es el
  mismo tono y llega a 5,11:1.

- **`--celeste-sobre-azul` solo va sobre `--azul`, nunca sobre
  `--azul-medio`.** Está medido contra el azul profundo, donde da 7,52; sobre
  el azul medio cae a **4,34** y se salta el mínimo. Ya mordió dos veces en el
  mismo día, en la actividad destacada del calendario y en el hover del atajo
  flotante, y las dos veces el fallo era invisible mirando. **Un fondo que
  cambia al pasar por encima hay que medirlo también**: ahí es donde se
  escapa, porque el estado normal sí pasaba.

- **El celeste no es un color de texto.** Es la regla que más se repite en este
  archivo porque es la que más veces se rompió: `.antetitulo`, `.etiqueta-dato`,
  el ítem activo del menú, la barra de contacto y el botón llegaron todos a
  quedar bajo el mínimo por usarlo sobre blanco. Todo texto va en `--azul`,
  `--azul-medio` o los grises; el celeste se reserva para fondos, badges,
  bordes, subrayados y el anillo de foco.
- Hoy el sitio **no tiene ningún par de colores bajo el mínimo**: se midieron
  los trece pares en uso y el más justo es el gris de las aclaraciones sobre
  franja celeste, en 4,67:1.
- Áreas táctiles de **44px o más** en móvil (hoy el menú usa 56px).
- Jerarquía correcta de encabezados, `alt` en toda imagen informativa,
  `<label>` visible en todo campo de formulario.
- Los marcadores de foto van con `aria-hidden="true"`: son decorativos.

## Móvil

Quedó pendiente en el handoff y se resolvió aquí. Los quiebres están al final de
`sitio.css`, comentados: **1024px** (menú hamburguesa con submenús en acordeón),
**960px**, **860px**, **760px** (teléfono) y **460px**. Verificado sin desbordes
hasta 320px.

En escritorio los desplegables del menú se abren por CSS puro (`:hover` /
`:focus-within`); en móvil, con el botón de cada ítem. JavaScript solo interviene
en móvil, en las categorías de Pastorales y en el formulario.

### Tres trampas que ya rompieron el móvil una vez

**`.pagina` lleva `overflow-x: hidden`.** Eso significa que lo que se sale del
ancho no se puede arrastrar para verlo: queda cortado y el visitante nunca se
entera. Un desborde en móvil no se ve como un error, se ve como texto que falta.
Por eso conviene medirlo, no mirarlo: en la consola del navegador, a 375px,

```js
const vw = document.documentElement.clientWidth;
[...document.querySelectorAll('body *')]
  .filter(el => el.getBoundingClientRect().right > vw + 1 && el.className !== 'salto-contenido')
  .forEach(el => console.log(el.tagName, el.className, Math.round(el.getBoundingClientRect().width)));
```

**Un `style=` en línea le gana a cualquier media query.** Una rejilla con
`style="grid-template-columns:300px 1fr"` se queda en dos columnas en el
teléfono aunque `sitio.css` diga lo contrario, y la segunda columna —el texto—
desaparece de la pantalla. Es lo que pasaba en `historia.html` y `patrona.html`.
Si un valor tiene que cambiar en móvil, va en una clase, no en línea. Para eso
existen `.rejilla--con-lateral` (con `--col-lateral` para el ancho) y
`.panel-cierre`. En línea solo quedan valores que no cambian con el ancho.

**Un correo es una sola palabra.** No se puede cortar por sílabas, así que
ensancha su tarjeta más allá del borde de la pantalla. Se resuelve por los dos
lados: `a[href^="mailto:"] { overflow-wrap: anywhere }` en el CSS, y un `<wbr>`
después de la arroba en el HTML —`secretariaplourdes@<wbr>gmail.com`— para que
el corte caiga en el lugar correcto y no en mitad del dominio. **Todo correo que
se agregue al sitio necesita ese `<wbr>`.**

Por lo mismo, los marcadores de foto llevan el alto limitado en el teléfono
(`min(var(--alto), 58vw)`): el alto fijo del handoff está pensado para el
escritorio y en un celular se come media pantalla.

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

## Antes de dar por terminado un cambio

1. Levantar el servidor local y revisarlo en escritorio (1280px) y móvil (375px).
2. Validar enlaces, anclas, ids duplicados y balance de etiquetas:

```bash
cd sitio && python3 - <<'PY'
import re, os
from collections import Counter
paginas = sorted(f for f in os.listdir(".") if f.endswith(".html"))
problemas = []
for pag in paginas:
    s = open(pag, encoding="utf-8").read()
    for i, n in Counter(re.findall(r'\sid="([^"]+)"', s)).items():
        if n > 1: problemas.append(f"{pag}: id duplicado {i}")
    for href in re.findall(r'href="([^"]+)"', s):
        if href.startswith(("http", "mailto:", "tel:", "#", "assets/")): continue
        destino, _, ancla = href.partition("#")
        if destino not in paginas: problemas.append(f"{pag}: enlace roto -> {href}")
        elif ancla and f'id="{ancla}"' not in open(destino, encoding="utf-8").read():
            problemas.append(f"{pag}: ancla inexistente -> {href}")
print("\n".join(problemas) or "Sin problemas.")
PY
```

3. Revisar la consola del navegador: debe estar limpia.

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
| `.marca` (la cabecera) | lleva el pesebre y el rótulo «Tiempo de Adviento», en **las trece páginas** |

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

**OJO CON LA FECHA:** el Adviento va del 29 de noviembre al 24 de diciembre.
El 25 ese rótulo pasa a decir «Tiempo de Navidad». Está anotado también como
comentario en `index.html`, justo encima de la línea.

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

## Rendimiento y verificaciones técnicas

**Se hizo el 5 de diciembre de 2026 con el punto 24 del documento de
cambios**, sobre el sitio entero.

### El punto de partida y lo que se ganó

Medido a 375px, con lo que el navegador baja al abrir la página (decodificado,
sin la compresión de Vercel, que no toca las imágenes):

| Página | Imágenes antes | Imágenes después |
|---|---|---|
| Inicio | ~930 KB | ~510 KB |
| Horarios | 201 KB | 109 KB |
| Calendario y Certificados | 196 KB | 104 KB |

Y en todas, por el pesebre: 54 KB menos en el teléfono y 127 en el
escritorio. Antes de esto, los siete dibujos de Sacramentos bajaban a 720px
para verse a 72; ahora bajan a 240, y la página pasó de ~390 a ~25 KB de
dibujos.

Lo que se hizo:

- **WebP con `srcset` y `sizes`**, sin `<picture>` ni JPG de respaldo: el
  sitio ya servía WebP sin respaldo en los avisos y el pesebre, y todo
  navegador desde 2020 lo lee. Los `sizes` salen de medir el ancho real de
  cada foto a 1440, 1024 y 375; si una maqueta cambia el ancho de una foto,
  hay que volver a medir su `sizes`.
- **Los fondos de sección van a calidad 60** y no a 78: llevan encima el
  velo, y el original ya era un JPG a 68. Se volvió a medir el contraste con
  las fotos nuevas: hero 10,1–14,8, Patrona 6,76–15,9, gruta 11,6–15,9,
  asamblea 7,15–14,2, a 1440 y a 1024.
- **La pieza de un aviso en la portada elige su versión según sea destacado
  o breve**: el HTML trae el `sizes` del primero grande (560px) y el de los
  demás de 128px —96 en el teléfono—, y `iniciarAvisosInicio()` lo
  reescribe al reordenar.
- **`<link rel="preload">` de la foto de portada** en Inicio, la Patrona,
  Pastorales y el 1 %: va de fondo en el CSS y el navegador no la veía hasta
  leer la hoja de estilo. Uno por ancho, con `media`.
- **Se quitó el logo blanco de la cabecera**: era del experimento de la
  cabecera de noche, estaba siempre en `display: none` y bajaba igual, 45 KB
  en las trece páginas. El del pie se queda.

### Compartir un aviso

**Cada aviso tiene su página para compartir**, en `sitio/compartir/<id>.html`,
con su título, su descripción y su pieza recortada a 1200×630
(`og-<id>.jpg`). WhatsApp y Facebook arman la vista previa con las etiquetas
de la página y no miran lo que va después del `#`, así que todos los avisos
salían con la foto del frontis y el título «Avisos». La página manda al
visitante a `avisos.html#<id>` con `location.replace`, lleva `noindex`, y
sin JavaScript enseña un enlace. **No lleva `meta refresh`**: algún
rastreador lo sigue y se quedaría con las etiquetas genéricas.

**Las genera `herramientas/compartir.py`** desde `avisos.html` —título y
texto del botón Compartir, el resumen y la pieza— y borra las de los avisos
que ya no están. **Se corre cada vez que cambia un aviso.** Los botones
Compartir de la portada y de Avisos apuntan a esas páginas
(`data-compartir="compartir/aviso-….html"`). Las de las actividades del
calendario siguen yendo a `calendario.html#id`, con la vista previa
general.

### Accesibilidad

- **Dos controles invisibles recibían el foco**, y los dos eran
  transparentes y no escondidos: la píldora flotante de la portada —que ahora
  lleva `inert` mientras no se ve— y el botón «Cerrar» del visor de fotos
  —que ahora lleva `visibility: hidden`—. Es el requisito del documento de
  que los avisos flotantes solo reciban foco cuando se ven. **Un control con
  `opacity: 0` sigue en el orden del tabulador**: esconderlo exige
  `visibility`, `hidden` o `inert`.
- **La ruta de Nuestra parroquia** medía 30px de ancho en «Inicio» y el
  correo de la tabla de transferencia 22 de alto: los dos llegan a 44 con
  relleno y margen negativo, sin mover nada.
- **Calendario** tiene un `<h2>` solo para lectores, «Agenda del mes», entre
  el `<h1>` y los `<h3>` de las actividades: sin JavaScript las semanas no se
  arman y saltaba de 1 a 3.
- **`lang="es-CL"`** en las trece páginas.
- Se comprobó: ningún texto sobre fondo liso bajo 4,5 en las trece páginas
  (1.700 textos medidos con su fondo real); foco visible con el tabulador,
  también dentro de los desplegables del menú; `aria-expanded` en todo lo que
  despliega y `aria-pressed` en todos los filtros; los errores del formulario
  enlazados con `aria-describedby` y el foco en el primero; todas las
  imágenes con `alt`.
- **Excepciones que quedan, a sabiendas**: las casillas del mes de un
  vistazo miden 38 de ancho a 360 (ya estaba anotado), y la casilla de
  autorización de Certificados mide 24, pero su etiqueta entera también la
  marca.

### Formulario, fechas y teléfono

- **El formulario** se probó en sus tres casos con el envío simulado: vacío
  (doce errores, cada uno junto a su campo, foco en el primero y ningún
  envío), error de red (los datos se quedan, el aviso recibe el foco y el
  número de solicitud se conserva) y envío válido (confirmación con el mismo
  número). **El envío real autorizado**, marcado «PRUEBA DE LA PÁGINA WEB»
  y hecho desde el sitio publicado, recibió de FormSubmit **«This form needs
  Activation»**: el formulario nunca se activó y no le ha llegado ninguna
  solicitud a Secretaría. Ver `PENDIENTES.md`. **FormSubmit activa por
  dominio**: un envío desde `localhost` pide su propia activación y no
  prueba nada del sitio publicado.
- **Las fechas**: todo «hoy», vigencia, número de solicitud y fecha del
  Evangelio pasa por `ahoraChile()`. El resto de los `new Date()` del código
  son aritmética de calendario sobre fechas `AAAA-MM-DD`, que no depende de
  la zona.
- **A 360 y 390px**, las trece páginas sin desplazamiento lateral.

### Lo que no se hizo

**Las redirecciones 301 de un dominio anterior**: no hacen falta, la
parroquia no tenía otro sitio publicado (confirmado el 5 de diciembre de
2026). Si apareciera uno, se agregan en un `vercel.json` dentro de `sitio/`,
que es la raíz del proyecto en Vercel.

## Dominio y metadatos

El dominio es **plourdeslaserena.cl**, comprado en NIC Chile el 28 de noviembre
de 2026. En Vercel están dados de alta el dominio y su `www`, que redirige al
dominio sin www con un 308.

Las trece páginas llevan `canonical` y `og:url` **propios de cada una**, y los
dos tienen que coincidir siempre: si se agrega una página hay que ponerle los
dos y sumarla a `sitemap.xml`, que es la lista de las trece. Su `lastmod` se
puso al día el 5 de diciembre de 2026.

La vista previa al compartir usa `assets/img/og-portada.jpg`, de **1200×630**,
que es la medida que piden WhatsApp, Facebook y X. Sale de recortar la foto
de la parroquia —desde el 5 de diciembre de 2026, el original nítido de
1672×941— soltando el pavimento de abajo, y por eso conserva la
cruz del campanario y el Cristo del frontis. **No usar el logo**: es casi
cuadrado y con transparencia, y WhatsApp lo rellena de negro. Por la misma
razón el `twitter:card` es `summary_large_image` y no `summary`.

El DNS lo lleva **Vercel**, no NIC Chile: en NIC Chile están puestos
`ns1.vercel-dns.com` y `ns2.vercel-dns.com`, y la zona vive en Vercel. **NIC
Chile no aloja zonas DNS** —su propia FAQ dice que no entrega servicio de DNS
primario—, así que no hay donde poner un registro A allí; el único camino es
delegar a un tercero.

**La trampa que costó una hora:** un dominio añadido al proyecto por API queda
con `zone: false` y `serviceType: "external"`, es decir, Vercel espera que los
registros los pongas en otro proveedor y **sus propios servidores devuelven
REFUSED** para ese dominio. Delegar a ellos en ese estado deja el dominio
muerto, sin ningún error visible. La zona solo se crea al dar de alta el
dominio **a nivel de cuenta** con `zone: true`, y eso no se puede cambiar en un
dominio ya existente: hay que darlo de baja y volver a crearlo. Se comprueba
así, y tiene que decir `NOERROR` con la marca `aa`:

```bash
dig SOA plourdeslaserena.cl @ns1.vercel-dns.com
```

Los registros los crea y mantiene Vercel solo. **No fijarlos a mano ni copiar
una IP de un tutorial**: la documentación de Vercel los escribe como
`your_project_ip` porque son propios de cada proyecto, y aquí resultaron ser
`216.198.79.1` y `216.198.79.65`, no el `76.76.21.21` que recomienda su API
para DNS externo.

## Despliegue

GitHub + Vercel. En Vercel, **Root Directory = `sitio`** y framework *Other*
(no hay build). Cada push a la rama principal redespliega solo.
