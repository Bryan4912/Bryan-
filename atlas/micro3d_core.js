/* Atlas: 3D "zoom inside" scenes (engine). Scenes register as ATLAS_MICRO3D.scenes[key] = {cap, build(K) -> {d, th, ph, t, fit, libres}}.
   Drag to rotate, pinch or wheel to zoom. Labels are HTML pills joined to their structure by a thin line; they light up when the doctor names them.
   Look: real studio light (expo/fotos/luz.webp), living-tissue material, glass membranes, soft shadows, rounded shapes. */
(() => {
const T3 = window.THREE;
const scenes = {};
let R = null;
const UP = new T3.Vector3(0, 1, 0), PI = Math.PI;
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ]+/g, ' ').trim().split(' ').filter(Boolean).map((w) => (w.length > 4 ? w.replace(/(es|s)$/, '') : w)).join(' ');
const oscuro = () => document.documentElement.dataset.bg !== 'blanco';

function ensure() {
  if (R) return R;
  const wrap = document.createElement('div'); wrap.className = 'm3';
  const canvas = document.createElement('canvas'); canvas.className = 'm3c';
  const lin = document.createElement('canvas'); lin.className = 'm3x';
  const labs = document.createElement('div'); labs.className = 'm3l';
  wrap.append(canvas, lin, labs);
  const renderer = new T3.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const RT = window.RITMO, lig = RT && RT.ligero; if (RT) RT.tarjeta(renderer);
  renderer.setPixelRatio(Math.min(lig ? 1.3 : 2, window.devicePixelRatio || 1));
  renderer.outputColorSpace = T3.SRGBColorSpace;
  renderer.toneMapping = T3.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T3.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);
  const camera = new T3.PerspectiveCamera(36, 1, 0.05, 400);
  R = { wrap, canvas, lin, g: lin.getContext('2d'), labs, renderer, camera, scene: null, env: null, upd: [], labels: [], on: false, raf: 0, lt: 0, w: 1, h: 1, arr: 0, aba: 0, showLabels: true,
    ctl: { th: 0.5, ph: 1.2, d: 12, t: new T3.Vector3(), idle: 0, dmin: 3, dmax: 40, fit: 1.45 } };
  luzEstudio(); luzReal();
  const ptr = new Map(); let pinch = 0;
  canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); R.ctl.idle = performance.now(); });
  canvas.addEventListener('pointermove', (e) => {
    const p = ptr.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; R.ctl.idle = performance.now();
    if (ptr.size === 1) { if (e.shiftKey || (e.buttons & 2)) pan(dx, dy); else { R.ctl.th -= dx * 0.008; R.ctl.ph = Math.min(Math.PI - 0.12, Math.max(0.12, R.ctl.ph - dy * 0.008)); } }
    else if (ptr.size === 2) { const [a, b] = [...ptr.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / d); pinch = d; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; if (R.pm) pan(mx - R.pm[0], my - R.pm[1]); R.pm = [mx, my]; }
  });
  const up = (e) => { ptr.delete(e.pointerId); if (ptr.size < 2) { pinch = 0; R.pm = null; } };
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(e.deltaY * 0.0012)); R.ctl.idle = performance.now(); }, { passive: false });
  new ResizeObserver(size).observe(wrap);
  return R;
}

// ---------------------------------------------------------------- luz
function ponLuz(tex) { const v = R.env; R.env = tex; if (R.scene) R.scene.environment = tex; if (v) v.dispose(); }
/* luz de arranque: un cuarto oscuro con tres pantallas de luz */
function luzEstudio() {
  const s = new T3.Scene(), caja = new T3.BoxGeometry(1, 1, 1);
  const pon = (c, p, e) => { const m = new T3.Mesh(caja, new T3.MeshBasicMaterial({ color: c, side: T3.DoubleSide })); m.material.color.multiplyScalar(e); m.position.set(...p); return m; };
  const q = pon('#565d68', [0, 0, 0], 1); q.scale.setScalar(20); s.add(q);
  const a = pon('#ffffff', [0, 9, 2], 9); a.scale.set(9, 0.2, 6); s.add(a);
  const b = pon('#ffe9d2', [9, 2, 4], 6); b.scale.set(0.2, 7, 5); s.add(b);
  const c = pon('#cfe2ff', [-9, 1, -3], 4); c.scale.set(0.2, 8, 6); s.add(c);
  const pm = new T3.PMREMGenerator(R.renderer); ponLuz(pm.fromScene(s, 0.04).texture); pm.dispose(); caja.dispose(); s.traverse((o) => o.material && o.material.dispose());
}
/* la misma luz de los órganos en 3D: foto de un lugar real, valor = (luz/64)^(1/4) */
function luzReal() {
  const i = new Image(); i.onload = () => { try {
    const c = document.createElement('canvas'), w = (c.width = i.width), h = (c.height = i.height), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0);
    const d = g.getImageData(0, 0, w, h).data, f = new Uint16Array(w * h * 4), tb = new Uint16Array(256); for (let k = 0; k < 256; k++) tb[k] = T3.DataUtils.toHalfFloat((k / 255) ** 4 * 64); const uno = T3.DataUtils.toHalfFloat(1);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = (y * w + x) * 4, b = ((h - 1 - y) * w + x) * 4; f[b] = tb[d[a]]; f[b + 1] = tb[d[a + 1]]; f[b + 2] = tb[d[a + 2]]; f[b + 3] = uno; }
    const t = new T3.DataTexture(f, w, h, T3.RGBAFormat, T3.HalfFloatType); t.mapping = T3.EquirectangularReflectionMapping; t.colorSpace = T3.LinearSRGBColorSpace; t.minFilter = t.magFilter = T3.LinearFilter; t.needsUpdate = true;
    const pm = new T3.PMREMGenerator(R.renderer); ponLuz(pm.fromEquirectangular(t).texture); t.dispose(); pm.dispose(); } catch (e) { console.warn('luz', e); } };
  i.src = 'expo/fotos/luz.webp';
}

