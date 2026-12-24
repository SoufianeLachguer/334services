/* "334 Atelier": a rack of real gowns that turn under the pointer, then open to be looked at closely. Every angle is a museum photograph (The Met, CC0), cut out and put on the same scale by hand; nothing is generated. */
import { LANG, HOME, CALM, h, btn, MARK, dialog, want } from "./ui.js";
const T = {
  en: { back: "Back to 334", title: "The collection", sub: "Pass over a gown and it turns. Open it to look closer.", subT: "Swipe through the gowns. Tap one to turn it yourself.", open: "Look closer", all: "All the gowns", turn: "Drag to turn", near: "Up close", book: "Book a fitting", pick: "When would you like to try it on?", slots: ["Tuesday, 11 am", "Thursday, 3 pm", "Saturday, 4 pm"], ok: "Noted for the demonstration", okp: "In your own shop, your team receives the request with the chosen piece.", fr: "Front", bk: "Back", rot: "Turn the gown", prev: "Previous gown", next: "Next gown",
    note: "Demonstration. These are real gowns made between 1864 and 1903, not for sale. Photographs:", pd: "public domain",
    g: { red: ["The red velvet gown", "France, 1898–1900", "Silk velvet, draped neckline crossed over a pale bodice, short train."], coral: ["The coral gown", "France, 1900–1903", "Pleated silk under beaded embroidery, lace sleeves, silk flowers down the skirt."], noir: ["The crimson and black gown", "United Kingdom, late 1870s", "Two silks in layered flounces, fabric flowers sewn on by hand, long train."], gold: ["The golden gown", "United States, about 1900", "Metallic thread and ribbon lace over silk, satin train that only the back reveals."], green: ["The gown with glass beads", "France, about 1872", "Rows of beaded embroidery and fringe in front, a sweep of plain green silk behind."], ivory: ["The ivory gown", "France, about 1864", "Wide ivory silk skirt, black lace and long tassels, the same drawing front and back."] } },
  fr: { back: "Retour à 334", title: "La collection", sub: "Passez sur une robe : elle se tourne. Ouvrez-la pour la voir de près.", subT: "Faites défiler les robes. Touchez-en une pour la tourner vous-même.", open: "Voir de près", all: "Toutes les robes", turn: "Glissez pour tourner", near: "De près", book: "Réserver un essayage", pick: "Quand souhaitez-vous l’essayer ?", slots: ["Mardi à 11 h", "Jeudi à 15 h", "Samedi à 16 h"], ok: "C’est noté pour la démonstration", okp: "Dans votre boutique, votre équipe reçoit la demande avec la pièce choisie.", fr: "Devant", bk: "Dos", rot: "Tourner la robe", prev: "Robe précédente", next: "Robe suivante",
    note: "Démonstration. Ce sont de vraies robes, cousues entre 1864 et 1903, qui ne sont pas à vendre. Photos :", pd: "domaine public",
    g: { red: ["La robe de velours rouge", "France, 1898–1900", "Velours de soie, encolure drapée croisée sur un corsage clair, courte traîne."], coral: ["La robe corail", "France, 1900–1903", "Soie plissée sous une broderie perlée, manches de dentelle, fleurs de soie le long de la jupe."], noir: ["La robe cramoisie et noire", "Royaume-Uni, fin des années 1870", "Deux soies en volants superposés, fleurs de tissu cousues main, longue traîne."], gold: ["La robe dorée", "États-Unis, vers 1900", "Fil métallique et dentelle de ruban sur soie, traîne de satin que seul le dos révèle."], green: ["La robe aux perles de verre", "France, vers 1872", "Rangs de broderie perlée et de franges devant, un grand pan de soie verte derrière."], ivory: ["La robe ivoire", "France, vers 1864", "Large jupe de soie ivoire, dentelle noire et longs pompons, même dessin devant et derrière."] } },
  es: { back: "Volver a 334", title: "La colección", sub: "Pase sobre un vestido y girará. Ábralo para verlo de cerca.", subT: "Deslice los vestidos. Toque uno para girarlo usted.", open: "Ver de cerca", all: "Todos los vestidos", turn: "Arrastre para girar", near: "De cerca", book: "Reservar una prueba", pick: "¿Cuándo le gustaría probárselo?", slots: ["Martes, 11:00", "Jueves, 15:00", "Sábado, 16:00"], ok: "Anotado para la demostración", okp: "En su tienda, su equipo recibe la solicitud con la pieza elegida.", fr: "Delante", bk: "Espalda", rot: "Girar el vestido", prev: "Vestido anterior", next: "Vestido siguiente",
    note: "Demostración. Son vestidos reales, cosidos entre 1864 y 1903, que no están a la venta. Fotografías:", pd: "dominio público",
    g: { red: ["El vestido de terciopelo rojo", "Francia, 1898–1900", "Terciopelo de seda, escote drapeado sobre un cuerpo claro, cola corta."], coral: ["El vestido coral", "Francia, 1900–1903", "Seda plisada bajo un bordado de cuentas, mangas de encaje, flores de seda por la falda."], noir: ["El vestido carmesí y negro", "Reino Unido, finales de la década de 1870", "Dos sedas en volantes superpuestos, flores de tela cosidas a mano, cola larga."], gold: ["El vestido dorado", "Estados Unidos, hacia 1900", "Hilo metálico y encaje de cinta sobre seda, con una cola de satén que solo revela la espalda."], green: ["El vestido de cuentas de vidrio", "Francia, hacia 1872", "Hileras de bordado con cuentas y flecos delante, un gran paño de seda verde detrás."], ivory: ["El vestido marfil", "Francia, hacia 1864", "Falda amplia de seda marfil, encaje negro y borlas largas, el mismo dibujo delante y detrás."] } },
  ar: { back: "العودة إلى 334", title: "المجموعة", sub: "مرّروا المؤشر فوق فستان فيدور. افتحوه لتروه عن قرب.", subT: "تصفّحوا الفساتين، والمسوا أحدها لتديروه بأنفسكم.", open: "عن قرب", all: "كل الفساتين", turn: "اسحبوا للتدوير", near: "تفاصيل", book: "احجزوا موعد قياس", pick: "متى تودّون تجربته؟", slots: ["الثلاثاء 11:00", "الخميس 15:00", "السبت 16:00"], ok: "سُجّل ذلك في العرض", okp: "في متجركم، يصل الطلب إلى فريقكم مع القطعة المختارة.", fr: "الأمام", bk: "الخلف", rot: "تدوير الفستان", prev: "الفستان السابق", next: "الفستان التالي",
    note: "عرض تجريبي. هذه فساتين حقيقية خيطت بين 1864 و1903 وليست للبيع. الصور:", pd: "ملكية عامة",
    g: { red: ["فستان المخمل الأحمر", "فرنسا، 1898–1900", "مخمل من الحرير، ياقة مثنية فوق صدر فاتح، وذيل قصير."], coral: ["الفستان المرجاني", "فرنسا، 1900–1903", "حرير مطوي تحت تطريز بالخرز، أكمام من الدانتيل، وورود حريرية على التنورة."], noir: ["الفستان القرمزي والأسود", "المملكة المتحدة، أواخر سبعينيات القرن التاسع عشر", "حريران في كشاكش متراكبة، وورود قماشية مخيطة باليد، وذيل طويل."], gold: ["الفستان الذهبي", "الولايات المتحدة، نحو 1900", "خيوط معدنية ودانتيل فوق الحرير، وذيل من الساتان لا يظهر إلا من الخلف."], green: ["فستان الخرز الزجاجي", "فرنسا، نحو 1872", "صفوف من التطريز بالخرز والشراشيب في الأمام، وقطعة واسعة من الحرير الأخضر في الخلف."], ivory: ["الفستان العاجي", "فرنسا، نحو 1864", "تنورة واسعة من الحرير العاجي، دانتيل أسود وشراشيب طويلة، والرسم نفسه من الأمام والخلف."] } },
}[LANG];
/* angles, width of the picture for a height of 1400, place of the neck across it, wall colour, object number at the museum */
const G = { red: [3, 1431, .3543, "#ecdcd8", 106575], gold: [5, 1422, .3641, "#e8e2cf", 106618], noir: [4, 1739, .6962, "#e6d3d6", 107894], green: [4, 1004, .3543, "#d5e0da", 81112], coral: [5, 1246, .6586, "#f3e0d1", 106619], ivory: [4, 1372, .4278, "#d9dde5", 82642] };
const KEYS = Object.keys(G), phone = matchMedia("(max-width:860px)"), touch = matchMedia("(hover:none)"), RTL = LANG === "ar";
const st = h("main", "st"), rack = h("div", "rack"), br = h("span", "br"), back = h("a", "bk", T.back); br.dir = "ltr"; br.innerHTML = `${MARK} Atelier`; back.href = HOME; rack.dir = "ltr";

