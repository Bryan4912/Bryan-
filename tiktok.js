// Dr+ · TikTok Studio. Con el video ya cargado y la descripción ya escrita:
//   await window.__tt('Se voltea en la cama', 24, 'Enero', 2027, '19', '00')
// Prende «Contenido generado por IA», pone fecha y hora, revisa todo y programa. Contesta «programado …» o por qué no.
window.__tt = async (inicio, dia, mes, anio, hora = '19', min = '00') => {
  const w = ms => new Promise(r => setTimeout(r, ms)), q = s => document.querySelector(s), todos = s => [...document.querySelectorAll(s)].filter(e => e.offsetHeight > 0);
  const T = e => (e && e.innerText || '').replace(/\s+/g, ' ').trim(), boton = t => todos('button').find(b => T(b) === t);
  const texto = T(q('[data-e2e=caption_container] [contenteditable=true]'));
  if (!texto.startsWith(inicio)) return 'NO: la descripción dice «' + texto.slice(0, 60) + '»';
  const mas = q('[data-e2e=advanced_settings_container] .more-btn'); if (/más/i.test(T(mas))) { mas.click(); await w(900); }
  const ia = () => { let e = todos('span,div').find(x => T(x) === 'Contenido generado por IA'); while (e && !e.querySelector('input[role=switch]')) e = e.parentElement; return e && e.querySelector('input[role=switch]'); };
  if (!ia()) return 'NO: no encontré «Contenido generado por IA»';
  if (!ia().checked) { ia().click(); await w(1000); const a = boton('Activar'); if (a) { a.click(); await w(900); } }
  if (!ia().checked) return 'NO: no se prendió la etiqueta de IA';
  q('[data-e2e=schedule_container] input[value=schedule]').click(); await w(900); const p = boton('Permitir'); if (p) { p.click(); await w(900); }
  const pk = () => todos('[data-e2e=schedule_container] .Picker__trigger');
  const abre = async n => { if (!todos(n ? '.TimePicker__item' : '.DatePicker__day').length) { pk()[n].click(); await w(900); } };
  await abre(0);
  for (let i = 0; i < 3 && T(q('.DatePicker__title')) !== mes + ' ' + anio; i++) { todos('.DatePicker__header button').pop().click(); await w(600); }
  if (T(q('.DatePicker__title')) !== mes + ' ' + anio) return 'NO: no llegué a ' + mes + ' ' + anio;
  const d = todos('.DatePicker__day'), uno = d.findIndex(b => T(b) === '1'), el = d.find((b, i) => i >= uno && T(b) === String(dia));
  if (!el || el.disabled) return 'NO: ese día todavía no se puede (TikTok deja 30 días)';
  el.click(); await w(800); await abre(1);
  const elige = async (n, v) => { const c = todos('.Picker__panel .TimePicker__item').filter(b => T(b) === v); const x = c.length > 1 ? c[n] : c[0]; if (x) { x.scrollIntoView({ block: 'center' }); x.click(); await w(500); } };
  await elige(0, hora); await elige(1, min); if (todos('.TimePicker__item').length) pk()[1].click(); await w(700);
  const f = pk().map(T).join(' '), quiere = dia + ' ' + mes.slice(0, 3).toLowerCase() + ' ' + anio + ' ' + hora + ':' + min;
  if (f !== quiere) return 'NO: quedó «' + f + '» y tenía que decir «' + quiere + '»';
  const mal = todos('[data-e2e=schedule_container] *').find(e => !e.children.length && /se pueden programar/i.test(T(e))); if (mal) return 'NO: ' + T(mal);
  const b = q('[data-e2e=post_video_button]'); if (!/^Programa/.test(T(b)) || b.disabled) return 'NO: el botón dice «' + T(b) + '»';
  b.click(); for (let i = 0; i < 24; i++) { await w(500); const c = boton('Programar de todos modos') || boton('Publicar de todos modos'); if (c) return 'NO: salió un aviso, revisa la pantalla'; const m = document.body.innerText.match(/Solo puedes programar hasta[^\n]*/); if (m) return 'NO: ' + m[0] + ' Ya no deja más por hoy.'; if (!/upload/.test(location.pathname)) return 'programado ' + quiere; }
  return 'REVISAR: di clic, pero la página no cambió (' + quiere + ')';
};