// ---------------------------------------------------------------- materiales
/* tejido vivo: grano fino, tono disparejo y orilla que deja pasar la luz. Vidrio: la membrana casi no se ve de frente y se marca en la orilla */
const RUIDO = `
varying vec3 vOb; varying vec3 vMa; varying vec3 vMb; varying vec3 vMc; uniform vec3 uTej3;
float hs1(vec3 p){ p = fract(p * .3183099 + vec3(.71, .113, .419)); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
vec4 nzd(vec3 x){ vec3 p = floor(x), w = fract(x), u = w*w*w*(w*(w*6.-15.)+10.), du = 30.*w*w*(w*(w-2.)+1.);
  float a = hs1(p), b = hs1(p+vec3(1,0,0)), c = hs1(p+vec3(0,1,0)), d = hs1(p+vec3(1,1,0)), e = hs1(p+vec3(0,0,1)), f = hs1(p+vec3(1,0,1)), g = hs1(p+vec3(0,1,1)), h = hs1(p+vec3(1,1,1));
  float k1 = b-a, k2 = c-a, k3 = e-a, k4 = a-b-c+d, k5 = a-c-e+g, k6 = a-b-e+f, k7 = -a+b+c-d+e-f-g+h;
  return vec4(-1.+2.*(a+k1*u.x+k2*u.y+k3*u.z+k4*u.x*u.y+k5*u.y*u.z+k6*u.z*u.x+k7*u.x*u.y*u.z), 2.*du*vec3(k1+k4*u.y+k6*u.z+k7*u.y*u.z, k2+k5*u.z+k4*u.x+k7*u.z*u.x, k3+k6*u.x+k5*u.y+k7*u.x*u.y)); }
`;
const VERT = `#include <project_vertex>
{ mat4 mm = modelViewMatrix; vec3 so = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz)), de = vec3(0.);
#ifdef USE_INSTANCING
mm = mm * instanceMatrix; so *= vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); de = instanceMatrix[3].xyz;
#endif
vOb = position * so + de; vMa = normalize(mm[0].xyz); vMb = normalize(mm[1].xyz); vMc = normalize(mm[2].xyz); }`;
const GRANO = `#include <normal_fragment_maps>
{ vec4 q1 = nzd(vOb * uTej3.x), q2 = nzd(vOb * uTej3.x * 3.3 + 5.2); vec3 gr = q1.yzw * .6 + q2.yzw * .4; gr = vMa * gr.x + vMb * gr.y + vMc * gr.z; gr -= normal * dot(gr, normal); normal = normalize(normal - gr * uTej3.y); diffuseColor.rgb *= 1. + (q1.x * .6 + q2.x * .4) * uTej3.z; }`;
function vivo(s) {
  s.uniforms.uTej3 = { value: this.userData.tej };
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOb; varying vec3 vMa; varying vec3 vMb; varying vec3 vMc;').replace('#include <project_vertex>', VERT);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + RUIDO).replace('#include <normal_fragment_maps>', GRANO)
    .replace('#include <opaque_fragment>', '{ float fz = 1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.); outgoingLight += diffuseColor.rgb * (pow(fz, 3.) * .5 + .03); }\n#include <opaque_fragment>');
}
function vidrio(s) {
  s.uniforms.uTej3 = { value: this.userData.tej };
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOb; varying vec3 vMa; varying vec3 vMb; varying vec3 vMc;').replace('#include <project_vertex>', VERT);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + RUIDO).replace('#include <normal_fragment_maps>', GRANO)
    .replace('#include <opaque_fragment>', `{ float fz = 1. - abs(dot(normal, normalize(vViewPosition))); vec3 br3 = reflectedLight.directSpecular + reflectedLight.indirectSpecular * .7; float br = max(br3.r, max(br3.g, br3.b));
  float a0 = diffuseColor.a; diffuseColor.a = clamp(a0 * mix(.42, 1.75, pow(fz, 1.35)) + min(br, 1.) * .5, 0., 1.); outgoingLight += diffuseColor.rgb * pow(fz, 2.) * .55; }\n#include <opaque_fragment>`);
}

function zoom(f) { const c = R.ctl; c.d = Math.min(c.dmax, Math.max(c.dmin, c.d * f)); }
// how far the camera sits: wide scenes back off on narrow screens (a little less on phones, where the scene sways and can be panned)
function camDist() { const c = R.ctl, a = R.w / Math.max(80, R.h - R.arr - R.aba); let k = Math.max(1, c.fit / a); if (R.w / R.h < 0.9) k *= 0.88; return c.d * k * (c.ex || 1) * (R.h / Math.max(80, R.h - (R.arr + R.aba) * 0.8)); }
/* en pantallas angostas la cámara se aleja lo justo para que no se corten las orillas */
function ajusta() {
  const c = R.ctl; c.ex = 1; if (!R.caja || R.corta || R.w / Math.max(80, R.h - R.arr - R.aba) > 2.4) return;
  const th = c.th0 ?? c.th, ph = c.ph0 ?? c.ph, z = new T3.Vector3(Math.sin(ph) * Math.sin(th), Math.cos(ph), Math.sin(ph) * Math.cos(th)), x = new T3.Vector3(Math.cos(th), 0, -Math.sin(th)), p = new T3.Vector3(), b = R.caja, d = camDist(), f = Math.tan((R.camera.fov * PI) / 360) * (R.w / R.h) * 0.97; let m = 0;
  for (let i = 0; i < 8; i++) { p.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).sub(c.t); m = Math.max(m, Math.abs(p.dot(x)) / f + p.dot(z)); }
  c.ex = Math.min(1.3, Math.max(1, m / d));
}
function pan(dx, dy) {
  const c = R.ctl, cam = R.camera; const k = (2 * camDist() * Math.tan((cam.fov * Math.PI) / 360)) / (R.h || 1);
  const right = new T3.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), up = new T3.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
  c.t.addScaledVector(right, -dx * k).addScaledVector(up, dy * k);
}
function size() {
  if (!R) return; const w = R.wrap.clientWidth || 1, h = R.wrap.clientHeight || 1; R.renderer.setSize(w, h, false); R.w = w; R.h = h;
  const q = Math.min(2, window.devicePixelRatio || 1); R.lin.width = Math.round(w * q); R.lin.height = Math.round(h * q); R.lq = q; for (const L of R.labels) { L.w = 0; L.sx = null; }
  medidas();
}
/* lo que tapan los botones de arriba y el texto de abajo: el modelo se centra en lo que queda libre */
function medidas() {
  const host = R.wrap.parentNode, mic = host && host.parentNode; let arr = 0, aba = 0;
  if (mic && mic.querySelector) { const r = R.wrap.getBoundingClientRect(); for (const e of mic.children) { if (e === host || !e.offsetHeight) continue; const b = e.getBoundingClientRect(); if (e.classList.contains('cap')) aba = Math.max(aba, r.bottom - b.top); else if (b.top - r.top < 90 && b.height < 80 && !e.classList.contains('hint')) arr = Math.max(arr, b.bottom - r.top); } }
  const acc = document.body.classList.contains('clase') && document.querySelector('.vf-acc'); if (acc) { if ([...acc.children].some((x) => x.offsetHeight)) aba = Math.max(aba, acc.offsetHeight + 14); arr = Math.max(arr, 44); }
  if (aba > R.h * 0.5) aba = 0; R.arr = arr; R.aba = aba; const cam = R.camera; cam.aspect = R.w / R.h; const dy = (aba - arr) / 2; if (Math.abs(dy) > 2) cam.setViewOffset(R.w, R.h, 0, dy, R.w, R.h); else cam.clearViewOffset(); cam.updateProjectionMatrix(); ajusta();
}

