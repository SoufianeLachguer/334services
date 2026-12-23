/* Animated device screens: drawn live on 2D canvases, no video file. Times are seconds since the service became active. */
import { drawAd } from "./ad.js";
const IV = "#e9e4e0", CO = "#9cc6e6", GR = "#bfc4c6", BG = "#172a39", PN = "#1f3649";
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (x) => 1 - Math.pow(1 - clamp(x), 3);
const seg = (t, a, d) => clamp((t - a) / d);

function rr(c, x, y, w, h, r, fill, stroke) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
}
function font(c, px, w = 500, f = "Mona Sans") { c.font = `${w} ${px}px "${f}", system-ui, sans-serif`; }
function wrap(c, text, x, y, maxW, lh, limit = 99) {
  const words = text.split(" "); let line = "", n = 0;
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (c.measureText(test).width > maxW && line) { c.fillText(line, x, y + n * lh); line = w; n++; if (n >= limit) return n; } else line = test;
  }
  c.fillText(line, x, y + n * lh); return n + 1;
}
function typed(s, t, t0, cps = 38) { return s.slice(0, Math.max(0, Math.floor((t - t0) * cps))); }
function bubble(c, text, x, y, w, me, a, fs, tx) {
  if (a <= 0) return 0;
  font(c, fs, 500); c.globalAlpha = a;
  c.fillStyle = me ? BG : IV;
  const lines = []; let line = ""; const maxW = w - fs * 1.6;
  for (const wd of text.split(" ")) { const t = line ? line + " " + wd : wd; if (c.measureText(t).width > maxW && line) { lines.push(line); line = wd } else line = t }
  lines.push(line);
  const h = lines.length * fs * 1.35 + fs * 1.1;
  const bx = me ? x + (tx - w) : x;
  rr(c, bx, y + (1 - a) * 14, w, h, fs * 0.9, me ? CO : "#2c4a63");
  c.fillStyle = me ? BG : IV;
  lines.forEach((l, i) => c.fillText(l, bx + fs * 0.8, y + (1 - a) * 14 + fs * 1.45 + i * fs * 1.35));
  c.globalAlpha = 1; return h + fs * 0.6;
}
function chip(c, text, x, y, fs, a, hot) {
  if (a <= 0) return 0; font(c, fs, 600); const w = c.measureText(text).width + fs * 1.6;
  c.globalAlpha = a; rr(c, x, y, w, fs * 2, fs, hot ? CO : "transparent", hot ? null : "rgba(233,228,224,.45)");
  c.fillStyle = hot ? BG : IV; c.fillText(text, x + fs * 0.8, y + fs * 1.35); c.globalAlpha = 1; return w + fs * 0.5;
}
function frame(c, W, H, title, T, mobile) {
  c.fillStyle = BG; c.fillRect(0, 0, W, H);
  const hh = mobile ? 96 : 64; c.fillStyle = PN; c.fillRect(0, 0, W, hh);
  ["#fc563c", "#bfc4c6", "#e9e4e0"].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.arc(mobile ? 28 + i * 20 : 34 + i * 26, hh / 2 + (mobile ? 16 : 0), mobile ? 5 : 7, 0, 6.3); c.fill() });
  font(c, mobile ? 22 : 24, 700); c.fillStyle = IV; c.fillText(title, mobile ? 100 : 130, hh / 2 + (mobile ? 24 : 8));
  font(c, mobile ? 15 : 16, 600); c.fillStyle = GR; const s = T("sim"); c.fillText(s, W - c.measureText(s).width - 22, H - 18);
}

const adText = (T) => ({ lines: [T("v_1"), T("v_2"), T("v_3"), T("v_4")], cta: T("v_c"), rtl: document.documentElement.dir === "rtl" });

