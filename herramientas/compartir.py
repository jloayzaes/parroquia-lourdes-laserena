#!/usr/bin/env python3
"""Genera una página para compartir por cada aviso de avisos.html.

WhatsApp, Facebook y X arman la vista previa de un enlace con las etiquetas
Open Graph de la página, y la parte de después del # no la miran: todos los
avisos compartidos como avisos.html#aviso-… salían con la misma foto del
frontis y el título genérico «Avisos». El punto 24 del documento de cambios
pide título, descripción e imagen propios para cada aviso.

Así que cada aviso tiene una página mínima en sitio/compartir/<id>.html, con
sus etiquetas, que manda al visitante a avisos.html#<id> en cuanto se abre.
La imagen es la pieza del aviso recortada a 1200x630 en JPG, que es la medida
que piden esas aplicaciones y el formato que todas leen.

De cada <article class="aviso" id="…"> toma:
  · el título y el texto, de data-titulo y data-texto de su botón Compartir;
  · la imagen, de su <img class="aviso__imagen">, y su alt;
  · el resumen (.aviso__resumen), si lo tiene, para alargar la descripción.

    python3 herramientas/compartir.py

CORRERLO cada vez que se agregue, se quite o se cambie un aviso. Borra las
páginas de los avisos que ya no están en avisos.html.
"""
import html, os, re, sys
from PIL import Image, ImageOps

RAIZ = os.path.join(os.path.dirname(__file__), "..", "sitio")
DOMINIO = "https://plourdeslaserena.cl"
SITIO = "Parroquia Nuestra Señora de Lourdes · La Serena"

def texto(fragmento):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", fragmento))).strip()

def main():
    fuente = open(os.path.join(RAIZ, "avisos.html"), encoding="utf-8").read()
    fuente = re.sub(r"<!--.*?-->", "", fuente, flags=re.S)
    carpeta = os.path.join(RAIZ, "compartir")
    os.makedirs(carpeta, exist_ok=True)
    hechos = set()
    for m in re.finditer(r'<article class="aviso[^"]*" id="([^"]+)"(.*?)</article>', fuente, flags=re.S):
        ident, cuerpo = m.group(1), m.group(2)
        boton = re.search(r'<button[^>]*data-compartir="[^"]*"[^>]*>', cuerpo)
        img = re.search(r'<img class="aviso__imagen[^"]*" src="assets/img/([^"]+)"[^>]*alt="([^"]*)"', cuerpo)
        if not boton or not img:
            print(f"  {ident}: sin botón Compartir o sin imagen, se salta"); continue
        titulo = html.unescape(re.search(r'data-titulo="([^"]*)"', boton.group(0)).group(1))
        dato = html.unescape(re.search(r'data-texto="([^"]*)"', boton.group(0)).group(1))
        resumen = re.search(r'<p class="aviso__resumen">(.*?)</p>', cuerpo, flags=re.S)
        descripcion = dato + (". " + texto(resumen.group(1)) if resumen else "")

        # La imagen: la pieza 2:1 escalada a 630 de alto y recortada al centro.
        jpg = f"og-{ident}.jpg"
        pieza = ImageOps.exif_transpose(Image.open(os.path.join(RAIZ, "assets", "img", img.group(1)))).convert("RGB")
        alto = 630; ancho = round(pieza.width * alto / pieza.height)
        pieza = pieza.resize((ancho, alto), Image.LANCZOS)
        x = max(0, (ancho - 1200) // 2)
        pieza.crop((x, 0, x + 1200, alto)).save(os.path.join(RAIZ, "assets", "img", jpg), "JPEG", quality=82, optimize=True, progressive=True)

        e = lambda s: html.escape(s, quote=True)
        destino = f"../avisos.html#{ident}"
        pagina = f"""<!doctype html>
<html lang="es-CL">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- GENERADA por herramientas/compartir.py desde avisos.html: no se edita a
     mano, se cambia el aviso y se vuelve a correr la herramienta. Existe solo
     para que el enlace compartido lleve la foto y el título de este aviso. -->
<title>{e(titulo)} · {e(SITIO)}</title>
<meta name="description" content="{e(descripcion)}">
<meta name="robots" content="noindex, follow">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CL">
<meta property="og:site_name" content="{e(SITIO)}">
<meta property="og:title" content="{e(titulo)}">
<meta property="og:description" content="{e(descripcion)}">
<meta property="og:url" content="{DOMINIO}/compartir/{ident}.html">
<meta property="og:image" content="{DOMINIO}/assets/img/{jpg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{e(img.group(2))}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../assets/img/favicon.png" type="image/png">
<script>location.replace("{destino}");</script>
</head>
<body>
<p><a href="{destino}">{e(titulo)}</a></p>
</body>
</html>
"""
        open(os.path.join(carpeta, f"{ident}.html"), "w", encoding="utf-8").write(pagina)
        hechos.add(ident)
        print(f"  compartir/{ident}.html · {jpg}")

    for f in os.listdir(carpeta):
        ident = f[:-5]
        if f.endswith(".html") and ident not in hechos:
            os.remove(os.path.join(carpeta, f))
            jpg = os.path.join(RAIZ, "assets", "img", f"og-{ident}.jpg")
            if os.path.exists(jpg): os.remove(jpg)
            print(f"  retirada compartir/{f}: el aviso ya no está")
    print(f"{len(hechos)} páginas para compartir.")

main()
