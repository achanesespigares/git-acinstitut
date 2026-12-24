// cierra.mjs · ¿Qué issues cierra este mensaje? (libro de Git y GitHub · AC Institut)
// Aplica la regla de docs.github.com («Linking a pull request to an issue», diciembre de 2026): una de las nueve palabras, dos puntos si se quiere, y #número.
// Directiva: {"titulo":"…","etiqueta":"…","idea":"…","ejemplos":["Closes #3",…]}
import { esc, lee, marco } from "./base.mjs";
const CSS = `
.ci-t{ width:100%; min-height:64px; font:500 16px/1.5 var(--mono); color:var(--tinta); background:#fff; border:2px solid var(--tinta); border-radius:0; padding:10px 12px; resize:vertical; }
.ci-v{ font:500 16px/1.7 var(--mono); background:var(--fondo); padding:10px 12px; min-height:3.2em; white-space:pre-wrap; overflow-wrap:anywhere; } .ci-v mark{ background:var(--verdef); color:var(--tinta); box-shadow:inset 0 -3px 0 var(--verde); padding:1px 2px; } .ci-v u{ text-decoration-style:dotted; text-decoration-color:var(--filete); text-underline-offset:4px; }
.ci-r{ font:600 16px/1.4 var(--titulo); } .ci-r b{ color:var(--verde); }
`;
export const REGLA = /\b(close[sd]?|fix(?:e[sd])?|resolve[sd]?):?[ \t]+((?:[\w.-]+\/[\w.-]+)?#(\d+))\b/gi;
export const cierra = t => [...t.matchAll(REGLA)].map(m => m[2]);
function monta(C, el) {
  const q = marco(el, C, CSS, '<div class="mv-fila mv-tabs" role="group" aria-label="Ejemplos">' + C.ejemplos.map((e, i) => '<button type="button" class="mv-b" data-e="' + i + '">' + esc(e) + '</button>').join("") + '</div><textarea class="ci-t" rows="2" spellcheck="false" aria-label="El mensaje del commit o la descripción del pull request"></textarea><div class="ci-v" aria-hidden="true"></div><p class="ci-r" aria-live="polite"></p>'), t = q(".ci-t");
  function ve() { const v = t.value, c = [...new Set(cierra(v))], cita = [...new Set([...v.matchAll(/(?:[\w.-]+\/[\w.-]+)?#\d+\b/g)].map(m => m[0]))].filter(x => !c.includes(x)); let s = "", i = 0;
    for (const m of v.matchAll(REGLA)) { s += esc(v.slice(i, m.index)).replace(/#\d+/g, "<u>$&</u>") + "<mark>" + esc(m[0]) + "</mark>"; i = m.index + m[0].length; } q(".ci-v").innerHTML = s + esc(v.slice(i)).replace(/#\d+/g, "<u>$&</u>");
    q(".ci-r").innerHTML = (c.length ? "Al unirlo en main, cierra <b>" + c.map(esc).join(" y ") + "</b>." : "No cierra ninguno.") + (cita.length ? " Solo nombra " + cita.map(esc).join(" y ") + "." : ""); el.querySelectorAll("[data-e]").forEach(b => b.setAttribute("aria-pressed", String(C.ejemplos[+b.dataset.e] === v))); }
  t.addEventListener("input", ve); el.querySelectorAll("[data-e]").forEach(b => b.addEventListener("click", () => { t.value = C.ejemplos[+b.dataset.e]; ve(); })); t.value = C.ejemplos[0]; ve();
}
export default { render({ model, el }) { monta(lee(model, ["ejemplos"]), el); } };
