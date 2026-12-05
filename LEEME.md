# Sitio web · Parroquia Nuestra Señora de Lourdes (La Serena)

Sitio estático construido a partir del handoff de Claude Design
(`design_handoff_sitio_parroquia_lourdes/`). Son archivos HTML, CSS y JavaScript
puros: **no hay que compilar ni instalar nada**.

La carpeta que se publica es `sitio/`. Todo lo demás en este proyecto es
material de trabajo.

---

## Qué contiene

```
sitio/
├── index.html              Inicio
├── historia.html           Nuestra parroquia · Nuestra historia
├── patrona.html            Nuestra parroquia · Nuestra Patrona
├── sacerdotes.html         Nuestra parroquia · Sacerdotes
├── horarios.html           Horarios de Misa
├── avisos.html             Avisos de la parroquia
├── sacramentos.html        Sacramentos (7 fichas)
├── servicios.html          Servicios (3 fichas)
├── certificados.html       Solicitud de certificados (formulario)
├── capillas.html           Capillas y Santuario (6 fichas)
├── pastorales.html         Pastorales y grupos (5 categorías, 29 grupos)
├── uno-por-ciento.html     1% a mi Iglesia
└── assets/
    ├── css/sitio.css       Toda la apariencia del sitio
    ├── js/sitio.js         Menú, categorías de pastorales y formulario
    └── img/                Logotipos e ícono de Adoración
```

Cada pantalla del prototipo es ahora **una página real con su propia
dirección**, como pedía el handoff. A las nueve del diseño se sumó **Avisos**,
que no estaba en el prototipo. Las tres pestañas de «Nuestra parroquia»
son tres páginas; las categorías de Pastorales viven en una sola página y se
pueden enlazar directamente (`pastorales.html#espiritualidad`): al llegar
con el ancla, esa área se abre sola.

## Ver el sitio

Doble clic en `sitio/index.html`. Se abre en el navegador y funciona completo,
sin servidor.

Para verlo como lo verá el público (con un servidor local):

```bash
python3 -m http.server 8123 --directory sitio
```

Y luego abrir `http://localhost:8123`.

## Publicarlo en internet

Cualquier hosting estático sirve. De más simple a más flexible:

1. **Netlify Drop** — entrar a `app.netlify.com/drop` y arrastrar la carpeta
   `sitio/`. Queda en línea en segundos, gratis y con HTTPS. Para actualizar,
   se arrastra de nuevo.
2. **Cloudflare Pages** o **GitHub Pages** — gratis, y se actualizan solos si el
   proyecto está en un repositorio de Git.
3. **Hosting propio** — subir el contenido de `sitio/` por FTP a la carpeta
   pública del servidor.

Después hay que apuntar el dominio de la parroquia al hosting elegido.

---

## Cómo editar el contenido

Los textos están dentro de los archivos `.html`. Se abren con cualquier editor
de texto plano (Visual Studio Code, Bloc de notas, TextEdit en modo texto).

### Publicar un aviso

Los avisos —celebraciones especiales, campañas, inscripciones— van en
`avisos.html`. Ese archivo trae, justo antes de la lista, un comentario con las
instrucciones paso a paso: se copia un bloque `<article class="aviso">` completo,
se pega con los demás y se cambian sus fechas, el título y el texto. **El orden
no importa**: la página los ordena sola por fecha.

Cada aviso dice hasta cuándo vale —con los `id` del calendario o con una fecha
de término— y **se retira solo**: al vencer baja a «Avisos que ya pasaron», con
su enlace funcionando. Conviene borrarlo del archivo al mes siguiente.

**Todas las tarjetas miden lo mismo.** Arriba va solo lo breve —el título, el
cuándo y dónde en una línea corta («Mar 8 dic · 11:00 hrs. · Templo
parroquial») y una frase—, y todo lo demás va en el detalle, que se abre con
«Ver detalles +» en una ventana grande, con la imagen entera arriba (en el
teléfono, debajo de la tarjeta). Si el título o la frase son largos, la tarjeta los corta en
dos líneas y se leen enteros en el detalle. La cuenta regresiva de arriba
(«Faltan 19 días para Nochebuena») sale de la actividad del calendario que
lleva `data-destacada`: el comentario de `calendario.html` explica cómo
cambiarla.

