# Datos que faltan en el sitio

Lista de lo que la parroquia todavía no ha entregado. **En la web no se ve**:
cada hueco está marcado en el HTML con un comentario `<!-- FALTA: … -->`, que
solo lee quien edita el archivo. Antes se publicaba un `[POR COMPLETAR]` a la
vista, y se quitó el 29 de noviembre de 2026 por decisión de la parroquia:
el sitio ya está en su dominio y esas marcas lo hacían parecer sin terminar.

**Al completar un dato, borrar su comentario `<!-- FALTA: … -->` y tacharlo
aquí.** Si se agrega un hueco nuevo, ponerle su comentario y sumarlo a esta
lista: es el único sitio donde queda constancia.

Total pendiente: **41 datos**.

## Imágenes — 3 datos

- **Fotografía de la Capilla Sagrado Corazón de Jesús y María** (La Colina
  1476, Colina El Pino). Tiene que tomarla alguien de la parroquia: la
  captura de Google Street View que se propuso lleva la marca «© 2025 Google»
  encima y no se puede publicar. Una foto de teléfono desde la vereda basta.
  Se exporta a 920×600 con
  `python3 herramientas/recortar-fotos.py FOTO capilla-sagrado-corazon --solo ficha --centro 0.5`
  y se reemplaza el panel `.comunidad__foto--sello` de `capillas.html` por un
  `<img class="comunidad__foto ampliable">`, igual que en Horarios.

- **Imagen oficial de la campaña «1% a mi Iglesia»** (la del sello redondo de
  la banda dorada de la portada, `index.html`). Mientras no llegue, el sello
  lleva un «1%» tipográfico. La distribuye la arquidiócesis; sirve cuadrada y
  de unos 300px. Al ponerla se cambia el `<span>` por
  `<img class="franja-uno__sello-foto">`, y el CSS ya la recorta al círculo.
- **Logotipo oficial de la parroquia en SVG** (símbolo + nombre). Hoy la
  cabecera y el pie escriben el nombre como texto al lado del dibujo, y el
  documento de tipografía pide que sea siempre la imagen oficial.

## Sacramentos · `sacramentos.html` — 6 datos

- **Catequesis adultos**: Documentos necesarios, Requisitos.
- **Confirmación**: Documentos necesarios, Requisitos.
- **Primera Comunión**: Documentos necesarios, Requisitos.

## Servicios · `servicios.html` — 2 datos

- **Coronas de Caridad**: Forma de solicitud y coordinación., Qué son y en qué ocasiones se solicitan..

## Pastorales · `pastorales.html` — 26 datos

- **Baile Religioso Toba Guerreros de Dios**: Descripción del grupo.
- **Catequesis adultos**: Coordinador/a.
- **Catequesis bautismal**: Coordinador/a.
- **Catequesis de niños · Primera Comunión**: Coordinador/a.
- **Catequesis matrimonial**: Coordinador/a.
- **Club Adulto Mayor «Amanecer de Lourdes»**: Descripción del grupo.
- **Comunidad Waldo Alcalde**: Descripción del grupo.
- **Comunidad de Adoradores**: Descripción del grupo.
- **Comunidad de Ministros Mandatados**: Descripción del grupo.
- **Coro Aguinaldito**: Descripción del grupo.
- **Coro Matrimonio Rodríguez Gallardo**: Descripción del grupo.
- **Coro Patricio Pastén**: Descripción del grupo.
- **Coro Santa Bernardita**: Descripción del grupo.
- **Coro de Pastoral Juvenil**: Descripción del grupo.
- **Cursillo de Cristiandad**: Descripción del grupo.
- **Legión de María «María Madre del Salvador»**: Descripción del grupo.
- **Misioneros del 1%**: Descripción del grupo.
- **Pastoral Juvenil KERYGMA**: Descripción del grupo.
- **Pastoral Prejuvenil KAIROS**: Descripción del grupo.
- **Pastoral Social Santa Marta**: Descripción del grupo.
- **Pastoral de Acólitos San Carlo Acutis**: Descripción del grupo.
- **Pastoral de Liturgia**: Descripción del grupo.
- **Pastoral de Servidores**: Descripción del grupo.
- **Renovación Carismática**: Descripción del grupo.
- **Solista Pilar Ángel**: Descripción del grupo.
- **Taller de Oración Ignacio Larrañaga**: Descripción del grupo.

## Calendario · `calendario.html` — 4 datos

- **Inmaculada Concepción de la Virgen María**: Lugar de la celebración.
- **Misa de Nochebuena**: Lugar de la celebración.
- **Natividad del Señor**: Lugar de la celebración.
- **Nuestra Señora de Guadalupe**: Lugar de la celebración.
