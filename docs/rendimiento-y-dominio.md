# Rendimiento, dominio y metadatos

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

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
  demás hasta 320px —la miniatura crece cuando el listado tiene pocos
  avisos; 96 en el teléfono—, y `iniciarAvisosInicio()` lo reescribe al
  reordenar.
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