/* ---- desktop 1280x800 ---- */
const D = [
  (c, W, H, t, T) => { // 1 documents Q&A
    frame(c, W, H, T("d_title"), T, false);
    let fz = 28; font(c, fz, 600); while (c.measureText(T("d_q")).width > 640 && fz > 14) font(c, --fz, 600); const q = typed(T("d_q"), t, 0.4, 42);
    if (q) { rr(c, W - 760, 110, 700, 76, 38, CO); c.fillStyle = BG; c.fillText(q, W - 730, 158) }
    const s = seg(t, 2.6, 0.5), s2 = seg(t, 4.4, 0.4);
    if (s > 0 && s2 < 1) { font(c, 22, 600); c.fillStyle = GR; c.fillText(T("d_search") + " " + ".".repeat(1 + Math.floor(t * 3) % 3), 80, 250); }
    for (let i = 0; i < 3; i++) { const a = seg(t, 3 + i * 0.4, 0.5); rr(c, 80 + i * 150, 275, 130 * a, 12, 6, "rgba(233,228,224,.25)"); }
    if (t > 4.4) { rr(c, 60, 320, 900, 190, 34, "#2c4a63"); font(c, 28, 500); c.fillStyle = IV; wrap(c, typed(T("d_a"), t, 4.6, 40), 96, 380, 830, 42, 3); }
    chip(c, T("d_s1"), 80, 560, 22, seg(t, 7.6, 0.4), true); chip(c, T("d_s2"), 80 + 400, 560, 22, seg(t, 8, 0.4), false);
  },
  (c, W, H, t, T) => { // 2 business app
    frame(c, W, H, T("a_title"), T, false);
    for (let i = 0; i < 6; i++) { rr(c, 40, 100 + i * 78, 220, 56, 14, i === 1 ? "#2c4a63" : PN) }
    font(c, 26, 700); c.fillStyle = IV; c.fillText(T("a_q"), 310, 130);
    [T("a_s1"), T("a_s2"), T("a_s3"), T("a_s4")].forEach((s, i) => {
      const a = ease(seg(t, 0.6 + i * 0.9, 0.5)), late = i === 2;
      c.globalAlpha = a; c.fillStyle = late ? CO : IV; c.beginPath(); c.arc(335, 200 + i * 62, 12, 0, 6.3); c.fill();
      font(c, 24, 600); c.fillText(s, 365, 209 + i * 62); c.globalAlpha = 1;
    });
    const n = Math.round(7 * ease(seg(t, 1, 1.6))); font(c, 190, 800, "Mona Sans"); c.fillStyle = CO; c.fillText(String(n), 790, 330);
    font(c, 24, 600); c.fillStyle = GR; c.fillText(T("a_late"), 790, 372);
    for (let i = 0; i < 10; i++) { const h = (40 + (i * 37) % 120) * ease(seg(t, 2 + i * 0.12, 0.8)); rr(c, 790 + i * 42, 640 - h, 30, h, 8, i === 6 ? CO : "rgba(233,228,224,.5)") }
    rr(c, 310, 470, 400, 110, 26, "#2c4a63"); font(c, 22, 600); c.fillStyle = IV; wrap(c, T("a_al"), 340, 515, 340, 30, 2);
    c.globalAlpha = seg(t, 6, 0.5); rr(c, 310, 470, 400, 110, 26, null, CO); c.globalAlpha = 1;
  },
  (c, W, H, t, T) => { // 3 assistant
    frame(c, W, H, "AI", T, false); let y = 110; const x = 70, w = 640;
    y += bubble(c, T("c_b1"), x, y, w, true, ease(seg(t, 0.4, 0.5)), 28, 1140);
    y += bubble(c, T("c_b2"), x, y, w, false, ease(seg(t, 2, 0.5)), 28, 1140);
    y += bubble(c, T("c_b3"), x, y, 520, true, ease(seg(t, 3.8, 0.5)), 28, 1140);
    y += bubble(c, T("c_b4"), x, y, w, false, ease(seg(t, 5.6, 0.5)), 28, 1140);
    chip(c, T("c_chip"), x, y + 10, 26, ease(seg(t, 7.2, 0.5)), true);
  },
  (c, W, H, t, T) => { // 4 forecast
    frame(c, W, H, T("f_title"), T, false);
    const x0 = 90, y0 = 640, gw = 1100, gh = 440;
    c.strokeStyle = "rgba(233,228,224,.2)"; c.lineWidth = 1.5; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x0, y0 - i * gh / 4); c.lineTo(x0 + gw, y0 - i * gh / 4); c.stroke() }
    const f = (i) => 0.45 + 0.18 * Math.sin(i * 0.5) + 0.08 * Math.sin(i * 1.9) + i * 0.004;
    const nh = 60, nf = 28, tot = nh + nf, px = (i) => x0 + (i / tot) * gw, py = (v) => y0 - v * gh * 1.2;
    const drawn = seg(t, 0.4, 3) * nh; c.strokeStyle = IV; c.lineWidth = 4; c.beginPath();
    for (let i = 0; i <= drawn; i++) { const X = px(i), Y = py(f(i)); i ? c.lineTo(X, Y) : c.moveTo(X, Y) } c.stroke();
    const fa = seg(t, 3.6, 2.4);
    if (fa > 0) {
      c.fillStyle = "rgba(252,86,60,.2)"; c.beginPath();
      for (let i = 0; i <= nf * fa; i++) { const k = nh + i; c.lineTo(px(k), py(f(k)) - 6 - i * 3.2) } for (let i = Math.floor(nf * fa); i >= 0; i--) { const k = nh + i; c.lineTo(px(k), py(f(k)) + 6 + i * 3.2) } c.fill();
      c.setLineDash([14, 12]); c.strokeStyle = CO; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= nf * fa; i++) { const k = nh + i; i ? c.lineTo(px(k), py(f(k))) : c.moveTo(px(k), py(f(k))) } c.stroke(); c.setLineDash([]);
    }
    font(c, 22, 600); c.fillStyle = GR; c.fillText(T("f_hist"), x0, y0 + 40); c.fillStyle = CO; c.fillText(T("f_next"), px(nh) + 20, y0 + 40);
    if (t > 6.4) chip(c, T("f_al"), 90, 110, 24, ease(seg(t, 6.4, 0.5)), true);
  },
  (c, W, H, t, T) => { // 5 automation
    frame(c, W, H, "n8n", T, false);
    const cards = [T("u1"), T("u2"), T("u3"), T("u4")];
    cards.forEach((s, i) => {
      const a = ease(seg(t, 0.5 + i * 1.3, 0.8)), x = 60 + i * 300, y = 260 + (1 - a) * 90;
      c.globalAlpha = a; rr(c, x, y, 250, 170, 32, "#2c4a63", i === 3 ? CO : "rgba(233,228,224,.25)");
      c.fillStyle = i === 3 ? CO : IV; c.beginPath(); c.arc(x + 44, y + 50, 16, 0, 6.3); c.fill();
      font(c, 24, 700); c.fillStyle = IV; wrap(c, s, x + 28, y + 118, 200, 30, 2); c.globalAlpha = 1;
      if (i < 3 && a > 0.9) { c.strokeStyle = CO; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 258, 345); c.lineTo(x + 292, 345); c.stroke(); c.beginPath(); c.moveTo(x + 282, 335); c.lineTo(x + 294, 345); c.lineTo(x + 282, 355); c.stroke() }
    });
    chip(c, T("u_ok"), 60, 560, 26, ease(seg(t, 6, 0.5)), false);
  },
  (c, W, H, t, T) => { // 6 website, panorama
    frame(c, W, H, T("w_title"), T, false);
    const off = -((t * 70) % 640);
    for (let k = 0; k < 3; k++) {
      const x = off + k * 640, rooms = [T("w_r1"), T("w_r2"), T("w_r3")];
      const g = c.createLinearGradient(x, 100, x + 640, 700); g.addColorStop(0, k % 2 ? "#2c4a63" : "#1f3649"); g.addColorStop(1, "#0e141c");
      c.fillStyle = g; c.fillRect(Math.max(0, x), 90, 640, 620);
      rr(c, x + 80, 190, 200, 260, 10, null, "rgba(233,228,224,.5)"); rr(c, x + 360, 250, 180, 300, 10, null, "rgba(252,86,60,.7)");
      font(c, 26, 700); c.fillStyle = IV; c.fillText(rooms[k], x + 70, 120);
    }
    c.fillStyle = BG; c.fillRect(0, 700, W, 100); c.fillRect(0, 0, 0, 0);
    bubble(c, T("w_q"), 560, 480, 560, true, ease(seg(t, 1.8, 0.5)), 26, 1180);
    bubble(c, T("w_a"), 560, 600, 560, false, ease(seg(t, 3.6, 0.5)), 26, 1180);
  },
  (c, W, H, t, T) => { // 7 SEO + AI answer
    frame(c, W, H, "SEO", T, false);
    rr(c, 50, 110, 570, 600, 30, PN); rr(c, 660, 110, 570, 600, 30, PN, CO);
    font(c, 26, 700); c.fillStyle = GR; c.fillText(T("s_c"), 80, 165); c.fillStyle = CO; c.fillText(T("s_ai"), 690, 165);
    font(c, 24, 600); c.fillStyle = IV; c.fillText(typed(T("s_q"), t, 0.3, 40), 80, 230);
    [T("s_r1"), T("s_r2"), T("s_r3")].forEach((r, i) => { const a = ease(seg(t, 1.6 + i * 0.5, 0.5)); c.globalAlpha = a; font(c, 24, 700); c.fillStyle = "#9fc0ff"; c.fillStyle = IV; c.fillText(r, 80, 310 + i * 100); rr(c, 80, 328 + i * 100, 360, 10, 5, "rgba(233,228,224,.25)"); c.globalAlpha = 1 });
    font(c, 25, 500); c.fillStyle = IV; wrap(c, typed(T("s_a"), t, 3.2, 38), 690, 235, 510, 38, 7);
    chip(c, T("s_src"), 690, 600, 20, ease(seg(t, 7.4, 0.5)), true);
  },
  (c, W, H, t, T) => { // 8 3D ad for a software product
    frame(c, W, H, T("v_t"), T, false); drawAd(c, 40, 90, W - 80, 660, t, adText(T));
  },
];

