/* Sector field: opens when the mouse is over it, scrolls with the wheel, filters while typing. Any other sector is accepted. */
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
export function initCombo(box, onPick = () => {}) {
  const sec = box.querySelector("[role=combobox]"), lb = box.querySelector("[role=listbox]"), none = box.querySelector(".qz-n"), op = [...lb.querySelectorAll("[role=option]")];
  let act = -1, tm = 0;
  const vis = () => op.filter((o) => !o.hidden);
  const mark = (i) => { const l = vis(); act = l.length ? (i + l.length) % l.length : -1; op.forEach((o) => o.classList.remove("a")); if (act >= 0) { l[act].classList.add("a"); lb.scrollTop = l[act].offsetTop - lb.clientHeight / 2; sec.setAttribute("aria-activedescendant", l[act].id); } else sec.removeAttribute("aria-activedescendant"); };
  const open = (o) => { clearTimeout(tm); lb.hidden = !o || !vis().length; none.hidden = !o || !!vis().length; sec.setAttribute("aria-expanded", !lb.hidden); if (!o) { act = -1; sec.removeAttribute("aria-activedescendant"); op.forEach((x) => x.classList.remove("a")); } };
  const filter = (q) => { const n = norm(q); op.forEach((o) => { o.hidden = !!n && !(" " + norm(o.textContent).replace(/[\u2019'-]/g, " ")).includes(" " + n); }); };
  const all = () => { if (lb.hidden) { filter(""); open(true); } };
  const pick = (o) => { sec.value = o.textContent; op.forEach((x) => x.setAttribute("aria-selected", x === o)); open(false); onPick(); };
  sec.addEventListener("focus", all); sec.addEventListener("click", all);
  sec.addEventListener("input", () => { filter(sec.value); open(true); act = -1; op.forEach((x) => { x.classList.remove("a"); x.setAttribute("aria-selected", "false"); }); onPick(); });
  sec.addEventListener("blur", () => open(false));
  box.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") all(); });
  box.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { clearTimeout(tm); if (document.activeElement !== sec) tm = setTimeout(() => open(false), 260); } });
  box.addEventListener("pointermove", () => clearTimeout(tm));
  sec.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (lb.hidden) open(true); mark(act < 0 && e.key === "ArrowUp" ? -1 : act + (e.key === "ArrowDown" ? 1 : -1)); }
    else if (e.key === "Enter" && !lb.hidden && act >= 0) { e.preventDefault(); pick(vis()[act]); }
    else if (e.key === "Escape") open(false);
  });
  lb.addEventListener("wheel", (e) => e.stopPropagation(), { passive: true });
  lb.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse" && e.target !== lb) e.preventDefault(); });
  lb.addEventListener("click", (e) => { const o = e.target.closest("[role=option]"); if (o) pick(o); });
  /* index of the listed sector that matches the typed text, -1 for a free answer */
  return { index: () => op.findIndex((o) => norm(o.textContent) === norm(sec.value)) };
}
