/* Build tool, run once in a browser (see bake.cjs): puts each scanned model on its plate and exports one file per dish,
   .glb (demo page, Android) and .usdz (iPhone). Models: Poly Haven, scanned from real objects, all CC0. */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { USDZExporter } from "three/examples/jsm/exporters/USDZExporter.js";
const load = (u) => new GLTFLoader().loadAsync("f/" + u).then((g) => g.scene);
const V = (o) => new THREE.Box3().setFromObject(o);
/* width wanted in metres, base on the plate */
function put(o, w, y = 0, turn = 0) { const g = new THREE.Group(); g.add(o); const s = V(o).getSize(new THREE.Vector3()); o.scale.multiplyScalar(w / Math.max(s.x, s.z)); const b = V(o), c = b.getCenter(new THREE.Vector3()); o.position.sub(new THREE.Vector3(c.x, b.min.y, c.z)); g.position.y = y; g.rotation.y = turn; return g; }
/* everything here is a scan of a real object, plates and boards included, at its real size unless a width is given */
const one = async (n) => load(`${n}/${n}.gltf`), wide = (o) => { const s = V(o).getSize(new THREE.Vector3()); return Math.max(s.x, s.z); };
/* each item rests on whatever is under it: the highest point of the plate, or of the fruit already placed, within half its width */
async function on(base, w, ...items) {
  const g = new THREE.Group(), b = await one(base), ray = new THREE.Raycaster(), down = new THREE.Vector3(0, -1, 0); g.add(put(b, w || wide(b)));
  for (const [n, size, x, z, turn, r = .3] of items) { const o = await one(n), k = size || wide(o), p = put(o, k, 0, turn); g.updateMatrixWorld(true); let y = 0; for (const [a, c] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { ray.set(new THREE.Vector3(x + a * k * r, 1, z + c * k * r), down); const q = ray.intersectObject(g, true)[0]; if (q) y = Math.max(y, q.point.y); } p.position.set(x, y - .0015, z); g.add(p); }
  return g;
}
export const DISHES = {
  strawberry: () => on("carved_wooden_plate", .34, ["strawberry_chocolate_cake", 0, 0, 0, .4, .47]),
  cake: () => on("wooden_cutting_board", .44, ["carrot_cake", .215, .03, 0, .6]),
  croissant: () => on("carved_wooden_plate", .27, ["croissant", .16, -.03, -.035, .5, .15], ["croissant", .155, .025, .04, .8, .15]),
  fruit: () => on("wooden_bowl_01", .29, ["food_pomegranate_01", .095, -.045, -.035, 0, .2], ["food_apple_01", .08, .05, -.03, 1, .2], ["food_kiwi_01", .062, .005, .055, .6, .2], ["food_lychee_01", .038, .068, .035, 0, .2], ["food_lychee_01", .037, -.062, .045, 2, .2], ["food_kiwi_01", .06, .004, .002, 2, .2]),
};
window.sizes = async () => { const r = {}; for (const n of ["strawberry_chocolate_cake", "carrot_cake", "croissant", "food_kiwi_01", "food_lychee_01", "food_pomegranate_01", "food_apple_01", "wooden_bowl_01", "carved_wooden_plate", "wooden_cutting_board"]) { const o = await one(n), s = V(o).getSize(new THREE.Vector3()); let t = 0; o.traverse((m) => { if (m.isMesh) t += (m.geometry.index || m.geometry.attributes.position).count / 3; }); r[n] = s.toArray().map((v) => +v.toFixed(3)).join(" x ") + " " + t; } return r; };
/* textures: 1024 px at most, JPEG */
function slim(o, max) { const done = new Map(), same = new Map(); o.traverse((m) => { if (!m.isMesh) return; m.material = m.material.clone(); for (const k of ["map", "normalMap", "roughnessMap", "metalnessMap", "aoMap", "emissiveMap"]) { const t = m.material[k]; if (!t || !t.image) continue; const id = t.source.uuid; if (!done.has(id)) { const i = t.image, s = Math.min(1, max / Math.max(i.width, i.height)), c = document.createElement("canvas"); c.width = i.width * s; c.height = i.height * s; const x = c.getContext("2d"); if (k === "none") x.filter = "sepia(.75) saturate(1.9) brightness(1.25) contrast(1.1)"; x.drawImage(i, 0, 0, c.width, c.height); done.set(id, new THREE.Source(c)); } const key = id + (t.colorSpace || ""); if (same.has(key)) { m.material[k] = same.get(key); continue; } const n = t.clone(); same.set(key, n); n.source = done.get(id); n.userData.mimeType = "image/jpeg"; n.needsUpdate = true; m.material[k] = n; } }); return o; }
const b64 = (buf) => new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result.split(",")[1]); r.readAsDataURL(new Blob([buf])); });
window.bake = async (k) => { const g = slim(await DISHES[k](), k === "fruit" ? 512 : 1024); g.updateMatrixWorld(true); const s = new THREE.Scene(); s.add(g); const box = V(g).getSize(new THREE.Vector3()); return { glb: await b64(await new GLTFExporter().parseAsync(g, { binary: true })), usdz: await b64(await new USDZExporter().parseAsync(s, { maxTextureSize: 1024, quickLookCompatible: true })), size: box.toArray() }; };
window.table = async () => { const g = slim(await load("wooden_table_02/wooden_table_02.gltf"), 1024); g.updateMatrixWorld(true); return { size: V(g).getSize(new THREE.Vector3()).toArray(), glb: await b64(await new GLTFExporter().parseAsync(g, { binary: true })) }; };