/* ---- phone 390x844 ---- */
const M = [
  (c, W, H, t, T) => { frame(c, W, H, T("d_title"), T, true); font(c, 20, 600); let y = 150; rr(c, 30, y, W - 60, 90, 28, CO); c.fillStyle = BG; wrap(c, typed(T("d_q"), t, 0.4, 36), 52, y + 34, W - 100, 26, 3); const a = ease(seg(t, 4, 0.5)); y = 270; if (a > 0) { c.globalAlpha = a; rr(c, 20, y, W - 60, 230, 26, "#2c4a63"); c.fillStyle = IV; font(c, 21, 500); wrap(c, typed(T("d_a"), t, 4.2, 36), 42, y + 40, W - 104, 29, 6); c.globalAlpha = 1 } chip(c, T("d_s1"), 24, 540, 17, seg(t, 7.4, 0.4), true) },
  (c, W, H, t, T) => { frame(c, W, H, T("a_title"), T, true); font(c, 24, 700); c.fillStyle = IV; c.fillText(T("a_q"), 28, 160); [T("a_s1"), T("a_s2"), T("a_s3"), T("a_s4")].forEach((s, i) => { const a = ease(seg(t, 0.5 + i * 0.9, 0.5)); c.globalAlpha = a; c.fillStyle = i === 2 ? CO : IV; c.beginPath(); c.arc(40, 220 + i * 56, 10, 0, 6.3); c.fill(); font(c, 21, 600); c.fillText(s, 66, 227 + i * 56); c.globalAlpha = 1 }); font(c, 130, 800, "Mona Sans"); c.fillStyle = CO; c.fillText(String(Math.round(7 * ease(seg(t, 1, 1.6)))), 28, 560); font(c, 20, 600); c.fillStyle = GR; c.fillText(T("a_late"), 28, 596) },
  (c, W, H, t, T) => { frame(c, W, H, "AI", T, true); let y = 130; y += bubble(c, T("c_b1"), 20, y, 290, true, ease(seg(t, 0.4, 0.5)), 20, 370); y += bubble(c, T("c_b2"), 20, y, 300, false, ease(seg(t, 2, 0.5)), 20, 370); y += bubble(c, T("c_b3"), 20, y, 250, true, ease(seg(t, 3.8, 0.5)), 20, 370); y += bubble(c, T("c_b4"), 20, y, 300, false, ease(seg(t, 5.6, 0.5)), 20, 370); chip(c, T("c_chip"), 24, y + 8, 18, ease(seg(t, 7.2, 0.5)), true) },
  (c, W, H, t, T) => { frame(c, W, H, T("f_title"), T, true); const x0 = 24, y0 = 520, gw = 340, gh = 260, f = (i) => .45 + .18 * Math.sin(i * .5) + .08 * Math.sin(i * 1.9) + i * .004, nh = 40, nf = 18, tot = nh + nf, px = (i) => x0 + i / tot * gw, py = (v) => y0 - v * gh * 1.2; c.strokeStyle = IV; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= seg(t, .4, 3) * nh; i++) { i ? c.lineTo(px(i), py(f(i))) : c.moveTo(px(i), py(f(i))) } c.stroke(); const fa = seg(t, 3.6, 2.4); if (fa > 0) { c.setLineDash([10, 8]); c.strokeStyle = CO; c.lineWidth = 4; c.beginPath(); for (let i = 0; i <= nf * fa; i++) { const k = nh + i; i ? c.lineTo(px(k), py(f(k))) : c.moveTo(px(k), py(f(k))) } c.stroke(); c.setLineDash([]) } font(c, 18, 600); c.fillStyle = CO; c.fillText(T("f_next"), x0, y0 + 36) },
  (c, W, H, t, T) => { frame(c, W, H, "n8n", T, true); [T("u1"), T("u2"), T("u3"), T("u4")].forEach((s, i) => { const a = ease(seg(t, .5 + i * 1.1, .7)); c.globalAlpha = a; rr(c, 30, 150 + i * 150 + (1 - a) * 50, W - 60, 116, 28, "#2c4a63", i === 3 ? CO : "rgba(233,228,224,.25)"); c.fillStyle = IV; font(c, 24, 700); c.fillText(s, 56, 218 + i * 150 + (1 - a) * 50); c.globalAlpha = 1 }) },
  (c, W, H, t, T) => { frame(c, W, H, T("w_title"), T, true); const off = -((t * 50) % 390); for (let k = 0; k < 3; k++) { const x = off + k * 390, g = c.createLinearGradient(x, 100, x + 390, 700); g.addColorStop(0, k % 2 ? "#2c4a63" : "#1f3649"); g.addColorStop(1, "#0e141c"); c.fillStyle = g; c.fillRect(Math.max(0, x), 100, 390, 560); rr(c, x + 50, 200, 120, 200, 10, null, "rgba(233,228,224,.5)"); rr(c, x + 220, 260, 110, 220, 10, null, "rgba(252,86,60,.7)") } bubble(c, T("w_q"), 70, 560, 290, true, ease(seg(t, 1.8, .5)), 19, 370); bubble(c, T("w_a"), 20, 660, 300, false, ease(seg(t, 3.6, .5)), 19, 370); c.fillStyle = BG; c.fillRect(0, 780, W, 64); font(c, 15, 600); c.fillStyle = GR; c.fillText(T("sim"), W - c.measureText(T("sim")).width - 22, H - 18) },
  (c, W, H, t, T) => { frame(c, W, H, "SEO", T, true); font(c, 20, 600); c.fillStyle = CO; c.fillText(T("s_ai"), 28, 150); rr(c, 20, 170, W - 40, 340, 26, PN, CO); c.fillStyle = IV; font(c, 21, 500); wrap(c, typed(T("s_a"), t, .5, 34), 42, 218, W - 84, 30, 9); chip(c, T("s_src"), 24, 540, 15, ease(seg(t, 7.4, .5)), true) },
  (c, W, H, t, T) => { drawAd(c, 0, 0, W, H, t, adText(T)); },
];

