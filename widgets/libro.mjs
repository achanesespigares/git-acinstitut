// libro.mjs · Un libro pequeño que crece: el archivo que cambia y cómo queda la página (libro de Git y GitHub · AC Institut)
// Todo es de verdad: lo que contesta MyST y las fotos salen de herramientas/primerlibro.py.
// Directiva: {"archivo":"datos/libro/18-libro.json","titulo":"…","etiqueta":"…","idea":"…","fotos":["texto de cada foto"],"preguntas":[null,{"pregunta":"…","opciones":{"a":"…"},"acierto":"a"}],"notas":[una por etapa]}
import { esc, lineas, compara, lee, trae, carga, avanza } from "./base.mjs";
const CSS = `
.li-a{ max-height:21em; overflow:auto; } .li-a .mas{ background:var(--verdef); } .li-a .menos{ background:var(--rosa); text-decoration:line-through; text-decoration-color:var(--filete); }
.li-s{ border-top:2px solid var(--tinta); padding:8px 12px 10px; } .li-s h6{ margin:0 0 2px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .li-s pre{ margin:0; padding:0; background:none; border:0; font:500 13px/1.55 var(--mono); color:var(--tinta); white-space:pre-wrap; }
.li-f{ position:relative; } .li-f img{ display:block; width:100%; height:auto; margin:0; } .li-f.tapa img{ visibility:hidden; } .li-f.tapa::after{ content:"Dilo antes de verlo"; position:absolute; inset:0; display:grid; place-items:center; font:600 15px var(--titulo); color:var(--banda); background:var(--fondo); } .li-f picture{ display:block; max-width:390px; margin:0 auto; } @media (min-width:700px){ .li-f picture{ max-width:none; } }
`;
function monta(D, C, el) {
  const url = f => new URL("../datos/libro/" + f, import.meta.url).href, P = C.preguntas || [];
  avanza(el, C, "libro·" + C.etiqueta, { n: D.pasos.length, css: CSS, palabra: "Etapa",
    dentro: '<div class="mv-caja"><div class="mv-barra vino"><span class="li-n"></span><span>lo que escribes</span></div><pre class="mv-ord li-a" tabindex="0"></pre><div class="li-s"><h6>Lo que contesta <code>myst build --html</code></h6><pre></pre></div></div><div class="mv-caja"><div class="mv-barra"><span>La página</span><span>foto real</span></div><div class="li-f"></div></div>',
    opciones: k => P[k].opciones, pregunta: k => P[k].pregunta, acierto: k => P[k] ? new Set([P[k].acierto]) : null,
    pinta(q, k, tapado) {
      const p = D.pasos[k]; q(".li-n").textContent = p.archivo;
      q(".li-a").innerHTML = compara(lineas(p.antes), lineas(p.texto)).map(([c, t]) => '<span class="' + c + '">' + (esc(t) || " ") + "</span>").join(""); q(".li-a").scrollTop = 0;
      q(".li-s pre").textContent = tapado ? "…" : p.sale.join("\n"); q(".li-f").className = "li-f" + (tapado ? " tapa" : "");
      q(".li-f").innerHTML = '<picture><source media="(min-width:700px)" srcset="' + url(k + "-g.webp") + '" width="1300" height="760"><img src="' + url(k + "-m.webp") + '" width="585" height="960" alt="' + esc(tapado ? "" : C.fotos[k]) + '"></picture>';
    } });
}
export default { render({ model, el }) { const C = lee(model, ["archivo", "fotos", "preguntas"]); carga(el, trae(C.archivo), D => monta(D, C, el)); } };
