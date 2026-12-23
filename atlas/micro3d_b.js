/* Atlas 3D scenes, part B: biochemistry, physiology and genetics. */
(() => {
const S = window.ATLAS_MICRO3D.scenes;
const PI = Math.PI;

// ---------- membrana y transporte ----------
S.membrana = { cap: 'Membrana plasmática en 3D: bicapa de fosfolípidos con colesterol y proteínas (mosaico fluido). El oxígeno la cruza solo; el potasio sale por su canal; la glucosa entra por un transportador; y la bomba de sodio y potasio gasta ATP para sacar 3 Na⁺ (naranja) y meter 2 K⁺ (morado).',
  build(K) {
    const skip = (x) => [-3, 0, 3].some((c) => Math.abs(x - c) < 0.75);
    const pos = []; for (let i = 0; i < 30; i++) for (let j = 0; j < 12; j++) { const x = -6.5 + i * 0.45 + (j % 2) * 0.22, z = -2.6 + j * 0.45; if (!skip(x)) pos.push([x, z]); }
    const heads = K.inst(new K.T3.SphereGeometry(0.17, 10, 8), '#e8a64f', pos.length * 2, (i, d) => { const [x, z] = pos[i >> 1]; d.position.set(x, i % 2 ? -0.8 : 0.8, z); });
    K.inst(new K.T3.CylinderGeometry(0.035, 0.035, 0.6, 5), '#c98a2e', pos.length * 4, (i, d) => { const [x, z] = pos[i >> 2]; const top = (i >> 1) % 2 === 0; d.position.set(x + (i % 2 ? 0.05 : -0.05), top ? 0.42 : -0.42, z); });
    const chol = K.inst(new K.T3.CapsuleGeometry(0.07, 0.35, 4, 8), '#b8b8b8', 14, (i, d) => d.position.set(-6 + i * 0.9, i % 2 ? 0.35 : -0.35, -2 + ((i * 1.3) % 4)));
    const kch = K.group([-3, 0, 0]); [0, 1, 2, 3].forEach((k) => K.cyl(0.22, 0.22, 2.2, '#5d93d6', [Math.cos(k * PI / 2) * 0.32, 0, Math.sin(k * PI / 2) * 0.32], { parent: kch }));
    const glut = K.group([0, 0, 0]); K.box([0.55, 2.2, 1.4], '#6fbf83', [-0.38, 0, 0], { parent: glut }); K.box([0.55, 2.2, 1.4], '#6fbf83', [0.38, 0, 0], { parent: glut });
    const pump = K.group([3, 0, 0]); K.cap(0.75, 1.0, '#e3404b', [0, 0, 0], { parent: pump });
    K.flow([[-3, -2.6, 0], [-3, 0, 0], [-3, 2.6, 0]], 4, () => K.sph(0.16, '#7a5bd1'), 3);
    K.flow([[0, 2.6, 0.2], [0, 0, 0.2], [0, -2.6, 0.2]], 3, () => K.ico(0.2, '#f2cf3a', null, { flat: true }), 3.6);
    K.flow([[2.7, -2.6, 0.3], [2.8, 0, 0.3], [2.8, 2.6, 0.3]], 6, () => K.sph(0.15, '#e08a1e'), 3.2);
    K.flow([[3.3, 2.6, -0.3], [3.2, 0, -0.3], [3.2, -2.6, -0.3]], 4, () => K.sph(0.16, '#7a5bd1'), 3.2, { phase: 0.5 });
    K.flow([[-5.5, 2.6, 1], [-5.5, 0, 1], [-5.5, -2.6, 1]], 3, () => K.sph(0.13, '#2a8bd6'), 2.8);
    K.label('Afuera: mucho Na⁺', [-5.5, 2.9, -2.2], { kw: ['extracelular'] });
    K.label('Adentro: mucho K⁺', [-5.5, -2.9, -2.2], { kw: ['intracelular', 'citoplasma'] });
    K.label('Fosfolípidos: bicapa', [-1.6, 1.25, 2.4], { glow: heads, kw: ['fosfolipido', 'bicapa', 'mosaico'] });
    K.label('Colesterol', [4.8, -0.2, 2.2], { glow: chol });
    K.label('Canal de K⁺', [-3, 1.65, 0], { glow: kch, kw: ['canal', 'potasio', 'fuga'] });
    K.label('Transportador de glucosa', [0, 1.65, 0], { glow: glut, kw: ['transportador', 'glut', 'glucosa', 'facilitada'] });
    K.label('Bomba Na⁺/K⁺: gasta ATP', [3, 1.75, 0], { glow: pump, kw: ['bomba', 'atpasa', 'activo primario', 'digoxina'] });
    K.label('O₂: difusión simple', [-5.5, -1.2, 1.2], { kw: ['difusion simple', 'oxigeno', 'difusion'] });
    return { d: 17, th: 0.3, ph: 1.15, t: [0, 0, 0] };
  } };

// ---------- potencial de acción ----------
const apV = (u) => { if (u < 0.3) return -70; if (u < 0.34) return -70 + ((u - 0.3) / 0.04) * 15; if (u < 0.38) return -55 + ((u - 0.34) / 0.04) * 85; if (u < 0.46) return 30 - ((u - 0.38) / 0.08) * 100; if (u < 0.5) return -70 - ((u - 0.46) / 0.04) * 10; if (u < 0.7) return -80 + ((u - 0.5) / 0.2) * 10; return -70; };
S.potencial = { cap: 'Potencial de acción en 3D: en reposo la neurona está a −70 mV. Al llegar al umbral (−55 mV) se abren los canales de sodio y el Na⁺ entra: la membrana sube hasta +30 mV. Luego se abren los de potasio, el K⁺ sale y la membrana regresa, con una breve hiperpolarización. El anillo rojo es el impulso que avanza por el axón.',
  build(K) {
    K.cyl(0.9, 0.9, 12, '#f2d8a8', [0, -1.2, 0], { rot: [0, 0, PI / 2], op: 0.3, open: true });
    K.inst(new K.T3.CylinderGeometry(0.08, 0.08, 0.25, 6), '#e08a1e', 40, (i, d) => { const x = -5.8 + (i % 20) * 0.6, a = (i < 20 ? 0.6 : 2.6); d.position.set(x, -1.2 + Math.cos(a) * 0.9, Math.sin(a) * 0.9); d.rotation.x = a; });
    const ring = K.tor(0.95, 0.12, '#ff4d4d', [0, -1.2, 0], { rot: [0, PI / 2, 0], em: '#ff2020', ei: 0.7 });
    const na = [], kk = [];
    for (let i = 0; i < 6; i++) { na.push(K.sph(0.11, '#e08a1e')); kk.push(K.sph(0.11, '#7a5bd1')); }
    const ax = (V) => 1.6 + ((V + 80) / 110) * 2.6;
    const pts = []; for (let u = 0; u <= 1.0001; u += 0.01) pts.push([-5 + u * 10, ax(apV(u)), 0]);
    K.line(pts, '#f1eee9');
    [[30, '+30 mV'], [-55, 'Umbral −55 mV'], [-70, 'Reposo −70 mV']].forEach(([V, t]) => { K.line([[-5.3, ax(V), 0], [5.3, ax(V), 0]], '#888', { op: 0.5 }); });
    const dot = K.sph(0.16, '#ff6b6b', [0, 0, 0], { em: '#ff4040', ei: 0.6 });
    K.on((t) => {
      const u = (t / 5) % 1; const V = apV(u); dot.position.set(-5 + u * 10, ax(V), 0);
      const xw = -6 + u * 12; ring.position.x = xw;
      na.forEach((m, i) => { const ph = ((t * 1.6 + i / 6) % 1); const a = i * 1.05; m.position.set(xw + 0.25, -1.2 + Math.cos(a) * (1.6 - ph * 1.4), Math.sin(a) * (1.6 - ph * 1.4)); });
      kk.forEach((m, i) => { const ph = ((t * 1.3 + i / 6) % 1); const a = i * 1.05 + 0.5; m.position.set(xw - 0.9, -1.2 + Math.cos(a) * (0.3 + ph * 1.4), Math.sin(a) * (0.3 + ph * 1.4)); });
    });
    K.label('+30 mV', [5.6, ax(30), 0], { kw: ['30 milivoltio', 'positiva'] });
    K.label('Umbral −55 mV', [5.9, ax(-55), 0], { kw: ['umbral'] });
    K.label('Reposo −70 mV', [5.9, ax(-70) - 0.1, 0], { kw: ['reposo', '70'] });
    K.label('Entra Na⁺: despolarización', [-2, 0.4, 1.2], { glow: na, kw: ['sodio', 'despolariza'] });
    K.label('Sale K⁺: repolarización', [-4.2, -2.9, 1.0], { glow: kk, kw: ['potasio', 'repolariza'] });
    K.label('Impulso', [0, -2.5, 1.0], { glow: ring, kw: ['potencial de accion', 'impulso', 'todo o nada'] });
    return { d: 15.5, th: 0.12, ph: 1.38, t: [0.3, 0.9, 0] };
  } };

// ---------- sinapsis ----------
S.sinapsis = { cap: 'Sinapsis química en 3D: el impulso llega al botón, entra calcio (verde) y las vesículas liberan el neurotransmisor (azul) a la hendidura; se une a los receptores de la neurona siguiente y después se recapta o se degrada.',
  build(K) {
    K.tube([[0, 6, 0], [0, 4.2, 0], [0, 3.2, 0]], 0.35, '#f2cf73');
    const bou = K.ell([2.6, 1.8, 2.2], '#f6dfa1', [0, 1.8, 0], { op: 0.45 });
    const ves = K.group(); const vp = [[-1, 1.0, 0.3], [0.2, 0.8, -0.5], [1.1, 1.1, 0.4], [-0.4, 1.6, 0.9], [0.6, 1.8, -0.2], [-1.4, 1.9, -0.6], [1.5, 2.2, -0.6], [0, 2.4, 0.5]];
    vp.forEach((p) => { K.sph(0.32, '#ffffff', p, { parent: ves, op: 0.85 }); for (let k = 0; k < 5; k++) K.sph(0.06, '#2a8bd6', [p[0] + Math.cos(k * 1.3) * 0.15, p[1] + Math.sin(k * 1.9) * 0.15, p[2] + Math.sin(k) * 0.12], { parent: ves }); });
    const fv = K.sph(0.32, '#ffffff', [0, 0.6, 0], { op: 0.85 });
    K.on((t) => { const u = (t / 3) % 1; fv.position.y = 0.6 - u * 0.5; fv.scale.setScalar(1 - Math.max(0, u - 0.6) * 2.2); });
    const post = K.box([7, 1.2, 4.6], '#cfe3f5', [0, -1.9, 0], { op: 0.9 });
    const rec = K.inst(new K.T3.CylinderGeometry(0.12, 0.08, 0.35, 8), '#7a5bd1', 14, (i, d) => d.position.set(-1.8 + (i % 7) * 0.6, -1.15, -0.6 + ((i / 7) | 0) * 1.2));
    for (let i = 0; i < 8; i++) K.flow([[(i % 4) * 0.25 - 0.4, 0.05, (i % 3) * 0.2 - 0.2], [-1.8 + (i % 7) * 0.6, -1.05, -0.6 + (i % 2) * 1.2]], 1, () => K.sph(0.07, '#2a8bd6', null, { em: '#2a8bd6', ei: 0.4 }), 1.6, { phase: i / 8 });
    const cach = K.group(); [[-2.2, 0.5, 0.6], [2.2, 0.5, -0.6]].forEach((p) => K.cyl(0.18, 0.18, 0.5, '#3aa35a', p, { parent: cach, rot: [0, 0, p[0] < 0 ? -0.9 : 0.9] }));
    K.flow([[-3.6, 0.0, 0.6], [-2.2, 0.5, 0.6], [-1.2, 0.9, 0.5]], 3, () => K.sph(0.11, '#3aa35a'), 2);
    K.flow([[3.6, 0.0, -0.6], [2.2, 0.5, -0.6], [1.2, 0.9, -0.5]], 3, () => K.sph(0.11, '#3aa35a'), 2, { phase: 0.5 });
    const reu = K.cyl(0.2, 0.2, 0.45, '#c45b8a', [1.6, 0.35, 0.9], { rot: [0.4, 0, -0.5] });
    K.flow([[1.2, -0.7, 0.9], [1.6, 0.35, 0.9], [1.4, 1.0, 0.7]], 2, () => K.sph(0.07, '#2a8bd6'), 2.4);
    K.label('Botón presináptico', [0, 3.9, 1.6], { glow: bou, kw: ['boton', 'presinaptic'] });
    K.label('Vesículas con neurotransmisor', [-2.2, 2.3, 0.6], { glow: ves, kw: ['vesicula', 'neurotransmisor', 'exocitosis'] });
    K.label('Canales de calcio', [-3.4, 0.5, 0.8], { glow: cach, kw: ['calcio'] });
    K.label('Hendidura sináptica', [3.6, -0.55, 0.8], { kw: ['hendidura'] });
    K.label('Receptores', [-2.6, -1.0, 1.0], { glow: rec, kw: ['receptor'] });
    K.label('Neurona postsináptica', [0, -2.9, 2.4], { glow: post, kw: ['postsinaptica', 'siguiente'] });
    K.label('Recaptura', [2.3, 0.2, 1.2], { glow: reu, kw: ['recapta', 'recaptura', 'degrada', 'acetilcolinesterasa'] });
    return { d: 14, th: 0.35, ph: 1.3, t: [0, 0.4, 0] };
  } };

// ---------- mitocondria ----------
S.mitocondria = { cap: 'Mitocondria en 3D: en la matriz gira el ciclo de Krebs; en las crestas de la membrana interna, la cadena respiratoria bombea protones (rojos) al espacio intermembrana, y al regresar por la ATP sintasa la hacen girar como turbina para fabricar ATP. El oxígeno recibe los electrones al final y forma agua.',
  build(K) {
    const out = K.cap(2.3, 5.4, '#f2a37c', [0, 0, 0], { rot: [0, 0, PI / 2], op: 0.22, seg: 32 });
    const cri = K.group();
    for (let i = 0; i < 7; i++) { const x = -3 + i * 1.0, up = i % 2 === 0; K.box([0.14, 2.9, 2.6], '#ef8f6b', [x, up ? 0.55 : -0.55, 0], { parent: cri, op: 0.9 }); }
    const syn = []; for (let i = 0; i < 7; i++) { const x = -3 + i * 1.0 + 0.2, y = i % 2 === 0 ? -0.3 : 0.3; const g = K.group([x, y, 0.6]); K.cyl(0.05, 0.05, 0.3, '#b3261e', [0.12, 0, 0], { parent: g, rot: [0, 0, PI / 2] }); const h = K.ico(0.17, '#e3404b', [0.32, 0, 0], { parent: g, flat: true }); syn.push(h); }
    K.on((t, dt) => syn.forEach((h) => (h.rotation.x += dt * 6)));
    const kre = K.tor(0.45, 0.07, '#f0b429', [0, -1.65, 0.9], { rot: [PI / 2, 0, 0] });
    K.on((t, dt) => { kre.rotation.z += dt * 1.4; });
    for (let i = 0; i < 6; i++) K.flow([[-2.75 + i, -0.6 + (i % 2) * 1.2, 0.9], [-2.5 + i, 1.2 - (i % 2) * 2.4, 0.9]], 2, () => K.sph(0.08, '#e3404b'), 2.2, { phase: i * 0.15 });
    const atp = K.flow([[0.6, -0.3, 0.6], [0.9, -1.0, 1.1], [1.3, -1.8, 1.4]], 3, () => K.cyl(0.12, 0.12, 0.05, '#f2cf3a', null, { rot: [PI / 2, 0, 0], em: '#f2cf3a', ei: 0.3 }), 2.5);
    K.label('Membrana externa', [0, 2.6, 0.4], { glow: out, kw: ['membrana externa'] });
    K.label('Crestas: membrana interna', [-2.0, 2.2, 0.6], { glow: cri, kw: ['cresta', 'membrana interna', 'cadena respiratoria', 'complejo'] });
    K.label('ATP sintasa: una turbina', [1.8, 0.7, 1.0], { glow: syn, kw: ['atp sintasa', 'turbina', 'sintasa'] });
    K.label('Matriz: ciclo de Krebs', [0, -2.3, 1.1], { glow: kre, kw: ['matriz', 'krebs', 'acetil'] });
    K.label('ATP', [1.6, -2.1, 1.4], { glow: atp, kw: ['atp'] });
    K.label('Protones H⁺', [-3.2, 1.6, 0.9], { kw: ['proton', 'gradiente'] });
    return { d: 10.5, th: 0.35, ph: 1.3, t: [0, 0, 0.3] };
  } };

// ---------- glucólisis ----------
const molRing = (K, g, n, col, r = 0.32) => { for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI; K.sph(0.11, col, [Math.cos(a) * r, 0.1, Math.sin(a) * r], { parent: g }); } K.tor(r, 0.03, '#bbbbbb', [0, 0.1, 0], { parent: g, rot: [PI / 2, 0, 0] }); };
S.glucolisis = { cap: 'Glucólisis en 3D: en el citoplasma, una glucosa de 6 carbonos se parte en dos piruvatos de 3. Se gastan 2 ATP (monedas rojas) y se forman 4 (monedas verdes), además de 2 NADH (azules): ganancia neta de 2 ATP. La enzima clave es la fosfofructocinasa 1. Con oxígeno, el piruvato va a la mitocondria; sin oxígeno, se vuelve lactato.',
  build(K) {
    const steps = ['Glucosa (6 C)', 'Glucosa 6 fosfato', 'Fructosa 6 fosfato', 'Fructosa 1,6 bisfosfato', '2 gliceraldehído 3 fosfato', '2 fosfoenolpiruvato', '2 piruvatos (3 C)'];
    const P = steps.map((_, i) => { const a = i * 0.85; return [Math.cos(a) * 3.2, 3.6 - i * 1.15, Math.sin(a) * 3.2]; });
    K.tube(P, 0.06, '#888888', { op: 0.6 });
    P.forEach((p, i) => {
      K.cyl(0.75, 0.75, 0.12, '#2c2f3a', p, { op: 0.9 });
      const g = K.group([p[0], p[1] + 0.06, p[2]]);
      if (i < 4) { molRing(K, g, i < 2 ? 6 : 5, '#f2cf3a'); if (i > 0) K.sph(0.12, '#e08a1e', [0.45, 0.15, 0], { parent: g }); if (i === 3) K.sph(0.12, '#e08a1e', [-0.45, 0.15, 0], { parent: g }); }
      else { [-0.3, 0.3].forEach((dx) => { for (let k = 0; k < 3; k++) K.sph(0.1, i === 6 ? '#e39a3b' : '#f6dc77', [dx + Math.cos(k * 2.1) * 0.13, 0.12, Math.sin(k * 2.1) * 0.13], { parent: g }); }); }
      K.label(steps[i], [p[0], p[1] + 0.55, p[2]], { glow: g, kw: ['__'], lado: -1 });
    });
    const coin = (p, col) => K.cyl(0.18, 0.18, 0.06, col, p, { rot: [PI / 2, 0, 0], em: col, ei: 0.25 });
    const minus = [coin([P[0][0] + 0.9, P[0][1] - 0.2, P[0][2]], '#d33a37'), coin([P[2][0] + 0.9, P[2][1] - 0.2, P[2][2]], '#d33a37')];
    const plus = [coin([P[5][0] + 0.9, P[5][1] - 0.2, P[5][2]], '#3aa35a'), coin([P[5][0] + 1.3, P[5][1] - 0.2, P[5][2]], '#3aa35a'), coin([P[6][0] + 0.9, P[6][1] - 0.2, P[6][2]], '#3aa35a'), coin([P[6][0] + 1.3, P[6][1] - 0.2, P[6][2]], '#3aa35a')];
    const nadh = [K.cap(0.1, 0.25, '#2a6fd6', [P[4][0] + 0.9, P[4][1] - 0.2, P[4][2]]), K.cap(0.1, 0.25, '#2a6fd6', [P[4][0] + 1.2, P[4][1] - 0.2, P[4][2]])];
    K.on((t) => [...minus, ...plus].forEach((c, i) => (c.rotation.z = t * 2 + i)));
    const tok = K.sph(0.16, '#ffffff', [0, 0, 0], { em: '#ffffff', ei: 0.6 });
    const pc = K.curve(P.map((p) => [p[0], p[1] + 0.5, p[2]]));
    K.on((t) => pc.getPointAt((t / 7) % 1, tok.position));
    K.label('Hexocinasa: −1 ATP', [P[0][0] + 1.4, P[0][1] - 0.5, P[0][2]], { glow: minus[0], kw: ['hexocinasa', 'glucocinasa'], lado: 1 });
    K.label('PFK-1: paso clave, −1 ATP', [P[2][0] + 1.6, P[2][1] - 0.5, P[2][2]], { glow: minus[1], kw: ['fosfofructocinasa', 'limitante', 'paso clave'], lado: 1 });
    K.label('+2 NADH', [P[4][0] + 1.4, P[4][1] - 0.5, P[4][2]], { glow: nadh, kw: ['nadh'], lado: 1 });
    K.label('Piruvato cinasa: +4 ATP en total', [P[6][0] + 1.7, P[6][1] - 0.5, P[6][2]], { glow: plus, kw: ['piruvato cinasa', 'cuatro', 'producen'], lado: 1 });
    K.label('Con O₂: a la mitocondria · Sin O₂: lactato', [P[6][0], P[6][1] - 1.0, P[6][2]], { kw: ['lactato', 'mitocondria', 'oxigeno', 'cori'] });
    return { d: 14, th: 0.6, ph: 1.25, t: [0, 0.2, 0] };
  } };

// ---------- enzimas ----------
const mmPts = (Vm, Km) => { const a = []; for (let s = 0; s <= 100; s += 2) a.push([4 + s * 0.045, -2 + (Vm * s) / (Km + s) * 0.045, 0]); return a; };
S.enzima = { cap: 'Enzima en 3D: el sustrato (amarillo) entra al sitio activo, la enzima se cierra sobre él (encaje inducido) y sale el producto. A la derecha, la cinética de Michaelis y Menten: un inhibidor competitivo sube la Km (curva azul) y uno no competitivo baja la Vmax (curva roja).',
  build(K) {
    const enz = K.group([-2.2, 0, 0]);
    const top = K.sph(1.6, '#7cc08a', [0, 0, 0], { parent: enz, theta: PI / 2 - 0.18, phi: 2 * PI });
    const bot = K.group([0, 0, 0], null, enz); K.sph(1.6, '#6fb07c', [0, 0, 0], { parent: bot, theta: PI / 2 - 0.18, phi: 2 * PI, rot: [PI, 0, 0] });
    const sub = K.cap(0.22, 0.35, '#f2cf3a', [0, 0, 0], { rot: [0, 0, PI / 2] });
    const prod = [K.sph(0.2, '#f08a3a'), K.sph(0.2, '#f08a3a')];
    K.on((t) => {
      const u = (t / 4) % 1; const closed = u > 0.35 && u < 0.65 ? 1 : 0; const c = closed ? 0.04 : 0.32;
      top.rotation.z = c; bot.rotation.z = -c;
      sub.visible = u < 0.6; prod.forEach((p) => (p.visible = u >= 0.6));
      if (u < 0.35) sub.position.set(1.0 + (0.35 - u) * 8, 0, 0); else sub.position.set(-1.0, 0, 0);
      const w = Math.max(0, u - 0.6) * 9; prod[0].position.set(-1.0 + w, 0.25 + w * 0.3, 0.2); prod[1].position.set(-1.0 + w, -0.25 - w * 0.3, -0.2);
    });
    const inh = K.ico(0.2, '#e3404b', [0, 0, 0], { flat: true });
    K.on((t) => { const u = (t / 5.3) % 1; inh.position.set(2.4 - Math.sin(u * PI) * 1.4, 1.4 - u * 0.6, 0.6); });
    K.line([[4, -2, 0], [8.8, -2, 0]], '#999'); K.line([[4, -2, 0], [4, 2.8, 0]], '#999');
    K.tube(mmPts(100, 15), 0.04, '#f1eee9', { seg: 60 }); K.tube(mmPts(100, 45), 0.04, '#2a8bd6', { seg: 60 }); K.tube(mmPts(55, 15), 0.04, '#e3404b', { seg: 60 });
    K.line([[4, 2.5, 0], [8.8, 2.5, 0]], '#bbbbbb', { op: 0.6 }); K.line([[4.675, -2, 0], [4.675, 0.25, 0]], '#bbbbbb', { op: 0.6 });
    K.label('Enzima', [-2.2, -1.95, 0.5], { glow: enz, kw: ['enzima', 'catalizador'] });
    K.label('Sitio activo: encaje inducido', [-1.2, 1.1, 1.0], { kw: ['sitio activo', 'encaje'] });
    K.label('Sustrato', [1.6, 0.6, 0], { glow: sub, kw: ['sustrato'] });
    K.label('Inhibidor', [1.6, 1.6, 0.6], { glow: inh, kw: ['inhibidor', 'competitivo', 'competi'] });
    K.label('Vmax', [9.2, 2.5, 0], { kw: ['vmax', 'velocidad maxima'] });
    K.label('Km', [4.675, -2.35, 0], { kw: ['km', 'afinidad'] });
    K.label('Competitivo: Km sube', [8.0, 0.5, 0], { kw: ['competitivo'] });
    K.label('No competitivo: Vmax baja', [8.0, -0.6, 0], { kw: ['no competitivo'] });
    return { d: 15.5, th: 0.05, ph: 1.42, t: [3.0, 0.3, 0] };
  } };

// ---------- pH ----------
const phCol = (v) => { const c = new (window.THREE.Color)(); c.setHSL(Math.max(0, Math.min(0.78, (v / 14) * 0.78)), 0.75, 0.5); return c; };
S.ph = { cap: 'Escala de pH en 3D: cada columna es una unidad, diez veces más o menos ácida que la vecina. La sangre se mantiene entre 7.35 y 7.45; el jugo gástrico está entre 1 y 2. Al frente, el amortiguador bicarbonato: el CO₂ y el agua forman ácido carbónico, que se separa en H⁺ y bicarbonato; el pulmón ajusta el CO₂ y el riñón el bicarbonato.',
  build(K) {
    for (let v = 0; v <= 14; v++) { K.cyl(0.32, 0.32, 1.2, phCol(v), [-7 + v, 0.6, 0]); K.label(String(v), [-7 + v, -0.25, 0.5], { kw: ['__'] }); }
    [[1.5, 'Jugo gástrico 1 a 2', ['gastric', 'estomago']], [4.2, 'Vagina 3.8 a 4.5', ['vagina']], [6, 'Orina ~6', ['orina']], [7.4, 'Sangre 7.35 a 7.45', ['sangre', 'arterial']], [8.1, 'Jugo pancreático ~8', ['pancrea']]].forEach(([v, t, kw], i) => { const x = -7 + v; K.cyl(0.03, 0.03, 1.6 + (i % 2) * 0.8, '#dddddd', [x, 2.0 + (i % 2) * 0.4, 0]); K.label(t, [x, 3.0 + (i % 2) * 0.8, 0], { kw }); });
    K.label('Ácido', [-7.6, 1.7, 0], { kw: ['acidosis', 'acido'] }); K.label('Alcalino', [7.6, 1.7, 0], { kw: ['alcalosis', 'alcalino'] });
    const mol = (x, parts) => { const g = K.group([x, -2.4, 1.2]); parts.forEach(([c, r, p]) => K.sph(r, c, p, { parent: g })); return g; };
    const co2 = mol(-5, [['#555555', 0.3, [0, 0, 0]], ['#e3404b', 0.24, [-0.45, 0, 0]], ['#e3404b', 0.24, [0.45, 0, 0]]]);
    const h2o = mol(-3.2, [['#e3404b', 0.3, [0, 0, 0]], ['#ffffff', 0.17, [-0.3, 0.22, 0]], ['#ffffff', 0.17, [0.3, 0.22, 0]]]);
    const h2co3 = mol(-0.6, [['#555555', 0.3, [0, 0, 0]], ['#e3404b', 0.24, [0, 0.45, 0]], ['#e3404b', 0.24, [-0.42, -0.25, 0]], ['#e3404b', 0.24, [0.42, -0.25, 0]], ['#ffffff', 0.14, [-0.7, -0.35, 0]], ['#ffffff', 0.14, [0.7, -0.35, 0]]]);
    const hp = mol(2.2, [['#ff4d4d', 0.18, [0, 0, 0]]]);
    const hco3 = mol(4.4, [['#555555', 0.3, [0, 0, 0]], ['#2a6fd6', 0.24, [0, 0.45, 0]], ['#2a6fd6', 0.24, [-0.42, -0.25, 0]], ['#2a6fd6', 0.24, [0.42, -0.25, 0]]]);
    [co2, h2o, h2co3, hp, hco3].forEach((g, i) => K.on((t) => { g.position.y = -2.4 + Math.sin(t * 2 + i) * 0.12; g.rotation.y = t * 0.6 + i; }));
    K.label('CO₂', [-5, -3.2, 1.2], { glow: co2, kw: ['co', 'dioxido de carbono'] }); K.label('H₂O', [-3.2, -3.2, 1.2], { glow: h2o, kw: ['agua'] }); K.label('H₂CO₃', [-0.6, -3.3, 1.2], { glow: h2co3, kw: ['acido carbonico'] }); K.label('H⁺', [2.2, -3.2, 1.2], { glow: hp, kw: ['hidrogeno', 'proton'] }); K.label('HCO₃⁻', [4.4, -3.3, 1.2], { glow: hco3, kw: ['bicarbonato'] });
    K.label('Pulmón: elimina CO₂', [-4.1, -1.4, 1.2], { kw: ['pulmon'] }); K.label('Riñón: ajusta bicarbonato', [3.3, -1.4, 1.2], { kw: ['rinon'] });
    return { d: 17, th: 0.1, ph: 1.4, t: [0.2, 0.2, 0] };
  } };

// ---------- proteínas ----------
S.proteina = { cap: 'Niveles de estructura de una proteína en 3D: primaria (la cadena de aminoácidos), secundaria (hélice alfa y lámina beta), terciaria (el plegamiento completo) y cuaternaria (varias cadenas juntas, como las cuatro de la hemoglobina, con sus grupos hemo).',
  build(K) {
    const cols = ['#e3404b', '#2a8bd6', '#3aa35a', '#f0b429', '#7a5bd1'];
    const prim = K.group([-6, 0, 0]); for (let i = 0; i < 9; i++) K.sph(0.22, cols[i % 5], [-1 + i * 0.25, Math.sin(i * 0.9) * 0.25, Math.cos(i * 0.9) * 0.25], { parent: prim });
    const hel = K.group([-2.4, 0.9, 0]); const hp = []; for (let i = 0; i <= 80; i++) { const a = i * 0.32; hp.push([Math.cos(a) * 0.45, -1 + i * 0.025, Math.sin(a) * 0.45]); } K.tube(hp, 0.09, '#e3404b', { parent: hel, seg: 240 });
    const sh = K.group([-2.4, -1.6, 0]); for (let k = 0; k < 3; k++) { K.box([0.35, 0.06, 1.6], '#2a8bd6', [-0.45 + k * 0.45, 0, -0.1], { parent: sh }); K.cone(0.3, 0.45, '#2a8bd6', [-0.45 + k * 0.45, 0, 0.9], { parent: sh, rot: [PI / 2, 0, 0], seg: 3 }); }
    const r = K.rng(5); const tp = [[0, 0, 0]]; for (let i = 0; i < 24; i++) { const l = tp[tp.length - 1]; tp.push([Math.max(-1, Math.min(1, l[0] + (r() - 0.5) * 0.9)), Math.max(-1, Math.min(1, l[1] + (r() - 0.5) * 0.9)), Math.max(-1, Math.min(1, l[2] + (r() - 0.5) * 0.9))]); }
    const ter = K.group([1.6, 0, 0]); K.tube(tp, 0.12, '#3aa35a', { parent: ter, seg: 300 });
    const qua = K.group([5.6, 0, 0]); [[-0.55, 0.55, 0.3, '#e3404b'], [0.55, 0.55, -0.3, '#2a8bd6'], [-0.55, -0.55, -0.3, '#2a8bd6'], [0.55, -0.55, 0.3, '#e3404b']].forEach(([x, y, z, c]) => { K.ico(0.62, c, [x, y, z], { parent: qua, detail: 2, op: 0.9 }); K.cyl(0.18, 0.18, 0.05, '#f2a42a', [x * 1.3, y * 1.3, z + 0.5], { parent: qua, rot: [PI / 2, 0, 0] }); });
    [prim, hel, sh, ter, qua].forEach((g, i) => K.on((t, dt) => (g.rotation.y += dt * (0.3 + i * 0.05))));
    K.label('Primaria: secuencia', [-6, 1.0, 0], { glow: prim, kw: ['primaria', 'secuencia', 'peptidico'] });
    K.label('Hélice alfa', [-2.4, 2.4, 0], { glow: hel, kw: ['helice'] });
    K.label('Lámina beta', [-2.4, -2.5, 0], { glow: sh, kw: ['lamina beta', 'lamina'] });
    K.label('Terciaria: plegamiento', [1.6, 1.6, 0], { glow: ter, kw: ['terciaria', 'plega', 'tres dimensione'] });
    K.label('Cuaternaria: hemoglobina', [5.6, 1.8, 0], { glow: qua, kw: ['cuaternaria', 'hemoglobina', 'cadena'] });
    return { d: 16.5, th: 0.12, ph: 1.4, t: [0, 0, 0] };
  } };

// ---------- ADN ----------
S.adn = { cap: 'El ADN en 3D: doble hélice antiparalela con un esqueleto de azúcar y fosfato, y por dentro los pares de bases: adenina con timina (2 puentes de hidrógeno) y guanina con citosina (3). A la derecha, el dogma central: el ARN mensajero se traduce en un ribosoma y nace una proteína.',
  build(K) {
    const H = K.group([-2.2, 0, 0]);
    const a1 = [], a2 = []; for (let i = 0; i <= 120; i++) { const y = -4 + i * (8 / 120), a = y * 1.1; a1.push([Math.cos(a) * 1.1, y, Math.sin(a) * 1.1]); a2.push([Math.cos(a + PI) * 1.1, y, Math.sin(a + PI) * 1.1]); }
    K.tube(a1, 0.12, '#7a5bd1', { parent: H, seg: 300 }); K.tube(a2, 0.12, '#c45b8a', { parent: H, seg: 300 });
    const AT = K.group(null, null, H), GC = K.group(null, null, H);
    const col = { A: '#e3404b', T: '#f0b429', G: '#3aa35a', C: '#2a8bd6' };
    for (let i = 0; i < 24; i++) { const y = -3.8 + i * 0.33, a = y * 1.1; const pair = ['AT', 'GC', 'TA', 'CG', 'AT', 'CG'][i % 6]; const g = pair.includes('A') ? AT : GC; const c = Math.cos(a), s = Math.sin(a);
      K.cyl(0.07, 0.07, 1.05, col[pair[0]], [c * 0.55, y, s * 0.55], { parent: g, rot: [0, -a, PI / 2] }); K.cyl(0.07, 0.07, 1.05, col[pair[1]], [-c * 0.55, y, -s * 0.55], { parent: g, rot: [0, -a, PI / 2] }); }
    K.on((t, dt) => (H.rotation.y += dt * 0.5));
    const mrna = K.tube([[1.2, -1.5, 0], [2.6, -1.2, 0.4], [4.0, -1.6, -0.3], [5.4, -1.2, 0.2], [6.8, -1.5, 0]], 0.08, '#f08a3a');
    const rib = K.group(); K.ell([0.55, 0.38, 0.45], '#9ab8d8', [0, 0.25, 0], { parent: rib }); K.ell([0.42, 0.28, 0.38], '#7a9cc4', [0, -0.25, 0], { parent: rib });
    const chain = []; for (let i = 0; i < 8; i++) chain.push(K.sph(0.14, ['#e3404b', '#2a8bd6', '#3aa35a', '#f0b429'][i % 4]));
    const mc = K.curve([[1.2, -1.5, 0], [2.6, -1.2, 0.4], [4.0, -1.6, -0.3], [5.4, -1.2, 0.2], [6.8, -1.5, 0]]);
    K.on((t) => { const u = 0.1 + ((t / 8) % 1) * 0.8; mc.getPointAt(u, rib.position); const n = Math.floor(((t / 8) % 1) * 9); chain.forEach((c, i) => { c.visible = i < n; c.position.set(rib.position.x - 0.2 + Math.sin(i * 1.3) * 0.2, rib.position.y + 0.6 + i * 0.22, rib.position.z + Math.cos(i) * 0.2); }); });
    K.label('Doble hélice de ADN', [-2.2, 4.5, 0], { kw: ['doble helice', 'adn'] });
    K.label('A con T: 2 puentes', [-4.4, 1.2, 0], { glow: AT, kw: ['adenina', 'timina'] });
    K.label('G con C: 3 puentes', [-4.4, -1.2, 0], { glow: GC, kw: ['guanina', 'citosina'] });
    K.label('Esqueleto de azúcar y fosfato', [-2.2, -4.5, 0], { kw: ['fosfato', 'azucar', 'desoxirribosa'] });
    K.label('ARN mensajero', [4.0, -2.3, 0], { glow: mrna, kw: ['arn mensajero', 'transcri', 'arn'] });
    K.label('Ribosoma', [3.6, 0.4, 0], { glow: rib, kw: ['ribosoma', 'traduc', 'codon'] });
    K.label('Proteína nueva', [5.6, 1.9, 0], { glow: chain, kw: ['proteina', 'aminoacido'] });
    return { d: 15.5, th: 0.1, ph: 1.4, t: [1.2, 0.2, 0] };
  } };

// ---------- mitosis ----------
const xchrom = (K, p, col, parent, sep = 0) => { const g = K.group(p, null, parent); K.cap(0.07, 0.42, col, [-0.06 - sep, 0, 0], { parent: g, rot: [0, 0, 0.25] }); K.cap(0.07, 0.42, col, [0.06 + sep, 0, 0], { parent: g, rot: [0, 0, -0.25] }); return g; };
S.mitosis = { cap: 'Mitosis en 3D: profase (los cromosomas se condensan), metafase (se alinean en el ecuador), anafase (las cromátidas hermanas se separan hacia los polos) y telofase con citocinesis: dos células idénticas. Abajo, el ciclo celular: G1 (crece), S (copia su ADN), G2 (se prepara) y M (mitosis).',
  build(K) {
    const cols = ['#e3404b', '#2a8bd6', '#3aa35a'];
    const cell = (x, sc = 1) => K.sph(1.3, '#dff0d0', [x, 1.4, 0], { op: 0.3, s: sc });
    const pro = cell(-5.1); const pg = K.group([-5.1, 1.4, 0]); K.sph(0.9, '#cdbdf0', [0, 0, 0], { parent: pg, op: 0.25 }); cols.forEach((c, i) => xchrom(K, [Math.cos(i * 2) * 0.4, Math.sin(i * 2.5) * 0.35, Math.sin(i) * 0.3], c, pg));
    const met = cell(-1.7); const mg = K.group([-1.7, 1.4, 0]); cols.forEach((c, i) => { const ch = xchrom(K, [0, -0.5 + i * 0.5, 0], c, mg); ch.rotation.z = PI / 2; K.line([[-1.2, 0, 0], [-0.1, -0.5 + i * 0.5, 0]], '#bbbbbb', { parent: mg }); K.line([[1.2, 0, 0], [0.1, -0.5 + i * 0.5, 0]], '#bbbbbb', { parent: mg }); }); [-1.2, 1.2].forEach((x) => K.sph(0.08, '#9a7b54', [x, 0, 0], { parent: mg }));
    const ana = cell(1.7); const ag = K.group([1.7, 1.4, 0]); const L = [], Rr = [];
    cols.forEach((c, i) => { L.push(K.cap(0.07, 0.42, c, [-0.2, -0.5 + i * 0.5, 0], { parent: ag, rot: [0, 0, PI / 2] })); Rr.push(K.cap(0.07, 0.42, c, [0.2, -0.5 + i * 0.5, 0], { parent: ag, rot: [0, 0, PI / 2] })); });
    K.on((t) => { const u = (Math.sin(t * 1.4) + 1) / 2; L.forEach((m) => (m.position.x = -0.2 - u * 0.75)); Rr.forEach((m) => (m.position.x = 0.2 + u * 0.75)); });
    const tel = K.group([5.1, 1.4, 0]); [-0.75, 0.75].forEach((x) => { K.sph(0.95, '#dff0d0', [x, 0, 0], { parent: tel, op: 0.3 }); K.sph(0.45, '#cdbdf0', [x, 0, 0], { parent: tel, op: 0.8 }); });
    const segs = [[0.4, '#3aa35a', 'G1: crece'], [0.33, '#2a8bd6', 'S: copia el ADN'], [0.19, '#f0b429', 'G2: se prepara'], [0.08, '#e3404b', 'M: mitosis']];
    const cyc = K.group([0, -2.5, 0], [0.35, 0, 0]); let a0 = 0;
    segs.forEach(([f, c, t], i) => { const m = K.tor(1.4, 0.22, c, [0, 0, 0], { parent: cyc, arc: f * 2 * PI - 0.03, rot: [0, 0, a0] }); const mid = a0 + f * PI; K.label(t, [Math.cos(mid) * 2.25, -2.5 + Math.sin(mid) * 2.25 * 0.94, Math.sin(mid) * 2.25 * 0.34], { glow: m, kw: [['g1', 'crece'], ['fase s', 'copia su adn', 'duplica'], ['g2'], ['fase m', 'mitosis']][i] }); a0 += f * 2 * PI; });
    const hand = K.box([1.2, 0.06, 0.06], '#ffffff', [0.6, 0, 0], { parent: K.group([0, 0, 0], null, cyc) });
    K.on((t) => (hand.parent.rotation.z = -t * 0.5));
    K.label('Profase', [-5.1, 3.0, 0], { glow: pro, kw: ['profase'] }); K.label('Metafase', [-1.7, 3.0, 0], { glow: met, kw: ['metafase', 'ecuador'] }); K.label('Anafase', [1.7, 3.0, 0], { glow: ana, kw: ['anafase', 'cromatida'] }); K.label('Telofase y citocinesis', [5.1, 3.0, 0], { glow: tel, kw: ['telofase', 'citocinesis'] });
    return { d: 16.5, th: 0.05, ph: 1.42, t: [0, 0.2, 0] };
  } };

// ---------- Punnett ----------
S.punnett = { cap: 'Cuadro de Punnett en 3D: dos padres portadores (Aa) de una enfermedad autosómica recesiva. Cada hijo tiene 25% de probabilidad de ser AA (sano), 50% de ser Aa (portador sano) y 25% de ser aa (enfermo): proporción de fenotipos de 3 a 1.',
  build(K) {
    const tiles = [[-1.1, 1.1, 'AA', '#7fd18e'], [1.1, 1.1, 'Aa', '#f2d675'], [-1.1, -1.1, 'Aa', '#f2d675'], [1.1, -1.1, 'aa', '#ef8a8a']];
    const sane = [], carrier = [], ill = [];
    tiles.forEach(([x, y, t, c]) => { const m = K.box([2, 2, 0.4], c, [x, y, 0]); (t === 'AA' ? sane : t === 'aa' ? ill : carrier).push(m); });
    const gam = [[-1.1, 2.8, 'A'], [1.1, 2.8, 'a'], [-2.8, 1.1, 'A'], [-2.8, -1.1, 'a']];
    gam.forEach(([x, y, t]) => { K.sph(0.38, t === 'A' ? '#3aa35a' : '#d33a37', [x, y, 0.3]); K.label(t, [x, y, 0.75], { kw: ['__'] }); });
    K.label('Padre Aa', [0, 3.7, 0], { kw: ['padre'] }); K.label('Madre Aa', [-3.9, 0, 0], { kw: ['madre'] });
    tiles.forEach(([x, y, t]) => K.label(t === 'AA' ? 'AA: sano 25%' : t === 'aa' ? 'aa: enfermo 25%' : 'Aa: portador', [x, y, 0.4], { glow: t === 'AA' ? sane : t === 'aa' ? ill : carrier, kw: t === 'AA' ? ['sano', 'aa sano'] : t === 'aa' ? ['enfermo', 'recesiva'] : ['portador'] }));
    for (let k = 0; k < 4; k++) { const [x, y] = tiles[k]; K.flow([[gam[k % 2][0], 2.8, 0.3], [x, y, 0.6]], 1, () => K.sph(0.12, '#ffffff', null, { em: '#ffffff', ei: 0.4 }), 2.6, { phase: k * 0.25 }); }
    const sq = ill[0]; K.on((t) => sq.scale.setScalar(1 + Math.sin(t * 4) * 0.04));
    return { d: 12, th: 0.35, ph: 1.25, t: [-0.6, 0.6, 0] };
  } };

// ---------- cariotipo ----------
const KL = [248, 242, 198, 190, 181, 171, 159, 145, 138, 134, 135, 133, 114, 107, 102, 90, 83, 80, 59, 64, 47, 51];
S.cariotipo = { cap: 'Cariotipo en 3D: 46 cromosomas, 22 pares de autosomas ordenados por tamaño y el par sexual. En rojo, el cromosoma 21 extra de la trisomía 21 (síndrome de Down). Las otras trisomías que permiten nacer son la 18 (Edwards) y la 13 (Patau); y en los cromosomas sexuales, 45,X (Turner) y 47,XXY (Klinefelter).',
  build(K) {
    const chrom = (x, y, len, col, parent) => { const g = K.group([x, y, 0], null, parent); const h = len / 120; K.cap(0.09, h, col, [-0.1, 0, 0], { parent: g, rot: [0, 0, 0.06] }); K.cap(0.09, h, col, [0.1, 0, 0], { parent: g, rot: [0, 0, -0.06] }); K.sph(0.08, '#3a2a60', [0, h * 0.18, 0], { parent: g }); return g; };
    const extra = []; const tri = K.group();
    KL.forEach((L, i) => { const col = i % 11, row = (i / 11) | 0; const x = -6.8 + col * 1.2, y = 1.6 - row * 3.2; const n = i + 1; const cnt = n === 21 ? 3 : 2;
      for (let k = 0; k < cnt; k++) { const g = chrom(x - 0.25 + k * 0.5 - (cnt === 3 ? 0.25 : 0), y, L, n === 21 && k === 2 ? '#ff4d4d' : n === 21 ? '#b48ae8' : '#9a8fd6', n === 21 ? tri : undefined); if (n === 21 && k === 2) extra.push(g); }
      K.label(String(n), [x, y - 1.45, 0], { kw: ['__'] }); });
    const sx = K.group(); chrom(6.3, -1.6, 156, '#e3404b', sx); chrom(7.0, -1.6, 57, '#2a8bd6', sx);
    K.label('X y Y', [6.65, -3.05, 0], { glow: sx, kw: ['sexual', 'cromosoma y', 'cromosoma x', 'turner', 'klinefelter'] });
    K.label('Trisomía 21', [4.0, -0.2, 0], { glow: [...extra, tri], kw: ['trisomia 21', 'down', 'no disyuncion'] });
    K.on((t) => extra.forEach((g) => (g.rotation.z = Math.sin(t * 3) * 0.15)));
    return { d: 16.5, th: 0, ph: 1.45, t: [0, 0, 0] };
  } };
})();
