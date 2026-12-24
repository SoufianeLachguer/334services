/* The projects as a book: a cover, then one project per spread. Pages turn with the buttons, a click on a page, a swipe or the arrow keys.
   On a phone one page fills the width. Without this file the pages are a plain list. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export function initBook() {
  const b = $(".bk"); if (!b) return; const L = $$(".bk-l", b), N = L.length, prev = $(".bk-prev"), next = $(".bk-next"), pos = $(".bk-pos"), end = $(".bk-end", b), RTL = document.documentElement.dir === "rtl", tall = matchMedia("(max-width:800px)");
  const name = b.getAttribute("aria-label"); let s = 0, sw = null, moved = false; b.classList.add("on");
  const paint = () => {
    const one = tall.matches; b.dataset.s = s === 0 ? "0" : s === N ? "n" : "m"; b.style.setProperty("--s", s / N);
    L.forEach((l, i) => { l.classList.toggle("tn", i < s); l.style.setProperty("--z", (i < s ? i : N - i) * 0.6 + "px"); const f = $(".bk-f", l), k = $(".bk-b", l); f.inert = i !== s; k.inert = one || i !== s - 1; });
    end.inert = s !== N; prev.disabled = s === 0; next.disabled = s === N; const n = L[s] && L[s].dataset.t; pos.textContent = s === 0 || s === N ? "" : s + " / " + (N - 1); b.setAttribute("aria-label", name + (n ? ", " + n : ""));
    embed();
    $$("img[data-src]", b).forEach((m) => { const i = +m.closest(".bk-l").dataset.i; if (Math.abs(i - s) < 3) { m.src = m.dataset.src; m.removeAttribute("data-src"); } });
  };
  /* a page can hold a demonstration to use without leaving the book: it loads when its page is open and the book on screen */
  let seen = false; const embed = () => { if (!seen) return; const x = tall.matches ? s < N && $(".bk-f .bk-x", L[s]) : s > 0 && $(".bk-b .bk-x", L[s - 1]); if (!x || x.classList.contains("on")) return; const u = $(".bk-f .bk-a", L[s]).getAttribute("href"), f = document.createElement("iframe"); f.title = x.dataset.embed; f.src = u + "&e=1"; f.onload = () => f.classList.add("ok"); x.append(f); x.classList.add("on"); };
  new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; embed(); }, { threshold: .2 }).observe(b);
  const go = (d) => { const n = Math.max(0, Math.min(N, s + d)); if (n === s) return; const l = L[d > 0 ? s : n]; l.classList.remove("mv"); void l.offsetWidth; l.classList.add("mv"); s = n; $$("video", b).forEach((v) => v.pause()); $$(".more", b).forEach((p) => more(p, false)); paint(); fit(); };
  L.forEach((l) => l.addEventListener("transitionend", (e) => { if (e.target === l) l.classList.remove("mv"); }));
  prev.addEventListener("click", () => go(-1)); next.addEventListener("click", () => go(1));
  b.addEventListener("click", (e) => { if (moved || e.target.closest("a,.hrt,.vd-w,.bk-more,.bk-x.on")) return; if (s === 0) return go(1); const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, back = RTL ? x > 0.5 : x < 0.5; if (tall.matches) { const edge = RTL ? x > 0.75 : x < 0.25; go(edge ? -1 : 1); } else go(back ? -1 : 1); });
  b.addEventListener("pointerdown", (e) => { if (e.target.closest(".vd-w")) return; sw = [e.clientX, e.clientY]; moved = false; });
  b.addEventListener("pointerup", (e) => { if (!sw) return; const x = e.clientX - sw[0], y = e.clientY - sw[1]; sw = null; if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.4) { moved = true; go((x < 0) !== RTL ? 1 : -1); setTimeout(() => (moved = false), 50); } });
  /* phone: the second view of a page replaces the first one, so the book keeps the height of a screen */
  const fit = () => { b.style.height = ""; if (!tall.matches || s === 0 || s === N) return; const p = $(".bk-f", L[s]), h = p.scrollHeight; if (h > p.clientHeight + 1) b.style.height = h + "px"; };
  const more = (p, on) => { p.classList.toggle("more", on); $(".bk-more", p).setAttribute("aria-expanded", on); };
  $$(".bk-more", b).forEach((m) => m.addEventListener("click", () => { const p = m.closest(".bk-p"); more(p, !p.classList.contains("more")); fit(); }));
  b.addEventListener("dragstart", (e) => e.preventDefault());
  /* the arrow keys turn the pages as soon as the book is on screen, no click needed */
  addEventListener("keydown", (e) => { if (!seen || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || document.querySelector("dialog[open]") || e.target.closest?.(".vd-w,input,textarea,select,[contenteditable],[role=tablist]")) return; const q = b.getBoundingClientRect(); if (Math.min(q.bottom, innerHeight) - Math.max(q.top, 0) < Math.min(q.height, innerHeight) * .5) return; const f = RTL ? "ArrowLeft" : "ArrowRight", p = RTL ? "ArrowRight" : "ArrowLeft"; if (e.key === f) { e.preventDefault(); go(1); } if (e.key === p) { e.preventDefault(); go(-1); } });
  tall.addEventListener("change", () => { paint(); fit(); }); paint(); window.__book = { go, get s() { return s; } };
}
