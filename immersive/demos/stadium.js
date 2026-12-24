/* Ticketing on real photographs: look round the stadium, choose a stand, see the pitch as spectators see it from such a stand, then take the seats. Original work by 334 Services. */
import { LANG, CALM, HOME, h, btn, brand, fmt, dialog, want } from "./ui.js";
import { pano, rad } from "./pano.js";
const T = {
  en: { back: "Back to 334", title: "Choose your seat", sub: "Blue against White, Saturday at 9 p.m.", st: ["Main stand", "Side stand", "North end", "South end"], d: ["High up, facing the halfway line", "At pitch level, along the touchline", "Behind the goal, close to the players", "Behind the goal, higher up"], left: (n) => `${n} seats left`, best: "Find two seats together", tap: "Choose up to four seats. Dark ones are taken.", all: "See the whole stadium", look: "Drag to look around, tap a stand", view: "Real view from this kind of stand", row: "Row", seat: "Seat", pitch: "Pitch", buy: "Take these seats", buy1: "Take this seat", none: "Choose a seat", ok: "Your seats are held", okp: "In a real ticket office, payment would come next and the tickets would arrive on the phone. Here, nothing is sold.", again: "Choose other seats", foot: "Demonstration by 334. The photos are real and come from several stadiums. Match, prices and seats are imaginary.", ph: "Photos:", ch: "cropped" },
  fr: { back: "Retour à 334", title: "Choisissez votre place", sub: "Bleus contre Blancs, samedi à 21 h", st: ["Tribune centrale", "Tribune latérale", "Virage Nord", "Virage Sud"], d: ["En hauteur, face à la ligne médiane", "Au niveau du terrain, le long de la touche", "Derrière le but, près des joueurs", "Derrière le but, un peu plus haut"], left: (n) => `${n} places libres`, best: "Trouver deux places côte à côte", tap: "Choisissez jusqu’à quatre places. Les sombres sont prises.", all: "Revoir tout le stade", look: "Glissez pour regarder autour de vous, touchez une tribune", view: "Vue réelle depuis une tribune de ce type", row: "Rang", seat: "Place", pitch: "Terrain", buy: "Prendre ces places", buy1: "Prendre cette place", none: "Choisissez une place", ok: "Vos places sont réservées", okp: "Dans une vraie billetterie, le paiement viendrait maintenant et les billets arriveraient sur le téléphone. Ici, rien n’est vendu.", again: "Choisir d’autres places", foot: "Démonstration réalisée par 334. Les photos sont réelles et viennent de plusieurs stades. Match, prix et places sont imaginaires.", ph: "Photos :", ch: "recadrées" },
  es: { back: "Volver a 334", title: "Elija su asiento", sub: "Azules contra Blancos, sábado a las 21 h", st: ["Tribuna central", "Tribuna lateral", "Fondo Norte", "Fondo Sur"], d: ["En alto, frente a la línea central", "A pie de campo, junto a la banda", "Detrás de la portería, cerca de los jugadores", "Detrás de la portería, algo más arriba"], left: (n) => `${n} asientos libres`, best: "Buscar dos asientos juntos", tap: "Elija hasta cuatro asientos. Los oscuros están ocupados.", all: "Ver todo el estadio", look: "Deslice para mirar alrededor, toque una tribuna", view: "Vista real desde una tribuna de este tipo", row: "Fila", seat: "Asiento", pitch: "Campo", buy: "Quedarme con estos asientos", buy1: "Quedarme con este asiento", none: "Elija un asiento", ok: "Sus asientos están reservados", okp: "En una taquilla real, ahora vendría el pago y las entradas llegarían al teléfono. Aquí no se vende nada.", again: "Elegir otros asientos", foot: "Demostración de 334. Las fotos son reales y proceden de varios estadios. El partido, los precios y los asientos son imaginarios.", ph: "Fotos:", ch: "recortadas" },
  ar: { back: "العودة إلى 334", title: "اختاروا مقعدكم", sub: "الأزرق ضد الأبيض، السبت الساعة 9 مساءً", st: ["المدرّج الرئيسي", "المدرّج الجانبي", "المدرّج الشمالي", "المدرّج الجنوبي"], d: ["في الأعلى، مقابل خط الوسط", "بمستوى أرض الملعب، بمحاذاة خط التماس", "خلف المرمى، قرب اللاعبين", "خلف المرمى، في مستوى أعلى"], left: (n) => `المقاعد المتاحة: ${n}`, best: "ابحثوا عن مقعدين متجاورين", tap: "اختاروا حتى أربعة مقاعد. المقاعد الداكنة محجوزة.", all: "عرض الملعب كاملاً", look: "اسحبوا للنظر من حولكم، والمسوا مدرّجاً", view: "منظر حقيقي من مدرّج مماثل", row: "الصف", seat: "المقعد", pitch: "أرض الملعب", buy: "احجزوا هذه المقاعد", buy1: "احجزوا هذا المقعد", none: "اختاروا مقعداً", ok: "مقاعدكم محجوزة", okp: "في شباك تذاكر حقيقي، يأتي الدفع الآن وتصل التذاكر إلى الهاتف. هنا لا يُباع أي شيء.", again: "اختيار مقاعد أخرى", foot: "عرض تجريبي من إعداد 334. الصور حقيقية ومصدرها عدة ملاعب. المباراة والأسعار والمقاعد خيالية.", ph: "الصور:", ch: "مقصوصة" },
}[LANG];
/* a, b = where the stand begins and ends in the photograph, in degrees; up = height of its seats, at the ends and in the middle */
const Z = [
  { k: "main", price: 85, c: "#f2c632", a: -133, b: -48, up: [11.5, 15.5], ty: 23 }, { k: "side", price: 54, c: "#3d9bfd", a: 45, b: 135, up: [6, 7.8], ty: 15 },
  { k: "north", price: 32, c: "#ff8a3d", a: -47, b: 41, up: [12, 12], ty: 19 }, { k: "south", price: 32, c: "#ff5d6c", a: 139, b: 226, up: [12, 12], ty: 19 },
];
const ROWS = 7, COLS = 10, NS = "http://www.w3.org/2000/svg", NB = LANG === "fr" ? "\u00a0" : " ", CM = LANG === "ar" ? "، " : ", "; let sd = 334; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
Z.forEach((z, i) => { z.i = i; z.taken = Array.from({ length: ROWS * COLS }, () => 0); for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS;) { const n = 1 + (rnd() * 3 | 0), v = rnd() < .56; for (let j = 0; j < n && c < COLS; j++, c++) z.taken[r * COLS + c] = v ? 1 : 0; } z.free = z.taken.filter((x) => !x).length; });

