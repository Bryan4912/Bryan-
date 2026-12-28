// Dr+ en TikTok Studio: portada en dos pasos, para poder verla antes de guardar.
// En una pestaña de fondo el lienzo no se dibuja y la portada queda negra: tomar una captura entre __p1 y __p2.
(() => {
  const w = ms => new Promise(r => setTimeout(r, ms)), todos = s => [...document.querySelectorAll(s)].filter(e => e.offsetHeight > 0);
  const T = e => (e && e.innerText || '').replace(/\s+/g, ' ').trim(), boton = t => todos('button').find(b => T(b) === t);
  window.__p1 = async n => {
    const r = await (await caches.open('dr4k')).match('/dr4k/' + n + '.jpg'); if (!r) return 'NO: no esta la portada ' + n;
    const f = new File([await r.blob()], 'portada ' + n + '.jpg', { type: 'image/jpeg' });
    const ab = todos('div,span,button').filter(e => T(e) === 'Editar portada' && e.children.length === 0)[0]; if (!ab) return 'NO: sin «Editar portada»';
    ab.click(); let inp; for (let i = 0; i < 40 && !(inp = [...document.querySelectorAll('input[type=file]')].find(e => /image|png|jpe?g/i.test(e.accept))); i++) await w(250);
    if (!inp) return 'NO: sin campo de portada'; await w(900);
    const dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true })); return 'imagen puesta';
  };
  window.__p2 = async () => {
    const g = boton('Guardar'); if (!g) return 'NO: sin «Guardar»'; g.click();
    for (let i = 0; i < 40 && boton('Guardar'); i++) await w(250); return boton('Guardar') ? 'NO: no se cerro' : 'portada guardada';
  };
})();
