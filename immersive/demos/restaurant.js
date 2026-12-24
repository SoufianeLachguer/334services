/* Restaurant menu in 3D: the guest turns the dish, then sees it at its real size on the table (Quick Look on iPhone, Scene Viewer on Android).
   Original work by 334 Services. Dishes, table and room are scans and photographs of real ones (Poly Haven, CC0), prepared by bake.js. */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import qrcode from "qrcode-generator";
import { LANG, CALM, HOME, h, btn, brand, fmt, ease, dialog, failed, want } from "./ui.js";
const T = {
  en: { back: "Back to 334", title: "The tea room menu", table: "Table 12", drag: "Turn the plate", ar: "See it on my table", plate: (n) => `${n} cm wide, at its real size on your table`, real: "Dishes digitised from real ones, in a real dining room:", al: "Contains", none: "No declared allergen", qr: "Point your phone at the code", qrp: "The menu opens on your phone. Choose a dish, then “See it on my table”: the camera places it in front of you, at its real size.", foot: "Demonstration by 334. Imaginary menu and prices.", load: "The dish is on its way",
    d: [["Strawberry and chocolate cake", "Dark chocolate, fresh strawberries, to share between six", "gluten, eggs, milk"], ["Carrot cake", "Baked this morning, to share between four", "gluten, eggs, milk, nuts"], ["Butter croissants", "Two pieces, straight from the oven", "gluten, milk, eggs"], ["Fruit bowl", "Apple, pomegranate, kiwis and lychees", ""]] },
  fr: { back: "Retour à 334", title: "La carte du salon de thé", table: "Table 12", drag: "Faites tourner l’assiette", ar: "Voir sur ma table", plate: (n) => `${n} cm de large, à sa taille réelle sur votre table`, real: "Vrais plats numérisés, dans une vraie salle :", al: "Contient", none: "Aucun allergène déclaré", qr: "Visez le code avec votre téléphone", qrp: "La carte s’ouvre sur votre téléphone. Choisissez un plat, puis « Voir sur ma table » : la caméra le pose devant vous, à sa taille réelle.", foot: "Démonstration réalisée par 334. Carte et prix imaginaires.", load: "Le plat arrive",
    d: [["Gâteau chocolat et fraises", "Chocolat noir, fraises fraîches, à partager à six", "gluten, œufs, lait"], ["Carrot cake", "Préparé ce matin, à partager à quatre", "gluten, œufs, lait, fruits à coque"], ["Croissants au beurre", "Deux pièces, à la sortie du four", "gluten, lait, œufs"], ["Corbeille de fruits", "Pomme, grenade, kiwis et litchis", ""]] },
  es: { back: "Volver a 334", title: "La carta del salón de té", table: "Mesa 12", drag: "Haga girar el plato", ar: "Verlo en mi mesa", plate: (n) => `${n} cm de ancho, a su tamaño real sobre su mesa`, real: "Platos reales digitalizados, en una sala real:", al: "Contiene", none: "Sin alérgenos declarados", qr: "Apunte al código con su teléfono", qrp: "La carta se abre en su teléfono. Elija un plato y toque «Verlo en mi mesa»: la cámara lo coloca delante de usted, a su tamaño real.", foot: "Demostración de 334. Carta y precios imaginarios.", load: "El plato está en camino",
    d: [["Tarta de chocolate y fresas", "Chocolate negro y fresas frescas, para compartir entre seis", "gluten, huevos, leche"], ["Tarta de zanahoria", "Horneada esta mañana, para compartir entre cuatro", "gluten, huevos, leche, frutos de cáscara"], ["Cruasanes de mantequilla", "Dos piezas, recién salidas del horno", "gluten, leche, huevos"], ["Frutero", "Manzana, granada, kiwis y lichis", ""]] },
  ar: { back: "العودة إلى 334", title: "قائمة صالون الشاي", table: "الطاولة 12", drag: "أديروا الطبق", ar: "شاهدوه على طاولتكم", plate: (n) => `عرضه ${n} سم، بحجمه الحقيقي على طاولتكم`, real: "أطباق حقيقية مُرقمنة، في قاعة حقيقية:", al: "يحتوي على", none: "لا مسبّبات حساسية معلنة", qr: "وجّهوا هاتفكم نحو الرمز", qrp: "تُفتح القائمة على هاتفكم. اختاروا طبقاً ثم «شاهدوه على طاولتكم»، فتضعه الكاميرا أمامكم بحجمه الحقيقي.", foot: "عرض تجريبي من إعداد 334. القائمة والأسعار خيالية.", load: "الطبق في الطريق",
    d: [["كعكة الشوكولاتة والفراولة", "شوكولاتة داكنة وفراولة طازجة، تكفي ستة أشخاص", "الغلوتين والبيض والحليب"], ["كعكة الجزر", "خُبزت هذا الصباح، تكفي أربعة أشخاص", "الغلوتين والبيض والحليب والمكسرات"], ["كرواسون بالزبدة", "قطعتان خارجتان للتوّ من الفرن", "الغلوتين والحليب والبيض"], ["سلة فواكه", "تفاح ورمان وكيوي وليتشي", ""]] },
}[LANG];
const ID = ["strawberry", "cake", "croissant", "fruit"], PRICE = [34, 32, 6, 9], CM = [34, 44, 27, 29], WIDE = [[.5, .5], [.66, .46], [.41, .41], [.38, .38]];
document.title = "Demo 334, " + T.title;
const top = h("header", "top"), back = h("a", "bk", T.back); back.href = HOME; top.append(brand(), back);
const stage = h("div", "st"), hint = h("p", "hint", T.drag), wait = h("p", "wait", T.load); stage.append(hint, wait); stage.dir = "ltr"; hint.dir = wait.dir = "auto";
const credit = h("a", "", "Poly Haven"); credit.href = "https://polyhaven.com"; credit.target = "_blank"; credit.rel = "noopener";
const list = h("ul", "ds"), ar = h("a", "go", T.ar), size = h("p", "sz"), card = h("section", "card", h("div", "hd", h("h1", "", T.title), h("span", "", T.table)), list, h("div", "act", ar, size), want(), h("p", "ft", T.foot + " " + T.real + " ", credit, " (CC0).")); size.setAttribute("aria-live", "polite");
document.body.append(top, stage, card);
const B = T.d.map(([n, x, al], i) => { const b = btn("", "", () => show(i)); b.append(h("span", "n", n), h("span", "p", fmt(PRICE[i])), h("span", "x", x), h("span", "a", al ? `${T.al}${LANG === "fr" ? "\u00a0" : ""}: ${al}` : T.none)); list.append(h("li", "", b)); return b; });

