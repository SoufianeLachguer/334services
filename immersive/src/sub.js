import { makeScreens } from "./screens.js";
import { initUX } from "./ux.js";
import { initSim } from "./sim.js";
import { initRequest } from "./request.js";
import { initMicro } from "./micro.js";
const $ = (s, r = document) => r.querySelector(s);
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
const TX = {}; document.querySelectorAll("#tx [data-k]").forEach((e) => (TX[e.dataset.k] = e.textContent.trim()));
const T = (k) => TX[k] || k;
const prog = $("#prog"), pi = $("i", prog), pb = $("b", prog);
function upd() { const max = Math.max(1, root.scrollHeight - innerHeight), k = Math.min(1, Math.max(0, scrollY / max)); pi.style.transform = "scaleX(" + k.toFixed(3) + ")"; pb.textContent = Math.round(k * 100) + "%"; }
addEventListener("scroll", upd, { passive: true }); upd();
initUX();
initSim();
initRequest();
initMicro();
const wrap = $(".sp-demo");
if (wrap) {
  const idx = +wrap.dataset.demo, sc = makeScreens(T), a = $(".dm-d", wrap).getContext("2d"), b = $(".dm-m", wrap).getContext("2d");
  const paint = (t) => { sc.draw(idx, t); a.drawImage(sc.dc, 0, 0); b.drawImage(sc.mc, 0, 0); };
  if (RM) { paint(12); } else {
    let vis = false, t = 0, last = performance.now(), run = false;
    const tick = (now) => { if (!vis || document.hidden) { run = false; return; } const dt = Math.min(0.1, (now - last) / 1000); last = now; t += dt; paint(t % 13); setTimeout(() => requestAnimationFrame(tick), 25); };
    const start = () => { if (!run && vis && !document.hidden) { run = true; last = performance.now(); requestAnimationFrame(tick); } };
    new IntersectionObserver((es) => { vis = es[0].isIntersecting; start(); }, { threshold: 0.1 }).observe(wrap);
    document.addEventListener("visibilitychange", start);
  }
}
