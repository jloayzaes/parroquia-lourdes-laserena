#!/usr/bin/env python3
"""Revisa el registro de celebraciones y cambios de horario.

El registro es la agenda de sitio/calendario.html: la lista
<ol class="agenda">. De ahí leen la barra azul de las trece páginas y el
bloque «Este mes en la parroquia» de la portada, así que una entrada mal
escrita se ve en todo el sitio a la vez. Este script la revisa antes de
subirla:

    python3 herramientas/registro.py

Termina con error si algo está roto —un id repetido, una fecha imposible, un
estado mal escrito— y avisa de lo que no rompe pero conviene mirar, como un
cambio de horario que Secretaría todavía no ha validado.

Lo que NO hace es decir qué mostrará la barra tal día: eso lo dice el sitio
mismo, abriendo cualquier página con  ?ahora=2026-12-24T17:00  al final de
la dirección. Así hay una sola implementación de la regla, la de sitio.js, y
no dos que puedan contradecirse.
"""
import calendar
import datetime
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CALENDARIO = RAIZ / "sitio" / "calendario.html"

TIPOS = {"parroquia", "liturgia"}
ESTADOS = {"horario-especial", "misa-adicional", "suspendida", "por-confirmar"}
HORA = re.compile(r"\d{1,2}:\d{2}")


class Lector(HTMLParser):
    """Recoge cada <li class="actividad"> con sus atributos y el texto de sus
    piezas. Las listas de templos llevan <li> dentro, así que se cuenta la
    profundidad para saber cuándo se cierra la actividad y no un templo."""

    def __init__(self):
        super().__init__()
        self.agenda = None
        self.entradas = []
        self.actual = None
        self.prof = 0
        self.pieza = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        clases = (a.get("class") or "").split()
        if tag == "ol" and "agenda" in clases:
            self.agenda = a
        if tag == "li" and "actividad" in clases and self.actual is None:
            self.actual = {"attrs": a, "piezas": {}, "templos": 0, "linea": self.getpos()[0]}
            self.prof = 1
            return
        if self.actual is None:
            return
        if tag == "li":
            self.prof += 1
            if self.pieza is None or self.pieza == "templos":
                self.actual["templos"] += 1
        for c in clases:
            if c.startswith("actividad__"):
                self.pieza = c[len("actividad__"):]
                self.actual["piezas"].setdefault(self.pieza, "")

    def handle_endtag(self, tag):
        if self.actual is None:
            return
        if tag == "li":
            self.prof -= 1
            if self.prof == 0:
                self.entradas.append(self.actual)
                self.actual = None
                self.pieza = None
        elif tag in ("p", "h3") and self.pieza != "templos":
            self.pieza = None
        elif tag == "ol" and self.pieza == "templos":
            self.pieza = None

    def handle_data(self, data):
        if self.actual is not None and self.pieza and self.pieza != "templos":
            self.actual["piezas"][self.pieza] += data


def fecha_valida(texto):
    try:
        return datetime.date.fromisoformat(texto)
    except (TypeError, ValueError):
        return None


