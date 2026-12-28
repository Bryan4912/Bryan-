// Dr+ · Facebook (compositor de reels de Meta Business Suite). Nada se programa hasta el último paso.
//   1) await window.__fbA()                      → deja a la vista el campo de archivo, sin abrir la ventana de archivos
//   2) subir el video, TECLEAR la descripción (con el teclado, no con JavaScript) y oprimir la tecla Tab
//   3) await window.__fbB('Dedo gordo rojo')     → pasa a «Compartir», escoge «Programar» y dice dónde están la fecha y la hora
//   4) triple clic en la fecha, escribir dd/mm/aaaa y Enter; clic en la hora y escribirla; clic en los minutos y escribirlos
//   5) await window.__fbC('4 de enero de 2027', '19', '00')  → revisa y programa. Contesta «Tu reel está programado para…»
(() => {
  const w = ms => new Promise(r => setTimeout(r, ms)), ve = e => e.offsetHeight > 0, T = e => (e && e.innerText || '').replace(/[\s\u200b]+/g, ' ').trim();
  const botones = t => [...document.querySelectorAll('[role=button]')].filter(e => ve(e) && T(e) === t && e.getAttribute('aria-disabled') !== 'true');
  const campos = () => [...document.querySelectorAll('input')].filter(ve), fecha = () => campos().find(e => /dd\/mm|aaaa/i.test(e.placeholder)), hm = () => campos().filter(e => e.getAttribute('role') === 'spinbutton');
  window.__fbA = async () => {
    const v = HTMLInputElement.prototype.click; let q = null;
    HTMLInputElement.prototype.click = function () { if (this.type === 'file') { q = this; this.style.cssText = 'position:fixed;left:10px;top:10px;width:200px;height:30px;z-index:999'; document.body.append(this); } else v.call(this); };
    const b = botones('Agregar video')[0]; if (!b) return 'NO: no encontré «Agregar video»';
    b.click(); for (let i = 0; i < 10 && !q; i++) await w(300); HTMLInputElement.prototype.click = v; return q ? 'listo' : 'NO: no salió el campo de archivo';
  };
  const centro = x => { const r = x.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; };
  window.__fbB = async (inicio) => {
    const e = document.querySelector('[contenteditable=true]'), t = T(e); if (!t.startsWith(inicio)) return 'NO: la descripción dice «' + t.slice(0, 60) + '»';
    if (document.activeElement === e) return 'NO: primero oprime Tab para salir de la descripción (si no, Facebook guarda el reel sin texto)';
    for (let n = 0; n < 2; n++) { let b; for (let i = 0; i < 40 && !(b = botones('Siguiente').pop()); i++) await w(500); if (!b) return 'NO: no se prendió «Siguiente»'; b.click(); await w(2500); }
    const p = botones('Programar')[0]; if (!p) return 'NO: no encontré «Programar»'; p.click(); await w(1500);
    if (!fecha() || hm().length < 2) return 'NO: no salieron la fecha y la hora'; fecha().scrollIntoView({ block: 'center' }); await w(600);
    return { fecha: centro(fecha()), hora: centro(hm()[0]), minutos: centro(hm()[1]) };
  };
  window.__fbC = async (dia, hora, min) => {
    const f = fecha().value, h = hm().map(e => +e.getAttribute('aria-valuenow')); if (f !== dia || h[0] !== +hora || h[1] !== +min) return 'NO: dice «' + f + ' ' + h.join(':') + '»';
    const b = botones('Programar').pop(); if (botones('Programar').length < 2 || !b) return 'NO: esa fecha todavía no se puede (Facebook deja 29 días)';
    b.click(); for (let i = 0; i < 40; i++) { await w(500); const x = document.body.innerText.match(/Tu reel está programado para publicarse[^\n]*/); if (x) return x[0]; } return 'REVISAR: di clic y no salió el aviso';
  };
})();
