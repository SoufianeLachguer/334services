/* "334 Load": which goods fit in a container, and in what order to load them. Original work by 334 Services. Goods, container walls, floor and yard are scans and photographs of real ones (Poly Haven, CC0), prepared by cargo.py; the plan comes from packing.js. */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { GroundedSkybox } from "three/examples/jsm/objects/GroundedSkybox.js";
import { LANG, HOME, CALM, h, btn, MARK, ease, failed, want } from "./ui.js";
import { pack, valid } from "./packing.js";
const T = {
  en: { back: "Back to 334", title: "Will it all fit?", sub: "Choose a container and your goods. The tool finds the place of each piece.", cont: "Container", ft: (n) => `${n} ft`, k: { box: "Cardboard boxes", crate: "Crates", long: "Long crates", drum: "Drums" }, less: "Remove", more: "Add", full: "of the volume", of: (a, b) => `${a} of ${b} t`, ok: "Everything fits", out: (n) => (n === 1 ? "1 piece stays on the dock" : `${n} pieces stay on the dock`), none: "The container is empty", bal: { c: "Weight centred", b: "More weight at the back", d: "More weight near the door" }, step: (a, b) => `Piece ${a} of ${b}`, play: "Show the loading order", stop: "Pause", drag: "Drag to walk round the container", seq: "Loading step", note: "Demonstration: typical container sizes, imaginary goods and weights. A plan to be checked by your team before loading. Yard and goods: Poly Haven, CC0." },
  fr: { back: "Retour à 334", title: "Est-ce que tout rentre ?", sub: "Choisissez un conteneur et vos marchandises. L’outil trouve la place de chaque colis.", cont: "Conteneur", ft: (n) => `${n} pieds`, k: { box: "Cartons", crate: "Caisses", long: "Caisses longues", drum: "Fûts" }, less: "Retirer", more: "Ajouter", full: "du volume", of: (a, b) => `${a} t sur ${b}`, ok: "Tout rentre", out: (n) => (n === 1 ? "1 colis reste à quai" : `${n} colis restent à quai`), none: "Le conteneur est vide", bal: { c: "Poids centré", b: "Plus de poids au fond", d: "Plus de poids côté porte" }, step: (a, b) => `Colis ${a} sur ${b}`, play: "Voir l’ordre de chargement", stop: "Pause", drag: "Glissez pour tourner autour du conteneur", seq: "Étape du chargement", note: "Démonstration : dimensions courantes de conteneurs, marchandises et poids imaginaires. Un plan à faire vérifier par votre équipe avant de charger. Cour et marchandises : Poly Haven, CC0." },
  es: { back: "Volver a 334", title: "¿Cabe todo?", sub: "Elija un contenedor y su mercancía. La herramienta encuentra el sitio de cada bulto.", cont: "Contenedor", ft: (n) => `${n} pies`, k: { box: "Cajas de cartón", crate: "Cajones", long: "Cajones largos", drum: "Bidones" }, less: "Quitar", more: "Añadir", full: "del volumen", of: (a, b) => `${a} t de ${b}`, ok: "Cabe todo", out: (n) => (n === 1 ? "1 bulto se queda en el muelle" : `${n} bultos se quedan en el muelle`), none: "El contenedor está vacío", bal: { c: "Peso centrado", b: "Más peso al fondo", d: "Más peso junto a la puerta" }, step: (a, b) => `Bulto ${a} de ${b}`, play: "Ver el orden de carga", stop: "Pausa", drag: "Arrastre para girar alrededor del contenedor", seq: "Paso de la carga", note: "Demostración: medidas habituales de contenedores, mercancía y pesos imaginarios. Un plan que su equipo debe comprobar antes de cargar. Patio y mercancía: Poly Haven, CC0." },
  ar: { back: "العودة إلى 334", title: "هل يتسع لكل شيء؟", sub: "اختاروا الحاوية والبضائع، فتجد الأداة مكان كل طرد.", cont: "الحاوية", ft: (n) => `${n} قدماً`, k: { box: "كراتين", crate: "صناديق خشبية", long: "صناديق طويلة", drum: "براميل" }, less: "إنقاص", more: "إضافة", full: "من الحجم", of: (a, b) => `${a} طن من ${b}`, ok: "كل شيء يتسع", out: (n) => (n === 1 ? "طرد واحد يبقى على الرصيف" : n === 2 ? "طردان يبقيان على الرصيف" : `يبقى على الرصيف: ${n}`), none: "الحاوية فارغة", bal: { c: "الوزن متوازن", b: "الوزن أكبر في العمق", d: "الوزن أكبر قرب الباب" }, step: (a, b) => `الطرد ${a} من ${b}`, play: "شاهدوا ترتيب التحميل", stop: "إيقاف مؤقت", drag: "اسحبوا للدوران حول الحاوية", seq: "مرحلة التحميل", note: "عرض تجريبي: قياسات شائعة للحاويات، وبضائع وأوزان خيالية. على فريقكم مراجعة الخطة قبل التحميل. الساحة والبضائع: Poly Haven، CC0." },
}[LANG];
/* top = heaviest single piece a kind can carry on its lid, in kilograms */
const K = { box: { l: .6, w: .4, h: .4, kg: 18, top: 20, max: 120, by: 5 }, crate: { l: 1.2, w: .6, h: .5, kg: 85, top: 200, max: 40, by: 1 }, long: { l: 1.8, w: .8, h: .7, kg: 240, top: 300, max: 20, by: 1 }, drum: { l: .6, w: .6, h: .9, kg: 200, top: 100, max: 40, by: 1 } }, KEYS = Object.keys(K);
const CT = { 20: { l: 5.9, w: 2.35, h: 2.39, max: 28200 }, 40: { l: 12.03, w: 2.35, h: 2.39, max: 26700 } };
let ft = 20, plan, shown = 0; const count = { box: 45, crate: 12, long: 6, drum: 8 };
const num = (n, d = 0) => new Intl.NumberFormat({ en: "en-IE", fr: "fr-FR", es: "es-ES", ar: "ar-MA-u-nu-latn" }[LANG], { maximumFractionDigits: d }).format(n);