/* ---------- page ---------- */
const top = h("header", "top"), back = h("a", "bk", T.back); back.href = HOME; top.append(brand(), back);
const stage = h("main", "st"), svg = document.createElementNS(NS, "svg"), tags = h("div", "tags"), look = h("p", "look", T.look), panel = h("section", "pn"), shot = h("div", "shot"), cap = h("p", "cap", T.view); svg.setAttribute("aria-hidden", "true"); shot.append(cap); stage.append(svg, tags, look, shot);
for (const z of Z) { z.sh = document.createElementNS(NS, "polygon"); z.sh.style.setProperty("--c", z.c); svg.append(z.sh); z.tag = btn("tag off", "", () => open(z)); const dot = h("i"); dot.style.background = z.c; z.tag.append(dot, h("span", "", T.st[z.i]), h("b", "", fmt(z.price))); z.tag.onpointerenter = () => hot(z); z.tag.onpointerleave = () => hot(null); tags.append(z.tag); z.img = h("img"); z.img.alt = `${T.view}${CM}${T.st[z.i]}`; z.img.width = 1010; z.img.height = 674; shot.prepend(z.img); }
document.body.append(top, stage, panel);
const link = (t, u) => { const a = h("a", "", t); a.href = u; a.target = "_blank"; a.rel = "noopener"; return a; }, F = "https://www.flickr.com/photos/";
const credit = () => h("p", "ft", T.ph + " ", link("Leon", F + "leonl/6067258494"), CM, link("Pablo Matamoros", F + "pmatamoros/3476730986"), CM, link("John Lord", F + "yellowbookltd/8132491392"), CM, link("Sapporo Dome 2009", F + "45539192@N04/4179833931"), " (", link("CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"), CM + T.ch + ")", CM, link("Poly Haven", "https://polyhaven.com/a/stadium_01"), " (CC0).");
let cur = null, chosen = [];
const name = (i) => `${T.row}${NB}${(i / COLS | 0) + 1}${CM}${T.seat.toLowerCase()}${NB}${i % COLS + 1}`;
function draw() {
  const k = []; document.body.dataset.mode = cur ? "stand" : "all";
  if (!cur) {
    const l = h("ul", "zn"); for (const z of Z) { const b = btn("", "", () => open(z)), i = h("img"); i.src = `view-${z.k}-s.webp`; i.alt = ""; i.width = 360; i.height = 240; b.append(i, h("span", "", h("b", "", T.st[z.i]), h("small", "", T.d[z.i]), h("small", "", T.left(z.free))), h("strong", "", fmt(z.price))); b.onpointerenter = () => hot(z); b.onpointerleave = () => hot(null); l.append(h("li", "", b)); }
    k.push(h("h1", "", T.title), h("p", "sub", T.sub), l, btn("go", T.best, best));
  } else {
    const g = h("div", "seats"); g.style.setProperty("--c", cur.c);
    for (let r = 0; r < ROWS; r++) { g.append(h("em", "", String(r + 1))); for (let c = 0; c < COLS; c++) { const i = r * COLS + c, b = btn("s", "", () => pick(i)); b.setAttribute("aria-label", name(i)); if (cur.taken[i]) b.disabled = true; else b.setAttribute("aria-pressed", chosen.includes(i)); b.dataset.i = i; g.append(b); } }
    const buy = btn("go", chosen.length ? `${chosen.length > 1 ? T.buy : T.buy1}${CM}${fmt(chosen.length * cur.price)}` : T.none, take); buy.disabled = !chosen.length;
    k.push(btn("lk", T.all, home), h("h1", "", T.st[cur.i]), h("p", "sub", T.d[cur.i]), h("p", "pit", T.pitch), g, h("p", "say", chosen.length ? chosen.map(name).join({ ar: "؛ ", fr: "\u00a0; " }[LANG] || "; ") : T.tap), buy);
  }
  k.push(want(), h("p", "ft", T.foot), credit()); panel.replaceChildren(...k);
}
const tk = h("div", "tk"), done = dialog(tk, h("h2", "", T.ok), h("p", "", T.okp), btn("go", T.again, () => { done.close(); home(); }));
function take() { const s = h("ul"); chosen.forEach((i) => s.append(h("li", "", name(i)))); tk.replaceChildren(brand(), h("b", "", T.sub), h("p", "", T.st[cur.i]), s); done.showModal(); }
function pick(i) { const k = chosen.indexOf(i); if (k >= 0) chosen.splice(k, 1); else { if (chosen.length === 4) chosen.shift(); chosen.push(i); } chosen.sort((a, b) => a - b); seen(); const y = panel.scrollTop; draw(); panel.scrollTop = y; panel.querySelector(`[data-i="${i}"]`).focus({ preventScroll: true }); }
/* the further back the row, the wider the view */
function seen() { const r = chosen.length ? chosen[chosen.length - 1] / COLS | 0 : 3; cur.img.style.transform = `scale(${(1.16 - r * .024).toFixed(3)})`; }
function open(z, two) { V && (V.idle = false); cur = z; chosen = two || []; Z.forEach((x) => { if (x === z && !x.img.getAttribute("src")) x.img.src = `view-${x.k}.webp`; x.img.classList.toggle("on", x === z); }); seen(); hot(null); draw(); panel.scrollTop = 0; panel.querySelector(".lk").focus({ preventScroll: true }); }
function home() { cur = null; chosen = []; draw(); panel.scrollTop = 0; V && V.need(); }
function best() { const z = Z[0]; let w = null; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS - 1; c++) { const i = r * COLS + c; if (z.taken[i] || z.taken[i + 1]) continue; const v = Math.abs(c - (COLS - 2) / 2) + r * .4; if (!w || v < w.v) w = { v, i }; } open(z, [w.i, w.i + 1]); }
function hot(z) { Z.forEach((x) => { x.sh.classList.toggle("on", x === z); x.tag.classList.toggle("on", x === z); }); }

