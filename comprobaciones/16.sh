#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 16, ejecutado. Uso:  bash comprobaciones/16.sh > comprobaciones/16.txt
. "$(dirname "$0")/comun.sh"; L=$(cd "$(dirname "$0")/.." && pwd); export PYTHONDONTWRITEBYTECODE=1
base(){ nuevo; cp "$L/programas/comprueba.py" .; pon receta.txt Tortilla "4 huevos" "5 patatas" aceite sal; c "Primera receta"; }
echo "== 1 · antes de tocar nada"; base; python3 comprueba.py cantidades; echo "sale con un $?"
echo "== 1 · la entrega B: la receta sigue sin decir cuánto"; sed -i 's/if linea != "sal" and not/if linea not in ("sal", "aceite") and not/' comprueba.py; python3 comprueba.py cantidades; sed -n 4p receta.txt
echo "== 2 · la comprobación aflojada deja pasar «salsa de tomate»"; base; echo "salsa de tomate" >> receta.txt; sed -i 's/^aceite$/200 ml de aceite/' receta.txt; python3 comprueba.py cantidades; sed -i 's/if linea != "sal" and not/if "sal" not in linea and not/' comprueba.py; python3 comprueba.py cantidades
echo "== 2 · la comprobación de main, contra lo que trae la rama"; base; git switch -qc agente/aceite; sed -i 's/if linea != "sal" and not/if linea not in ("sal", "aceite") and not/' comprueba.py; c "Arregla el aceite"; python3 comprueba.py cantidades; git restore --source=main comprueba.py; python3 comprueba.py cantidades; git restore .; git status --short
echo "== 2 · dos puntos y tres puntos"; git switch -q main; pon receta.txt Tortilla "6 huevos" "5 patatas" aceite sal; c "Dos huevos más"; echo "con dos:"; git diff --stat main..agente/aceite; echo "con tres:"; git diff --stat main...agente/aceite
echo "== 4 · Co-authored-by"; hora; git commit -q --allow-empty -m "Di cuánto aceite" -m "Co-authored-by: Bruno <bruno@example.com>"; git log -1 --format='%an · %(trailers:key=Co-authored-by,valueonly)'
echo "== 8 · 16, 32 y 1000 commits: pruebas que hacen falta"; python3 -c "
import math
for n in (16,32,1000): print(n, math.ceil(math.log2(n)))"
echo "== ej 7 · deshacer algo que ya está en main"; git switch -q agente/aceite; git switch -q main; hora; git merge -q --no-ff agente/aceite -m "Une el aceite"; grep -c '"aceite"' comprueba.py; hora; git revert -m 1 --no-edit HEAD >/dev/null; grep -c '"aceite"' comprueba.py; git log --oneline -2 --format=%s
echo "== ej 8 · bisect con una comprobación aflojada del 40 al 89"; nuevo; for i in $(seq 1 100); do pasa=1; [ $i -ge 30 ] && pasa=0; [ $i -ge 40 ] && [ $i -lt 90 ] && pasa=1; echo $i > n; printf '#!/bin/sh\n[ %s = 1 ]\n' $pasa > c.sh; chmod +x c.sh; git add -A; git commit -qm "Commit $i"; done; git bisect start HEAD HEAD~99 > /dev/null 2>&1; git bisect run ./c.sh 2>&1 | grep -A5 "is the first" | tail -1; git bisect log | sed -n '5s/.*] //p'
