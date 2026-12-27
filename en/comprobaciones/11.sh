#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 11, ejecutado. Uso:  bash en/comprobaciones/11.sh > en/comprobaciones/11.txt
R=$(cd "$(dirname "$0")/.." && pwd); D=$(mktemp -d); trap 'rm -rf "$D"' EXIT; cd "$D"; cp "$R/programs/check.py" .
echo "== 1 · bien y mal"; printf 'Tortilla\n4 eggs\n5 potatoes\nsalt\n' > recipe.txt; python3 check.py amounts; echo $?; printf 'Tortilla\n4 eggs\n5 potatoes\nonion\nsalt\n' > recipe.txt; python3 check.py amounts; echo $?
echo "== ej 2 · la carpeta vacía"; mkdir vacia; (cd vacia; python3 check.py amounts; echo $?) 2>&1 | sed 's#/.*/vacia/#…/#'
echo "== ej 3 · qué pasos se hacen"; for caso in "0 0 0" "0 2 0" "1 0 0"; do n=0; mal=0; for x in $caso; do n=$((n+1)); bash -e -c "exit $x" || { mal=1; break; }; done; echo "$caso → $([ $mal = 0 ] && echo verde || echo rojo), pasos hechos: $n"; done
echo "== ej 4 · escribe errores y acaba con 0"; python3 -c 'print("THERE ARE 14 ERRORS")'; echo $?; python3 -c 'import sys; print("THERE ARE 14 ERRORS"); sys.exit(1)'; echo $?
echo "== 5 y ej 8 · cuentas"; python3 -c 'print(round(12/0.006), "minutos;", 2*3*2, "trabajos;", 2*3*2*4, "minutos;", round(48*0.006, 3), "dólares;", int(12/(48*0.006)), "ejecuciones")'
echo "== 8 · la matriz"; python3 -c 'print(3*3, 3*3*4)'
python3 - "$R" <<'P'
import sys, yaml, pathlib, re
R = pathlib.Path(sys.argv[1]); print("== los YAML del texto se leen")
for c in ("11-actions", "12-pages", "14-secrets"):
    t = (R / f"chapters/{c}.md").read_text(); print(c, sum(yaml.safe_load(b) is not None for b in re.findall(r"^ *```yaml\n(.*?)\n *```", t, re.S | re.M)), "bien")
for f in ("check.yml", "publish.yml", "CITATION.cff"): print(f, list(yaml.safe_load((R / "programs" / f).read_text())))
try: yaml.safe_load('- run: echo "Done: all good"'); print("dos puntos: vale")
except yaml.YAMLError as e: print("dos puntos y un espacio: da error")
print(yaml.safe_load('- run: |\n    echo "Done: all good"'))
P
