/* Loading plan of a container. Original heuristic: heavy goods first, each piece at the lowest and deepest free corner where it rests on something that can carry it; several orders are tried and the best plan is kept. Metres and kilograms; x = depth (0 at the closed end), y = height, z = width. */
const E = 1e-6, hit = (a, b) => a.x < b.x + b.l - E && b.x < a.x + a.l - E && a.y < b.y + b.h - E && b.y < a.y + a.h - E && a.z < b.z + b.w - E && b.z < a.z + a.w - E;
/* share of the base that rests on the floor or on pieces allowed to carry this one */
function rest(p, P, kg) { if (p.y < E) return 1; let s = 0; for (const b of P) if (Math.abs(b.y + b.h - p.y) < 1e-4) { const a = Math.max(0, Math.min(p.x + p.l, b.x + b.l) - Math.max(p.x, b.x)) * Math.max(0, Math.min(p.z + p.w, b.z + b.w) - Math.max(p.z, b.z)); if (a > E && b.top < kg) return 0; s += a; } return s / (p.l * p.w); }
const ORDER = [(a, b) => b.kg - a.kg || b.v - a.v, (a, b) => b.v - a.v || b.kg - a.kg, (a, b) => b.h - a.h || b.v - a.v], SCORE = [(p) => [p.x + p.l, p.y, p.z], (p) => [p.y, p.x, p.z], (p) => [Math.round((p.x + p.l) * 1.2), p.y, p.x, p.z]];
const less = (a, b) => { for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 1e-5) return a[i] < b[i]; return false; };
function run(C, items, score) {
  const P = [], out = []; let kg = 0, pts = [[0, 0, 0]]; const full = new Set();
  for (const it of items) {
    if (full.has(it.k) || kg + it.kg > C.max) { out.push(it.k); continue; } let best = null, bs;
    for (const [x, y, z] of pts) for (const r of it.w === it.l ? [0] : [0, 1]) {
      const p = { x, y, z, l: r ? it.w : it.l, w: r ? it.l : it.w, h: it.h }; if (p.x + p.l > C.l + E || p.y + p.h > C.h + E || p.z + p.w > C.w + E) continue;
      const s = score(p); if (best && !less(s, bs)) continue; if (P.some((b) => hit(p, b)) || rest(p, P, it.kg) < .85) continue; best = Object.assign(p, { r, k: it.k, kg: it.kg, top: it.top }); bs = s;
    }
    if (!best) { full.add(it.k); out.push(it.k); continue; } P.push(best); kg += it.kg;
    const { x, y, z, l, w, h } = best, add = [[x + l, y, z], [x, y, z + w], [x, y + h, z]];
    if (y > E) add.push([x + l, 0, z], [x, 0, z + w]); for (const b of P) { if (b === best) continue; if (Math.abs(b.y - y) < E) add.push([x + l, y, b.z], [b.x, y, z + w]); }
    for (const a of add) if (!pts.some((q) => Math.abs(q[0] - a[0]) + Math.abs(q[1] - a[1]) + Math.abs(q[2] - a[2]) < 1e-4)) pts.push(a); pts = pts.filter((q) => !(q[0] >= x - E && q[0] < x + l - E && q[1] >= y - E && q[1] < y + h - E && q[2] >= z - E && q[2] < z + w - E));
  }
  return { P, out, kg };
}
/* the order in which the pieces enter: from the closed end to the door, never before what carries them, never behind what blocks the way */
function sequence(P) { const left = [...P], done = []; while (left.length) { left.sort((a, b) => a.x + a.l - b.x - b.l || a.y - b.y || a.z - b.z); const i = left.findIndex((p) => !left.some((b) => b !== p && Math.abs(b.y + b.h - p.y) < 1e-4 && b.x < p.x + p.l - E && p.x < b.x + b.l - E && b.z < p.z + p.w - E && p.z < b.z + b.w - E)); done.push(...left.splice(Math.max(0, i), 1)); } return done; }
export function pack(C, KIND, count) {
  const all = []; for (const k in count) for (let i = 0; i < count[k]; i++) all.push({ k, ...KIND[k], v: KIND[k].l * KIND[k].w * KIND[k].h }); let best = null;
  for (const o of ORDER) for (const s of SCORE) { const r = run(C, [...all].sort(o), s); r.vol = r.P.reduce((t, p) => t + p.l * p.w * p.h, 0) / (C.l * C.w * C.h); r.bal = r.kg ? r.P.reduce((t, p) => t + p.kg * (p.x + p.l / 2), 0) / r.kg / C.l - .5 : 0; r.score = r.vol * 10 - Math.max(0, Math.abs(r.bal) - .04) * 4; if (!best || r.score > best.score) best = r; }
  /* a load that does not reach the door is moved towards the middle, so that the weight stays centred */
  const end = Math.max(0, ...best.P.map((p) => p.x + p.l)), gap = Math.min(C.l - end, Math.max(0, -best.bal * C.l)); if (gap > .05) { best.P.forEach((p) => (p.x += gap)); best.bal += gap / C.l; } best.P = sequence(best.P); return best;
}
/* used by the tests: no overlap, nothing outside, nothing floating */
export const valid = (C, P) => P.every((p, i) => p.x > -E && p.y > -E && p.z > -E && p.x + p.l < C.l + 1e-4 && p.y + p.h < C.h + 1e-4 && p.z + p.w < C.w + 1e-4 && !P.some((b, j) => j > i && hit(p, b)) && rest(p, P, p.kg) >= .849);
