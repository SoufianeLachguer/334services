/* "334 Estate": a flat visited in 360 degrees. The four panoramas come from one scene (estate/flat.py), so every point below is a real position in metres. */
import * as THREE from "three";
import { LANG, CALM, HOME, h, btn, MARK, inout, dialog, failed, want } from "./ui.js";
const T = {
  en: { t: "334 Estate", back: "Back to 334", title: "Three rooms facing south", sub: "82 m², fifth floor, balcony along the whole front", rooms: { living: "Living room", kitchen: "Kitchen", bedroom: "Bedroom", bathroom: "Bathroom" }, area: { living: "31 m²", kitchen: "22 m²", bedroom: "19 m²", bathroom: "14 m²" }, look: "Drag to look around", go: "Go to", plan: "Plan of the flat", visit: "Book a viewing", pick: "When would you like to come?", slots: ["Tuesday, 6 pm", "Thursday, 12:30 pm", "Saturday, 10 am"], ok: "Viewing requested", okp: "In a real tour, the agent gets your request with the rooms you looked at longest. Here, nothing is sent.", note: "Demonstration by 334. Flat and figures are imaginary.", full: "Full screen", close: "Close", zoom: ["Zoom in", "Zoom out"],
    i: { view: ["South-facing windows", "Two sliding windows, 2.50 m each, open onto the balcony."], floor: ["Oak floor", "The same floor runs from the living room to the bedroom."], worktop: ["5.20 m of worktop", "Hob, sink and room left for two people to cook."], fridge: ["Built-in fridge", "Tall cupboard with the fridge and freezer inside."], wardrobe: ["2.50 m of wardrobe", "Four doors, from the floor almost to the ceiling."], bath: ["Bath and shower", "A freestanding bath, and a walk-in shower behind the glass."], light: ["Daylight", "The window opens, so no need for a fan."] } },
  fr: { t: "334 Estate", back: "Retour à 334", title: "Trois pièces plein sud", sub: "82 m², cinquième étage, balcon sur toute la façade", rooms: { living: "Salon", kitchen: "Cuisine", bedroom: "Chambre", bathroom: "Salle de bains" }, area: { living: "31 m²", kitchen: "22 m²", bedroom: "19 m²", bathroom: "14 m²" }, look: "Glissez pour regarder autour de vous", go: "Aller :", plan: "Plan de l’appartement", visit: "Réserver une visite", pick: "Quand souhaitez-vous venir ?", slots: ["Mardi à 18 h", "Jeudi à 12 h 30", "Samedi à 10 h"], ok: "Visite demandée", okp: "Dans une vraie visite, l’agent reçoit votre demande avec les pièces que vous avez le plus regardées. Ici, rien n’est envoyé.", note: "Démonstration réalisée par 334. Appartement et chiffres imaginaires.", full: "Plein écran", close: "Fermer", zoom: ["Zoomer", "Dézoomer"],
    i: { view: ["Baies plein sud", "Deux baies coulissantes de 2,50 m ouvrent sur le balcon."], floor: ["Parquet en chêne", "Le même sol court du salon jusqu’à la chambre."], worktop: ["5,20 m de plan de travail", "Plaque, évier, et de la place pour cuisiner à deux."], fridge: ["Réfrigérateur intégré", "Une colonne qui cache le réfrigérateur et le congélateur."], wardrobe: ["2,50 m de rangement", "Quatre portes, du sol presque jusqu’au plafond."], bath: ["Bain et douche", "Une baignoire îlot, et une douche à l’italienne derrière la vitre."], light: ["Lumière du jour", "La fenêtre s’ouvre pour aérer après la douche."] } },
  es: { t: "334 Estate", back: "Volver a 334", title: "Tres ambientes al sur", sub: "82 m², quinta planta, balcón en toda la fachada", rooms: { living: "Salón", kitchen: "Cocina", bedroom: "Dormitorio", bathroom: "Baño" }, area: { living: "31 m²", kitchen: "22 m²", bedroom: "19 m²", bathroom: "14 m²" }, look: "Arrastre para mirar a su alrededor", go: "Ir a:", plan: "Plano del piso", visit: "Reservar una visita", pick: "¿Cuándo le gustaría venir?", slots: ["Martes, 18:00", "Jueves, 12:30", "Sábado, 10:00"], ok: "Visita solicitada", okp: "En una visita real, el agente recibe su solicitud con las estancias que más ha mirado. Aquí no se envía nada.", note: "Demostración de 334. El piso y las cifras son imaginarios.", full: "Pantalla completa", close: "Cerrar", zoom: ["Acercar", "Alejar"],
    i: { view: ["Ventanales al sur", "Dos ventanales correderos de 2,50 m dan al balcón."], floor: ["Suelo de roble", "El mismo suelo va del salón al dormitorio."], worktop: ["5,20 m de encimera", "Placa, fregadero y sitio para cocinar a dos."], fridge: ["Frigorífico integrado", "Una columna que oculta el frigorífico y el congelador."], wardrobe: ["2,50 m de armario", "Cuatro puertas, del suelo casi hasta el techo."], bath: ["Bañera y ducha", "Una bañera exenta y una ducha a ras de suelo tras el cristal."], light: ["Luz natural", "La ventana se abre para ventilar después de la ducha."] } },
  ar: { t: "334 Estate", back: "العودة إلى 334", title: "شقة مشمسة تطل على الجنوب", sub: "82 م²، الطابق الخامس، شرفة على طول الواجهة", rooms: { living: "غرفة الجلوس", kitchen: "المطبخ", bedroom: "غرفة النوم", bathroom: "الحمّام" }, area: { living: "31 م²", kitchen: "22 م²", bedroom: "19 م²", bathroom: "14 م²" }, look: "اسحبوا للنظر حولكم", go: "إلى", plan: "مخطط الشقة", visit: "احجزوا زيارة", pick: "متى تودّون الزيارة؟", slots: ["الثلاثاء، 6 مساءً", "الخميس، 12:30 ظهراً", "السبت، 10 صباحاً"], ok: "تم طلب الزيارة", okp: "في جولة حقيقية، يصل طلبكم إلى الوكيل مع الغرف التي أطلتم النظر إليها. هنا لا يُرسَل أي شيء.", note: "عرض توضيحي من 334. الشقة والأرقام من نسج الخيال.", full: "ملء الشاشة", close: "إغلاق", zoom: ["تكبير", "تصغير"],
    i: { view: ["نوافذ جنوبية", "نافذتان منزلقتان بعرض 2.50 م تفتحان على الشرفة."], floor: ["أرضية من البلوط", "الأرضية نفسها تمتد من غرفة الجلوس إلى غرفة النوم."], worktop: ["5.20 م من سطح العمل", "موقد وحوض ومساحة تكفي شخصين للطهي."], fridge: ["ثلاجة مدمجة", "خزانة عالية تخفي الثلاجة والمجمّد."], wardrobe: ["2.50 م من الخزائن", "أربعة أبواب من الأرض حتى السقف تقريباً."], bath: ["حوض استحمام ودش", "حوض مستقل، ودش مفتوح خلف الزجاج."], light: ["ضوء النهار", "تُفتح النافذة للتهوية بعد الاستحمام."] } },
}[LANG];
/* eye = where the panorama was taken; at = first look; to = doors; pins = details. x east, y north, z up. */
const R = {
  living: { eye: [3.3, 2.7], at: [.4, 1.7, .9], to: { kitchen: [3.6, 4.9, .25], bedroom: [6.6, 3.75, .8] }, pins: { view: [4.85, 0, 1.9], floor: [4.9, 1.9, .02] } },
  kitchen: { eye: [3.75, 5.25], at: [2.4, 7.7, 1.2], to: { living: [3.4, 3.1, .25], bathroom: [6.6, 5.4, .8] }, pins: { worktop: [2.6, 7.4, .95], fridge: [5.95, 7.35, 1.6] } },
  bedroom: { eye: [8, 3], at: [10.8, 2.0, .9], to: { living: [6.6, 3.75, .8] }, pins: { wardrobe: [7.2, 1.7, 1.75], view: [8.9, 0, 1.9] } },
  bathroom: { eye: [8.55, 6.1], at: [9.9, 7.9, 1.25], to: { kitchen: [6.6, 5.4, .8] }, pins: { bath: [9.75, 5.1, .75], light: [11, 6.6, 1.8] } },
};
const KEYS = Object.keys(R), EYE = 1.5;
const dir = (k, [x, y, z]) => { const [a, b] = R[k].eye; return { yaw: Math.atan2(x - a, y - b), pitch: Math.atan2(z - EYE, Math.hypot(x - a, y - b)) }; };