/* one gown: its angles are stacked, the nearest two are blended while it turns */
class Gown {
  constructor(k, big) {
    this.k = k; [this.n, this.w, this.neck] = G[k]; this.p = this.to = 0; this.e = h("div", "gw"); this.e.style.setProperty("--ar", this.w / 1400); this.e.style.setProperty("--nk", this.neck);
    this.f = Array.from({ length: this.n }, (_, i) => { const m = h("img"); m.src = `${k}${i}-s.webp`; m.alt = i ? "" : T.g[k][0]; m.draggable = false; m.decoding = "async"; if (big) { const b = new Image(); b.onload = () => (m.src = b.src); b.src = `${k}${i}.webp`; } this.e.append(m); return m; }); this.draw();
  }
  draw() {
    const a = Math.floor(this.p), x = this.p - a;
    this.f.forEach((m, i) => { m.style.opacity = i === a ? Math.min(1, 2 * (1 - x)) : i === a + 1 ? Math.min(1, 2 * x) : 0; });
    this.e.style.setProperty("--sq", 1 - .07 * Math.sin(Math.PI * x)); if (this.on) this.on(this.p);
  }
  go(to, ms = 190) {
    this.to = Math.max(0, Math.min(this.n - 1, to)); if (CALM) { this.p = this.to; return this.draw(); } if (this.run) return; let t0 = performance.now(); this.run = true;
    const s = (t) => { const d = Math.min(60, t - t0) / ms; t0 = t; const r = this.to - this.p; this.p = Math.abs(r) <= d ? this.to : this.p + Math.sign(r) * d; this.draw(); if (this.p !== this.to) requestAnimationFrame(s); else this.run = false; }; requestAnimationFrame(s);
  }
}

