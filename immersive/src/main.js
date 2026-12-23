import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import Lenis from "lenis";
import { makeScreens } from "./screens.js";
import { initUX } from "./ux.js";
import { initHero } from "./hero.js";
import { initContact } from "./contact.js";
import { initTry } from "./sim.js";

const root = document.documentElement;
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

/* ---------- text dictionary for canvas screens ---------- */
const TX = {}; $$("#tx [data-k]").forEach((e) => (TX[e.dataset.k] = e.textContent.trim()));
const T = (k) => TX[k] || k;

/* ---------- progress counter, reveal, work hover (work without WebGL too) ---------- */
const prog = $("#prog"), progI = $("i", prog), progB = $("b", prog);
function updProg() {
  const max = Math.max(1, root.scrollHeight - innerHeight), k = clamp(scrollY / max);
  progI.style.transform = "scaleX(" + k.toFixed(3) + ")"; prog.classList.toggle("top", scrollY < innerHeight * 0.25); progB.textContent = Math.round(k * 100) + "%";
}
/* connected nav: the link of the section being read is highlighted */
const navL = $$(".nv a[data-s]"), secs = navL.map((a) => document.getElementById(a.dataset.s));
function spy() {
  if (!secs[0]) return; let on = -1; const mid = innerHeight * 0.4;
  secs.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= mid) on = i; });
  if (innerHeight + scrollY >= root.scrollHeight - 4) on = secs.length - 1;
  navL.forEach((a, i) => a.classList.toggle("on", i === on));
}
addEventListener("scroll", spy, { passive: true }); addEventListener("load", spy); spy();
navL.forEach((a) => a.addEventListener("click", () => { navL.forEach((b) => b.classList.toggle("on", b === a)); }));
if (!RM && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target) } }), { threshold: 0.15 });
  $$(".blk h2, .pr, .c-mail, .c-p").forEach((e) => { e.classList.add("rv"); io.observe(e) });
}
initUX(); initHero(); initContact(); initTry();
/* ---------- project detail dialog ---------- */
const pjDlg = document.createElement("dialog"); pjDlg.className = "pj"; pjDlg.setAttribute("data-lenis-prevent", ""); document.body.appendChild(pjDlg);
const pjClose = () => pjDlg.close();
function openPj(i) {
  const src = $$(".pj-data")[i]; if (!src) return;
  pjDlg.innerHTML = '<button type="button" class="pj-x" aria-label="' + (TX.close || "Close") + '"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>' + src.innerHTML;
  $(".pj-x", pjDlg).addEventListener("click", pjClose);
  pjDlg.showModal(); pjDlg.scrollTop = 0; root.classList.add("modal");
}
pjDlg.addEventListener("click", (e) => { if (e.target === pjDlg) pjClose(); });
pjDlg.addEventListener("close", () => root.classList.remove("modal"));
document.addEventListener("click", (e) => { const b = e.target.closest("[data-open]"); if (b) openPj(+b.dataset.open); });

