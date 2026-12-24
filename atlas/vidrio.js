/* vidrio.js — la pantalla de la clase: tres cuadros de vidrio en 3D (figura, texto y fotos reales).
   Se inclinan con el dedo, se cambian de lugar como un carrusel, la palabra que se dice se levanta y también la foto que coincide.
   La usan las clases (index.html) y «Explícame» de los órganos (expo/motor.js). */
(function () {
  const D = document, W = window;
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lim = (x, a, b) => Math.max(a, Math.min(b, x)), mez = (a, b, t) => a + (b - a) * t, suave = (t) => t * t * (3 - 2 * t), m3 = (n) => ((n % 3) + 3) % 3;
  const quieto = () => W.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches, lig = () => !!(W.RITMO && W.RITMO.ligero);
  const nz = (s) => String(s).toLowerCase().normalize('NFC').replace(/ñ/g, 'nh').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const IC = {
    gira: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M8.6 6.2h6.8v9.6H8.6z"/><path d="M5.6 7.6 3 8.4v5.8l2.6.7M18.4 7.6l2.6.8v5.8l-2.6.7"/><path d="M7 19.6c3.2 1.1 6.800 1.1 10 0m-2.300-1.500L17 19.600l-1.600 2.200"/></svg>',
    cerrar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    ant: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    sig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',
    pausa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
  };
  /* los cantos del vidrio: aros paralelos de atrás hacia adelante, para que se le vea el grueso al inclinarlo */
  const cantos = (n) => Array.from({ length: n }, (_, k) => `<i class="can" style="--k:${(k / n - 0.5).toFixed(3)}"></i>`).join('');
  /* en qué palabra empieza cada mención: 'arteria* coronaria' acepta «arterias coronarias»; el plural sencillo entra solo */
  function gatillos(claves, pal) {
    const R = [];
    for (const c of claves || []) {
      const T = String(c).split(/\s+/).map((t) => { const e = t.endsWith('*'); return [nz(t), e]; }).filter((t) => t[0]); if (!T.length) continue;
      for (let i = 0; i + T.length <= pal.length; i++) if (T.every(([t, e], k) => { const w = pal[i + k]; return w === t || (e ? w.startsWith(t) : w === t + 's' || w === t + 'es'); })) R.push(i);
    }
    return [...new Set(R)].sort((a, b) => a - b);
  }

  /* las fotos llegan juntas en paquetes ({ nombre: 'data:image/webp…' }), porque la página tiene un tope de archivos: 'fotos/12.json#corazon-abierto' */
  const PAQ = new Map();
  function foto(u) {
    const [q, n] = u.split('#'); if (!n) return u; let p = PAQ.get(q);
    if (!p) { PAQ.set(q, (p = { d: null })); p.e = fetch(q).then((r) => (r.ok ? r.json() : Promise.reject(new Error('foto ' + r.status)))).then((j) => (p.d = j)); p.e.catch(() => PAQ.delete(q)); }
    return p.d ? p.d[n] || '' : p.e.then((j) => j[n] || '');
  }
  /* pone la foto en la imagen; si su paquete no ha llegado, entra en cuanto llega (y si falló, lo vuelve a pedir) */
  function ponImg(im, u, k = 0) {
    im._u = u; const d = foto(u); if (typeof d === 'string') { im.src = d; return; } im.removeAttribute('src');
    d.then((x) => { if (im._u === u) im.src = x; }, () => { if (k < 6) setTimeout(() => { if (im._u === u && !im.getAttribute('src')) ponImg(im, u, k + 1); }, 1500 * (k + 1)); });
  }

  function crear(host, o = {}) {
    const el = D.createElement('div'); el.className = 'vd'; el.hidden = true; if (o.id) el.id = o.id;
    const caja = (c, dentro, n = 5) => `<section class="vc vc-${c}" data-c="${c}">${cantos(n)}<div class="frente">${dentro}<div class="brillo"><i></i></div><span class="asa" title="Arrastra para mover el cuadro"><i></i></span></div></section>`;
    el.innerHTML = `<div class="vd-fondo" aria-hidden="true"><canvas width="96" height="64"></canvas><canvas width="96" height="64"></canvas><i class="l1"></i><i class="l2"></i></div>
<div class="vd-arriba"></div><div class="vd-vista"><div class="vd-som" aria-hidden="true"><i></i><i></i><i></i></div><div class="vd-esp">
${caja('figura', '<div class="vf-host"></div><div class="vf-acc"></div>')}
${caja('texto', '<div class="vt-cab"><h3></h3><span></span></div><div class="leer" tabindex="0"></div>').replace('</section>', '<div class="vuelo" aria-hidden="true"></div></section>')}
<section class="vc vc-fotos" data-c="fotos" aria-label="Fotos reales del tema">${[0, 1, 2].map((k) => `<button class="fo" type="button" data-f="${k}" hidden>${cantos(3)}<span class="frente"><span class="fo-i"><img alt="" draggable="false"></span><span class="fo-t"></span><span class="aro"></span><span class="brillo"><i></i></span></span></button>`).join('')}</section>
</div></div><div class="vd-abajo"></div><div class="vd-ver" hidden></div>`;
    host.appendChild(el);
    const q1 = (s) => el.querySelector(s), esp = q1('.vd-esp'), leer = q1('.leer'), vuelo = q1('.vuelo'), ver = q1('.vd-ver');
    const B = ['figura', 'texto', 'fotos'].map((c) => ({ c, el: q1('.vc-' + c), br: q1('.vc-' + c + ' .brillo i'), so: el.querySelectorAll('.vd-som i')[['figura', 'texto', 'fotos'].indexOf(c)], L: 0, w: 0, h: 0, rx: 0, ry: 0, vx: 0, vy: 0, tx: 0, ty: 0, e: 0 }));
    const F = [...el.querySelectorAll('.fo')].map((b) => ({ b, img: b.querySelector('img'), tx: b.querySelector('.fo-t'), br: b.querySelector('.brillo i'), f: null, s: 0, vs: 0, g: 1, sig: undefined, x: 0, y: 0, w: 0, h: 0 })); F.forEach((ft) => ft.img.addEventListener('load', () => ft.b.classList.remove('falta')));
    const V = { q: 0, vq: 0, Q: 0, pie: false, abierto: false, raf: 0, t0: 0, T: 0, mx: 0, my: 0, G: null, w: -1, W: [], lev: -1, levT: 0, arr: 0, tocado: 0, H: 0, An: 0, Al: 0 };
    const vu = [0, 1, 2, 3].map(() => { const s = D.createElement('span'); s.innerHTML = '<b></b>'; vuelo.appendChild(s); return { s, b: s.firstChild, w: -1, x: 0, y: 0, t: 0 }; }); let vuN = 0;

    /* ---------- medidas ---------- */
    function mide() {
      const vis = q1('.vd-vista'), A = V.An = vis.clientWidth, H = V.Al = vis.clientHeight; if (!A || !H) return;
      const pie = V.pie = A < 700 && H > A * 0.86 || H > A * 1.15, bajo = !pie && innerHeight < 520; el.classList.toggle('pie', pie); el.classList.toggle('bajo', bajo);
      const ch = Math.min(A, H) < 520, g = V.gap = pie ? 11 : bajo ? 13 : lim(A * 0.017, 14, 26), mx = pie ? 12 : bajo ? 16 : lim(A * 0.026, 18, 44), my = pie ? 9 : bajo ? 5 : lim(H * 0.022, 8, 20), r = pie || bajo ? 24 : 30, d = pie || bajo ? 11 : 17;
      V.th = pie ? 5 : bajo ? 7 : 9; V.mx0 = mx; V.my0 = my;
      const pon = (b, w, h) => { b.w = Math.round(w); b.h = Math.round(h); b.L = pie ? b.h : b.w; for (const [k, v] of [['w', b.w], ['h', b.h], ['r', r], ['d', d]]) b.el.style.setProperty('--' + k, v); b.so.style.width = b.w + 'px'; b.so.style.height = b.h + 'px'; b.so.style.borderRadius = r + 'px'; };
      if (pie) { const w = A - 2 * mx, h = H - 2 * my - 2 * g, hf = lim(h * 0.2, 88, A > 600 ? 230 : 132), h3 = (h - hf) * (o.figura || 0.5); pon(B[0], w, h3); pon(B[1], w, h - hf - h3); pon(B[2], w, hf); }
      else { const w = A - 2 * mx - 2 * g, h = H - 2 * my, wf = lim(w * 0.2, bajo ? 118 : 170, Math.min(330, h * 0.48)), w3 = (w - wf) * (bajo ? 0.5 : 0.54); pon(B[0], w3, h); pon(B[1], w - wf - w3, h); pon(B[2], wf, h); }
      colocaFotos(); V.pers = pie ? 1250 : bajo ? 1100 : 1700; vis.style.perspective = V.pers + 'px'; medW(); V.ch = ch; if (o.alMedir) o.alMedir(V);
    }
    const KF = 1.2; // las fotos se dibujan más grandes y se achican, para que al levantarse se vean nítidas
    function colocaFotos() {
      const n = Math.max(1, F.filter((f) => f.f || f.sig).length), b = B[2], g = V.pie ? 9 : V.gap * 0.72, m = V.pie || el.classList.contains('bajo') ? 5 : 8, r = V.pie || el.classList.contains('bajo') ? 18 : 24, d = V.pie || el.classList.contains('bajo') ? 8 : 12;
      F.forEach((f, k) => { if (V.pie) { f.w = (b.w - g * (n - 1)) / n; f.h = b.h; f.x = k * (f.w + g); f.y = 0; } else { const o = V.gap * 0.45; f.w = b.w; f.h = (b.h - 2 * o - g * (n - 1)) / n; f.x = 0; f.y = o + k * (f.h + g); } for (const [q, v] of [['w', f.w], ['h', f.h], ['r', r], ['d', d], ['m', m]]) f.b.style.setProperty('--' + q, (v * KF).toFixed(1)); });
    }
    /* lugar de cada cuadro cuando el carrusel va en la vuelta k */
    function lugar(i, k) { const s = m3(i - k); let c = V.pie ? V.my0 : V.mx0; for (let j = 0; j < s; j++) c += B[m3(k + j)].L + V.gap; return { s, c: c + B[i].L / 2 }; }

    /* ---------- cada instante ---------- */
    function resorte(b, dt) { const K = 150, C = 15; for (const [p, v, t] of [['rx', 'vx', 'tx'], ['ry', 'vy', 'ty']]) { b[v] += ((b[t] - b[p]) * K - b[v] * C) * dt; b[p] += b[v] * dt; } }
    function tic(ts) {
      if (!V.abierto) return; V.raf = requestAnimationFrame(tic); paso(Math.min(0.034, Math.max(0.001, (ts - V.t0) / 1000 || 0.016))); V.t0 = ts;
    }
    function paso(dt) {
      V.T += dt; const T = V.T, qt = quieto(), lg = lig();
      if (!(V.G && V.G.modo === 'mueve')) { V.vq += ((V.Q - V.q) * 88 - V.vq * 14.5) * dt; V.q += V.vq * dt; if (Math.abs(V.Q - V.q) < 4e-4 && Math.abs(V.vq) < 3e-3) { V.q = V.Q; V.vq = 0; } }
      const k = Math.floor(V.q + 1e-6), f = V.q - k, sf = Math.sin(Math.PI * lim(f, 0, 1)), th = V.th;
      B.forEach((b, i) => {
        const a = lugar(i, k), c = lugar(i, k + 1), vuelta = a.s === 0; let p = mez(a.c, c.c, vuelta ? suave(lim(f, 0, 1)) : f);
        const ang = (s) => (s === 0 ? th : s === 2 ? -th : 0); let gi = mez(ang(a.s), ang(c.s), f), z = vuelta ? -sf * 620 : sf * 74; z += (a.s === 1 ? 1 - f : c.s === 1 ? f : 0) * 14;
        if (!vuelta) gi -= lim(V.vq * 5.5, -16, 16) + sf * 9 * Math.sign(V.vq || 1) * Math.min(1, Math.abs(V.vq)); else gi += sf * 26;
        // entrada: llegan volando
        if (b.e < 1) { b.et = (b.et || 0) + dt; b.e = qt ? 1 : lim((b.et - i * 0.12) / 0.85, 0, 1); } const e = 1 - Math.pow(1 - b.e, 3), le = 1 - e;
        resorte(b, dt); const vi = qt || lg ? 0 : 1; let rx = b.rx + vi * (0.85 * Math.sin(T * 0.62 + i * 2.1) - V.my * 2.2), ry = b.ry + vi * (1.15 * Math.sin(T * 0.47 + i * 1.7) + V.mx * 3), dy = vi * 2.6 * Math.sin(T * 0.8 + i * 1.3);
        if (V.pie) rx -= gi; else ry += gi;
        let x = V.pie ? V.An / 2 : p, y = V.pie ? p : V.Al / 2; if (le > 0) { z -= le * 900; if (V.pie) { y += le * (i - 1) * 220; rx -= le * 50; } else { x += le * (i - 1) * 360; ry += le * (1 - i) * 62; } }
        b.el.style.visibility = b.e > 0.001 ? 'visible' : 'hidden';
        b.el.style.transform = `translate3d(${(x - b.w / 2).toFixed(2)}px,${(y - b.h / 2 + dy).toFixed(2)}px,${z.toFixed(1)}px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`;
        { const es = V.pers / (V.pers - z) * (1 - Math.min(0.2, Math.abs(ry) * 0.004)); b.so.style.opacity = b.e * lim(1 + z / 700, 0.15, 1); b.so.style.transform = `translate3d(${(V.An / 2 + (x - V.An / 2) * V.pers / (V.pers - z) - b.w / 2).toFixed(1)}px,${(V.Al * 0.46 + (y + dy - V.Al * 0.46) * V.pers / (V.pers - z) - b.h / 2).toFixed(1)}px,0) scale(${es.toFixed(4)})`; }
        if (b.br) b.br.style.transform = `translate3d(${lim(ry * 1.5 - rx * 0.8, -44, 44).toFixed(2)}%,0,0)`; b.Rx = rx; b.Ry = ry; b.X = x - V.An / 2; b.Y = y - V.Al * 0.46;
      });
      // fotos: se levanta la que coincide con lo que se dice; al cambiar de foto el cuadrito se voltea
      F.forEach((ft, n) => {
        const on = V.lev === n ? 1 : 0; ft.vs += ((on - ft.s) * 170 - ft.vs * 17) * dt; ft.s += ft.vs * dt; if (ft.g < 1) { const g0 = ft.g; ft.g = Math.min(1, ft.g + dt / 0.62); if (g0 < 0.5 && ft.g >= 0.5) cambia(ft); }
        if (!ft.f && !ft.sig) return; const s = ft.s, gi = ft.g < 0.5 ? ft.g * 180 : (ft.g - 1) * 180, vi = qt || lg ? 0 : 1, r = B[2], hacia = V.pie ? 0 : lugar(2, Math.round(V.q)).s === 0 ? 1 : -1;
        const x = ft.x + (V.pie ? (1 - n) * 7 * s : hacia * ft.w * 0.075 * s), y = ft.y + (V.pie ? -ft.h * 0.15 * s : (1 - n) * 15 * s), z = 6 + 84 * s, es = 1 + (V.pie ? 0.13 : 0.075) * s;
        ft.b.style.transform = `translate3d(${(x - ft.w * (KF - 1) / 2).toFixed(2)}px,${(y - ft.h * (KF - 1) / 2).toFixed(2)}px,${z.toFixed(1)}px) rotateX(${(vi * 1.1 * Math.sin(T * 0.7 + n * 1.9) + (V.pie ? 7 : 0) * s).toFixed(2)}deg) rotateY(${((V.pie ? gi : gi) + vi * 1.4 * Math.sin(T * 0.55 + n * 2.3) - hacia * 9 * s).toFixed(2)}deg) scale(${(es / KF).toFixed(4)})`;
        ft.b.style.setProperty('--s', lim(s, 0, 1).toFixed(3)); ft.br.style.transform = `translate3d(${lim((r.Ry || 0) * 1.5 + s * 22 - 6 * n, -44, 44).toFixed(2)}%,0,0)`;
      });
      if (V.levT && T > V.levT) { V.lev = -1; V.levT = 0; }
      // la palabra y el texto que baja solo
      if (o.reloj) { const w = o.reloj(); if (w != null && w !== V.w) palabra(w); }
      if (V.arr !== null && performance.now() - V.tocado > 2600) { const d = V.arr - leer.scrollTop; if (Math.abs(d) > 0.6) leer.scrollTop += d * Math.min(1, dt * 5.5) + Math.sign(d) * 0.3; }
      const st = leer.scrollTop, y0 = leer.offsetTop, x0 = leer.offsetLeft; for (const v of vu) if (v.w >= 0) { v.s.style.transform = `translate3d(${(x0 + v.x).toFixed(1)}px,${(y0 + v.y - st).toFixed(1)}px,0)`; if (v.t && performance.now() > v.t) suelta(v); }
      if (o.cada) o.cada(dt);
    }

    /* ---------- texto ---------- */
    /* bloques: [{ c: 'clase', p: ['oración', ...], t: cuántas oraciones son el título }] en el orden en que se leen */
    function ponTexto(titulo, cuenta, bloques) {
      q1('.vt-cab h3').textContent = titulo || ''; q1('.vt-cab span').textContent = cuenta || ''; let n = 0, s = 0; V.W = []; V.S = [];
      leer.innerHTML = bloques.map((b) => { const tag = b.c ? 'div' : 'p'; return `<${tag} class="${b.c || ''}">${b.p.map((or, k) => or.split(' ').map((w) => { V.S.push(s); const h = `<span class="pa${b.t && k < b.t ? ' fz' : ''}" data-w="${n++}">${esc(w)}</span>`; return h; }).join(' ') + (s++, '')).join(' ')}</${tag}>`; }).join('');
      V.W = [...leer.querySelectorAll('.pa')]; V.norm = V.W.map((x) => nz(x.textContent)); V.w = -1; V.arr = 0; V.tocado = 0; leer.scrollTop = 0; for (const v of vu) suelta(v); medW();
    }
    function medW() { V.P = null; }
    function suelta(v) { if (v.w >= 0 && V.W[v.w]) V.W[v.w].classList.remove('a'); v.w = -1; v.t = 0; v.s.style.visibility = 'hidden'; v.s.className = ''; }
    /* se dice la palabra w (-1: ninguna) */
    function palabra(w) {
      const N = V.W.length; w = lim(w, -1, N - 1); const antes = V.w; V.w = w;
      for (const v of vu) if (v.w >= 0 && v.s.classList.contains('on') && v.w !== w) { v.s.classList.remove('on'); v.t = performance.now() + 270; }
      if (antes < w) for (let i = Math.max(0, antes); i <= w; i++) V.W[i]?.classList.add('d'); else for (let i = Math.max(0, w + 1); i <= antes; i++) V.W[i]?.classList.remove('d');
      if (w < 0) return; const p = V.W[w]; let v = vu.find((x) => x.w === w); if (!v) { v = vu[vuN = (vuN + 1) % vu.length]; suelta(v); v.w = w; v.b.textContent = p.textContent; const cs = getComputedStyle(p); v.s.style.font = cs.font; v.s.style.lineHeight = cs.lineHeight; v.s.style.letterSpacing = cs.letterSpacing; }
      v.x = p.offsetLeft; v.y = p.offsetTop; v.t = 0; { const b = B[1], z = 40, P = V.pers || 1500, cx = v.x + leer.offsetLeft + p.offsetWidth / 2 - b.w / 2 + (b.X || 0), cy = v.y + leer.offsetTop - leer.scrollTop + p.offsetHeight / 2 - b.h / 2 + (b.Y || 0); v.s.style.setProperty('--cx', (-cx * z / P).toFixed(1) + 'px'); v.s.style.setProperty('--cy', (-cy * z / P - 6).toFixed(1) + 'px'); v.s.style.setProperty('--es', (1 + lim(12 / Math.max(20, p.offsetWidth), 0.06, 0.24)).toFixed(3)); } v.s.style.transform = `translate3d(${leer.offsetLeft + v.x}px,${leer.offsetTop + v.y - leer.scrollTop}px,0)`; v.s.style.visibility = 'visible'; void v.b.offsetWidth; v.s.classList.add('on'); p.classList.add('a');
      const alto = leer.clientHeight, max = leer.scrollHeight - alto; V.arr = lim(v.y - alto * 0.36, 0, Math.max(0, max));
      if (V.gat) { let g = null; for (const x of V.gat) if (x[0] <= w && w - x[0] < 3) g = x; if (g && g !== V.gu) { V.gu = g; muestra(g[1], w); } }
      if (o.alDecir) o.alDecir(w, V.S[w]);
    }
    function leyendo(si) { leer.classList.toggle('va', !!si); if (!si) { for (const v of vu) if (v.w >= 0) { v.s.classList.remove('on'); v.t = performance.now() + 270; } } }

    /* ---------- fotos ---------- */
    const cache = new Map(); function trae(u) { if (!cache.has(u)) { const im = new Image(); im.decoding = 'async'; cache.set(u, im); ponImg(im, u); } return cache.get(u); }
    function cambia(ft) { ft.f = ft.sig; ft.sig = undefined; if (!ft.f) { ft.b.hidden = true; return; } ft.b.hidden = false; ponImg(ft.img, ft.f.src); ft.b.classList.toggle('falta', !ft.img.getAttribute('src')); ft.img.alt = ft.f.t || ''; ft.img.style.objectPosition = ft.f.p || '50% 50%'; ft.tx.textContent = ft.f.t || ''; }
    /* lista de fotos del tema (se ven 3; las demás entran cuando se nombran) { src, t: título, d: qué se ve, c: de quién es, l: licencia, u: enlace, k: [palabras que la levantan], p: encuadre } */
    function ponFotos(todas) {
      todas = todas || []; const lista = todas.slice(0, 3); const queda = new Array(3).fill(null), resto = [];
      for (const f of lista) { const i = F.findIndex((x) => x.f && x.f.src === f.src); if (i >= 0 && i < lista.length && !queda[i]) queda[i] = f; else resto.push(f); } for (let i = 0; i < lista.length; i++) if (!queda[i]) queda[i] = resto.shift() || null;
      V.lev = -1; V.levT = 0; V.gu = null; const era = F.filter((x) => x.f).length;
      F.forEach((ft, i) => { const n = queda[i]; if (ft.f && n && ft.f.src === n.src) { ft.f = n; ft.sig = undefined; ft.g = 1; return; } if (n) trae(n.src); if (!ft.f && !n) { ft.b.hidden = true; return; } ft.sig = n; if (!ft.f) { cambia(ft); ft.g = quieto() ? 1 : 0.5; } else ft.g = quieto() ? 0.499 : -0.12 * i; });
      if (era !== lista.length) colocaFotos(); else colocaFotos();
      const g = []; for (const f of todas) for (const w of gatillos(f.k, V.norm || [])) g.push([w, f]); g.sort((a, b) => a[0] - b[0]); V.gat = g; F.forEach((x) => { x.ul = 0; }); if (queda[0]) ponFondo(queda[0].src);
      clearTimeout(V.luego); if (todas.length > 3) V.luego = setTimeout(() => { if (V.abierto) for (const f of todas) trae(f.src); }, 1500);
    }
    const enCuadro = (f) => F.findIndex((x) => ((x.sig === undefined ? x.f : x.sig) || {}).src === f.src);
    function muestra(f, w) {
      let i = enCuadro(f); if (i < 0) {
        // el cuadrito que hace más que no se usa y que no se va a nombrar pronto
        const pronto = (x) => { const y = x.sig === undefined ? x.f : x.sig; const g = y && (V.gat || []).find((q) => q[0] > w && q[1].src === y.src); return g ? g[0] - w : 999; };
        i = F.map((x, k) => [k, x]).filter(([k, x]) => (x.f || x.sig) && k !== V.lev).sort((a, b) => pronto(b[1]) - pronto(a[1]) || (a[1].ul || 0) - (b[1].ul || 0))[0]?.[0] ?? -1; if (i < 0) return;
        trae(f.src); F[i].sig = f; F[i].g = quieto() ? 0.499 : 0;
      }
      F[i].ul = V.T + 0.001; levanta(i, 4.6);
    }
    function levanta(i, seg = 4.6) { if (!F[i] || !(F[i].f || F[i].sig)) return; V.lev = i; V.levT = V.T + seg; const f = F[i].sig || F[i].f; if (f) ponFondo(f.src); }
    let fon = 0, fonU = ''; function ponFondo(u) {
      if (!u || u === fonU) return; fonU = u; const im = trae(u), pinta = () => { if (fonU !== u) return; const C = el.querySelectorAll('.vd-fondo canvas'), c = C[fon ^= 1], g = c.getContext('2d', { willReadFrequently: true }), p = D.createElement('canvas'), q = D.createElement('canvas'); try { p.width = 9; p.height = 6; p.getContext('2d').drawImage(im, 0, 0, 9, 6); q.width = 30; q.height = 20; const h = q.getContext('2d'); h.imageSmoothingQuality = 'high'; h.drawImage(p, 0, 0, 30, 20); g.imageSmoothingQuality = 'high'; g.clearRect(0, 0, 96, 64); g.drawImage(q, 0, 0, 96, 64); const I = g.getImageData(0, 0, 96, 64), A = I.data; let sat = 0; for (let k = 0; k < A.length; k += 64) sat += Math.max(A[k], A[k + 1], A[k + 2]) - Math.min(A[k], A[k + 1], A[k + 2]); sat /= A.length / 64; const t = lim(1 - sat / 34, 0, 1), cl = D.documentElement.dataset.bg === 'blanco'; for (let k = 0; k < A.length; k += 4) { const l = A[k] * 0.3 + A[k + 1] * 0.59 + A[k + 2] * 0.11, tin = [0.42, 0.74, 1.35], b = cl ? 60 : 0, m = cl ? 0.86 : 0.64; for (let j = 0; j < 3; j++) A[k + j] = lim(b + m * mez(l + (A[k + j] - l) * 2.1, l * tin[j], t * 0.8), 0, 255); } g.putImageData(I, 0, 0); if (lig()) W.RITMO.fondo(g, 96, 64, { n: 0.8, b: 0.34, ln: 0.5, lb: 0.34 }); } catch (e) { return; } C[fon].classList.add('on'); C[fon ^ 1].classList.remove('on'); };
      if (im.complete && im.naturalWidth) pinta(); else im.addEventListener('load', pinta, { once: true });
    }
    let verN = -1, verT = -1e9; function abreFoto(i, t) {
      const f = F[i] && F[i].f; if (!f) return cierraFoto(); verN = i; if (t) verT = t; const n = F.filter((x) => x.f).length;
      ver.innerHTML = `<figure><img alt="${esc(f.t)}"><button class="vd-b cx" type="button" aria-label="Cerrar">${IC.cerrar}</button><figcaption><b>${esc(f.t)}</b>${f.d ? `<p>${esc(f.d)}</p>` : ''}<small>Foto real. ${esc(f.c || '')}${f.l ? ' · ' + (f.u ? `<a href="${esc(f.u)}" target="_blank" rel="noopener">${esc(f.l)}</a>` : esc(f.l)) : ''}</small></figcaption></figure>${n > 1 ? `<button class="vd-b" data-v="-1" type="button" style="left:max(10px,env(safe-area-inset-left,0px))" aria-label="Foto anterior">${IC.ant}</button><button class="vd-b" data-v="1" type="button" style="right:max(10px,env(safe-area-inset-right,0px))" aria-label="Foto siguiente">${IC.sig}</button>` : ''}`; ponImg(ver.querySelector('img'), f.g || f.src); ver.hidden = false;
    }
    function cierraFoto() { verN = -1; ver.hidden = true; ver.innerHTML = ''; }
    ver.addEventListener('click', (e) => { if (e.timeStamp - verT < 500) { e.preventDefault(); return; } const b = e.target.closest('button'); if (b && b.dataset.v) { const vis = F.map((x, i) => (x.f ? i : -1)).filter((i) => i >= 0), k = vis.indexOf(verN); return abreFoto(vis[(k + +b.dataset.v + vis.length) % vis.length]); } if ((b && b.classList.contains('cx')) || e.target === ver) cierraFoto(); });

    /* ---------- dedo y ratón ---------- */
    const esControl = (t) => t.closest('canvas,button:not(.fo),a,input,textarea,select,.m3,[data-suelto]') && !t.closest('.asa');
    esp.addEventListener('pointerdown', (e) => {
      if (e.button > 0 || esControl(e.target)) return; const c = e.target.closest('.vc'); if (!c) return; const i = B.findIndex((b) => b.el === c);
      V.G = { id: e.pointerId, i, x: e.clientX, y: e.clientY, dx: 0, dy: 0, q: V.q, modo: null, t: performance.now(), vx: 0, ux: e.clientX, uy: e.clientY, ut: performance.now(), eje: 0, texto: !!e.target.closest('.leer') && e.pointerType === 'touch', o: e.target };
      if (e.pointerType === 'mouse') e.preventDefault();
    });
    addEventListener('pointermove', (e) => {
      if (!V.abierto) return; if (e.pointerType === 'mouse') { const r = esp.getBoundingClientRect(); V.mx = mez(V.mx, lim((e.clientX - r.left) / r.width * 2 - 1, -1, 1), 0.25); V.my = mez(V.my, lim((e.clientY - r.top) / r.height * 2 - 1, -1, 1), 0.25); }
      const G = V.G; if (!G || G.id !== e.pointerId) return; G.dx = e.clientX - G.x; G.dy = e.clientY - G.y; const t = performance.now();
      if (!G.modo) { if (Math.hypot(G.dx, G.dy) < 7) return; if (G.texto && Math.abs(G.dy) > Math.abs(G.dx)) { V.G = null; V.tocado = t; return; } G.modo = 'mueve'; G.eje = V.pie && !G.texto && Math.abs(G.dy) > Math.abs(G.dx) ? 1 : 0; B[G.i].el.classList.add('toma'); try { esp.setPointerCapture(e.pointerId); } catch { } }
      const d = G.eje ? G.dy : G.dx, L = G.eje ? V.Al * 0.42 : Math.min(V.An * 0.42, 460), a = Math.abs(d), av = a < 34 ? a * 0.16 : 5.4 + (a - 34); V.q = G.q - Math.sign(d) * av / L; V.q = lim(V.q, G.q - 1.15, G.q + 1.15);
      const k = Math.max(1, t - G.ut); if (k > 12) { G.vx = mez(G.vx, ((G.eje ? e.clientY - G.uy : e.clientX - G.ux)) / k, 0.5); G.ux = e.clientX; G.uy = e.clientY; G.ut = t; }
      B.forEach((b, i) => { const p = i === G.i ? 1 : 0.34; b.ty = lim(G.dx * 0.2 * p, -40, 40); b.tx = lim(-G.dy * 0.2 * p, -32, 32); });
    });
    const fin = (e) => {
      const G = V.G; if (!G || (e.pointerId != null && G.id !== e.pointerId)) return; V.G = null; B.forEach((b) => { b.tx = b.ty = 0; b.el.classList.remove('toma'); });
      if (G.modo === 'mueve') { const av = V.q - G.q, vel = -G.vx; let Q = Math.round(G.q); if (performance.now() - G.ut > 120) G.vx = 0; if (Math.abs(av) > 0.3 || (Math.abs(vel) > 0.45 && Math.sign(vel) === Math.sign(av) && Math.abs(av) > 0.05)) Q += Math.sign(av); V.Q = Q; V.vq = lim(-G.vx * 2.2, -5, 5); G.fin = performance.now(); V.ult = G.fin; if (o.alMover) o.alMover(Q); }
      else if (e.type === 'pointerup' && performance.now() - G.t < 650) { const f = G.o.closest('.fo'), w = G.o.closest('.pa'); if (f) abreFoto(+f.dataset.f, e.timeStamp); else if (w && o.alTocar) o.alTocar(+w.dataset.w, V.S[+w.dataset.w]); }
    };
    addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
    esp.addEventListener('click', (e) => { if (e.target.closest('.fo') && e.detail === 0) abreFoto(+e.target.closest('.fo').dataset.f); });
    for (const n of ['wheel', 'touchmove']) leer.addEventListener(n, () => { V.tocado = performance.now(); }, { passive: true });
    leer.addEventListener('scroll', () => { }, { passive: true });
    let roT = 0; const ro = new ResizeObserver(() => { cancelAnimationFrame(roT); roT = requestAnimationFrame(() => { if (V.abierto) mide(); }); }); ro.observe(q1('.vd-vista'));

    const api = {
      el, V, B, F, IC, figura: q1('.vf-host'), acc: q1('.vf-acc'), arriba: q1('.vd-arriba'), abajo: q1('.vd-abajo'), leer,
      abre() { if (V.abierto) return; el.hidden = false; V.abierto = true; V.q = V.Q = m3(V.Q); V.vq = 0; B.forEach((b) => { b.e = 0; b.et = 0; b.rx = b.ry = b.vx = b.vy = b.tx = b.ty = 0; b.el.style.visibility = 'hidden'; }); mide(); V.t0 = performance.now(); V.raf = requestAnimationFrame(tic); },
      cierra() { V.abierto = false; cancelAnimationFrame(V.raf); el.hidden = true; cierraFoto(); F.forEach((f) => { f.f = null; f.sig = undefined; f.b.hidden = true; }); fonU = ''; },
      avisa(t, seg = 6) { let c = q1('.vd-avisa'); if (!c) { c = D.createElement('div'); c.className = 'vd-avisa'; c.setAttribute('role', 'status'); q1('.vd-vista').appendChild(c); } c.textContent = t; c.classList.add('on'); clearTimeout(c._t); c._t = setTimeout(() => c.classList.remove('on'), seg * 1000); },
      mide, paso, ponTexto, palabra, leyendo, ponFotos, levanta, muestra, gira(n = 1) { V.Q = Math.round(V.Q) + n; }, abreFoto, cierraFoto, get viendo() { return verN >= 0; }, gatillos, trae,
    };
    return api;
  }
  W.VIDRIO = { crear, gatillos, nz, IC, foto };
})();
