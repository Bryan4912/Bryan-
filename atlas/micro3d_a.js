/* Atlas 3D scenes, part A: stomach, eye, bone, muscle and histology. */
(() => {
const S = window.ATLAS_MICRO3D.scenes;
const PI = Math.PI;

// ---------- glándula gástrica ----------
S.glandula = { cap: 'Glándula gástrica en 3D: en el cuello, células mucosas; en medio, células parietales (rosas) que producen ácido clorhídrico y factor intrínseco; en el fondo, células principales (moradas) con pepsinógeno y células enteroendocrinas (amarillas) con gastrina. Los puntos rojos son protones que salen hacia la luz.',
  build(K) {
    K.box([10, 0.35, 5], '#f1c4b4', [0, 3.3, -0.4]);
    K.box([10, 6.6, 0.3], '#f7e1d6', [0, 0, -1.6], { op: 0.5 });
    const gM = K.group(), gP = K.group(), gC = K.group(), gE = K.group();
    const R0 = 0.95;
    for (let y = 2.7; y > -2.8; y -= 0.62) {
      for (let i = 0; i <= 5; i++) {
        const a = (PI * i) / 5, x = Math.cos(a) * R0, z = -Math.sin(a) * R0;
        if (y > 1.7) { K.ell([0.36, 0.3, 0.26], '#f5e6da', [x, y, z], { parent: gM }); K.sph(0.09, '#8a6fc4', [x * 1.15, y - 0.1, z * 1.15], { parent: gM }); }
        else if (y > -0.7) { K.ico(0.36, '#ee7e9c', [x * 1.08, y, z * 1.08], { parent: gP, flat: true }); K.sph(0.1, '#5b2a86', [x * 1.2, y, z * 1.2], { parent: gP }); }
        else { K.box([0.5, 0.48, 0.42], '#9a8fd6', [x * 1.05, y, z * 1.05], { parent: gC, rot: [0, a, 0] }); K.sph(0.11, '#3e2d7d', [x * 1.22, y - 0.12, z * 1.22], { parent: gC }); }
      }
    }
    for (let i = 0; i < 5; i++) { const a = (PI * i) / 4; K.box([0.5, 0.45, 0.42], '#9a8fd6', [Math.cos(a) * 0.55, -3.2, -Math.sin(a) * 0.55], { parent: gC }); }
    [[0.9, -2.4, -0.4], [-0.85, -1.8, -0.5], [0.1, -3.4, -0.6]].forEach((p) => K.sph(0.17, '#f0c24b', p, { parent: gE }));
    K.cyl(0.55, 0.45, 6.3, '#fff6f0', [0, 0, -0.1], { op: 0.18, open: true });
    K.flow([[0, -0.8, 0.1], [0, 1, 0.15], [0, 3.4, 0.2], [0.2, 4.2, 0.4]], 9, () => K.sph(0.09, '#e3404b'), 3.2);
    K.flow([[0.15, -0.5, 0.1], [0.15, 1.2, 0.15], [0.15, 3.4, 0.2], [-0.2, 4.2, 0.3]], 5, () => K.sph(0.08, '#2e8b57'), 3.6, { phase: 0.4 });
    K.label('Luz del estómago: pH 1 a 2', [0, 4.3, 0], { kw: ['luz', 'jugo gastrico'] });
    K.label('Células mucosas del cuello', [-1.4, 2.4, -0.5], { glow: gM, kw: ['mucosa', 'moco'] });
    K.label('Células parietales: ácido y factor intrínseco', [-1.6, 0.6, -0.5], { glow: gP, kw: ['parietal', 'acido clorhidrico'] });
    K.label('Células principales: pepsinógeno', [1.6, -1.6, -0.5], { glow: gC, kw: ['principal', 'pepsinogeno'] });
    K.label('Enteroendocrinas: gastrina', [1.4, -3.1, -0.4], { glow: gE, kw: ['enteroendocrina', 'gastrina'] });
    return { d: 14, th: 0.25, ph: 1.35, t: [0, 0.2, 0] };
  } };

// ---------- célula parietal ----------
S.acido = { cap: 'Célula parietal en 3D: la anhidrasa carbónica forma H⁺ y bicarbonato; la bomba de protones saca el H⁺ hacia la luz a cambio de K⁺, gastando ATP; el Cl⁻ sale por su canal y se forma HCl. El bicarbonato pasa a la sangre. Acetilcolina, gastrina e histamina estimulan a la célula; el omeprazol bloquea la bomba.',
  build(K) {
    K.ell([3.3, 2.3, 2.0], '#f6d3dc', [0, 0, 0], { op: 0.38 });
    K.sph(0.75, '#7a62c4', [-1.4, -0.6, -0.3]);
    K.box([9, 0.9, 4.4], '#f3c9b8', [0, 3.1, 0], { op: 0.22 });
    K.tube([[-4.5, -3.4, 0.6], [0, -3.3, 0.6], [4.5, -3.4, 0.6]], 0.38, '#c8201f', { op: 0.65 });
    const pumps = K.group();
    [-1.3, 0, 1.3].forEach((x) => K.box([0.55, 0.4, 0.55], '#e3404b', [x, 2.12, 0], { parent: pumps }));
    const ch = K.cyl(0.18, 0.18, 0.5, '#2e8b57', [2.2, 1.95, 0.2]);
    const ex = K.box([0.7, 0.4, 0.5], '#2a6fd6', [-0.7, -2.2, 0.3]);
    const ca = K.ico(0.38, '#f2cf3a', [0.2, 0.3, 0.2], { flat: true });
    K.on((t, dt) => { ca.rotation.y += dt * 1.5; ca.rotation.x += dt * 0.7; });
    const rM = K.sph(0.2, '#2a8bd6', [1.6, -2.05, 0.6]), rG = K.sph(0.2, '#3aa35a', [2.3, -1.85, 0.4]), rH = K.sph(0.2, '#e08a1e', [2.9, -1.5, 0.3]);
    K.flow([[0.2, 0.3, 0.2], [0, 1.4, 0.1], [0, 2.12, 0], [0, 3.5, 0]], 7, () => K.sph(0.1, '#e3404b'), 3);
    K.flow([[1.3, 3.5, 0], [1.3, 2.12, 0], [1.2, 1.0, 0.1]], 4, () => K.sph(0.1, '#7a5bd1'), 3.4);
    K.flow([[-0.7, -3.2, 0.5], [-0.7, -2.2, 0.3], [0.8, 0, 0.3], [2.2, 1.95, 0.2], [2.2, 3.5, 0.2]], 6, () => K.sph(0.09, '#2e8b57'), 4);
    K.flow([[0.2, 0.3, 0.2], [-0.4, -1.2, 0.3], [-0.7, -2.2, 0.3], [-0.7, -3.3, 0.6]], 5, () => K.sph(0.12, '#2a6fd6'), 3.6);
    K.label('Bomba de protones (H⁺/K⁺ ATPasa)', [0, 2.6, 0.4], { glow: pumps, kw: ['bomba de proton', 'atpasa', 'omeprazol'] });
    K.label('Canal de Cl⁻', [2.6, 2.4, 0.3], { glow: ch, kw: ['cloro', 'canal'] });
    K.label('Anhidrasa carbónica', [0.2, 0.9, 0.3], { glow: ca });
    K.label('Bicarbonato a la sangre', [-1.8, -2.7, 0.4], { glow: ex, kw: ['bicarbonato', 'marea alcalina'] });
    K.label('M3: acetilcolina', [1.4, -2.6, 0.8], { glow: rM, kw: ['acetilcolina', 'vago'] });
    K.label('Gastrina', [2.6, -2.35, 0.6], { glow: rG });
    K.label('H2: histamina', [3.5, -1.8, 0.4], { glow: rH, kw: ['histamina'] });
    K.label('Luz: HCl', [-3, 3.5, 0], { kw: ['acido clorhidrico', 'hcl'] });
    K.label('Capilar', [3.6, -3.9, 0.6], { kw: ['sangre', 'capilar'] });
    return { d: 12, th: 0.15, ph: 1.4, t: [0, 0, 0] };
  } };

// ---------- retina ----------
S.retina = { cap: 'Retina en 3D: la luz (puntos amarillos) atraviesa todas las capas hasta los bastones y conos, al fondo. Ahí se convierte en señal eléctrica, que sube a las células bipolares y luego a las ganglionares, cuyos axones forman el nervio óptico. Detrás están el epitelio pigmentario y la coroides.',
  build(K) {
    K.box([9, 0.5, 4.4], '#3b241a', [0, -2.15, 0]);
    K.box([9, 0.7, 4.4], '#8a2a22', [0, -2.75, 0]);
    K.tube([[-4.5, -2.75, 1], [0, -2.7, 1.2], [4.5, -2.8, 0.9]], 0.18, '#c8201f');
    const rods = K.inst(new K.T3.CylinderGeometry(0.07, 0.07, 1.3, 10), '#a985d8', 80, (i, d) => { const c = i % 16, r = (i / 16) | 0; d.position.set(-4 + c * 0.53 + (r % 2) * 0.2, -1.15, -1.7 + r * 0.85); });
    const cones = K.inst(new K.T3.ConeGeometry(0.16, 0.9, 12), '#4f8fe0', 18, (i, d) => { const c = i % 6, r = (i / 6) | 0; d.position.set(-3.6 + c * 1.45, -1.0, -1.3 + r * 1.3); d.rotation.x = PI; });
    const bip = K.group(), gan = K.group();
    for (let i = 0; i < 8; i++) { const x = -3.8 + i * 1.08; K.ell([0.16, 0.34, 0.16], '#7cc08a', [x, 0.55, 0.2], { parent: bip }); K.tube([[x, 0.2, 0.2], [x, -0.45, 0.1]], 0.03, '#4f8a3c', { parent: bip, seg: 4 }); }
    for (let i = 0; i < 6; i++) { const x = -3.4 + i * 1.35; K.sph(0.28, '#f2cf3a', [x, 1.9, 0.2], { parent: gan }); K.tube([[x, 2.15, 0.2], [x + 0.3, 2.6, 0.2], [4.6, 2.7, 0.2 + i * 0.05]], 0.05, '#e0b430', { parent: gan }); }
    K.box([9, 1.2, 4.4], '#cfe6ef', [0, 3.6, 0], { op: 0.15 });
    for (let k = 0; k < 4; k++) K.flow([[-3 + k * 2, 4.3, 0.6], [-3 + k * 2, -1.0, 0.6]], 3, () => K.sph(0.1, '#ffd84a', null, { em: '#ffd84a', ei: 0.6 }), 2.4, { phase: k * 0.2 });
    K.flow([[-1.2, -0.8, 0], [-1.0, 0.55, 0.2], [-0.7, 1.9, 0.2], [-0.4, 2.6, 0.2], [4.6, 2.75, 0.3]], 3, () => K.sph(0.11, '#e3404b'), 3);
    K.label('Luz', [-3.6, 4.2, 0.6]);
    K.label('Células ganglionares', [-3.6, 2.35, 0.3], { glow: gan, kw: ['ganglionar'] });
    K.label('Al nervio óptico', [4.3, 3.1, 0.3], { kw: ['nervio optico'] });
    K.label('Células bipolares', [-4.2, 0.95, 0.3], { glow: bip, kw: ['bipolar'] });
    K.label('Conos: color', [2.8, -0.35, 1.6], { glow: cones, kw: ['cono'] });
    K.label('Bastones: poca luz', [-2.4, -0.4, 1.9], { glow: rods, kw: ['baston'] });
    K.label('Epitelio pigmentario', [3.6, -2.15, 2.3], { kw: ['epitelio pigmentario'] });
    K.label('Coroides', [3.6, -2.9, 2.3]);
    return { d: 12.5, th: 0.35, ph: 1.32, t: [0, 0.4, 0] };
  } };

// ---------- osteona ----------
S.osteona = { cap: 'Osteona o sistema de Havers en 3D: laminillas concéntricas de colágeno tipo I y cristales de hidroxiapatita alrededor de un canal central con una arteriola, una vénula y un nervio. Los osteocitos viven en lagunas y se comunican por canalículos; los canales de Volkmann conectan las osteonas entre sí y con el periostio.',
  build(K) {
    const lam = K.group();
    for (let i = 0; i < 7; i++) { const r0 = 0.55 + i * 0.33, r1 = r0 + 0.31; K.shell(r0, r1, 5, i % 2 ? '#efe3c8' : '#e2cfa6', [0, 0, 0], { parent: lam, start: 0.35 * PI, arc: 1.3 * PI, seg: 72 }); }
    K.tube([[0.1, -2.6, 0], [0.1, 2.6, 0]], 0.16, '#d2342f'); K.tube([[-0.18, -2.6, 0.05], [-0.18, 2.6, 0.05]], 0.2, '#3d6dc4'); K.tube([[0.05, -2.6, -0.22], [0.05, 2.6, -0.22]], 0.07, '#f2cf3a');
    const cells = K.inst(new K.T3.SphereGeometry(1, 12, 8), '#4a2c14', 60, (i, d) => { const f = i % 3, r = 0.72 + ((i * 5) % 7) * 0.33; const ang = f === 2 ? 0.4 * PI + ((i * 0.9) % (1.2 * PI)) : f === 0 ? 0.35 * PI : 1.65 * PI; const y = f === 2 ? 2.5 : -2.2 + ((i * 0.53) % 4.4); d.position.set(Math.sin(ang) * r, y, Math.cos(ang) * r); d.scale.set(0.12, 0.07, 0.09); });
    const volk = K.cyl(0.2, 0.2, 4.2, '#2a1a14', [2.2, 1.2, -0.6], { rot: [0, 0.3, PI / 2] });
    K.cyl(0.08, 0.08, 4.3, '#d2342f', [2.2, 1.2, -0.6], { rot: [0, 0.3, PI / 2] });
    K.cyl(2.2, 2.2, 5, '#f3e9d2', [-5.6, 0, -2.6], { seg: 40 }); K.cyl(1.9, 1.9, 5, '#ece0c3', [5.4, 0, -2.8], { seg: 40 });
    [-5.6, 5.4].forEach((x) => K.cyl(0.35, 0.35, 5.05, '#2a1a14', [x, 0, x < 0 ? -2.6 : -2.8]));
    K.label('Canal de Havers: arteriola, vénula y nervio', [0, 2.9, 0], { kw: ['havers', 'canal central'] });
    K.label('Laminillas concéntricas', [-2.4, 1.6, -0.8], { glow: lam, kw: ['laminilla', 'lamina'] });
    K.label('Osteocitos en sus lagunas', [1.6, -1.2, 1.0], { glow: cells, kw: ['osteocito', 'laguna', 'canaliculo'] });
    K.label('Canal de Volkmann', [3.8, 1.9, -0.2], { glow: volk, kw: ['volkmann'] });
    K.label('Otra osteona', [-5.6, 2.8, -2.6]);
    return { d: 13, th: 0.3, ph: 1.05, t: [0, 0, 0] };
  } };

// ---------- sarcómero ----------
S.sarcomero = { cap: 'Sarcómero en 3D, de línea Z a línea Z. La miosina (azul) jala a la actina (roja) hacia el centro gastando ATP, y las líneas Z se acercan. Al contraerse se acortan la banda I y la zona H; la banda A, que mide lo que la miosina, no cambia. Todo empieza cuando el calcio se une a la troponina.',
  build(K) {
    const G = [], T = [];
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) G.push([-1.2 + a * 0.8 + (b % 2) * 0.4, -1.2 + b * 0.75]);
    for (let a = 0; a < 5; a++) for (let b = 0; b < 4; b++) T.push([-1.6 + a * 0.8 + (b % 2) * 0.4, -0.85 + b * 0.75]);
    const thick = K.group();
    G.forEach(([y, z]) => { K.cyl(0.08, 0.08, 3.4, '#2a58a8', [0, y, z], { rot: [0, 0, PI / 2], parent: thick, seg: 10 }); });
    K.inst(new K.T3.ConeGeometry(0.05, 0.18, 6), '#4b7fd0', G.length * 16, (i, d) => { const [y, z] = G[(i / 16) | 0]; const k = i % 16, side = k < 8 ? -1 : 1, j = k % 8; const x = side * (0.35 + j * 0.17); const a = j * 1.7 + (side > 0 ? 0 : 1); d.position.set(x, y + Math.cos(a) * 0.1, z + Math.sin(a) * 0.1); d.rotation.set(a, 0, side * 0.9); }, { parent: thick });
    const L = K.group([-2.1, 0, 0]), Rg = K.group([2.1, 0, 0]);
    [[L, 1], [Rg, -1]].forEach(([g, s]) => {
      K.box([0.07, 3.4, 3.2], '#e9e4dc', [0, 0, 0], { parent: g, op: 0.3 });
      T.forEach(([y, z]) => K.cyl(0.035, 0.035, 2.3, '#e3404b', [s * 1.15, y, z], { rot: [0, 0, PI / 2], parent: g, seg: 8 }));
    });
    K.box([0.04, 3, 3], '#9aa', [0, 0, 0], { op: 0.35 });
    K.on((t) => { const c = (1 - Math.cos((t * 2 * PI) / 3.6)) / 2; L.position.x = -2.1 + 0.55 * c; Rg.position.x = 2.1 - 0.55 * c; });
    K.label('Línea Z', [-2.1, 1.95, 0], { glow: L, kw: ['linea z'] });
    K.label('Línea Z', [2.1, 1.95, 0], { kw: ['__'] });
    K.label('Actina: filamento delgado', [-2.6, -1.7, 1.6], { kw: ['actina', 'delgado'] });
    K.label('Miosina: filamento grueso', [0.6, -1.9, 1.4], { glow: thick, kw: ['miosina', 'grueso'] });
    K.label('Banda A: no cambia', [0, 2.3, 0], { kw: ['banda a'] });
    K.label('Línea M', [0, -1.9, -1.4], { kw: ['linea m'] });
    return { d: 9.5, th: 0.55, ph: 1.25, t: [0, 0, 0] };
  } };

// ---------- la célula ----------
S.celula = { cap: 'Célula animal en 3D, abierta para ver dentro. El núcleo guarda el ADN y el nucléolo fabrica ribosomas; el retículo rugoso fabrica proteínas; el aparato de Golgi las empaca en vesículas que viajan a la membrana (exocitosis); las mitocondrias producen ATP; los lisosomas digieren lo que ya no sirve.',
  build(K) {
    const mem = K.sph(3.4, '#f1c7b0', [0, 0, 0], { phi: 1.4 * PI, op: 0.42, seg: 48, rot: [0, 0.8 * PI, 0] });
    const nuc = K.group([-0.7, 0.1, -0.4]);
    K.sph(1.25, '#cdbdf0', [0, 0, 0], { parent: nuc, op: 0.75 }); const nl = K.sph(0.45, '#7a5bd1', [0.25, 0.2, 0.3], { parent: nuc });
    K.inst(new K.T3.SphereGeometry(0.05, 6, 4), '#5b46a8', 60, (i, d) => { const u = (i * 0.618) % 1, v = (i * 0.37) % 1; const th = 2 * PI * u, ph = Math.acos(2 * v - 1); d.position.set(Math.sin(ph) * Math.cos(th) * 1.27, Math.cos(ph) * 1.27, Math.sin(ph) * Math.sin(th) * 1.27); }, { parent: nuc });
    const rer = K.group([-0.7, 0.1, -0.4]);
    for (let i = 0; i < 4; i++) { const r = 1.6 + i * 0.28; K.tor(r, 0.05, '#5d9ad0', [0, 0, 0], { parent: rer, arc: 1.3 * PI, rot: [PI / 2, 0, 0.9 * PI + i * 0.1], s: [1, 1, 1] }); }
    K.inst(new K.T3.SphereGeometry(0.045, 6, 4), '#1f4f7a', 160, (i, d) => { const r = 1.6 + (i % 4) * 0.28 + 0.07, a = 0.9 * PI + ((i * 0.13) % (1.3 * PI)); d.position.set(Math.cos(a) * r, ((i * 0.07) % 0.3) - 0.15, Math.sin(a) * r); }, { parent: rer });
    const gol = K.group([1.5, 0.7, -0.2], [0.3, 0.4, 0.5]);
    for (let i = 0; i < 5; i++) K.ell([0.85 - i * 0.08, 0.07, 0.5], '#e8a13d', [0, i * 0.2, 0], { parent: gol });
    const mit = K.group();
    [[1.4, -1.4, 0.6, 0.6], [-0.4, -2.0, 0.9, -0.4], [2.1, -0.4, -0.9, 1.2], [-2.1, 1.6, 0.4, 0.3], [0.6, 2.0, -0.8, -0.9]].forEach(([x, y, z, r]) => { K.cap(0.24, 0.75, '#e9876c', [x, y, z], { parent: mit, rot: [0.4, r, 1.2] }); });
    const lys = K.group();
    [[2.3, 0.9, 0.9], [1.0, -0.6, 1.6], [-1.9, -1.2, 1.2]].forEach((p) => K.sph(0.22, '#8fc46a', p, { parent: lys }));
    const ser = K.tube([[1.0, -1.8, -1.2], [1.6, -2.1, -0.4], [2.3, -1.6, -0.2], [2.6, -1.9, 0.6]], 0.08, '#a8d18a');
    const cen = K.group([0.4, 1.3, 0.9]); K.cyl(0.07, 0.07, 0.35, '#9a7b54', [0, 0, 0], { parent: cen }); K.cyl(0.07, 0.07, 0.35, '#9a7b54', [0.15, 0, 0], { parent: cen, rot: [0, 0, PI / 2] });
    K.flow([[1.7, 1.2, 0.1], [2.4, 1.7, 0.6], [2.9, 1.9, 1.0], [3.25, 2.0, 1.1]], 3, () => K.sph(0.15, '#f0c24b'), 4);
    K.label('Membrana plasmática', [-2.4, -2.3, -1.2], { glow: mem, kw: ['membrana plasmatica', 'membrana'] });
    K.label('Núcleo', [-1.4, 1.35, -0.4], { glow: nuc, kw: ['nucleo'] });
    K.label('Nucléolo', [-0.4, 0.45, 0.4], { glow: nl });
    K.label('Retículo endoplásmico rugoso', [-2.3, -0.5, 0.6], { glow: rer, kw: ['reticulo endoplasmico rugoso', 'rugoso', 'ribosoma'] });
    K.label('Aparato de Golgi', [1.6, 1.3, -0.2], { glow: gol });
    K.label('Mitocondrias', [1.4, -1.9, 0.6], { glow: mit, kw: ['mitocondria'] });
    K.label('Lisosomas', [2.3, 0.6, 1.2], { glow: lys, kw: ['lisosoma'] });
    K.label('Retículo liso', [2.6, -2.3, 0.6], { glow: ser, kw: ['liso'] });
    K.label('Centriolos', [0.4, 1.7, 1.0], { glow: cen, kw: ['centriolo', 'huso'] });
    K.label('Vesículas: exocitosis', [3.2, 2.4, 1.1], { kw: ['vesicula', 'exocitosis'] });
    return { d: 11, th: 0.35, ph: 1.25, t: [0, 0, 0] };
  } };

// ---------- epitelios ----------
const block = (K, cx, cy, kind) => {
  const g = K.group([cx, cy, 0]);
  K.box([3.5, 0.08, 2.0], '#a8573a', [0, -0.04, 0], { parent: g });
  K.box([3.5, 0.5, 2.0], '#f4dbcf', [0, -0.33, 0], { parent: g, op: 0.5 });
  const nuc = (x, y, z, s = 0.17, fl = 1) => K.ell([s, s * fl, s], '#6b4fb3', [x, y, z], { parent: g });
  if (kind === 'plano') for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { K.box([0.84, 0.16, 0.95], '#f3d9cf', [-1.3 + i * 0.86, 0.08, -0.48 + j * 0.97], { parent: g }); nuc(-1.3 + i * 0.86, 0.17, -0.48 + j * 0.97, 0.2, 0.35); }
  if (kind === 'cubico') for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { K.box([0.84, 0.84, 0.95], '#f8e3c2', [-1.3 + i * 0.86, 0.42, -0.48 + j * 0.97], { parent: g }); nuc(-1.3 + i * 0.86, 0.42, -0.48 + j * 0.97 + 0.4, 0.2); }
  if (kind === 'cilindrico') { for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { K.box([0.84, 1.6, 0.95], '#f2d1dc', [-1.3 + i * 0.86, 0.8, -0.48 + j * 0.97], { parent: g }); nuc(-1.3 + i * 0.86, 0.45, -0.48 + j * 0.97 + 0.45, 0.17, 1.6); }
    K.inst(new K.T3.CylinderGeometry(0.025, 0.025, 0.16, 5), '#c4718c', 140, (i, d) => d.position.set(-1.7 + (i % 20) * 0.178, 1.68, -0.92 + ((i / 20) | 0) * 0.3), { parent: g }); }
  if (kind === 'pseudo') { const hs = [1.6, 1.1, 1.6, 0.6, 1.6, 1.0, 1.6]; hs.forEach((h, i) => { K.box([0.48, h, 1.8], '#dbe8f5', [-1.45 + i * 0.49, h / 2, 0], { parent: g }); nuc(-1.45 + i * 0.49, Math.min(h - 0.25, 0.35 + (i % 3) * 0.35), 0.92, 0.15, 1.3); });
    const cil = K.group([0, 1.6, 0], null, g); K.inst(new K.T3.CylinderGeometry(0.018, 0.018, 0.34, 4), '#4f7fb8', 120, (i, d) => { d.position.set(-1.65 + (i % 24) * 0.14, 0.17, -0.8 + ((i / 24) | 0) * 0.4); }, { parent: cil });
    K.on((t) => { cil.rotation.z = Math.sin(t * 6) * 0.08; }); return [g, cil]; }
  if (kind === 'estratificado') for (let r = 0; r < 5; r++) for (let i = 0; i < 4 + (r > 2); i++) { const w = 3.4 / (4 + (r > 2)); K.box([w - 0.04, 0.32 - r * 0.04, 1.9], r > 3 ? '#efe0b5' : '#f3d9cf', [-1.7 + w / 2 + i * w, 0.17 + r * 0.31, 0], { parent: g }); if (r < 4) nuc(-1.7 + w / 2 + i * w, 0.17 + r * 0.31, 0.96, 0.1, 0.8 - r * 0.12); }
  if (kind === 'transicional') { for (let i = 0; i < 6; i++) K.sph(0.3, '#e7dcf3', [-1.45 + i * 0.58, 0.3, 0], { parent: g, s: [1, 1, 2.6] }); for (let i = 0; i < 5; i++) K.sph(0.36, '#e7dcf3', [-1.16 + i * 0.58, 0.85, 0], { parent: g, s: [1, 1, 2.2] }); for (let i = 0; i < 4; i++) K.sph(0.5, '#d9c8f0', [-0.9 + i * 0.6, 1.45, 0], { parent: g, s: [1, 0.75, 1.8] }); }
  return [g];
};
S.epitelio = { cap: 'Los seis tipos de epitelio en 3D. Se nombran por sus capas (simple o estratificado) y por la forma de la célula de arriba (plana, cúbica o cilíndrica). Todos descansan sobre la membrana basal (café) y no tienen vasos: se nutren desde el tejido conectivo de abajo.',
  build(K) {
    const kinds = [['plano', 'Simple plano', -4.2, 1.7, ['simple plano']], ['cubico', 'Simple cúbico', 0, 1.7, ['simple cubico']], ['cilindrico', 'Simple cilíndrico', 4.2, 1.7, ['simple cilindrico', 'microvellosidad']], ['pseudo', 'Pseudoestratificado ciliado', -4.2, -2.4, ['pseudoestratificado', 'cilio']], ['estratificado', 'Estratificado plano', 0, -2.4, ['estratificado plano']], ['transicional', 'Transicional (urotelio)', 4.2, -2.4, ['urotelio', 'transicion']]];
    kinds.forEach(([k, name, x, y, kw]) => { const [g] = block(K, x, y, k); K.label(name, [x, y + 2.35, 0], { glow: g, kw }); });
    K.label('Membrana basal', [0, -2.6, 1.2], { kw: ['membrana basal'] });
    return { d: 16, th: 0.35, ph: 1.15, t: [0, -0.2, 0] };
  } };

// ---------- tejido conectivo y cartílago ----------
S.conectivo = { cap: 'Tejido conectivo laxo en 3D: fibroblastos que fabrican colágeno (rosa) y fibras elásticas (negras), con macrófagos, mastocitos y células plasmáticas, y un capilar con eritrocitos. A la derecha, cartílago hialino: condrocitos dentro de lagunas, en grupos isógenos, sin vasos, cubierto por el pericondrio.',
  build(K) {
    const r = K.rng(7);
    K.box([5.4, 4.2, 3], '#fbeee8', [-2.6, 0, 0], { op: 0.18 });
    const col = K.group();
    for (let i = 0; i < 9; i++) { const y = -1.8 + r() * 3.6, z = -1.2 + r() * 2.4; K.tube([[-5.2, y, z], [-3.8, y + 0.4, z - 0.2], [-2.4, y - 0.3, z + 0.3], [-1, y + 0.3, z], [0.1, y, z - 0.2]], 0.09, '#e98aa6', { parent: col }); }
    const ela = K.group();
    for (let i = 0; i < 6; i++) { const x = -5 + r() * 4.8; K.tube([[x, 2, -1 + r()], [x + 0.4, 0.6, 0.5], [x - 0.3, -0.8, -0.4], [x + 0.2, -2, 0.6]], 0.03, '#2c2730', { parent: ela }); }
    const fib = K.group([-3.6, 0.9, 0.6], [0, 0, 0.3]); K.ell([0.8, 0.16, 0.24], '#f2b98f', [0, 0, 0], { parent: fib }); K.ell([0.24, 0.09, 0.12], '#6b4fb3', [0, 0, 0.05], { parent: fib });
    const mac = K.ico(0.5, '#bfe0b0', [-1.6, -0.9, 0.7], { flat: true }); K.sph(0.2, '#6b4fb3', [-1.55, -0.9, 1.05]);
    const mast = K.group([-0.6, 1.1, 0.4]); K.sph(0.42, '#e8d3f0', [0, 0, 0], { parent: mast, op: 0.8 }); K.inst(new K.T3.SphereGeometry(0.06, 6, 4), '#5b2a86', 40, (i, d) => { const a = i * 2.4, b = (i * 0.77) % PI; d.position.set(Math.sin(b) * Math.cos(a) * 0.32, Math.cos(b) * 0.32, Math.sin(b) * Math.sin(a) * 0.32); }, { parent: mast });
    const pla = K.group([-4.3, -1.3, 0.5]); K.ell([0.42, 0.34, 0.34], '#cfe0f5', [0, 0, 0], { parent: pla }); K.sph(0.17, '#3c3b8f', [0.16, 0, 0.18], { parent: pla });
    const cap = K.curve([[-2.6, -2.1, -1.6], [-2.6, -0.4, 0], [-2.4, 1.2, 0.4], [-2.2, 2.1, 1.5]]);
    K.tube(cap, 0.3, '#e9a0a0', { op: 0.35 });
    K.flow(cap, 5, () => K.rbc(0.26), 4, { orient: true });
    const car = K.group([3.9, 0, 0]);
    K.box([3.2, 3.8, 2.6], '#d8e8f2', [0, 0, 0], { parent: car, op: 0.55 });
    K.box([3.3, 0.35, 2.7], '#aebfcb', [0, 2.05, 0], { parent: car });
    const chon = K.group(null, null, car);
    [[-0.8, 1.1, 0.4], [0.7, 1.2, -0.3], [-0.2, 0, 0.6], [0.9, -0.3, 0.2], [-0.9, -1.1, -0.2], [0.4, -1.3, 0.7]].forEach(([x, y, z], gi) => { for (let k = 0; k < 2 + (gi % 2); k++) { K.sph(0.24, '#ffffff', [x + k * 0.42, y, z], { parent: chon, op: 0.9 }); K.sph(0.11, '#6b4fb3', [x + k * 0.42, y, z], { parent: chon }); } });
    K.label('Colágeno', [-4.6, 1.9, 1.2], { glow: col, kw: ['colageno'] });
    K.label('Fibras elásticas', [-0.4, -2.2, 1.0], { glow: ela, kw: ['elastica', 'elastina'] });
    K.label('Fibroblasto', [-3.6, 1.35, 0.7], { glow: fib });
    K.label('Macrófago', [-1.6, -1.6, 0.8], { glow: mac });
    K.label('Mastocito', [-0.6, 1.75, 0.4], { glow: mast });
    K.label('Célula plasmática', [-4.3, -1.95, 0.6], { glow: pla, kw: ['plasmatica'] });
    K.label('Capilar', [-2.2, 2.4, 1.6]);
    K.label('Cartílago hialino: condrocitos en lagunas', [3.9, -2.4, 1.4], { glow: chon, kw: ['cartilago', 'condrocito', 'laguna', 'isogeno'] });
    K.label('Pericondrio', [3.9, 2.6, 1.0]);
    return { d: 13.5, th: 0.25, ph: 1.32, t: [0.4, 0, 0] };
  } };

// ---------- la sangre ----------
S.sangre = { cap: 'Las células de la sangre en 3D. Arriba, eritrocitos fluyendo en un vaso: discos bicóncavos sin núcleo. Abajo, los leucocitos: neutrófilos (50 a 70%), linfocitos (20 a 40%), monocitos (2 a 8%), eosinófilos (1 a 4%) y basófilos (menos de 1%), y las plaquetas, fragmentos del megacariocito.',
  build(K) {
    K.tube([[-6.5, 1.6, 0], [6.5, 1.6, 0]], 1.15, '#e9a0a0', { op: 0.16, seg: 8 });
    const rbcs = [...K.flow([[-6.3, 1.6, 0.3], [6.3, 1.6, 0.3]], 7, () => K.rbc(0.5, '#d33a37'), 7, {}), ...K.flow([[-6.3, 1.2, -0.4], [6.3, 1.9, -0.3]], 6, () => K.rbc(0.48, '#c9322f'), 8.5, { phase: 0.3 })];
    K.on((t) => { K.root.children.forEach((m) => { if (m.geometry && m.geometry.type === 'LatheGeometry') { m.rotation.x = t * 0.9 + m.position.x; m.rotation.z = 0.6; } }); });
    const leuk = (x, name, kw, body, nucleus) => { const g = K.group([x, -2.3, 0]); body(g); nucleus(g); K.label(name, [x, -1.25, 0], { glow: g, kw }); return g; };
    leuk(-5, 'Neutrófilo 50 a 70%', ['neutrofilo'], (g) => K.sph(0.62, '#efe1ef', [0, 0, 0], { parent: g, op: 0.55 }), (g) => [[-0.25, 0.1, 0], [0, 0.25, 0.1], [0.25, 0.05, 0], [0.05, -0.2, 0.1]].forEach((p) => K.sph(0.17, '#5e3a8c', p, { parent: g })));
    leuk(-2.5, 'Linfocito 20 a 40%', ['linfocito'], (g) => K.sph(0.5, '#e6eaf6', [0, 0, 0], { parent: g, op: 0.5 }), (g) => K.sph(0.42, '#3c3b8f', [0, 0, 0], { parent: g }));
    leuk(0, 'Monocito 2 a 8%', ['monocito', 'macrofago'], (g) => K.sph(0.75, '#e5e7f0', [0, 0, 0], { parent: g, op: 0.5 }), (g) => K.tor(0.3, 0.17, '#53508f', [0, 0, 0], { parent: g, arc: 1.4 * PI, rot: [0.3, 0.2, 0] }));
    leuk(2.5, 'Eosinófilo 1 a 4%', ['eosinofilo'], (g) => K.sph(0.62, '#f7ddd2', [0, 0, 0], { parent: g, op: 0.5 }), (g) => { K.sph(0.2, '#5e3a8c', [-0.2, 0.05, 0], { parent: g }); K.sph(0.2, '#5e3a8c', [0.22, -0.02, 0], { parent: g }); K.inst(new K.T3.SphereGeometry(0.06, 6, 4), '#e0603e', 50, (i, d) => { const a = i * 2.4, b = (i * 0.61) % PI, r = 0.3 + (i % 3) * 0.08; d.position.set(Math.sin(b) * Math.cos(a) * r, Math.cos(b) * r, Math.sin(b) * Math.sin(a) * r); }, { parent: g }); });
    leuk(5, 'Basófilo menos de 1%', ['basofilo'], (g) => K.sph(0.58, '#e7e0f0', [0, 0, 0], { parent: g, op: 0.5 }), (g) => K.inst(new K.T3.SphereGeometry(0.08, 6, 4), '#2d2266', 40, (i, d) => { const a = i * 2.4, b = (i * 0.61) % PI, r = 0.15 + (i % 4) * 0.08; d.position.set(Math.sin(b) * Math.cos(a) * r, Math.cos(b) * r, Math.sin(b) * Math.sin(a) * r); }, { parent: g }));
    const pl = K.group([0, -4.1, 0.4]); [[-0.4, 0, 0], [0.1, 0.15, 0.3], [0.5, -0.05, -0.1], [-0.1, -0.2, -0.3]].forEach((p) => K.ell([0.2, 0.06, 0.14], '#b68ad0', p, { parent: pl }));
    K.label('Plaquetas', [0, -3.6, 0.4], { glow: pl, kw: ['plaqueta', 'megacariocito'] });
    K.label('Eritrocitos: sin núcleo, viven 120 días', [-3.5, 3.0, 0], { glow: rbcs, kw: ['eritrocito', 'globulo rojo', 'hemoglobina'] });
    return { d: 14, th: 0.2, ph: 1.38, t: [0, -0.6, 0] };
  } };

// ---------- neurona ----------
S.neurona = { cap: 'Neurona en 3D: las dendritas reciben, el soma integra y el axón conduce. La mielina (de las células de Schwann en los nervios, de los oligodendrocitos en el cerebro) aísla al axón, y el impulso (punto rojo) salta de un nodo de Ranvier al siguiente: conducción saltatoria, hasta 120 metros por segundo.',
  build(K) {
    const soma = K.group([-4.6, 0, 0]);
    K.ico(1.0, '#eebd52', [0, 0, 0], { parent: soma, op: 0.7 }); K.sph(0.42, '#7a62c4', [0, 0.02, 0.05], { parent: soma }); K.sph(0.13, '#3a2873', [0.1, 0.12, 0.4], { parent: soma });
    const r = K.rng(3); for (let i = 0; i < 26; i++) { const a = r() * 6.3, b = (r() - 0.5) * 2.4, q = 0.56 + r() * 0.24; K.ell([0.1, 0.045, 0.06], '#c98a2e', [Math.cos(a) * Math.cos(b) * q, Math.sin(b) * q, Math.sin(a) * Math.cos(b) * q], { parent: soma, rot: [r() * 3, r() * 3, 0], seg: 14 }); } // cuerpos de Nissl
    const dirs = [1.05, 1.75, 2.45, 3.15, 3.85, 4.55, 5.2].map((a, i) => [Math.cos(a), Math.sin(a), ((i * 0.37) % 1 - 0.5) * 0.9]);
    const den = K.group(null, null, soma); K.arbol(dirs.map((d) => d.map((x) => x * 0.72)), dirs, '#dca544', { niveles: 4, largo: 0.92, r: 0.17, abre: 0.5, sem: 4, parent: den });
    K.cuerpo([[-4.0, 0, 0], [-3.55, 0, 0], [-3.1, 0, 0], [-2.8, 0, 0]], [0.62, 0.3, 0.14, 0.1], '#e6b04a');
    K.tube([[-3.0, 0, 0], [1, 0, 0], [5.25, 0, 0]], 0.1, '#dca544', { seg: 20 });
    const my = K.group(); const nodes = [];
    for (let i = 0; i < 6; i++) { const x = -2.35 + i * 1.3; K.cuerpo([[x - 0.56, 0, 0], [x - 0.3, 0, 0], [x, 0, 0], [x + 0.3, 0, 0], [x + 0.56, 0, 0]], [0.17, 0.3, 0.33, 0.3, 0.17], '#dfe8f4', { parent: my, seg: 24, rs: 26 }); K.ell([0.19, 0.09, 0.13], '#7a62c4', [x + 0.05, 0.31, 0.06], { parent: my }); nodes.push(x + 0.65); }
    const term = K.group([5.15, 0, 0]), tip = []; K.arbol([0, 0, 0], [1, 0.02, 0], '#dca544', { niveles: 3, largo: 0.72, r: 0.1, abre: 0.62, sem: 9, puntas: tip, parent: term }); tip.forEach((e) => K.ico(0.2, '#f0c765', [e.x, e.y, e.z], { parent: term }));
    const ap = K.sph(0.24, '#ff4d4d', [-3.4, 0, 0], { em: '#ff2020', ei: 0.9 });
    const stops = [-3.2, ...nodes.slice(0, 5), 5.3];
    K.on((t) => { const k = Math.floor((t * 2.6) % stops.length); ap.position.x = stops[k]; });
    const ast = K.group([-1.9, -2.2, -0.8]); K.ico(0.32, '#7cc4b2', [0, 0, 0], { parent: ast }); const da = Array.from({ length: 8 }, (_, i) => [Math.cos(i * 0.785), Math.sin(i * 0.785), ((i % 3) - 1) * 0.35]); K.arbol(da.map((d) => d.map((x) => x * 0.2)), da, '#7cc4b2', { niveles: 3, largo: 0.46, r: 0.085, abre: 0.5, sem: 21, parent: ast });
    K.label('Dendritas', [-5.8, 1.9, 0.3], { glow: den, kw: ['dendrita'] });
    K.label('Soma', [-5.2, -0.7, 0.9], { glow: soma, kw: ['soma', 'pericarion', 'nissl'], lado: -1 });
    K.label('Cono axónico', [-3.5, 0.75, 0], { kw: ['cono axonico'] });
    K.label('Mielina (célula de Schwann)', [0.6, 0.75, 0], { glow: my, kw: ['mielina', 'schwann', 'oligodendrocito'], lado: 1 });
    K.label('Nodo de Ranvier', [nodes[2], -0.75, 0], { kw: ['nodo', 'ranvier', 'saltatoria'] });
    K.label('Botones terminales', [6.4, 1.3, 0.3], { glow: term, kw: ['boton', 'terminal'] });
    K.label('Astrocito', [-2.4, -2.95, -0.8], { glow: ast, kw: ['astrocito', 'glia', 'neuroglia'], lado: -1 });
    K.label('Axón', [5.0, -0.6, 0], { kw: ['axon'] });
    return { d: 13.4, th: 0.25, ph: 1.35, t: [0.1, 0, 0] };
  } };

// ---------- piel ----------
S.piel = { cap: 'Capas de la piel en 3D: epidermis (epitelio plano estratificado queratinizado, sin vasos) sobre la dermis (conectivo con vasos, nervios y anexos) y la hipodermis (grasa). El corpúsculo de Meissner capta el tacto fino; el de Pacini, la vibración y la presión profunda.',
  build(K) {
    K.box([8, 0.14, 4], '#cfae84', [0, 3.03, 0]);
    K.box([8, 0.6, 4], '#e9c9a2', [0, 2.66, 0]);
    K.box([8, 3.0, 4], '#f2d3c4', [0, 0.86, 0], { op: 0.5 });
    K.box([8, 2.4, 4], '#f8efc9', [0, -1.84, 0], { op: 0.45 });
    const fat = K.inst(new K.T3.SphereGeometry(0.42, 14, 10), '#fdf3d0', 40, (i, d) => d.position.set(-3.6 + (i % 10) * 0.8, -1.3 - ((i / 10) | 0) * 0.55, 2.0 - (((i * 3) % 5) * 0.05)), {});
    const hair = K.group(); K.cyl(0.09, 0.07, 5.6, '#3b2a20', [-1.6, 1.0, 1.0], { parent: hair }); K.ell([0.3, 0.35, 0.3], '#7a4f33', [-1.6, -1.6, 1.0], { parent: hair }); K.cyl(0.24, 0.3, 3.4, '#e3b49b', [-1.6, -0.1, 1.0], { parent: hair, op: 0.45 });
    const seb = K.group([-1.05, 1.2, 1.0]); [[0, 0, 0], [0.25, 0.15, 0.1], [0.2, -0.2, 0], [0.4, 0, -0.1]].forEach((p) => K.sph(0.2, '#f4e18f', p, { parent: seb }));
    const erec = K.tube([[-1.4, 0.5, 1.0], [-0.6, 1.3, 1.0], [0, 2.2, 1.0]], 0.06, '#c4675c');
    const sw = K.group([1.8, -1.3, 1.0]); const pts = []; for (let i = 0; i <= 60; i++) { const a = i * 0.45; pts.push([Math.cos(a) * 0.35, i * 0.012, Math.sin(a) * 0.35]); } K.tube(pts, 0.07, '#7aa8c9', { parent: sw, seg: 200 }); K.tube([[0, 0.7, 0], [0.1, 2, 0], [0, 4.2, 0]], 0.06, '#7aa8c9', { parent: sw });
    const pac = K.group([3.0, -1.9, 1.0]); for (let k = 0; k < 4; k++) K.ell([0.55 - k * 0.11, 0.32 - k * 0.06, 0.32 - k * 0.06], '#d98bb0', [0, 0, 0], { parent: pac, op: 0.35 + k * 0.15 });
    const mei = K.ell([0.15, 0.25, 0.15], '#e7a3bd', [0.6, 2.1, 1.2]);
    K.tube([[-4, 0.4, 0.4], [0, 0.6, 0.5], [4, 0.3, 0.4]], 0.11, '#d24a4a'); K.tube([[-4, 0.1, -0.2], [0, 0.3, -0.1], [4, 0.0, -0.2]], 0.13, '#3d6dc4');
    K.label('Epidermis', [-3.4, 3.3, 2.0]); K.label('Dermis', [-3.4, 1.6, 2.0]); K.label('Hipodermis (grasa)', [-3.0, -2.6, 2.1], { glow: fat, kw: ['hipodermi', 'grasa', 'adiposo'] });
    K.label('Pelo y folículo', [-1.6, 3.9, 1.0], { glow: hair, kw: ['pelo', 'foliculo'] });
    K.label('Glándula sebácea', [-0.6, 1.6, 1.2], { glow: seb, kw: ['sebacea'] });
    K.label('Músculo erector', [0.2, 2.35, 1.3], { glow: erec, kw: ['erector'] });
    K.label('Glándula sudorípara', [2.5, -0.9, 1.2], { glow: sw, kw: ['sudoripara', 'sudor'] });
    K.label('Corpúsculo de Pacini', [3.0, -2.5, 1.3], { glow: pac, kw: ['pacini', 'vibracion'] });
    K.label('Corpúsculo de Meissner', [1.3, 2.25, 1.4], { glow: mei, kw: ['meissner', 'tacto fino'] });
    return { d: 16, th: 0.35, ph: 1.3, t: [0, 0.3, 0] };
  } };

// ---------- arteria, vena y capilar ----------
const wall = (K, p, layers, arc = 1.45 * PI) => { const g = K.group(p); layers.forEach(([r0, r1, col]) => K.shell(r0, r1, 4, col, [0, 0, 0], { parent: g, start: 0.27 * PI, arc, seg: 72 })); return g; };
S.arteria = { cap: 'Arteria, vena y capilar en 3D. Las tres túnicas: íntima (endotelio), media (músculo liso y elastina) y adventicia (conectivo). La arteria tiene la media gruesa; la vena, luz amplia, pared delgada y válvulas que se abren y cierran; el capilar es solo endotelio, tan estrecho que los eritrocitos pasan en fila.',
  build(K) {
    const art = wall(K, [-4, 0, 0], [[0.75, 0.85, '#f7eaea'], [0.85, 1.5, '#e49a9a'], [1.5, 1.85, '#efe3cf']]);
    const vein = wall(K, [0.6, 0, 0], [[1.15, 1.22, '#efe9f7'], [1.22, 1.42, '#c9b4e0'], [1.42, 1.7, '#e6e3cf']]);
    const v1 = K.group([0.6, 0.2, 0]); const lf1 = K.ell([1.05, 0.05, 0.55], '#a38bd0', [0.45, 0, 0], { parent: v1, rot: [0, 0, 0.5] }); const lf2 = K.ell([1.05, 0.05, 0.55], '#a38bd0', [-0.45, 0, 0], { parent: v1, rot: [0, 0, -0.5] });
    K.on((t) => { const o = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.2)); lf1.rotation.z = o; lf2.rotation.z = -o; });
    const cap = K.group([4.3, 0, 0]); K.cyl(0.32, 0.32, 4, '#f2c7c7', [0, 0, 0], { parent: cap, op: 0.45, open: true });
    K.flow([[4.3, -2.2, 0], [4.3, 2.2, 0]], 3, () => K.rbc(0.27), 3.4, { orient: true });
    K.label('Arteria muscular', [-4, 2.6, 0], { glow: art, kw: ['arteria'] });
    K.label('Íntima', [-4.5, -2.3, 1.0], { kw: ['intima', 'endotelio'] });
    K.label('Media: músculo liso', [-2.6, -1.0, 1.2], { kw: ['media', 'musculo liso'] });
    K.label('Adventicia', [-5.9, 0.9, 0.6], { kw: ['adventicia'] });
    K.label('Vena', [0.6, 2.6, 0], { glow: vein, kw: ['vena'] });
    K.label('Válvula', [0.6, 0.8, 0.4], { glow: v1, kw: ['valvula'] });
    K.label('Capilar', [4.3, 2.6, 0], { glow: cap, kw: ['capilar'] });
    return { d: 12, th: 0.35, ph: 1.05, t: [0, -0.2, 0] };
  } };

