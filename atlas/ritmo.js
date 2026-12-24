/* ritmo.js — ¿alcanza la computadora? Si no, pone el modo ligero: el mismo vidrio con menos capas, y nada se vuelve a dibujar si no cambió.
   Decide con el nombre de la tarjeta gráfica y el tamaño de la pantalla, y lo corrige midiendo cuántos cuadros por segundo salen. */
(function () {
  const W = window, D = document, R = D.documentElement, C = [], pide = (/[?&]ritmo=(\w+)/.exec(location.search) || [])[1];
  const lee = (k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } }, guarda = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  let gpu = ''; try { const c = D.createElement('canvas'), g = c.getContext('webgl2', { powerPreference: 'high-performance' }) || c.getContext('webgl'); if (g) { const x = g.getExtension('WEBGL_debug_renderer_info'); gpu = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER) || ''); const p = g.getExtension('WEBGL_lose_context'); if (p) p.loseContext(); } } catch { }
  const puntos = () => innerWidth * innerHeight * devicePixelRatio * devicePixelRatio, llave = gpu + '|' + Math.round(screen.width * devicePixelRatio) + 'x' + Math.round(screen.height * devicePixelRatio);
  let ligero = false, firme = false;
  function pon(v) { v = !!v; if (v === ligero) return; ligero = v; if (v) R.dataset.ritmo = 'ligero'; else delete R.dataset.ritmo; for (const f of C) try { f(v); } catch (e) { console.warn('ritmo', e); } }
  { const s = lee('ritmo'); if (pide) { firme = true; pon(pide === 'ligero'); } else if (s && s.k === llave) pon(s.l); else pon(/swiftshader|llvmpipe|basic render|software/i.test(gpu) || (/intel/i.test(gpu) && !/\barc\b/i.test(gpu) && puntos() > 3.2e6)); }

  /* mide: si dos veces seguidas salen menos de 40 cuadros por segundo, se aligera. Si con eso no mejora y salen 30 clavados, es el ahorro de batería: se queda completo */
  let ant = 0, V = [], malas = 0, antes = 0, vio = 0;
  function mira(t) {
    if (firme) return; requestAnimationFrame(mira); const d = t - ant; ant = t; if (D.hidden || d > 300 || d <= 0 || (W.RITMO.pausa && W.RITMO.pausa())) { V.length = 0; return; }
    V.push(d); if (V.length < 45) return; const m = V.sort((a, b) => a - b)[22]; V.length = 0;
    if (!ligero) { if (m <= 25) malas = 0; else if (++malas > 1) { malas = vio = 0; antes = m; pon(true); } }
    else if (antes && ++vio > 2) { if (m > antes * 0.88 && Math.abs(m - 33.3) < 1.7) { firme = true; pon(false); } else guarda('ritmo', { k: llave, l: true }); antes = 0; }
  }
  requestAnimationFrame(mira);

  /* en Windows, los colores planos por pieza salen mucho más rápido si se toman del primer vértice del triángulo */
  function tarjeta(r) { const gl = r.getContext(), va = () => { const x = gl.getExtension('WEBGL_provoking_vertex'); if (x) x.provokingVertexWEBGL(x.FIRST_VERTEX_CONVENTION_WEBGL); }; va(); r.domElement.addEventListener('webglcontextrestored', va); return r; }

  /* en ligero todo el fondo (colores, luces y orilla) va en un solo lienzo chico. o: qué tan fuerte van los colores (n: noche, b: blanco), las luces (ln, lb) y si lleva la tercera */
  function fondo(g, w, h, o) {
    const cl = R.dataset.bg === 'blanco', A = innerWidth, B = innerHeight, M = Math.max(A, B) / 100, k = cl ? o.lb : o.ln; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = cl ? `rgba(233,237,242,${1 - o.b})` : `rgba(9,11,16,${1 - o.n})`; g.fillRect(0, 0, w, h); g.scale(w / A, h / B);
    const L = (x, y, r, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(0, 0, A, B); };
    L(17.5 * M, 7.5 * M, 37 * M, '255,104,90', 0.42 * k); L(A - 2.5 * M, B + 3.5 * M, 37 * M, '64,140,255', 0.44 * k); if (o.tres) L(0.34 * A + 32.5 * M, 0.52 * B + 30.5 * M, 26 * M, '168,92,255', 0.3 * k);
    g.translate(A / 2, 0.42 * B); g.scale(1.2 * A, 0.9 * B); const v = g.createRadialGradient(0, 0, 0, 0, 0, 1); if (cl) { v.addColorStop(0, 'rgba(255,255,255,.35)'); v.addColorStop(1, 'rgba(214,222,232,.35)'); } else { v.addColorStop(0.3, 'rgba(6,8,12,0)'); v.addColorStop(1, 'rgba(6,8,12,.66)'); } g.fillStyle = v; g.fillRect(-1, -1, 2, 2); g.restore();
  }
  W.RITMO = { get ligero() { return ligero; }, gpu, llave, pon, alCambiar: (f) => { C.push(f); }, tarjeta, fondo, lee, guarda, pausa: null };
})();
