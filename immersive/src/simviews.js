/* The five simulated products. They deliberately do not use the colours of this site: each one looks like a real tool,
   with the photo and the brand colours of the chosen sector. o = { b: element, u: texts, d: examples, w: sector look, co: company, T: headline and offers, img } */
export const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const LANG = document.documentElement.lang, RTL = document.documentElement.dir === "rtl", LOC = LANG === "ar" ? "ar-u-nu-latn" : LANG;
export const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === "button") e.type = "button"; return e; };
const add = (p, ...k) => { p.append(...k); return p; };
const wait = (ms) => new Promise((r) => setTimeout(r, RM ? 0 : ms));
const svg = (d, c = "") => { const e = el("span", "v-i " + c); e.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`; return e; };
const IC = { mail: "M3 6h18v12H3zM3 7l9 7 9-7", ai: "M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z", table: "M3 5h18v14H3zM3 10h18M3 14.500h18M9 5v14", cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", reply: "M10 7l-6 5 6 5M4 12h10a6 6 0 0 1 6 6", ok: "M5 12.500l4.500 4.500L19 7.500", clip: "M8 12l5-5a3 3 0 0 1 4 4l-7 7a5 5 0 0 1-7-7l7-7", board: "M4 4h5v16H4zM11 4h4v10h-4zM17 4h3v13h-3z", team: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7M2.500 20a6.500 6.500 0 0 1 13 0M17 11a3 3 0 0 0 0-6M18 14a6 6 0 0 1 3.500 6", home: "M4 11l8-7 8 7v9H4z", search: "M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13M15.500 15.500L21 21" };
const ini = (s) => s.split(/\s+/).slice(0, 2).map((v) => [...v][0] || "").join("").toUpperCase();
const logo = (o) => el("span", "v-logo", ini(o.co));
/* the next working days, in the language of the page */
const days = (n) => { const r = [], d = new Date(); while (r.length < n) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 && !["11-25", "0-1"].includes(d.getMonth() + "-" + d.getDate())) r.push(new Date(d)); } return r; };
const fmt = (d, k) => new Intl.DateTimeFormat(LOC, k).format(d);
const words = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u0652]/g, "").split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 3);
const near = (a, s) => { const k = words(s); return words(a).filter((v) => k.some((z) => z.slice(0, 5) === v.slice(0, 5))).length; };
function entry(o, ph, send, go) {
  const f = el("form", "v-in"), i = el("input"), s = el("button", "v-send"); s.type = "submit"; s.setAttribute("aria-label", send); s.append(svg("M4 12h15M13 6l6 6-6 6", "rt")); i.type = "text"; i.maxLength = 160; i.placeholder = ph; i.setAttribute("aria-label", ph);
  f.addEventListener("submit", (e) => { e.preventDefault(); const t = i.value.trim(); if (t && go(t) !== false) i.value = ""; }); return add(f, i, s);
}
/* conversation shared by the website assistant and the document assistant */
function talk(o, log) {
  const c = { busy: false };
  c.say = (k, t) => { const m = el("p", "v-m " + k, t); m.dir = "auto"; log.append(m); log.scrollTop = log.scrollHeight; return m; };
  c.ask = async (q, a, after) => { if (c.busy) return false; c.busy = true; c.say("me", q); const d = add(c.say("dots", ""), el("i"), el("i"), el("i")); if (c.think) await c.think(q); else await wait(900); d.remove(); const m = c.say("", a); if (after) after(m); log.scrollTop = log.scrollHeight; c.busy = false; };
  return c;
}

/* 1. a website with its assistant */
export function responder(o) {
  const { b, u, d, T } = o, X = u.x, site = el("div", "v-site"), nav = el("div", "v-nav"), hero = el("div", "v-hero im-s"), of = el("div", "v-of");
  add(nav, logo(o), el("b", "", o.co)); T.slice(1).forEach((t) => nav.append(el("span", "v-nl", t))); const bk = el("button", "v-cta", u.book); nav.append(bk);
  const img = el("img"); img.src = o.img; img.alt = ""; add(hero, img, add(el("div", "v-ht"), el("h3", "", T[0]), el("p", "", T.slice(1).join(", ") + ".")));
  T.slice(1).forEach((t) => add(of, add(el("div"), svg(IC.ok), el("b", "", t)))); add(site, nav, hero, of);
  const w = el("div", "v-chat"), h = add(el("div", "v-ch"), logo(o), add(el("p"), el("b", "", o.co), el("small", "", X.on))), log = el("div", "v-log"), chips = el("div", "v-chips"); log.setAttribute("aria-live", "polite"); log.setAttribute("data-lenis-prevent", "");
  const c = talk(o, log); c.say("", u.hi);
  const book = (t = u.book) => c.ask(t, X.days + ".", () => {
    const p = el("div", "v-cal"), ds = el("div", "v-ds"), hs = el("div", "v-hs"); let day = null;
    days(5).forEach((x, i) => { const e = add(el("button"), el("small", "", fmt(x, { weekday: "short" })), el("b", "", fmt(x, { day: "numeric" }))); e.setAttribute("aria-label", fmt(x, { weekday: "long", day: "numeric", month: "long" })); e.onclick = () => { day = x; [...ds.children].forEach((k) => k.setAttribute("aria-pressed", k === e)); hs.replaceChildren(...["09:30", "11:00", "14:30", "16:00"].filter((_, k) => (k + i) % 4).map((z) => { const q = el("button", "", z); q.onclick = () => done(z); return q; })); log.scrollTop = log.scrollHeight; }; ds.append(e); });
    const done = (z) => { p.remove(); const l = fmt(day, { weekday: "long", day: "numeric", month: "long" }), k = el("div", "v-card"), m = el("img"); m.src = o.img; m.alt = ""; add(k, m, add(el("div"), add(el("b"), svg(IC.ok), X.conf), el("span", "", l + ", " + z), el("small", "", o.co))); log.append(k); log.scrollTop = log.scrollHeight; };
    add(p, ds, hs); log.append(p); ds.firstChild.click();
  });
  bk.onclick = () => { book(); w.scrollIntoView({ block: "nearest", behavior: RM ? "auto" : "smooth" }); };
  d.q.forEach((r) => { const e = el("button", "", r[0]); e.onclick = () => c.ask(r[0], r[1]); chips.append(e); }); const e = el("button", "hot", u.book); e.onclick = () => book(); chips.append(e);
  add(w, h, log, chips, entry(o, u.ph, u.send, (t) => { if (c.busy) return false; const s = d.q.map((r) => [near(t, r[0]), r]).sort((p, q) => q[0] - p[0])[0]; if (near(t, u.book) && near(t, u.book) >= s[0]) book(t); else c.ask(t, s[0] ? s[1][1] : u.unk); }));
  add(b, site, w); setTimeout(() => { if (b.isConnected && log.children.length === 1) c.ask(d.q[0][0], d.q[0][1]); }, RM ? 0 : 1400);
}

/* 2. questions on the documents, with the page open next to the answer */
export function fde(o) {
  const { b, u, d } = o, X = u.x, side = el("div", "v-fs"), mid = el("div", "v-fc"), doc = el("div", "v-doc im-s"), log = el("div", "v-log"), chips = el("div", "v-chips");
  const name = (r) => r[2].split(/[,،]/)[0], kinds = ["pdf", "doc", "xls", "pdf"], files = [name(d.d[0]), name(d.d[1]), u.x.tb, o.T[1]];
  side.append(el("b", "", X.files)); const F = files.map((n, i) => { const e = add(el("button", "v-f"), el("i", kinds[i], kinds[i].toUpperCase()), el("span", "", n)); e.onclick = () => open(i); side.append(e); return e; });
  function open(i, r) {
    F.forEach((e, k) => e.classList.toggle("on", k === i)); const m = el("img"); m.src = o.img; m.alt = ""; const p = el("div", "v-pg"); add(p, m, add(el("div", "v-ph"), logo(o), el("small", "", o.co)), el("h4", "", files[i]));
    const bars = (n) => { for (let k = 0; k < n; k++) { const l = el("i", "v-l"); l.style.width = 96 - ((k * 37 + i * 11) % 34) + "%"; p.append(l); } }; bars(3); if (i < 2) { const q = el("p", r ? "v-hl" : "", d.d[i][3]); p.append(q); } bars(5); doc.replaceChildren(p);
  }
  const c = talk(o, log); c.say("", u.hid); c.think = async () => { for (const f of F) { f.classList.add("scan"); await wait(330); f.classList.remove("scan"); } await wait(150); };
  const ask = (r, t = r[0]) => c.ask(t, r[1], (m) => { const i = d.d.indexOf(r); open(i, r); const s = el("button", "v-src"); add(s, el("i", kinds[i], kinds[i].toUpperCase()), el("span", "", r[2])); s.onclick = () => { open(i, r); doc.scrollIntoView({ block: "nearest", behavior: RM ? "auto" : "smooth" }); }; m.append(s); });
  log.setAttribute("aria-live", "polite"); log.setAttribute("data-lenis-prevent", ""); d.d.forEach((r) => { const e = el("button", "", r[0]); e.onclick = () => ask(r); chips.append(e); });
  add(mid, log, chips, entry(o, u.ph, u.send, (t) => { if (c.busy) return false; const s = d.d.map((r) => [near(t, r[0]), r]).sort((p, q) => q[0] - p[0])[0]; if (s[0]) ask(s[1], t); else c.ask(t, u.unk); }));
  add(b, side, mid, doc); open(0); setTimeout(() => { if (b.isConnected && log.children.length === 1) ask(d.d[0]); }, RM ? 0 : 1400);
}

/* 3. a business application: board and schedule */
export function software(o) {
  const { b, u, d } = o, X = u.x, side = el("div", "v-as"), main = el("div", "v-am"), top = el("div", "v-at im-s"), img = el("img"), kp = el("div", "v-kp"), vb = el("div", "v-bd"), vs = el("div", "v-sc"); img.src = o.img; img.alt = "";
  add(side, add(el("div", "v-an"), logo(o), el("b", "", o.co))); const tabs = X.tabs.map((t, i) => { const e = add(el("button"), svg(i ? IC.cal : IC.board), el("span", "", t)); e.onclick = () => show(i); side.append(e); return e; });
  const show = (i) => { tabs.forEach((e, k) => e.setAttribute("aria-pressed", k === i)); vb.hidden = i !== 0; vs.hidden = i !== 1; };
  add(top, img, add(el("div"), el("b", "", o.T[0]), el("span", "", fmt(new Date(), { weekday: "long", day: "numeric", month: "long" }))));
  const K = X.kpi.map((t, i) => { const n = el("b", "", "0"), e = add(el("div", "kp" + i), n, el("span", "", t)); kp.append(e); return n; }), bar = el("div", "v-pr"), fill = el("i"); bar.append(fill);
  const TAG = [["#dbeafe", "#1e40af"], ["#fef3c7", "#92400e"], ["#dcfce7", "#166534"]], AV = ["#7c3aed", "#db2777", "#0891b2", "#ea580c"];
  const cols = X.kpi.map((t, i) => { const l = el("div"), n = el("span", "", "0"); vb.append(add(el("section"), add(el("h4", "c" + i), t + " ", n), l)); return { l, n }; });
  const count = () => { const n = cols.map((c) => c.l.children.length); n.forEach((v, i) => { cols[i].n.textContent = v; K[i].textContent = v; }); fill.style.width = (100 * n[2]) / Math.max(1, n[0] + n[1] + n[2]) + "%"; };
  let id = 0; const card = (t, at, hot) => {
    const k = el("button", "v-k"), n = id++, tg = el("em", "", hot ? u.urg : o.T[1 + (n % 3)]), av = el("i", "", "ABCDEFGH"[n % 8]); av.style.background = AV[n % 4]; [tg.style.background, tg.style.color] = hot ? ["#fee2e2", "#b91c1c"] : TAG[n % 3]; const s = el("span", "", t); s.dir = "auto"; add(k, tg, s, add(el("small"), svg(IC.cal), fmt(days(n + 1)[n], { day: "numeric", month: "short" }), av));
    const nm = () => k.setAttribute("aria-label", t + ". " + X.kpi[at] + (at < 2 ? ". " + u.next : "")); nm(); k.onclick = () => { if (at > 1) return; cols[++at].l.prepend(k); k.classList.toggle("ok", at === 2); k.classList.remove("mv"); void k.offsetWidth; k.classList.add("mv"); nm(); count(); k.focus({ preventScroll: true }); }; cols[at].l.append(k); return k;
  };
  d.t.forEach((t, i) => card(t, i === 1 ? 1 : 0, !i)); card(o.T[2], 1); card(o.T[3], 2).classList.add("ok"); count();
  const D = days(5), H = ["09:00", "10:30", "14:00", "16:00"]; vs.append(el("span")); D.forEach((x) => vs.append(add(el("b"), el("small", "", fmt(x, { weekday: "short" })), fmt(x, { day: "numeric" }))));
  H.forEach((h, r) => { vs.append(el("small", "v-hr", h)); D.forEach((x, k) => { const e = el("button"), put = (t, i) => { e.className = "f"; e.textContent = t; e.style.background = ["#2563eb", "#16a34a", "#d97706", "#9333ea"][i % 4]; }; e.setAttribute("aria-label", fmt(x, { weekday: "long" }) + " " + h); const s = (r * 5 + k * 3) % 7; if (s < 3) put(o.T[1 + s], s); else e.onclick = () => { if (!e.className) { put(X.ev, 3); e.classList.add("mv"); } }; vs.append(e); }); });
  const wrap = el("div", "v-sw"); add(wrap, el("p", "v-hint", X.slot), vs); const swap = show; tabs.forEach((e, i) => { e.onclick = () => { swap(i); wrap.hidden = !i; hb.hidden = !!i; fm.hidden = !!i; }; });
  const hb = el("p", "v-hint", u.hint), fm = entry(o, u.add, u.addb, (t) => { const k = card(t, 0); cols[0].l.prepend(k); k.classList.add("mv"); count(); });
  add(main, top, kp, bar, hb, vb, fm, wrap); add(b, side, main); show(0); wrap.hidden = true;
}

/* 4. an e-mail that turns into a table row, a calendar entry and a reply */
export function automation(o) {
  const { b, u, d } = o, X = u.x, [cl, su, tx, ty, de] = d.m, ml = el("article", "v-ml"), fl = el("div", "v-fl"), out = el("div", "v-out"), run = el("button", "v-cta", u.run), im = el("img"), av = el("span", "v-av", ini(cl)); im.src = o.img; im.alt = ""; out.setAttribute("aria-live", "polite");
  add(ml, el("h3", "", su), add(el("div", "v-fr"), av, add(el("p"), el("b", "", cl), el("small", "", "09:12"))), el("p", "", tx), add(el("div", "v-atc im-s"), im, add(el("span"), svg(IC.clip), X.att)), run);
  const N = [["mail", "#ea4335"], ["ai", "#7c3aed"], ["table", "#188038"], ["cal", "#1a73e8"], ["reply", "#f59e0b"]].map(([k, c], i) => { const n = add(el("div", "v-n"), svg(IC[k]), el("span", "", X.nodes[i])); n.style.setProperty("--n", c); fl.append(n); return n; });
  out.append(el("p", "v-hint", X.wait)); add(b, ml, add(el("div", "v-wf"), fl, out)); const lit = async (i) => { N[i].classList.add("go"); await wait(650); N[i].classList.replace("go", "ok"); };
  const box = (c, t, i) => { const e = add(el("div", "v-bx " + c), add(el("b"), svg(i), t)); out.append(e); return e; }, dy = days(3)[2];
  run.onclick = async () => {
    run.disabled = true; out.replaceChildren(); await lit(0); await lit(1); const s = box("t", X.tb, IC.table), g = el("table"), hr = el("tr"), r2 = el("tr", "new"); u.lab.forEach((t) => hr.append(el("th", "", t))); [ty, cl, de].forEach((t) => r2.append(el("td", "", t))); add(g, hr, r2); s.append(g); await lit(2);
    const k = box("c", X.cal, IC.cal); add(k, add(el("div", "v-ev"), add(el("p"), el("small", "", fmt(dy, { month: "short" })), el("strong", "", fmt(dy, { day: "numeric" }))), add(el("p"), el("b", "", ty), el("span", "", cl)))); await lit(3);
    const m = box("r", u.draft, IC.reply); m.append(el("p", "", u.reply.replace("{t}", ty.charAt(0).toLowerCase() + ty.slice(1)))); N[4].classList.add("go"); const ok = el("button", "v-cta", u.appr), hm = el("small", "", u.hum); add(m, ok, hm);
    ok.onclick = () => { N[4].classList.replace("go", "ok"); hm.remove(); ok.replaceWith(add(el("p", "v-done"), svg(IC.ok), u.sent)); };
  };
}

/* 5. a twelve-second 3D ad: photo, product in space, layers, end card */
export function film(o) {
  const { b, u, T } = o, X = u.x, bar = el("div", "v-fb"), ad = el("div", "v-ad im-s"), q = (c, ...k) => add(el("div", c), ...k), im = () => { const i = el("img"); i.src = o.img; i.alt = ""; return i; };
  const bg = add(el("div", "a-bg"), im()), col = el("div", "a-co"), st = el("div", "a-st"), dash = el("div", "a-d"), ph = el("div", "a-p"), hd = el("p", "a-h"), end = q("a-e", logo(o), el("b", "", o.co), el("p", "", u.ad[3]), el("span", "a-btn", u.adc)), tl = el("i", "a-t"); ad.setAttribute("role", "img"); ad.setAttribute("aria-label", u.ad.join(" "));
  const bars = q("a-bars"), B = [34, 48, 41, 60, 55, 74, 92].map((h) => { const i = el("i"); bars.append(i); return [i, h]; }), L = [q("a-hero", im(), el("b", "", T[0])), q("a-side", logo(o), el("i"), el("i"), el("i"), el("i")), q("a-ch", el("small", "", X.ad2), bars), q("a-l", ...T.slice(1).map((t) => q("", el("i"), el("span", "", t))))];
  add(dash, ...L); add(ph, q("a-ps", im(), el("b", "", o.co), el("span", "", T[1]), el("span", "", T[2]), el("em", "", u.book))); const f1 = q("a-f one", svg(IC.ok), el("span", "", X.conf)), f2 = q("a-f two", svg(IC.cal), el("span", "", fmt(days(2)[1], { weekday: "long", day: "numeric", month: "long" }))); add(st, dash, ph, f1, f2); add(ad, bg, col, st, hd, end, tl);
  const c01 = (v) => Math.max(0, Math.min(1, v)), io = (v) => { v = c01(v); return v * v * (3 - 2 * v); }, bk = (v) => { v = c01(v) - 1; return 1 + 2.3 * v * v * v + 1.3 * v * v; }; let t = RM ? 7.2 : 0, on = !RM, last = 0, said = -1, tall = false;
  const paint = () => {
    const sc = Math.min(2, Math.floor(t / 3)), v = t - sc * 3, i1 = bk((t - 2.9) / 1.3), i2 = bk((t - 3.5) / 1.2), op = io((t - 6) / 0.9) * (1 - io((t - 8.4) / 0.6)), ex = io((t - 8.9) / 0.7);
    bg.style.transform = `scale(${1.25 - 0.018 * t})`; col.style.clipPath = `polygon(${120 - 150 * io((t - 2.7) / 0.8)}% 0,150% 0,150% 100%,${100 - 150 * io((t - 2.7) / 0.8)}% 100%)`; col.style.opacity = 1 - 0.22 * ex;
    st.style.transform = `translateY(${ex * -6}em) scale(${1 - 0.45 * ex}) rotateX(${16 - 5 * Math.sin(t * 0.5)}deg) rotateY(${(RTL ? -1 : 1) * (-30 + 34 * io((t - 3) / 6))}deg) rotateZ(${2 - 2 * io((t - 4) / 4)}deg)`; st.style.opacity = c01((t - 2.8) * 3) * (1 - ex);
    dash.style.transform = `translate3d(0,${(1 - i1) * 46}em,${(1 - i1) * -40}em) rotateX(${(1 - i1) * 70}deg)`; L.forEach((e, i) => { e.style.transform = `translateZ(${1 + op * (2 + i * 3)}em)`; });
    ph.style.transform = `translate3d(${(1 - i2) * 60}em,0,${9 + op * 5}em) rotateY(${(1 - i2) * 200 + 10 * Math.sin(t)}deg)`; B.forEach(([i, h], k) => { i.style.height = h * io((t - 4 - k * 0.09) / 0.9) + "%"; });
    [f1, f2].forEach((f, i) => { const z = bk((t - 5 - i * 0.5) / 0.6); f.style.transform = `translate3d(0,${Math.sin(t * 1.6 + i * 2) * 0.6}em,${12 + i * 3 + op * 3}em) scale(${Math.max(0, z)})`; });
    if (t < 9 && said !== sc) { said = sc; hd.textContent = u.ad[sc]; } const a = io((v - 0.15) / 0.5) * (1 - io((v - 2.65) / 0.3)); hd.style.opacity = t < 9 ? a : 0; hd.style.transform = `translateY(${(1 - io((v - 0.15) / 0.5)) * 2}em)`; hd.classList.toggle("big", sc === 0 && t < 9);
    const z = bk((t - 9.3) / 0.7); end.style.opacity = c01((t - 9.3) * 3); end.style.transform = `scale(${0.7 + 0.3 * z})`; end.lastChild.style.transform = `scale(${Math.max(0, bk((t - 10) / 0.5)) * (1 + 0.03 * Math.sin(t * 5))})`; tl.style.transform = `scaleX(${t / 12})`;
  };
  const tick = (n) => { if (!on || !ad.isConnected) return; if (last) t = (t + Math.min(0.1, (n - last) / 1000)) % 12; last = n; const r = ad.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) paint(); requestAnimationFrame(tick); };
  const F = u.fmt.map((n, i) => { const e = el("button", "", n); e.onclick = () => set(i); bar.append(e); return e; }), set = (i) => { tall = !!i; ad.classList.toggle("tall", tall); F.forEach((e, k) => e.setAttribute("aria-pressed", k === i)); if (!RM) t = 0; said = -1; paint(); };
  const pp = el("button", "", on ? u.pause : u.play); pp.onclick = () => { on = !on; pp.textContent = on ? u.pause : u.play; if (on) { last = 0; requestAnimationFrame(tick); } }; bar.append(pp); add(b, bar, ad); set(0); if (on) requestAnimationFrame(tick);
}
