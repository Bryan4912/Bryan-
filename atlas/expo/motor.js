/* Motor de /Exposicion: página 3D que explica un tema.
   El tema va en tema.js (ver references/guia-tema.md). Este archivo no se toca por tema. */
(() => {
'use strict';
const T = window.THREE, D = document, W = window;
const PRUEBA = /prueba/.test(location.hash + location.search);
const QUIETO = matchMedia('(prefers-reduced-motion:reduce)').matches;
const errores = [];
const falla = (donde, e) => { const t = donde + ': ' + (e && e.message || e); if (!errores.includes(t)) { errores.push(t); if (PRUEBA) console.error(t); } };
const $ = (s, r = D) => r.querySelector(s);
const lim = (x, a, b) => x < a ? a : x > b ? b : x;
const mez = (a, b, t) => a + (b - a) * t;
const suave = t => t * t * (3 - 2 * t);
const aprox = (x, o, v, dt) => { const r = x + (o - x) * (1 - Math.exp(-v * dt)); return Math.abs(o - r) < 1e-3 ? o : r; };
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
let semilla = 7;
const azar = () => { semilla = (semilla * 16807) % 2147483647; return (semilla - 1) / 2147483646; };
if (PRUEBA) Math.random = azar;

/* ============ Texturas y materiales ============ */
const N = 256;
function fbm(frec, oct, sem) {
  const out = new Float32Array(N * N); let s = sem, amp = 1, tot = 0;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let o = 0; o < oct; o++) {
    const f = frec << o, g = new Float32Array(f * f); for (let i = 0; i < g.length; i++) g[i] = rnd();
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const fx = x / N * f, fy = y / N * f, x0 = fx | 0, y0 = fy | 0, u = suave(fx - x0), v = suave(fy - y0), x1 = (x0 + 1) % f, y1 = (y0 + 1) % f;
      out[y * N + x] += amp * mez(mez(g[y0 * f + x0], g[y0 * f + x1], u), mez(g[y1 * f + x0], g[y1 * f + x1], u), v);
    }
    tot += amp; amp *= .55;
  }
  for (let i = 0; i < out.length; i++) out[i] /= tot;
  return out;
}
const TEX = {};
function textura(tipo) {
  if (TEX[tipo]) return TEX[tipo];
  let a; const px = (f) => { a = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) a[y * N + x] = f(x, y); };
  if (tipo === 'grano') { const n = fbm(16, 4, 11), m = fbm(4, 2, 5); px((x, y) => .55 * n[y * N + x] + .45 * m[y * N + x]); }
  else if (tipo === 'poro') {
    const n = fbm(32, 3, 23), m = fbm(6, 2, 9); px((x, y) => .6 * n[y * N + x] + .4 * m[y * N + x]);
    let s = 31; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < 520; i++) { const cx = r() * N, cy = r() * N, R = 1 + r() * 2.6, k = .25 + r() * .35; for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.hypot(x, y) / R; if (d < 1) a[((cy + y + N) | 0) % N * N + ((cx + x + N) | 0) % N] -= k * (1 - d); } }
  } else if (tipo === 'tierra') {
    const n = fbm(10, 4, 41), m = fbm(3, 2, 17); px((x, y) => .5 * n[y * N + x] + .5 * m[y * N + x]);
    let s = 77; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < 120; i++) { const cx = r() * N, cy = r() * N, R = 2 + r() * 5, k = r() * .5 - .15; for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) if (Math.hypot(x, y * 1.3) < R) a[((cy + y + N) | 0) % N * N + ((cx + x + N) | 0) % N] += k * .6; }
  } else if (tipo === 'cepillo') { const n = fbm(64, 2, 51), l = new Float32Array(N); for (let x = 0; x < N; x++) l[x] = n[x * N + 7]; px((x, y) => .75 * l[y] + .25 * n[y * N + x]); }
  else if (tipo === 'veta') { const n = fbm(4, 3, 61), m = fbm(48, 2, 3); px((x, y) => .5 + .34 * Math.sin((y / N * 9 + n[y * N + x] * 3.2) * 6.283) * .8 + .2 * (m[y * N + (x >> 3)] - .5)); }
  else if (tipo === 'corruga') px((x, y) => { const k = ((y / N * 8 + x / N) % 1 + 1) % 1; return k < .38 ? 1 : .35; });
  else if (tipo === 'fibra') { const n = fbm(64, 2, 71); px((x, y) => .5 + .25 * Math.sin(x * .785) * Math.sin(y * .785) + .3 * (n[y * N + x] - .5)); }
  else if (tipo === 'estria') { const n = fbm(8, 3, 37), m = fbm(48, 2, 19); px((x, y) => .5 + .26 * Math.sin((x / N * 14 + n[y * N + x] * 1.1) * 6.283) + .34 * (m[(y >> 3) * N + x] - .5)); }
  else if (tipo === 'rejilla') px((x, y) => (x % 32 < 5 || y % 32 < 5) ? 1 : .2);
  const hace = (lo, hi, srgb) => {
    const c = D.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), d = g.createImageData(N, N);
    for (let i = 0; i < N * N; i++) { const v = lim(lo + (hi - lo) * a[i], 0, 1) * 255; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
    g.putImageData(d, 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; t.userData.fija = true; if (srgb) t.colorSpace = T.SRGBColorSpace; return t;
  };
  return TEX[tipo] = { map: hace(.62, 1.12, true), bump: hace(0, 1, false) };
}
/* c color, r rugosidad, m metal, t textura, b relieve, e tamaño del mosaico (parte de tam), o opacidad, l barniz, g luz propia */
const MATS = {
  concreto: { c: 0xa3a19b, r: .95, t: 'grano', b: 1.2, e: .16 }, mortero: { c: 0x8d8b85, r: 1, t: 'grano', b: 1.6, e: .08 }, block: { c: 0xb0aea8, r: 1, t: 'poro', b: 2, e: .1 },
  ladrillo: { c: 0xa8573a, r: .95, t: 'poro', b: 1.6, e: .1 }, yeso: { c: 0xe6e2d9, r: .95, t: 'grano', b: .5, e: .2, sc: 1 }, piedra: { c: 0x8a867d, r: .95, t: 'tierra', b: 2, e: .2 },
  tierra: { c: 0x7a5a3f, r: 1, t: 'tierra', b: 3, e: .22 }, grava: { c: 0x8f8a80, r: 1, t: 'tierra', b: 4, e: .1 }, arena: { c: 0xc9ab7c, r: 1, t: 'grano', b: 1.2, e: .1 }, asfalto: { c: 0x2c2d2f, r: 1, t: 'poro', b: 1.5, e: .1 },
  madera: { c: 0xb98a55, r: .75, t: 'veta', b: .8, e: .2 }, triplay: { c: 0xcaa571, r: .85, t: 'veta', b: .4, e: .3 }, corteza: { c: 0x5d4632, r: 1, t: 'veta', b: 3, e: .1 }, hoja: { c: 0x4f8a3c, r: .7, t: 'grano', b: .4, e: .1 },
  acero: { c: 0xb4b8bd, r: .38, m: .92, t: 'cepillo', b: .12, e: .06 }, varilla: { c: 0x7d726a, r: .62, m: .7, t: 'corruga', b: 2.4, e: 0 }, aluminio: { c: 0xc9ccd0, r: .42, m: .85, t: 'grano', b: .15, e: .04, sc: 1 }, fundicion: { c: 0x6c6f73, r: .68, m: .6, t: 'poro', b: .8, e: .05 },
  cromo: { c: 0xe6e8ea, r: .1, m: 1 }, cobre: { c: 0xc97846, r: .32, m: .95 }, laton: { c: 0xd2aa54, r: .32, m: .95 }, galvanizado: { c: 0xa9b0b5, r: .5, m: .75, t: 'grano', b: .2, e: .08 }, oxido: { c: 0x8a4b2a, r: .95, m: .2, t: 'tierra', b: 1, e: .08 }, plomo: { c: 0x74787c, r: .6, m: .6 },
  hule: { c: 0x1d1e20, r: .9, t: 'grano', b: .4, e: .05 }, plastico: { c: 0x2b2d30, r: .5, t: 'grano', b: .12, e: .03, sc: 1 }, plasticobrillo: { c: 0x2b2d30, r: .22 }, vinil: { c: 0x3a3b3e, r: .7, t: 'grano', b: .5, e: .03, sc: 1 }, tela: { c: 0x5b5d61, r: 1, t: 'fibra', b: .8, e: .03 }, espuma: { c: 0xd8c48a, r: 1, t: 'poro', b: .8, e: .05 }, papel: { c: 0xe9e1cd, r: 1, t: 'fibra', b: .4, e: .04 },
  laca: { c: 0x8f959b, r: .34, m: .35, l: 1 }, mate: { c: 0x9a9da1, r: .8 }, pintura: { c: 0xd8d3c7, r: .85, t: 'grano', b: .25, e: .2, sc: 1 }, impermeable: { c: 0x1b1a1c, r: .5, t: 'grano', b: .8, e: .06 },
  vidrio: { c: 0xbfd4da, r: .05, o: .24, l: 1 }, vidriooscuro: { c: 0x2a3236, r: .06, o: .62, l: 1 }, agua: { c: 0x3d8fc4, r: .08, o: .6 }, aceite: { c: 0xc08a2a, r: .12, o: .82 }, gasolina: { c: 0xd9b45a, r: .1, o: .6 }, refrigerante: { c: 0x3fbf6a, r: .12, o: .7 }, gas: { c: 0x9ecbe0, r: 1, o: .25 },
  cortado: { c: 0xa9a59e, r: .9, t: 'poro', b: 1.4, e: .12 }, aplanado: { c: 0x9d988e, r: .95, t: 'grano', b: .8, e: .12 }, compactada: { c: 0xa98a63, r: 1, t: 'tierra', b: 1.6, e: .2 }, unicel: { c: 0xf1f2f2, r: .9, t: 'poro', b: .5, e: .05 }, alfombra: { c: 0x3a3c40, r: 1, t: 'fibra', b: 1.2, e: .05 }, maderavieja: { c: 0x7d7467, r: .9, t: 'veta', b: 1.4, e: .2 },
  cascarilla: { c: 0x59616a, r: .6, m: .6, t: 'tierra', b: .5, e: .08 },
  hueso: { c: 0xe9dfc6, r: .75, t: 'grano', b: .6, e: .1 }, carne: { c: 0xb8443f, r: .5, t: 'fibra', b: .5, e: .06 }, piel: { c: 0xd9a27e, r: .7, t: 'grano', b: .3, e: .06, sc: 1 },
  musculo: { c: 0xa8392f, r: .52, t: 'estria', b: .9, e: .05 }, tendon: { c: 0xe9e0d0, r: .5, t: 'estria', b: .5, e: .04 }, organo: { c: 0xa4493c, r: .36, t: 'grano', b: .35, e: .09, sc: 1 }, grasa: { c: 0xf0cc76, r: .45, t: 'grano', b: .35, e: .07, sc: 1 }
};
const uDpr = { value: 1 };
/* ============ Materiales sacados de fotos reales ============ */
/* fotos.js deja EXPO.fotos = { dir, m: { concreto: { media, aspera, mide, corte, gira } } }. Cada uno trae dos archivos: NOMBRE_c.webp (color) y NOMBRE_r.jpg (relieve x, relieve y, aspereza).
   Se pegan por los tres lados (x, y, z) según la forma, a su tamaño real, así no se ven uniones ni se estiran. Sin fotos.js se usan las texturas dibujadas. */
const FOT = {}, usaFoto = { cascarilla: 'varilla', mate: 0, laton: 'cobre', plomo: 'aluminio', impermeable: 'hule', plasticobrillo: 0 }; let fotosPend = 0, METROS = 1;
function foto(n) {
  const F = W.EXPO.fotos, d = F?.m?.[n]; if (!d) return null; if (FOT[n]) return FOT[n];
  const trae = (suf, srgb, base) => {
    const c = D.createElement('canvas'); c.width = c.height = 2; const g = c.getContext('2d'); g.fillStyle = `rgb(${base.map(x => Math.round(x * 255))})`; g.fillRect(0, 0, 2, 2);
    const t = new T.Texture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; if (srgb) t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; t.userData.fija = true;
    const i = new Image(), f = n + suf, fin = () => { fotosPend--; sombra = true; toca(6); }; fotosPend++; i.onload = () => { t.dispose(); t.image = i; t.needsUpdate = true; fin(); }; i.onerror = () => { falla('foto', 'no cargó ' + f); fin(); }; i.src = F.datos?.[f] || (F.dir || 'fotos/') + f; return t;
  };
  const s = x => x <= .0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - .055;
  return FOT[n] = { ...d, uc: { value: trae('_c.webp', true, d.media.map(s)) }, ur: { value: trae('_r.jpg', false, [.5, .5, d.aspera]) }, um: { value: V(...d.media) } };
}
/* la luz y los reflejos salen de la foto de un lugar real (luz.webp: valor = (luz/64)^(1/4)) */
let ENTORNO = null;
function luzReal() {
  const F = W.EXPO.fotos; if (!F?.luz) return; const i = new Image(); fotosPend++;
  i.onload = () => {
    try { const c = D.createElement('canvas'), w = c.width = i.width, h = c.height = i.height, g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, w, h).data, f = new Uint16Array(w * h * 4), tb = new Uint16Array(256); for (let k = 0; k < 256; k++) tb[k] = T.DataUtils.toHalfFloat((k / 255) ** 4 * 64); const uno = T.DataUtils.toHalfFloat(1);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = (y * w + x) * 4, b = ((h - 1 - y) * w + x) * 4; f[b] = tb[d[a]]; f[b + 1] = tb[d[a + 1]]; f[b + 2] = tb[d[a + 2]]; f[b + 3] = uno; }
      const t = new T.DataTexture(f, w, h, T.RGBAFormat, T.HalfFloatType); t.mapping = T.EquirectangularReflectionMapping; t.colorSpace = T.LinearSRGBColorSpace; t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; const pm = new T.PMREMGenerator(R), v = ENTORNO; ENTORNO = pm.fromEquirectangular(t).texture; escena.environment = ENTORNO; t.dispose(); pm.dispose(); v?.dispose?.(); } catch (e) { falla('luz', e); }
    fotosPend--; toca(6);
  }; i.onerror = () => { fotosPend--; falla('luz', 'no cargó'); }; i.src = F.datos?.['luz.webp'] || (F.dir || 'fotos/') + F.luz;
}
function haceMat(nombre, op = {}) {
  if (nombre && nombre.isMaterial) return nombre;
  if (typeof nombre === 'number') return haceMat('mate', { ...op, color: nombre });
  let [n, col] = String(nombre || 'mate').split('#'); if (!n) n = 'mate';
  if (n === 'luz') { const m = new T.MeshBasicMaterial({ color: '#' + (col || 'ffd27a'), toneMapped: false, transparent: op.opacidad < 1, opacity: op.opacidad ?? 1 }); m.userData.luz = true; return m; }
  const d = MATS[n]; if (!d) { falla('material', 'no existe "' + n + '"'); return haceMat('mate', op); }
  const p = { color: op.color ?? (col ? '#' + col : d.c), roughness: op.rugoso ?? d.r ?? .8, metalness: op.metal ?? d.m ?? 0 };
  const o = op.opacidad ?? d.o ?? 1; if (o < 1) { p.transparent = true; p.opacity = o; p.depthWrite = o > .7; }
  const M = d.l ? new T.MeshPhysicalMaterial({ ...p, clearcoat: d.l, clearcoatRoughness: .08 }) : new T.MeshStandardMaterial(p);
  const nf = op.textura ? 0 : op.foto ?? usaFoto[n] ?? n, ft = nf && foto(nf);
  if (ft) {
    if (op.color == null && !col && !ft.tinte) { M.color.setRGB(...ft.media); if (ft.claro) M.color.multiplyScalar(ft.claro); }
    Object.assign(M.userData, { foto: nf, esc: 1 / (op.mosaico ? op.mosaico * TAM : (op.mide ?? ft.mide) / METROS), rel: op.relieve ?? 1, veta: op.veta || '' });
  }
  if (ft && d.t === 'corruga') { M.bumpMap = textura('corruga').bump; M.bumpScale = d.b * (op.relieve ?? 1); }
  const tx = ft ? null : op.textura ?? d.t; if (tx) { const t = textura(tx); if (!d.sc || op.textura) M.map = t.map; M.bumpMap = t.bump; M.bumpScale = (d.b ?? 1) * (op.relieve ?? 1); }
  M.userData.e = (op.mosaico ?? d.e ?? .1); if (op.brillo) { M.emissive.set(op.brillo); M.emissiveIntensity = op.fuerza ?? 1; }
  if (op.dosCaras) M.side = T.DoubleSide; M.userData.n = n;
  return prepara(M);
}
/* Corte: la cara de atrás se pinta plana y achurada, como sección de plano */
function prepara(M) {
  if (!M.isMeshStandardMaterial) return M;
  const u = M.userData.u = { uCorte: { value: 0 }, uCapa: { value: new T.Color() }, uDpr };
  M.polygonOffset = true; M.polygonOffsetFactor = 1; M.polygonOffsetUnits = 1;
  const q = M.userData, ft = q.foto && foto(q.foto), ck = ft && foto(ft.corte || q.foto), eje = ft ? { x: '.yxz', z: '.xzy' }[q.veta] || '' : '';
  if (ft) Object.assign(u, { uFc: ft.uc, uFr: ft.ur, uMed: ft.um, uFk: ck.uc, uMedK: ck.um, uEsc: { value: q.esc }, uEscK: { value: METROS / ck.mide }, uRel: { value: 2 * q.rel }, uAsp: { value: ft.aspera } });
  M.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    if (ft) {
      s.vertexShader = 'varying vec3 vFP,vFN;flat varying mat3 vFM;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
vFP=position;vFN=normal;vFM=normalMatrix;
#ifdef USE_INSTANCING
vFM=normalMatrix*mat3(instanceMatrix);vFP=vFP*length(instanceMatrix[0].xyz)+instanceMatrix[3].xyz*3.17;
#endif
vFP*=length(modelMatrix[0].xyz);`);
      s.fragmentShader = `uniform sampler2D uFc,uFr,uFk;uniform vec3 uMed,uMedK;uniform float uEsc,uEscK,uRel,uAsp;varying vec3 vFP,vFN;flat varying mat3 vFM;
vec3 gFN;float gFA;
vec3 leeFoto(){
vec3 p=(vFP*uEsc)${eje},n=normalize(vFN)${eje},w=pow(abs(n),vec3(7.));w/=w.x+w.y+w.z;vec3 dx=dFdx(p),dy=dFdy(p),c=vec3(0.),b=vec3(0.),s;float a=0.,t=0.;
if(w.x>.03){t+=w.x;c+=w.x*textureGrad(uFc,p.zy,dx.zy,dy.zy).rgb;s=textureGrad(uFr,p.zy,dx.zy,dy.zy).xyz;b+=w.x*vec3(0.,s.y-.5,s.x-.5);a+=w.x*s.z;}
if(w.y>.03){t+=w.y;c+=w.y*textureGrad(uFc,p.xz,dx.xz,dy.xz).rgb;s=textureGrad(uFr,p.xz,dx.xz,dy.xz).xyz;b+=w.y*vec3(s.x-.5,0.,s.y-.5);a+=w.y*s.z;}
if(w.z>.03){t+=w.z;c+=w.z*textureGrad(uFc,p.xy,dx.xy,dy.xy).rgb;s=textureGrad(uFr,p.xy,dx.xy,dy.xy).xyz;b+=w.z*vec3(s.x-.5,s.y-.5,0.);a+=w.z*s.z;}
gFN=normalize(n+b*uRel/t)${eje};gFA=a/t;return c/t;}
` + s.fragmentShader.replace('#include <map_fragment>', 'diffuseColor.rgb*=leeFoto()/uMed;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(roughness+(gFA-uAsp)*.9,.05,1.);').replace('#include <normal_fragment_maps>', `normal=normalize(vFM*gFN);
#ifdef DOUBLE_SIDED
normal*=faceDirection;
#endif
#ifdef USE_BUMPMAP
normal=perturbNormalArb(-vViewPosition,normal,dHdxy_fwd(),faceDirection);
#endif`);
    }
    s.fragmentShader = 'uniform float uCorte,uDpr;uniform vec3 uCapa;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `if(uCorte>.5&&!gl_FrontFacing){float k=fract((gl_FragCoord.x+gl_FragCoord.y)/(9.*uDpr));outgoingLight=uCapa*(k<.2?${ft ? '.72' : '.45'}:1.);diffuseColor.a=1.;
${ft ? `#if NUM_CLIPPING_PLANES>0
vec4 pl=clippingPlanes[0];vec3 cq=-vViewPosition*(pl.w/dot(vViewPosition,pl.xyz)),cm=(cq-viewMatrix[3].xyz)*mat3(viewMatrix),cn=abs(pl.xyz*mat3(viewMatrix));vec2 cu=(cn.x>.5?cm.zy:cn.y>.5?cm.xz:cm.xy)*uEscK;outgoingLight=uCapa*texture(uFk,cu).rgb/uMedK${ck !== ft ? '' : '*(k<.2?.78:1.)'};
#endif
` : ''}}
#include <opaque_fragment>`);
  };
  M.customProgramCacheKey = () => 'expo' + (ft ? '-f' + q.veta + (ck !== ft ? 'k' : '') : '');
  if (ck) q.tapaFoto = ft.corte || q.foto;
  return M;
}
function cajaUV(g, esc) {
  if (!g.attributes.normal) g.computeVertexNormals();
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)), x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const [a, b] = ax >= ay && ax >= az ? [z, y] : ay >= az ? [x, z] : [x, y]; uv[i * 2] = a / esc; uv[i * 2 + 1] = b / esc;
  }
  g.setAttribute('uv', new T.BufferAttribute(uv, 2)); return g;
}

/* ruido suave en 3D (0 a 1), para piedras, roturas y montones */
function ruido3(x, y, z) { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = suave(x - X), g = suave(y - Y), h = suave(z - Z), H = (i, j, k) => { let n = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 2147483647 ^ 0x5bd1e995) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967295; }; return mez(mez(mez(H(X, Y, Z), H(X + 1, Y, Z), f), mez(H(X, Y + 1, Z), H(X + 1, Y + 1, Z), f), g), mez(mez(H(X, Y, Z + 1), H(X + 1, Y, Z + 1), f), mez(H(X, Y + 1, Z + 1), H(X + 1, Y + 1, Z + 1), f), g), h); }
const ruido = (x, y, z, oct = 4) => { let a = .5, t = 0, r = 0; for (let i = 0; i < oct; i++) { r += a * ruido3(x, y, z); t += a; a *= .5; x = x * 2.03 + 11.3; y = y * 2.03 + 5.7; z = z * 2.03 + 3.1; } return r / t; };
/* números al azar que siempre salen igual para la misma semilla */
const dado = s => { let q = (s * 7919 + 13) % 2147483647 || 1; return () => { q = (q * 16807) % 2147483647; return (q - 1) / 2147483646; }; };

/* cierra las dos puntas de un tubo con un disco */
function cierraTubo(g) {
  const p = g.parameters, n = p.radialSegments + 1, s = p.tubularSegments, P = [...g.attributes.position.array], N2 = [...g.attributes.normal.array], U = [...g.attributes.uv.array], I = [...g.index.array];
  for (const [i0, t, inv] of [[0, 0, 1], [s * n, 1, 0]]) { const c = p.path.getPointAt(t), d = p.path.getTangentAt(t).multiplyScalar(inv ? -1 : 1), k = P.length / 3; P.push(c.x, c.y, c.z); N2.push(d.x, d.y, d.z); U.push(0, 0); for (let i = 0; i < n; i++) { const j = (i0 + i) * 3; P.push(P[j], P[j + 1], P[j + 2]); N2.push(d.x, d.y, d.z); U.push(0, 0); } for (let i = 0; i < n - 1; i++) inv ? I.push(k, k + 1 + i, k + 2 + i) : I.push(k, k + 2 + i, k + 1 + i); }
  const r = new T.BufferGeometry(); r.setAttribute('position', new T.Float32BufferAttribute(P, 3)); r.setAttribute('normal', new T.Float32BufferAttribute(N2, 3)); r.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); r.setIndex(I); return r;
}