/* ---- page ---- */
const cv = document.createElement("canvas"), st = h("main", "st", cv), pins = h("div", "pins"), look = h("p", "look", T.look), cardB = h("p", ""), cardT = h("h2", ""), info = h("div", "info", cardT, cardB); info.hidden = true; info.setAttribute("role", "status");
const xi = btn("info-x", "×", () => { info.hidden = true; }); xi.setAttribute("aria-label", T.close); info.append(xi);
const br = h("span", "br"); br.dir = "ltr"; br.innerHTML = `${MARK} Estate`; const back = h("a", "bk", T.back); back.href = HOME; const top = h("header", "top", br, back);
const PX = 1 / 11, plan = h("div", "plan"); plan.dir = "ltr"; plan.setAttribute("role", "group"); plan.setAttribute("aria-label", T.plan);
const Z = { living: [0, 0, 6.6, 4.6], kitchen: [0, 4.6, 6.6, 3.4], bedroom: [6.6, 0, 4.4, 4.52], bathroom: [6.6, 4.52, 4.4, 3.48] }, zone = {};
for (const k of KEYS) { const [x, y, w, d] = Z[k], b = btn("zn", "", () => enter(k)); b.append(h("b", "", T.rooms[k]), h("span", "", T.area[k])); b.style.cssText = `left:${x * PX * 100}%;bottom:${y / 8 * 100}%;width:${w * PX * 100}%;height:${d / 8 * 100}%`; b.dir = document.documentElement.dir; zone[k] = b; plan.append(b); }
const me = h("i", "me"); plan.append(me);
const ask = () => { const d = dialog(h("h2", "", T.pick), ...T.slots.map((s) => btn("slot", s, () => { d.close(); const e = dialog(h("h2", "", T.ok), h("p", "slot-on", s), h("p", "", T.okp)); e.addEventListener("close", () => e.remove()); e.showModal(); }))); d.addEventListener("close", () => d.remove()); d.showModal(); };
const pn = h("aside", "pn", h("h1", "", T.title), h("p", "sub", T.sub), plan, btn("go", T.visit, ask), want(), h("p", "sm", T.note));
const zin = btn("zb", "+", () => { fovT = Math.max(38, fovT - 14); need(); }), zout = btn("zb", "−", () => { fovT = Math.min(92, fovT + 14); need(); }), fs = btn("zb", "", () => (document.fullscreenElement ? document.exitFullscreen() : st.requestFullscreen()));
fs.innerHTML = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M3 7.500V3h4.500M12.500 3H17v4.500M17 12.500V17h-4.500M7.500 17H3v-4.500" fill="none" stroke="currentColor" stroke-width="2"/></svg>'; zin.setAttribute("aria-label", T.zoom[0]); zout.setAttribute("aria-label", T.zoom[1]); fs.setAttribute("aria-label", T.full);
const tools = h("div", "tools", zin, zout); if (st.requestFullscreen) tools.append(fs);
st.append(pins, look, info, tools); document.body.append(st, top, pn);

