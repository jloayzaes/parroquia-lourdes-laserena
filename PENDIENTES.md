# Datos que faltan en el sitio

Lista de lo que la parroquia todavía no ha entregado. **En la web no se ve**:
cada hueco está marcado en el HTML con un comentario `<!-- FALTA: … -->`, que
solo lee quien edita el archivo. Antes se publicaba un `[POR COMPLETAR]` a la
vista, y se quitó el 29 de noviembre de 2026 por decisión de la parroquia:
el sitio ya está en su dominio y esas marcas lo hacían parecer sin terminar.

**Al completar un dato, borrar su comentario `<!-- FALTA: … -->` y tacharlo
aquí.** Si se agrega un hueco nuevo, ponerle su comentario y sumarlo a esta
lista: es el único sitio donde queda constancia.

Total pendiente: **43 datos**.

*(La cuenta se comprueba con los comentarios `FALTA:` del HTML: son 42,
más el logotipo SVG, que no tiene hueco marcado porque no es un dato de una
ficha sino una pieza de diseño.)*

## Imágenes — 1 dato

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

## Calendario · `calendario.html` — 7 datos

- **I Domingo de Adviento**: Lugar de la celebración.
- **Nuestra Señora de Guadalupe**: Lugar de la celebración.
- **San Andrés Apóstol**: Lugar de la celebración.
- **Retablo Navideño · Capilla Corpus Christi**: Fecha y hora de la segunda presentación.
- **Solemnidad de la Inmaculada · martes 8**: si la Misa habitual de las
  19:00 se mantiene además de la de las 11:00 en la gruta.
- **Misas de Nochebuena · jueves 24**: si la Misa habitual de las 19:00 en la
  parroquia se mantiene además de la de las 21:00.
- **Natividad del Señor · viernes 25**: si la Misa habitual de las 19:00 se
  mantiene además de la de las 11:00.

Las tres últimas son la misma pregunta a Secretaría, y de la respuesta sale la
etiqueta de la barra azul: si la de 19:00 **se mantiene** es «misa adicional»;
si **se reemplaza**, «horario especial». Hoy llevan `data-estado="por-confirmar"`,
que las hace salir en la barra igual, pero sin etiqueta. Al confirmar se cambia
ese valor por el bueno y se borra el comentario.

## Avisos · `avisos.html` — 1 dato

- **Campaña Caja Navideña**: dónde y en qué horario se entregan las cajas.
  Cuando llegue va como fila «Entrega», debajo del resumen: el comentario
  del HTML trae el bloque listo para copiar.

### Fuera de la cuenta: la validación de Secretaría

Los cambios de horario ya publicados —los tres Aguinaldos y la suspensión del
26— no llevan `data-validado`, la fecha en que Secretaría los confirmó. No es un
hueco que se vea, pero sin él la caja de cambios de Horarios no dice
«Validado por Secretaría · actualizado el…»: esa línea solo aparece cuando hay
fecha. `python3 herramientas/registro.py` los lista.

### Fuera de la cuenta: el programa de la fiesta patronal

La banda de la Patrona en la portada tiene un botón «Programa de la fiesta»
comentado en `index.html`. Se enciende cuando la parroquia publique el programa
del 11 de febrero: se descomenta y se le cambia el `href` al aviso que lo traiga.
