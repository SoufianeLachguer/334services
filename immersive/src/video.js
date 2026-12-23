/* Videos with sound. Each one starts by itself the first time it is on screen, then only when someone presses play.
   It stops as soon as it leaves the screen or its page of the book is turned.
   Browsers refuse to start the sound before a first click on the page: the video then starts without sound, with a button,
   and the first click anywhere starts it again with the sound. The subtitles are drawn in the film, one film per language. */
export function initVideos() {
  const all = [...document.querySelectorAll("video.vd")];
  if (!all.length) return;
  const phone = matchMedia("(max-width:800px)").matches, calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  all.forEach((v) => {
    const button = v.parentNode.querySelector(".vd-s");
    let seen = 0, started = calm, waiting = false;
    if (phone) v.poster = v.poster.replace(".webp", "-m.webp");
    const loud = () => {
      waiting = false; button.hidden = true; v.muted = false; v.currentTime = 0;
      v.play().catch(() => {});
    };
    const start = () => {
      started = true;
      v.play().catch((e) => {
        if (e.name !== "NotAllowedError") return;
        v.muted = true; waiting = true;
        v.play().then(() => { button.hidden = !waiting; }, () => { waiting = false; v.muted = false; });
      });
    };
    const check = () => {
      const open = !v.closest("[inert]");
      if ((!open || seen < 0.15) && !v.paused) v.pause();
      else if (open && seen >= 0.6 && !started) start();
    };
    new IntersectionObserver((x) => { seen = x[x.length - 1].intersectionRatio; check(); }, { threshold: [0, 0.15, 0.3, 0.6, 0.9] }).observe(v);
    const page = v.closest(".bk-p");
    if (page) new MutationObserver(check).observe(page, { attributes: true, attributeFilter: ["inert"] });
    button.addEventListener("click", loud);
    v.addEventListener("volumechange", () => { if (waiting && !v.muted) { waiting = false; button.hidden = true; } });
    document.addEventListener("click", (e) => { if (waiting && !v.paused && e.target !== v && e.target !== button) loud(); });
    v.addEventListener("play", () => { started = true; all.forEach((o) => { if (o !== v) o.pause(); }); });
  });
}
