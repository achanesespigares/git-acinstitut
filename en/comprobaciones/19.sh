#!/usr/bin/env bash
# Lo que afirman el texto y el solucionario del capítulo 19, ejecutado. Uso:  bash en/comprobaciones/19.sh > en/comprobaciones/19.txt
# (lo que mide el visualizador lo comprueba herramientas/grupo.py --comprobar)
. "$(dirname "$0")/../../comprobaciones/comun.sh"
como(){ local n=$1 e=$2; shift 2; GIT_AUTHOR_NAME="$n" GIT_AUTHOR_EMAIL="$e" GIT_COMMITTER_NAME="$n" GIT_COMMITTER_EMAIL="$e" "$@"; }
echo "== 4 · una entrega sin cuentas: git bundle"; nuevo; pon project.md "# Tortillas" "120 people"; c "Start the project"; pon project.md "# Tortillas" "120 people" "39 tortillas"; c "Do the math"; git bundle create -q "$D/ada.bundle" main && ls "$D" | grep bundle
echo "== 4 · quien corrige"; rm -rf "$D/ada"; git clone -q -b main "$D/ada.bundle" "$D/ada"; git -C "$D/ada" log --oneline | sed 's/^[0-9a-f]* //'
echo "== 4 · y de vuelta, con las correcciones"; (cd "$D/ada"; pon project.md "# Tortillas" "120 people" "39 tortillas" "Where does the 39 come from?"; git commit -qam "Corrections"; git bundle create -q "$D/return.bundle" main); git pull -q "$D/return.bundle" main && tail -1 project.md
echo "== 5 · un pull request con todo: la rama inicio en el primer commit"; git branch start "$(git rev-list --max-parents=0 HEAD)"; git log --oneline start..main | sed 's/^[0-9a-f]* //'
echo "== 6 · ¿ha tocado la comprobación? la plantilla y el repositorio no comparten historia"; rm -rf "$D/template" "$D/hub.git"; mkdir "$D/template"; (cd "$D/template"; git init -q -b main; pon check.py "assert potatoes == 195"; pon project.md "Write here"; c "La template")
nuevo; pon check.py "assert potatoes == 195"; pon project.md "Write here"; c "Initial commit"; pon check.py "assert potatoes"; pon project.md "We need a lot of potatoes"; c "Project finished"
git fetch -q "$D/template" main; git merge-base HEAD FETCH_HEAD || echo "no commit in common"; git diff --stat FETCH_HEAD HEAD -- check.py | head -1; git diff FETCH_HEAD HEAD -- check.py | grep '^[-+][^-+]'
echo "== 7 · la misma persona con dos correos"; nuevo; for i in 1 2 3; do pon f "$i"; git add f; como "Ada" ada@example.com git commit -qm "$i"; done; for i in 4 5; do pon f "$i"; git add f; como "ada soler" ada.home@example.com git commit -qm "$i"; done; pon f 6; git add f; como "Bruno" bruno@example.com git commit -qm 6; git shortlog -sne HEAD
echo "== 7 · con .mailmap"; pon .mailmap "Ada Soler <ada@example.com>" "Ada Soler <ada@example.com> <ada.home@example.com>"; git shortlog -sne HEAD
echo "== 7 · lo que hizo una persona"; git log --author="ada" -i --oneline | wc -l
