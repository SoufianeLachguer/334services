/* Contact questionnaire: company and sector, five questions, then the best matching service and a ready-made e-mail. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
export function initContact() {
  const f = $(".qz"); if (!f) return;
  const steps = $$(".qz-s", f), bar = $(".qz-b", f), back = $(".qz-p", f), next = $(".qz-x", f), co = f.elements.company, sec = f.elements.sector, em = f.elements.email; let cur = 0;
  const err = (n, on) => { const e = $(`[data-e="${n}"]`, f); e.hidden = !on; const i = f.elements[n]; if (i && i.setAttribute) i.setAttribute("aria-invalid", on); return on; };
  /* sector: type to filter, arrows and Enter to choose, any other sector is accepted */
  const lb = $("[role=listbox]", f), op = $$("[role=option]", f), none = $(".qz-n", f); let act = -1;
  const vis = () => op.filter((o) => !o.hidden);
  const mark = (i) => { const l = vis(); act = l.length ? (i + l.length) % l.length : -1; op.forEach((o) => o.classList.remove("a")); if (act >= 0) { l[act].classList.add("a"); lb.scrollTop = l[act].offsetTop - lb.clientHeight / 2; sec.setAttribute("aria-activedescendant", l[act].id); } else sec.removeAttribute("aria-activedescendant"); };
  const open = (o) => { lb.hidden = !o || !vis().length; none.hidden = !o || !!vis().length; sec.setAttribute("aria-expanded", !lb.hidden); if (!o) { act = -1; sec.removeAttribute("aria-activedescendant"); op.forEach((x) => x.classList.remove("a")); } };
  const filter = (q) => { const n = norm(q); op.forEach((o) => { o.hidden = !!n && !(" " + norm(o.textContent).replace(/[\u2019'-]/g, " ")).includes(" " + n); }); };
  const pick = (o) => { sec.value = o.textContent; op.forEach((x) => x.setAttribute("aria-selected", x === o)); err("sector", false); open(false); };
  sec.addEventListener("focus", () => { filter(""); open(true); }); sec.addEventListener("click", () => { if (lb.hidden) { filter(""); open(true); } });
  sec.addEventListener("input", () => { filter(sec.value); open(true); act = -1; op.forEach((x) => { x.classList.remove("a"); x.setAttribute("aria-selected", "false"); }); });
  sec.addEventListener("blur", () => open(false));
  sec.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (lb.hidden) open(true); mark(act < 0 && e.key === "ArrowUp" ? -1 : act + (e.key === "ArrowDown" ? 1 : -1)); }
    else if (e.key === "Enter" && !lb.hidden && act >= 0) { e.preventDefault(); pick(vis()[act]); }
    else if (e.key === "Escape") open(false);
  });
  lb.addEventListener("pointerdown", (e) => e.preventDefault()); lb.addEventListener("click", (e) => { const o = e.target.closest("[role=option]"); if (o) pick(o); });
  const chosen = (s) => $$("input:checked", s);
  const best = () => {
    const w = {}; $$("input:checked", f).forEach((i) => i.dataset.w.split(" ").filter(Boolean).forEach((x) => { const [k, n] = x.split(":"); w[k] = (w[k] || 0) + +n; }));
    const l = Object.keys(w).sort((a, b) => w[b] - w[a]); return (l.length ? l : ["automation"]).slice(0, 2);
  };
  const links = () => {
    const r = best(), L = [], names = r.map((k) => $(`.qz-r[data-r="${k}"] b`, f).textContent);
    L.push($(".qz-f span", f).textContent + " : " + co.value.trim(), $("[name=email]", f).previousElementSibling.textContent + " : " + em.value.trim(), $("label[for=qz-sec]", f).textContent + " : " + sec.value.trim(), "");
    $$("[data-q]", f).forEach((s) => L.push($("legend", s).textContent, "- " + chosen(s).map((i) => i.nextElementSibling.textContent).join(", "), ""));
    L.push($(".qz-end legend", f).textContent, "- " + names.join(", ")); const n = f.elements.note.value.trim(); if (n) L.push("", n);
    const to = f.dataset.to, su = encodeURIComponent($(".qz-sub", f).textContent + " : " + co.value.trim()), bo = encodeURIComponent(L.join("\r\n"));
    $(".qz-m", f).href = `mailto:${to}?subject=${su}&body=${bo}`; $(".qz-g", f).href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${su}&body=${bo}`;
  };
  const go = (n, focus = true) => {
    cur = n; steps.forEach((s, i) => { s.hidden = i !== n; s.classList.toggle("on", i === n); }); err("pick", false);
    bar.setAttribute("aria-valuenow", n + 1); bar.style.setProperty("--p", (n + 1) / steps.length); back.hidden = !n; next.hidden = n === steps.length - 1;
    if (n === steps.length - 1) { const r = best(); $$(".qz-r", f).forEach((a) => { a.hidden = !r.includes(a.dataset.r); a.style.order = r.indexOf(a.dataset.r); }); links(); }
    if (focus) { const t = $("legend", steps[n]); t.tabIndex = -1; t.focus({ preventScroll: true }); }
  };
  const ok = () => { if (!cur) { const a = err("company", !co.value.trim()), m = err("email", !/^[^@\s]+@[^@\s]+\.[^@\s.]{2,}$/.test(em.value.trim())), b = err("sector", !sec.value.trim()); if (a) co.focus(); else if (m) em.focus(); else if (b) sec.focus(); return !a && !m && !b; } return !err("pick", !chosen(steps[cur]).length); };
  co.addEventListener("input", () => err("company", false)); em.addEventListener("input", () => err("email", false)); f.elements.note.addEventListener("input", links);
  f.addEventListener("submit", (e) => { e.preventDefault(); if (cur < steps.length - 1 && ok()) go(cur + 1); }); back.addEventListener("click", () => go(cur - 1));
  $$("[data-q]", f).forEach((s) => s.addEventListener("change", () => err("pick", false)));
  go(0, false);
}
