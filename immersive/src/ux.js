/* Interactions shared by the home and the inner pages: sliding nav pill, magnetic buttons,
   language menu that opens from its button, exploded view, particle portrait. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(hover:hover) and (pointer:fine)").matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

/* the pill leaves with its front edge first, the back edge catches up (CSS transitions on left/right) */
function navPill() {
  const nav = $(".nv"); if (!nav) return;
  const links = $$("a", nav), pill = document.createElement("i"); pill.className = "nv-p"; pill.setAttribute("aria-hidden", "true"); nav.prepend(pill); nav.classList.add("js");
  let hover = null, shown = null, x0 = 0;
  const place = () => {
    const a = hover || links.find((l) => l.classList.contains("on")) || links.find((l) => l.hasAttribute("aria-current")) || null;
    links.forEach((l) => l.classList.toggle("pl", l === a));
    if (!a) { pill.classList.remove("vis"); shown = null; return; }
    if (!a.offsetWidth) return;
    const l = a.offsetLeft, r = nav.clientWidth - l - a.offsetWidth;
    if (!shown) pill.style.transition = "none";
    pill.dataset.dir = l >= x0 ? "r" : "l"; x0 = l;
    pill.style.left = l + "px"; pill.style.right = r + "px";
    if (!shown) { void pill.offsetWidth; pill.style.transition = ""; }
    pill.classList.add("vis"); shown = a;
  };
  if (FINE) links.forEach((l) => l.addEventListener("pointerenter", () => { hover = l; place(); }));
  nav.addEventListener("pointerleave", () => { hover = null; place(); });
  new MutationObserver((ms) => { if (ms.some((m) => /\bon\b/.test(m.oldValue || "") !== m.target.classList.contains("on"))) place(); }).observe(nav, { subtree: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });
  addEventListener("resize", () => { shown = null; place(); });
  document.fonts && document.fonts.ready.then(() => { shown = null; place(); });
  place();
}

/* main buttons are attracted by the cursor when it comes near */
function magnets() {
  if (RM || !FINE) return;
  const els = $$(".pill.solid, .nav2 button"); let mx = 0, my = 0, q = false;
  const run = () => {
    q = false;
    const boxes = els.map((e) => e.getBoundingClientRect());
    els.forEach((el, i) => {
      const b = boxes[i]; if (!b.width || b.bottom < 0 || b.top > innerHeight) return;
      const ox = el._mx || 0, oy = el._my || 0, cx = b.left + b.width / 2 - ox, cy = b.top + b.height / 2 - oy;
      const dx = mx - cx, dy = my - cy, near = Math.abs(dx) < b.width / 2 + 46 && Math.abs(dy) < b.height / 2 + 46;
      const tx = near ? clamp(dx * 0.18, -8, 8) : 0, ty = near ? clamp(dy * 0.3, -8, 8) : 0;
      if (tx !== ox || ty !== oy) { el._mx = tx; el._my = ty; el.style.translate = tx.toFixed(1) + "px " + ty.toFixed(1) + "px"; }
    });
  };
  addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; if (!q) { q = true; requestAnimationFrame(run); } }, { passive: true });
}

/* menu of the narrow screens */
function mobileMenu() {
  const m = $(".mn"); if (!m) return; const s = $("summary", m);
  document.addEventListener("click", (e) => { if (m.open && (!m.contains(e.target) || e.target.closest(".mn a"))) m.open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && m.open) { m.open = false; s.focus(); } });
}

/* booking links on a service page tell Cal.com which service the meeting is about (its "notes" field) */
function bookingNotes() {
  const l = $(".cal-l"), n = $(".sp-h .sv-n"); if (!l || !n) return; const t = l.textContent.replace("{s}", n.textContent.trim());
  const set = (e) => { const a = e.target.closest && e.target.closest('a[href^="https://cal.com/"]'); if (a && !a.search) a.href += "?notes=" + encodeURIComponent(t); };
  ["pointerdown", "focusin", "click"].forEach((k) => document.addEventListener(k, set, true)); $$('a[href^="https://cal.com/"]').forEach((a) => set({ target: a }));
}

/* language menu: grows out of its button and folds back into it */
function langMenu() {
  const m = $(".lang"); if (!m) return; const s = $("summary", m); let tm = 0;
  const close = () => { if (!m.open || m.classList.contains("out")) return; if (RM) { m.open = false; return; } m.classList.add("out"); tm = setTimeout(() => { m.open = false; m.classList.remove("out"); }, 200); };
  s.addEventListener("click", (e) => { if (m.classList.contains("out")) { e.preventDefault(); clearTimeout(tm); m.classList.remove("out"); } else if (m.open) { e.preventDefault(); close(); } });
  document.addEventListener("click", (e) => { if (!m.contains(e.target)) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && m.open) { close(); s.focus(); } });
  $$("a", m).forEach((a) => a.addEventListener("click", () => { try { localStorage.setItem("334lang", a.getAttribute("hreflang")); } catch (_) {} }));
}