/* ---- the rack ---- */
const wall = (k) => st.style.setProperty("--w", G[k][3]);
const cells = KEYS.map((k) => {
  const g = new Gown(k), b = btn("cell", "", () => open(k)); b.setAttribute("aria-label", `${T.g[k][0]}. ${T.open}`); b.append(g.e, h("span", "nm", h("b", "", T.g[k][0]), h("i", "", T.open))); b.lastChild.dir = RTL ? "rtl" : "ltr";
  const on = () => { if (touch.matches) return; rack.classList.add("hv"); b.classList.add("on"); wall(k); g.go(g.n - 1); }, off = () => { if (touch.matches) return; rack.classList.remove("hv"); b.classList.remove("on"); g.go(0); };
  b.addEventListener("pointerenter", on); b.addEventListener("pointerleave", off); b.addEventListener("focus", () => b.matches(":focus-visible") && on()); b.addEventListener("blur", off); rack.append(b); return { k, g, b };
});
/* phone: the gown in the middle of the screen turns once by itself */
let mid = null, tm = 0;
const centre = () => { if (!touch.matches && !phone.matches) return; const c = cells.reduce((a, x) => { const r = x.b.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - innerWidth / 2); return d < a[0] ? [d, x] : a; }, [1e9])[1]; if (c === mid) return; if (mid) { mid.g.go(0); mid.b.classList.remove("on"); } mid = c; wall(c.k); c.b.classList.add("on"); clearTimeout(tm); if (!CALM) tm = setTimeout(() => { c.g.go(c.g.n - 1, 260); tm = setTimeout(() => c.g.go(0, 260), 2600); }, 700); };
rack.addEventListener("scroll", () => requestAnimationFrame(centre), { passive: true });

