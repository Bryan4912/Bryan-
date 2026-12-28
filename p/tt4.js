// Dr+ en TikTok Studio, videos 4K completos guardados en Cache Storage «dr4k»
(() => {
  const w = ms => new Promise(r => setTimeout(r, ms)), q = s => document.querySelector(s), todos = s => [...document.querySelectorAll(s)].filter(e => e.offsetHeight > 0);
  const T = e => (e && e.innerText || '').replace(/\s+/g, ' ').trim(), boton = t => todos('button').find(b => T(b) === t);
  const saca = async (ruta, nombre, tipo) => { const r = await (await caches.open('dr4k')).match(ruta); if (!r) throw new Error('no esta ' + ruta); return new File([await r.blob()], nombre, { type: tipo }); };
  const mete = (inp, f) => { const dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true })); };
  window.__v = async n => { const inp = q('input[type=file][accept*=mp4]'); if (!inp) return 'NO: sin campo de video'; const f = await saca('/dr4k/' + n + '.mp4', 'Dr mas ' + n + ' 4K.mp4', 'video/mp4'); mete(inp, f); for (let i = 0; i < 40 && !q('[data-e2e=caption_container] [contenteditable=true]'); i++) await w(250); return 'puesto ' + f.size; };
  // portada: abre «Editar portada», mete la imagen y guarda
  window.__p = async n => {
    const f = await saca('/dr4k/' + n + '.jpg', 'portada ' + n + '.jpg', 'image/jpeg'); const ab = todos('div,span,button').filter(e => T(e) === 'Editar portada' && e.children.length === 0)[0]; if (!ab) return 'NO: sin «Editar portada»';
    ab.click(); let inp; for (let i = 0; i < 40 && !(inp = [...document.querySelectorAll('input[type=file]')].find(e => /image|png|jpe?g/i.test(e.accept))); i++) await w(250); if (!inp) return 'NO: sin campo de portada';
    await w(900); mete(inp, f); await w(3200); const g = boton('Guardar'); if (!g) return 'NO: sin «Guardar»'; g.click(); for (let i = 0; i < 40 && boton('Guardar'); i++) await w(250); return boton('Guardar') ? 'NO: no se cerro' : 'portada puesta';
  };
  const conSwitch = t => { let e = todos('span,div').find(x => T(x) === t); while (e && !e.querySelector('input[role=switch]')) e = e.parentElement; return e && e.querySelector('input[role=switch]'); };
  // ajustes: aviso de marca propia, voz con IA (si toca), fecha y hora
  window.__a = async (dia, mes, anio, hora, min, ia) => {
    const mas = q('[data-e2e=advanced_settings_container] .more-btn'); if (/más/i.test(T(mas))) { mas.click(); await w(900); }
    const av = 'Avisar sobre el contenido de la publicación'; if (!conSwitch(av)) return 'NO: sin aviso de marca'; if (!conSwitch(av).checked) { conSwitch(av).click(); await w(1000); }
    const tm = todos('label').find(l => /^Tu marca/.test(T(l))) || todos('span,div').filter(x => T(x) === 'Tu marca').pop(); const caja = tm && (tm.querySelector('input[type=checkbox]') || (() => { let e = tm; while (e && !e.querySelector('input[type=checkbox]')) e = e.parentElement; return e && e.querySelector('input[type=checkbox]'); })()); if (!caja) return 'NO: sin «Tu marca»'; if (!caja.checked) { caja.click(); await w(800); } if (!caja.checked) return 'NO: no se marco «Tu marca»';
    const I = 'Contenido generado por IA'; if (!conSwitch(I)) return 'NO: sin aviso de IA'; if (conSwitch(I).checked !== !!ia) { conSwitch(I).click(); await w(1000); const a = boton('Activar'); if (a) { a.click(); await w(900); } } if (conSwitch(I).checked !== !!ia) return 'NO: el aviso de IA no quedo';
    q('[data-e2e=schedule_container] input[value=schedule]').click(); await w(900); const p = boton('Permitir'); if (p) { p.click(); await w(900); }
    const pk = () => todos('[data-e2e=schedule_container] .Picker__trigger'), abre = async n => { if (!todos(n ? '.TimePicker__item' : '.DatePicker__day').length) { pk()[n].click(); await w(900); } };
    await abre(0); for (let i = 0; i < 3 && T(q('.DatePicker__title')) !== mes + ' ' + anio; i++) { todos('.DatePicker__header button').pop().click(); await w(600); }
    if (T(q('.DatePicker__title')) !== mes + ' ' + anio) return 'NO: no llegue a ' + mes + ' ' + anio + ' (dice ' + T(q('.DatePicker__title')) + ')';
    const d = todos('.DatePicker__day'), uno = d.findIndex(b => T(b) === '1'), el = d.find((b, i) => i >= uno && T(b) === String(dia)); if (!el || el.disabled) return 'NO: ese dia no se puede'; el.click(); await w(800); await abre(1);
    const elige = async (n, v) => { const c = todos('.Picker__panel .TimePicker__item').filter(b => T(b) === v), x = c.length > 1 ? c[n] : c[0]; if (x) { x.scrollIntoView({ block: 'center' }); x.click(); await w(500); } };
    await elige(0, hora); await elige(1, min); if (todos('.TimePicker__item').length) pk()[1].click(); await w(700);
    const f = pk().map(T).join(' '), quiere = dia + ' ' + mes.slice(0, 3).toLowerCase() + ' ' + anio + ' ' + hora + ':' + min; window.__quiere = quiere; return f.startsWith(quiere) ? 'ajustes bien: ' + f : 'NO: quedo «' + f + '» y tenia que decir «' + quiere + '»';
  };
  window.__e = () => { const t = document.body.innerText, m = t.match(/(\d+[.,]?\d*)%/), c = /Cargado/.test(t); return (c ? 'CARGADO' : m ? m[0] : 'sin dato') + (/\b4K\b/.test(t) ? ' 4K' : '') + ' / boton: ' + T(q('[data-e2e=post_video_button]')) + (q('[data-e2e=post_video_button]').disabled || q('[data-e2e=post_video_button]').getAttribute('data-disabled') === 'true' ? ' (apagado)' : ''); };
  // programa: revisa el texto y la fecha, espera a que termine de cargar y oprime Programar
  window.__s = async (inicio, seg = 25) => {
    const x = T(q('[data-e2e=caption_container] [contenteditable=true]')); if (!x.startsWith(inicio)) return 'NO: la descripcion dice «' + x.slice(0, 60) + '»';
    const f = todos('[data-e2e=schedule_container] .Picker__trigger').map(T).join(' '); if (!f.startsWith(window.__quiere)) return 'NO: la fecha dice «' + f + '»';
    for (let i = 0; i < seg * 2 && !/Cargado/.test(document.body.innerText); i++) await w(500); if (!/Cargado/.test(document.body.innerText)) return 'ESPERA: ' + window.__e();
    const b = q('[data-e2e=post_video_button]'); if (!/^Programa/.test(T(b)) || b.disabled) return 'NO: el boton dice «' + T(b) + '»';
    b.click(); for (let i = 0; i < 30; i++) { await w(500); if (boton('Programar de todos modos') || boton('Publicar de todos modos')) return 'NO: salio un aviso, revisa la pantalla'; const m = document.body.innerText.match(/Solo puedes programar hasta[^\n]*/); if (m) return 'NO: ' + m[0]; if (!/upload/.test(location.pathname)) return 'programado ' + window.__quiere; }
    return 'REVISAR: di clic, pero la pagina no cambio';
  };
})();
