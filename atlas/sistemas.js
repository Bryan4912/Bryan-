/* Los sistemas del cuerpo, separados como en los libros de anatomía (Moore, «Anatomía sistémica»). Lo que no es un sistema va aparte y no se llama así */
(() => {
const DIENTE = /tooth/i, CARTILAGO = /cartilage/i, LIGA = /ligament|membrane|\bdisk\b|\bdisc\b|menisc|symphysis|labrum/i, HUESO_FUERA = /^(lacrimal bone|inferior nasal concha)$/;
const diente = (p) => p.key === 'oseo' && DIENTE.test(p.base), arti = (p) => p.key === 'oseo' && !diente(p) && (CARTILAGO.test(p.base) || LIGA.test(p.base));
const hueso = (p) => (p.key === 'oseo' && !diente(p) && !arti(p)) || HUESO_FUERA.test(p.base);
// la zona del cuerpo donde queda cada pieza
const REG = { cabeza: 'Cabeza y cuello', tronco: 'Tronco', superior: 'Miembro superior', inferior: 'Miembro inferior' };
const HOMBRO = /^(clavicle|scapula)$|deltoid|supraspinatus|infraspinatus|teres (major|minor)|subscapularis/i, CADERA = /glut|piriformis|obturator (internus|externus)|gemellus|quadratus femoris|tensor fasciae|^femur$|iliotibial/i;
function region(p) {
  const g = CUERPO, sx = p.sx || 'm', c = p.c0 || p.c, x = Math.abs(c[0] - g.X0[sx]), y = c[1], men = sx === 'm' ? 1.478 : 1.418, ing = sx === 'm' ? 0.86 : 0.805;
  if (/trapezius|latissimus|rhomboid|levator scapulae|serratus (anterior|posterior)|pectoralis|erector|spinalis|iliocostalis|longissimus thoracis/i.test(p.base)) return 'tronco'; if (HOMBRO.test(p.base) || /\baxillary/i.test(p.base)) return 'superior'; if (CADERA.test(p.base)) return 'inferior'; if (y < (sx === 'm' ? 1.42 : 1.33) && y > 0.62 && x > g.lin(g.HUECO[sx], y) + (y > g.AXILA[sx] ? 0.018 : 0)) return 'superior';
  if (y < ing && (x > 0.035 || y < ing - 0.12)) return 'inferior'; if (y > men - (x < 0.05 ? 0.045 : 0.02)) return 'cabeza'; return 'tronco';
}
const S = [
  { k: 'tegumentario', n: 'Sistema tegumentario', s: 'La piel y las mamas', c: '#d9a184', keys: ['piel'], ver: ['piel'] },
  { k: 'oseo', n: 'Sistema óseo', s: 'Los huesos del esqueleto', c: '#e9dfc9', f: hueso, ver: ['oseo'], g: 'zona' },
  { k: 'articular', n: 'Sistema articular', s: 'Cartílagos, ligamentos, discos y meniscos', c: '#9fc3d8', f: arti, ver: ['oseo'], g: 'zona' },
  { k: 'muscular', n: 'Sistema muscular', s: 'Músculos, tendones y fascias', c: '#b8473d', keys: ['muscular'], ver: ['muscular'], g: 'zona' },
  { k: 'cardiovascular', n: 'Sistema cardiovascular', s: 'Corazón, arterias y venas', c: '#c8201f', keys: ['cardio', 'arterias', 'venas'], ver: ['cardio', 'arterias', 'venas'], g: [['cardio', 'Corazón', '#a8322d'], ['arterias', 'Arterias', '#c8201f'], ['venas', 'Venas', '#2a58a8']] },
  { k: 'linfatico', n: 'Sistema linfático e inmunitario', s: 'Ganglios, vasos linfáticos, bazo, timo y amígdalas', c: '#6fa66a', keys: ['linfatico'], ver: ['linfatico'] },
  { k: 'nervioso', n: 'Sistema nervioso', s: 'Encéfalo, médula y nervios', c: '#e8c66a', keys: ['nervioso'], ver: ['nervioso'], g: 'zona' },
  { k: 'endocrino', n: 'Sistema endocrino', s: 'Glándulas que mandan hormonas a la sangre', c: '#e0a030', keys: ['endocrino'], ver: ['endocrino'] },
  { k: 'respiratorio', n: 'Sistema respiratorio', s: 'De la nariz a los alvéolos', c: '#e59a9a', keys: ['respiratorio'], ver: ['respiratorio'] },
  { k: 'digestivo', n: 'Sistema digestivo', s: 'De la boca al recto, con hígado y páncreas', c: '#d98c6b', f: (p) => p.key === 'digestivo' || diente(p), ver: ['digestivo'] },
  { k: 'urinario', n: 'Sistema urinario', s: 'Riñones, uréteres, vejiga y uretra', c: '#a8574a', keys: ['urinario'], ver: ['urinario'] },
  { k: 'reproductor', n: 'Sistema reproductor', s: 'Femenino y masculino', c: '#d77d9a', keys: ['reproductor'], ver: ['reproductor'] },
];
const APARTE = [
  { k: 'sentidos', n: 'Órganos de los sentidos', s: 'El ojo y sus anexos: trabajan con el sistema nervioso', c: '#d9d2c4', f: (p) => p.key === 'sentidos' && !HUESO_FUERA.test(p.base), ver: ['sentidos'], aparte: 1 },
  { k: 'embarazo', n: 'Placenta y cordón umbilical', s: 'Solo existen durante el embarazo', c: '#b9475f', keys: ['embarazo'], ver: ['embarazo'], aparte: 1 },
];
const TODOS = S.concat(APARTE), es = (s, p) => (s.f ? s.f(p) : s.keys.includes(p.key) && !HUESO_FUERA.test(p.base));
const SUB = { cardio: 'corazón', arterias: 'arterias', venas: 'venas' };
// de qué sistema es una pieza
function de(p) { if (p._sis === undefined) p._sis = p.layer === 'skin' ? S[0] : TODOS.find((s) => es(s, p)) || S[1]; return p._sis; }
function nombre(p) { const s = de(p); return s.n + (SUB[p.key] ? ' · ' + SUB[p.key] : diente(p) ? ' · dientes' : ''); }
window.SISTEMAS = { S, APARTE, TODOS, es, de, nombre, region, REG, hueso, arti, diente, por: (k) => TODOS.find((s) => s.k === k) };
})();
