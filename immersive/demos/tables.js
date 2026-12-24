/* "334 Tables": a dining room seen by one camera, and which tables are free. The room is a picture drawn by tables/dining.py with its depth, so guests drawn live pass behind and in front of the furniture.
   The rules that turn "someone is there" into "taken" or "free" are adapted from Restaurant-Table-Occupancy-Detection (MIT, Copyright (c) 2026 Zihad): see demos/tables/LICENSE.txt. */
import * as THREE from "three";
import { LANG, CALM, HOME, h, btn, MARK, failed, want } from "./ui.js";
const T = {
  en: { back: "Back to 334", title: "Free tables, without walking the room", sub: "The camera you already have keeps this plan up to date. Your host seats guests straight away.", free: (n) => `${n === 1 ? "table free" : "tables free"} out of 9`, st: { free: "Free", taken: "Taken", wait: "Leaving" }, min: "min", tbl: "Table", hint: "Tap a table: guests sit down, or leave.", come: "Let guests in", full: "The room is full. Tap a table to free it.", since: "Tables taken since noon", avg: "Average time at a table", eyes: "What the camera sees", note: "Demonstration by 334. Room, guests and figures are imaginary, and time runs 30 times faster. No face is recognised.", lic: "Open-source credit", room: "Dining room seen from the camera" },
  fr: { back: "Retour à 334", title: "Les tables libres, sans faire le tour de la salle", sub: "Votre caméra tient ce plan à jour. À l’accueil, on installe les clients tout de suite.", free: (n) => `${n < 2 ? "table libre" : "tables libres"} sur 9`, st: { free: "Libre", taken: "Occupée", wait: "Départ" }, min: "min", tbl: "Table", hint: "Touchez une table : des clients s’installent, ou s’en vont.", come: "Faire entrer des clients", full: "La salle est pleine. Touchez une table pour la libérer.", since: "Tables occupées depuis midi", avg: "Temps moyen à table", eyes: "Ce que voit la caméra", note: "Démonstration réalisée par 334. Salle, clients et chiffres imaginaires, temps accéléré 30 fois. Aucun visage n’est reconnu.", lic: "Crédit open source", room: "Salle vue par la caméra" },
  es: { back: "Volver a 334", title: "Las mesas libres, sin recorrer la sala", sub: "Su cámara mantiene este plano al día. En la entrada, los clientes se sientan enseguida.", free: (n) => `${n === 1 ? "mesa libre" : "mesas libres"} de 9`, st: { free: "Libre", taken: "Ocupada", wait: "Se van" }, min: "min", tbl: "Mesa", hint: "Toque una mesa: los clientes se sientan o se van.", come: "Hacer pasar a clientes", full: "La sala está llena. Toque una mesa para liberarla.", since: "Mesas ocupadas desde mediodía", avg: "Tiempo medio en la mesa", eyes: "Lo que ve la cámara", note: "Demostración de 334. La sala, los clientes y las cifras son imaginarios, y el tiempo va 30 veces más rápido. No se reconoce ninguna cara.", lic: "Crédito de código abierto", room: "Sala vista por la cámara" },
  ar: { back: "العودة إلى 334", title: "الطاولات الشاغرة، من دون جولة في القاعة", sub: "الكاميرا الموجودة لديكم تُحدّث هذا المخطط، فيجلس الزبائن فور وصولهم.", free: () => "طاولات شاغرة من أصل 9", st: { free: "شاغرة", taken: "مشغولة", wait: "مغادرة" }, min: "دقيقة", tbl: "طاولة", hint: "المسوا طاولة: يجلس زبائن أو يغادرون.", come: "أدخلوا زبائن", full: "القاعة ممتلئة. المسوا طاولة لإخلائها.", since: "الطاولات المشغولة منذ الظهر", avg: "متوسط مدة الجلوس", eyes: "ما تراه الكاميرا", note: "عرض توضيحي من 334. القاعة والزبائن والأرقام من نسج الخيال، والوقت أسرع بثلاثين مرة. لا يتم التعرّف على أي وجه.", lic: "مصدر مفتوح", room: "القاعة كما تراها الكاميرا" },
}[LANG];
/* the same tables, camera and room as tables/dining.py, in metres */
const TB = [[4.2, 1.55, 4], [6.9, 1.55, 4], [9.1, 1.55, 2], [2.1, 4.25, 2], [4.9, 4.25, 4], [7.8, 4.25, 4], [3.0, 6.85, 4], [5.75, 6.85, 2], [8.3, 6.85, 4]].map(([x, y, s], n) => ({ x, y, s, n, d: s === 4 ? .84 : .62, status: "free", people: 0, since: 0, group: [] }));
const CAM = [.22, .22, 2.95], AIM = [5.7, 4.3, .28], LENS = 86, SPEED = 30, DOOR = [10.15, 2.95], IW = 1600, IH = 1200, NS = "http://www.w3.org/2000/svg";
const v3 = (x, y, z) => new THREE.Vector3(x, z, -y);

