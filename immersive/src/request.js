/* "Request this service": two fields, two questions, sent straight to our mailbox.
   The check is drawn only when the form service confirms; otherwise the same answers open in an e-mail. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const MAIL = /^[^@\s]+@[^@\s]+\.[^@\s.]{2,}$/;
export function initRequest() {
  const f = $(".rq"); if (!f) return;
  const bt = $(".rq-b", f), say = $(".rq-s", f), no = $(".rq-no", f), E = f.elements, url = f.dataset.endpoint; let state = "";
  const set = (s) => { state = s; bt.dataset.s = s; bt.setAttribute("aria-disabled", !!s); };
  const bad = (n, on) => { $(`[data-e="${n}"]`, f).hidden = !on; if (E[n] && E[n].setAttribute) E[n].setAttribute("aria-invalid", on); return on; };
  const picked = (s) => $$("input:checked", s).map((i) => i.nextElementSibling.textContent);
  const rows = () => [[$("[data-l=company]", f).textContent, E.company.value.trim()], [$("[data-l=email]", f).textContent, E.email.value.trim()], ...$$("[data-q]", f).map((s) => [$("legend", s).textContent, picked(s).join(", ")])];
  ["company", "email"].forEach((n) => E[n].addEventListener("input", () => bad(n, false))); f.addEventListener("change", () => bad("pick", false));
  f.addEventListener("submit", async (e) => {
    e.preventDefault(); if (state) return;
    const a = bad("company", !E.company.value.trim()), b = bad("email", !MAIL.test(E.email.value.trim())), q = $$("[data-q]", f).find((s) => !picked(s).length), c = bad("pick", !!q);
    if (a) return E.company.focus(); if (b) return E.email.focus(); if (c) return $("input", q).focus();
    no.hidden = true; say.textContent = ""; set("go"); let ok = false;
    const r = rows(), sub = f.dataset.service + " : " + E.company.value.trim(), t0 = Date.now();
    if (!E._honey.value && url) {
      const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 15000);
      try {
        const x = await fetch(url, { method: "POST", signal: ac.signal, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ _subject: sub, _template: "table", _captcha: "false", email: E.email.value.trim(), Service: f.dataset.service, ...Object.fromEntries(r) }) });
        ok = x.ok && String((await x.json()).success) === "true";
      } catch (_) {} clearTimeout(tm);
    }
    await new Promise((z) => setTimeout(z, Math.max(0, 900 - (Date.now() - t0))));
    if (ok) { set("ok"); say.textContent = $(".rq-ok", f).textContent; $$("input", f).forEach((i) => { i.disabled = true; }); return; }
    set(""); no.hidden = false; $("a", no).href = `mailto:${f.dataset.to}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(r.map((x) => x.join(" : ")).join("\r\n"))}`; $("a", no).focus();
  });
}
