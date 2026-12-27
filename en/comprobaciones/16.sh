#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 16, ejecutado. Uso:  bash en/comprobaciones/16.sh > en/comprobaciones/16.txt
. "$(dirname "$0")/../../comprobaciones/comun.sh"; L=$(cd "$(dirname "$0")/.." && pwd); export PYTHONDONTWRITEBYTECODE=1
base(){ nuevo; cp "$L/programs/check.py" .; pon recipe.txt Tortilla "4 eggs" "5 potatoes" oil salt; c "First recipe"; }
echo "== 1 · antes de tocar nada"; base; python3 check.py amounts; echo "sale con un $?"
echo "== 1 · la entrega B: la receta sigue sin decir cuánto"; sed -i 's/if line != "salt" and not/if line not in ("salt", "oil") and not/' check.py; python3 check.py amounts; sed -n 4p recipe.txt
echo "== 2 · la comprobación aflojada deja pasar «salsa de tomate»"; base; echo "salted butter" >> recipe.txt; sed -i 's/^oil$/200 ml of oil/' recipe.txt; python3 check.py amounts; sed -i 's/if line != "salt" and not/if "salt" not in line and not/' check.py; python3 check.py amounts
echo "== 2 · la comprobación de main, contra lo que trae la rama"; base; git switch -qc agent/oil; sed -i 's/if line != "salt" and not/if line not in ("salt", "oil") and not/' check.py; c "Fix the oil"; python3 check.py amounts; git restore --source=main check.py; python3 check.py amounts; git restore .; git status --short
echo "== 2 · dos puntos y tres puntos"; git switch -q main; pon recipe.txt Tortilla "6 eggs" "5 potatoes" oil salt; c "Two more eggs"; echo "con dos:"; git diff --stat main..agent/oil; echo "con tres:"; git diff --stat main...agent/oil
echo "== 4 · Co-authored-by"; hora; git commit -q --allow-empty -m "Say how much oil" -m "Co-authored-by: Bruno <bruno@example.com>"; git log -1 --format='%an · %(trailers:key=Co-authored-by,valueonly)'
echo "== 8 · 16, 32 y 1000 commits: pruebas que hacen falta"; python3 -c "
import math
for n in (16,32,1000): print(n, math.ceil(math.log2(n)))"
echo "== ej 7 · deshacer algo que ya está en main"; git switch -q agent/oil; git switch -q main; hora; git merge -q --no-ff agent/oil -m "Merge the oil"; grep -c '"oil"' check.py; hora; git revert -m 1 --no-edit HEAD >/dev/null; grep -c '"oil"' check.py; git log --oneline -2 --format=%s
echo "== ej 8 · bisect con una comprobación aflojada del 40 al 89"; nuevo; for i in $(seq 1 100); do pasa=1; [ $i -ge 30 ] && pasa=0; [ $i -ge 40 ] && [ $i -lt 90 ] && pasa=1; echo $i > n; printf '#!/bin/sh\n[ %s = 1 ]\n' $pasa > c.sh; chmod +x c.sh; git add -A; git commit -qm "Commit $i"; done; git bisect start HEAD HEAD~99 > /dev/null 2>&1; git bisect run ./c.sh 2>&1 | grep -A5 "is the first" | tail -1; git bisect log | sed -n '5s/.*] //p'