/* ---------- projects cylinder (CSS 3D, works without WebGL) ---------- */
(function cylinder() {
  const stage = $(".cyl"), ring = $(".cyl-ring"); if (!stage || !ring) return;
  const cards = $$(".cc", ring), caps = $$(".cap"), N = cards.length, step = 360 / N;
  const tilt = $(".cyl-stage"); let lean = 0;
  let R = 400, ang = 0, tgt = 0, act = -1, vis = false, idle = 0, drag = null, hov = false;
  function layout() {
    const w = stage.clientWidth, cw = clamp(w * (innerWidth < 800 ? 0.62 : 0.34), 210, 440);
    ring.style.setProperty("--cw", cw + "px"); R = Math.round(cw / 2 / Math.tan(Math.PI / N)) + (innerWidth < 800 ? 14 : 34);
    cards.forEach((c, i) => (c.style.transform = "rotateY(" + i * step + "deg) translateZ(" + R + "px)"));
  }
  function show(i) { if (i === act) return; act = i; caps.forEach((c, k) => c.classList.toggle("on", k === i)); }
  function tick() {
    if (!vis || document.hidden) { running = false; return; }
    if (!RM && !drag && !hov && performance.now() - idle > 3500) tgt -= 0.11;
    ang += (tgt - ang) * (RM ? 1 : 0.09);
    ring.style.transform = "translateZ(" + -R + "px) rotateY(" + ang + "deg)";
    /* the whole cylinder leans with its speed, then settles */
    if (!RM) { lean += (clamp((tgt - ang) * 0.16, -7, 7) - lean) * 0.12; tilt.style.transform = "rotateX(-5deg) rotateZ(" + lean.toFixed(2) + "deg)"; }
    show(((Math.round(-ang / step) % N) + N) % N);
    requestAnimationFrame(tick);
  }
  let running = false;
  const start = () => { if (!running && vis && !document.hidden) { running = true; requestAnimationFrame(tick) } };
  const go = (d) => { idle = performance.now(); tgt = Math.round(tgt / step) * step + d * -step; start(); };
  $(".cyl-prev").addEventListener("click", () => go(-1)); $(".cyl-next").addEventListener("click", () => go(1));
  stage.addEventListener("pointerdown", (e) => { const hit = e.target.closest(".cc"); drag = { x: e.clientX, t: tgt, hit }; stage.classList.add("drag"); stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", (e) => { if (drag) { tgt = drag.t + (e.clientX - drag.x) * 0.3; idle = performance.now(); } });
  const up = (e) => { if (!drag) return; if (e && e.type === "pointerup" && drag.hit && Math.abs(e.clientX - drag.x) < 7) openPj(+drag.hit.dataset.i); drag = null; stage.classList.remove("drag"); tgt = Math.round(tgt / step) * step; idle = performance.now(); };
  stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
  stage.addEventListener("mouseenter", () => (hov = true)); stage.addEventListener("mouseleave", () => (hov = false));
  stage.setAttribute("tabindex", "0");
  stage.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); });
  layout(); addEventListener("resize", layout); show(0);
  ring.style.transform = "translateZ(" + -R + "px)";
  new IntersectionObserver((es) => { vis = es[0].isIntersecting; start(); }, { threshold: 0.05 }).observe(stage);
  document.addEventListener("visibilitychange", start);
  window.__cyl = { go, get act() { return act } };
})();

/* ---------- WebGL ---------- */
let renderer;
try {
  const test = document.createElement("canvas");
  if (!(test.getContext("webgl2") || test.getContext("webgl"))) throw 0;
  renderer = new THREE.WebGLRenderer({ canvas: $("#gl"), antialias: true, alpha: true, powerPreference: "high-performance" });
} catch (e) { renderer = null }

const items = $$(".sv-item");
let cur = -1;
const prevB = $(".sv-prev"), nextB = $(".sv-next");
function setItem(i) {
  if (i === cur) return; cur = i;
  items.forEach((el, k) => { el.classList.toggle("on", k === i); el.classList.toggle("nx", Math.abs(k - i) === 1); el.classList.toggle("fx", Math.abs(k - i) === 2); el.style.setProperty("--o", Math.max(-2, Math.min(2, k - i))); el.style.setProperty("--ao", Math.min(2, Math.abs(k - i))); });
  if (prevB) prevB.disabled = i <= 0; if (nextB) nextB.disabled = i >= items.length - 1;
}

if (!renderer) {
  root.classList.add("st"); items.forEach((el) => el.classList.add("on"));
  addEventListener("scroll", updProg, { passive: true }); updProg();
} else init();

