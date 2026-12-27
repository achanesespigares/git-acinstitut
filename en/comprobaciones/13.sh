#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 13, ejecutado. Uso:  bash en/comprobaciones/13.sh > en/comprobaciones/13.txt
. "$(dirname "$0")/../../comprobaciones/comun.sh"
dos(){ nuevo; pon recipe.txt Tortilla "4 eggs" "5 potatoes" salt; c "First recipe"; }
echo "== 1 · push no se lleva las etiquetas"; dos; git tag v1.0.0; rm -rf "$D/hub.git"; git init -q --bare -b main "$D/hub.git"; git remote add origin "$D/hub.git"; git push -q -u origin main; echo "en el servidor: [$(git ls-remote --tags origin | wc -l)]"; git push origin v1.0.0 2>&1 | tail -1; git ls-remote --tags origin | cut -f2
echo "== 1 · clonar sí las trae"; git clone -q "$D/hub.git" "$D/copia"; (cd "$D/copia"; git tag); rm -rf "$D/copia"
echo "== 1 · una etiqueta sobre un commit antiguo"; pon recipe.txt Tortilla "6 eggs" "5 potatoes" salt; c "More eggs"; git tag v0.9.0 main~1; git show -s --format=%s v0.9.0
echo "== 1 · repetir el nombre falla"; git tag v1.0.0 || true
echo "== 2 · en orden de versión, no de letras"; dos; for v in 1.9.0 1.10.0 1.2.0; do git tag v$v; done; git tag | tr '\n' ' '; echo; git tag --sort=version:refname | tr '\n' ' '; echo
echo "== 7 · describe solo mira las anotadas"; dos; git tag v1.0.0; git describe 2>&1; git describe --tags; git cat-file -t v1.0.0; hora; git tag -a v1.0.1 -m "With a note"; git cat-file -t v1.0.1; git describe
echo "== ej 3 · borrar una etiqueta no borra commits"; dos; git tag v1.0.0; git tag -d v1.0.0; git rev-list --count main
echo "== ej 7 · leer un describe"; dos; hora; git tag -a v2.1.0 -m "Two one"; for i in 1 2 3 4; do echo $i >> recipe.txt; c "Change $i"; done; git describe