/* ============ Ayudas para dibujar piezas (h) ============ */
let tema, TAM = 1;
const v3 = a => a.isVector3 ? a : V(...a);
function ayudas(dueno) {
  const guarda = new Map();
  const h = {
    T, V, lim, mez, suave, azar, get tam() { return TAM; },
    mat(n, op) { if (n && n.isMaterial) return n; const k = n + JSON.stringify(op || 0); if (!guarda.has(k)) { const g = METROS; METROS = dueno?.metros ?? METROS; try { guarda.set(k, haceMat(n, op)); } finally { METROS = g; } } return guarda.get(k); },
    malla(g, m, op) {
      if (!(m && m.isMaterial) && op?.veta == null) { const x = String(m || '').split('#')[0], d = W.EXPO.fotos?.m?.[x]; if (d?.gira) { g.computeBoundingBox(); const t = g.boundingBox.getSize(V()), k = t.x >= t.y && t.x >= t.z ? 'x' : t.y >= t.z ? 'y' : 'z'; op = { ...op, veta: k }; } }
      const M = h.mat(m, op); if ((M.map || M.bumpMap) && M.userData.e) cajaUV(g, M.userData.e * TAM);
      const o = new T.Mesh(g, M); o.castShadow = !M.transparent && !M.isMeshBasicMaterial; o.receiveShadow = !M.isMeshBasicMaterial; return o;
    },
    g(...o) { const g = new T.Group(); for (const x of o.flat(9)) if (x) g.add(x); return g; },
    pon(o, p, r, e) { if (p) o.position.set(...p); if (r) o.rotation.set(...r); if (e) typeof e === 'number' ? o.scale.setScalar(e) : o.scale.set(...e); return o; },
    caja(a, b, c, m, op = {}) { const r = Math.min(op.r ?? Math.min(a, b, c) * .06, Math.min(a, b, c) * .49); return h.malla(r > 0 ? new T.RoundedBoxGeometry(a, b, c, op.lados ?? 2, r) : new T.BoxGeometry(a, b, c), m, op); },
    esfera(r, m, op = {}) { return h.malla(new T.SphereGeometry(r, op.seg ?? 32, op.seg2 ?? 20, 0, 6.2832, op.desde ?? 0, op.hasta ?? Math.PI), m, op); },
    /* cilindro a lo largo de Y; hueco = radio interior; r2 = radio de arriba; bisel redondea la orilla */
    cil(r, a, m, op = {}) {
      const R2 = op.r2 ?? r, hu = op.hueco, b = Math.min(op.bisel ?? Math.min(r, a) * .05, a * .45, r * .45), seg = op.seg ?? 40, y = a / 2;
      const p = hu ? [[hu, -y], [r - b, -y], [r, -y + b], [R2, y - b], [R2 - b, y], [hu, y], [hu, -y]] : [[0, -y], [r - b, -y], [r, -y + b], [R2, y - b], [Math.max(R2 - b, 0), y], [0, y]];
      return h.torno(p, m, { seg, duro: true, arco: op.arco, ...op });
    },
    /* torno: perfil [[radio, altura], ...] girado en Y. duro = aristas marcadas */
    torno(p, m, op = {}) {
      const seg = op.seg ?? 48, arco = op.arco ?? 6.28319; let g;
      { let k = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; k += a[0] * b[1] - b[0] * a[1]; } if (k < 0) p = [...p].reverse(); }   // perfil al derecho: caras hacia afuera
      if (op.duro) {
        const L = []; for (let i = 0; i < p.length - 1; i++) { if (p[i][0] < 1e-6 && p[i + 1][0] < 1e-6) continue; L.push(new T.LatheGeometry([new T.Vector2(...p[i]), new T.Vector2(...p[i + 1])], seg, 0, arco)); }
        g = T.BufferGeometryUtils.mergeGeometries(L);
      } else g = new T.LatheGeometry(p.map(q => new T.Vector2(...q)), seg, 0, arco);
      if (op.arco && arco < 6.28 && op.tapas !== false) {   // la rebanada: si el perfil cierra, las dos caras del corte quedan macizas
        const n = p.length, cierra = Math.hypot(p[0][0] - p[n - 1][0], p[0][1] - p[n - 1][1]) < 1e-9, eje = p[0][0] < 1e-6 && p[n - 1][0] < 1e-6;
        if (n > 2 && (cierra || eje)) try {
          const u = new T.ShapeGeometry(new T.Shape((cierra ? p.slice(0, -1) : p).map(q => new T.Vector2(...q)))), w = u.clone(); u.rotateY(-Math.PI / 2); w.rotateY(arco - Math.PI / 2);
          const ix = w.index.array, nn = w.attributes.normal.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } for (let i = 0; i < nn.length; i++) nn[i] = -nn[i];
          if (ix.length) g = T.BufferGeometryUtils.mergeGeometries([g, u, w]) || g;
        } catch (e) { console.warn('tapa', e.message); }
      }
      const M = h.mat(m, op); if (op.arco && M.side !== T.DoubleSide) M.side = T.DoubleSide; return h.malla(g, M);
    },
    anillo(R, r, m, op = {}) { return h.malla(new T.TorusGeometry(R, r, op.lados ?? 12, op.seg ?? 48, op.arco ?? 6.28319), m, op); },
    tubo(p, r, m, op = {}) {
      const q = p.map(v3); let c;
      if (op.recto) {
        c = new T.CurvePath(); const rr = op.radio ?? r * 3; let a = q[0];
        for (let i = 1; i < q.length; i++) {
          if (i === q.length - 1) { c.add(new T.LineCurve3(a, q[i])); break; }
          const d1 = q[i].clone().sub(a), d2 = q[i + 1].clone().sub(q[i]), k = Math.min(rr, d1.length() * .49, d2.length() * .49), e = q[i].clone().addScaledVector(d1.normalize(), -k), s = q[i].clone().addScaledVector(d2.normalize(), k);
          c.add(new T.LineCurve3(a, e)); c.add(new T.QuadraticBezierCurve3(e, q[i], s)); a = s;
        }
      } else c = new T.CatmullRomCurve3(q, !!op.cerrado, 'catmullrom', op.tension ?? .5);
      const g = new T.TubeGeometry(c, op.seg ?? Math.max(8, q.length * 10), r, op.lados ?? 10, !!op.cerrado), M = h.mat(m, op);
      if (M.userData.n === 'varilla') { const u = g.attributes.uv, L = c.getLength(); for (let i = 0; i < u.count; i++) u.setXY(i, u.getY(i), u.getX(i) * L / (r * 10)); const o = new T.Mesh(cierraTubo(g), M); o.castShadow = o.receiveShadow = true; return op.tapas === false ? o : h.g(o); }
      if (op.tapas === false && !op.cerrado) g.userData.abierta = true; const o = h.malla(g, M); if (op.tapas === false || op.cerrado) return o;
      const a = h.malla(new T.SphereGeometry(r, 10, 6), M), b = a.clone(); a.position.copy(q[0]); b.position.copy(q[q.length - 1]); return h.g(o, a, b);
    },
    varilla(p, r, op = {}) { return h.tubo(p, r, op.mat ?? 'varilla', { recto: true, lados: 7, tapas: false, ...op }); },
    /* perfil: contorno [[x,y],...] extruido en Z, centrado; hoyos = lista de contornos o [x,y,radio] */
    perfil(p, l, m, op = {}) {
      const s = new T.Shape(p.map(q => new T.Vector2(...q))); for (const k of op.hoyos || []) s.holes.push(typeof k[0] === 'number' ? new T.Path().absarc(k[0], k[1], k[2], 0, 6.2832, true) : new T.Path(k.map(q => new T.Vector2(...q))));
      const b = op.bisel ?? 0, g = new T.ExtrudeGeometry(s, { depth: l - 2 * b, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 2, curveSegments: op.curva ?? 20, steps: op.pasos ?? 1 });
      g.translate(0, 0, -l / 2 + b); return h.malla(g, m, op);
    },
    disco(r, a, m, op = {}) { const p = []; for (let i = 0, n = op.seg ?? 48; i < n; i++) p.push([r * Math.cos(i / n * 6.28319), r * Math.sin(i / n * 6.28319)]); const k = []; if (op.hueco) k.push([0, 0, op.hueco]); for (const [n, R, q, f = 0] of op.hoyos || []) for (let i = 0; i < n; i++) k.push([R * Math.cos(f + i / n * 6.28319), R * Math.sin(f + i / n * 6.28319), q]); return h.perfil(p, a, m, { ...op, hoyos: k }); },
    engrane(n, R, a, m, op = {}) {
      const al = op.alto ?? R * 5 / n, p = []; for (let i = 0; i < n; i++) for (const [f, k] of [[0, -.45], [.16, .5], [.4, .5], [.56, -.45], [.99, -.45]]) { const t = (i + f) / n * 6.28319, q = R + k * al; p.push([q * Math.cos(t), q * Math.sin(t)]); }
      return h.perfil(p, a, m, { ...op, hoyos: [...(op.hueco ? [[0, 0, op.hueco]] : []), ...(op.hoyos || [])], bisel: op.bisel ?? a * .04 });
    },
    resorte(R, r, vueltas, a, m, op = {}) { const p = [], n = vueltas * 14; for (let i = 0; i <= n; i++) { const t = i / n; p.push(V(R * Math.cos(t * vueltas * 6.28319), (t - .5) * a, R * Math.sin(t * vueltas * 6.28319))); } const c = new T.CatmullRomCurve3(p), o = h.malla(new T.TubeGeometry(c, n, r, op.lados ?? 8, false), m ?? 'acero', op); o.userData.alto = a; o.userData.estira = x => { o.scale.y = x / a; }; return o; },
    tornillo(d, l, m = 'acero', op = {}) { const s = op.seg ?? 6; return h.g(h.pon(h.cil(d * .9, d * .65, m, { seg: s, bisel: d * .08 }), [0, d * .32, 0]), h.pon(h.cil(d / 2, l, m, { seg: 12 }), [0, -l / 2, 0])); },
    /* superficie: f(u,v) -> [x,y,z], u y v de 0 a 1 */
    superficie(f, nu, nv, m, op = {}) {
      const P = [], I = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(...f(i / nu, j / nv));
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; I.push(a, b, d, a, d, c); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(op.voltea ? I.reverse() : I); g.computeVertexNormals(); if (op.cierra) cose(g); return h.malla(g, m, { dosCaras: true, ...op });
    },
    /* organico: superficie suave de una función de distancia f(x,y,z) (negativo = adentro; ver EXPO.forma) dentro de la caja [min, max]. fibra = dirección de las estrías */
    organico(f, [a, b], paso, m, op = {}) {
      const n = [0, 1, 2].map(i => Math.max(3, Math.ceil((b[i] - a[i]) / paso) + 1)), [nx, ny, nz] = n, sx = (b[0] - a[0]) / (nx - 1), sy = (b[1] - a[1]) / (ny - 1), sz = (b[2] - a[2]) / (nz - 1), XY = nx * ny, v = new Float32Array(XY * nz), B = 7, RB = Math.hypot(sx, sy, sz) * (B + 1) / 2 * 1.4;
      for (let k0 = 0; k0 < nz; k0 += B) for (let j0 = 0; j0 < ny; j0 += B) for (let i0 = 0; i0 < nx; i0 += B) {
        const i1 = Math.min(i0 + B, nx), j1 = Math.min(j0 + B, ny), k1 = Math.min(k0 + B, nz), q = f(a[0] + sx * (i0 + i1 - 1) / 2, a[1] + sy * (j0 + j1 - 1) / 2, a[2] + sz * (k0 + k1 - 1) / 2), lejos = Math.abs(q) > RB;
        for (let k = k0; k < k1; k++) for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) v[i + nx * j + XY * k] = lejos ? q : f(a[0] + sx * i, a[1] + sy * j, a[2] + sz * k);
      }
      const id = new Int32Array(XY * nz).fill(-1), P = [], Nn = [], I = [], C = [0, 1, nx, nx + 1, XY, XY + 1, XY + nx, XY + nx + 1], ED = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], e = Math.min(sx, sy, sz) * .5;
      for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
        const q = i + nx * j + XY * k; let d = 0; for (let c = 0; c < 8; c++) if (v[q + C[c]] < 0) d++; if (!d || d === 8) continue; let t = 0, x = 0, y = 0, z = 0;
        for (const [g, h2] of ED) { const p = v[q + C[g]], r = v[q + C[h2]]; if ((p < 0) === (r < 0)) continue; const w = p / (p - r); t++; x += (g & 1) + ((h2 & 1) - (g & 1)) * w; y += (g >> 1 & 1) + ((h2 >> 1 & 1) - (g >> 1 & 1)) * w; z += (g >> 2) + ((h2 >> 2) - (g >> 2)) * w; }
        id[q] = P.length / 3; x = a[0] + sx * (i + x / t); y = a[1] + sy * (j + y / t); z = a[2] + sz * (k + z / t); P.push(x, y, z);
        const q1 = f(x + e, y - e, z - e), q2 = f(x - e, y - e, z + e), q3 = f(x - e, y + e, z - e), q4 = f(x + e, y + e, z + e), gx = q1 - q2 - q3 + q4, gy = q3 + q4 - q1 - q2, gz = q2 + q4 - q1 - q3; const l = Math.hypot(gx, gy, gz) || 1; Nn.push(gx / l, gy / l, gz / l);
      }
      const cara = (A, B1, C1, D1, al) => { if (A < 0 || B1 < 0 || C1 < 0 || D1 < 0) return; al ? I.push(A, B1, C1, A, C1, D1) : I.push(A, C1, B1, A, D1, C1); };
      for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const q = i + nx * j + XY * k; if (id[q] < 0) continue; const s0 = v[q] < 0; if (j && k && s0 !== v[q + 1] < 0) cara(id[q], id[q - nx], id[q - nx - XY], id[q - XY], s0); if (i && k && s0 !== v[q + nx] < 0) cara(id[q], id[q - XY], id[q - XY - 1], id[q - 1], s0); if (i && j && s0 !== v[q + XY] < 0) cara(id[q], id[q - 1], id[q - 1 - nx], id[q - nx], s0); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(Nn, 3)); g.setIndex(I); if (!I.length) falla('organico', 'la forma quedó vacía o fuera de su caja');
      const o = h.malla(g, m, op), uv = g.attributes.uv; if (op.fibra && uv) { const d = V(...op.fibra).normalize(), p1 = V(Math.abs(d.y) > .8 ? 1 : 0, Math.abs(d.y) > .8 ? 0 : 1, 0).cross(d).normalize(), p2 = d.clone().cross(p1), es = (o.material.userData.e || .05) * TAM; for (let i = 0; i < uv.count; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], n1 = Nn[i * 3] * p1.x + Nn[i * 3 + 1] * p1.y + Nn[i * 3 + 2] * p1.z, n2 = Nn[i * 3] * p2.x + Nn[i * 3 + 1] * p2.y + Nn[i * 3 + 2] * p2.z, q = Math.abs(n1) > Math.abs(n2) ? p2 : p1; uv.setXY(i, (x * q.x + y * q.y + z * q.z) / es, (x * d.x + y * d.y + z * d.z) / es / 5); } }
      return o;
    },
    /* panel: contorno plano [[a,b],...] con hoyos, partido en pedacitos y doblado con f(a,b) -> [x,y,z] */
    panel(p, f, m, op = {}) {
      const V2 = q => q.map(k => new T.Vector2(...k)), s = new T.Shape(V2(p)); for (const k of op.hoyos || []) s.holes.push(new T.Path(V2(k)));
      const g0 = new T.ShapeGeometry(s), q = g0.attributes.position, P = []; for (let i = 0; i < q.count; i++) P.push([q.getX(i), q.getY(i)]);
      let Q = []; const ix = g0.index.array; for (let i = 0; i < ix.length; i += 3) Q.push([ix[i], ix[i + 1], ix[i + 2]]);
      const paso = op.paso ?? TAM * .02;
      for (let k = 0; k < 9; k++) {
        const med = new Map(), R = []; let parte = false;
        const mid = (a, b) => { const l = Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]); if (l <= (typeof paso === 'function' ? paso((P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2) : paso)) return -1; const c = a < b ? a + '_' + b : b + '_' + a; if (!med.has(c)) { med.set(c, P.length); P.push([(P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2]); } return med.get(c); };
        for (const [a, b, c] of Q) {
          const x = mid(a, b), y = mid(b, c), z = mid(c, a), n = (x >= 0) + (y >= 0) + (z >= 0); if (n) parte = true;
          if (n === 3) R.push([a, x, z], [x, b, y], [z, y, c], [x, y, z]); else if (n === 0) R.push([a, b, c]);
          else if (n === 1) { if (x >= 0) R.push([a, x, c], [x, b, c]); else if (y >= 0) R.push([a, b, y], [a, y, c]); else R.push([a, b, z], [z, b, c]); }
          else if (x < 0) R.push([a, b, y], [a, y, z], [z, y, c]); else if (y < 0) R.push([x, b, c], [a, x, z], [z, x, c]); else R.push([x, b, y], [a, x, y], [a, y, c]);
        }
        Q = R; if (!parte) break;
      }
      const e = TAM * 1e-3, pos = [], nor = [], sg = op.voltea ? -1 : 1; let flip = 0;
      for (const [a, b] of P) { const c = f(a, b), x = f(a + e, b), y = f(a, b + e); pos.push(...c); const n = V(x[0] - c[0], x[1] - c[1], x[2] - c[2]).cross(V(y[0] - c[0], y[1] - c[1], y[2] - c[2])).normalize().multiplyScalar(sg); nor.push(n.x, n.y, n.z); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length * 2), 2)); g.setIndex(op.voltea ? Q.flatMap(([a, b, c]) => [a, c, b]) : Q.flat());
      return h.malla(g, m, { dosCaras: true, ...op });
    },
    texto(t, a, op = {}) {
      const c = D.createElement('canvas'), x = c.getContext('2d'), f = (op.peso ?? 700) + ' 96px Archivo,system-ui,sans-serif'; x.font = f; const w = Math.ceil(x.measureText(t).width) + 40; c.width = w; c.height = 130; if (op.fondo) { x.fillStyle = op.fondo; x.fillRect(0, 0, w, 130); } x.font = f; x.fillStyle = op.color ?? '#fff'; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText(t, w / 2, 69);
      const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4; const o = new T.Mesh(new T.PlaneGeometry(a * w / 130, a), new T.MeshBasicMaterial({ map: tx, transparent: true, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); return o;
    },
    /* rayas: textura de capas, para pegarla con uv propio */
    rayas(a = '#999', b = '#555', op = {}) { const c = D.createElement('canvas'); c.width = 8; c.height = 64; const g = c.getContext('2d'), k = op.parte ?? .55; g.fillStyle = a; g.fillRect(0, 0, 8, 64); g.fillStyle = b; g.fillRect(0, 0, 8, 64 * (1 - k)); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; },
    /* repite: la misma malla muchas veces (un solo dibujo). lista: [x,y,z] o {p,r,e,c} */
    repite(o, lista, op = {}) {
      let g = o.geometry, M = o.material; if (!g) { const u = h.une(o); if (u.children.length !== 1) { const r = h.g(u.children.map(c => h.repite(c, lista, op))); for (const k of ['mueve', 'muestra']) r.userData[k] = (...a) => r.children.forEach(c => c.userData[k](...a)); return r; } g = u.children[0].geometry; M = u.children[0].material; } else { o.updateMatrix(); if (!o.matrix.equals(new T.Matrix4())) g = g.clone().applyMatrix4(o.matrix); }
      const I = new T.InstancedMesh(g, M, lista.length), d = new T.Object3D(); let col = false;
      lista.forEach((q, i) => { const k = Array.isArray(q) ? { p: q } : q; d.position.set(...(k.p || [0, 0, 0])); d.rotation.set(...(k.r || [0, 0, 0])); const e = k.e ?? 1; typeof e === 'number' ? d.scale.setScalar(e) : d.scale.set(...e); d.updateMatrix(); I.setMatrixAt(i, d.matrix); if (k.c != null) { col = true; I.setColorAt(i, new T.Color(k.c)); } else if (op.varia) { col = true; const v = 1 - op.varia * azar(); I.setColorAt(i, new T.Color(v, v, v)); } });
      I.castShadow = !M.transparent; I.receiveShadow = true; I.frustumCulled = false; I.userData.lista = lista.map(q => Array.isArray(q) ? { p: q } : q); I.userData.muestra = n => { I.count = lim(Math.round(n), 0, lista.length); };
      I.userData.mueve = (i, p, r, e = 1) => { d.position.set(...p); d.rotation.set(...(r || [0, 0, 0])); typeof e === 'number' ? d.scale.setScalar(e) : d.scale.set(...e); d.updateMatrix(); I.setMatrixAt(i, d.matrix); I.instanceMatrix.needsUpdate = true; };
      return I;
    },
    ruido, dado,
    /* piedra de radio 1·r: angulosa (triturada, caras planas) o de río (redonda). s = semilla */
    piedra(r, m = 'piedra', op = {}) {
      const R1 = dado(op.s ?? 1), g0 = T.BufferGeometryUtils.mergeVertices((() => { const g = new T.IcosahedronGeometry(1, op.detalle ?? 3); g.deleteAttribute('uv'); g.deleteAttribute('normal'); return g; })(), 1e-5), P = g0.attributes.position, n = new Float32Array(P.count * 3), k = op.redonda ? 0 : 1, pl = [];
      const ap = op.forma || [1, .62 + .3 * R1(), .7 + .25 * R1()]; for (let i = 0; i < (op.caras ?? 13); i++) { const z = 1 - 2 * (i + .5) / (op.caras ?? 13), t = i * 2.39996 + R1() * 1.1, q = Math.sqrt(1 - z * z); pl.push([V(q * Math.cos(t), z, q * Math.sin(t)).add(V(R1() - .5, R1() - .5, R1() - .5).multiplyScalar(.5)).normalize(), .66 + .3 * R1()]); }
      const v = V(), f = R1() * 50; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).normalize(); let d = 9, q = v; if (k) for (const [a, b] of pl) { const c = a.dot(v); if (c > .05 && b / c < d) { d = b / c; q = a; } } else d = 1; const w = k ? .05 : .3; d = Math.min(d, 1.12) * (1 - w / 2 + w * ruido(v.x * (k ? 3 : 1.1) + f, v.y * (k ? 3 : 1.1), v.z * (k ? 3 : 1.1), k ? 3 : 2)); P.setXYZ(i, v.x * d * ap[0] * r, v.y * d * ap[1] * r, v.z * d * ap[2] * r); n.set([q.x / ap[0], q.y / ap[1], q.z / ap[2]], i * 3); }
      if (k) { for (let i = 0; i < P.count; i++) { v.set(n[i * 3], n[i * 3 + 1], n[i * 3 + 2]).normalize(); n.set([v.x, v.y, v.z], i * 3); } g0.setAttribute('normal', new T.BufferAttribute(n, 3)); } else g0.computeVertexNormals(); return h.malla(g0, m, op);
    },
    /* piedras: muchas, de unas pocas formas. lista: [{ p: [x,y,z], r: radio, c: color }] */
    piedras(lista, m = 'piedra', op = {}) {
      const R1 = dado(op.s ?? 5), nv = op.formas ?? 5, B = Array.from({ length: nv }, () => []); lista.forEach((q, i) => B[i % nv].push({ p: q.p, r: q.g || [R1() * 6.28, R1() * 6.28, R1() * 6.28], e: q.r, c: q.c ?? (op.varia ? new T.Color().setScalar(1 - op.varia * R1()) : undefined) }));
      return h.g(B.map((l, i) => l.length && h.repite(h.piedra(1, m, { ...op, s: (op.s ?? 5) * 31 + i }), l)));
    },
    /* poliedro: lo que queda adentro de todos los planos [[nx,ny,nz], distancia]; granos, cristales, piedras cortadas */
    poliedro(pl, m, op = {}) {
      const P = [], N2 = [], Q = pl.map(([n, d]) => [v3(n).normalize(), d]); Q.forEach(([n, d], i) => { const u = (Math.abs(n.y) < .9 ? V(0, 1, 0) : V(1, 0, 0)).cross(n).normalize(), w = n.clone().cross(u), g = op.grande ?? 1e3, c = n.clone().multiplyScalar(d); let F2 = [[-g, -g], [g, -g], [g, g], [-g, g]].map(([a, b]) => c.clone().addScaledVector(u, a).addScaledVector(w, b));
        Q.forEach(([k, e], j) => { if (j === i || !F2.length) return; const R2 = []; for (let a = 0; a < F2.length; a++) { const A = F2[a], B = F2[(a + 1) % F2.length], x = k.dot(A) - e, y = k.dot(B) - e; if (x <= 0) R2.push(A); if ((x < 0 && y > 0) || (x > 0 && y < 0)) R2.push(A.clone().lerp(B, x / (x - y))); } F2 = R2; });
        for (let a = 1; a < F2.length - 1; a++) for (const q of [F2[0], F2[a], F2[a + 1]]) { P.push(q.x, q.y, q.z); N2.push(n.x, n.y, n.z); } });
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N2, 3)); return h.malla(g, m, op);
    },
    /* granos: un bloque [a,b,c] partido en n granos que topan entre sí (metal, hueso, roca). Regresa la lista de mallas; mat(i) dice el material de cada uno */
    granos([a, b, c], n, mat, op = {}) {
      const R1 = dado(op.s ?? 11), S2 = [a / 2, b / 2, c / 2], P = Array.from({ length: n }, () => S2.map(q => (R1() - .5) * 2 * q)), L2 = [], es = op.estira || [1, 1, 1];
      P.forEach((p, i) => { const m = mat(i); if (!m) return; const A = V(...p), pl = P.map((q, j) => { if (j === i) return null; const B = V(...q), d = B.clone().sub(A); d.x /= es[0] ** 2; d.y /= es[1] ** 2; d.z /= es[2] ** 2; const M = A.clone().add(B).multiplyScalar(.5), k = d.clone().normalize(); return [k, k.dot(M) - (op.junta ?? 0)]; }).filter(Boolean); for (const e of [0, 1, 2]) for (const s of [1, -1]) { const k = [0, 0, 0]; k[e] = s; pl.push([k, S2[e]]); } const o = h.poliedro(pl, m, { ...op, grande: Math.max(a, b, c) * 4 }); if (o.geometry.attributes.position.count) { o.userData.centro = p; L2.push(o); } }); return L2;
    },
    /* trozo: bloque con caras rotas. rotas: '+x -x +y -y +z -z'; prof = qué tan honda es la rotura; matRoto = cómo se ve por dentro */
    trozo([a, b, c], m, op = {}) {
      const ro = (op.rotas ?? '+x').split(' ').filter(Boolean), pr = op.prof ?? Math.min(a, b, c) * .18, fr = op.frec ?? 5 / Math.max(a, b, c), n = op.n ?? 34, s = op.s ?? 3, S2 = [a / 2, b / 2, c / 2], grupos = [[], []], mx = Math.max(a, b, c);
      const mueve = p => { const q = [...p]; for (const f of ro) { const e = 'xyz'.indexOf(f[1]), d = f[0] === '+' ? 1 : -1, k = lim(1 - (S2[e] - p[e] * d) / (pr * 2.6), 0, 1), w = ruido(p[0] * fr + s, p[1] * fr + e * 7, p[2] * fr, 5), g = ruido(p[0] * fr * .45 + s * 3, p[1] * fr * .45, p[2] * fr * .45 + e * 5, 2); q[e] -= d * k * pr * ((op.suave ? .4 : .95) * w + g * .9 - .25 + (op.sesga || 0) * (p[(e + 1) % 3] / S2[(e + 1) % 3])); } return q; };
      for (const [e, u, v] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const d of [1, -1]) {
        const roto = ro.includes((d > 0 ? '+' : '-') + 'xyz'[e]), nu = roto || ro.some(f => f[1] !== 'xyz'[e]) ? Math.max(2, Math.round(n * S2[u] * 2 / mx)) : 1, nv = roto || ro.some(f => f[1] !== 'xyz'[e]) ? Math.max(2, Math.round(n * S2[v] * 2 / mx)) : 1, P = [], I = [];
        for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = [0, 0, 0]; p[e] = S2[e] * d; p[u] = (i / nu * 2 - 1) * S2[u]; p[v] = (j / nv * 2 - 1) * S2[v]; P.push(...mueve(p)); }
        for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const A = j * (nu + 1) + i, B = A + 1, C = A + nu + 1, E1 = C + 1; d > 0 ? I.push(A, B, E1, A, E1, C) : I.push(A, E1, B, A, C, E1); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); grupos[roto ? 1 : 0].push(g);
      }
      const o = h.g(grupos.map((l, i) => l.length && h.malla(T.BufferGeometryUtils.mergeGeometries(l), i ? op.matRoto ?? m : m, op))); o.userData.mueve = mueve;
      /* puntos sobre una cara rota, para pegarle piedras */
      o.userData.cara = (f, n2, sem = 1, borde = .9) => { const R1 = dado(sem), e = 'xyz'.indexOf(f[1]), d = f[0] === '+' ? 1 : -1, L2 = []; for (let i = 0; i < n2; i++) { const p = [0, 0, 0]; p[e] = S2[e] * d; for (const k of [0, 1, 2]) if (k !== e) p[k] = (R1() * 2 - 1) * S2[k] * borde; L2.push(mueve(p)); } return L2; }; return o;
    },
    /* monton: cono de material suelto con su falda irregular */
    monton(r, a, m, op = {}) {
      const s = op.s ?? 1, f = (u, v) => { const t = u * 6.28319, q = v, k = 1 + .16 * (ruido(Math.cos(t) * 1.6 + s, Math.sin(t) * 1.6, s, 2) - .5) * 2, z = r * q * k, y = a * (1 - q ** 1.12) * (1 - .0) + a * .05 * (ruido(Math.cos(t) * q * 5 + s, Math.sin(t) * q * 5, 3, 3) - .5); return [z * Math.cos(t), Math.max(0, y), -z * Math.sin(t)]; }; return h.superficie(f, op.nu ?? 48, op.nv ?? 14, m, { cierra: true, dosCaras: false, voltea: true, ...op });
    },
    /* une: junta un grupo en una malla por material (menos trabajo para el celular) */
    une(gr) {
      gr.updateMatrixWorld(true); const inv = gr.matrixWorld.clone().invert(), B = new Map(), suelto = [], m = new T.Matrix4();
      gr.traverse(o => { if (o === gr || o.isGroup) return; if (!o.isMesh || o.isInstancedMesh || o.userData.suelto) { if (o.parent && !o.parent.isMesh) suelto.push(o); return; } m.multiplyMatrices(inv, o.matrixWorld); let g = o.geometry.clone(); if (g.index) g = g.toNonIndexed(); g.applyMatrix4(m); for (const k in g.attributes) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); if (!g.attributes.uv) g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); if (!g.attributes.normal) g.computeVertexNormals(); g.morphAttributes = {};
        if (m.determinant() < 0) for (const k in g.attributes) { const a = g.attributes[k], s = a.itemSize, q = a.array; for (let i = 0; i < a.count; i += 3) for (let j = 0; j < s; j++) { const t = q[(i + 1) * s + j]; q[(i + 1) * s + j] = q[(i + 2) * s + j]; q[(i + 2) * s + j] = t; } }
        if (o.geometry.userData.abierta) g.userData.abierta = true; const L = B.get(o.material) || []; L.push(g); B.set(o.material, L); });
      const r = new T.Group(); for (const o of suelto) { m.multiplyMatrices(inv, o.matrixWorld); r.add(o); m.decompose(o.position, o.quaternion, o.scale); }
      for (const [M, L] of B) { const o = new T.Mesh(T.BufferGeometryUtils.mergeGeometries(L), M); if (L.some(g => g.userData.abierta)) o.geometry.userData.abierta = true; o.castShadow = !M.transparent && !M.isMeshBasicMaterial; o.receiveShadow = !M.isMeshBasicMaterial; r.add(o); } return r;
    },
    espejo(o, eje = 'z') { const c = o.clone(), g = new T.Group(); g.add(c); g.scale[eje] = -1; return g; },
    /* flujo: puntos que corren por un camino (agua, corriente, fuerza, aire). f.userData.corre(avance, fuerza 0..1) */
    flujo(p, op = {}) {
      const c = new T.CatmullRomCurve3(p.map(v3), !!op.cerrado, 'catmullrom', op.tension ?? .2), n = op.n ?? 14, t = op.tam ?? TAM * .018, g = op.forma === 'eslabon' ? new T.BoxGeometry(t * 1.15, t * .62, t * .95) : op.forma === 'bola' ? new T.SphereGeometry(t * .6, 10, 8) : new T.ConeGeometry(t * .62, t * 1.7, 10).rotateX(Math.PI / 2);
      const M = new T.MeshBasicMaterial({ color: op.color ?? '#ffb347', toneMapped: false, transparent: true, depthTest: !op.encima }), I = new T.InstancedMesh(g, M, n), d = new T.Object3D(), L = c.getLength(), a = V(), b = V(); I.frustumCulled = false; I.userData.flujo = true; if (op.encima) I.renderOrder = 5;
      I.userData.corre = (s, q = 1) => { I.count = q > .02 ? n : 0; if (!I.count) return; const z = op.forma === 'eslabon' || !(RAD > 0 && K.d > 0) ? 1 : lim(K.d / (RAD * 2.4), .25, 1); for (let i = 0; i < n; i++) { const k = ((i / n + s * (op.vel ?? 1) / L) % 1 + 1) % 1, e = (op.cerrado ? 1 : Math.min(1, k * 8, (1 - k) * 8)) * q; c.getPointAt(k, a); c.getTangentAt(k, b); d.position.copy(a); d.lookAt(a.clone().add(b)); d.scale.setScalar(Math.max(e * z, 1e-4)); d.updateMatrix(); I.setMatrixAt(i, d.matrix); } I.instanceMatrix.needsUpdate = true; };
      I.userData.corre(0, op.q ?? 1); return I;
    },
    flecha(a, b, color = '#ffb347', op = {}) { const A = v3(a), B = v3(b), l = A.distanceTo(B), r = op.r ?? l * .03, g = h.g(h.pon(h.malla(new T.CylinderGeometry(r, r, l * .78, 12), 'luz' + color), [0, l * .39, 0]), h.pon(h.malla(new T.ConeGeometry(r * 2.8, l * .24, 16), 'luz' + color), [0, l * .88, 0])); g.position.copy(A); g.quaternion.setFromUnitVectors(V(0, 1, 0), B.sub(A).normalize()); return g; },
    /* partículas: humo, vapor, chispas, polvo. o.userData.corre(dt, fuerza) */
    particulas(op = {}) {
      const n = op.n ?? 60, g = new T.BufferGeometry(), P = new Float32Array(n * 3), K = new Float32Array(n), est = []; for (let i = 0; i < n; i++) est.push({ v: 9, d: 1, p: V(), w: V() });
      g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('k', new T.BufferAttribute(K, 1));
      const M = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: op.brilla ? T.AdditiveBlending : T.NormalBlending, uniforms: { c: { value: new T.Color(op.color ?? '#dfe3e6') }, t: { value: (op.tam ?? TAM * .04) }, o: { value: op.opacidad ?? .5 }, al: uAlto, cr: { value: op.crece ?? 1.8 } }, vertexShader: 'attribute float k;uniform float t,al,cr;varying float q;void main(){q=k;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=k<=0.?0.:t*mix(1.,cr,1.-k)*al*projectionMatrix[1][1]*.5/-m.z;}', fragmentShader: 'uniform vec3 c;uniform float o;varying float q;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.||q<=0.)discard;gl_FragColor=vec4(c,o*(1.-d*d)*min(1.,q*2.)*min(1.,(1.-q)*8.));\n#include <colorspace_fragment>\n}' });
      const o = new T.Points(g, M); o.frustumCulled = false; let falta = 0; const f = V(...(op.fuerza || [0, 0, 0]));
      o.userData.reinicia = () => { falta = 0; est.forEach(e => { e.v = 9; e.d = 1; }); K.fill(0); };
      o.userData.corre = (dt, q = 1) => { falta += dt * n / (op.vida ?? 1.2) * q; for (let i = 0; i < n; i++) { const e = est[i]; e.v += dt; if (e.v >= e.d && falta >= 1) { falta -= 1; const r = op.nace ? op.nace(azar, i) : {}; e.v = 0; e.d = (op.vida ?? 1.2) * (.7 + .6 * azar()); e.p.set(...(r.p || [0, 0, 0])); e.w.set(...(r.v || [0, .2, 0])); } if (e.v < e.d) { e.w.addScaledVector(f, dt); e.p.addScaledVector(e.w, dt); P[i * 3] = e.p.x; P[i * 3 + 1] = e.p.y; P[i * 3 + 2] = e.p.z; K[i] = 1 - e.v / e.d; } else K[i] = 0; } if (falta > 2) falta = 2; g.attributes.position.needsUpdate = g.attributes.k.needsUpdate = true; o.visible = q > .01 || est.some(e => e.v < e.d); };
      return o;
    },
    /* grieta: línea quebrada que se abre con o.userData.abre(0..1) */
    grieta(p, op = {}) {
      const a = op.ancho ?? TAM * .004, nz = v3(op.normal || [0, 0, 1]), q = p.map(v3), P = [], I = []; q.forEach((k, i) => { const d = (q[Math.min(i + 1, q.length - 1)].clone().sub(q[Math.max(i - 1, 0)])).normalize().cross(nz).multiplyScalar(a * (.5 + azar()) * (i === q.length - 1 ? .1 : 1)); P.push(k.x + d.x, k.y + d.y, k.z + d.z, k.x - d.x, k.y - d.y, k.z - d.z); if (i) { const b = i * 2; I.push(b - 2, b - 1, b, b, b - 1, b + 1); } });
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); const o = new T.Mesh(g, new T.MeshBasicMaterial({ color: op.color ?? '#141211', side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); o.userData.abre = k => { o.visible = k > .01; g.setDrawRange(0, Math.ceil(lim(k, 0, 1) * (q.length - 1)) * 6); }; o.userData.abre(op.q ?? 0); return o;
    }
  };
  return h;
}
function cose(g) { const n = g.attributes.normal, p = g.attributes.position, M = new Map(); for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(x => Math.round(x / TAM * 1e5)).join(); const a = M.get(k) || []; a.push(i); M.set(k, a); } for (const a of M.values()) if (a.length > 1) { const s = V(); a.forEach(i => s.add(V(n.getX(i), n.getY(i), n.getZ(i)))); s.normalize(); a.forEach(i => n.setXYZ(i, s.x, s.y, s.z)); } }
const uAlto = { value: 800 };