// ---------- alvéolo ----------
S.alveolo = { cap: 'Saco alveolar en 3D: los neumocitos tipo I forman la pared delgada por donde pasan los gases; los tipo II producen surfactante. Los capilares abrazan cada alvéolo: el oxígeno (azul) entra a la sangre y el CO₂ (gris) sale, a través de una barrera de apenas media micra.',
  build(K) {
    const bron = K.group(), bc = K.curve([[-6, 4, 0], [-3.5, 2.5, 0], [-1.1, 0.85, 0.1]]); K.tube(bc, 0.5, '#dba0ab', { op: 0.5, parent: bron });
    for (let i = 1; i < 11; i++) { const u = i / 11.6, p = bc.getPointAt(u), a = K.tor(0.53, 0.065, '#c4607a', [p.x, p.y, p.z], { parent: bron, seg: 44 }); a.quaternion.setFromUnitVectors(K.V(0, 0, 1), bc.getTangentAt(u)); } // músculo liso
    const alv = K.group(); const cs = [[0, 0, 0], [1.6, 0.8, 0.2], [1.5, -0.9, -0.3], [-0.2, -1.5, 0.6], [-1.3, -0.4, -0.9], [0.4, 1.4, -1.1], [0.2, 0.2, 1.5], [1.9, 0.1, -1.4]], R = cs.map((_, i) => 1.0 + (i % 3) * 0.12), Cv = cs.map((c) => K.V(...c));
    cs.forEach((c, i) => K.sph(R[i], '#f2b3bf', c, { parent: alv, op: 0.5 }));
    // red de capilares: arcos pegados a la pared de cada alvéolo; la sangre entra azul y sale roja
    const caps = K.group(), az = [], ro = [], r = K.rng(5);
    Cv.forEach((c, i) => { let n = 0; for (let k = 0; k < 60 && n < 6; k++) { const e = K.V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), f = K.V(r() - 0.5, r() - 0.5, r() - 0.5).cross(e).normalize(), g = e.clone().cross(f), a0 = r() * 6.3, la = 1.5 + r() * 1.9, P = []; let den = 0; for (let q = 0; q <= 12; q++) { const a = a0 + (la * q) / 12, w = R[i] * (1.03 + 0.015 * Math.sin(q * 1.9)); const p = c.clone().addScaledVector(f, Math.cos(a) * w).addScaledVector(g, Math.sin(a) * w).addScaledVector(e, 0.12 * Math.sin(a * 2.3)); if (Cv.some((o, j) => j !== i && o.distanceTo(p) < R[j] - 0.05)) den++; P.push(p); } if (den > 4) continue; n++; const m = P[6].x + P[6].y * 0.7 < 0.35; (m ? az : ro).push(K.G.tubo(K.curve(P), 30, 0.042, 7, false)); } });
    K.une(az, '#5a63cf', { parent: caps }); K.une(ro, '#d8343a', { parent: caps });
    K.tube([[-6.3, 3.1, 0.5], [-3.7, 1.6, 0.6], [-1.7, 0.2, 0.9], [-0.75, -0.35, 1.7]], 0.15, '#4a5fc9', { parent: caps }); K.tube([[-5.3, 4.9, 0.2], [-2.9, 3.4, 0.3], [-0.8, 2.5, 0.6], [0.35, 1.45, 1.75]], 0.16, '#d8343a', { parent: caps });
    const p1 = [[-0.75, -0.35, 1.7], [-0.35, -0.75, 2.2], [0.2, -0.75, 2.42], [0.75, -0.45, 2.45]], p2 = [[0.75, -0.45, 2.45], [1.12, 0.1, 2.3], [1.0, 0.75, 2.2], [0.35, 1.45, 1.75]]; K.tube(p1, 0.15, '#7a62d6', { parent: caps, op: 0.62 }); K.tube(p2, 0.15, '#e2464a', { parent: caps, op: 0.62 });
    K.flow([...p1, ...p2.slice(1)], 7, () => K.rbc(0.13), 4.2, { orient: true });
    for (let i = 0; i < 3; i++) K.flow([[0.2, 0.2, 1.7], [0.45 + i * 0.25, -0.35 + i * 0.35, 2.32]], 2, () => K.sph(0.085, '#3aa0ef', null, { em: '#1d6fc0', ei: 0.35 }), 2, { phase: i * 0.3 });
    for (let i = 0; i < 2; i++) K.flow([[-0.2 + i * 0.35, -0.6, 2.25], [0.1, 0.25, 1.8]], 2, () => K.sph(0.085, '#aab2bd'), 2.4, { phase: i * 0.5 });
    const t2 = K.group([-0.42, 0.72, 2.05]); K.ico(0.24, '#f0b98c', [0, 0, 0], { parent: t2 }); for (let k = 0; k < 7; k++) K.sph(0.055, '#ffffff', [Math.cos(k * 0.9) * 0.14, Math.sin(k * 0.9) * 0.14, 0.19], { parent: t2 });
    const mac = K.group([0.25, 0.75, 1.75]); K.ico(0.24, '#d8c06a', [0, 0, 0], { parent: mac }); K.sph(0.1, '#6b4fb3', [0.05, 0.05, 0.17], { parent: mac });
    K.label('Bronquiolo', [-4.2, 3.7, 0], { glow: bron, kw: ['bronquiolo'] });
    K.label('Alvéolos', [-2.4, -0.9, -0.6], { glow: alv, kw: ['alveolo', 'neumocito tipo uno', 'tipo i'] });
    K.label('Capilares', [2.6, 0.9, 1.4], { glow: caps, kw: ['capilar', 'sangre'] });
    K.label('Neumocito tipo II: surfactante', [-1.2, 1.5, 2.3], { glow: t2, kw: ['tipo do', 'surfactante', 'tipo ii'] });
    K.label('Macrófago alveolar', [1.4, 1.9, 2.0], { glow: mac, kw: ['macrofago'] });
    K.label('O₂ entra · CO₂ sale', [0.5, -2.95, 1.6], { kw: ['oxigeno', 'co'] });
    return { d: 12.2, th: 0.3, ph: 1.3, t: [0, 0.1, 0.3] };
  } };

