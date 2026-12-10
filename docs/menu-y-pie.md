# El menú, la cabecera y el pie

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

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
