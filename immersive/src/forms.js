/* Shared by the contact form and the "request this service" forms: free "Other" answer, instant tick, animated Next button, Send to Sent. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const MAIL = /^[^@\s]+@[^@\s]+\.[^@\s.]{2,}$/;

/* answers of a question: the "Other" choice counts once its text is written */
const other = (s) => $(".ot-i", s);
export const answers = (s) => $$("input:checked", s).map((i) => (i.hasAttribute("data-other") ? other(s).value.trim() : i.nextElementSibling.textContent)).filter(Boolean);
export const answered = (s) => { const l = $$("input:checked", s); return !!l.length && answers(s).length === l.length; };
export function initOther(f, onChange) {
  $$("[data-q]", f).forEach((s) => {
    const o = $("[data-other]", s), t = other(s), box = $(".ot", s); if (!o) return;
    s.addEventListener("change", (e) => { box.classList.toggle("on", o.checked); t.tabIndex = o.checked ? 0 : -1; if (e.target === o && o.checked) t.focus({ preventScroll: true }); onChange(); });
    t.tabIndex = -1; t.addEventListener("input", onChange);
  });
}

/* the tick is drawn the moment a field is right, the hint appears only when it is left wrong */
const OK = { email: (v) => MAIL.test(v), company: (v) => v.length > 1, sector: (v) => v.length > 1 };
export function initTicks(f) {
  Object.keys(OK).forEach((n) => {
    const i = f.elements[n]; if (!i || !i.closest) return; const w = i.closest(".qz-f"), t = document.createElement("i"); t.className = "tk"; t.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/><path d="M6.500 12.500l3.700 3.700 7.300-8"/></svg>'; i.after(t); w.classList.add("has-tk");
    const run = () => w.classList.toggle("ok", OK[n](i.value.trim())); i.addEventListener("input", run); i.addEventListener("change", run); f.addEventListener("tick", run); run();
    if (n === "email") i.addEventListener("blur", () => { const e = $('[data-e="email"]', f); if (e && i.value.trim() && !OK.email(i.value.trim())) { e.hidden = false; i.setAttribute("aria-invalid", true); } });
  });
}

/* one question at a time. valid(step) says if the step is complete, check(step) also shows what is missing */
export function initSteps(f, valid, check, onStep = () => {}) {
  const steps = $$(".qz-s", f), bar = $(".qz-b", f), back = $(".qz-p", f), next = $(".qz-x", f); let cur = 0;
  const ready = () => next.classList.toggle("rdy", valid(steps[cur], cur));
  const go = (n, focus = true) => {
    cur = n; steps.forEach((s, i) => { s.hidden = i !== n; s.classList.toggle("on", i === n); }); const p = $('[data-e="pick"]', f); if (p) p.hidden = true;
    bar.setAttribute("aria-valuenow", n + 1); bar.style.setProperty("--p", (n + 1) / steps.length); back.hidden = !n; next.hidden = n === steps.length - 1; onStep(n, steps.length - 1); ready();
    if (focus) { const t = $("legend", steps[n]); t.tabIndex = -1; t.focus({ preventScroll: true }); const y = f.getBoundingClientRect().top; if (y < 70) scrollBy({ top: y - 90, behavior: "instant" }); }
  };
  const step = () => { if (cur >= steps.length - 1) return true; if (check(steps[cur], cur)) { next.classList.add("go"); setTimeout(() => { next.classList.remove("go"); go(cur + 1); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 320); } else { next.classList.remove("no"); void next.offsetWidth; next.classList.add("no"); } return false; };
  back.addEventListener("click", () => go(cur - 1)); f.addEventListener("input", ready); f.addEventListener("change", ready); go(0, false);
  return { step, ready };
}

/* Send turns into a ring, then into "Sent" only when the form service confirms; otherwise the same answers open in an e-mail */
export function initSend(f, subject, rows, done = () => {}) {
  const bt = $(".rq-b", f), say = $(".rq-s", f), no = $(".rq-no", f), E = f.elements, url = f.dataset.endpoint; let state = "";
  const set = (s) => { state = s; bt.dataset.s = s; bt.setAttribute("aria-disabled", !!s); };
  return async () => {
    if (state) return; no.hidden = true; say.textContent = ""; set("go"); let ok = false; const r = rows(), sub = subject(), t0 = Date.now();
    if (!E._honey.value && url) {
      const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 15000);
      try {
        const x = await fetch(url, { method: "POST", signal: ac.signal, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ _subject: sub, _template: "table", _captcha: "false", email: E.email.value.trim(), ...Object.fromEntries(r) }) });
        ok = x.ok && String((await x.json()).success) === "true";
      } catch (_) {} clearTimeout(tm);
    }
    await new Promise((z) => setTimeout(z, Math.max(0, 900 - (Date.now() - t0))));
    if (ok) { set("ok"); say.textContent = $(".rq-ok", f).textContent; $$("input,textarea", f).forEach((i) => { i.disabled = true; }); $(".qz-p", f).hidden = true; done(); return; }
    set(""); no.hidden = false; $("a", no).href = `mailto:${f.dataset.to}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(r.map((x) => x.join(" : ")).join("\r\n"))}`; $("a", no).focus();
  };
}
