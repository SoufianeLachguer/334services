import * as THREE from "three";
export { THREE };
export const RM = matchMedia("(prefers-reduced-motion: reduce)").matches, RTL = document.documentElement.dir === "rtl";
export const FONT = document.documentElement.lang === "ar" ? '"Noto Kufi Arabic", sans-serif' : '"Mona Sans", sans-serif';
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
export const io = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }, out = (x) => 1 - Math.pow(1 - clamp(x), 4), seg = (t, a, b) => clamp((t - a) / (b - a));
export const h = (t, c, ...k) => { const e = document.createElement(t); if (c) e.className = c; if (t === "button") e.type = "button"; k.flat().forEach((x) => x != null && e.append(x)); return e; };
export function rand(a) { return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; }
/* a drawing used as a texture */
export function tex(w, H, draw) { const c = document.createElement("canvas"); c.width = w; c.height = H; const g = c.getContext("2d"); if (RTL) g.direction = "rtl"; draw(g, w, H); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.redraw = (f) => { g.clearRect(0, 0, w, H); f(g, w, H); t.needsUpdate = true; }; return t; }
/* photo studio: soft boxes around the object, for clean reflections on metal */
export function studio(R, boxes, wall = 0x0b0c0e) {
  const s = new THREE.Scene(); s.background = new THREE.Color(wall);
  boxes.forEach(([x, y, z, w, H, p, c = 0xffffff]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(p), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); });
  const g = new THREE.PMREMGenerator(R), e = g.fromScene(s, 0.015).texture; g.dispose(); return e;
}
/* renderer, size, loop that stops when nobody looks */
export function view(box, fov, frame) {
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }), S = new THREE.Scene(), C = new THREE.PerspectiveCamera(fov, 1, 0.1, 100); R.toneMapping = THREE.ACESFilmicToneMapping; R.domElement.setAttribute("aria-hidden", "true"); box.prepend(R.domElement);
  const V = { R, S, C, w: 1, h: 1, seen: true, on: false, t: 0, size: null }; let last = 0, raf = 0;
  const fit = () => { const w = box.clientWidth, H = box.clientHeight; if (!w || !H) return; V.w = w; V.h = H; R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.setSize(w, H); C.aspect = w / H; if (V.size) V.size(w, H); C.updateProjectionMatrix(); V.draw(0); };
  V.draw = (d) => { frame(d); R.render(S, C); };
  const loop = (n) => { raf = 0; if (!V.on || !V.seen || document.hidden) return; const d = Math.min(0.05, (n - last) / 1000 || 0.016); last = n; V.draw(d); raf = requestAnimationFrame(loop); };
  V.go = () => { V.on = true; if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }; V.see = (b) => { V.seen = b; if (b) V.go(); }; const ro = new ResizeObserver(fit); ro.observe(box); document.addEventListener("visibilitychange", V.vis = () => V.go());
  V.stop = () => { V.on = false; cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener("visibilitychange", V.vis); S.traverse((o) => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); }); }); R.dispose(); R.forceContextLoss(); R.domElement.remove(); }; V.fit = fit; return V;
}
