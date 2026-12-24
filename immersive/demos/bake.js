/* Build tool, run once in a browser (see bake.cjs): puts each scanned model on its plate and exports one file per dish,
   .glb (demo page, Android) and .usdz (iPhone). Models: Poly Haven and Microsoft, all CC0. */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { USDZExporter } from "three/examples/jsm/exporters/USDZExporter.js";
const load = (u) => new GLTFLoader().loadAsync("f/" + u).then((g) => g.scene);
const V = (o) => new THREE.Box3().setFromObject(o);
/* width wanted in metres, base on the plate */
function put(o, w, y = 0, turn = 0) { const g = new THREE.Group(); g.add(o); const s = V(o).getSize(new THREE.Vector3()); o.scale.multiplyScalar(w / Math.max(s.x, s.z)); const b = V(o), c = b.getCenter(new THREE.Vector3()); o.position.sub(new THREE.Vector3(c.x, b.min.y, c.z)); g.position.y = y; g.rotation.y = turn; return g; }
export function plate(r, color = "#f3efe8") {
  const p = [[0, 0], [r * 0.56, 0], [r * 0.6, 0.003], [r * 0.62, 0.006], [r * 0.8, 0.012], [r * 0.97, 0.021], [r, 0.0235], [r * 0.995, 0.0255], [r * 0.96, 0.0245], [r * 0.78, 0.0155], [r * 0.6, 0.0095], [r * 0.5, 0.0085], [0, 0.0085]].map(([x, y]) => new THREE.Vector2(x, y));
  const curve = new THREE.SplineCurve(p).getPoints(60).map((v) => new THREE.Vector2(Math.max(0, v.x), Math.max(0, v.y)));
  return new THREE.Mesh(new THREE.LatheGeometry(curve, 96), new THREE.MeshStandardMaterial({ color, roughness: 0.22, metalness: 0 }));
}
function sliceTexture(rind, pith, flesh) {
  const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d"); g.fillStyle = rind; g.fillRect(0, 0, 512, 512); g.translate(256, 256);
  const disc = (r, f) => { g.fillStyle = f; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); }; disc(256, rind); disc(238, pith);
  for (let i = 0; i < 10; i++) { g.save(); g.rotate((i * Math.PI) / 5); const l = g.createRadialGradient(0, 0, 20, 0, 0, 220); l.addColorStop(0, flesh[0]); l.addColorStop(1, flesh[1]); g.fillStyle = l; g.beginPath(); g.moveTo(0, -18); g.lineTo(52, -190); g.quadraticCurveTo(0, -236, -52, -190); g.closePath(); g.lineJoin = "round"; g.lineWidth = 10; g.strokeStyle = l; g.stroke(); g.fill(); g.globalAlpha = 0.35; g.strokeStyle = "#fffbe0"; g.lineWidth = 2; for (let k = 0; k < 16; k++) { const a = (k / 16 - 0.5) * 0.42; g.beginPath(); g.moveTo(Math.sin(a) * 60, -Math.cos(a) * 60); g.lineTo(Math.sin(a) * (150 + (k * 37) % 40), -Math.cos(a) * (150 + (k * 37) % 40)); g.stroke(); } g.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function slice(r, tex, rind) { const g = new THREE.Group(), side = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.004, 48, 1, true), new THREE.MeshStandardMaterial({ color: rind, roughness: 0.5 })); g.add(side); for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.28 })); m.rotation.x = (-s * Math.PI) / 2; m.position.y = s * 0.002; g.add(m); } return g; }
