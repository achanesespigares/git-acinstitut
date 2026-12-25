#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 14, ejecutado. Necesita git-filter-repo (pip install git-filter-repo).
# Uso:  bash comprobaciones/14.sh > comprobaciones/14.txt
. "$(dirname "$0")/comun.sh"
clave(){ nuevo; pon receta.txt Tortilla "4 huevos" "5 patatas" sal; c "Primera receta"; pon clave.txt "la clave del horno es 0000"; c "Enciende el horno"; git rm -q clave.txt; c "Quita la clave"; pon receta.txt Tortilla "6 huevos" "5 patatas" sal; c "Más huevos"; }
echo "== 1 · quien clona se la lleva"; clave; git clone -q . "$D/copia"; (cd "$D/copia"; ls; git log --oneline -S 0000); rm -rf "$D/copia"
echo "== 3 · el programa la lee de fuera"; cat > horno.py <<'P'
import os
clave = os.environ.get("CLAVE_HORNO")
print("Enciendo el horno" if clave else "Falta CLAVE_HORNO")
P
python3 horno.py; CLAVE_HORNO=0000 python3 horno.py
echo "== 3 · .env ignorado, el ejemplo no"; nuevo; echo .env > .gitignore; echo CLAVE_HORNO=0000 > .env; echo CLAVE_HORNO= > .env.example; git status -s
echo "== 8 · un título que es una orden"; t='Falta sal"; echo "Y AHORA MANDO YO'; echo 'echo "Nuevo issue: TITULO"' > a.sh; python3 - "$t" <<'P'
import sys; s = open("a.sh").read().replace("TITULO", sys.argv[1]); open("b.sh", "w").write(s); print(s, end="")
P
echo "--"; bash -e b.sh; echo "-- con una variable"; echo 'echo "Nuevo issue: $TITULO"' > d.sh; TITULO=$t bash -e d.sh
echo "== 9 · filter-repo"; clave; g; mkdir -p "$D/bin"; ln -sf "$(command -v "$G")" "$D/bin/git"; PATH="$D/bin:$PATH" python3 "$(command -v git-filter-repo)" --force --quiet --invert-paths --path clave.txt; echo "--"; g; echo "[$(git log --oneline -S 0000)]"