function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------------------------------------------------------------- formas
/* caja con las orillas redondas, como un pedazo de tejido */
function cajaG(w, h, d, r0) {
  const m = Math.min(w, h, d), r = Math.min(m * 0.499, r0 ?? Math.min(m * 0.22, 0.2)), n = 7, hs = 0.5 / n, g = new T3.BoxGeometry(1, 1, 1, n, n, n), P = g.attributes.position, N = g.attributes.normal, L = [w / 2 - r, h / 2 - r, d / 2 - r], a = [0, 0, 0], q = new T3.Vector3();
  for (let i = 0; i < P.count; i++) {
    a[0] = P.getX(i); a[1] = P.getY(i); a[2] = P.getZ(i); const u = a.map((v) => { const z = v - Math.sign(v) * hs; return Math.abs(z) < 1e-5 ? 0 : z; }); q.set(...u).normalize();
    P.setXYZ(i, Math.sign(a[0]) * L[0] + q.x * r, Math.sign(a[1]) * L[1] + q.y * r, Math.sign(a[2]) * L[2] + q.z * r); N.setXYZ(i, q.x, q.y, q.z);
  }
  return g;
}
/* cilindro cerrado con la orilla redonda */
function cilG(r1, r2, h, seg) {
  const b = Math.min(r1, r2, h / 2) * 0.28, pr = []; const arco = (cx, cy, a0, a1) => { for (let k = 0; k <= 5; k++) { const a = a0 + ((a1 - a0) * k) / 5; pr.push([cx + Math.cos(a) * b, cy + Math.sin(a) * b, Math.cos(a), Math.sin(a)]); } };
  pr.push([0, -h / 2, 0, -1]); pr.push([Math.max(0, r2 - b) * 0.98, -h / 2, 0, -1]); arco(r2 - b, -h / 2 + b, -PI / 2, 0); const nx = h, ny = r2 - r1, nl = Math.hypot(nx, ny); arco(r1 - b, h / 2 - b, 0, PI / 2); pr.push([Math.max(0, r1 - b) * 0.98, h / 2, 0, 1]); pr.push([0, h / 2, 0, 1]);
  if (Math.abs(ny) > 1e-4) for (const q of pr) if (Math.abs(q[3]) < 0.9) { const k = 1 - Math.abs(q[3]); const x = q[2] + (nx / nl - 1) * k, y = q[3] + (ny / nl) * k, l = Math.hypot(x, y); q[2] = x / l; q[3] = y / l; }
  const n = pr.length, P = [], N = [], I = []; for (let i = 0; i <= seg; i++) { const a = (i / seg) * PI * 2, s = Math.sin(a), c = Math.cos(a); for (const q of pr) { P.push(q[0] * s, q[1], q[0] * c); N.push(q[2] * s, q[3], q[2] * c); } }
  for (let i = 0; i < seg; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j, d = a + n; I.push(a, d, d + 1, a, d + 1, a + 1); }
  const g = new T3.BufferGeometry(); g.type = 'CylinderGeometry'; g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(new Float32Array((P.length / 3) * 2), 2)); g.setIndex(I); return g;
}
/* célula: bola con bultos suaves, cada una distinta */
let semC = 1;
function celulaG(r, k = 0.13) {
  const g = new T3.SphereGeometry(1, 36, 26), P = g.attributes.position, N = g.attributes.normal, s = semC++ * 7.31, W = [[1.7, 2.3, 1.1], [-2.1, 1.3, 2.6], [2.9, -1.9, 1.7], [-1.2, -2.7, -2.2], [3.7, 0.7, -3.1]], A = [0.4, 0.3, 0.2, 0.2, 0.12];
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); let f = 0, gx = 0, gy = 0, gz = 0; W.forEach((w, j) => { const t = w[0] * x + w[1] * y + w[2] * z + s * (j + 1), c = Math.cos(t) * A[j]; f += Math.sin(t) * A[j]; gx += c * w[0]; gy += c * w[1]; gz += c * w[2]; });
    const e = 1 + k * f, d = gx * x + gy * y + gz * z; let nx = x - (k * (gx - x * d)) / e, ny = y - (k * (gy - y * d)) / e, nz = z - (k * (gz - z * d)) / e; const l = Math.hypot(nx, ny, nz); P.setXYZ(i, x * e * r, y * e * r, z * e * r); N.setXYZ(i, nx / l, ny / l, nz / l); }
  return g;
}
/* tubo con las puntas redondas */
function tuboG(c, seg, r, rs, cerrado) {
  const g = new T3.TubeGeometry(c, seg, r, rs, cerrado); if (cerrado) return g;
  const P = [...g.attributes.position.array], N = [...g.attributes.normal.array], I = [...g.index.array], q = new T3.Vector3(), n = new T3.Vector3();
  for (const [u, k] of [[0, 0], [1, seg]]) { const o = c.getPointAt(u), t = g.tangents[k].clone().multiplyScalar(u ? 1 : -1), A = g.normals[k], B = g.binormals[k], a0 = P.length / 3, F = 5;
    for (let f = 0; f <= F; f++) { const e = (f / F) * PI / 2, ce = Math.cos(e), se = Math.sin(e); for (let j = 0; j <= rs; j++) { const v = (j / rs) * PI * 2; n.set(0, 0, 0).addScaledVector(A, -Math.cos(v) * ce).addScaledVector(B, Math.sin(v) * ce).addScaledVector(t, se); q.copy(o).addScaledVector(n, r); P.push(q.x, q.y, q.z); N.push(n.x, n.y, n.z); } }
    for (let f = 0; f < F; f++) for (let j = 0; j < rs; j++) { const a = a0 + f * (rs + 1) + j, b = a + rs + 1; if (u) I.push(a, a + 1, b + 1, a, b + 1, b); else I.push(a, b + 1, a + 1, a, b, b + 1); } }
  g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(new Float32Array((P.length / 3) * 2), 2)); g.setIndex(I); return g;
}
/* cuerpo: tubo que engorda y adelgaza a lo largo de una curva, con las puntas redondas (embriones, dendritas, orejas) */
function cuerpoG(pts, rad, seg = 60, rs = 18, plano = 1) {
  const c = new T3.CatmullRomCurve3(pts.map((q) => (q.isVector3 ? q : new T3.Vector3(...q)))), n = rad.length, F = c.computeFrenetFrames(seg, false), lar = c.getLength();
  const radio = (t) => { const x = Math.min(1, Math.max(0, t)) * (n - 1), i = Math.min(n - 2, Math.floor(x)), f = x - i, a = rad[Math.max(0, i - 1)], b = rad[i], d = rad[i + 1], e = rad[Math.min(n - 1, i + 2)]; return Math.max(1e-3, 0.5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f * f * f)); };
  const A = []; const h = 0.5 / seg; for (let i = 0; i <= seg; i++) { const u = i / seg, r = radio(c.getUtoTmapping(u)), u0 = Math.max(0, u - h), u1 = Math.min(1, u + h), pend = (radio(c.getUtoTmapping(u1)) - radio(c.getUtoTmapping(u0))) / ((u1 - u0) * lar); A.push([c.getPointAt(u), r, F.tangents[i], F.normals[i], F.binormals[i], 0, pend]); }
  const pun = (k, sg) => { const [o, r, t, N, B] = A[k], L = []; for (let j = 1; j <= 5; j++) { const e = (j / 5) * PI / 2; L.push([o.clone().addScaledVector(t, sg * r * Math.sin(e)), r * Math.cos(e), t, N, B, sg * Math.sin(e), 0]); } return L; };
  const R0 = [...pun(0, -1).reverse(), ...A, ...pun(seg, 1)], P = [], Nn = [], I = [], v = new T3.Vector3();
  for (const [o, r, t, N, B, q, pe] of R0) for (let j = 0; j <= rs; j++) { const w = (j / rs) * PI * 2, cw = Math.cos(w), sw = Math.sin(w); P.push(o.x + (N.x * cw + B.x * sw * plano) * r, o.y + (N.y * cw + B.y * sw * plano) * r, o.z + (N.z * cw + B.z * sw * plano) * r); const k = Math.sqrt(Math.max(0, 1 - q * q)); v.set(0, 0, 0).addScaledVector(N, cw * k).addScaledVector(B, (sw * k) / plano).addScaledVector(t, q - pe * k).normalize(); Nn.push(v.x, v.y, v.z); }
  for (let i = 0; i < R0.length - 1; i++) for (let j = 0; j < rs; j++) { const a = i * (rs + 1) + j, b = a + rs + 1; I.push(a, a + 1, b + 1, a, b + 1, b); }
  return hazG(P, Nn, I);
}
function hazG(P, N, I) { const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(new Float32Array((P.length / 3) * 2), 2)); g.setIndex(I); return g; }
function uneG(gs) { const P = [], N = [], I = []; for (const g of gs) { const k = P.length / 3; for (const x of g.attributes.position.array) P.push(x); for (const x of g.attributes.normal.array) N.push(x); if (g.index) for (const x of g.index.array) I.push(x + k); else for (let i = 0; i < g.attributes.position.count; i++) I.push(i + k); g.dispose(); } return hazG(P, N, I); }
/* árbol: rama que se parte en dos una y otra vez (dendritas, astrocitos, terminales) */
function arbolG(p, dir, o = {}) {
  const { niveles = 3, largo = 1, r = 0.1, abre = 0.55, sem = 1, puntas } = o, z = rng(sem * 977 + 5), gs = [], V = (x, y, w) => new T3.Vector3(x, y, w);
  const crece = (a, d, l, r0, n) => { const lat = V(z() - 0.5, z() - 0.5, z() - 0.5).cross(d).normalize(), m = a.clone().addScaledVector(d, l * 0.5).addScaledVector(lat, l * (z() - 0.5) * 0.35), b = a.clone().addScaledVector(d, l).addScaledVector(lat, l * (z() - 0.5) * 0.3), r1 = n > 1 ? r0 * 0.66 : r0 * 0.3; gs.push(cuerpoG([a, m, b], [r0, (r0 + r1) / 2, r1], n > 1 ? 8 : 7, r0 > 0.06 ? 10 : 7)); if (n <= 1) { if (puntas) puntas.push(b); return; }
    const eje = V(z() - 0.5, z() - 0.5, (z() - 0.5) * 0.7).cross(d).normalize(); for (const s of [1, -1]) crece(b.clone().addScaledVector(d, -r1 * 0.6), d.clone().applyAxisAngle(eje, s * abre * (0.65 + z() * 0.7)).applyAxisAngle(d, z() * 0.8), l * (0.62 + z() * 0.26), r1 * 0.94, n - 1); };
  crece(p.isVector3 ? p : V(...p), (dir.isVector3 ? dir.clone() : V(...dir)).normalize(), largo, r, niveles); return uneG(gs);
}
/* las piezas repetidas también se redondean */
function mejora(g, n) {
  const p = g.parameters; if (!p || n > 420) return g; const cambia = (h) => { g.dispose(); return h; };
  if (g.type === 'SphereGeometry' && p.radius > 0.1 && p.widthSegments < 24 && p.thetaLength === PI && p.phiLength === PI * 2) return cambia(new T3.SphereGeometry(p.radius, 24, 16));
  if (g.type === 'BoxGeometry' && Math.min(p.width, p.height, p.depth) > 0.05) return cambia(cajaG(p.width, p.height, p.depth));
  if (g.type === 'CylinderGeometry' && !p.openEnded && p.radialSegments < 14 && Math.min(p.radiusTop, p.radiusBottom) > 0.03) return cambia(cilG(p.radiusTop, p.radiusBottom, p.height, 14));
  return g;
}

