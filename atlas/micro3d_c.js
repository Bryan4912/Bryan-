/* Atlas 3D scenes, part C: embryology, hemostasis, microbiology, autonomic system, pharmacology, spinal pathways, ear, diagnostic tests. */
(() => {
const S = window.ATLAS_MICRO3D.scenes;
const PI = Math.PI;

// ---------- primera semana ----------
S['primera-semana'] = { cap: 'Primera semana en 3D: el ovocito sale del ovario, las fimbrias lo atrapan y es fecundado en la ampolla de la trompa (día 0). El cigoto se divide mientras viaja: 2 células, mórula y blastocisto (día 5). En los días 6 a 7 se implanta en la pared posterior del útero.',
  build(K) {
    const ova = K.ell([0.9, 0.6, 0.6], '#f3c1b4', [-6.2, -0.6, 0]);
    const tube = K.curve([[-5.0, 0.6, 0], [-3.6, 1.6, 0.2], [-1.6, 1.8, 0.1], [0.4, 1.3, 0], [2.2, 0.8, 0], [3.4, 0.5, 0]]);
    K.tube(tube, 0.5, '#e9a3b0', { op: 0.3, seg: 160 });
    const fim = K.group([-5.2, 0.4, 0]); for (let i = 0; i < 9; i++) { const a = i * 0.7; K.cone(0.1, 0.6, '#e48fa0', [Math.cos(a) * 0.45, -0.3 + Math.sin(a) * 0.1, Math.sin(a) * 0.45], { parent: fim, rot: [0, 0, PI + Math.cos(a) * 0.5] }); }
    const ut = K.group([5.6, -0.6, 0]); K.ell([2.2, 2.7, 1.5], '#f3c4cf', [0, 0, 0], { parent: ut, op: 0.35 }); K.ell([1.6, 2.1, 0.9], '#e9a3b8', [0, 0.1, 0], { parent: ut, op: 0.35 }); K.cyl(0.6, 0.5, 1.4, '#f3c4cf', [0.3, -3.0, 0], { parent: ut, op: 0.5 });
    const stage = (u, n, kind) => { const g = K.group(); tube.getPointAt(u, g.position);
      if (kind === 'zig') { K.sph(0.32, '#fff4f0', [0, 0, 0], { parent: g, op: 0.85 }); K.sph(0.08, '#7a62c4', [-0.08, 0, 0.1], { parent: g }); K.sph(0.08, '#3d6dc4', [0.1, 0, 0.1], { parent: g }); }
      else if (kind === 'bla') { K.sph(0.42, '#fff4f0', [0, 0, 0], { parent: g, op: 0.45 }); K.sph(0.2, '#c97a63', [-0.2, 0.12, 0], { parent: g }); }
      else for (let k = 0; k < n; k++) { const a = k * 2.4, b = (k * 0.9) % PI, r = n > 2 ? 0.2 : 0.14; K.sph(n > 8 ? 0.13 : n > 2 ? 0.17 : 0.22, '#f3b9a6', [Math.sin(b) * Math.cos(a) * r, Math.cos(b) * r, Math.sin(b) * Math.sin(a) * r], { parent: g }); }
      return g; };
    const z = stage(0.22, 1, 'zig'), s2 = stage(0.4, 2), s8 = stage(0.56, 8), mo = stage(0.72, 16), bl = stage(0.94, 0, 'bla');
    const imp = K.group([6.9, 0.2, -0.6]); K.sph(0.42, '#fff4f0', [0, 0, 0], { parent: imp, op: 0.6 }); K.sph(0.2, '#c97a63', [-0.15, 0.1, 0], { parent: imp }); for (let i = 0; i < 6; i++) K.cone(0.08, 0.35, '#c4718c', [0.35, Math.cos(i) * 0.25, Math.sin(i) * 0.25], { parent: imp, rot: [0, 0, -PI / 2] });
    const oo = K.group(); K.sph(0.3, '#fff0e0', [0, 0, 0], { parent: oo }); for (let i = 0; i < 14; i++) { const a = i * 2.4, b = (i * 0.7) % PI; K.sph(0.07, '#f2c79a', [Math.sin(b) * Math.cos(a) * 0.4, Math.cos(b) * 0.4, Math.sin(b) * Math.sin(a) * 0.4], { parent: oo }); }
    const ovp = K.curve([[-6.0, -0.1, 0.2], [-5.6, 0.3, 0.2], [-5.0, 0.6, 0], [-4.2, 1.2, 0.1]]);
    K.on((t) => ovp.getPointAt(Math.min(1, (t / 4) % 1.2), oo.position));
    const back = K.curve([[3.0, 0.6, 0.1], [1.0, 1.25, 0.15], [-1.4, 1.75, 0.15], [-3.0, 1.55, 0.2]]);
    K.flow(back, 6, () => { const g = K.group(); K.ell([0.07, 0.05, 0.05], '#f5f5f5', [0, 0, 0], { parent: g }); K.cyl(0.012, 0.012, 0.35, '#f5f5f5', [0.2, 0, 0], { parent: g, rot: [0, 0, PI / 2] }); return g; }, 5);
    K.label('Ovario', [-6.2, -1.5, 0], { glow: ova, kw: ['ovario', 'folicul'] });
    K.label('Fimbrias', [-5.4, -0.25, 0.5], { glow: fim, kw: ['fimbria'] });
    K.label('Ampolla: fecundación', [-2.6, 2.6, 0], { glow: z, kw: ['ampolla', 'fecunda', 'espermatozoide'] });
    K.label('Cigoto (día 0)', [-2.6, 0.9, 0.4], { glow: z, kw: ['cigoto', 'pronucleo'] });
    K.label('2 células (día 1 a 2)', [-0.8, 2.6, 0.2], { glow: s2, kw: ['dos celula', 'segmentacion', 'blastomera'] });
    K.label('8 células (día 3)', [0.6, 0.45, 0.3], { glow: s8, kw: ['ocho celula'] });
    K.label('Mórula (día 3 a 4)', [2.0, 1.6, 0.3], { glow: mo, kw: ['morula'] });
    K.label('Blastocisto (día 5)', [3.4, -0.4, 0.4], { glow: bl, kw: ['blastocisto', 'trofoblasto', 'masa celular interna'] });
    K.label('Implantación (día 6 a 7)', [6.9, 1.0, -0.4], { glow: imp, kw: ['implanta', 'pared posterior'] });
    K.label('Útero', [5.4, -2.3, 1.2], { glow: ut, kw: ['utero', 'endometrio'] });
    return { d: 16.5, th: 0.12, ph: 1.32, t: [0.3, 0.3, 0] };
  } };

// ---------- segunda semana ----------
S.bilaminar = { cap: 'Segunda semana en 3D, la semana de los dos: el trofoblasto se divide en citotrofoblasto y sincitiotrofoblasto, que invade el endometrio y produce hCG; el embrioblasto forma un disco de dos capas, epiblasto e hipoblasto; y aparecen dos cavidades, la amniótica y el saco vitelino.',
  build(K) {
    K.box([12, 7, 0.6], '#f3d3d9', [0, 0, -3], { op: 0.5 });
    const syn = K.ico(2.6, '#c4718c', [0, 0, 0], { detail: 2, flat: true, op: 0.35 });
    const cyt = K.sph(2.15, '#f0b9c8', [0, 0, 0], { phi: 1.45 * PI, rot: [0, 0.78 * PI, 0], op: 0.55 });
    const lac = K.group(); for (let i = 0; i < 10; i++) { const a = i * 0.63, b = 0.6 + (i % 4) * 0.5; K.sph(0.24, '#c8201f', [Math.cos(a) * Math.sin(b) * 2.45, Math.cos(b) * 2.45, -Math.abs(Math.sin(a) * Math.sin(b)) * 2.45], { parent: lac, op: 0.85 }); }
    const amn = K.sph(0.95, '#bcd8f2', [0, 0.25, 0], { theta: PI / 2, op: 0.5 });
    const epi = K.cyl(0.95, 0.95, 0.2, '#4f86d4', [0, 0.15, 0]);
    const hyp = K.cyl(0.95, 0.95, 0.16, '#f0b429', [0, -0.03, 0]);
    const yolk = K.sph(0.9, '#f6dc8a', [0, -0.95, 0], { op: 0.5 });
    K.on((t) => lac.children.forEach((m, i) => m.scale.setScalar(0.85 + 0.15 * Math.sin(t * 2 + i))));
    K.label('Sincitiotrofoblasto: produce hCG', [-2.8, 2.2, 0.6], { glow: syn, kw: ['sincitio', 'hcg', 'gonadotropina'] });
    K.label('Citotrofoblasto', [2.6, 1.7, 0.6], { glow: cyt, kw: ['citotrofoblasto'] });
    K.label('Cavidad amniótica', [0, 1.45, 0.5], { glow: amn, kw: ['amniotica', 'amnio'] });
    K.label('Epiblasto', [1.6, 0.35, 0.6], { glow: epi, kw: ['epiblasto'] });
    K.label('Hipoblasto', [-1.6, -0.1, 0.6], { glow: hyp, kw: ['hipoblasto'] });
    K.label('Saco vitelino', [0, -2.1, 0.5], { glow: yolk, kw: ['vitelino'] });
    K.label('Lagunas con sangre materna', [-2.9, -1.4, -0.6], { glow: lac, kw: ['laguna', 'sangre materna', 'uteroplacentaria', 'capilares materno'] });
    K.label('Endometrio', [4.6, -2.8, -2.6], { kw: ['endometrio'] });
    return { d: 11.5, th: 0.25, ph: 1.3, t: [0, 0, 0] };
  } };

// ---------- gastrulación ----------
S.gastrulacion = { cap: 'Tercera semana en 3D, la semana de los tres: en el disco aparece la línea primitiva con su nodo; las células del epiblasto se hunden por ella (puntos naranjas) y forman el mesodermo y el endodermo. Del nodo sale la notocorda, y a los lados del eje se forman los somitas.',
  build(K) {
    const disc = K.group([0, 1.2, 0]);
    K.ell([2.6, 0.12, 3.6], '#5b8fd8', [0, 0, 0], { parent: disc });
    const streak = K.box([0.16, 0.08, 2.2], '#1f4f9a', [0, 0.1, 1.1], { parent: disc });
    const node = K.sph(0.22, '#1f4f9a', [0, 0.12, -0.05], { parent: disc });
    const noto = K.cyl(0.1, 0.1, 2.4, '#e3404b', [0, -0.15, -1.3], { parent: disc, rot: [PI / 2, 0, 0] });
    const som = K.group(null, null, disc); for (let i = 0; i < 5; i++) [-0.55, 0.55].forEach((x) => K.box([0.35, 0.18, 0.35], '#e48a6b', [x, -0.18, -0.6 - i * 0.45], { parent: som }));
    for (let i = 0; i < 8; i++) { const side = i % 2 ? 1 : -1; K.flow([[side * 1.6, 1.4, 1.2 - (i % 4) * 0.5], [side * 0.3, 1.32, 1.0 - (i % 4) * 0.4], [0, 1.0, 1.0 - (i % 4) * 0.4], [side * 1.2, 0.85, 1.2 - (i % 4) * 0.5]], 1, () => K.sph(0.08, '#f08a3a'), 3, { phase: i / 8 }); }
    const sec = K.group([0, -2.0, 0]);
    const ec = K.box([6, 0.45, 2], '#5b8fd8', [0, 0.5, 0], { parent: sec }); const me = K.box([6, 0.45, 2], '#e3404b', [0, 0, 0], { parent: sec }); const en = K.box([6, 0.45, 2], '#f0b429', [0, -0.5, 0], { parent: sec });
    K.label('Línea primitiva', [0.9, 1.5, 2.2], { glow: streak, kw: ['linea primitiva'] });
    K.label('Nodo', [-0.6, 1.6, 0], { glow: node, kw: ['nodo'] });
    K.label('Notocorda', [0.8, 0.8, -2.2], { glow: noto, kw: ['notocorda', 'nucleo pulposo'] });
    K.label('Somitas', [-1.6, 0.9, -1.6], { glow: som, kw: ['somita', 'paraxial'] });
    K.label('Ectodermo: piel y sistema nervioso', [-3.4, -1.5, 1.0], { glow: ec, kw: ['ectodermo'] });
    K.label('Mesodermo: músculo, hueso, corazón, sangre', [-3.4, -2.0, 1.0], { glow: me, kw: ['mesodermo'] });
    K.label('Endodermo: intestino, hígado, pulmón', [-3.4, -2.5, 1.0], { glow: en, kw: ['endodermo'] });
    return { d: 14.5, th: 0.55, ph: 1.15, t: [0, -0.3, 0] };
  } };

// ---------- periodo embrionario ----------
/* cada semana sale de mezclar la forma de la semana 4 (una C con cola) y la de la 8 (cabeza grande, sin cola) */
const E4 = { p: [[0.44, 0.5, 0], [0.31, 0.8, 0], [-0.02, 0.93, 0], [-0.34, 0.66, 0], [-0.5, 0.2, 0], [-0.48, -0.3, 0], [-0.26, -0.72, 0], [0.1, -0.86, 0], [0.4, -0.68, 0], [0.5, -0.42, 0]], r: [0.13, 0.24, 0.26, 0.21, 0.2, 0.21, 0.2, 0.15, 0.09, 0.04] };
const E8 = { p: [[0.42, 0.62, 0], [0.24, 0.84, 0], [-0.04, 0.88, 0], [-0.2, 0.46, 0], [-0.24, 0.08, 0], [-0.22, -0.28, 0], [-0.13, -0.58, 0], [0.0, -0.76, 0], [0.08, -0.83, 0], [0.12, -0.86, 0]], r: [0.2, 0.42, 0.47, 0.27, 0.29, 0.31, 0.29, 0.22, 0.15, 0.1] };
const embryo = (K, x, w) => {
  const g = K.group([x, 0, 0]);
  if (w === 3) { K.ell([0.55, 0.09, 0.85], '#b9d6f0', [0, 0, 0], { parent: g }); K.ell([0.05, 0.05, 0.4], '#2a58a8', [0, 0.075, 0.1], { parent: g }); K.sph(0.07, '#2a58a8', [0, 0.085, -0.32], { parent: g }); return g; }
  const k = (w - 4) / 4, s = [0.62, 0.72, 0.84, 0.97, 1.1][w - 4], mz = (a, b) => (a + (b - a) * k) * s, P = E4.p.map((p, i) => p.map((v, q) => mz(v, E8.p[i][q]))), r = E4.r.map((v, i) => mz(v, E8.r[i])), piel = w < 6 ? '#eda983' : '#efb396';
  K.cuerpo(P, r, piel, { parent: g, seg: 90, rs: 28, plano: 0.88 });
  const rh = mz(0.25, 0.45), cx = mz(0.12, 0.1), cy = mz(0.84, 0.86);
  for (const l of [1, -1]) { K.ell([0.05 * s + 0.015 * w * 0.3, 0.05 * s + 0.015 * w * 0.3, 0.03], w < 6 ? '#6b4a3a' : '#23170f', [cx + rh * 0.5, cy, l * rh * 0.74], { parent: g }); // ojo
    if (w >= 7) { const o = K.tor(0.055 * s, 0.02 * s, piel, [cx - rh * 0.35, cy - rh * 0.55, l * rh * 0.72], { parent: g, seg: 26 }); o.rotation.y = l * 0.4; } // oreja
    if (w >= 5) { const c = [0.36, 0.62, 0.86, 1][w - 5], b = (a, d) => a.map((v, i) => v + (d[i] - v) * c), hz = l * mz(0.17, 0.25), h0 = [mz(-0.36, -0.12), mz(0.2, 0.2), hz], h1 = b(h0, [mz(-0.1, 0.12), mz(0.0, 0.02), hz * 1.35]), h2 = b(h0, [mz(0.16, 0.3), mz(0.14, 0.2), hz * 1.15]), q0 = [mz(-0.3, -0.1), mz(-0.52, -0.5), hz * 0.9], q1 = b(q0, [mz(-0.02, 0.18), mz(-0.5, -0.46), hz * 1.35]), q2 = b(q0, [mz(0.16, 0.26), mz(-0.6, -0.7), hz * 1.15]);
      const ra = s * (0.085 - 0.01 * k); K.cuerpo([h0, h1, h2], [ra * 1.05, ra * 0.92, ra * (w < 7 ? 1.15 : 0.8)], piel, { parent: g, seg: 20, rs: 14 }); K.cuerpo([q0, q1, q2], [ra * 1.15, ra, ra * (w < 7 ? 1.15 : 0.85)], piel, { parent: g, seg: 20, rs: 14 });
      if (w >= 7) for (let i = 0; i < 4; i++) for (const [o, d] of [[h2, [0.8, 0.5]], [q2, [0.9, -0.1]]]) { const e = (i - 1.5) * 0.028 * s, L = 0.07 * s * c; K.cap(0.014 * s, L, piel, [o[0] + d[0] * L * 0.9, o[1] + d[1] * L * 0.9 + e, o[2] + e * 0.6], { parent: g, rot: [0, 0, Math.atan2(d[1], d[0]) - PI / 2], seg: 10 }); } } }
  g.userData.corazon = K.sph(s * (0.17 - 0.05 * k), '#d33a37', [mz(-0.1, 0.0), mz(0.24, 0.14), s * 0.03], { parent: g }); // el corazón hace bulto al frente
  if (w < 6) for (let i = 0; i < 3; i++) for (const l of [1, -1]) K.ell([0.05 * s, 0.035 * s, 0.05 * s], piel, [mz(-0.1, 0) - i * 0.03 * s, mz(0.6, 0.5) - i * 0.085 * s, l * 0.16 * s], { parent: g, seg: 16 }); // arcos faríngeos
  K.cuerpo([[mz(-0.3, 0.02), mz(-0.22, -0.2), 0], [mz(0.05, 0.3), mz(-0.3, -0.3), 0.02], [mz(0.35, 0.5), mz(-0.16, -0.12), 0.1], [mz(0.62, 0.72), mz(-0.24, -0.24), 0.04]], [0.07 * s, 0.05 * s, 0.045 * s, 0.045 * s], '#f3d9d2', { parent: g, seg: 30, rs: 12 }); // cordón
  return g;
};
S.embrion = { cap: 'Periodo embrionario en 3D, semanas 3 a 8: el embrión se pliega en forma de C, el corazón late alrededor del día 22, se cierra el tubo neural, aparecen los brotes de los brazos y las piernas, la cara y los dedos. Al final de la semana 8 mide unos 3 cm y ya tiene forma humana. Es el periodo más sensible a los teratógenos.',
  build(K) {
    const xs = [-6.2, -3.8, -1.3, 1.3, 3.9, 6.5]; const em = [];
    xs.forEach((x, i) => { K.cyl(0.9, 1.0, 0.18, '#2c2f3a', [x, -1.3, 0]); em.push(embryo(K, x, i + 3)); });
    em.forEach((g, i) => K.on((t, dt) => (g.rotation.y = Math.sin(t * 0.6 + i) * 0.5)));
    em.slice(1).forEach((g, i) => K.on((t) => g.userData.corazon.scale.setScalar(1 + (i ? 0.1 : 0.22) * Math.max(0, Math.sin(t * 9 + i)))));
    const bar = K.box([13.6, 0.35, 0.6], '#e3404b', [0.15, -2.2, 0], { op: 0.75 });
    const names = [['Semana 3: gastrulación', ['gastrulacion', 'tercera semana']], ['Semana 4: late el corazón', ['corazon', 'late', 'dia 22', 'plega', 'tubo neural']], ['Semana 5: brotes de extremidades', ['brote', 'extremidad', 'brazo']], ['Semana 6: la cara', ['cara', 'ojo']], ['Semana 7: dedos y paladar', ['dedo', 'paladar']], ['Semana 8: forma humana, 3 cm', ['forma humana', 'semana 8', 'feto', '3 centimetro']]];
    names.forEach(([t, kw], i) => K.label(t, [xs[i], 1.9 + (i % 3) * 0.85, 0], { glow: em[i], kw }));
    K.label('Máxima sensibilidad a teratógenos', [0.15, -2.75, 0.4], { glow: bar, kw: ['teratogeno', 'vulnerable', 'sensible', 'malformacion'] });
    return { d: 17.5, th: 0.05, ph: 1.4, t: [0.15, 0.3, 0] };
  } };

// ---------- circulación fetal ----------
S.circfetal = { cap: 'Circulación fetal en 3D: la sangre oxigenada (roja) llega de la placenta por la vena umbilical, cruza el hígado por el conducto venoso, sube por la cava inferior y pasa de la aurícula derecha a la izquierda por el foramen oval. La sangre del tronco pulmonar se desvía a la aorta por el conducto arterioso, porque los pulmones no respiran. Al nacer, los tres atajos se cierran.',
  build(K) {
    const ch = (p, s, c) => K.ell(s, c, p, { op: 0.85 });
    const RA = ch([-0.7, 1.1, 0], [0.6, 0.55, 0.5], '#f3a0b4'), LA = ch([0.7, 1.15, -0.2], [0.6, 0.5, 0.5], '#f3a0b4'), RV = ch([-0.55, 0, 0.3], [0.7, 0.75, 0.55], '#e77f9c'), LV = ch([0.6, -0.05, 0], [0.72, 0.8, 0.55], '#e77f9c');
    const fo = K.tor(0.16, 0.05, '#ff4d4d', [0, 1.12, -0.1], { rot: [0, PI / 2, 0], em: '#ff4d4d', ei: 0.6 });
    const pla = K.cyl(1.6, 1.6, 0.4, '#b0405a', [0, -5.6, 0]);
    const liv = K.ell([1.4, 0.6, 0.9], '#8a5a3a', [-1.6, -2.2, 0.2], { op: 0.6 });
    const uv = K.curve([[-0.4, -5.4, 0.4], [-1.2, -4.2, 0.6], [-1.9, -2.9, 0.5], [-1.6, -2.2, 0.3]]);
    const dv = K.curve([[-1.6, -2.2, 0.3], [-1.2, -1.7, 0.2], [-1.0, -1.2, 0.1]]);
    const ivc = K.curve([[-1.0, -1.2, 0.1], [-1.0, 0.3, 0], [-0.8, 0.8, 0]]);
    const svc = K.curve([[-0.9, 3.6, 0], [-0.9, 2.2, 0], [-0.8, 1.5, 0]]);
    const pt = K.curve([[-0.4, 0.6, 0.6], [-0.2, 2.0, 0.6], [0.2, 2.7, 0.4], [0.7, 2.9, 0.2]]);
    const da = K.curve([[0.7, 2.9, 0.2], [1.3, 3.1, 0], [1.8, 3.0, -0.2]]);
    const ao = K.curve([[0.6, 0.6, -0.1], [0.4, 2.2, 0], [0.9, 3.5, -0.2], [1.8, 3.0, -0.2], [2.2, 1.5, -0.3], [2.3, -2.0, -0.3], [2.0, -3.8, 0.0], [0.6, -5.3, 0.3]]);
    const tUV = K.tube(uv, 0.16, '#e3404b'), tDV = K.tube(dv, 0.15, '#ff4d4d', { em: '#ff2020', ei: 0.35 }), tIVC = K.tube(ivc, 0.2, '#d6506e'), tSVC = K.tube(svc, 0.2, '#8a3a9a');
    const tPT = K.tube(pt, 0.2, '#a24d86'), tDA = K.tube(da, 0.16, '#ff4d4d', { em: '#ff2020', ei: 0.35 }), tAO = K.tube(ao, 0.2, '#c45b8a');
    const lungs = K.group(); [-2.6, 3.4].forEach((x) => K.ell([0.7, 1.2, 0.6], '#9aa3ad', [x, 1.6, -0.3], { parent: lungs, op: 0.45 }));
    const route1 = K.curve([...uv.points, ...dv.points.slice(1), ...ivc.points.slice(1), [-0.4, 1.12, -0.1], [0.7, 1.15, -0.2], [0.65, 0.0, 0], ...ao.points]);
    K.flow(route1, 9, () => K.sph(0.11, '#ff3b3b', null, { em: '#ff2020', ei: 0.4 }), 9);
    const route2 = K.curve([...svc.points, [-0.6, 0.6, 0.3], ...pt.points, ...da.points.slice(1), [2.2, 1.5, -0.3], [2.3, -2.0, -0.3], [2.0, -3.8, 0], [0.6, -5.3, 0.3]]);
    K.flow(route2, 7, () => K.sph(0.11, '#9a5ac8'), 8);
    K.label('Placenta', [0, -6.2, 0.6], { glow: pla, kw: ['placenta'] });
    K.label('Vena umbilical', [-2.3, -4.2, 0.6], { glow: tUV, kw: ['vena umbilical'] });
    K.label('Hígado', [-3.1, -2.3, 0.3], { glow: liv, kw: ['higado'] });
    K.label('Conducto venoso', [-0.5, -1.9, 0.6], { glow: tDV, kw: ['conducto venoso'] });
    K.label('Cava inferior', [-1.6, -0.4, 0.3], { glow: tIVC, kw: ['cava inferior'] });
    K.label('Foramen oval', [0.1, 1.55, 0.5], { glow: fo, kw: ['foramen oval'] });
    K.label('Tronco pulmonar', [-0.8, 2.6, 0.8], { glow: tPT, kw: ['tronco pulmonar'] });
    K.label('Conducto arterioso', [1.4, 3.6, 0.2], { glow: tDA, kw: ['conducto arterioso'] });
    K.label('Aorta', [2.8, 0.4, -0.3], { glow: tAO, kw: ['aorta'] });
    K.label('Pulmones: aún no respiran', [-2.6, 3.1, -0.2], { glow: lungs, kw: ['pulmon', 'respira'] });
    K.label('Arterias umbilicales', [1.9, -4.7, 0.3], { kw: ['arteria umbilical'] });
    K.label('Aurícula derecha', [-1.9, 1.3, 0.3], { glow: RA, kw: ['auricula derecha'] }); K.label('Aurícula izquierda', [1.9, 1.5, -0.2], { glow: LA, kw: ['auricula izquierda'] });
    return { d: 15, th: 0.2, ph: 1.4, t: [0, -0.9, 0] };
  } };

// ---------- arcos faríngeos ----------
S.arcos = { cap: 'Arcos faríngeos en 3D: hacia la semana 4 aparecen a los lados del cuello del embrión. Cada arco tiene su nervio craneal, su arteria, su cartílago y sus músculos: el primero, el trigémino y la masticación; el segundo, el facial y la mímica; el tercero, el glosofaríngeo; el cuarto y el sexto, el vago y la laringe.',
  build(K) {
    K.cuerpo([[1.35, 1.75, 0], [0.85, 2.35, 0], [0.0, 2.35, 0], [-0.45, 1.35, 0], [-0.2, 0.2, 0], [0.05, -1.1, 0], [0.0, -2.4, 0], [0.1, -3.5, 0], [0.75, -4.5, 0], [1.75, -4.75, 0], [2.35, -4.1, 0]], [0.5, 1.12, 1.4, 1.12, 0.95, 0.98, 1.06, 0.98, 0.66, 0.34, 0.12], '#efb08e', { seg: 120, rs: 40, plano: 0.94 });
    for (const l of [1, -1]) { K.ell([0.27, 0.27, 0.12], '#7a4a38', [0.95, 2.45, l * 1.02]); K.ell([0.15, 0.15, 0.1], '#20140d', [0.98, 2.45, l * 1.1]); K.cuerpo([[-0.1, -1.7, l * 0.75], [0.35, -1.95, l * 1.2], [0.75, -1.9, l * 1.3]], [0.36, 0.34, 0.3], '#efb08e', { seg: 24 }); }
    const cols = ['#e3404b', '#e08a1e', '#3aa35a', '#2a8bd6'], names = [['1.er arco: trigémino', ['primer arco', 'trigemino', 'masticacion', 'martillo', 'mandibula']], ['2.º arco: facial', ['segundo arco', 'facial', 'mimica', 'estribo']], ['3.er arco: glosofaríngeo', ['tercer arco', 'glosofaringeo', 'estilofaringeo']], ['4.º y 6.º: vago', ['cuarto', 'sexto', 'vago', 'laringe']]];
    const arcs = cols.map((c, i) => { const y = 0.75 - i * 0.5, q = 1 - i * 0.09; return K.cuerpo([[-0.35, y + 0.22, 0.88], [0.15, y + 0.1, 1.05 * q + 0.05], [0.62, y - 0.12, 0.92 * q], [0.98 - i * 0.04, y - 0.3, 0.52 * q]], [0.13, 0.22, 0.21, 0.12], c, { seg: 40, rs: 22 }); });
    names.forEach(([t, kw], i) => K.label(t, [2.5, 0.55 - i * 0.5, 0.8], { glow: arcs[i], kw, lado: 1 }));
    const ner = K.group(); cols.forEach((c, i) => K.cuerpo([[-0.75, 2.0 - i * 0.3, 1.18 - i * 0.1], [-0.6, 1.35 - i * 0.35, 1.12 - i * 0.03], [-0.3, 0.98 - i * 0.48, 1.02]], [0.07, 0.05, 0.04], c, { parent: ner, seg: 26, rs: 10 }));
    const pouch = K.group(); [0, 1, 2, 3].forEach((i) => K.ell([0.2, 0.07, 0.12], '#a8456f', [0.3, 0.42 - i * 0.5, 0.98 - i * 0.07], { parent: pouch }));
    K.label('Bolsas faríngeas (por dentro)', [-1.6, -0.6, 0.9], { glow: pouch, kw: ['bolsa'], lado: -1 });
    K.label('Nervios craneales', [-1.6, 1.4, 1.1], { glow: ner, kw: ['nervio craneal', 'par craneal'], lado: -1 });
    const cor = K.ico(0.5, '#d33a37', [0.95, -1.55, 0.3]); K.on((t) => cor.scale.setScalar(1 + 0.07 * Math.max(0, Math.sin(t * 8))));
    K.label('Corazón', [2.0, -1.9, 0.7], { glow: cor, kw: ['__'], lado: 1 });
    return { d: 11, th: 0.35, ph: 1.4, t: [0.35, -0.45, 0] };
  } };

// ---------- hemostasia ----------
S.coagulacion = { cap: 'Hemostasia en 3D: en la lesión se expone el colágeno (amarillo); las plaquetas (moradas) se pegan con el factor de von Willebrand y se agregan formando el tapón; después la coagulación teje una red de fibrina que atrapa eritrocitos y refuerza el tapón.',
  build(K) {
    K.shell(1.5, 1.75, 11, '#d9a0a0', [0, 0, 0], { rot: [0, 0, PI / 2], start: PI, arc: PI, seg: 64 });
    const col = K.group(); for (let i = 0; i < 7; i++) K.tube([[-0.8 + i * 0.25, -1.75, -0.2], [-0.7 + i * 0.25, -1.4, 0.3 * Math.sin(i)], [-0.6 + i * 0.22, -1.1, -0.3]], 0.05, '#f0c24b', { parent: col });
    const pl = K.group(); const plates = []; for (let i = 0; i < 22; i++) { const m = K.ell([0.22, 0.07, 0.15], '#b68ad0', [-0.9 + (i % 6) * 0.35, -1.35 + ((i / 6) | 0) * 0.16, -0.5 + ((i * 0.37) % 1)], { parent: pl, rot: [i, i * 0.3, 0] }); plates.push(m); }
    const fib = K.group(); for (let i = 0; i < 16; i++) { const a = i * 0.39; K.tube([[-1.4, -1.0 + (i % 4) * 0.12, -0.8 + (i % 5) * 0.4], [0, -0.7 + Math.sin(a) * 0.2, Math.cos(a) * 0.6], [1.4, -1.0 + ((i + 2) % 4) * 0.12, 0.8 - (i % 5) * 0.4]], 0.02, '#f5d33c', { parent: fib }); }
    K.on((t) => { const u = (t / 8) % 1; plates.forEach((m, i) => (m.visible = u > i / 60)); fib.visible = u > 0.4; fib.scale.setScalar(0.6 + Math.min(1, Math.max(0, u - 0.4) * 3) * 0.4); });
    const trap = [K.rbc(0.35), K.rbc(0.35)]; trap[0].position.set(-0.4, -0.75, 0.3); trap[1].position.set(0.5, -0.8, -0.2); trap.forEach((m) => (m.rotation.x = 1));
    K.flow([[-5.5, 0.3, 0.4], [5.5, 0.4, 0.4]], 6, () => K.rbc(0.4), 5, { orient: false });
    K.label('Lesión: colágeno expuesto', [0, -2.25, 1.0], { glow: col, kw: ['colageno', 'lesion', 'se rompe'] });
    K.label('Tapón plaquetario', [-2.0, -1.0, 0.6], { glow: pl, kw: ['plaqueta', 'tapon', 'primaria', 'willebrand', 'agrega'] });
    K.label('Red de fibrina', [2.0, -0.5, 0.8], { glow: fib, kw: ['fibrina', 'trombina', 'secundaria', 'fibrinogeno', 'coagulacion'] });
    K.label('Vaso sanguíneo', [-4.5, 1.9, -0.6], { kw: ['vaso', 'contrae'] });
    return { d: 10.5, th: 0.2, ph: 0.78, t: [0, -0.9, 0] };
  } };

// ---------- bacterias ----------
S.bacteria = { cap: 'Bacterias en 3D. La grampositiva tiene una pared gruesa de peptidoglicano y se tiñe de morado; la gramnegativa, una pared delgada con una membrana externa llena de lipopolisacárido, y se tiñe de rosa. Adentro: el nucleoide con su ADN circular, plásmidos y ribosomas; afuera, flagelos y pili.',
  build(K) {
    const gp = K.group([-3.2, 0.8, 0]);
    K.cap(0.95, 2.6, '#5b2a86', [0, 0, 0], { parent: gp, rot: [0, 0, PI / 2], op: 0.55 }); K.cap(0.72, 2.6, '#cdb8ec', [0, 0, 0], { parent: gp, rot: [0, 0, PI / 2], op: 0.5 });
    const gn = K.group([3.0, 0.8, 0]);
    const om = K.cap(0.9, 2.6, '#e46a9a', [0, 0, 0], { parent: gn, rot: [0, 0, PI / 2], op: 0.35 }); K.cap(0.75, 2.6, '#f4b8cf', [0, 0, 0], { parent: gn, rot: [0, 0, PI / 2], op: 0.45 });
    const lps = K.inst(new K.T3.CylinderGeometry(0.02, 0.02, 0.25, 4), '#d24a7a', 120, (i, d) => { const a = i * 0.9, x = -1.6 + ((i * 0.27) % 3.2); const r = Math.abs(x) > 1.3 ? 0.9 * Math.sqrt(Math.max(0, 1 - ((Math.abs(x) - 1.3) / 0.9) ** 2)) : 0.9; d.position.set(x, Math.cos(a) * (r + 0.1), Math.sin(a) * (r + 0.1)); d.rotation.x = a; }, { parent: gn });
    const flag = K.group([1.9, 0, 0], null, gn); const fp = []; for (let i = 0; i <= 80; i++) fp.push([0.2 + i * 0.05, Math.sin(i * 0.4) * 0.2, Math.cos(i * 0.4) * 0.2]); K.tube(fp, 0.03, '#f5d0e0', { parent: flag, seg: 200 });
    K.on((t, dt) => (flag.rotation.x += dt * 8));
    [gp, gn].forEach((g, j) => { const nuc = []; const r = K.rng(9 + j); let p = [0, 0, 0]; for (let i = 0; i < 16; i++) { p = [Math.max(-1, Math.min(1, p[0] + (r() - 0.5) * 0.6)), Math.max(-0.35, Math.min(0.35, p[1] + (r() - 0.5) * 0.4)), Math.max(-0.35, Math.min(0.35, p[2] + (r() - 0.5) * 0.4))]; nuc.push(p); } K.tube(nuc, 0.03, '#3a3a8f', { parent: g, seg: 120 }); K.inst(new K.T3.SphereGeometry(0.04, 6, 4), '#2a2a2a', 40, (i, d) => d.position.set(-1.4 + ((i * 0.53) % 2.8), Math.cos(i * 1.7) * 0.45, Math.sin(i * 1.3) * 0.45), { parent: g }); K.tor(0.14, 0.025, '#e08a1e', [0.9, 0.25, 0.2], { parent: g }); K.inst(new K.T3.CylinderGeometry(0.012, 0.012, 0.35, 4), '#e8e8e8', 30, (i, d) => { const a = i * 2.1, x = -1.2 + ((i * 0.31) % 2.4); d.position.set(x, Math.cos(a) * 1.05, Math.sin(a) * 1.05); d.rotation.x = a; }, { parent: g }); });
    const coc = K.group([-3.2, -2.2, 0.4]); for (let i = 0; i < 12; i++) K.sph(0.28, '#5b2a86', [Math.cos(i * 2.4) * (0.2 + (i % 3) * 0.25), Math.sin(i * 1.7) * 0.4, Math.sin(i * 2.4) * (0.2 + (i % 3) * 0.25)], { parent: coc });
    const str = K.group([2.0, -2.3, 0.4]); for (let i = 0; i < 8; i++) K.sph(0.24, '#5b2a86', [i * 0.42, Math.sin(i * 0.8) * 0.25, 0], { parent: str });
    K.label('Grampositiva: pared gruesa, se ve morada', [-3.2, 2.2, 0], { glow: gp, kw: ['grampositiva', 'peptidoglicano', 'violeta', 'morada', 'pared gruesa'] });
    K.label('Gramnegativa: membrana externa, se ve rosa', [3.0, 2.3, 0], { glow: [om, lps], kw: ['gramnegativa', 'membrana externa', 'lipopolisacarido', 'rosa'] });
    K.label('Flagelo', [5.8, 0.6, 0], { glow: flag, kw: ['flagelo'] });
    K.label('Nucleoide: ADN circular', [-3.2, 0.1, 1.2], { kw: ['nucleoide', 'cromosoma circular', 'sin nucleo'] });
    K.label('Plásmido', [-2.0, 1.3, 1.1], { kw: ['plasmido'] });
    K.label('Cocos en racimo: estafilococo', [-3.2, -3.2, 0.4], { glow: coc, kw: ['coco', 'estafilococo', 'racimo'] });
    K.label('Cocos en cadena: estreptococo', [3.4, -3.1, 0.4], { glow: str, kw: ['estreptococo', 'cadena'] });
    return { d: 13.5, th: 0.25, ph: 1.32, t: [0, -0.2, 0] };
  } };

// ---------- autónomo ----------
S.autonomo = { cap: 'Sistema nervioso autónomo en 3D. Simpático (rojo, lucha o huida): sale de T1 a L2 y hace relevo en la cadena de ganglios junto a la columna. Parasimpático (azul, reposo y digestión): sale del tronco encefálico con los pares III, VII, IX y X, y de S2 a S4. Los pulsos muestran el sentido de las órdenes hacia cada órgano.',
  build(K) {
    K.sph(0.7, '#b9a6d8', [-1.6, 4.3, 0]); K.cyl(0.32, 0.25, 7.6, '#d8d0c4', [-1.6, 0.4, 0]);
    const chain = K.group(); for (let i = 0; i < 9; i++) K.sph(0.16, '#f0c24b', [-1.0, 2.8 - i * 0.48, 0.2], { parent: chain });
    K.tube([[-1.0, 3.0, 0.2], [-1.0, -1.2, 0.2]], 0.03, '#f0c24b');
    const org = { pupila: [3.2, 4.1, 0], 'corazón': [3.0, 2.0, 0.3], bronquios: [4.4, 2.6, -0.2], intestino: [3.4, -0.3, 0.3], vejiga: [3.2, -2.6, 0.2], suprarrenal: [2.2, 0.8, -0.4] };
    const oM = {};
    oM.pupila = K.sph(0.35, '#f5f5f5', org.pupila); K.sph(0.16, '#3a6db0', [org.pupila[0] + 0.25, org.pupila[1], 0.18]);
    oM['corazón'] = K.sph(0.5, '#d33a37', org['corazón']); oM.bronquios = K.ell([0.45, 0.7, 0.35], '#e9a3b0', org.bronquios, { op: 0.8 });
    oM.intestino = K.tube([[2.6, -0.1, 0.3], [3.2, 0.3, 0.6], [3.8, -0.2, 0.2], [4.2, -0.6, 0.5], [3.6, -0.9, 0.3]], 0.17, '#e9b07a');
    oM.vejiga = K.sph(0.45, '#f0d36b', org.vejiga); oM.suprarrenal = K.ell([0.3, 0.18, 0.2], '#e6b84f', org.suprarrenal);
    const sym = K.group(), par = K.group();
    Object.entries(org).forEach(([k, p], i) => {
      const ys = 2.6 - Math.min(8, i * 1.2) * 0.48; const c1 = K.curve([[-1.0, ys, 0.2], [0.8, (ys + p[1]) / 2 + 0.3, 0.5], [p[0] - 0.4, p[1] + 0.1, p[2]]]); K.tube(c1, 0.03, '#e3404b', { parent: sym }); K.flow(c1, 2, () => K.sph(0.07, '#ff4d4d', null, { em: '#ff2020', ei: 0.4 }), 2.6, { phase: i * 0.13 });
      if (k === 'suprarrenal') return;
      const from = k === 'vejiga' ? [-1.6, -2.9, 0] : k === 'intestino' ? [-1.6, 3.9, 0] : [-1.4, 4.2, 0];
      const c2 = K.curve([from, [0.6, (from[1] + p[1]) / 2 - 0.4, -0.5], [p[0] - 0.4, p[1] - 0.1, p[2] - 0.2]]); K.tube(c2, 0.03, '#2a8bd6', { parent: par }); K.flow(c2, 2, () => K.sph(0.07, '#3aa0ff', null, { em: '#2080ff', ei: 0.4 }), 3, { phase: i * 0.17 });
    });
    Object.entries(oM).forEach(([k, m]) => K.label(k[0].toUpperCase() + k.slice(1), [org[k][0] + 0.9, org[k][1] + 0.35, org[k][2]], { glow: m, kw: [k === 'pupila' ? 'pupila' : k === 'corazón' ? 'corazon' : k === 'bronquios' ? 'bronquio' : k === 'intestino' ? 'digest' : k === 'vejiga' ? 'vejiga' : 'suprarrenal'] }));
    K.label('Simpático: T1 a L2', [-2.9, 1.6, 0.2], { glow: sym, kw: ['simpatico', 'lucha', 'huida', 'toracolumbar', 'noradrenalina'] });
    K.label('Cadena de ganglios', [-0.2, -1.5, 0.2], { glow: chain, kw: ['cadena', 'ganglio'] });
    K.label('Parasimpático: III, VII, IX, X y S2 a S4', [-3.0, 4.6, 0], { glow: par, kw: ['parasimpatico', 'reposo', 'vago', 'craneosacr', 'acetilcolina'] });
    K.label('Tronco encefálico', [-1.6, 5.2, 0], { kw: ['tronco encefalico'] });
    return { d: 15, th: 0.3, ph: 1.4, t: [0.9, 0.9, 0] };
  } };

// ---------- farmacocinética ----------
const conc = (t) => 100 * (Math.exp(-0.18 * t) - Math.exp(-1.4 * t));
S.farmaco = { cap: 'Farmacocinética en 3D. Al frente, una sola dosis: la concentración sube hasta un máximo (Cmax) y luego baja; la vida media es el tiempo en que baja a la mitad. Atrás, dosis repetidas: la concentración se acumula hasta el estado estable, dentro de la ventana terapéutica (verde), en unas 4 a 5 vidas medias.',
  build(K) {
    const X = (t) => -6 + t * 0.5, Y = (c) => -2 + c * 0.055;
    K.line([[-6, -2, 0], [6.4, -2, 0]], '#aaaaaa'); K.line([[-6, -2, 0], [-6, 4, 0]], '#aaaaaa');
    const win = K.box([12.4, Y(65) - Y(35), 3.4], '#3aa35a', [0.2, (Y(65) + Y(35)) / 2, -1.2], { op: 0.16 });
    const tox = K.box([12.4, 0.02, 3.4], '#e3404b', [0.2, Y(65), -1.2], { op: 0.5 }); const mec = K.box([12.4, 0.02, 3.4], '#2a8bd6', [0.2, Y(35), -1.2], { op: 0.5 });
    const p1 = []; for (let t = 0; t <= 24; t += 0.2) p1.push([X(t), Y(conc(t)), 0]);
    const c1 = K.curve(p1); K.tube(c1, 0.05, '#f1eee9', { seg: 200 });
    const p2 = []; for (let t = 0; t <= 24; t += 0.1) { let c = 0; for (let d = 0; d <= t; d += 6) c += conc(t - d) * 0.75; p2.push([X(t), Y(c), -2.6]); }
    const c2 = K.curve(p2); K.tube(c2, 0.05, '#f0b429', { seg: 300 });
    const d1 = K.sph(0.14, '#ff6b6b', null, { em: '#ff4040', ei: 0.5 }), d2 = K.sph(0.14, '#ffd84a', null, { em: '#ffc020', ei: 0.5 });
    K.on((t) => { const u = (t / 7) % 1; c1.getPointAt(u, d1.position); c2.getPointAt(u, d2.position); });
    const tmax = Math.log(1.4 / 0.18) / (1.4 - 0.18);
    K.line([[X(tmax), -2, 0], [X(tmax), Y(conc(tmax)), 0]], '#bbbbbb', { op: 0.6 });
    const pill = K.cap(0.18, 0.35, '#e3404b', [-6.6, -1.4, 0], { rot: [0, 0, 0.6] });
    K.label('Cmax', [X(tmax), Y(conc(tmax)) + 0.4, 0], { kw: ['cmax', 'maximo', 'concentracion maxima'] });
    K.label('Tmax', [X(tmax), -2.35, 0], { kw: ['tmax'] });
    K.label('Vida media: baja a la mitad', [X(9), Y(conc(9)) + 0.45, 0], { kw: ['vida media', 'mitad'] });
    K.label('Ventana terapéutica', [5.0, Y(50), -1.2], { glow: win, kw: ['ventana', 'indice terapeutico', 'terapeutic'] });
    K.label('Concentración tóxica', [-3.6, Y(65) + 0.25, -1.2], { glow: tox, kw: ['toxic'] });
    K.label('Concentración mínima eficaz', [-3.3, Y(35) - 0.3, -1.2], { glow: mec, kw: ['minima eficaz', 'eficaz'] });
    K.label('Dosis repetidas: estado estable', [3.0, Y(70) + 0.3, -2.6], { kw: ['estado estable', 'dosis repetida', 'dosis de carga', 'acumula'] });
    K.label('Dosis oral', [-6.6, -0.9, 0], { glow: pill, kw: ['oral', 'absorcion', 'biodisponibilidad'] });
    K.label('Tiempo', [6.3, -2.4, 0], { kw: ['__'] });
    return { d: 15.5, th: 0.25, ph: 1.32, t: [0.2, 0.6, -1] };
  } };

// ---------- vías de la médula ----------
S.vias = { cap: 'Médula espinal en 3D con sus grandes vías. Columnas dorsales (azul): tacto fino, vibración y posición; suben del mismo lado y se cruzan en el bulbo. Espinotalámica (amarilla): dolor y temperatura; se cruza enseguida en la médula. Corticoespinal lateral (roja): movimiento voluntario; baja ya cruzada desde las pirámides del bulbo.',
  build(K) {
    const sh = new K.T3.Shape(); sh.absellipse(0, 0, 2.6, 1.9, 0, 2 * PI);
    K.extrude(sh, 5, '#efe8de', [0, -2.5, 0], { rot: [-PI / 2, 0, 0], op: 0.3 });
    const H = new K.T3.Shape(); H.moveTo(-0.25, 0.1); H.bezierCurveTo(-0.6, 0.9, -1.2, 1.6, -0.9, 1.75); H.bezierCurveTo(-0.6, 1.8, -0.4, 1.0, -0.15, 0.55); H.lineTo(0.15, 0.55); H.bezierCurveTo(0.4, 1.0, 0.6, 1.8, 0.9, 1.75); H.bezierCurveTo(1.2, 1.6, 0.6, 0.9, 0.25, 0.1); H.bezierCurveTo(1.3, -0.4, 1.4, -1.3, 0.8, -1.3); H.bezierCurveTo(0.5, -1.3, 0.3, -0.8, 0.15, -0.35); H.lineTo(-0.15, -0.35); H.bezierCurveTo(-0.3, -0.8, -0.5, -1.3, -0.8, -1.3); H.bezierCurveTo(-1.4, -1.3, -1.3, -0.4, -0.25, 0.1);
    const gray = K.extrude(H, 5.1, '#a9a3c9', [0, -2.55, 0], { rot: [-PI / 2, 0, 0] });
    const tract = (x, z, col, dir) => { const g = K.group(); K.cyl(0.32, 0.32, 5.2, col, [x, 0, z], { parent: g, op: 0.85 }); K.flow([[x, dir > 0 ? -2.6 : 2.6, z], [x, dir > 0 ? 2.6 : -2.6, z]], 4, () => K.sph(0.1, '#ffffff', null, { em: '#ffffff', ei: 0.5 }), 3, { phase: x * 0.1 }); return g; };
    const dc = [tract(-0.35, -1.45, '#2a8bd6', 1), tract(0.35, -1.45, '#2a8bd6', 1)];
    const st = [tract(-1.75, 0.85, '#f0b429', 1), tract(1.75, 0.85, '#f0b429', 1)];
    const cs = [tract(-1.8, -0.55, '#e3404b', -1), tract(1.8, -0.55, '#e3404b', -1)];
    const root = K.tube([[-4.6, -1.0, -1.7], [-3.0, -1.0, -1.6], [-1.2, -1.0, -1.3], [-0.9, -1.0, -1.2]], 0.1, '#f0c24b');
    const gan = K.ell([0.35, 0.3, 0.3], '#f0c24b', [-3.4, -1.0, -1.65]);
    const cross = K.tube([[-0.9, -1.0, -1.1], [-0.3, -1.0, 0.1], [0.6, -0.8, 0.5], [1.75, -0.6, 0.85]], 0.06, '#f0b429', { em: '#f0b429', ei: 0.3 });
    K.label('Columnas dorsales: tacto fino y posición', [0, 2.9, -1.5], { glow: dc, kw: ['columna dorsal', 'tacto fino', 'lemnisco', 'gracil', 'cuneiforme', 'propiocep'] });
    K.label('Espinotalámica: dolor y temperatura', [2.4, 2.9, 1.2], { glow: [...st, cross], kw: ['espinotalamica', 'dolor', 'temperatura'] });
    K.label('Corticoespinal: movimiento voluntario', [-2.6, 2.9, -0.8], { glow: cs, kw: ['corticoespinal', 'piramidal', 'motora', 'motoneurona superior'] });
    K.label('Sustancia gris', [0, 2.75, 0.3], { glow: gray, kw: ['sustancia gris', 'asta'] });
    K.label('Raíz dorsal y su ganglio', [-3.4, -1.6, -1.7], { glow: [root, gan], kw: ['raiz dorsal', 'ganglio de la raiz', 'primera neurona'] });
    K.label('Se cruza enseguida', [0.6, -1.4, 0.6], { glow: cross, kw: ['se cruza', 'cruza'] });
    return { d: 13, th: 0.6, ph: 0.72, t: [0, 0.4, 0] };
  } };

// ---------- oído ----------
S.auditiva = { cap: 'El oído en 3D: las ondas de sonido entran por el conducto y hacen vibrar el tímpano; el martillo, el yunque y el estribo amplifican la vibración y la pasan a la cóclea, donde el órgano de Corti la convierte en señal para el nervio. Arriba, los tres conductos semicirculares cuidan el equilibrio.',
  build(K) {
    const pin = K.group([-5.25, 0.1, 0], [0, 1.02, 0.04]), pz = '#eba986'; // pabellón: concha, hélix, antihélix, trago y lóbulo
    K.ell([0.13, 1.35, 0.86], pz, [0.12, 0.12, 0], { parent: pin }); K.cuerpo([[-0.12, -0.02, 0.18], [-0.2, 0.35, 0.52], [-0.14, 0.95, 0.74], [-0.1, 1.42, 0.3], [-0.1, 1.42, -0.35], [-0.12, 0.95, -0.85], [-0.12, 0.2, -0.92], [-0.1, -0.5, -0.66], [-0.06, -1.0, -0.25]], [0.08, 0.13, 0.17, 0.19, 0.19, 0.17, 0.15, 0.13, 0.12], pz, { parent: pin, seg: 110, rs: 18 });
    K.cuerpo([[-0.08, 1.0, 0.1], [-0.14, 0.7, -0.3], [-0.16, 0.2, -0.46], [-0.16, -0.35, -0.3], [-0.12, -0.6, 0.12]], [0.12, 0.16, 0.17, 0.16, 0.12], pz, { parent: pin, seg: 60, rs: 16 }); K.ell([0.17, 0.42, 0.36], pz, [-0.02, -1.2, -0.02], { parent: pin }); K.ell([0.15, 0.24, 0.13], pz, [-0.14, -0.22, 0.44], { parent: pin }); K.ell([0.05, 0.3, 0.22], '#8a4a38', [-0.03, -0.1, 0.1], { parent: pin });
    const can = K.tube([[-5.0, 0, 0], [-3.6, 0.1, 0], [-2.0, 0, 0]], 0.38, '#e8c9b1', { op: 0.45 });
    const tym = K.cyl(0.45, 0.45, 0.04, '#e7a3a3', [-1.95, 0, 0], { rot: [0, 0, PI / 2] });
    K.on((t) => (tym.scale.y = 1 + 0.8 * Math.sin(t * 25)));
    const oss = K.group(); K.cap(0.08, 0.45, '#e8d6b0', [-1.75, 0.25, 0], { parent: oss, rot: [0, 0, 0.4] }); K.cap(0.08, 0.35, '#e8d6b0', [-1.45, 0.45, 0], { parent: oss, rot: [0, 0, -0.6] }); K.tor(0.14, 0.03, '#e8d6b0', [-1.15, 0.3, 0], { parent: oss, arc: PI, rot: [0, 0, PI / 2] }); K.cyl(0.12, 0.12, 0.03, '#e8d6b0', [-1.0, 0.3, 0], { parent: oss, rot: [0, 0, PI / 2] });
    const cp = []; for (let i = 0; i <= 120; i++) { const a = i * 0.13, r = 0.85 - i * 0.0055; cp.push([-0.2 + Math.cos(a) * r, -0.5 + Math.sin(a) * r, 0.0 + i * 0.006]); }
    const coc = K.tube(cp, 0.17 - 0.0008 * 60, '#d6a2c9', { seg: 300 });
    const scc = K.group([-0.6, 1.3, 0]); K.tor(0.55, 0.06, '#9cc3e6', [0, 0.3, 0], { parent: scc }); K.tor(0.55, 0.06, '#9cc3e6', [0.3, 0.2, 0], { parent: scc, rot: [0, PI / 2, 0] }); K.tor(0.5, 0.06, '#9cc3e6', [0, 0.1, 0.2], { parent: scc, rot: [PI / 2, 0, 0] });
    const ves = K.ell([0.3, 0.25, 0.25], '#b8d4ea', [-0.75, 0.6, 0]);
    const ner = K.tube([[0.3, -0.2, 0.3], [1.6, 0.1, 0.2], [3.4, 0.3, 0]], 0.12, '#f2cf3a');
    K.flow([[0.3, -0.2, 0.3], [1.6, 0.1, 0.2], [3.4, 0.3, 0]], 3, () => K.sph(0.09, '#ffffff', null, { em: '#ffffff', ei: 0.5 }), 1.4);
    const eus = K.tube([[-1.4, -0.3, 0], [-1.0, -1.4, 0.3], [-0.2, -2.6, 0.5]], 0.1, '#e8c9b1', { op: 0.7 });
    for (let i = 0; i < 3; i++) { const w = K.tor(0.3, 0.025, '#ffd27a', [-6, 0, 0], { rot: [0, PI / 2, 0] }); K.on((t) => { const u = ((t / 1.5 + i / 3) % 1); w.position.x = -6.5 + u * 4.3; w.scale.setScalar(1.4 - u * 0.6); w.material.opacity = 1 - u; w.material.transparent = true; }); }
    K.label('Oído externo: pabellón y conducto', [-4.4, 1.8, 0], { glow: [pin, can], kw: ['oido externo', 'conducto auditivo', 'pabellon'] });
    K.label('Tímpano', [-2.0, -0.75, 0.2], { glow: tym, kw: ['timpano'] });
    K.label('Huesecillos', [-1.4, 0.95, 0.2], { glow: oss, kw: ['huesecillo', 'martillo', 'yunque', 'estribo'] });
    K.label('Cóclea: órgano de Corti', [0.2, -1.6, 0.6], { glow: coc, kw: ['coclea', 'corti', 'ciliada', 'agudo', 'grave'] });
    K.label('Conductos semicirculares', [-0.6, 2.4, 0], { glow: scc, kw: ['semicircular', 'giro', 'equilibrio'] });
    K.label('Utrículo y sáculo', [-1.7, 1.6, 0.3], { glow: ves, kw: ['utriculo', 'saculo', 'otolito', 'gravedad'] });
    K.label('Nervio vestibulococlear', [2.6, 0.75, 0], { glow: ner, kw: ['nervio coclear', 'vestibulococlear', 'octavo', 'nervio'] });
    K.label('Trompa de Eustaquio', [-0.4, -2.9, 0.5], { glow: eus, kw: ['eustaquio', 'trompa auditiva'] });
    return { d: 12, th: 0.3, ph: 1.35, t: [-1.4, 0, 0] };
  } };

// ---------- sensibilidad y especificidad ----------
S.prueba = { cap: 'Una prueba diagnóstica en 3D sobre mil personas. Si la enfermedad afecta a 1 de cada mil y la prueba tiene 99% de sensibilidad y de especificidad, saldrá positiva en la persona enferma (rojo) y en unas 10 personas sanas (naranja). De 11 positivos, solo 1 está enfermo: el valor predictivo positivo depende de la prevalencia.',
  build(K) {
    const N = 1000, cols = 40, fp = new Set([37, 140, 233, 301, 412, 518, 640, 707, 811, 925]), sick = 566;
    const tp = []; const fpm = [];
    const healthy = K.inst(new K.T3.CapsuleGeometry(0.06, 0.12, 3, 6), '#7d8594', N, (i, d) => { d.position.set(-4.8 + (i % cols) * 0.25, 0, -3 + ((i / cols) | 0) * 0.25); if (i === sick || fp.has(i)) d.scale.setScalar(0.001); });
    const sk = K.cap(0.07, 0.14, '#ff3b3b', [-4.8 + (sick % cols) * 0.25, 0.05, -3 + ((sick / cols) | 0) * 0.25], { em: '#ff2020', ei: 0.6 }); tp.push(sk);
    fp.forEach((i) => fpm.push(K.cap(0.07, 0.14, '#ff9a2a', [-4.8 + (i % cols) * 0.25, 0.05, -3 + ((i / cols) | 0) * 0.25], { em: '#ff8a10', ei: 0.4 })));
    K.on((t) => { [sk, ...fpm].forEach((m, i) => (m.position.y = 0.05 + Math.abs(Math.sin(t * 2 + i)) * 0.25)); });
    K.box([10.4, 0.05, 6.6], '#2c2f3a', [0, -0.15, 0]);
    K.label('1 enferma con prueba positiva', [-4.8 + (sick % cols) * 0.25, 0.7, -3 + ((sick / cols) | 0) * 0.25], { glow: tp, kw: ['verdadero positivo', 'enferma', 'sensibilidad'] });
    K.label('10 sanas con prueba positiva', [3.2, 0.8, -2.6], { glow: fpm, kw: ['falso positivo', 'especificidad', 'valor predictivo', 'positivo'] });
    K.label('989 sanas con prueba negativa', [0, 0.6, 3.6], { glow: healthy, kw: ['verdadero negativo', 'sano', 'negativa'] });
    K.label('Prevalencia: 1 de cada 1,000', [-3.6, 0.8, 3.6], { kw: ['prevalencia', 'frecuente', 'rara'] });
    return { d: 11, th: 0.0, ph: 0.85, t: [0, 0, 0] };
  } };
})();