// ---------- nefrona ----------
S.nefrona = { cap: 'Nefrona en 3D: el glomérulo filtra el plasma (unos 125 mL por minuto). El túbulo proximal reabsorbe cerca del 65% del agua y del sodio y toda la glucosa; el asa de Henle baja a la médula y crea el gradiente para concentrar la orina; el túbulo distal y el colector ajustan el resultado con aldosterona y hormona antidiurética.',
  build(K) {
    K.box([11, 4, 0.2], '#f0cdbd', [0, 2.2, -1.5], { op: 0.42 }); K.box([11, 6, 0.2], '#d99a8c', [0, -2.85, -1.5], { op: 0.42 });
    const glo = K.group([-4, 2.5, 0]), gp = [];
    for (let i = 0; i < 74; i++) { const a = i * 1.27, b = 1.2 * Math.sin(i * 0.39), q = 0.5 + 0.13 * Math.sin(i * 2.1); gp.push([Math.cos(a) * Math.cos(b) * q, Math.sin(b) * q, Math.sin(a) * Math.cos(b) * q]); }
    K.tube(gp, 0.082, '#d8343a', { parent: glo, seg: 520, rs: 9 }); K.sph(0.98, '#f7d9c4', [0, 0, 0], { parent: glo, op: 0.42 });
    K.tube([[-6.2, 3.5, 0], [-5.1, 3.2, 0], [-4.45, 2.85, 0]], 0.15, '#d8343a'); K.tube([[-4.2, 2.95, 0.1], [-4.5, 3.8, 0.3], [-5.5, 4.6, 0.3]], 0.1, '#a83a4a');
    const pc = [[-3.12, 2.4, 0], [-2.75, 3.15, 0.35], [-2.35, 3.3, -0.2], [-2.15, 2.5, -0.4], [-2.3, 1.85, 0.1], [-1.9, 1.7, 0.45], [-1.6, 2.5, 0.3], [-1.5, 3.25, -0.1], [-1.1, 3.2, -0.4], [-1.0, 2.4, -0.2], [-1.15, 1.8, 0.2], [-0.78, 1.3, 0.15], [-0.6, 0.6, 0]];
    const h1 = [[-0.6, 0.6, 0], [-0.52, -1.5, 0], [-0.42, -4.3, 0], [0, -4.9, 0]], h2 = [[0, -4.9, 0], [0.42, -4.3, 0], [0.52, -1.5, 0], [0.6, 0.9, 0]];
    const dc = [[0.6, 0.9, 0], [0.75, 2.0, 0.2], [1.15, 2.8, 0.4], [1.55, 2.6, -0.1], [1.5, 1.9, -0.4], [1.9, 1.55, 0], [2.3, 2.15, 0.35], [2.3, 2.95, 0.1], [2.72, 3.0, -0.2], [2.95, 2.5, 0], [3.25, 2.1, 0]], cl = [[3.25, 2.9, 0], [3.3, 2.1, 0], [3.32, 0, 0], [3.38, -2.5, 0], [3.45, -5.3, 0]];
    const pct = K.tube(pc, 0.2, '#e8964a', { op: 0.66, seg: 200 }), des = K.tube(h1, 0.11, '#f0cf82', { op: 0.75, seg: 90 }), asc = K.tube(h2, 0.16, '#8cc06a', { op: 0.66, seg: 90 }), dct = K.tube(dc, 0.17, '#52aecb', { op: 0.66, seg: 180 }), col = K.tube(cl, 0.24, '#eac23a', { op: 0.6, seg: 90 });
    // vasos que acompañan al asa
    const vr = K.group(); K.tube([[-1.3, 0.9, -0.45], [-1.15, -1.6, -0.4], [-1.0, -4.2, -0.35], [-0.3, -5.25, -0.35]], 0.06, '#d8343a', { parent: vr }); K.tube([[-0.3, -5.25, -0.35], [0.95, -4.6, -0.35], [1.1, -1.6, -0.4], [1.25, 0.8, -0.45]], 0.075, '#4a5fc9', { parent: vr }); const esc = []; for (let i = 0; i < 9; i++) { const y = 0.2 - i * 0.52; esc.push(K.G.tubo(K.curve([[-1.2 + i * 0.02, y, -0.42], [0, y - 0.12, -0.55 + (i % 2) * 0.12], [1.17 - i * 0.02, y, -0.42]]), 14, 0.028, 6, false)); } K.une(esc, '#9a4fb0', { parent: vr });
    const path = K.curve([...pc, ...h1.slice(1), ...h2.slice(1), ...dc.slice(1), ...cl.slice(2)]);
    K.flow(path, 14, () => K.sph(0.085, '#ffe25a', null, { em: '#f5c52c', ei: 0.55 }), 10);
    K.label('Glomérulo y cápsula de Bowman', [-4.6, 3.6, 0], { glow: glo, kw: ['glomerulo', 'bowman', 'filtra'] });
    K.label('Túbulo proximal', [-2.0, 3.9, 0.3], { glow: pct, kw: ['proximal'] });
    K.label('Asa de Henle', [-0.6, -3.4, 0], { glow: [des, asc], kw: ['asa de henle', 'henle', 'diuretico de asa', 'furosemida'] });
    K.label('Túbulo distal', [2.1, 3.6, 0.3], { glow: dct, kw: ['distal', 'aldosterona', 'tiazidico', 'tiazida'] });
    K.label('Túbulo colector', [4.4, -2.6, 0], { glow: col, kw: ['colector', 'antidiuretica', 'espironolactona'] });
    K.label('Vasos rectos', [1.9, -1.2, -0.4], { glow: vr, kw: ['vaso recto'] });
    K.label('Corteza', [-4.9, 0.7, -1.4]); K.label('Médula', [-4.9, -5.2, -1.4]);
    return { d: 16.5, th: 0.25, ph: 1.4, t: [-0.3, -0.9, 0] };
  } };
})();
