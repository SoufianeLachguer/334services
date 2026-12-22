/* Full-screen hero: one picture at a time, chevrons change it.
   With WebGL the picture has depth (it follows the cursor) and melts like a liquid into the next one.
   Without WebGL, or with reduced motion, the picture is simply swapped. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const VS = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
const FS = `precision highp float;varying vec2 v;uniform sampler2D a,b,za,zb;uniform vec2 m,r;uniform float k,t,ia;
vec2 cover(vec2 u){float s=r.x/r.y;vec2 c=u-.5;if(s>ia)c.y*=ia/s;else c.x*=s/ia;return c*.955+.5;}
vec4 pick(sampler2D i,sampler2D z,vec2 u){float d=texture2D(z,u).r;d=texture2D(z,u+m*(d-.45)*.02).r;return texture2D(i,clamp(u+m*(d-.45)*.034,.001,.999));}
void main(){vec2 u=cover(v);
 float w=sin(v.y*9.+t*2.1+sin(v.x*5.+t)*1.6)*.5+sin(v.x*13.-t*1.7+v.y*7.)*.3+sin((v.x+v.y)*23.+t*2.6)*.2;
 float e=k*(1.-k)*4.;vec2 o=vec2(w,w*.7+.35)*e*.085;
 float q=smoothstep(0.,1.,clamp(k*1.9-(1.-v.y)*.6-.15+w*.16*e,0.,1.));
 vec4 A=pick(a,za,u+o),B=pick(b,zb,u-o*(1.-k));gl_FragColor=vec4(mix(A.rgb,B.rgb,q),1.);}`;
export function initHero() {
  const el = $("#hero.hy"); if (!el) return;
  const cv = $(".hy-gl", el), im = $(".hy-bg img", el), src = $(".hy-bg source", el), caps = $$(".hc", el), num = $(".hy-k b", el), K = ["a", "d", "b", "c"], N = K.length;
  const base = im.getAttribute("src").replace("hero-a.webp", ""), tall = () => innerWidth / innerHeight <= 0.75;
  const url = (i, z) => base + "hero-" + K[i] + (tall() ? "-m" : "") + (z ? "-z" : "") + ".webp";
  let cur = 0, go = null;
  const label = () => { caps.forEach((c, i) => c.classList.toggle("on", i === cur)); num.textContent = cur + 1; };
  const step = (d) => { cur = (cur + d + N) % N; label(); el.classList.remove("nx", "pv"); void el.offsetWidth; el.classList.add(d > 0 ? "nx" : "pv"); if (go) go(cur); else { src.srcset = base + "hero-" + K[cur] + "-m.webp"; im.src = base + "hero-" + K[cur] + ".webp"; } };
  $(".hb-p", el).addEventListener("click", () => step(-1)); $(".hb-n", el).addEventListener("click", () => step(1));
  let sx = null, sy = 0; el.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  el.addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) step(dx < 0 ? 1 : -1); }, { passive: true });
  if (RM) return;
  const gl = cv.getContext("webgl", { antialias: false, alpha: false }); if (!gl) return;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return; gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, "p"); gl.linkProgram(P); gl.useProgram(P); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ["a", "b", "za", "zb", "m", "r", "k", "t", "ia"].forEach((n) => (U[n] = gl.getUniformLocation(P, n)));
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  let cache = {}, mode = tall();
  const load = (u) => cache[u] || (cache[u] = new Promise((ok, no) => { const i = new Image(); i.onload = () => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); ok({ t, a: i.width / i.height }); }; i.onerror = no; i.src = u; }));
  const pair = (i) => Promise.all([load(url(i)), load(url(i, true))]);
  let A = null, B = null, k = 0, mx = 0, my = 0, tx = 0, ty = 0, vis = true, raf = 0, last = 0, tt = 0, want = 0;
  const bind = (n, s, x) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, x.t); gl.uniform1i(s, n); };
  const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5); cv.width = Math.round(el.clientWidth * d); cv.height = Math.round(el.clientHeight * d); gl.viewport(0, 0, cv.width, cv.height); };
  function draw(now) {
    raf = 0; if (!vis || document.hidden || !A) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; tt += dt;
    if (B) { k += dt / 1.25; if (k >= 1) { A = B; B = null; k = 0; if (want !== A.i) go(want); } }
    const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    mx += (tx + Math.sin(tt * 0.45) * 0.35 - mx) * 0.06; my += (ty + Math.cos(tt * 0.38) * 0.25 - my) * 0.06;
    bind(0, U.a, A[0]); bind(1, U.za, A[1]); bind(2, U.b, (B || A)[0]); bind(3, U.zb, (B || A)[1]);
    gl.uniform2f(U.m, mx, my); gl.uniform2f(U.r, cv.width, cv.height); gl.uniform1f(U.k, e); gl.uniform1f(U.t, tt); gl.uniform1f(U.ia, A[0].a); gl.drawArrays(gl.TRIANGLES, 0, 3);
    raf = requestAnimationFrame(draw);
  }
  const wake = () => { if (!raf && vis && !document.hidden && A) { last = performance.now(); raf = requestAnimationFrame(draw); } };
  go = (i) => { want = i; if (B) return; pair(i).then((p) => { if (B || want !== i || !A || A.i === i) return; B = Object.assign([p[0], p[1]], { i }); k = 0; wake(); pair((i + 1) % N).catch(() => {}); }).catch(() => {}); };
  const start = () => pair(cur).then((p) => { A = Object.assign([p[0], p[1]], { i: cur }); B = null; want = cur; size(); wake(); cv.classList.add("on"); setTimeout(() => pair((cur + 1) % N).catch(() => {}), 1500); }).catch(() => {});
  start();
  addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; tx = -(e.clientX / innerWidth * 2 - 1); ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  addEventListener("resize", () => { size(); if (tall() !== mode) { mode = tall(); start(); } });
  new IntersectionObserver((es) => { vis = es[0].isIntersecting; wake(); }).observe(el); document.addEventListener("visibilitychange", wake);
  cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); cv.classList.remove("on"); A = null; go = null; });
}