/* on the table: the phone's own viewer does it, a computer shows the code to open the menu on a phone */
const url = (e) => new URL(`${ID[cur]}.${e}`, location.href).href; let cur = -1;
const ios = document.createElement("a").relList.supports?.("ar"), android = /android/i.test(navigator.userAgent);
const box = h("div", "qr"), qr = dialog(box, h("h2", "", T.qr), h("p", "", T.qrp));
function link() {
  if (ios) { ar.rel = "ar"; ar.href = url("usdz") + "#allowsContentScaling=0"; if (!ar.querySelector("img")) { const i = h("img"); i.alt = ""; i.src = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="; ar.replaceChildren(i, T.ar); } }
  else if (android) ar.href = `intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(url("glb"))}&mode=ar_preferred&resizable=false&title=${encodeURIComponent(T.d[cur][0])}#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(location.href)};end;`;
  else ar.href = "#";
}
ar.addEventListener("click", (e) => { if (ios || android) return; e.preventDefault(); const q = qrcode(0, "M"); q.addData(location.href.split("#")[0].split("?")[0] + `?l=${LANG}&d=${ID[cur]}`); q.make(); box.innerHTML = q.createSvgTag({ cellSize: 6, margin: 0, scalable: true }); qr.showModal(); });

let R; try { R = new THREE.WebGLRenderer({ antialias: true }); } catch (_) { failed(); }
const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(32, 1, 0.05, 30), O = R && new OrbitControls(C, R.domElement), G = new GLTFLoader(), cache = {}; let on = null, off = null, t0 = 0, seen = true, under = null;
if (R) {
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 0.95; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; stage.prepend(R.domElement); R.domElement.setAttribute("aria-hidden", "true");
  Object.assign(O, { enableDamping: true, dampingFactor: 0.07, enablePan: false, enableZoom: true, minDistance: 0.42, maxDistance: 1.1, minPolarAngle: 0.25, maxPolarAngle: 1.42, autoRotate: !CALM, autoRotateSpeed: 0.7 }); O.target.set(0, 0.025, 0); C.position.set(0.26, 0.29, 0.7);
  O.addEventListener("start", () => { O.autoRotate = false; hint.classList.add("off"); });
  const sun = new THREE.DirectionalLight("#fff1dc", 2.6); sun.position.set(-0.55, 0.8, 0.25); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -0.45, right: 0.45, top: 0.45, bottom: -0.45, near: 0.1, far: 2.4 }); sun.shadow.radius = 7; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.002; S.add(sun);
  /* light measured in the room, and the photograph of that same room behind the table */
  const TURN = 1.95; new RGBELoader().load("room.hdr", (t) => { t.mapping = THREE.EquirectangularReflectionMapping; S.environment = t; S.environmentIntensity = 0.9; S.environmentRotation.y = TURN; });
  new THREE.TextureLoader().load("room.webp", (t) => { t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; S.background = t; S.backgroundRotation.y = TURN; });
  const tx = (f, srgb) => { const t = new THREE.TextureLoader().load(f); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  G.load("table.glb", (g) => { const o = g.scene, b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3()); o.position.set(-c.x, -b.max.y, -c.z); o.traverse((m) => { if (m.isMesh) { m.receiveShadow = true; } }); S.add(o); o.updateMatrixWorld(true); let y = -1; for (const [x, z] of [[0, 0], [.05, .05], [-.05, .05], [.05, -.05], [-.05, -.05]]) { const q = new THREE.Raycaster(new THREE.Vector3(x, .5, z), new THREE.Vector3(0, -1, 0)).intersectObject(o, true)[0]; if (q) y = Math.max(y, q.point.y); } if (y > -1) o.position.y -= y; });
  /* where the plate meets the wood */
  const c = document.createElement("canvas"), g = c.getContext("2d"); c.width = c.height = 256; const l = g.createRadialGradient(128, 128, 20, 128, 128, 128); [[0, .9], [.5, .8], [.68, .42], [.84, .13], [1, 0]].forEach(([k, a]) => l.addColorStop(k, `rgba(38,16,6,${a})`)); g.fillStyle = l; g.fillRect(0, 0, 256, 256); under = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false })); under.rotation.x = -Math.PI / 2; under.position.y = .0012; S.add(under);
  const fit = () => { const w = stage.clientWidth, H = stage.clientHeight; R.setSize(w, H); C.aspect = w / H; C.fov = C.aspect < 0.9 ? 44 : 32; C.updateProjectionMatrix(); }; new ResizeObserver(fit).observe(stage); fit();
  new IntersectionObserver((e) => { seen = e[0].isIntersecting; }).observe(stage);
  R.setAnimationLoop((t) => { if (!seen || document.hidden) return; O.update(); const k = CALM ? 1 : Math.min(1, (t - t0) / 750), e = ease(k); if (on) { under.scale.set(...WIDE[cur], 1); under.material.opacity = e; on.position.set((1 - e) * 0.42, (1 - e) * 0.05, 0); on.rotation.y = (1 - e) * 1.6; } if (off) { off.position.x = -e * 0.9; off.visible = k < 0.6; if (k === 1) { S.remove(off); off = null; } } R.render(S, C); });
}
const get = (i) => (cache[i] ||= G.loadAsync(ID[i] + ".glb").then((g) => { g.scene.traverse((m) => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; if (m.material.map) m.material.map.anisotropy = 8; } }); return g.scene; }));
async function show(i) {
  if (i === cur) return; cur = i; B.forEach((b, k) => b.setAttribute("aria-pressed", k === i)); size.textContent = T.plate(CM[i]); link(); if (!R) return;
  wait.classList.add("on"); const o = await get(i); if (cur !== i) return; wait.classList.remove("on"); if (off) S.remove(off); off = on; on = o; o.visible = true; S.add(o); t0 = performance.now(); if (innerWidth > 900) get((i + 1) % 4);
}
window.demo = { show, O, C, S };
show(Math.max(0, ID.indexOf(new URLSearchParams(location.search).get("d"))));