/* ---------- the stands drawn over the photograph ---------- */
function frame() {
  if (cur) return;
  for (const z of Z) {
    const P = [], Q = [], n = 16; let far = false;
    for (let j = 0; j <= n; j++) { const y = rad(z.a + (z.b - z.a) * j / n), e = z.up[0] + (z.up[1] - z.up[0]) * Math.sin(j / n * Math.PI), a = V.at(y, rad(e)), b = V.at(y, rad(.9)); if (!a || !b) { far = true; continue; } P.push(a.slice(0, 2).map(Math.round)); Q.unshift(b.slice(0, 2).map(Math.round)); }
    z.sh.setAttribute("points", P.length > 1 ? [...P, ...Q].join(" ") : "");
    /* the label stays on the part of the stand that is in view */
    const m = (z.a + z.b) / 2, yaw = V.yaw * 180 / Math.PI, d = ((yaw - m + 540) % 360 + 360) % 360 - 180, half = (z.b - z.a) / 2 - 14, t = V.at(rad(m + Math.max(-half, Math.min(half, d))), rad(z.ty)), w = stage.clientWidth, on = t && t[0] > 0 && t[0] < w && (w > 620 || Math.abs(d) <= (z.b - z.a) / 2 + 2); z.tag.classList.toggle("off", !on);
    if (on) { const s = z.tag.offsetWidth / 2 + 10; z.tag.style.transform = `translate(${Math.max(s, Math.min(w - s, t[0])).toFixed(1)}px,${Math.max(86, t[1]).toFixed(1)}px) translate(-50%,-50%)`; }
  }
}
const over = (x, y) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; return Z.find((z) => z.sh.getAttribute("points") && z.sh.isPointInFill(p)); };
let V = null; document.title = "Demo 334" + CM + T.title; draw(); stage.classList.add("wait");
try {
  V = pano(stage, { min: 34, max: 84, start: innerWidth < 861 ? 62 : 74, onframe: frame, ontouch: () => look.classList.add("off") }); V.ontap = (x, y) => { const z = over(x, y); if (z) open(z); };
  V.cv.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse" || e.buttons) return; const r = V.cv.getBoundingClientRect(), z = over(e.clientX - r.left, e.clientY - r.top); hot(z || null); V.cv.style.cursor = z ? "pointer" : ""; });
  V.show("pitch", [-62, 4]).then(() => { stage.classList.remove("wait"); if (CALM) V.idle = false; });
} catch (_) { stage.classList.remove("wait"); }
addEventListener("keydown", (e) => { if (e.key === "Escape" && !done.open && cur) home(); });
window.demo = { Z, open, home, best, pick, take, get V() { return V; } };
