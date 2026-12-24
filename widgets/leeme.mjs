// leeme.mjs · Un README que crece, y las preguntas que va contestando (libro de Git y GitHub · AC Institut)
// A la izquierda, lo que se escribe; a la derecha, lo que se ve. Lo ha convertido cmark-gfm, el mismo programa que usa GitHub (herramientas/leeme.py).
// Directiva: {"titulo":"…","etiqueta":"…","idea":"…","notas":[…]}
import { esc, lee, trae, carga, avanza, lineas } from "./base.mjs";
const CSS = `
.le-q{ list-style:none; margin:0; padding:0; display:flex; flex-wrap:wrap; gap:8px; } .le-q li{ display:flex; gap:7px; align-items:center; margin:0; padding:7px 11px; border:1.5px dashed var(--filete); border-radius:6px; font:500 13.5px/1.25 var(--titulo); color:var(--banda); } .le-q li::before{ content:"?"; font-weight:700; width:1em; text-align:center; } .le-q .si{ border:1.5px solid var(--verde); background:var(--verdef); color:var(--tinta); } .le-q .si::before{ content:"✓"; color:var(--verde); }
.le-dos{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; align-items:start; } @container (max-width:640px){ .le-dos{ grid-template-columns:minmax(0,1fr); } }
.le-md{ margin:0; padding:8px 0; border:0; background:var(--fondo); font:400 13px/1.6 var(--mono); color:var(--tinta); white-space:pre-wrap; } .le-md span{ display:block; padding:0 12px; min-height:1.6em; overflow-wrap:anywhere; } .le-md .mas{ background:var(--verdef); box-shadow:inset 4px 0 0 var(--verde); }
.le-arch{ list-style:none; margin:0; padding:6px 12px; border-bottom:1px solid var(--fila); font:500 13px/1.8 var(--mono); } .le-arch li{ margin:0; }
.le-ve{ padding:14px 16px 16px; } .le-ve h1{ font:700 22px/1.25 var(--titulo); margin:0 0 10px; padding:0 0 7px; border-bottom:1px solid var(--fila); } .le-ve h2{ font:700 17px/1.3 var(--titulo); margin:18px 0 8px; padding:0 0 5px; border-bottom:1px solid var(--fila); } .le-ve h2::before{ content:none; } .le-ve p{ margin:0 0 8px; } .le-ve ul, .le-ve ol{ margin:0 0 8px; padding-left:22px; } .le-ve li{ margin:2px 0; } .le-ve ul{ list-style:disc; } .le-ve ol{ list-style:decimal; } .le-ve a{ color:var(--acento); text-decoration:underline; } .le-ve .nada{ color:var(--banda); }
`;
const Q = { que: "¿Qué es esto?", sirve: "¿Me sirve a mí?", empiezo: "¿Por dónde empiezo?", pregunto: "¿A quién pregunto?", usar: "¿Puedo usarlo y cambiarlo?" };
function monta(D, C, el) {
  const P = D.pasos;
  avanza(el, C, "leeme·" + C.etiqueta, { n: P.length, css: CSS,
    dentro: '<ul class="le-q" aria-label="Las preguntas de quien llega">' + Object.entries(Q).map(([k, t]) => '<li data-q="' + k + '">' + t + "</li>").join("") + '</ul><div class="le-dos"><div class="mv-caja"><div class="mv-barra"><span>Lo que escribes</span><span>README.md</span></div><pre class="le-md" tabindex="0"></pre></div><div class="mv-caja"><div class="mv-barra vino"><span>Lo que se ve en GitHub</span></div><ul class="le-arch" aria-label="Archivos"></ul><div class="le-ve"></div></div></div>',
    opciones: () => Q, acierto: k => P[k].contesta ? new Set([P[k].contesta]) : null, pregunta: k => "Mira el trozo en verde. ¿Qué pregunta de quien llega contesta?",
    pinta(q, k, tapado) {
      const ya = new Set(P.slice(0, tapado ? k : k + 1).map(p => p.contesta)), v = P[tapado ? k - 1 : k], viejas = k ? lineas(P[k - 1].texto).length : 0;
      el.querySelectorAll("[data-q]").forEach(n => n.classList.toggle("si", ya.has(n.dataset.q)));
      q(".le-md").innerHTML = lineas(P[k].texto).map((l, i) => '<span class="' + (i >= viejas ? "mas" : "") + '">' + esc(l) + "</span>").join("") || "<span></span>";
      q(".le-arch").innerHTML = v.archivos.map(a => "<li>" + esc(a) + "</li>").join(""); const c = q(".le-ve"); c.innerHTML = v.html || '<p class="nada">Debajo de la lista de archivos, nada.</p>';
      c.querySelectorAll("a").forEach(a => { a.title = a.getAttribute("href"); a.removeAttribute("href"); });              // aquí los enlaces no llevan a ningún sitio
    } });
}
export default { render({ model, el }) { const C = lee(model, []); carga(el, trae("datos/leeme.json"), D => monta(D, C, el)); } };