function makeK(root) {
  const V = (x = 0, y = 0, z = 0) => new T3.Vector3(x, y, z);
  const cache = new Map();
  const mat = (col, o = {}) => {
    const key = JSON.stringify([col, o.r, o.m, o.op, o.ds, o.em, o.ei]);
    if (!o.unique && cache.has(key)) return cache.get(key);
    const op = o.op ?? 1, cristal = op < 0.95, c = new T3.Color(col), h = { h: 0, s: 0, l: 0 }; c.getHSL(h); c.setHSL(h.h, Math.min(1, h.s * (cristal ? 1.3 : 1.12)), h.l * (cristal ? 0.86 : h.l > 0.72 ? 0.8 : 0.9)); // con luz de estudio los tonos claros se lavan: van un poco más hondos
    const m = new T3.MeshStandardMaterial({ color: c, envMapIntensity: cristal ? 0.8 : 0.62, roughness: o.r ?? (cristal ? 0.22 : 0.42), metalness: o.m ?? 0, transparent: op < 1, opacity: op, side: o.ds || op < 1 ? T3.DoubleSide : T3.FrontSide, emissive: o.em ?? 0x000000, emissiveIntensity: o.ei ?? 1, depthWrite: op >= 0.95 });
    m.userData.tej = cristal ? V(0.9, 0.05, 0.05) : V(2.1, 0.075, 0.13); m.onBeforeCompile = cristal ? vidrio : vivo; m.customProgramCacheKey = () => (cristal ? 'vidrio' : 'vivo');
    if (!o.unique) cache.set(key, m);
    return m;
  };
  const sombra = (m) => { const x = m.material; if (x && x.isMeshStandardMaterial && !x.transparent) { m.castShadow = true; m.receiveShadow = true; } return m; };
  const place = (m, p, r, s, parent) => { if (p) m.position.set(...p); if (r) m.rotation.set(...r); if (s != null) { if (typeof s === 'number') m.scale.setScalar(s); else m.scale.set(...s); } (parent || root).add(m); return m; };
  const mesh = (g, col, o = {}) => sombra(new T3.Mesh(g, col && col.isMaterial ? col : mat(col, o)));
  const K = {
    T3, V, root, mat, rng, UP,
    group: (p, r, parent) => place(new T3.Group(), p, r, null, parent),
    sph: (rad, col, p, o = {}) => { const seg = Math.max(o.seg || 40, rad > 0.12 ? 28 : 14); return place(mesh(new T3.SphereGeometry(rad, seg, Math.max(8, (seg * 0.7) | 0), 0, o.phi ?? Math.PI * 2, 0, o.theta ?? Math.PI), col, o), p, o.rot, o.s, o.parent); },
    ell: (rs, col, p, o = {}) => place(mesh(new T3.SphereGeometry(1, Math.max(o.seg || 48, 28), 34, 0, o.phi ?? Math.PI * 2, 0, o.theta ?? Math.PI), col, o), p, o.rot, rs, o.parent),
    cyl: (r1, r2, h, col, p, o = {}) => place(mesh(!o.open && o.start == null && o.arc == null && Math.min(r1, r2) > 0.02 ? cilG(r1, r2, h, Math.max(o.seg || 36, Math.max(r1, r2) > 0.2 ? 32 : 16)) : new T3.CylinderGeometry(r1, r2, h, o.seg || 40, 1, !!o.open, o.start ?? 0, o.arc ?? Math.PI * 2), col, o), p, o.rot, o.s, o.parent),
    cap: (r, len, col, p, o = {}) => place(mesh(new T3.CapsuleGeometry(r, len, 10, Math.max(o.seg || 24, 16)), col, o), p, o.rot, o.s, o.parent),
    box: (s, col, p, o = {}) => place(mesh(cajaG(s[0], s[1], s[2]), col, o), p, o.rot, null, o.parent),
    cone: (r, h, col, p, o = {}) => place(mesh(new T3.ConeGeometry(r, h, o.seg || 28, 1, !!o.open), col, o), p, o.rot, o.s, o.parent),
    tor: (R0, r, col, p, o = {}) => place(mesh(new T3.TorusGeometry(R0, r, Math.max(o.rs || 18, 10), o.seg || 72, o.arc ?? Math.PI * 2), col, o), p, o.rot, o.s, o.parent),
    cuerpo: (pts, rad, col, o = {}) => place(mesh(cuerpoG(pts, rad, o.seg || 60, o.rs || 20, o.plano || 1), col, o), o.p, o.rot, o.s, o.parent),
    arbol: (p, dir, col, o = {}) => place(mesh(Array.isArray(p[0]) || (p[0] && p[0].isVector3) ? uneG(p.map((q, i) => arbolG(q, dir[i], { ...o, sem: (o.sem || 1) + i }))) : arbolG(p, dir, o), col, o), null, null, null, o.parent),
    une: (gs, col, o = {}) => place(mesh(uneG(gs), col, o), o.p, o.rot, o.s, o.parent),
    G: { cuerpo: cuerpoG, tubo: tuboG, caja: cajaG, celula: celulaG, une: uneG },
    ico: (r, col, p, o = {}) => place(mesh(o.detail === 0 ? new T3.IcosahedronGeometry(r, 0) : celulaG(r), col, o), p, o.rot, o.s, o.parent),
    curve: (pts, closed = false) => new T3.CatmullRomCurve3(pts.map((q) => (q.isVector3 ? q : V(...q))), closed),
    tube: (pts, r, col, o = {}) => { const c = pts.getPoint ? pts : K.curve(pts, o.closed); return place(mesh(tuboG(c, o.seg || 96, r, Math.max(o.rs || 14, 8), !!o.closed), col, o), o.p, o.rot, o.s, o.parent); },
    lathe: (prof, col, p, o = {}) => place(mesh(new T3.LatheGeometry(prof.map(([x, y]) => new T3.Vector2(x, y)), o.seg || 44, o.start ?? 0, o.arc ?? Math.PI * 2), col, o), p, o.rot, o.s, o.parent),
    extrude: (shape, depth, col, p, o = {}) => { const b = o.bevel ?? Math.min(0.06, depth * 0.12); return place(mesh(new T3.ExtrudeGeometry(shape, { depth, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelOffset: o.bevel ? 0 : -b, bevelSegments: 4, curveSegments: 36 }), col, o), p, o.rot, o.s, o.parent); },
    shell: (r0, r1, h, col, p, o = {}) => {
      const g = place(new T3.Group(), p, o.rot, null, o.parent);
      const st = o.start ?? 0, ar = o.arc ?? Math.PI * 2, seg = o.seg || 72;
      const m = col && col.isMaterial ? col : mat(col, { ...o, ds: true }); const una = (q) => { sombra(q); g.add(q); return q; };
      una(new T3.Mesh(new T3.CylinderGeometry(r1, r1, h, seg, 1, true, st, ar), m));
      una(new T3.Mesh(new T3.CylinderGeometry(r0, r0, h, seg, 1, true, st, ar), m));
      for (const y of [h / 2, -h / 2]) { const ring = una(new T3.Mesh(new T3.RingGeometry(r0, r1, seg, 1, st - Math.PI / 2, ar), m)); ring.rotation.x = -Math.PI / 2; ring.position.y = y; }
      if (ar < Math.PI * 2 - 1e-3) for (const a of [st, st + ar]) { const pl = una(new T3.Mesh(new T3.PlaneGeometry(r1 - r0, h), m)); const rm = (r0 + r1) / 2; pl.position.set(Math.sin(a) * rm, 0, Math.cos(a) * rm); pl.rotation.y = a - Math.PI / 2; }
      return g;
    },
    line: (pts, col, o = {}) => { const g = new T3.BufferGeometry().setFromPoints(pts.map((q) => (q.isVector3 ? q : V(...q)))); return place(new T3.Line(g, new T3.LineBasicMaterial({ color: col, transparent: o.op != null, opacity: o.op ?? 1, toneMapped: false })), o.p, o.rot, null, o.parent); },
    inst: (geo, col, n, fn, o = {}) => { const m = new T3.InstancedMesh(mejora(geo, n), col && col.isMaterial ? col : mat(col, o), n); const d = new T3.Object3D(); for (let i = 0; i < n; i++) { d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1); fn(i, d); d.updateMatrix(); m.setMatrixAt(i, d.matrix); } return place(sombra(m), o.p, o.rot, null, o.parent); },
    on: (fn) => { R.upd.push(fn); },
    label: (text, target, o = {}) => {
      const el = document.createElement('div'); el.className = 'm3lb'; el.textContent = text; R.labs.appendChild(el);
      const obj = target && target.isObject3D ? target : null;
      const keys = (o.kw ? [].concat(o.kw) : [text.split(/[:(·,]/)[0]]).map(norm).filter(Boolean);
      R.labels.push({ el, obj, pos: obj ? null : V(...target), off: o.off ? V(...o.off) : null, glow: o.glow ? [].concat(o.glow) : obj ? [obj] : [], keys, hot: false, sx: null, sy: 0, lado: o.lado || 0, fijo: !!o.lado });
    },
    flow: (curve, n, make, period, o = {}) => {
      const c = curve.getPoint ? curve : K.curve(curve, o.closed); const items = [];
      for (let i = 0; i < n; i++) items.push(make(i));
      const tg = V();
      K.on((t) => items.forEach((m, i) => { const u = (((t / period + i / n + (o.phase || 0)) % 1) + 1) % 1; c.getPointAt ? c.getPointAt(u, m.position) : c.getPoint(u, m.position); if (o.orient) { c.getTangentAt(u, tg); m.quaternion.setFromUnitVectors(UP, tg); } if (o.window) m.visible = u >= o.window[0] && u <= o.window[1]; }));
      return items;
    },
    rbc: (s = 1, col = '#d33a37') => K.lathe([[0.001, 0.1], [0.12, 0.105], [0.25, 0.13], [0.38, 0.175], [0.5, 0.21], [0.62, 0.222], [0.72, 0.2], [0.8, 0.15], [0.85, 0.08], [0.87, 0], [0.85, -0.08], [0.8, -0.15], [0.72, -0.2], [0.62, -0.222], [0.5, -0.21], [0.38, -0.175], [0.25, -0.13], [0.12, -0.105], [0.001, -0.1]], col, null, { s, seg: 36 }),
  };
  return K;
}