/* ============ Estado ============ */
let R, escena, cam, sol, mesa, lienzo, L = [], P = {}, F = [], Fi = {}, G = [], EF = [], RAD = 1, CEN = V(), caja0, listo = false;
const E0 = () => ({ modo: 'explica', sel: null, quitadas: new Set(), solo: false, aisla: null, grupo: null, foco: false, tenue: false, fantasma: false, cerca: false, xray: false, corte: 0, ejeCorte: 0, sep: 0, nombres: false, cotas: false, marcha: false, vel: 1, paso: -1, cap: 0, fun: null, fpaso: 0, luz: new Set(), girando: true, ver: null });
const E = E0();
let sepA = 0, sucio = 9, sombra = true, tPaso = 0, autoPaso = false, autoFun = false, tFun = 0, irPaso = false;
const S = {
  t: 0, dt: 0, m: 0, v: {}, c: {}, azar, lim, mez, suave, marcha: false, paso: -1, sep: 0,
  hay: id => P[id] ? presente(P[id]) : Fi[id] ? S.ok(id) : (falla('S.hay', 'no existe ' + id), true),
  k: id => P[id] ? kEf(P[id]) : Fi[id] ? Fi[id].q : (falla('S.k', 'no existe ' + id), 1),
  ok: id => Fi[id] ? funciona(Fi[id]) : (falla('S.ok', 'no existe función ' + id), true),
  q: id => Fi[id] ? Fi[id].q : (falla('S.q', 'no existe función ' + id), 1),
  arma: id => P[id] ? P[id].ar : 1, pieza: id => P[id] && P[id].raiz,
  aprox: (x, o, v = 4) => aprox(x, o, v, S.dt), real: 0,
  get E() { return E; },
  alfa: (m, a) => { m.userData.alfa = a; }
};
/* version: { control: 'valor' } hace que la pieza o función solo exista con esa opción; temporal: solo existe durante la obra (o al elegirla) */
const va = p => p.temporal ? E.modo === 'arma' || E.sel === p.id : !p.version || Object.entries(p.version).every(([k, v]) => [].concat(v).includes(S.c[k]));
const presente = p => !E.quitadas.has(p.id) && p.enPaso && va(p) && (!p.pa || presente(p.pa));
const kEf = p => p.k * p.ap * (p.pa ? kEf(p.pa) : 1);
let memo = null;
function funciona(f) {
  if ((E.modo === 'arma' && !E.marcha) || !va(f)) return true;
  if (!memo) memo = new Map(); if (memo.has(f.id)) return memo.get(f.id); memo.set(f.id, true);
  let r = (f.necesita || []).every(n => cumple(n)); if (r && f.si) try { r = !!f.si(S); } catch (e) { falla('función ' + f.id, e); }
  memo.set(f.id, r); return r;
}
const cumple = n => String(n).split('|').some(x => Fi[x] ? funciona(Fi[x]) : P[x] ? presente(P[x]) : (falla('necesita', 'no existe ' + x), true));
function porque(f, v = new Set()) { if (v.has(f.id)) return []; v.add(f.id); for (const n of f.necesita || []) if (!cumple(n)) { const x = String(n).split('|')[0]; return Fi[x] ? [...porque(Fi[x], v), Fi[x].nombre] : ['Sin ' + minus(P[x].nombre)]; } return []; }
const minus = t => /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t;

/* ============ Armar la escena ============ */
W.EXPO = t => { if (tema) return; tema = t; W.addEventListener('error', e => falla('página', e.message)); try { arranca(); } catch (e) { falla('arranque', e); console.error(e); const c = $('#carga'); if (c) c.textContent = /WebGL/i.test(e.message) ? 'Tu navegador no pudo abrir el 3D. Prueba en Safari o Chrome actualizado.' : 'No se pudo abrir: ' + e.message; } };

/* z(id, nombre, 'qué|para qué|cómo|si la quitas|si falla', dibujo, { d: 'dato:valor;...', i: 'incluye, ...', s: [separa], ... }): escribe una pieza en un renglón */
W.EXPO.z = (id, nombre, t, crea, op = {}) => { const [que, para, como, sin, falla] = t.split('|').map(x => x.trim()), { d, i, s, ...o } = op; if (o.interior && (W.EXPO.fuera || '').split(' ').includes(o.interior)) delete o.interior; return { id, nombre, que, ...(para && { para }), ...(como && { como }), ...(sin && { sin }), ...(falla && { falla }), ...(d && { datos: d.split(';').map(x => { const k = x.indexOf(':'); return [x.slice(0, k).trim(), x.slice(k + 1).trim()]; }) }), ...(i && { incluye: i.split(',').map(x => x.trim()) }), ...(s && { separa: s }), crea, ...o }; };
W.EXPO.adentro ||= {};

function arranca() {
  TAM = tema.tam || 1; METROS = tema.metros || 1; tema.fuentes ||= W.EXPO.fuentes; D.documentElement.style.setProperty('--acento', tema.acento || '#ff8a4c');
  lienzo = $('#lienzo');
  R = new T.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: PRUEBA });
  if (W.RITMO) W.RITMO.tarjeta(R);
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = tema.luz ?? 1.12; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.shadowMap.autoUpdate = false; R.localClippingEnabled = true;
  lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); aviso('El 3D se pausó. Vuelve a abrir la página.'); });
  cam = new T.PerspectiveCamera(32, 1, .01, 100); escena = new T.Scene();
  const pm = new T.PMREMGenerator(R); ENTORNO = pm.fromScene(new T.RoomEnvironment(), .035).texture; escena.environment = ENTORNO; escena.environmentIntensity = tema.ambiente ?? .62; pm.dispose(); luzReal();
  arma(); haceUI();
  mide(); const c = CL.on && CL.cam ? CL.cam() : encuadre([caja0], tema.vista?.[0] ?? 35, tema.vista?.[1] ?? 18); Object.assign(K, c); K.d0 = c.d;
  if (!PRUEBA && !QUIETO) { sepA = .55; K.az -= .7; K.d *= 1.25; vuela({ ...c }, 1.9); } else { E.girando = false; }
  actua(); $('#carga').remove(); D.body.classList.add('abierta'); listo = true; previo = performance.now(); { const todas = () => Object.keys(W.EXPO.fotos?.m || {}).forEach(foto); PRUEBA ? todas() : setTimeout(todas, 2500); }   // las de adentro de las piezas se adelantan
  if (!PRUEBA) requestAnimationFrame(cuadro); else { tic(.05); dibuja(); }
}
/* arma en `escena` el modelo del tema actual: piezas, efectos, mesa, luces y medidas */
function arma() {

  G = (tema.grupos || []).map(g => Array.isArray(g) ? { id: g[0], nombre: g[1], separa: g[2], rotulos: g[3] } : g);
  F = tema.funciones || []; F.forEach(f => { f.q = 1; Fi[f.id] = f; });
  L = tema.piezas; if (PILA.length) L = tema.piezas = [...L.filter(p => !p.temporal), ...L.filter(p => p.temporal)]; L.forEach((p, i) => { p.n = i + 1; p.k = 1; p.ap = 1; p.ar = 1; p.enPaso = true; p.op = 1; p.br = 0; p.mats = new Set(); p.mallas = []; if (P[p.id]) falla('piezas', 'id repetido ' + p.id); P[p.id] = p; }); for (const f of tema.funciones || []) if (P[f.id]) falla('función ' + f.id, 'se llama igual que una pieza: cambia su id');
  /* cae: 'id' se desmorona si quitas esa pieza; suelto: 'id' se cae entera a la mesa */
  L.forEach(p => { if (!p.cae && !p.suelto) return; const m0 = p.mueve, de = [].concat(p.cae || p.suelto); let b = null; p.mueve = (o, S, dt) => { m0?.(o, S, dt); if (!p.bb || p.bb.isEmpty()) return; const k = S.lim(Math.max(...de.map(x => 1 - S.k(x))), 0, 1); b ||= { p: o.position.clone(), c: p.bb.getCenter(V()), y: p.bb.min.y }; if (p.suelto) { o.position.y = b.p.y - k * k * Math.max(0, b.y - (tema.piso ?? caja0.min.y)); return; } const a = 1 + .26 * k, e = 1 - .62 * k; o.scale.set(a, e, a); o.position.set(b.c.x + a * (b.p.x - b.c.x), b.y + e * (b.p.y - b.y), b.c.z + a * (b.p.z - b.c.z)); }; });
  L.forEach(p => { if (p.padre) { p.pa = P[p.padre]; if (!p.pa) falla('pieza ' + p.id, 'no existe el padre ' + p.padre); else (p.pa.hijas ||= []).push(p); } });
  if (!PILA.length) for (const [k, ids] of Object.entries(tema.mapa || W.EXPO.mapa || {})) for (const x of ids.split(/\s+/).filter(Boolean)) P[x] ? P[x].interior ??= k : falla('mapa de interiores', 'no existe la pieza ' + x);
  if (!PILA.length) for (const [x, k] of Object.entries(tema.hechos || W.EXPO.hechos || {})) P[x] ? P[x].hecho ??= k : falla('hechos', 'no existe la pieza ' + x);
  for (const c of tema.controles || []) S.c[c.id] = c.inicio ?? (c.tipo === 'si' ? false : c.opciones ? c.opciones[0] : c.min ?? 0); L.forEach(p => { if (!va(p)) p.k = 0; });
  if (tema.inicio) try { tema.inicio(S); } catch (e) { falla('inicio', e); }

  const raiz = new T.Group(); todo = new T.Group(); raiz.add(todo); escena.add(raiz);
  for (const p of L) {
    p.g = new T.Group(); p.o = new T.Group(); p.g.add(p.o); p.h = ayudas(p);
    if (p.crea) { let r = null; try { r = p.crea(p.h); } catch (e) { falla('pieza ' + p.id, e); if (PRUEBA) console.error(e.stack); } if (Array.isArray(r)) r = p.h.g(r); if (r) { if (!p.mueve && !p.arma && !p.suelta) { const c = new T.Group(); c.add(r); r = p.h.une(c); } p.raiz = r; p.o.add(r); } }
    else if (!p.conjunto) falla('pieza ' + p.id, 'no tiene crea');
  }
  for (const p of L) (p.pa ? p.pa.g : p.fijo ? raiz : todo).add(p.g);
  if (tema.simular) try { tema.simular(S, 0); } catch (e) { falla('simular', e); }
  for (const p of L) if (p.mueve && p.raiz) try { p.mueve(p.raiz, S, 0); } catch (e) { falla('mueve ' + p.id, e); }
  raiz.updateMatrixWorld(true);
  L.forEach((p, i) => {
    p.o.traverse(o => { if (o.material) { for (const m of [].concat(o.material)) { if (m.userData.de && m.userData.de !== p.id) { const c = prepara(m.clone()); c.userData = { ...m.userData, u: c.userData.u }; o.material = c; alta(p, c); } else alta(p, m); } if (o.isMesh && !o.userData.flujo && !o.material.map?.isTextoSuelto) p.mallas.push(o); } });
    p.idm = new T.ShaderMaterial({ clipping: true, side: T.DoubleSide, uniforms: { c: { value: V(((i + 1) & 255) / 255, ((i + 1) >> 8) / 255, 1) } }, vertexShader: '#include <common>\n#include <clipping_planes_pars_vertex>\nvoid main(){\n#include <begin_vertex>\n#include <project_vertex>\n#include <clipping_planes_vertex>\n}', fragmentShader: 'uniform vec3 c;\n#include <clipping_planes_pars_fragment>\nvoid main(){\n#include <clipping_planes_fragment>\ngl_FragColor=vec4(c,1.);}' });
    p.bb = new T.Box3(); for (const m of p.mallas) { const b = cajaDe(m); if ([...b.min.toArray(), ...b.max.toArray()].some(Number.isNaN)) { falla('pieza ' + p.id, 'la forma trae números inválidos'); m.visible = false; } else p.bb.union(b); } p.cen = p.bb.isEmpty() ? V() : p.bb.getCenter(V());
  });
  for (const p of L) if (p.conjunto && p.hijas) { for (const q of descend(p)) if (q !== p && !q.bb.isEmpty()) p.bb.union(q.bb); p.cen = p.bb.getCenter(V()); }
  for (const p of L) p.gr = !p.bb.isEmpty() && p.bb.getSize(V()).length() > TAM * .16;
  caja0 = new T.Box3(); for (const p of L) if (!p.fondo && !p.bb.isEmpty() && !(p.temporal && PILA.length)) caja0.union(p.bb); if (caja0.isEmpty()) for (const p of L) caja0.union(p.bb); CEN = caja0.getCenter(V()); RAD = caja0.getSize(V()).length() / 2;
  /* lo que solo sale en los pasos (hornos, moldes, células) se sube lo necesario para quedar sobre la mesa; lo que sale junto sube junto */
  if (PILA.length) { const y = tema.piso ?? caja0.min.y, t = L.filter(p => p.temporal && !p.bb.isEmpty()), g = new Map(t.map(p => [p.id, p.id])), hay = new Set(); for (const s of tema.pasos || []) { (s.entra || []).forEach(x => g.has(x) && hay.add(x)); (s.sale || []).forEach(x => hay.delete(x)); const k = [...hay]; for (const x of k) { const de = g.get(x), a = g.get(k[0]); if (de !== a) for (const [q, v] of g) if (v === de) g.set(q, a); } } const min = {}; for (const p of t) min[g.get(p.id)] = Math.min(min[g.get(p.id)] ?? 1 / 0, p.bb.min.y); for (const p of t) { const d = y - min[g.get(p.id)]; if (d > RAD * .004) { p.o.position.y += d; p.bb.translate(V(0, d, 0)); p.cen.y += d; } } raiz.updateMatrixWorld(true); }
  for (const p of L) p.sep = p.separa ? V(...p.separa) : p.cen.clone().sub(CEN).multiplyScalar(.9);
  for (const g of G) g.sep = g.separa ? V(...g.separa) : null;
  EF = (tema.efectos || []).map(f => { f.g = new T.Group(); try { const r = f.crea(ayudas(f)); if (r) { f.raiz = Array.isArray(r) ? ayudas(f).g(r) : r; f.g.add(f.raiz); } } catch (e) { falla('efecto ' + f.id, e); } (f.fijo ? raiz : todo).add(f.g); return f; });

  haceSala(); haceCotas();
}
function alta(p, m) { if (p.mats.has(m)) return; m.userData.de = p.id; m.userData.b = { o: m.opacity, t: m.transparent, d: m.depthWrite, s: m.side, e: m.emissive ? m.emissive.clone() : null, i: m.emissiveIntensity }; p.mats.add(m); }
function cajaDe(m) { if (m.isInstancedMesh) { m.computeBoundingBox(); return m.boundingBox.clone().applyMatrix4(m.matrixWorld); } m.geometry.computeBoundingBox(); return m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld); }
const descend = p => [p, ...(p.hijas || []).flatMap(descend)];

function haceSala() {
  const r = RAD * 1.25, y = (tema.piso ?? caja0.min.y) - RAD * .004;
  sol = new T.DirectionalLight(0xfff2e2, 2.5); sol.position.copy(CEN).add(V(RAD * 1.1, RAD * 2.2, RAD * 1.5)); sol.target.position.copy(CEN); sol.castShadow = true; const s = sol.shadow; s.mapSize.setScalar(innerWidth < 760 ? 1536 : 2048); s.bias = -.0006; s.normalBias = RAD * 9 / s.mapSize.x; s.radius = 4; const q = s.camera; q.left = q.bottom = -RAD * 1.45; q.right = q.top = RAD * 1.45; q.near = RAD * .2; q.far = RAD * 6; escena.add(sol, sol.target);
  const c2 = new T.DirectionalLight(new T.Color(tema.acento || '#ff8a4c').lerp(new T.Color('#ffffff'), .45), 1.25); c2.position.copy(CEN).add(V(-RAD * 1.8, RAD * .9, -RAD * 1.7)); c2.target = sol.target; const c3 = new T.DirectionalLight(0xdde6f7, .5); c3.position.copy(CEN).add(V(-RAD * 1.4, RAD * .3, RAD * 1.8)); c3.target = sol.target; escena.add(c2, c3);
  /* mesa giratoria de museo: disco oscuro con marcas de grados */
  mesa = new T.Group(); mesa.position.set(CEN.x, y, CEN.z); mesa.userData.y = y; const al = RAD * .035;
  if (tema.mesa !== false) {
    const d = new T.Mesh(new T.CylinderGeometry(r, r * 1.012, al, 128), new T.MeshStandardMaterial({ color: 0x1a1b1e, roughness: .92, metalness: 0 })); d.position.y = -al / 2; d.receiveShadow = true; mesa.add(d);
    const a = new T.Mesh(new T.TorusGeometry(r * 1.004, al * .07, 8, 160).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: tema.acento || '#ff8a4c', toneMapped: false })); a.position.y = -al * .16; mesa.add(a);
    const n = 120, I = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: 0x8d8a84, transparent: true, opacity: .5 }), n), o = new T.Object3D(); for (let i = 0; i < n; i++) { const t = i / n * 6.28319, g = i % 10 === 0, l = RAD * (g ? .075 : .032); o.position.set(Math.cos(t) * (r * .975 - l / 2), al * .012, Math.sin(t) * (r * .975 - l / 2)); o.rotation.set(0, -t, 0); o.scale.set(l, al * .01, RAD * (g ? .007 : .004)); o.updateMatrix(); I.setMatrixAt(i, o.matrix); } mesa.add(I);
  }
  const c = D.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 20, 128, 128, 128); gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(.6, 'rgba(0,0,0,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const p = new T.Mesh(new T.PlaneGeometry(r * 3.4, r * 3.4).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false })); p.position.y = -al * 1.05; p.renderOrder = -2; mesa.add(p); escena.add(mesa);
}

/* ============ Por dentro: un modelo adentro de otro ============ */
/* Una pieza con `interior` guarda otro modelo completo: lo que trae adentro (y cada cosa se puede tocar, quitar y volver a entrar), cómo trabaja y cómo se hace.
   Al entrar se guarda el mundo de afuera tal como está y se arma el de adentro; al salir se tira el de adentro y se regresa al mismo punto.
   Los interiores salen de tema.interiores o de EXPO.adentro (la biblioteca). Cada uno es una función que regresa un tema nuevo cada vez. */
const PILA = [], FICHA = new Map(); let MP = '', cruza = false;
function interiorDe(p) {
  const v = p?.interior; if (!v) return null; if (FICHA.has(v)) return FICHA.get(v);
  const f = (PILA[0]?.tema || tema).interiores?.[v] || W.EXPO.adentro?.[v]; let r = null;
  if (!f) falla('pieza ' + p.id, 'no existe el interior "' + v + '"'); else try { const t = typeof f === 'function' ? f() : f; r = { id: v, f, titulo: t.titulo, que: t.que, hecho: t.hecho, n: t.piezas.filter(q => !q.temporal).length, pasos: t.pasos?.length || 0, nombrePasos: t.nombrePasos }; } catch (e) { falla('interior ' + v, e); }
  FICHA.set(v, r); return r;
}
/* lo propio de la pieza gana: si trae `mezcla` reemplaza todo; si no, completa lo del interior. `abre: { control: valor }` dice con qué opción se abre desde esa pieza */
const hechoDe = p => { const q = interiorDe(p)?.hecho; return !p.hecho ? q : p.hecho.mezcla || !q ? p.hecho : { ...q, ...p.hecho }; };
const sacaMundo = () => ({ m: { tema, TAM, METROS, escena, sol, mesa, todo, gCotas, cotasL, gCont, L, P, F, Fi, G, EF, RAD, CEN, caja0, sepA, bajo, vistas, MP, AMP }, E: { ...E, quitadas: new Set(E.quitadas), luz: new Set(E.luz) }, K: { ...K }, S: { t: S.t, m: S.m, v: S.v, c: S.c, paso: S.paso } });
function ponMundo(g) { ({ tema, TAM, METROS, escena, sol, mesa, todo, gCotas, cotasL, gCont, L, P, F, Fi, G, EF, RAD, CEN, caja0, sepA, bajo, vistas, MP, AMP } = g.m); Object.assign(E, g.E); Object.assign(K, g.K); Object.assign(S, g.S); limpiaPaso(); }
function limpiaPaso() { memo = null; anclas = new Map(); tAnc = 0; vuelo = null; vx = vy = 0; autoPaso = autoFun = false; tapando = false; VZ.puesto = null; VZ.id = null; VZ.sec = null; escena.environment = ENTORNO; R.toneMappingExposure = tema.luz ?? 1.12; ponSala(); sombra = true; toca(8); }
/* el color de la sala y del acento pueden cambiar adentro (la sangre, el cobre) */
function ponSala() { const r = D.documentElement.style, a = tema.acento || PILA[0]?.m.tema.acento || '#ff8a4c'; r.setProperty('--acento', a); tema.sala ? r.setProperty('--sala', tema.sala) : r.removeProperty('--sala'); AC.set(a); contM.uniforms.c.value.set(a); }
const velo = si => { if (!PRUEBA) D.body.classList.toggle('cruza', si); };
function nace(q, abre) {
  tema = typeof q.f === 'function' ? q.f() : q.f; if (abre) for (const c of tema.controles || []) if (c.id in abre) c.inicio = abre[c.id]; tema.fuentes ||= null; MP = '~' + q.id + '/'; TAM = tema.tam || 1; METROS = tema.metros || 1; Object.assign(E, E0(), { modo: tema.recorrido?.length ? 'explica' : 'piezas' }); sepA = bajo = 0; AMP = 1; gCont = gCotas = null; cotasL = []; P = {}; Fi = {}; Object.assign(S, { t: 0, m: 0, v: {}, c: {}, paso: -1 }); escena = new T.Scene(); escena.environmentIntensity = tema.ambiente ?? .62;
  limpiaPaso(); arma(); traeVistas(); marco(); pinta(); mide(); const c = encuadre([caja0], tema.vista?.[0] ?? 35, tema.vista?.[1] ?? 18); Object.assign(K, c); K.d0 = c.d; if (tema.arrancaSola) E.marcha = true;
  if (!PRUEBA && !QUIETO) { K.d = c.d * .45; K.az -= .5; vuela({ ...c }, 1.5); } else E.girando = false; actua(); if (E.modo === 'explica') ponCap(0); else habla('i-piezas');
}
function entra(id, ya) {
  const p = P[id], q = interiorDe(p); if (!q || cruza || PILA.length > 5) return; calla(); E.girando = false;
  const va = () => { const g = sacaMundo(); g.de = id; PILA.push(g); try { nace(q, p.hecho?.abre); } catch (e) { falla('interior ' + q.id, e); console.error(e); PILA.pop(); ponMundo(g); marco(); pinta(); } velo(false); cruza = false; if (PRUEBA) { tic(.05); dibuja(); } };
  if (PRUEBA || QUIETO || ya) return va(); cruza = true; const b = cajaViva(p), c = b.isEmpty() ? V(K.x, K.y, K.z) : b.getCenter(V()); vuela({ ...K, x: c.x, y: c.y, z: c.z, d: Math.max(K.d * .3, RAD * .05) }, .6); velo(true); setTimeout(va, 430);
}
function sale(n = 1, ya) {
  if (!PILA.length || cruza) return; calla();
  const va = () => { let g; for (; n > 0 && PILA.length; n--) { tira(); g = PILA.pop(); ponMundo(g); } marco(); pinta(); mide(); actua(); const d = K.d; if (!PRUEBA && !QUIETO) { K.d = d * .4; vuela({ ...K, d }, .9); } velo(false); cruza = false; if (PRUEBA) { tic(.05); dibuja(); } };
  if (PRUEBA || QUIETO || ya) return va(); cruza = true; vuela({ ...K, d: K.d * 2.2 }, .5); velo(true); setTimeout(va, 400);
}
/* tira todo lo que el modelo de adentro tenía en la tarjeta de video */
function tira() {
  const ms = new Set(); escena.traverse(o => { if (o.geometry) { contGeo.get(o.geometry)?.dispose(); o.geometry.dispose(); } if (o.isInstancedMesh) o.dispose(); for (const m of [].concat(o.material || [])) ms.add(m); }); for (const p of L) { p.idm?.dispose(); p.mats?.forEach(m => ms.add(m)); }
  for (const m of ms) { if (m === contM) continue; const k = TAPA.m.get(m); if (k) { k.dispose(); TAPA.m.delete(m); } for (const c of ['map', 'bumpMap']) if (m[c] && !m[c].userData.fija) m[c].dispose(); m.dispose(); } sol?.shadow?.map?.dispose(); TAPA.q = null;
}

