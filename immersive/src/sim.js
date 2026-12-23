/* On-the-spot simulation: company + sector, then a small working product built in the browser. Nothing is sent. */
import { DATA } from "./simdata.js";
import { WORLD } from "./simworld.js";
import SECTORS from "./sectors.json";
import { guess, generate, valid as okIdea } from "./idea.js";
import { initCombo } from "./combo.js";
import { initTicks } from "./forms.js";
import { slide, countUp } from "./micro.js";
import { el, RM, responder, fde, software, automation, film } from "./simviews.js";
const $ = (s, r = document) => r.querySelector(s), LG = document.documentElement.lang, D = DATA[LG] || DATA.en, BASE = LG === "en" ? "" : "../";
export const look = (i) => { const k = (SECTORS[i] || ["", "office"])[1], w = WORLD[k]; return { w, T: w.t[LG] || w.t.en, img: BASE + "img/sim/" + k + ".webp" }; };
const fields = (f) => { const bad = (n, on) => { $(`[data-e="${n}"]`, f).hidden = !on; f.elements[n].setAttribute("aria-invalid", on); return on; }; f.elements.company.addEventListener("input", () => bad("company", false)); return () => { const a = bad("company", !f.elements.company.value.trim()), b = bad("sector", !f.elements.sector.value.trim()); if (a) f.elements.company.focus(); else if (b) f.elements.sector.focus(); return !a && !b; }; };
/* the 3D website comes in its own file, loaded the first time it is needed */
let s3; export const load3D = (src) => (window.Site3D ? Promise.resolve() : (s3 ||= new Promise((ok, no) => { const e = document.createElement("script"); e.src = src; e.onload = ok; e.onerror = no; document.head.append(e); })));
const words3D = () => ({ home: D.ui.x.home, disc: D.ui.x.disc, book: D.ui.book });
export function initSim() {
  const w = $(".sm"); if (!w) return;
  const f = $(".sm-f", w), st = $(".sm-o", w), kind = w.dataset.sim, combo = initCombo($(".cb", f), () => { $('[data-e="sector"]', f).hidden = true; f.elements.sector.setAttribute("aria-invalid", "false"); f.dispatchEvent(new Event("tick")); }); let idea = null; const valid = fields(f); initTicks(f);
  const start = (jump) => { const co = f.elements.company.value.trim(); f.hidden = true; st.hidden = false; build(co, combo.index()); const oc = $(".rq [name=company]"); if (oc && !oc.value) oc.value = co; st.focus({ preventScroll: true }); w.closest("section").scrollIntoView({ block: "start", behavior: RM || jump ? "auto" : "smooth" }); };
  f.addEventListener("submit", (e) => { e.preventDefault(); if (valid()) start(); });
  function build(co, i) {
    const s = look(i), g = idea && idea.gen, wish = idea && idea.text, d = { ...D.f[(SECTORS[i] || [0, 0, 5])[2]] }; if (g) { Object.assign(d, { q: g.q, d: g.d, t: g.t, m: g.m }); s.T = [g.headline, ...g.offers]; } else if (wish) { d.t = [wish, ...d.t.slice(1)]; if (kind === "site") s.T = [wish.length > 64 ? wish.slice(0, 62) + "\u2026" : wish, ...s.T.slice(1)]; } const u = {}, put = (v) => v.replace(/de \{c\}/g, (m) => (LG === "fr" && /^[aeiouyàâéèêëîïôû]/i.test(co) ? "d\u2019{c}" : m)).replaceAll("{c}", () => co);
    for (const k in D.ui) u[k] = typeof D.ui[k] === "string" ? put(D.ui[k]) : Array.isArray(D.ui[k]) ? D.ui[k].map(put) : D.ui[k];
    const win = el("div", "v-w"), hd = el("div", "v-wh"), b = el("div", "v-b v-" + kind); win.style.setProperty("--b", s.w.c); win.style.setProperty("--b2", s.w.d);
    const again = el("button", "", u.again), ch = el("button", "", u.change); again.onclick = () => build(co, i); ch.onclick = () => { idea = null; st.hidden = true; f.hidden = false; f.elements.company.focus(); };
    hd.append(el("i"), el("i"), el("i"), el("span", "v-u", u[kind]), again, ch); win.append(hd); if (wish) { const p = el("p", "v-id"); p.append(el("b", "", u.x.idea), el("span", "", wish), el("small", "", g ? u.x.byai : u.x.near)); win.append(p); } win.append(b);
    const end = el("p", "sm-end"), go = el("a", "pill solid", u.cta); go.href = "#request"; end.append(el("span", "", u.want + " "), go); st.replaceChildren(win, end);
    const run = () => { if (kind === "site") { load3D(w.dataset.s3).then(() => window.Site3D(b, { co, w: s.w, T: s.T, img: s.img, ...words3D() })).catch(() => { const im = el("img", "s3-c"); im.src = s.img; im.alt = ""; b.append(im); }); return; } ({ responder, fde, software, automation, "saas-3d": film })[kind]({ b, u, d, co, w: s.w, T: s.T, img: s.img }); const fb = $(".v-fb", b), as = $(".v-as", b); if (fb) slide(fb, "button", "[aria-pressed=true]"); if (as) slide(as, "button", "[aria-pressed=true]"); b.querySelectorAll(".v-kp b").forEach((e) => countUp(e, +e.textContent, 900)); };
    if (RM) return run(); const sk = el("div", "v-sk"); for (let k = 0; k < 7; k++) sk.append(el("i")); b.append(sk); const im = new Image(); im.src = s.img; const t0 = Date.now(), end2 = () => setTimeout(() => { if (sk.isConnected) { sk.remove(); run(); } }, Math.max(0, 1100 - (Date.now() - t0))); im.onload = im.onerror = end2; setTimeout(end2, 5000);
  }
  /* the assistant button and the progress step aside while the simulation is behind them */
  const aside = () => { const r = st.getBoundingClientRect(); document.body.classList.toggle("on-sim", !st.hidden && r.top < innerHeight - 90 && r.bottom > innerHeight - 20); };
  addEventListener("scroll", aside, { passive: true }); addEventListener("resize", aside); new ResizeObserver(aside).observe(st);
  /* company and sector already given on the home page */
  try { const q = JSON.parse(sessionStorage.getItem("334sim") || "null"); if (q) { sessionStorage.removeItem("334sim"); f.elements.company.value = q[0]; f.elements.sector.value = q[1]; if (q[2]) idea = { text: q[2], gen: okIdea(q[3]) ? q[3] : null }; f.dispatchEvent(new Event("tick")); start(true); } } catch (_) {}
}
/* home page: a 3D website follows the name and the sector while they are typed, the button opens the chosen simulation */
export function initTry() {
  const f = $(".try-f"); if (!f) return; const v = $(".try-v"), box = $(".try-3", v), n = $(".v-u", v), valid = fields(f), text = f.elements.idea, btn = $("[type=submit]", f), kinds = [...f.querySelectorAll("[name=kind]")], ek = $('[data-e="kind"]', f), ei = $('[data-e="idea"]', f); initTicks(f);
  n.dataset.d ||= n.textContent.trim(); const TOUR = [24, 22, 37, 40, 14, 43, 18]; let site = null, i = TOUR[0], own = false, at = 0;
  const data = () => { const s = look(i); return { co: f.elements.company.value.trim() || n.dataset.d, w: s.w, T: s.T, img: s.img, ...words3D() }; };
  const show = () => { n.textContent = f.elements.company.value.trim() || n.dataset.d; if (site) site.update(data()); };
  new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); load3D(v.dataset.s3).then(() => { site = window.Site3D(box, data()); }).catch((e) => console.warn("3D website", e)); }, { rootMargin: "500px 0px" }).observe(v);
  if (!RM) setInterval(() => { if (own || !site || document.hidden) return; const r = v.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; i = TOUR[++at % TOUR.length]; show(); }, 16000);
  const combo = initCombo($(".cb", f), () => { $('[data-e="sector"]', f).hidden = true; f.elements.sector.setAttribute("aria-invalid", "false"); f.dispatchEvent(new Event("tick")); const k = combo.index(); if (k >= 0) { own = true; i = k; show(); } });
  let tm; f.elements.company.addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(show, 350); });
  const other = () => { const k = f.elements.kind.value; $(".try-id", f).hidden = k !== "idea"; ek.hidden = true; ei.hidden = true; if (k === "idea") text.focus(); }; kinds.forEach((r) => r.addEventListener("change", other)); text.addEventListener("input", () => { ei.hidden = true; });
  /* a trade card fills the sector and the simulation that suits it */
  document.querySelectorAll("[data-sector]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); combo.set(+a.dataset.sector); const r = kinds.find((x) => x.value === a.dataset.kind); if (r) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); } $("#try").scrollIntoView({ behavior: RM ? "auto" : "smooth" }); setTimeout(() => f.elements.company.focus({ preventScroll: true }), RM ? 0 : 900); }));
  f.addEventListener("submit", async (e) => {
    e.preventDefault(); if (f.dataset.busy) return; const ok = valid(), k = f.elements.kind.value, t = text.value.trim(); ek.hidden = !!k; ei.hidden = k !== "idea" || t.length > 7; if (!ok || !k) return; if (!ei.hidden) return text.focus();
    const co = f.elements.company.value.trim(), se = f.elements.sector.value.trim(); let kind = k, q = [co, se];
    if (k === "idea") { f.dataset.busy = 1; const old = btn.textContent; if (f.dataset.ai) { btn.textContent = btn.dataset.need; btn.setAttribute("aria-busy", "true"); } const g = await generate(f.dataset.ai, { company: co, sector: se, idea: t, lang: LG }); btn.textContent = old; btn.removeAttribute("aria-busy"); delete f.dataset.busy; kind = g ? g.kind : guess(t); q = [co, se, t, g]; }
    try { sessionStorage.setItem("334sim", JSON.stringify(q)); } catch (_) {} location.href = "service-" + kind + ".html#simulation";
  });
}
