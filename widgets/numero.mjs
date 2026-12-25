// numero.mjs · Qué número toca (libro de Git y GitHub · AC Institut)
// Las tres reglas de semver.org 2.0.0: si se rompe algo, sube el primero; si se añade, el segundo; si se corrige, el tercero. Los de la derecha vuelven a 0.
// Directiva: {"titulo":"…","etiqueta":"…","idea":"…","version":"1.4.2","cambios":[["Corrige una errata","corrige"],["Añade…","anade"],["Cambia…","rompe"]]}
import { esc, md, lee, marco } from "./base.mjs";
const CSS = `
.nu-v{ display:flex; align-items:baseline; gap:12px; flex-wrap:wrap; font:700 34px/1.1 var(--mono); } .nu-v small{ font:600 13px/1.3 var(--titulo); color:var(--banda); }
.nu-c{ display:flex; flex-direction:column; gap:7px; } .nu-c label{ display:flex; gap:10px; align-items:center; min-height:44px; padding:8px 12px; border:1.5px solid var(--fila); border-radius:6px; cursor:pointer; } .nu-c label:has(:checked){ border-color:var(--acento); background:var(--suave); } .nu-c input{ width:20px; height:20px; flex:none; margin:0; accent-color:var(--acento); }
.nu-h{ font:500 14px/1.6 var(--mono); color:var(--sub); } .nu-o .mv-b{ font:600 16px/1 var(--mono); }
`;
const SUBE = { rompe: ([a]) => [a + 1, 0, 0], anade: ([a, b]) => [a, b + 1, 0], corrige: ([a, b, c]) => [a, b, c + 1] }, ORDEN = ["rompe", "anade", "corrige"];
const POR = { rompe: "Hay algo que **rompe** lo que hacía quien ya la usaba. Sube el primero, y los demás vuelven a 0.", anade: "Se **añade** algo, y lo de antes sigue valiendo igual. Sube el segundo, y el tercero vuelve a 0.", corrige: "Solo se **corrige**. Sube el tercero." };
export const siguiente = (v, cambios) => { const m = ORDEN.find(x => cambios.includes(x)); return m ? SUBE[m](v) : null; };
function monta(C, el) {
  const q = marco(el, C, CSS, '<div class="nu-v"><span></span><small>la versión de ahora</small></div><div class="nu-c" role="group" aria-label="Qué has cambiado">' + C.cambios.map(([t], i) => '<label><input type="checkbox" data-c="' + i + '"><span>' + md(t) + "</span></label>").join("") + '</div><div class="mv-fila nu-o" role="group" aria-label="Qué número toca"></div><p class="mv-narr" aria-live="polite"></p><div class="mv-fila"><button type="button" class="mv-b prim nu-p">Publicarla</button><span class="nu-h"></span></div>');
  let v = C.version.split(".").map(Number), hist = [C.version], dice = null;
  const marcados = () => [...el.querySelectorAll("[data-c]:checked")].map(x => C.cambios[+x.dataset.c][1]);
  function ve() { const m = marcados(), s = siguiente(v, m); q(".nu-v span").textContent = v.join("."); q(".nu-h").textContent = hist.length > 1 ? hist.join(" → ") : "";
    q(".nu-o").innerHTML = ["corrige", "anade", "rompe"].map(k => { const x = SUBE[k](v).join("."); return '<button type="button" class="mv-b" data-o="' + x + '" aria-pressed="' + (dice === x) + '"' + (s ? "" : " disabled") + ">" + x + "</button>"; }).join(""); q(".nu-p").disabled = !s || dice !== s.join(".");
    const cual = ORDEN.find(x => m.includes(x)); q(".mv-narr").innerHTML = md(!s ? "Marca lo que has cambiado desde la última versión." : !dice ? "¿Qué número toca? Elige uno de los tres." : (dice === s.join(".") ? "**Justo.** " : "**Es la " + s.join(".") + ".** ") + POR[cual] + (new Set(m).size > 1 ? " Si hay varios cambios, manda el más grande." : ""));
    el.querySelectorAll("[data-o]").forEach(b => b.addEventListener("click", () => { dice = b.dataset.o; ve(); })); }
  el.querySelectorAll("[data-c]").forEach(x => x.addEventListener("change", () => { dice = null; ve(); }));
  q(".nu-p").addEventListener("click", () => { v = siguiente(v, marcados()); hist = [...hist, v.join(".")].slice(-5); dice = null; el.querySelectorAll("[data-c]").forEach(x => { x.checked = false; }); ve(); }); ve();
}
export default { render({ model, el }) { monta(lee(model, ["version", "cambios"]), el); } };
