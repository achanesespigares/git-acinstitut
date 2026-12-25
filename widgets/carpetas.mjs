// carpetas.mjs · Un repositorio con dos carpetas, orden a orden (libro de Git y GitHub · AC Institut)
// No imagina nada: enseña lo que hizo Git (datos/carpetas/*.json, los graba herramientas/reparte.py).
// Directiva: {"archivo":"datos/carpetas/15-carpeta.json","titulo":"…","etiqueta":"…","idea":"…","notas":["al empezar","después del primer paso",…]}
import { esc, lee, trae, carga, avanza, compara, contesta, lineas } from "./base.mjs";
const CSS = `
.cr-h{ position:relative; height:160px; } .cr-h svg{ position:absolute; inset:0; width:100%; height:100%; } .cr-h line{ stroke:var(--filete); stroke-width:3; transition:opacity .35s; } .cr-h .aun{ opacity:0; }
.cr-p{ position:absolute; width:24px; height:24px; margin:-12px 0 0 -12px; border-radius:50%; background:var(--tinta); border:3px solid #fff; transition:opacity .35s; }
.cr-m{ position:absolute; transform:translateX(-50%); width:24%; text-align:center; font:400 13px/1.25 var(--texto); transition:opacity .35s; } @container (max-width:560px){ .cr-m{ font-size:12px; } }
.cr-r{ position:absolute; transform:translateX(-50%); font:600 13px/1 var(--mono); padding:6px 8px; border:2px solid var(--tinta); background:#fff; border-radius:4px; white-space:nowrap; transition:left .5s, opacity .35s; } .cr-r.ag{ border-color:var(--acento); color:var(--acento); }
.cr-dos{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; } @container (max-width:560px){ .cr-dos{ gap:8px; } }
.cr-a{ font:500 14px/1.9 var(--mono); padding:6px 0; min-height:11.6em; } .cr-a span{ display:block; padding:0 12px; overflow-wrap:anywhere; } @container (max-width:560px){ .cr-a{ font-size:12.5px; } .cr-a span{ padding:0 8px; } .cr-dos .mv-barra{ flex-direction:column; gap:2px; } .cr-dos .mv-barra span:last-child:not(:first-child){ text-align:left; } }
.cr-a .mas{ background:var(--verdef); box-shadow:inset 4px 0 0 var(--verde); } .cr-a .menos{ color:var(--banda); text-decoration:line-through; } .cr-a .no{ font:400 14px/1.5 var(--texto); color:var(--banda); padding-top:6px; }
.cr-e{ border-top:1px solid var(--fila); padding:7px 12px; font-size:13.5px; line-height:1.4; min-height:52px; color:var(--sub); } .cr-dos .mv-caja.va{ box-shadow:0 0 0 4px var(--rosa); }
.cr-o{ padding:9px 12px; font:500 14px/1.5 var(--mono); background:var(--fondo); overflow-wrap:anywhere; min-height:40px; } .cr-o b{ font:700 12.5px/1 var(--titulo); color:var(--acento); margin-right:8px; }
`;
const QUIEN = { tu: "Tú", agente: "El agente" }, IGUAL = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function monta(D, C, el) {
  const P = D.pasos, N = D.commits.length, de = {}, agente = new Set(P.flatMap(p => Object.entries(p.ramas).filter(([r]) => r !== "main").map(([, h]) => h)));
  D.commits.forEach((c, i) => { de[c.id] = { x: (i + .5) / N * 100, y: i && agente.has(c.id) ? 40 : 88 }; });
  const RAMAS = [...new Set(P.flatMap(p => Object.keys(p.ramas)))], hace = p => p.tipo === "inicio" ? "" : "<b>" + QUIEN[p.quien] + "</b>" + (p.tipo === "editar" ? "cambia " + esc(p.archivo) + " en el editor" : "$ " + esc(p.orden));
  const arch = (p, q) => p.carpetas[q] ? p.carpetas[q].archivo : null;
  avanza(el, C, "carpetas·" + C.archivo, {
    n: P.length, css: CSS,
    dentro: '<div class="mv-caja"><div class="cr-o"></div><div class="mv-sale"><h6>Lo que contesta</h6><pre></pre></div></div><div class="cr-dos">' + ["tu", "agente"].map(q => '<div class="mv-caja" data-q="' + q + '"><div class="mv-barra' + (q === "tu" ? "" : " vino") + '"><span>' + (q === "tu" ? "Tu carpeta" : "La del agente") + '</span><span></span></div><div class="cr-a"></div><p class="cr-e"></p></div>').join("") +
      '</div><div class="mv-caja"><div class="mv-barra"><span>La historia, una para las dos</span></div><div class="cr-h" role="img"><svg aria-hidden="true">' + D.commits.flatMap(c => c.padres.map(x => '<line data-l="' + c.id + '" x1="' + de[x].x + '%" y1="' + de[x].y + '" x2="' + de[c.id].x + '%" y2="' + de[c.id].y + '"/>')).join("") + "</svg>" +
      D.commits.map(c => '<span class="cr-p" data-p="' + c.id + '" style="left:' + de[c.id].x + "%;top:" + de[c.id].y + 'px"></span>' + (de[c.id].y < 60 ? "" : '<span class="cr-m" data-p="' + c.id + '" style="left:' + de[c.id].x + "%;top:" + (de[c.id].y + 17) + 'px">' + esc(c.mensaje.replace(/^Merge branch.*/, "Unir")) + "</span>")).join("") + RAMAS.map(r => '<span class="cr-r' + (r === "main" ? "" : " ag") + '" data-r="' + esc(r) + '"></span>').join("") + "</div></div>",
    opciones: () => ({ tu: "Los archivos de tu carpeta", agente: "Los archivos de la del agente", commit: "Aparece un commit", nada: "Nada de eso" }), pregunta: k => "¿Qué cambia con `" + P[k].orden + "`?",
    acierto: k => { if (P[k].tipo !== "orden") return null; const a = P[k - 1], b = P[k], s = new Set(); for (const q of ["tu", "agente"]) if (arch(a, q) !== arch(b, q)) s.add(q); if (b.commits.length > a.commits.length) s.add("commit"); return s.size ? s : new Set(["nada"]); },
    pinta(q, k, tapado) {
      const s = P[k], v = tapado ? P[k - 1] : s, antes = P[Math.max(0, (tapado ? k - 1 : k) - 1)]; q(".cr-o").innerHTML = hace(s) || "Así empieza"; contesta(q(".mv-sale pre"), s, tapado);
      for (const x of ["tu", "agente"]) { const c = v.carpetas[x], n = q('[data-q="' + x + '"]'); n.classList.toggle("va", s.quien === x); n.querySelector(".mv-barra span:last-child").textContent = c ? c.rama : ""; const a = arch(antes, x);
        n.querySelector(".cr-a").innerHTML = c ? compara(lineas(a === null ? c.archivo : a), lineas(c.archivo)).map(([m, l]) => '<span class="' + m + '">' + esc(l) + "</span>").join("") : '<span class="no">No existe.</span>'; n.querySelector(".cr-e").textContent = !c ? "" : c.pendiente ? "Hay un cambio sin guardar." : "Todo guardado en la historia."; }
      const hay = new Set(v.commits), en = {}; el.querySelectorAll("[data-p]").forEach(n => n.classList.toggle("aun", !hay.has(n.dataset.p))); el.querySelectorAll("[data-l]").forEach(n => n.classList.toggle("aun", !hay.has(n.dataset.l)));
      for (const r of RAMAS) { const n = q('[data-r="' + r + '"]'), h = v.ramas[r]; n.classList.toggle("aun", !h); n.textContent = r; if (!h) continue; const ar = de[h].y < 60; n.style.left = "clamp(" + (r.length * 4 + 12) + "px," + de[h].x + "%,calc(100% - " + (r.length * 4 + 12) + "px))"; n.style.top = (ar ? 3 : r === "main" ? 122 : 48) + "px"; }
      q(".cr-h").setAttribute("aria-label", "Commits: " + D.commits.filter(c => hay.has(c.id)).map(c => c.mensaje).join(", ") + ". " + Object.entries(v.ramas).map(([r, h]) => r + " está en «" + D.commits.find(c => c.id === h).mensaje + "»").join(", ") + ".");
    }
  });
}
export default { render({ model, el }) { const C = lee(model, ["archivo"]); carga(el, trae(C.archivo), D => monta(D, C, el)); } };
