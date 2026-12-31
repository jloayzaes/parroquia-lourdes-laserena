# Datos que faltan en el sitio

Lista de lo que la parroquia todavía no ha entregado. **En la web no se ve**:
cada hueco está marcado en el HTML con un comentario `<!-- FALTA: … -->`, que
solo lee quien edita el archivo. Antes se publicaba un `[POR COMPLETAR]` a la
vista, y se quitó el 29 de noviembre de 2026 por decisión de la parroquia:
el sitio ya está en su dominio y esas marcas lo hacían parecer sin terminar.

**Al completar un dato, borrar su comentario `<!-- FALTA: … -->` y tacharlo
aquí.** Si se agrega un hueco nuevo, ponerle su comentario y sumarlo a esta
lista: es el único sitio donde queda constancia.

Total pendiente: **57 datos**.

*(La cuenta se comprueba con los comentarios `FALTA:` del HTML: son 56,
más el logotipo SVG, que no tiene hueco marcado porque no es un dato de una
ficha sino una pieza de diseño.)*

## Imágenes — 1 dato

- **Logotipo oficial de la parroquia en SVG** (símbolo + nombre). Hoy la
  cabecera y el pie escriben el nombre como texto al lado del dibujo, y el
  documento de tipografía pide que sea siempre la imagen oficial.

## Sacramentos · `sacramentos.html` — 11 datos

- **Catequesis de adultos**: Documentos necesarios, Requisitos, fecha de
  inicio del próximo grupo.
- **Confirmación**: Documentos necesarios, Requisitos, fecha de inicio de la
  catequesis.
- **Primera Comunión**: Documentos necesarios, Requisitos, fecha de inicio de
  la catequesis.
- **Unción de los enfermos**: los datos que pide Secretaría al solicitarla, y
  qué hacer para una Unción urgente fuera del horario de Secretaría.

Los Requisitos son la edad de ingreso y las condiciones para participar. Las
cinco fechas y datos nuevos los pidió el documento de cambios del 5 de
diciembre de 2026.

## Certificados · `certificados.html` — 3 datos

- **Plazo habitual de respuesta** de Secretaría, para el paso «Te
  respondemos por correo».
- **Formato del N.º de solicitud** que use Secretaría. Mientras tanto lo
  arma el sitio: `C-AAAAMMDD-HHMMSS`.
- **Orientación para un sacramento celebrado en otra parroquia**: cómo
  ubicarla y qué hacer si no se sabe cuál es.

## Servicios · `servicios.html` — 2 datos

- **Coronas de Caridad**: Forma de solicitud y coordinación., Qué son y en qué ocasiones se solicitan..

## Pastorales · `pastorales.html` — 27 datos

- **Día, hora y lugar de reunión de los 29 grupos**. Van en la línea gris
  de cada grupo, junto a quién coordina. Lo pidió el documento de cambios
  del 5 de diciembre de 2026.

- **Baile Religioso Toba Guerreros de Dios**: a quién convoca, en una línea.
- **Catequesis adultos**: Coordinador/a.
- **Catequesis bautismal**: Coordinador/a.
- **Catequesis de niños · Primera Comunión**: Coordinador/a.
- **Catequesis matrimonial**: Coordinador/a.
- **Club Adulto Mayor «Amanecer de Lourdes»**: a quién convoca, en una línea.
- **Comunidad Waldo Alcalde**: a quién convoca, en una línea.
- **Comunidad de Adoradores**: a quién convoca, en una línea.
- **Comunidad de Ministros Mandatados**: a quién convoca, en una línea.
- **Coro Aguinaldito**: a quién convoca, en una línea.
- **Coro Matrimonio Rodríguez Gallardo**: a quién convoca, en una línea.
- **Coro Patricio Pastén**: a quién convoca, en una línea.
- **Coro Santa Bernardita**: a quién convoca, en una línea.
- **Coro de Pastoral Juvenil**: a quién convoca, en una línea.
- **Cursillo de Cristiandad**: a quién convoca, en una línea.
- **Legión de María «María Madre del Salvador»**: a quién convoca, en una línea.
- **Misioneros del 1%**: a quién convoca, en una línea.
- **Pastoral Juvenil KERYGMA**: a quién convoca, en una línea.
- **Pastoral Prejuvenil KAIROS**: a quién convoca, en una línea.
- **Pastoral Social Santa Marta**: a quién convoca, en una línea.
- **Pastoral de Acólitos San Carlo Acutis**: a quién convoca, en una línea.
- **Pastoral de Liturgia**: a quién convoca, en una línea.
- **Pastoral de Servidores**: a quién convoca, en una línea.
- **Renovación Carismática**: a quién convoca, en una línea.
- **Solista Pilar Ángel**: a quién convoca, en una línea.
- **Taller de Oración Ignacio Larrañaga**: a quién convoca, en una línea.

