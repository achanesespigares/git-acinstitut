// accion.mjs · Un flujo de GitHub Actions, paso a paso (libro de Git y GitHub · AC Institut)
// Enseña lo que hizo cada paso de verdad (datos/acciones/*.json, los guarda herramientas/ejecuta.py).
// Directiva: {"archivo":"datos/acciones/11-receta.json","titulo":"…","etiqueta":"…","idea":"…",
//             "variantes":[{"nombre":"…","ejecucion":0,"notas":["lo que lo pone en marcha","el primer paso",…]},…]}
import { esc, md, lee, trae, carga, avanza } from "./base.mjs";
const CSS = `
.ac-pasa{ display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; padding:9px 12px; border:2px solid var(--tinta); font:600 14.5px/1.35 var(--titulo); } .ac-pasa code{ background:var(--fondo); } .ac-pasa small{ display:block; font:400 13.5px/1.4 var(--texto); color:var(--sub); }
.ac-fin{ font:600 13px/1 var(--titulo); border-radius:999px; padding:7px 11px; border:1.5px solid var(--banda); color:var(--sub); background:#fff; } .ac-fin.bien{ background:var(--verde); border-color:var(--verde); color:#fff; } .ac-fin.mal{ background:#A3141F; border-color:#A3141F; color:#fff; }
.ac-dos{ display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,1fr); gap:12px; align-items:start; } @container (max-width:640px){ .ac-dos{ grid-template-columns:minmax(0,1fr); } }
.ac-yaml{ position:relative; max-height:23em; overflow:auto; font-size:13px !important; line-height:1.7 !important; } .ac-yaml .luego{ color:var(--sub) !important; } @container (max-width:640px){ .ac-yaml{ max-height:14.5em; } }
.ac-l{ list-style:none; margin:0; padding:6px 0; } .ac-l li{ display:flex; gap:9px; align-items:baseline; margin:0; padding:6px 12px; font:400 14.5px/1.35 var(--texto); } .ac-l li > span:nth-child(2){ overflow-wrap:anywhere; } .ac-l li b{ flex:none; width:20px; height:20px; border-radius:50%; font:700 12px/18px var(--titulo); text-align:center; border:1.5px dashed var(--filete); color:var(--banda); align-self:center; } .ac-l li.va{ background:color-mix(in srgb,var(--acento) 14%,#fff); box-shadow:inset 4px 0 0 var(--acento); font-weight:700; }
.ac-l li.bien b{ border:1.5px solid var(--verde); background:var(--verde); color:#fff; } .ac-l li.mal b{ border:1.5px solid #A3141F; background:#A3141F; color:#fff; } .ac-l li.no{ color:var(--banda); } .ac-l li i{ margin-left:auto; flex:none; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .ac-l .ac-t{ padding:9px 12px 3px; font:700 13px/1.3 var(--titulo); } .ac-l .ac-t ~ .ac-t{ border-top:1px solid var(--fila); margin-top:5px; }
`;
const OPC = { bien: "Acaba bien", mal: "Falla", no: "No se llega a hacer" }, SENAL = { bien: "✓", mal: "✕", no: "–" }, DICE = { bien: "bien", mal: "falla", no: "no se hace" };
function monta(D, C, el, cual = 0) {
  const V = C.variantes, E = D.ejecuciones[V[cual].ejecucion || 0], P = E.pasos, Y = D.yaml, real = E.total !== undefined, TR = [...new Set(P.map(p => p.trabajo))], seg = s => s === 0 ? "menos de 1 s" : s + " s";
  const i0 = Y.findIndex(l => l.startsWith("on:")); let i1 = i0 + 1; while (i1 < Y.length && /^\s+\S/.test(Y[i1])) i1++;      // las líneas de «on:»
  const { q } = avanza(el, C, D.archivo + "·" + C.etiqueta + "·" + cual, {
    n: P.length + 1, css: CSS, nota: k => V[cual].notas[k],
    antes: V.length > 1 ? '<div class="mv-fila mv-tabs" role="group" aria-label="Qué caso">' + V.map((v, i) => '<button type="button" class="mv-b" data-v="' + i + '" aria-pressed="' + (i === cual) + '">' + esc(v.nombre) + "</button>").join("") + "</div>" : "",
    dentro: '<div class="ac-pasa"><span>' + (real ? "El commit <code>" + E.commit + "</code> llega a <code>" + esc(E.rama) + "</code>" : md(E.quien + " " + E.hace)) + "<small>" + (real ? "" : "<code>" + E.commit + "</code> ") + "«" + esc(E.mensaje) + '»</small></span><span class="ac-fin"></span></div><div class="ac-dos"><div class="mv-caja"><div class="mv-barra vino"><span>' + esc(D.archivo.split("/").pop()) + '</span></div><pre class="mv-ord ac-yaml" tabindex="0">' + Y.map((l, i) => '<span data-l="' + (i + 1) + '">' + (esc(l) || " ") + "</span>").join("") + '</pre></div><div class="mv-caja"><div class="mv-barra"><span>' + (real ? "Los ordenadores de GitHub" : "El ordenador de GitHub") + '</span></div><ul class="ac-l">' +
      TR.map(t => (TR.length > 1 ? '<li class="ac-t"><span>' + esc(t) + "</span>" + (E.trabajos ? "<i>" + seg(E.trabajos[t]) + " en total</i>" : "") + "</li>" : "") + P.map((p, i) => p.trabajo !== t ? "" : '<li data-p="' + i + '"><b></b><span>' + esc(p.nombre) + "</span><i></i></li>").join("")).join("") + '</ul><div class="mv-sale"><h6>Lo que escribe</h6><pre></pre></div></div></div>',
    opciones: () => OPC, acierto: k => new Set([P[k - 1].estado]), pregunta: k => "¿Qué pasará con «" + P[k - 1].nombre + "»?",
    pinta(q, k, tapado) {
      const hecho = tapado ? k - 1 : k, [a, b] = k ? P[k - 1].lineas : [i0 + 1, i1], y = q(".ac-yaml");
      y.querySelectorAll("[data-l]").forEach(s => { const n = +s.dataset.l; s.className = n >= a && n <= b ? "va" : "luego"; }); y.scrollTop = Math.max(0, y.querySelector('[data-l="' + a + '"]').offsetTop - 40);
      el.querySelectorAll("[data-p]").forEach(l => { const i = +l.dataset.p, p = P[i], ya = i < hecho; l.className = (ya ? p.estado : "") + (i === k - 1 ? " va" : ""); l.querySelector("b").textContent = ya ? SENAL[p.estado] : ""; l.querySelector("i").textContent = !ya ? "" : p.segundos !== undefined ? seg(p.segundos) : DICE[p.estado]; });
      const f = q(".ac-fin"), rota = P.slice(0, hecho).some(p => p.estado === "mal"), todo = hecho === P.length; f.className = "ac-fin" + (rota ? " mal" : todo ? " bien" : ""); f.textContent = rota ? "✕ Ha fallado" : todo ? "✓ Todo bien" : hecho ? "En marcha…" : "Se pone en marcha";
      const s = k && !tapado ? P[k - 1] : null, pre = q(".mv-sale pre"); pre.className = !s || !s.sale ? "nada" : s.estado === "mal" ? "mal" : ""; pre.textContent = tapado ? "…" : !s ? "Todavía nada." : s.sale || (s.estado === "no" ? "Nada: el paso anterior ha fallado." : "Nada que destacar.");
    }
  });
  el.querySelectorAll("[data-v]").forEach(b => b.addEventListener("click", () => monta(D, C, el, +b.dataset.v)));
  return q;
}
export default { render({ model, el }) { const C = lee(model, ["archivo", "variantes"]); carga(el, trae(C.archivo), D => monta(D, C, el)); } };
