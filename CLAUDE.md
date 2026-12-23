# Sitio web · Parroquia Nuestra Señora de Lourdes (La Serena)

Sitio parroquial público. **Todo se escribe en español** (es-CL): el contenido,
los comentarios del código y los nombres de clases.

El público son **personas de mediana edad y jóvenes**, con manejo digital
normal (corregido el 26 de noviembre de 2026; no volver a «adultos mayores»).
Eso **no** rebaja la accesibilidad, que es requisito del cliente: contraste
AA, áreas táctiles de 44px. Lo que cambia es el techo: el sitio puede
permitirse interacción, movimiento y un acabado más ambicioso, en vez de
resolverlo todo por la vía más conservadora.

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

## La documentación está repartida

Este archivo lleva solo lo que vale en todo el sitio. **El detalle de cada
página está en `docs/`: antes de tocar una página o un tema, leer su
archivo.** No se cargan solos, a propósito, para que cada sesión empiece
liviana; por eso aquí van como ruta simple y no con `@`.

| Antes de tocar… | Leer |
|---|---|
| El menú, la cabecera, la barra superior o el pie | `docs/menu-y-pie.md` |
| Colores, tipografía, íconos, esquinas, movimiento, accesibilidad, móvil | `docs/diseno.md` |
| Inicio: hero, cajas, avisos de portada, emergente y caja flotante, Evangelio | `docs/portada.md` |
| Horarios | `docs/horarios.md` |
| El registro de celebraciones, la franja de la barra, el calendario | `docs/calendario.md` |
| Avisos | `docs/avisos.md` |
| Historia, Patrona, Sacerdotes, Comunidades | `docs/nuestra-parroquia.md` |
| Pastorales | `docs/pastorales.md` |
| Sacramentos | `docs/sacramentos.md` |
| Servicios y las ventanas de contenido | `docs/servicios.md` |
| Certificados y su formulario | `docs/certificados.md` |
| 1% a mi Iglesia | `docs/uno-por-ciento.md` |
| Fotos: formatos, recortes, velos y contraste sobre foto | `docs/fotografias.md` |
| El vestido de Navidad | `docs/navidad.md` |
| Rendimiento, WebP, páginas para compartir, dominio, DNS | `docs/rendimiento-y-dominio.md` |

**Al cambiar algo, se pone al día su archivo de `docs/`**, y este solo si
cambia una regla general. Si un apartado de `docs/` dice «más arriba» y no
está ahí, está en otro archivo.

## Cómo se trabaja

- Se implementa, se comprueba en el navegador (`localhost:8123`, a 1280 y
  a 375px como mínimo) y se informa. **El commit se hace solo cuando la
  parroquia lo pide** («haz el commit»), y el push lo hace ella con GitHub
  Desktop.
- **No se envía nada por FormSubmit sin autorización**: cada envío llega a
  la Secretaría. La activación del formulario está pendiente (ver
  `docs/certificados.md` y `PENDIENTES.md`).
- **No inventar datos**: lo que falta va como `<!-- FALTA: … -->` y en
  `PENDIENTES.md` (ver «Contenido pendiente», más abajo).

## Reglas que valen en todo el sitio

- **La cabecera, el menú y el pie están duplicados en las 13 páginas.** Un
  cambio en algo compartido —un dato de contacto, un ítem del menú, el pie,
  el sprite de íconos— va en **las trece**, mejor con un script:

  ```bash
  cd sitio && python3 - <<'PY'
  import glob
  for f in glob.glob("*.html"):
      s = open(f, encoding="utf-8").read()
      s = s.replace("texto viejo", "texto nuevo")
      open(f, "w", encoding="utf-8").write(s)
  PY
  ```

  Lo mismo para los datos repetidos dentro del contenido: el horario de
  Secretaría y el teléfono están en varias páginas.
