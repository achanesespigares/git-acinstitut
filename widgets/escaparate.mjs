// escaparate.mjs · Eliges qué enseñas y se ve qué se lleva quien entra (libro de Git y GitHub · AC Institut)
// No mide nada: cada repositorio trae escrito a qué preguntas contesta, y cómo.
// Directiva: {"titulo":"…","etiqueta":"…","idea":"…","sitios":3,"preguntas":{"id":"¿…?"},"repos":[{"nombre":"…","que":"lo que se lee al pasar","dice":{"id":"cómo contesta"},"pega":"por qué no dice nada (si dice está vacío)"}],"notas":["vacío","a medias","todas"]}
import { esc, md, lee, marco } from "./base.mjs";
const CSS = `
.es-r{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; } @container (max-width:560px){ .es-r{ grid-template-columns:minmax(0,1fr); } }
.es-b{ text-align:left; background:#fff; border:1px solid var(--filete); border-radius:8px; padding:9px 12px; cursor:pointer; color:var(--tinta); font:400 14px/1.4 var(--texto); min-height:44px; } .es-b strong{ display:block; font:600 14px/1.3 var(--mono); } .es-b:hover{ background:var(--suave); } .es-b[aria-pressed=true]{ border:2px solid var(--acento); padding:8px 11px; background:var(--suave); } .es-b[aria-pressed=true] strong::after{ content:" · fijado"; color:var(--acento); font:600 12.5px var(--titulo); } .es-b:disabled{ opacity:.5; cursor:default; } .es-b i{ color:var(--banda); }
.es-q{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.7fr); gap:10px; padding:9px 12px; border-top:1px solid var(--fila); } .es-q:first-child{ border-top:0; } .es-q b{ font:600 14px/1.4 var(--titulo); } .es-q span{ font-size:14.5px; line-height:1.45; } .es-q .nada{ color:var(--banda); } @container (max-width:560px){ .es-q{ grid-template-columns:minmax(0,1fr); gap:2px; } }
.es-n{ padding:10px 12px; background:var(--suave); min-height:3em; }
`;
function monta(C, el) {
  const S = new Set(), N = C.sitios, q = marco(el, C, CSS, '<div class="es-r" role="group" aria-label="Tus repositorios">' + C.repos.map((r, i) => '<button type="button" class="es-b" data-i="' + i + '"><strong>' + esc(r.nombre) + "</strong>" + (r.que ? esc(r.que) : "<i>Sin descripción</i>") + "</button>").join("") + '</div><div class="mv-fila"><button type="button" class="mv-b es-otra">Vaciar</button><button type="button" class="mv-b mv-proy" title="Pantalla completa, para clase">Proyectar</button><span class="mv-cuenta"></span></div><div class="mv-caja"><div class="mv-barra vino"><span>Lo que se lleva quien entra</span></div><div class="es-c"></div></div><p class="es-n" aria-live="polite"></p>');
  function pinta() {
    let n = 0; q(".es-c").innerHTML = Object.entries(C.preguntas).map(([k, t]) => { const R = [...S].map(i => C.repos[i]).filter(r => r.dice[k]); if (R.length) n++; return '<div class="es-q"><b>' + esc(t) + "</b>" + (R.length ? "<span>" + R.map(r => md(r.dice[k])).join("<br>") + "</span>" : '<span class="nada">No se sabe</span>') + "</div>"; }).join("");
    const P = [...S].map(i => C.repos[i]).filter(r => r.pega).map(r => "`" + r.nombre + "`: " + r.pega); q(".mv-cuenta").textContent = S.size + " de " + N + " sitios";
    q(".es-n").innerHTML = md((!S.size ? C.notas[0] : n === Object.keys(C.preguntas).length ? C.notas[2] : C.notas[1]) + (P.length ? " " + P.join(" ") : ""));
    el.querySelectorAll("[data-i]").forEach(b => { const x = S.has(+b.dataset.i); b.setAttribute("aria-pressed", String(x)); b.disabled = !x && S.size >= N; });
  }
  el.querySelectorAll("[data-i]").forEach(b => b.addEventListener("click", () => { const i = +b.dataset.i; S.has(i) ? S.delete(i) : S.add(i); pinta(); })); q(".es-otra").addEventListener("click", () => { S.clear(); pinta(); }); pinta();
}
export default { render({ model, el }) { monta(lee(model, ["sitios", "preguntas", "repos"]), el); } };