/* extras: scan-line reveal on every service change, moving cursor with click ripples, phone notification */
function wipe(c, W, H, t, v) {
  const k = clamp(t / 0.8); if (k >= 1) return; const e = ease(k);
  c.fillStyle = BG;
  if (v) { c.fillRect(0, H * e, W, H - H * e); } else { c.fillRect(W * e, 0, W - W * e, H); }
  const g = c.createLinearGradient(v ? 0 : W * e - 90, v ? H * e - 90 : 0, v ? 0 : W * e, v ? H * e : 0);
  g.addColorStop(0, "rgba(252,86,60,0)"); g.addColorStop(1, "rgba(252,86,60,.55)");
  c.fillStyle = g; if (v) c.fillRect(0, H * e - 90, W, 90); else c.fillRect(W * e - 90, 0, 90, H);
  c.fillStyle = CO; if (v) c.fillRect(0, H * e - 2, W, 4); else c.fillRect(W * e - 2, 0, 4, H);
}
function cursor(c, W, H, t, i) {
  if (t < 1) return;
  const x = W * (0.42 + 0.3 * Math.sin(t * 0.85 + i)), y = H * (0.5 + 0.2 * Math.sin(t * 0.66 + i * 2));
  const ph = (t * 0.4) % 1;
  if (ph < 0.35) { const r = 8 + ph * 140; c.strokeStyle = `rgba(252,86,60,${1 - ph / 0.35})`; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 6.3); c.stroke(); }
  c.save(); c.translate(x, y); c.fillStyle = IV; c.strokeStyle = BG; c.lineWidth = 2.5; c.beginPath();
  c.moveTo(0, 0); c.lineTo(0, 30); c.lineTo(8, 23); c.lineTo(14, 36); c.lineTo(20, 33); c.lineTo(14, 21); c.lineTo(24, 21); c.closePath(); c.stroke(); c.fill(); c.restore();
}
function toast(c, W, t) {
  const a = ease(seg(t, 3.4, 0.5)) * (1 - ease(seg(t, 6.4, 0.5))); if (a <= 0) return;
  const y = 14 + (1 - a) * -90; c.globalAlpha = Math.min(1, a * 1.4);
  rr(c, 18, y, W - 36, 74, 22, "rgba(36,50,68,.96)", "rgba(252,86,60,.7)");
  c.fillStyle = CO; c.beginPath(); c.arc(52, y + 37, 14, 0, 6.3); c.fill();
  rr(c, 82, y + 20, 160, 10, 5, "rgba(233,228,224,.8)"); rr(c, 82, y + 40, 220, 9, 4.5, "rgba(233,228,224,.35)"); c.globalAlpha = 1;
}
export function makeScreens(T) {
  const dc = document.createElement("canvas"); dc.width = 1280; dc.height = 800; const dx = dc.getContext("2d");
  const mc = document.createElement("canvas"); mc.width = 390; mc.height = 844; const mx = mc.getContext("2d");
  return {
    dc, mc,
    draw(i, t) {
      D[i](dx, 1280, 800, t, T); M[i](mx, 390, 844, t, T);
      if (i !== 7) { cursor(dx, 1280, 800, t, i); toast(mx, 390, t); } wipe(dx, 1280, 800, t, false); wipe(mx, 390, 844, t, true);
    },
  };
}
