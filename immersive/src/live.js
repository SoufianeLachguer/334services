/* Loads the product simulations when they come near the screen. A page holds one or two ([data-simx]); the home page holds a switcher. */
import { initVideos } from "./video.js";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lib; const load = (src) => (window.Sims ? Promise.resolve() : (lib ||= new Promise((ok, no) => { const e = document.createElement("script"); e.src = src; e.onload = ok; e.onerror = no; document.head.append(e); })));
export function initLive() {
  initVideos(); stepAside();
  const near = (e, f) => { if (!("IntersectionObserver" in window)) return f(); const io = new IntersectionObserver((x) => { if (x[0].isIntersecting) { io.disconnect(); f(); } }, { rootMargin: "500px 0px" }); io.observe(e); };
  $$("[data-simx]").forEach((b) => near(b, () => load(b.dataset.js).then(() => window.Sims.mount(b, b.dataset.simx))));
  const w = $(".pick"); if (!w) return; const box = $(".pick-v", w), tabs = $$("[data-kind]", w), more = $(".pick-m", w); let on = null, cur = "";
  const show = (k) => { if (k === "site") k = "soda"; if (k === cur) return; cur = k; $$(".sty", w).forEach((s) => { const y = s.dataset.for === k, m = $("img[data-src]", s); s.hidden = !y; if (y && m) { m.src = m.dataset.src; m.removeAttribute("data-src"); } }); tabs.forEach((t) => { const s = t.dataset.kind === k; t.setAttribute("aria-pressed", s); if (s) { more.href = t.dataset.href; const l = t.parentNode; if (l.scrollWidth > l.clientWidth + 4) l.scrollTo({ left: t.offsetLeft - 20, behavior: "smooth" }); } }); load(box.dataset.js).then(() => { if (cur !== k) return; if (on) on.stop(); on = window.Sims.mount(box, k); }); };
  tabs.forEach((t) => t.addEventListener("click", () => show(t.dataset.kind))); near(w, () => cur || show(tabs[0].dataset.kind));
  document.addEventListener("click", (e) => { const a = e.target.closest("a[data-sim]"); if (a) show(a.dataset.sim); });
}

/* the chat button and the booking bar step aside while a simulation is behind them */
export function stepAside() {
  const B = [...document.querySelectorAll(".simx,.pick-v")]; if (!B.length) return; let q = 0;
  const run = () => { q = 0; const H = innerHeight; document.body.classList.toggle("on-sim", B.some((e) => { const r = e.getBoundingClientRect(); return r.top < H - 90 && r.bottom > H - 20; })); };
  const ask = () => { if (!q) q = requestAnimationFrame(run); }; addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); run();
}
