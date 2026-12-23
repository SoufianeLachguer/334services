/* Contact questionnaire: company and sector, five questions, then the best matching service and the request to send. */
import { initCombo } from "./combo.js";
import { MAIL, answers, answered, initOther, initTicks, initSteps, initSend } from "./forms.js";
import { basketNames } from "./micro.js";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export function initContact() {
  const f = $("#contact .qz"); if (!f) return;
  const co = f.elements.company, sec = f.elements.sector, em = f.elements.email, note = f.elements.note;
  const err = (n, on) => { const e = $(`[data-e="${n}"]`, f); e.hidden = !on; const i = f.elements[n]; if (i && i.setAttribute) i.setAttribute("aria-invalid", on); return on; };
  initCombo($(".cb", f), () => { err("sector", false); f.dispatchEvent(new Event("tick")); f.dispatchEvent(new Event("change")); });
  const best = () => {
    const w = {}; $$("[data-q] input:checked", f).forEach((i) => (i.dataset.w || "").split(" ").filter(Boolean).forEach((x) => { const [k, n] = x.split(":"); w[k] = (w[k] || 0) + +n; }));
    const l = Object.keys(w).sort((a, b) => w[b] - w[a]); return (l.length ? l : ["automation"]).slice(0, 2);
  };
  const rows = () => [[$(".qz-f span", f).textContent, co.value.trim()], [$("[data-l=email]", f).textContent, em.value.trim()], [$("label[for=qz-sec]", f).textContent, sec.value.trim()], ...$$("[data-q]", f).map((s) => [$("legend", s).textContent, answers(s).join(", ")]), [$(".qz-end legend", f).textContent, best().map((k) => $(`.qz-r[data-r="${k}"] b`, f).textContent).join(", ")], ...basketNames(), [$("[data-l=note]", f).textContent, note.value.trim()]].filter((r) => r[1]);
  const valid = (s, n) => (n === 0 ? !!co.value.trim() && MAIL.test(em.value.trim()) && !!sec.value.trim() : s.dataset.q ? answered(s) : true);
  const check = (s, n) => { if (n) return !err("pick", !answered(s)); const a = err("company", !co.value.trim()), m = err("email", !MAIL.test(em.value.trim())), b = err("sector", !sec.value.trim()); if (a) co.focus(); else if (m) em.focus(); else if (b) sec.focus(); return !a && !m && !b; };
  const st = initSteps(f, valid, check, (n, last) => { if (n === last) { const r = best(); $$(".qz-r", f).forEach((a) => { a.hidden = !r.includes(a.dataset.r); a.style.order = r.indexOf(a.dataset.r); }); } });
  initOther(f, () => { err("pick", false); st.ready(); }); initTicks(f);
  co.addEventListener("input", () => err("company", false)); em.addEventListener("input", () => err("email", false));
  const send = initSend(f, () => $(".qz-sub", f).textContent + " : " + co.value.trim(), rows);
  f.addEventListener("submit", (e) => { e.preventDefault(); if (st.step()) send(); });
  /* a question the assistant could not answer arrives here */
  try { const q = sessionStorage.getItem("334q"); if (q) note.value = q; } catch (_) {}
}
