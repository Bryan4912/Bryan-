/* 4K de verdad: el video viene en pedazos (/v4/nombre.m3u8). iPhone y Mac lo tocan solos; los demás, con hls.js (Apache 2.0, Dailymotion). Si no puede o se traba, avisa para pasar al de 1080. */
window.V4K=(()=>{let L=null;const M='application/vnd.apple.mpegurl';
  const carga=()=>L||(L=new Promise((ok,no)=>{const s=document.createElement('script');s.src='/js/hls.min.js?v=f7e2119b';s.onload=()=>window.Hls&&window.Hls.isSupported()?ok(window.Hls):no();s.onerror=()=>{L=null;no()};document.head.append(s)}));
  const solo=v=>/^Apple/.test(navigator.vendor||'')&&!!v.canPlayType(M);
  const suelta=v=>{if(v._h){try{v._h.destroy()}catch(e){}v._h=null}clearTimeout(v._tr);v._tr=0;if(v._qt){v._qt();v._qt=null}};
  function pon(v,url,falla,desde){suelta(v);let hecho=0;const no=()=>{if(hecho)return;hecho=1;suelta(v);falla()};
    const esp=()=>{clearTimeout(v._tr);v._tr=setTimeout(()=>{if(!v.paused&&v.readyState<3)no()},v.currentTime>desde+1?7000:14000)},bien=()=>{clearTimeout(v._tr);v._tr=0};
    v.addEventListener('waiting',esp);for(const e of['playing','pause','seeking'])v.addEventListener(e,bien);v._qt=()=>{v.removeEventListener('waiting',esp);for(const e of['playing','pause','seeking'])v.removeEventListener(e,bien)};esp();
    if(solo(v)){v.onerror=no;v.src=url;if(desde)v.addEventListener('loadedmetadata',()=>{v.currentTime=desde},{once:true});return Promise.resolve()}
    v.onerror=null;v.removeAttribute('src');
    return carga().then(H=>{if(hecho)return;const h=v._h=new H({startPosition:desde||0,maxBufferLength:20,maxMaxBufferLength:40,maxBufferSize:7e7,backBufferLength:12,enableWorker:true,capLevelToPlayerSize:false});let r=0;
      h.on(H.Events.ERROR,(e,d)=>{if(!d.fatal)return;if(d.type===H.ErrorTypes.MEDIA_ERROR&&r++<1)h.recoverMediaError();else no()});h.loadSource(url);h.attachMedia(v)},no)}
  return{pon,suelta,carga:()=>{if(!solo(document.createElement('video')))carga().catch(()=>{})}}})();
