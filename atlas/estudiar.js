// Estudiar: plan de estudio, exámenes (parcial, práctico en 3D y tipo ENARM) y diapositivas con el 3D.
// Usa window.ATLAS (la página). Todo lo del estudiante se guarda en este navegador (localStorage).
const A = () => window.ATLAS;
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = { get(k, d) { try { const v = localStorage.getItem('estudiar.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem('estudiar.' + k, JSON.stringify(v)); } catch {} } };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const cuadros = (n = 2) => new Promise((r) => { const f = () => (n-- <= 0 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
const mezcla = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sinLado = (t) => String(t || '').replace(/\s+(derech[oa]s?|izquierd[oa]s?)\b/gi, '').replace(/\s{2,}/g, ' ').trim();
const aviso = (t, ms) => { try { A().avisoCorto(t, ms || 3200); } catch {} };
const vibra = () => { try { navigator.vibrate && navigator.vibrate(8); } catch {} };
const host = () => document.getElementById('v-estudiar');
// ------------------------------------------------------------------ fechas
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], DC = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const deIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const hoy = () => iso(new Date());
const masDias = (s, n) => { const d = deIso(s); d.setDate(d.getDate() + n); return iso(d); };
const bonita = (s) => { const d = deIso(s); const h = hoy(); if (s === h) return 'Hoy'; if (s === masDias(h, 1)) return 'Mañana'; return `${DIAS[d.getDay()]} ${d.getDate()} ${MESES[d.getMonth()]}`; };
const diasEntre = (a, b) => Math.round((deIso(b) - deIso(a)) / 864e5);
function marcaDia() { const d = LS.get('dias', []); const h = hoy(); if (!d.includes(h)) { d.push(h); LS.set('dias', d.slice(-400)); } }
// ------------------------------------------------------------------ temas del plan de la UAD
function C() { return A() && A().C; }
function temas() {
  const T = C() && C().temas; if (!T) return [];
  const out = []; for (const s of T.semestres) for (const m of s.materias) for (const t of m.temas) out.push({ id: t.id, titulo: t.titulo, sem: s.n, semT: s.titulo, materia: m.nombre });
  return out;
}
const tema = (id) => temas().find((t) => t.id === id);
const leccion = (id) => C() && C().lec && C().lec[id];
const minutos = (id) => { const L = leccion(id); return L ? Math.max(15, Math.round(L.pasos.length * 6 + 8)) : 25; };
// ------------------------------------------------------------------ estilos
const CSS = `
.es{padding:12px 14px 28px;display:flex;flex-direction:column;gap:12px}
.es h2{font-size:24px;margin:0;letter-spacing:-.01em}.es h3{font-size:16px;margin:0}
.es p{margin:0;color:var(--muted);font-size:13.5px;line-height:1.45}
.esHero{position:relative;overflow:hidden;border-radius:20px;padding:16px;background:radial-gradient(120% 140% at 100% 0%,color-mix(in srgb,var(--acc) 30%,transparent),transparent 60%),linear-gradient(160deg,color-mix(in srgb,var(--chip) 100%,transparent),var(--panel));box-shadow:inset 0 0 0 1px var(--line)}
.esHero p{margin-top:4px}
.esStats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}
.esStats div{background:color-mix(in srgb,var(--panel) 70%,transparent);border-radius:14px;padding:9px 10px;box-shadow:inset 0 0 0 1px var(--line)}
.esStats b{display:block;font-size:20px;font-variant-numeric:tabular-nums}.esStats small{color:var(--muted);font-size:11.5px}
.esCard{display:flex;align-items:center;gap:13px;width:100%;text-align:left;padding:14px;border-radius:18px;border:0;background:var(--chip);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);cursor:pointer;transition:transform .18s,box-shadow .2s,background .2s}
.esCard:hover{background:color-mix(in srgb,var(--chip) 70%,var(--acc) 8%)}.esCard:active{transform:scale(.985)}
.esCard b{display:block;font-size:15.5px}.esCard small{display:block;color:var(--muted);font-size:12.5px;line-height:1.35;margin-top:2px}
.esCard>span:nth-child(2){flex:1;min-width:0}.esCard i{font-style:normal;color:var(--muted);font-size:22px}
.esIco{flex:none;width:46px;height:46px;border-radius:14px;display:grid;place-items:center;color:#fff}
.esIco svg{width:24px;height:24px}
.esIco.plan{background:linear-gradient(135deg,#5b9be0,#3a6fd1)}.esIco.exa{background:linear-gradient(135deg,#ff7a6b,#e3404b)}.esIco.dia{background:linear-gradient(135deg,#f5b14c,#e57f2a)}
.esBar{display:flex;align-items:center;gap:8px}.esBar h2{flex:1;font-size:20px}
.esBack{border:0;background:var(--chip);color:var(--ink);height:36px;padding:0 12px;border-radius:12px;font-weight:600;box-shadow:inset 0 0 0 1px var(--line);cursor:pointer}
.esSec{border-radius:16px;padding:12px;background:color-mix(in srgb,var(--chip) 60%,transparent);box-shadow:inset 0 0 0 1px var(--line);display:flex;flex-direction:column;gap:9px}
.esSec>b{font-size:13px;letter-spacing:.02em;color:var(--muted);text-transform:uppercase}
.esChips{display:flex;flex-wrap:wrap;gap:6px}
.esChip{border:0;height:34px;padding:0 12px;border-radius:17px;background:var(--panel);color:var(--ink);font-weight:600;font-size:13px;box-shadow:inset 0 0 0 1px var(--line);cursor:pointer;transition:background .2s,box-shadow .2s}
.esChip.on{background:color-mix(in srgb,var(--acc) 26%,var(--panel));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--acc) 60%,transparent)}
.esMat{border-radius:12px;background:var(--panel);box-shadow:inset 0 0 0 1px var(--line);overflow:hidden}
.esMat>button{display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;color:var(--ink);padding:10px 12px;font-weight:650;font-size:13.5px;text-align:left;cursor:pointer}
.esMat>button span{flex:1}.esMat>button small{color:var(--muted);font-weight:500}
.esTem{display:flex;align-items:flex-start;gap:9px;padding:8px 12px;border-top:1px solid var(--line);font-size:13px;cursor:pointer}
.esTem input{margin-top:2px;accent-color:var(--acc);width:17px;height:17px;flex:none}
.esTem small{color:var(--muted)}
.esRow{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.esRow label{font-size:13px;color:var(--muted)}
.esIn{height:38px;border-radius:12px;border:0;padding:0 12px;background:var(--panel);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);font:inherit;font-size:14px;color-scheme:dark}
.esGo{height:48px;border:0;border-radius:16px;font-weight:700;font-size:15px;color:#fff;background:linear-gradient(180deg,color-mix(in srgb,var(--acc) 92%,#fff),var(--acc));box-shadow:0 10px 24px color-mix(in srgb,var(--acc) 35%,transparent);cursor:pointer;transition:transform .15s}
.esGo:active{transform:scale(.98)}.esGo[disabled]{opacity:.45;box-shadow:none}
.esBtn{height:36px;border:0;padding:0 12px;border-radius:12px;background:var(--panel);color:var(--ink);font-weight:600;font-size:13px;box-shadow:inset 0 0 0 1px var(--line);cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.esBtn.pri{background:color-mix(in srgb,var(--acc) 26%,var(--panel));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--acc) 55%,transparent)}
.esDia{display:flex;flex-direction:column;gap:6px}
.esDia>h4{margin:6px 2px 0;font-size:13px;color:var(--muted);text-transform:capitalize}
.esDia.hoy>h4{color:var(--acc)}
.esIt{display:flex;align-items:center;gap:10px;padding:10px;border-radius:14px;background:var(--chip);box-shadow:inset 0 0 0 1px var(--line)}
.esIt.hecho{opacity:.55}.esIt.hecho .t{text-decoration:line-through}
.esIt input{width:20px;height:20px;accent-color:#4cc38a;flex:none}
.esIt .t{flex:1;min-width:0;font-size:13.5px;font-weight:600}.esIt .t small{display:block;font-weight:500;color:var(--muted);font-size:12px}
.esTag{font-size:11px;font-weight:700;padding:3px 7px;border-radius:8px;background:var(--panel);box-shadow:inset 0 0 0 1px var(--line);white-space:nowrap}
.esTag.clase{color:#7fb4ff}.esTag.repaso{color:#f5b14c}.esTag.simulacro{color:#ff7a6b}
.esProg{height:8px;border-radius:4px;background:var(--panel);overflow:hidden;box-shadow:inset 0 0 0 1px var(--line)}.esProg i{display:block;height:100%;background:linear-gradient(90deg,var(--acc),#f5b14c);border-radius:4px;transition:width .5s}
.esQ{border-radius:20px;padding:16px;background:var(--chip);box-shadow:inset 0 0 0 1px var(--line);display:flex;flex-direction:column;gap:12px;animation:esEntra .35s cubic-bezier(.2,.8,.2,1) backwards}
@keyframes esEntra{from{opacity:0;transform:translateY(10px) scale(.99)}to{opacity:1;transform:none}}
.esQ .meta{display:flex;justify-content:space-between;gap:8px;font-size:12px;color:var(--muted)}
.esQ .txt{font-size:16px;font-weight:650;line-height:1.4}
.esOp{display:flex;align-items:flex-start;gap:10px;width:100%;text-align:left;padding:12px;border-radius:14px;border:0;background:var(--panel);color:var(--ink);font-size:14px;line-height:1.35;box-shadow:inset 0 0 0 1px var(--line);cursor:pointer;transition:background .2s,box-shadow .2s,transform .12s}
.esOp:active{transform:scale(.99)}
.esOp>b{flex:none;width:24px;height:24px;border-radius:8px;display:grid;place-items:center;background:var(--chip);font-size:12px}
.esOp.bien{background:color-mix(in srgb,#4cc38a 22%,var(--panel));box-shadow:inset 0 0 0 1.5px #4cc38a}.esOp.bien>b{background:#4cc38a;color:#06140d}
.esOp.mal{background:color-mix(in srgb,#ff5d5d 20%,var(--panel));box-shadow:inset 0 0 0 1.5px #ff5d5d}.esOp.mal>b{background:#ff5d5d;color:#1a0505}
.esOp[disabled]{cursor:default}
.esExp{border-radius:14px;padding:12px;font-size:13.5px;line-height:1.45;background:var(--panel);box-shadow:inset 0 0 0 1px var(--line);animation:esEntra .3s backwards}
.esExp b{display:block;margin-bottom:3px}
.esToca{display:flex;align-items:center;gap:10px;padding:12px;border-radius:14px;background:color-mix(in srgb,var(--acc2,#5b9be0) 18%,var(--panel));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--acc2,#5b9be0) 50%,transparent);font-size:14px;font-weight:600}
.esToca svg{width:26px;height:26px;flex:none;animation:esPulso 1.4s ease-in-out infinite}
@keyframes esPulso{50%{transform:scale(1.15)}}
.esRes{text-align:center;padding:18px 12px;border-radius:22px;background:radial-gradient(100% 120% at 50% 0%,color-mix(in srgb,var(--acc) 25%,transparent),transparent 70%),var(--chip);box-shadow:inset 0 0 0 1px var(--line)}
.esRes .big{font-size:52px;font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.esAnillo{width:132px;height:132px;margin:4px auto 6px;position:relative}.esAnillo svg{width:100%;height:100%;transform:rotate(-90deg)}
.esAnillo b{position:absolute;inset:0;display:grid;place-items:center;font-size:32px;font-weight:800}
.esDeck{display:grid;gap:12px}
.esSl{border-radius:16px;overflow:hidden;background:var(--chip);box-shadow:inset 0 0 0 1px var(--line);animation:esEntra .35s backwards}
.esSl .img{position:relative;aspect-ratio:16/9;background:#0b0c0e center/cover no-repeat}
.esSl .img span{position:absolute;left:10px;top:10px;font-size:11px;font-weight:700;padding:3px 8px;border-radius:8px;background:#000a;color:#fff}
.esSl .cuerpo{padding:10px 12px 12px;display:flex;flex-direction:column;gap:6px}
.esSl .cuerpo b{font-size:15px}.esSl ul{margin:0;padding-left:18px;color:var(--muted);font-size:12.8px;line-height:1.4}
.esSl input.tit{background:none;border:0;border-bottom:1px dashed var(--line);color:var(--ink);font:inherit;font-weight:700;font-size:15px;padding:2px 0}
.esCarga{display:flex;flex-direction:column;align-items:center;gap:10px;padding:26px 10px;color:var(--muted);font-size:13.5px}
.esSpin{width:34px;height:34px;border-radius:50%;border:3px solid var(--line);border-top-color:var(--acc);animation:esGira .8s linear infinite}@keyframes esGira{to{transform:rotate(360deg)}}
#esFoto{position:fixed;inset:0;z-index:90;background:#000d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px}
#esFoto img{max-width:100%;max-height:78vh;border-radius:12px;box-shadow:0 20px 60px #000}#esFoto p{color:#fff;font-size:14px;text-align:center;margin:0}
body.presentando header,body.presentando #panel,body.presentando #layers,body.presentando #sexbar,body.presentando #agebox,body.presentando #hint,body.presentando #luz,body.presentando #nombres{display:none!important}
body.presentando main{position:fixed!important;inset:0!important;z-index:40;height:100vh!important;height:100dvh!important;grid-template-columns:1fr!important;grid-template-rows:1fr!important;margin:0!important}
#esPres{position:absolute;inset:0;z-index:30;pointer-events:none}
#esPres .card{position:absolute;left:18px;bottom:84px;width:min(440px,calc(100% - 36px));max-height:52%;overflow:auto;pointer-events:auto;border-radius:20px;padding:16px 18px;background:color-mix(in srgb,var(--panel) 84%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px var(--line),0 20px 50px #0008;animation:esEntra .4s backwards}
#esPres .card small{color:var(--acc);font-weight:700;font-size:12px;letter-spacing:.04em;text-transform:uppercase}
#esPres .card h3{font-size:22px;margin:4px 0 8px}#esPres .card ul{margin:0;padding-left:18px;font-size:14.5px;line-height:1.5}#esPres .card li.ya{color:var(--ink)}#esPres .card li{color:var(--muted);transition:color .3s}
#esPres .card .nota{margin-top:10px;font-size:13px;color:var(--muted);border-left:3px solid var(--acc);padding-left:10px}
#esPres .ctl{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);display:flex;gap:8px;align-items:center;pointer-events:auto;padding:6px;border-radius:22px;background:color-mix(in srgb,var(--panel) 86%,transparent);backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px var(--line),0 10px 30px #0007}
#esPres .ctl button{height:40px;min-width:40px;border:0;border-radius:14px;background:var(--chip);color:var(--ink);font-weight:700;padding:0 12px;cursor:pointer}
#esPres .ctl button.on{background:var(--acc);color:#fff}#esPres .ctl span{font-size:13px;color:var(--muted);min-width:46px;text-align:center;font-variant-numeric:tabular-nums}
#esPres .top{position:absolute;top:14px;left:18px;right:18px;display:flex;justify-content:space-between;align-items:center;pointer-events:none}
#esPres .top b{font-size:13px;color:var(--muted);background:color-mix(in srgb,var(--panel) 80%,transparent);padding:6px 10px;border-radius:10px}
#esPres .top button{pointer-events:auto;height:38px;border:0;border-radius:12px;padding:0 14px;font-weight:700;background:var(--chip);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);cursor:pointer}
@media (max-width:860px){#esPres .card{left:10px;right:10px;width:auto;bottom:74px;max-height:42%;padding:12px 14px}#esPres .card h3{font-size:18px}#esPres .card ul{font-size:13.5px}}
`;
document.head.appendChild(Object.assign(document.createElement('style'), { textContent: CSS }));
const ICO = {
  plan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 9.5h17M8 3v4M16 3v4M8 13.5h3M8 17h6"/></svg>',
  exa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6l1 2h2.5A1.5 1.5 0 0 1 20 7.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5v-12A1.5 1.5 0 0 1 5.5 6H8z"/><path d="m8.5 13.5 2.2 2.2 4.8-4.8"/></svg>',
  dia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12.5" rx="2"/><path d="M12 16.5V20M8.5 20h7M7 12l3-3 2.5 2.5L16 8"/></svg>',
  toca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.5a6 6 0 0 1-5-2.7L4.3 15a1.6 1.6 0 0 1 2.6-1.9L9 15"/></svg>',
};
function vista(html) { const h = host(); if (!h) return null; h.innerHTML = html; h.scrollTop = 0; const p = h.closest('#panel'); if (p) p.scrollTop = 0; return h; }
function barra(titulo, atras = 'hub') { return `<div class="esBar"><button class="esBack" data-atras="${atras}">‹ Atrás</button><h2>${esc(titulo)}</h2></div>`; }
function atras(h) { $$('[data-atras]', h).forEach((b) => (b.onclick = () => { vibra(); limpiaExamen(); const a = b.dataset.atras; a === 'plan' ? verPlan() : a === 'examenes' ? examenes() : a === 'diapos' ? diapos() : hub(); })); }
// ------------------------------------------------------------------ estadísticas
function stats() {
  const plan = LS.get('plan', null), int = LS.get('intentos', []);
  const vistos = new Set(); if (plan) for (const it of plan.items) if (it.hecho && it.id && it.tipo === 'clase') vistos.add(it.id);
  for (const x of int) for (const id of x.temas || []) vistos.add(id);
  const d = new Set(LS.get('dias', [])); let racha = 0, c = hoy(); if (!d.has(c)) c = masDias(c, -1); while (d.has(c)) { racha++; c = masDias(c, -1); }
  const ult = int.slice(-12); const prom = ult.length ? Math.round(ult.reduce((s, x) => s + x.ok / Math.max(1, x.n), 0) / ult.length * 100) : null;
  return { vistos: vistos.size, racha, prom };
}
// ------------------------------------------------------------------ portada de Estudiar
function hub() {
  if (!temas().length) { vista(`<div class="es"><div class="esCarga"><div class="esSpin"></div>Cargando los temas…</div></div>`); setTimeout(() => { if (!host().hidden) hub(); }, 600); return; }
  const st = stats(), plan = LS.get('plan', null);
  const h = vista(`<div class="es">
    <div class="esHero"><h2>Estudiar</h2><p>Arma tu plan, hazte exámenes y prepara tus diapositivas con el cuerpo en 3D.</p>
      <div class="esStats"><div><b>${st.vistos}</b><small>temas estudiados</small></div><div><b>${st.racha}</b><small>${st.racha === 1 ? 'día seguido' : 'días seguidos'}</small></div><div><b>${st.prom == null ? '—' : st.prom + '%'}</b><small>promedio</small></div></div></div>
    ${plan ? hoyHTML(plan) : ''}
    <button class="esCard" data-ir="plan"><span class="esIco plan">${ICO.plan}</span><span><b>Plan de estudio</b><small>${plan ? `Examen el ${bonita(plan.examen)} · ${Math.round(plan.items.filter((i) => i.hecho).length / Math.max(1, plan.items.length) * 100)} % hecho` : 'Escoge tus temas y la fecha de tu examen: te armo el plan día por día, con repasos.'}</small></span><i>›</i></button>
    <button class="esCard" data-ir="examen"><span class="esIco exa">${ICO.exa}</span><span><b>Exámenes</b><small>Tipo parcial, práctico en 3D (como con alfileres) o tipo ENARM con casos clínicos. Tú escoges el tema.</small></span><i>›</i></button>
    <button class="esCard" data-ir="diapos"><span class="esIco dia">${ICO.dia}</span><span><b>Diapositivas</b><small>Arma diapositivas con el 3D y sus nombres, preséntalas con la voz o bájalas a PowerPoint.</small></span><i>›</i></button>
  </div>`);
  $$('[data-ir]', h).forEach((b) => (b.onclick = () => { vibra(); const k = b.dataset.ir; k === 'plan' ? (LS.get('plan', null) ? verPlan() : planNuevo()) : k === 'examen' ? examenes() : diapos(); }));
  enlazaHoy(h);
}
window.renderEstudiar = hub;
// ------------------------------------------------------------------ selector de temas (semestre -> materia -> temas)
function selector(cont, o = {}) {
  const T = C().temas; let sem = o.sem || LS.get('sem', 1); const elegidos = new Set(o.elegidos || []); const uno = !!o.uno;
  const pinta = () => {
    const S = T.semestres.find((s) => s.n === sem) || T.semestres[0];
    cont.innerHTML = `<div class="esChips">${T.semestres.map((s) => `<button class="esChip ${s.n === sem ? 'on' : ''}" data-s="${s.n}">${s.n <= 10 ? s.n + '.º' : '11-12'}</button>`).join('')}</div>
      ${uno ? '' : `<div class="esRow"><button class="esBtn" data-todo>Todo el semestre</button><button class="esBtn" data-nada>Quitar todo</button><small style="color:var(--muted)" data-cuenta></small></div>`}
      ${S.materias.map((m, j) => `<div class="esMat"><button data-m="${j}"><span>${esc(m.nombre)}</span><small>${m.temas.length} ${m.temas.length === 1 ? 'tema' : 'temas'}</small></button>
        ${m.temas.map((t) => `<label class="esTem"><input type="${uno ? 'radio' : 'checkbox'}" name="esT" value="${t.id}" ${elegidos.has(t.id) ? 'checked' : ''}><span>${esc(t.titulo)}${leccion(t.id) ? '' : ' <small>(sin clase)</small>'}</span></label>`).join('')}</div>`).join('')}`;
    $$('[data-s]', cont).forEach((b) => (b.onclick = () => { sem = +b.dataset.s; LS.set('sem', sem); pinta(); }));
    $$('input[name=esT]', cont).forEach((i) => (i.onchange = () => { if (uno) { elegidos.clear(); } i.checked ? elegidos.add(i.value) : elegidos.delete(i.value); cuenta(); o.cambio && o.cambio(); }));
    $$('[data-m]', cont).forEach((b) => (b.onclick = () => { if (uno) return; const m = S.materias[+b.dataset.m]; const todos = m.temas.every((t) => elegidos.has(t.id)); m.temas.forEach((t) => (todos ? elegidos.delete(t.id) : elegidos.add(t.id))); pinta(); o.cambio && o.cambio(); }));
    const td = $('[data-todo]', cont); if (td) td.onclick = () => { S.materias.forEach((m) => m.temas.forEach((t) => elegidos.add(t.id))); pinta(); o.cambio && o.cambio(); };
    const nd = $('[data-nada]', cont); if (nd) nd.onclick = () => { elegidos.clear(); pinta(); o.cambio && o.cambio(); };
    cuenta();
  };
  const cuenta = () => { const c = $('[data-cuenta]', cont); if (c) c.textContent = elegidos.size ? `${elegidos.size} ${elegidos.size === 1 ? 'tema' : 'temas'}` : ''; };
  pinta();
  return { elegidos: () => temas().filter((t) => elegidos.has(t.id)).map((t) => t.id) };
}
// ------------------------------------------------------------------ PLAN DE ESTUDIO
function planNuevo() {
  const viejo = LS.get('plan', null);
  const h = vista(`<div class="es">${barra('Plan de estudio', viejo ? 'plan' : 'hub')}
    <p>Escoge qué vas a estudiar, cuándo es tu examen y cuánto tiempo tienes al día. Te reparto los temas, te pongo repasos (a los 1, 3 y 7 días, para que no se te olvide) y un simulacro antes del examen.</p>
    <div class="esSec"><b>1 · ¿Qué vas a estudiar?</b><div data-sel></div></div>
    <div class="esSec"><b>2 · ¿Cuándo es tu examen?</b><div class="esRow"><input class="esIn" type="date" data-fecha min="${masDias(hoy(), 2)}" value="${viejo ? viejo.examen : masDias(hoy(), 14)}"></div></div>
    <div class="esSec"><b>3 · ¿Cuánto tiempo al día?</b><div class="esChips" data-min>${[30, 45, 60, 90, 120].map((m) => `<button class="esChip ${(viejo ? viejo.min : 60) === m ? 'on' : ''}" data-v="${m}">${m < 60 ? m + ' min' : m / 60 + (m === 60 ? ' hora' : ' horas')}</button>`).join('')}</div>
      <b style="margin-top:4px">Días que puedes estudiar</b><div class="esChips" data-dias>${[1, 2, 3, 4, 5, 6, 0].map((d) => `<button class="esChip ${(viejo ? viejo.dias : [1, 2, 3, 4, 5, 6]).includes(d) ? 'on' : ''}" data-v="${d}">${DIAS[d].slice(0, 3)}</button>`).join('')}</div></div>
    <button class="esGo" data-arma>Armar mi plan</button><p data-msg></p></div>`);
  atras(h);
  const sel = selector($('[data-sel]', h), { elegidos: viejo ? viejo.temas : [] });
  $$('[data-min] .esChip', h).forEach((b) => (b.onclick = () => { $$('[data-min] .esChip', h).forEach((x) => x.classList.toggle('on', x === b)); }));
  $$('[data-dias] .esChip', h).forEach((b) => (b.onclick = () => b.classList.toggle('on')));
  $('[data-arma]', h).onclick = () => {
    const ids = sel.elegidos(), fecha = $('[data-fecha]', h).value, min = +($('[data-min] .esChip.on', h) || {}).dataset?.v || 60, dias = $$('[data-dias] .esChip.on', h).map((b) => +b.dataset.v);
    const msg = $('[data-msg]', h);
    if (!ids.length) { msg.textContent = 'Escoge al menos un tema.'; return; }
    if (!fecha || diasEntre(hoy(), fecha) < 2) { msg.textContent = 'Pon una fecha de examen de pasado mañana en adelante.'; return; }
    if (!dias.length) { msg.textContent = 'Escoge al menos un día para estudiar.'; return; }
    const plan = armaPlan(ids, fecha, min, dias); LS.set('plan', plan); vibra(); verPlan(true);
  };
}
function armaPlan(ids, examen, min, dias) {
  // días con estudio entre hoy y la víspera del examen
  const libres = []; for (let d = hoy(); d < examen; d = masDias(d, 1)) if (dias.includes(deIso(d).getDay())) libres.push(d);
  if (!libres.length) libres.push(hoy());
  const ultimo = libres.length > 2 ? libres.pop() : null;            // el último día libre: simulacro y repaso de lo que fallaste
  const carga = new Map(libres.map((d) => [d, 0])), items = [], pend = ids.slice(); let k = 0;
  for (const id of ids) {
    const m = minutos(id);
    while (k < libres.length - 1 && carga.get(libres[k]) > 0 && carga.get(libres[k]) + m > min * 1.1) k++;
    const d = libres[k]; carga.set(d, carga.get(d) + m); items.push({ d, tipo: 'clase', id, min: m, hecho: false }); pend.shift();
    for (const sp of [1, 3, 7]) { const j = libres.findIndex((x) => x >= masDias(d, sp)); if (j >= 0) { const dr = libres[j]; carga.set(dr, carga.get(dr) + 6); items.push({ d: dr, tipo: 'repaso', id, min: 6, hecho: false }); } }
  }
  if (ultimo) items.push({ d: ultimo, tipo: 'simulacro', min: Math.min(90, 20 + ids.length * 4), hecho: false });
  items.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : (a.tipo === 'clase' ? 0 : a.tipo === 'repaso' ? 1 : 2) - (b.tipo === 'clase' ? 0 : b.tipo === 'repaso' ? 1 : 2)));
  const max = Math.max(...carga.values());
  const total = items.reduce((t, x) => t + x.min, 0), nd = libres.length + (ultimo ? 1 : 0);
  return { creado: hoy(), examen, min, dias, temas: ids, items, exceso: max > min * 1.15 ? max : 0, necesita: Math.ceil(total / Math.max(1, nd) / 15) * 15 };
}
function tareaHTML(it, j) {
  const t = it.id ? tema(it.id) : null; const nombre = it.tipo === 'simulacro' ? 'Simulacro de examen y repaso de lo que fallaste' : t ? t.titulo : it.id;
  const acc = it.tipo === 'clase' ? `<button class="esBtn pri" data-clase="${it.id}">Clase 3D</button><button class="esBtn" data-exa="${it.id}">Examen</button>` : it.tipo === 'repaso' ? `<button class="esBtn" data-exa="${it.id}" data-rap="1">Repaso rápido</button>` : `<button class="esBtn pri" data-sim="1">Empezar</button>`;
  return `<div class="esIt ${it.hecho ? 'hecho' : ''}"><input type="checkbox" data-hecho="${j}" ${it.hecho ? 'checked' : ''} aria-label="Hecho"><span class="t">${esc(nombre)}<small><span class="esTag ${it.tipo}">${it.tipo === 'clase' ? 'Clase' : it.tipo === 'repaso' ? 'Repaso' : 'Simulacro'}</span> · ${it.min} min${t ? ' · ' + esc(t.materia) : ''}</small></span><span style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${acc}</span></div>`;
}
function hoyHTML(plan) {
  const h = hoy(); const its = plan.items.map((it, j) => [it, j]).filter(([it]) => it.d <= h && !it.hecho).slice(0, 4);
  const faltan = diasEntre(h, plan.examen);
  return `<div class="esSec"><b>${faltan > 0 ? `Hoy te toca · faltan ${faltan} ${faltan === 1 ? 'día' : 'días'} para tu examen` : faltan === 0 ? 'Hoy es tu examen. ¡Mucho éxito!' : 'Tu examen ya pasó'}</b>
    ${its.length ? its.map(([it, j]) => tareaHTML(it, j)).join('') : `<p>${faltan >= 0 ? 'Ya terminaste lo de hoy. ¡Muy bien!' : 'Arma un plan nuevo para tu siguiente examen.'}</p>`}</div>`;
}
function enlazaHoy(h) {
  const plan = LS.get('plan', null); if (!plan) return;
  $$('[data-hecho]', h).forEach((c) => (c.onchange = () => { const p = LS.get('plan', null); p.items[+c.dataset.hecho].hecho = c.checked; LS.set('plan', p); if (c.checked) { marcaDia(); vibra(); } const it = c.closest('.esIt'); if (it) it.classList.toggle('hecho', c.checked); }));
  $$('[data-clase]', h).forEach((b) => (b.onclick = () => { marcaDia(); const id = b.dataset.clase; if (leccion(id)) A().startLesson(id); else aviso('Ese tema todavía no tiene clase 3D.'); }));
  $$('[data-exa]', h).forEach((b) => (b.onclick = () => examenEmpieza({ ids: [b.dataset.exa], modo: 'mixto', n: b.dataset.rap ? 5 : 10, tiempo: false, volver: 'plan' })));
  $$('[data-sim]', h).forEach((b) => (b.onclick = () => examenEmpieza({ ids: plan.temas, modo: 'mixto', n: Math.min(30, Math.max(10, plan.temas.length * 3)), tiempo: true, volver: 'plan', fallas: true })));
}
function verPlan(nuevo) {
  const plan = LS.get('plan', null); if (!plan) { planNuevo(); return; }
  const hechos = plan.items.filter((i) => i.hecho).length, pct = Math.round(hechos / Math.max(1, plan.items.length) * 100);
  const porDia = new Map(); plan.items.forEach((it, j) => { if (!porDia.has(it.d)) porDia.set(it.d, []); porDia.get(it.d).push([it, j]); });
  const h = vista(`<div class="es">${barra('Plan de estudio')}
    <div class="esHero"><h3>Examen: ${esc(bonita(plan.examen))}</h3><p>${plan.temas.length} ${plan.temas.length === 1 ? 'tema' : 'temas'} · ${plan.min} min al día · ${hechos} de ${plan.items.length} tareas hechas</p>
      <div class="esProg" style="margin-top:10px"><i style="width:${pct}%"></i></div>
      ${plan.exceso ? `<p style="margin-top:8px;color:#f5b14c">No alcanza con ${plan.min} min al día: algunos días se pasan (hasta ${Math.round(plan.exceso)} min). Para ir tranquila necesitas unos ${plan.necesita} min al día, o mueve la fecha.</p>` : ''}
      <div class="esRow" style="margin-top:10px"><button class="esBtn" data-cambia>Cambiar plan</button><button class="esBtn" data-borra>Borrar plan</button></div></div>
    ${[...porDia.entries()].map(([d, its]) => `<div class="esDia ${d === hoy() ? 'hoy' : ''}"><h4>${esc(bonita(d))}${d < hoy() ? ' · pasado' : ''}</h4>${its.map(([it, j]) => tareaHTML(it, j)).join('')}</div>`).join('')}
    <div class="esDia"><h4>${esc(bonita(plan.examen))} · tu examen</h4><div class="esIt"><span class="t">¡Mucho éxito! Duerme bien la noche anterior: el sueño fija lo que estudiaste.</span></div></div></div>`);
  atras(h); enlazaHoy(h);
  $('[data-cambia]', h).onclick = () => planNuevo();
  $('[data-borra]', h).onclick = () => { if (confirm('¿Borrar tu plan de estudio?')) { LS.set('plan', null); hub(); } };
  if (nuevo) aviso('¡Listo! Tu plan está armado: empieza por lo de hoy.', 4200);
}
// ------------------------------------------------------------------ EXÁMENES
let BANCO = null;
async function banco() { if (!BANCO) { try { BANCO = (await (await fetch('content/examenes.json')).json()).temas || {}; } catch { BANCO = {}; } } return BANCO; }
const MODOS = { parcial: ['Parcial', 'Teoría del tema, como en los parciales'], practico: ['Práctico 3D', 'Te señalo una parte y dices cuál es, o la tocas tú (como con alfileres)'], enarm: ['Tipo ENARM', 'Casos clínicos para pensar como médico'], mixto: ['Mixto', 'De todo un poco'] };
function examenes() {
  const ints = LS.get('intentos', []).slice(-5).reverse();
  const h = vista(`<div class="es">${barra('Exámenes')}
    <div class="esSec"><b>1 · ¿De qué?</b><div data-sel></div></div>
    <div class="esSec"><b>2 · ¿Qué tipo de examen?</b><div class="esChips" data-modo>${Object.entries(MODOS).map(([k, [t]], j) => `<button class="esChip ${j === 3 ? 'on' : ''}" data-v="${k}">${t}</button>`).join('')}</div><p data-mdesc>${MODOS.mixto[1]}</p></div>
    <div class="esSec"><b>3 · ¿Cuántas preguntas?</b><div class="esChips" data-n>${[5, 10, 20, 30].map((n) => `<button class="esChip ${n === 10 ? 'on' : ''}" data-v="${n}">${n}</button>`).join('')}</div>
      <label class="esTem" style="border:0;padding:4px 0"><input type="checkbox" data-tiempo><span>Con tiempo: 1 minuto por pregunta, como en el examen de verdad</span></label></div>
    <button class="esGo" data-va disabled>Escoge un tema</button>
    ${ints.length ? `<div class="esSec"><b>Tus últimos exámenes</b>${ints.map((x) => `<div class="esIt"><span class="t">${esc((x.temas || []).map((i) => (tema(i) || {}).titulo || i).slice(0, 2).join(', '))}${(x.temas || []).length > 2 ? ' y más' : ''}<small>${esc(MODOS[x.modo] ? MODOS[x.modo][0] : x.modo)} · ${esc(bonita(x.f))}</small></span><span class="esTag" style="color:${x.ok / x.n >= 0.8 ? '#4cc38a' : x.ok / x.n >= 0.6 ? '#f5b14c' : '#ff7a6b'}">${Math.round(x.ok / x.n * 100)} %</span></div>`).join('')}</div>` : ''}
  </div>`);
  atras(h);
  const go = $('[data-va]', h);
  const sel = selector($('[data-sel]', h), { cambio: () => { const n = sel.elegidos().length; go.disabled = !n; go.textContent = n ? `Empezar examen (${n} ${n === 1 ? 'tema' : 'temas'})` : 'Escoge un tema'; } });
  $$('[data-modo] .esChip', h).forEach((b) => (b.onclick = () => { $$('[data-modo] .esChip', h).forEach((x) => x.classList.toggle('on', x === b)); $('[data-mdesc]', h).textContent = MODOS[b.dataset.v][1]; }));
  $$('[data-n] .esChip', h).forEach((b) => (b.onclick = () => $$('[data-n] .esChip', h).forEach((x) => x.classList.toggle('on', x === b))));
  go.onclick = () => examenEmpieza({ ids: sel.elegidos(), modo: $('[data-modo] .esChip.on', h).dataset.v, n: +$('[data-n] .esChip.on', h).dataset.v, tiempo: $('[data-tiempo]', h).checked, volver: 'examenes' });
}
// partes del 3D de un tema (las que nombra su clase)
function partesDe(id) {
  const L = leccion(id); if (!L) return [];
  const out = [], vistos = new Set();
  for (const S of L.pasos) {
    const bs = [].concat(S.enfoque ? [S.enfoque] : [], S.solo || [], S.resaltar || []);
    const sx = S.sexo || 'm'; const b = A().bodies[sx] || A().bodies.m || A().bodies.f; if (!b) continue;
    for (const base of bs) { const ids = b.byBase[base]; if (!ids || !ids.length) continue; const p = b.parts[ids[0]]; if (!p || !p.es || p.layer === 'skin') continue; const n = sinLado(p.es).toLowerCase(); if (vistos.has(n)) continue; vistos.add(n); out.push({ b, i: ids[0], p, paso: S, nombre: sinLado(p.es) }); }
  }
  return out;
}
function distractores(b, p, nombre, pool, n = 3) {
  // las más parecidas: primero las del mismo tema y luego las que están cerca en el cuerpo (como en un práctico de verdad)
  const fuera = new Set([nombre.toLowerCase()]), out = [], c = p.c || [0, 0, 0];
  const dist = (q) => Math.hypot((q.c || c)[0] - c[0], (q.c || c)[1] - c[1], (q.c || c)[2] - c[2]);
  const toma = (lista) => { for (const t of lista) { const k = t.toLowerCase(); if (fuera.has(k) || t.length > 64) continue; fuera.add(k); out.push(t); if (out.length >= n) return true; } return false; };
  const delTema = pool.filter((x) => x.p !== p).sort((x, y) => (x.p.layer === p.layer ? 0 : 1) - (y.p.layer === p.layer ? 0 : 1) || dist(x.p) - dist(y.p)).map((x) => x.nombre);
  if (toma(delTema.slice(0, 6).sort(() => Math.random() - 0.5))) return out;
  const cerca = b.parts.filter((q) => q.es && !q.dup && q.layer === p.layer && q.layer !== 'skin' && q !== p && dist(q) < 0.15).sort((x, y) => dist(x) - dist(y)).map((q) => sinLado(q.es));
  if (toma(cerca.slice(0, 10).sort(() => Math.random() - 0.5))) return out;
  toma(delTema); if (out.length < n) toma(cerca);
  return out;
}
const CAMPOS = [['inerv', (n) => `${n}: ¿qué nervio lo inerva?`], ['accion', (n) => `${n}: ¿cuál es su acción?`], ['irrig', (n) => `${n}: ¿qué vasos lo irrigan?`], ['articula', (n) => `${n}: ¿con qué se articula?`], ['funcion', (n) => `${n}: ¿cuál es su función?`], ['origen', (n) => `${n}: ¿dónde se origina?`], ['insercion', (n) => `${n}: ¿dónde se inserta?`]];
const art = (n) => (/^(músculo|hueso|nervio|cartílago|ligamento|tendón|conducto|ventrículo|seno|lóbulo|bronquio|riñón|hígado|bazo|páncreas|corazón|estómago|esófago|útero|ovario|testículo|ojo|oído|cerebro|cerebelo|pulmón|intestino|colon|recto|ciego|apéndice|duodeno|íleon|yeyuno|esternón|fémur|húmero|radio|cúbito|cráneo|axis|atlas|sacro|cóccix|omóplato|maxilar|frontal|occipital|temporal|parietal|etmoides|esfenoides|vómer|hioides)/i.test(n) ? 'el ' : /^(arteria|vena|glándula|tibia|clavícula|escápula|rótula|vértebra|costilla|mandíbula|tráquea|laringe|faringe|vejiga|vesícula|uretra|próstata|aorta|médula|lengua|retina|córnea|pelvis|cadera|mano|rodilla)/i.test(n) ? 'la ' : '') + n;
const corta = (t, n = 130) => { t = String(t || '').replace(/\s+/g, ' ').trim(); if (t.length <= n) return t; const c = t.slice(0, n); const k = Math.max(c.lastIndexOf('; '), c.lastIndexOf(', '), c.lastIndexOf('. ')); return (k > 50 ? c.slice(0, k) : c) + '…'; };
function preguntasDatos(id, partes) {
  const out = [];
  for (const x of partes) {
    const inf = A().infoFor(x.p); if (!inf) continue;
    for (const [k, fq] of CAMPOS) {
      const v = inf[k]; if (!v) continue; const val = corta(Array.isArray(v) ? v.join('; ') : v); if (val.length < 6) continue;
      const otros = []; const fuera = new Set([val.toLowerCase()]);
      for (const q of mezcla(x.b.parts.filter((q) => q.layer === x.p.layer && q.key === x.p.key && !q.dup)).slice(0, 220)) { const i2 = A().infoFor(q); const w = i2 && i2[k] ? corta(Array.isArray(i2[k]) ? i2[k].join('; ') : i2[k]) : null; if (!w || fuera.has(w.toLowerCase())) continue; fuera.add(w.toLowerCase()); otros.push(w); if (otros.length >= 3) break; }
      if (otros.length < 3) continue;
      const ops = mezcla([val, ...otros]);
      out.push({ t: 'teoria', q: fq(x.nombre), o: ops, c: ops.indexOf(val), e: `${x.nombre}: ${val}`, tema: id, parte: x });
    }
  }
  return out;
}
function preguntas3D(id, partes) {
  const out = [];
  for (const x of partes) {
    const d = distractores(x.b, x.p, x.nombre, partes); if (d.length < 3) continue;
    const ops = mezcla([x.nombre, ...d]);
    out.push({ t: '3d', q: '¿Qué estructura está resaltada en el 3D?', o: ops, c: ops.indexOf(x.nombre), e: null, tema: id, parte: x });
    out.push({ t: 'toca', q: `Toca en el 3D: ${x.nombre}`, tema: id, parte: x });
  }
  return out;
}
let EX = null;
async function examenEmpieza(cfg) {
  marcaDia(); const B = await banco(); let qs = [];
  for (const id of cfg.ids) {
    const bank = (B[id] || []).map((q) => { const k = mezcla([0, 1, 2, 3]); return { ...q, o: k.map((i) => q.o[i]), c: k.indexOf(q.c), tema: id }; }); const partes = partesDe(id);
    const p3 = preguntas3D(id, partes), pd = preguntasDatos(id, partes);
    if (cfg.modo === 'parcial') qs.push(...bank.filter((q) => q.t !== 'caso'), ...pd);
    else if (cfg.modo === 'practico') qs.push(...p3);
    else if (cfg.modo === 'enarm') { const ca = bank.filter((q) => q.t === 'caso'); qs.push(...ca, ...(ca.length < 2 ? bank.filter((q) => q.t !== 'caso') : [])); }
    else qs.push(...bank, ...p3.filter((q, j) => j % 2 === 0 || Math.random() < 0.35), ...pd.filter(() => Math.random() < 0.5));
  }
  if (cfg.fallas) { const F = LS.get('fallas', {}); const ks = new Set(Object.keys(F)); qs.sort((a, b) => (ks.has(clave(b)) ? 1 : 0) - (ks.has(clave(a)) ? 1 : 0)); }
  // reparte entre los temas para que no salgan todas del mismo
  const porTema = new Map(); for (const q of mezcla(qs)) { if (!porTema.has(q.tema)) porTema.set(q.tema, []); porTema.get(q.tema).push(q); }
  const lista = []; const colas = [...porTema.values()]; while (lista.length < cfg.n && colas.some((c) => c.length)) for (const c of colas) { if (c.length && lista.length < cfg.n) lista.push(c.shift()); }
  if (!lista.length) { aviso(cfg.modo === 'practico' ? 'Este tema no tiene partes en 3D para el práctico: prueba Parcial o Mixto.' : cfg.modo === 'enarm' ? 'Este tema todavía no tiene casos clínicos: prueba Parcial o Mixto.' : 'Todavía no hay preguntas de este tema.', 4200); return; }
  EX = { cfg, qs: lista, i: 0, ok: 0, t0: Date.now(), resp: [], antes: guardaVista() };
  A().nombresPausa(true);
  pregunta();
}
const clave = (q) => (q.tema || '') + '|' + (q.q || '') + '|' + (q.parte ? q.parte.nombre : '');
function guardaVista() { return { mode: A().mode }; }
function limpiaExamen() { window.__toque = null; clearInterval(EX && EX.reloj); if (EX) { try { A().nombresPausa(false); A().clearSel(); A().clearFocus(); } catch {} } EX = null; }
function muestra3D(x, resalta) {
  const S = x.paso || {}; const b = x.b;
  if (A().mode !== b.sex) A().setMode(b.sex);
  const keys = (S.mostrar && S.mostrar.length ? S.mostrar : [x.p.key]).slice(); if (x.p.key2 && !keys.includes(x.p.key2)) keys.push(x.p.key2); if (!keys.includes(x.p.key)) keys.push(x.p.key);
  A().showKeys(keys, { ghost: true }); A().clearSel();
  if (resalta) { b.setFlag(x.i, 1, 0); if (b.alpha[x.i] < 0.5) b.setAlpha(x.i, 1); b.commit(); }
  const c = A().worldOf(b, x.i); const propio = S.enfoque && (b.byBase[S.enfoque] || []).includes(x.i);
  A().flyTo(c, propio && S.dist ? Math.max(S.dist, 0.28) : Math.min(1.6, Math.max(0.32, x.p.r * 4.2)), propio && S.giro != null ? S.giro : undefined);
}
function pregunta() {
  if (!EX) return; const q = EX.qs[EX.i]; window.__toque = null; clearInterval(EX.reloj);
  const t = tema(q.tema); const N = EX.qs.length;
  const h = vista(`<div class="es">${barra('Examen', EX.cfg.volver)}
    <div class="esProg"><i style="width:${EX.i / N * 100}%"></i></div>
    <div class="esQ"><div class="meta"><span>Pregunta ${EX.i + 1} de ${N}${t ? ' · ' + esc(t.titulo) : ''}</span><span data-reloj></span></div>
      ${q.t === 'caso' ? '<span class="esTag simulacro" style="align-self:flex-start">Caso clínico</span>' : q.t === '3d' ? '<span class="esTag clase" style="align-self:flex-start">Práctico 3D</span>' : ''}
      ${q.t === 'toca' ? `<div class="esToca">${ICO.toca}<span>Toca en el cuerpo 3D:<br><b style="font-size:17px">${esc(q.parte.nombre)}</b></span></div><p>Gíralo y acércalo si lo necesitas. Si no lo encuentras, toca «No sé».</p><div class="esRow"><button class="esBtn" data-nose>No sé</button></div>`
        : `<div class="txt">${esc(q.q)}</div><div style="display:flex;flex-direction:column;gap:8px">${q.o.map((o, j) => `<button class="esOp" data-j="${j}"><b>${'ABCD'[j]}</b><span>${esc(o)}</span></button>`).join('')}</div>`}
      <div data-fb></div></div></div>`);
  atras(h);
  if (q.parte) muestra3D(q.parte, q.t === '3d');
  if (EX.cfg.tiempo) { const fin = Date.now() + 60000; const r = $('[data-reloj]', h); const tic = () => { const s = Math.max(0, Math.ceil((fin - Date.now()) / 1000)); if (r) r.textContent = `⏱ ${s} s`; if (s <= 0) { clearInterval(EX.reloj); responde(-1); } }; tic(); EX.reloj = setInterval(tic, 500); }
  if (q.t === 'toca') {
    window.__toque = (hit) => {
      if (!hit) return; const p = hit.b.parts[hit.i]; const nom = p && p.es ? sinLado(p.es) : '';
      responde(nom.toLowerCase() === q.parte.nombre.toLowerCase() ? 1 : 0, nom);
    };
    $('[data-nose]', h).onclick = () => responde(0, null);
  } else { $$('.esOp', h).forEach((b) => (b.onclick = () => responde(+b.dataset.j))); window.__toque = () => aviso('Contesta con las opciones de abajo.', 2000); }
}
function responde(j, tocado) {
  if (!EX) return; const q = EX.qs[EX.i]; clearInterval(EX.reloj); window.__toque = null;
  const bien = q.t === 'toca' ? j === 1 : j === q.c; if (bien) EX.ok++; EX.resp.push({ q, j, bien, tocado }); vibra();
  const F = LS.get('fallas', {}); const k = clave(q); if (bien) delete F[k]; else F[k] = (F[k] || 0) + 1; LS.set('fallas', F);
  const h = host();
  if (q.t !== 'toca') $$('.esOp', h).forEach((b) => { b.disabled = true; const jj = +b.dataset.j; if (jj === q.c) b.classList.add('bien'); else if (jj === j) b.classList.add('mal'); });
  else { const n = $('[data-nose]', h); if (n) n.disabled = true; }
  if (q.parte) { const x = q.parte; try { A().select(x.b, x.i); A().openView('estudiar'); } catch {} }
  let exp = q.e || ''; if (!exp && q.parte) { const inf = A().infoFor(q.parte.p); exp = inf ? corta(inf.desc || inf.tipo || inf.funcion || '', 220) : ''; }
  const titulo = bien ? '¡Correcto!' : j === -1 ? 'Se acabó el tiempo' : q.t === 'toca' ? (tocado ? `Tocaste: ${tocado}` : 'Aquí está') : 'No es esa';
  $('[data-fb]', h).innerHTML = `<div class="esExp" style="box-shadow:inset 0 0 0 1.5px ${bien ? '#4cc38a' : '#ff7a6b'}"><b style="color:${bien ? '#4cc38a' : '#ff7a6b'}">${esc(titulo)}</b>${q.t === 'toca' || q.t === '3d' ? `<div>Es: <b style="display:inline">${esc(q.parte.nombre)}</b> (resaltado en el 3D).</div>` : ''}${exp ? `<div style="margin-top:4px">${esc(exp)}</div>` : ''}</div>
    <button class="esGo" style="width:100%;margin-top:10px" data-sig>${EX.i + 1 < EX.qs.length ? 'Siguiente' : 'Ver mi calificación'}</button>`;
  $('[data-sig]', h).onclick = () => { if (!EX) return; EX.i++; if (EX.i < EX.qs.length) pregunta(); else resultado(); };
  $('[data-sig]', h).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function resultado() {
  const X = EX; const N = X.qs.length, pct = Math.round(X.ok / N * 100), seg = Math.round((Date.now() - X.t0) / 1000);
  const int = LS.get('intentos', []); int.push({ f: hoy(), temas: X.cfg.ids, modo: X.cfg.modo, n: N, ok: X.ok, seg }); LS.set('intentos', int.slice(-200)); marcaDia();
  limpiaExamen(); const mal = X.resp.filter((r) => !r.bien);
  const col = pct >= 80 ? '#4cc38a' : pct >= 60 ? '#f5b14c' : '#ff7a6b', R = 54, L = 2 * Math.PI * R;
  const h = vista(`<div class="es">${barra('Tu calificación', X.cfg.volver)}
    <div class="esRes"><div class="esAnillo"><svg viewBox="0 0 132 132"><circle cx="66" cy="66" r="${R}" fill="none" stroke="var(--line)" stroke-width="10"/><circle cx="66" cy="66" r="${R}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L}" style="transition:stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)" data-arco/></svg><b>${pct}</b></div>
      <h3>${pct >= 90 ? '¡Excelente, doctora!' : pct >= 80 ? '¡Muy bien!' : pct >= 60 ? 'Vas bien: repasa lo que fallaste' : 'Hay que repasar: tú puedes'}</h3>
      <p style="margin-top:4px">${X.ok} de ${N} bien · ${Math.floor(seg / 60)} min ${seg % 60} s</p></div>
    <div class="esRow"><button class="esGo" style="flex:1" data-otra>Otra vez</button>${mal.length ? `<button class="esGo" style="flex:1;background:var(--chip);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)" data-fallas>Solo las que fallé (${mal.length})</button>` : ''}</div>
    ${mal.length ? `<div class="esSec"><b>Para repasar</b>${mal.map((r) => `<div class="esExp"><b>${esc(r.q.t === 'toca' ? 'Encontrar: ' + r.q.parte.nombre : r.q.q)}</b>${r.q.o ? `Respuesta: ${esc(r.q.o[r.q.c])}` : ''}${r.q.e ? `<div style="margin-top:4px;color:var(--muted)">${esc(r.q.e)}</div>` : ''}</div>`).join('')}</div>` : ''}
  </div>`);
  atras(h); requestAnimationFrame(() => { const a = $('[data-arco]', h); if (a) a.style.strokeDashoffset = String(L * (1 - pct / 100)); });
  $('[data-otra]', h).onclick = () => examenEmpieza(X.cfg);
  const f = $('[data-fallas]', h); if (f) f.onclick = () => { EX = { cfg: X.cfg, qs: mezcla(mal.map((r) => r.q)), i: 0, ok: 0, t0: Date.now(), resp: [] }; A().nombresPausa(true); pregunta(); };
}
// ------------------------------------------------------------------ DIAPOSITIVAS
let DK = null;
function diapos() {
  const h = vista(`<div class="es">${barra('Diapositivas')}
    <p>Escoge un tema: armo una diapositiva por cada parte de su clase, con la foto del 3D y los nombres de lo que se ve. Luego la presentas con la voz o la bajas a PowerPoint. También puedes agregar la vista que tú acomodes.</p>
    <div class="esSec"><b>¿De qué tema?</b><div data-sel></div></div>
    <button class="esGo" data-arma disabled>Escoge un tema</button>
    ${DK ? `<button class="esBtn" data-ultimo>Ver las últimas diapositivas: ${esc(DK.titulo)}</button>` : ''}</div>`);
  atras(h);
  const go = $('[data-arma]', h);
  const sel = selector($('[data-sel]', h), { uno: true, cambio: () => { const id = sel.elegidos()[0]; go.disabled = !id || !leccion(id); go.textContent = !id ? 'Escoge un tema' : leccion(id) ? 'Armar diapositivas' : 'Ese tema aún no tiene clase 3D'; } });
  go.onclick = () => armaDeck(sel.elegidos()[0]);
  const u = $('[data-ultimo]', h); if (u) u.onclick = () => verDeck();
}
function viñetas(S) {
  const ss = (A().splitSentences ? A().splitSentences(S.texto || '') : String(S.texto || '').split(/(?<=[.!?])\s+/)).map((x) => x.trim()).filter((x) => x && !/bienvenid|^doctora[,.]|^veamos\b|^ahora veamos/i.test(x));
  return ss.slice(0, 4).map((x) => corta(x, 150));
}
async function armaDeck(id) {
  const L = leccion(id), t = tema(id); if (!L) return;
  const h = vista(`<div class="es">${barra('Diapositivas', 'diapos')}<div class="esCarga"><div class="esSpin"></div><span data-cuenta>Tomando las fotos del 3D…</span><small>No muevas el cuerpo mientras termino.</small></div></div>`); atras(h);
  A().nombresPausa(true); A().salaOff();
  DK = { id, titulo: L.titulo, materia: L.materia || (t ? t.materia : ''), sem: t ? t.semT : '', slides: [] };
  try {
    for (let k = 0; k < L.pasos.length; k++) {
      const S = L.pasos[k]; const c = $('[data-cuenta]', h); if (c) c.textContent = `Foto ${k + 1} de ${L.pasos.length}: ${S.subtitulo || ''}`;
      A().lesson = { id, L, step: k, playing: false }; A().runStep(true); try { A().closeMicro(); } catch {}
      await espera(S.edad != null ? 1400 : 350); A().camaraYa(); await cuadros(4); A().camaraYa(); await cuadros(2);
      const img = await A().capturaVista({ w: 1600, h: 900, nombres: true, maxN: 8 });
      DK.slides.push({ titulo: S.subtitulo || L.titulo, puntos: viñetas(S), nota: S.clinica ? 'En la clínica: ' + S.clinica : S.wow ? 'Dato: ' + S.wow : '', texto: S.texto || '', img, paso: k });
    }
  } catch (e) { console.warn('diapositivas', e); aviso('No pude tomar todas las fotos del 3D.'); }
  A().lesson = null; A().nombresPausa(false); marcaDia();
  verDeck();
}
function verDeck() {
  if (!DK) { diapos(); return; }
  const h = vista(`<div class="es">${barra(DK.titulo, 'diapos')}
    <p>${DK.slides.length} diapositivas · ${esc(DK.materia || '')}</p>
    <div class="esRow"><button class="esGo" style="flex:1 1 100%" data-pres>▶ Presentar con voz</button></div>
    <div class="esRow"><button class="esBtn pri" data-pptx>⬇ PowerPoint</button><button class="esBtn" data-vista>＋ Agregar la vista actual</button></div>
    <div class="esDeck">${DK.slides.map((s, j) => `<div class="esSl"><div class="img" style="background-image:url('${s.img}')"><span>${j + 1}</span></div><div class="cuerpo">
      <input class="tit" data-tit="${j}" value="${esc(s.titulo)}" aria-label="Título de la diapositiva">${s.puntos.length ? `<ul>${s.puntos.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
      <div class="esRow"><button class="esBtn" data-img="${j}">⬇ Imagen</button>${s.paso != null ? `<button class="esBtn" data-ir="${j}">Ver en 3D</button>` : ''}<button class="esBtn" data-quita="${j}">Quitar</button></div></div></div>`).join('')}</div></div>`);
  atras(h);
  $$('[data-tit]', h).forEach((i) => (i.oninput = () => { DK.slides[+i.dataset.tit].titulo = i.value; }));
  $$('[data-img]', h).forEach((b) => (b.onclick = async () => { const s = DK.slides[+b.dataset.img]; await guardaImagen(`${DK.titulo} - ${+b.dataset.img + 1} ${s.titulo}.jpg`, s.img); }));
  $$('[data-ir]', h).forEach((b) => (b.onclick = () => { const s = DK.slides[+b.dataset.ir]; const L = leccion(DK.id); A().lesson = { id: DK.id, L, step: s.paso, playing: false }; A().runStep(true); A().lesson = null; }));
  $$('[data-quita]', h).forEach((b) => (b.onclick = () => { DK.slides.splice(+b.dataset.quita, 1); verDeck(); }));
  $('[data-pres]', h).onclick = () => presenta(0);
  $('[data-pptx]', h).onclick = () => pptx($('[data-pptx]', h));
  $('[data-vista]', h).onclick = async () => { A().nombresPausa(true); A().camaraYa(); await cuadros(2); const img = await A().capturaVista({ w: 1600, h: 900, nombres: true, maxN: 8 }); A().nombresPausa(false); DK.slides.push({ titulo: 'Mi vista', puntos: [], nota: '', texto: '', img }); verDeck(); aviso('Agregué la vista actual al final. Puedes cambiarle el título.'); };
}
// presentación: el 3D en vivo de fondo, la diapositiva encima y la voz que la explica sola
let PR = null;
function presenta(j) {
  if (!DK || !DK.slides.length) return;
  if (!PR) { A().nombresPausa(true); document.body.classList.add('presentando'); const st = document.getElementById('stage'); const el = document.createElement('div'); el.id = 'esPres'; st.appendChild(el); PR = { el, auto: true }; addEventListener('keydown', teclaPres); setTimeout(() => dispatchEvent(new Event('resize')), 60); }
  PR.j = Math.max(0, Math.min(DK.slides.length - 1, j)); const s = DK.slides[PR.j];
  PR.el.innerHTML = `<div class="top"><b>${esc(DK.titulo)}</b><button data-fin>Salir ✕</button></div>
    <div class="card"><small>${PR.j + 1} / ${DK.slides.length}${DK.materia ? ' · ' + esc(DK.materia) : ''}</small><h3>${esc(s.titulo)}</h3>${s.puntos.length ? `<ul>${s.puntos.map((p, k) => `<li data-k="${k}">${esc(p)}</li>`).join('')}</ul>` : ''}${s.nota ? `<div class="nota">${esc(corta(s.nota, 240))}</div>` : ''}</div>
    <div class="ctl"><button data-ant>‹</button><button data-voz class="${PR.auto ? 'on' : ''}">${PR.auto ? '❚❚ Voz' : '▶ Voz'}</button><span>${PR.j + 1}/${DK.slides.length}</span><button data-sig>›</button></div>`;
  $('[data-fin]', PR.el).onclick = finPres; $('[data-ant]', PR.el).onclick = () => presenta(PR.j - 1); $('[data-sig]', PR.el).onclick = () => (PR.j + 1 < DK.slides.length ? presenta(PR.j + 1) : finPres());
  $('[data-voz]', PR.el).onclick = () => { PR.auto = !PR.auto; if (!PR.auto) A().Voice.stop(); presenta(PR.j); };
  if (s.paso != null) { const L = leccion(DK.id); A().lesson = { id: DK.id, L, step: s.paso, playing: false }; A().runStep(true); A().lesson = null; }
  A().Voice.stop();
  if (PR.auto) {
    const frases = [s.titulo + '.', ...s.puntos, ...(s.nota ? [s.nota] : [])]; A().Voice.on = true; const yo = PR.j;
    const t0 = Date.now(), minimo = Math.max(6000, frases.join(' ').length * 62);       // aunque no haya voz en este aparato, cada diapositiva dura lo que tardaría en leerse
    const sigue = () => { if (PR && PR.j === yo && PR.auto) setTimeout(() => { if (PR && PR.j === yo && PR.auto) { PR.j + 1 < DK.slides.length ? presenta(PR.j + 1) : (PR.auto = false, presenta(PR.j)); } }, Math.max(900, minimo - (Date.now() - t0))); };
    setTimeout(() => { if (!PR || PR.j !== yo || !PR.auto) return; try { A().Voice.say(frases, (k) => { if (PR && PR.j === yo) $$('#esPres li').forEach((li) => li.classList.toggle('ya', +li.dataset.k <= k - 1)); }, () => sigue()); } catch (e) { sigue(); } }, 700);
  }
}
function teclaPres(e) { if (!PR) return; if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); PR.j + 1 < DK.slides.length && presenta(PR.j + 1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') presenta(PR.j - 1); else if (e.key === 'Escape') finPres(); }
function finPres() { if (!PR) return; A().Voice.stop(); A().nombresPausa(false); PR.el.remove(); PR = null; document.body.classList.remove('presentando'); removeEventListener('keydown', teclaPres); setTimeout(() => dispatchEvent(new Event('resize')), 60); A().openView('estudiar'); verDeck(); }
// ------------------------------------------------------------------ guardar archivos
let DL;
async function bajadas() { return null; }
async function guarda(nombre, blob) {
  const d = await bajadas();
  if (d) { try { await d.save({ filename: nombre, data: blob }); return 'ok'; } catch (e) { if (e && (e.code === 'declined' || e.code === 'rate_limited')) return 'no'; } }
  try { const u = URL.createObjectURL(blob); const a = Object.assign(document.createElement('a'), { href: u, download: nombre }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 8000); return 'quizá'; } catch { return 'falla'; }
}
async function guardaImagen(nombre, dataUrl) {
  const blob = await (await fetch(dataUrl)).blob(); const r = await guarda(nombre.replace(/[\\/:*?"<>|]/g, ''), blob);
  if (r !== 'ok') { const f = document.createElement('div'); f.id = 'esFoto'; f.innerHTML = `<img src="${dataUrl}" alt=""><p>Si no se bajó sola: mantén presionada la imagen (o clic derecho) y elige «Guardar imagen».</p><button class="esBtn">Cerrar</button>`; document.body.appendChild(f); f.onclick = (e) => { if (e.target.tagName !== 'IMG') f.remove(); }; }
}
function cargaScript(src) { return new Promise((ok, mal) => { const s = Object.assign(document.createElement('script'), { src, onload: ok, onerror: mal }); document.head.appendChild(s); }); }
async function pptx(btn) {
  const txt = btn.textContent; btn.disabled = true; btn.textContent = 'Armando el PowerPoint…';
  try {
    if (!window.PptxGenJS) await cargaScript('lib/pptxgen.bundle.js');
    const P = new window.PptxGenJS(); P.layout = 'LAYOUT_WIDE'; P.title = DK.titulo; P.author = 'Atlas del cuerpo humano';
    const fondo = '0C0D0F', tinta = 'F3F0EA', gris = 'B9B6AF', rojo = 'FF6F61';
    let s = P.addSlide(); s.background = { color: fondo };
    if (DK.slides[0]) s.addImage({ data: DK.slides[0].img, x: 5.6, y: 0, w: 7.733, h: 7.5, sizing: { type: 'cover', w: 7.733, h: 7.5 } });
    s.addShape(P.ShapeType.rect, { x: 0, y: 0, w: 6.2, h: 7.5, fill: { color: fondo, transparency: 8 } });
    s.addText(DK.sem || '', { x: 0.6, y: 1.6, w: 5.2, h: 0.4, fontSize: 14, color: rojo, bold: true });
    s.addText(DK.titulo, { x: 0.6, y: 2.0, w: 5.2, h: 2.2, fontSize: 34, color: tinta, bold: true, fontFace: 'Arial', valign: 'top' });
    s.addText(DK.materia || '', { x: 0.6, y: 4.3, w: 5.2, h: 0.8, fontSize: 15, color: gris, valign: 'top' });
    for (const d of DK.slides) {
      s = P.addSlide(); s.background = { color: fondo };
      s.addImage({ data: d.img, x: 4.733, y: 0.95, w: 8.2, h: 4.6125 });
      s.addText(d.titulo, { x: 0.5, y: 0.25, w: 12.3, h: 0.6, fontSize: 26, color: tinta, bold: true, fontFace: 'Arial' });
      if (d.puntos.length) s.addText(d.puntos.map((p) => ({ text: p, options: { bullet: true, breakLine: true } })), { x: 0.5, y: 1.0, w: 4.0, h: 4.6, fontSize: 13, color: tinta, valign: 'top', paraSpaceAfter: 6 });
      if (d.nota) s.addText(corta(d.nota, 260), { x: 0.5, y: 5.9, w: 12.3, h: 1.1, fontSize: 12, color: gris, italic: true, valign: 'top' });
      if (d.texto) s.addNotes(d.texto);
    }
    const blob = await P.write({ outputType: 'blob' }); const r = await guarda(`${DK.titulo}.pptx`.replace(/[\\/:*?"<>|]/g, ''), blob);
    aviso(r === 'ok' ? 'Listo: tu PowerPoint se guardó.' : r === 'no' ? 'No se guardó el archivo.' : 'Si no se bajó, ábrelo desde una compu o el navegador.', 4200);
  } catch (e) { console.warn('pptx', e); aviso('No pude armar el PowerPoint aquí. Prueba desde una compu.', 4200); }
  btn.disabled = false; btn.textContent = txt;
}

document.querySelector('#panel .tab[data-tab=estudiar]')?.addEventListener('click', () => { limpiaExamen(); hub(); });