/* si lo que hay en escena es más grande que el modelo (un camión, un horno), la mesa y las sombras crecen con él */
let AMP = 1; function amplia(k) {
  k = Math.max(1, k); if (Math.abs(k - AMP) < .02 || !sol) return; AMP = k; mesa.userData.k = k; const q = sol.shadow.camera; q.left = q.bottom = -RAD * 1.45 * k; q.right = q.top = RAD * 1.45 * k; q.near = RAD * .2; q.far = RAD * 6 * k; q.updateProjectionMatrix(); sol.position.copy(CEN).add(V(RAD * 1.1, RAD * 2.2, RAD * 1.5).multiplyScalar(k)); sol.shadow.normalBias = RAD * 9 * k / sol.shadow.mapSize.x; sombra = true;
}
const alcance = () => { let r = 0; const b = new T.Box3(); for (const p of L) if (p.temporal && p.enPaso && va(p) && !p.bb.isEmpty()) b.union(p.bb); if (!b.isEmpty()) for (let i = 0; i < 8; i++) r = Math.max(r, Math.hypot((i & 1 ? b.max.x : b.min.x) - CEN.x, (i & 2 ? b.max.z : b.min.z) - CEN.z, ((i & 4 ? b.max.y : b.min.y) - CEN.y) * .6)); return r / (RAD * 1.05); };

/* ============ Cámara ============ */
const K = { az: .6, el: .3, d: 5, x: 0, y: 0, z: 0, d0: 5 }; let vuelo = null, libre = { x: 0, y: 0, w: 300, h: 300 }, ofs = [0, 0], AN = 1, AL = 1;
function vuela(a, s = .9) { if (QUIETO || PRUEBA) { Object.assign(K, limpia(a)); vuelo = null; toca(); return; } const b = limpia({ ...K, ...a }); let g = (b.az - K.az) % 6.28319; if (g > Math.PI) g -= 6.28319; if (g < -Math.PI) g += 6.28319; b.az = K.az + g; vuelo = { a: { ...K }, b, t: 0, s }; toca(); }
const limpia = a => ({ az: a.az, el: a.el, d: a.d, x: a.x, y: a.y, z: a.z });
function ponCam(c = cam, k = K) { const e = Math.cos(k.el); c.position.set(k.x + k.d * e * Math.sin(k.az), k.y + k.d * Math.sin(k.el), k.z + k.d * e * Math.cos(k.az)); c.lookAt(k.x, k.y, k.z); c.near = Math.max(k.d - RAD * 5 * AMP, k.d * .02); c.far = k.d + RAD * 8 * AMP; c.updateProjectionMatrix(); }
function vistaOfs() { cam.aspect = AN / AL; cam.setViewOffset(AN, AL, ofs[0], ofs[1], AN, AL); }
const deg = Math.PI / 180;
/* distancia para que las cajas quepan en la zona libre, vistas desde az/el (grados) */
function encuadre(cajas, az, el, mar = 1.12, minimo = 0) {
  const a = az * deg, e = el * deg, b = new T.Box3(); cajas.forEach(c => { if (!c.isEmpty()) b.union(c); }); if (b.isEmpty()) b.copy(caja0); const c = b.getCenter(V());
  const fw = V(Math.cos(e) * Math.sin(a), Math.sin(e), Math.cos(e) * Math.cos(a)), der = V(Math.cos(a), 0, -Math.sin(a)), arr = fw.clone().cross(der), th = Math.tan(cam.fov * deg / 2), tv = th * libre.h / AL, tw = th * libre.w / AL; let d = minimo;
  for (const k of cajas) { if (k.isEmpty()) continue; for (let i = 0; i < 8; i++) { const q = V(i & 1 ? k.max.x : k.min.x, i & 2 ? k.max.y : k.min.y, i & 4 ? k.max.z : k.min.z).sub(c), z = q.dot(fw); d = Math.max(d, z + Math.abs(q.dot(der)) / tw * mar, z + Math.abs(q.dot(arr)) / tv * mar); } }
  return { az: a, el: e, d, x: c.x, y: c.y, z: c.z };
}
/* en el cuadro de vidrio la figura llena lo que hay: se dibuja chiquita desde esa cámara, se mide lo que de verdad se ve, y la cámara se acerca y se centra.
   fam: solo estas piezas · gira: va a dar la vuelta, que quepa por todos lados · cerca: solo se acerca (la caja puede estar encuadrando una parte a propósito) */
function justo(t, { fam, llena = .9, gira, cerca, minimo = 0 }) {
  const W0 = 88, H0 = Math.max(28, Math.round(W0 * libre.h / libre.w)), ov = L.map(p => p.o.visible), pos = L.map(p => p.g.position.clone()), th = Math.tan(cam.fov * deg / 2), tv = th * libre.h / AL, tw = th * libre.w / AL;
  const fw = V(Math.cos(t.el) * Math.sin(t.az), Math.sin(t.el), Math.cos(t.el) * Math.cos(t.az)), der = V(Math.cos(t.az), 0, -Math.sin(t.az)), arr = fw.clone().cross(der), r = { ...t }; let bien = false;
  L.forEach(p => { p.o.visible = !p.fondo && presente(p) && (!fam || fam.has(p.n)) && objetivo(p, true) > (cerca ? .04 : .3); p.g.position.copy(sepDe(p)).multiplyScalar(E.sep); }); camP.fov = 2 * Math.atan(tv) / deg; camP.aspect = libre.w / libre.h;
  const mira = c => { ponCam(camP, c); camP.updateMatrixWorld(); const b = pasaID(W0, H0, null, () => true, camP); let x0 = W0, x1 = -1, y0 = H0, y1 = -1; for (let y = 0; y < H0; y++) for (let x = 0; x < W0; x++) if (idEn(b, y * W0 + x)) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } return x1 < 0 ? null : { a: x0 * 2 / W0 - 1, b: (x1 + 1) * 2 / W0 - 1, c: y0 * 2 / H0 - 1, d: (y1 + 1) * 2 / H0 - 1, orilla: !x0 || !y0 || x1 === W0 - 1 || y1 === H0 - 1 }; };
  for (let k = 0; k < 6; k++) {
    const m = mira(r); if (!m) { bien = false; break; } const f = Math.max(m.b - m.a, m.d - m.c) / 2 / llena, sx = (m.a + m.b) / 2, sy = (m.c + m.d) / 2; if (cerca && !k && (m.orilla || f > .97)) break; bien = true;
    const v = der.clone().multiplyScalar(sx * tw * r.d).addScaledVector(arr, sy * tv * r.d); r.x += v.x; r.y += v.y; r.z += v.z; r.d = Math.max(minimo, r.d * (m.orilla ? Math.max(1.2, f) : f)); if (!m.orilla && Math.abs(f - 1) < .04 && Math.abs(sx) < .05 && Math.abs(sy) < .05) break;
  }
  if (bien && gira) { let e = 0; for (const q of [.8, 1.6, 2.4]) { const m = mira({ ...r, az: r.az + q }); if (m) e = Math.max(e, m.orilla ? 1.12 : 0, -m.a, m.b, -m.c, m.d); } if (e > .97) r.d *= e / .97; }
  L.forEach((p, k) => { p.o.visible = ov[k]; p.g.position.copy(pos[k]); }); escena.updateMatrixWorld(); if (bien) Object.assign(t, r);
}
function cajaViva(p) { const b = new T.Box3(), d = desfase(p); for (const q of descend(p)) if (!q.bb.isEmpty()) { const e = q === p ? d : desfase(q); b.union(q.bb.clone().translate(e)); } return b; }
function desfase(p) { const s = V(); for (let q = p; q; q = q.pa) s.addScaledVector(sepDe(q), E.sep); return s; }
const CERO = V();
function sepDe(p) {
  if (E.aisla) return E.aisla.has(p.id) ? (p.pa && !E.aisla.has(p.pa.id) ? p.sep : p.pa && p.pa.hijas && !p.separa ? CERO : p.sep) : CERO;
  if (G.some(g => g.sep)) { if (p.pa) return CERO; const g = G.find(g => g.id === p.grupo); return g && g.sep || CERO; }
  return p.pa && !p.separa ? CERO : p.sep;
}

