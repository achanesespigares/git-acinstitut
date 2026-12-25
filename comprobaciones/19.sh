#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 19, ejecutado. Uso:  bash comprobaciones/19.sh > comprobaciones/19.txt
# (lo que mide el visualizador lo comprueba herramientas/grupo.py --comprobar)
. "$(dirname "$0")/comun.sh"
como(){ local n=$1 e=$2; shift 2; GIT_AUTHOR_NAME="$n" GIT_AUTHOR_EMAIL="$e" GIT_COMMITTER_NAME="$n" GIT_COMMITTER_EMAIL="$e" "$@"; }
echo "== 4 · una entrega sin cuentas: git bundle"; nuevo; pon trabajo.md "# Tortillas" "120 personas"; c "Empieza el trabajo"; pon trabajo.md "# Tortillas" "120 personas" "39 tortillas"; c "Hace la cuenta"; git bundle create -q "$D/ada.bundle" main && ls "$D" | grep bundle
echo "== 4 · quien corrige"; rm -rf "$D/ada"; git clone -q -b main "$D/ada.bundle" "$D/ada"; git -C "$D/ada" log --oneline | sed 's/^[0-9a-f]* //'
echo "== 4 · y de vuelta, con las correcciones"; (cd "$D/ada"; pon trabajo.md "# Tortillas" "120 personas" "39 tortillas" "¿De dónde sale el 39?"; git commit -qam "Correcciones"; git bundle create -q "$D/vuelta.bundle" main); git pull -q "$D/vuelta.bundle" main && tail -1 trabajo.md
echo "== 5 · un pull request con todo: la rama inicio en el primer commit"; git branch inicio "$(git rev-list --max-parents=0 HEAD)"; git log --oneline inicio..main | sed 's/^[0-9a-f]* //'
echo "== 6 · ¿ha tocado la comprobación? la plantilla y el repositorio no comparten historia"; rm -rf "$D/plantilla" "$D/hub.git"; mkdir "$D/plantilla"; (cd "$D/plantilla"; git init -q -b main; pon comprueba.py "assert patatas == 195"; pon trabajo.md "Escribe aquí"; c "La plantilla")
nuevo; pon comprueba.py "assert patatas == 195"; pon trabajo.md "Escribe aquí"; c "Initial commit"; pon comprueba.py "assert patatas"; pon trabajo.md "Hacen falta muchas patatas"; c "Trabajo terminado"
git fetch -q "$D/plantilla" main; git merge-base HEAD FETCH_HEAD || echo "sin ningún commit en común"; git diff --stat FETCH_HEAD HEAD -- comprueba.py | head -1; git diff FETCH_HEAD HEAD -- comprueba.py | grep '^[-+][^-+]'
echo "== 7 · la misma persona con dos correos"; nuevo; for i in 1 2 3; do pon f "$i"; git add f; como "Ada" ada@example.com git commit -qm "$i"; done; for i in 4 5; do pon f "$i"; git add f; como "ada soler" ada.casa@example.com git commit -qm "$i"; done; pon f 6; git add f; como "Bruno" bruno@example.com git commit -qm 6; git shortlog -sne HEAD
echo "== 7 · con .mailmap"; pon .mailmap "Ada Soler <ada@example.com>" "Ada Soler <ada@example.com> <ada.casa@example.com>"; git shortlog -sne HEAD
echo "== 7 · lo que hizo una persona"; git log --author="ada" -i --oneline | wc -l
