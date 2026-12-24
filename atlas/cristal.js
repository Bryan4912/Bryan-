/* cristal.js — la vida del vidrio en toda la app (los estilos están en cristal.css):
   el fondo toma los colores de lo que se está viendo, el cuadro del menú flota y se inclina en 3D (el cuerpo va suelto, detrás),
   las tarjetas se ladean con el dedo, con el ratón y al deslizar, y los semestres giran como carrusel. */
(function () {
  const D = document, W = window, R = D.documentElement;
  const $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const lim = (x, a, b) => Math.max(a, Math.min(b, x)), mez = (a, b, t) => a + (b - a) * t;
  const mq = W.matchMedia ? matchMedia('(prefers-reduced-motion:reduce)') : { matches: false }, quieto = () => mq.matches;
  const claro = () => R.dataset.bg === 'blanco', lig = () => !!(W.RITMO && W.RITMO.ligero); // ligero: nada se mueve solo y el fondo va en un lienzo
  const cantos = (n) => Array.from({ length: n }, (_, k) => `<i class="can" style="--k:${(k / n - 0.5).toFixed(3)}"></i>`).join('');

  /* ---------- colores ---------- */
  function aHsl(r, g, b) { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; if (!d) return [0, 0, l]; const s = d / (1 - Math.abs(2 * l - 1)), h = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(h * 60 + 360) % 360, s, l]; }
  const hexHsl = (x) => { const m = /^#?([0-9a-f]{6})/i.exec(x); if (!m) return [220, 0.6, 0.5]; const n = parseInt(m[1], 16); return aHsl(n >> 16, (n >> 8) & 255, n & 255); };
  /* los dos colores vivos que más se ven en una imagen */
  function dosColores(im) {
    const c = D.createElement('canvas'); c.width = 32; c.height = 20; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, 32, 20); const A = g.getImageData(0, 0, 32, 20).data, B = new Array(24).fill(0).map(() => [0, 0, 0]);
    for (let k = 0; k < A.length; k += 4) { const [h, s, l] = aHsl(A[k], A[k + 1], A[k + 2]), p = s * s * Math.min(1, l * 3) * Math.min(1, (1 - l) * 3); const q = B[Math.floor(h / 15) % 24]; q[0] += p; q[1] += p * h; q[2] += p * s; }
    const o = B.map((q, i) => [q[0], q[0] ? q[1] / q[0] : i * 15, q[0] ? q[2] / q[0] : 0]).sort((a, b) => b[0] - a[0]); if (o[0][0] < 0.6) return null;
    const lejos = o.find((q) => q[0] > o[0][0] * 0.12 && Math.abs(((q[1] - o[0][1] + 540) % 360) - 180) > 40); return [[o[0][1], o[0][2]], lejos ? [lejos[1], lejos[2]] : null];
  }
  /* pinta el fondo con manchas de color muy suaves */
  function pintaFondo(F, P) {
    const C = $$('canvas', F); if (!C.length) return; F._n = (F._n || 0) ^ 1; const c = C[F._n], g = c.getContext('2d'), w = c.width, h = c.height, cl = claro(), lg = lig(); const [a, b0] = P, b = b0 || [(a[0] + 190) % 360, 0.6];
    g.globalCompositeOperation = 'source-over'; g.fillStyle = cl ? '#e9edf2' : '#0a0e15'; g.fillRect(0, 0, w, h);
    const m = (x, y, r, [H, S], L, o) => { if (lg) { x = x * 1.28 - 0.14; y = y * 1.28 - 0.14; r *= 1.28; } const q = g.createRadialGradient(x * w, y * h, 0, x * w, y * h, r * w), s = Math.round(lim(S * 118, 34, cl ? 80 : 88)); q.addColorStop(0, `hsla(${H | 0},${s}%,${L}%,${o})`); q.addColorStop(0.5, `hsla(${H | 0},${s}%,${L}%,${o * 0.5})`); q.addColorStop(1, `hsla(${H | 0},${s}%,${L}%,0)`); g.fillStyle = q; g.fillRect(0, 0, w, h); };
    const l = cl ? 74 : 27; m(0.18, 0.12, 0.56, a, l + 2, 0.9); m(0.88, 0.92, 0.58, b, l + 3, 0.88); m(0.74, 0.16, 0.42, [(a[0] + 335) % 360, a[1]], l - 6, 0.6); m(0.14, 0.96, 0.44, [(b[0] + 25) % 360, b[1]], l - 7, 0.6); m(0.52, 0.52, 0.34, a, l - 4, 0.4); if (lg) W.RITMO.fondo(g, w, h, { n: 0.94, b: 0.55, ln: 0.5, lb: 0.4, tres: 1 });
    c.classList.add('on'); C[F._n ^ 1].classList.remove('on');
  }
  const INI = [[352, 0.72], [218, 0.74]]; let pal = INI, ulti = '', fondos = [];
  function pon(P) { pal = P; for (const F of fondos) pintaFondo(F, pal); }
  /* tinte('clips/corazon.jpg') toma los colores de esa imagen; tinte('#c8201f') usa ese color; tinte(200) usa ese matiz; tinte() regresa al del inicio */
  function tinte(x) {
    const k = String(x); if (k === ulti) return; ulti = k;
    if (x == null) return pon(INI); if (typeof x === 'number') return pon([[x % 360, 0.72], [(x + 48) % 360, 0.7]]);
    if (/^#/.test(x)) { const [h, s] = hexHsl(x); return pon(s < 0.12 ? [[210, 0.5], [32, 0.5]] : [[h, Math.max(0.5, s)], [(h + (h < 60 || h > 320 ? 215 : 150)) % 360, 0.66]]); }
    const im = new Image(); im.onload = () => { if (ulti !== k) return; let P = null; try { P = dosColores(im); } catch { } pon(P || INI); }; im.src = x;
  }

  /* ---------- los cuadros grandes ---------- */
  const Z = { T: 0, t0: 0, mx: 0, my: 0, tx: 0, ty: 0, q: [], raf: 0, on: false, imp: 0 };
  const movil = () => innerWidth <= 860 && !(innerHeight <= 520 && innerWidth > innerHeight);
  function cuadro(els, marco, i, donde) { els = [].concat(els); const b = D.createElement('div'); b.className = 'brillo'; b.innerHTML = '<i></i>'; (donde || els[0]).appendChild(b); marco.innerHTML = cantos(5); return { els: els.concat(marco), br: b.firstChild, i, e: 0, et: 0, u: '' }; }
  /* llegan volando desde el fondo, como en la clase */
  function entra() { for (const q of Z.q) { q.e = quieto() ? 1 : 0; q.et = -0.05; } D.body.classList.remove('cr-esp'); }

  /* ---------- tarjetas ---------- */
  const SEL = '.c3d,.csem,.xcard,.esCard,.esHero,.fichas,.esQ,.esRes,.semc', T = new Map(); let vista = null, lista = [], sucia = true;
  function prepara() {
    sucia = false; vista = $('#panel .view:not([hidden])'); if (!vista) { lista = []; return; }
    lista = $$(SEL, vista).filter((e) => e.offsetParent); let n = 0;
    lista.forEach((e) => { if (!T.has(e)) T.set(e, { a: 0, b: 0, z: 0, va: 0, vb: 0, vz: 0, ta: 0, tb: 0, tz: 0, u: '', f: Math.random() * 6 }); if (!e.classList.contains('semc') && !e.classList.contains('tj')) { e.classList.add('tj'); e.style.setProperty('--i', Math.min(n, 7)); } n++; });
    for (const e of T.keys()) if (!e.isConnected) T.delete(e);
  }
  function muelle(o, dt) { for (const [p, v, t, k, c] of [['a', 'va', 'ta', 170, 15], ['b', 'vb', 'tb', 170, 15], ['z', 'vz', 'tz', 190, 17]]) { o[v] += ((o[t] - o[p]) * k - o[v] * c) * dt; o[p] += o[v] * dt; } }
  let toque = null;
  function apunta(e, x, y, k) { const o = T.get(e); if (!o) return; const r = e.getBoundingClientRect(), u = lim((x - r.left) / r.width * 2 - 1, -1, 1), v = lim((y - r.top) / r.height * 2 - 1, -1, 1), f = lim(230 / Math.max(r.width, r.height), 0.45, 1); o.tb = u * k * f; o.ta = -v * k * f; }
  const suelta = () => { if (!toque) return; const o = T.get(toque.e); if (o) { o.ta = o.tb = o.tz = 0; } toque = null; };
  function dedos(P) {
    P.addEventListener('pointerdown', (ev) => { const e = ev.target.closest(SEL); if (!e || !T.has(e)) return; toque = { e, raton: ev.pointerType === 'mouse' }; apunta(e, ev.clientX, ev.clientY, 9); T.get(e).tz = -16; }, { passive: true });
    P.addEventListener('pointermove', (ev) => { const e = ev.pointerType === 'mouse' ? ev.target.closest(SEL) : toque && toque.e; if (ev.pointerType === 'mouse' && toque && toque.e !== e) suelta(); if (!e || !T.has(e)) return; if (!toque) toque = { e, raton: true }; apunta(e, ev.clientX, ev.clientY, ev.buttons ? 9 : 6); if (!ev.buttons) T.get(e).tz = 14; }, { passive: true });
    for (const n of ['pointerup', 'pointercancel', 'pointerleave']) P.addEventListener(n, suelta, { passive: true });
  }

  /* ---------- cada instante ---------- */
  function paso(dt) {
    Z.T += dt; const t = Z.T, qt = quieto(), lg = lig(), pie = movil(), cls = D.body.classList; if (Z.tapa && Z.tapa()) return;
    Z.mx = mez(Z.mx, Z.tx, 1 - Math.pow(0.01, dt)); Z.my = mez(Z.my, Z.ty, 1 - Math.pow(0.01, dt));
    if (Z.q.length && !cls.contains('clase') && !cls.contains('presentando') && !cls.contains('tres')) {
      const th = pie ? 2.6 : innerWidth < 1000 ? 3.6 : 4.8, pp = Z.pers ? `perspective(${Z.pers}px) ` : '';
      for (const q of Z.q) {
        if (q.e < 1 && !cls.contains('cr-esp')) { q.et += dt; q.e = lim((q.et - q.i * 0.13) / 0.95, 0, 1); } const e = 1 - Math.pow(1 - q.e, 3), le = 1 - e, s = q.i ? -1 : 1, vi = qt || lg ? 0 : 1;
        let rx = vi * (0.5 * Math.sin(t * 0.62 + q.i * 2.1) - Z.my * 1.5), ry = vi * (0.65 * Math.sin(t * 0.47 + q.i * 1.7) + Z.mx * 1.9), y = vi * 1.7 * Math.sin(t * 0.8 + q.i * 1.3), x = 0, z = 0;
        if (pie) rx -= s * th; else ry += s * th;
        if (le > 0) { z -= le * 900; if (pie) { y -= le * s * 200; rx -= le * s * 46; } else { x -= le * s * 340; ry += le * s * 58; } }
        const u = `${pp}translate3d(${x.toFixed(1)}px,${y.toFixed(2)}px,${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        if (u !== q.u) { q.u = u; for (const x of q.els) x.style.transform = u; q.br.style.transform = `translate3d(${lim(ry * 2.6 - rx * 1.4, -44, 44).toFixed(1)}%,0,0)`; const op = q.e >= 1 ? '' : lim(e * 1.6, 0, 1).toFixed(2); for (const x of q.els) if (x.style.opacity !== op) x.style.opacity = op; }
      }
    }
    if (sucia) prepara(); if (!vista || qt) return;
    const V = vista.getBoundingClientRect(), H = V.height || 1, vc = vista.scrollTop + H / 2;
    for (const e of lista) {
      const o = T.get(e); if (!o) continue; const semc = e.classList.contains('semc'); let g = 0, c = 0, p = 0;
      if (semc) { const tr = e.parentElement; g = lim((e.offsetLeft + e.offsetWidth / 2 - tr.scrollLeft - tr.clientWidth / 2) / tr.clientWidth, -1.6, 1.6); if (Math.abs(g) > 1.5) continue; }
      else { let y = e.offsetTop; for (let q = e.offsetParent; q && q !== vista && vista.contains(q); q = q.offsetParent) y += q.offsetTop; p = (y + e.offsetHeight / 2 - vc) / (H / 2 + e.offsetHeight / 2); if (Math.abs(p) > 1.15) continue; c = Math.sign(p) * Math.pow(Math.max(0, Math.abs(p) - 0.28) / 0.72, 1.4); }
      muelle(o, dt); const vi = lg ? 0 : 0.8 * Math.sin(t * 0.7 + o.f), wi = lg ? 0 : 1 * Math.sin(t * 0.53 + o.f * 1.7);
      const a = o.a + (semc ? 0 : vi - c * 13), b = o.b + (semc ? -g * 34 : wi), z = o.z - (semc ? Math.abs(g) * 74 : Math.abs(c) * 46);
      const u = `perspective(${semc ? 700 : 950}px) translate3d(${semc ? (-g * 12).toFixed(1) + 'px' : 0},0,${z.toFixed(1)}px) rotateX(${a.toFixed(2)}deg) rotateY(${b.toFixed(2)}deg)`, v = lg && Math.abs(a) < 0.03 && Math.abs(b) < 0.03 && Math.abs(z) < 0.1 ? 'none' : u; if (v !== o.u) { o.u = v; e.style.transform = v; }
    }
  }
  function tic(ts) { Z.raf = requestAnimationFrame(tic); if (D.hidden) { Z.t0 = ts; return; } const dt = lim((ts - Z.t0) / 1000 || 0.016, 0.001, 0.034); Z.t0 = ts; try { paso(dt); } catch (e) { cancelAnimationFrame(Z.raf); D.body.classList.remove('cr-esp'); console.warn('cristal', e); } for (const f of extra) f(dt, Z); }
  const extra = [];

  /* ---------- la entrada: la placa y la cruz se inclinan juntas; la carta flota ---------- */
  function portada() {
    const I = $('#intro'), gi = $('.cr-gira'), cz = $('#iCruz .giro'), ca = $('#letter'), G = $('#gift'); if (!I || !gi) return;
    gi.insertAdjacentHTML('afterbegin', cantos(6)); let f = 1;
    extra.push((dt, z) => {
      if (quieto()) return; const t = z.T;
      if (!I.hidden) { const quietud = I.classList.contains('brilla') && !I.classList.contains('txt') && I.dataset.regalo === '1'; f = mez(f, quietud ? 0 : 1, 1 - Math.pow(quietud ? 0.004 : 0.12, dt)); const rx = f * (4.5 * Math.sin(t * 0.8 + 0.6) - z.my * 10), ry = f * (8.5 * Math.sin(t * 0.62) + z.mx * 14); gi.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`; if (cz) cz.style.transform = `rotateX(${(rx * 1.5).toFixed(2)}deg) rotateY(${(ry * 1.7).toFixed(2)}deg)`; }
      if (!lig() && !G.hidden && ca && ca.style.display === 'block') { ca._t = (ca._t || 0) + dt; if (ca._t > 1.05) { ca.style.animation = 'none'; const k = Math.min(1, ca._t - 1.05) * lim(620 / ca.offsetHeight, 0.35, 1); ca.style.transform = `translateY(${(k * 3 * Math.sin(t * 0.8)).toFixed(1)}px) rotateX(${(k * (1.6 * Math.sin(t * 0.55) - z.my * 4)).toFixed(2)}deg) rotateY(${(k * (2.6 * Math.sin(t * 0.43) + z.mx * 6)).toFixed(2)}deg)`; } }
    });
    // la app espera escondida detrás de la entrada y llega volando cuando ésta se va
    const listo = () => (I.hidden || I.classList.contains('fuera')) && G.hidden; let ya = false; const ve = () => { if (!ya && listo()) { ya = true; entra(); } else if (ya && !listo()) { ya = false; D.body.classList.add('cr-esp'); } };
    for (const [e, a] of [[I, ['class', 'hidden']], [G, ['hidden']]]) new MutationObserver(ve).observe(e, { attributes: true, attributeFilter: a }); W.addEventListener('load', () => setTimeout(ve, 60));
  }

  function organo(l) {
    const p = $('#panel'), mp = $('#mP'), et = $('#etiquetas'); if (!p || !et) return setTimeout(organo, 120, l);
    const nuevo = (id, c, antes) => { const e = D.createElement('div'); e.id = id; if (c) e.className = c; e.setAttribute('aria-hidden', 'true'); antes.parentNode.insertBefore(e, antes); return e; };
    const ml = nuevo('mL', 'cr-m', $('#app')), aro = nuevo('aro', '', $('#app')), mP = mp || nuevo('mP', 'cr-m', p); Z.pers = 1700; Z.q = [cuadro([l, et, aro], ml, 0, aro), cuadro(p, mP, 1)]; let antes = null;
    // el marco del panel mide lo mismo que el panel; al pasar a los tres cuadros se quita la inclinación, y al regresar llegan volando
    const mide = () => { mP.style.height = p.offsetHeight + 'px'; }; new ResizeObserver(mide).observe(p); mide(); dedos(p);
    const ve = () => { const tres = D.body.classList.contains('tres'), cel = innerWidth < 760 && innerHeight > 520; const k = tres + '|' + cel; if (k === antes) return; const era = antes; antes = k; for (const q of Z.q) { q.u = ''; for (const x of q.els) { x.style.transform = ''; x.style.opacity = ''; } } Z.q = cel ? [] : todos; if (!tres && era !== null) entra(); };
    const todos = Z.q; new MutationObserver(ve).observe(D.body, { attributes: true, attributeFilter: ['class'] }); W.addEventListener('resize', ve); for (const q of todos) q.e = 1; ve();
  }

  function inicia() {
    const s = $('#stage'), p = $('#panel'), ms = $('#mS'), mp = $('#mP'); fondos = $$('.vd-fondo.cr-luces');
    if (s && p && ms && mp) {
      Z.q = [cuadro(p, mp, 1)]; D.body.classList.add('cr-esp'); dedos(p); // el cuerpo no lleva cuadro: va suelto, de fondo
      ms.innerHTML = cantos(5);
      const mo = new MutationObserver(() => { sucia = true; }); for (const v of $$('#panel .view')) { mo.observe(v, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] }); v.addEventListener('scroll', suelta, { passive: true }); } W.addEventListener('resize', () => { sucia = true; });
    }
    // página de un órgano: la figura y su panel; en «Explícame» los mueve vidrio.js
    const l = $('#lienzo'); if (l) { const org = (location.pathname.match(/([^/]+)\.html$/) || [])[1]; if (org) tinte('../clips/' + org + '.jpg'); organo(l); }
    W.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; Z.tx = lim(e.clientX / innerWidth * 2 - 1, -1, 1); Z.ty = lim(e.clientY / innerHeight * 2 - 1, -1, 1); }, { passive: true }); D.addEventListener('mouseleave', () => { Z.tx = Z.ty = 0; });
    new MutationObserver(() => pon(pal)).observe(R, { attributes: true, attributeFilter: ['data-bg'] });
    if (W.RITMO) { W.RITMO.alCambiar(() => { for (const q of Z.q) q.u = ''; for (const o of T.values()) o.u = ''; pon(pal); }); let rt = 0; W.addEventListener('resize', () => { if (!lig()) return; clearTimeout(rt); rt = setTimeout(() => pon(pal), 200); }); }
    pon(INI); portada(); Z.raf = requestAnimationFrame(tic);
  }
  W.CRISTAL = { tinte, entra, cantos, paso, Z, T, extra, pon, get lista() { return lista; }, repinta: () => pon(pal), tapaCuando: (f) => { Z.tapa = f; }, empuja: (e, n = 7) => { const o = T.get(typeof e === 'string' ? $(e) : e); if (o && !quieto()) { o.vb += n * 9; o.va += n * 3; } } };
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
