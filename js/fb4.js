(() => {
  const w = ms => new Promise(r => setTimeout(r, ms)), ve = e => e.offsetHeight > 0, T = e => (e && e.innerText || '').replace(/[\s\u200b]+/g, ' ').trim();
  const botones = t => [...document.querySelectorAll('[role=button]')].filter(e => ve(e) && T(e) === t && e.getAttribute('aria-disabled') !== 'true');
  const campos = () => [...document.querySelectorAll('input')].filter(ve), fecha = () => campos().find(e => /dd\/mm|aaaa/i.test(e.placeholder)), hm = () => campos().filter(e => e.getAttribute('role') === 'spinbutton');
  const saca = async (n, nombre, tipo) => { const r = await (await caches.open('dr4k')).match('/dr4k/' + n + '.mp4'); if (!r) throw new Error('no esta ' + n); return new File([await r.blob()], nombre, { type: tipo }); };
  const cap = async b => { const v = HTMLInputElement.prototype.click; let q = null; HTMLInputElement.prototype.click = function () { if (this.type === 'file') q = this; else v.call(this); }; b.click(); for (let i = 0; i < 10 && !q; i++) await w(300); HTMLInputElement.prototype.click = v; return q; };
  const mete = async (q, f) => { const suelto = !q.isConnected; if (suelto) { q.style.cssText = 'position:fixed;left:-900px;top:10px'; document.body.append(q); } const d = new DataTransfer(); d.items.add(f); q.files = d.files; q.dispatchEvent(new Event('input', { bubbles: true })); q.dispatchEvent(new Event('change', { bubbles: true })); await w(3500); if (suelto) q.remove(); };
  if (!window.__mudo) window.__mudo = setInterval(() => { for (const v of document.querySelectorAll('video,audio')) v.muted = true; }, 150);
  window.__fbV = async n => { const f = await saca(n, 'Dr mas ' + n + ' 4K.mp4', 'video/mp4'), b = botones('Agregar video')[0]; if (!b) return 'NO: sin Agregar video'; const q = await cap(b); if (!q) return 'NO: no salio el campo'; await mete(q, f); const e = document.querySelector('[contenteditable=true]'); e.scrollIntoView({ block: 'center' }); e.focus(); return 'puesto ' + f.size; };
  window.__fbP = async n => { const tb = botones('Subir imagen')[0]; if (!tb) return 'NO: sin pestaña Subir imagen'; tb.click(); await w(1500); const a = [...document.querySelectorAll('a')].filter(e => ve(e) && /^(Subir|Cambiar) imagen$/.test(T(e))).pop(); if (!a) return 'NO: sin enlace Subir imagen'; const q = await cap(a); if (!q) return 'NO: no salio el campo'; await mete(q, await saca('portada-' + n, 'portada ' + n + '.jpg', 'image/jpeg')); a.scrollIntoView({ block: 'center' }); return [...document.querySelectorAll('a')].some(e => ve(e) && T(e) === 'Cambiar imagen') ? 'portada puesta' : 'REVISAR: no veo Cambiar imagen'; };
  window.__fbE = () => { const m = document.body.innerText.match(/(\d+)\s?%/); return (m ? m[0] : 'sin %') + ' / Siguiente ' + (botones('Siguiente').length ? 'prendido' : 'apagado'); };
  const centro = x => { const r = x.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; };
  window.__fbB = async inicio => {
    const e = document.querySelector('[contenteditable=true]'), t = T(e); if (!t.startsWith(inicio)) return 'NO: la descripcion dice ' + t.slice(0, 60); if (document.activeElement === e) return 'NO: falta Tab';
    if (!botones('Siguiente').length) return 'ESPERA: ' + window.__fbE();
    for (let n = 0; n < 2; n++) { let b; for (let i = 0; i < 40 && !(b = botones('Siguiente').pop()); i++) await w(500); if (!b) return 'NO: no se prendio Siguiente'; b.click(); await w(2500); }
    const p = botones('Programar')[0]; if (!p) return 'NO: sin Programar'; p.click(); await w(1500); if (!fecha() || hm().length < 2) return 'NO: no salieron la fecha y la hora'; fecha().scrollIntoView({ block: 'center' }); await w(600);
    return JSON.stringify({ fecha: centro(fecha()), hora: centro(hm()[0]), minutos: centro(hm()[1]) });
  };
  window.__fbC = async (dia, hora, min) => {
    const f = fecha().value, h = hm().map(e => +e.getAttribute('aria-valuenow')); if (f !== dia || h[0] !== +hora || h[1] !== +min) return 'NO: dice ' + f + ' ' + h.join(':');
    const b = botones('Programar').pop(); if (botones('Programar').length < 2 || !b) return 'NO: esa fecha todavia no se puede'; b.click(); for (let i = 0; i < 40; i++) { await w(500); const x = document.body.innerText.match(/Tu reel está programado para publicarse[^\n]*/); if (x) return x[0]; } return 'REVISAR: di clic y no salio el aviso';
  };
})();
