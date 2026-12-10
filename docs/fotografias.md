# Fotografías

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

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
