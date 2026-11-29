#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Mantiene los íconos del sitio.

Los íconos eran Phosphor por CDN: 160 KB de hoja de estilo y tipografía para
26 dibujos. Ahora van como símbolos SVG dentro de cada página: unos 13 KB, sin
petición externa y sin depender de un CDN ajeno.

  python3 herramientas/iconos.py            comprueba y reescribe el sprite
  python3 herramientas/iconos.py --traer N  descarga el ícono N de Phosphor

Para agregar un ícono nuevo: primero --traer, luego sin argumentos.
"""
import re, os, sys, glob, subprocess

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITIO = os.path.join(RAIZ, "sitio")
GUARDA = os.path.join(RAIZ, "herramientas", "iconos")
CDN = "https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/thin/{}-thin.svg"
INICIO = "<!-- ICONOS -->"
FIN = "<!-- /ICONOS -->"


def traer(nombre):
    os.makedirs(GUARDA, exist_ok=True)
    destino = os.path.join(GUARDA, nombre + ".svg")
    subprocess.run(["curl", "-s", "-m", "20", "-o", destino, CDN.format(nombre)], check=True)
    if "<svg" not in open(destino, encoding="utf-8").read():
        os.remove(destino)
        sys.exit(f"No existe el ícono «{nombre}» en Phosphor Thin.")
    print(f"guardado: {destino}")


def usados():
    """Los íconos que pide el sitio: los de las páginas Y los que inyecta el
    JavaScript. Olvidar el JavaScript costó cuatro íconos invisibles —entre
    ellos la equis de cerrar de las dos ventanas modales, que dejó un botón
    vacío— porque la migración a SVG solo tocó el HTML."""
    nombres = set()
    for f in glob.glob(os.path.join(SITIO, "*.html")) + \
             glob.glob(os.path.join(SITIO, "assets", "js", "*.js")):
        s = open(f, encoding="utf-8").read()
        nombres |= set(re.findall(r'<use href="#i-([a-z0-9-]+)"', s))
        # Restos de la época del CDN: si queda alguno, el ícono no se ve.
        for viejo_ph in re.findall(r'ph-thin ph-([a-z0-9-]+)', s):
            print("  OJO  %s todavía usa la clase de Phosphor ph-%s: ese ícono "
                  "no se ve. Cámbialo por <i class=\"ico\"><svg><use "
                  'href="#i-%s"></use></svg></i>' % (os.path.basename(f), viejo_ph, viejo_ph))
    return nombres


def sprite():
    simbolos = []
    for f in sorted(glob.glob(os.path.join(GUARDA, "*.svg"))):
        n = os.path.basename(f)[:-4]
        cuerpo = re.search(r"<svg[^>]*>(.*)</svg>",
                           open(f, encoding="utf-8").read(), re.S).group(1).strip()
        simbolos.append(f'<symbol id="i-{n}" viewBox="0 0 256 256">{cuerpo}</symbol>')
    return (INICIO + '\n<svg xmlns="http://www.w3.org/2000/svg" style="display:none" '
            'aria-hidden="true">' + "".join(simbolos) + "</svg>\n" + FIN)


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "--traer":
        traer(sys.argv[2]); sys.exit()

    guardados = {os.path.basename(f)[:-4] for f in glob.glob(os.path.join(GUARDA, "*.svg"))}
    faltan = usados() - guardados
    if faltan:
        sys.exit("Faltan íconos: " + ", ".join(sorted(faltan)) +
                 "\nTráelos con:  python3 herramientas/iconos.py --traer NOMBRE")
    sobran = guardados - usados()

    nuevo, n = sprite(), 0
    for f in sorted(glob.glob(os.path.join(SITIO, "*.html"))):
        s = open(f, encoding="utf-8").read()
        if INICIO not in s:
            continue
        s2 = re.sub(re.escape(INICIO) + r".*?" + re.escape(FIN), lambda _: nuevo, s, flags=re.S)
        if s2 != s:
            open(f, "w", encoding="utf-8").write(s2); n += 1
    print(f"{len(guardados)} íconos · sprite reescrito en {n} páginas" +
          (f" · sin usar: {', '.join(sorted(sobran))}" if sobran else ""))
