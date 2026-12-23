/* Atlas 3D scenes, part E: virus cycle, adaptive immunity, inflammation (leukocyte diapedesis), parasites. */
(() => {
const S = window.ATLAS_MICRO3D.scenes;
const PI = Math.PI;
const fib = (K, n) => Array.from({ length: n }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / n; const r = Math.sqrt(1 - y * y); const a = i * 2.399963; return K.V(Math.cos(a) * r, y, Math.sin(a) * r); });
// small enveloped virion
const mini = (K, p, s = 1, parent) => { const g = K.group(p, null, parent); K.sph(0.3 * s, '#e9d6ac', [0, 0, 0], { parent: g, seg: 16 }); for (const d of fib(K, 16)) { const c = K.cone(0.05 * s, 0.16 * s, '#d64534', [d.x * 0.36 * s, d.y * 0.36 * s, d.z * 0.36 * s], { parent: g, seg: 6 }); c.quaternion.setFromUnitVectors(K.UP, d); } return g; };
// antibody (Y): arms point along +y of the group
const ab = (K, p, s = 1, parent) => {
  const g = K.group(p, null, parent);
  K.cyl(0.05 * s, 0.05 * s, 0.5 * s, '#f4d03f', [0, -0.25 * s, 0], { parent: g, seg: 8 });
  for (const sg of [-1, 1]) { const a = sg * 0.6; K.cyl(0.045 * s, 0.045 * s, 0.45 * s, '#f4d03f', [Math.sin(a) * 0.22 * s, 0.19 * s, 0], { parent: g, rot: [0, 0, -a], seg: 8 }); K.sph(0.06 * s, '#e67e22', [Math.sin(a) * 0.44 * s, 0.38 * s, 0], { parent: g, seg: 10 }); }
  return g;
};
const aim = (K, g, dir) => { g.quaternion.setFromUnitVectors(K.UP, dir.clone().normalize()); return g; };
// neutrophil: pale cell with a three-lobed nucleus
const neut = (K, p, s = 1, parent) => { const g = K.group(p, null, parent); K.sph(0.38 * s, '#f4f1ea', [0, 0, 0], { parent: g, op: 0.78, seg: 20 }); [[-0.12, 0.05, 0.1], [0.1, 0.1, 0.08], [0.02, -0.12, 0.12]].forEach((q) => K.sph(0.12 * s, '#7d5ba6', q.map((v) => v * s), { parent: g, seg: 12 })); return g; };

// ---------- virus ----------
S.virus = { cap: 'Un virus en 3D y su ciclo. A la izquierda, un virus con envoltura, como la influenza o el coronavirus: las espículas de su envoltura de lípidos se pegan a un receptor específico, y dentro la cápside de proteínas protege su genoma de ARN o ADN. A la derecha, el ciclo dentro de una célula: 1 se pega al receptor, 2 entra, 3 libera su genoma, 4 lo copia y fabrica sus proteínas con los ribosomas de la célula, 5 se ensamblan virus nuevos y 6 salen a infectar otras células.',
  build(K) {
    const V0 = [-3.7, 0.9, 0], R = 1.45, c0 = K.V(...V0);
    const env = K.sph(R, '#e9d6ac', V0, { op: 0.42, seg: 40 });
    const dirs = fib(K, 60); const spikes = K.group();
    K.inst(new K.T3.CylinderGeometry(0.05, 0.07, 0.4, 8), '#b03a2e', dirs.length, (i, o) => { o.position.copy(dirs[i]).multiplyScalar(R + 0.18).add(c0); o.quaternion.setFromUnitVectors(K.UP, dirs[i]); }, { parent: spikes });
    K.inst(new K.T3.SphereGeometry(0.16, 12, 10), '#e74c3c', dirs.length, (i, o) => { o.position.copy(dirs[i]).multiplyScalar(R + 0.43).add(c0); o.quaternion.setFromUnitVectors(K.UP, dirs[i]); o.scale.set(1, 1.3, 1); }, { parent: spikes });
    const capsid = K.ico(0.95, '#5d9fd6', V0, { detail: 0, flat: true, op: 0.6 });
    const gp = []; for (let k = 0; k <= 64; k++) { const a = k * 0.6; const rr = 0.5 * Math.sin((k / 64) * PI) + 0.08; gp.push([V0[0] + Math.cos(a) * rr, V0[1] + (k / 64 - 0.5) * 1.15, V0[2] + Math.sin(a) * rr]); }
    const genome = K.tube(gp, 0.045, '#f39c12', { seg: 260, rs: 6 });
    // host cell: a dome of membrane with the cycle inside
    const C = K.V(3.6, -7.0, -1.0), RC = 6.5;
    K.sph(RC, '#f6cbbb', [C.x, C.y, C.z], { op: 0.33, seg: 72 });
    const nuc = K.sph(1.0, '#8e6bbf', [4.7, -2.7, -0.2], { op: 0.85 });
    const on = (dx, dy, dz, k = 0) => { const d = K.V(dx, dy, dz).normalize(); return [C.clone().addScaledVector(d, RC + k), d]; };
    const [P1, d1] = on(-0.45, 1, 0.15);
    const g1 = K.group(); const rc = K.cyl(0.06, 0.06, 0.35, '#2bb3a3', null, { parent: g1 }); rc.position.copy(P1).addScaledVector(d1, 0.12); rc.quaternion.setFromUnitVectors(K.UP, d1);
    const v1 = mini(K, null, 1, g1); v1.position.copy(P1).addScaledVector(d1, 0.6);
    const g2 = K.group(); const P2 = P1.clone().addScaledVector(d1, -1.0).add(K.V(0.45, 0, 0.2));
    K.sph(0.45, '#fbe3da', [P2.x, P2.y, P2.z], { parent: g2, op: 0.4 }); mini(K, [P2.x, P2.y, P2.z], 0.75, g2);
    const g3 = K.group(); K.tube([[P2.x + 0.6, P2.y - 0.3, 0.3], [P2.x + 0.9, P2.y - 0.6, 0.5], [P2.x + 1.3, P2.y - 0.45, 0.4], [P2.x + 1.5, P2.y - 0.8, 0.5]], 0.04, '#f39c12', { parent: g3, seg: 40, rs: 6 });
    const g4 = K.group(); const r = K.rng(9);
    for (let k = 0; k < 5; k++) { const x = 2.6 + r() * 1.3, y = -2.1 - r() * 0.7, z = 0.5 + r() * 0.5; K.tube([[x, y, z], [x + 0.25, y + 0.15, z], [x + 0.5, y - 0.05, z + 0.1]], 0.035, '#f39c12', { parent: g4, seg: 16, rs: 5 }); for (let q = 0; q < 3; q++) K.sph(0.06, '#34495e', [x + q * 0.2, y + 0.12, z + 0.05], { parent: g4, seg: 8 }); }
    for (let k = 0; k < 6; k++) K.sph(0.07, '#d64534', [3.0 + r() * 1.4, -1.5 - r() * 0.5, 0.6 + r() * 0.4], { parent: g4, seg: 8 });
    const g5 = K.group(); mini(K, [5.0, -1.45, 0.75], 0.8, g5); K.ico(0.2, '#5d9fd6', [5.55, -1.9, 0.8], { parent: g5, detail: 0, flat: true });
    const [P6, d6] = on(0.35, 1, 0.1);
    const g6 = K.group(); const v6 = mini(K, null, 1, g6); v6.position.copy(P6).addScaledVector(d6, 0.12);
    const out = P6.clone().addScaledVector(d6, 0.5);
    K.flow([[out.x, out.y, out.z], [out.x + 0.9, out.y + 1.2, out.z + 0.2], [out.x + 1.6, out.y + 2.6, out.z + 0.3]], 2, () => mini(K, null, 0.85), 5);
    K.flow([[-1.8, 1.7, 0.3], [-0.4, 0.8, 0.2], [P1.x + d1.x * 0.6, P1.y + d1.y * 0.6, P1.z + d1.z * 0.6]], 2, () => mini(K, null, 1), 5, { window: [0, 0.9] });
    K.label('Envoltura de lípidos', [-5.45, 2.0, 0.6], { glow: env, kw: ['envoltura', 'lipido', 'jabon', 'alcohol'] });
    K.label('Espículas', [-2.15, 2.55, 0.6], { glow: spikes, kw: ['espicula'] });
    K.label('Cápside de proteínas', [-3.7, -0.35, 1.25], { glow: capsid, kw: ['capside'] });
    K.label('Genoma: ARN o ADN', [-3.6, 1.15, 1.35], { glow: genome, kw: ['genoma', 'arn', 'adn', 'material genetico'] });
    K.label('1 Se pega al receptor', [P1.x - 0.4, P1.y + 1.15, P1.z + 0.4], { glow: g1, kw: ['adherirse', 'receptor', 'se une'] });
    K.label('2 Entra', [P2.x - 0.7, P2.y - 0.35, P2.z + 0.5], { glow: g2, kw: ['entrar', 'entra'] });
    K.label('3 Libera su genoma', [P2.x + 1.5, P2.y - 1.15, 0.6], { glow: g3, kw: ['liberar el genoma', 'libera'] });
    K.label('4 Lo copia y hace sus proteínas', [3.3, -3.05, 1.0], { glow: g4, kw: ['copiarlo', 'copia', 'fabricar', 'proteina', 'transcriptasa inversa', 'retroviru', 'aciclovir'] });
    K.label('5 Se ensamblan', [5.4, -2.35, 1.0], { glow: g5, kw: ['ensamblarse', 'ensambla'] });
    K.label('6 Salen', [P6.x + 0.9, P6.y + 0.75, P6.z + 0.4], { glow: g6, kw: ['salir', 'salen', 'oseltamivir'] });
    K.label('Núcleo de la célula', [4.7, -3.85, 0.5], { glow: nuc, kw: ['nucleo', 'inserta', 'latente'] });
    return { d: 14, th: 0.1, ph: 1.32, t: [0.6, 0.1, 0], fit: 1.9 };
  } };

// ---------- inmunidad adaptativa ----------
S.inmune = { cap: 'Inmunidad adaptativa en 3D. La célula dendrítica presenta un pedazo del microbio (antígeno) en su MHC II al linfocito T CD4 cooperador, que dirige la respuesta con citocinas. El linfocito B, ayudado por el CD4, se vuelve célula plasmática y fabrica anticuerpos que marcan a la bacteria para destruirla. El linfocito T CD8 citotóxico mata a las células infectadas por virus.',
  build(K) {
    const r = K.rng(4);
    const plasma = K.group([-4.9, 0.9, 0]); K.sph(1.0, '#8fb8de', [0, 0, 0], { parent: plasma, op: 0.9 }); K.sph(0.46, '#2e4a7a', [-0.42, 0.2, 0.58], { parent: plasma });
    for (let k = 0; k < 8; k++) { const a = (k / 8) * PI * 2; K.sph(0.07, '#152238', [-0.42 + Math.cos(a) * 0.3, 0.2 + Math.sin(a) * 0.3, 1.0], { parent: plasma, seg: 8 }); }
    const B = K.group([-3.3, -2.3, 0.3]); K.sph(0.72, '#a9cce3', [0, 0, 0], { parent: B, op: 0.85 }); K.sph(0.56, '#34495e', [0.05, 0.05, 0.12], { parent: B, op: 0.9 });
    for (const d of fib(K, 10)) { if (d.z < -0.2) continue; aim(K, ab(K, [d.x * 0.85, d.y * 0.85, d.z * 0.85], 0.55, B), d); }
    const bac = K.group([-1.3, 0.5, 0]); K.cap(0.55, 1.6, '#6dbb5f', [0, 0, 0], { parent: bac, rot: [0, 0, PI / 2] });
    const ags = K.group(); for (let k = 0; k < 10; k++) { const a = r() * PI * 2, x = -1.1 + r() * 2.2; K.sph(0.08, '#e67e22', [x, Math.cos(a) * 0.56, Math.sin(a) * 0.56], { parent: ags, seg: 8 }); } bac.add(ags);
    const abs = K.group();
    [[0, 1, 0.2], [0.8, 0.8, 0.3], [-0.9, 0.7, 0.4], [0.3, -1, 0.3], [-0.6, -0.9, 0.2], [1.3, 0.1, 0.6], [-1.5, 0.2, 0.6], [0.1, 0.3, 1]].forEach(([x, y, z]) => { const d = K.V(x, y, z).normalize(); const p = K.V(-1.3, 0.5, 0).add(K.V(d.x * 1.0, d.y * 0.62, d.z * 0.62)).addScaledVector(d, 0.42); aim(K, ab(K, [p.x, p.y, p.z], 0.9, abs), d.clone().negate()); });
    K.flow([[-4.0, 1.1, 0.7], [-3.1, 1.5, 0.9], [-2.2, 1.3, 0.8]], 4, () => { const g = ab(K, null, 0.7); g.rotation.z = -PI / 2; abs.add(g); return g; }, 3.2);
    const DC = K.group([2.9, 1.3, -0.3]); K.sph(0.75, '#d7bde2', [0, 0, 0], { parent: DC });
    for (let k = 0; k < 8; k++) { const a = (k / 8) * PI * 2 + 0.3, b = (r() - 0.5) * 1.2; K.tube([[0, 0, 0], [Math.cos(a) * 0.9, Math.sin(a) * 0.9, b * 0.5], [Math.cos(a + 0.2) * 1.6, Math.sin(a + 0.2) * 1.6, b]], 0.09, '#d7bde2', { parent: DC, seg: 16, rs: 6 }); }
    const mhc = K.group([2.45, 0.6, 0.35]); K.cyl(0.1, 0.13, 0.22, '#922b21', [0, 0, 0], { parent: mhc, rot: [0.6, 0, -0.5] }); K.sph(0.07, '#e67e22', [-0.05, -0.1, 0.05], { parent: mhc, seg: 8 });
    const T4 = K.group([1.75, -0.35, 0.65]); K.sph(0.68, '#76d7c4', [0, 0, 0], { parent: T4 }); K.sph(0.5, '#117a65', [0.05, 0.05, 0.2], { parent: T4, op: 0.85 }); K.cyl(0.06, 0.06, 0.25, '#0e6655', [0.45, 0.6, -0.1], { parent: T4, rot: [0, 0, -0.7] });
    K.flow([[1.2, -0.8, 0.9], [-0.6, -1.5, 0.9], [-2.6, -2.0, 0.8]], 6, () => K.sph(0.07, '#f7dc6f', null, { seg: 8 }), 3.4);
    const T8 = K.group([3.4, -2.45, 0.35]); K.sph(0.68, '#48c9b0', [0, 0, 0], { parent: T8 }); K.sph(0.48, '#0b5345', [-0.1, 0.05, 0.22], { parent: T8, op: 0.85 });
    for (let k = 0; k < 6; k++) K.sph(0.06, '#c0392b', [0.35 + r() * 0.2, -0.2 + r() * 0.4, 0.35], { parent: T8, seg: 8 });
    const inf = K.group([5.1, -2.1, 0]); K.sph(0.9, '#f5b7b1', [0, 0, 0], { parent: inf, op: 0.8 }); for (let k = 0; k < 5; k++) mini(K, [(r() - 0.5) * 0.9, (r() - 0.5) * 0.9, 0.2 + r() * 0.3], 0.45, inf);
    K.flow([[4.0, -2.35, 0.6], [4.4, -2.25, 0.6]], 4, () => K.sph(0.05, '#8e44ad', null, { seg: 8 }), 1.6);
    K.label('Bacteria con antígenos', [-1.3, 1.65, 0.5], { glow: bac, kw: ['bacteria', 'antigeno', 'microbio'] });
    K.label('Anticuerpos: IgM, IgG, IgA, IgE', [-1.2, -0.75, 1.1], { glow: abs, kw: ['anticuerpo', 'igm', 'igg', 'iga', 'ige', 'inmunoglobulina', 'vacuna'] });
    K.label('Célula plasmática', [-4.9, 2.2, 0.3], { glow: plasma, kw: ['plasmatica'] });
    K.label('Linfocito B', [-3.3, -3.3, 0.5], { glow: B, kw: ['linfocito b'] });
    K.label('Célula dendrítica: presenta el antígeno', [3.0, 2.55, 0], { glow: DC, kw: ['dendritica', 'presenta', 'mhc', 'macrofago'] });
    K.label('MHC II', [2.2, 0.95, 0.7], { glow: mhc, kw: ['mhc'] });
    K.label('Linfocito T CD4 cooperador', [1.6, -1.35, 0.9], { glow: T4, kw: ['cd4', 'cooperador', 'colaborador', 'vih', 'sida'] });
    K.label('Citocinas', [-0.5, -1.9, 1.0], { kw: ['citocina', 'interleucina', 'dirigen'] });
    K.label('Linfocito T CD8 citotóxico', [3.3, -3.45, 0.5], { glow: T8, kw: ['cd8', 'citotoxico', 'matan'] });
    K.label('Célula infectada', [5.2, -0.95, 0.3], { glow: inf, kw: ['infectada'] });
    return { d: 13.5, th: 0.08, ph: 1.32, t: [0, -0.3, 0], fit: 1.85 };
  } };

// ---------- inflamación: los leucocitos salen del vaso ----------
S.diapedesis = { cap: 'Inflamación en 3D. Fase vascular: la vénula se dilata (rubor y calor) y se vuelve permeable: sale plasma al tejido (tumor o edema). Fase celular: el neutrófilo 1 rueda sobre el endotelio gracias a las selectinas, 2 se adhiere con las integrinas, 3 atraviesa la pared (diapédesis), 4 sigue las señales químicas hasta el agresor (quimiotaxis) y 5 lo fagocita. El mastocito libera histamina y las prostaglandinas sensibilizan las terminaciones nerviosas: dolor.',
  build(K) {
    const r = K.rng(21);
    const wall = K.group();
    K.shell(1.35, 1.48, 12, '#f3d9d4', null, { parent: wall, rot: [0, 0, PI / 2], start: PI, arc: PI / 2 + 0.55 });
    K.shell(1.48, 1.58, 12, '#d9b99b', null, { parent: wall, rot: [0, 0, PI / 2], start: PI, arc: PI / 2 + 0.55 });
    K.box([12, 2.6, 3.6], '#f3e2d3', [0, -3.0, 0], { op: 0.2 });
    for (let k = 0; k < 3; k++) K.flow([[-6.2, -0.95 + k * 0.32, -0.6 + k * 0.5], [0, -0.85 + k * 0.32, -0.5 + k * 0.5], [6.2, -0.95 + k * 0.32, -0.6 + k * 0.5]], 6, () => K.rbc(0.2), 3.2 + k * 0.4, { orient: true, phase: k * 0.2 });
    const neuts = K.group();
    const n1 = neut(K, [-4.2, -0.97, 0], 1, neuts);
    K.on((t) => { const u = (t * 0.35) % 1; n1.position.x = -5.2 + u * 2.0; n1.rotation.z = -u * 2.0 / 0.38; });
    const n2 = neut(K, [-1.6, -1.12, 0], 1, neuts); n2.scale.set(1.3, 0.62, 1.3);
    const integ = K.group(); for (let k = 0; k < 5; k++) K.sph(0.05, '#5dade2', [-1.95 + k * 0.17, -1.33, (r() - 0.5) * 0.4], { parent: integ, seg: 8 });
    const n3 = K.group([0.6, 0, 0], null, neuts);
    K.sph(0.3, '#f4f1ea', [0, -1.12, 0], { parent: n3, op: 0.78 }); K.cyl(0.11, 0.11, 0.42, '#f4f1ea', [0, -1.47, 0], { parent: n3, op: 0.78 }); K.sph(0.3, '#f4f1ea', [0, -1.86, 0], { parent: n3, op: 0.78 });
    K.sph(0.1, '#7d5ba6', [0.05, -1.08, 0.08], { parent: n3, seg: 10 }); K.sph(0.1, '#7d5ba6', [-0.05, -1.86, 0.1], { parent: n3, seg: 10 }); K.sph(0.09, '#7d5ba6', [0.08, -1.95, -0.05], { parent: n3, seg: 10 });
    const n4 = neut(K, [2.3, -2.6, 0.3], 1, neuts); K.ell([0.3, 0.14, 0.16], '#f4f1ea', [0.36, -0.12, 0], { parent: n4, op: 0.78, rot: [0, 0, -0.35] });
    K.on((t) => { n4.position.x = 2.2 + 0.25 * (0.5 + 0.5 * Math.sin(t * 1.2)); n4.position.y = -2.6 - 0.08 * (0.5 + 0.5 * Math.sin(t * 1.2)); });
    const bacs = K.group(); for (let k = 0; k < 6; k++) K.cap(0.09, 0.3, '#58d68d', [3.7 + r() * 0.9, -3.0 - r() * 0.6, 0.2 + r() * 0.6], { parent: bacs, rot: [r() * PI, r() * PI, r() * PI] });
    const n5 = neut(K, [4.6, -2.85, -0.1], 1.1, neuts); K.cap(0.09, 0.3, '#58d68d', [0.25, -0.05, 0.15], { parent: n5, rot: [0, 0, 1.2] });
    const mast = K.group([-3.4, -2.9, 0.4]); K.sph(0.5, '#c39bd3', [0, 0, 0], { parent: mast, op: 0.8 }); for (const d of fib(K, 18)) K.sph(0.06, '#5b2c6f', [d.x * 0.38, d.y * 0.38, d.z * 0.38], { parent: mast, seg: 8 });
    K.flow([[-3.3, -2.45, 0.5], [-3.1, -2.0, 0.4], [-2.95, -1.68, 0.3]], 5, () => K.sph(0.05, '#a569bd', null, { seg: 8 }), 2.4);
    for (let k = 0; k < 3; k++) K.flow([[-2.7 + k * 0.3, -1.25, 0.3 + k * 0.25], [-2.6 + k * 0.3, -1.8, 0.6 + k * 0.2], [-2.4 + k * 0.3, -2.7, 0.9 + k * 0.15]], 3, () => K.sph(0.06, '#5dade2', null, { seg: 8, op: 0.8 }), 2.8, { phase: k * 0.3 });
    const nerve = K.tube([[-0.6, -4.1, -0.4], [0.3, -3.6, -0.3], [1.1, -4.0, -0.2], [1.9, -3.5, -0.3], [2.6, -3.9, -0.4]], 0.04, '#f4d03f', { seg: 60, rs: 6 });
    K.label('Vénula dilatada: rubor y calor', [-4.6, 0.25, -1.4], { glow: wall, kw: ['rubor', 'calor', 'dilatan', 'dilata', 'vasodilatacion', 'fase vascular'] });
    K.label('1 Rueda (selectinas)', [-4.2, -0.3, 0.4], { glow: neuts, kw: ['ruedan', 'rodamiento', 'selectina', 'neutrofilo'] });
    K.label('2 Se adhiere (integrinas)', [-1.6, -0.55, 0.5], { glow: integ, kw: ['adhieren', 'adhiere', 'adhesion', 'integrina'] });
    K.label('3 Atraviesa la pared', [0.75, -0.6, 0.5], { glow: n3, kw: ['atraviesan', 'atraviesa', 'diapedesi'] });
    K.label('4 Va hacia el agresor', [2.4, -2.0, 0.7], { glow: n4, kw: ['hacia el agresor', 'quimiotaxi'] });
    K.label('5 Lo fagocita', [4.7, -2.15, 0.4], { glow: n5, kw: ['fagocita', 'fagocitosi'] });
    K.label('Bacterias: el agresor', [4.0, -3.85, 0.8], { glow: bacs, kw: ['bacteria', 'agresion', 'agresor'] });
    K.label('Mastocito: histamina', [-3.4, -3.6, 0.7], { glow: mast, kw: ['mastocito', 'histamina'] });
    K.label('Sale plasma: edema (tumor)', [-2.3, -2.55, 1.25], { kw: ['tumor', 'hinchazon', 'permeable', 'edema'] });
    K.label('Terminación nerviosa: dolor', [1.0, -4.45, -0.1], { glow: nerve, kw: ['dolor', 'prostaglandina'] });
    return { d: 13, th: 0.22, ph: 1.0, t: [0, -1.6, 0], fit: 1.85 };
  } };

// ---------- parásitos ----------
S.parasitos = { cap: 'Parásitos en 3D (no están a escala: los protozoarios miden micras y una tenia, metros). Arriba, protozoarios del intestino y genitales: Entamoeba histolytica, cuyo trofozoíto se come a los eritrocitos, y su quiste de cuatro núcleos, que es el que contagia; Giardia, con sus dos núcleos que parecen ojos, y Trichomonas. En medio, los de la sangre y los tejidos: Trypanosoma cruzi, Plasmodium dentro de un eritrocito y Toxoplasma. Abajo, helmintos: Taenia solium con su escólex de ganchos y ventosas y sus proglótidos llenos de huevos, el cisticerco, Ascaris y Enterobius.',
  build(K) {
    const r = K.rng(31);
    // Entamoeba trophozoite with swallowed red cells
    const E = K.group([-4.3, 2.3, 0]); const ecol = '#dcc9a8';
    K.ell([0.85, 0.62, 0.42], ecol, [0, 0, 0], { parent: E, op: 0.8 });
    const ps = [[0.8, 0.32, 0, 0.36], [-0.65, -0.5, 0.05, 0.3], [0.15, 0.62, 0, 0.26]].map(([x, y, z, s]) => K.ell([s, s * 0.7, s * 0.7], ecol, [x, y, z], { parent: E, op: 0.8 }));
    const ps0 = ps.map((p) => p.scale.clone());
    K.on((t) => ps.forEach((p, i) => p.scale.copy(ps0[i]).multiplyScalar(1 + 0.18 * Math.sin(t * 1.7 + i * 2))));
    K.tor(0.13, 0.03, '#6c3483', [-0.25, 0.12, 0.36], { parent: E }); K.sph(0.035, '#4a235a', [-0.25, 0.12, 0.38], { parent: E, seg: 8 });
    [[0.2, -0.1, 0.12], [0.45, 0.15, -0.05], [-0.05, -0.32, -0.08]].forEach((p) => { const m = K.rbc(0.17); m.position.set(...p); m.rotation.set(r() * PI, 0, r() * PI); E.add(m); });
    const cy = K.group([-1.8, 2.4, 0]); K.sph(0.45, '#efe3c8', [0, 0, 0], { parent: cy, op: 0.6 });
    [[-0.15, 0.12, 0.2], [0.15, 0.14, 0.15], [-0.12, -0.15, 0.18], [0.16, -0.13, 0.2]].forEach((p) => K.tor(0.075, 0.02, '#6c3483', p, { parent: cy, seg: 24 }));
    // Giardia (two nuclei like eyes) and Trichomonas
    const pear = [[0.001, 0.75], [0.33, 0.62], [0.48, 0.28], [0.44, -0.12], [0.26, -0.5], [0.07, -0.75], [0.001, -0.8]];
    const G = K.group([0.4, 2.35, 0]); K.lathe(pear, '#a9cce3', [0, 0, 0], { parent: G, s: [1, 1, 0.35] });
    [-0.16, 0.16].forEach((x) => K.ell([0.11, 0.08, 0.04], '#1f618d', [x, 0.28, 0.16], { parent: G }));
    [-0.12, -0.04, 0.04, 0.12].forEach((x) => K.tube([[x, -0.7, 0], [x * 2.2, -1.0, 0.05], [x * 1.4, -1.3, 0]], 0.014, '#7fb3d5', { parent: G, seg: 20, rs: 4 }));
    const T = K.group([2.9, 2.3, 0]); K.lathe([[0.001, 0.7], [0.32, 0.6], [0.45, 0.25], [0.4, -0.15], [0.22, -0.5], [0.05, -0.68], [0.001, -0.7]], '#abebc6', [0, 0, 0], { parent: T, s: [1, 1, 0.6] });
    K.cyl(0.02, 0.02, 0.5, '#e8f8f5', [0, -0.88, 0], { parent: T });
    [-0.24, -0.08, 0.08, 0.24].forEach((x) => K.tube([[x * 0.4, 0.68, 0], [x, 1.0, 0.05], [x * 1.5, 1.25, 0]], 0.014, '#58d68d', { parent: T, seg: 20, rs: 4 }));
    K.tube(Array.from({ length: 12 }, (_, k) => [0.42 - k * 0.012, 0.6 - k * 0.08, 0.22 + 0.06 * Math.sin(k * 1.6)]), 0.018, '#58d68d', { parent: T, seg: 40, rs: 4 });
    K.sph(0.09, '#1e8449', [0, 0.25, 0.2], { parent: T, seg: 10 });
    // Trypanosoma among red cells, Plasmodium ring inside a red cell, Toxoplasma crescents
    const Tr = K.group([-3.9, -0.1, 0]); const trb = K.group(null, [0, 0, PI / 2], Tr);
    K.lathe([[0.001, 0.9], [0.06, 0.7], [0.12, 0.3], [0.13, 0], [0.11, -0.4], [0.05, -0.8], [0.001, -0.95]], '#c39bd3', [0, 0, 0], { parent: trb });
    K.tube([[0, 0.88, 0], [0.08, 1.15, 0.02], [-0.05, 1.4, 0], [0.04, 1.65, 0]], 0.016, '#a569bd', { parent: trb, seg: 30, rs: 4 });
    K.tube(Array.from({ length: 12 }, (_, k) => [0.14 + 0.05 * Math.sin(k * 1.4), -0.4 + k * 0.12, 0.02]), 0.018, '#a569bd', { parent: trb, seg: 40, rs: 4 });
    K.sph(0.05, '#4a235a', [0, -0.62, 0.06], { parent: trb, seg: 8 });
    K.on((t) => { trb.rotation.z = PI / 2 + 0.18 * Math.sin(t * 3); trb.position.x = 0.15 * Math.sin(t * 0.8); });
    [[-4.7, 0.55, -0.4], [-3.1, -0.75, -0.3], [-4.6, -0.85, 0.1]].forEach((p) => { const m = K.rbc(0.32); m.position.set(...p); m.rotation.set(PI / 2 + (r() - 0.5), r() - 0.5, 0); });
    const pl = K.group([-0.9, -0.1, 0]); const rb = K.rbc(0.62); rb.rotation.x = PI / 2; pl.add(rb); rb.position.set(0, 0, 0);
    K.tor(0.17, 0.035, '#8e44ad', [0.1, 0.08, 0.16], { parent: pl }); K.sph(0.06, '#c0392b', [0.27, 0.08, 0.17], { parent: pl, seg: 10 });
    const tx = K.group([1.6, -0.1, 0]); [[-0.42, 0.32, 0.6], [0.45, 0.2, 2.6], [0.0, -0.45, 4.4]].forEach(([x, y, a]) => { K.tor(0.24, 0.08, '#f0b27a', [x, y, 0], { parent: tx, arc: 2.2, rot: [0, 0, a] }); K.sph(0.06, '#a04000', [x + Math.cos(a + 1.1) * 0.24, y + Math.sin(a + 1.1) * 0.24, 0.07], { parent: tx, seg: 8 }); });
    // helminths: Taenia scolex and proglottids, cysticercus, Ascaris, Enterobius
    const sc = K.group([-5.25, -2.45, 0], [0, 0, PI / 2]); const tcol = '#f3e5c8';
    K.sph(0.4, tcol, [0, 0, 0], { parent: sc });
    [[0.38, 0, 0, [0, PI / 2, 0]], [-0.38, 0, 0, [0, PI / 2, 0]], [0, 0, 0.38, null], [0, 0, -0.38, null]].forEach(([x, y, z, rot]) => K.tor(0.11, 0.04, '#dcc39a', [x, y + 0.02, z], { parent: sc, rot: rot || undefined }));
    K.cyl(0.13, 0.16, 0.18, tcol, [0, 0.45, 0], { parent: sc });
    const hooks = K.group(null, null, sc);
    for (let k = 0; k < 24; k++) { const a = (k / 12) * PI * 2 + (k >= 12 ? 0.26 : 0), rr = k >= 12 ? 0.11 : 0.17, y = k >= 12 ? 0.58 : 0.52; K.cone(0.025, 0.12, '#7e5109', [Math.cos(a) * rr, y, Math.sin(a) * rr], { parent: hooks, rot: [Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9], seg: 5 }); }
    K.cyl(0.11, 0.11, 0.5, tcol, [0, -0.62, 0], { parent: sc });
    const prog = K.group(); let x = -4.3;
    for (let k = 0; k < 11; k++) { const w = 0.16 + k * 0.03, h = 0.22 + k * 0.035; x += w / 2 + 0.03; K.box([w, h, 0.12], k > 6 ? '#e9d3a4' : tcol, [x, -2.45 + 0.08 * Math.sin(k * 0.9), 0], { parent: prog }); if (k > 6) for (let q = 0; q < 4; q++) K.sph(0.035, '#8d6e3f', [x + (r() - 0.5) * w * 0.6, -2.45 + (r() - 0.5) * h * 0.6, 0.07], { parent: prog, seg: 6 }); x += w / 2; }
    const cyst = K.group([1.0, -2.45, 0]); K.sph(0.52, '#d6eaf8', [0, 0, 0], { parent: cyst, op: 0.4 }); K.sph(0.15, '#fdfefe', [0.15, 0, 0.12], { parent: cyst, seg: 14 });
    const asc = K.group(); K.tube([[2.2, -2.1, 0], [3.0, -2.65, 0.2], [3.8, -2.1, 0], [4.6, -2.7, -0.2], [5.45, -2.3, 0]], 0.13, '#f5cba7', { parent: asc, seg: 120, rs: 12 });
    K.on((t) => { asc.rotation.x = 0.12 * Math.sin(t * 1.3); });
    const ent = K.group(); K.tube([[4.0, -3.45, 0.2], [4.4, -3.6, 0.25], [4.9, -3.5, 0.2]], 0.035, '#fdfefe', { parent: ent, seg: 30, rs: 6 }); K.cone(0.035, 0.25, '#fdfefe', [5.05, -3.48, 0.2], { parent: ent, rot: [0, 0, -PI / 2], seg: 6 });
    K.label('Entamoeba histolytica: se come los eritrocitos', [-4.3, 3.2, 0], { glow: E, kw: ['entamoeba', 'amiba', 'amibiasi', 'trofozoito', 'absceso hepatico amebiano'] });
    K.label('Quiste: 4 núcleos', [-1.8, 3.05, 0], { glow: cy, kw: ['quiste de entamoeba', 'eliminar los quiste'] });
    K.label('Giardia', [0.4, 3.35, 0], { glow: G, kw: ['giardia'] });
    K.label('Trichomonas', [2.9, 3.4, 0], { glow: T, kw: ['trichomona'] });
    K.label('Trypanosoma cruzi (Chagas)', [-3.9, 0.85, 0.3], { glow: Tr, kw: ['trypanosoma', 'chaga'] });
    K.label('Plasmodium en un eritrocito', [-0.9, 0.85, 0.3], { glow: pl, kw: ['plasmodium', 'paludismo', 'malaria'] });
    K.label('Toxoplasma', [1.6, 0.75, 0.3], { glow: tx, kw: ['toxoplasma'] });
    K.label('Taenia solium: ganchos y ventosas', [-5.0, -1.7, 0.3], { glow: sc, kw: ['taenia', 'tenia', 'escolex', 'gancho', 'ventosa'] });
    K.label('Proglótidos con huevos', [-2.2, -1.85, 0.3], { glow: prog, kw: ['proglotido', 'huevo'] });
    K.label('Cisticerco', [1.0, -1.75, 0.3], { glow: cyst, kw: ['cisticerco', 'cisticercosi', 'neurocisticercosi', 'con quiste', 'forman quiste'] });
    K.label('Ascaris', [3.8, -1.6, 0.3], { glow: asc, kw: ['ascari', 'nematodo'] });
    K.label('Enterobius (oxiuro)', [4.5, -3.95, 0.3], { glow: ent, kw: ['enterobiu', 'oxiuro'] });
    return { d: 14, th: 0, ph: 1.4, t: [0, 0.15, 0], fit: 1.75 };
  } };
})();
