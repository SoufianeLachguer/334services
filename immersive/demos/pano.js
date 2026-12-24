/* A real 360-degree photograph to look around in: drag, wheel, pinch, arrow keys. Shared by estate.js and stadium.js. Angles are radians: yaw 0 is the middle of the photograph, positive to the right; pitch up. */
import * as THREE from "three";
import { CALM, inout, failed } from "./ui.js";
export const rad = (d) => d * Math.PI / 180;
export function pano(st, { min = 38, max = 92, start = 75, onframe = () => {}, ontouch = () => {} }) {
  const cv = document.createElement("canvas"); st.prepend(cv); let G; try { G = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: "high-performance" }); } catch (e) { failed(); throw e; }
  G.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(75, 1, .1, 50); C.rotation.order = "YXZ";
  const U = { a: { value: null }, b: { value: null }, k: { value: 0 } }, fine = G.capabilities.maxTextureSize >= 8192 && innerWidth > 860 && !navigator.connection?.saveData;
  S.add(new THREE.Mesh(new THREE.SphereGeometry(10, 96, 64), new THREE.ShaderMaterial({ side: THREE.BackSide, depthTest: false, uniforms: U, vertexShader: "varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "uniform sampler2D a,b;uniform float k;varying vec3 v;void main(){vec3 d=normalize(v);vec2 u=vec2(atan(d.x,-d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);vec4 p=textureLod(a,u,0.);if(k>0.)p=mix(p,textureLod(b,u,0.),k);gl_FragColor=vec4(p.rgb,1.);}" })));
  const tex = {}, get = (u) => (tex[u] ||= new Promise((ok, no) => new THREE.TextureLoader().load(u, (t) => { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; G.initTexture(t); ok(t); }, undefined, no)));
  let yaw = 0, pitch = 0, vy = 0, vp = 0, fov = start, fovT = start, raf = 0, W = 1, H = 1, last = 0, anim = null, held = false, cur = ""; const P = new Map(); let px = 0, py = 0, moved = 0, pinch = 0, far = 0; const v3 = new THREE.Vector3();
  const A = {
    cv, idle: !CALM, busy: false, get yaw() { return yaw; }, get pitch() { return pitch; }, load: (n) => get(n + ".webp"),
    need() { if (!raf) raf = requestAnimationFrame(tick); },
    /* where a direction falls on screen, or null when it is out of view */
    at(y, p) { v3.set(Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p)); const z = v3.clone().applyMatrix4(C.matrixWorldInverse).z; if (z > -.12) return null; v3.multiplyScalar(9).project(C); return [(v3.x + 1) / 2 * W, (1 - v3.y) / 2 * H, Math.abs(v3.x) < 1.05 && Math.abs(v3.y) < 1.05]; },
    look(y, p, f = fov) { anim = null; vy = vp = 0; yaw = y; pitch = p; fov = fovT = f; A.need(); },
    zoom(d) { fovT = Math.max(min, Math.min(max, fovT + d)); last = performance.now(); A.need(); },
    turn(y, p, f, ms = 900, end) { A.idle = false; vy = vp = 0; const y0 = yaw, p0 = pitch, f0 = fov, f1 = f || fovT, y1 = y + Math.round((yaw - y) / (2 * Math.PI)) * 2 * Math.PI; anim = { t0: performance.now(), ms: CALM ? 1 : ms, f: (k) => { const e = inout(k); yaw = y0 + (y1 - y0) * e; pitch = p0 + (p - p0) * e; fov = fovT = f0 + (f1 - f0) * e; }, end }; last = performance.now(); A.need(); },
    /* show another photograph: the first one at once, the next ones by walking in; then its sharper version where the screen deserves it */
    async show(n, to) {
      const t = await A.load(n); cur = n;
      if (!U.a.value) { U.a.value = t; A.look(rad(to[0]), rad(to[1]), start); }
      else { A.busy = true; const f0 = fov; U.b.value = t; await new Promise((ok) => { anim = { t0: performance.now(), ms: CALM ? 1 : 800, f: (q) => { U.k.value = Math.max(0, (q - .3) / .7); fov = fovT = f0 - (f0 - min - 8) * inout(Math.min(1, q * 1.15)); }, end: ok }; last = performance.now(); A.need(); }); U.a.value = t; U.k.value = 0; A.busy = false; yaw = rad(to[0]); pitch = rad(to[1]); fov = start - 8; fovT = start; A.need(); }
      if (fine) get(n + "-8k.webp").then((q) => { if (cur === n && !A.busy) { U.a.value = q; A.need(); } }).catch(() => {});
    },
  };
  const size = () => { W = st.clientWidth; H = st.clientHeight; G.setSize(W, H, false); C.aspect = W / H; A.need(); };
  function tick(n) {
    raf = 0; const dt = Math.min(.05, (n - last) / 1000); last = n; let go = false;
    if (anim) { const k = Math.min(1, (n - anim.t0) / anim.ms); anim.f(k); go = true; if (k >= 1) { const e = anim.end; anim = null; e && e(); } }
    else { if (Math.abs(vy) + Math.abs(vp) > .002) { yaw += vy * dt; pitch += vp * dt; const f = Math.exp(-dt * 4.5); vy *= f; vp *= f; go = true; } if (A.idle && !held && !document.hidden) { yaw += dt * .04; go = true; } }
    if (Math.abs(fovT - fov) > .05) { fov += (fovT - fov) * Math.min(1, dt * 9); go = true; }
    pitch = Math.max(-1.1, Math.min(1.1, pitch)); C.fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * (W / H < 1 ? 1.12 : Math.min(1, 1.6 / (W / H)))) * 180 / Math.PI; C.rotation.set(pitch, -yaw, 0); C.updateProjectionMatrix(); C.updateMatrixWorld(); if (U.a.value) { G.render(S, C); onframe(); } if (go) A.need();
  }
  cv.addEventListener("pointerdown", (e) => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); held = true; far = 0; A.idle = false; if (!A.busy) anim = null; vy = vp = 0; px = e.clientX; py = e.clientY; moved = performance.now(); pinch = 0; ontouch(); });
  cv.addEventListener("pointermove", (e) => { if (!P.has(e.pointerId)) return; P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 2) { far = 99; const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) fovT = Math.max(min, Math.min(max, fovT * pinch / d)); pinch = d; px = e.clientX; py = e.clientY; A.need(); return; }
    if (A.busy) return; const s = C.fov * Math.PI / 180 / H, dx = (e.clientX - px) * s, dy = (e.clientY - py) * s, n = performance.now(), q = Math.max(8, n - moved) / 1000; far += Math.abs(e.clientX - px) + Math.abs(e.clientY - py); px = e.clientX; py = e.clientY; moved = n; yaw -= dx; pitch += dy; vy = vy * .6 - dx / q * .4; vp = vp * .6 + dy / q * .4; A.need(); });
  const up = (e) => { P.delete(e.pointerId); held = P.size > 0; pinch = 0; if (performance.now() - moved > 90 || CALM) vy = vp = 0; vy = Math.max(-4, Math.min(4, vy)); last = performance.now(); A.need(); }; cv.addEventListener("pointerup", (e) => { up(e); if (far < 6 && A.ontap) { const r = cv.getBoundingClientRect(); A.ontap(e.clientX - r.left, e.clientY - r.top); } }); cv.addEventListener("pointercancel", up);
  cv.addEventListener("wheel", (e) => { e.preventDefault(); A.zoom(e.deltaY * .04); }, { passive: false });
  addEventListener("keydown", (e) => { if (document.querySelector("dialog[open]") || /INPUT|SELECT/.test(e.target.tagName)) return; const s = .16; if (e.key === "ArrowLeft") yaw -= s; else if (e.key === "ArrowRight") yaw += s; else if (e.key === "ArrowUp") pitch += s; else if (e.key === "ArrowDown") pitch -= s; else return; A.idle = false; e.preventDefault(); A.need(); });
  new ResizeObserver(size).observe(st); document.addEventListener("visibilitychange", () => { last = performance.now(); A.need(); }); size(); return A;
}