/* ---- page ---- */
const cv = document.createElement("canvas"), ov = document.createElementNS(NS, "svg"), st = h("main", "st", cv, ov); ov.setAttribute("viewBox", `0 0 ${IW} ${IH}`); ov.setAttribute("preserveAspectRatio", "xMidYMid slice"); ov.setAttribute("aria-hidden", "true"); cv.setAttribute("role", "img"); cv.setAttribute("aria-label", T.room);
const tags = h("div", "tags"); st.append(tags); const br = h("span", "br"); br.dir = "ltr"; br.innerHTML = `${MARK} Tables`; const back = h("a", "bk", T.back); back.href = HOME; const top = h("header", "top", br, back);
const clock = h("span", "clk"), eyes = btn("eye", T.eyes, () => { const on = eyes.getAttribute("aria-pressed") !== "true"; eyes.setAttribute("aria-pressed", on); st.classList.toggle("noeye", !on); see = on; }); eyes.setAttribute("aria-pressed", "true"); st.append(h("div", "bar", clock, eyes)); let see = true;
const big = h("b", ""), bigT = h("span", ""), cnt = h("p", "cnt", big, bigT), grid = h("div", "grid"), msg = h("p", "hint", T.hint); cnt.setAttribute("role", "status");
for (const t of TB) { t.tile = btn("tl", "", () => toggle(t)); t.tN = h("b", "", String(t.n + 1)); t.tS = h("span", ""); t.tS.dir = "auto"; t.tile.append(t.tN, t.tS); t.tag = btn("tag", "", () => toggle(t)); t.tag.tabIndex = -1; t.tag.setAttribute("aria-hidden", "true"); }
for (const t of [...TB].sort((a, b) => b.x + b.y - a.x - a.y)) tags.append(t.tag); // the nearest label on top
for (const n of [6, 7, 8, 3, 4, 5, 0, 1, 2]) grid.append(TB[n].tile);
const ch = document.createElementNS(NS, "svg"), chN = h("b", ""), avg = h("b", ""); ch.setAttribute("viewBox", "0 0 320 64"); ch.setAttribute("preserveAspectRatio", "none"); ch.setAttribute("aria-hidden", "true"); ch.innerHTML = '<path class="ar"/><path class="ln"/>';
const lic = h("a", "", T.lic); lic.href = "LICENSE.txt"; const go = btn("go", T.come, () => { const f = TB.filter((t) => t.status === "free" && !t.group.length); if (!f.length) { say(T.full); return; } arrive(f[Math.random() * f.length | 0]); });
document.body.append(st, top, h("aside", "pn", h("h1", "", T.title), h("p", "sub", T.sub), cnt, grid, msg, go, h("div", "fg", h("p", "", h("span", "", T.since), chN), ch, h("p", "", h("span", "", T.avg), avg)), want(), h("p", "sm", T.note + " ", lic)));
const say = (s) => { msg.textContent = s; clearTimeout(say.t); say.t = setTimeout(() => { msg.textContent = T.hint; }, 5000); };

