#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 6, ejecutado. Uso:  bash comprobaciones/06.sh > comprobaciones/06.txt
. "$(dirname "$0")/comun.sh"
tres(){ nuevo; echo A > f; c A; echo B >> f; c B; echo C >> f; c C; }
echo "== 2 · un archivo que faltaba"; nuevo; echo a > a; c A; echo b > b; git add b; echo c > c; hora; git commit -qm "Dos archivos"; git add c; hora; git commit --amend --no-edit; git show --stat --format=%s
echo "== 5 · el reflog es de este ordenador"; tres; git clone -q . ../copia 2>/dev/null; git reflog | wc -l; (cd ../copia; git reflog); rm -rf ../copia
echo "== 7 · lo que nunca se guardó no vuelve"; tres; echo "idea buena" >> f; git reset -q --hard; cat f; git fsck --lost-found 2>/dev/null
echo "== 8 · lo que pasó por git add se puede rescatar"; echo "idea buena" >> f; git add f; git reset -q --hard; cat f; echo "--"; git fsck --lost-found 2>/dev/null; h=$(git fsck --lost-found 2>/dev/null | awk '{print $3}'); echo "-- $h"; git show $h
echo "== ej 2 · tres fuerzas"; for m in soft mixed hard; do tres; git reset -q --$m main~1; echo "-- $m: f=$(tr '\n' ' ' < f) preparado=$(git show :f | tr '\n' ' ') último=$(git show HEAD:f | tr '\n' ' ')"; done
echo "== ej 4 · rescate"; nuevo; for m in "Primera receta" "Más patatas" "Con cebolla"; do echo "$m" >> f; c "$m"; done; git reset -q --hard main~2; echo x >> f; c "Con pimiento"; git reflog; git branch rescate HEAD@{2}; g
echo "== ej 6 · amend hace otro commit"; tres; git rev-parse --short main; hora; git commit -q --amend -m "C bien"; git rev-parse --short main
echo "== ej 8 · deshacer lo deshecho"; tres; hora; git revert --no-edit HEAD >/dev/null; hora; git revert --no-edit HEAD >/dev/null; git log --oneline; cat f
echo "== revert de uno que no es el último"; nuevo; pon f 1 2 3 4 5; c A; pon f uno 2 3 4 5; c B; pon f uno 2 3 4 cinco; c C; hora; git revert --no-edit main~1 | head -1; tr '\n' ' ' < f; echo
echo "== ej 3"; cinco(){ nuevo; for m in 1 2 3 4 5; do echo $m >> f; c $m; done; hora; }; cinco; git revert --no-edit HEAD >/dev/null; git rev-list --count main; cinco; git reset -q HEAD~1; git rev-list --count main; cinco; git commit -q --amend --no-edit; git rev-list --count main
echo "== 4 · juntar tres en uno"; cinco; git reset -q --soft HEAD~3; git commit -qm "Uno solo"; git log --oneline; cat f | tr '\n' ' '; echo
echo "== 6 · stash no se lleva los archivos nuevos; con -u, sí"; tres; echo x >> f; echo n > nuevo; git stash -q; git status -s; git stash pop -q; git stash -q -u; git status -s; echo "[$(ls)]"; git stash list
echo "== 10 · un pop del que te arrepientes"; tres; echo x >> f; s=$(git stash >/dev/null; git rev-parse stash@{0}); git stash pop | tail -1 | cut -c1-34; git restore f; git stash apply -q $s; tail -1 f
echo "== 7 · git clean"; tres; echo n > nuevo; git clean -f; ls
