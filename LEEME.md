# Dr+: qué se sube a las redes y cómo

Dr+ (https://drmas.app) es una app web de Medicina en 3D, en español, para estudiantes.

## Regla de Bryan (28 de diciembre de 2026)

> «si hay anuncios de mala calidad, quítalos, y todos los anuncios que tenemos de 4K en buena calidad, súbelos, pero sube uno cada 2 días o uno cada día»

- **Solo se sube material en 4K** (2160×3840 de pie, 3840×2160 acostado), con su portada.
- **Los videos de la carpeta `mp4/` de esta rama ya NO se suben**, aunque falten días por llenar. Son los viejos de baja calidad; ya se quitaron de TikTok y de Facebook. Se guardan solo como copia. Lo mismo `videos.json` y la carpeta `viejos/`.
- **Un video al día**, a las 7:00 pm de Ciudad Juárez, el mismo en todas las redes. No poner segundos videos al día.

## Cuentas

| Red | Cuenta |
|---|---|
| TikTok | «Dr+ Medicina en 3D», @drmas.app |
| Facebook | página «Dr+ Medicina en 3D», facebook.com/drmasapp (asset_id 1491863500683391) |
| Instagram | drmas.app, cuando Bryan la abra |
| YouTube | canal Dr+, cuando Bryan verifique la cuenta en YouTube Studio |

## Qué está programado

TikTok y Facebook, los dos igual, 7:00 pm:

| Día | Video | Empieza con |
|---|---|---|
| 28 dic | dos-v | El cuerpo humano, en tus manos. |
| 29 dic | cardiologa | Vas a ser cardióloga. |
| 30 dic | el-maestro | El maestro señala una pieza y voltea a verte. |
| 31 dic | tu-firma | Practica tu firma. |
| 1 ene | primera-doctora | En 1887, México tuvo a su primera doctora |
| 2 ene | el-brazo | En el libro, el brazo es un dibujo. |
| 3 ene | traumatologa | Te van a decir que Trauma es para hombres. |
| 4 ene | todo-en-una | Todo Medicina, en una sola app. |
| 5 ene | ginecologa | Así empezaste tú. |
| 6 ene | la-pagina | Leíste la misma página tres veces |
| 7 ene | neurocirujana | Un día vas a tener un cerebro en tus manos. |
| 8 ene | uno-v | Explóralo. Gíralo. Sepáralo. Tócalo. |
| 9 ene | oftalmologa | Así ve una persona con catarata. |
| 10 ene | tu-cuerpo | En los libros de Medicina, el cuerpo de hombre |
| 11 ene | pediatra | El corazón de un recién nacido late al doble |
| 12 ene | manana-expones | Mañana expones y la primera lámina está en blanco. |
| 13 ene | cirujana | La primera vez en quirófano |
| 14 ene | el-examen | El examen es el lunes |

## Qué hacer cada semana

1. Ver en la lista de cada red que los días que faltan de la tabla sigan ahí, con su texto y su portada. Si uno falta, volver a ponerlo con los pasos de abajo.
2. Ver si en la rama `videos-4k` hay videos nuevos: los que en `v/textos.json` traen un `dia` posterior al último programado. Programarlos.
3. Si no hay nuevos y quedan **menos de 8 días**, no rellenar con los viejos: decirle a Bryan, en una línea, hasta qué día hay videos y que en el chat donde se hizo Dr+ se pidan más en 4K.
4. Nunca pagar publicidad ni oprimir «Promocionar», nunca «Publicar ahora», nunca borrar.

## Dónde están los videos 4K

Rama `videos-4k` del mismo repositorio. Cada video pesa de 50 a 110 MB, por eso está en pedazos de 45 MB:

- `v/<clave>.<i>.bin` y `v/indice.json` (cuántos pedazos, cuántos bytes y su huella)
- `v/textos.json`: por cada clave, `texto` (la descripción completa), `dia` e `ia` (si la voz es de IA)
- `p/portada_<clave>.jpg`: portada de 2160×3840
- `js/`: `baja.js`, `tt4.js`, `tt5.js` (TikTok) y `fb4.js` (Facebook)

No caben por la herramienta de subir archivos (3.8 MB), así que el navegador los baja directo de GitHub, los guarda en su caché `dr4k` y la página los toma de ahí.

### TikTok

1. En una pestaña en `https://www.tiktok.com/robots.txt`: correr `js/baja.js` y luego `await window.__baja(['clave'])`. Ahí mismo guardar el código: `localStorage.setItem('dr_tt4', '<tt4.js>')` y `localStorage.setItem('dr_tt5', '<tt5.js>')`.
2. Abrir `https://www.tiktok.com/tiktokstudio/upload?lang=es`, esperar 6 s y correr `(0,eval)(localStorage.getItem('dr_tt4')); (0,eval)(localStorage.getItem('dr_tt5')); await window.__v('clave')`.
3. Clic en la descripción (700, 370), Ctrl+A y teclear el `texto` con un espacio al final.
4. `await window.__p1('clave')`, esperar 4 s, **tomar una captura** (si no, la portada queda negra) y `await window.__p2()`.
5. `await window.__a(15, 'Enero', 2027, '19', '00', true)`: marca propia, voz con IA (`true` o `false` según `ia`), fecha y hora.
6. Esperar a que diga «Cargado» y a que terminen las dos revisiones de abajo; luego `await window.__s('<primeras palabras>')`. Contesta «programado …». Si sale «¿Seguir con la publicación?», Cancelar y esperar.
7. Revisar en el perfil que la portada quedó. Un video marcado como «Tu marca» no se puede editar en la computadora: si quedó mal, se vuelve a subir y se quita el malo.

TikTok deja programar 30 días adelante.

### Facebook (Meta Business Suite)

1. Su `robots.txt` no deja bajar de GitHub, así que se pasa por otra ventana: en `https://business.facebook.com/robots.txt` se pone un `message` que solo acepta `https://drmas.app` y guarda en la caché `dr4k` (`/dr4k/<clave>.mp4`; la portada como `/dr4k/portada-<clave>.mp4`), y con un clic de verdad se abre `https://drmas.app/robots.txt`, que baja los pedazos y los manda con `window.opener.postMessage`.
2. Guardar `js/fb4.js` en la caché `dr` como `/dr_fb4`.
3. Abrir `https://business.facebook.com/latest/reels_composer?page_id=1491863500683391&asset_id=1491863500683391`, esperar 8 s, cargar el código como `<script>` desde esa caché y correr `await window.__fbV('clave')`.
4. Teclear el `texto`, esperar 2 s, **Tab**, esperar 6 s, `await window.__fbP('clave')` (portada).
5. Cuando `window.__fbE()` diga «prendido»: `await window.__fbB('<primeras palabras>')`. Da dónde están la fecha, la hora y los minutos: triple clic en la fecha y teclear `15/01/2027`, Enter; clic en la hora `19`; clic en los minutos `00`.
6. `await window.__fbC('15 de enero de 2027', '19', '00')`. Contesta «Tu reel está programado para…».

Facebook deja programar 29 días adelante.

Si una página cambió y el código no sirve, no forzarla: decirle a Bryan en una línea qué faltó.
