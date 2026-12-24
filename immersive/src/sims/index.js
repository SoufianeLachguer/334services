/* Frame of every simulation: a window with the visitor's company name, the product, then the four steps of the story. */
import { h, ic, stage, RM, LANG } from "./core.js";
import { TEXT } from "./text.js";
import assistant from "./assistant.js";
import planner from "./planner.js";
import inbox from "./inbox.js";
import invoice from "./invoice.js";
import report from "./report.js";
import stock from "./stock.js";
import search from "./search.js";
import { soda } from "./soda.js";
const ALL = { fde: assistant, software: planner, responder: inbox, automation: invoice, report, predict: stock, seo: search };
const T = TEXT[LANG] || TEXT.en;
let s3; const three = (src) => (window.Sim3D ? Promise.resolve() : (s3 ||= new Promise((ok, no) => { const e = document.createElement("script"); e.src = src; e.onload = ok; e.onerror = no; document.head.append(e); })));
const KEY = "334co", read = () => { try { return sessionStorage.getItem(KEY) || ""; } catch (_) { return ""; } }, save = (v) => { try { sessionStorage.setItem(KEY, v); } catch (_) {} };
export function mount(box, kind, o = {}) {
  if (kind === "soda") return soda(box);
  const t = T[kind], U = T.ui, st = stage(), body = h("div", "s-b s-" + kind), cap = h("p", "s-cap"), name = h("input", "s-co"), W = h("div", "s-win"), nav = h("ol", "s-steps"); let api, cur = -1, auto = !RM && !o.still, seen = false, dead = false, busy = 0;
  name.type = "text"; name.maxLength = 28; name.value = read(); name.placeholder = U.co; name.setAttribute("aria-label", U.coL);
  const co = () => name.value.trim() || U.co0, ctx = { t, U, st, co, body, next: () => go(cur + 1, true), user: () => { auto = false; } };
  const re = h("button", "s-tb", ic("redo"), h("span", "", U.again)), fs = h("button", "s-tb", ic("full"), h("span", "", U.full)); re.onclick = () => { auto = !RM; go(0); }; fs.onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else R.requestFullscreen(); };
  const bar = h("div", "s-bar", h("label", "s-col", ic("pen"), name), h("span", "s-ti", t.title), re, document.fullscreenEnabled ? fs : null);
  const S = t.steps.map((x, i) => { const b = h("button", "", h("i"), h("span", "", x[0])); b.onclick = () => { auto = false; go(i); }; nav.append(h("li", "", b)); return b; });
  cap.setAttribute("aria-live", "polite"); body.setAttribute("data-lenis-prevent-touch", ""); W.append(bar, body); const R = h("div", "s-r", W, h("div", "s-foot", nav, cap)); R.dataset.kind = kind; box.replaceChildren(R);
  async function go(k, keep) {
    if (k >= S.length) return; const me = ++busy, before = cur; cur = k; S.forEach((b, i) => { b.setAttribute("aria-current", i === k ? "step" : "false"); b.classList.toggle("past", i < k); }); cap.textContent = t.steps[k][1]; if (!api) return;
    if (!RM && !o.still) cap.animate([{ opacity: 0 }, { opacity: 1 }], 220); const run = st.start(); await api.play(k, run, keep && before === k - 1);
    if (me === busy && auto && run.live()) { await run.wait(api.pause ?? o.pause ?? 2600); if (me === busy && auto && seen) go(k + 1, true); }
  }
  const boot = async () => { if (kind === "site" || kind === "saas-3d") { try { await three(o.src3d || box.dataset.s3 || document.querySelector("[data-s3]").dataset.s3); if (dead) return; api = window.Sim3D[kind](ctx); } catch (e) { console.warn("3D", e); body.append(h("p", "s-no3d", U.no3d)); return; } } else api = ALL[kind](ctx); if (cur < 0 || auto) go(o.step || 0); };
  let tm; name.addEventListener("input", () => { save(name.value); clearTimeout(tm); tm = setTimeout(() => { if (api && api.rename) api.rename(co()); else go(cur); }, 500); });
  body.addEventListener("pointerdown", () => { auto = false; }, true);
  if (o.still) { seen = true; boot(); } else { const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (seen && !api && !R.dataset.on) { R.dataset.on = 1; boot(); } if (api && api.see) api.see(seen); }, { threshold: 0.12 }); io.observe(R); R._io = io; }
  return { go, get cur() { return cur; }, get api() { return api; }, stop() { dead = true; st.stop(); busy++; if (R._io) R._io.disconnect(); if (api && api.stop) api.stop(); } };
}
window.Sims = { mount, T };
