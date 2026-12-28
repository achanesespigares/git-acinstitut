#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 4, ejecutado. Uso:  bash en/comprobaciones/04.sh > en/comprobaciones/04.txt
. "$(dirname "$0")/../../comprobaciones/comun.sh"
dos(){ nuevo; pon recipe.txt Tortilla "4 eggs" "5 potatoes" salt; c "More potatoes"; git switch -qc onion; echo "1 onion" >> recipe.txt; c "Con onion"; git switch -q main; sed -i 's/4 eggs/6 eggs/' recipe.txt; c "More eggs"; }
echo "== 2 · los dos anteriores"; dos; hora; git merge --no-edit onion; git log -1 --format='%h: %p'; cat recipe.txt
echo "== 4 · en un sentido o en el otro, el mismo contenido"; git rev-parse --short main:recipe.txt; dos; git switch -q onion; hora; git merge -q --no-edit main; git rev-parse --short onion:recipe.txt
echo "== 5 · une limpio y no funciona"; nuevo; pon sums.py 'def total(prices):' '    return sum(prices)' '' '' 'if __name__ == "__main__":' '    print(total([3, 4]))'; c "Sums"
git switch -qc discount; pon register.py 'from sums import total' '' 'print(total([10, 20]) * 0.9)'; c "Caja con discount"; python3 register.py
git switch -q main; sed -i 's/total/add_up/' sums.py; c "Rename the function"; python3 sums.py; hora; git merge --no-edit discount; python3 register.py 2>&1 | tail -1
echo "== 8 · el último común"; dos; git merge-base main onion | cut -c1-7; git log -1 --format='%h %s' $(git merge-base main onion)
echo "== rebase · mismo cambio, otro commit"; git log -1 --format='%h %s detrás de %p' onion; git switch -q onion; hora; git rebase -q main; git log -1 --format='%h %s detrás de %p' onion; g
echo "== ej 1 · avanza, crea o nada"; for x in a b c; do nuevo; echo 0 > f; c A; git switch -qc x; case $x in a) echo 1 > g; c B;; b) echo 1 > g; c B; git switch -q main; echo 1 > h; c C;; c) git switch -q main; echo 1 > h; c C;; esac; git switch -q main; echo "-- $x"; hora; git merge --no-edit x; g; done
echo "== ej 3 · la lista de la compra"; nuevo; pon list.txt bread milk eggs rice; c A; git switch -qc bruno; echo coffee >> list.txt; c B; git switch -q main; pon list.txt milk eggs rice; c C; hora; git merge -q --no-edit bruno; cat list.txt
echo "== ej 6 a · la rama sigue ahí"; git branch; echo "== ej 6 d"; dos; git rev-parse --short main; git switch -q onion; hora; git merge -q --no-edit main; git rev-parse --short main
echo "== 8 · entero"; dos; git merge-base main onion; hora; git merge -q --no-edit onion; git merge-base main onion; git rev-parse onion
echo "== 7 · la carpeta sale igual"; dos; git switch -q onion; hora; git rebase -q main; git rev-parse --short onion:recipe.txt
