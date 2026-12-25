// Lo que afirman el texto y el solucionario del capítulo 12 sobre direcciones: con la función del visualizador y con new URL.  node comprobaciones/12.mjs > comprobaciones/12.txt
import { readFileSync } from "node:fs";
const s = readFileSync(new URL("../widgets/direccion.mjs", import.meta.url), "utf8"), limpia = eval(s.match(/const limpia = (.+);\n/)[1]);
const direccion = new Function("limpia", s.match(/export (function direccion[\s\S]+?)\nconst PONE/)[1] + "; return direccion;")(limpia);
console.log("ej 1:", direccion("bruno", "recetas", ""), direccion("bruno", "bruno.github.io", ""), direccion("bruno", "Apuntes-2027", "")); console.log("con dominio:", direccion("ada", "tortilla", "recetas.ada.com"));
const B = direccion("bruno", "recetas", ""); for (const x of ["sopa.jpg", "/sopa.jpg", "Sopa.jpg", "/recetas/sopa.jpg"]) console.log("ej 2:", x, "→", new URL(x, B).href);
