/* Shared tools of the product simulations. Each simulation is a small, complete product played in four steps:
   play(k) shows the state reached before step k, then acts step k. Everything is invented and marked as simulated data. */
export const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const LANG = document.documentElement.lang || "en", RTL = document.documentElement.dir === "rtl", LOC = { en: "en-GB", fr: "fr-FR", es: "es-ES", ar: "ar-u-nu-latn" }[LANG] || "en-GB";
export function h(t, c, ...k) { const e = document.createElement(t); if (c) e.className = c; if (t === "button") e.type = "button"; k.flat().forEach((x) => { if (x != null && x !== false) e.append(x); }); return e; }
export const num = (v, d = 0) => new Intl.NumberFormat(LOC, { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: "always" }).format(v).replace(/\u202f/g, "\u00a0");
export const eur = (v, d = 0) => new Intl.NumberFormat(LOC, { style: "currency", currency: "EUR", minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: "always" }).format(v).replace(/\u202f/g, "\u00a0");
export const pct = (v, d = 1, s = false) => new Intl.NumberFormat(LOC, { style: "percent", minimumFractionDigits: d, maximumFractionDigits: d, signDisplay: s ? "exceptZero" : "auto" }).format(v).replace("-", "\u2212");
export const day = (y, m, d, o = { day: "numeric", month: "long" }) => new Intl.DateTimeFormat(LOC, o).format(new Date(y, m - 1, d)).replace(/^1 (?=\D)/, LANG === "fr" ? "1\u1d49\u02b3 " : "1 ").replace("1\u1d49\u02b3", "1er");
const NS = "http://www.w3.org/2000/svg";
export function s(t, a = {}, ...k) { const e = document.createElementNS(NS, t); for (const n in a) e.setAttribute(n, a[n]); k.flat().forEach((x) => x != null && e.append(x)); return e; }
const P = {
  search: "M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13M15.500 15.500L20 20", doc: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6", check: "M5 12.500l4.500 4.500L19 7.500", x: "M6 6l12 12M18 6L6 18", mail: "M3 6h18v12H3zM3 7l9 6 9-6", chat: "M4 5h16v11H9l-5 4z", web: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  send: "M4 12h14M12 6l6 6-6 6", plus: "M12 5v14M5 12h14", lock: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3", user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4.500 20a7.500 7.500 0 0 1 15 0", clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3.500 2", box: "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8", alert: "M12 4l9 16H3zM12 10v4M12 17v.01", play: "M8 5l11 7-11 7z", full: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", redo: "M5 12a7 7 0 1 0 2.500-5.400M5 4v4h4", map: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14", chart: "M4 20V10M10 20V4M16 20v-7M21 20H3", down: "M6 9l6 6 6-6", pen: "M4 20l1-4L16 5l3 3L8 19zM14 7l3 3", clip: "M8 12l5-5a3 3 0 0 1 4 4l-7 7a5 5 0 0 1-7-7l7-7", truck: "M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4", cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" };
export function ic(n, c = "") { const v = s("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", class: "si " + c }); v.append(s("path", { d: P[n], fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round" })); return v; }
export const ini = (t) => t.split(/\s+/).slice(0, 2).map((v) => [...v][0] || "").join("").toUpperCase();
export const av = (name, c) => { const e = h("span", "s-av", ini(name)); if (c) e.style.background = c; return e; };
export const fill = (t, o) => t.replace(/\{(\w+)\}/g, (_, k) => (o[k] != null ? o[k] : ""));
/* text with **strong** parts */
export function rich(c, t) { const e = h("p", c); e.dir = "auto"; t.split("**").forEach((x, i) => e.append(i % 2 ? h("b", "", x) : x)); return e; }
/* one play = one token: a new step cancels what the last one was doing */
export function stage() {
  let id = 0; const T = {};
  T.start = () => { const me = ++id, live = () => me === id; return { live, wait: (ms) => new Promise((ok) => setTimeout(() => live() && ok(), RM ? 0 : ms)),
    async type(e, t, cps = 45) { if (RM) { e.textContent = t; return; } const n = [...t]; for (let i = 1; i <= n.length; i += 2) { if (!live()) return new Promise(() => {}); e.textContent = n.slice(0, i + 1).join(""); await new Promise((r) => setTimeout(r, 2000 / cps)); } },
    async words(e, cls, t, ms = 26) { const p = rich(cls, t); if (!RM) { let n = 0; const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), L = []; while (w.nextNode()) L.push(w.currentNode); L.forEach((x) => { const f = document.createDocumentFragment(); x.data.split(/(\s+)/).forEach((q) => { if (!q.trim()) return f.append(q); const z = h("span", "s-w", q); z.style.animationDelay = n++ * ms + "ms"; f.append(z); }); x.replaceWith(f); }); e.append(p); await new Promise((r) => setTimeout(() => live() && r(), n * ms + 180)); } else e.append(p); return p; } }; };
  T.stop = () => id++; return T;
}
export const pop = (e) => { if (!RM) { e.classList.remove("s-in"); void e.offsetWidth; e.classList.add("s-in"); } return e; };
export const field = (label, v, c) => h("div", "s-fd" + (c ? " " + c : ""), h("dt", "", label), h("dd", "", v));
/* line of points as an SVG path */
export const line = (p) => p.map((q, i) => (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1)).join("");