/* ---- sphere ---- */
let G; try { G = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: "high-performance" }); } catch (e) { failed(); throw e; }
G.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(75, 1, .1, 50); C.rotation.order = "YXZ";
const U = { a: { value: null }, b: { value: null }, k: { value: 0 } };
const ball = new THREE.Mesh(new THREE.SphereGeometry(10, 96, 64), new THREE.ShaderMaterial({ side: THREE.BackSide, depthTest: false, uniforms: U, vertexShader: "varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader: "uniform sampler2D a,b;uniform float k;varying vec3 v;void main(){vec3 d=normalize(v);vec2 u=vec2(atan(d.x,-d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);vec4 p=textureLod(a,u,0.);if(k>0.)p=mix(p,textureLod(b,u,0.),k);gl_FragColor=vec4(p.rgb,1.);}" })); S.add(ball);
const tex = {}, load = (k) => (tex[k] ||= new Promise((ok, no) => new THREE.TextureLoader().load(`${k}.webp`, (t) => { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; G.initTexture(t); ok(t); }, undefined, no)));
let room = "", yaw = 0, pitch = 0, vy = 0, vp = 0, fov = 75, fovT = 75, busy = false, raf = 0, W = 1, H = 1, idle = !CALM, last = 0, anim = null, marks = [];
const need = () => { if (!raf) raf = requestAnimationFrame(tick); };
const size = () => { W = st.clientWidth; H = st.clientHeight; G.setSize(W, H, false); C.aspect = W / H; need(); };
const v3 = new THREE.Vector3();
function place() {
  for (const m of marks) { v3.set(Math.sin(m.yaw) * Math.cos(m.pitch), Math.sin(m.pitch), -Math.cos(m.yaw) * Math.cos(m.pitch)).multiplyScalar(9).project(C); const on = v3.z < 1 && Math.abs(v3.x) < 1.05 && Math.abs(v3.y) < 1.05; m.el.classList.toggle("off", !on || busy); if (on) m.el.style.transform = `translate(${((v3.x + 1) / 2 * W).toFixed(1)}px,${((1 - v3.y) / 2 * H).toFixed(1)}px)`; }
  const [x, y] = R[room].eye; me.style.left = x * PX * 100 + "%"; me.style.bottom = y / 8 * 100 + "%"; me.style.transform = `rotate(${yaw}rad)`;
}
function tick(n) {
  raf = 0; const dt = Math.min(.05, (n - last) / 1000); last = n; let go = false;
  if (anim) { const k = Math.min(1, (n - anim.t0) / anim.ms); anim.f(k); if (k < 1) go = true; else { const e = anim.end; anim = null; e && e(); go = true; } }
  else { if (Math.abs(vy) + Math.abs(vp) > .002) { yaw += vy * dt; pitch += vp * dt; const f = Math.exp(-dt * 4.5); vy *= f; vp *= f; go = true; } if (idle && !held && !document.hidden) { yaw += dt * .05; go = true; } }
  if (Math.abs(fovT - fov) > .05) { fov += (fovT - fov) * Math.min(1, dt * 9); go = true; }
  pitch = Math.max(-1.2, Math.min(1.2, pitch)); C.fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * (W / H < 1 ? 1.12 : Math.min(1, 1.6 / (W / H)))) * 180 / Math.PI; C.rotation.set(pitch, -yaw, 0); C.updateProjectionMatrix(); C.updateMatrixWorld(); if (U.a.value) G.render(S, C); if (room) place(); if (go) need();
}
const pinB = (c, label, d, f) => { const el = btn("pin " + c, "", f); el.append(h("i", ""), h("span", "", label)); pins.append(el); return { el, ...d }; };
function dress(k) {
  pins.replaceChildren(); marks = []; for (const [to, p] of Object.entries(R[k].to)) marks.push(pinB("door", T.rooms[to], dir(k, p), () => enter(to))), marks.at(-1).el.setAttribute("aria-label", `${T.go} ${T.rooms[to]}`);
  for (const [i, p] of Object.entries(R[k].pins)) marks.push(pinB("det", T.i[i][0], dir(k, p), () => { cardT.textContent = T.i[i][0]; cardB.textContent = T.i[i][1]; info.hidden = false; turn(dir(k, p)); }));
  for (const z of KEYS) zone[z].setAttribute("aria-pressed", z === k);
}
const near = (a, b) => b + Math.round((a - b) / (2 * Math.PI)) * 2 * Math.PI;
function turn(d, ms = 700, end) { idle = false; vy = vp = 0; const y0 = yaw, p0 = pitch, y1 = near(yaw, d.yaw), p1 = d.pitch * .8; anim = { t0: performance.now(), ms: CALM ? 1 : ms, f: (k) => { const e = inout(k); yaw = y0 + (y1 - y0) * e; pitch = p0 + (p1 - p0) * e; }, end }; last = performance.now(); need(); }
async function enter(k) {
  if (busy || k === room) return; busy = true; idle = false; info.hidden = true; look.classList.add("off"); let t; const door = R[room].to[k], from = room;
  try { t = await load(k); } catch (e) { busy = false; return; }
  const walk = () => { const f0 = fov, y0 = yaw, p0 = pitch, a = dir(k, R[k].at), keep = !!door; U.b.value = t; fovT = 75;
    anim = { t0: performance.now(), ms: CALM ? 1 : 800, f: (q) => { const e = inout(q); U.k.value = Math.max(0, (q - .25) / .75); fov = fovT = f0 - (f0 - 48) * Math.sin(Math.min(1, e * 1.2) * Math.PI / 2) * (1 - U.k.value) + (75 - f0) * U.k.value; pitch = p0 * (1 - e); },
      end: () => { U.a.value = t; U.k.value = 0; room = k; busy = false; fov = fovT = 75; history.replaceState(null, "", "#" + k); dress(k); turn(keep ? { yaw: near(yaw, a.yaw), pitch: a.pitch } : a, 1300); for (const z of Object.keys(R[k].to)) load(z); } }; last = performance.now(); need(); };
  if (door) turn(dir(from, door), 500, walk); else walk();
}

/* ---- hand, wheel, keys ---- */
let held = false, px = 0, py = 0, moved = 0; const P = new Map(); let pinch = 0;
cv.addEventListener("pointerdown", (e) => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); held = true; idle = false; if (!busy) anim = null; vy = vp = 0; px = e.clientX; py = e.clientY; moved = performance.now(); look.classList.add("off"); pinch = 0; });
cv.addEventListener("pointermove", (e) => { if (!P.has(e.pointerId)) return; P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) fovT = Math.max(38, Math.min(92, fovT * pinch / d)); pinch = d; px = e.clientX; py = e.clientY; need(); return; }
  if (busy) return; const s = C.fov * Math.PI / 180 / H, dx = (e.clientX - px) * s, dy = (e.clientY - py) * s, n = performance.now(), q = Math.max(8, n - moved) / 1000; px = e.clientX; py = e.clientY; moved = n; yaw -= dx; pitch += dy; vy = vy * .6 - dx / q * .4; vp = vp * .6 + dy / q * .4; need(); });