/* exploded view: the page scroll takes the assistant apart, then puts it back together (no scroll lock) */
function exploded() {
  const el = $(".xr"); if (!el || RM) return; let q = false;
  const run = () => { q = false; const b = el.getBoundingClientRect(), p = (innerHeight - b.top) / (innerHeight + b.height); if (p < -0.1 || p > 1.1) return; el.style.setProperty("--e", (0.1 + 0.9 * sstep(0.2, 0.44, p) * (1 - sstep(0.74, 0.96, p))).toFixed(3)); };
  const ask = () => { if (!q) { q = true; requestAnimationFrame(run); } };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); run();
}

/* portrait drawn in dots that gather into the face, then the real photo takes over; hover or tap brings the dots back */
function portrait() {
  const fig = $("[data-pp]"), img = fig && $("img", fig); if (!fig || RM) return;
  const COL = ["#1f3649", "#2c4a63", "#5c7080", "#8d999f", "#bfc4c6", "#e9e4e0", "#fc563c"];
  const cv = document.createElement("canvas"); cv.setAttribute("aria-hidden", "true"); const c = cv.getContext("2d"); if (!c) return;
  let W, H, d, pts = [], t0 = 0, on = false, raf = 0, mx = 0, my = 0, sx = 0, sy = 0, mode = "in", inside = false;
  function build() {
    W = fig.clientWidth; H = fig.clientHeight; d = Math.min(devicePixelRatio || 1, 2); cv.width = W * d; cv.height = H * d;
    const gx = W < 360 ? 88 : 116, gy = Math.round(gx * H / W), o = document.createElement("canvas"); o.width = gx; o.height = gy; const x = o.getContext("2d", { willReadFrequently: true });
    const iw = img.naturalWidth, ih = img.naturalHeight, s = Math.max(gx / iw, gy / ih), dw = iw * s, dh = ih * s;
    x.drawImage(img, (gx - dw) * 0.5, (gy - dh) * 0.18, dw, dh);
    const px = x.getImageData(0, 0, gx, gy).data, cell = W / gx; pts = [];
    for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) {
      const k = (j * gx + i) * 4, l = (px[k] * 0.3 + px[k + 1] * 0.59 + px[k + 2] * 0.11) / 255, a = Math.random() * 6.283, r = W * (0.35 + Math.random() * 0.8);
      pts.push({ x: (i + 0.5) * cell, y: (j + 0.5) * cell, z: l - 0.5, s: cell * (0.34 + 0.6 * l), c: Math.random() < 0.035 ? 6 : Math.min(5, Math.floor(l * 6)), ox: Math.cos(a) * r, oy: Math.sin(a) * r, w: Math.random() * 0.45, f: Math.random() * 6.283 });
    }
    pts.sort((a, b) => a.c - b.c);
  }
  function draw(now) {
    raf = 0; if (!on || document.hidden) return;
    const t = (now - t0) / 1000; sx += (mx - sx) * 0.08; sy += (my - sy) * 0.08;
    c.setTransform(d, 0, 0, d, 0, 0); c.fillStyle = "#172a39"; c.fillRect(0, 0, W, H); let col = -1;
    for (const p of pts) {
      const k = mode === "in" ? 1 - Math.pow(1 - clamp((t - p.w) / 1.5), 4) : 1, u = 1 - k;
      let x = p.x + p.ox * u + sx * p.z * 34 + Math.sin(now / 900 + p.f) * 0.7, y = p.y + p.oy * u + sy * p.z * 26 + Math.cos(now / 1000 + p.f) * 0.7;
      if (inside) { const dx = x - (sx + 0.5) * W, dy = y - (sy + 0.5) * H, q = dx * dx + dy * dy; if (q < 4900) { const f = (1 - Math.sqrt(q) / 70) * 16, n = Math.sqrt(q) || 1; x += dx / n * f; y += dy / n * f; } }
      if (p.c !== col) { col = p.c; c.fillStyle = COL[col]; }
      const s = p.s * (0.5 + 0.5 * k); c.fillRect(x - s / 2, y - s / 2, s, s);
    }
    if (mode === "in" && t > 2.7) { mode = "live"; if (!inside) { fig.classList.remove("dots"); setTimeout(() => { if (!inside) on = false; }, 700); } }
    raf = requestAnimationFrame(draw);
  }
  const go = () => { on = true; fig.classList.add("dots"); if (!raf) raf = requestAnimationFrame(draw); };
  const rest = () => { inside = false; mx = my = 0; if (mode === "live") { fig.classList.remove("dots"); setTimeout(() => { if (!inside && mode === "live") on = false; }, 700); } };
  const init = () => {
    if (!img.naturalWidth) return; try { build(); } catch (_) { return; }
    fig.append(cv); t0 = performance.now(); go();
    fig.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const b = fig.getBoundingClientRect(); mx = (e.clientX - b.left) / b.width - 0.5; my = (e.clientY - b.top) / b.height - 0.5; if (!inside) { inside = true; go(); } });
    fig.addEventListener("pointerleave", rest);
    fig.addEventListener("click", () => { if (mode === "live" && !inside) { mode = "in"; t0 = performance.now(); go(); } });
    document.addEventListener("visibilitychange", () => { if (on && !raf && !document.hidden) raf = requestAnimationFrame(draw); });
    addEventListener("resize", () => { if (Math.abs(fig.clientWidth - W) > 2) build(); });
  };
  if (img.complete) init(); else img.addEventListener("load", init, { once: true });
}