function init() {
  const mobile = () => innerWidth < 800;
  const SG = root.dir === "rtl" ? -1 : 1;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0xe9e4e0, 1);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100); cam.position.set(0, 0, 9);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.75;
  const dl = new THREE.DirectionalLight(0xffffff, 2.4); dl.position.set(3, 4, 6); scene.add(dl);
  const pl = new THREE.PointLight(0xfc563c, 90, 30, 2); pl.position.set(-4, -1.5, 4); scene.add(pl);

  /* --- particles --- */
  const N = mobile() ? 4500 : 11000;
  const g = new THREE.BufferGeometry();
  const p0 = new Float32Array(N * 3), p1 = new Float32Array(N * 3), p2 = new Float32Array(N * 3), rnd = new Float32Array(N * 4);
  const ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = ga * i;
    p0.set([Math.cos(th) * r * 2.5, y * 2.5, Math.sin(th) * r * 2.5], i * 3);
    const a = (i / N) * Math.PI * 2 * 7 % (Math.PI * 2), rr = 4 + (Math.random() - 0.5) * 0.7;
    p1.set([Math.cos(a) * rr, (Math.random() - 0.5) * 0.45, Math.sin(a) * rr], i * 3);
    p2.set([(Math.random() - 0.5) * 16, 0, (Math.random() - 0.5) * 9], i * 3);
    rnd.set([Math.random(), Math.random() - 0.5, Math.random() - 0.5, Math.random() < 0.1 ? 1 : 0], i * 4);
  }
  g.setAttribute("position", new THREE.BufferAttribute(p0, 3));
  g.setAttribute("aR", new THREE.BufferAttribute(p1, 3)); g.setAttribute("aW", new THREE.BufferAttribute(p2, 3));
  g.setAttribute("aX", new THREE.BufferAttribute(rnd, 4));
  const U = { uA: { value: 0 }, uB: { value: 0 }, uT: { value: 0 }, uM: { value: 0 }, uMouse: { value: new THREE.Vector2(99, 99) }, uPx: { value: renderer.getPixelRatio() }, uSv: { value: 0 }, uMob: { value: 0 }, uMa: { value: 0 } };
  const pmat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, 
    vertexShader: `
      attribute vec3 aR; attribute vec3 aW; attribute vec4 aX;
      uniform float uA,uT,uM,uPx,uSv,uMob,uMa,uB; uniform vec2 uMouse;
      varying float vF; varying float vC;
      void main(){
        float br = 1.0 + 0.045*sin(uT*1.1 + aX.x*6.28);
        vec3 s = position*br;
        vec3 w = aW; w.y = sin(w.x*0.55+uT*0.9)*0.55 + cos(w.z*0.7+uT*0.7)*0.45 - 1.2;
        vec3 r = aR; float ca=cos(1.05), sa=sin(1.05); r = vec3(r.x, r.y*ca - r.z*sa, r.y*sa + r.z*ca);
        vec3 p = mix(s, r, clamp(uM,0.,1.));
        p = mix(p, w, clamp(uM-1.,0.,1.));
        p = mix(p, s, clamp(uM-2.,0.,1.));
        float b = max(1.0 - abs(2.0*fract(uM)-1.0), uB);
        p += normalize(vec3(aX.yz, aX.y*aX.z)+0.001) * b * (1.5 + 2.5*aX.x);
        vec4 wp = modelMatrix * vec4(p,1.0);
        float d = distance(wp.xy, uMouse);
        float f = (1.0 - smoothstep(0.0, 1.8, d)) * uMa;
        wp.z += f*1.4;
        vec4 cp = projectionMatrix * viewMatrix * wp;
        float nx = cp.x/cp.w, ny = cp.y/cp.w;
        float side = mix(smoothstep(-0.55, 0.05, nx), smoothstep(-0.3, 0.2, ny), uMob);
        vF = uA * (1.0 - 0.7*uSv*(1.0-side)) * (1.0 - 0.45*smoothstep(1.0,1.6,uM)*(1.0-smoothstep(2.4,3.0,uM)));
        vC = max(aX.w, f);
        gl_PointSize = (1.6 + 1.6*aX.x + f*5.0) * uPx * (9.0 / cp.w) ;
        gl_Position = cp;
      }`,
    fragmentShader: `
      varying float vF; varying float vC;
      void main(){
        vec2 c = gl_PointCoord-0.5; float d = length(c); if(d>0.5) discard;
        float a = smoothstep(0.5,0.0,d);
        vec3 col = mix(vec3(0.17,0.29,0.39), vec3(0.988,0.337,0.235), vC);
        gl_FragColor = vec4(col, a*0.8*vF);
      }`,
  });
  const pts = new THREE.Points(g, pmat); pts.frustumCulled = false; scene.add(pts);

  /* --- logo <> --- */
  const logo = new THREE.Group();
  function chevron(flip) {
    const d = 0.4, P = [[0, 0], [1, 1.2], [1 + d, 1.2], [d, 0], [1 + d, -1.2], [1, -1.2]];
    const sh = new THREE.Shape(); P.forEach(([x, y], i) => { const X = flip ? -x : x; i ? sh.lineTo(X, y) : sh.moveTo(X, y) }); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.38, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.07, bevelSegments: 4, curveSegments: 4 });
    geo.computeBoundingBox(); const c = new THREE.Vector3(); geo.boundingBox.getCenter(c); geo.translate(-c.x, -c.y, -c.z); return geo;
  }
  const chrome = new THREE.Mesh(chevron(false), new THREE.MeshStandardMaterial({ color: 0xe9e4e0, metalness: 1, roughness: 0.16 }));
  const coral = new THREE.Mesh(chevron(true), new THREE.MeshStandardMaterial({ color: 0xfc563c, metalness: 0.7, roughness: 0.25 }));
  chrome.position.x = -1.75; coral.position.x = 1.75; logo.add(chrome, coral); scene.add(logo);
  const lc = document.createElement("canvas"); lc.width = 512; lc.height = 256; const lx = lc.getContext("2d"), ltex = new THREE.CanvasTexture(lc); ltex.colorSpace = THREE.SRGBColorSpace;
  const drawNum = () => { lx.clearRect(0, 0, 512, 256); lx.fillStyle = "#e9e4e0"; lx.textAlign = "center"; lx.textBaseline = "middle"; lx.font = '800 190px "Mona Sans", system-ui, sans-serif'; lx.fillText("334", 256, 138); ltex.needsUpdate = true; };
  drawNum(); document.fonts && document.fonts.load('800 190px "Mona Sans"').then(drawNum);
  const num = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), new THREE.MeshBasicMaterial({ map: ltex, transparent: true, toneMapped: false, depthWrite: false })); num.position.z = 0.1; logo.add(num);

  /* --- screens --- */
  const sc = makeScreens(T);
  const tl = new THREE.CanvasTexture(sc.dc), tp = new THREE.CanvasTexture(sc.mc);
  [tl, tp].forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4 });

  /* --- rounded shapes --- */
  const rrect = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
  const slab = (w, h, d, r, b = 0.015) => { const g = new THREE.ExtrudeGeometry(rrect(w - b * 2, h - b * 2, r), { depth: Math.max(0.001, d - b * 2), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 3, curveSegments: 14 }); g.translate(0, 0, b); return g; };
  const face = (w, h, r) => { const g = new THREE.ShapeGeometry(rrect(w, h, r), 14), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); return g; };
  const flat = (g) => { g.rotateX(-Math.PI / 2); return g; };

  /* --- MacBook --- */
  const dev = new THREE.Group(); scene.add(dev);
  const lap = new THREE.Group(); dev.add(lap);
  const alu = new THREE.MeshStandardMaterial({ color: 0xc4c8cb, metalness: 1, roughness: 0.3 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x06080a, metalness: 0.2, roughness: 0.18 });
  const keyM = new THREE.MeshStandardMaterial({ color: 0x14181c, metalness: 0.1, roughness: 0.55 });
  lap.add(new THREE.Mesh(flat(slab(3.4, 2.36, 0.11, 0.13)), alu));
  const well = new THREE.Mesh(flat(face(3.0, 1.2, 0.05)), new THREE.MeshStandardMaterial({ color: 0x050607, roughness: 0.7 })); well.position.set(0, 0.112, -0.36); lap.add(well);
  const rows = [[14, 0.095], [14, 0.18], [14, 0.18], [13, 0.18], [12, 0.18]], ks = []; let kz = -0.36 - 0.6 + 0.035;
  rows.forEach(([n, h]) => { const k = (2.93 - 0.032 * (n - 1)) / n; for (let i = 0; i < n; i++) ks.push([-1.465 + k / 2 + i * (k + 0.032), kz + h / 2, k, h - 0.03]); kz += h; });
  { let x = -1.465; [[0.2, 4], [1.05, 1], [0.2, 5]].forEach(([w, n]) => { for (let i = 0; i < n; i++) { ks.push([x + w / 2, kz + 0.09, w, 0.15]); x += w + 0.0088; } }); }
  const keys = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 0.022, 1, 2, 0.01), keyM, ks.length), m4 = new THREE.Object3D();
  ks.forEach(([x, z, w, h], i) => { m4.position.set(x, 0.12, z); m4.scale.set(w, 1, h); m4.updateMatrix(); keys.setMatrixAt(i, m4.matrix); }); lap.add(keys);
  const tpad = new THREE.Mesh(flat(face(1.42, 0.84, 0.05)), new THREE.MeshStandardMaterial({ color: 0xa9aeb2, metalness: 0.95, roughness: 0.42 })); tpad.position.set(0, 0.1125, 0.71); lap.add(tpad);
  const lid = new THREE.Group(); lid.position.set(0, 0.12, -1.14); lap.add(lid);
  const shell = new THREE.Mesh(slab(3.4, 2.28, 0.05, 0.13, 0.012), alu); shell.position.set(0, 1.14, -0.045); lid.add(shell);
  const bez = new THREE.Mesh(face(3.35, 2.23, 0.11), glass); bez.position.set(0, 1.14, 0.0065); lid.add(bez);
  const scr = new THREE.Mesh(face(3.25, 2.04, 0.06), new THREE.MeshBasicMaterial({ map: tl, toneMapped: false })); scr.position.set(0, 1.165, 0.009); lid.add(scr);
  const mnotch = new THREE.Mesh(face(0.36, 0.085, 0.03), new THREE.MeshBasicMaterial({ color: 0x06080a })); mnotch.position.set(0, 2.155, 0.0115); lid.add(mnotch);

  /* --- iPhone --- */
  const ph = new THREE.Group(); dev.add(ph);
  const ti = new THREE.MeshStandardMaterial({ color: 0x9a9da0, metalness: 1, roughness: 0.26 });
  const pbody = new THREE.Mesh(slab(0.95, 1.96, 0.11, 0.155, 0.018), ti); pbody.position.z = -0.055; ph.add(pbody);
  const pgl = new THREE.Mesh(face(0.925, 1.935, 0.158), glass); pgl.position.z = 0.0565; ph.add(pgl);
  const pscr = new THREE.Mesh(face(0.875, 1.885, 0.135), new THREE.MeshBasicMaterial({ map: tp, toneMapped: false })); pscr.position.z = 0.059; ph.add(pscr);
  const isl = new THREE.Mesh(face(0.26, 0.075, 0.037), new THREE.MeshBasicMaterial({ color: 0x030405 })); isl.position.set(0, 0.87, 0.0615); ph.add(isl);
  [[0.478, 0.36, 0.26], [-0.478, 0.42, 0.15], [-0.478, 0.23, 0.15], [-0.478, 0.62, 0.08]].forEach(([x, y, h]) => { const b = new THREE.Mesh(new RoundedBoxGeometry(0.02, h, 0.045, 2, 0.008), ti); b.position.set(x, y, 0); ph.add(b); });
  const pback = new THREE.Mesh(face(0.925, 1.935, 0.158), new THREE.MeshStandardMaterial({ color: 0x223a4d, metalness: 0.4, roughness: 0.35 })); pback.rotation.y = Math.PI; pback.position.z = -0.0565; ph.add(pback);
  const cam3 = new THREE.Mesh(slab(0.44, 0.44, 0.04, 0.11, 0.012), pback.material); cam3.rotation.y = Math.PI; cam3.position.set(0.2, 0.7, -0.055); ph.add(cam3);
  [[0.1, 0.1], [0.1, -0.1], [-0.1, 0]].forEach(([x, y]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.03, 28), glass); l.rotation.x = Math.PI / 2; l.position.set(0.2 + x, 0.7 + y, -0.105); ph.add(l); });

  /* --- layout --- */
  const mouse = new THREE.Vector2(), mouseS = new THREE.Vector2();
  let W = 1, H = 1, halfW = 1, halfH = 1;
  function resize() {
    W = innerWidth; H = innerHeight; renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    halfH = Math.tan(cam.fov * Math.PI / 360) * 9; halfW = halfH * cam.aspect; U.uMob.value = 1; U.uPx.value = renderer.getPixelRatio();
    needs = true;
  }
  addEventListener("resize", resize);
  addEventListener("pointermove", (e) => { mouse.set(e.clientX / W * 2 - 1, -(e.clientY / H) * 2 + 1) }, { passive: true });

  /* --- scroll / sections --- */
  const stick = $(".sv-stick");
  const hero = $("#hero"), svc = $("#svc"), work = $("#work"), contact = $("#contact");
  const top = (el) => el.getBoundingClientRect().top + scrollY;
  let T1 = 0, T2 = 0, T3 = 0;
  function measure() { T1 = top(svc); T2 = top(work); T3 = top(contact); }
  addEventListener("load", () => { measure(); needs = true });
  new ResizeObserver(() => { measure(); needs = true }).observe(document.body);

  let lenis = null;
  if (!RM) { lenis = new Lenis({ lerp: 0.09, smoothWheel: true }); lenis.on("scroll", () => { needs = true }) }
  addEventListener("scroll", () => { needs = true }, { passive: true });

  let warm = 0, kick = 0, needs = true, tScr = 0, lastDraw = 0, last = performance.now(), run = true, tt = 0, hidden = false;
  document.addEventListener("visibilitychange", () => { hidden = document.hidden; if (!hidden) { last = performance.now(); loop() } });
  resize(); measure();

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const y = scrollY, vh = H, mb = mobile();
    if (!RM) tt += dt;
    /* morph value */
    const yy = y + vh * 0.35;
    const m = sstep(T1 - vh * 0.9, T1, yy) + sstep(T2 - vh * 0.9, T2, yy) + sstep(T3 - vh * 1.0, T3 - vh * 0.1, yy);
    U.uM.value = RM ? Math.round(m) : m; U.uT.value = tt;
    /* dots only behind the services, the other sections stay calm */
    const pa = sstep(T1 - vh * 0.9, T1 - vh * 0.3, y) * (1 - sstep(T1 + vh * 0.1, T1 + vh * 0.7, y)); U.uA.value = pa * 0.75; pts.visible = pa > 0.01;
    const inSvc = Math.abs(y - T1) < vh * 0.65;
    U.uSv.value += ((inSvc ? 1 : 0) - U.uSv.value) * 0.12;
    if (cur < 0) { setItem(0); tScr = RM ? 12 : 0; }
    const idx = Math.max(0, cur);
    if (!RM) tScr += dt;
    kick *= Math.exp(-dt * 2.6); U.uB.value = kick * 0.55; pl.intensity = 90 + kick * 520; cam.position.z = 9 - kick * 0.5;
    /* mouse */
    mouseS.lerp(mouse, RM ? 1 : 0.08);
    const mx = mouseS.x * halfW, my = mouseS.y * halfH; U.uMouse.value.set(mx, my); U.uMa.value = matchMedia("(pointer:fine)").matches ? 1 : 0;
    /* group placement */
    const hs = 1 - m * 0 ; // keep
    const px = mb ? 0 : [2.7, 2.2, 0, 2.7][0] + (m <= 1 ? (2.2 - 2.7) * m : m <= 2 ? (0 - 2.2) * 0 + (-2.2 * (m - 1) + 2.2 - 2.7 * 0 - 0.5) : 0);
    pts.position.set(SG * (mb ? 0 : (m < 1 ? 2.7 - 0.5 * m : m < 2 ? 2.2 - 2.2 * (m - 1) : 0 + 2.7 * (m - 2))), mb ? 1.5 - 1.5 * clamp(m - 1) + 0 : 0, 0);
    pts.scale.setScalar(mb ? 0.5 + 0.5 * clamp(m - 1) : 1);
    pts.rotation.y = tt * 0.08 + y * 0.0003; pts.rotation.x = 0.15;
    /* logo: hero + contact */
    const lv = 0; // the contact form now sits where the 3D logo was
    const L = clamp(lv);
    logo.visible = L > 0.01; logo.scale.setScalar((mb ? 0.36 : 0.56) * (0.3 + 0.7 * L));
    logo.position.set(mb ? 0 : SG * Math.max(4.05, halfW - 2.05), mb ? 1.5 : 0, 0.3);
    logo.rotation.y = Math.sin(tt * 0.6) * 0.5 + Math.min(y * 0.00002, 0.15) + mouseS.x * 0.5; logo.rotation.x = mouseS.y * -0.4 + Math.sin(tt * 0.6) * 0.1;
    /* devices */
    /* they stay in the free space of the section and scroll with it, so they never pass over a title or a card */
    dev.visible = y > T1 - vh && y < T1 + vh;
    /* fit the devices into the free area above the band, measured from the real layout */
    const topPx = mb ? svH.getBoundingClientRect().bottom + 4 : svc.getBoundingClientRect().top + 76, bt = band.getBoundingClientRect().top, availPx = Math.max(110, bt - topPx - 10), p2w = (2 * halfH) / H;
    const ds = Math.max(0.28, Math.min(availPx * p2w / 3.05, (2 * halfW * 0.9) / 4.6, 1.1));
    const cyPx = topPx + availPx / 2, worldY = (1 - 2 * cyPx / H) * halfH;
    dev.position.set(SG * (mb ? -0.05 : 0.45) * ds, worldY - 1.15 * ds, 0); dev.scale.setScalar(ds);
    const open = sstep(T1 - vh * 0.7, T1 - vh * 0.2, y);
    lid.rotation.x = 1.55 - (1.55 + 0.2) * (RM ? 1 : open);
    lap.rotation.y = SG * -0.38 + mouseS.x * 0.18 + (RM ? 0 : Math.sin(tt * 0.5) * 0.04); lap.rotation.x = 0.2 + mouseS.y * -0.05 - kick * 0.12; lap.scale.setScalar(1 + kick * 0.05); lid.rotation.x -= kick * 0.1;
    lap.position.set(mb ? -0.15 : -0.3, 0, 0);
    const pin = sstep(T1 - vh * 0.7, T1 - vh * 0.1, y);
    ph.position.set(SG * (mb ? 1.5 : 1.8), (mb ? 0.1 : -0.05) + (RM ? 0 : Math.sin(tt * 1.1) * 0.06) + 0.1, 0.9);
    ph.rotation.y = -0.2 + mouseS.x * 0.2 + (RM ? 0 : (1 - pin) * 6.28 + kick * kick * 6.28); ph.rotation.x = 0.05 + mouseS.y * -0.05;
    ph.scale.setScalar(mb ? 0.85 : 1);
    /* screens: redraw at 30fps when visible */
    if (dev.visible && (now - lastDraw > 33 || needs)) { sc.draw(Math.max(0, idx), tScr); tl.needsUpdate = true; tp.needsUpdate = true; lastDraw = now }
    updProg();
    /* the full-screen hero covers this scene: draw it only once the page has moved */
    if (y > 2 || warm < 4) { warm++; renderer.render(scene, cam); }
  }
  const ease3 = (x) => 1 - Math.pow(1 - x, 3);
  function loop(now = performance.now()) {
    if (hidden) return;
    lenis && lenis.raf(now);
    if (!RM || needs) { frame(now); needs = false }
    if (!RM) requestAnimationFrame(loop);
    else requestAnimationFrame(() => { if (needs) loop() ; else setTimeout(loop, 120) });
  }
  const select = (k, user) => {
    k = clamp(k, 0, items.length - 1); if (k === cur) return;
    if (cur >= 0 && !RM) kick = 1;
    setItem(k); tScr = RM ? 12 : 0; needs = true;
  };
  prevB && prevB.addEventListener("click", () => select(cur - 1, true)); nextB && nextB.addEventListener("click", () => select(cur + 1, true));
  let sx = null; const band = $(".sv-band"), svH = $(".sv-h");
  band.addEventListener("pointerdown", (e) => { sx = e.clientX }); band.addEventListener("pointerup", (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 50) select(cur + (e.clientX < sx ? 1 : -1) * SG, true); sx = null });
  addEventListener("keydown", (e) => { if (U.uSv.value < 0.5 || document.querySelector("dialog[open]") || /input|textarea|select/i.test(e.target.tagName)) return; if (e.key === "ArrowRight") select(cur + SG, true); if (e.key === "ArrowLeft") select(cur - SG, true); });
  addEventListener("pagehide", () => { run = false });
  loop();
  window.__imm = { scene, renderer, get cur() { return cur } };
}
