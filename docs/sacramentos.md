# Sacramentos (sacramentos.html)

Parte de la documentación del sitio. Las reglas generales están en `CLAUDE.md`, en la raíz; cuando un apartado dice «más arriba» o «más abajo» y no está aquí, está en otro archivo de `docs/`.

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
