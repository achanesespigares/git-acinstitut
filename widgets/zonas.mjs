// zonas.mjs · Las tres zonas de Git, orden a orden: la carpeta, lo preparado y la historia (libro de Git · AC Institut)
// Enseña lo que había de verdad en cada zona después de cada orden (datos/historias/*.json, los graba herramientas/graba.py).
// Directiva: {"archivo":"datos/historias/02-zonas-1.json", o "variantes":[{"nombre":"--soft","archivo":"…","notas":[…]},…], "titulo":"…","etiqueta":"…","idea":"…","notas":[…]}
import { esc, md, lee, trae, carga, avanza, compara, lineas, ordenes, contesta } from "./base.mjs";
const CSS = `
.zo-tres{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; } @container (max-width:560px){ .zo-tres{ gap:6px; } .zo-tres .mv-barra{ padding:7px 6px; font-size:12.5px; min-height:46px; } }
.zo-z{ transition:box-shadow .3s; } .zo-z.toca{ box-shadow:0 0 0 3px var(--acento); } .zo-z .mv-barra{ display:block; } .zo-f{ padding:4px 0 8px; } .zo-f h6{ margin:0; padding:6px 8px 2px; font:600 12.5px/1.3 var(--mono); color:var(--banda); overflow-wrap:anywhere; } .zo-f span{ display:block; padding:0 8px; font:500 13.5px/1.8 var(--mono); overflow-wrap:anywhere; } @container (max-width:560px){ .zo-f span{ font-size:12.5px; padding:0 6px; } .zo-f h6{ padding:6px 5px 2px; font-size:11.5px; } }
.zo-f .mas{ background:var(--verdef); box-shadow:inset 3px 0 0 var(--verde); } .zo-f .vacio{ font:400 14px/1.4 var(--texto); color:var(--banda); padding:10px 8px; }
.zo-ley{ font-size:13.5px; color:var(--banda); } .mv-ahora{ font:500 13px/1.25 var(--mono) !important; }
`;
const Z = { archivos: "Tu carpeta", indice: "Lo preparado", historia: "El último commit" };
function monta(V, C, el, cual = 0) {
  const D = V[cual].D, P = D.pasos, notas = V[cual].notas || C.notas || [], mira = (a, b) => new Set(Object.keys(Z).filter(z => JSON.stringify(a[z]) !== JSON.stringify(b[z])));
  const tabs = V.length > 1 ? '<div class="mv-fila mv-tabs" role="group" aria-label="Qué orden">' + V.map((v, i) => '<button type="button" class="mv-b" data-v="' + i + '" aria-pressed="' + (i === cual) + '">' + esc(v.nombre) + "</button>").join("") + "</div>" : "";
  avanza(el, C, D.historia + "·zonas", {
    n: P.length, css: CSS, antes: tabs, nota: k => notas[k] || "",
    dentro: '<div class="zo-tres">' + Object.entries(Z).map(([z, t]) => '<div class="mv-caja zo-z" data-z="' + z + '"><div class="mv-barra' + (z === "indice" ? " vino" : "") + '">' + t + '</div><div class="zo-f"></div></div>').join("") + '</div><p class="zo-ley">En verde, lo que no está en la zona de su derecha.</p><div class="mv-caja"><div class="mv-barra"><span>La terminal</span><span>Git ' + esc(D.git) + '</span></div><pre class="mv-ord" tabindex="0"></pre><div class="mv-sale"><h6>Lo que contesta</h6><pre></pre></div></div>',
    opciones: () => ({ ...Z, nada: "Ninguna: solo mira" }), acierto: k => { if (P[k].tipo !== "orden") return null; const s = mira(P[k - 1], P[k]); return s.size ? s : new Set(["nada"]); },
    pregunta: k => "¿En qué zonas cambia algo con `" + P[k].orden + "`? Toca todas las que creas.",
    pinta(q, k, tapado) {
      const s = tapado ? P[k - 1] : P[k], toca = !tapado && k ? mira(P[k - 1], P[k]) : new Set(), sig = { archivos: "indice", indice: "historia" };
      for (const z in Z) { const c = q('[data-z="' + z + '"]'), F = s[z]; c.classList.toggle("toca", toca.has(z));
        c.querySelector(".zo-f").innerHTML = Object.keys(F).sort().map(n => "<h6>" + esc(n) + "</h6>" + (sig[z] ? compara(lineas(s[sig[z]][n]), lineas(F[n])).filter(x => x[0] !== "menos") : lineas(F[n]).map(l => ["", l])).map(([c, l]) => '<span class="' + c + '">' + esc(l) + "</span>").join("")).join("") || '<span class="vacio">Vacío</span>'; }
      q(".mv-ord").innerHTML = ordenes(P, k); contesta(q(".mv-sale pre"), P[k], tapado);
    }
  });
  el.querySelectorAll("[data-v]").forEach(b => b.addEventListener("click", () => monta(V, C, el, +b.dataset.v)));
}
export default { render({ model, el }) { const C = lee(model, ["archivo", "variantes"]), V = C.variantes || [{ archivo: C.archivo }]; carga(el, Promise.all(V.map(async v => ({ ...v, D: await trae(v.archivo) }))), L => monta(L, C, el)); } };