// ---------------------------------------------------------------- escena
/* polvo suave desenfocado, como lo que flota en una gota bajo el microscopio */
function polvo(c, d) {
  const n = 64, r = rng(11), P = new Float32Array(n * 3), A = new Float32Array(n * 3), v = new T3.Vector3();
  for (let i = 0; i < n; i++) { v.set(r() - 0.5, (r() - 0.5) * 0.8, r() - 0.5).normalize().multiplyScalar(d * (0.34 + r() * 0.5)).add(c); P.set([v.x, v.y, v.z], i * 3); A.set([d * (0.012 + r() * r() * 0.05), r() * 6.3, 0.25 + r() * 0.75], i * 3); }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(P, 3)); g.setAttribute('a', new T3.BufferAttribute(A, 3));
  const m = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: oscuro() ? T3.AdditiveBlending : T3.NormalBlending, uniforms: { t: { value: 0 }, e: { value: 400 }, d: { value: d }, c: { value: new T3.Color(oscuro() ? '#8fb0d6' : '#7d93ad') }, k: { value: oscuro() ? 0.085 : 0.07 } },
    vertexShader: 'attribute vec3 a; varying float vA; uniform float t, e, d; void main(){ vec3 p = position; p.y += sin(t * .17 + a.y) * d * .02; p.x += cos(t * .13 + a.y * 2.) * d * .015; vec4 q = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q; gl_PointSize = min(120., a.x * e / max(.01, -q.z)); vA = a.z; }',
    fragmentShader: 'varying float vA; uniform vec3 c; uniform float k; void main(){ float q = length(gl_PointCoord - .5) * 2.; float o = smoothstep(1., .7, q) * (.6 + .4 * smoothstep(.45, .9, q)); gl_FragColor = vec4(c, o * vA * k); }' });
  const o = new T3.Points(g, m); o.frustumCulled = false; o.renderOrder = -5; o.userData.polvo = true; return o;
}
/* las escenas que son esquemas llevan sus letreros pegados a cada dibujo */
const LIBRES = new Set(['ph', 'punnett', 'cariotipo', 'mitosis', 'prueba', 'potencial', 'enzima', 'farmaco', 'proteina', 'embrion', 'epitelio', 'parasitos', 'sangre', 'primera-semana', 'bacteria']);
/* aquí las orillas pueden salirse de la pantalla: lo importante está en medio */
const CORTA = new Set(['sangre', 'osteona', 'prueba', 'bacteria', 'coagulacion']);
function open(key, host) {
  const sc = scenes[key]; if (!sc || !host) return false;
  ensure(); close(true);
  host.appendChild(R.wrap);
  const scene = new T3.Scene(); R.scene = scene; scene.environment = R.env;
  scene.add(new T3.HemisphereLight(0xeaf2ff, 0x3a3f4a, 0.4));
  const d1 = new T3.DirectionalLight(0xfff4e6, 2.35); scene.add(d1, d1.target);
  const d2 = new T3.DirectionalLight(0xbcd6ff, 1.1); scene.add(d2, d2.target);
  const root = new T3.Group(); scene.add(root);
  R.upd = []; R.labels = []; R.labs.innerHTML = ''; semC = 1; R['or-1'] = R.or1 = null;
  const cam = sc.build(makeK(root)) || {};
  const d = cam.d ?? 12, libres = cam.libres ?? LIBRES.has(key); R.libres = libres; R.corta = CORTA.has(key); R.labs.classList.toggle('col', !libres);
  Object.assign(R.ctl, { th: cam.th ?? 0.45, ph: cam.ph ?? 1.2, d, dmin: d * 0.3, dmax: d * 2.6, idle: performance.now() - 3000, sw: null, fit: cam.fit ?? 1.65 });
  R.ctl.t.set(...(cam.t || [0, 0, 0])); R.ctl.th0 = R.ctl.th; R.ctl.ph0 = R.ctl.ph; R.caja = null;
  // la luz y las sombras a la medida de lo que hay
  root.updateMatrixWorld(true); const b = new T3.Box3().setFromObject(root), c = b.getCenter(new T3.Vector3()), r = Math.max(0.5, b.getSize(new T3.Vector3()).length() / 2); R.caja = b;
  d1.position.set(0.42, 0.78, 0.62).normalize().multiplyScalar(r * 2.4).add(c); d1.target.position.copy(c); d2.position.set(-0.7, 0.15, -0.72).normalize().multiplyScalar(r * 2.4).add(c); d2.target.position.copy(c);
  d1.castShadow = true; { const m = Math.min(innerWidth, innerHeight) < 700 ? 1024 : 2048; d1.shadow.mapSize.set(m, m); } R.renderer.shadowMap.needsUpdate = true; d1.shadow.radius = 5; d1.shadow.normalBias = r * 0.006; d1.shadow.bias = -0.0004; const q = d1.shadow.camera; q.left = q.bottom = -r * 1.05; q.right = q.top = r * 1.05; q.near = r * 0.5; q.far = r * 4.4; q.updateProjectionMatrix();
  R.polvo = polvo(R.ctl.t, d); scene.add(R.polvo);
  size(); anclas();
  const st = getComputedStyle(document.documentElement); R.sel = (st.getPropertyValue('--sel') || '#ff6f61').trim();
  R.on = true; R.lt = 0; cancelAnimationFrame(R.raf); R.raf = requestAnimationFrame(frame);
  return true;
}
function close(keep) {
  if (!R) return; R.on = false; cancelAnimationFrame(R.raf);
  if (R.scene) { R.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.shadow && o.shadow.map) o.shadow.map.dispose(); if (o.material) [].concat(o.material).forEach((m) => m.dispose()); }); R.scene = null; }
  R.upd = []; R.labels = []; R.labs.innerHTML = ''; R.g.clearRect(0, 0, R.lin.width, R.lin.height);
  if (!keep && R.wrap.parentNode) R.wrap.remove();
}
function highlight(text) {
  if (!R || !R.on) return 0;
  const s = ' ' + norm(text || '') + ' '; let n = 0;
  for (const L of R.labels) { L.hot = !!text && L.keys.some((k) => s.includes(' ' + k + ' ')); L.el.classList.toggle('hi', L.hot); n += L.hot; }
  return n;
}

