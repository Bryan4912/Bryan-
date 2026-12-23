/* Atlas 3D scenes, part D: atherosclerosis, pancreatic islet, thyroid follicle, liver lobule. */
(() => {
const S = window.ATLAS_MICRO3D.scenes;
const PI = Math.PI;
const fib = (K, n) => Array.from({ length: n }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / n; const r = Math.sqrt(1 - y * y); const a = i * 2.399963; return K.V(Math.cos(a) * r, y, Math.sin(a) * r); });

// ---------- aterosclerosis y trombo ----------
S.placa = { cap: 'Aterosclerosis en 3D: una arteria coronaria abierta por dentro. El colesterol LDL (amarillo) se mete en la íntima; los monocitos lo siguen, se vuelven macrófagos y, llenos de grasa, células espumosas. Así crece la placa de ateroma: un núcleo de grasa con cristales de colesterol, cubierto por una capa fibrosa. Si la capa se rompe, las plaquetas (moradas) y la fibrina forman un trombo que tapa la luz: así empieza un infarto.',
  build(K) {
    const r = K.rng(11);
    const wall = K.group();
    for (const [r0, r1, col] of [[1.55, 1.66, '#f4e4e1'], [1.66, 2.15, '#d9837f'], [2.15, 2.45, '#eadfc4']]) K.shell(r0, r1, 12, col, null, { parent: wall, rot: [0, 0, PI / 2], start: PI / 2, arc: PI });
    // plaque: fibrous cap (translucent) over a fatty core with cholesterol crystals and foam cells
    const C = [0.6, -0.15, -1.32];
    const core = K.group();
    K.ell([1.55, 0.68, 0.5], '#f2c94c', C, { parent: core });
    for (let i = 0; i < 9; i++) K.box([0.5, 0.03, 0.09], '#fff8cf', [C[0] - 1 + r() * 2, C[1] - 0.35 + r() * 0.7, C[2] + 0.2 + r() * 0.3], { parent: core, rot: [r() * PI, r() * PI, r() * PI] });
    const foam = K.group();
    [[-0.9, 0.35, -1.05], [-0.6, -0.55, -1.0], [1.9, 0.3, -1.1], [2.1, -0.45, -1.15], [-1.1, -0.1, -0.95], [1.4, -0.65, -0.9]].forEach((p) => { K.sph(0.17, '#f7d892', p, { parent: foam }); K.sph(0.06, '#7a5a9a', [p[0] + 0.05, p[1] + 0.04, p[2] + 0.13], { parent: foam }); });
    const capF = K.ell([2.25, 1.02, 0.8], '#efe8dc', C, { op: 0.45 });
    // rupture and thrombus that grows until it plugs the lumen
    K.tube([[0.5, 0.45, -0.62], [0.75, 0.3, -0.55], [0.95, 0.38, -0.56], [1.2, 0.22, -0.6]], 0.035, '#5a1717');
    const th = K.group([0.9, 0.35, -0.5]);
    for (let i = 0; i < 18; i++) K.ell([0.13, 0.05, 0.13], '#9b6bd1', [(r() - 0.5) * 1.0, (r() - 0.3) * 0.9, r() * 0.8], { parent: th, rot: [r() * PI, r() * PI, 0] });
    for (let i = 0; i < 6; i++) { const m = K.rbc(0.17); m.position.set((r() - 0.5) * 0.9, (r() - 0.2) * 0.8, 0.2 + r() * 0.6); m.rotation.set(r() * PI, r() * PI, 0); th.add(m); }
    for (let i = 0; i < 7; i++) K.tube([[(r() - 0.5) * 1.2, (r() - 0.4) * 1.0, r() * 0.9], [(r() - 0.5) * 0.6, (r() - 0.4) * 0.8, r() * 0.9], [(r() - 0.5) * 1.2, (r() - 0.4) * 1.0, r() * 0.9]], 0.018, '#f3e6b3', { parent: th, seg: 24, rs: 5 });
    K.on((t) => { const u = (t % 12) / 12; const g = u < 0.15 ? 0.05 : Math.min(1, (u - 0.15) / 0.55); th.scale.setScalar(0.08 + 0.92 * g * g * (3 - 2 * g)); });
    // blood flow, LDL entering the wall, a monocyte following it
    for (let k = 0; k < 4; k++) { const y0 = -0.95 + k * 0.62, z0 = 0.25 + (k % 2) * 0.35; K.flow([[-6.3, y0, z0], [-2.6, y0, z0], [0.7, y0 + 0.2, z0 + 0.55], [3.6, y0, z0], [6.3, y0, z0]], 5, () => K.rbc(0.2), 4.2, { orient: true, phase: k * 0.13 }); }
    for (let k = 0; k < 3; k++) K.flow([[-2.4 + k * 0.5, 0.7 - k * 0.5, 0.5], [-1.6 + k * 0.4, 0.5 - k * 0.4, -0.6], [-1.3 + k * 0.4, 0.4 - k * 0.4, -1.45]], 3, () => K.sph(0.07, '#ffd34d'), 3.2, { phase: k * 0.3 });
    K.flow([[-4.5, -0.6, 0.6], [-2.6, -0.5, -0.3], [-1.6, -0.4, -1.2]], 1, () => K.sph(0.2, '#b9a6e0'), 6);
    K.label('Luz de la coronaria', [-4.4, 1.0, 0.6], { kw: ['luz', 'coronaria'] });
    K.label('Íntima: endotelio', [-5.2, -1.62, 0.05], { kw: ['intima', 'endotelio'] });
    K.label('Media: músculo liso', [-4.6, 1.9, 0.05], { kw: ['media', 'musculo liso'] });
    K.label('Adventicia', [-3.0, -2.32, 0.05], { kw: ['adventicia'] });
    K.label('Placa de ateroma', [0.0, 1.15, -0.9], { glow: capF, kw: ['placa', 'ateroma', 'aterosclerosi', 'ateroesclerosi'] });
    K.label('Núcleo de colesterol LDL', [0.2, -0.95, -0.85], { glow: core, kw: ['grasa', 'colesterol', 'ldl', 'lipido'] });
    K.label('Células espumosas', [2.3, -0.75, -0.7], { glow: foam, kw: ['espumosa', 'macrofago', 'monocito'] });
    K.label('Capa fibrosa', [-1.5, 0.75, -0.8], { kw: ['capa fibrosa', 'fibrosa'] });
    K.label('Se rompe la placa', [1.4, 0.75, -0.45], { kw: ['rompe', 'rompio', 'romperse', 'ruptura'] });
    K.label('Trombo: plaquetas y fibrina', [1.2, -0.25, 0.45], { glow: th, kw: ['trombo', 'plaqueta', 'fibrina', 'coagulo', 'infarto', 'tapa', 'tapo'] });
    return { d: 12.5, th: 0.32, ph: 1.2, t: [0.1, 0, -0.5], fit: 1.85 };
  } };

// ---------- islote de Langerhans e insulina ----------
S.islote = { cap: 'Islote de Langerhans en 3D. Entre los acinos que fabrican el jugo pancreático (páncreas exocrino) hay islotes endocrinos: las células beta (verdes) liberan insulina a los capilares, las alfa (rosas) glucagón y las delta (azules) somatostatina. A la derecha, una célula de músculo: la insulina se une a su receptor y las vesículas con GLUT4 suben a la membrana para que entre la glucosa (amarilla). En la diabetes tipo 1 se destruyen las células beta; en la tipo 2 la célula responde mal a la insulina.',
  build(K) {
    const r = K.rng(5);
    const C = K.V(-2.3, 0, 0);
    const gB = K.group(), gA = K.group(), gD = K.group(), acini = K.group();
    const pts = [];
    for (let tries = 0; pts.length < 58 && tries < 4000; tries++) {
      const p = K.V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).multiplyScalar(1.75);
      if (p.length() > 1.75 || p.z > 0.85) continue;
      if (pts.some((q) => q.distanceTo(p) < 0.56)) continue;
      pts.push(p);
    }
    pts.forEach((p, i) => { const d = p.length(); const u = r(); const g = d < 1.05 ? (u < 0.95 ? gB : gD) : u < 0.6 ? gA : u < 0.68 ? gD : gB; K.sph(0.29, g === gB ? '#4fb57f' : g === gA ? '#e27b9b' : '#5b8fd6', [C.x + p.x, C.y + p.y, C.z + p.z], { parent: g, seg: 16 }); });
    [[-5.4, 1.7, -0.6], [-5.5, -1.5, -0.4], [-2.6, 3.1, -0.8], [-2.2, -3.1, -0.6], [0.0, 2.8, -1.0], [0.1, -2.7, -0.9], [-4.7, 0.1, -1.9]].forEach((c) => {
      for (let k = 0; k < 7; k++) { const a = (k / 7) * PI * 2; K.ell([0.36, 0.25, 0.3], '#b46aa6', [c[0] + Math.cos(a) * 0.55, c[1] + Math.sin(a) * 0.55, c[2]], { parent: acini, rot: [0, 0, a] }); K.sph(0.06, '#5b2058', [c[0] + Math.cos(a) * 0.3, c[1] + Math.sin(a) * 0.3, c[2] + 0.18], { parent: acini }); }
    });
    const capC = K.curve([[-5.8, -1.7, 0.7], [-3.6, -0.7, 0.9], [-2.3, 0.1, 1.05], [-1.0, 0.9, 0.85], [0.6, 1.25, 0.7], [1.7, 1.25, 0.6]]);
    K.tube(capC, 0.17, '#c8201f', { op: 0.75 });
    K.flow(capC, 5, () => K.rbc(0.14), 3.6, { orient: true });
    K.flow([[-2.2, 0.0, 0.5], [-1.7, 0.5, 0.9], [-0.4, 1.05, 0.8], [1.0, 1.05, 0.62], [2.1, 0.72, 0.38]], 9, () => K.sph(0.07, '#6ff09b'), 4.2);
    // muscle cell on the right
    K.ell([1.7, 2.3, 1.3], '#f1b3a5', [3.9, 0, 0], { op: 0.33 });
    for (let k = 0; k < 4; k++) K.cyl(0.13, 0.13, 2.4, '#d27a6c', [4.0, -1.2 + k * 0.8, -0.5], { rot: [0, 0, PI / 2], op: 0.45 });
    K.ell([0.42, 0.28, 0.28], '#7b5aa6', [4.6, -0.2, 0.4]);
    const gR = K.group([2.25, 0.72, 0.38]);
    K.cyl(0.055, 0.055, 0.45, '#2bb3a3', [0, 0, 0], { parent: gR, rot: [0, 0, PI / 2] });
    K.cyl(0.05, 0.05, 0.42, '#2bb3a3', [-0.32, 0.14, 0], { parent: gR, rot: [0, 0, PI / 2 + 0.6] });
    K.cyl(0.05, 0.05, 0.42, '#2bb3a3', [-0.32, -0.14, 0], { parent: gR, rot: [0, 0, PI / 2 - 0.6] });
    const gG = K.group();
    [[2.22, -0.5, 0.45], [2.3, 0.15, 0.62], [2.18, -1.2, 0.25]].forEach((p) => K.cyl(0.1, 0.1, 0.3, '#f39c3d', p, { parent: gG, rot: [0, 0, PI / 2] }));
    for (let k = 0; k < 3; k++) K.flow([[3.6, -1.4 + k * 0.7, 0.1], [2.35, -1.2 + k * 0.68, 0.4]], 2, () => K.sph(0.15, '#f7b267', null, { op: 0.85 }), 3.4, { phase: k * 0.33 });
    for (let k = 0; k < 3; k++) K.flow([[0.5, -0.9 + k * 0.35, 0.6], [1.6, -0.7 + k * 0.32, 0.5], [2.2, -1.2 + k * 0.62, 0.4], [3.1, -1.0 + k * 0.5, 0.2]], 3, () => K.cyl(0.09, 0.09, 0.05, '#ffd34d', null, { seg: 6 }), 3.8, { phase: k * 0.21 });
    K.label('Acinos (exocrino)', [-5.4, 2.6, -0.6], { glow: acini, kw: ['acino', 'exocrina', 'exocrino', 'jugo pancreatico'] });
    K.label('Islote de Langerhans', [-2.3, 2.15, 0.2], { kw: ['islote', 'langerhan', 'endocrina', 'endocrino'] });
    K.label('Células beta: insulina', [-1.75, -0.55, 1.25], { glow: gB, kw: ['beta', 'celula beta', 'insulina'] });
    K.label('Células alfa: glucagón', [-4.0, 1.0, 0.6], { glow: gA, kw: ['alfa', 'glucagon'] });
    K.label('Células delta: somatostatina', [-3.7, -1.45, 0.75], { glow: gD, kw: ['delta', 'somatostatina'] });
    K.label('Capilar', [-5.0, -2.1, 0.8], { kw: ['capilar', 'sangre'] });
    K.label('Receptor de insulina', [1.9, 1.35, 0.55], { glow: gR, kw: ['receptor', 'resistencia'] });
    K.label('GLUT4 sube a la membrana', [3.3, -1.75, 0.7], { glow: gG, kw: ['glut4', 'glut', 'transportador'] });
    K.label('Entra la glucosa', [0.9, -1.15, 0.6], { kw: ['glucosa'] });
    K.label('Célula de músculo', [4.3, 2.55, 0], { kw: ['musculo', 'tejido adiposo'] });
    return { d: 14, th: 0.12, ph: 1.3, t: [-0.3, 0, 0], fit: 1.9 };
  } };