/* small green leaves, one mesh */
function herbs(n, w, d, y, size, seed = 1) {
  const R = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), pos = [], nor = [], idx = []; const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3();
  for (let i = 0; i < n; i++) { const a = R() * 7, k = Math.sqrt(R()); e.set((R() - 0.5) * 0.9, R() * 7, (R() - 0.5) * 0.9); m.compose(new THREE.Vector3(Math.cos(a) * k * w, y + R() * 0.002, Math.sin(a) * k * d), q.setFromEuler(e), new THREE.Vector3(1, 1, 1).multiplyScalar(size * (0.6 + R() * 0.7))); const b = pos.length / 3; for (const [x, yy, z] of [[0, 0, -0.5], [0.24, 0.06, -0.1], [0.18, 0.05, 0.28], [0, 0, 0.55], [-0.18, 0.05, 0.28], [-0.24, 0.06, -0.1], [0, -0.03, 0.05]]) { v.set(x, yy, z).applyMatrix4(m); pos.push(v.x, v.y, v.z); nor.push(0, 1, 0); } for (let k = 0; k < 6; k++) idx.push(b + 6, b + ((k + 1) % 6), b + k); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); g.computeVertexNormals(); return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: "#3f7a2c", roughness: 0.6, side: THREE.DoubleSide }));
}
export const DISHES = {
  avocado: async () => { const g = new THREE.Group(), a = await load("Avocado.glb"), lime = await load("food_lime_01/food_lime_01_1k.gltf"); g.add(plate(0.125, "#2f3437")); const tex = sliceTexture("#5d9b2b", "#eaf3c4", ["#dff0a0", "#a9d254"]);
    const lay = (x, z, t) => { const o = a.clone(); o.rotation.x = -Math.PI / 2 + 0.16; const p = put(o, 0.088, 0.0095, t); p.position.x = x; p.position.z = z; return p; }; g.add(lay(-0.034, 0.012, 0.35), lay(0.034, -0.006, -0.3));
    [[0.052, 0.058, 0.2], [0.026, 0.072, -0.2]].forEach(([x, z, t], i) => { const s = slice(0.02, tex, "#5d9b2b"); s.position.set(x, 0.0125 + i * 0.0025, z); s.rotation.set(0.1 * (i + 1), t, 0.08); g.add(s); }); const l = put(lime, 0.052, 0.013, 1); l.position.x = -0.012; l.position.z = -0.075; g.add(l, herbs(46, 0.085, 0.085, 0.0125, 0.007, 7)); return g; },
  fish: async () => { const g = new THREE.Group(), f = await load("BarramundiFish.glb"), P = plate(0.19); P.scale.z = 0.72; g.add(P); f.rotation.set(0, 0, Math.PI / 2); const inner = new THREE.Group(); inner.add(f); const p = put(inner, 0.335, 0.009, Math.PI / 2 + 0.1); g.add(p); f.traverse((m) => { if (m.isMesh) m.material.userData.roast = true; }); const tex = sliceTexture("#f2c21a", "#fff6cf", ["#fff0a0", "#f6d548"]);
    [[-0.05, 0.088, 0.3], [-0.015, 0.094, 0.1], [0.02, 0.096, -0.1]].forEach(([x, z, t], i) => { const s = slice(0.027, tex, "#f2c21a"); s.position.set(x, 0.018 + i * 0.003, z); s.rotation.set(0.16, t, 0.12); g.add(s); }); g.add(herbs(70, 0.14, 0.09, 0.013, 0.009, 3)); return g; },
  cake: async () => { const g = new THREE.Group(); g.add(plate(0.15, "#e9ded0"), put(await load("carrot_cake/carrot_cake_1k.gltf"), 0.2, 0.009, 0.6)); return g; },
  croissant: async () => { const g = new THREE.Group(), c = await load("croissant/croissant_1k.gltf"); g.add(plate(0.125, "#dfe5e4")); const a = put(c.clone(), 0.135, 0.009, 0.5), b = put(c, 0.13, 0.009, 0.75); a.position.x = -0.03; a.position.z = -0.024; b.position.x = 0.026; b.position.z = 0.034; g.add(a, b); return g; },
};
/* textures: 1024 px at most, JPEG */
function slim(o, max) { const done = new Map(), same = new Map(); o.traverse((m) => { if (!m.isMesh) return; m.material = m.material.clone(); for (const k of ["map", "normalMap", "roughnessMap", "metalnessMap", "aoMap", "emissiveMap"]) { const t = m.material[k]; if (!t || !t.image) continue; const id = t.source.uuid; if (!done.has(id)) { const i = t.image, s = Math.min(1, max / Math.max(i.width, i.height)), c = document.createElement("canvas"); c.width = i.width * s; c.height = i.height * s; const x = c.getContext("2d"); if (k === "map" && m.material.userData.roast) x.filter = "sepia(.75) saturate(1.9) brightness(1.25) contrast(1.1)"; x.drawImage(i, 0, 0, c.width, c.height); done.set(id, new THREE.Source(c)); } const key = id + (t.colorSpace || ""); if (same.has(key)) { m.material[k] = same.get(key); continue; } const n = t.clone(); same.set(key, n); n.source = done.get(id); n.userData.mimeType = "image/jpeg"; n.needsUpdate = true; m.material[k] = n; } }); return o; }
const b64 = (buf) => new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result.split(",")[1]); r.readAsDataURL(new Blob([buf])); });
window.bake = async (k) => { const g = slim(await DISHES[k](), 1024); g.updateMatrixWorld(true); const s = new THREE.Scene(); s.add(g); const box = V(g).getSize(new THREE.Vector3()); return { glb: await b64(await new GLTFExporter().parseAsync(g, { binary: true })), usdz: await b64(await new USDZExporter().parseAsync(s, { maxTextureSize: 1024, quickLookCompatible: true })), size: box.toArray() }; };
window.table = async () => { const g = slim(await load("wooden_table_02/wooden_table_02_1k.gltf"), 1024); g.updateMatrixWorld(true); return { size: V(g).getSize(new THREE.Vector3()).toArray(), glb: await b64(await new GLTFExporter().parseAsync(g, { binary: true })) }; };