/* ---- room ---- */
let G; try { G = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" }); } catch (e) { failed(); throw e; }
const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(2 * Math.atan(Math.tan(LENS * Math.PI / 360) * IH / IW) * 180 / Math.PI, IW / IH, .1, 30); C.position.copy(v3(...CAM)); C.lookAt(v3(...AIM)); C.updateMatrixWorld(); C.updateProjectionMatrix();
G.autoClear = false; const U = { dep: { value: null }, res: { value: new THREE.Vector2(1, 1) } }, DEP = `uniform sampler2D dep;uniform vec2 res;float ds(vec2 o){vec4 t=texture2D(dep,(gl_FragCoord.xy+o)/res);return(t.r*65280.+t.g*255.)/65535.*16.;}float shown(float z,float s){return(step(z,ds(vec2(-.4,-.4))+s)+step(z,ds(vec2(.4,-.4))+s)+step(z,ds(vec2(-.4,.4))+s)+step(z,ds(vec2(.4,.4))+s))*.25;}`;
const bgS = new THREE.Scene(), bgC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), bgM = new THREE.MeshBasicMaterial({ depthTest: false, depthWrite: false, toneMapped: false }); bgS.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgM));
S.add(new THREE.HemisphereLight("#fff4e6", "#8a6244", 1.75)); const sun = new THREE.DirectionalLight("#e8f0ff", 1.5); sun.position.copy(v3(8, 1, 5)); S.add(sun); const lamp = new THREE.DirectionalLight("#ffd9a8", .9); lamp.position.copy(v3(-4, -3, 6)); S.add(lamp);
const mats = {}, mat = (c, r = .85) => { if (mats[c]) return mats[c]; const m = new THREE.MeshStandardMaterial({ color: c, roughness: r, transparent: true }); m.onBeforeCompile = (s) => { s.uniforms.dep = U.dep; s.uniforms.res = U.res; s.vertexShader = "varying float vz;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nvz=-mvPosition.z;"); s.fragmentShader = "varying float vz;" + DEP + "\n" + s.fragmentShader.replace("#include <dithering_fragment>", "float sh=shown(vz,.03);if(sh<.1)discard;gl_FragColor.a*=sh;"); }; return (mats[c] = m); };
const flat = (frag, u) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { ...U, ...u }, vertexShader: "varying float vz;varying vec2 q;void main(){q=uv;vec4 p=modelViewMatrix*vec4(position,1.);vz=-p.z;gl_Position=projectionMatrix*p;}", fragmentShader: "varying float vz;varying vec2 q;" + DEP + frag });

/* floor marking of each table, under the furniture */
const COL = { free: "#63e6a4", taken: "#ffffff", wait: "#ffc04d" };
for (const t of TB) { const w = 2.1, d = t.d * 2; t.zm = flat("uniform vec3 c;uniform float o;uniform vec2 sz;void main(){vec2 p=abs(q-.5)*sz-(sz*.5-.16);float r=length(max(p,0.))+min(max(p.x,p.y),0.)-.16;float a=smoothstep(.0,-.02,r)*o*.42+smoothstep(.028,.012,abs(r+.03))*(.3+o*.65);gl_FragColor=vec4(c,a*shown(vz,.03));}", { c: { value: new THREE.Color(COL.free) }, o: { value: 1 }, sz: { value: new THREE.Vector2(w, d) } }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), t.zm); m.rotation.x = -Math.PI / 2; m.position.copy(v3(t.x, t.y, .012)); m.renderOrder = 1; S.add(m); t.poly = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => shot(v3(t.x + a * w / 2, t.y + b * d / 2, 0))); t.top = shot(v3(t.x, t.y, t.n === 2 ? 2 : 1.62)); }
function shot(p) { const q = p.clone().project(C); return [(q.x + 1) / 2 * IW, (1 - q.y) / 2 * IH]; }