// ---------- folículo tiroideo ----------
S.foliculo = { cap: 'Tiroides en 3D: está hecha de folículos, esferas de células foliculares llenas de coloide con tiroglobulina. Las células atrapan yodo de la sangre (morado), lo unen a la tiroglobulina y, cuando la TSH de la hipófisis las estimula, liberan T4 y algo de T3 (naranja) a los capilares. Entre los folículos, las células C o parafoliculares hacen calcitonina.',
  build(K) {
    const geo = new K.T3.BoxGeometry(0.31, 0.31, 0.22);
    const Z = K.V(0, 0, 1);
    let center = null, colloid = null;
    const foll = (c, R, cut) => {
      const g = K.group(c);
      const dirs = fib(K, Math.round(54 * R * R)).filter((d) => !cut || d.z < 0.12);
      K.inst(geo, '#d48a78', dirs.length, (i, o) => { o.position.copy(dirs[i]).multiplyScalar(R); o.quaternion.setFromUnitVectors(Z, dirs[i]); }, { parent: g });
      const cr = R - 0.2;
      const col = cut ? K.group(null, null, g) : K.sph(cr, '#f0b93c', [0, 0, 0], { parent: g, seg: 28 });
      if (cut) {
        K.sph(cr, '#f0b93c', [0, 0, 0], { parent: col, seg: 32, phi: PI, rot: [0, PI, 0] });
        K.cyl(cr, cr, 0.02, '#f6c75a', [0, 0, 0.0], { parent: col, rot: [PI / 2, 0, 0], seg: 48 });
        for (let k = 0; k < 8; k++) { const a = (k / 8) * PI * 2; K.sph(0.11, '#fbe7b0', [Math.cos(a) * (cr - 0.08), Math.sin(a) * (cr - 0.08), 0.03], { parent: g, theta: PI / 2, rot: [-PI / 2, 0, 0] }); }
        center = g; colloid = col;
      }
      return g;
    };
    foll([0, 0, 0], 1.5, true);
    [[2.9, 0.9, -0.6, 1.2], [-2.8, 1.0, -0.4, 1.25], [0.4, 2.9, -0.9, 1.1], [-0.9, -2.8, -0.7, 1.2], [2.4, -2.1, -0.5, 1.05], [-2.9, -1.8, -1.0, 1.0]].forEach(([x, y, z, R]) => foll([x, y, z], R, false));
    const gC = K.group();
    [[1.6, 1.8, 0.3], [-1.7, 1.9, 0.2], [1.8, -1.0, 0.7], [-1.75, -1.1, 0.7]].forEach((p) => K.sph(0.3, '#a9d3f0', p, { parent: gC }));
    const capA = K.curve([[-4.8, -0.4, 1.0], [-2.4, -0.9, 1.5], [-0.8, -1.9, 1.3], [1.2, -1.8, 1.2], [2.6, -0.6, 1.4], [4.8, 0.2, 1.0]]);
    const capB = K.curve([[-4.5, 2.4, -1.4], [-1.6, 2.0, 0.6], [1.4, 1.9, 1.0], [4.6, 2.6, -1.0]]);
    const caps = K.group();
    K.tube(capA, 0.17, '#c8201f', { parent: caps, op: 0.8 }); K.tube(capB, 0.17, '#c8201f', { parent: caps, op: 0.8 });
    K.flow(capA, 5, () => K.rbc(0.14), 4, { orient: true }); K.flow(capB, 4, () => K.rbc(0.14), 3.6, { orient: true, phase: 0.3 });
    K.flow([[-0.8, -1.9, 1.3], [-0.2, -1.35, 0.55], [0, -0.6, 0.25]], 6, () => K.sph(0.07, '#8e5bd6'), 3.4);
    K.flow([[0.3, 0.4, 0.25], [0.85, 1.15, 0.6], [1.4, 1.9, 1.0], [3.0, 2.3, 0.0]], 6, () => K.sph(0.085, '#ff8a3d'), 4.2);
    K.flow([[1.2, -1.8, 1.2], [0.85, -1.35, 0.75]], 3, () => K.sph(0.06, '#2bb3a3'), 2.6);
    K.label('Folículo tiroideo', [0, 1.85, 0.8], { glow: center, kw: ['foliculo', 'tiroide'] });
    K.label('Coloide: tiroglobulina', [0.15, 0.05, 1.0], { glow: colloid, kw: ['coloide', 'tiroglobulina'] });
    K.label('Células foliculares', [-1.35, -0.45, 0.6], { kw: ['folicular', 'celula folicular'] });
    K.label('Célula C: calcitonina', [-1.7, 2.35, 0.3], { glow: gC, kw: ['celula c', 'calcitonina', 'parafolicular'] });
    K.label('Capilar', [-4.2, -0.6, 1.1], { glow: caps, kw: ['capilar', 'sangre'] });
    K.label('Entra el yodo', [-0.9, -1.45, 1.75], { kw: ['yodo', 'yoduro'] });
    K.label('Salen T4 y T3', [2.0, 1.55, 1.2], { kw: ['t4', 't3', 'hormona tiroidea'] });
    K.label('La TSH la estimula', [1.9, -2.05, 1.45], { kw: ['tsh'] });
    return { d: 11.5, th: 0.15, ph: 1.25, t: [0, 0.1, 0] };
  } };

