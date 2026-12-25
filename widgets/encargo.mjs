// encargo.mjs · Un encargo como un filtro: qué entregas podrías rechazar (libro de Git y GitHub · AC Institut)
// Seis maneras de cumplir «Arregla la receta», aplicadas de verdad en un repositorio (herramientas/agente.py encargo): los cambios los da `git diff`, y el veredicto, la comprobación.
// Directiva: {"archivo":"datos/agente/15-encargo.json","titulo":"…","etiqueta":"…","idea":"…","base":"Arregla la receta.","piezas":{"que":{"nombre":"Qué falta","texto":"…"},"donde":{…},"nada":{…},"prueba":{…}}}
import { esc, md, lee, trae, carga, marco } from "./base.mjs";
const CSS = `
.en-t{ padding:12px 14px; min-height:8.6em; font:400 15.5px/1.55 var(--texto); } .en-t p + p{ margin-top:4px; } .en-t .pz{ border-left:4px solid var(--acento); padding-left:10px; } @container (max-width:560px){ .en-t{ min-height:14em; } }
.en-c{ font:600 16px/1.4 var(--titulo); }
.en-g{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; } @container (max-width:620px){ .en-g{ grid-template-columns:minmax(0,1fr); } }
.en-e{ border:2px solid var(--tinta); background:#fff; padding:10px 12px; display:flex; flex-direction:column; gap:7px; transition:opacity .3s, border-color .3s; } .en-e.no{ border-color:var(--fila); } .en-e.no > :not(.en-v){ opacity:.42; } .en-e > p{ min-height:3.1em; } @container (max-width:620px){ .en-e > p{ min-height:0; } }
.en-d{ font:500 13px/1.55 var(--mono); border:1px solid var(--fila); } .en-d span{ display:block; padding:0 8px; white-space:pre-wrap; overflow-wrap:anywhere; } .en-d .f{ background:var(--fondo); color:var(--banda); } .en-d .mas{ background:var(--verdef); } .en-d .menos{ background:var(--rosa); }
.en-v{ margin-top:auto; font:600 13.5px/1.3 var(--titulo); color:var(--verde); } .en-e.no .en-v{ color:#A3141F; }
`;
const diff = t => t.split("\n").flatMap(l => l.startsWith("+++ b/") ? [["f", l.slice(6)]] : /^(\+\+\+|---|diff|index|@@| )/.test(l) ? [] : [[l[0] === "+" ? "mas" : "menos", l[0] + " " + l.slice(1).trim()]]);
function monta(D, C, el) {
  const K = Object.keys(C.piezas), puestas = new Set();
  const q = marco(el, C, CSS, '<div class="mv-fila mv-opc" role="group" aria-label="Lo que dices en el encargo">' + K.map(k => '<button type="button" class="mv-b" data-k="' + k + '" aria-pressed="false">' + esc(C.piezas[k].nombre) + "</button>").join("") + '<button type="button" class="mv-b mv-proy" title="Pantalla completa, para clase">Proyectar</button></div><div class="mv-caja"><div class="mv-barra vino"><span>El encargo</span><span>Issue #12</span></div><div class="en-t"></div></div><p class="en-c" aria-live="polite"></p><div class="en-g">' +
    D.entregas.map((e, i) => '<div class="en-e" data-e="' + i + '"><p>' + md(e.hace) + '</p><div class="en-d">' + diff(e.diff).map(([c, l]) => '<span class="' + c + '">' + esc(l) + "</span>").join("") + '</div><div class="en-v"></div></div>').join("") + "</div>");
  function pinta() {
    q(".en-t").innerHTML = "<p>" + md(C.base) + "</p>" + K.filter(k => puestas.has(k)).map(k => '<p class="pz">' + md(C.piezas[k].texto) + "</p>").join("");
    let bien = 0;
    D.entregas.forEach((e, i) => { const falla = K.filter(k => puestas.has(k) && !e.cumple[k]), n = q('[data-e="' + i + '"]'); bien += !falla.length; n.classList.toggle("no", !!falla.length); n.lastChild.textContent = falla.length ? "La rechazas por «" + falla.map(k => C.piezas[k].nombre).join("» y «") + "»" : "Cumple lo que pediste"; });
    q(".en-c").innerHTML = bien === 1 ? "Solo una cumple el encargo. Es la que querías." : md(bien + " de " + D.entregas.length + " cumplen el encargo. No podrías decir que ninguna de esas está mal.");
    el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", String(puestas.has(b.dataset.k))));
  }
  el.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => { const k = b.dataset.k; puestas.has(k) ? puestas.delete(k) : puestas.add(k); pinta(); }));
  pinta();
}
export default { render({ model, el }) { const C = lee(model, ["archivo", "base", "piezas"]); carga(el, trae(C.archivo), D => monta(D, C, el)); } };
