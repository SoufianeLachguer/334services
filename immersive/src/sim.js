/* On-the-spot simulation: company + sector, then a small working example built in the browser. Nothing is sent. */
import { DATA, FAM } from "./simdata.js";
import { drawAd } from "./ad.js";
import { initCombo } from "./combo.js";
const $ = (s, r = document) => r.querySelector(s);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === "button") e.type = "button"; return e; };
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((r) => setTimeout(r, RM ? 0 : ms));
const LG = document.documentElement.lang, D = DATA[LG] || DATA.en;
export function initSim() {
  const w = $(".sm"); if (!w) return;
  const f = $(".sm-f", w), st = $(".sm-o", w), kind = w.dataset.sim, combo = initCombo($(".cb", f), () => bad("sector", false));
  const bad = (n, on) => { $(`[data-e="${n}"]`, f).hidden = !on; f.elements[n].setAttribute("aria-invalid", on); return on; };
  f.elements.company.addEventListener("input", () => bad("company", false));
  f.addEventListener("submit", (e) => {
    e.preventDefault(); const co = f.elements.company.value.trim(), a = bad("company", !co), b = bad("sector", !f.elements.sector.value.trim());
    if (a) return f.elements.company.focus(); if (b) return f.elements.sector.focus();
    const i = combo.index(); f.hidden = true; st.hidden = false; build(co, D.f[i < 0 ? 5 : FAM[i]]);
    const oc = $(".rq [name=company]"); if (oc && !oc.value) oc.value = co;
    st.focus({ preventScroll: true }); w.scrollIntoView({ block: "nearest", behavior: RM ? "auto" : "smooth" });
  });
  function build(co, x) {
    const u = {}; for (const k in D.ui) u[k] = typeof D.ui[k] === "string" ? D.ui[k].replace(/de \{c\}/g, (m) => (LG === "fr" && /^[aeiouyàâéèêëîïôû]/i.test(co) ? "d\u2019{c}" : m)).replaceAll("{c}", () => co) : D.ui[k].map((v) => v.replaceAll("{c}", () => co));
    st.replaceChildren(); const win = el("div", "sm-w"), hd = el("div", "sm-h"); hd.append(el("b", "", u[kind]));
    const re = el("button", "sm-l", u.again); re.onclick = () => build(co, x); const ch = el("button", "sm-l", u.change); ch.onclick = () => { st.hidden = true; f.hidden = false; f.elements.company.focus(); };
    const l = el("span", "sm-a"); l.append(re, ch); hd.append(l); win.append(hd);
    const body = el("div", "sm-b sm-" + kind); win.append(body); st.append(win);
    const end = el("p", "sm-end"); end.append(el("span", "", u.want + " ")); const go = el("a", "pill solid", u.cta); go.href = "#request"; end.append(go); st.append(end);
    ({ responder: chat, fde: chat, software: board, automation: mail, "saas-3d": film })[kind](body, u, x);
  }
  function chat(b, u, x) {
    const docs = kind === "fde", qa = docs ? x.d : x.q, log = el("div", "sm-log"), chips = el("div", "sm-ch"), fm = el("form", "sm-in"), inp = el("input"), go = el("button", "pill solid", u.send); go.type = "submit";
    log.setAttribute("aria-live", "polite"); log.setAttribute("data-lenis-prevent", ""); inp.type = "text"; inp.maxLength = 200; inp.placeholder = u.ph; inp.setAttribute("aria-label", u.ph); fm.append(inp, go); b.append(log, chips, fm);
    let busy = false;
    const say = (c, t) => { const m = el("p", "sm-m " + c, t); m.dir = "auto"; log.append(m); log.scrollTop = log.scrollHeight; return m; };
    const answer = async (q, a, extra) => { if (busy) return; busy = true; say("me", q); const d = say("dots", ""); d.append(el("i"), el("i"), el("i")); await wait(850); d.remove(); const m = say("", a); if (extra) extra(m); log.scrollTop = log.scrollHeight; busy = false; };
    const book = (t = u.book) => answer(t, u.ask, () => { const s = el("div", "sm-ch in"); u.slots.forEach((z) => { const c = el("button", "", z); c.onclick = () => { if (busy) return; s.remove(); answer(z, u.ok.replace("{s}", LG === "fr" || LG === "es" ? z.toLowerCase() : z), (m) => m.classList.add("ok")); }; s.append(c); }); log.append(s); });
    const src = (r) => docs && ((m) => { const s = el("span", "sm-src"); s.append(el("b", "", u.src + (document.documentElement.lang === "fr" ? "\u00a0: " : ": ") + r[2]), el("q", "", r[3])); m.append(s); });
    say("", docs ? u.hid : u.hi);
    qa.forEach((r) => { const c = el("button", "", r[0]); c.onclick = () => answer(r[0], r[1], src(r)); chips.append(c); });
    if (!docs) { const c = el("button", "bk", u.book); c.onclick = () => book(); chips.append(c); }
    const words = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u0652]/g, "").split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 3);
    fm.addEventListener("submit", (e) => {
      e.preventDefault(); const t = inp.value.trim(); if (!t || busy) return; inp.value = "";
      const a = words(t), score = (s) => { const k = words(s); return a.filter((v) => k.some((z) => z.slice(0, 5) === v.slice(0, 5))).length; };
      const best = qa.map((r) => [score(r[0]), r]).sort((p, q) => q[0] - p[0])[0];
      if (!docs && score(u.book) && score(u.book) >= best[0]) return book(t);
      if (best[0]) answer(t, best[1][1], src(best[1])); else answer(t, u.unk);
    });
  }
  function board(b, u, x) {
    const cols = u.cols.map((t) => { const c = el("section", "sm-c"), h = el("h3", "", t), n = el("span", "", "0"); h.append(" ", n); const l = el("div"); c.append(h, l); return { c, l, n }; });
    const count = () => cols.forEach((c) => { c.n.textContent = c.l.children.length; });
    const card = (t, i, hot) => { const k = el("button", "sm-k"); k.append(el("span", "", t)); k.querySelector("span").dir = "auto"; if (hot) k.append(el("em", "", u.urg)); let at = i; const name = () => k.setAttribute("aria-label", t + ". " + u.cols[at] + (at < 2 ? ". " + u.next : "")); name();
      k.onclick = () => { if (at > 1) return; at++; cols[at].l.prepend(k); if (at === 2) k.classList.add("ok"); k.classList.remove("mv"); void k.offsetWidth; k.classList.add("mv"); name(); count(); k.focus({ preventScroll: true }); }; cols[i].l.append(k); return k; };
    x.t.forEach((t, i) => card(t, i === 1 ? 1 : 0, !i));
    const g = el("div", "sm-cs"); cols.forEach((c) => g.append(c.c));
    const fm = el("form", "sm-in"), inp = el("input"), go = el("button", "pill solid", u.addb); go.type = "submit"; inp.type = "text"; inp.maxLength = 80; inp.placeholder = u.add; inp.setAttribute("aria-label", u.add); fm.append(inp, go);
    fm.addEventListener("submit", (e) => { e.preventDefault(); const t = inp.value.trim(); if (!t) return; inp.value = ""; const k = card(t, 0); cols[0].l.prepend(k); k.classList.add("mv"); count(); });
    b.append(el("p", "sm-t", u.hint), g, fm); count();
  }
  function mail(b, u, x) {
    const [cl, su, tx, ty, de] = x.m, g = el("div", "sm-cs2"), a = el("article", "sm-ml"), r = el("div", "sm-r"), run = el("button", "pill solid", u.run);
    a.append(el("small", "", u.recv), el("b", "", su), el("span", "", cl), el("p", "", tx), run); g.append(a, r); b.append(g); r.setAttribute("aria-live", "polite"); r.append(el("p", "sm-t", u.hum));
    run.onclick = async () => {
      run.disabled = true; r.replaceChildren(el("p", "sm-t load", u.work)); await wait(900);
      const box = el("div", "sm-x"); box.append(el("b", "", u.ext)); const dl = el("dl"); box.append(dl); r.replaceChildren(box);
      for (const [i, v] of [ty, cl, de].entries()) { const d = el("div"); d.append(el("dt", "", u.lab[i]), el("dd", "", v)); dl.append(d); await wait(420); }
      const dr = el("div", "sm-x"); dr.append(el("b", "", u.draft), el("p", "", u.reply.replace("{t}", ty.charAt(0).toLowerCase() + ty.slice(1)))); const ok = el("button", "pill solid", u.appr); dr.append(ok, el("small", "", u.hum)); r.append(dr);
      ok.onclick = () => { ok.remove(); dr.querySelector("small").remove(); dr.append(el("p", "sm-ok", u.sent)); };
    };
  }
  function film(b, u) {
    const v = el("canvas"), bar = el("div", "sm-ch"), fs = [[1280, 720], [720, 1280]]; b.append(bar, v); v.setAttribute("role", "img"); v.setAttribute("aria-label", u.ad.join(" ")); let t = RM ? 5.4 : 0, last = 0;
    const btns = u.fmt.map((n, i) => { const x = el("button", "", n); x.onclick = () => set(i); bar.append(x); return x; }), c = v.getContext("2d"), o = { lines: u.ad, cta: u.adc, rtl: document.documentElement.dir === "rtl" };
    const paint = () => drawAd(c, 0, 0, v.width, v.height, t, o);
    const set = (i) => { [v.width, v.height] = fs[i]; v.className = i ? "tall" : ""; btns.forEach((x, k) => x.setAttribute("aria-pressed", k === i)); if (!RM) t = 0; paint(); };
    const stop = el("button", "", u.pause); let on = !RM; stop.onclick = () => { on = !on; stop.textContent = on ? u.pause : u.play; if (on) { last = 0; requestAnimationFrame(tick); } }; if (RM) stop.textContent = u.play; bar.append(stop);
    const tick = (n) => { if (!on || !v.isConnected) return; if (!last || n - last > 30) { if (last) t += Math.min(0.1, (n - last) / 1000); last = n; const r = v.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) paint(); } requestAnimationFrame(tick); };
    set(0); document.fonts.ready.then(paint); if (on) requestAnimationFrame(tick);
  }
}
