/* A twelve-second 3D ad drawn on a 2D canvas: scattered tiles, the interface assembles, turns, then the call to action.
   Used by the demo screens and by the simulation, in landscape or vertical. */
const NV = "#172a39", CR = "#e9e4e0", CO = "#fc563c", MD = "#2c4a63", WH = "#ffffff";
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), io = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, back = (x) => { x = clamp(x) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x; };
export const AD_LEN = 12;
export function drawAd(c, X, Y, W, H, time, o) {
  const t = ((time % AD_LEN) + AD_LEN) % AD_LEN, sc = Math.min(3, Math.floor(t / 3)), u = t - sc * 3, tall = H > W, S = tall ? W / 560 : Math.min(W / 1280, H / 640);
  c.save(); c.beginPath(); c.rect(X, Y, W, H); c.clip(); c.translate(X, Y);
  /* two grounds: a cream sheet slides over the navy one when the product appears */
  c.fillStyle = NV; c.fillRect(0, 0, W, H); const k = io((t - 2.8) / 0.7); if (k > 0) { c.fillStyle = CR; c.beginPath(); c.moveTo(W * (1.25 - 1.5 * k), 0); c.lineTo(W, 0); c.lineTo(W, H); c.lineTo(W * (1 - 1.5 * k), H); c.fill(); }
  const cta = io((t - 9) / 0.7); if (cta > 0) { c.fillStyle = NV; c.beginPath(); c.arc(W * (tall ? 0.5 : 0.3), H * (tall ? 0.3 : 0.5), cta * Math.hypot(W, H), 0, 6.3); c.fill(); }
  /* interface, in layers */
  const join = back((t - 2.9) / 1.5), open = io((t - 6) / 0.8) * (1 - io((t - 8.3) / 0.7)), yaw = -0.62 + 0.34 * Math.sin(t * 0.62 - 1.2) + cta * 0.25, pit = 0.34 - 0.1 * Math.sin(t * 0.5), f = 1500;
  const cx = W * (tall ? 0.5 : 0.7), cy = H * (tall ? 0.63 : 0.53), z0 = S * (tall ? 0.8 : 0.95) * (1 - 0.1 * cta), cy_ = Math.cos(yaw), sy_ = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
  const P = (x, y, z) => { const a = x * cy_ + z * sy_, b = -x * sy_ + z * cy_, d = y * cp - b * sp, e = y * sp + b * cp, q = f / (f - e); return [cx + a * q * z0, cy + d * q * z0]; };
  const poly = (l, col) => { c.fillStyle = col; c.beginPath(); l.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fill(); };
  const slab = (x, y, w, h, z, th, col, side, i) => {
    const j = 1 - join, r = Math.sin(i * 12.9) , q = Math.cos(i * 7.3); const m = 1 - 0.62 * clamp(j); x = x * (1 - 0.5 * clamp(j)) + j * (r * 230 + 40); y = y * (1 - 0.6 * clamp(j)) + j * (q * (tall ? 150 : 190) + (tall ? 70 : 0)) + j * Math.sin(t * 1.4 + i) * 16; w *= m; h *= m; z += j * (Math.sin(i * 4.1) * 380) + open * i * 26;
    const F = [P(x, y, z), P(x + w, y, z), P(x + w, y + h, z), P(x, y + h, z)], B = [P(x, y, z - th), P(x + w, y, z - th), P(x + w, y + h, z - th), P(x, y + h, z - th)];
    poly([F[3], F[2], B[2], B[3]], side); poly([F[1], F[2], B[2], B[1]], side); poly([F[0], F[3], B[3], B[0]], side); poly(F, col);
    return (a, b, ww, hh, cl) => { a *= m; b *= m; ww *= m; hh *= m; poly([P(x + a, y + b, z + 1), P(x + a + ww, y + b, z + 1), P(x + a + ww, y + b + hh, z + 1), P(x + a, y + b + hh, z + 1)], cl); };
  };
  const g = io((t - 4.2) / 1.6);
  if (join > 0.6 && !cta) poly([P(-300, 240, -90), P(330, 240, -90), P(330, 270, 160), P(-300, 270, 160)], "rgba(23,42,57,.12)");
  const m = slab(-320, -210, 640, 420, 0, 26, WH, "#b9b2ad", 0); m(-0, 0, 640, 44, NV); [0, 1, 2].forEach((i) => m(18 + i * 22, 16, 12, 12, i ? CR : CO));
  const s = slab(-300, -146, 130, 336, 14, 8, NV, "#0e1c27", 1); for (let i = 0; i < 5; i++) s(18, 24 + i * 44, i === 1 ? 94 : 70, 14, i === 1 ? CO : MD);
  for (let i = 0; i < 3; i++) { const q = slab(-150 + i * 153, -146, 138, 92, 16, 8, i === 1 ? CO : CR, i === 1 ? "#c23f29" : "#b9b2ad", 2 + i); q(16, 18, 60, 10, i === 1 ? NV : "#8f979c"); q(16, 44, 34 + 66 * g * (0.55 + 0.2 * i), 26, NV); }
  const b = slab(-150, -36, 444, 226, 16, 8, CR, "#b9b2ad", 5); for (let i = 0; i < 9; i++) { const h = (46 + ((i * 41) % 70) + i * 9) * g; b(22 + i * 46, 204 - h, 30, h, i === 7 ? CO : NV); }
  /* headline */
  const dark = sc === 0 || sc === 3, x0 = tall ? W * 0.08 : W * 0.06, mw = tall ? W * 0.84 : W * 0.37; let fs = (tall ? 58 : 66) * S; const font = (z) => { c.font = `700 ${z}px "Unbounded","Noto Kufi Arabic",system-ui,sans-serif`; };
  const lay = () => { font(fs); const L = []; let l = ""; for (const w of o.lines[sc].split(" ")) { const n = l ? l + " " + w : w; if (c.measureText(n).width > mw && l) { L.push(l); l = w; } else l = n; } L.push(l); return L; };
  let L = lay(); while ((L.length > 4 || L.some((l) => c.measureText(l).width > mw)) && fs > 12) { fs *= 0.92; L = lay(); }
  const lh = fs * 1.2, ty = tall ? H * 0.12 : H * 0.5 - (L.length * lh) / 2 + fs * 0.3, out = sc === 3 ? 0 : io((u - 2.6) / 0.4); c.textAlign = o.rtl ? "right" : "left"; c.direction = o.rtl ? "rtl" : "ltr";
  L.forEach((l, i) => { const a = io((u - 0.25 - i * 0.12) / 0.5); c.save(); c.beginPath(); c.rect(0, ty + (i - 1) * lh + fs * 0.05, W, lh * 1.2); c.clip(); c.globalAlpha = 1 - out; c.fillStyle = dark ? CR : NV; c.fillText(l, o.rtl ? x0 + mw : x0, ty + i * lh + (1 - a) * lh * 1.2); c.restore(); });
  if (sc === 3) { const a = back((u - 0.8) / 0.6); if (a > 0) { font(fs * 0.44); const w = c.measureText(o.cta).width + fs * 1.1, h = fs * 1.15, x = (o.rtl ? x0 + mw - w : x0) + w / 2, y = ty + (L.length - 0.35) * lh + h / 2; c.save(); c.translate(x, y); c.scale(a, a); c.fillStyle = CO; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h / 2); c.fill(); c.fillStyle = NV; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(o.cta, 0, fs * 0.03); c.restore(); } }
  c.fillStyle = "rgba(127,140,148,.35)"; c.fillRect(0, H - 6 * S, W, 6 * S); c.fillStyle = CO; c.fillRect(0, H - 6 * S, (W * t) / AD_LEN, 6 * S);
  c.restore(); c.textAlign = "left"; c.direction = "inherit"; c.textBaseline = "alphabetic";
}
