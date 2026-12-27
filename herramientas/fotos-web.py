#!/usr/bin/env python3
"""Genera las versiones WebP que sirve el sitio a partir de los originales.

El original (JPG o PNG) se queda en sitio/assets/img como pieza maestra; el
sitio enlaza el .webp que sale de aquí, y en algunas fotos además una versión
más angosta para el teléfono (-460.webp, -240.webp…), que el navegador elige
con srcset. Lo pide el punto 24 del documento de cambios.

    python3 herramientas/fotos-web.py          # regenera todo lo que cambió
    python3 herramientas/fotos-web.py --todo   # regenera todo

AL REEMPLAZAR UNA FOTO: se reemplaza el original con el mismo nombre y se
corre este script. Si es una foto nueva, se agrega a FOTOS más abajo.
"""
import os, sys
from PIL import Image, ImageOps

IMG = os.path.join(os.path.dirname(__file__), "..", "sitio", "assets", "img")

# nombre del original: anchos extra (además del tamaño original)
FOTOS = {
    # Fondos de sección (CSS): solo el tamaño original, cada uno con su -movil.
    # Van a calidad 60 (ver FONDOS): llevan encima un velo que tapa el detalle.
    "portada-parroquia.jpg": [], "portada-parroquia-movil.jpg": [],
    "banda-gruta.jpg": [], "banda-gruta-movil.jpg": [],
    "uno-asamblea.jpg": [], "uno-asamblea-movil.jpg": [],
    # Comunidades
    "templo-parroquia.jpg": [460],
    "capilla-santuario.jpg": [460], "capilla-corpus-christi.jpg": [460],
    "capilla-misericordia.jpg": [460], "capilla-sagrado-corazon.jpg": [460],
    "capilla-san-joaquin.jpg": [460], "capilla-santiago.jpg": [460],
    # Portada, historia y Patrona
    "comunidad-inicio.jpg": [724], "comunidad-inicio-movil.jpg": [],
    "historia-templo-hoy.jpg": [440], "historia-templo-anos-80.jpg": [],
    "gruta-patrona.jpg": [440],
    # Sacramentos: el selector las muestra a 72px y la ficha a 120
    "sacramento-bautismo.jpg": [240], "sacramento-primera-comunion.jpg": [240],
    "sacramento-confirmacion.jpg": [240], "sacramento-catequesis-adultos.jpg": [240],
    "sacramento-matrimonio.jpg": [240], "sacramento-reconciliacion.jpg": [240],
    "sacramento-uncion.jpg": [240],
    # El pesebre de la cabecera (Navidad): se ve a 88px de alto en el
    # escritorio y a 44–56 en el teléfono, así que bastan 320 y 220 de ancho
    "navidad-pesebre-azul.webp": [320, 220],
    # Logo (con transparencia)
    "marca-navy.png": [], "marca-blanco.png": [],
    # Piezas de los avisos: ya son WebP de 1600x800; se agrega la de 800
    "aviso-aguinaldos-portada.webp": [800], "aviso-caja-navidena-portada.webp": [800],
    "aviso-inmaculada-portada.webp": [800], "aviso-misas-navidad-portada.webp": [800],
    "aviso-uno-por-ciento-portada.webp": [800],
    # Término de Año: la parroquia mandó el afiche vertical (900x1600). La
    # pieza 2:1 es el afiche reducido sobre un fondo de sí mismo difuminado;
    # al pincharla se ve el afiche entero (data-grande).
    "aviso-termino-de-ano-portada.webp": [800], "aviso-termino-de-ano-afiche.jpg": [],
    # Portadas de los videos de Instagram de la portada (360x640, como las da
    # Instagram). Se ven a unos 270px de ancho: no hace falta otra versión.
    "video-retablo-navideno.jpg": [], "video-campana-solidaria.jpg": [],
    "video-pentecostes.jpg": [], "video-nochebuena.jpg": [],
}
CALIDAD = 78
FONDOS = {n for n in FOTOS if n.startswith(("portada-parroquia", "banda-gruta", "uno-asamblea"))}

def guardar(im, destino, calidad=CALIDAD):
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        im.save(destino, "WEBP", quality=90, method=6)
    else:
        im.convert("RGB").save(destino, "WEBP", quality=calidad, method=6)

def main():
    todo = "--todo" in sys.argv
    hechos = 0
    for nombre, anchos in FOTOS.items():
        origen = os.path.join(IMG, nombre)
        if not os.path.exists(origen):
            print("FALTA EL ORIGINAL:", nombre); continue
        base, ext = os.path.splitext(origen)
        im = ImageOps.exif_transpose(Image.open(origen))
        salidas = [] if ext == ".webp" else [(base + ".webp", None)]
        salidas += [(f"{base}-{a}.webp", a) for a in anchos]
        for destino, ancho in salidas:
            if not todo and os.path.exists(destino) and os.path.getmtime(destino) >= os.path.getmtime(origen):
                continue
            pieza = im
            if ancho:
                pieza = im.resize((ancho, round(im.height * ancho / im.width)), Image.LANCZOS)
            guardar(pieza, destino, 60 if nombre in FONDOS else CALIDAD)
            hechos += 1
            print(f"{os.path.basename(destino):40} {pieza.size[0]}x{pieza.size[1]}  {os.path.getsize(destino)//1024} KB"
                  + (f"   (original {os.path.getsize(origen)//1024} KB)" if not ancho else ""))
    print(f"{hechos} archivos escritos.")

main()