/* ---- one gown, large ---- */
const big = h("div", "big"), pn = h("aside", "pn"), rng = h("input", "rng"); rng.type = "range"; rng.min = 0; rng.step = .01; rng.setAttribute("aria-label", T.rot); rng.dir = "ltr"; let cur = null, G1 = null;
const link = (t, u) => { const a = h("a", "", t); a.href = u; a.target = "_blank"; a.rel = "noopener"; return a; };
const note = (k) => h("p", "sm", T.note + " ", link("The Metropolitan Museum of Art", "https://www.metmuseum.org/art/collection/search/" + G[k][4]), RTL ? "، " : ", ", link("CC0", "https://creativecommons.org/publicdomain/zero/1.0/"), ` (${T.pd}).`);
const ask = () => { const d = dialog(h("h2", "", T.pick), ...T.slots.map((s) => btn("slot", s, () => { d.close(); const e = dialog(h("h2", "", T.ok), h("p", "slot-on", `${T.g[cur][0]}, ${s}`), h("p", "", T.okp)); e.addEventListener("close", () => e.remove()); e.showModal(); }))); d.addEventListener("close", () => d.remove()); d.showModal(); };
const home = (f) => { cur = null; st.classList.remove("one"); wall((mid || cells[0]).k); big.replaceChildren(); intro(); if (f !== false) { const c = cells.find((x) => x.k === f); (c ? c.b : cells[0].b).focus({ preventScroll: true }); } };
function open(k) {
  cur = k; const [n, d, x] = T.g[k]; st.classList.add("one"); wall(k); G1 = new Gown(k, true); big.replaceChildren(G1.e, h("p", "hint", T.turn)); rng.max = G1.n - 1; rng.value = 0; G1.on = (p) => { if (document.activeElement !== rng || G1.run) rng.value = p; };
  const step = (s) => open(KEYS[(KEYS.indexOf(k) + s + KEYS.length) % KEYS.length]), pv = btn("ar", RTL ? "›" : "‹", () => step(-1)), nx = btn("ar", RTL ? "‹" : "›", () => step(1)); pv.setAttribute("aria-label", T.prev); nx.setAttribute("aria-label", T.next);
  const mac = h("div", "mac", ...[0, 1].map((i) => { const m = h("img"); m.src = `${k}-d${i}.webp`; m.alt = `${n}, ${T.near}`; m.width = m.height = 520; return m; })), t = h("h1", "", n); t.tabIndex = -1;
  pn.replaceChildren(h("div", "nav", btn("all", T.all, () => home(k)), h("div", "", pv, nx)), t, h("p", "dt", d), h("p", "sub", x), h("div", "rt", h("span", "", T.fr), rng, h("span", "", T.bk)), mac, btn("go", T.book, ask), want(), note(k));
  pn.scrollTop = 0; scrollTo(0, 0); t.focus({ preventScroll: true }); if (!CALM) setTimeout(() => { if (cur === k && G1.p === 0 && !drag) G1.go(G1.n - 1, 420); }, 650);
}
rng.addEventListener("input", () => { G1.p = G1.to = +rng.value; G1.draw(); }); rng.addEventListener("change", () => G1.go(Math.round(G1.p)));
let drag = null;
big.addEventListener("pointerdown", (e) => { if (!G1) return; drag = [e.clientX, G1.p]; G1.to = G1.p; big.setPointerCapture(e.pointerId); st.classList.add("td"); });
big.addEventListener("pointermove", (e) => { if (!drag) return; const p = drag[1] + (e.clientX - drag[0]) / Math.max(320, big.clientWidth) * (G1.n - 1) * 1.7; G1.p = G1.to = Math.max(0, Math.min(G1.n - 1, p)); G1.draw(); });
["pointerup", "pointercancel"].forEach((t) => big.addEventListener(t, () => { if (drag) { drag = null; G1.go(Math.round(G1.p)); } }));
addEventListener("keydown", (e) => { if (e.key === "Escape" && cur && !document.querySelector("dialog[open]")) home(cur); });

const intro = () => pn.replaceChildren(h("h1", "", T.title), h("p", "sub", touch.matches || phone.matches ? T.subT : T.sub), want(), note("red"));
st.append(h("header", "top", br, back), rack, big, pn); document.body.append(st); document.title = "334 Atelier"; wall("red"); intro(); centre(); window.demo = { open, home, cells, get one() { return G1; } };
