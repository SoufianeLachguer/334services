/* On-the-spot simulation: company + sector, then a small working product built in the browser. Nothing is sent. */
import { DATA, FAM } from "./simdata.js";
import { SECTOR, WORLD } from "./simworld.js";
import { initCombo } from "./combo.js";
import { initTicks } from "./forms.js";
import { slide, countUp } from "./micro.js";
import { el, RM, responder, fde, software, automation, film } from "./simviews.js";
const $ = (s, r = document) => r.querySelector(s), LG = document.documentElement.lang, D = DATA[LG] || DATA.en, BASE = LG === "en" ? "" : "../";
export const look = (i) => { const k = SECTOR[i < 0 ? 30 : i], w = WORLD[k]; return { w, T: w.t[LG] || w.t.en, img: BASE + "img/sim/" + k + ".webp" }; };
const fields = (f) => { const bad = (n, on) => { $(`[data-e="${n}"]`, f).hidden = !on; f.elements[n].setAttribute("aria-invalid", on); return on; }; f.elements.company.addEventListener("input", () => bad("company", false)); return () => { const a = bad("company", !f.elements.company.value.trim()), b = bad("sector", !f.elements.sector.value.trim()); if (a) f.elements.company.focus(); else if (b) f.elements.sector.focus(); return !a && !b; }; };
export function initSim() {
  const w = $(".sm"); if (!w) return;
  const f = $(".sm-f", w), st = $(".sm-o", w), kind = w.dataset.sim, combo = initCombo($(".cb", f), () => { $('[data-e="sector"]', f).hidden = true; f.elements.sector.setAttribute("aria-invalid", "false"); f.dispatchEvent(new Event("tick")); }), valid = fields(f); initTicks(f);
  const start = (jump) => { const co = f.elements.company.value.trim(); f.hidden = true; st.hidden = false; build(co, combo.index()); const oc = $(".rq [name=company]"); if (oc && !oc.value) oc.value = co; st.focus({ preventScroll: true }); w.closest("section").scrollIntoView({ block: "start", behavior: RM || jump ? "auto" : "smooth" }); };
  f.addEventListener("submit", (e) => { e.preventDefault(); if (valid()) start(); });
  function build(co, i) {
    const s = look(i), d = D.f[i < 0 ? 5 : FAM[i]], u = {}, put = (v) => v.replace(/de \{c\}/g, (m) => (LG === "fr" && /^[aeiouyàâéèêëîïôû]/i.test(co) ? "d\u2019{c}" : m)).replaceAll("{c}", () => co);
    for (const k in D.ui) u[k] = typeof D.ui[k] === "string" ? put(D.ui[k]) : Array.isArray(D.ui[k]) ? D.ui[k].map(put) : D.ui[k];
    const win = el("div", "v-w"), hd = el("div", "v-wh"), b = el("div", "v-b v-" + kind); win.style.setProperty("--b", s.w.c); win.style.setProperty("--b2", s.w.d);
    const again = el("button", "", u.again), ch = el("button", "", u.change); again.onclick = () => build(co, i); ch.onclick = () => { st.hidden = true; f.hidden = false; f.elements.company.focus(); };
    hd.append(el("i"), el("i"), el("i"), el("span", "v-u", u[kind]), again, ch); win.append(hd, b);
    const end = el("p", "sm-end"), go = el("a", "pill solid", u.cta); go.href = "#request"; end.append(el("span", "", u.want + " "), go); st.replaceChildren(win, end);
    const run = () => { ({ responder, fde, software, automation, "saas-3d": film })[kind]({ b, u, d, co, w: s.w, T: s.T, img: s.img }); const fb = $(".v-fb", b), as = $(".v-as", b); if (fb) slide(fb, "button", "[aria-pressed=true]"); if (as) slide(as, "button", "[aria-pressed=true]"); b.querySelectorAll(".v-kp b").forEach((e) => countUp(e, +e.textContent, 900)); };
    if (RM) return run(); const sk = el("div", "v-sk"); for (let k = 0; k < 7; k++) sk.append(el("i")); b.append(sk); const im = new Image(); im.src = s.img; const t0 = Date.now(), end2 = () => setTimeout(() => { if (sk.isConnected) { sk.remove(); run(); } }, Math.max(0, 1100 - (Date.now() - t0))); im.onload = im.onerror = end2; setTimeout(end2, 5000);
  }
  /* the assistant button and the progress step aside while the simulation is behind them */
  const aside = () => { const r = st.getBoundingClientRect(); document.body.classList.toggle("on-sim", !st.hidden && r.top < innerHeight - 90 && r.bottom > innerHeight - 20); };
  addEventListener("scroll", aside, { passive: true }); addEventListener("resize", aside); new ResizeObserver(aside).observe(st);
  /* company and sector already given on the home page */
  try { const q = JSON.parse(sessionStorage.getItem("334sim") || "null"); if (q) { sessionStorage.removeItem("334sim"); f.elements.company.value = q[0]; f.elements.sector.value = q[1]; f.dispatchEvent(new Event("tick")); start(true); } } catch (_) {}
}
/* home page: the picture follows the sector, the button opens the chosen simulation */
export function initTry() {
  const f = $(".try-f"); if (!f) return; const v = $(".try-v"), img = $("img", v), h = $("b", v), n = $(".v-u", v), valid = fields(f); initTicks(f);
  const show = (i) => { const s = look(i); img.src = s.img; h.textContent = s.T[0]; v.style.setProperty("--b", s.w.c); };
  const combo = initCombo($(".cb", f), () => { $('[data-e="sector"]', f).hidden = true; f.elements.sector.setAttribute("aria-invalid", "false"); f.dispatchEvent(new Event("tick")); const i = combo.index(); if (i >= 0) show(i); });
  f.elements.company.addEventListener("input", () => { n.textContent = f.elements.company.value.trim() || n.dataset.d; });
  f.addEventListener("submit", (e) => { e.preventDefault(); if (!valid()) return; try { sessionStorage.setItem("334sim", JSON.stringify([f.elements.company.value.trim(), f.elements.sector.value.trim()])); } catch (_) {} location.href = "service-" + f.elements.kind.value + ".html#simulation"; });
  show(24);
}
