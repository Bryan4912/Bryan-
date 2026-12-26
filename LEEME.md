# Videos de Dr+ y cómo se programan

Dr+ (https://drmas.app) es una app web de Medicina en 3D, en español, para estudiantes. Aquí están los videos verticales de TikTok y Facebook, sus textos y el calendario.

- `mp4/<id>.mp4`: el video (menos de 3.8 MB cada uno).
- `videos.json`: por cada id, `titulo` y `texto` (la descripción, ya con sus etiquetas y el aviso de voz hecha con IA).
- `calendario.json`: qué video toca cada día en cada red, del 24 de enero al 30 de junio de 2027. `null` = ese día ya tiene video.
- `tiktok.js` y `facebook.js`: el código que pone la fecha, revisa y programa.

La primera letra del id dice de qué tipo es: `c-` caso clínico con reloj, `m-` escena de microscopio, `o-` «le quité una pieza a un órgano», `f-` función de la app, `r-` reto de nombres; sin letra, los 20 primeros.

## Qué ya está programado (al 25 de diciembre de 2026)

- **TikTok**: 7:00 pm diario del 26 de diciembre al 23 de enero, 1:00 pm del 1 al 20 de enero, y 2:00 pm el 24 de enero.
- **Facebook**: dos al día (12:00 y 7:00 pm) hasta el 22 de enero, y dos el 23 de enero (1:00 y 4:30 pm).

## Cómo bajar solo lo que toca

```
git clone -q --depth 1 --filter=blob:none --sparse -b videos https://github.com/Bryan4912/Bryan- dr
cd dr && git sparse-checkout set --no-cone /LEEME.md /calendario.json /videos.json /tiktok.js /facebook.js
git sparse-checkout add /mp4/c-rodilla-1.mp4 /mp4/m-sinapsis.mp4   # los ids que toquen
```

Para subirlos con el navegador, copiarlos primero a una carpeta dentro de donde empezó la sesión (no sirve desde /tmp).

## Qué hacer cada semana

1. **Ver hasta dónde está lleno.** En la lista de cada red, cuál es el último día programado. Seguir desde el día siguiente con lo que diga `calendario.json`, a las 7:00 pm hora de Ciudad Juárez, hasta donde la red deje: TikTok 30 días adelante, Facebook 29. Si un día ya tiene video, saltarlo. No repetir un video que ya salió en esa red hace menos de dos meses.
2. **Bajar solo lo que toca** (los `mp4` de esos días), no la rama completa.
3. **Programar** en TikTok y en Facebook con los pasos de abajo.
4. **Comprobar** en la lista de cada red que cada día tiene su video, con su texto, y que ninguno se repite.
5. **Poner más de lo que jala.** Con vistas de por lo menos dos semanas: si un tipo de video saca más del doble que los demás, en los días que siguen cambiar el orden para que toque más seguido (siempre con videos que no han salido en esa red). Si hay lugar, un segundo video al día a la 1:00 pm.

Si una página cambió y el código no sirve, hacerlo a mano: subir el archivo, escribir el texto, escoger la fecha y programar. Nunca pagar publicidad ni oprimir «Promocionar», nunca «Publicar ahora», nunca borrar.

## Para no pegar el código en cada página

El código se borra cada vez que la página se abre. Se guarda una vez en el navegador y en cada página se carga con una línea (si no está guardado, se pega completo y ya).

- TikTok: guardar con `localStorage.setItem('dr_tt', '<contenido de tiktok.js>')` y cargar con `(0,eval)(localStorage.getItem('dr_tt'))`.
- Facebook (no deja usar `eval`): guardar con `await (await caches.open('dr')).put('/dr_fb', new Response('<contenido de facebook.js>'))` y cargar con `const t=await(await(await caches.open('dr')).match('/dr_fb')).text(),s=document.createElement('script');s.src=URL.createObjectURL(new Blob([t],{type:'text/javascript'}));document.head.append(s);await new Promise(r=>s.onload=r);`

## TikTok (cuenta de Dr+)

Subir: https://www.tiktok.com/tiktokstudio/upload?lang=es · Lista: https://www.tiktok.com/tiktokstudio/content

1. Abrir la página, esperar 5 s y buscar el campo de archivo (`find "file-input"`; hay que buscarlo cada vez que se abre). Subir `mp4/<id>.mp4` (origen https://www.tiktok.com). Si dice «Un vídeo que estabas editando no se ha guardado», no hacer caso.
2. Esperar 8 s: debe decir «Cargado».
3. Clic en la descripción, esperar 1 s, Ctrl+A y teclear el `texto` con un espacio al final. Esperar 2 s.
4. Correr `tiktok.js` en esa página y luego `await window.__tt('<primeras palabras del texto>', 25, 'Enero', 2027, '19', '00')`. Prende «Contenido generado por IA», pone la fecha y la hora, revisa y programa. Contesta «programado …» o «NO: …» con la razón.
5. Volver a abrir la página para el que sigue.

Límites: 30 días adelante, contados por hora. Además, a veces contesta «Solo puedes programar hasta 30 publicaciones» (salió el 25 de diciembre después de programar unas 50 el mismo día). Si sale, ya no se puede ese día: dejarlo para la semana siguiente. Para salir de esa página sin guardar, `navigate` con `force: true`.

## Facebook (página «Dr+ Medicina en 3D»)

Subir: https://business.facebook.com/latest/reels_composer?page_id=1491863500683391&asset_id=1491863500683391
Lista: https://business.facebook.com/latest/posts/scheduled_posts?asset_id=1491863500683391

1. Abrir la página y esperar 7 s. Correr `facebook.js` y luego `await window.__fbA()`: contesta «listo». Buscar el campo de archivo (`find "file-input"`) y subir `mp4/<id>.mp4` (origen https://business.facebook.com). Esperar 3 s.
2. Con JavaScript, enfocar `[contenteditable=true]`; teclear el `texto` con la herramienta de teclado; esperar 2 s y **oprimir Tab**. Sin el Tab, Facebook guarda el reel sin descripción.
3. `await window.__fbB('<primeras palabras del texto>')`: pasa los pasos, escoge «Programar» y dice en qué punto están la fecha, la hora y los minutos.
4. Triple clic en la fecha, escribir `25/01/2027`, Enter, esperar 1 s; clic en la hora y teclear `19`; clic en los minutos y teclear `00`; esperar 1 s.
5. `await window.__fbC('25 de enero de 2027', '19', '00')`: revisa y programa. Contesta «Tu reel está programado para…».
6. Al final, en la lista, ninguno debe decir «Tu reel»: eso quiere decir que quedó sin descripción. Para arreglarlo, abrirlo con «…» → Editar publicación, teclear el texto y oprimir «Programar» (no «Promocionar»).

Límite: 29 días adelante, contados por hora.
