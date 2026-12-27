#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 14, ejecutado. Necesita git-filter-repo (pip install git-filter-repo).
# Uso:  bash en/comprobaciones/14.sh > en/comprobaciones/14.txt
. "$(dirname "$0")/../../comprobaciones/comun.sh"
clave(){ nuevo; pon recipe.txt Tortilla "4 eggs" "5 potatoes" salt; c "First recipe"; pon key.txt "the oven key is 0000"; c "Turn on the oven"; git rm -q key.txt; c "Remove the key"; pon recipe.txt Tortilla "6 eggs" "5 potatoes" salt; c "More eggs"; }
echo "== 1 · quien clona se la lleva"; clave; git clone -q . "$D/copia"; (cd "$D/copia"; ls; git log --oneline -S 0000); rm -rf "$D/copia"
echo "== 3 · el programa la lee de fuera"; cat > oven.py <<'P'
import os
key = os.environ.get("OVEN_KEY")
print("Turning on the oven" if key else "OVEN_KEY is missing")
P
python3 oven.py; OVEN_KEY=0000 python3 oven.py
echo "== 3 · .env ignorado, el ejemplo no"; nuevo; echo .env > .gitignore; echo OVEN_KEY=0000 > .env; echo OVEN_KEY= > .env.example; git status -s
echo "== 8 · un título que es una orden"; t=$'Salt missing"; echo "AND NOW I\'M IN CHARGE'; echo 'echo "New issue: TITLE"' > a.sh; python3 - "$t" <<'P'
import sys; s = open("a.sh").read().replace("TITLE", sys.argv[1]); open("b.sh", "w").write(s); print(s, end="")
P
echo "--"; bash -e b.sh; echo "-- con una variable"; echo 'echo "New issue: $TITLE"' > d.sh; TITLE=$t bash -e d.sh
echo "== 9 · filter-repo"; clave; g; mkdir -p "$D/bin"; ln -sf "$(command -v "$G")" "$D/bin/git"; PATH="$D/bin:$PATH" python3 "$(command -v git-filter-repo)" --force --quiet --invert-paths --path key.txt; echo "--"; g; echo "[$(git log --oneline -S 0000)]"
