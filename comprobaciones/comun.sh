# Lo que comparten las comprobaciones: un Git sin configuración personal, con autora y fechas fijas (las mismas que herramientas/graba.py).
# GIT=/ruta/a/git para probar otra versión.
set -u; G=${GIT:-git}; D=$(mktemp -d); trap 'rm -rf "$D"' EXIT; git(){ command "$G" "$@"; }
export HOME=$D GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null GIT_PAGER=cat GIT_EDITOR=true LC_ALL=C.UTF-8 TZ=Europe/Madrid GIT_AUTHOR_NAME=Ada GIT_AUTHOR_EMAIL=ada@example.com GIT_COMMITTER_NAME=Ada GIT_COMMITTER_EMAIL=ada@example.com
hora(){ n=$((n+1)); export GIT_AUTHOR_DATE="2027-01-11T0$n:00:00+01:00" GIT_COMMITTER_DATE="2027-01-11T0$n:00:00+01:00"; }
nuevo(){ cd "$D"; rm -rf "$D/r"; git init -q -b main "$@" "$D/r"; cd "$D/r"; n=0; }
c(){ hora; git add -A; git commit -qm "$1"; }                       # guarda todo lo que haya, con ese mensaje
pon(){ local f=$1; shift; printf '%s\n' "$@" > "$f"; }              # pon archivo línea línea…
g(){ git log --oneline --graph --all --decorate; }
