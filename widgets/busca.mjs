// busca.mjs · Dieciséis commits y uno estropeado: encontrarlo con pocas pruebas (libro de Git y GitHub · AC Institut)
// El resultado de cada commit es el de la comprobación, ejecutada en cada uno, y el camino de Git es el de `git bisect run` (herramientas/agente.py busca).
// Directiva: {"archivo":"datos/agente/16-busca.json","titulo":"…","etiqueta":"…","idea":"…"}
import { esc, md, lee, trae, carga, marco } from "./base.mjs";
const CSS = `
.bu-g{ display:grid; grid-template-columns:repeat(8,minmax(0,1fr)); gap:8px; max-width:560px; } @container (max-width:560px){ .bu-g{ gap:6px; } .bu-g .bu-c{ font-size:15px; gap:1px; border-width:1.5px; } .bu-g .bu-c i{ font-size:11px; min-height:11px; } }
.bu-c{ aspect-ratio:1; border:2px solid var(--tinta); background:#fff; border-radius:8px; font:700 17px/1 var(--titulo); color:var(--tinta); cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; padding:0; transition:background .25s, opacity .25s; } .bu-c i{ font:700 14px/1 var(--texto); min-height:14px; } .bu-c:hover:not(:disabled){ background:var(--suave); } .bu-c:disabled{ cursor:default; }
.bu-c.bien{ background:var(--verdef); border-color:var(--verde); color:var(--verde); } .bu-c.mal{ background:var(--rosa); border-color:#A3141F; color:#A3141F; } .bu-c.fuera{ opacity:.35; } .bu-c.es{ background:#A3141F; color:#fff; border-color:#A3141F; opacity:1; }
.bu-n{ padding:10px 12px; background:var(--suave); min-height:6.2em; } @container (max-width:560px){ .bu-n{ min-height:9.4em; } }
`;
const MEMO = new Map();
function monta(D, C, el) {
  const L = D.commits, N = L.length, G = D.git.map(i => L.findIndex(c => c.id === i)); let { hechas, git } = MEMO.get(C.archivo) || { hechas: [], git: false };
  const q = marco(el, C, CSS, '<div class="mv-fila"><button type="button" class="mv-b prim bu-git">Que pruebe Git ▶</button><button type="button" class="mv-b bu-otra">Empezar otra vez</button><button type="button" class="mv-b mv-proy" title="Pantalla completa, para clase">Proyectar</button><span class="mv-cuenta"></span></div><div class="bu-g" role="group" aria-label="Los commits, del más antiguo al más nuevo">' + L.map((c, i) => '<button type="button" class="bu-c" data-i="' + i + '">' + (i + 1) + "<i></i></button>").join("") + '</div><p class="bu-n" aria-live="polite"></p>');
  const rango = () => { let a = -1, b = N - 1; for (const i of hechas) if (L[i].pasa) a = Math.max(a, i); else b = Math.min(b, i); return [a, b]; };
  function pinta() {
    const [a, b] = rango(), listo = b - a === 1, u = hechas[hechas.length - 1]; MEMO.set(C.archivo, { hechas, git });
    L.forEach((c, i) => { const n = q('[data-i="' + i + '"]'), sabe = i <= a ? "bien" : i >= b ? "mal" : "", probado = hechas.includes(i) || i === N - 1; n.className = "bu-c " + sabe + (sabe && !probado ? " fuera" : "") + (listo && i === b ? " es" : ""); n.lastChild.textContent = probado ? (c.pasa ? "✓" : "✗") : ""; n.disabled = listo || !!sabe; n.setAttribute("aria-label", "Commit " + (i + 1) + (probado ? c.pasa ? ", pasa" : ", falla" : sabe ? ", ya no hace falta probarlo" : ", sin probar")); });
    const n = hechas.length, dice = u === undefined ? "Antes del 1 iba bien. En el 16 falla: `" + L[N - 1].sale + "`. **Toca un número para probarlo.**" : "El " + (u + 1) + ", «" + L[u].mensaje + "», " + (L[u].pasa ? "pasa. Los de antes también pasaban, así que **no hace falta mirarlos**." : "falla: `" + L[u].sale + "`. El fallo está ahí o antes.");
    q(".bu-n").innerHTML = md(listo ? "**Es el " + (b + 1) + ": «" + L[b].mensaje + "».** " + (git ? "Git lo ha encontrado con " : "Lo has encontrado con ") + n + (n === 1 ? " prueba" : " pruebas") + ". " + (git ? "Este es el camino de `git bisect run`: el " + G.map(i => i + 1).join(", el ") + "." : n > G.length ? "Git lo encuentra con " + G.length + ". Mira cómo." : n < G.length ? "Has tenido suerte. Partiendo por la mitad nunca hacen falta más de " + G.length + "." : "Las mismas que Git.") : dice + " Quedan **" + (b - a) + "** sospechosos.");
    q(".mv-cuenta").textContent = n + (n === 1 ? " prueba" : " pruebas"); q(".bu-git").disabled = listo; q(".bu-otra").disabled = !n;
  }
  q(".bu-g").addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (!b || b.disabled) return; git = false; hechas = [...hechas, +b.dataset.i]; pinta(); });
  q(".bu-git").addEventListener("click", () => { if (!git) { git = true; hechas = []; } hechas = G.slice(0, hechas.length + 1); pinta(); });
  q(".bu-otra").addEventListener("click", () => { hechas = []; git = false; pinta(); });
  pinta();
}
export default { render({ model, el }) { const C = lee(model, ["archivo"]); carga(el, trae(C.archivo), D => monta(D, C, el)); } };
