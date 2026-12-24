/* A real 360-degree photograph to look around in: drag, wheel, pinch, arrow keys. Shared by estate.js and stadium.js. Angles are radians: yaw 0 is the middle of the photograph, positive to the right; pitch up. */
import * as THREE from "three";
import { CALM, inout, failed } from "./ui.js";
export const rad = (d) => d * Math.PI / 180;
export function pano(st, { min = 38, max = 92, start = 75, sharp = true, onframe = () => {}, ontouch = () => {} }) {
  const cv = document.createElement("canvas"); st.prepend(cv); let G; try { G = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: "high-performance" }); } catch (e) { failed(); throw e; }
  G.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(75, 1, .1, 50); C.rotation.order = "YXZ";
  const U = { a: { value: null }, b: { value: null }, k: { value: 0 }, door: { value: new THREE.Vector4() }, o: { value: 0 }, c: { value: new THREE.Vector4() }, m: { value: 1 } }, fine = G.capabilities.maxTextureSize >= 8192 && innerWidth > 860 && !navigator.connection?.saveData;
  S.add(new THREE.Mesh(new THREE.SphereGeometry(10, 96, 64), new THREE.ShaderMaterial({ side: THREE.BackSide, depthTest: false, uniforms: U, vertexShader: "varying vec3 v;varying vec3 q;void main(){v=position;vec4 e=modelViewMatrix*vec4(position,1.);q=e.xyz;gl_Position=projectionMatrix*e;}",
    fragmentShader: "uniform sampler2D a,b;uniform float k,o,m;uniform vec4 door,c;varying vec3 v,q;vec2 at(vec3 d){return vec2(atan(d.x,-d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);}void main(){vec2 u=at(normalize(v));vec2 w=(u-door.xy)/door.zw;float s=abs(w.x);vec4 p;if(o>0.&&s<1.&&abs(w.y)<1.){if(s<o){vec2 r=q.xy/-q.z*m;vec3 e=normalize(vec3(r.x,r.y,-1.));e=vec3(e.x,e.y*c.z-e.z*c.w,e.y*c.w+e.z*c.z);p=textureLod(b,at(vec3(e.x*c.x-e.z*c.y,e.y,e.x*c.y+e.z*c.x)),0.);p.rgb*=mix(.55,1.,smoothstep(0.,.9,o));}else{float g=(s-o)/max(.001,1.-o);p=textureLod(a,vec2(door.x+sign(w.x)*g*door.z,u.y),0.);p.rgb*=1.-.45*o*(1.-g);}}else p=textureLod(a,u,0.);if(k>0.)p=mix(p,textureLod(b,u,0.),k);gl_FragColor=vec4(p.rgb,1.);}" })));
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
    async show(n, to, door) {
      const t = await A.load(n); cur = n;
      /* through a real door of the photograph, [left, right, bottom, top] in degrees: its leaves fold aside on the next room, then the camera goes through */
      if (door && U.a.value) {
        A.busy = true; const [l, r, b, u] = door, y0 = yaw, p0 = pitch, f0 = fov, Y = rad((l + r) / 2), y1 = Y + Math.round((yaw - Y) / (2 * Math.PI)) * 2 * Math.PI, p1 = rad((b + u) / 2), y2 = rad(to[0]), p2 = rad(to[1]), f1 = (u - b) * 1.7, f2 = Math.min(u - b, (r - l) / (W / H)) * .55;
        U.b.value = t; U.door.value.set((l + r) / 720 + .5, (b + u) / 360 + .5, (r - l) / 720, (u - b) / 360); U.c.value.set(Math.cos(y2), Math.sin(y2), Math.cos(p2), Math.sin(p2));
        const step = (a, z, k) => inout(Math.max(0, Math.min(1, (k - a) / (z - a))));
        await new Promise((ok) => { anim = { t0: performance.now(), ms: CALM ? 1 : 3400, f: (k) => { const e = step(0, .5, k); yaw = y0 + (y1 - y0) * e; pitch = p0 + (p1 - p0) * e; const g = step(.62, 1, k); fov = fovT = Math.exp(Math.log(f0) * (1 - e) + Math.log(f1) * e + (Math.log(f2) - Math.log(f1)) * g); U.o.value = Math.min(.94, step(.42, .8, k)); U.m.value = Math.tan(lens(start) / 2) / Math.tan(lens(fov) / 2); }, end: ok }; last = performance.now(); A.need(); });
        U.a.value = t; U.o.value = 0; A.busy = false; A.look(y2, p2, start);
      } else if (!U.a.value) { U.a.value = t; A.look(rad(to[0]), rad(to[1]), start); }
      else { A.busy = true; const f0 = fov; U.b.value = t; await new Promise((ok) => { anim = { t0: performance.now(), ms: CALM ? 1 : 800, f: (q) => { U.k.value = Math.max(0, (q - .3) / .7); fov = fovT = f0 - (f0 - min - 8) * inout(Math.min(1, q * 1.15)); }, end: ok }; last = performance.now(); A.need(); }); U.a.value = t; U.k.value = 0; A.busy = false; yaw = rad(to[0]); pitch = rad(to[1]); fov = start - 8; fovT = start; A.need(); }
      if (sharp && fine) get(n + "-8k.webp").then((q) => { if (cur === n && !A.busy) { U.a.value = q; A.need(); } }).catch(() => {});
    },
  };
  /* turn the phone, the view turns with it (iPhone asks for permission first). Gives false when the phone has no such sensor or says no. */
  A.sense = async () => {
    const D = window.DeviceOrientationEvent; if (!D) return false; if (D.requestPermission) { try { if (await D.requestPermission() !== "granted") return false; } catch (e) { return false; } }
    const e = new THREE.Euler(), q = new THREE.Quaternion(), back = new THREE.Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2), z = new THREE.Vector3(0, 0, 1), r = new THREE.Quaternion(), f = new THREE.Vector3(); let y0 = null, on = false;
    addEventListener("deviceorientation", (o) => {
      if (o.alpha == null || held || A.busy || anim) { y0 = null; return; } on = true; A.idle = false;
      e.set(rad(o.beta), rad(o.alpha), -rad(o.gamma), "YXZ"); q.setFromEuler(e).multiply(back).multiply(r.setFromAxisAngle(z, -rad(screen.orientation?.angle || 0))); f.set(0, 0, -1).applyQuaternion(q);
      const y = Math.atan2(f.x, -f.z); if (y0 == null) y0 = yaw - y; vy = vp = 0; yaw = y + y0; pitch = Math.asin(Math.max(-1, Math.min(1, f.y))); A.need();
    });
    await new Promise((ok) => setTimeout(ok, 700)); return on;
  };
  const size = () => { W = st.clientWidth; H = st.clientHeight; G.setSize(W, H, false); C.aspect = W / H; A.need(); };
  const lens = (f) => 2 * Math.atan(Math.tan(f * Math.PI / 360) * (W / H < 1 ? 1.12 : Math.min(1, 1.6 / (W / H))));
  function tick(n) {
    raf = 0; const dt = Math.min(.05, (n - last) / 1000); last = n; let go = false;
    if (anim) { const k = Math.min(1, (n - anim.t0) / anim.ms); anim.f(k); go = true; if (k >= 1) { const e = anim.end; anim = null; e && e(); } }
    else { if (Math.abs(vy) + Math.abs(vp) > .002) { yaw += vy * dt; pitch += vp * dt; const f = Math.exp(-dt * 4.5); vy *= f; vp *= f; go = true; } if (A.idle && !held && !document.hidden) { yaw += dt * .04; go = true; } }
    if (Math.abs(fovT - fov) > .05) { fov += (fovT - fov) * Math.min(1, dt * 9); go = true; }
    pitch = Math.max(-1.1, Math.min(1.1, pitch)); C.fov = lens(fov) * 180 / Math.PI; C.rotation.set(pitch, -yaw, 0); C.updateProjectionMatrix(); C.updateMatrixWorld(); if (U.a.value) { G.render(S, C); onframe(); } if (go) A.need();
  }
  cv.addEventListener("pointerdown", (e) => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); held = true; far = 0; A.idle = false; if (!A.busy) anim = null; vy = vp = 0; px = e.clientX; py = e.clientY; moved = performance.now(); pinch = 0; ontouch(); });
  cv.addEventListener("pointermove", (e) => { if (!P.has(e.pointerId)) return; P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 2) { far = 99; const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) fovT = Math.max(min, Math.min(max, fovT * pinch / d)); pinch = d; px = e.clientX; py = e.clientY; A.need(); return; }
    if (A.busy) return; const s = C.fov * Math.PI / 180 / H, dx = (e.clientX - px) * s, dy = (e.clientY - py) * s, n = performance.now(), q = Math.max(8, n - moved) / 1000; far += Math.abs(e.clientX - px) + Math.abs(e.clientY - py); px = e.clientX; py = e.clientY; moved = n; yaw -= dx; pitch += dy; vy = vy * .6 - dx / q * .4; vp = vp * .6 + dy / q * .4; A.need(); });
  const up = (e) => { P.delete(e.pointerId); held = P.size > 0; pinch = 0; if (performance.now() - moved > 90 || CALM) vy = vp = 0; vy = Math.max(-4, Math.min(4, vy)); last = performance.now(); A.need(); }; cv.addEventListener("pointerup", (e) => { up(e); if (far < 6 && A.ontap) { const r = cv.getBoundingClientRect(); A.ontap(e.clientX - r.left, e.clientY - r.top); } }); cv.addEventListener("pointercancel", up);
  cv.addEventListener("wheel", (e) => { e.preventDefault(); A.zoom(e.deltaY * .04); }, { passive: false });
  addEventListener("keydown", (e) => { if (document.querySelector("dialog[open]") || /INPUT|SELECT/.test(e.target.tagName)) return; const s = .16; if (e.key === "ArrowLeft") yaw -= s; else if (e.key === "ArrowRight") yaw += s; else if (e.key === "ArrowUp") pitch += s; else if (e.key === "ArrowDown") pitch -= s; else return; A.idle = false; e.preventDefault(); A.need(); });
  new ResizeObserver(size).observe(st); document.addEventListener("visibilitychange", () => { last = performance.now(); A.need(); }); size(); return A;
}