/* ---- page ---- */
const br = h("span", "br"); br.dir = "ltr"; br.innerHTML = `${MARK} Load`; const back = h("a", "bk", T.back); back.href = HOME;
const st = h("main", "st", h("header", "top", br, back), h("p", "hint", T.drag)), cts = h("div", "cts"), rows = h("div", "rows"), pc = h("b", "pc"), kg = h("span", "kg"), say = h("p", "say"), bal = h("p", "bal"), rng = h("input", "rng"), stp = h("p", "stp"); say.setAttribute("role", "status"); rng.type = "range"; rng.min = 0; rng.setAttribute("aria-label", T.seq); cts.setAttribute("role", "group"); cts.setAttribute("aria-label", T.cont);
const cb = [20, 40].map((n) => { const b = btn("ct", "", () => { ft = n; cb.forEach((x, i) => x.setAttribute("aria-pressed", [20, 40][i] === n)); refit(); shell(); look(); }); b.append(h("b", "", T.ft(n)), h("span", "", `${num(CT[n].l * CT[n].w * CT[n].h)} m³`)); b.setAttribute("aria-pressed", n === ft); cts.append(b); return b; });
const cell = Object.fromEntries(KEYS.map((k) => {
  const n = h("b", "n"), im = h("img"); im.src = k + ".webp"; im.alt = ""; im.width = im.height = 160; const d = K[k], sz = h("small", "", h("i", "", `${num(d.l * 100)} × ${num(d.w * 100)} × ${num(d.h * 100)} cm`), " ", h("i", "", `${d.kg} kg`)); sz.dir = "ltr";
  const ch = (s) => { count[k] = Math.max(0, Math.min(d.max, count[k] + s * d.by)); refit(); }, a = btn("pm", "−", () => ch(-1)), b = btn("pm", "+", () => ch(1)); a.setAttribute("aria-label", `${T.less}, ${T.k[k]}`); b.setAttribute("aria-label", `${T.more}, ${T.k[k]}`); rows.append(h("div", "rw", im, h("div", "", h("span", "", T.k[k]), sz), h("div", "q", a, n, b))); return [k, { n, a, b }];
}));
const pb = btn("go", T.play, () => (run ? halt() : play())), pn = h("aside", "pn", h("h1", "", T.title), h("p", "sub", T.sub), cts, rows, h("div", "res", h("div", "big", pc, h("span", "", T.full)), h("div", "", say, kg, bal)), h("div", "sq", stp, rng), pb, want(), h("p", "sm", T.note)); document.body.append(st, pn); document.title = "334 Load";
function refit() {
  halt(); plan = pack(CT[ft], K, count); shown = plan.P.length; for (const k of KEYS) { cell[k].n.textContent = count[k]; cell[k].a.disabled = !count[k]; cell[k].b.disabled = count[k] >= K[k].max; }
  pc.textContent = num(plan.vol * 100) + (LANG === "fr" || LANG === "es" ? "\u00a0%" : "%"); kg.textContent = T.of(num(plan.kg / 1000, 1), num(CT[ft].max / 1000, 1)); say.textContent = !plan.P.length ? T.none : plan.out.length ? T.out(plan.out.length) : T.ok; say.className = "say" + (plan.out.length ? " no" : ""); bal.textContent = plan.P.length ? T.bal[Math.abs(plan.bal) < .05 ? "c" : plan.bal < 0 ? "b" : "d"] : ""; rng.max = plan.P.length; pb.disabled = !plan.P.length; place(); at(shown);
}
function at(n) { shown = n; rng.value = n; stp.textContent = plan.P.length ? T.step(Math.round(n), plan.P.length) : ""; pose(); }
let run = 0;
const halt = () => { cancelAnimationFrame(run); run = 0; pb.textContent = T.play; };
function play() { if (shown >= plan.P.length) at(0); pb.textContent = T.stop; const v = Math.max(4, plan.P.length / 14); let t0 = performance.now(); const s = (t) => { const n = Math.min(plan.P.length, shown + (Math.min(80, t - t0) / 1000) * v); t0 = t; at(n); if (n < plan.P.length) run = requestAnimationFrame(s); else halt(); }; run = requestAnimationFrame(s); }
rng.addEventListener("input", () => { halt(); at(+rng.value); });

