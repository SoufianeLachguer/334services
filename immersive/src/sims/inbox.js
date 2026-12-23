/* Customer service: messages from every channel, the assistant answers with the order in hand, and passes on what needs a person. */
import { h, ic, av, s, rich, pop, fill } from "./core.js";
const CH = { wa: ["chat", "#1f9d55"], em: ["mail", "#b4532a"], web: ["web", "#2563eb"] };
export default function ({ t, U, body, co, st, user }) {
  const L = h("aside", "ib-l"), M = h("section", "ib-m"), X = h("aside", "ib-x"); body.append(L, M, X);
  const items = t.list.map((r, i) => { const b = h("button", "ib-i", av(r[0], ["#7a4b9d", "#9f1239", "#0f766e", "#1d4ed8", "#b45309"][i]), h("p", "", h("b", "", r[0]), h("span", "", r[1])), h("div", "", h("small", "", r[2]), h("i", ""))); const c = CH[r[3]]; b.lastChild.lastChild.append(ic(c[0])); b.lastChild.lastChild.style.color = c[1]; b.onclick = () => { user(); if (i < 2) api.play(i ? 3 : 2, st.start(), false, true); else plain(i); }; return b; });
  L.append(h("header", "", h("h3", "", t.inbox), h("span", "", t.open)), h("div", "ib-tabs", t.tabs.map((x, i) => h("span", i ? "" : "on", x))), ...items);
  const pick = (i) => items.forEach((b, k) => b.setAttribute("aria-current", k === i));
  const log = h("div", "ib-log"), inp = h("input"), form = h("form", "as-in", inp, h("button", "s-send", ic("send"))), hd = h("header", "ib-h"); log.dataset.lenisPrevent = ""; form.lastChild.type = "submit"; form.lastChild.setAttribute("aria-label", U.send); M.append(hd, log, form);
  const down = () => (log.scrollTop = log.scrollHeight);
  const head = (i, tag, c) => { pick(i); const r = t.list[i]; hd.replaceChildren(av(r[0], ["#7a4b9d", "#9f1239", "#0f766e", "#1d4ed8", "#b45309"][i]), h("p", "", h("b", "", r[0]), h("small", "", t.via[r[3]])), h("span", "s-tag " + c, tag)); };
  const msg = (who, x, time) => { const e = h("div", "ib-b " + who, rich("", fill(x, { c: co() })), time && h("small", "", time)); log.append(e); down(); return e; };
  const door = () => { const v = s("svg", { viewBox: "0 0 150 110", class: "ib-ph", role: "img", "aria-label": t.photo }); v.append(s("rect", { width: 150, height: 110, fill: "#cdbfae" }), s("path", { d: "M0 84h150v26H0z", fill: "#a99680" }), s("path", { d: "M38 8h70v88H38z", fill: "#b98a57", stroke: "#8a623a", "stroke-width": 1.500 }), s("path", { d: "M48 18h50v68H48z", fill: "#c79a66", stroke: "#8a623a" }), ...[24, 34, 47, 58, 70, 78].map((y, i) => s("path", { d: `M49 ${y}q14 ${i % 2 ? 4 : -4} 26 0t22 1`, stroke: "#a97a48", "stroke-width": 0.8, fill: "none" })), s("path", { d: "M108 22L92 34l4 7-15 10 5 8-16 11", stroke: "#3b2612", "stroke-width": 2.4, fill: "none", "stroke-linejoin": "round" }), s("path", { d: "M92 34l-7-3M81 51l-9-1M96 41l6 4", stroke: "#3b2612", "stroke-width": 1.300, fill: "none" })); return v; };
  const dots = () => { const e = h("div", "ib-b bot dots", h("i"), h("i"), h("i")); log.append(e); down(); return e; };
  const ctx = (n) => { const c = t.ctx; X.replaceChildren(h("h4", "", c.cust), h("dl", "", c.f.map(([a, b]) => h("div", "s-fd", h("dt", "", a), h("dd", "", b)))), h("h4", "", c.found), ...c.k.slice(0, n).map(([i, a, b]) => h("div", "ib-k", ic(i), h("p", "", h("b", "", a), h("span", "", b))))); };
  const ho = () => { const c = t.ho, ok = h("button", "s-btn", c.btn); ok.onclick = () => { user(); ok.replaceWith(h("p", "s-ok", ic("check"), c.ok)); msg("bot hum", c.msg, "23:12"); }; X.replaceChildren(h("h4", "", c.t), h("div", "ib-to", av((t.ag || "Samir Haddad"), "#0f766e"), h("p", "", h("b", "", (t.ag || "Samir Haddad")), h("span", "", c.role))), h("h4", "", c.sum), h("ul", "ib-s", c.l.map((x) => h("li", "", x))), h("h4", "", c.prop), h("p", "ib-p", c.p), ok); };
  const plain = (i) => { st.start(); head(i, t.auto, "g"); log.replaceChildren(); const c = t.others[i - 2]; msg("cus", c[0], c[2]); msg("bot", c[1], c[3]); X.replaceChildren(h("h4", "", t.ctx.found), h("div", "ib-k", ic(c[4]), h("p", "", h("b", "", c[5]), h("span", "", c[6])))); };
  form.onsubmit = async (e) => { e.preventDefault(); const v = inp.value.trim(); if (!v) return; inp.value = ""; user(); const r = st.start(); msg("cus", v); const d = dots(); await r.wait(900); d.remove(); msg("bot", t.free); };
  inp.placeholder = t.write; inp.setAttribute("aria-label", t.write);
  const api = { async play(k, r, keep, quick) {
    log.replaceChildren(); X.replaceChildren(); const c = t.chat;
    if (k === 3) { head(1, t.need, "w"); msg("cus", t.ho.q, "23:11"); if (!quick) { const d = dots(); await r.wait(900); d.remove(); } msg("bot", t.ho.a, "23:11"); ho(); pop(X); return; }
    head(0, t.auto, "g"); const first = msg("cus", c[0], "23:04"); first.prepend(door());
    if (k === 0) { ctx(0); X.replaceChildren(); X.append(h("p", "ib-e", t.wait)); pop(items[0]); pop(first); return r.wait(900); }
    if (k === 1) { const d = dots(); for (let i = 0; i < 4; i++) { ctx(i); const z = X.lastChild; if (i) pop(z); await r.wait(650); } return; }
    ctx(3); const L = [["bot", c[1], "23:04"], ["cus", c[2], "23:05"], ["bot", c[3], "23:05"]]; for (const [a, x, z] of L) { if (quick) msg(a, x, z); else { const d = a === "bot" ? dots() : null; await r.wait(1000); if (d) d.remove(); pop(msg(a, x, z)); await r.wait(500); } }
    log.append(h("p", "ib-n", ic("check"), t.booked)); down();
  } }; return api;
}