La portada muestra **hasta cuatro avisos** y los tiene copiados aparte, así que
un aviso importante hay que ponerlo en los dos archivos.

**Después de agregar, cambiar o quitar un aviso**, se corre:

```bash
python3 herramientas/compartir.py
```

Arma una página pequeña por aviso en `sitio/compartir/`, con su foto y su
título, para que al mandar el enlace por WhatsApp se vea la pieza del aviso y
no la foto genérica del templo. El botón «Compartir» de cada aviso apunta a esa
página (`data-compartir="compartir/aviso-….html"`), y la página lleva al aviso.

### Cambiar un horario o un dato de contacto

Buscar el texto tal como aparece en pantalla y reemplazarlo. **Ojo:** los datos
de contacto y el horario de Secretaría se repiten en varias páginas (barra
superior, cabecera y pie). Al cambiar uno, conviene buscar y reemplazar en las
11 páginas a la vez.

Datos que hoy se repiten en todas las páginas:

- `Av. Balmaceda 1596, La Serena`
- `+56 9 9280 3442` (y el enlace `tel:+56992803442`)
- `secretariaplourdes@gmail.com`
- `Secretaría: martes a sábado` / `10:00 a 13:00 y 16:00 a 19:00 hrs.`

### Completar la información pendiente

Todo lo que la parroquia aún no confirmó aparece marcado así:

```html
<span class="pendiente">[POR COMPLETAR]</span>
```

Para completarlo, se borra ese fragmento y se escribe el texto real. Por
ejemplo, los requisitos del Bautismo en `sacramentos.html`:

```html
<!-- antes -->
<p class="valor-dato"><span class="pendiente">[POR COMPLETAR]</span></p>

<!-- después -->
<p class="valor-dato">Certificado de nacimiento del niño o niña.</p>
```

Queda pendiente en: requisitos y documentos de los siete sacramentos,
descripción de Coronas de Caridad, descripciones y coordinadores de las capillas,
y las descripciones de los grupos que aún no las entregan.

### Reemplazar las fotografías

Cada foto tiene un **original** en `sitio/assets/img/` (JPG o PNG), pero el
sitio no lo muestra: muestra la versión **WebP** que sale de él, más liviana,
y en varias fotos también una más angosta para el teléfono (`-460.webp`,
`-240.webp`…), que el navegador elige solo. Para cambiar una foto:

1. Se exporta al doble del tamaño en que se ve (por las pantallas retina) y se
   guarda **con el mismo nombre** que el original que reemplaza.
2. Se corre:

   ```bash
   python3 herramientas/fotos-web.py
   ```

   Rehace las versiones WebP de lo que cambió.

Si la foto es **nueva**, además hay que sumarla a la lista `FOTOS` de
`herramientas/fotos-web.py` y escribir el `<img>` con el `.webp`, su texto
alternativo y su `width`/`height`, que tienen que ser la medida real del
archivo. El texto alternativo describe lo que se ve en la foto, no repite el
nombre que ya está escrito al lado.

Las fotos de fondo de la portada, de la Patrona, de Pastorales y del 1 % van
en el CSS (`assets/css/sitio.css`), cada una con su versión `-movil`.

### Cambiar colores o tipografías

Todo está en `assets/css/sitio.css`, en el bloque `:root` del comienzo. Cambiar
un color ahí lo cambia en todo el sitio.

---

## Conectar el formulario de certificados

**Está apuntado** a FormSubmit, contra `secretariaplourdes@gmail.com`
(`sitio/assets/js/sitio.js`, primera línea), **pero al 5 de diciembre de 2026
no está activado**: un envío de prueba desde el sitio publicado recibió «This
form needs Activation». Hasta que alguien pulse el enlace de activación,
**ninguna solicitud llega a Secretaría**.

**Falta un paso que no se puede dar desde el código y hay que dar una sola
vez:**

1. Entrar a <https://plourdeslaserena.cl/certificados.html> y enviar el
   formulario **una vez**, con datos cualquiera.
2. Llegará un correo de FormSubmit a `secretariaplourdes@gmail.com` pidiendo
   confirmar. **Hay que abrirlo y pulsar su enlace**, así que lo tiene que
   hacer alguien con acceso a esa casilla.