def main():
    lector = Lector()
    lector.feed(CALENDARIO.read_text(encoding="utf-8"))
    errores, avisos, pendientes = [], [], []

    if not lector.agenda:
        print("No encontré <ol class=\"agenda\"> en calendario.html.")
        return 1

    mes = lector.agenda.get("data-mes", "")
    m = re.fullmatch(r"(\d{4})-(\d{2})", mes)
    if not m:
        errores.append(f"data-mes=\"{mes}\" no tiene el formato AAAA-MM")
        inicio = fin = None
    else:
        anio, num = int(m[1]), int(m[2])
        inicio = datetime.date(anio, num, 1)
        fin = datetime.date(anio, num, calendar.monthrange(anio, num)[1])
        desde = lector.agenda.get("data-desde")
        if desde:
            d = fecha_valida(desde)
            if not d:
                errores.append(f"data-desde=\"{desde}\" no es una fecha AAAA-MM-DD")
            elif d < inicio:
                inicio = d

    vistos = {}
    for e in lector.entradas:
        a, p = e["attrs"], {k: " ".join(v.split()) for k, v in e["piezas"].items()}
        titulo = p.get("titulo") or "(sin título)"
        donde = f"línea {e['linea']} · {titulo}"
        ident, fecha_txt = a.get("id", ""), a.get("data-fecha", "")
        fecha = fecha_valida(fecha_txt)

        if not fecha:
            errores.append(f"{donde}: data-fecha=\"{fecha_txt}\" no es una fecha real")
        elif inicio and not (inicio <= fecha <= fin):
            avisos.append(f"{donde}: el {fecha_txt} queda fuera del mes del calendario")

        if not ident:
            errores.append(f"{donde}: le falta el id (por ejemplo {fecha_txt}-nombre)")
        else:
            if ident in vistos:
                errores.append(f"{donde}: el id «{ident}» ya lo usa la línea {vistos[ident]}")
            vistos[ident] = e["linea"]
            if not re.fullmatch(r"\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*", ident):
                errores.append(f"{donde}: el id «{ident}» va en minúsculas, sin tildes y con guiones")
            elif fecha_txt and not ident.startswith(fecha_txt + "-"):
                errores.append(f"{donde}: el id «{ident}» no empieza por su fecha, {fecha_txt}")

        tipo = a.get("data-tipo", "")
        if tipo not in TIPOS:
            errores.append(f"{donde}: data-tipo=\"{tipo}\" tiene que ser parroquia o liturgia")

        estado = a.get("data-estado")
        hora = HORA.search(p.get("hora", ""))
        if estado is not None:
            if estado not in ESTADOS:
                errores.append(f"{donde}: data-estado=\"{estado}\" no es ninguno de los permitidos: "
                               + ", ".join(sorted(ESTADOS)))
            elif estado == "por-confirmar":
                pendientes.append(f"{fecha_txt} · {titulo}: falta saber si es horario especial o misa adicional")
            else:
                val = a.get("data-validado")
                if not val:
                    avisos.append(f"{donde}: es un cambio de horario y Secretaría no lo ha validado (data-validado)")
                elif not fecha_valida(val):
                    errores.append(f"{donde}: data-validado=\"{val}\" no es una fecha AAAA-MM-DD")
            if estado == "suspendida" and not p.get("nota"):
                errores.append(f"{donde}: una suspendida necesita su actividad__nota, que es lo que dice la barra")
        if tipo == "parroquia" and not hora and estado is None:
            avisos.append(f"{donde}: es de la parroquia pero no tiene hora, así que no saldrá en la barra")

    # Los avisos de la portada sacan sus fechas y su estado del registro por
    # el id de cada entrada (data-registro). Un id mal escrito no rompe nada
    # a la vista: el aviso se da por pasado y se retira solo. Por eso se mira
    # aquí. Un id de un mes que ya se fue es lo esperable, y también se avisa
    # para que el aviso se quite de index.html.
    # La página de Avisos hace lo mismo, y además sus botones «Agregar a mi
    # calendario» (data-ics) buscan sus actividades por id.
    for nombre in ("index.html", "avisos.html"):
        pagina = RAIZ / "sitio" / nombre
        if not pagina.exists():
            continue
        # Sin los comentarios: las instrucciones de copiar y pegar traen
        # data-registro="…" de ejemplo.
        texto = re.sub(r"<!--.*?-->", "", pagina.read_text(encoding="utf-8"), flags=re.S)
        for lista in re.findall(r'data-(?:registro|ics)="([^"]*)"', texto):
            for ident in lista.split():
                if ident not in vistos:
                    avisos.append(f"{nombre}: un aviso nombra «{ident}», que no está en el calendario")

    total = len(lector.entradas)
    cambios = sum(1 for e in lector.entradas if e["attrs"].get("data-estado"))
    print(f"Registro: {total} entradas, {cambios} con cambio de horario.\n")
    for titulo, lista in (("ERRORES", errores), ("Avisos", avisos), ("Por confirmar", pendientes)):
        if lista:
            print(f"{titulo} ({len(lista)}):")
            for x in lista:
                print("  ·", x)
            print()
    if not errores:
        print("Sin errores. Para ver qué dirá la barra un día cualquiera, abre una página con")
        print("  ?ahora=AAAA-MM-DDTHH:MM  al final de la dirección.")
    return 1 if errores else 0


if __name__ == "__main__":
    sys.exit(main())
