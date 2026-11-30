# -*- coding: utf-8 -*-
"""Cambia el aviso de la barra superior en las trece páginas de una vez.

La barra lleva el aviso vigente —una kermés, una celebración, una campaña— y
está repetida en las trece páginas porque el sitio no tiene build. Editarlas a
mano es cómo se termina con un aviso de septiembre en noviembre.

    python3 herramientas/aviso-barra.py "Caja Navideña · hasta el 22 de diciembre" "avisos.html#aviso-caja-navidena"
    python3 herramientas/aviso-barra.py --quitar

Después de usarlo no hace falta versionar nada: solo cambia HTML.

OJO: el aviso **se pone y se quita**. Una campaña con fecha de término hay que
sacarla el día que termina, y eso no lo hace nadie solo.
"""
import glob, io, re, os, sys, html

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "sitio"))

# El hueco del aviso va entre el comentario que lo explica y el dato del
# teléfono. Se ancla así y no al propio <span> del aviso porque cuando no hay
# aviso ese <span> no existe, y la herramienta tiene que saber INSERTAR, no
# solo reemplazar: hasta hoy solo sabía reemplazar y no hacía nada.
HUECO = re.compile(
    r'(<!-- AVISO DE LA BARRA.*?-->\n)'
    r'(.*?)'
    r'(      <span class="barra-superior__dato"><i class="ico" aria-hidden="true">'
    r'<svg><use href="#i-phone">)', re.S)

if len(sys.argv) == 2 and sys.argv[1] == "--quitar":
    aviso = "      \n"
elif len(sys.argv) == 3:
    texto, destino = html.escape(sys.argv[1]), html.escape(sys.argv[2], quote=True)
    # Ícono del sprite, no la clase ph-thin del CDN: la tipografía de Phosphor
    # salió del sitio en noviembre de 2026 y esta herramienta se quedó atrás,
    # así que ponía un <i> vacío —un ícono fantasma— en las trece páginas.
    aviso = ('      <span class="barra-superior__dato barra-superior__aviso">'
             '<i class="ico" aria-hidden="true"><svg><use href="#i-calendar-dots">'
             '</use></svg></i>'
             '<a href="%s">%s</a></span>\n' % (destino, texto))
else:
    print(__doc__)
    sys.exit(1)

n = 0
for f in sorted(glob.glob("*.html")):
    if f.startswith("_"):
        continue
    s = io.open(f, encoding="utf-8").read()
    s2, cuantos = HUECO.subn(lambda m: m.group(1) + aviso + m.group(3), s)
    if cuantos == 0:
        print("  %s: no se encontró el hueco del aviso" % f)
        continue
    if s2 != s:
        io.open(f, "w", encoding="utf-8").write(s2)
        n += 1
print("%d páginas actualizadas" % n if n else "No había nada que cambiar.")
