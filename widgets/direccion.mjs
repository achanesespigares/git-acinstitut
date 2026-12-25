// direccion.mjs · En qué dirección sale tu página (libro de Git y GitHub · AC Institut)
// La dirección sigue la regla de docs.github.com («What is GitHub Pages?»); los enlaces los resuelve el propio navegador (new URL).
// Directiva: {"titulo":"…","etiqueta":"…","idea":"…","usuario":"ada","repositorio":"tortilla","dominio":""}
import { esc, md, lee, marco } from "./base.mjs";
const CSS = `
.di-f{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; } @container (max-width:560px){ .di-f{ grid-template-columns:minmax(0,1fr); } } .di-f label{ font:600 13px/1.3 var(--titulo); display:flex; flex-direction:column; gap:4px; } .di-f input{ font:500 16px/1.3 var(--mono); padding:9px 10px; border:2px solid var(--tinta); border-radius:0; background:#fff; color:var(--tinta); width:100%; }
.di-u{ font:600 17px/1.5 var(--mono); background:var(--suave); padding:12px 14px; overflow-wrap:anywhere; } .di-u mark{ background:var(--rosa); color:var(--tinta); padding:0 1px; } @container (max-width:560px){ .di-u{ font-size:14.5px; padding:12px 10px; } }
.di-t{ border-top:2px solid var(--tinta); } .di-t > div{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,2.2fr) 6.6em; gap:10px; align-items:center; padding:9px 4px; border-bottom:1px solid var(--fila); font:500 13.5px/1.45 var(--mono); overflow-wrap:anywhere; } @container (max-width:560px){ .di-t > div{ font-size:12.5px; } } .di-t > div:first-child{ font:600 13px/1.3 var(--titulo); } .di-t b{ font:600 13px/1.2 var(--titulo); color:var(--verde); } .di-t b.mal{ color:#A3141F; } @container (max-width:560px){ .di-t > div{ grid-template-columns:minmax(0,1fr) auto; } .di-t > div > :nth-child(2){ grid-row:2; grid-column:1 / -1; } .di-t > div:first-child > :nth-child(2){ display:none; } }
`;
const limpia = s => s.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/[^\w.-]/g, "");
export function direccion(u, r, d) { u = limpia(u) || "ada"; r = r.trim().replace(/[^\w.-]/g, "-") || "tortilla"; d = limpia(d); const casa = d || u + ".github.io", suelta = r.toLowerCase() === u + ".github.io"; return "https://" + casa + (d || suelta ? "/" : "/" + r + "/"); }
const PONE = ["foto.jpg", "/foto.jpg", "https://git-scm.com"];
function monta(C, el) {
  const q = marco(el, C, CSS, '<div class="di-f"><label>Tu usuario<input data-k="u" spellcheck="false" autocapitalize="off"></label><label>El repositorio<input data-k="r" spellcheck="false" autocapitalize="off"></label><label>Dominio propio, si tienes<input data-k="d" spellcheck="false" autocapitalize="off" placeholder="ninguno"></label></div><div class="di-u" aria-live="polite"></div><div class="di-t"></div>');
  const I = k => q('[data-k="' + k + '"]'); I("u").value = C.usuario || "ada"; I("r").value = C.repositorio || "tortilla"; I("d").value = C.dominio || "";
  function ve() { const D = direccion(I("u").value, I("r").value, I("d").value), camino = new URL(D).pathname; q(".di-u").innerHTML = camino === "/" ? esc(D) : esc(D.slice(0, -camino.length)) + "/<mark>" + esc(camino.slice(1)) + "</mark>";
    q(".di-t").innerHTML = "<div><span>En la página pone</span><span>El navegador va a</span><span></span></div>" + PONE.map(p => { const x = new URL(p, D).href, bien = x.startsWith(D), fuera = p.startsWith("http"); return "<div><span>" + esc(p) + "</span><span>" + esc(x) + '</span><b class="' + (bien || fuera ? "" : "mal") + '">' + (fuera ? "Otra web" : bien ? "La encuentra" : "No está ahí") + "</b></div>"; }).join(""); }
  el.querySelectorAll("input").forEach(i => i.addEventListener("input", ve)); ve();
}
export default { render({ model, el }) { monta(lee(model, ["usuario", "repositorio", "dominio"]), el); } };