3. Desde ese momento cada solicitud llega a ese correo.

Mientras no se confirme, FormSubmit responde que falta activar y **la página
lo muestra como error**, no como enviado: nadie se queda creyendo que mandó
una solicitud que no salió.

Al confirmar, FormSubmit entrega además un **alias** —una dirección suya que
reemplaza al correo en la URL—. Conviene cambiarlo en esa misma línea para no
tener el correo escrito en el JavaScript. No es urgente, porque el correo ya
está en el pie de las trece páginas, pero es mejor práctica. FormSubmit es gratuito e
incluye protección antispam. Si más adelante se prefiere otro servicio
(Formspree, Web3Forms o un backend propio), basta cambiar esa misma línea: el
formulario envía todos los campos por `POST` y espera una respuesta correcta.

**La copia al solicitante.** El documento de cambios pide que quien hace
la solicitud reciba una copia en su correo. Está preparada pero **apagada**:
en `sitio.js`, justo debajo de la línea del formulario, dice
`var COPIA_AL_SOLICITANTE = false;`. Para encenderla, primero hay que hacer
un envío de prueba con esa línea en `true` y un correo propio, y comprobar
que la copia llega. Solo entonces se deja en `true`: con eso la página le
dice a la persona «Te enviamos una copia», y no puede decirlo si no es
verdad.

Para **desactivar** el formulario temporalmente, se vuelve a dejar la línea
vacía (`var ENDPOINT_CERTIFICADOS = "";`).

---

## Decisiones tomadas respecto del handoff

- **Versión móvil**: quedó pendiente en el diseño y se resolvió aquí sobre el
  mismo sistema visual — menú desplegable con acordeón, una sola columna,
  tarjetas apiladas, formulario a ancho completo y áreas táctiles de 56 px. Los
  quiebres están al final de `sitio.css`, comentados.
- **Botones «Ver ubicación» y «Cómo llegar»**: ahora abren Google Maps con la
  dirección de cada templo.
- **Teléfonos y correos**: son enlaces reales (`tel:` y `mailto:`), para que en
  el celular baste tocarlos.
- **Anclas de Capillas**: en el prototipo estaban puestas en lugares equivocados
  (el ancla de una capilla caía dentro de la ficha anterior). Aquí cada ficha
  tiene su propia ancla correcta.
- **Categoría «Música y expresión religiosa»**: no muestra la línea de
  inscripción, como indica el informe de contenidos.
- **Ancho completo**: el sitio ocupa toda la pantalla. El contenido se detiene
  en 1400px para que las líneas de texto sigan siendo legibles en monitores
  grandes; ese valor es la variable `--ancho-contenido`, al inicio de `sitio.css`.
- **Accesibilidad**: texto base de 17 px, jerarquía correcta de encabezados,
  enlace «Ir al contenido» para teclado, foco visible, etiquetas en todos los
  campos del formulario y textos alternativos en las imágenes.
- **Imágenes de marca**: se redujeron de 3,3 MB a unos 400 KB sin pérdida
  visible, y se generó el favicon a partir del sello oficial. El logotipo no se
  alteró en color ni en proporción.
- **Instagram**: la barra superior y el pie enlazan a
  `instagram.com/plourdes_laserena`, en pestaña nueva.
- **Crédito de autoría**: «Desarrollado por QworkLab» (enlace a `qworklab.cl`)
  cierra el pie, a la derecha de la línea de copyright. En el celular se apila
  bajo ella.

## Lo que falta

- **Fotografías reales** (ver más arriba).
- **Avisos en un solo archivo**: ya se retiran solos al vencer, pero se
  agregan a mano y hay que mantener sincronizada la portada con `avisos.html`. Si la parroquia empieza a
  publicar avisos seguido, este es el punto donde un CMS ligero empieza a rendir.
- **Página de Contacto** con mapa incrustado (hoy los datos viven en el Inicio,
  la barra superior y el pie).
- **Imagen para compartir enlaces**: cuando el sitio tenga dominio, agregar la
  etiqueta `og:image` que está indicada como comentario en el `<head>`.
- Confirmar el horario definitivo de Confesiones y de la Misa de San Carlo
  Acutis del día 12.
