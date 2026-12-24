#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 4, ejecutado. Uso:  bash comprobaciones/04.sh > comprobaciones/04.txt
. "$(dirname "$0")/comun.sh"
dos(){ nuevo; pon receta.txt Tortilla "4 huevos" "5 patatas" sal; c "Más patatas"; git switch -qc cebolla; echo "1 cebolla" >> receta.txt; c "Con cebolla"; git switch -q main; sed -i 's/4 huevos/6 huevos/' receta.txt; c "Más huevos"; }
echo "== 2 · los dos anteriores"; dos; hora; git merge --no-edit cebolla; git log -1 --format='%h: %p'; cat receta.txt
echo "== 4 · en un sentido o en el otro, el mismo contenido"; git rev-parse --short main:receta.txt; dos; git switch -q cebolla; hora; git merge -q --no-edit main; git rev-parse --short cebolla:receta.txt
echo "== 5 · une limpio y no funciona"; nuevo; pon cuentas.py 'def total(precios):' '    return sum(precios)' '' '' 'if __name__ == "__main__":' '    print(total([3, 4]))'; c "Cuentas"
git switch -qc descuento; pon caja.py 'from cuentas import total' '' 'print(total([10, 20]) * 0.9)'; c "Caja con descuento"; python3 caja.py
git switch -q main; sed -i 's/total/suma/' cuentas.py; c "Cambia el nombre de la función"; python3 cuentas.py; hora; git merge --no-edit descuento; python3 caja.py 2>&1 | tail -1
echo "== 8 · el último común"; dos; git merge-base main cebolla | cut -c1-7; git log -1 --format='%h %s' $(git merge-base main cebolla)
echo "== rebase · mismo cambio, otro commit"; git log -1 --format='%h %s detrás de %p' cebolla; git switch -q cebolla; hora; git rebase -q main; git log -1 --format='%h %s detrás de %p' cebolla; g
echo "== ej 1 · avanza, crea o nada"; for x in a b c; do nuevo; echo 0 > f; c A; git switch -qc x; case $x in a) echo 1 > g; c B;; b) echo 1 > g; c B; git switch -q main; echo 1 > h; c C;; c) git switch -q main; echo 1 > h; c C;; esac; git switch -q main; echo "-- $x"; hora; git merge --no-edit x; g; done
echo "== ej 3 · la lista de la compra"; nuevo; pon lista.txt pan leche huevos arroz; c A; git switch -qc bruno; echo café >> lista.txt; c B; git switch -q main; pon lista.txt leche huevos arroz; c C; hora; git merge -q --no-edit bruno; cat lista.txt
echo "== ej 6 a · la rama sigue ahí"; git branch; echo "== ej 6 d"; dos; git rev-parse --short main; git switch -q cebolla; hora; git merge -q --no-edit main; git rev-parse --short main
echo "== 8 · entero"; dos; git merge-base main cebolla; hora; git merge -q --no-edit cebolla; git merge-base main cebolla; git rev-parse cebolla
echo "== 7 · la carpeta sale igual"; dos; git switch -q cebolla; hora; git rebase -q main; git rev-parse --short cebolla:receta.txt
