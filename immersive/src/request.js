/* "Request this service": your details, one question about the service, the timing, then a summary to send. */
import { MAIL, answers, answered, initOther, initTicks, initSteps, initSend } from "./forms.js";
import { basketNames } from "./micro.js";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export function initRequest() {
  const f = $(".rq"); if (!f) return; const E = f.elements; f.dataset.name = $(".sp-h .sv-n").textContent.trim();
  const bad = (n, on) => { $(`[data-e="${n}"]`, f).hidden = !on; if (E[n] && E[n].setAttribute) E[n].setAttribute("aria-invalid", on); return on; };
  const rows = () => [["Service", f.dataset.service], ...basketNames().filter((r) => r[1] !== f.dataset.name), [$("[data-l=company]", f).textContent, E.company.value.trim()], [$("[data-l=email]", f).textContent, E.email.value.trim()], ...$$("[data-q]", f).map((s) => [$("legend", s).textContent, answers(s).join(", ")])];
  const valid = (s, n) => (n === 0 ? !!E.company.value.trim() && MAIL.test(E.email.value.trim()) : s.dataset.q ? answered(s) : true);
  const check = (s, n) => { if (n) return !bad("pick", !answered(s)); const a = bad("company", !E.company.value.trim()), b = bad("email", !MAIL.test(E.email.value.trim())); if (a) E.company.focus(); else if (b) E.email.focus(); return !a && !b; };
  const st = initSteps(f, valid, check, (n, last) => { if (n === last) $(".rq-l", f).replaceChildren(...rows().filter((r) => r[1]).map(([k, v]) => { const d = document.createElement("div"), a = document.createElement("dt"), b = document.createElement("dd"); a.textContent = k === "Service" ? $("[data-l=service]", f).textContent : k; b.textContent = k === "Service" ? f.dataset.name : v; b.dir = "auto"; d.append(a, b); return d; })); });
  initOther(f, () => { bad("pick", false); st.ready(); }); initTicks(f); ["company", "email"].forEach((n) => E[n].addEventListener("input", () => bad(n, false)));
  const send = initSend(f, () => f.dataset.service + " : " + E.company.value.trim(), rows);
  f.addEventListener("submit", (e) => { e.preventDefault(); if (st.step()) send(); });
}