/* ============ Pase de identidad: qué pieza se ve en cada pixel ============ */
const idT = new T.WebGLRenderTarget(64, 64, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
const c0 = new T.Color();
const idC = new T.WebGLRenderTarget(64, 64, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
function pasaID(w, h, ofx, filtro, camara = cam, total = [AN, AL], luego = null) {
  const des = luego ? idC : idT; des.setSize(w, h); const q = [], v = []; for (const p of L) { v.push(p.o.visible); const si = p.o.visible && filtro(p); p.o.visible = si; if (si) for (const m of p.mallas) { q.push(m, m.material); p.idm.clippingPlanes = m.material.clippingPlanes; m.material = p.idm; } }
  const oc = [mesa, ...EF.map(f => f.g), gCotas, gCont].filter(Boolean), ov = oc.map(o => o.visible); oc.forEach(o => o.visible = false); const otros = []; for (const p of L) if (p.o.visible) p.o.traverse(o => { if ((o.isPoints || o.isLine || o.userData.flujo) && o.visible) { otros.push(o); o.visible = false; } });
  const env = escena.environment; escena.environment = null; if (ofx) camara.setViewOffset(...total, ...ofx); R.getClearColor(c0); const ca = R.getClearAlpha(); R.setClearColor(0, 0); R.setRenderTarget(des); R.clear(); R.render(escena, camara); const b = new Uint8Array(w * h * 4); if (luego) R.readRenderTargetPixelsAsync(des, 0, 0, w, h, b).then(() => luego(b), () => luego(null)); else R.readRenderTargetPixels(des, 0, 0, w, h, b); R.setRenderTarget(null); R.setClearColor(c0, ca); escena.environment = env;
  for (let i = 0; i < q.length; i += 2) q[i].material = q[i + 1]; L.forEach((p, i) => { p.o.visible = v[i]; }); oc.forEach((o, i) => { o.visible = ov[i]; }); otros.forEach(o => { o.visible = true; }); if (ofx) vistaOfs(); return b;
}
/* modelos grandes: no dibujar lo que la carrocería tapa por completo */
let tTap = 0, tapando = false, camT = '';
function tapa(t) {
  if (PRUEBA || L.length < 60) return; const apto = !E.xray && !E.foco && !E.aisla && !E.solo && !E.corte && sepA < .02 && E.modo !== 'arma' && !vuelo;
  if (!apto) { for (const p of L) if (p.tapada) { p.tapada = false; toca(); } return; }
  const k = [K.az, K.el, K.d, E.quitadas.size].map(x => x.toFixed(2)).join(); if (tapando || t - tTap < (k !== camT ? 220 : 900)) return; tTap = t; camT = k; tapando = true;
  const v = L.map(p => p.o.visible); for (const p of L) p.o.visible = presente(p) && p.op * kEf(p) > .02; const w = 200, h = Math.max(40, Math.round(w * AL / AN));
  const L0 = L; pasaID(w, h, null, p => p.op * kEf(p) > .5, cam, [AN, AL], b => { tapando = false; if (!b || L0 !== L) return; const c = new Uint8Array(L.length + 1); for (let i = 0; i < w * h; i++) { const id = idEn(b, i); if (id) c[id] = 1; } const ya = performance.now(); L.forEach((p, i) => { if (c[i + 1] || E.luz.has(p.id)) p.visto = ya; const x = !(p.visto && ya - p.visto < 2600); if (x !== !!p.tapada) { p.tapada = x; sombra = true; toca(); } }); });
  L.forEach((p, i) => { p.o.visible = v[i]; });
}
const idEn = (b, i) => b[i * 4 + 2] ? b[i * 4] + (b[i * 4 + 1] << 8) : 0;
function pica(x, y) {
  const n = 41, m = 20; for (const ronda of [p => p.op * kEf(p) > .5, p => p.op * kEf(p) > .03]) {
    const b = pasaID(n, n, [ofs[0] + x - m, ofs[1] + y - m, n, n], ronda), c = idEn(b, m * n + m); if (c) return L[c - 1];
    let mejor = null, md = 17; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const id = idEn(b, j * n + i); if (id) { const d = Math.hypot(i - m, j - m); if (d < md) { md = d; mejor = L[id - 1]; } } } if (mejor) return mejor;
  } return null;
}
/* busca el mejor lado para ver una pieza y si la tapan otras */
const camP = new T.PerspectiveCamera(32, 1, .01, 100);
const cajasDe = ps => ps.filter(q => q.mira || !q.bb.isEmpty()).map(q => (q.mira ? new T.Box3(V(...q.mira[0]), V(...q.mira[1])) : q.bb.clone()).translate(desfase(q)));
/* cuánto se va a ver cada pieza desde la cámara c, ya en su lugar y con la transparencia final */
function seVe(ps, c, n = 96) {
  camP.fov = cam.fov; camP.aspect = libre.w / libre.h; camP.updateProjectionMatrix(); ponCam(camP, c); camP.updateMatrixWorld();
  const ov = L.map(p => p.o.visible), pos = L.map(p => p.g.position.clone()), es = new Set(ps.map(p => p.n)), ar = ps.filter(p => p.arma && p.ar < 1), cuenta = () => { const b = pasaID(n, n, null, () => true, camP), m = new Map(); for (let i = 0; i < n * n; i++) { const id = idEn(b, i); if (es.has(id)) m.set(id, (m.get(id) || 0) + 1); } return m; };
  for (const p of ar) try { p.arma(p.raiz, 1, S); } catch { } L.forEach(p => { p.g.position.copy(desfase(p)); p.o.visible = presente(p) && objetivo(p) > .5; }); escena.updateMatrixWorld(); const v = cuenta(); L.forEach(p => { p.o.visible = es.has(p.n); }); const t = cuenta();
  for (const p of ar) try { p.arma(p.raiz, p.ar, S); } catch { } L.forEach((p, i) => { p.g.position.copy(pos[i]); p.o.visible = ov[i]; }); escena.updateMatrixWorld(); return ps.map(p => ({ p, v: v.get(p.n) || 0, t: t.get(p.n) || 0 }));
}
function mejorVista(p, fija) {
  const fam = new Set(descend(p).map(q => q.n)), caj = cajasDe(descend(p)), n = 72, act = K.az / deg; let m = null; camP.fov = cam.fov; camP.aspect = libre.w / libre.h; camP.updateProjectionMatrix();
  const L1 = fija ? [fija] : [[act, K.el / deg], ...[0, 45, 90, 135, 180, 225, 270, 315].flatMap(a => [[a + 20, 16], [a + 20, 42]])];
  const pos = L.map(q => q.g.position.clone()); L.forEach(q => q.g.position.copy(desfase(q))); escena.updateMatrixWorld();
  const guardaOp = L.map(p => p.op); for (const q of L) q.op = objetivo(q, true); const ov = L.map(q => q.o.visible); L.forEach(q => { q.o.visible = q.op > .5 && (presente(q) || fam.has(q.n)); });
  for (const [a, e] of L1) { const c = encuadre(caj, a, lim(e, -12, 80), 1.25, RAD * .22); ponCam(camP, c); camP.updateMatrixWorld(); const b = pasaID(n, n, null, () => true, camP); let v = 0; for (let i = 0; i < n * n; i++) if (fam.has(idEn(b, i))) v++; let g = Math.abs(a - act) % 360; if (g > 180) g = 360 - g; const s = v * (1 - .18 * g / 180); if (!m || s > m.s) m = { s, v, c, a, e }; }
  ponCam(camP, m.c); camP.updateMatrixWorld(); const b = pasaID(n, n, null, q => fam.has(q.n), camP); let t = 0; for (let i = 0; i < n * n; i++) if (fam.has(idEn(b, i))) t++;
  L.forEach((q, i) => { q.op = guardaOp[i]; q.o.visible = ov[i]; q.g.position.copy(pos[i]); }); escena.updateMatrixWorld(); return { c: m.c, libre: t ? m.v / t : 0, area: t / (n * n) };
}

/* ============ Contorno de lo elegido ============ */
let gCont = null; const contGeo = new WeakMap(), uPx = { value: 2 };
const contM = new T.ShaderMaterial({ side: T.BackSide, transparent: true, clipping: true, uniforms: { c: { value: new T.Color() }, a: { value: 1 }, px: uPx, r: { value: new T.Vector2(1, 1) } }, vertexShader: '#include <common>\n#include <clipping_planes_pars_vertex>\nuniform float px;uniform vec2 r;\nvoid main(){\n#include <begin_vertex>\n#include <project_vertex>\n#include <clipping_planes_vertex>\nvec3 n=normal;\n#ifdef USE_INSTANCING\nn=mat3(instanceMatrix)*n;\n#endif\nvec4 q=projectionMatrix*vec4(normalize(normalMatrix*n),0.);vec2 k=q.xy*r;float l=length(k);if(l>1e-5)gl_Position.xy+=k/l/r*px*2.*gl_Position.w;}', fragmentShader: '#include <common>\n#include <clipping_planes_pars_fragment>\nuniform vec3 c;uniform float a;void main(){\n#include <clipping_planes_fragment>\ngl_FragColor=vec4(c,a);\n#include <colorspace_fragment>\n}' });
function contorno() {
  if (!gCont) { gCont = new T.Group(); gCont.matrixAutoUpdate = false; escena.add(gCont); contM.uniforms.c.value.set(tema.acento || '#ff8a4c'); } gCont.clear(); let n = 0; if (E.corte > 0) return;   // sin contorno al cortar: se vería como mancha donde ya no hay pieza
  for (const p of L) if (E.luz.has(p.id) && !p.sinContorno && objetivo(p) > .6) for (const m of p.mallas) { if (m.material.userData.b?.t || m.userData.sinContorno || (m.isInstancedMesh && m.count > 24) || n++ > 24 || m.geometry.attributes.position.count > 60000) continue; let g = contGeo.get(m.geometry); if (!g) { g = new T.BufferGeometry(); g.setAttribute('position', m.geometry.attributes.position.clone()); if (m.geometry.index) g.setIndex(m.geometry.index.clone()); g = T.BufferGeometryUtils.mergeVertices(g, RAD * 1e-4); g.computeVertexNormals(); contGeo.set(m.geometry, g); }
    let o; if (m.isInstancedMesh) { o = new T.InstancedMesh(g, contM, m.count); o.instanceMatrix = m.instanceMatrix; o.frustumCulled = false; } else o = new T.Mesh(g, contM); o.matrixAutoUpdate = false; o.userData.de = m; o.renderOrder = 3; gCont.add(o); }
}
function sigueContorno() { if (!gCont) return; for (const o of gCont.children) { const m = o.userData.de; o.matrix.copy(m.matrixWorld); if (o.isInstancedMesh) o.count = m.count; let v = true; for (let q = m; q; q = q.parent) if (!q.visible) { v = false; break; } o.visible = v; } }

/* ============ Cotas (medidas en el modelo) ============ */
let todo = null, gCotas = null, cotasL = [];
function haceCotas() { if (!tema.cotas?.length) return; gCotas = new T.Group(); gCotas.visible = false; const M = new T.LineBasicMaterial({ color: 0xf1eee8, transparent: true, opacity: .85, depthTest: false }); for (const c of tema.cotas) { const a = V(...c.de), b = V(...c.a), f = V(...(c.fuera || [0, 0, 0])), A = a.clone().add(f), B = b.clone().add(f), d = B.clone().sub(A).normalize(), t = (f.lengthSq() ? f.clone().normalize() : V(0, 1, 0)).multiplyScalar(RAD * .018); const pts = [A, B, A.clone().add(t), A.clone().sub(t), B.clone().add(t), B.clone().sub(t)]; if (f.lengthSq()) pts.push(a, A, b, B); const l = new T.LineSegments(new T.BufferGeometry().setFromPoints(pts), M); l.renderOrder = 6; gCotas.add(l); cotasL.push({ p: A.clone().lerp(B, .5), t: c.texto }); } escena.add(gCotas); }

/* ============ Qué tan visible va cada pieza ============ */
function objetivo(p, sinFoco) {
  if (E.solo && E.sel) return descend(P[E.sel]).includes(p) ? 1 : .0;
  if (E.aisla && !E.aisla.has(p.id)) return E.luz.has(p.id) ? 1 : E.fantasma ? .05 : 0;
  if (E.modo === 'arma' && (tema.pasos[E.paso] || {}).tenue === false) return 1;
  if (E.modo === 'arma' && E.tenue && !sinFoco) return p.recien ? (p.cubre && L.some(q => q.recien && (+q.cubre || 0) < +p.cubre) ? .3 : 1) : p.fondo ? .1 : p.cubre > 1 ? .08 : .13;
  if (p.cubre && E.modo !== 'piezas') { const nv = E.modo === 'arma' ? new Set((tema.pasos[E.paso] || {}).entra || []) : E.luz; if (nv.size && [...nv].some(x => P[x] && (+P[x].cubre || 0) < +p.cubre) && (E.modo === 'arma' ? nv.has(p.id) || [...nv].some(x => (P[x]?.dentro || '').split('|').includes(p.id)) : E.fun || !E.foco)) { if (E.modo === 'arma' || nv.has(p.id)) return .3; if (E.fun) return .13; } }
  if (E.foco && !sinFoco && E.hayLuz !== false) return E.luz.has(p.id) ? 1 : E.fun ? (!E.aisla || E.aisla.has(p.id) ? .15 : .04) : (p.fondo ? .04 : p.cubre > 1 ? .04 : .07);
  if (E.xray) { const hay = L.some(q => q.cubre); return E.luz.has(p.id) ? 1 : (hay ? p.cubre : true) ? (p.fondo ? .1 : .13) : 1; }
  return 1;
}
/* Corte macizo: se suma la cara de atrás y se resta la de enfrente de cada pieza cortada; lo que queda es lo que de verdad pasa por el plano.
   Así la cara cortada se ve sólida y con su material por dentro (la grava del concreto, la veta de la madera) y no como una caja hueca */
const TAPA = { rt: null, q: null, m: new Map(), hay: false };
const TAPA_V = '#include <common>\n#include <clipping_planes_pars_vertex>\nvarying vec3 vVP;\n#ifdef RAYOS\nattribute vec3 aTip;varying vec3 vTip;\n#endif\nvoid main(){\n#ifdef RAYOS\nvTip=(modelMatrix*vec4(aTip,1.)).xyz;\n#endif\n#include <begin_vertex>\n#include <project_vertex>\n#include <clipping_planes_vertex>\nvVP=-mvPosition.xyz;\n}';
const TAPA_F = `uniform vec3 c,sol;uniform float peso,raya;varying vec3 vVP;
#ifdef FOTO
uniform sampler2D f,r;uniform vec3 med;uniform float esc;
#endif
#ifdef RAYOS
varying vec3 vTip;uniform vec4 uRy;uniform vec3 uPu;
#endif
#ifdef GRANO
uniform vec2 uGr;
vec2 az2(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xx+p.yz)*p.zy);}
#endif
#include <clipping_planes_pars_fragment>
void main(){
#include <clipping_planes_fragment>
vec3 col=c;float luz=1.;
#if NUM_CLIPPING_PLANES>0
vec4 pl=clippingPlanes[0];vec3 q=-vVP*(pl.w/dot(vVP,pl.xyz)),m=(q-viewMatrix[3].xyz)*mat3(viewMatrix),n=-(pl.xyz*mat3(viewMatrix)),a=abs(n);vec3 N=n;
#ifdef FOTO
vec2 u=(a.x>.5?m.zy:a.y>.5?m.xz:m.xy)*esc;col*=texture(f,u).rgb/med;vec2 k=(texture(r,u).xy-.5)*1.7;N=normalize(n+(a.x>.5?vec3(0.,k.y,k.x):a.y>.5?vec3(k.x,0.,k.y):vec3(k.x,k.y,0.)));
#endif
if(raya>0.){float h=fract((gl_FragCoord.x+gl_FragCoord.y)/raya);col*=h<.16?.72:1.;}
#if defined(RAYOS)||defined(GRANO)
vec3 e1=normalize(a.y<.9?cross(n,vec3(0.,1.,0.)):cross(n,vec3(1.,0.,0.))),e2=cross(n,e1);
#endif
#ifdef RAYOS
{vec3 g=m-vTip;float x=dot(g,e1),y=dot(g,e2),l=length(vec2(x,y)),t=atan(y,x)*uRy.x,s=.5+.5*(.62*sin(t)+.38*sin(t*1.63+l*.05+1.7));col=mix(col*uPu,col,smoothstep(uRy.z*.6,uRy.z*2.1,l));col*=mix(1.,mix(1.-uRy.w,1.+uRy.w*1.25,s),smoothstep(uRy.y,uRy.z,l));}
#endif
#ifdef GRANO
{vec2 g=vec2(dot(m,e1),dot(m,e2))*uGr.x,i=floor(g),f0=fract(g);float z=floor(dot(m,n)*uGr.x*.7),d=9.;for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){vec2 o=vec2(float(j),float(k));vec2 h=az2(vec3(i+o,z));d=min(d,length(o+.15+.7*h-f0)+.22*fract(h.x*7.3+h.y*3.1));}
col*=1.-uGr.y*smoothstep(.42,.24,d)*vec3(.12,.62,.62);col*=.95+.1*sin(g.x*.31+1.7*sin(g.y*.23))*sin(g.y*.37+z);}
#endif
luz=.62+.5*max(dot(N,sol),0.)+.18*N.y;
#endif
gl_FragColor=vec4(col*luz*peso,peso)*(gl_FrontFacing?-1.:1.);}`;
/* volumen de una malla y si está cerrada (las láminas abiertas no se tapan) */
function solido(o) {
  const g = o.geometry, u = g.userData; if (u.vol == null) { const p = g.attributes.position.array, ix = g.index?.array, n = ix ? ix.length : p.length / 3; let v = 0, X = 0, Y = 0, Z = 0, A = 0; for (let i = 0; i < n; i += 3) { const a = (ix ? ix[i] : i) * 3, b = (ix ? ix[i + 1] : i + 1) * 3, c = (ix ? ix[i + 2] : i + 2) * 3, x = (p[b + 1] - p[a + 1]) * (p[c + 2] - p[a + 2]) - (p[b + 2] - p[a + 2]) * (p[c + 1] - p[a + 1]), y = (p[b + 2] - p[a + 2]) * (p[c] - p[a]) - (p[b] - p[a]) * (p[c + 2] - p[a + 2]), z = (p[b] - p[a]) * (p[c + 1] - p[a + 1]) - (p[b + 1] - p[a + 1]) * (p[c] - p[a]); X += x; Y += y; Z += z; A += Math.hypot(x, y, z); v += p[a] * x + p[a + 1] * y + p[a + 2] * z; } u.vol = Math.abs(v) / 6; u.cerrada = !u.abierta && Math.hypot(X, Y, Z) < A * .004; }
  return u;
}
function matTapa(m, p, o) {
  let k = TAPA.m.get(m); if (k) { k.uniforms.c.value.copy(m.color); return k; }
  let v = 0; for (const q of p.mallas) if (q.material === m || q === o) v += solido(q).vol * (q.isInstancedMesh ? q.count * Math.abs(new T.Matrix4().fromArray(q.instanceMatrix.array).determinant()) : 1);
  const ry = m.userData.rayos && o.geometry.attributes.aTip && m.userData.rayos, gn = m.userData.grano, ft = m.userData.tapaFoto && foto(m.userData.tapaFoto), nv = Math.round(lim(Math.log((RAD ** 3 * .35) / Math.max(v, 1e-12)) / Math.log(9), 0, 3)); // lo chico va dentro de lo grande: pesa más
  k = new T.ShaderMaterial({ clipping: true, side: T.DoubleSide, depthTest: false, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendEquation: T.AddEquation, defines: { ...(ft ? { FOTO: 1 } : {}), ...(ry ? { RAYOS: 1 } : {}), ...(gn ? { GRANO: 1 } : {}) }, uniforms: { ...(ry ? { uRy: { value: new T.Vector4(...ry.slice(0, 4)) }, uPu: { value: ry[4] ? V(1.9, 2.5, 2.4) : V(1, 1, 1) } } : {}), ...(gn ? { uGr: { value: new T.Vector2(...gn) } } : {}), c: { value: m.color.clone() }, sol: { value: V(.45, .8, .6).normalize() }, peso: { value: 4 ** (m.userData.pesa ?? nv) }, raya: { value: m.metalness > .5 ? 9 * uDpr.value : 0 }, ...(ft ? { f: ft.uc, r: ft.ur, med: ft.um, esc: { value: METROS / ft.mide } } : {}) }, vertexShader: TAPA_V, fragmentShader: TAPA_F });
  TAPA.m.set(m, k); return k;
}
function tapaCorte() {
  if (!(E.corte > 0) || TAPA.no) { if (escena.userData.tapa) escena.userData.tapa.visible = false; return; }
  const z = R.getDrawingBufferSize(new T.Vector2()); if (!TAPA.rt) { TAPA.rt = new T.WebGLRenderTarget(z.x, z.y, { type: T.HalfFloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter, depthBuffer: false }); }
  if (TAPA.rt.width !== z.x || TAPA.rt.height !== z.y) TAPA.rt.setSize(z.x, z.y);
  TAPA.q = escena.userData.tapa; if (!TAPA.q) { TAPA.q = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { t: { value: TAPA.rt.texture }, z: { value: V() } }, vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D t;uniform vec3 z;void main(){vec4 a=texture2D(t,gl_FragCoord.xy/z.xy);if(a.a<.5)discard;gl_FragColor=vec4(a.rgb/a.a,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); TAPA.q.renderOrder = -1; TAPA.q.frustumCulled = false; escena.add(TAPA.q); escena.userData.tapa = TAPA.q; }
  const q = TAPA.q, n = plano.normal, pos = CEN.clone().addScaledVector(n, -(CEN.dot(n) + plano.constant)); q.position.copy(pos); q.lookAt(pos.clone().add(n)); q.scale.setScalar(RAD * 7); q.material.uniforms.z.value.set(z.x, z.y, 0);
  const g = [], oc = []; for (const o of escena.children) if (o !== todo.parent && o.visible) { oc.push(o); o.visible = false; } for (const f of EF) if (f.g.visible) { oc.push(f.g); f.g.visible = false; }
  for (const p of L) { if (!p.o.visible) continue; const si = p.op * kEf(p) > .5 && !p.noCorta; p.o.traverse(o => { if (!(o.isMesh || o.isPoints || o.isLine) || !o.visible) return; const m = o.material; if (si && o.isMesh && !Array.isArray(m) && m.isMeshStandardMaterial && !m.transparent && m.userData.b?.s === T.FrontSide && !o.userData.flujo && solido(o).cerrada) { const k = matTapa(m, p, o); k.clippingPlanes = planos; g.push(o, m); o.material = k; } else { oc.push(o); o.visible = false; } }); }
  const env = escena.environment, som = R.shadowMap.needsUpdate; escena.environment = null; R.shadowMap.needsUpdate = false; R.getClearColor(c0); const ca = R.getClearAlpha(); R.setClearColor(0, 0); R.setRenderTarget(TAPA.rt); R.clear(); R.render(escena, cam); R.setRenderTarget(null); R.setClearColor(c0, ca); escena.environment = env; R.shadowMap.needsUpdate = som;
  for (let i = 0; i < g.length; i += 2) g[i].material = g[i + 1]; oc.forEach(o => { o.visible = true; }); q.visible = true;
}
const plano = new T.Plane(V(-1, 0, 0), 0), planos = [plano];
function ponCorte() {
  const si = E.corte > 0, b = caja0, ej = ['x', 'z', 'y'][E.ejeCorte], n = ej === 'x' ? V(-1, 0, 0) : ej === 'z' ? V(0, 0, -1) : V(0, -1, 0); plano.normal.copy(n); plano.constant = mez(b.max[ej], b.min[ej], E.corte) + RAD * .0007;
  const inc = tema.inclina?.[ej]; if (inc) { const w = V(...inc.n).normalize(), c = V(...inc.p); c[ej] += mez(b.max[ej], b.min[ej], E.corte) - mez(b.max[ej], b.min[ej], .5); plano.normal.copy(w).negate(); plano.constant = w.dot(c) + RAD * .0007; }   // corte ladeado: a la mitad pasa por el punto que da la página
  for (const p of L) for (const m of p.mats) { const c = si && !p.noCorta; m.clippingPlanes = c ? planos : null; m.clipShadows = c; if (m.userData.u) { if (m.userData.u.uCorte.value !== (c ? 1 : 0)) { m.userData.u.uCorte.value = c ? 1 : 0; m.userData.u.uCapa.value.copy(m.color).multiplyScalar(.8); m.side = c ? T.DoubleSide : m.userData.b.s; m.needsUpdate = true; } } }
  contM.clippingPlanes = null; sombra = true; if (gCont) contorno(); toca();
}
function toca(n = 3) { sucio = Math.max(sucio, n); }
/* recalcula textos y metas después de cualquier cambio */
let bajo = 0;
function actua() { memo = null; const ah0 = performance.now(); for (const p of L) if (p.tapada) { p.tapada = false; p.visto = ah0; } if (E.sep > 0) { bajo = 0; for (const p of L) if (!p.bb.isEmpty() && presente(p) && (!E.aisla || E.aisla.has(p.id))) bajo = Math.max(bajo, (caja0.min.y - p.bb.min.y - desfase(p).y) / E.sep); } E.hayLuz = [...E.luz].some(x => P[x] && presente(P[x])); for (const p of L) { p.meta = objetivo(p); } amplia(E.modo === 'arma' || P[E.sel]?.temporal ? alcance() : 1); contorno(); sombra = true; toca(6); pintaEstado(); }

/* ============ Un paso de tiempo ============ */
const LIG = () => !!(W.RITMO && W.RITMO.ligero); let fina = 0, tMov = 0;   // en ligero: menos fino mientras se mueve y fino al quedar quieto
let nSom = 0, previo = 0, lento = 0, cuadros = 0, dprA = 1, idT0 = 0, centrado = false;
function cuadro(t) {
  requestAnimationFrame(cuadro); const bruto = Math.max(0, (t - previo) / 1000); previo = t; const dt = Math.min(.05, bruto); const act = tic(dt);   /* el primer cuadro puede traer una hora más vieja que `previo`: sin el tope, el encuadre se iba millones de pixeles y el modelo tardaba segundos en aparecer */
  if (act || sucio > 0) { if (fina === 2) { fina = 0; mide(); } if (!fina) tMov = t; if (sucio > 0) sucio--; tapa(t); dibuja(); if (fina && !sucio) fina = 2; if (bruto < .2) { cuadros++; lento += bruto; if (cuadros === 50) { if (lento / 50 > 1 / 34 && dprA > 1) { dprA = Math.max(1, dprA * .78); mide(); } cuadros = lento = 0; } } } else { cuadros = lento = 0; if (LIG() && !fina && listo && t - tMov > 170) { fina = 1; mide(); sucio = 1; } }
}
function tic(dt) {
  let viva = false; const ve = (a, b) => { if (a !== b) viva = true; return b; }; memo = null; S.real = dt;
  if (vuelo) { vuelo.t += dt / vuelo.s; const t = lim(vuelo.t, 0, 1), q = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; for (const k of ['az', 'el', 'x', 'y', 'z']) K[k] = mez(vuelo.a[k], vuelo.b[k], q); K.d = Math.exp(mez(Math.log(vuelo.a.d), Math.log(vuelo.b.d), q)); if (t >= 1) vuelo = null; viva = true; }
  else if (inercia(dt)) viva = true;
  if (E.girando && !vuelo && !QUIETO) { K.az += dt * .12; giro += dt; if (giro > 25) E.girando = false; viva = true; }
  const so = [(AN / 2 - (libre.x + libre.w / 2)), (AL / 2 - (libre.y + libre.h / 2))]; for (let i = 0; i < 2; i++) ofs[i] = ve(ofs[i], PRUEBA || !centrado ? so[i] : aprox(ofs[i], so[i], 9, dt)); centrado = true;
  const s1 = ve(sepA, aprox(sepA, E.sep, 5, dt)); if (s1 !== sepA) sombra = true; sepA = s1; S.sep = sepA;
  S.marcha = E.marcha; const m1 = ve(S.m, aprox(S.m, E.marcha ? 1 : 0, 5, dt)); S.m = m1;
  if (VZ.a && !VZ.a.paused) sigueVoz(); if (autoPaso && !vozManda()) { tPaso += dt; if (tPaso > 3.4) { tPaso = 0; if (E.paso < tema.pasos.length - 1) ponPaso(E.paso + 1, true); else { autoPaso = false; pinta(); } } viva = true; }
  if (autoFun && E.fun && !vozManda()) { tFun += dt; if (tFun > 4.2) { tFun = 0; const f = Fi[E.fun]; if (E.fpaso < (f.pasos || []).length - 1) ponFun(E.fun, E.fpaso + 1); else autoFun = false, pinta(); } viva = true; }
  for (const f of F) f.q = ve(f.q, aprox(f.q, funciona(f) ? 1 : 0, 3, dt));
  for (const p of L) {
    const hay = !E.quitadas.has(p.id) && va(p) ? 1 : 0, k0 = p.k, a0 = p.ap; p.k = ve(p.k, aprox(p.k, hay, 6, dt)); p.ap = ve(p.ap, aprox(p.ap, p.enPaso ? 1 : 0, 7, dt)); const ar = p.enPaso ? (p.recien ? Math.min(1, p.ar + dt / (p.dura ?? 1.5)) : 1) : 0; if (ar !== p.ar) { p.ar = ar; viva = true; sombra = true; if (p.arma) try { p.arma(p.raiz, ar, S); } catch (e) { falla('arma ' + p.id, e); } }
    p.op = ve(p.op, aprox(p.op, p.meta ?? 1, 8, dt)); p.br = ve(p.br, aprox(p.br, E.luz.has(p.id) ? 1 : 0, 8, dt)); if (p.k !== k0 || p.ap !== a0) sombra = true;
  }
  S.armando = E.modo === 'arma'; S.dt = E.marcha ? dt * E.vel : 0; S.t += S.dt; if (E.marcha) { viva = true; if (L.length < 60 || PRUEBA || ++nSom % 3 === 0) sombra = true; }
  if (viva || sucio > 0) {
    if (tema.simular) try { tema.simular(S, S.dt); } catch (e) { falla('simular', e); }
    if (tema.mueveTodo) try { tema.mueveTodo(todo, S, S.dt); } catch (e) { falla('mueveTodo', e); }
    for (const p of L) if (p.mueve && p.raiz) try { p.mueve(p.raiz, S, S.dt); } catch (e) { falla('mueve ' + p.id, e); }
    for (const f of EF) if (f.mueve && f.raiz) { try { f.mueve(f.raiz, S, S.dt); } catch (e) { falla('efecto ' + f.id, e); } f.g.visible = !(E.solo || (E.aisla && f.de && (tema.mitad && !E.fantasma && !PILA.length ? (d => d.filter(x => E.aisla.has(x)).length < d.length * .5)(f.de.split('|')) : !f.de.split('|').some(x => E.aisla.has(x))))) && (f.de ? f.de.split('|').some(x => P[x] && presente(P[x])) : true) && sepA < .04 && (E.modo !== 'arma' || E.marcha) && !(E.modo === 'piezas' && E.sel && E.foco && !E.marcha && !(f.de && f.de.split('|').some(x => E.luz.has(x)))) || !!f.siempre; }
    coloca(); pintaMedidores(dt);
  }
  return viva;
}
const vt = V();
function coloca() {
  for (const p of L) {
    const ke = kEf(p), q = 1 - p.k, a = p.arma ? 0 : (1 - suave(p.ap)); vt.copy(sepDe(p)).multiplyScalar(sepA); if (q > 0 || a > 0) { const d = p.sep.lengthSq() > 1e-9 ? p.sep : CEN.clone().sub(p.cen).negate(); const l = Math.max(d.length(), RAD * .12); vt.addScaledVector(d, (q * .85 + a * .55) * Math.min(1, l / d.length() || 0)); if (a > 0) vt.y += a * RAD * .16; } p.g.position.copy(vt);
    const op = (p.arma ? p.k * (p.enPaso ? 1 : p.ap) * (p.pa ? kEf(p.pa) : 1) : ke) * p.op; p.o.visible = op > .012 && !p.tapada; if (!p.o.visible) continue;
    const pulso = p.br * .018;
    for (const m of p.mats) { const b = m.userData.b, o = b.o * op * (m.userData.alfa ?? 1), tr = b.t || op < .985 || (m.userData.alfa ?? 1) < .985; m.opacity = o; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.depthWrite = op > .6 ? b.d : false; if (b.e && !m.userData.propia) { m.emissive.copy(b.e).lerp(AC, pulso); m.emissiveIntensity = mez(b.i, 1, p.br); } }
    const sm = op > .5 && (L.length < 60 || E.aisla || E.solo || p.gr); if (p.sm !== sm) { p.sm = sm; for (const m of p.mallas) if (m.userData.cs ?? (m.userData.cs = m.castShadow)) m.castShadow = sm; sombra = true; }
  }
  if (gCotas) gCotas.visible = E.cotas && sepA < .02;
}
const AC = new T.Color('#ff8a4c');
/* regla de tamaño real: cuánto mide de verdad lo que se ve en pantalla */
function ponRegla() {
  const e = $('#escala'); if (!e) return; if (tema.escala === false || sepA > .05) { e.hidden = true; return; } const me = E.modo === 'arma' ? L.find(p => p.metros && p.enPaso && kEf(p) > .5)?.metros ?? METROS : METROS, pu = AL / (2 * K.d * Math.tan(cam.fov * deg / 2)), m = 78 / pu * me, x = 10 ** Math.floor(Math.log10(m)), n = [5, 2, 1].find(k => k * x <= m) * x, w = Math.round(n / me * pu), [u, d] = n >= .995 ? ['m', 1] : n >= .00995 ? ['cm', 1e-2] : n >= .000995 ? ['mm', 1e-3] : n >= .995e-6 ? ['micras', 1e-6] : ['nm', 1e-9], t = +(n / d).toPrecision(2) + ' ' + (u === 'micras' && Math.round(n / d) === 1 ? 'micra' : u);
  e.hidden = false; if (e.dataset.k !== t + w) { e.dataset.k = t + w; e.innerHTML = `${t}<i style="width:${w}px"></i>`; }
}
function dibuja() { ponCam(); vistaOfs(); mesa.visible = K.el > -.02; mesa.position.y = mesa.userData.y - bajo * sepA; { const k = mesa.userData.k || 1; mesa.scale.set(k, 1, k); } if (sombra) { R.shadowMap.needsUpdate = true; sombra = false; } escena.updateMatrixWorld(); if (PRUEBA && W.expo.rapido) return; sigueContorno(); tapaCorte(); R.render(escena, cam); etiquetas(); ponRegla(); }

/* ============ Nombres sobre el modelo ============ */
const caEt = () => $('#etiquetas'); let anclas = new Map(), tAnc = 0;
function etiquetas() {
  const c = caEt(), ver = E.nombres || (E.ver && E.ver.nombres); if (!ver && !(E.cotas && gCotas && gCotas.visible)) { if (c.childElementCount) c.textContent = ''; return; }
  const ah = performance.now(); if (ver && (PRUEBA || ah - tAnc > 260)) { tAnc = ah; const w = 110, h = Math.round(w * AL / AN), b = pasaID(w, h, null, p => p.op * kEf(p) > .5), A = new Map(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const id = idEn(b, y * w + x); if (id) { const a = A.get(id) || [0, 0, 0]; a[0] += x; a[1] += h - 1 - y; a[2]++; A.set(id, a); } }
    anclas = new Map(); for (const [id, a] of A) { if (a[2] < 5) continue; const mx = a[0] / a[2], my = a[1] / a[2]; let m = null, md = 1e9; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (idEn(b, (h - 1 - y) * w + x) === id) { const d = (x - mx) ** 2 + (y - my) ** 2; if (d < md) { md = d; m = [x, y]; } } anclas.set(id, [(m[0] + .5) / w * AN, (m[1] + .5) / h * AL, a[2]]); }
    L.forEach((p, i) => { if (!p.ancla || !presente(p) || p.op * kEf(p) < .5) return; const q = V(...p.ancla).add(desfase(p)).project(cam); if (q.z < 1 && Math.abs(q.x) < 1 && Math.abs(q.y) < 1) anclas.set(i + 1, [(q.x * .5 + .5) * AN, (-q.y * .5 + .5) * AL, 1e4]); }); }   // piezas chicas o medio tapadas que dicen dónde va su nombre
  const oc = [], H = []; const iz = CL.on ? 4 : libre.x + 4, de = AN - 4, cabe = (x, y, w, h) => { if (x < iz || y < libre.y - 4 || x + w > de || y + h > libre.y + libre.h + 4) return false; for (const o of oc) if (x < o[0] + o[2] && x + w > o[0] && y < o[1] + o[3] && y + h > o[1]) return false; oc.push([x - 3, y - 2, w + 6, h + 4]); return true; };
  if (CL.on && $('#barra').classList.contains('lado')) { const v = $('#vistas'); for (const b of v.children) oc.push([v.offsetLeft + b.offsetLeft - 3, v.offsetTop + b.offsetTop - 2, b.offsetWidth + 6, b.offsetHeight + 4]); }   // que ningún nombre quede debajo de un botón
  if (gCotas && gCotas.visible) for (const k of cotasL) { const q = k.p.clone().project(cam), x = (q.x * .5 + .5) * AN, y = (-q.y * .5 + .5) * AL, w = k.t.length * 8 + 14; if (q.z < 1 && cabe(x - w / 2, y - 12, w, 24)) H.push(`<span class="cota" style="transform:translate(${(x - w / 2).toFixed(1)}px,${(y - 12).toFixed(1)}px);width:${w}px">${esc(k.t)}</span>`); }
  if (ver) for (const [id, [x, y, n]] of [...anclas].sort((a, b) => (E.luz.has(L[b[0] - 1].id) - E.luz.has(L[a[0] - 1].id)) || b[1][2] - a[1][2])) { const p = L[id - 1], w = p.nombre.length * 7.3 + 42; let lx = p.lado === 'izq' ? x - 10 - w : x + 10, ly = y - 13; if (lx < iz) lx = x + 10; if (lx + w > de) lx = x - 10 - w; if (!cabe(lx, ly, w, 26)) { ly = y + 8; if (!cabe(lx, ly, w, 26)) { ly = y - 36; if (!cabe(lx, ly, w, 26)) continue; } } H.push(`<i style="transform:translate(${(x - 3).toFixed(1)}px,${(y - 3).toFixed(1)}px)"></i><button data-p="${p.id}" style="transform:translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px)"><b>${p.n}</b>${esc(p.nombre)}</button>`); if (H.length > (AN < 760 ? 18 : 40)) break; }
  c.innerHTML = H.join('');
}
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ============ Dedos y ratón ============ */
const dedos = new Map(); let giro = 0, vx = 0, vy = 0, movio = 0, t0 = 0, sep0 = 0, med0 = null, ultimo = 0;
function inercia(dt) { if (dedos.size || (Math.abs(vx) < .01 && Math.abs(vy) < .01)) { return false; } K.az -= vx * dt; K.el = lim(K.el + vy * dt, -.45, 1.5); const f = Math.exp(-5 * dt); vx *= f; vy *= f; return true; }
function manos() {
  const a = e => { dedos.set(e.pointerId, [e.clientX, e.clientY]); lienzo.setPointerCapture?.(e.pointerId); vuelo = null; E.girando = false; CL.mano = true; vx = vy = 0; if (dedos.size === 1) { movio = 0; t0 = e.timeStamp; } else { movio = 99; inicia2(); } };
  const inicia2 = () => { const [p, q] = [...dedos.values()]; sep0 = Math.hypot(p[0] - q[0], p[1] - q[1]); med0 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; };
  const pana = (dx, dy) => { const k = 2 * K.d * Math.tan(cam.fov * deg / 2) / AL, d = V(Math.cos(K.az), 0, -Math.sin(K.az)), f = V(Math.cos(K.el) * Math.sin(K.az), Math.sin(K.el), Math.cos(K.el) * Math.cos(K.az)), u = f.cross(d); for (const e of ['x', 'y', 'z']) K[e] = lim(K[e] - d[e] * dx * k + u[e] * dy * k, CEN[e] - RAD * 1.6 * AMP, CEN[e] + RAD * 1.6 * AMP); };
  lienzo.addEventListener('pointerdown', a);
  lienzo.addEventListener('pointermove', e => { const p = dedos.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; dedos.set(e.pointerId, [e.clientX, e.clientY]); if (dedos.size === 1) { movio += Math.hypot(dx, dy); if (movio < 6) return; if (e.buttons & 2 || e.shiftKey) pana(dx, dy); else { const k = 5.2 / Math.min(AN, AL, 900), s = Math.max(.004, (e.timeStamp - ultimo) / 1000); K.az -= dx * k; K.el = lim(K.el + dy * k, -.45, 1.5); vx = mez(vx, dx * k / s, .4); vy = mez(vy, dy * k / s, .4); } } else if (dedos.size === 2) { const [q, r] = [...dedos.values()], s = Math.hypot(q[0] - r[0], q[1] - r[1]), m = [(q[0] + r[0]) / 2, (q[1] + r[1]) / 2]; K.d = lim(K.d * sep0 / Math.max(s, 1), RAD * .06, RAD * 12); pana(m[0] - med0[0], m[1] - med0[1]); sep0 = s; med0 = m; } ultimo = e.timeStamp; toca(); });
  const s = e => { if (!dedos.delete(e.pointerId)) return; if (dedos.size === 1) { movio = 99; } if (e.type === 'pointerup' && !dedos.size) { if (e.timeStamp - ultimo > 70) vx = vy = 0; if (movio < 8 && e.timeStamp - t0 < 500) { vx = vy = 0; toque(e.offsetX, e.offsetY); } } toca(); };
  lienzo.addEventListener('pointerup', s); lienzo.addEventListener('pointercancel', s); lienzo.addEventListener('contextmenu', e => e.preventDefault());
  lienzo.addEventListener('wheel', e => { e.preventDefault(); vuelo = null; E.girando = false; CL.mano = true; K.d = lim(K.d * Math.exp(e.deltaY * .0012), RAD * .06, RAD * 12); toca(); }, { passive: false });
  D.addEventListener('keydown', e => { if (e.target.matches('input')) return; const k = e.key; if (CL.on && CL.vd.viendo) { if (k === 'Escape') CL.vd.cierraFoto(); return; } if (CL.on && k === ' ' && !e.target.matches('button')) { e.preventDefault(); return CL.va ? callaCL() : leeCL(0); } if (k === 'ArrowRight' || k === 'PageDown') { avanza(1); e.preventDefault(); } else if (k === 'ArrowLeft' || k === 'PageUp') { avanza(-1); e.preventDefault(); } else if (k === ' ' && !e.target.matches('button')) { marcha(!E.marcha); e.preventDefault(); } else if (k === 'Escape') { if (E.sel || E.fun) suelta(); else sale(); } });
}
let tToq = 0, uToq = null;
function toque(x, y) { abreVoz(); const p = pica(x, y), ah = performance.now(); if (p && uToq === p.id && ah - tToq < 480 && interiorDe(p)) { uToq = null; return entra(p.id); } tToq = ah; uToq = p?.id; if (p) elige(p.id, true); else if (E.modo === 'piezas' && E.sel) suelta(); }
function avanza(n) { if (E.modo === 'explica') ponCap(E.cap + n); else if (E.modo === 'arma') ponPaso(E.paso + n); else if (E.modo === 'funciona' && E.fun) ponFun(E.fun, E.fpaso + n); else { const V1 = listaVis(), i = V1.findIndex(p => p.id === E.sel); elige(V1[(i + n + V1.length) % V1.length].id); } }
const listaVis = () => E.aisla && E.grupo ? L.filter(p => E.aisla.has(p.id)) : L;

/* ============ Acciones ============ */
let vistas = new Set(); const llave = () => 'expo:' + D.title + (MP ? ' ' + MP : '');
const traeVistas = () => { vistas = new Set(); try { if (!PRUEBA) JSON.parse(localStorage.getItem(llave()) || '[]').forEach(x => vistas.add(x)); } catch { } };
function limpiaVista() { E.solo = false; E.foco = false; E.tenue = false; E.fantasma = false; E.luz.clear(); E.ver = null; }
function elige(id, tocado) {
  const p = P[id]; if (!p) return; if (E.modo === 'arma' && !p.enPaso) return; if (E.modo !== 'piezas') { cambia('piezas', true); } if (!va(p)) { for (const [k, v] of Object.entries(p.version || {})) S.c[k] = [].concat(v)[0]; memo = null; }
  E.sel = id; E.fun = null; E.solo = false; E.foco = false; E.luz = new Set(descend(p).map(q => q.id)); if (p.temporal && PILA.length) { E.solo = true; E.luz.clear(); } vistas.add(id); try { localStorage.setItem(llave(), JSON.stringify([...vistas])); } catch { }
  pinta(); mide(); if (E.aisla && !E.aisla.has(id)) { E.aisla = null; E.grupo = null; }
  habla('p-' + id); const m = mejorVista(p, p.vista); E.foco = m.libre < .6; if (!tocado || E.foco || m.area < .0) vuela(m.c); else vuela({ ...m.c, az: K.az, el: lim(K.el, .05, 1.2), d: encuadre(cajasDe(descend(p)), K.az / deg, K.el / deg, 1.5, RAD * .4).d }); actua();
}
function suelta() { calla(); E.sel = null; limpiaVista(); pinta(); actua(); mide(); if (E.modo === 'piezas') encuadra(); }
function quita(id, si = !E.quitadas.has(id)) { if (!P[id]) return; si ? E.quitadas.add(id) : E.quitadas.delete(id); memo = null; if (tema.alQuitar) try { tema.alQuitar(id, si, S); } catch (e) { falla('alQuitar', e); } pinta(); actua(); if (si) aviso(textoFalla() || 'Quitaste ' + minus(P[id].nombre)); if (si) habla('p-' + id, 'sin', true); else if (VZ.id === vk('p-' + id)) VZ.a.pause(); }
function regresa() { E.quitadas.clear(); pinta(); actua(); }
function marcha(si) { E.marcha = si; E.girando = false; if (si && sepA > .04) { E.sep = 0; } pinta(); actua(); }
function aisla(g) { calla(); limpiaVista(); E.sel = null; if (!g) { E.aisla = null; E.grupo = null; } else { E.grupo = g; E.aisla = new Set(L.filter(p => p.grupo === g).flatMap(descend).map(p => p.id)); E.fantasma = true; } pinta(); mide(); encuadra(); actua(); }
function encuadra(az = K.az / deg, el = lim(K.el / deg, 4, 60)) { const q = L.filter(p => !p.bb.isEmpty() && !p.conjunto && va(p) && (E.aisla ? E.aisla.has(p.id) : !p.fondo || E.sep < .01) && p.enPaso); const c = q.map(p => p.bb.clone().translate(desfase(p))); vuela(encuadre(c.length ? c : [caja0], az, el)); }
function cambia(m, callado) {
  if (m === E.modo && !callado) { if (m === 'piezas') { suelta(); } return; } const a = E.modo; E.modo = m; limpiaVista(); autoPaso = autoFun = false; E.sel = null; E.fun = null;
  if (a === 'arma' && m !== 'arma') { E.paso = S.paso = -1; L.forEach(p => { p.enPaso = true; p.recien = false; }); } if (a === 'explica') { E.quitadas.clear(); E.xray = false; E.sep = 0; E.corte = 0; ponCorte(); E.marcha = false; E.aisla = null; E.grupo = null; E.ver = null; reControla(); }
  if (m !== 'piezas' || a === 'funciona') { E.aisla = null; E.grupo = null; } if (tema.verDentro) E.xray = m === 'funciona' ? true : a === 'funciona' ? false : E.xray;
  if (m === 'arma') { E.sep = 0; E.quitadas.clear(); E.xray = false; ponPaso(0); return; } if (m === 'explica') { ponCap(E.cap); return; } if (m === 'funciona' && !callado) { E.sep = 0; if (tema.arrancaSola !== false) E.marcha = true; }
  pinta(); mide(); actua(); if (!callado) { encuadra(); const i = 'i-' + m; if (VZ.dicho.has(vk(i)) || !VZ.gesto) calla(); else { VZ.dicho.add(vk(i)); habla(i); } }
}
function reControla() { for (const c of tema.controles || []) S.c[c.id] = c.inicio ?? (c.tipo === 'si' ? false : c.opciones ? c.opciones[0] : c.min ?? 0); }
function ponPaso(i, auto) {
  const T1 = tema.pasos; i = lim(i, 0, T1.length - 1); if (!auto) autoPaso = false; tPaso = 0; const va = i > E.paso; E.paso = S.paso = i; limpiaVista(); const hay = new Set(); T1.slice(0, i + 1).forEach(s => { (s.entra || []).forEach(x => hay.add(x)); (s.sale || []).forEach(x => hay.delete(x)); }); const nuevas = new Set(T1[i].entra || []);
  for (const p of L) { const si = hay.has(p.id) || !!(p.pa && hay.has(p.pa.id) && !T1.some(s => (s.entra || []).includes(p.id))); if (si && nuevas.has(p.id)) { p.recien = true; p.ar = 0; p.ap = p.arma ? 1 : 0; if (p.arma) try { p.arma(p.raiz, PRUEBA ? 1 : 0, S); } catch (e) { falla('arma ' + p.id, e); } } else { p.recien = false; if (si && p.ar < 1 && p.arma) try { p.arma(p.raiz, 1, S); } catch (e) { falla('arma ' + p.id, e); } if (si) p.ar = 1; } p.enPaso = si; }
  E.luz = new Set(T1[i].marca || []); const s = T1[i]; if (s.pon) Object.assign(S.c, s.pon); E.marcha = !!s.marcha; pinta(); mide();
  const en = (s.cerca || []).map(x => P[x]).filter(Boolean), q = en.length ? en : L.filter(p => p.enPaso && !p.bb.isEmpty()), nu = L.filter(p => p.recien && !p.conjunto && presente(p) && !p.bb.isEmpty()), az = s.vista?.[0] ?? K.az / deg, el = s.vista?.[1] ?? lim(K.el / deg, 8, 40); let c = encuadre(cajasDe(q), az, el, en.length ? 1.35 : 1.15, RAD * .35);
  if (s.caja) c = encuadre([new T.Box3(V(...s.caja[0]), V(...s.caja[1]))], az, el, 1.1, 0); else if (!en.length && nu.length && i > 0 && s.acerca !== false) { const z = encuadre(cajasDe(nu), az, el, 1.6, RAD * .3); if (z.d < c.d * .6) c = z; } vuela(c, 1.1); memo = null;
  if (nu.length && i > 0) E.tenue = s.tenue ?? (i < T1.length - 1 && seVe(nu, c).some(x => x.t > 2 && x.v < x.t * .25)); actua(); habla('s-' + i);
}
function ponCap(i) {
  const C = tema.recorrido; i = lim(i, 0, C.length - 1); E.cap = i; const c = C[i]; limpiaVista(); E.quitadas = new Set(c.quita || []); E.xray = !!c.rayos; E.sep = c.separa || 0; E.corte = c.corte || 0; E.ejeCorte = c.eje || 0; ponCorte(); reControla(); if (c.pon) Object.assign(S.c, c.pon); E.marcha = !!c.marcha; E.sel = null; E.fun = null; memo = null;
  const ver = (c.ver || []).flatMap(x => P[x] ? descend(P[x]) : G.some(g => g.id === x) ? L.filter(p => p.grupo === x) : (falla('recorrido ' + i, 'no existe ' + x), [])); E.aisla = c.solo && ver.length ? new Set(ver.map(p => p.id)) : null; E.fantasma = c.solo === 'fantasma' || c.solo === true; E.grupo = null; if (!c.solo) E.luz = new Set(c.sinMarca ? [] : ver.map(p => p.id)); E.ver = { nombres: !!c.nombres }; E.girando = i === 0 && !PRUEBA; giro = 0;
  pinta(); mide(); CL.mano = false; const t = (CL.cam = () => { const q = (ver.length && !c.lejos ? ver : L.filter(p => !p.fondo)).filter(p => !p.bb.isEmpty() && !p.conjunto).map(p => p.bb.clone().translate(desfase(p))); const t = encuadre(c.caja ? [new T.Box3(V(...c.caja[0]), V(...c.caja[1]))] : q, c.vista?.[0] ?? K.az / deg, c.vista?.[1] ?? 18, c.margen ?? (c.caja ? 1.1 : ver.length ? 1.3 : 1.12), c.caja ? RAD * .08 : RAD * .25); if (CL.on) { CL.enc = [libre.w, libre.h]; if (!c.caja || !(c.rayos || c.fija)) justo(t, { fam: ver.length && !c.lejos && (c.solo || !c.caja) ? new Set(ver.map(p => p.n)) : null, llena: !i || c.caja || !ver.length || c.lejos ? .93 : Math.min(.93, 1 / (c.margen ?? 1.2)), gira: !i, cerca: !!c.caja, minimo: c.caja ? RAD * .08 : RAD * .25 }); } return t; })();
  if (ver.length && !c.solo && !c.rayos && !c.lejos && c.enfoca !== false) { const fam = new Set(ver.map(p => p.n)); let v = 0, n = 0; camP.aspect = libre.w / libre.h; camP.updateProjectionMatrix(); ponCam(camP, t); camP.updateMatrixWorld(); const ov = L.map(p => p.o.visible); L.forEach(p => { p.o.visible = presente(p); }); let b = pasaID(64, 64, null, () => true, camP); for (let k = 0; k < 4096; k++) if (fam.has(idEn(b, k))) v++; b = pasaID(64, 64, null, p => fam.has(p.n), camP); for (let k = 0; k < 4096; k++) if (fam.has(idEn(b, k))) n++; L.forEach((p, k) => { p.o.visible = ov[k]; }); E.foco = v < n * .4; }
  vuela(t, 1.2); actua(); habla('c-' + i);
}
function ponFun(id, i = 0) {
  const f = Fi[id], ps = f.pasos || []; if (E.modo !== 'funciona') cambia('funciona', true); const nueva = E.fun !== id; E.fun = id; i = lim(i, 0, Math.max(0, ps.length - 1)); E.fpaso = i; tFun = 0; limpiaVista(); E.fun = id; if (nueva) { if (f.pon) Object.assign(S.c, f.pon); E.sep = 0; E.marcha = f.marcha !== false; }
  const todas = new Set(ps.flatMap(s => [].concat(s[0] || []))), esta = [].concat(ps[i]?.[0] || []); const ex = x => P[x] ? descend(P[x]) : (falla('función ' + id, 'no existe pieza ' + x), []);
  if (!f.sinAislar && todas.size) { E.aisla = new Set([...todas, ...(f.conservar || [])].flatMap(ex).map(p => p.id)); E.fantasma = true; } else E.aisla = null; E.luz = new Set(esta.flatMap(ex).map(p => p.id)); pinta(); mide();
  /* cámara: toda la función; si las piezas de este paso son chicas, se acerca a ellas; si algo las tapa, lo demás se hace tenue */
  const az = nueva ? f.vista?.[0] ?? K.az / deg : K.az / deg, el = nueva ? f.vista?.[1] ?? 20 : lim(K.el / deg, -12, 70), q = f.caja ? [new T.Box3(V(...f.caja[0]), V(...f.caja[1]))] : cajasDe([...(f.sigue ? esta : todas)].flatMap(ex)), nv = [...E.luz].map(x => P[x]).filter(p => !p.conjunto && presente(p) && !p.bb.isEmpty());
  let c = q.length ? encuadre(q, az, el, f.caja ? 1.1 : 1.25, f.caja ? RAD * .08 : RAD * .25) : null, cerca = false; if (c && nv.length && f.acerca !== false && !f.caja) { const z = encuadre(cajasDe(nv), az, el, 2.2, RAD * .25); if (z.d < c.d * .55) { c = z; cerca = true; } }
  if (c && (nueva || f.sigue || cerca || E.cerca)) vuela(c, 1.1); E.cerca = cerca; if (c && nv.length) { const r = seVe(nv, nueva || f.sigue || cerca ? c : { ...K }), t = r.reduce((a, x) => a + x.t, 0), v = r.reduce((a, x) => a + x.v, 0); E.foco = v < t * .4 || r.some(x => x.t > 2 && x.v < x.t * .22); } actua(); habla('f-' + id, nueva && !i ? null : i);
}
function textoFalla() { const m = F.filter(f => !funciona(f)); if (!m.length) return ''; const f = m.find(f => f.grave) || m[m.length - 1]; return f.falla || 'Falla: ' + f.nombre; }

/* ============ Voz ============ */
/* voz.js deja EXPO.voz = { clips: { 'p-id': [archivo, segundos, [[sección, segundo], ...], huella, byte donde empieza, byte donde acaba] } }.
   Cada mp3 de voz/ trae varias lecturas seguidas y aquí se corta la que toca, así cada una empieza en cero y no depende de que el celular sepa saltar. Sin voz.js la página es la misma, callada.
   c-N capítulo · p-ID pieza · f-ID función (cada paso es una sección) · s-N paso de la obra · i-piezas, i-funciona: bienvenida de cada pestaña */
const VZ = { on: true, vel: 1, sigue: { explica: true, arma: true, piezas: false, funciona: false }, a: null, id: null, puesto: null, sec: null, t0: 0, espera: 0, hasta: 0, fin: false, gesto: false, empezo: false, dentro: false, dicho: new Set(), mal: new Set(), caja: new Map(), u: '', n: 0, arr: 0 };
const clipV = k => W.EXPO.voz?.clips?.[k], vk = id => id && id[0] !== '~' ? MP + id : id, vl = k => k ? k.replace(/^~[^/]*\//, '') : '', hayVoz = () => !!W.EXPO.voz?.clips, suena = () => !!VZ.a && !VZ.a.paused && !VZ.a.ended;
const vozManda = () => VZ.on && VZ.gesto && !!clipV(VZ.id) && !VZ.mal.has(VZ.id);   // la voz lleva el paso: el reloj no avanza solo
const guardaVoz = () => { try { localStorage.setItem('expo:voz', JSON.stringify({ on: VZ.on, vel: VZ.vel, sigue: VZ.sigue })); } catch { } };
const vaEn = () => VZ.id && VZ.puesto === VZ.id && !VZ.t0 ? VZ.a.currentTime : 0;   // segundo de la lectura en que va
function salta(t) { VZ.fin = false; if (VZ.a.readyState && !VZ.t0) VZ.a.currentTime = t; else VZ.t0 = t; }
function creaVoz() {
  if (!hayVoz()) return; try { const g = JSON.parse(localStorage.getItem('expo:voz') || '{}'); if (!PRUEBA) { VZ.on = g.on ?? true; VZ.vel = g.vel ?? 1; Object.assign(VZ.sigue, g.sigue); } } catch { }
  const a = VZ.a = new Audio(); a.preload = 'auto'; a.preservesPitch = true;
  a.addEventListener('timeupdate', sigueVoz); a.addEventListener('ended', () => { if (!VZ.fin) acabaVoz(); }); for (const e of ['play', 'pause']) a.addEventListener(e, () => pintaVoz());
  a.addEventListener('loadedmetadata', () => { if (VZ.t0 && VZ.puesto) { a.currentTime = VZ.t0; VZ.t0 = 0; } a.playbackRate = VZ.vel; pintaVoz(); });
  a.addEventListener('error', () => { if (VZ.puesto && VZ.puesto === VZ.id) falloVoz(); });
  const m = navigator.mediaSession; if (m) for (const [k, f] of [['play', () => tocaVoz(true)], ['pause', () => tocaVoz(false)], ['nexttrack', () => avanza(1)], ['previoustrack', () => avanza(-1)]]) try { m.setActionHandler(k, f); } catch { }
}
function falloVoz() { VZ.mal.add(VZ.id); VZ.puesto = null; pintaVoz(); pinta(); }
/* los celulares solo dejan sonar después de un toque: en el primero se abre el audio con un silencio */
function abreVoz() { if (!hayVoz() || VZ.gesto) return; VZ.gesto = true; if (!VZ.on) return; const n = 800, b = new Uint8Array(44 + n).fill(128), d = new DataView(b.buffer), t = (i, x) => [...x].forEach((c, k) => { b[i + k] = c.charCodeAt(0); }); t(0, 'RIFF'); d.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); t(36, 'data'); d.setUint32(40, n, true); VZ.puesto = null; VZ.a.src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); VZ.a.play().catch(() => { }); }
async function traeVoz(f) {
  if (VZ.caja.has(f)) return VZ.caja.get(f); const d = W.EXPO.voz.datos?.[f]; if (d) return Uint8Array.from(atob(d), c => c.charCodeAt(0)).buffer;
  const r = await fetch((W.EXPO.voz.dir || 'voz/') + f + '.mp3'); if (!r.ok) throw Error('voz ' + r.status); const b = await r.arrayBuffer(); VZ.caja.set(f, b); if (VZ.caja.size > 5) VZ.caja.delete(VZ.caja.keys().next().value); return b;
}
/* habla('p-motor'), o desde una sección: habla('p-motor', 'sin'); con solo = true se calla al acabar esa sección */
function habla(id, sec, solo) {
  clearTimeout(VZ.t); if (!hayVoz() || VZ.dentro) return; id = vk(id); const c = clipV(id); VZ.hasta = 0; VZ.sec = null; VZ.fin = false; VZ.id = c ? id : null; if (!c) { VZ.n++; VZ.a.pause(); return pintaVoz(); }
  const k = sec == null ? -1 : c[2].findIndex(m => m[0] === String(sec)), t = k < 0 ? 0 : Math.max(0, c[2][k][1] - .03); if (solo) VZ.hasta = c[2][k + 1]?.[1] ?? 0;
  if (VZ.on && VZ.gesto) { VZ.empezo = true; ponVoz(t); } else { VZ.espera = t; VZ.a.pause(); } pintaVoz();
}
async function ponVoz(t = 0) {
  const a = VZ.a, n = ++VZ.n, id = VZ.id, c = clipV(id); VZ.fin = false; VZ.espera = 0;
  if (VZ.puesto === id && !a.error) { salta(t); corre(); }
  else { a.pause(); VZ.puesto = null; try { const b = await traeVoz(c[0]); if (n !== VZ.n) return; if (VZ.u) URL.revokeObjectURL(VZ.u); VZ.u = URL.createObjectURL(new Blob([b.slice(c[4], c[5])], { type: 'audio/mpeg' })); VZ.puesto = id; VZ.t0 = t; a.src = VZ.u; VZ.mal.delete(id); corre(); } catch (e) { if (n === VZ.n) falloVoz(); return; } }
  const m = navigator.mediaSession; if (m && W.MediaMetadata) try { m.metadata = new MediaMetadata({ title: $('#cuerpo h2')?.textContent || tema.titulo, artist: tema.titulo }); } catch { }
  const s = clipV(vk(sigVoz())); if (s && s[0] !== c[0]) traeVoz(s[0]).catch(() => { });
}
/* la lectura de cómo se hace: la de la pieza, o la de su interior, que es la misma para todas las que lo usan */
const clipHecho = p => { const a = vk('h-' + p.id); if (clipV(a)) return a; const b = !p.hecho && p.interior ? '~' + p.interior + '/h' : null; return b && clipV(b) ? b : null; };
function corre() { const a = VZ.a; a.playbackRate = VZ.vel; a.play()?.catch(e => { if (e.name !== 'AbortError') pintaVoz(); }); }
const sigVoz = () => E.modo === 'piezas' && E.sel && vl(VZ.id) === 'p-' + E.sel && clipHecho(P[E.sel]) ? clipHecho(P[E.sel]) : E.modo === 'explica' ? 'c-' + (E.cap + 1) : E.modo === 'arma' ? 's-' + (E.paso + 1) : E.modo === 'piezas' && E.sel ? 'p-' + (L[L.indexOf(P[E.sel]) + 1]?.id) : '';
function calla() { clearTimeout(VZ.t); if (!VZ.a) return; VZ.n++; VZ.id = null; VZ.sec = null; VZ.a.pause(); pintaVoz(); marcaVoz(); }
function tocaVoz(si = !suena()) { if (!VZ.a) return; clearTimeout(VZ.t); if (!si) { VZ.n++; return VZ.a.pause(); } if (!clipV(VZ.id)) return; VZ.hasta = 0; VZ.empezo = true; if (VZ.fin || VZ.puesto !== VZ.id) ponVoz(VZ.fin ? 0 : VZ.espera); else corre(); pintaVoz(); }
/* cada instante: qué sección va leyendo, y si ya acabó; en "Funciona" la voz va pasando los pasos del modelo */
function sigueVoz() {
  const a = VZ.a, c = clipV(VZ.id); if (!c || !VZ.on || VZ.puesto !== VZ.id || !a.readyState || a.seeking || VZ.t0) return; const t = vaEn(); if (!a.paused && VZ.hasta > 0 && t >= VZ.hasta - .14) { VZ.hasta = -1; a.pause(); }
  let s = null; for (const m of c[2]) if (t >= m[1] - .06) s = m[0]; if (VZ.fin || VZ.hasta < 0 || (a.paused && t < .05)) s = null;
  if (s !== VZ.sec) { const sigo = leeALaVista(); VZ.sec = s; if (s != null && E.modo === 'funciona' && VZ.id === vk('f-' + E.fun) && /^\d+$/.test(s) && +s !== E.fpaso) { VZ.dentro = true; try { ponFun(E.fun, +s); } finally { VZ.dentro = false; } } marcaVoz(sigo); } avanceVoz();
}
function acabaVoz() {
  if (!VZ.id || VZ.puesto !== VZ.id) return; VZ.fin = true; VZ.sec = null; marcaVoz(); pintaVoz(); const m = E.modo, id = VZ.id; if (VZ.on && m === 'piezas' && E.sel && vl(id) === 'p-' + E.sel) { const h = clipHecho(P[E.sel]); if (h) { VZ.t = setTimeout(() => { if (VZ.id === id && E.modo === m) habla(h); }, 350); return; } }
  if (!VZ.on || !VZ.sigue[m] || !/^([cpfs]-|h(-|$))/.test(vl(id))) return;
  VZ.t = setTimeout(() => { if (VZ.id !== id || E.modo !== m) return; if (m === 'explica') { if (E.cap < tema.recorrido.length - 1) ponCap(E.cap + 1); } else if (m === 'arma') { if (E.paso < tema.pasos.length - 1) ponPaso(E.paso + 1); } else if (m === 'piezas') { const q = listaVis(), i = q.findIndex(p => p.id === E.sel); if (i >= 0 && i < q.length - 1) elige(q[i + 1].id); } else { const i = F.findIndex(f => f.id === E.fun); if (i >= 0 && i < F.length - 1) ponFun(F[i + 1].id); } }, 700);
}
let tocoPanel = 0;
/* baja el panel con la lectura solo si la persona iba viendo lo que se lee; si se movió a otra parte, no la regresa */
function leeALaVista() { const c = $('#cuerpo'), e = c?.querySelector('.lee'); if (!e) return true; const r = e.getBoundingClientRect(), b = c.getBoundingClientRect(); return r.bottom > b.top + 10 && r.top < b.bottom - 10; }
function marcaVoz(baja) {
  const c = $('#cuerpo'); if (!c) return; let q = null; for (const e of c.querySelectorAll('[data-l]')) { const si = VZ.sec != null && e.dataset.l === String(VZ.sec) && !(E.modo === 'funciona' && VZ.id === vk('i-funciona')); e.classList.toggle('lee', si); if (si) q = e; }
  if (baja && q && performance.now() - tocoPanel > 1500) { const r = q.getBoundingClientRect(), b = c.getBoundingClientRect(); if (r.top < b.top + 4 || r.bottom > b.bottom - 8) c.scrollTo({ top: c.scrollTop + r.top - b.top - (r.height > b.height - 50 ? 8 : 34), behavior: QUIETO || PRUEBA ? 'auto' : 'smooth' }); }
}
const mmss = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
function avanceVoz() { const r = $('#voz input'), c = clipV(VZ.id); if (!r || !c || performance.now() - VZ.arr < 400) return; const d = c[1], t = lim(VZ.fin ? d : vaEn(), 0, d); r.value = t / d * 1000; r.style.setProperty('--q', t / d * 100 + '%'); $('#voz output').textContent = mmss(Math.max(0, d - t)); }
function pintaVoz() {
  const b = $('#bvoz'), v = $('#voz'); if (!b) return; b.hidden = !hayVoz(); if (b.hidden) return; b.innerHTML = ic(VZ.on ? 'voz' : 'mudo'); b.setAttribute('aria-pressed', VZ.on); b.setAttribute('aria-label', VZ.on ? 'Quitar la voz' : 'Poner la voz');
  const c = VZ.on && VZ.empezo && clipV(VZ.id), ya = v.hidden; v.hidden = !c; if (c) { const s = suena(), k = [s, VZ.vel, VZ.sigue[E.modo], VZ.mal.has(VZ.id)].join(); if (v.dataset.k !== k) { v.dataset.k = k; v.innerHTML = bt('vtoca', ic(s ? 'pausa' : 'play', 1), `aria-label="${s ? 'Pausar la voz' : 'Escuchar'}"`, 'cuadro') + (VZ.mal.has(VZ.id) ? '<span class="nota">No cargó la voz. Tócala otra vez.</span>' : rango('data-s="voz"', 0, 1000, 1, 0, 'Avance de la voz') + '<output></output>') + bt('vvel', num(VZ.vel) + 'x', 'aria-label="Velocidad de la voz"') + bt('vsig', 'Seguido', `aria-pressed="${!!VZ.sigue[E.modo]}" title="Al acabar sigue con lo que viene"`); } avanceVoz(); } if (ya !== v.hidden) mide();
}

/* ============ Interfaz ============ */
const IC = { voz: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11', mudo: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5', separar: 'M12 9V3m0 0L9 6m3-3 3 3M12 15v6m0 0 3-3m-3 3-3-3M9 12H3m0 0 3-3m-3 3 3 3M15 12h6m0 0-3-3m3 3-3 3', rayos: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0', corte: 'M12 3v18M5 6h4v12H5zM15 6h4M15 10h4M15 14h4M15 18h4', nombres: 'M4 5h9l7 7-7 7H4zM8.5 12h.01', medidas: 'M3 16 16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2', centrar: 'M12 3v4M12 17v4M3 12h4M17 12h4M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0', play: 'M7 4.5v15l12-7.5z', pausa: 'M7 5h3v14H7zM14 5h3v14h-3z', ant: 'M15 5l-7 7 7 7', sig: 'M9 5l7 7-7 7', cerrar: 'M6 6l12 12M18 6L6 18', lista: 'M4 6h16M4 12h16M4 18h16', pantalla: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', quitar: 'M5 12h14', poner: 'M5 12h14M12 5v14', dentro: 'M4 8.5V5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-3M2.5 12H14M10.5 8.5 14 12l-3.5 3.5', solo: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM9.5 12a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0' };
const ic = (n, f) => `<svg viewBox="0 0 24 24" aria-hidden="true"${f ? ' class="lleno"' : ''}><path d="${IC[n]}"/></svg>`;
const MODOS = () => [['explica', 'Explícame', tema.recorrido?.length], ['piezas', tema.nombrePiezas || (PILA.length ? 'Qué trae' : 'Piezas'), 1], ['funciona', tema.nombreFunciona || (PILA.length ? 'Cómo trabaja' : 'Funciona'), F.length || tema.controles?.length], ['arma', tema.nombrePasos || (PILA.length ? 'Cómo se hace' : 'Se arma'), tema.pasos?.length]].filter(m => m[2]);
function haceUI() {
  AC.set(tema.acento || '#ff8a4c'); const b = $('#app');
  b.innerHTML = `<header><button id="sale" type="button" hidden></button><h1></h1><button id="estado" type="button"></button><button id="bvoz" type="button" hidden></button></header>
<div id="etiquetas" aria-hidden="true"></div><p id="aviso" role="status"></p>
<div id="barra"><div id="escala" hidden aria-hidden="true"></div><div id="ajuste" hidden></div><div id="vistas" role="toolbar" aria-label="Cómo ver el modelo"></div></div>
<section id="panel" aria-label="Explicación"><nav role="tablist"></nav><button id="asa" type="button" aria-label="Agrandar o achicar el panel"></button><div id="voz" hidden></div><div id="cuerpo"></div></section>`;
  if (!tema.recorrido?.length) E.modo = 'piezas';
  marco(); traeVistas();
  b.addEventListener('click', clic); b.addEventListener('input', mueveControl); manos(); asa();
  addEventListener('resize', () => { mide(); toca(8); }); new ResizeObserver(() => { mide(); toca(8); }).observe($('#panel'));
  creaVoz(); for (const e of ['wheel', 'touchmove', 'pointerdown']) $('#cuerpo').addEventListener(e, () => { tocoPanel = performance.now(); }, { passive: true }); if (E.modo === 'explica') ponCap(0); else pinta(); pintaVoz();
}
/* lo que cambia al entrar o salir de una pieza: título, camino de regreso, pestañas y botones */
function marco() {
  const d = PILA.length, t = PILA[d - 1]?.m.tema, si = v => !(tema.sin || []).includes(v); $('#sale').hidden = !d; $('#sale').innerHTML = ic('ant'); $('#sale').setAttribute('aria-label', d ? 'Regresar a ' + t.titulo : 'Regresar'); D.body.classList.toggle('dentro', !!d);
  $('h1').innerHTML = (d ? `<small>${PILA.map((g, i) => `<button type="button" data-a="sube" data-n="${d - i}">${esc(g.m.tema.corto || g.m.tema.titulo)}</button>`).join('<i>›</i>')}</small>` : '') + esc(tema.titulo);
  $('#panel nav').innerHTML = MODOS().map(m => `<button role="tab" type="button" data-m="${m[0]}">${esc(m[1])}</button>`).join('');
  $('#vistas').innerHTML = [['sep', 'separar', 'Separar'], ['xray', 'rayos', 'Rayos X'], ['corte', 'corte', 'Corte'], ['nombres', 'nombres', 'Nombres'], ...(tema.cotas?.length ? [['cotas', 'medidas', 'Medidas']] : []), ['centrar', 'centrar', 'Centrar']].filter(v => si(v[0])).map(v => `<button type="button" data-v="${v[0]}">${ic(v[1])}${v[2]}</button>`).join('');
}
function asa() { const a = $('#asa'), p = $('#panel'); let y0 = 0, h0 = 0, m = 0; a.addEventListener('pointerdown', e => { y0 = e.clientY; h0 = p.offsetHeight; m = 0; a.setPointerCapture(e.pointerId); }); a.addEventListener('pointermove', e => { if (!h0) return; const d = y0 - e.clientY; m = Math.max(m, Math.abs(d)); if (m > 6) { p.dataset.alto = d > 0 ? 'alto' : 'bajo'; } }); a.addEventListener('pointerup', () => { if (m <= 6) p.dataset.alto = p.dataset.alto === 'alto' ? 'bajo' : p.dataset.alto === 'bajo' ? '' : 'alto'; h0 = 0; }); a.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p.dataset.alto = p.dataset.alto === 'alto' ? '' : 'alto'; } }); }
let tAv = 0; function aviso(t) { const a = $('#aviso'); if (!a) return; a.textContent = t; a.className = 've'; clearTimeout(tAv); tAv = setTimeout(() => { a.className = ''; }, 3600); }
function mide() {
  const r = { width: lienzo.clientWidth, height: lienzo.clientHeight }; AN = Math.max(1, r.width); AL = Math.max(1, r.height); const tope = Math.min(devicePixelRatio || 1, 2); if (!mide.t) { mide.t = 1; dprA = LIG() ? Math.min(1.35, tope) : tope; } const d = fina ? tope : Math.min(dprA, tope); uDpr.value = d; uPx.value = 1.7 * d; if (R.getPixelRatio() !== d) R.setPixelRatio(d); const z = R.getSize(new T.Vector2()); if (z.x !== AN || z.y !== AL) R.setSize(AN, AL, false); uAlto.value = AL * d; contM.uniforms.r.value.set(AN * d, AL * d);
  if (CL.on) { const ba = $('#barra'), lado = CL.vd.V.pie && AL > 140; ba.classList.toggle('lado', lado); const b = (lado ? $('#ajuste') : ba).offsetHeight || 0;   /* en el teléfono los botones van a los lados, para que la figura use todo lo alto */
    libre = lado ? { x: 47, y: 15, w: AN - 94, h: Math.max(80, AL - 15 - (b ? b + 12 : 9)) } : { x: 0, y: 14, w: AN, h: Math.max(80, AL - 14 - b * .62) }; CL.vd.arriba.style.height = $('header').offsetHeight + 'px'; return toca(); }
  const X0 = lienzo.offsetLeft, Y0 = lienzo.offsetTop, pw = $('#panel').offsetWidth, pa = { left: $('#panel').offsetLeft, right: $('#panel').offsetLeft + pw, width: pw }, b0 = $('#barra').getBoundingClientRect(), ba = { top: b0.top - Y0 }, he = $('header').getBoundingClientRect(), lado = pw < AN * .7; const y = Math.max(12, he.bottom + 4 - Y0);   /* medidas dentro del cuadro de la figura */
  if (pa.left >= X0 + AN - 14 && !D.body.classList.contains('foto')) { libre = { x: 0, y, w: AN, h: Math.max(90, ba.top - y - 6) }; return toca(); }
  libre = D.body.classList.contains('foto') ? { x: 0, y: 0, w: AN, h: AL } : lado ? { x: pa.left > AN / 2 ? 0 : pa.right, y, w: AN - pa.width - 20, h: ba.top - y - 6 } : { x: 0, y, w: AN, h: Math.max(90, ba.top - y - 4) }; toca();
}
function clic(e) {
  if (e.target.closest('.vd-ver,.fo')) return; const b = e.target.closest('button'); if (!b) return; const d = b.dataset; E.girando = false; abreVoz(); if (b.id === 'bvoz') return apagaVoz(); if (b.id === 'sale') return sale();
  if (d.m) return cambia(d.m); if (d.p) return elige(d.p); if (b.id === 'estado') return cambia(MODOS().some(m => m[0] === 'funciona') ? 'funciona' : 'piezas');
  if (d.v) { if (d.v === 'sep') { E.sep = E.sep > 0 ? 0 : .7; if (E.sep) E.marcha = false; } else if (d.v === 'corte') { E.corte = E.corte > 0 ? 0 : .5; ponCorte(); } else if (d.v === 'centrar') { limpiaVista(); E.sep = 0; E.corte = 0; E.xray = false; E.aisla = null; E.grupo = null; ponCorte(); pinta(); actua(); mide(); return vuela(encuadre([caja0], tema.vista?.[0] ?? 35, tema.vista?.[1] ?? 18)); } else E[d.v] = !E[d.v]; pinta(); actua(); mide(); if (d.v === 'sep') encuadra(); return; }
  if (d.eje) { E.ejeCorte = (E.ejeCorte + 1) % 3; ponCorte(); return pinta(); }
  const A = { entra: () => entra(d.id), sube: () => sale(+d.n), irpaso: () => { cambia('arma', true); ponPaso(+d.i); }, quita: () => quita(d.id), solo: () => { E.solo = !E.solo; E.foco = false; pinta(); actua(); }, marcha: () => marcha(!E.marcha), suelta, regresa, ant: () => avanza(-1), sig: () => avanza(1), auto: () => { autoPaso = !autoPaso; tPaso = 2.2; if (autoPaso && E.paso >= tema.pasos.length - 1) ponPaso(0, true), autoPaso = true; pinta(); }, autof: () => { if (vozManda()) return tocaVoz(); autoFun = !autoFun; irPaso = autoFun; tFun = 2; if (autoFun && E.fpaso >= (Fi[E.fun].pasos || []).length - 1) ponFun(E.fun, 0); pinta(); }, grupo: () => aisla(d.id || null), fun: () => ponFun(d.id), fpaso: () => { autoFun = false; ponFun(E.fun, +d.i); }, funs: () => { E.fun = null; limpiaVista(); E.aisla = null; pinta(); actua(); mide(); encuadra(); }, vel: () => { E.vel = +d.x; pinta(); }, op: () => { S.c[d.id] = d.x; pinta(); actua(); }, si: () => { S.c[d.id] = !S.c[d.id]; pinta(); actua(); }, cap: () => ponCap(+d.i), lee: () => CL.va ? callaCL() : leeCL(0), gira: () => CL.vd.gira(1), vtoca: () => tocaVoz(), vempieza: () => { VZ.on = VZ.empezo = true; guardaVoz(); habla('c-' + E.cap); pinta(); }, vcallado: () => { VZ.on = false; VZ.empezo = true; guardaVoz(); ponCap(E.cap + 1); }, vvel: () => { const V1 = [1, 1.25, 1.5, .85]; VZ.vel = V1[(V1.indexOf(VZ.vel) + 1) % 4]; VZ.a.playbackRate = VZ.vel; guardaVoz(); pintaVoz(); }, vsig: () => { VZ.sigue[E.modo] = !VZ.sigue[E.modo]; guardaVoz(); if (VZ.sigue[E.modo] && VZ.fin) acabaVoz(); pintaVoz(); }, pantalla: () => { D.fullscreenElement ? D.exitFullscreen() : D.documentElement.requestFullscreen?.().catch(() => { }); } };
  if (d.a && A[d.a]) A[d.a]();
}
function apagaVoz() { VZ.on = !VZ.on; VZ.empezo = true; guardaVoz(); if (VZ.on) { if (!VZ.id) VZ.id = vk(E.modo === 'explica' ? 'c-' + E.cap : E.modo === 'arma' ? 's-' + E.paso : E.sel ? 'p-' + E.sel : E.fun ? 'f-' + E.fun : PILA.length ? 'i-piezas' : null); tocaVoz(true); } else { clearTimeout(VZ.t); VZ.n++; VZ.a.pause(); VZ.sec = null; marcaVoz(); } pintaVoz(); pinta(); }
function mueveControl(e) { const i = e.target, d = i.dataset; i.style.setProperty('--q', (i.value - i.min) / (i.max - i.min) * 100 + '%'); if (d.s === 'sep') { E.sep = +i.value / 100; if (E.sep > .04) E.marcha = false; actua(); clearTimeout(mueveControl.t); mueveControl.t = setTimeout(() => encuadra(), 220); } else if (d.s === 'corte') { E.corte = Math.max(.001, +i.value / 100); ponCorte(); } else if (d.s === 'paso') ponPaso(+i.value); else if (d.s === 'voz') { const c = clipV(VZ.id); VZ.arr = performance.now(); VZ.hasta = 0; if (c && VZ.puesto === VZ.id) salta(i.value / 1000 * c[1]); else VZ.espera = i.value / 1000 * (c?.[1] || 0); } else if (d.c) { S.c[d.c] = +i.value; const c = tema.controles.find(c => c.id === d.c); const o = $(`output[data-c="${d.c}"]`); if (o) o.textContent = num(S.c[d.c], c.unidad); memo = null; actua(); } }
const num = (x, u = '') => (typeof x === 'number' ? (Math.abs(x) >= 100 ? Math.round(x) : Math.round(x * 10) / 10).toLocaleString('es-MX') : x) + (u ? (u === '%' || u === '°' ? '' : ' ') + u : '');
const rango = (at, min, max, paso, v, et) => `<input type="range" ${at} min="${min}" max="${max}" step="${paso}" value="${v}" aria-label="${esc(et)}" style="--q:${(v - min) / (max - min) * 100}%">`;
const bt = (a, t, ex = '', cl = '') => `<button type="button" data-a="${a}" ${ex} class="${cl}">${t}</button>`;
function pinta() {
  if (!$('#cuerpo')) return; ajustaCL(); D.body.dataset.modo = E.modo;
  for (const b of D.querySelectorAll('[data-m]')) b.setAttribute('aria-selected', b.dataset.m === E.modo);
  for (const b of D.querySelectorAll('[data-v]')) b.setAttribute('aria-pressed', b.dataset.v === 'centrar' ? 'false' : !!(b.dataset.v === 'sep' ? E.sep > 0 : b.dataset.v === 'corte' ? E.corte > 0 : E[b.dataset.v]));
  const aj = $('#ajuste'), H = []; if (E.sep > 0) H.push(`<label>Separar${rango('data-s="sep"', 0, 100, 1, Math.round(E.sep * 100), 'Separar las piezas')}</label>`); if (E.corte > 0) H.push(`<label>Cortar${rango('data-s="corte"', 0, 100, 1, Math.round(E.corte * 100), 'Mover el corte')}</label><button type="button" data-eje="1">${['A lo largo', 'De frente', 'Desde arriba'][E.ejeCorte]}</button>`); aj.hidden = !H.length; if (aj.dataset.k !== [E.sep > 0, E.corte > 0, E.ejeCorte].join()) { aj.innerHTML = H.join(''); aj.dataset.k = [E.sep > 0, E.corte > 0, E.ejeCorte].join(); }
  const c = $('#cuerpo'), antes = c.dataset.k, k = [E.modo, E.sel, E.fun, E.grupo, E.modo === 'arma' && E.paso, E.modo === 'explica' && E.cap].join(); const y = c.scrollTop, sigue = E.modo === 'funciona' && E.fun && antes === k && (irPaso || pasoALaVista(c)); if (CL.on) pintaCL(); c.innerHTML = CL.on ? '' : ({ explica: uiExplica, piezas: uiPiezas, funciona: uiFunciona, arma: uiArma })[E.modo](); c.dataset.k = k; c.scrollTop = antes === k ? y : 0; if (sigue && !pasoALaVista(c)) { const a = c.querySelector(PASO_ON); if (a) c.scrollTop += a.getBoundingClientRect().top - c.getBoundingClientRect().top - 44; } irPaso = false; marcaVoz(); pintaMedidores(0, true);
}
/* ============ Explícame en tres cuadros de vidrio: la figura, el texto y fotos reales (../vidrio.js) ============
   Es la misma pantalla de las clases. El lienzo, los nombres y los botones se mudan al primer cuadro y regresan al salir. Sin vidrio.js la página sigue como antes. */
