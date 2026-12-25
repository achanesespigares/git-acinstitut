// elige.mjs · Pides lo que necesitas y se ve qué montaje lo cumple (libro de Git y GitHub · AC Institut)
// No mide nada: aplica la tabla de la directiva. En «no», el porqué va siempre escrito.
// Directiva: {"titulo":"…","etiqueta":"…","idea":"…","pide":{"id":"Lo que necesitas"},"formas":[{"nombre":"…","como":"…","no":{"id":"por qué no"},"si":{"id":"un matiz (opcional)"}}],"notas":["sin pedir nada","una","varias","ninguna"]}
import { esc, md, lee, marco } from "./base.mjs";
const CSS = `
.el-g{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; } @container (max-width:640px){ .el-g{ grid-template-columns:minmax(0,1fr); } }
.el-f{ border:2px solid var(--tinta); } .el-f.no{ border-color:var(--fila); } .el-f.no .mv-barra{ background:var(--fondo); color:var(--banda); } .el-f p{ padding:9px 12px; color:var(--sub); } .el-f ul{ margin:0; padding:0 12px 10px; list-style:none; } .el-f li{ margin:0; padding:4px 0 4px 1.5em; text-indent:-1.5em; font-size:14.5px; line-height:1.45; } .el-f li b{ display:inline-block; width:1.5em; text-indent:0; } .el-f .si b{ color:var(--verde); } .el-f .mal b{ color:#A3141F; }
.el-n{ padding:10px 12px; background:var(--suave); min-height:3em; }
`;
function monta(C, el) {
  const S = new Set(), q = marco(el, C, CSS, '<div class="mv-opc el-p" role="group" aria-label="Lo que necesitas">' + Object.entries(C.pide).map(([k, t]) => '<button type="button" class="mv-b" data-k="' + k + '" aria-pressed="false">' + esc(t) + "</button>").join("") + '<button type="button" class="mv-b mv-proy" title="Pantalla completa, para clase">Proyectar</button></div><p class="el-n" aria-live="polite"></p><div class="el-g">' + C.formas.map((f, i) => '<div class="el-f" data-f="' + i + '"><div class="mv-barra vino"><span>' + esc(f.nombre) + '</span><span class="el-v"></span></div><p>' + md(f.como) + "</p><ul></ul></div>").join("") + "</div>");
  function pinta() {
    let n = 0; C.formas.forEach((f, i) => { const falla = [...S].some(k => f.no[k]), c = q('[data-f="' + i + '"]'); if (!falla) n++; c.classList.toggle("no", falla); c.querySelector(".el-v").textContent = !S.size ? "" : falla ? "No te sirve" : "Te sirve";
      c.querySelector("ul").innerHTML = Object.keys(C.pide).filter(k => S.has(k)).map(k => f.no[k] ? '<li class="mal"><b>✗</b>' + md(C.pide[k] + ": " + f.no[k]) + "</li>" : '<li class="si"><b>✓</b>' + md(C.pide[k] + ((f.si || {})[k] ? ": " + f.si[k] : "")) + "</li>").join(""); });
    q(".el-n").innerHTML = md(!S.size ? C.notas[0] : !n ? C.notas[3] : n === 1 ? C.notas[1] : C.notas[2].replace("#", ["", "", "Dos", "Tres", "Cuatro"][n]));
    el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", String(S.has(b.dataset.k))));
  }
  el.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => { const k = b.dataset.k; S.has(k) ? S.delete(k) : S.add(k); pinta(); })); pinta();
}
export default { render({ model, el }) { monta(lee(model, ["pide", "formas"]), el); } };
