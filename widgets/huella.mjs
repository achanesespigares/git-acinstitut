// huella.mjs · El identificador sale del contenido: se calcula aquí, letra a letra, con la misma cuenta que Git (libro de Git · AC Institut)
// Empieza en una historia real (datos/historias/*.json) y comprueba que, sin tocar nada, da los mismos identificadores que dio Git.
// Directiva: {"archivo":"datos/historias/01-commit-2.json","fichero":"tortilla.txt","titulo":"…","etiqueta":"…","idea":"…"}
import { esc, md, lee, trae, carga, marco } from "./base.mjs";
const CSS = `
.hu-campos{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px 16px; } @container (max-width:560px){ .hu-campos{ grid-template-columns:minmax(0,1fr); } } .hu-campos label{ font:600 13.5px/1.3 var(--titulo); display:grid; gap:4px; align-content:start; }
.hu-campos input, .hu-campos textarea{ font:400 16px/1.5 var(--mono); padding:8px 11px; border:1.5px solid var(--tinta); border-radius:6px; width:100%; min-width:0; color:var(--tinta); background:#fff; resize:vertical; } .hu-campos .l{ grid-row:span 2; }
.hu-cad{ display:grid; gap:0; } .hu-c{ display:grid; grid-template-columns:26px minmax(0,1fr); gap:0 12px; } .hu-c i{ width:26px; height:26px; border-radius:50%; background:var(--tinta); margin-top:8px; position:relative; } .hu-c:not(:last-child) i::after{ content:""; position:absolute; left:11.5px; top:26px; width:3px; height:58px; background:var(--filete); } .hu-c div{ padding:6px 10px 12px; min-height:68px; }
.hu-c b{ font:600 16px/1.4 var(--mono); } .hu-c span{ display:block; font-size:14px; color:var(--sub); } .hu-c.otro i{ background:var(--acento); } .hu-c.otro b{ background:var(--rosa); color:var(--acento); padding:0 4px; } .hu-c s{ font:400 14px var(--mono); color:var(--banda); margin-left:10px; }
`;
const B = new TextEncoder(), hex = b => [...b].map(x => x.toString(16).padStart(2, "0")).join(""), une = (...p) => { const t = new Uint8Array(p.reduce((a, x) => a + x.length, 0)); let i = 0; for (const x of p) { t.set(x, i); i += x.length; } return t; };
// Lo que hace Git: «tipo largo», un cero y el contenido, todo pasado por SHA-1
const sella = async (tipo, cuerpo) => new Uint8Array(await crypto.subtle.digest("SHA-1", une(B.encode(tipo + " " + cuerpo.length + "\0"), cuerpo)));
export async function cadena(S) {
  let padre = null; const ids = [];
  for (const c of S) {
    let arbol = new Uint8Array(0); for (const n of Object.keys(c.archivos).sort()) arbol = une(arbol, B.encode("100644 " + n + "\0"), await sella("blob", B.encode(c.archivos[n].texto)));
    const t = hex(await sella("tree", arbol)), cab = c.crudo.split("\n\n")[0].split("\n").filter(l => /^(author|committer)/.test(l)).map(l => l.replace(/^(\w+) .+ </, "$1 " + c.autor + " <"));
    padre = hex(await sella("commit", B.encode("tree " + t + "\n" + (padre ? "parent " + padre + "\n" : "") + cab.join("\n") + "\n\n" + c.mensaje + "\n"))); ids.push(padre.slice(0, 7));
  }
  return ids;
}
function monta(D, C, el) {
  if (!globalThis.crypto?.subtle) throw new Error("este navegador solo hace la cuenta en una página https");
  const S = D.commits, f = C.fichero, uno = S[0], q = marco(el, C, CSS, '<div class="hu-campos"><label class="l">' + esc(f) + ' en el primer commit<textarea rows="5" spellcheck="false" autocapitalize="off" data-v="texto"></textarea></label><label>Mensaje del primer commit<input data-v="mensaje" spellcheck="false" autocomplete="off"></label><label>Quién lo hizo<input data-v="autor" spellcheck="false" autocomplete="off"></label></div><div class="mv-fila"><button type="button" class="mv-b hu-vuelve">Dejarlo como estaba</button></div><p class="mv-narr" aria-live="polite"></p><div class="mv-caja"><div class="mv-barra vino"><span>La historia</span><span>lo más antiguo, arriba</span></div><div class="hu-cad" style="padding:8px 12px"></div></div>');
  const V = n => q('[data-v="' + n + '"]'); let turno = 0;
  const pon = () => { V("texto").value = uno.archivos[f].texto; V("mensaje").value = uno.mensaje; V("autor").value = "Ada"; };
  async function ve() {
    const yo = ++turno, T = S.map((c, i) => ({ ...c, autor: i ? "Ada" : V("autor").value, mensaje: i ? c.mensaje : V("mensaje").value, archivos: i ? c.archivos : { ...c.archivos, [f]: { texto: V("texto").value } } })), ids = await cadena(T); if (yo !== turno) return;
    const otros = ids.filter((x, i) => x !== S[i].id).length;
    q(".hu-cad").innerHTML = T.map((c, i) => '<div class="hu-c ' + (ids[i] !== S[i].id ? "otro" : "") + '"><i></i><div><b>' + ids[i] + "</b>" + (ids[i] !== S[i].id ? "<s>" + S[i].id + "</s>" : "") + "<span>" + esc(c.mensaje) + "</span></div></div>").join("");
    q(".mv-narr").innerHTML = md(otros ? "**Han cambiado los " + otros + ".** Solo has tocado el primero. Pero el segundo lleva escrito detrás de quién va, y ese ya no se llama igual. Y así hasta el final." : "Son los mismos que dio Git. Cambia una letra de la receta, aunque sea un espacio, y mira la cadena.");
  }
  el.querySelectorAll("[data-v]").forEach(x => x.addEventListener("input", ve)); q(".hu-vuelve").addEventListener("click", () => { pon(); ve(); }); pon(); ve();
}
export default { render({ model, el }) { const C = lee(model, ["archivo", "fichero"]); carga(el, trae(C.archivo), D => monta(D, C, el)); } };