const CL = { on: false, vd: null, k: '', va: false, n: 0, w: -1, av: false, t: null, ts: 0 };
const cabeCL = () => !!W.VIDRIO && E.modo === 'explica' && !PILA.length && !PRUEBA && !D.body.classList.contains('foto');
const oracionesCL = t => (String(t).replace(/\s+/g, ' ').trim().match(/(?:[^.!?]|\.(?=[\dªº]))+[.!?]+["»”)]?|(?:[^.!?]|\.(?=[\dªº]))+$/g) || []).map(x => x.trim()).filter(Boolean);
function creaCL() {
  const I = W.VIDRIO.IC, vd = CL.vd = W.VIDRIO.crear($('#app'), { id: 'explica', figura: .55, reloj: () => CL.va ? palabraCL() : null, alTocar: tocaCL, cada: avanceCL, alMedir: () => { if (!CL.on) return; mide(); toca(8); const e = CL.enc; if (listo && e && CL.cam && !CL.mano && E.modo === 'explica' && Math.max(Math.abs(libre.w / e[0] - 1), Math.abs(libre.h / e[1] - 1)) > .04) vuela(CL.cam(), .6); } });   // cambió el tamaño del cuadro: se vuelve a encuadrar, si nadie ha movido el 3D
  vd.abajo.innerHTML = `<div class="vd-mando"><div class="vd-pasos"></div><div class="vd-fila"><button class="vd-b" type="button" data-a="ant" aria-label="Anterior">${I.ant}<span>Anterior</span></button><button class="vd-play" type="button" data-a="lee"></button><button class="vd-b" type="button" data-a="sig" aria-label="Siguiente"><span>Siguiente</span>${I.sig}</button></div></div><nav role="tablist"></nav>`;
  const g = D.createElement('button'); g.type = 'button'; g.id = 'giraCL'; g.className = 'vd-b'; g.dataset.a = 'gira'; g.setAttribute('aria-label', 'Mover los cuadros'); g.title = 'Cambiar los cuadros de lugar'; g.innerHTML = I.gira + '<span>Mover</span>'; $('header').appendChild(g);
  addEventListener('pagehide', callaCL); return vd;
}
function ajustaCL() {
  const si = cabeCL(); if (si === CL.on) return; const b = D.body, h = $('header'), e = $('#etiquetas'), ba = $('#barra'); CL.on = si; b.classList.toggle('tres', si); centrado = false;
  if (si) { const vd = CL.vd || creaCL(); CL.k = ''; vd.abajo.querySelector('nav').innerHTML = MODOS().map(m => `<button role="tab" type="button" data-m="${m[0]}">${esc(m[1])}</button>`).join(''); vd.figura.append(lienzo, e, ba); vd.abre(); }
  else { callaCL(); CL.vd.cierra(); b.insertBefore(lienzo, $('#app')); h.after(e); $('#app').insertBefore(ba, $('#panel')); }
  mide();
}
function pintaCL() {
  const C = tema.recorrido, c = C[E.cap], vd = CL.vd, k = tema.titulo + E.cap; if (CL.k === k) return; const iba = CL.va; callaCL(); CL.k = k;
  vd.ponTexto(c.titulo, (E.cap + 1) + ' / ' + C.length, [{ p: oracionesCL(c.texto) }, ...(c.lista || []).map(x => ({ c: 'pto', p: oracionesCL(x) }))]); if (E.cap === C.length - 1) vd.leer.insertAdjacentHTML('beforeend', `<div class="pieCL">${pieUI(true)}</div>`);
  for (const x of [vd.leer, vd.leer.previousElementSibling]) { x.classList.remove('llega'); void x.offsetWidth; x.classList.add('llega'); }
  const T1 = W.EXPO.temaFotos, id = (location.pathname.match(/([^/]+)\.html$/) || [])[1], q = T1 && T1.c[id] && T1.c[id][E.cap]; vd.ponFotos((q || []).map(([f, w]) => ({ ...T1.f[f], k: w })));
  const p = vd.abajo.querySelector('.vd-pasos'); if (p.childElementCount !== C.length) p.innerHTML = C.map((x, i) => `<button type="button" data-a="cap" data-i="${i}" aria-label="${esc((i + 1) + '. ' + x.titulo)}"><i><u></u></i></button>`).join('');
  vd.abajo.querySelector('[data-a=ant]').disabled = !E.cap; vd.abajo.querySelector('[data-a=sig]').disabled = E.cap >= C.length - 1; botonCL(); if (iba) leeCL(0); else alistaCL();
}
function botonCL() { const b = CL.vd && CL.vd.abajo.querySelector('.vd-play'); if (!b) return; b.hidden = !W.speechSynthesis && !VG.c; b.innerHTML = (CL.va ? W.VIDRIO.IC.pausa : W.VIDRIO.IC.play) + `<span>${CL.va ? 'Pausa' : 'Escuchar'}</span>`; b.setAttribute('aria-label', CL.va ? 'Pausa' : 'Escuchar'); CL.vd.leyendo(CL.va); }
function avanceCL() { const N = CL.vd.V.W.length || 1; CL.vd.abajo.querySelectorAll('.vd-pasos u').forEach((u, i) => { const v = i < E.cap ? 1 : i > E.cap ? 0 : lim((CL.vd.V.w + 1) / N, 0, 1); if (u._v !== v) { u._v = v; u.style.transform = `scaleX(${v.toFixed(3)})`; } }); }
/* tocar una palabra: se levanta su foto; si está leyendo, sigue desde ahí */
function tocaCL(w, s) { const vd = CL.vd; if (CL.va) return leeCL(CL.T ? w : vd.V.S.indexOf(s)); vd.palabra(w); const g = (vd.V.gat || []).find(x => vd.V.S[x[0]] === s); if (g) vd.muestra(g[1], w); }
/* la voz grabada: voz/<página>.json trae de cada capítulo [mp3, segundo en que empieza, segundo en que acaba, [centésimas de cada palabra, cada una desde la anterior]] */
const VG = { c: null, el: null, f: '', mal: false };
{ const id = (location.pathname.match(/([^/]+)\.html$/) || [])[1]; if (id && !PRUEBA) fetch(`voz/${id}.json`).then(r => (r.ok ? r.json() : null)).then(d => { VG.c = d && d.c; if (CL.on) { botonCL(); alistaCL(); } }).catch(() => { }); }
const grabadaCL = () => { const g = VG.c && !VG.mal && VG.c[E.cap]; return g && CL.vd && g[3].length === CL.vd.V.W.length ? g : null; };
function alistaCL() { const g = grabadaCL(); if (!g || CL.va) return; if (!VG.el) { VG.el = new Audio(); VG.el.preload = 'auto'; } if (VG.f !== g[0]) { VG.f = g[0]; VG.el.src = 'voz/' + g[0]; } }   // el audio del capítulo baja antes, para que arranque al tocar
function finCL(n) { CL.va = false; botonCL(); if (E.cap < tema.recorrido.length - 1) CL.tt = setTimeout(() => { if (n === CL.n && CL.on) { ponCap(E.cap + 1); leeCL(0); } }, 700); }
function leeGrabada(g, ini) {
  callaCL(); alistaCL(); const n = CL.n, el = VG.el; let a = 0; const T1 = g[3].map(x => (a += x) / 100), en = ini > 0 ? Math.max(g[1], T1[ini] - .05) : g[1]; CL.va = true; CL.T = T1; CL.ta = -1; botonCL();
  const falla = () => { if (n !== CL.n) return; VG.mal = true; callaCL(); leeCL(ini); };   // si el audio no se puede tocar, lee la voz del aparato
  const va = () => {
    if (n !== CL.n) return; try { el.currentTime = en; } catch { }
    el.play().then(() => { if (n !== CL.n) return; clearInterval(CL.tic); CL.tic = setInterval(() => { if (n !== CL.n) return; if (el.currentTime >= g[2] - .03 || el.ended) { clearInterval(CL.tic); el.pause(); CL.T = null; finCL(n); } }, 40); }).catch(e => { if (e.name !== 'AbortError') falla(); });
  };
  el.onerror = falla; if (el.readyState >= 1) va(); else { el.addEventListener('loadedmetadata', va, { once: true }); el.load(); }
}
/* sin grabación la lee la voz del aparato, oración por oración; ella avisa en qué palabra va y, si no avisa, se calcula por lo largo de las palabras */
const vozCL = () => { const n = v => (/es-MX/i.test(v.lang) ? 60 : /es-(US|419)/i.test(v.lang) ? 45 : /es-ES/i.test(v.lang) ? 20 : 10) + (/natural|neural|online|premium|enhanced|mejorad/i.test(v.name) ? 40 : 0) + (/google/i.test(v.name) ? 18 : 0) + (/paulina|dalia|jorge|sabina|m[oó]nica|helena|elvira/i.test(v.name) ? 12 : 0); return W.speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)).sort((a, b) => n(b) - n(a))[0]; };
const dichoCL = w => w.replace('≈', 'cerca de ').replace('×', 'por').replace('₂', '2').replace('⁺', ' más');
function leeCL(ini) {
  if (!CL.on) return; const g = grabadaCL(); if (g) return leeGrabada(g, ini);
  const SS = W.speechSynthesis; if (!SS) return; callaCL(); const V1 = CL.vd.V, n = CL.n, T1 = [], v = vozCL(); CL.va = true; botonCL();
  V1.W.forEach((x, i) => { if (i < ini) return; const t = T1[T1.length - 1], w = dichoCL(x.textContent); if (t && V1.S[i] === t.s) { t.c.push(t.x.length + 1); t.x += ' ' + w; } else T1.push({ i, s: V1.S[i], x: w, c: [0] }); });
  let k = 0; const sigue = () => {
    if (n !== CL.n) return; if (k >= T1.length) return finCL(n);
    const t = T1[k++], u = new SpeechSynthesisUtterance(t.x); u.lang = v?.lang || 'es-MX'; if (v) try { u.voice = v; } catch { } u.onstart = () => { if (n === CL.n) { CL.t = t; CL.w = t.i; CL.ts = performance.now(); } };
    u.onboundary = e => { if (n !== CL.n || (e.name && e.name !== 'word')) return; CL.av = true; let j = 0; while (j + 1 < t.c.length && t.c[j + 1] <= e.charIndex) j++; CL.t = t; CL.w = t.i + j; }; u.onend = sigue; u.onerror = e => { if (n !== CL.n || /interrupted|canceled/.test(e.error)) return; callaCL(); aviso('Este aparato no tiene voz para leer en español.'); };
    CL.u = u; SS.speak(u); clearTimeout(CL.tt); CL.tt = setTimeout(() => { if (n === CL.n && CL.t !== t) { callaCL(); aviso('Este aparato no tiene voz para leer en español.'); } }, 5000);
  }; sigue();
}
function palabraCL() {
  if (CL.T) { const T1 = CL.T, el = VG.el, now = performance.now(); let t = el.currentTime; if (t !== CL.ta) { CL.ta = t; CL.tp = now; } else if (!el.paused) t += Math.min(.25, (now - CL.tp) / 1000); if (t < T1[0] - .05) return -1; let i = 0, j = T1.length - 1; while (i < j) { const m = (i + j + 1) >> 1; if (T1[m] <= t + .03) i = m; else j = m - 1; } return i; }
  const t = CL.t; if (!t) return null; if (CL.av) return CL.w; let r = performance.now() - CL.ts, j = 0; for (; j < t.c.length - 1; j++) { r -= 120 + 62 * (t.c[j + 1] - t.c[j]); if (r < 0) break; } return t.i + j; }
function callaCL() { CL.n++; clearTimeout(CL.tt); clearInterval(CL.tic); CL.t = CL.T = null; try { VG.el?.pause(); } catch { } const iba = CL.va; CL.va = false; try { W.speechSynthesis?.cancel(); } catch { } if (iba) botonCL(); }
const pieUI = si => (tema.nota ? `<p class="nota pie">${esc(tema.nota)}</p>` : '') + (si && tema.fuentes?.length ? `<h3>De dónde sale</h3><ul class="fuentes">${tema.fuentes.map(f => `<li>${f[1] ? `<a href="${esc(f[1])}" target="_blank" rel="noopener">${esc(f[0])}</a>` : esc(f[0])}</li>`).join('')}</ul>` : '');
const quitadasUI = () => E.quitadas.size ? `<div class="fuera"><span>Quitadas:</span>${[...E.quitadas].map(id => bt('quita', esc(P[id].nombre) + ic('poner'), `data-id="${id}" title="Regresar"`)).join('')}${E.quitadas.size > 1 ? bt('regresa', 'Regresar todo') : ''}</div>` : '';
function uiExplica() {
  const C = tema.recorrido, c = C[E.cap]; return `<div class="pista" role="group" aria-label="Capítulos">${C.map((x, i) => `<button type="button" data-a="cap" data-i="${i}" aria-label="${esc(x.titulo)}" aria-current="${i === E.cap}"${i < E.cap ? ' class="ya"' : ''}></button>`).join('')}</div><h2>${esc(c.titulo)}</h2><p data-l="t">${esc(c.texto)}</p>${c.lista ? `<ul>${c.lista.map((x, i) => `<li data-l="l${i}">${esc(x)}</li>`).join('')}</ul>` : ''}<div class="fila">${hayVoz() && VZ.on && !VZ.empezo ? bt('vempieza', ic('voz') + 'Empezar con voz', '', 'fuerte') + (C.length > 1 ? bt('vcallado', 'Sin voz') : '') + '</div>' + pieUI(false) : `${bt('ant', ic('ant') + 'Atrás', E.cap ? '' : 'disabled')}${E.cap < C.length - 1 ? bt('sig', (E.cap || VZ.empezo ? 'Siguiente' : 'Empezar') + ic('sig'), '', 'fuerte') : `<button type="button" data-m="piezas" class="fuerte">Ver las piezas</button>`}${D.fullscreenEnabled ? bt('pantalla', ic('pantalla'), 'aria-label="Pantalla completa"', 'cuadro') : ''}</div>${pieUI(E.cap === C.length - 1)}`}`;
}
function uiPiezas() {
  const p = P[E.sel]; if (!p) {
    const Lg = PILA.length && !G.length ? [{ q: L.filter(p => !p.temporal), nombre: 'Toca cada cosa para verla' }, { q: L.filter(p => p.temporal), nombre: tema.nombreHerramientas || 'Con qué se hace' }].filter(g => g.q.length) : G.length ? G : [{ id: undefined, nombre: 'Piezas' }]; const vi = L.filter(q => vistas.has(q.id)).length;
    const ado = PILA.length ? `${tema.aumento ? `<div class="cab"><span>${esc(tema.aumento)}</span></div>` : ''}${tema.que ? `<p data-l="que">${esc(tema.que)}</p>` : ''}${tema.pasos?.length ? `<button type="button" data-m="arma" class="fuerte">${ic('lista')}${esc(tema.botonPasos || 'Ver cómo se hace')}</button>` : ''}${hechoUI(tema.hecho, !!tema.pasos?.length)}` : '';
    return `${ado || `<p class="nota">Toca una pieza en el modelo o en la lista. Llevas <b>${vi} de ${L.length}</b>.</p>`}${G.length > 1 ? `<div class="grupos">${bt('grupo', 'Todo', `aria-pressed="${!E.grupo}"`)}${G.map(g => bt('grupo', esc(g.nombre), `data-id="${g.id}" aria-pressed="${E.grupo === g.id}"`)).join('')}</div>` : ''}${quitadasUI()}${Lg.filter(g => !E.grupo || g.id === E.grupo).map(g => { const q = g.q || L.filter(p => !G.length || p.grupo === g.id); const pf = (p, n = 0) => { let d = 0; for (let x = p.pa; x; x = x.pa) d++; return d; }; return `<h3>${esc(g.nombre)}</h3><ol class="lista">${q.map(p => `<li style="--s:${pf(p)}"><button type="button" data-p="${p.id}" class="${vistas.has(p.id) ? 'vista' : ''}${E.quitadas.has(p.id) ? ' sin' : ''}"><b>${g.q ? g.q.indexOf(p) + 1 : p.n}</b>${esc(p.nombre)}</button></li>`).join('')}</ol>`; }).join('')}${pieUI(true)}`;
  }
  const g = G.find(g => g.id === p.grupo), qt = E.quitadas.has(p.id), ro = F.filter(f => dependeDe(f, p)), ni = interiorDe(p); const bloque = (l, t, x, cl = '') => x ? `<div class="${cl}" data-l="${l}"><h3>${esc(t)}</h3><p>${esc(x)}</p></div>` : '', ro0 = { para: 'Para qué sirve', como: 'Cómo funciona', sin: 'Si la quitas', falla: 'Si falla', sinella: 'Así queda sin ella', ...tema.rotulos, ...g?.rotulos, ...p.rotulos };
  const he = PILA.length ? L.filter(q => !!q.temporal === !!p.temporal) : L; return `<div class="cab"><span><b>${he.indexOf(p) + 1}</b> de ${he.length}${PILA.length && p.temporal ? ' · ' + esc(tema.nombreHerramientas || 'Para hacerlo') : g ? ' · ' + esc(g.nombre) : ''}</span><span class="par">${bt('ant', ic('ant'), 'aria-label="Pieza anterior"', 'cuadro')}${bt('sig', ic('sig'), 'aria-label="Pieza siguiente"', 'cuadro')}${bt('suelta', ic('cerrar'), 'aria-label="Cerrar"', 'cuadro')}</span></div><h2>${esc(p.nombre)}</h2><p data-l="que">${esc(p.que)}</p>${ni ? bt('entra', ic('dentro') + `<span>Ver por dentro<small>${ni.n} ${ni.n === 1 ? 'cosa' : 'cosas'}${ni.pasos ? ' y ' + esc((ni.nombrePasos || 'cómo se hace').replace(/^./, c => c.toLowerCase())) : ''}</small></span>`, `data-id="${p.id}"`, 'fuerte entra') : ''}
<div class="fila">${PILA.length && p.temporal ? (pp => pp < 0 ? '' : bt('irpaso', ic('lista') + esc(tema.botonPaso || 'Ver en su paso'), `data-i="${pp}"`, 'fuerte'))((tema.pasos || []).findIndex(s => (s.entra || []).includes(p.id))) : `${bt('quita', qt ? ic('poner') + 'Regresar' : ic('quitar') + 'Quitar', `data-id="${p.id}" aria-pressed="${qt}"`, ni ? '' : 'fuerte')}${bt('solo', ic('solo') + 'Sola', `aria-pressed="${E.solo}"`)}${F.length || tema.simular ? bt('marcha', ic(E.marcha ? 'pausa' : 'play', 1) + (E.marcha ? 'Parar' : 'Funcionar'), `aria-pressed="${E.marcha}"`) : ''}`}</div>
${qt ? `<div class="mal" data-l="sin"><h3>${esc(ro0.sinella)}</h3><p>${esc(p.sin)}</p>${cadena()}</div>` : ''}<div class="datos">${bloque('para', ro0.para, p.para)}${bloque('como', ro0.como, p.como)}${qt ? '' : bloque('sin', ro0.sin, p.sin, 'ojo')}${bloque('falla', ro0.falla, p.falla, 'ojo')}</div>${hechoUI(hechoDe(p))}
${p.datos?.length ? `<dl data-l="datos">${p.datos.map(d => `<div><dt>${esc(d[0])}</dt><dd>${esc(d[1])}</dd></div>`).join('')}</dl>` : ''}${p.incluye?.length ? `<div data-l="incluye"><h3>Incluye</h3><p>${esc(p.incluye.join(', '))}.</p></div>` : ''}${p.hijas?.length ? `<h3>Lleva adentro</h3><div class="grupos">${p.hijas.map(q => `<button type="button" data-p="${q.id}">${esc(q.nombre)}</button>`).join('')}</div>` : ''}${ro.length ? `<h3>Trabaja en</h3><div class="grupos">${ro.map(f => bt('fun', esc(f.nombre), `data-id="${f.id}"`)).join('')}</div>` : ''}`;
}
/* De qué está hecho y cómo se hace: { mezcla: [[qué, cuánto, 'unidad', '#color'], ...], nota, pide, pasos: ['...'], titulo, tituloPasos, tituloPide } */
function hechoUI(h, sinPasos) {
  if (!h) return ''; const m = h.mezcla || [], tot = m.reduce((a, x) => a + (+x[1] || 0), 0) || 1, C = ['#c9ab7c', '#8f959b', '#7fb2d6', '#d98d5f', '#a8c48a', '#b79ad0', '#e6dfcf', '#7a6a58'], col = i => m[i][3] || C[i % C.length];
  return `<div class="hecho">${m.length ? `<div data-l="hm"><h3>${esc(h.titulo || 'De qué está hecho')}</h3><div class="barra" aria-hidden="true">${m.map((x, i) => `<i style="flex:${Math.max((+x[1] || 0) / tot, .012)};background:${col(i)}"></i>`).join('')}</div><ul>${m.map((x, i) => `<li><i style="background:${col(i)}"></i><span>${esc(x[0])}</span><b>${esc(x[2] === '%' || !x[2] ? num(x[1]) + (x[2] || '') : x[2].replace('#', num(x[1])))}</b></li>`).join('')}</ul>${h.nota ? `<p class="nota">${esc(h.nota)}</p>` : ''}</div>` : ''}${h.pide ? `<div data-l="hp"><h3>${esc(h.tituloPide || 'Cómo se pide')}</h3><p>${esc(h.pide)}</p></div>` : ''}${h.pasos?.length && !sinPasos ? `<div><h3>${esc(h.tituloPasos || 'Cómo se hace')}</h3><ol>${h.pasos.map((x, i) => `<li data-l="h${i}">${esc(x)}</li>`).join('')}</ol></div>` : ''}</div>`;
}
function dependeDe(f, p, v = new Set()) { if (v.has(f.id)) return false; v.add(f.id); return (f.necesita || []).some(n => String(n).split('|').some(x => x === p.id)) || (f.pasos || []).some(s => [].concat(s[0] || []).includes(p.id)); }
function cadena() { const m = F.filter(f => !funciona(f)); return m.length ? `<ul>${m.map(f => `<li>${esc(f.falla || f.nombre)}</li>`).join('')}</ul>` : ''; }
function controlUI(c) { const v = S.c[c.id]; if (c.tipo === 'si') return bt('si', esc(c.nombre), `data-id="${c.id}" aria-pressed="${!!v}"`); if (c.opciones) return `<div class="ops${(c.nombre + c.opciones.join('')).length > 24 || c.opciones.length > 4 ? ' larga' : ''}" role="group" aria-label="${esc(c.nombre)}"><span>${esc(c.nombre)}</span>${c.opciones.map(o => bt('op', esc(o), `data-id="${c.id}" data-x="${esc(o)}" aria-pressed="${v === o}"`)).join('')}</div>`; return `<label class="des"><span>${esc(c.nombre)}</span><output data-c="${c.id}">${num(v, c.unidad)}</output>${rango(`data-c="${c.id}"`, c.min ?? 0, c.max ?? 100, c.paso ?? 1, v, c.nombre)}</label>`; }
/* en "Paso a paso" el panel sigue al paso que se explica, pero solo si la persona lo estaba viendo (si bajó a mover un control, no la regresa) */
const PASO_ON = '.pasos [aria-current="true"]', pasoALaVista = c => { const a = c.querySelector(PASO_ON); if (!a) return false; const q = a.getBoundingClientRect(), b = c.getBoundingClientRect(); return q.top > b.top - 6 && q.bottom < b.bottom + 6; };
function uiFunciona() {
  const C = tema.controles || [], f = Fi[E.fun], si = C.filter(c => c.tipo === 'si'), ot = C.filter(c => c.tipo !== 'si'); const mando = `<div class="fila">${bt('marcha', ic(E.marcha ? 'pausa' : 'play', 1) + (E.marcha ? 'Parar' : 'Funcionar'), `aria-pressed="${E.marcha}"`, 'fuerte')}<div class="ops vel" role="group" aria-label="Velocidad">${[[.15, 'Muy lento'], [.4, 'Lento'], [1, 'Normal']].map(v => bt('vel', v[1], `data-x="${v[0]}" aria-pressed="${E.vel === v[0]}"`)).join('')}</div></div>`;
  const med = tema.medidores?.length ? `<div class="med">${tema.medidores.map((m, i) => `<div data-i="${i}"><span>${esc(m.nombre)}</span><b></b><i><u></u></i></div>`).join('')}</div>` : ''; const con = `${ot.map(controlUI).join('')}${si.length ? `<div class="grupos">${si.map(controlUI).join('')}</div>` : ''}`;
  if (f) { const ps = f.pasos || [], ok = funciona(f); const usa = C.filter(c => (f.controles || Object.keys(f.pon || {})).includes(c.id)); return `<div class="cab"><button type="button" data-a="funs">${ic('ant')}Todas</button><span class="${ok ? 'ok' : 'no'}">${ok ? 'Funciona' : 'No funciona'}</span></div><h2>${esc(f.nombre)}</h2>${f.que ? `<p data-l="t">${esc(f.que)}</p>` : ''}${ok ? '' : `<div class="mal"><p>${esc(f.falla || '')}</p><p>${esc(porque(f).join(' → '))}</p></div>`}<ol class="pasos">${ps.map((s, i) => `<li data-l="${i}"><button type="button" data-a="fpaso" data-i="${i}" aria-current="${i === E.fpaso}"><b>${i + 1}</b><span>${esc(s[1])}</span></button></li>`).join('')}</ol><div class="fila">${ps.length > 1 && !(hayVoz() && VZ.on && VZ.empezo) ? bt('autof', ic(autoFun ? 'pausa' : 'play', 1) + (autoFun ? 'Parar' : 'Paso a paso'), '', 'fuerte') : ''}${bt('marcha', E.marcha ? 'Congelar' : 'Mover', `aria-pressed="${E.marcha}"`)}<div class="ops vel">${[[.15, 'Muy lento'], [1, 'Normal']].map(v => bt('vel', v[1], `data-x="${v[0]}" aria-pressed="${E.vel === v[0]}"`)).join('')}</div></div>${usa.map(controlUI).join('')}${med}<h3>Prueba a quitar</h3><div class="grupos">${[...new Set([...(f.necesita || []).flatMap(n => String(n).split('|')).filter(x => P[x]), ...ps.flatMap(s => [].concat(s[0] || []))])].slice(0, 10).map(id => bt('quita', esc(P[id].nombre), `data-id="${id}" aria-pressed="${E.quitadas.has(id)}"`)).join('')}</div>`; }
  return `${mando}${con}${med}${quitadasUI()}${tema.prueba?.length ? `<h3>Quita algo y mira qué pasa</h3><div class="grupos">${tema.prueba.map(id => P[id] ? bt('quita', esc(P[id].nombre), `data-id="${id}" aria-pressed="${E.quitadas.has(id)}"`) : '').join('')}</div>` : ''}<h3>Cómo funciona cada cosa</h3><ul class="funs">${F.map(f => { const ok = funciona(f); return `<li>${bt('fun', `<i class="${ok ? 'ok' : 'no'}"></i><span>${esc(f.nombre)}${ok ? '' : `<small>${esc(porque(f)[0] || f.falla || '')}</small>`}</span>${ic('sig')}`, `data-id="${f.id}"`)}</li>`; }).join('')}</ul>`;
}
function uiArma() {
  const T1 = tema.pasos, s = T1[Math.max(0, E.paso)], n = T1.length; return `<div class="cab"><span>Paso <b>${E.paso + 1}</b> de ${n}</span>${s.tiempo ? `<span>${esc(s.tiempo)}</span>` : ''}</div><h2>${esc(s.nombre)}</h2><p data-l="t">${esc(s.texto)}</p>${s.ojo ? `<div class="ojo" data-l="ojo"><h3>Cuida esto</h3><p>${esc(s.ojo)}</p></div>` : ''}${n > 1 ? rango('data-s="paso"', 0, n - 1, 1, E.paso, 'Paso') : ''}<div class="fila">${bt('ant', ic('ant') + 'Atrás', E.paso ? '' : 'disabled')}${bt('sig', 'Siguiente' + ic('sig'), E.paso < n - 1 ? '' : 'disabled', 'fuerte')}${hayVoz() && VZ.on && VZ.empezo ? '' : bt('auto', ic(autoPaso ? 'pausa' : 'play', 1) + (autoPaso ? 'Parar' : 'Solo'), `aria-pressed="${autoPaso}" aria-label="Avanzar solo"`)}</div>${s.entra?.length ? `<h3>Entra en este paso</h3><div class="grupos">${s.entra.map(id => P[id] ? `<button type="button" data-p="${id}">${esc(P[id].nombre)}</button>` : '').join('')}</div>` : ''}`;
}
function pintaEstado() { const e = $('#estado'); if (!e) return; memo = null; const m = F.filter(f => !funciona(f)); let r = null; if (tema.estado) try { r = tema.estado(S); } catch (x) { falla('estado', x); } const ok = E.modo === 'arma' && E.paso < tema.pasos.length - 1 || (r ? r.ok : !m.length); const ar = E.modo === 'arma' && E.paso < tema.pasos.length - 1; const t = ar ? 'Armando' : r ? r.texto : m.length ? textoFalla() : E.marcha ? 'Funcionando' : 'Completo'; if (e.dataset.k !== ok + t) { e.dataset.k = ok + t; e.className = ok ? 'ok' : 'no'; e.innerHTML = '<i></i>' + esc(t); } }
let tMed = 0; function pintaMedidores(dt, ya) { tMed += dt; if (!ya && tMed < .12) return; tMed = 0; if (listo && !ya) pintaEstado(); const c = D.querySelectorAll('.med>div'); c.forEach(q => { const m = tema.medidores[+q.dataset.i]; if (!m) return; let v = 0; try { v = m.valor(S); } catch (e) { falla('medidor ' + m.nombre, e); } const k = typeof v === 'number' ? lim((v - (m.min ?? 0)) / ((m.max ?? 100) - (m.min ?? 0)), 0, 1) : 0; q.children[1].textContent = num(v, m.unidad); q.querySelector('u').style.width = k * 100 + '%'; q.className = typeof v === 'number' && ((m.peligro != null && v >= m.peligro) || (m.bajo != null && v <= m.bajo)) ? 'alto' : ''; }); }

/* ayudas sueltas para tema.js: banda o cadena alrededor de poleas, y curva suave por puntos */
W.EXPO.correa = P => {
  const o = [], m = P.length, pts = []; for (let i = 0; i < m; i++) { const A = P[i], B = P[(i + 1) % m], dx = B[0] - A[0], dy = B[1] - A[1], s1 = A[3] ?? 1, s2 = B[3] ?? 1; o.push({ a: Math.atan2(dy, dx) - Math.acos(lim((s1 * A[2] - s2 * B[2]) / Math.hypot(dx, dy), -1, 1)), s: s1, A }); }
  for (let i = 0; i < m; i++) { const A = o[i].A, s = o[i].s, g = s < 0 ? Math.PI : 0, a0 = o[(i + m - 1) % m].a + g; let a1 = o[i].a + g; while (s > 0 && a1 < a0 - 1e-6) a1 += 6.283185; while (s < 0 && a1 > a0 + 1e-6) a1 -= 6.283185; if (Math.abs(a1 - a0) > 6.263) a1 = a0; const q = Math.max(2, Math.ceil(Math.abs(a1 - a0) / .22)); for (let j = 0; j <= q; j++) { const t = a0 + (a1 - a0) * j / q; pts.push([A[0] + A[2] * Math.cos(t), A[1] + A[2] * Math.sin(t)]); } } return pts;
};
W.EXPO.curva = P => { const Q = [...P].sort((a, b) => a[0] - b[0]), n = Q.length; return x => { if (x <= Q[0][0]) return Q[0][1]; if (x >= Q[n - 1][0]) return Q[n - 1][1]; let i = 1; while (Q[i][0] < x) i++; const a = Q[Math.max(i - 2, 0)], b = Q[i - 1], c = Q[i], d = Q[Math.min(i + 1, n - 1)], w = c[0] - b[0], t = (x - b[0]) / w, m1 = (c[1] - a[1]) / (c[0] - a[0]) * w, m2 = (d[1] - b[1]) / (d[0] - b[0]) * w, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * b[1] + (t3 - 2 * t2 + t) * m1 + (3 * t2 - 2 * t3) * c[1] + (t3 - t2) * m2; }; };

/* formas suaves para h.organico: funciones de distancia f(x,y,z), negativo = adentro */
const gira3 = g => { const m = new T.Matrix4().makeRotationFromEuler(new T.Euler(...(g || [0, 0, 0]))).transpose().elements; return [m[0], m[4], m[8], m[1], m[5], m[9], m[2], m[6], m[10]]; };
W.EXPO.forma = {
  bola(c, r, g) { const [a, b, d] = c; if (typeof r === 'number') return (x, y, z) => Math.hypot(x - a, y - b, z - d) - r; const [p, q, s] = r, m = g ? gira3(g) : null; return (x, y, z) => { x -= a; y -= b; z -= d; if (m) { const X = m[0] * x + m[1] * y + m[2] * z, Y = m[3] * x + m[4] * y + m[5] * z; z = m[6] * x + m[7] * y + m[8] * z; x = X; y = Y; } const k0 = Math.hypot(x / p, y / q, z / s), k1 = Math.hypot(x / p / p, y / q / q, z / s / s); return k1 > 1e-9 ? k0 * (k0 - 1) / k1 : -Math.min(p, q, s); }; },
  /* capsula: tubo de a a b con radio r1 -> r2. huso: igual, pero gordo en medio (músculos); o = { r1, r2, medio, aplana: [dirección, cuánto] } */
  capsula(a, b, r1, r2 = r1) { const [x0, y0, z0] = a, u = b[0] - x0, v = b[1] - y0, w = b[2] - z0, l = u * u + v * v + w * w || 1e-9; return (x, y, z) => { x -= x0; y -= y0; z -= z0; const t = lim((x * u + y * v + z * w) / l, 0, 1); return Math.hypot(x - u * t, y - v * t, z - w * t) - (r1 + (r2 - r1) * t); }; },
  huso(a, b, r, o = {}) { const [x0, y0, z0] = a, u = b[0] - x0, v = b[1] - y0, w = b[2] - z0, l = u * u + v * v + w * w || 1e-9, r1 = o.r1 ?? r * .3, r2 = o.r2 ?? r * .3, md = o.medio ?? .5, ap = o.aplana, n = ap ? V(...ap[0]).normalize() : null, k = ap ? 1 / ap[1] - 1 : 0; return (x, y, z) => { x -= x0; y -= y0; z -= z0; const t = lim((x * u + y * v + z * w) / l, 0, 1); x -= u * t; y -= v * t; z -= w * t; let f = 1; if (n) { const d = x * n.x + y * n.y + z * n.z; x += n.x * d * k; y += n.y * d * k; z += n.z * d * k; f = ap[1]; } const q = t < md ? t / md : (1 - t) / (1 - md), e = t < md ? r1 : r2; return (Math.hypot(x, y, z) - (e + (r - e) * Math.sin(q * 1.5708))) * (n ? .5 + .5 * f : 1); }; },
  caja(c, m, r = 0, g) { const [a, b, d] = c, p = m[0] - r, q = m[1] - r, s = m[2] - r, M = g ? gira3(g) : null; return (x, y, z) => { x -= a; y -= b; z -= d; if (M) { const X = M[0] * x + M[1] * y + M[2] * z, Y = M[3] * x + M[4] * y + M[5] * z; z = M[6] * x + M[7] * y + M[8] * z; x = X; y = Y; } x = Math.abs(x) - p; y = Math.abs(y) - q; z = Math.abs(z) - s; return Math.hypot(Math.max(x, 0), Math.max(y, 0), Math.max(z, 0)) + Math.min(Math.max(x, y, z), 0) - r; }; },
  plano(n, d) { const [a, b, c] = V(...n).normalize().toArray(); return (x, y, z) => a * x + b * y + c * z - d; },
  une(k, ...f) { f = f.flat(9); const n = f.length; return (x, y, z) => { let d = f[0](x, y, z); for (let i = 1; i < n; i++) { const e = f[i](x, y, z), q = k - Math.abs(d - e); d = Math.min(d, e) - (q > 0 ? q * q / (4 * k) : 0); } return d; }; },
  resta(k, a, ...b) { b = b.flat(9); return (x, y, z) => { let d = a(x, y, z); for (const g of b) { const e = -g(x, y, z), q = k - Math.abs(d - e); d = Math.max(d, e) + (q > 0 ? q * q / (4 * k) : 0); } return d; }; },
  corta(k, ...f) { f = f.flat(9); return (x, y, z) => { let d = f[0](x, y, z); for (let i = 1; i < f.length; i++) { const e = f[i](x, y, z), q = k - Math.abs(d - e); d = Math.max(d, e) + (q > 0 ? q * q / (4 * k) : 0); } return d; }; },
  espejo(f, eje = 'x') { return eje === 'x' ? (x, y, z) => f(Math.abs(x), y, z) : eje === 'y' ? (x, y, z) => f(x, Math.abs(y), z) : (x, y, z) => f(x, y, Math.abs(z)); },
  mueve(f, p, g) { const M = gira3(g), [a, b, c] = p; return (x, y, z) => { x -= a; y -= b; z -= c; return f(M[0] * x + M[1] * y + M[2] * z, M[3] * x + M[4] * y + M[5] * z, M[6] * x + M[7] * y + M[8] * z); }; },
  cascara(f, g) { return (x, y, z) => Math.abs(f(x, y, z)) - g; }, infla(f, g) { return (x, y, z) => f(x, y, z) - g; }
};

/* ============ Para el revisor ============ */
W.expo = { cl: () => CL, vozg: () => VG,
  get listo() { return listo && !fotosPend; }, errores, get tema() { return tema; }, E, S, K,
  avanza(s = 1, paso = 1 / 30) { for (let t = 0; t < s - 1e-6; t += paso) tic(paso); dibuja(); },
  limpia() { semilla = 7; E.quitadas.clear(); limpiaVista(); Object.assign(E, { sel: null, xray: false, corte: 0, sep: 0, nombres: false, cotas: false, marcha: false, vel: 1, aisla: null, grupo: null, fun: null, girando: false, ver: null }); autoPaso = autoFun = false; ponCorte(); if (E.modo === 'arma') { E.paso = S.paso = -1; } E.modo = 'piezas'; L.forEach(p => { p.enPaso = true; p.recien = false; p.k = p.ap = 1; if (p.ar < 1 && p.arma) p.arma(p.raiz, 1, S); p.ar = 1; }); F.forEach(f => { f.q = 1; }); S.t = 0; S.m = 0; S.v = {}; escena.traverse(o => o.userData.reinicia?.()); reControla(); L.forEach(p => { if (!va(p)) p.k = 0; }); if (tema.inicio) tema.inicio(S); pinta(); actua(); mide(); Object.assign(K, encuadre([caja0], tema.vista?.[0] ?? 35, tema.vista?.[1] ?? 18)); this.avanza(.5); },
  get tapa() { return TAPA; }, get R() { return R; }, entra, sale, interiorDe: id => interiorDe(P[id]), get dentro() { return PILA.map(g => g.de); }, get mundo() { return MP; }, get voz() { return VZ; }, habla, tocaVoz, vozEn: salta, vaEn, elige, suelta, quita, regresa, marcha, aisla, cambia, ponPaso, ponCap, ponFun, dibuja, mide, encuadra, pinta, actua, ponCorte,
  piezas: () => L.map(p => ({ id: p.id, n: p.n, tri: p.mallas.reduce((s, m) => s + (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3 * (m.isInstancedMesh ? m.count : 1), 0), mallas: p.mallas.length, caja: p.bb.isEmpty() ? null : [...p.bb.min.toArray(), ...p.bb.max.toArray()], mal: p.mallas.some(m => { const a = m.geometry.attributes.position.array; for (let i = 0; i < a.length; i += 7) if (!isFinite(a[i])) return true; return false; }) })),
  info: () => { R.info.autoReset = true; dibuja(); return { dibujos: R.info.render.calls, triangulos: R.info.render.triangles, texturas: R.info.memory.textures, geometrias: R.info.memory.geometries }; },
  area(id, op = .5, w = 130) { const fam = new Set(descend(P[id]).map(p => p.n)), h = Math.round(w * AL / AN), cristal = p => p.mallas.length && p.mallas.every(m => [].concat(m.material).every(x => (x.userData.b?.o ?? x.opacity) < .45)), b = pasaID(w, h, null, p => p.op * kEf(p) > op && (fam.has(p.n) || !cristal(p))); let n = 0; for (let i = 0; i < w * h; i++) if (fam.has(idEn(b, i))) n++; return n / (w * h * (libre.w * libre.h) / (AN * AL)); },
  firma(sin = []) { const s = new Set(sin), r = {}; const f = x => Math.round(x * 2e3 / RAD); const una = (o, g) => { const a = []; const inv = g.matrixWorld.clone().invert(), m = new T.Matrix4(); o.traverse(q => { if (!q.isMesh && !q.isPoints && !q.isLine) return; let v = true; for (let z = q; z && z !== g; z = z.parent) if (!z.visible) { v = false; break; } if (!v) { a.push('x'); return; } m.multiplyMatrices(inv, q.matrixWorld); const M = q.material; let k = m.elements.map(f).join() + '|' + (M.color ? M.color.getHexString() : '') + (M.emissive && !M.userData.de ? M.emissive.getHexString() : '') + Math.round((M.userData.alfa ?? 1) * 40) + (q.geometry.drawRange.count) + (q.geometry.userData.k || ''); if (q.isInstancedMesh) { let z = 0; const e = q.instanceMatrix.array; for (let i = 0; i < Math.min(e.length, q.count * 16); i++) z = (z * 31 + f(e[i])) | 0; k += '#' + z + ',' + q.count; } if (q.isPoints) { let z = 0; const e = q.geometry.attributes.k.array; for (const x of e) z += x > 0 ? 1 : 0; k += '*' + z; } a.push(k); }); return a.join(';'); }; escena.updateMatrixWorld(); r.todo = todo.matrix.elements.map(f).join(); for (const p of L) if (!s.has(p.id) && presente(p)) r[p.id] = una(p.o, p.g); for (const e of EF) r['efecto:' + e.id] = e.g.visible ? una(e.g, e.g) : 'x'; return r; },
  punto(id) { const fam = new Set(descend(P[id]).map(p => p.n)), w = 160, h = Math.round(w * AL / AN), b = pasaID(w, h, null, p => p.op * kEf(p) > .5); let m = null, mv = -1; const es = (x, y) => x >= 0 && y >= 0 && x < w && y < h && fam.has(idEn(b, (h - 1 - y) * w + x)); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (es(x, y)) { const X = (x + .5) / w * AN, Y = (y + .5) / h * AL; if (X < libre.x + 6 || X > libre.x + libre.w - 6 || Y < libre.y + 6 || Y > libre.y + libre.h - 6) continue; let v = 0; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) v += es(x + i, y + j); if (v > mv) { mv = v; m = [X, Y]; } } return m; },
  descend: id => descend(P[id]).map(p => p.id), libre: () => libre, funcionan: () => { memo = null; return Object.fromEntries(F.map(f => [f.id, funciona(f)])); },
  pixeles() { dibuja(); const g = R.getContext(), w = g.drawingBufferWidth, h = g.drawingBufferHeight, b = new Uint8Array(w * h * 4); g.readPixels(0, 0, w, h, g.RGBA, g.UNSIGNED_BYTE, b); return b; }
};
})();