const up = (e) => { P.delete(e.pointerId); held = P.size > 0; pinch = 0; if (performance.now() - moved > 90 || CALM) vy = vp = 0; vy = Math.max(-4, Math.min(4, vy)); last = performance.now(); need(); }; cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
cv.addEventListener("wheel", (e) => { e.preventDefault(); fovT = Math.max(38, Math.min(92, fovT + e.deltaY * .04)); last = performance.now(); need(); }, { passive: false });
addEventListener("keydown", (e) => { if (document.querySelector("dialog[open]")) return; const s = .16; if (e.key === "ArrowLeft") yaw -= s; else if (e.key === "ArrowRight") yaw += s; else if (e.key === "ArrowUp") pitch += s; else if (e.key === "ArrowDown") pitch -= s; else if (e.key === "Escape") info.hidden = true; else return; idle = false; e.preventDefault(); need(); });
new ResizeObserver(size).observe(st); document.addEventListener("visibilitychange", () => { last = performance.now(); need(); });
document.title = "334 Estate"; const first = KEYS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "living";
st.classList.add("wait"); load(first).then((t) => { U.a.value = t; room = first; const a = dir(first, R[first].at); yaw = a.yaw - (CALM ? 0 : .25); pitch = a.pitch * .8; dress(first); st.classList.remove("wait"); size(); for (const z of Object.keys(R[first].to)) load(z); }).catch(failed);
window.demo = { enter, get room() { return room; }, get busy() { return busy; }, look(y, p, f = 75) { idle = false; anim = null; yaw = y; pitch = p; fov = fovT = f; need(); } };
