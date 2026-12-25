"""Comprueba la receta. Si algo falla, lo dice y termina con un 1.

    python3 comprueba.py cantidades
    python3 comprueba.py enlaces
"""
import pathlib
import re
import sys

fallos = []

if sys.argv[1] == "cantidades":
    lineas = pathlib.Path("receta.txt").read_text("utf-8").splitlines()
    # la línea 1 es el título
    for n, linea in enumerate(lineas[1:], start=2):
        if linea != "sal" and not linea[:1].isdigit():
            fallos.append(f"receta.txt, línea {n}: «{linea}» no dice cuánto")

if sys.argv[1] == "enlaces":
    texto = pathlib.Path("README.md").read_text("utf-8")
    # lo que va entre paréntesis en [así](aquí)
    for destino in re.findall(r"\]\((.+?)\)", texto):
        if not pathlib.Path(destino).exists():
            fallos.append(f"README.md enlaza a {destino}, que no existe")

print("\n".join(fallos) or "Todo bien")
sys.exit(1 if fallos else 0)