/* ---- scene ---- */
let place = () => {}, pose = () => {}, shell = () => {}, look = () => {};
function scene() {
  let R; try { R = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" }); } catch (_) { return failed(); }
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.15; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; st.prepend(R.domElement); R.domElement.setAttribute("aria-hidden", "true");
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, .1, 400), O = new OrbitControls(cam, R.domElement), tl = new THREE.TextureLoader(), an = R.capabilities.getMaxAnisotropy(); let dirty = true; const paint = () => (dirty = true);
  O.enablePan = false; O.enableZoom = false; O.enableDamping = !CALM; O.minPolarAngle = .75; O.maxPolarAngle = 1.5; O.rotateSpeed = .6; O.addEventListener("change", paint); R.domElement.style.touchAction = "pan-y";
  const tex = (f, srgb, rx = 1, ry = 1) => { const t = tl.load(f, paint); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = an; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  tl.load(innerWidth > 860 ? "yard.webp" : "yard-s.webp", (t) => { t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping; S.environment = t; S.environmentIntensity = 1.5; S.environmentRotation.y = SKY; const g = new GroundedSkybox(t, 4.2, 120, 64); g.rotation.y = SKY; g.position.y = 4.2 - .16; g.material.toneMapped = false; g.renderOrder = -1; S.add(g); paint(); });
  const SKY = -.35, sun = new THREE.DirectionalLight("#ffd9ab", 2.6); sun.position.set(9, 9, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 9, bottom: -9, near: 1, far: 40 }); S.add(sun);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: .5 })); gr.rotation.x = -Math.PI / 2; gr.position.y = -.155; gr.receiveShadow = true; S.add(gr);
  const box = new THREE.Group(), load = new THREE.Group(); S.add(box, load);

  /* the container: walls seen from inside only, so that the near ones never hide the goods */
  const steel = (w, ht) => { const m = new THREE.MeshStandardMaterial({ map: tex("side.webp", 1, w / 2.4, ht / 2.4), normalMap: tex("side-n.webp", 0, w / 2.4, ht / 2.4), roughness: .62, metalness: .15 }); m.normalScale.set(1.4, 1.4); return m; }, frame = new THREE.MeshStandardMaterial({ color: "#a83a24", roughness: .55, metalness: .2 }), dark = new THREE.MeshStandardMaterial({ color: "#23282c", roughness: .5, metalness: .6 });
  shell = () => {
    box.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); box.clear(); const { l, w, h: H } = CT[ft], t = .09, add = (g, m, x, y, z, ry = 0, rx = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.set(rx, ry, 0, "YXZ"); o.receiveShadow = true; box.add(o); return o; }, bar = (a, b, c, x, y, z) => { const o = add(new THREE.BoxGeometry(a, b, c), frame, x, y, z); o.castShadow = true; };
    const fl = new THREE.MeshStandardMaterial({ map: tex("floor.webp", 1, l / 2.4, 1), roughness: .8 }); add(new THREE.PlaneGeometry(l, w), fl, 0, -.002, 0, 0, -Math.PI / 2);
    add(new THREE.PlaneGeometry(l, H), steel(l, H), 0, H / 2, -w / 2); add(new THREE.PlaneGeometry(l, H), steel(l, H), 0, H / 2, w / 2, Math.PI); add(new THREE.PlaneGeometry(w, H), steel(w, H), -l / 2, H / 2, 0, Math.PI / 2);
    for (const z of [-1, 1]) { const Z = z * (w / 2 + t / 2); bar(l + 2 * t, .15, t, 0, -.077, Z); bar(l + 2 * t, t, t, 0, H + t / 2, Z); for (const x of [-1, 1]) bar(.13, H + .16, t + .02, x * (l / 2 + t / 2), H / 2 - .02, Z); }
    for (const x of [-1, 1]) { bar(t, .15, w, x * (l / 2 + t / 2), -.077, 0); bar(t, t, w, x * (l / 2 + t / 2), H + t / 2, 0); }
    /* doors, folded back along the sides */
    for (const z of [-1, 1]) { const d = new THREE.Group(); d.position.set(l / 2 + t, H / 2, z * (w / 2 + t)); const p = new THREE.Mesh(new THREE.BoxGeometry(.06, H - .03, w / 2 - .02), steel(w / 2, H)); p.position.z = -z * w / 4; p.castShadow = p.receiveShadow = true; d.add(p); for (const q of [.3, .72]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, H - .1, 10), dark); r.position.set(.06, 0, -z * w / 2 * q); r.castShadow = true; d.add(r); } d.rotation.y = z * -1.78; box.add(d); }
    paint();
  };
  look = () => { const n = innerWidth < 861, l = CT[ft].l, asp = st.clientWidth / st.clientHeight, d = Math.max(l * (n ? 1.02 : .92) / Math.tan(17 * Math.PI / 180) / 2 / Math.min(1.35, asp) + 4.2, 12); O.target.set(ft === 40 ? .6 : .7, 1.3, 0); cam.position.set(d * .5, d * .27, d * .8); cam.updateProjectionMatrix(); O.update(); paint(); };

  /* goods: one instanced mesh per part of each scanned model */
  const M = {}; const gl = new GLTFLoader(), dummy = new THREE.Object3D(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0); let ix = [];
  Promise.all(KEYS.map((k) => gl.loadAsync(k + ".glb").then((g) => { M[k] = []; g.scene.updateMatrixWorld(true); g.scene.traverse((o) => { if (!o.isMesh) return; const ge = o.geometry.clone().applyMatrix4(o.matrixWorld); o.material.side = THREE.FrontSide; const m = new THREE.InstancedMesh(ge, o.material, K[k].max); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; M[k].push(m); load.add(m); }); }))).then(() => { place(); pose(); window.demo.ready = true; }).catch(failed);
  place = () => { const c = {}; ix = plan.P.map((p) => (c[p.k] = (c[p.k] ?? -1) + 1)); for (const k of KEYS) (M[k] || []).forEach((m) => { m.count = (c[k] ?? -1) + 1; }); };
  pose = () => {
    const C = CT[ft]; plan.P.forEach((p, i) => { if (!M[p.k]) return; const a = Math.max(0, Math.min(1, shown - i)); if (a <= 0) dummy.matrix.copy(ZERO); else { const e = CALM ? 1 : ease(a), s = .985; dummy.position.set(p.x + p.l / 2 - C.l / 2 + (1 - e) * (C.l - p.x + 1.2), p.y + (1 - e) * .25, p.z + p.w / 2 - C.w / 2); dummy.rotation.set(0, p.r ? Math.PI / 2 : p.k === "box" ? (i % 2) * Math.PI : 0, 0); dummy.scale.set(s, 1, s); dummy.updateMatrix(); } for (const m of M[p.k]) m.setMatrixAt(ix[i], dummy.matrix); });
    for (const k of KEYS) (M[k] || []).forEach((m) => (m.instanceMatrix.needsUpdate = true)); paint();
  };
  const size = () => { const w = st.clientWidth, x = st.clientHeight; R.setSize(w, x, false); cam.aspect = w / x; look(); }; new ResizeObserver(size).observe(st); shell(); size();
  O.addEventListener("start", () => st.classList.add("td")); const loop = () => { requestAnimationFrame(loop); if (document.hidden) return; O.update(); if (dirty) { dirty = false; R.render(S, cam); } }; loop(); Object.assign(window.demo, { cam, O, paint });
}
window.demo = { get plan() { return plan; }, count, refit, at, play, valid: () => valid(CT[ft], plan.P), set(n) { cb[n === 20 ? 0 : 1].click(); } }; scene(); refit();