/* before / after: the range input gives mouse, touch and keyboard control */
function beforeAfter() {
  const b = $(".ba"); if (!b) return; const i = $("input", b); let touched = false;
  const set = () => b.style.setProperty("--x", i.value + "%");
  /* the two windows are drawn at a fixed size, then scaled to the frame */
  const fit = () => b.style.setProperty("--k", b.clientWidth / (b.clientWidth < 700 ? 600 : 1200)); fit(); new ResizeObserver(fit).observe(b);
  i.addEventListener("input", () => { touched = true; set(); }); set();
  if (RM) return;
  /* one short sweep on first view shows that it can be dragged */
  new IntersectionObserver((es, io) => { if (!es[0].isIntersecting) return; io.disconnect(); const t0 = performance.now(); (function f(n) { const t = (n - t0) / 1900; if (touched) return; i.value = t >= 1 ? 50 : 50 + Math.sin(t * Math.PI * 2) * 32 * (1 - t * 0.4); set(); if (t < 1) requestAnimationFrame(f); })(t0); }, { threshold: 0.55 }).observe(b);
}

/* image accordion: one picture opens, the others squeeze */
function accordion() { [".ac", ".td"].forEach(fold); }
function fold(sel) {
  const it = $$(sel); if (!it.length) return;
  const open = (k) => it.forEach((e, i) => { e.classList.toggle("on", i === k); $("button", e).setAttribute("aria-expanded", i === k); });
  it.forEach((e, i) => { (sel === ".td" ? e : $("button", e)).addEventListener("click", () => { const on = e.classList.contains("on"); open(i); if (!on && sel === ".td" && matchMedia("(max-width:800px)").matches) setTimeout(() => { const y = e.getBoundingClientRect().top; if (y < 76 || y > innerHeight * 0.4) scrollTo({ top: scrollY + y - 84, behavior: RM ? "auto" : "smooth" }); }, RM ? 0 : 560); }); if (FINE) e.addEventListener("pointerenter", () => open(i)); });
}

/* cards lean with the speed of the cursor, then settle */
function tilt() {
  if (RM || !FINE) return;
  $$("[data-tilt]").forEach((el) => {
    let vx = 0, vy = 0, rx = 0, ry = 0, raf = 0, lx = 0, ly = 0, lt = 0;
    const run = () => { vx *= 0.9; vy *= 0.9; rx += (clamp(-vy * 9, -10, 10) - rx) * 0.14; ry += (clamp(vx * 9, -12, 12) - ry) * 0.14; el.style.transform = "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)"; if (Math.abs(rx) + Math.abs(ry) + Math.abs(vx) + Math.abs(vy) > 0.02) raf = requestAnimationFrame(run); else { raf = 0; el.style.transform = ""; } };
    el.addEventListener("pointerenter", (e) => { lx = e.clientX; ly = e.clientY; lt = e.timeStamp; });
    el.addEventListener("pointermove", (e) => { const d = Math.max(8, e.timeStamp - lt); vx = vx * 0.5 + (e.clientX - lx) / d * 0.5; vy = vy * 0.5 + (e.clientY - ly) / d * 0.5; lx = e.clientX; ly = e.clientY; lt = e.timeStamp; if (!raf) raf = requestAnimationFrame(run); });
  });
}

export function initUX() { navPill(); magnets(); langMenu(); mobileMenu(); bookingNotes(); exploded(); portrait(); beforeAfter(); accordion(); tilt(); }
