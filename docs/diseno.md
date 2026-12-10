# Diseño: colores, tipografía, íconos, interacción, accesibilidad y móvil

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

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

## Coordinador, coordinadora, coordinadores

La etiqueta se escribe según quién coordina, no en genérico: **Coordinador** si
es un hombre, **Coordinadora** si es una mujer, **Coordinadoras** si son dos
mujeres y **Coordinadores** si hay un hombre y una mujer. Donde coordina un
matrimonio la etiqueta es **Matrimonio coordinador** —Pastoral de Migrantes,
Pastoral de Redes Sociales y el Coro Matrimonio Rodríguez Gallardo—. Mientras el
nombre esté sin confirmar se deja **Coordinador/a**.
