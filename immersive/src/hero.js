/* Hero: "< 334 >" in real 3D, the figures of the logo, standing inside a neural network.
   Signals start on the left, cross the network layer by layer, light the figures as they pass and leave on the right.
   Without WebGL the still picture (img/hero-334*.webp) stays; with reduced motion one still frame is drawn. */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { DIGITS, BAR } from "./logo334.js";
const $ = (s, r = document) => r.querySelector(s);
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rnd = ((a) => () => { a = (a * 16807) % 2147483647; return a / 2147483647; })(3341);
const WAVES = 3, SPAN = 11.5;                       // signals on screen together, half width of the network
const HEAD = `uniform float uT;float wave(float x,float g){float p=fract(uT*.105+g/${WAVES}.)*1.3-.15;return (x/${SPAN.toFixed(1)}*.5+.5)-p;}`;
/* the still picture is shown first; the 3D is prepared once the page is usable */
export function initHero() {
  const go = () => (window.requestIdleCallback ? requestIdleCallback(build, { timeout: 1500 }) : setTimeout(build, 200));
  if (document.readyState === "complete") go(); else addEventListener("load", go);
}
function build() {
  const el = $("#hero.hy"), cv = el && $(".hy-gl", el); if (!cv) return;
  let R; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: "high-performance" }); } catch (e) { return; }
  R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.15;
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(30, 1, 0.1, 80), U = { uT: { value: 0 }, uPx: { value: 1 } };
  const pm = new THREE.PMREMGenerator(R); S.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; S.environmentIntensity = 0.62;
  const key = new THREE.DirectionalLight(0xfff3ea, 2.1); key.position.set(-7, 7, 5); const rim = new THREE.PointLight(0x9cc6e6, 30, 30, 1.8); rim.position.set(7.5, -3.5, 1.5); const back = new THREE.DirectionalLight(0xd8d4d0, 1.6); back.position.set(5, 5, -6);
  S.add(key, rim, back);

  /* ---- the figures ---- */
  const word = new THREE.Group(); S.add(word);
  const K = 2.15 / 160, TILT = 0.2126;                 // logo units to scene units, slant of the logo
  const shape = (d) => {
    const sh = new THREE.Shape(), X = (v) => v * K, Y = (v) => (160 - v) * K;
    d.match(/[MLCZ][^MLCZ]*/g).forEach((c) => { const a = (c.slice(1).match(/-?[\d.]+/g) || []).map(Number); if (c[0] === "M") sh.moveTo(X(a[0]), Y(a[1])); else if (c[0] === "L") sh.lineTo(X(a[0]), Y(a[1])); else if (c[0] === "C") sh.bezierCurveTo(X(a[0]), Y(a[1]), X(a[2]), Y(a[3]), X(a[4]), Y(a[5])); else sh.closePath(); });
    return sh;
  };
  const opt = { depth: 0.5, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.035, bevelOffset: -0.035, bevelSegments: 4, curveSegments: 16 };
  const face = (color, glow, hot) => {
    const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.12 });
    m.onBeforeCompile = (s) => {
      s.uniforms.uT = U.uT;
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vW;varying vec3 vN0;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;vN0=normal;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vW;varying vec3 vN0;${HEAD}
        float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
        /* circuit traces: on a fine grid each cell carries a line to one neighbour, and a pad where lines meet */
        float trace(vec2 p){p*=5.2;vec2 c=floor(p),f=fract(p)-.5;float l=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 o=vec2(float(i),float(j));float h=h1(c+o);vec2 d=h<.38?vec2(1.,0.):h<.62?vec2(0.,1.):h<.8?vec2(1.,1.):vec2(0.);vec2 q=f-o;float t=clamp(dot(q,d)/max(dot(d,d),.001),0.,1.);float e=length(q-d*t);l=max(l,smoothstep(.075,.03,e));l=max(l,smoothstep(.17,.12,length(q))*step(.55,h));}return l;}`)
        .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        {float a=0.;for(int g=0;g<${WAVES};g++){float d=wave(vW.x,float(g));a+=exp(-pow(d*(d>0.?26.:9.),2.));}
         float fr=smoothstep(.6,.95,vN0.z);float k=trace(vW.xy)*fr,b=min(1.,a);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.45,k*.26);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${hot}),k*b);totalEmissiveRadiance+=vec3(${hot})*(k*b*${glow.toFixed(1)}+b*.07*fr);}`);
    };
    return m;
  };
  const side = new THREE.MeshPhysicalMaterial({ color: 0x20394d, roughness: 0.3, metalness: 0.35, clearcoat: 0.8 }), sideC = new THREE.MeshPhysicalMaterial({ color: 0xd63c24, roughness: 0.35, metalness: 0.15, clearcoat: 0.6 });
  const navy = face(0x172a39, .8, ".42,.72,.95"), coral = face(0xfc563c, 0.5, "1.,.86,.78"), parts = [];
  /* i: order in the entrance, -1 for the bar, which shoots through the figures last */
  const add = (sh, m, dx, i, z = 0) => { const g = new THREE.ExtrudeGeometry(sh, opt); g.translate(dx, -80 * K, -opt.depth / 2 + z); g.computeBoundingBox(); const c = (g.boundingBox.min.x + g.boundingBox.max.x) / 2; g.translate(-c, 0, 0); const o = new THREE.Mesh(g, m); o.userData = { x: c, i }; parts.push(o); word.add(o); };
  const cw = 112, gap = 34, off = cw + gap;             // chevrons, same thickness and slant as the figures
  const chev = (right) => { const t = 42, P = [[cw, 160], [cw - t, 160], [0, 80], [cw - t, 0], [cw, 0], [t, 80]]; const s = new THREE.Shape(); P.forEach(([x, y], n) => { const X = ((right ? cw - x : x) + y * TILT) * K, Y = y * K; n ? s.lineTo(X, Y) : s.moveTo(X, Y); }); s.closePath(); return s; };
  add(chev(false), [navy, side], 0, 0); DIGITS.forEach((d, n) => add(shape(d), [navy, side], off * K, n < 2 ? n + 1 : 3)); add(shape(BAR), [coral, sideC], off * K, -1, 0.07); add(chev(true), [navy, side], (off + 592 + gap * 0.6) * K, 4);
  const W = (off * 2 + 592 + 160 * TILT) * K; parts.forEach((o) => { o.userData.x -= W / 2; });

  /* ---- the network ---- */
  const net = new THREE.Group(); S.add(net);
  const L = 13, layers = [];
  for (let i = 0; i < L; i++) {
    const u = i / (L - 1) * 2 - 1, n = Math.round(9 - 2.5 * Math.cos(u * Math.PI / 2)), l = [];
    for (let j = 0; j < n; j++) { const a = (j + 0.5) / n * 2 - 1; l.push(new THREE.Vector3(u * SPAN + (rnd() - 0.5) * 0.9, a * (3.5 + 0.6 * Math.abs(u)) + (rnd() - 0.5) * 0.7, -2.1 - rnd() * 2.6 + Math.abs(u) ** 3 * 2.4)); }
    layers.push(l);
  }
  const A = [], B = [], SD = [], G = [], ix = []; let q = 0;
  const NP = [], NS = [], NG = [];
  layers.forEach((l, i) => l.forEach((p) => { NP.push(p.x, p.y, p.z); NS.push(0.075 + rnd() * rnd() * 0.13); NG.push(Math.floor(rnd() * WAVES)); }));
  for (let i = 0; i < L - 1; i++) layers[i].forEach((p) => {
    [...layers[i + 1]].sort((a, b) => a.distanceTo(p) - b.distanceTo(p)).slice(0, 3).forEach((e) => {
      const g = Math.floor(rnd() * WAVES); for (const [t, s] of [[0, -1], [0, 1], [1, -1], [1, 1]]) { A.push(p.x, p.y, p.z); B.push(e.x, e.y, e.z); SD.push(t, s); G.push(g); }
      ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); q += 4;
    });
  });
  const eg = new THREE.BufferGeometry(); eg.setAttribute("position", new THREE.Float32BufferAttribute(A, 3)); eg.setAttribute("b", new THREE.Float32BufferAttribute(B, 3)); eg.setAttribute("sd", new THREE.Float32BufferAttribute(SD, 2)); eg.setAttribute("g", new THREE.Float32BufferAttribute(G, 1)); eg.setIndex(ix);
  const add2 = { transparent: true, depthWrite: false, uniforms: U };
  const edges = new THREE.Mesh(eg, new THREE.ShaderMaterial({ ...add2,
    vertexShader: `attribute vec3 b;attribute vec2 sd;attribute float g;varying float vX,vG,vS;void main(){vec4 p=modelViewMatrix*vec4(position,1.),q=modelViewMatrix*vec4(b,1.);vec3 d=normalize(q.xyz-p.xyz),n=normalize(cross(d,vec3(0.,0.,1.)));vec4 c=mix(p,q,sd.x);c.xyz+=n*sd.y*.034;vX=mix(position.x,b.x,sd.x);vG=g;vS=sd.y;gl_Position=projectionMatrix*c;}`,
    fragmentShader: `${HEAD}varying float vX,vG,vS;void main(){float d=wave(vX,vG);float a=exp(-pow(d*(d>0.?90.:17.),2.));float w=smoothstep(1.,0.,abs(vS)),t=smoothstep(.45,.1,abs(vS));float e=smoothstep(1.,.72,abs(vX)/${SPAN.toFixed(1)}),l=t*.2,h=a*(t*.95+w*.35);gl_FragColor=vec4(mix(vec3(.09,.165,.224),vec3(.16,.44,.66),h/(h+l+.001)),min(1.,l+h)*e);}` }));
  const ng = new THREE.BufferGeometry(); ng.setAttribute("position", new THREE.Float32BufferAttribute(NP, 3)); ng.setAttribute("s", new THREE.Float32BufferAttribute(NS, 1)); ng.setAttribute("g", new THREE.Float32BufferAttribute(NG, 1));
  const nodes = new THREE.Points(ng, new THREE.ShaderMaterial({ ...add2,
    vertexShader: `${HEAD}uniform float uPx;attribute float s,g;varying float a,e;void main(){float d=wave(position.x,g);a=exp(-pow(d*(d>0.?60.:12.),2.));e=smoothstep(1.,.75,abs(position.x)/${SPAN.toFixed(1)});vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=uPx*s*(4.6+a*4.)/-p.z;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying float a,e;void main(){float r=length(gl_PointCoord-.5)*2.;float k=smoothstep(.36,.26,r),h=pow(max(0.,1.-r),2.2);gl_FragColor=vec4(mix(vec3(.17,.29,.39),vec3(.16,.44,.66),smoothstep(.12,.3,a)),max(k*(.55+.45*a),h*a*.8)*e);}` }));
  net.add(edges, nodes);
  /* floating data around the word, for depth */
  const DP = [], DS = []; for (let i = 0; i < 300; i++) { DP.push((rnd() * 2 - 1) * 12, (rnd() * 2 - 1) * 5, rnd() * 6 - 6); DS.push(0.02 + rnd() ** 4 * 0.1); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute("position", new THREE.Float32BufferAttribute(DP, 3)); dg.setAttribute("s", new THREE.Float32BufferAttribute(DS, 1));
  const dust = new THREE.Points(dg, new THREE.ShaderMaterial({ ...add2,
    vertexShader: `uniform float uT,uPx;attribute float s;varying float o;void main(){vec3 q=position;q.x=mod(q.x+uT*.22*(1.+s*6.)+12.,24.)-12.;q.y+=sin(uT*.4+position.x*3.)*.12;vec4 p=modelViewMatrix*vec4(q,1.);o=smoothstep(12.,9.,abs(q.x));gl_PointSize=uPx*s*2./-p.z;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying float o;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.09,.165,.224,smoothstep(1.,.2,r)*.28*o);}` })); S.add(dust);

  /* ---- framing, pointer, loop ---- */
  let mx = 0, my = 0, tx = 0, ty = 0, seen = true, stopped = RM, raf = 0, last = 0, t = 4.2, t0 = 0, tall = false; const pp = $(".hy-pp", el), touch = !matchMedia("(pointer:fine)").matches;
  const size = () => {
    const w = el.clientWidth, h = el.clientHeight, a = w / h; tall = a < 0.8; R.setPixelRatio(Math.min(devicePixelRatio || 1, tall ? 2 : 1.6) * cut); R.setSize(w, h, false);
    C.aspect = a; const tan = Math.tan(C.fov * Math.PI / 360), need = W / (tall ? 0.9 : Math.min(0.74, 1.12 / a + 0.05)); C.position.z = need / (2 * tan * a) + 0.4; C.updateProjectionMatrix();
    const vh = 2 * tan * C.position.z; const tp = tall && $(".hy-top", el), cy = tp ? (tp.getBoundingClientRect().bottom - el.getBoundingClientRect().top + 10 + h - 84) / 2 : 0; word.position.y = net.position.y = vh * (tall ? Math.max(-0.4, 0.5 - cy / h) : -0.13); U.uPx.value = R.domElement.height / tan / 2 * 1.0; net.scale.set(tall ? 0.62 : 1, tall ? 1.25 : 1, 1); draw(0);
  };
  const ease = (k) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 4);
  function draw(dt) {
    t += dt; t0 += dt; U.uT.value = t; mx += (tx - mx) * Math.min(1, dt * 4); my += (ty - my) * Math.min(1, dt * 4);
    const sw = touch ? 1 : 0.45; word.rotation.y = -0.16 + mx * 0.34 + Math.sin(t * 0.5) * 0.13 * sw; word.rotation.x = 0.07 + my * 0.16 + Math.sin(t * 0.37) * 0.04;
    net.rotation.y = mx * 0.09; net.rotation.x = my * 0.05;
    parts.forEach((o) => {
      const { x, i } = o.userData, bar = i < 0, k = RM ? 1 : ease((t0 - (bar ? 0.75 : 0.1 + i * 0.09)) / (bar ? 0.9 : 1.2)), f = bar || i > 2 ? 3 : i;
      o.position.x = x - (1 - k) * (bar ? 16 : 3.5); o.position.z = bar ? 0 : (1 - k) * -5; o.visible = k > 0;
      o.position.y = Math.sin(t * 0.9 + (i === 4 ? 4 : f) * 0.8) * 0.03;
    });
    R.render(S, C);
  }
  /* on a weak device: fewer pixels first, then a still image (the button starts it again) */
  let pv = 0, nf = 0, sum = 0, cut = 1, asked = false;
  const pace = (n) => { const d = n - pv; pv = n; if (d > 1000 || asked) return; sum += d; if (++nf < 24) return; const a = sum / nf; nf = sum = 0; if (a > 45 && cut > 0.45) { cut *= 0.65; size(); } else if (a > 70) { stopped = true; t0 = 9; draw(0); wake(); } };
  const loop = (n) => { raf = 0; if (stopped || !seen || document.hidden) return; const dt = Math.min(0.05, (n - last) / 1000); t0 += Math.max(0, (n - last) / 1000 - dt); last = n; draw(dt); pace(n); if (!stopped) raf = requestAnimationFrame(loop); };
  const wake = () => { el.classList.toggle("off", stopped); if (!raf && !stopped && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  pp.addEventListener("click", () => { stopped = !stopped; asked = true; wake(); });
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  new ResizeObserver(size).observe(el); new IntersectionObserver((e) => { seen = e[0].isIntersecting; wake(); }).observe(el); document.addEventListener("visibilitychange", wake);
  cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); stopped = true; el.classList.remove("live"); });
  size(); wake(); el.classList.add("live");
  if (/[?&]still/.test(location.search)) { stopped = true; t0 = 9; window.__still = (v, a = 0, b = 0) => { t = v; mx = tx = a; my = ty = b; draw(0); }; }
}