// ---------------------------------------------------------------- letreros
/* a qué punto de su estructura llega la línea: el más cercano a donde se pensó el letrero */
function anclas() {
  const q = new T3.Vector3(), M = new T3.Matrix4();
  for (const L of R.labels) {
    L.anc = null; if (L.obj || !L.glow.length) continue; let md = 1e9;
    const una = (m, X, P, paso, id) => { for (let i = 0; i < P.count; i += paso) { q.fromBufferAttribute(P, i).applyMatrix4(X); const e = q.distanceToSquared(L.pos); if (e < md) { md = e; L.anc = { m, v: new T3.Vector3().fromBufferAttribute(P, i), id }; } } };
    for (const G of L.glow) if (G && G.traverse) G.traverse((m) => { if (!m.isMesh || !m.geometry.attributes.position) return; const P = m.geometry.attributes.position; if (m.isInstancedMesh) { const n = Math.min(m.count, 420), paso = Math.max(1, Math.floor((P.count * n) / 9000)); for (let i = 0; i < n; i++) { m.getMatrixAt(i, M); M.premultiply(m.matrixWorld); una(m, M, P, paso, i); } } else una(m, m.matrixWorld, P, Math.max(1, Math.floor(P.count / 420)), -1); });
  }
}
const v = new T3.Vector3(), Mx = new T3.Matrix4();
const enPantalla = (p) => { p.project(R.camera); return [((p.x + 1) / 2) * R.w, ((1 - p.y) / 2) * R.h, p.z]; };
function puntoDe(L) { if (L.obj) { L.obj.getWorldPosition(v); if (L.off) v.add(L.off); return v; } if (!L.anc) return null; const a = L.anc; v.copy(a.v); if (a.id >= 0) { a.m.getMatrixAt(a.id, Mx); v.applyMatrix4(Mx); } return v.applyMatrix4(a.m.matrixWorld); }
const aVista = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
/* el orden de una columna sólo cambia cuando un letrero ya rebasó de verdad al otro: así no andan cruzándose con el vaivén */
function ordena(l, A) {
  const k = 'or' + l, antes = R[k] || []; if (!antes.length) A.sort((a, b) => a.ds[1] - b.ds[1] || a.an[1] - b.an[1]); else { A.sort((a, b) => { const i = antes.indexOf(a), j = antes.indexOf(b); return i >= 0 && j >= 0 ? i - j : a.ds[1] - b.ds[1]; }); for (let n = 0; n < 2; n++) for (let i = 0; i < A.length - 1; i++) if (A[i].ds[1] > A[i + 1].ds[1] + 20) { const x = A[i]; A[i] = A[i + 1]; A[i + 1] = x; } }
  R[k] = A.slice();
}
function letreros(t, dt) {
  const W = R.w, H = R.h, g = R.g, q = R.lq || 1, S = Math.min(1, 1 - Math.exp(-dt * 7)); g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, W, H);
  const osc = oscuro(), puestos = [], cols = { '-1': [], 1: [] };
  // lo que ocupa el modelo en la pantalla
  let mL = 1e9, mR = -1e9; { const b = R.caja; for (let i = 0; i < 8; i++) { const p = enPantalla(v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z)); mL = Math.min(mL, p[0]); mR = Math.max(mR, p[0]); } } const cx = Math.min(W * 0.62, Math.max(W * 0.38, (mL + mR) / 2));
  for (const L of R.labels) {
    if (L.obj) { L.obj.getWorldPosition(v); if (L.off) v.add(L.off); } else { v.copy(L.pos); if (L.off) v.add(L.off); } const s = enPantalla(v); L.ds = s;
    const an = puntoDe(L); L.an = an ? enPantalla(an) : null; L.luz = !L.anc || aVista(L.anc.m);
    if (!R.showLabels) { L.el.style.display = 'none'; continue; } L.el.style.display = '';
    if (!L.w) { const e = L.el; e.style.width = ''; const z = document.createRange(); z.selectNodeContents(e); const n = z.getBoundingClientRect().width; if (n && e.offsetHeight > 26) e.style.width = Math.ceil(n + 0.5) + 'px'; L.w = e.offsetWidth || e.textContent.length * 6.5 + 16; L.h = e.offsetHeight || 22; }
    L.col = !R.libres && !!L.an; const fuera = !L.col && (s[2] > 1 || s[0] < -30 || s[0] > W + 30 || s[1] < -20 || s[1] > H + 20); if (fuera) { L.el.style.display = 'none'; L.sx = null; continue; }
    if (L.col) { const e = s[0] - cx; if (!L.lado) L.lado = e < 0 ? -1 : 1; else if (!L.fijo && L.lado * e < -W * 0.13) L.lado = -L.lado; cols[L.lado].push(L); }
  }
  const arr = Math.max(10, R.arr + 6), aba = H - Math.max(30, R.aba + 8);
  // parejas: que un lado no lleve muchos más letreros que el otro
  for (const l of [-1, 1]) { const A = cols[l], B = cols[-l]; while (A.length > B.length + 2) { const M = A.filter((x) => !x.fijo).sort((x, y) => Math.abs(x.ds[0] - cx) - Math.abs(y.ds[0] - cx)); if (!M.length) break; const x = M[0]; A.splice(A.indexOf(x), 1); x.lado = -l; B.push(x); } }
  for (const l of [-1, 1]) {
    const A = cols[l]; if (!A.length) continue; ordena(l, A);
    for (const L of A) { L.ty = Math.min(Math.max(L.ds[1], arr + L.h / 2), aba - L.h / 2); L.tx = l < 0 ? Math.max(8, Math.min(mL - 22, W * 0.5) - L.w) : Math.min(W - 8 - L.w, Math.max(mR + 22, W * 0.5)); }
    let y = -1e9; for (const L of A) { L.ty = Math.max(L.ty, y + L.h / 2 + 5); y = L.ty + L.h / 2; }
    y = aba; for (let i = A.length - 1; i >= 0; i--) { const L = A[i]; if (L.ty + L.h / 2 > y) L.ty = y - L.h / 2; else break; y = L.ty - L.h / 2 - 5; }
    for (const L of A) puestos.push([L.tx + L.w / 2, L.ty, L.w, L.h]);
  }
  // letreros sueltos: se quedan en su lugar; si chocan, van al hueco más cercano hacia arriba o hacia abajo
  for (const L of R.labels) {
    if (L.el.style.display === 'none' || L.col) continue; const x = Math.min(Math.max(L.ds[0], L.w / 2 + 6), W - L.w / 2 - 6), y0 = Math.min(Math.max(L.ds[1], arr + L.h / 2 - 4), aba - L.h / 2 + 4); let y = y0;
    const libre = (z) => z > arr - 12 + L.h / 2 && z < aba + 8 - L.h / 2 && !puestos.some((p) => Math.abs(p[0] - x) < (p[2] + L.w) / 2 + 3 && Math.abs(p[1] - z) < (p[3] + L.h) / 2 + 2);
    if (!L.va) L.va = L.an && L.an[1] > y0 ? -1 : 1; if (!libre(y0)) for (let k = 1; k < 40; k++) { const a = L.va; if (libre(y0 + a * k * 4)) { y = y0 + a * k * 4; L.va = a; break; } if (libre(y0 - a * k * 4)) { y = y0 - a * k * 4; L.va = -a; break; } }
    puestos.push([x, y, L.w, L.h]); L.tx = x - L.w / 2; L.ty = y;
  }
  for (const L of R.labels) {
    if (L.el.style.display === 'none') continue; if (L.sx == null) { L.sx = L.tx; L.sy = L.ty; } else { L.sx += (L.tx - L.sx) * S; L.sy += (L.ty - L.sy) * S; }
    L.el.style.transform = `translate(${L.sx.toFixed(1)}px,${(L.sy - L.h / 2).toFixed(1)}px)`;
    if (!L.an || !L.luz) continue; const [ax, ay] = L.an, x0 = L.sx, x1 = L.sx + L.w, y0 = L.sy - L.h / 2, y1 = L.sy + L.h / 2; if (ax > x0 - 3 && ax < x1 + 3 && ay > y0 - 3 && ay < y1 + 3) continue; if (!L.col && Math.hypot(Math.max(x0 - ax, 0, ax - x1), Math.max(y0 - ay, 0, ay - y1)) < 7) continue;
    let px, py, ex; if (ax > x1 + 4) { px = x1; py = L.sy; ex = Math.min(12, (ax - x1) * 0.5); } else if (ax < x0 - 4) { px = x0; py = L.sy; ex = -Math.min(12, (x0 - ax) * 0.5); } else { px = Math.min(x1 - 8, Math.max(x0 + 8, ax)); py = ay > L.sy ? y1 : y0; ex = 0; }
    const linea = () => { g.beginPath(); g.moveTo(px, py); if (ex) g.lineTo(px + ex, py); g.lineTo(ax, ay); g.stroke(); };
    g.lineJoin = 'round'; g.strokeStyle = osc ? 'rgba(0,0,0,.42)' : 'rgba(255,255,255,.75)'; g.lineWidth = 3; linea(); g.strokeStyle = L.hot ? R.sel : osc ? 'rgba(226,236,248,.72)' : 'rgba(38,50,66,.7)'; g.lineWidth = L.hot ? 2 : 1.1; linea();
    const ra = L.hot ? 4.2 + Math.sin(t * 5) * 0.8 : 2.7; g.beginPath(); g.arc(ax, ay, ra + 1.4, 0, 6.3); g.fillStyle = osc ? 'rgba(0,0,0,.5)' : 'rgba(255,255,255,.85)'; g.fill(); g.beginPath(); g.arc(ax, ay, ra, 0, 6.3); g.fillStyle = L.hot ? R.sel : osc ? '#eef4fb' : '#26323f'; g.fill();
  }
}