// ---------- lobulillo hepático ----------
S.lobulillo = { cap: 'Lobulillo hepático en 3D: un hexágono con la vena central en medio y una tríada portal en cada esquina (rama de la vena porta, arteria hepática y conducto biliar). La sangre de la porta y de la arteria corre por los sinusoides hacia la vena central, entre cordones de hepatocitos que la limpian, guardan glucosa y fabrican proteínas; la bilis viaja al revés, hacia los conductos biliares de las esquinas. Las células de Kupffer son macrófagos que limpian la sangre.',
  build(K) {
    const R = 3.2, H = 1.1, r = K.rng(3);
    const at = (phi, rad, y = 0) => [Math.cos(phi) * rad, y, Math.sin(phi) * rad];
    K.cyl(R * 0.97, R * 0.97, H * 0.9, '#8e3b33', [0, 0, 0], { seg: 6, op: 0.32, rot: [0, 0, 0] });
    K.line(Array.from({ length: 7 }, (_, k) => at(PI / 6 + (k * PI) / 3, R, H / 2 + 0.02)), '#ffffff', { op: 0.6 });
    const cells = [];
    for (let k = 0; k < 12; k++) { const phi = (k * PI) / 6; const rmax = (k % 2 ? R : R * Math.cos(PI / 6)) - 0.6; for (let q = 0.62; q <= rmax; q += 0.31) cells.push([phi, q]); }
    const plates = K.inst(new K.T3.BoxGeometry(0.27, H * 0.85, 0.27), '#c98a5e', cells.length, (i, o) => { const [phi, q] = cells[i]; o.position.set(...at(phi, q)); o.rotation.y = -phi; });
    const cv = K.cyl(0.42, 0.42, H + 0.9, '#3f63c7', [0, 0, 0]);
    const gPV = K.group(), gHA = K.group(), gBD = K.group(), triads = [];
    for (let k = 0; k < 6; k++) {
      const phi = PI / 6 + (k * PI) / 3; const c = at(phi, R); const tx = -Math.sin(phi), tz = Math.cos(phi);
      K.cyl(0.6, 0.6, H * 0.95, '#e7dcc5', c, { op: 0.4 });
      K.cyl(0.25, 0.25, H + 0.6, '#6d5bb8', c, { parent: gPV });
      K.cyl(0.1, 0.1, H + 0.6, '#d8322f', [c[0] + tx * 0.36, 0, c[2] + tz * 0.36], { parent: gHA });
      K.cyl(0.1, 0.1, H + 0.6, '#2f9e55', [c[0] - tx * 0.36, 0, c[2] - tz * 0.36], { parent: gBD });
      triads.push(c);
    }
    for (let k = 0; k < 12; k++) { const phi = PI / 12 + (k * PI) / 6; const rs = (k % 2 ? R * 0.93 : R * 0.86) - 0.2; K.flow([at(phi, rs, 0.05), at(phi, (rs + 0.5) / 2, 0.08), at(phi, 0.5, 0.05)], 2, () => K.rbc(0.12), 3.6, { orient: true, phase: (k % 3) * 0.17 }); }
    for (let k = 0; k < 12; k++) { const phi = (k * PI) / 6; const rmax = (k % 2 ? R : R * Math.cos(PI / 6)) - 0.5; K.flow([at(phi, 0.6, H * 0.45), at(phi, rmax, H * 0.45)], 2, () => K.sph(0.055, '#36d26a'), 5, { phase: (k % 4) * 0.13 }); }
    const gK = K.group();
    for (let k = 0; k < 6; k++) { const phi = PI / 12 + ((k * 2 + (k % 2)) * PI) / 6; K.ico(0.13, '#b7c7d9', at(phi, 1.1 + r() * 1.2, 0.1), { parent: gK, flat: true }); }
    K.label('Vena central', [0, H / 2 + 0.75, 0], { glow: cv, kw: ['vena central', 'vena hepatica'] });
    K.label('Tríada portal', [triads[0][0], H / 2 + 0.95, triads[0][2]], { kw: ['triada', 'espacio porta'] });
    K.label('Rama de la vena porta', [triads[1][0], H / 2 + 0.7, triads[1][2]], { glow: gPV, kw: ['vena porta', 'porta'] });
    K.label('Arteria hepática', [triads[2][0], H / 2 + 0.7, triads[2][2]], { glow: gHA, kw: ['arteria hepatica'] });
    K.label('Conducto biliar', [triads[4][0], H / 2 + 0.7, triads[4][2]], { glow: gBD, kw: ['conducto biliar', 'via biliar', 'biliar', 'conducto'] });
    K.label('Cordones de hepatocitos', at(PI / 3, 1.7, H / 2 + 0.35), { glow: plates, kw: ['hepatocito', 'cordon'] });
    K.label('Sinusoides: la sangre va al centro', at(PI * 1.42, 1.9, H / 2 + 0.3), { kw: ['sinusoide', 'sangre'] });
    K.label('Bilis: va hacia afuera', at(-PI / 6, 2.0, H / 2 + 0.3), { kw: ['bilis'] });
    K.label('Célula de Kupffer', at(PI * 0.75, 1.5, H / 2 + 0.3), { glow: gK, kw: ['kupffer'] });
    return { d: 10.5, th: 0.2, ph: 0.95, t: [0, -0.2, 0] };
  } };
})();
