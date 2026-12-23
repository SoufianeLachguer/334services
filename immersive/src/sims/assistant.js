/* Company assistant: a question on supplier contracts, the search, an answer with its sources, a letter waiting for approval. */
import { h, ic, av, rich, eur, day, fill, pop } from "./core.js";
const C = [["Brenn Logistics", 3, 1, 1, 25, 412000, 0, 35], ["Kelvar Packaging", 3, 15, 2, 13, 268000, 1, 30], ["Orsa Energy", 2, 28, 1, 29, 194000, 2, 30], ["Mirelo Services", 3, 31, 3, 1, 57000, 2, 30]];
export default function ({ t, U, body, co, st, user }) {
  const y = 2027, d = (m, k) => day(y, m, k), my = [t.me || "Claire Morel", "#8a5a2b"];
  const side = h("aside", "as-side", h("button", "as-new", ic("plus"), t.nw), h("p", "s-lab", t.recent), t.hist.map((x, i) => h("p", "as-h" + (i ? "" : " on"), x)), h("p", "s-lab as-sl", t.src), t.srcs.map(([n, c]) => h("p", "as-s", h("i"), h("b", "", n), h("span", "", c))), h("p", "as-perm", ic("lock"), t.perm));
  const log = h("div", "as-log"), inp = h("input"), form = h("form", "as-in", inp, h("button", "s-send", ic("send"))), mid = h("section", "as-mid", log, h("div", "as-sug"), form), doc = h("section", "as-doc"); log.dataset.lenisPrevent = doc.dataset.lenisPrevent = ""; form.lastChild.type = "submit"; form.lastChild.setAttribute("aria-label", U.send); inp.placeholder = t.ask; inp.setAttribute("aria-label", t.ask);
  body.append(side, mid, doc); const sug = mid.children[1];
  const down = () => (log.scrollTop = log.scrollHeight), P = (i) => ({ s: C[i][0], c: co(), d: d(C[i][1], C[i][2]), n: C[i][7], a: eur(C[i][5]) });
  const cite = (i) => { const b = h("button", "as-c", String(i + 1)); b.setAttribute("aria-label", fill(t.open, { s: C[i][0] })); b.onclick = () => open(i); return b; };
  function open(i, hot = true) { const o = P(i), A = t.contract; doc.replaceChildren(h("header", "as-dh", ic("doc"), h("div", "", h("b", "", fill(t.file, o)), h("small", "", fill(t.path, o))), h("span", "as-pg", "7 / 18")), h("div", "as-sheet", h("p", "as-ref", fill(A.ref, o)), h("h4", "", A.h6), h("p", "", fill(A.p6, o)), h("h4", "", A.h7), h("p", hot ? "hl" : "", fill(A.p71, o)), h("p", "", A.p72), h("p", hot && C[i][6] < 2 ? "hl" : "", fill(A.p73[C[i][6]], o)), h("h4", "", A.h8), h("p", "", A.p8), h("p", "", A.p82))); doc.classList.add("on"); [...log.querySelectorAll(".as-c")].forEach((b) => b.classList.toggle("on", b.textContent === String(i + 1))); const m = doc.querySelector(".hl"), sh = doc.lastChild; if (m) sh.scrollTop = Math.max(0, m.offsetTop - 90); }
  const blank = () => { doc.classList.remove("on"); doc.replaceChildren(h("div", "as-empty", ic("doc"), h("p", "", t.empty))); };
  const q = (x) => h("div", "as-q", av(...my), h("p", "", x));
  const work = () => h("ul", "as-w", t.work.map(([a, b]) => h("li", "", h("i", "", ic("check")), h("span", "", a), h("small", "", b))));
  const table = () => { const tb = h("table", "as-t", h("thead", "", h("tr", "", t.cols.map((x) => h("th", "", x)), h("th", ""))), h("tbody", "", C.map((r, i) => h("tr", i ? "" : "urg", h("td", "", h("b", "", r[0])), h("td", "", d(r[1], r[2])), h("td", "", d(r[3], r[4])), h("td", "", t.clause[r[6]]), h("td", "r", eur(r[5])), h("td", "", cite(i)))))); return h("div", "as-tw", tb); };
  const acts = () => { const a = h("button", "s-btn", t.act), b = h("button", "s-btn ghost", t.act2); a.onclick = () => { user(); api.play(3, st.start(), true); }; b.onclick = () => { b.textContent = t.act2ok; b.disabled = true; }; return h("div", "as-a", a, b); };
  const letter = () => { const o = P(0), ok = h("button", "s-btn", t.sign), L = h("div", "as-sheet as-let", h("p", "", h("b", "", co()), h("br"), t.let[0]), h("p", "", "Brenn Logistics", h("br"), t.let[1]), h("p", "", h("b", "", fill(t.let[2], o))), h("p", "", fill(t.let[3], o)), h("p", "", t.let[4]), h("p", "as-sg", "Claire Morel", h("br"), t.let[5])); ok.onclick = () => { ok.replaceWith(h("p", "s-ok", ic("check"), t.signed)); }; doc.replaceChildren(h("header", "as-dh", ic("pen"), h("div", "", h("b", "", t.draft), h("small", "", t.draft2)), h("span", "s-tag w", t.wait)), L, h("footer", "as-df", h("small", "", t.human), ok)); doc.classList.add("on"); pop(doc); };
  const chips = () => { sug.replaceChildren(...t.more.map((m) => { const b = h("button", "", m[0]); b.onclick = () => reply(m); return b; })); };
  async function reply(m, txt) { user(); const r = st.start(); log.append(q(txt || m[0])); down(); const w = h("p", "as-th", h("i"), h("i"), h("i")); log.append(w); down(); await r.wait(900); w.remove(); const e = h("div", "as-an"); log.append(e); await r.words(e, "", m ? m[1] : t.unk); if (m) { const c = cite(m[2]); e.lastChild.append(" ", c); open(m[2]); } down(); }
  form.onsubmit = (e) => { e.preventDefault(); const v = inp.value.trim(); if (!v) return; inp.value = ""; const w = v.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((x) => x.length > 3), L = [...t.more].map((m) => [w.filter((x) => m[0].toLowerCase().includes(x.slice(0, 5))).length, m]).sort((a, b) => b[0] - a[0])[0]; reply(L[0] ? L[1] : null, v); };
  const api = { async play(k, r) {
    log.replaceChildren(); sug.replaceChildren(); inp.value = ""; blank(); const o = { d: d(3, 31) }, Q = fill(t.q, o);
    if (k === 0) { log.append(h("div", "as-hi", h("h3", "", fill(t.hi, { n: my[0].split(" ")[0] })), h("p", "", t.hi2))); chips(); await r.wait(500); await r.type({ set textContent(v) { inp.value = v; } }, Q, 48); inp.value = Q; return; }
    log.append(q(Q)); const w = work(); log.append(w); chips();
    if (k === 1) { const L = [...w.children]; L.forEach((e) => e.classList.add("off")); for (const e of L) { e.classList.replace("off", "go"); down(); await r.wait(850); e.classList.remove("go"); } return; }
    w.classList.add("sm"); const a = h("div", "as-an"); log.append(a);
    if (k === 2) { await r.words(a, "", t.a); const tb = table(); a.append(tb); pop(tb); await r.wait(500); a.append(acts()); down(); await r.wait(500); open(0); return; }
    a.append(rich("", t.a), table(), acts()); down(); letter();
  } }; return api;
}