## Nuestra parroquia · `historia.html`, `patrona.html`, `sacerdotes.html`, `capillas.html` — 7 datos

- **Fotografía de cada sacerdote** (tres): Pbro. Marcelo Gálvez Húmeres,
  Pbro. Ariel Robledo Díaz y Pbro. Juan Carlos Álvarez S. Van en un círculo
  de 112px; mientras no lleguen, la tarjeta va sin foto.
- **Una línea de presentación de cada sacerdote**, si la parroquia la
  quiere: es opcional.
- **Horario de visita de la gruta**, para la franja «Visita la gruta de la
  parroquia» de `patrona.html`.
- **Cuenta pública aprobada**, que entra como tercer enlace del cierre de
  `historia.html`.
- **Un mapa con las siete comunidades**, para el enlace «Ver las 7 en el
  mapa» de `capillas.html`.

Los pidió el documento de cambios del 5 de diciembre de 2026 (puntos 18 a
21).

## 1% a mi Iglesia · `uno-por-ciento.html` — 1 dato

- ~~**RUT de la parroquia** para la cuenta del 1%.~~ 81.779.306-1, entregado
  el 5 de diciembre de 2026.
- **Comprobante**: si hay que enviarlo, a qué correo y con qué asunto.

## Avisos · `avisos.html` — 1 dato

- **Inscripción de Catequesis 2027**: hasta cuándo se reciben
  inscripciones. Al saberlo se cambia `data-sin-plazo` por
  `data-hasta="AAAA-MM-DD"` en `avisos.html` y en `index.html`.

## Calendario · `calendario.html` — 4 datos

- **I Domingo de Adviento**: Lugar de la celebración.
- **Nuestra Señora de Guadalupe**: Lugar de la celebración.
- **San Andrés Apóstol**: Lugar de la celebración.
- **Retablo Navideño · Capilla Corpus Christi**: Fecha y hora de la segunda presentación.
- ~~Misas en la Delegación Municipal de Avenida del Mar: los días y la
  hora.~~ Domingos 12:30 hrs., desde el 10 de enero de 2027. Lo dijo la
  parroquia el 27 de diciembre de 2026.
- ~~Inmaculada, Nochebuena y Navidad: si la Misa de las 19:00 se
  mantiene.~~ No se mantiene: en los días especiales se cambia. Resuelto el 5
  de diciembre de 2026; los tres van como «horario especial».

### Fuera de la cuenta: la validación de Secretaría

Los cambios de horario ya publicados —los tres Aguinaldos, la Inmaculada, la
Nochebuena y la Navidad— no llevan `data-validado`, la fecha en que Secretaría los confirmó. No es un
hueco que se vea, pero sin él la caja de cambios de Horarios no dice
«Validado por Secretaría · actualizado el…»: esa línea solo aparece cuando hay
fecha. `python3 herramientas/registro.py` los lista.

### Fuera de la cuenta: la copia de la solicitud al solicitante

`COPIA_AL_SOLICITANTE`, en `sitio.js`, está en `false` hasta comprobar con
un envío real y autorizado que FormSubmit manda la copia con `_cc`. Ver el
apartado de Certificados en `docs/certificados.md`.

### URGENTE, fuera de la cuenta: activar el formulario de certificados

El 5 de diciembre de 2026 se hizo el envío real autorizado, marcado «PRUEBA
DE LA PÁGINA WEB», desde plourdeslaserena.cl/certificados.html, y FormSubmit
contestó **«This form needs Activation»**: el formulario nunca se activó y
**ninguna solicitud ha llegado a Secretaría**. La página sí lo dice como
error, así que nadie creyó haber enviado algo.

FormSubmit mandó a `secretariaplourdes@gmail.com` un correo con el enlace
«Activate Form» (puede estar en spam). Llegaron dos, porque antes se probó
desde la copia local: **vale el de plourdeslaserena.cl**; el de `localhost`
se ignora. Después de pulsarlo hay que repetir un envío de prueba y ver que
llega. Con ese mismo envío se puede decidir `COPIA_AL_SOLICITANTE`.

### Un dominio anterior: no hay

La parroquia no tenía otro sitio publicado (confirmado el 5 de diciembre de
2026), así que el punto 24 no necesita redirecciones 301.

### Fuera de la cuenta: el programa de la fiesta patronal

La banda de la Patrona en la portada y la portada de `patrona.html` tienen
un botón «Programa de la fiesta» comentado. Se enciende cuando la parroquia publique el programa
del 11 de febrero: se descomenta y se le cambia el `href` al aviso que lo traiga.
