/* Micro-interactions of every page: button squeeze, loading shimmer, sticky booking bar, sliding tabs, count-up, scroll reveal, filling heart.
   The instant form tick and Send to Sent are in forms.js. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const get = (k) => { try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch (_) { return []; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };

/* 1. squeeze: flattens under the finger, springs back when released */
function squeeze() {
  const S = "button,.pill,.fk,summary"; let on = null;
  const up = () => { if (!on) return; const e = on; on = null; e.classList.remove("sq"); e.classList.add("sqo"); setTimeout(() => e.classList.remove("sqo"), 520); };
  document.addEventListener("pointerdown", (e) => { const b = e.target.closest && e.target.closest(S); if (b && !b.disabled) { on = b; b.classList.remove("sqo"); b.classList.add("sq"); } }, true);
  ["pointerup", "pointercancel", "dragend"].forEach((k) => document.addEventListener(k, up, true));
}
/* 2. shimmer: a band of light runs over a picture until it is there */
function shimmer() { $$("img[loading=lazy]").forEach((i) => { if (i.complete && i.naturalWidth) return; i.classList.add("shm"); const d = () => i.classList.remove("shm"); i.addEventListener("load", d); i.addEventListener("error", d); }); }

/* 4. booking bar: stays at the bottom once the first screen has passed, leaves when a form, a simulation or the services are on screen */
function bookBar() {
  const b = $(".bbar"); if (!b) return; const Z = $$("#contact,#request,#svc,#trades,#try,#work,#about"); let q = false;
  const run = () => { q = false; const H = innerHeight, hid = Z.some((e) => { const r = e.getBoundingClientRect(); return r.top < H * 0.85 && r.bottom > H * 0.2; }); const on = scrollY > H * 0.6 && !hid && !document.body.classList.contains("on-sim"); b.classList.toggle("on", on); b.inert = !on; document.body.classList.toggle("bar-on", on); };
  const ask = () => { if (!q) { q = true; requestAnimationFrame(run); } }; addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); run();
}
/* 6. sliding tabs: the coloured pill slides from the old choice to the new one */
export function slide(box, item, active) {
  const p = document.createElement("i"); p.className = "sld-p"; p.setAttribute("aria-hidden", "true"); box.prepend(p); box.classList.add("sld");
  const place = () => { const a = $(active, box); const e = a && (a.closest(item) || a); if (!e || !e.offsetWidth) return; p.style.cssText = `width:${e.offsetWidth}px;height:${e.offsetHeight}px;transform:translate(${e.offsetLeft}px,${e.offsetTop}px)`; const l = e.offsetLeft - 20, r = e.offsetLeft + e.offsetWidth + 20; if (l < box.scrollLeft || r > box.scrollLeft + box.clientWidth) box.scrollTo({ left: l, behavior: RM ? "auto" : "smooth" }); };
  box.addEventListener("change", place); box.addEventListener("click", () => requestAnimationFrame(place)); new ResizeObserver(place).observe(box); if (document.fonts) document.fonts.ready.then(place); place(); return place;
}
/* 7. count-up */
export function countUp(e, to, ms = 1300) { if (RM) { e.textContent = to; return; } const t0 = performance.now(); const f = (t) => { const p = Math.min(1, (t - t0) / ms); e.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); }; f(t0); }
/* 8. scroll reveal, one after the other inside a group */
function reveal() {
  if (!("IntersectionObserver" in window)) return;
  const num = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { num.unobserve(e.target); countUp(e.target, +e.target.dataset.n); } }), { threshold: 0.6 }); $$("[data-n]").forEach((e) => num.observe(e)); if (RM) return;
  const io = new IntersectionObserver((es) => es.filter((e) => e.isIntersecting).forEach((e, i) => { e.target.style.transitionDelay = Math.min(i, 6) * 80 + "ms"; e.target.classList.add("in"); io.unobserve(e.target); setTimeout(() => { e.target.classList.remove("rv", "in"); e.target.style.transitionDelay = ""; }, 1700); }), { threshold: 0.12 });
  $$(".blk h2,.wk-sub,.c-p,.nums li,.tds,.rvs,.pick-t,.faq,.ct .soc li,.ct .soc a,#contact .qz,.ab3-c,.dl li,.steps li,.oc,.rq,.blk>.ab-p").forEach((e) => { if (e.closest(".bk,.xr,dialog")) return; e.classList.add("rv"); io.observe(e); });
}
/* 10. heart: fills from the bottom like a liquid, kept on this device only */
function hearts() { const l = get("334likes"); $$(".hrt").forEach((b) => { const k = b.dataset.like; b.setAttribute("aria-pressed", l.includes(k)); b.addEventListener("click", () => { const i = l.indexOf(k); if (i < 0) l.push(k); else l.splice(i, 1); put("334likes", l); b.setAttribute("aria-pressed", i < 0); b.classList.toggle("lkd", i < 0); }); }); }
export function initMicro() { squeeze(); shimmer(); bookBar(); reveal(); hearts(); }
