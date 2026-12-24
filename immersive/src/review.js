/* "Leave a review": a mark from half a star to five, a name, a company. It is sent by e-mail and shown at once among the reviews of the visitor's own browser; everyone sees it once it is added to immersive/reviews.json. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], KEY = "334review2", dec = (n) => String(n).replace(".", /^(fr|es)/.test(document.documentElement.lang) ? "," : ".") + "/5";
const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && v.name && v.stars > 0 && v.stars <= 5 ? v : null; } catch (_) { return null; } };
export function initReview() {
  const d = $(".rvd"), open = $("[data-review]"), f = $(".rvf"), list = $(".rv-l"); if (!d || !open || !d.showModal) return;
  const E = f.elements, radios = $$("[name=stars]", f), stars = $$(".rvk .rv-s i", f), box = $(".rvk-s", f), out = $(".rvk-o", f), bt = $(".rq-b", f), RTL = document.documentElement.dir === "rtl"; let busy = false, down = false;
  const fill = (l, n) => l.forEach((i, k) => i.style.setProperty("--f", 100 * Math.max(0, Math.min(1, n - k)) + "%"));
  const mark = () => +(radios.find((r) => r.checked) || { value: 0 }).value, show = (n) => { fill(stars, n); out.textContent = n ? dec(n) : ""; };
  const at = (e) => { const r = box.getBoundingClientRect(), x = (RTL ? r.right - e.clientX : e.clientX - r.left) / r.width; return Math.max(1, Math.min(10, Math.ceil(x * 10))) / 2; };
  const pick = (n) => { const r = radios[n * 2 - 1]; r.checked = true; r.focus({ preventScroll: true }); show(n); err("stars", false); };
  const err = (n, on) => { const p = $(`[data-e="${n}"]`, f); p.hidden = !on; const i = n === "name" && E.name; if (i) i.setAttribute("aria-invalid", on); };
  box.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || down) show(at(e)); if (down) pick(at(e)); });
  box.addEventListener("pointerleave", () => show(mark()));
  box.addEventListener("pointerdown", (e) => { if (busy) return; e.preventDefault(); down = true; box.setPointerCapture(e.pointerId); pick(at(e)); box.classList.remove("rvj"); void box.offsetWidth; box.classList.add("rvj"); });
  ["pointerup", "pointercancel"].forEach((t) => box.addEventListener(t, () => (down = false)));
  f.addEventListener("change", (e) => { if (e.target.name === "stars") { show(mark()); err("stars", false); } });
  E.name.addEventListener("input", () => { if (named()) err("name", false); });
  const named = () => E.name.value.trim().split(/\s+/).filter(Boolean).length > 1;
  const card = (v, fresh) => {
    $$(".rv-me").forEach((x) => x.remove()); if (!list) return; const li = document.createElement("li"); li.className = "rv-c rv-me" + (fresh ? " new" : "");
    const n = document.createElement("p"), s = $(".rvk .rv-s", f).cloneNode(true), b = document.createElement("b"), w = document.createElement("p"), nb = document.createElement("b"), bd = document.createElement("bdi");
    n.className = "rv-n"; fill([...s.children], v.stars); b.textContent = dec(v.stars); n.append(s, b); w.className = "rv-w"; bd.textContent = v.name; nb.append(bd); w.append(nb); li.append(n, w);
    if (v.company) { const c = document.createElement("span"); c.textContent = v.company; li.append(c); } list.append(li); return li;
  };
  const title = (v) => `Avis ${v.stars}/5 : ${v.name}`;
  const send = async (v) => {
    if (!f.dataset.endpoint) return false; const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 30000);
    try { const x = await fetch(f.dataset.endpoint, { method: "POST", keepalive: true, signal: ac.signal, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ _subject: title(v), _template: "table", _captcha: "false", stars: v.stars, name: v.name, company: v.company }) }); return x.ok && String((await x.json()).success) === "true"; } catch (_) { return false; } finally { clearTimeout(tm); }
  };
  const failed = (li, v) => { if (!li) return; const p = $(".rvf-no", f).cloneNode(true); p.className = "rv-no"; p.hidden = false; p.setAttribute("role", "status"); $("a", p).href = `mailto:${f.dataset.to}?subject=${encodeURIComponent(title(v))}&body=${encodeURIComponent(`${v.name}\r\n${v.company}\r\n${v.stars}/5`)}`; li.append(p); };
  const mine = read(); if (mine) { const li = card(mine); if (mine.late) failed(li, mine); }
  const state = (s) => { bt.dataset.s = s; busy = !!s; bt.setAttribute("aria-disabled", busy); };
  open.addEventListener("click", () => { d.showModal(); show(mark()); }); $(".rvd-x", d).addEventListener("click", () => d.close()); d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  f.addEventListener("submit", (e) => {
    e.preventDefault(); if (busy) return; const n = mark(), no = $(".rvf-no", f); err("stars", !n); err("name", !named()); if (!n) return radios[0].focus(); if (!named()) return E.name.focus();
    const v = { stars: n, name: E.name.value.trim(), company: E.company.value.trim() }, bot = !!E._honey.value; no.hidden = true;
    const keep = (x) => { try { localStorage.setItem(KEY, JSON.stringify(x)); } catch (_) {} };
    /* the review shows at once; the e-mail leaves in the background, and the card says so if it could not */
    keep(v); const li = card(v, true); state("go"); if (!bot) send(v).then((ok) => { if (!ok) { keep({ ...v, late: true }); failed(li, v); } });
    setTimeout(() => { state("ok"); const say = $(".rvf-w", f); say.hidden = false; $(".rvf-s", f).textContent = say.textContent; }, 260);
    setTimeout(() => { if (d.open) d.close(); state(""); f.reset(); show(0); $(".rvf-w", f).hidden = true; if (li) li.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); }, 1700);
  });
}
