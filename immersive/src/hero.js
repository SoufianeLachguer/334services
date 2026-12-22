/* Hero film: a seamless 12 s loop of the 334 machine, with four chapters shown under it.
   Chapter i is on screen from 3i + 5.6 s (the finished card rises) for 3 s, see blender/anim.py. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches, LOOP = 12, STEP = 3, AT = 5.6;
export function initHero() {
  const el = $("#hero.hy"), v = el && $(".hy-v", el); if (!v) return;
  const it = $$(".hl", el), pp = $(".hy-pp", el); let stopped = RM, seen = true;
  const show = () => {
    const t = (v.currentTime - AT + LOOP * 2) % LOOP, n = Math.floor(t / STEP), k = (t % STEP) / STEP;
    it.forEach((b, i) => { b.classList.toggle("on", i === n); b.style.setProperty("--p", i === n ? k.toFixed(3) : 0); });
  };
  const sync = () => {
    const run = !stopped && seen && !document.hidden;
    if (run) { const p = v.play(); if (p) p.catch(() => el.classList.add("off")); } else v.pause();
    el.classList.toggle("off", stopped);
  };
  let raf = 0; const loop = () => { show(); raf = v.paused ? 0 : requestAnimationFrame(loop); };
  v.addEventListener("play", () => { el.classList.remove("off"); if (!raf) loop(); }); v.addEventListener("seeked", show);
  it.forEach((b, i) => b.addEventListener("click", () => { v.currentTime = (i * STEP + AT + (stopped ? 1 : 0.05)) % LOOP; show(); }));
  pp.addEventListener("click", () => { stopped = !v.paused; sync(); });
  if (RM) { v.removeAttribute("autoplay"); v.pause(); }
  new IntersectionObserver((e) => { seen = e[0].isIntersecting; sync(); }).observe(v);
  document.addEventListener("visibilitychange", sync); show();
}
