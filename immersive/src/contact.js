/* Contact questionnaire: company and sector, five questions, then the best matching service and a ready-made e-mail. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
import { initCombo } from "./combo.js";
export function initContact() {
  const f = $("#contact .qz"); if (!f) return;
  const steps = $$(".qz-s", f), bar = $(".qz-b", f), back = $(".qz-p", f), next = $(".qz-x", f), co = f.elements.company, sec = f.elements.sector, em = f.elements.email; let cur = 0;
  const err = (n, on) => { const e = $(`[data-e="${n}"]`, f); e.hidden = !on; const i = f.elements[n]; if (i && i.setAttribute) i.setAttribute("aria-invalid", on); return on; };
  initCombo($(".cb", f), () => err("sector", false));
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
  /* a question the assistant could not answer arrives here */
  try { const q = sessionStorage.getItem("334q"); if (q) f.elements.note.value = q; } catch (_) {}
  go(0, false);
}
