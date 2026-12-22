/* click feedback (ripple), magnetic pull on desktop. Never delays an action. */
(function () {
  var SEL = ".btn,.ctl button,#cb form button,#cb .sug button,.svc-chips button,.rail-ui button,.rail-modes button,.pv-re,#totop,.thm,button.lnk,.lang summary";
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("pointerdown", function (e) {
    var b = e.target.closest && e.target.closest(SEL);
    if (!b) return;
    if (!b.disabled) { b.classList.add("pressed"); var off = function () { b.classList.remove("pressed"); removeEventListener("pointerup", off); removeEventListener("pointercancel", off) }; addEventListener("pointerup", off); addEventListener("pointercancel", off); setTimeout(off, 700); }
    if (calm) return;
    var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement("span");
    s.className = "fx-rip"; s.style.cssText = "width:" + d + "px;height:" + d + "px;left:" + (e.clientX - r.left - d / 2) + "px;top:" + (e.clientY - r.top - d / 2) + "px";
    b.appendChild(s); setTimeout(function () { s.remove() }, 460);
  }, { passive: true });
  if (!calm && matchMedia("(pointer:fine)").matches) {
    var cur = null;
    document.addEventListener("pointermove", function (e) {
      var b = e.target.closest && e.target.closest(".btn");
      if (cur && cur !== b) { cur.style.setProperty("--mx", "0px"); cur.style.setProperty("--my", "0px"); cur = null }
      if (!b || b.dataset.state) return;
      var r = b.getBoundingClientRect();
      b.style.setProperty("--mx", ((e.clientX - r.left) / r.width - .5) * 10 + "px");
      b.style.setProperty("--my", ((e.clientY - r.top) / r.height - .5) * 8 + "px");
      cur = b;
    }, { passive: true });
    document.addEventListener("pointerleave", function () { if (cur) { cur.style.setProperty("--mx", "0px"); cur.style.setProperty("--my", "0px"); cur = null } });
  }
})();