function frame(now) {
  if (!R.on) return; R.raf = requestAnimationFrame(frame);
  const t = now / 1000, br = R.lt ? t - R.lt : 0.016, dt = Math.max(0, Math.min(0.05, br)); R.lt = t; cuadro(t, dt, now);
  // si el teléfono no alcanza, primero baja la finura y luego deja quietas las sombras: que se mueva suave
  if (br > 0 && br < 0.4) { R.mn = (R.mn || 0) + 1; R.ms = (R.ms || 0) + br; if (R.mn >= 36) { const m = R.ms / R.mn; R.mn = R.ms = 0; if (m > 1 / 34) { const q = R.renderer.getPixelRatio(); if (q > 1.01) { R.renderer.setPixelRatio(Math.max(1, q * 0.76)); R.renderer.setSize(R.w, R.h, false); } else if (m > 1 / 26) R.renderer.shadowMap.autoUpdate = false; } } }
}
function cuadro(t, dt, now) {
  // when nobody touches it, the scene sways gently around the current view (keeps the composition, shows depth)
  const c = R.ctl; if (now - c.idle > 6000) { if (c.sw == null) { c.sw = c.th; c.st = t; } c.th = c.sw + 0.38 * Math.sin((t - c.st) * 0.32); } else c.sw = null;
  for (const f of R.upd) f(t, dt);
  const d = camDist();
  const sp = Math.sin(c.ph);
  R.camera.position.set(c.t.x + d * sp * Math.sin(c.th), c.t.y + d * Math.cos(c.ph), c.t.z + d * sp * Math.cos(c.th)); R.camera.lookAt(c.t); R.camera.updateMatrixWorld(); R.scene.updateMatrixWorld();
  if (R.polvo) { const u = R.polvo.material.uniforms; u.t.value = t; u.e.value = (R.h * (R.lq || 1)) / (2 * Math.tan((R.camera.fov * PI) / 360)); }
  // glow for named structures
  const mats = new Set(), hotM = new Set();
  for (const L of R.labels) for (const g of L.glow) g.traverse((m) => { if (m.material && m.material.emissive) { mats.add(m.material); if (L.hot) hotM.add(m.material); } });
  const pulse = 0.28 + 0.2 * Math.sin(t * 5);
  for (const mt of mats) { if (!mt.userData.e0) mt.userData.e0 = mt.emissive.clone(); if (hotM.has(mt)) mt.emissive.copy(mt.color).multiplyScalar(pulse); else mt.emissive.copy(mt.userData.e0); }
  letreros(t, dt);
  if (window.RITMO && RITMO.ligero) { const s = R.renderer.shadowMap; s.autoUpdate = false; if ((R.ns = (R.ns || 0) + 1) % 5 === 1) s.needsUpdate = true; } // en ligero las sombras se refrescan cada 5 cuadros
  R.renderer.render(R.scene, R.camera);
}
window.ATLAS_MICRO3D = { scenes, open, close, highlight, norm, isOpen: () => !!(R && R.on), labels: (v) => { if (R) { R.showLabels = v; } },
  /* una foto fija (para las tarjetas): segundos t y ángulo th */
  foto: (t = 4, th) => { if (!R || !R.scene) return null; if (th != null) R.ctl.th = th; R.ctl.idle = t * 1000; cuadro(t, 0.016, t * 1000); return R.canvas.toDataURL('image/png'); }, get R() { return R; } };
})();
