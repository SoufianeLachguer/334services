/* Micro-interactions of every page: button squeeze, loading shimmer, basket fly, sticky booking bar, sliding tabs, count-up, scroll reveal, filling heart.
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

/* 3. basket of services: the chosen service flies into the basket of the header */
const KEY = "334basket";
export const basketNames = () => { const h = $(".bkt"); if (!h) return []; const l = get(KEY).map((k) => { const e = $(`[data-k="${k}"] b`, h); return e ? e.textContent : ""; }).filter(Boolean); return l.length ? [[$(".bkt-t", h).textContent, l.join(", ")]] : []; };
function basket() {
  const h = $(".bkt"); if (!h) return; const n = $(".bkt-n", h), sm = $("summary", h), add = $(".bk-add");
  const draw = () => { const l = get(KEY); n.textContent = l.length; n.hidden = !l.length; $$("[data-k]", h).forEach((e) => { e.hidden = !l.includes(e.dataset.k); }); $(".bkt-0", h).hidden = !!l.length; $(".bkt-go", h).hidden = !l.length; if (add) { const i = l.includes(add.dataset.add); add.setAttribute("aria-pressed", i); add.classList.toggle("in", i); } };
  $$("[data-k] button", h).forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); put(KEY, get(KEY).filter((k) => k !== b.parentNode.dataset.k)); draw(); sm.focus(); }));
  if (add) add.addEventListener("click", () => {
    const k = add.dataset.add, l = get(KEY); if (l.includes(k)) { h.open = true; return; } l.push(k);
    const land = () => { put(KEY, l); draw(); h.classList.remove("bump"); void h.offsetWidth; h.classList.add("bump"); }; if (RM || !add.animate) return land();
    const a = add.getBoundingClientRect(), b = sm.getBoundingClientRect(), f = document.createElement("div"); f.className = "fly"; f.innerHTML = $("svg", add).outerHTML; const t = document.createElement("span"); t.textContent = $(".sp-h .sv-n").textContent; f.append(t); document.body.append(f);
    const w = f.offsetWidth, x0 = a.left + a.width / 2 - w / 2, y0 = a.top, x1 = b.left + b.width / 2 - w / 2, y1 = b.top + b.height / 2 - f.offsetHeight / 2, K = [];
    for (let i = 0; i <= 20; i++) { const p = i / 20, q = 1 - p, cy = Math.min(y0, y1) - 40; K.push({ transform: `translate(${q * q * x0 + 2 * q * p * ((x0 + x1) / 2) + p * p * x1}px,${q * q * y0 + 2 * q * p * cy + p * p * y1}px) rotate(${p * 14}deg) scale(${1 - 0.82 * p * p})`, opacity: p > 0.94 ? 0.3 : 1 }); }
    f.animate(K, { duration: 850, easing: "cubic-bezier(.45,.05,.55,.95)" }).onfinish = () => { f.remove(); land(); };
  });
  document.addEventListener("click", (e) => { if (h.open && (!h.contains(e.target) || e.target.closest(".bkt-go"))) if (!e.target.closest(".bk-add")) h.open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && h.open) { h.open = false; sm.focus(); } }); draw();
}
/* 4. booking bar: stays at the bottom once the first screen has passed, leaves when a form, a simulation or the services are on screen */
function bookBar() {
  const b = $(".bbar"); if (!b) return; const Z = $$("#contact,#request,#svc,#try,#about"); let q = false;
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
  $$(".blk h2,.wk-sub,.c-p,.nums li,.try-f,.try-r,.faq,.ct .soc li,.ct .soc a,#contact .qz,.ab3-c,.dl li,.steps li,.oc,.dm,.sm-f,.rq,.blk>.ab-p").forEach((e) => { if (e.closest(".cyl,.xr,dialog")) return; e.classList.add("rv"); io.observe(e); });
}
/* 10. heart: fills from the bottom like a liquid, kept on this device only */
function hearts() { const l = get("334likes"); $$(".hrt").forEach((b) => { const k = b.dataset.like; b.setAttribute("aria-pressed", l.includes(k)); b.addEventListener("click", () => { const i = l.indexOf(k); if (i < 0) l.push(k); else l.splice(i, 1); put("334likes", l); b.setAttribute("aria-pressed", i < 0); b.classList.toggle("lkd", i < 0); }); }); }
export function initMicro() { squeeze(); shimmer(); basket(); bookBar(); const t = $(".try-f .qz-o"); if (t) slide(t, "label", "input:checked"); reveal(); hearts(); }
