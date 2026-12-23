/* A small 3D website for the simulations: the sector photo is a wall of tiles that bursts and settles into three offer cards,
   the company name stands in front in 3D blocks. mount(box, data) draws it; update(data) changes company or sector. */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const GX = 15, GY = 8, N = GX * GY, RM = matchMedia("(prefers-reduced-motion: reduce)").matches, RTL = document.documentElement.dir === "rtl";
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const rnd = ((a) => () => { a = (a * 16807) % 2147483647; return a / 2147483647; })(334);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };

export function mount(box, data, opt = {}) {
  const cv = el("canvas", "s3-c"), ui = el("div", "s3-u"), nav = el("div", "s3-n"), name = el("b"), h = el("p", "s3-h"), go = el("button", "s3-g"), tabs = [0, 1, 2, 3].map(() => el("button"));
  cv.setAttribute("aria-hidden", "true"); tabs.concat(go).forEach((b) => (b.type = "button")); nav.append(name, ...tabs); ui.append(nav, h, go); box.classList.add("s3"); box.replaceChildren(cv, ui);
  let R; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: "high-performance" }); } catch (_) { const im = el("img", "s3-c"); im.src = data.img; im.alt = ""; cv.replaceWith(im); }
  let st = 0, D = data, S, C, U, wall, word, balls, blocks = [], from = 0, k = 1, spin = 0, auto = !RM, stay = 0, t = 0, tx = 0, ty = 0, mx = 0, my = 0, seen = false, raf = 0, last = 0, tall = false, texId = 0;
  const label = () => { name.textContent = D.co; tabs.forEach((b, i) => { b.textContent = i ? D.T[i] : D.home; b.setAttribute("aria-pressed", i === st); }); h.textContent = D.T[st]; go.textContent = st ? D.book : D.disc; h.classList.remove("in"); void h.offsetWidth; h.classList.add("in"); box.style.setProperty("--b", D.w.c); box.style.setProperty("--b2", D.w.d); };
  const to = (i, user) => { if (user) { auto = false; stay = 0; } if (i === st) return; from = st; st = i; k = RM || !R ? 1 : 0; label(); draw(0); };
  tabs.forEach((b, i) => b.addEventListener("click", () => to(i, true))); go.addEventListener("click", () => to(st === 3 ? 0 : st + 1, true));
  if (!R) { label(); return { update(d) { D = { ...D, ...d }; label(); }, to, stop() {} }; }

  R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
  S = new THREE.Scene(); C = new THREE.PerspectiveCamera(32, 1, 0.1, 120);
  const pm = new THREE.PMREMGenerator(R); S.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; S.environmentIntensity = 0.7;
  const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(-6, 10, 12); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 9, bottom: -9, near: 1, far: 40 }); sun.shadow.radius = 6; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; S.add(sun);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), new THREE.ShadowMaterial({ opacity: 0.2 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -4.6; floor.receiveShadow = true; S.add(floor);

  /* photo wall: one instanced tile per piece of the photo */
  const face = new THREE.MeshPhysicalMaterial({ roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.25 }), edge = new THREE.MeshPhysicalMaterial({ roughness: 0.35, clearcoat: 0.6 }), rear = new THREE.MeshPhysicalMaterial({ roughness: 0.35, clearcoat: 0.6 });
  const crop = { value: new THREE.Vector4(1, 1, 0, 0) };
  face.onBeforeCompile = (s) => { s.uniforms.uC = crop; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 iU;uniform vec4 uC;").replace("#include <uv_vertex>", `#include <uv_vertex>\n#ifdef USE_MAP\nvMapUv=(uv+iU)/vec2(${GX}.,${GY}.)*uC.xy+uC.zw;\n#endif`); };
  const tg = new RoundedBoxGeometry(1, 1, 0.42, 2, 0.03), iu = new Float32Array(N * 2), P = [];
  for (let i = 0; i < N; i++) { const x = i % GX, y = Math.floor(i / GX); iu.set([x, y], i * 2); P.push({ x: x - (GX - 1) / 2, y: y - (GY - 1) / 2, c: Math.floor(x / 5), u: (x % 5) - 2, d: Math.hypot(x - 7, (y - 3.5) * 1.4) / 9, r: [rnd() * 2 - 1, rnd() * 2 - 1, rnd()], ax: new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() - 0.5).normalize() }); }
  tg.setAttribute("iU", new THREE.InstancedBufferAttribute(iu, 2)); wall = new THREE.InstancedMesh(tg, [edge, edge, edge, edge, face, rear], N); wall.castShadow = wall.receiveShadow = true; wall.frustumCulled = false; S.add(wall);
  const setPic = (src) => { const id = ++texId; new THREE.TextureLoader().load(src, (x) => { if (id !== texId) { x.dispose(); return; } x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; const swap = () => { const a = x.image.width / x.image.height, b = GX / GY; if (a > b) crop.value.set(b / a, 1, (1 - b / a) / 2, 0); else crop.value.set(1, a / b, 0, (1 - a / b) / 2); if (face.map) face.map.dispose(); const first = !face.map; face.map = x; if (first) face.needsUpdate = true; edge.color.set(D.w.c); rear.color.set(D.w.c); balls.children.forEach((o, i) => o.material.color.set(i % 3 ? D.w.d : D.w.c)); draw(0); }; if (RM || !face.map) swap(); else { spin = 1e-6; pend = swap; } }); };
  let pend = null;

  /* company name: one white block per letter, a single slab when letters are joined (Arabic) */
  word = new THREE.Group(); S.add(word); const white = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 });
  const ink = (s, w, hh, joined) => { const c = document.createElement("canvas"); c.width = Math.round(192 * Math.min(8, w / hh)); c.height = 192; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, 192); x.fillStyle = D.w.c; x.textAlign = "center"; x.textBaseline = "middle"; let f = joined ? 110 : 138; const font = () => (x.font = `800 ${f}px Unbounded,"Noto Kufi Arabic",system-ui,sans-serif`); font(); while (x.measureText(s).width > c.width * 0.86 && f > 20) { f -= 4; font(); } const m = x.measureText(s); x.fillText(s, c.width / 2, 96 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); const tt = new THREE.CanvasTexture(c); tt.colorSpace = THREE.SRGBColorSpace; tt.anisotropy = 8; return tt; };
  const setName = () => {
    blocks.forEach((o) => { word.remove(o); o.geometry.dispose(); [4, 5].forEach((i) => { if (o.material[i].map) o.material[i].map.dispose(); o.material[i].dispose(); }); }); blocks = [];
    const raw = D.co.trim() || "334", joined = /[\u0590-\u08ff\ufb1d-\ufeff]/.test(raw), s = (joined ? raw : raw.toUpperCase()).slice(0, 26), lines = [];
    if (joined) lines.push([s]); else { const ws = s.split(/\s+/); let l = ""; const max = Math.max(9, Math.ceil(s.length / 2)); ws.forEach((w) => { if (l && (l + " " + w).length > max) { lines.push([...l]); l = w; } else l = l ? l + " " + w : w; }); lines.push([...l]); }
    const wide = joined ? Math.min(9, 1.6 + s.length * 0.62) : Math.max(...lines.map((l) => l.length)) * 1.1, sc = Math.min(1.5, (tall ? 7.2 : 11.5) / wide); let n = 0;
    lines.forEach((l, r) => { const w = joined ? wide : 1.02, hh = joined ? 1.7 : 1.24; l.forEach((c, i) => { if (c === " ") return; const m = new THREE.MeshPhysicalMaterial({ map: ink(c, w, hh, joined), roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 }), o = new THREE.Mesh(new RoundedBoxGeometry(w, hh, 0.62, 4, 0.16), [white, white, white, white, m, m]); o.castShadow = o.receiveShadow = true; o.userData = { x: joined ? 0 : (i - (l.length - 1) / 2) * 1.1, y: ((lines.length - 1) / 2 - r) * 1.36, n: n++, j: -9 }; word.add(o); blocks.push(o); }); });
    word.userData = { sc, h: lines.length * 1.36 * sc }; draw(0);
  };
  balls = new THREE.Group(); S.add(balls); const bg = new THREE.SphereGeometry(1, 24, 16); for (let i = 0; i < 11; i++) { const o = new THREE.Mesh(bg, new THREE.MeshPhysicalMaterial({ roughness: 0.2, clearcoat: 1 })); const a = i / 11 * Math.PI * 2; o.userData = { x: Math.cos(a) * (9 + rnd() * 3), y: Math.sin(a) * 4.2 + rnd(), z: rnd() * 6 - 3, s: 0.16 + rnd() * 0.34, p: rnd() * 6 }; o.castShadow = true; balls.add(o); }

  /* places of a tile: 0 the wall, 1 to 3 three cards with the chosen one in front */
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), V2 = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1), Y = new THREE.Vector3(0, 1, 0);
  const place = (p, s, v, q) => {
    if (!s) { const a = p.x * 0.062; v.set(Math.sin(a) / 0.062, p.y + 0.75, -2.2 + (1 - Math.cos(a)) / 0.062); q.setFromAxisAngle(Y, -a); return; }
    const o = ((p.c - s + 5) % 3) - 1, a = clamp(o, -1, 1) * -0.62, f = o ? 0 : 1; v.set(p.u, 0, 0).applyAxisAngle(Y, a); v.x += o * (tall ? 6.1 : 6.4); v.y = p.y * (f ? 1 : 0.96) + 0.75; v.z += f ? 0.6 + Math.sin(t * 0.8) * 0.15 : -3.6; q.setFromAxisAngle(Y, a);
  };
  function draw(dt) {
    if (!S) return; t += dt; k = Math.min(1, k + dt / 1.7); mx += (tx - mx) * Math.min(1, dt * 4); my += (ty - my) * Math.min(1, dt * 4);
    if (spin) { spin += dt / 1.3; if (spin > 0.5 && pend) { const f = pend; pend = null; f(); } if (spin >= 1) spin = 0; }
    for (let i = 0; i < N; i++) {
      const p = P[i], e = ease(k * 1.45 - p.d * 0.45), b = Math.sin(e * Math.PI); place(p, from, V, Q); if (e > 0) { place(p, st, V2, Q2); V.lerp(V2, e); Q.slerp(Q2, e); }
      if (b > 0.001) { V.x += p.r[0] * 3 * b; V.y += p.r[1] * 2.6 * b; V.z += (2 + p.r[2] * 6) * b; Q2.setFromAxisAngle(p.ax, e * Math.PI * 2); Q.multiply(Q2); }
      if (spin) { const s = ease(spin * 1.5 - p.d * 0.5); Q2.setFromAxisAngle(Y, s * Math.PI * 2); Q.multiply(Q2); V.z += Math.sin(s * Math.PI) * 1.4; }
      if (!RM && !st) V.z += Math.sin(t * 1.1 + p.x * 0.5 + p.y * 0.35) * 0.07 + Math.max(0, 1 - Math.hypot(p.x - mx * 8, p.y + my * 4.5) / 2.6) * 0.8 * (dt || tx ? 1 : 0);
      M.compose(V, Q, ONE); wall.setMatrixAt(i, M);
    }
    wall.instanceMatrix.needsUpdate = true;
    const e = ease(k), up = (from ? 1 : 0) + ((st ? 1 : 0) - (from ? 1 : 0)) * e, sc = word.userData.sc * (1 - 0.5 * up), hh = word.userData.h / 2; word.scale.setScalar(sc); word.position.set(0, -3.1 + hh * (1 - up * 0.5), 3.4); word.rotation.y = mx * 0.18;
    blocks.forEach((o) => { const u = o.userData, i = u.n, q = RM ? 9 : t - 0.25 - i * 0.06, a = clamp(q / 0.7), j = t - u.j, w = j < 1 ? Math.sin(j * Math.PI) : 0; o.position.set(u.x, u.y + (1 - (1 - Math.pow(1 - a, 3))) * 7 + (RM ? 0 : Math.sin(t * 1.6 - i * 0.55) * 0.07) + w * 0.9, w * 0.6); o.rotation.set((1 - a) * -2, j < 1 ? ease(j) * Math.PI * 2 : Math.sin(t * 0.9 - i * 0.4) * (RM ? 0 : 0.1), 0); });
    balls.children.forEach((o) => { const u = o.userData; o.position.set(u.x + mx * u.z * 0.12, u.y + Math.sin(t * 0.7 + u.p) * 0.35, u.z); o.scale.setScalar(u.s); });
    C.position.x = mx * 1.7; C.position.y = 0.9 - my * 1.1; C.lookAt(0, -0.35, 0); R.render(S, C);
  }
  const size = () => { const w = box.clientWidth, H = box.clientHeight; if (!w || !H) return; const a = w / H, was = tall; tall = a < 1.05; R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); R.setSize(w, H, false); C.aspect = a; const tan = Math.tan(C.fov * Math.PI / 360); C.position.z = Math.max((tall ? 9.4 : 16) / (2 * tan * a), 11.6 / (2 * tan)) + 1.5; C.updateProjectionMatrix(); if (was !== tall) setName(); else draw(0); };
  const loop = (n) => { raf = 0; if (!seen || document.hidden || !box.isConnected) return; const dt = Math.min(0.05, (n - last) / 1000); last = n; stay += dt; if (auto && stay > (st ? 3.4 : 4.6)) { stay = 0; if (opt.tour !== false) to((st + 1) % 4); } draw(dt); raf = requestAnimationFrame(loop); };
  const wake = () => { if (!RM && !raf && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  box.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const r = box.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1; }); box.addEventListener("pointerleave", () => { tx = ty = 0; });
  /* a click on a letter makes it jump, a click on a side card brings it forward */
  const ray = new THREE.Raycaster(); cv.addEventListener("click", (e) => { const r = cv.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), C); const b = ray.intersectObjects(blocks)[0]; if (b) { b.object.userData.j = t; auto = false; return; } if (!st) return to(1, true); wall.computeBoundingSphere(); const x = ray.intersectObject(wall)[0]; if (x) { const c = P[x.instanceId].c + 1; to(c === st ? (st % 3) + 1 : c, true); } });
  cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); seen = false; });
  label(); setName(); setPic(D.img); size(); new ResizeObserver(size).observe(box); new IntersectionObserver((e) => { seen = e[0].isIntersecting; wake(); }, { threshold: 0.05 }).observe(box); document.addEventListener("visibilitychange", wake);
  if (document.fonts) document.fonts.load("800 40px Unbounded", D.co).then(setName).catch(() => {});
  return { update(d) { const o = D; D = { ...D, ...d }; label(); if (o.co !== D.co || o.w !== D.w) setName(); if (o.img !== D.img) setPic(D.img); }, to: (i) => to(i, true), step(v, s) { t = v; k = 1; if (s !== undefined) { from = st; st = s; label(); } draw(0); }, mid(a, b, x) { from = a; st = b; k = x; label(); draw(0); } };
}
window.Site3D = mount;
