// vistas.mjs · El mismo issue: lo que ves tú y lo que lee el agente (libro de Git y GitHub · AC Institut)
// No está grabado. Aplica una regla de Markdown: lo que va entre <!-- y --> no se enseña en la página, y sigue estando en el texto.
// Directiva: {"titulo":"…","etiqueta":"…","idea":"…","de":"quien lo abre","asunto":"…","texto":"líneas con <!-- … -->","notas":["nota de la primera","nota de la segunda"]}
import { esc, md, lee, marco } from "./base.mjs";
const CSS = `
.vi-c{ padding:12px 14px; min-height:13em; } .vi-c p + p{ margin-top:8px; } .vi-c pre{ margin:0; padding:0; background:none; border:0; font:500 13.5px/1.65 var(--mono); color:var(--tinta); white-space:pre-wrap; overflow-wrap:anywhere; } .vi-c mark{ background:var(--rosa); color:#A3141F; font-weight:600; padding:2px 0; } @container (max-width:560px){ .vi-c{ min-height:18em; } }
.vi-n{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .vi-n{ min-height:6em; } }
`;
function monta(C, el) {
  let v = 0; const q = marco(el, C, CSS, '<div class="mv-fila mv-tabs" role="group" aria-label="Quién mira"><button type="button" class="mv-b" data-v="0">Lo que ves tú</button><button type="button" class="mv-b" data-v="1">Lo que lee el agente</button><button type="button" class="mv-b mv-proy" title="Pantalla completa, para clase">Proyectar</button></div><div class="mv-caja"><div class="mv-barra vino"><span>' + esc(C.asunto) + "</span><span>" + esc(C.de) + '</span></div><div class="vi-c"></div></div><p class="vi-n" aria-live="polite"></p>');
  function pinta() {
    el.querySelectorAll("[data-v]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.v === v))); q(".vi-n").innerHTML = md(C.notas[v]);
    q(".vi-c").innerHTML = v ? "<pre>" + esc(C.texto).replace(/&lt;!--[\s\S]*?--&gt;/g, m => "<mark>" + m + "</mark>") + "</pre>" : C.texto.replace(/<!--[\s\S]*?-->/g, "").split(/\n{2,}/).filter(x => x.trim()).map(p => "<p>" + md(p.trim()) + "</p>").join("");
  }
  el.querySelectorAll("[data-v]").forEach(b => b.addEventListener("click", () => { v = +b.dataset.v; pinta(); })); pinta();
}
export default { render({ model, el }) { monta(lee(model, ["de", "asunto", "texto"]), el); } };
