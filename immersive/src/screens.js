/* Screens of the MacBook and the iPhone: pictures of the simulations themselves (img/sc, made by immersive/shots.cjs), two per service, cross-faded. */
const NAMES = ["fde", "software", "responder", "predict", "automation", "site", "seo", "saas-3d"], LG = document.documentElement.lang || "en";
const css = document.querySelector('link[href*="imm.css"]:not([href*="fonts"])'), BASE = css ? new URL(".", css.href).href : "./";
const clamp = (v) => Math.max(0, Math.min(1, v));
export function makeScreens() {
  const cv = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }, dc = cv(1280, 800), mc = cv(390, 844), dx = dc.getContext("2d"), mx = mc.getContext("2d"), I = {}; let last = "";
  const get = (i, k) => { const id = i + k; if (!I[id] && NAMES[i]) { const m = new Image(); m.decoding = "async"; m.onload = () => { m.ok = true; last = ""; }; m.src = `${BASE}img/sc/${LG}-${NAMES[i]}-${k}.webp`; I[id] = m; } return I[id]; };
  return { dc, mc, draw(i, t) {
    const a = get(i, "a"), b = get(i, "b"), m = get(i, "m"), p = (t % 9) / 9, f = clamp((p - 0.42) * 14) * (1 - clamp((p - 0.93) * 14)), key = i + ":" + f.toFixed(2) + a.ok + b.ok + m.ok; if (key === last) return false; last = key;
    if (a.ok && b.ok && m.ok) { get(i + 1, "a"); get(i + 1, "b"); get(i + 1, "m"); }
    dx.fillStyle = mx.fillStyle = "#e6eaee"; dx.fillRect(0, 0, 1280, 800); mx.fillRect(0, 0, 390, 844); if (a.ok) dx.drawImage(a, 0, 0, 1280, 800); if (f > 0 && b.ok) { dx.globalAlpha = f; dx.drawImage(b, 0, 0, 1280, 800); dx.globalAlpha = 1; } if (m.ok) mx.drawImage(m, 0, 0, 390, 844); return true;
  } };
}
