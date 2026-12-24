// ficha.mjs · La foto que guarda cada commit: la carpeta entera, y lo que va escrito por detrás (libro de Git · AC Institut)
// Los datos son de Git (datos/historias/*.json): cada archivo de cada commit, con el identificador de su contenido.
// Directiva: {"archivo":"datos/historias/01-commit-2.json","titulo":"…","etiqueta":"…","idea":"…","notas":["del primer commit","del segundo",…]}
import { esc, lee, trae, carga, avanza, lineas } from "./base.mjs";
const CSS = `
.fi-tira{ display:flex; align-items:flex-start; position:relative; padding:10px 0 0; } .fi-tira::before{ content:""; position:absolute; top:22px; left:12.5%; right:12.5%; height:3px; background:var(--filete); }
.fi-c{ flex:1 1 0; min-width:0; background:none; border:0; padding:0 3px; cursor:pointer; font:400 13px/1.25 var(--texto); color:var(--tinta); position:relative; display:flex; flex-direction:column; align-items:center; gap:3px; } .fi-c i{ width:26px; height:26px; border-radius:50%; background:var(--tinta); border:3px solid #fff; } .fi-c[aria-current=true] i{ background:var(--acento); box-shadow:0 0 0 3px var(--acento); } .fi-c.aun{ visibility:hidden; } .fi-c b{ font:600 12.5px/1.4 var(--mono); }
.fi-dos{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.7fr); gap:12px; align-items:start; } @container (max-width:640px){ .fi-dos{ grid-template-columns:minmax(0,1fr); } }
.fi-rev{ margin:0; padding:10px 12px; display:grid; grid-template-columns:auto minmax(0,1fr); gap:5px 12px; font-size:14.5px; } .fi-rev dt{ font:600 13px/1.6 var(--titulo); color:var(--banda); } .fi-rev dd{ margin:0; overflow-wrap:anywhere; } .fi-rev dd.m{ font:500 13.5px/1.6 var(--mono); }
.fi-foto{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; padding:12px; } .fi-a{ border:1.5px solid var(--fila); border-radius:6px; overflow:hidden; } .fi-a h6{ margin:0; padding:6px 9px; font:600 13px/1.3 var(--mono); background:var(--fondo); overflow-wrap:anywhere; } .fi-a pre{ margin:0; padding:7px 9px; border:0; background:none; font:400 13px/1.6 var(--mono); color:var(--tinta); white-space:pre-wrap; } .fi-a p{ padding:6px 9px; font-size:13px; line-height:1.35; border-top:1px solid var(--fila); color:var(--sub); } .fi-a p b{ font:600 13px var(--mono); }
.fi-a.nuevo{ border-color:var(--verde); } .fi-a.nuevo p{ background:var(--verdef); } .fi-a.viejo{ border-style:dashed; border-color:var(--filete); }
`;
function monta(D, C, el) {
  const S = D.commits, antes = (k, n) => S.slice(0, k).find(c => Object.values(c.archivos).some(a => a.id === S[k].archivos[n].id));
  const nuevos = k => new Set(Object.keys(S[k].archivos).filter(n => !antes(k, n)));
  const R = avanza(el, C, C.archivo + "·ficha", {
    n: S.length, css: CSS, palabra: "Commit",
    dentro: '<div class="fi-tira">' + S.map((c, i) => '<button type="button" class="fi-c" data-c="' + i + '"><i></i><b>' + c.id + "</b>" + esc(c.mensaje) + '</button>').join("") + '</div><div class="fi-dos"><div class="mv-caja"><div class="mv-barra vino"><span>Por detrás</span></div><dl class="fi-rev"></dl></div><div class="mv-caja"><div class="mv-barra"><span>La foto</span><span class="fi-n"></span></div><div class="fi-foto"></div></div></div>',
    opciones: k => ({ ...Object.fromEntries(Object.keys(S[k].archivos).map(n => [n, n])), nada: "Nada nuevo" }),
    acierto: k => { const s = nuevos(k); return s.size ? s : new Set(["nada"]); },
    pregunta: k => "El commit siguiente es «" + S[k].mensaje + "». ¿Qué contenido tendrá que guardar Git por primera vez?",
    pinta(q, k, tapado) {
      const j = tapado ? k - 1 : k, c = S[j], L = c.crudo.split("\n"), a = /^author (.+) <(.+)> (\d+)/.exec(L.find(x => x.startsWith("author"))), n = nuevos(j);
      el.querySelectorAll("[data-c]").forEach((b, i) => { b.classList.toggle("aun", i > j); b.setAttribute("aria-current", String(i === j)); });
      q(".fi-rev").innerHTML = '<dt>Identificador</dt><dd class="m">' + c.id + "</dd><dt>Quién</dt><dd>" + esc(a[1]) + "</dd><dt>Cuándo</dt><dd>" + new Date(a[3] * 1000).toLocaleString("es-ES", { day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Europe/Madrid" }) + "</dd><dt>Qué ha pasado</dt><dd>" + esc(c.mensaje) + "</dd><dt>Va detrás de</dt><dd" + (c.padres.length ? ' class="m">' + c.padres.join(", ") : ">Nadie: es el primero") + "</dd>";
      const N = Object.keys(c.archivos).length; q(".fi-n").textContent = N + (N === 1 ? " archivo" : " archivos");
      q(".fi-foto").innerHTML = Object.entries(c.archivos).map(([f, x]) => { const v = antes(j, f); return '<div class="fi-a ' + (v ? "viejo" : "nuevo") + '"><h6>' + esc(f) + "</h6><pre>" + lineas(x.texto).map(esc).join("\n") + "</pre><p>" + (v ? "Ya estaba, desde " + v.id + ": <b>" + x.id + "</b>" : "Contenido nuevo: <b>" + x.id + "</b>") + "</p></div>"; }).join("");
    }
  });
  el.querySelectorAll("[data-c]").forEach(b => b.addEventListener("click", () => R.va(+b.dataset.c)));
}
export default { render({ model, el }) { const C = lee(model, ["archivo"]); carga(el, trae(C.archivo), D => monta(D, C, el)); } };