/* ---- guests ---- */
const cap = (r, l, c, m) => { const g = new THREE.CapsuleGeometry(r, l, 5, 12); g.translate(0, -l / 2, 0); return new THREE.Mesh(g, m); };
const TORSO = new THREE.LatheGeometry([[0, 0], [.115, 0], [.135, .06], [.125, .18], [.15, .34], [.165, .43], [.145, .5], [.07, .545], [0, .55]].map(([a, b]) => new THREE.Vector2(a, b)), 20); TORSO.scale(.78, 1, 1.22); TORSO.computeVertexNormals();
const HEAD = new THREE.SphereGeometry(.1, 20, 16); HEAD.scale(1, 1.22, .86); const HAIR = new THREE.SphereGeometry(.108, 20, 12, 0, Math.PI * 2, 0, Math.PI * .56); HAIR.scale(1.02, 1.2, .92); const BUN = new THREE.SphereGeometry(.075, 14, 10), SHOE = new THREE.SphereGeometry(.05, 12, 8); SHOE.scale(1.9, .8, .85);
const BLOB = flat("void main(){float r=length(q-.5)*2.;gl_FragColor=vec4(.06,.03,.01,smoothstep(1.,.1,r)*.5*shown(vz,.03));}", {}), BLOBG = new THREE.PlaneGeometry(.8, .8); BLOBG.rotateX(-Math.PI / 2);
const TOP = ["#d8cfc2", "#31506b", "#b5563c", "#6c7d5a", "#e9e4e0", "#8a93a0", "#c99a4e", "#3a3f4a", "#a8b9c4", "#7b4a4a"], LEG = ["#2b3542", "#4b4a48", "#7a6a56", "#1f2730", "#56657a"], SKIN = ["#e8b997", "#c98d66", "#8a5a3c", "#f0c9ab", "#6a4330", "#b67a52"], HC = ["#2a1c14", "#5b3a22", "#16120f", "#a8763e", "#8c8a86", "#3d2a1e"]; let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), one = (a) => a[rnd() * a.length | 0];
function person() {
  const g = new THREE.Group(), body = new THREE.Group(), up = new THREE.Group(), top = mat(one(TOP)), leg = mat(one(LEG)), skin = mat(one(SKIN), .6), hair = mat(one(HC), .7), tall = .94 + rnd() * .1; g.add(body); body.add(up); up.add(new THREE.Mesh(TORSO, top));
  const neck = cap(.045, .08, 0, skin); neck.position.y = .62; const head = new THREE.Group(); head.position.set(.015, .72, 0); head.add(new THREE.Mesh(HEAD, skin)); const hr = new THREE.Mesh(HAIR, hair); hr.rotation.z = .32; hr.position.set(-.008, .008, 0); head.add(hr); if (rnd() < .45) { const b = new THREE.Mesh(BUN, hair); b.position.set(-.1, -.03, 0); b.scale.set(.8, 1.7, 1.15); head.add(b); } up.add(neck, head);
  const L = [], A = []; for (const s of [-1, 1]) { const th = cap(.068, .38, 0, leg), sh = cap(.05, .38, 0, leg), ft = new THREE.Mesh(SHOE, mat("#2a2724")); th.position.set(0, 0, s * .085); sh.position.y = -.42; ft.position.set(.045, -.43, 0); sh.add(ft); th.add(sh); body.add(th); L.push([th, sh]); const a = cap(.043, .22, 0, top), f = cap(.034, .2, 0, rnd() < .5 ? skin : top), hd = new THREE.Mesh(BUN, skin); hd.scale.set(.55, .7, .45); hd.position.y = -.25; a.position.set(0, .46, s * .195); f.position.y = -.26; f.add(hd); a.add(f); up.add(a); A.push([a, f]); }
  const bl = new THREE.Mesh(BLOBG, BLOB); bl.position.y = .01; bl.renderOrder = 2; g.add(bl); g.scale.setScalar(tall); g.traverse((o) => { if (o !== bl) o.renderOrder = 3; }); S.add(g);
  const box = document.createElementNS(NS, "path"), dot = document.createElementNS(NS, "circle"); dot.setAttribute("r", 7); ov.append(box, dot);
  return { g, body, up, head, L, A, tall, x: 0, y: 0, a: 0, sit: 0, ph: rnd() * 9, way: [], wait: 0, v: 1.25 + rnd() * .25, box, dot, foot: [0, 0] };
}
function pose(p, dt) {
  p.ph += dt; const k = p.sit, w = p.moving ? 1 - k : 0, s = Math.sin(p.step || 0); p.g.position.copy(v3(p.x, p.y, 0)); p.g.rotation.y = p.a; p.body.position.y = .9 * (1 - k) + .52 / p.tall * k + (w ? Math.abs(Math.cos(p.step)) * .025 : 0);
  p.L.forEach(([t, c], i) => { const q = i ? s : -s; t.rotation.z = k * 1.5 + w * q * .4; t.rotation.x = k * (i ? -.08 : .08); c.rotation.z = -k * 1.45 - w * (.08 + Math.max(0, -q) * .34); });
  const eat = Math.max(0, Math.sin(p.ph * .55 + p.x * 3)) ** 6; p.A.forEach(([a, f], i) => { const q = i ? -s : s, e = i ? eat : 0; a.rotation.z = k * (.55 + e * .35) + w * q * .5; a.rotation.x = (i ? -1 : 1) * (.07 + k * .12); f.rotation.z = k * (.95 + e * 1.05) + (1 - k) * .18 + w * .25; f.rotation.x = k * (i ? .35 : -.35); });
  p.up.rotation.z = -k * (.07 + Math.sin(p.ph * .4) * .035) - w * .04; p.head.rotation.y = Math.sin(p.ph * .5 + p.x) * .45 * k; p.head.rotation.z = -k * (.06 + eat * .12);
}
const turnTo = (p, a, dt, s = 9) => { let d = (a - p.a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; p.a += d * Math.min(1, dt * s); };
/* aisles: y = 2.9 and y = 5.55 between the rows, x = 9.75 along the windows */
const aisle = (t) => (t.y > 6 ? 5.55 : 2.9), road = (t, x) => (t.y > 6 ? [[9.75, 2.95], [9.75, 5.55]] : []).concat([[x, aisle(t)]]);
const seats = (t) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].slice(0, t.s === 4 ? 4 : 0).map(([d, v]) => [t.x + d * .66, t.y + v * .32, d]).concat(t.s === 2 ? [[t.x - .66, t.y, -1], [t.x + .66, t.y, 1]] : []);
const all = new Set();
function arrive(t, now) {
  const s = seats(t), n = t.s === 2 ? 2 : 2 + (rnd() * 3 | 0), off = rnd() * 4 | 0, from = CALM || now; t.stay = 32 + rnd() * 34; t.leaving = false;
  for (let i = 0; i < n; i++) { const [x, y, d] = t.s === 2 ? s[i] : s[n === 2 ? (off % 2) * 2 + i : i], p = person(), bx = x + d * .42; p.seat = [x, y, d]; p.bx = bx; p.t = t; t.group.push(p); all.add(p); if (from) { p.x = x; p.y = y; p.a = d > 0 ? Math.PI : 0; p.sit = 1; p.st = "sat"; } else { p.x = DOOR[0] + .3; p.y = DOOR[1] + (i % 2) * .25; p.a = Math.PI; p.wait = i * .75; p.st = "in"; p.way = [...road(t, bx), [bx, y]]; } }
}
function depart(t) { t.leaving = true; t.group.forEach((p, i) => { p.st = "up"; p.wait = i * .7; }); }
function toggle(t) { if (t.leaving) return; if (!t.group.length) arrive(t); else if (t.group.every((p) => p.st === "sat")) depart(t); }
function gone(p) { S.remove(p.g); p.box.remove(); p.dot.remove(); all.delete(p); const i = p.t.group.indexOf(p); if (i > -1) p.t.group.splice(i, 1); if (!p.t.group.length) p.t.leaving = false; }
function move(p, dt) {
  p.moving = false; if (p.wait > 0) { p.wait -= dt; p.g.visible = p.st !== "in"; return; } p.g.visible = true;
  if (p.st === "in" || p.st === "out") { const [x, y] = p.way[0], dx = x - p.x, dy = y - p.y, l = Math.hypot(dx, dy), s = p.v * dt; p.moving = true; p.step = (p.step || 0) + dt * p.v * 4.6; turnTo(p, Math.atan2(dy, dx), dt); if (l <= s) { p.x = x; p.y = y; p.way.shift(); if (!p.way.length) { if (p.st === "in") { p.st = "down"; p.k = 0; } else gone(p); } } else { p.x += dx / l * s; p.y += dy / l * s; } }
  else if (p.st === "down" || p.st === "up") { const dn = p.st === "down"; p.k = Math.min(1, (p.k || 0) + dt / (CALM ? .01 : 1.1)); const e = dn ? p.k : 1 - p.k, q = e * e * (3 - 2 * e); p.sit = Math.max(0, (q - .35) / .65); p.x = p.bx + (p.seat[0] - p.bx) * q; p.y = p.seat[1]; turnTo(p, p.seat[2] > 0 ? Math.PI : 0, dt); if (p.k >= 1) { p.k = 0; if (dn) { p.st = "sat"; p.sit = 1; } else { p.st = "out"; p.sit = 0; const r = road(p.t, p.bx).reverse(); p.way = [...r, DOOR, [10.6, 2.95]]; if (CALM) gone(p); } } }
}
/* ---- what the camera makes of it: a box around each person, one point at its foot, and the table that point falls in ---- */
const q3 = new THREE.Vector3(), inside = ([x, y], P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
function detect(p) {
  p.g.updateMatrixWorld(true); let a = 1e9, b = 1e9, c = -1e9, d = -1e9; const add = (o, r) => { q3.setFromMatrixPosition(o.matrixWorld); const z = q3.distanceTo(C.position), [x, y] = shot(q3), s = r / z * IW / (2 * Math.tan(LENS * Math.PI / 360)); a = Math.min(a, x - s); c = Math.max(c, x + s); b = Math.min(b, y - s); d = Math.max(d, y + s); };
  add(p.head, .16); p.L.forEach(([, s]) => { add(s, .08); add(s.children[0], .07); }); p.A.forEach(([u, f]) => { add(u, .07); add(f, .06); }); p.foot = [(a + c) / 2, d - 6]; p.rect = [a, b, c, d];
}
const ENTER = 1.2, LEAVE = 2.2; let real = 0, mins = 768, done = [41, 52, 38, 47], hist = [];
function judge(t) {
  t.people = 0; for (const p of all) if (p.g.visible && inside(p.foot, t.poly)) t.people++; const here = t.people > 0;
  if (here) { t.gone = 0; t.here ||= real; } else { t.gone ||= real; t.here = 0; }
  if (t.status === "free") { if (here && real - t.here >= ENTER) { t.status = "taken"; t.since = mins; } }
  else if (!here) { t.status = "wait"; if (real - t.gone >= LEAVE) { t.status = "free"; done.push(mins - t.since); done = done.slice(-12); } }
  else t.status = "taken";
}
/* ---- numbers on screen ---- */
const taken = () => TB.filter((t) => t.status !== "free").length; let shownAt = "";
function show() {
  const f = 9 - taken(); clock.textContent = `${Math.floor(mins / 60) % 24}:${String(Math.floor(mins % 60)).padStart(2, "0")}`; clock.dir = "ltr";
  for (const t of TB) { const m = Math.max(0, Math.floor(mins - t.since)), s = t.status === "taken" ? `${m} ${T.min}` : T.st[t.status], key = t.status + s; if (t.key === key) continue; t.key = key; t.tS.textContent = s; t.tile.dataset.s = t.tag.dataset.s = t.status; t.tile.setAttribute("aria-label", `${T.tbl} ${t.n + 1}, ${T.st[t.status]}${t.status === "taken" ? `, ${s}` : ""}`); t.tag.replaceChildren(h("b", "", String(t.n + 1)), Object.assign(h("span", "", s), { dir: "auto" })); }
  const key = f + "|" + Math.floor(mins); if (key === shownAt) return; shownAt = key; big.textContent = f; bigT.textContent = T.free(f); hist.push([mins, 9 - f]); chN.textContent = 9 - f; avg.textContent = `${Math.round(done.reduce((a, b) => a + b, 0) / done.length)} ${T.min}`;
  const x = (m) => ((m - 720) / (mins - 720) * 320).toFixed(1), y = (n) => (60 - n / 9 * 54).toFixed(1); let d = ""; hist.forEach(([m, n], i) => { d += i ? `H${x(m)}V${y(n)}` : `M${x(m)} ${y(n)}`; }); d += "H320"; ch.children[1].setAttribute("d", d); ch.children[0].setAttribute("d", d + "V64H0Z"); if (hist.length > 400) hist = hist.filter((_, i) => i % 2 === 0 || i > 300);
}
function draw() {
  for (const t of TB) { const u = t.zm.uniforms; u.c.value.lerp(tint[t.status], .2); u.o.value += ((t.status === "taken" ? .12 : 1) - u.o.value) * .2; }
  if (see) for (const p of all) { const [a, b, c, d] = p.rect, k = Math.min(c - a, d - b) * .28, v = p.g.visible; p.box.setAttribute("d", v ? `M${a} ${b + k}V${b}H${a + k}M${c - k} ${b}H${c}V${b + k}M${c} ${d - k}V${d}H${c - k}M${a + k} ${d}H${a}V${d - k}` : ""); p.dot.setAttribute("cx", v ? p.foot[0] : -99); p.dot.setAttribute("cy", p.foot[1]); }
  G.clear(); G.render(bgS, bgC); G.clearDepth(); G.render(S, C);
}
const tint = Object.fromEntries(Object.entries(COL).map(([k, c]) => [k, new THREE.Color(c)])); let next = 5;
function step(dt) {
  real += dt; mins += dt * SPEED / 60; for (const p of [...all]) { move(p, dt); if (all.has(p)) { pose(p, dt); detect(p); } } TB.forEach(judge);
  for (const t of TB) if (t.status === "taken" && !t.leaving && t.group.length && t.group.every((p) => p.st === "sat") && mins - t.since > t.stay) depart(t);
  if ((next -= dt) < 0) { next = 9 + rnd() * 9; const f = TB.filter((t) => t.status === "free" && !t.group.length); if (f.length > 2) arrive(one(f)); }
  show();
}
/* ---- start ---- */
let fine = 1; // fewer pixels when the device cannot follow
function size() { const w = st.clientWidth, hh = st.clientHeight, s = Math.max(w / IW, hh / IH), k = Math.min(devicePixelRatio || 1, 2), pw = Math.round(Math.min(1600, IW * s * k) * fine); G.setPixelRatio(1); G.setSize(pw, pw * IH / IW, false); U.res.value.set(pw, pw * IH / IW); ov.style.setProperty("--l", 1 / s); for (const t of TB) t.tag.style.transform = `translate(${(w - IW * s) / 2 + t.top[0] * s}px,${(hh - IH * s) / 2 + t.top[1] * s}px) translate(-50%,-100%)`; if (U.dep.value) draw(); }
const load = (u, f) => new Promise((ok, no) => new THREE.TextureLoader().load(u, (t) => { t.generateMipmaps = false; t.minFilter = t.magFilter = f; t.colorSpace = f === THREE.LinearFilter ? THREE.SRGBColorSpace : THREE.NoColorSpace; ok(t); }, undefined, no));
let last = 0, on = false, slow = 0; const loop = (n) => { if (!on) return; requestAnimationFrame(loop); if (n - last < 30) return; slow = n - last > 55 ? slow + 1 : Math.max(0, slow - 1); if (slow > 25 && fine > .5) { fine -= .25; slow = 0; size(); } const dt = Math.min(.1, (n - last) / 1000); last = n; step(dt); draw(); }, run = (v) => { if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false; };
document.title = "334 Tables"; st.classList.add("wait");
Promise.all([load("room.webp", THREE.LinearFilter), load("depth.png", THREE.NearestFilter)]).then(([r, d]) => {
  bgM.map = r; U.dep.value = d; for (const [n, m] of [[0, 21], [1, 8], [4, 34], [5, 12], [8, 27], [7, 40]]) { arrive(TB[n], true); TB[n].status = "taken"; TB[n].since = mins - m; TB[n].here = -9; } TB[7].stay = 42;
  hist = [[720, 0], [724, 1], [727, 2], [731, 3], [735, 4], [738, 3], [744, 5], [749, 4], [754, 5], [758, 7], [763, 6]]; for (const p of all) { pose(p, 0); detect(p); } step(.01); size(); st.classList.remove("wait"); new ResizeObserver(size).observe(st); document.addEventListener("visibilitychange", () => run(!document.hidden)); run(!document.hidden);
}).catch(failed);
window.demo = { run, step(s) { for (let i = 0; i < s * 20; i++) step(.05); draw(); }, get tables() { return TB.map((t) => t.status + t.people); }, arrive: (n) => arrive(TB[n]), depart: (n) => depart(TB[n]) };
