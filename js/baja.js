// Baja los videos 4K (pedazos de 45 MB) y sus portadas al navegador, en Cache Storage «dr4k».
// TikTok: correrlo en https://www.tiktok.com/robots.txt  ·  uso: await window.__baja(['cardiologa', ...])
(() => {
  const R = 'https://raw.githubusercontent.com/Bryan4912/Bryan-/videos-4k/', hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  window.__baja = async claves => {
    const idx = await (await fetch(R + 'v/indice.json', { cache: 'no-store' })).json(), c = await caches.open('dr4k'), dice = [];
    for (const n of claves) {
      const i = idx[n]; if (!i) { dice.push(n + ' NO ESTA'); continue; }
      if (!(await c.match('/dr4k/' + n + '.mp4'))) {
        const ps = []; for (let k = 0; k < i.partes; k++) ps.push(await (await fetch(R + 'v/' + n + '.' + k + '.bin')).arrayBuffer());
        const b = new Blob(ps, { type: 'video/mp4' }); if (b.size !== i.bytes || hex(await crypto.subtle.digest('SHA-256', await b.arrayBuffer())) !== i.sha) { dice.push(n + ' INCOMPLETO'); continue; }
        await c.put('/dr4k/' + n + '.mp4', new Response(b, { headers: { 'Content-Type': 'video/mp4' } }));
      }
      const p = await fetch(R + 'p/portada_' + n + '.jpg'); if (p.ok) await c.put('/dr4k/' + n + '.jpg', new Response(await p.blob(), { headers: { 'Content-Type': 'image/jpeg' } }));
      dice.push(n + ' bien');
    }
    return dice.join(', ');
  };
})();
