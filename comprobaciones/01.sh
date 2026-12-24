#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 1, ejecutado. Uso:  bash comprobaciones/01.sh > comprobaciones/01.txt
. "$(dirname "$0")/comun.sh"
receta(){ nuevo; pon receta.txt Tortilla "4 huevos" "3 patatas" sal; c "Primera receta"; sed -i 's/3 patatas/5 patatas/' receta.txt; c "Más patatas"; }
echo "== 5 · git log"; receta; git log
echo "== 5 · git show"; git show main
echo "== 5 · git diff entre dos commits"; git diff main~1 main --stat
echo "== 6 · sin nombre ni correo no hay commit"; nuevo; echo x > x; git add x; env -u GIT_AUTHOR_NAME -u GIT_AUTHOR_EMAIL -u GIT_COMMITTER_NAME -u GIT_COMMITTER_EMAIL "$G" -c user.useConfigOnly=true commit -m x 2>&1 | head -12
echo "== 7 · por dentro"; receta; git cat-file -p main; echo "--"; git cat-file -p main^{tree}; echo "--"; git cat-file -p main:receta.txt
echo "== 8 · la cuenta"; printf 'hola\n' > hola.txt; git hash-object hola.txt; printf 'blob 5\0hola\n' | sha1sum; python3 -c 'import hashlib; print(hashlib.sha1(b"blob 5\0hola\n").hexdigest())'
echo "== 8 · cien versiones de un archivo grande"; nuevo; python3 - <<'P'
import random; random.seed(1); P = "la de que el en y a los se no un por con una su para es al lo como más pero sus le ya o fue este ha sí porque esta son entre cuando muy sin sobre ser".split()
open("libro.txt", "w").write("\n".join(" ".join(random.choice(P) for _ in range(12)) for _ in range(5000)) + "\n")
P
n=1; hora; git add .; git commit -qm 0; for i in $(seq 1 100); do sed -i "${i}0s/.*/línea cambiada $i/" libro.txt; git commit -qam $i; done
echo "un ejemplar: $(git cat-file -s main:libro.txt) bytes; commits: $(git rev-list --count main)"; git count-objects -vH | grep ^size:; git gc -q; git count-objects -vH | grep size-pack
echo "== ej 1"; nuevo; echo a > a.txt; echo b > b.txt; c 1; echo aa > a.txt; c 2; git ls-tree main~1; echo; git ls-tree main
echo "== ej 2 · dos nombres, un contenido"; nuevo; echo hola > x.txt; c 1; echo hola > y.txt; c 2; git ls-tree main
echo "== ej 4"; nuevo; for m in "Portada" "Índice" "Añade tres fotos" "Corrige el índice"; do echo "$m" >> libro.md; c "$m"; done; git log --oneline
echo "== ej 5 · Ada y Bruno"; nuevo; echo hola > x.txt; c "Hola"; git log -1 --format='%h %an'; git ls-tree main; nuevo; echo hola > x.txt; GIT_AUTHOR_NAME=Bruno GIT_COMMITTER_NAME=Bruno c "Hola"; git log -1 --format='%h %an'; git ls-tree main
echo "== ej 8 · quien cambia algo antiguo"; receta; git log --format=%h; git switch -q --detach main~1; git commit -q --amend -m "La primera receta"; git cherry-pick main >/dev/null; git log --format=%h
