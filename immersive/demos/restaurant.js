/* Restaurant menu in 3D: the guest turns the dish, then sees it at its real size on the table (Quick Look on iPhone, Scene Viewer on Android).
   Original work by 334 Services. Food models: Poly Haven and Microsoft (CC0), prepared by bake.js. */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import qrcode from "qrcode-generator";
import { LANG, CALM, HOME, h, btn, brand, fmt, ease, dialog, failed, want } from "./ui.js";
const T = {
  en: { back: "Back to 334", title: "Tonight’s menu", table: "Table 12", drag: "Turn the plate", ar: "See it on my table", plate: (n) => `A ${n} cm plate, at its real size on your table`, al: "Contains", none: "No declared allergen", qr: "Point your phone at the code", qrp: "The menu opens on your phone. Choose a dish, then “See it on my table”: the camera places it in front of you, at its real size.", foot: "Demonstration by 334. Imaginary menu and prices.", load: "The dish is on its way",
    d: [["Avocado and lime", "Ripe avocado, lime, coriander, flaked salt", ""], ["Whole roast fish", "Cooked on the bone, lemon and fresh herbs", "fish"], ["Carrot cake", "Baked this morning, to share between four", "gluten, eggs, milk, nuts"], ["Butter croissants", "Two pieces, straight from the oven", "gluten, milk, eggs"]] },
  fr: { back: "Retour à 334", title: "La carte du soir", table: "Table 12", drag: "Faites tourner l’assiette", ar: "Voir sur ma table", plate: (n) => `Assiette de ${n} cm, à sa taille réelle sur votre table`, al: "Contient", none: "Aucun allergène déclaré", qr: "Visez le code avec votre téléphone", qrp: "La carte s’ouvre sur votre téléphone. Choisissez un plat, puis « Voir sur ma table » : la caméra le pose devant vous, à sa taille réelle.", foot: "Démonstration réalisée par 334. Carte et prix imaginaires.", load: "Le plat arrive",
    d: [["Avocat au citron vert", "Avocat mûr à point, citron vert, coriandre, fleur de sel", ""], ["Poisson entier rôti", "Cuit sur l’arête, citron et herbes fraîches", "poisson"], ["Carrot cake", "Préparé ce matin, à partager à quatre", "gluten, œufs, lait, fruits à coque"], ["Croissants au beurre", "Deux pièces, à la sortie du four", "gluten, lait, œufs"]] },
  es: { back: "Volver a 334", title: "La carta de esta noche", table: "Mesa 12", drag: "Haga girar el plato", ar: "Verlo en mi mesa", plate: (n) => `Plato de ${n} cm, a su tamaño real sobre su mesa`, al: "Contiene", none: "Sin alérgenos declarados", qr: "Apunte al código con su teléfono", qrp: "La carta se abre en su teléfono. Elija un plato y toque «Verlo en mi mesa»: la cámara lo coloca delante de usted, a su tamaño real.", foot: "Demostración de 334. Carta y precios imaginarios.", load: "El plato está en camino",
    d: [["Aguacate con lima", "Aguacate en su punto, lima, cilantro y sal en escamas", ""], ["Pescado entero asado", "Hecho con su espina, limón y hierbas frescas", "pescado"], ["Tarta de zanahoria", "Horneada esta mañana, para compartir entre cuatro", "gluten, huevos, leche, frutos de cáscara"], ["Cruasanes de mantequilla", "Dos piezas, recién salidas del horno", "gluten, leche, huevos"]] },
  ar: { back: "العودة إلى 334", title: "قائمة المساء", table: "الطاولة 12", drag: "أديروا الطبق", ar: "شاهدوه على طاولتكم", plate: (n) => `طبق بقطر ${n} سم، بحجمه الحقيقي على طاولتكم`, al: "يحتوي على", none: "لا مسبّبات حساسية معلنة", qr: "وجّهوا هاتفكم نحو الرمز", qrp: "تُفتح القائمة على هاتفكم. اختاروا طبقاً ثم «شاهدوه على طاولتكم»، فتضعه الكاميرا أمامكم بحجمه الحقيقي.", foot: "عرض تجريبي من إعداد 334. القائمة والأسعار خيالية.", load: "الطبق في الطريق",
    d: [["أفوكادو بالليمون الأخضر", "أفوكادو ناضج، ليمون أخضر، كزبرة ورقائق ملح", ""], ["سمكة كاملة مشوية", "مطهوة على العظم مع الليمون والأعشاب الطازجة", "السمك"], ["كعكة الجزر", "خُبزت هذا الصباح، تكفي أربعة أشخاص", "الغلوتين والبيض والحليب والمكسرات"], ["كرواسون بالزبدة", "قطعتان خارجتان للتوّ من الفرن", "الغلوتين والحليب والبيض"]] },
}[LANG];
const ID = ["avocado", "fish", "cake", "croissant"], PRICE = [11, 26, 32, 6], CM = [25, 38, 30, 25];
document.title = "Demo 334, " + T.title;
const top = h("header", "top"), back = h("a", "bk", T.back); back.href = HOME; top.append(brand(), back);
const stage = h("div", "st"), hint = h("p", "hint", T.drag), wait = h("p", "wait", T.load); stage.append(hint, wait); stage.dir = "ltr"; hint.dir = wait.dir = "auto";
const list = h("ul", "ds"), ar = h("a", "go", T.ar), size = h("p", "sz"), card = h("section", "card", h("div", "hd", h("h1", "", T.title), h("span", "", T.table)), list, h("div", "act", ar, size), want(), h("p", "ft", T.foot)); size.setAttribute("aria-live", "polite");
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
const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(32, 1, 0.05, 30), O = R && new OrbitControls(C, R.domElement), G = new GLTFLoader(), cache = {}; let on = null, off = null, t0 = 0, dirty = 3, seen = true;
if (R) {
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 0.95; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; stage.prepend(R.domElement); R.domElement.setAttribute("aria-hidden", "true");
  Object.assign(O, { enableDamping: true, dampingFactor: 0.07, enablePan: false, enableZoom: true, minDistance: 0.42, maxDistance: 1.1, minPolarAngle: 0.25, maxPolarAngle: 1.42, autoRotate: !CALM, autoRotateSpeed: 0.7 }); O.target.set(0, 0.025, 0); C.position.set(0.28, 0.42, 0.62);
  O.addEventListener("start", () => { O.autoRotate = false; hint.classList.add("off"); });
  const sun = new THREE.DirectionalLight("#fff1dc", 2.6); sun.position.set(-0.55, 0.8, 0.25); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -0.45, right: 0.45, top: 0.45, bottom: -0.45, near: 0.1, far: 2.4 }); sun.shadow.radius = 7; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.002; S.add(sun);
  new RGBELoader().load("room.hdr", (t) => { t.mapping = THREE.EquirectangularReflectionMapping; S.environment = S.background = t; S.backgroundBlurriness = 0.32; S.environmentIntensity = 0.75; S.backgroundIntensity = 1; S.backgroundRotation.y = S.environmentRotation.y = 4.4; });
  const tx = (f, srgb) => { const t = new THREE.TextureLoader().load(f); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  G.load("table.glb", (g) => { const o = g.scene, b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3()); o.position.set(-c.x, -b.max.y, -c.z); o.traverse((m) => { if (m.isMesh) { m.receiveShadow = true; } }); S.add(o); });
  const fit = () => { const w = stage.clientWidth, H = stage.clientHeight; R.setSize(w, H); C.aspect = w / H; C.fov = C.aspect < 0.9 ? 44 : 32; C.updateProjectionMatrix(); }; new ResizeObserver(fit).observe(stage); fit();
  new IntersectionObserver((e) => { seen = e[0].isIntersecting; }).observe(stage);
  R.setAnimationLoop((t) => { if (!seen || document.hidden) return; O.update(); const k = CALM ? 1 : Math.min(1, (t - t0) / 750), e = ease(k); if (on) { on.position.set((1 - e) * 0.42, (1 - e) * 0.05, 0); on.rotation.y = (1 - e) * 1.6; } if (off) { off.position.x = -e * 0.9; off.visible = k < 0.6; if (k === 1) { S.remove(off); off = null; } } R.render(S, C); });
}
const get = (i) => (cache[i] ||= G.loadAsync(ID[i] + ".glb").then((g) => { g.scene.traverse((m) => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; if (m.material.map) m.material.map.anisotropy = 8; } }); return g.scene; }));
async function show(i) {
  if (i === cur) return; cur = i; B.forEach((b, k) => b.setAttribute("aria-pressed", k === i)); size.textContent = T.plate(CM[i]); link(); if (!R) return;
  wait.classList.add("on"); const o = await get(i); if (cur !== i) return; wait.classList.remove("on"); if (off) S.remove(off); off = on; on = o; o.visible = true; S.add(o); t0 = performance.now(); if (innerWidth > 900) get((i + 1) % 4);
}
window.demo = { show, O, C, S };
show(Math.max(0, ID.indexOf(new URLSearchParams(location.search).get("d"))) || (new URLSearchParams(location.search).has("d") ? 0 : 1));
