/* 30 dic: el cuadro lleva a «Crea tu propia IA» */(()=>{const f=document.getElementById('mf');if(f&&f.dataset.va){const v=e=>{e.preventDefault();e.stopImmediatePropagation();location.href=f.dataset.va};f.addEventListener('submit',v,true);const b=document.getElementById('prb');if(b)b.addEventListener('click',v,true)}})();
(()=>{// El chat de Diana en el celular en 3D (igual que en la portada; se arma con v27/pinta27.py)
const D=document,W=window,$=i=>D.getElementById(i),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,ancha=matchMedia('(min-width:900px)');
const E={[D.body.dataset.k]:W.DIANA};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),bon=s=>esc(s).replace(/\*([^*\n]+)\*/g,'<b>$1</b>'),esp=n=>new Promise(r=>setTimeout(r,n));
const API=W.BA_API||'https://app.baleads.app/demo/prueba',GIRO=['dental','estetica','medico','autos','escuela'],PAL='<svg viewBox="0 0 18 11" aria-hidden="true"><path d="m1 6 3 3.5L11 1.5M7 8.6l.9.9L15 1.5"/></svg>';
const ap=(h,m)=>((h+11)%12+1)+':'+String(m).padStart(2,'0')+(h<12?' a.m.':' p.m.'),ya=()=>{const d=new Date();return ap(d.getHours(),d.getMinutes())};
const ms=$('ms'),qs=$('qs'),x=$('x');let k=D.body.dataset.k||'dental',ses=0,va=0,H=[],S={},tA=0,toco=1;
const BA=W.BA={E,mio:null,k:()=>k,oye:[],av:(q,d)=>BA.oye.forEach(f=>f(q,d))};
const marca=()=>{if($('hn'))titulo(1);if(BA.dock)BA.dock()};
// el título lleva el nombre de su negocio; si es largo, se encoge para caber en su renglón
const titulo=an=>{const h=$('hn'),t=mio.n||'Tu '+E[k].h;if(h.textContent!==t){h.textContent=t;h.style.cssText='display:inline-block;white-space:nowrap';const r=h.parentNode.clientWidth/h.getBoundingClientRect().width;h.style.cssText=r<1?'font-size:'+Math.max(52,r*99|0)+'%':'';if(an){h.classList.remove('ca');void h.offsetWidth;h.classList.add('ca')}}};
// ---- el chat: se abre hasta que ponen su nombre y su precio (Bryan, 27 dic 2026: «quiero que lo usen hasta que configuren el de ellos»)
const APP='https://app.baleads.app',mio={n:'',p:0},pes=n=>'$'+n.toLocaleString('en-US');let conf=0,tE=0;
// a dónde llevan «Ármala gratis» y «Contratar»: con su negocio, su nombre y su precio ya puestos
const ligas=()=>{
  const e=E[k],c=k==='inmobiliaria',g=GIRO.includes(k)?k:'otro',q=new URLSearchParams();if(mio.n)q.set('n',mio.n);if(mio.p&&e.p[3]){q.set('s',e.p[3]);q.set('p',mio.p);q.set('d',e.p[2])}if(e.p[4]&&toco)q.set('q',e.p[4]);const h=toco&&String(q)?'#'+q:'';
  D.querySelectorAll('[data-arma]').forEach(a=>{a.href=c?($('pla')?'#pla':'/precios/'):APP+'/arma'+(toco?'/'+g:'')+h;const b=a.querySelector('b'),i=a.querySelector('small');if(b)b.textContent=c?'Ver los planes':'Ármala gratis';if(i)i.textContent=c?'con Diana, $2,500 al mes':'con tus precios'});
  D.querySelectorAll('[data-con]').forEach(a=>{a.href=APP+'/registro'+(c?'?plan=ia':toco?'?giro='+g+h:'')});
};
const baja=()=>{ms.scrollTop=ms.scrollHeight};
const pone=(yo,t,h,f,i)=>{const e=D.createElement('p');e.className='b nu'+(yo?' yo':'')+(f?' fo':'');e.innerHTML=(f?'<span class="fs">'+f.slice(0,3).map(u=>'<img src="'+esc(u)+'" alt="'+esc(t||'Foto de ejemplo')+'" width="480" height="360">').join('')+'</span>':i==null?bon(t):'<span data-i="'+i+'">'+tuyo(t)+'</span>')+'<small>'+(h||ya())+(yo?' '+PAL:'')+'</small>';ms.appendChild(e);baja();if(f)e.querySelectorAll('img').forEach(i=>i.onload=()=>baja())};
const nota=h=>{const e=D.createElement('div');e.className='nt nu';e.innerHTML=h;ms.appendChild(e);baja()};
const escribe=si=>{$('lin').textContent=si?'escribiendo…':'en línea';let w=$('w');if(si&&!w){w=D.createElement('div');w.id='w';w.className='b es3 nu';w.innerHTML='<i></i><i></i><i></i>';ms.appendChild(w);baja()}else if(!si&&w)w.remove()};
const quita=()=>{clearTimeout(tA);$('av').classList.add('no')};
const avisa=(t,a,b)=>{$('av1').textContent=t;$('av2').textContent=a||'';$('av3').textContent=b||'';$('av').classList.remove('no');clearTimeout(tA);if(innerWidth<1320)tA=setTimeout(quita,6500)};
const chips=L=>{qs.innerHTML=L.map(t=>'<button type="button">'+esc(t)+'</button>').join('');qs.scrollLeft=0;baja()};
const tuyo=t=>{let h=bon(t);if(mio.n)h=h.split(esc(E[k].n)).join('<span class="tu">'+esc(mio.n)+'</span>');if(mio.p)h=h.split(pes(E[k].p[1])).join('<span class="tu">'+pes(mio.p)+'</span>');return h};
const siglas=t=>{const L=t.replace(/[^\p{L}\p{N}\s]/gu,'').split(/\s+/).filter(w=>w&&!/^(de|del|la|las|el|los|y|dr|dra)$/i.test(w));return L.slice(0,2).map(w=>w[0]).join('').toUpperCase()||'BA'};
const rotulo=()=>{$('nom').textContent=mio.n||E[k].n;$('ini').textContent=mio.n?siglas(mio.n):E[k].i;if($('ht'))$('ht').textContent=mio.n?'Hoy en '+mio.n:'Hoy';if($('hn'))titulo();ligas();boton()};
// ---- lo que ponen: el nombre, el precio y el botón, que dice qué falta
const mn=$('mn'),mp=$('mp'),prb=$('prb'),fal=$('fal'),DEQ={inmobiliaria:'Precio de una casa',autos:'Precio de un carro'},DICE='Le escribes como si fueras tu cliente.';
const falta=()=>!toco?[0,'Primero escoge tu negocio.']:!mio.n?[mn,'Primero ponle el nombre de tu negocio.']:!mio.p?[mp,'Ahora ponle tu precio.']:0;
const boton=()=>{const l=!falta();prb.classList.toggle('li',l);prb.firstElementChild.textContent=conf?'Seguir la plática':l?'Probar '+mio.n:'Probarla'};
const pide=([i,t])=>{fal.textContent=t;fal.classList.add('fa');if(!i){if(BA.llama)BA.llama();return}const l=i.closest('label');l.classList.remove('fa');void l.offsetWidth;l.classList.add('fa');i.focus()};
const apaga=()=>{ses++;conf=va=0;H=[];S={};clearTimeout(tE);escribe(0);ms.innerHTML='';ms.classList.remove('ed');quita();qs.innerHTML='';x.value='';$('ev').disabled=false;D.documentElement.classList.remove('conf');BA.av('conf',0)};
const limpia=()=>{fal.textContent=DICE;$('mf').querySelectorAll('.fa').forEach(z=>z.classList.remove('fa'))},cambia=()=>{if(conf)apaga();limpia();rotulo()};
mn.oninput=()=>{const t=mn.value.replace(/\s+/g,' ').trim().slice(0,40);mio.n=t.length>1?t:'';cambia()};
mp.oninput=()=>{const v=+mp.value.replace(/\D/g,'').slice(0,8)||0;mp.value=v?v.toLocaleString('en-US'):'';mio.p=v;cambia()};
// ---- ya está configurado: se abre su plática. La primera respuesta ya trae su nombre y su precio
const PRI={restaurante:['Hola, ¿cuánto cuesta el menú infantil?','¡Buenas noches! Soy Diana, la asistente virtual de La Mesa Norteña. El menú infantil cuesta $120. ¿Te aparto una mesa?']};
const hola=t=>{const h=new Date().getHours();return t.replace('Buenas noches',h<5||h>18?'Buenas noches':h<12?'Buenos días':'Buenas tardes')};
const empieza=async()=>{
  apaga();const yo=++ses,e=E[k],[a,b]=(PRI[k]||e.c).slice(0,2).map(hola),va2=n=>quieto?1:esp(n);conf=va=1;H=[{de:'yo',t:a},{de:'ia',t:BA.texto(b)}];ms.classList.add('on');$('av').classList.add('on');$('ev').disabled=true;D.documentElement.classList.add('conf');boton();BA.av('conf',1);
  await va2(420);if(yo!==ses)return;pone(1,a);await va2(480);if(yo!==ses)return;escribe(1);await va2(1250);if(yo!==ses)return;escribe(0);pone(0,b,'',0,1);ms.classList.add('ed');tE=setTimeout(()=>ms.classList.remove('ed'),2600);
  if(e.f){await va2(500);if(yo!==ses)return;pone(0,'','',['/img/demo/'+e.f+'.webp'])}
  await va2(1100);if(yo!==ses)return;nota('Ahora escríbele tú, como si fueras tu cliente.<br>Ya trae tu nombre y tu precio; lo demás es de ejemplo.');chips(e.q);va=0;$('ev').disabled=false;if(ancha.matches)x.focus({preventScroll:true});
};
// el consultorio de ejemplo trae una promoción de la limpieza a $450: si ya pusieron su precio, vale el de ellos (en la app ya está listo dist/worker98_s.js; cuando se publique, esto sobra)
const suyo2=t=>{if(k!=='dental'||!mio.p||mio.p===450||!/\$\s?450\b/.test(t))return t;const p=pes(mio.p),r=t.replace(/([.!?\n])\s+/g,'$1|').replace(/\s+([¿¡])/g,'|$1').split('|').map(z=>{if(!/\$\s?450\b/.test(z))return z;const y=z.split(/\s*[,;:]\s*|\s+(?=pero|aunque)/).filter(w=>!/\$\s?450\b|promoci|este mes/i.test(w)).join(', ');return y.includes(p)?y.replace(/[.!?,\s]*$/,'.'):''}).filter(Boolean).join(' ').trim();return r.includes(p)?r:'La limpieza cuesta '+p+'. '+(r||'¿Te aparto tu lugar?')};
const prueba=()=>{const f=falta();if(f){pide(f);return}if(D.activeElement)D.activeElement.blur();if(!conf)empieza();abre()};
$('mf').onsubmit=e=>{e.preventDefault();prueba()};
const manda=async t=>{
  t=String(t||'').trim();if(!t||va||!conf)return;va=1;x.value='';$('ev').disabled=true;
  const yo=ses;pone(1,t);H.push({de:'yo',t});H=H.slice(-24);const w=setTimeout(()=>{if(va&&yo===ses)escribe(1)},350);let r;
  try{const q=await fetch(API,{method:'POST',headers:{'content-type':'text/plain;charset=UTF-8'},body:JSON.stringify({k,hist:H,dat:S.dat,cita:S.cita,cs:S.cs,mi:mio})});r=await q.json()}catch(e){r={error:'Se me fue la señal. ¿Me lo escribes otra vez?'}}
  clearTimeout(w);if(yo!==ses)return;escribe(0);
  if(!r||!r.ok){H.pop();nota(esc((r&&r.error)||'Intenta otra vez.')+(r&&r.tope?' <a data-arma href="'+APP+'/arma">Ármala gratis</a>':''));if(!(r&&r.tope))x.value=t}
  else{
    const an=S.cita;S={dat:r.dat||{},cita:r.cita||'',cs:r.cs||''};const L=(r.ms||[]).map(m=>({...m,t:suyo2(m.t||'')}));
    for(let i=0;i<L.length;i++){if(i){escribe(1);await esp(Math.min(1300,420+L[i].t.length*6));if(yo!==ses)return;escribe(0)}const f=L[i].m==='fotos'&&L[i].f&&L[i].f.length?L[i].f:0;pone(0,L[i].t,'',f);H.push({de:'ia',t:L[i].t,m:L[i].m})}
    for(const a of r.av||[]){await esp(600);if(yo!==ses)return;const l=a.l||[],nb=S.dat.nombre&&/cita|mesa|clase|visita/i.test(a.t)?String(S.dat.nombre).split(' ')[0]+' · ':'';avisa(a.t,nb+String(l[0]||'').replace(/^([^\s,]{3})[^\s,]*,? (\d+) de ([a-z]{3})[a-z]*/i,'$1 $2 $3'),l[1])}
    if(S.cita&&!an){await esp(quieto?0:900);if(yo!==ses)return;nota('Cita apartada, y tú sin tocar el teléfono.<br><a data-arma href="#">'+(k==='inmobiliaria'?'Ver los planes':'Ármala gratis')+'</a><a data-con href="#">Contratar</a>');ligas()}
    chips(S.cita?['¿Dónde están?','Quiero cambiar mi cita','Gracias']:H.filter(h=>h.de==='yo').length<3?E[k].q.filter(z=>z!==t).concat('Quiero una cita'):['Quiero una cita','Mañana en la tarde','¿Dónde están?'])
  }
  va=0;$('ev').disabled=false;baja();
};
$('fo').onsubmit=e=>{e.preventDefault();manda(x.value)};
qs.onclick=e=>{const b=e.target.closest('button');if(b)manda(b.textContent)};
BA.mio=mio;BA.texto=t=>{let h=String(t);if(mio.n)h=h.split(E[k].n).join(mio.n);if(mio.p)h=h.split(pes(E[k].p[1])).join(pes(mio.p));return h};BA.siglas=()=>mio.n?siglas(mio.n):E[k].i;BA.pes=pes;BA.conf=()=>conf;BA.que=()=>toco?DEQ[k]||E[k].p[0]:'Tu precio';BA.giro=()=>{if(!toco)return'';const a=$('dk')&&$('dk').querySelector('[data-k="'+k+'"]'),t=a?a.dataset.t:E[k].h;return t[0].toUpperCase()+t.slice(1)};BA.prueba=()=>prueba();
D.querySelectorAll('[data-ya]').forEach(a=>a.onclick=e=>{e.preventDefault();$('mf').scrollIntoView({block:'center',behavior:quieto?'auto':'smooth'});setTimeout(prueba,quieto?0:650)});
// ---- todo cambia con el negocio
const negocio=g=>{const e=E[k];apaga();if(!g){mio.p=0;mp.value=''}limpia();$('ml').textContent=BA.que();mp.placeholder=e.p[1].toLocaleString('en-US');rotulo();if($('pla'))$('pla').hidden=k!=='inmobiliaria';BA.av('negocio')};
BA.pon=q=>{const g=!toco;k=q;toco=1;negocio(g);marca()}; // si ya habían puesto su precio antes de escoger, se queda
// ---- la página se convierte en su negocio: color, para quién es, cómo le ayuda, su video, su precio y sus preguntas (js/negocios.json, lo arma negocios27.py)
let N12=0;const trae=()=>N12||(N12=fetch('/js/negocios.json?v=05cccf62').then(r=>r.json()).catch(()=>{N12=0;return null}));
const suyo=()=>{D.querySelectorAll('[data-n]').forEach(z=>z.textContent=mio.n||E[k].n);D.querySelectorAll('[data-p]').forEach(z=>z.textContent=pes(mio.p||E[k].p[1]))};mn.addEventListener('input',suyo);mp.addEventListener('input',suyo);
const aviva=()=>{const L=D.querySelectorAll('.zt:not(.ve)');if(!('IntersectionObserver' in W)){L.forEach(z=>z.classList.add('ve'));return}const o=new IntersectionObserver(Q=>Q.forEach(q=>{if(q.isIntersecting){q.target.classList.add('ve');o.unobserve(q.target)}}),{threshold:.28});L.forEach(z=>o.observe(z))};
let fo=0;const TAM='(min-resolution:1.9dppx) 1500px, 900px',ponle=(i,f)=>{i.sizes=TAM;i.srcset=f[1]+' 1920w, '+f[0]+' 3840w';i.src=f[1]},sinfoto=()=>!ancha.matches||D.documentElement.classList.contains('v3');
const foto=()=>{const i=fo&&!sinfoto()&&$('h1')&&$('h1').querySelector('img');if(!i||i.dataset.f===fo[0])return;i.dataset.f=fo[0];ponle(i,fo);return Promise.race([i.decode().catch(()=>{}),new Promise(r=>setTimeout(r,800))])},pre=q=>{if(!sinfoto())trae().then(J=>{const f=J&&J[q]&&J[q].s;if(f&&!f.ya){f.ya=new Image;ponle(f.ya,f)}})};
const cambiate=(q,n)=>{fo=n.s;const R=D.documentElement;R.dataset.neg=q;R.style.setProperty('--ac',n.c);$('su').innerHTML=n.su;$('ay').innerHTML=n.ay;$('fa').innerHTML=n.fa;$('vt').textContent=n.v?n.v.t:'Conócela en un minuto.';if(BA.video)BA.video(n.v);const c=q==='inmobiliaria';$('nu').textContent=c?'$990':'$2,500';$('nus').textContent=c?'al mes el plan Básico, sin Diana y ya con IVA. Con Diana, $2,500. Completo, $3,490':'al mes, ya con IVA';D.title=n.t;BA.pon(q);suyo();aviva();try{history.replaceState(history.state,'','?negocio='+q+location.hash)}catch(e){}return foto()};
BA.convierte=async(q,x,y,ya)=>{const n=(await trae()||{})[q];if(!n){location.href=E[q]?$('dk').querySelector('[data-k="'+q+'"]').href:'/negocios/';return}
  const R=D.documentElement,w=innerWidth,h=innerHeight,r=Math.ceil(Math.hypot(Math.max(x,w-x),Math.max(y,h-y)))+30;R.style.setProperty('--vx',x+'px');R.style.setProperty('--vy',y+'px');R.style.setProperty('--vr',r+'px');
  const aro=()=>{D.querySelectorAll('.aro').forEach(z=>z.remove());const a=D.createElement('i');a.className='aro';a.setAttribute('aria-hidden','true');D.body.append(a);a.onanimationend=()=>a.remove()};
  if(ya||quieto||!D.startViewTransition||D.body.classList.contains('plat')){cambiate(q,n);if(!ya&&!quieto)aro();return}
  const t=D.startViewTransition(()=>cambiate(q,n));t.ready.then(aro,()=>{})};
// ---- los doce dibujos: se levantan con el dedo o con el cursor
{const dk=$('dk');if(dk){const B=[...dk.children],N=B.length,IC=B.map(b=>b.firstElementChild),dl=$('dl'),caj=$('do'),a=new Float64Array(N),cx=[],alt=[],bo=[];let an=0,p=null,raf=0,ult=0,ola=-9,usado=0,dedo=0,p0=0,des=0,pk=-1;
  const G=(d,s)=>Math.exp(-d*d/(s*s)),lim=(v,m,M)=>Math.max(m,Math.min(M,v)),sig=()=>{if(!raf){raf=requestAnimationFrame(t=>{ult=t-16;paso(t)})}};
  const paso=t=>{raf=0;const dt=Math.min(.05,(t-ult)/1000);ult=t;const gr=ancha.matches,A=gr?.95:1.55,s=gr?1.3:1.2,e=toco?B.findIndex(b=>b.dataset.k===k):-1,c=an/N;let mueve=0,sum=0;
    if(ola>-3){ola+=dt*8;mueve=1;if(ola>N+2)ola=-9}
    for(let i=0;i<N;i++){let z=p!=null?G(i-p,s):i===e?.74:e>=0?.16*G(i-e,1.1):0;if(ola>-3)z=Math.max(z,(gr?.6:.86)*G(i-ola,1.15));const d=z-a[i];a[i]+=d*(1-Math.exp(-dt*(d>0?19:11)));if(Math.abs(d)>.003)mueve=1;else a[i]=z;sum+=a[i]}
    const u=an/(N+A*sum);let x=0;for(let i=0;i<N;i++){const w=u*(1+A*a[i]),y=a[i]*c*.36;cx[i]=x+w/2;alt[i]=w*.97+y;x+=w;bo[i]=x;IC[i].style.transform='translate('+(cx[i]-(i+.5)*c).toFixed(2)+'px,'+(-y).toFixed(2)+'px) perspective(700px) rotateY('+((p!=null?lim(p-i,-1,1)*26:Math.sin((i-ola)*1.1)*18)*a[i]).toFixed(1)+'deg) scale('+(w/c/2.2).toFixed(4)+')';IC[i].style.zIndex=Math.round(a[i]*20)}
    const n=p!=null?lim(Math.round(p),0,N-1):e;caj.classList.toggle('el',n>=0);if(n>=0){const tt=B[n].dataset.t;if(dl.textContent!==tt){dl.textContent=tt;if(usado)pre(B[n].dataset.k)}const m=dl.offsetWidth/2;dl.style.transform='translate('+(lim(cx[n],m,an-m)-m).toFixed(1)+'px,'+(-alt[n]-7).toFixed(1)+'px)'}
    if(mueve){raf=requestAnimationFrame(paso)}};
  BA.llama=()=>{if(!quieto)ola=-2;sig();caj.classList.remove('fa');void caj.offsetWidth;caj.classList.add('fa');const r=caj.getBoundingClientRect();if(r.top<70)scrollBy({top:r.top-96,behavior:quieto?'auto':'smooth'})};
  const mide=()=>{an=dk.clientWidth;sig()};mide();new ResizeObserver(mide).observe(dk);BA.dock=sig;
  const en=ev=>ev.clientX-dk.getBoundingClientRect().left,idx=ev=>lim(en(ev)/(an/N)-.5+des*Math.max(0,1-Math.abs(ev.clientX-p0)/(an/N*1.6)),-.4,N-.6),suelta=()=>{p=null;dedo=des=0;sig()};
  // cuando hay un dibujo levantado, los de al lado se corren: el dedo escoge el que está viendo, no el que iría en ese lugar
  const pisa=ev=>{p0=ev.clientX;des=0;const x=en(ev),i=bo.findIndex(b=>x<b);if(i>=0)des=lim(i-idx(ev),-1.4,1.4)};
  const elige=i=>{usado=1;caj.classList.remove('fa');const r=dk.getBoundingClientRect(),q=B[i].dataset.k,X=r.left+(cx[i]||0),Y=r.bottom-(alt[i]||30)*.62;p=null;BA.convierte(q,X,Y)};
  const usa=()=>{if(!usado){usado=1;ola=-9}trae()};dk.addEventListener('pointerdown',ev=>{usa();dedo=ev.pointerType!=='mouse'?1:0;if(dedo||p==null)pisa(ev);p=idx(ev);pk=lim(Math.round(p),0,N-1);sig();if(dedo){try{dk.setPointerCapture(ev.pointerId)}catch(e){}}});
  dk.addEventListener('pointermove',ev=>{if(ev.pointerType==='mouse'||dedo){usa();if(p==null)pisa(ev);p=idx(ev);sig()}});
  dk.addEventListener('pointerleave',ev=>{if(ev.pointerType==='mouse')suelta()});dk.addEventListener('pointercancel',suelta);
  let hecho=0;dk.addEventListener('pointerup',ev=>{if(dedo){const i=lim(Math.round(idx(ev)),0,N-1);suelta();hecho=Date.now();elige(i)}});
  dk.addEventListener('click',ev=>{if(ev.metaKey||ev.ctrlKey||ev.shiftKey)return;ev.preventDefault();if(Date.now()-hecho<700)return;const i=ev.detail&&pk>=0?pk:Math.max(0,B.indexOf(ev.target.closest('a')));pk=-1;elige(i)});
  B.forEach((b,i)=>{b.onfocus=()=>{if(b.matches(':focus-visible')){p=i;sig()}};b.onblur=()=>{if(!dedo)suelta()};b.ondragstart=()=>false});
  // al llegar se levantan uno por uno, como en el anuncio, hasta que alguien los toca
  let ve=0;new IntersectionObserver(L=>{ve=L[0].isIntersecting}).observe(dk);if(!quieto){const va=()=>{if(ve&&!usado&&!toco&&!D.hidden){ola=-2;sig()}};setTimeout(va,900);const r=setInterval(()=>{if(usado||toco)clearInterval(r);else va()},6500)}
  (W.requestIdleCallback||setTimeout)(trae,{timeout:3500})}}
aviva();
// ---- en el celular, escribirle llena la pantalla
const vv=W.visualViewport,aj=()=>{const s=D.documentElement.style;s.setProperty('--vv',vv.height+'px');s.setProperty('--vt',vv.offsetTop+'px');baja()};
const abre=()=>{if(ancha.matches){x.focus();return}if(D.body.classList.contains('plat'))return;D.body.classList.add('plat');if(vv){aj();vv.addEventListener('resize',aj);vv.addEventListener('scroll',aj)}try{history.pushState({plat:1},'')}catch(e){}baja();BA.av('plat',1)};
const cierra=v=>{if(!D.body.classList.contains('plat'))return;D.body.classList.remove('plat');if(vv){vv.removeEventListener('resize',aj);vv.removeEventListener('scroll',aj)}x.blur();if(v!==1&&history.state&&history.state.plat)history.back();BA.av('plat',0)};
BA.abre=prueba;addEventListener('popstate',()=>cierra(1));$('cie').onclick=cierra;addEventListener('keydown',e=>{if(e.key==='Escape')cierra()});
const son=()=>{const h=ya();if($('aho'))$('aho').textContent=(/^1:/.test(h)?'Es la ':'Son las ')+h.replace(' ','\u00a0')+' y Diana está contestando.'};son();setInterval(son,2e4);
{const q=new URLSearchParams(location.search).get('negocio');if(q&&E[q]){k=q;toco=1;negocio();marca();if($('ay'))BA.convierte(q,innerWidth/2,innerHeight/2,1)}}
mn.value='';mp.value='';boton();ligas();
// mientras se ve «Probarla», ese es el botón de color; los de abajo se quedan oscuros
if('IntersectionObserver' in W)new IntersectionObserver(L=>D.documentElement.classList.toggle('prv',L[0].isIntersecting),{rootMargin:'0px 0px -84px'}).observe(prb);
// en el celular, que el teclado no tape el botón
if(vv)[mn,mp].forEach(i=>i.addEventListener('focus',()=>{if(!ancha.matches)setTimeout(()=>{const r=prb.getBoundingClientRect(),b=vv.offsetTop+vv.height-14;if(D.activeElement===i&&r.bottom>b)scrollBy({top:r.bottom-b,behavior:'smooth'})},420)}));
// ---- el celular en 3D llega después de que la página ya se puede usar
// (si la computadora no tiene con qué dibujarlo rápido, se queda la plática normal)
{let ya=0,g=0;const no=()=>{D.documentElement.classList.remove('ent','p3','v3');foto()};try{const c=D.createElement('canvas');g=D.documentElement.classList.contains('p3')&&c.getContext('webgl2',{failIfMajorPerformanceCaveat:!W.BA3D});if(g){const i=g.getExtension('WEBGL_debug_renderer_info'),q=String(g.getParameter(i?i.UNMASKED_RENDERER_WEBGL:g.RENDERER)),l=g.getExtension('WEBGL_lose_context');if(l)l.loseContext();if(!W.BA3D&&/swiftshader|llvmpipe|softpipe|basic render/i.test(q))g=0}}catch(e){}if(!g)no();
const va3=()=>{if(ya||!g)return;ya=1;import('/js/celular.js?v=c6ef04d1').then(m=>m.monta(BA)).catch(no)};
ancha.addEventListener('change',()=>{if(!ancha.matches)no()});
if(D.readyState==='complete')va3();else addEventListener('load',va3);setTimeout(va3,2500)}
// ---- el anuncio: corre solo y callado cuando se ve; con el botón empieza desde el principio y con sonido
{const v=$('vi');if(v){const m=$('vm'),b=$('vs'),u=$('vu'),tx=b.querySelector('span'),ic=b.querySelector('path');let so=0,car=0,ve=0;const BOC=ic.getAttribute('d');
let fino=1;const T4='video/mp4; codecs="avc1.640033"';try{navigator.mediaCapabilities.decodingInfo({type:'file',video:{contentType:T4,width:ancha.matches?3840:2160,height:ancha.matches?2160:3840,bitrate:3e6,framerate:30}}).then(r=>{fino=r.smooth},()=>{})}catch(e){}
const V0={...v.dataset,pv:v.getAttribute('poster')};BA.video=n=>{const q=n||V0,ver=ancha.matches&&!q.h4&&!q.h;so=0;v.pause();if(window.V4K)V4K.suelta(v);v.muted=true;v.loop=true;for(const z of['v4','v','h4','h','ph'])if(q[z])v.dataset[z]=q[z];else delete v.dataset[z];m.classList.toggle('ver',ver);m.classList.remove('ch');v.onerror=null;v.removeAttribute('src');v.poster=ancha.matches&&!ver?q.ph:q.pv;v.load();car=0;u.style.transform='scaleX(0)';bot();if(ve||cer)pon();if(ve&&!quieto)anda()};let cer=0;
const pon=()=>{if(car)return;car=1;const f=ancha.matches&&(v.dataset.h4||v.dataset.h)?'h':'v',c=navigator.connection,u4=v.dataset[f+'4'],len=c&&(c.saveData||/^(slow-)?[23]g$/.test(c.effectiveType||''));if(f==='h')v.poster=v.dataset.ph; // en 4K; si el celular no puede o casi no hay internet, el de 1080
if(u4&&fino&&!len&&v.canPlayType(T4)){v.onerror=()=>{v.onerror=null;v.src=v.dataset[f];if(so||ve)anda()};if(/\.m3u8/.test(u4)){const z=()=>V4K.pon(v,u4,()=>{v.src=v.dataset[f];if(so||ve)anda()},0).then(()=>{if(so||ve){const p=v.play();if(p)p.catch(()=>{})}});if(window.V4K)z();else{const s=D.createElement('script');s.src='/js/v4k.js?v=6496f562';s.onload=z;s.onerror=()=>{v.src=v.dataset[f]};D.head.append(s)}}else v.src=u4}else v.src=v.dataset[f]},anda=()=>{pon();const p=v.play();if(p)p.catch(()=>{})};
let tc=0;const bot=()=>{const p=so&&!v.paused;clearTimeout(tc);if(so)m.classList.remove('ch');else if(!v.paused)tc=setTimeout(()=>m.classList.add('ch'),3000);m.classList.toggle('oye',!!p);ic.setAttribute('d',p?'M6.5 4h4v16h-4zM13.5 4h4v16h-4z':so?'M6 3.5v17L20.5 12z':BOC);tx.textContent=p?'Pausa':so?'Seguir':'Con sonido'};
const calla=()=>{so=0;v.muted=true;v.loop=true;bot()};
m.onclick=()=>{pon();if(!so){so=1;v.muted=false;v.loop=false;try{v.currentTime=0}catch(e){}anda()}else if(v.paused)anda();else v.pause();bot()};
D.querySelectorAll('[href="#video"]').forEach(a=>a.onclick=e=>{e.preventDefault();m.scrollIntoView({block:'center',behavior:quieto?'auto':'smooth'});if(!so||v.paused)m.onclick()});
v.onplay=v.onpause=bot;v.onended=()=>{calla();if(ve)anda()};v.ontimeupdate=()=>{if(v.duration)u.style.transform='scaleX('+v.currentTime/v.duration+')'};
if(ancha.matches)v.poster=v.dataset.ph;
new IntersectionObserver(L=>{cer=L[0].isIntersecting;if(cer)pon()},{rootMargin:'500px'}).observe(m);
new IntersectionObserver(L=>{ve=L[0].isIntersecting;if(ve){if(!quieto||so)anda()}else v.pause()},{threshold:.3}).observe(m)}}

})();

;(()=>{const f=document.getElementById('mf'),b=document.querySelector('#prb span');if(f&&f.dataset.va&&b){const p=()=>{if(b.textContent!=='Crear mi propia IA')b.textContent='Crear mi propia IA'};p();new MutationObserver(p).observe(b,{childList:true,characterData:true,subtree:true})}})();