- **Colores, solo con las variables de `:root`** en `sitio.css`. Nunca un
  hex suelto. `--acento` marca **solo «dónde estás»**; `--oro` es «hoy» y
  Navidad; `--error`/`--exito`/`--adicional` tienen usos acotados (tabla en
  `docs/diseno.md`). **El celeste no es color de texto**, y
  `--celeste-sobre-azul` va solo sobre `--azul`. Un fondo nuevo —o el de un
  hover— obliga a volver a medir el contraste.
- **Tipografía**: Nunito Sans en 300, 400, 600 y 700, cuerpo en 16px; la
  serif de los títulos es Petrona. Sin la unidad `ch`. Mayúsculas
  sostenidas solo en el antetítulo, salvo las etiquetas `.estado` y la
  fecha de un aviso de portada. En hover se engruesa con `text-shadow`,
  nunca con `font-weight`. Escala completa en `docs/diseno.md`.
- **Íconos**: sprite SVG dentro de cada página. Para agregar uno:
  `python3 herramientas/iconos.py --traer nombre` y luego
  `python3 herramientas/iconos.py`, que reescribe las trece.
- **Esquinas con `--radio`**. Movimiento corto, con `var(--curva)` y
  siempre dentro de `prefers-reduced-motion`.
- **Red de seguridad**: sin JavaScript el contenido se ve entero y no queda
  ningún control muerto. Los controles que necesitan JavaScript nacen con
  `hidden` y los enciende el código. **`opacity: 0` no saca un control del
  tabulador**: hace falta `hidden`, `visibility` o `inert`.
- **Accesibilidad**: contraste AA (4,5:1), 44px táctiles, `alt` que
  describe la foto y no repite el título de al lado, jerarquía de
  encabezados correcta, `<label>` visible.
- **Móvil**: nada de `style=` en línea para valores que cambian con el
  ancho; todo correo lleva `<wbr>` después de la arroba; los desbordes se
  miden, no se miran (script en `docs/diseno.md`).
- **Fotos**: el original se queda en `assets/img/` y
  `herramientas/fotos-web.py` saca el WebP. `width`/`height` del `<img>`
  con la medida real del archivo. Las piezas de aviso se piden en
  1600×800 y nunca se agrandan.
- **Fechas y horas**: siempre con `ahoraChile()`, la hora de La Serena.
  Para probar otra fecha, `?ahora=2026-12-24T17:00` en la dirección.
- **El registro único es la agenda de `calendario.html`**: de ahí leen la
  barra, la portada, Horarios y Avisos. Antes de subir un cambio al
  registro, `python3 herramientas/registro.py`.
- **Versionado**: `python3 herramientas/versionar-assets.py` antes de
  cualquier commit que toque `sitio.css` o `sitio.js`.

## Fechas que hay que atender

- **22 de diciembre**: quitar el aviso de la barra superior
  (`python3 herramientas/aviso-barra.py --quitar`). La Caja Navideña de la
  portada y su caja flotante se retiran solas al día siguiente.
- **25 de diciembre**: el rótulo «Tiempo de Adviento» pasa a «Tiempo de
  Navidad» (comentario en `index.html`).
- **Enero**: quitar la clase `navidad` del `<body>` en las trece páginas,
  y en `index.html` cambiar la píldora navideña por la de siempre, que está
  comentada debajo. Ver `docs/navidad.md`.

## Reglas de redacción que pidió la parroquia

- **Ningún precio se publica.** Ni aranceles, ni valores, ni «desde $…»,
  venga el dato de donde venga —incluso de un documento oficial de la
  parroquia, como el reglamento de la sala velatoria, que trae los valores de
  24 y 48 horas—. Se dice **qué** hay que pagar y **cuándo**, y que el valor
  se consulta en la Secretaría; el monto, nunca. Lo pidió la parroquia el 29
  de noviembre de 2026. En las **Intenciones de Misa** no se habla de
  dinero en absoluto: ni «aporte» ni «sin costo»; eso se ve en la
  Secretaría (lo pidió la parroquia el 23 de diciembre de 2026).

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

## Despliegue

GitHub + Vercel. En Vercel, **Root Directory = `sitio`** y framework *Other*
(no hay build). Cada push a la rama principal redespliega solo.
