var wh=0,kl=1,Ah=2;var ss=1,Eh=2,ks=3,Bi=0,mn=1,Nn=2,rs=0,Gs=1,Dn=2,Gl=3,Vl=4,Rh=5;var as=100,Ch=101,Ih=102,Ph=103,Lh=104,Nh=200,Dh=201,Uh=202,Fh=203,Hl=204,Wl=205,Oh=206,Bh=207,zh=208,kh=209,Gh=210,Vh=211,Hh=212,Wh=213,Xh=214,Ta=0,wa=1,Aa=2,ws=3,Ea=4,Ra=5,Ca=6,Ia=7,Xl=0,qh=1,Yh=2,oi=0,ql=1,Yl=2,Zl=3,Lr=4,Jl=5,$l=6,Kl=7;var jl=300,bi=301,zi=302,Nr=303,Dr=304,As=1e3,ti=1001,Pa=1002,Pt=1003,ao=1004;var Ql=1005;var fn=1006,Zh=1007;var Ti=1008;var gn=1009,ec=1010,tc=1011,Vs=1012,oo=1013,Yn=1014,_n=1015,Zn=1016,lo=1017,co=1018,os=1020,nc=35902,ic=35899,sc=1021,rc=1022,Jn=1023,ni=1026,li=1027,ho=1028,uo=1029,ki=1030,fo=1031;var po=1033,Ur=33776,Fr=33777,Or=33778,Br=33779,mo=35840,go=35841,_o=35842,xo=35843,vo=36196,yo=37492,So=37496,Mo=37488,bo=37489,zr=37490,To=37491,wo=37808,Ao=37809,Eo=37810,Ro=37811,Co=37812,Io=37813,Po=37814,Lo=37815,No=37816,Do=37817,Uo=37818,Fo=37819,Oo=37820,Bo=37821,zo=36492,ko=36494,Go=36495,Vo=36283,Ho=36284,kr=36285,Wo=36286;var or=2300,La=2301,Ma=2302,Cl=2303,Il=2400,Pl=2401,Ll=2402;var Jh=3200;var Xo=0,$h=1,An="",Zt="srgb",lr="srgb-linear",cr="linear",gt="srgb";var ba=7680;var Kh=519,jh=512,Qh=513,eu=514,ac=515,tu=516,nu=517,oc=518,lc=519,iu=35044;var cc="300 es",Cn=2e3,Es=2001;function pd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var md={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(md.Float16Array=Float16Array);function gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function su(){let i=hr("canvas");return i.style.display="block",i}var Hc={},Rs=null;function hc(...i){let e="THREE."+i.shift();Rs?Rs("log",e,...i):console.log(e,...i)}function ru(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=ru(i);let e="THREE."+i.shift();if(Rs)Rs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=ru(i);let e="THREE."+i.shift();if(Rs)Rs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function In(...i){let e=i.join(" ");e in Hc||(Hc[e]=!0,Ze(...i))}function au(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ou={[Ta]:Ta,[Aa]:Ca,[Ea]:Ea,[ws]:Ra,[wa]:wa,[Ca]:Aa,[Ia]:Ia,[Ra]:ws},ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nl=Math.PI/180,Na=180/Math.PI;function Hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function _d(i,e){return(i%e+e)%e}function il(i,e,t){return(1-t)*i+t*e}function qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function vd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _c=class _c{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_c.prototype.isVector2=!0;var be=_c,Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],g=n[s+3],p=r[a+0],_=r[a+1],v=r[a+2],x=r[a+3];if(g!==x||l!==p||c!==_||d!==v){let f=l*p+c*_+d*v+g*x;f<0&&(p=-p,_=-_,v=-v,x=-x,f=-f);let u=1-o;if(f<.9995){let w=Math.acos(f),T=Math.sin(w);u=Math.sin(u*w)/T,o=Math.sin(o*w)/T,l=l*u+p*o,c=c*u+_*o,d=d*u+v*o,g=g*u+x*o}else{l=l*u+p*o,c=c*u+_*o,d=d*u+v*o,g=g*u+x*o;let w=1/Math.sqrt(l*l+c*c+d*d+g*g);l*=w,c*=w,d*=w,g*=w}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],g=r[a],p=r[a+1],_=r[a+2],v=r[a+3];return e[t]=o*v+d*g+l*_-c*p,e[t+1]=l*v+d*p+c*g-o*_,e[t+2]=c*v+d*_+o*p-l*g,e[t+3]=d*v-o*g-l*p-c*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),g=o(r/2),p=l(n/2),_=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=p*d*g+c*_*v,this._y=c*_*g-p*d*v,this._z=c*d*v+p*_*g,this._w=c*d*g-p*_*v;break;case"YXZ":this._x=p*d*g+c*_*v,this._y=c*_*g-p*d*v,this._z=c*d*v-p*_*g,this._w=c*d*g+p*_*v;break;case"ZXY":this._x=p*d*g-c*_*v,this._y=c*_*g+p*d*v,this._z=c*d*v+p*_*g,this._w=c*d*g-p*_*v;break;case"ZYX":this._x=p*d*g-c*_*v,this._y=c*_*g+p*d*v,this._z=c*d*v-p*_*g,this._w=c*d*g+p*_*v;break;case"YZX":this._x=p*d*g+c*_*v,this._y=c*_*g+p*d*v,this._z=c*d*v-p*_*g,this._w=c*d*g-p*_*v;break;case"XZY":this._x=p*d*g-c*_*v,this._y=c*_*g-p*d*v,this._z=c*d*v+p*_*g,this._w=c*d*g+p*_*v;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],g=t[10],p=n+o+g;if(p>0){let _=.5/Math.sqrt(p+1);this._w=.25/_,this._x=(d-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(n>o&&n>g){let _=2*Math.sqrt(1+n-o-g);this._w=(d-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>g){let _=2*Math.sqrt(1+o-n-g);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+d)/_}else{let _=2*Math.sqrt(1+g-n-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+d)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xc=class xc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+l*c+a*g-o*d,this.y=n+l*d+o*c-r*g,this.z=s+l*g+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xc.prototype.isVector3=!0;var H=xc,sl=new H,Wc=new Jt,vc=class vc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],g=n[7],p=n[2],_=n[5],v=n[8],x=s[0],f=s[3],u=s[6],w=s[1],T=s[4],m=s[7],y=s[2],S=s[5],h=s[8];return r[0]=a*x+o*w+l*y,r[3]=a*f+o*T+l*S,r[6]=a*u+o*m+l*h,r[1]=c*x+d*w+g*y,r[4]=c*f+d*T+g*S,r[7]=c*u+d*m+g*h,r[2]=p*x+_*w+v*y,r[5]=p*f+_*T+v*S,r[8]=p*u+_*m+v*h,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],g=d*a-o*c,p=o*l-d*r,_=c*r-a*l,v=t*g+n*p+s*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=g*x,e[1]=(s*c-d*n)*x,e[2]=(o*n-s*a)*x,e[3]=p*x,e[4]=(d*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=_*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rl.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vc.prototype.isMatrix3=!0;var $e=vc,rl=new $e,Xc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===An?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:e,whitePoint:n,transfer:cr,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var ot=yd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,Da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hs===void 0&&(hs=hr("canvas")),hs.width=e.width,hs.height=e.height;let s=hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sd=0,Cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(al(s[a].image)):r.push(al(s[a]))}else r=al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Md=0,ol=new H,pn=class i extends ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=fn,a=Ti,o=Jn,l=gn,c=i.DEFAULT_ANISOTROPY,d=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Hs(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case As:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case As:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=jl;pn.DEFAULT_ANISOTROPY=1;var yc=class yc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],g=l[8],p=l[1],_=l[5],v=l[9],x=l[2],f=l[6],u=l[10];if(Math.abs(d-p)<.01&&Math.abs(g-x)<.01&&Math.abs(v-f)<.01){if(Math.abs(d+p)<.1&&Math.abs(g+x)<.1&&Math.abs(v+f)<.1&&Math.abs(c+_+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,m=(_+1)/2,y=(u+1)/2,S=(d+p)/4,h=(g+x)/4,M=(v+f)/4;return T>m&&T>y?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=h/n):m>y?m<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(m),n=S/s,r=M/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=h/r,s=M/r),this.set(n,s,r,t),this}let w=Math.sqrt((f-v)*(f-v)+(g-x)*(g-x)+(p-d)*(p-d));return Math.abs(w)<.001&&(w=1),this.x=(f-v)/w,this.y=(g-x)/w,this.z=(p-d)/w,this.w=Math.acos((c+_+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yc.prototype.isVector4=!0;var St=yc,Ua=class extends ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ro=class ro{constructor(e,t,n,s,r,a,o,l,c,d,g,p,_,v,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,g,p,_,v,x,f)}set(e,t,n,s,r,a,o,l,c,d,g,p,_,v,x,f){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=d,u[10]=g,u[14]=p,u[3]=_,u[7]=v,u[11]=x,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/us.setFromMatrixColumn(e,0).length(),r=1/us.setFromMatrixColumn(e,1).length(),a=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let p=a*d,_=a*g,v=o*d,x=o*g;t[0]=l*d,t[4]=-l*g,t[8]=c,t[1]=_+v*c,t[5]=p-x*c,t[9]=-o*l,t[2]=x-p*c,t[6]=v+_*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*d,_=l*g,v=c*d,x=c*g;t[0]=p+x*o,t[4]=v*o-_,t[8]=a*c,t[1]=a*g,t[5]=a*d,t[9]=-o,t[2]=_*o-v,t[6]=x+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*d,_=l*g,v=c*d,x=c*g;t[0]=p-x*o,t[4]=-a*g,t[8]=v+_*o,t[1]=_+v*o,t[5]=a*d,t[9]=x-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*d,_=a*g,v=o*d,x=o*g;t[0]=l*d,t[4]=v*c-_,t[8]=p*c+x,t[1]=l*g,t[5]=x*c+p,t[9]=_*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,_=a*c,v=o*l,x=o*c;t[0]=l*d,t[4]=x-p*g,t[8]=v*g+_,t[1]=g,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=_*g+v,t[10]=p-x*g}else if(e.order==="XZY"){let p=a*l,_=a*c,v=o*l,x=o*c;t[0]=l*d,t[4]=-g,t[8]=c*d,t[1]=p*g+x,t[5]=a*d,t[9]=_*g-v,t[2]=v*g-_,t[6]=o*d,t[10]=x*g+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bd,e,Td)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ri.crossVectors(n,xn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ri.crossVectors(n,xn)),Ri.normalize(),Zr.crossVectors(xn,Ri),s[0]=Ri.x,s[4]=Zr.x,s[8]=xn.x,s[1]=Ri.y,s[5]=Zr.y,s[9]=xn.y,s[2]=Ri.z,s[6]=Zr.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],g=n[5],p=n[9],_=n[13],v=n[2],x=n[6],f=n[10],u=n[14],w=n[3],T=n[7],m=n[11],y=n[15],S=s[0],h=s[4],M=s[8],C=s[12],R=s[1],L=s[5],U=s[9],N=s[13],P=s[2],D=s[6],Z=s[10],O=s[14],Y=s[3],q=s[7],ae=s[11],Q=s[15];return r[0]=a*S+o*R+l*P+c*Y,r[4]=a*h+o*L+l*D+c*q,r[8]=a*M+o*U+l*Z+c*ae,r[12]=a*C+o*N+l*O+c*Q,r[1]=d*S+g*R+p*P+_*Y,r[5]=d*h+g*L+p*D+_*q,r[9]=d*M+g*U+p*Z+_*ae,r[13]=d*C+g*N+p*O+_*Q,r[2]=v*S+x*R+f*P+u*Y,r[6]=v*h+x*L+f*D+u*q,r[10]=v*M+x*U+f*Z+u*ae,r[14]=v*C+x*N+f*O+u*Q,r[3]=w*S+T*R+m*P+y*Y,r[7]=w*h+T*L+m*D+y*q,r[11]=w*M+T*U+m*Z+y*ae,r[15]=w*C+T*N+m*O+y*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],g=e[6],p=e[10],_=e[14],v=e[3],x=e[7],f=e[11],u=e[15],w=l*_-c*p,T=o*_-c*g,m=o*p-l*g,y=a*_-c*d,S=a*p-l*d,h=a*g-o*d;return t*(x*w-f*T+u*m)-n*(v*w-f*y+u*S)+s*(v*T-x*y+u*h)-r*(v*m-x*S+f*h)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],g=e[9],p=e[10],_=e[11],v=e[12],x=e[13],f=e[14],u=e[15],w=t*o-n*a,T=t*l-s*a,m=t*c-r*a,y=n*l-s*o,S=n*c-r*o,h=s*c-r*l,M=d*x-g*v,C=d*f-p*v,R=d*u-_*v,L=g*f-p*x,U=g*u-_*x,N=p*u-_*f,P=w*N-T*U+m*L+y*R-S*C+h*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return e[0]=(o*N-l*U+c*L)*D,e[1]=(s*U-n*N-r*L)*D,e[2]=(x*h-f*S+u*y)*D,e[3]=(p*S-g*h-_*y)*D,e[4]=(l*R-a*N-c*C)*D,e[5]=(t*N-s*R+r*C)*D,e[6]=(f*m-v*h-u*T)*D,e[7]=(d*h-p*m+_*T)*D,e[8]=(a*U-o*R+c*M)*D,e[9]=(n*R-t*U-r*M)*D,e[10]=(v*S-x*m+u*w)*D,e[11]=(g*m-d*S-_*w)*D,e[12]=(o*C-a*L-l*M)*D,e[13]=(t*L-n*C+s*M)*D,e[14]=(x*T-v*y-f*w)*D,e[15]=(d*y-g*T+p*w)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,g=o+o,p=r*c,_=r*d,v=r*g,x=a*d,f=a*g,u=o*g,w=l*c,T=l*d,m=l*g,y=n.x,S=n.y,h=n.z;return s[0]=(1-(x+u))*y,s[1]=(_+m)*y,s[2]=(v-T)*y,s[3]=0,s[4]=(_-m)*S,s[5]=(1-(p+u))*S,s[6]=(f+w)*S,s[7]=0,s[8]=(v+T)*h,s[9]=(f-w)*h,s[10]=(1-(p+x))*h,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),l=us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,d=1/o,g=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=d,Gn.elements[5]*=d,Gn.elements[6]*=d,Gn.elements[8]*=g,Gn.elements[9]*=g,Gn.elements[10]*=g,t.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Cn,l=!1){let c=this.elements,d=2*r/(t-e),g=2*r/(n-s),p=(t+e)/(t-e),_=(n+s)/(n-s),v,x;if(l)v=r/(a-r),x=a*r/(a-r);else if(o===Cn)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Es)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=g,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Cn,l=!1){let c=this.elements,d=2/(t-e),g=2/(n-s),p=-(t+e)/(t-e),_=-(n+s)/(n-s),v,x;if(l)v=1/(a-r),x=a/(a-r);else if(o===Cn)v=-2/(a-r),x=-(a+r)/(a-r);else if(o===Es)v=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=g,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ro.prototype.isMatrix4=!0;var ct=ro,us=new H,Gn=new ct,bd=new H(0,0,0),Td=new H(1,1,1),Ri=new H,Zr=new H,xn=new H,Yc=new ct,Zc=new Jt,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],g=s[2],p=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,_),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wd=0,Jc=new H,ds=new Jt,fi=new ct,Jr=new H,js=new H,Ad=new H,Ed=new Jt,$c=new H(1,0,0),Kc=new H(0,1,0),jc=new H(0,0,1),Qc={type:"added"},Rd={type:"removed"},fs={type:"childadded",child:null},ll={type:"childremoved",child:null},cl=!0,hl=!0,bn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Mn,n=new Jt,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new $e}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=cl,this.matrixWorldAutoUpdate=hl,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis($c,e)}rotateY(e){return this.rotateOnAxis(Kc,e)}rotateZ(e){return this.rotateOnAxis(jc,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($c,e)}translateY(e){return this.translateOnAxis(Kc,e)}translateZ(e){return this.translateOnAxis(jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jr.copy(e):Jr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(js,Jr,this.up):fi.lookAt(Jr,js,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(fi),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qc),fs.child=e,this.dispatchEvent(fs),fs.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rd),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qc),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Ad),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),g=a(e.shapes),p=a(e.skeletons),_=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),g.length>0&&(n.shapes=g),p.length>0&&(n.skeletons=p),_.length>0&&(n.animations=_),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl=e}};bn.DEFAULT_UP=new H(0,1,0);var Rt=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cd={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,n),u=this._getHandJoint(c,x);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}let d=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],p=d.position.distanceTo(g.position),_=.02,v=.005;c.inputState.pinching&&p>_+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=_-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},qi={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=_d(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ul(a,r,e+1/3),this.g=ul(a,r,e),this.b=ul(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return ot.workingToColorSpace(nn.copy(this),e),Math.round(it(nn.r*255,0,255))*65536+Math.round(it(nn.g*255,0,255))*256+Math.round(it(nn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=d<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Zt){ot.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(qi),Vn.s===0&&(Vn.h=qi.h),qi.s===0&&(qi.h=Vn.h);let n=il(Vn.h,qi.h,t),s=il(Vn.s,qi.s,t),r=il(Vn.l,qi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new je;je.NAMES=lu;var Ki=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new H,pi=new H,dl=new H,mi=new H,ps=new H,ms=new H,eh=new H,fl=new H,pl=new H,ml=new H,gl=new St,_l=new St,xl=new St,dr=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),pi.subVectors(n,t),dl.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(pi),l=Hn.dot(dl),c=pi.dot(pi),d=pi.dot(dl),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let p=1/g,_=(c*l-o*d)*p,v=(a*d-o*l)*p;return r.set(1-_-v,v,_)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return gl.setScalar(0),_l.setScalar(0),xl.setScalar(0),gl.fromBufferAttribute(e,t),_l.fromBufferAttribute(e,n),xl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gl,r.x),a.addScaledVector(_l,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),pi.subVectors(e,t),Hn.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Hn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,n),ms.subVectors(r,n),fl.subVectors(e,n);let l=ps.dot(fl),c=ms.dot(fl);if(l<=0&&c<=0)return t.copy(n);pl.subVectors(e,s);let d=ps.dot(pl),g=ms.dot(pl);if(d>=0&&g<=d)return t.copy(s);let p=l*g-d*c;if(p<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(ps,a);ml.subVectors(e,r);let _=ps.dot(ml),v=ms.dot(ml);if(v>=0&&_<=v)return t.copy(r);let x=_*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(ms,o);let f=d*v-_*g;if(f<=0&&g-d>=0&&_-v>=0)return eh.subVectors(r,s),o=(g-d)/(g-d+(_-v)),t.copy(s).addScaledVector(eh,o);let u=1/(f+x+p);return a=x*u,o=p*u,t.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},si=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qs),Kr.subVectors(this.max,Qs),gs.subVectors(e.a,Qs),_s.subVectors(e.b,Qs),xs.subVectors(e.c,Qs),!vl(Id,gs,_s,xs,Kr)))return!1;Ci.subVectors(_s,gs),Ii.subVectors(xs,_s),Yi.subVectors(gs,xs);let t=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-Yi.z,Yi.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,Yi.z,0,-Yi.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-Yi.y,Yi.x,0];return vl(t,gs,_s,xs,Kr)?(jr.crossVectors(Ci,Ii),t=[jr.x,jr.y,jr.z],vl(t,gs,_s,xs,Kr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new H,new H,new H,new H,new H,new H,new H,new H],Wn=new H,$r=new si,gs=new H,_s=new H,xs=new H,Ci=new H,Ii=new H,Yi=new H,Qs=new H,Kr=new H,jr=new H,Zi=new H,Id=[1,0,0,0,1,0,0,0,1];function vl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),d=n.dot(Zi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Ot=new H,Qr=new be,Pd=0,yn=class extends ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=iu,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vd(e,this.array)}};var Ls=class extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ns=class extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ld=new si,er=new H,yl=new H,Li=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ld.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(yl)),this.expandByPoint(er.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nd=0,Rn=new ct,Sl=new bn,vs=new H,vn=new si,tr=new si,Qn=new H,ea=new H,ta=new H,Wt=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pd(e)?Ns:Ls)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Sl.lookAt(e),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,vn.min),ta.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(ea),this.boundingBox.expandByPoint(ta)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(ea.addVectors(vn.min,tr.min),ta.addVectors(vn.max,tr.max),vn.expandByPoint(ea),vn.expandByPoint(ta)):(vn.expandByPoint(tr.min),vn.expandByPoint(tr.max))}vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Qn.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(e,c),Qn.add(vs)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new H,l[C]=new H;let d=new H,g=new H,p=new H,_=new be,v=new be,x=new be,f=new H,u=new H;function w(C,R,L){c[C]=c[R]=c[L]=1,d.fromBufferAttribute(n,C),g.fromBufferAttribute(n,R),p.fromBufferAttribute(n,L),_.fromBufferAttribute(r,C),v.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),g.sub(d),p.sub(d),v.sub(_),x.sub(_);let U=1/(v.x*x.y-x.x*v.y);isFinite(U)&&(f.copy(g).multiplyScalar(x.y).addScaledVector(p,-v.y).multiplyScalar(U),u.copy(p).multiplyScalar(v.x).addScaledVector(g,-x.x).multiplyScalar(U),o[C].add(f),o[R].add(f),o[L].add(f),l[C].add(u),l[R].add(u),l[L].add(u))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,R=T.length;C<R;++C){let L=T[C],U=L.start,N=L.count;for(let P=U,D=Math.min(e.count,U+N);P<D;P+=3)w(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let m=new H,y=new H,S=new H,h=new H;function M(C){S.fromBufferAttribute(s,C),h.copy(S);let R=o[C];m.copy(R),m.sub(S.multiplyScalar(S.dot(R))).normalize(),m.lengthSq()===0&&(Math.abs(h.x)<.9?m.set(1,0,0):m.set(0,1,0),m.crossVectors(h,m).normalize()),y.crossVectors(h,R);let U=y.dot(l[C])<0?-1:1;a.setXYZW(C,m.x,m.y,m.z,U)}for(let C=0,R=n.count;C<R;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,_=n.count;p<_;p++)n.setXYZ(p,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,d=new H,g=new H;if(e)for(let p=0,_=e.count;p<_;p+=3){let v=e.getX(p+0),x=e.getX(p+1),f=e.getX(p+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),d.subVectors(a,r),g.subVectors(s,r),d.cross(g),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),o.add(d),l.add(d),c.add(d),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,_=t.count;p<_;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),d.subVectors(a,r),g.subVectors(s,r),d.cross(g),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qn.fromBufferAttribute(e,t),Qn.normalize(),e.setXYZ(t,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,g=o.normalized,p=new c.constructor(l.length*d),_=0,v=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?_=l[x]*o.data.stride+o.offset:_=l[x]*d;for(let u=0;u<d;u++)p[v++]=c[_++]}return new yn(p,d,g)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,g=c.length;d<g;d++){let p=c[d],_=e(p,n);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let g=0,p=c.length;g<p;g++){let _=c[g];d.push(_.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],g=r[c];for(let p=0,_=g.length;p<_;p++)d.push(g[p].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ml=new H,Dd=new H,Ud=new $e,Xn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ml.subVectors(n,t).cross(Dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ud.getNormalMatrix(e),s=this.coplanarPoint(Ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fd=0,Ni=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Gs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Wl,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var _i=new H,bl=new H,na=new H,ia=new H,fr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bl.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),ia.copy(this.origin).sub(bl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(na),o=ia.dot(this.direction),l=-ia.dot(na),c=ia.lengthSq(),d=Math.abs(1-a*a),g,p,_,v;if(d>0)if(g=a*l-o,p=a*o-l,v=r*d,g>=0)if(p>=-v)if(p<=v){let x=1/d;g*=x,p*=x,_=g*(g+a*p+2*o)+p*(a*g+p+2*l)+c}else p=r,g=Math.max(0,-(a*p+o)),_=-g*g+p*(p+2*l)+c;else p=-r,g=Math.max(0,-(a*p+o)),_=-g*g+p*(p+2*l)+c;else p<=-v?(g=Math.max(0,-(-a*r+o)),p=g>0?-r:Math.min(Math.max(-r,-l),r),_=-g*g+p*(p+2*l)+c):p<=v?(g=0,p=Math.min(Math.max(-r,-l),r),_=p*(p+2*l)+c):(g=Math.max(0,-(a*r+o)),p=g>0?r:Math.min(Math.max(-r,-l),r),_=-g*g+p*(p+2*l)+c);else p=a>0?-r:r,g=Math.max(0,-(a*p+o)),_=-g*g+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(bl).addScaledVector(na,p),_}intersectSphere(e,t){if(e.radius<0)return null;_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),d>=0?(r=(e.min.y-p.y)*d,a=(e.max.y-p.y)*d):(r=(e.max.y-p.y)*d,a=(e.min.y-p.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-p.z)*g,l=(e.max.z-p.z)*g):(o=(e.max.z-p.z)*g,l=(e.min.z-p.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,g=e.x-a.x,p=e.y-a.y,_=e.z-a.z,v=t.x-a.x,x=t.y-a.y,f=t.z-a.z,u=n.x-a.x,w=n.y-a.y,T=n.z-a.z,m=Math.abs(l),y=Math.abs(c),S=Math.abs(d),h,M,C,R,L,U,N,P,D,Z,O,Y;if(m>=y&&m>=S?(C=l,U=g,D=v,Y=u,l>=0?(h=c,M=d,R=p,L=_,N=x,P=f,Z=w,O=T):(h=d,M=c,R=_,L=p,N=f,P=x,Z=T,O=w)):y>=S?(C=c,U=p,D=x,Y=w,c>=0?(h=d,M=l,R=_,L=g,N=f,P=v,Z=T,O=u):(h=l,M=d,R=g,L=_,N=v,P=f,Z=u,O=T)):(C=d,U=_,D=f,Y=T,d>=0?(h=l,M=c,R=g,L=p,N=v,P=x,Z=u,O=w):(h=c,M=l,R=p,L=g,N=x,P=v,Z=w,O=u)),C===0)return null;let q=h/C,ae=M/C,Q=1/C,ue=R-q*U,Ce=L-ae*U,k=N-q*D,ce=P-ae*D,xe=Z-q*Y,Ee=O-ae*Y,ge=xe*ce-Ee*k,Se=ue*Ee-Ce*xe,ke=k*Ce-ce*ue;if(s){if(ge<0||Se<0||ke<0)return null}else if((ge<0||Se<0||ke<0)&&(ge>0||Se>0||ke>0))return null;let ye=ge+Se+ke;if(ye===0)return null;let Ve=Q*(ge*U+Se*D+ke*Y);return(ye>0?Ve<0:Ve>0)?null:this.at(Ve/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},th=new ct,Ji=new fr,sa=new Li,nh=new H,ra=new H,aa=new H,oa=new H,ih=new H,sh=new H,rh=new H,la=new be,ca=new be,ha=new be,Tl=new St,ua=new St,ah=new H,da=new H,zt=class extends bn{constructor(e=new Wt,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ua.setScalar(0);for(let c=0,d=a.length;c<d;c++){let g=l[c];g!==0&&(Tl.fromBufferAttribute(a[c],t),o?ua.addScaledVector(Tl,g):ua.addScaledVector(Tl.sub(n),g))}n.add(ua)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(sa.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(sa,nh)===null||Ji.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(th),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,g=r.attributes.normal,p=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=p.length;v<x;v++){let f=p[v],u=a[f.materialIndex],w=Math.max(f.start,_.start),T=Math.min(o.count,Math.min(f.start+f.count,_.start+_.count));for(let m=w,y=T;m<y;m+=3){let S=o.getX(m),h=o.getX(m+1),M=o.getX(m+2);s=fa(this,u,e,n,c,d,g,S,h,M),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let v=Math.max(0,_.start),x=Math.min(o.count,_.start+_.count);for(let f=v,u=x;f<u;f+=3){let w=o.getX(f),T=o.getX(f+1),m=o.getX(f+2);s=fa(this,a,e,n,c,d,g,w,T,m),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=p.length;v<x;v++){let f=p[v],u=a[f.materialIndex],w=Math.max(f.start,_.start),T=Math.min(l.count,Math.min(f.start+f.count,_.start+_.count));for(let m=w,y=T;m<y;m+=3){let S=m,h=m+1,M=m+2;s=fa(this,u,e,n,c,d,g,S,h,M),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let v=Math.max(0,_.start),x=Math.min(l.count,_.start+_.count);for(let f=v,u=x;f<u;f+=3){let w=f,T=f+1,m=f+2;s=fa(this,a,e,n,c,d,g,w,T,m),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Od(i,e,t,n,s,r,a,o){let l;if(e.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Bi,o),l===null)return null;da.copy(o),da.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(da);return c<t.near||c>t.far?null:{distance:c,point:da.clone(),object:i}}function fa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ra),i.getVertexAttribute("position",l,aa),i.getVertexAttribute("position",c,oa);let d=Od(i,e,t,n,ra,aa,oa,ah);if(d){let g=new H;dr.getBarycoord(ah,ra,aa,oa,g),s&&(i.getVertexAttribute("uv",o,la),i.getVertexAttribute("uv",l,ca),i.getVertexAttribute("uv",c,ha),d.uv=new be().addScaledVector(la,g.x).addScaledVector(ca,g.y).addScaledVector(ha,g.z)),r&&(i.getVertexAttribute("uv1",o,la),i.getVertexAttribute("uv1",l,ca),i.getVertexAttribute("uv1",c,ha),d.uv1=new be().addScaledVector(la,g.x).addScaledVector(ca,g.y).addScaledVector(ha,g.z)),a&&(i.getVertexAttribute("normal",o,ih),i.getVertexAttribute("normal",l,sh),i.getVertexAttribute("normal",c,rh),d.normal=new H().addScaledVector(ih,g.x).addScaledVector(sh,g.y).addScaledVector(rh,g.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new H,materialIndex:0};dr.getNormal(ra,aa,oa,p.normal),d.face=p,d.barycoord=g}return d}var pr=class extends pn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Pt,d=Pt,g,p){super(null,a,o,l,c,d,s,r,g,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends yn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ys=new ct,oh=new ct,pa=[],lh=new si,Bd=new ct,nr=new zt,ir=new Li,Us=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),lh.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(lh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),ir.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),oh.multiplyMatrices(n,ys),nr.matrixWorld=oh,nr.raycast(e,pa);for(let a=0,o=pa.length;a<o;a++){let l=pa[a];l.instanceId=r,l.object=this,t.push(l)}pa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,ho,_n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$i=new Li,zd=new be(.5,.5),ma=new H,Di=class{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],g=r[5],p=r[6],_=r[7],v=r[8],x=r[9],f=r[10],u=r[11],w=r[12],T=r[13],m=r[14],y=r[15];if(s[0].setComponents(c-a,_-d,u-v,y-w).normalize(),s[1].setComponents(c+a,_+d,u+v,y+w).normalize(),s[2].setComponents(c+o,_+g,u+x,y+T).normalize(),s[3].setComponents(c-o,_-g,u-x,y-T).normalize(),n)s[4].setComponents(l,p,f,m).normalize(),s[5].setComponents(c-l,_-p,u-f,y-m).normalize();else if(s[4].setComponents(c-l,_-p,u-f,y-m).normalize(),t===Cn)s[5].setComponents(c+l,_+p,u+f,y+m).normalize();else if(t===Es)s[5].setComponents(l,p,f,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=zd.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ch=new ct,Oa=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(ch,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var mr=class extends pn{constructor(e=[],t=bi,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yi=class extends pn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends pn{constructor(e,t,n=Yn,s,r,a,o=Pt,l=Pt,c,d=ni,g=1){if(d!==ni&&d!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:g};super(p,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gr=class extends Si{constructor(e,t=Yn,n=bi,s,r,a=Pt,o=Pt,l,c=ni){let d={width:e,height:e,depth:1},g=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_r=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rn=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],g=[],p=0,_=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(g,2));function v(x,f,u,w,T,m,y,S,h,M,C){let R=m/h,L=y/M,U=m/2,N=y/2,P=S/2,D=h+1,Z=M+1,O=0,Y=0,q=new H;for(let ae=0;ae<Z;ae++){let Q=ae*L-N;for(let ue=0;ue<D;ue++){let Ce=ue*R-U;q[x]=Ce*w,q[f]=Q*T,q[u]=P,c.push(q.x,q.y,q.z),q[x]=0,q[f]=0,q[u]=S>0?1:-1,d.push(q.x,q.y,q.z),g.push(ue/h),g.push(1-ae/M),O+=1}}for(let ae=0;ae<M;ae++)for(let Q=0;Q<h;Q++){let ue=p+Q+D*ae,Ce=p+Q+D*(ae+1),k=p+(Q+1)+D*(ae+1),ce=p+(Q+1)+D*ae;l.push(ue,Ce,ce),l.push(Ce,k,ce),Y+=6}o.addGroup(_,Y,C),_+=Y,p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mi=class i extends Wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new H,d=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let g=0,p=3;g<=t;g++,p+=3){let _=n+g/t*s;c.x=e*Math.cos(_),c.y=e*Math.sin(_),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[p]/e+1)/2,d.y=(a[p+1]/e+1)/2,l.push(d.x,d.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ji=class i extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],g=[],p=[],_=[],v=0,x=[],f=n/2,u=0;w(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(p,3)),this.setAttribute("uv",new rt(_,2));function w(){let m=new H,y=new H,S=0,h=(t-e)/n;for(let M=0;M<=r;M++){let C=[],R=M/r,L=R*(t-e)+e;for(let U=0;U<=s;U++){let N=U/s,P=N*l+o,D=Math.sin(P),Z=Math.cos(P);y.x=L*D,y.y=-R*n+f,y.z=L*Z,g.push(y.x,y.y,y.z),m.set(D,h,Z).normalize(),p.push(m.x,m.y,m.z),_.push(N,1-R),C.push(v++)}x.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let R=x[C][M],L=x[C+1][M],U=x[C+1][M+1],N=x[C][M+1];(e>0||C!==0)&&(d.push(R,L,N),S+=3),(t>0||C!==r-1)&&(d.push(L,U,N),S+=3)}c.addGroup(u,S,0),u+=S}function T(m){let y=v,S=new be,h=new H,M=0,C=m===!0?e:t,R=m===!0?1:-1;for(let U=1;U<=s;U++)g.push(0,f*R,0),p.push(0,R,0),_.push(.5,.5),v++;let L=v;for(let U=0;U<=s;U++){let P=U/s*l+o,D=Math.cos(P),Z=Math.sin(P);h.x=C*Z,h.y=f*R,h.z=C*D,g.push(h.x,h.y,h.z),p.push(0,R,0),S.x=D*.5+.5,S.y=Z*.5*R+.5,_.push(S.x,S.y),v++}for(let U=0;U<s;U++){let N=y+U,P=L+U;m===!0?d.push(P,P+1,N):d.push(P+1,P,N),M+=3}c.addGroup(u,M,m===!0?1:2),u+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],p=n[s+1]-d,_=(a-d)/p;return(s+_)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new ct;for(let _=0;_<=e;_++){let v=_/e;s[_]=this.getTangentAt(v,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),g=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let _=1;_<=e;_++){if(r[_]=r[_-1].clone(),a[_]=a[_-1].clone(),o.crossVectors(s[_-1],s[_]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(it(s[_-1].dot(s[_]),-1,1));r[_].applyMatrix4(l.makeRotationAxis(o,v))}a[_].crossVectors(s[_],r[_])}if(t===!0){let _=Math.acos(it(r[0].dot(r[e]),-1,1));_/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(_=-_);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],_*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fs=class extends Tn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),g=Math.sin(this.aRotation),p=l-this.aX,_=c-this.aY;l=p*d-_*g+this.aX,c=p*g+_*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ba=class extends Fs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,g){let p=(a-r)/c-(o-r)/(c+d)+(o-a)/d,_=(o-a)/d-(l-a)/(d+g)+(l-o)/g;p*=d,_*=d,s(a,o,p,_)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var hh=new H,uh=new H,wl=new dc,Al=new dc,El=new dc,Os=class extends Tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(uh.subVectors(s[0],s[1]).add(s[0]),c=uh);let g=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(hh.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=hh),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(g),_),x=Math.pow(g.distanceToSquared(p),_),f=Math.pow(p.distanceToSquared(d),_);x<1e-4&&(x=1),v<1e-4&&(v=x),f<1e-4&&(f=x),wl.initNonuniformCatmullRom(c.x,g.x,p.x,d.x,v,x,f),Al.initNonuniformCatmullRom(c.y,g.y,p.y,d.y,v,x,f),El.initNonuniformCatmullRom(c.z,g.z,p.z,d.z,v,x,f)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(c.x,g.x,p.x,d.x,this.tension),Al.initCatmullRom(c.y,g.y,p.y,d.y,this.tension),El.initCatmullRom(c.z,g.z,p.z,d.z,this.tension));return n.set(wl.calc(l),Al.calc(l),El.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function kd(i,e){let t=1-i;return t*t*e}function Gd(i,e){return 2*(1-i)*i*e}function Vd(i,e){return i*i*e}function rr(i,e,t,n){return kd(i,e)+Gd(i,t)+Vd(i,n)}function Hd(i,e){let t=1-i;return t*t*t*e}function Wd(i,e){let t=1-i;return 3*t*t*i*e}function Xd(i,e){return 3*(1-i)*i*i*e}function qd(i,e){return i*i*i*e}function ar(i,e,t,n,s){return Hd(i,e)+Wd(i,t)+Xd(i,n)+qd(i,s)}var xr=class extends Tn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ar(e,s.x,r.x,a.x,o.x),ar(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},za=class extends Tn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ar(e,s.x,r.x,a.x,o.x),ar(e,s.y,r.y,a.y,o.y),ar(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vr=class extends Tn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Tn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends Tn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sr=class extends Tn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y),rr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mr=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(dh(o,l.x,c.x,d.x,g.x),dh(o,l.y,c.y,d.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Ga=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:Os,CubicBezierCurve:xr,CubicBezierCurve3:za,EllipseCurve:Fs,LineCurve:vr,LineCurve3:ka,QuadraticBezierCurve:yr,QuadraticBezierCurve3:Sr,SplineCurve:Mr}),Va=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ga[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pn=class extends Va{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vr(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new yr(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new xr(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Mr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Fs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ri=class extends Pn{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Pn().fromJSON(s))}return this}};function Yd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=cu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=jd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let d=o,g=l;for(let p=t;p<s;p+=t){let _=i[p],v=i[p+1];_<o&&(o=_),v<l&&(l=v),_>d&&(d=_),v>g&&(g=v)}c=Math.max(d-o,g-l),c=c!==0?32767/c:0}return br(r,a,t,o,l,c,0),a}function cu(i,e,t,n,s){let r;if(s===hf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=fh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=fh(a/n|0,i[a],i[a+1],r);return r&&Bs(r,r.next)&&(wr(r),r=r.next),r}function Qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Bs(t,t.next)||It(t.prev,t,t.next)===0)){if(wr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function br(i,e,t,n,s,r,a){if(!i)return;!a&&r&&sf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Jd(i,n,s,r):Zd(i)){e.push(l.i,i.i,c.i),wr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$d(Qi(i),e),br(i,e,t,n,s,r,2)):a===2&&Kd(i,e,t,n,s,r):br(Qi(i),e,t,n,s,r,1);break}}}function Zd(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,r,a),g=Math.min(o,l,c),p=Math.max(s,r,a),_=Math.max(o,l,c),v=n.next;for(;v!==e;){if(v.x>=d&&v.x<=p&&v.y>=g&&v.y<=_&&sr(s,o,r,l,a,c,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Jd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,g=r.y,p=a.y,_=Math.min(o,l,c),v=Math.min(d,g,p),x=Math.max(o,l,c),f=Math.max(d,g,p),u=Nl(_,v,e,t,n),w=Nl(x,f,e,t,n),T=i.prevZ,m=i.nextZ;for(;T&&T.z>=u&&m&&m.z<=w;){if(T.x>=_&&T.x<=x&&T.y>=v&&T.y<=f&&T!==s&&T!==a&&sr(o,d,l,g,c,p,T.x,T.y)&&It(T.prev,T,T.next)>=0||(T=T.prevZ,m.x>=_&&m.x<=x&&m.y>=v&&m.y<=f&&m!==s&&m!==a&&sr(o,d,l,g,c,p,m.x,m.y)&&It(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;T&&T.z>=u;){if(T.x>=_&&T.x<=x&&T.y>=v&&T.y<=f&&T!==s&&T!==a&&sr(o,d,l,g,c,p,T.x,T.y)&&It(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;m&&m.z<=w;){if(m.x>=_&&m.x<=x&&m.y>=v&&m.y<=f&&m!==s&&m!==a&&sr(o,d,l,g,c,p,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function $d(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Bs(n,s)&&uu(n,t,t.next,s)&&Tr(n,s)&&Tr(s,n)&&(e.push(n.i,t.i,s.i),wr(t),wr(t.next),t=i=s),t=t.next}while(t!==i);return Qi(t)}function Kd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&of(a,o)){let l=du(a,o);a=Qi(a,a.next),l=Qi(l,l.next),br(a,e,t,n,s,r,0),br(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=cu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(af(c))}s.sort(Qd);for(let r=0;r<s.length;r++)t=ef(s[r],t);return t}function Qd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ef(i,e){let t=tf(i,e);if(!t)return e;let n=du(t,i);return Qi(n,n.next),Qi(t,t.next)}function tf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Bs(i,t))return t;do{if(Bs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let g=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>r&&(r=g,a=t.x<t.next.x?t:t.next,g===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&hu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let g=Math.abs(s-t.y)/(n-t.x);Tr(t,i)&&(g<d||g===d&&(t.x>a.x||t.x===a.x&&nf(a,t)))&&(a=t,d=g)}t=t.next}while(t!==o);return a}function nf(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function sf(i,e,t,n){let s=i;do s.z===0&&(s.z=Nl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rf(s)}function rf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Nl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function af(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function hu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function sr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&hu(i,e,t,n,s,r,a,o)}function of(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lf(i,e)&&(Tr(i,e)&&Tr(e,i)&&cf(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Bs(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Bs(i,e){return i.x===e.x&&i.y===e.y}function uu(i,e,t,n){let s=_a(It(i,e,t)),r=_a(It(i,e,n)),a=_a(It(t,n,i)),o=_a(It(t,n,e));return!!(s!==r&&a!==o||s===0&&ga(i,t,e)||r===0&&ga(i,n,e)||a===0&&ga(t,i,n)||o===0&&ga(t,e,n))}function ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _a(i){return i>0?1:i<0?-1:0}function lf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&uu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Tr(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function cf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function du(i,e){let t=Dl(i.i,i.x,i.y),n=Dl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fh(i,e,t,n){let s=Dl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ul=class{static triangulate(e,t,n=2){return Yd(e,t,n)}},xi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ph(e),mh(n,e);let a=e.length;t.forEach(ph);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,mh(n,t[l]);let o=Ul.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ph(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function mh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var es=class i extends Wt{constructor(e=new ri([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,_=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:_-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:uf,T,m=!1,y,S,h,M;if(u){T=u.getSpacedPoints(d),m=!0,p=!1;let oe=u.isCatmullRomCurve3?u.closed:!1;y=u.computeFrenetFrames(d,oe),S=new H,h=new H,M=new H}p||(f=0,_=0,v=0,x=0);let C=o.extractPoints(c),R=C.shape,L=C.holes;!xi.isClockWise(R)&&(R=R.reverse());for(let oe=0,pe=L.length;oe<pe;oe++){let ve=L[oe];xi.isClockWise(ve)&&(L[oe]=ve.reverse())}function N(oe){let ve=10000000000000001e-36,Re=oe[0];for(let Te=1;Te<=oe.length;Te++){let Fe=Te%oe.length,ze=oe[Fe],et=ze.x-Re.x,Ke=ze.y-Re.y,lt=et*et+Ke*Ke,B=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Re.x),Math.abs(Re.y)),bt=ve*B*B;if(lt<=bt){oe.splice(Fe,1),Te--;continue}Re=ze}}N(R),L.forEach(N);let P=L.length,D=R;for(let oe=0;oe<P;oe++){let pe=L[oe];R=R.concat(pe)}function Z(oe,pe,ve){return pe||Ye("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(pe,ve)}let O=R.length;function Y(oe,pe,ve){let Re,Te,Fe,ze=oe.x-pe.x,et=oe.y-pe.y,Ke=ve.x-oe.x,lt=ve.y-oe.y,B=ze*ze+et*et,bt=ze*lt-et*Ke;if(Math.abs(bt)>Number.EPSILON){let Qe=Math.sqrt(B),mt=Math.sqrt(Ke*Ke+lt*lt),de=pe.x-et/Qe,xt=pe.y+ze/Qe,He=ve.x-lt/mt,J=ve.y+Ke/mt,E=((He-de)*lt-(J-xt)*Ke)/(ze*lt-et*Ke);Re=de+ze*E-oe.x,Te=xt+et*E-oe.y;let b=Re*Re+Te*Te;if(b<=2)return new be(Re,Te);Fe=Math.sqrt(b/2)}else{let Qe=!1;ze>Number.EPSILON?Ke>Number.EPSILON&&(Qe=!0):ze<-Number.EPSILON?Ke<-Number.EPSILON&&(Qe=!0):Math.sign(et)===Math.sign(lt)&&(Qe=!0),Qe?(Re=-et,Te=ze,Fe=Math.sqrt(B)):(Re=ze,Te=et,Fe=Math.sqrt(B/2))}return new be(Re/Fe,Te/Fe)}let q=[];for(let oe=0,pe=D.length,ve=pe-1,Re=oe+1;oe<pe;oe++,ve++,Re++)ve===pe&&(ve=0),Re===pe&&(Re=0),q[oe]=Y(D[oe],D[ve],D[Re]);let ae=[],Q,ue=q.concat();for(let oe=0,pe=P;oe<pe;oe++){let ve=L[oe];Q=[];for(let Re=0,Te=ve.length,Fe=Te-1,ze=Re+1;Re<Te;Re++,Fe++,ze++)Fe===Te&&(Fe=0),ze===Te&&(ze=0),Q[Re]=Y(ve[Re],ve[Fe],ve[ze]);ae.push(Q),ue=ue.concat(Q)}let Ce;if(f===0)Ce=xi.triangulateShape(D,L);else{let oe=[],pe=[];for(let ve=0;ve<f;ve++){let Re=ve/f,Te=_*Math.cos(Re*Math.PI/2),Fe=v*Math.sin(Re*Math.PI/2)+x;for(let ze=0,et=D.length;ze<et;ze++){let Ke=Z(D[ze],q[ze],Fe);Se(Ke.x,Ke.y,-Te),Re===0&&oe.push(Ke)}for(let ze=0,et=P;ze<et;ze++){let Ke=L[ze];Q=ae[ze];let lt=[];for(let B=0,bt=Ke.length;B<bt;B++){let Qe=Z(Ke[B],Q[B],Fe);Se(Qe.x,Qe.y,-Te),Re===0&&lt.push(Qe)}Re===0&&pe.push(lt)}}Ce=xi.triangulateShape(oe,pe)}let k=Ce.length,ce=v+x;for(let oe=0;oe<O;oe++){let pe=p?Z(R[oe],ue[oe],ce):R[oe];m?(h.copy(y.normals[0]).multiplyScalar(pe.x),S.copy(y.binormals[0]).multiplyScalar(pe.y),M.copy(T[0]).add(h).add(S),Se(M.x,M.y,M.z)):Se(pe.x,pe.y,0)}for(let oe=1;oe<=d;oe++)for(let pe=0;pe<O;pe++){let ve=p?Z(R[pe],ue[pe],ce):R[pe];m?(h.copy(y.normals[oe]).multiplyScalar(ve.x),S.copy(y.binormals[oe]).multiplyScalar(ve.y),M.copy(T[oe]).add(h).add(S),Se(M.x,M.y,M.z)):Se(ve.x,ve.y,g/d*oe)}for(let oe=f-1;oe>=0;oe--){let pe=oe/f,ve=_*Math.cos(pe*Math.PI/2),Re=v*Math.sin(pe*Math.PI/2)+x;for(let Te=0,Fe=D.length;Te<Fe;Te++){let ze=Z(D[Te],q[Te],Re);Se(ze.x,ze.y,g+ve)}for(let Te=0,Fe=L.length;Te<Fe;Te++){let ze=L[Te];Q=ae[Te];for(let et=0,Ke=ze.length;et<Ke;et++){let lt=Z(ze[et],Q[et],Re);m?Se(lt.x,lt.y+T[d-1].y,T[d-1].x+ve):Se(lt.x,lt.y,g+ve)}}}xe(),Ee();function xe(){let oe=s.length/3;if(p){let pe=0,ve=O*pe;for(let Re=0;Re<k;Re++){let Te=Ce[Re];ke(Te[2]+ve,Te[1]+ve,Te[0]+ve)}pe=d+f*2,ve=O*pe;for(let Re=0;Re<k;Re++){let Te=Ce[Re];ke(Te[0]+ve,Te[1]+ve,Te[2]+ve)}}else{for(let pe=0;pe<k;pe++){let ve=Ce[pe];ke(ve[2],ve[1],ve[0])}for(let pe=0;pe<k;pe++){let ve=Ce[pe];ke(ve[0]+O*d,ve[1]+O*d,ve[2]+O*d)}}n.addGroup(oe,s.length/3-oe,0)}function Ee(){let oe=s.length/3,pe=0;ge(D,pe),pe+=D.length;for(let ve=0,Re=L.length;ve<Re;ve++){let Te=L[ve];ge(Te,pe),pe+=Te.length}n.addGroup(oe,s.length/3-oe,1)}function ge(oe,pe){let ve=oe.length;for(;--ve>=0;){let Re=ve,Te=ve-1;Te<0&&(Te=oe.length-1);for(let Fe=0,ze=d+f*2;Fe<ze;Fe++){let et=O*Fe,Ke=O*(Fe+1),lt=pe+Re+et,B=pe+Te+et,bt=pe+Te+Ke,Qe=pe+Re+Ke;ye(lt,B,bt,Qe)}}}function Se(oe,pe,ve){l.push(oe),l.push(pe),l.push(ve)}function ke(oe,pe,ve){Ve(oe),Ve(pe),Ve(ve);let Re=s.length/3,Te=w.generateTopUV(n,s,Re-3,Re-2,Re-1);Ne(Te[0]),Ne(Te[1]),Ne(Te[2])}function ye(oe,pe,ve,Re){Ve(oe),Ve(pe),Ve(Re),Ve(pe),Ve(ve),Ve(Re);let Te=s.length/3,Fe=w.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);Ne(Fe[0]),Ne(Fe[1]),Ne(Fe[3]),Ne(Fe[1]),Ne(Fe[2]),Ne(Fe[3])}function Ve(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function Ne(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return df(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ga[s.type]().fromJSON(s)),new i(n,e.options)}},uf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],g=e[n*3+2],p=e[s*3],_=e[s*3+1],v=e[s*3+2],x=e[r*3],f=e[r*3+1],u=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-g),new be(p,1-v),new be(x,1-u)]:[new be(o,1-l),new be(d,1-g),new be(_,1-v),new be(f,1-u)]}};function df(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ln=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,g=e/o,p=t/l,_=[],v=[],x=[],f=[];for(let u=0;u<d;u++){let w=u*p-a;for(let T=0;T<c;T++){let m=T*g-r;v.push(m,-w,0),x.push(0,0,1),f.push(T/o),f.push(1-u/l)}}for(let u=0;u<l;u++)for(let w=0;w<o;w++){let T=w+c*u,m=w+c*(u+1),y=w+1+c*(u+1),S=w+1+c*u;_.push(T,m,S),_.push(m,y,S)}this.setIndex(_),this.setAttribute("position",new rt(v,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ar=class i extends Wt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],d=[],g=e,p=(t-e)/s,_=new H,v=new be;for(let x=0;x<=s;x++){for(let f=0;f<=n;f++){let u=r+f/n*a;_.x=g*Math.cos(u),_.y=g*Math.sin(u),l.push(_.x,_.y,_.z),c.push(0,0,1),v.x=(_.x/t+1)/2,v.y=(_.y/t+1)/2,d.push(v.x,v.y)}g+=p}for(let x=0;x<s;x++){let f=x*(n+1);for(let u=0;u<n;u++){let w=u+f,T=w,m=w+n+1,y=w+n+2,S=w+1;o.push(T,m,S),o.push(m,y,S)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ts=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],g=new H,p=new H,_=[],v=[],x=[],f=[];for(let u=0;u<=n;u++){let w=[],T=u/n,m=a+T*o,y=e*Math.cos(m),S=Math.sqrt(e*e-y*y),h=0;u===0&&a===0?h=.5/t:u===n&&l===Math.PI&&(h=-.5/t);for(let M=0;M<=t;M++){let C=M/t,R=s+C*r;g.x=-S*Math.cos(R),g.y=y,g.z=S*Math.sin(R),v.push(g.x,g.y,g.z),p.copy(g).normalize(),x.push(p.x,p.y,p.z),f.push(C+h,1-T),w.push(c++)}d.push(w)}for(let u=0;u<n;u++)for(let w=0;w<t;w++){let T=d[u][w+1],m=d[u][w],y=d[u+1][w],S=d[u+1][w+1];(u!==0||a>0)&&_.push(T,m,S),(u!==n-1||l<Math.PI)&&_.push(m,y,S)}this.setIndex(_),this.setAttribute("position",new rt(v,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ns=class i extends Wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],g=[],p=new H,_=new H,v=new H;for(let x=0;x<=n;x++){let f=a+x/n*o;for(let u=0;u<=s;u++){let w=u/s*r;_.x=(e+t*Math.cos(f))*Math.cos(w),_.y=(e+t*Math.cos(f))*Math.sin(w),_.z=t*Math.sin(f),c.push(_.x,_.y,_.z),p.x=e*Math.cos(w),p.y=e*Math.sin(w),v.subVectors(_,p).normalize(),d.push(v.x,v.y,v.z),g.push(u/s),g.push(x/n)}}for(let x=1;x<=n;x++)for(let f=1;f<=s;f++){let u=(s+1)*x+f-1,w=(s+1)*(x-1)+f-1,T=(s+1)*(x-1)+f,m=(s+1)*x+f;l.push(u,w,m),l.push(w,T,m)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Er=class i extends Wt{constructor(e=new Sr(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,l=new H,c=new be,d=new H,g=[],p=[],_=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(p,3)),this.setAttribute("uv",new rt(_,2));function x(){for(let T=0;T<t;T++)f(T);f(r===!1?t:0),w(),u()}function f(T){d=e.getPointAt(T/t,d);let m=a.normals[T],y=a.binormals[T];for(let S=0;S<=s;S++){let h=S/s*Math.PI*2,M=Math.sin(h),C=-Math.cos(h);l.x=C*m.x+M*y.x,l.y=C*m.y+M*y.y,l.z=C*m.z+M*y.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,g.push(o.x,o.y,o.z)}}function u(){for(let T=1;T<=t;T++)for(let m=1;m<=s;m++){let y=(s+1)*(T-1)+(m-1),S=(s+1)*T+(m-1),h=(s+1)*T+m,M=(s+1)*(T-1)+m;v.push(y,S,M),v.push(S,h,M)}}function w(){for(let T=0;T<=t;T++)for(let m=0;m<=s;m++)c.x=T/t,c.y=m/s,_.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ga[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(gh(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(gh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=ls(i[t]);for(let s in n)e[s]=n[s]}return e}function gh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ff(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var fu={clone:ls,merge:an},pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pf,this.fragmentShader=mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ha=class extends ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qn=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Wa=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ss(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:r=e,o=2*t-n;break;case Ll:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pl:a=e,l=2*n-t;break;case Ll:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,_=this._weightNext,v=(n-t)/(s-t),x=v*v,f=x*v,u=-p*f+2*p*x-p*v,w=(1+p)*f+(-1.5-2*p)*x+(-.5+p)*v+1,T=(-1-_)*f+(1.5+_)*x+.5*v,m=_*f-_*x;for(let y=0;y!==o;++y)r[y]=u*a[d+y]+w*a[c+y]+T*a[l+y]+m*a[g+y];return r}},Ya=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),g=1-d;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*d;return r}},Za=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ja=class extends Ui{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,g=this.outTangents;if(!d||!g){let v=(n-t)/(s-t),x=1-v;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*v;return r}let p=o*2,_=e-1;for(let v=0;v!==o;++v){let x=a[c+v],f=a[l+v],u=_*p+v*2,w=g[u],T=g[u+1],m=e*p+v*2,y=d[m],S=d[m+1],h=_f(n,t,w,y,s);r[v]=pu(h,x,T,S,f)}return r}};function pu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function gf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function _f(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=pu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=gf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xa(e.settings)&&(n.settings={inTangents:Ss(e.settings.inTangents,Array),outTangents:Ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case La:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break;case Cl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;xa(this.settings)&&(_h(this.settings.inTangents,e),_h(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xa(this.settings)&&(xh(this.settings.inTangents,e),xh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&gd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*n,p=g-n,_=g+n;for(let v=0;v!==n;++v){let x=t[g+v];if(x!==t[p+v]||x!==t[_+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let g=o*n,p=a*n;for(let _=0;_!==n;++_)t[p+_]=t[g+_]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _h(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function xh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=La;var Fi=class extends wn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=or;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="color";var Ka=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="number";var ja=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Jt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rr=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends wn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=or;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Qa.prototype.ValueTypeName="vector";var eo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,g){return c.push(d,g),this},this.removeHandler=function(d){let g=c.indexOf(d);return g!==-1&&c.splice(g,2),this},this.getHandler=function(d){for(let g=0,p=c.length;g<p;g+=2){let _=c[g],v=c[g+1];if(_.global&&(_.lastIndex=0),_.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mu=new eo,to=class{constructor(e){this.manager=e!==void 0?e:mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=class extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Rl=new ct,vh=new H,yh=new H,io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(vh),yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Rl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Es||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},va=new H,ya=new Jt,ei=new H,Cr=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(va,ya,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(va,ya,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new H,Sh=new be,Mh=new be,dn=class extends Cr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Sh,Mh),t.subVectors(Mh,Sh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ir=class extends Cr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fl=class extends io{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Fl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ms=-90,bs=1,zs=class extends bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Ms,bs,e,t);s.layers=this.layers,this.add(s);let r=new dn(Ms,bs,e,t);r.layers=this.layers,this.add(r);let a=new dn(Ms,bs,e,t);a.layers=this.layers,this.add(a);let o=new dn(Ms,bs,e,t);o.layers=this.layers,this.add(o);let l=new dn(Ms,bs,e,t);l.layers=this.layers,this.add(l);let c=new dn(Ms,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,g=e.getRenderTarget(),p=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(g,p,_),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},so=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pc="\\[\\]\\.:\\/",xf=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",vf="[^"+pc.replace("\\.","")+"]",yf=/((?:WC+[\/:])*)/.source.replace("WC",mc),Sf=/(WCOD+)?/.source.replace("WCOD",vf),Mf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),Tf=new RegExp("^"+yf+Sf+Mf+bf+"$"),wf=["material","materials","bones","map"],Sa=["__proto__","constructor","prototype"],Ol=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(e){let t=Tf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sa.includes(n)||Sa.includes(t.objectIndex)||Sa.includes(s)||Sa.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Ol;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C_=new Float32Array(1);var bh=new ct,Pr=class{constructor(e,t,n=0,s=1/0){this.ray=new fr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(e,t=!0,n=[]){return Bl(e,this,n,t),n.sort(Th),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Bl(e[s],this,n,t);return n.sort(Th),n}};function Th(i,e){return i.distance-e.distance}function Bl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bl(r[a],e,t,!0)}}var Sc=class Sc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Sc.prototype.isMatrix2=!0;var zl=Sc;function gc(i,e,t,n){let s=Af(n);switch(t){case sc:return i*e;case ho:return i*e/s.components*s.byteLength;case uo:return i*e/s.components*s.byteLength;case ki:return i*e*2/s.components*s.byteLength;case fo:return i*e*2/s.components*s.byteLength;case rc:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case po:return i*e*4/s.components*s.byteLength;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:case xo:return Math.max(i,16)*Math.max(e,8)/4;case mo:case _o:return Math.max(i,8)*Math.max(e,8)/2;case vo:case yo:case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case zr:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zo:case ko:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vo:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kr:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Af(i){switch(i){case gn:case ec:return{byteLength:1,components:1};case Vs:case tc:case Zn:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case Yn:case oo:case _n:return{byteLength:4,components:1};case nc:case ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ou(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Df(i){let e=new WeakMap;function t(l,c){let d=l.array,g=l.usage,p=d.byteLength,_=i.createBuffer();i.bindBuffer(c,_),i.bufferData(c,d,g),l.onUploadCallback();let v;if(d instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)v=i.HALF_FLOAT;else if(d instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=i.SHORT;else if(d instanceof Uint32Array)v=i.UNSIGNED_INT;else if(d instanceof Int32Array)v=i.INT;else if(d instanceof Int8Array)v=i.BYTE;else if(d instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,d){let g=c.array,p=c.updateRanges;if(i.bindBuffer(d,l),p.length===0)i.bufferSubData(d,0,g);else{p.sort(s);let _=0;for(let v=1;v<p.length;v++){let x=p[_],f=p[v];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++_,p[_]=f)}p.length=_+1;for(let v=0,x=p.length;v<x;v++){let f=p[v];i.bufferSubData(d,f.start*g.BYTES_PER_ELEMENT,g,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ap=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Lp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Np=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Gm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Hm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ym=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Jm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Km=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,t0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,n0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,r0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,c0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,d0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,f0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:Uf,alphahash_pars_fragment:Ff,alphamap_fragment:Of,alphamap_pars_fragment:Bf,alphatest_fragment:zf,alphatest_pars_fragment:kf,aomap_fragment:Gf,aomap_pars_fragment:Vf,batching_pars_vertex:Hf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:Yf,iridescence_fragment:Zf,bumpmap_pars_fragment:Jf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Qf,color_fragment:ep,color_pars_fragment:tp,color_pars_vertex:np,color_vertex:ip,common:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:ap,displacementmap_vertex:op,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:dp,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Ap,envmap_vertex:gp,fog_vertex:_p,fog_pars_vertex:xp,fog_fragment:vp,fog_pars_fragment:yp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:Mp,lights_lambert_fragment:bp,lights_lambert_pars_fragment:Tp,lights_pars_begin:wp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Rp,lights_phong_fragment:Cp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Pp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Np,lights_fragment_maps:Dp,lights_fragment_end:Up,lightprobes_pars_fragment:Fp,logdepthbuf_fragment:Op,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:kp,map_fragment:Gp,map_pars_fragment:Vp,map_particle_fragment:Hp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:qp,morphinstance_vertex:Yp,morphcolor_vertex:Zp,morphnormal_vertex:Jp,morphtarget_pars_vertex:$p,morphtarget_vertex:Kp,normal_fragment_begin:jp,normal_fragment_maps:Qp,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:am,iridescence_pars_fragment:om,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:hm,project_vertex:um,dithering_fragment:dm,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:_m,shadowmap_vertex:xm,shadowmask_pars_fragment:vm,skinbase_vertex:ym,skinning_pars_vertex:Sm,skinning_vertex:Mm,skinnormal_vertex:bm,specularmap_fragment:Tm,specularmap_pars_fragment:wm,tonemapping_fragment:Am,tonemapping_pars_fragment:Em,transmission_fragment:Rm,transmission_pars_fragment:Cm,uv_pars_fragment:Im,uv_pars_vertex:Pm,uv_vertex:Lm,worldpos_vertex:Nm,background_vert:Dm,background_frag:Um,backgroundCube_vert:Fm,backgroundCube_frag:Om,cube_vert:Bm,cube_frag:zm,depth_vert:km,depth_frag:Gm,distance_vert:Vm,distance_frag:Hm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:qm,linedashed_frag:Ym,meshbasic_vert:Zm,meshbasic_frag:Jm,meshlambert_vert:$m,meshlambert_frag:Km,meshmatcap_vert:jm,meshmatcap_frag:Qm,meshnormal_vert:e0,meshnormal_frag:t0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:a0,meshtoon_frag:o0,points_vert:l0,points_frag:c0,shadow_vert:h0,shadow_frag:u0,sprite_vert:d0,sprite_frag:f0},Hr=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new rn(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:rs});r.uniforms.tEquirect.value=t;let a=new zt(s,r),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=fn),new zs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Jo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zs(1,10,null),this._boxMesh=new zt(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===bi||e.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $o(i,e,t){return new Hr(i,{minFilter:Ti,generateMipmaps:e,type:Zn,colorSpace:lr,depthBuffer:t})}function qs(i,e,t){return new ai({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:mn,blending:rs,depthTest:!1,depthWrite:!1})}function gu(i){return qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _u(i){return qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p0=256,xu=256,m0=512,Tc=class{constructor(e){this._cubeMapGenerator=new Jo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qo(6/r),16),p0),o=Math.min(2*a,xu),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$o(a,!1,!1),n.texture.minFilter=fn);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=g0());let p=this._blurMaterial.uniforms;return p.envMap.value=g.texture,p.falloff.value=-.5/(d*d),p.level.value=Math.log2(g.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===bi||e.mapping===zi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(qo(s),xu),m0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$o(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function g0(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ie={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},hi={basic:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:an([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:an([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new je(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:an([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:an([Ie.points,Ie.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:an([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:an([Ie.common,Ie.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:an([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:an([Ie.sprite,Ie.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:an([Ie.common,Ie.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:an([Ie.lights,Ie.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};hi.physical={uniforms:an([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Yo={r:0,b:0,g:0},_0=new ct,Bu=new $e;Bu.set(-1,0,0,0,1,0,0,0,1);function x0(i,e,t,n,s,r){let a=new je(0),o=s===!0?0:1,l,c,d=null,g=0,p=null,_=new WeakMap,v=null;function x(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let h=S.mapping;(h===bi||h===zi||h===Nr||h===Dr)&&y.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(y):S=e.get(S)}return S}function f(y){let S=y.background,h=_.get(y);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},_.set(y,h));let M=y.backgroundBlurriness;if(h.texture!==S||h.version!==S.pmremVersion||h.blurriness!==M){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;v===null&&(v=new Tc(i)),h.renderTarget=v.fromTexture(S,M,h.renderTarget),h.texture!==S&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),S.addEventListener("dispose",h.onTextureDispose),h.texture=S),h.version=S.pmremVersion,h.blurriness=M}return h.renderTarget.texture}function u(y){let S=!1,h=x(y);h===null?T(a,o):h&&h.isColor&&(T(h,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(y,S){let h=x(S);h&&h.isCubeTexture?(c===void 0&&(c=new zt(new rn(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:ls(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(S.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bu),c.material.toneMapped=ot.getTransfer(h.colorSpace)!==gt,(d!==h||g!==h.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=h,g=h.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new zt(new Ln(2,2),new ai({name:"BackgroundMaterial",uniforms:ls(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(h.colorSpace)!==gt,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(d!==h||g!==h.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=h,g=h.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function T(y,S){y.getRGB(Yo,fc(i)),t.buffers.color.setClear(Yo.r,Yo.g,Yo.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,T(a,o)},render:u,addToRenderList:w,dispose:m}}function v0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(L,U,N,P,D){let Z=!1,O=g(L,P,N,U);r!==O&&(r=O,c(r.object)),Z=_(L,P,N,D),Z&&v(L,P,N,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,m(L,U,N,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function d(L){return i.deleteVertexArray(L)}function g(L,U,N,P){let D=P.wireframe===!0,Z=n[U.id];Z===void 0&&(Z={},n[U.id]=Z);let O=L.isInstancedMesh===!0?L.id:0,Y=Z[O];Y===void 0&&(Y={},Z[O]=Y);let q=Y[N.id];q===void 0&&(q={},Y[N.id]=q);let ae=q[D];return ae===void 0&&(ae=p(l()),q[D]=ae),ae}function p(L){let U=[],N=[],P=[];for(let D=0;D<t;D++)U[D]=0,N[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:P,object:L,attributes:{},index:null}}function _(L,U,N,P){let D=r.attributes,Z=U.attributes,O=0,Y=N.getAttributes();for(let q in Y)if(Y[q].location>=0){let Q=D[q],ue=Z[q];if(ue===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor)),Q===void 0||Q.attribute!==ue||ue&&Q.data!==ue.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function v(L,U,N,P){let D={},Z=U.attributes,O=0,Y=N.getAttributes();for(let q in Y)if(Y[q].location>=0){let Q=Z[q];Q===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let ue={};ue.attribute=Q,Q&&Q.data&&(ue.data=Q.data),D[q]=ue,O++}r.attributes=D,r.attributesNum=O,r.index=P}function x(){let L=r.newAttributes;for(let U=0,N=L.length;U<N;U++)L[U]=0}function f(L){u(L,0)}function u(L,U){let N=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;N[L]=1,P[L]===0&&(i.enableVertexAttribArray(L),P[L]=1),D[L]!==U&&(i.vertexAttribDivisor(L,U),D[L]=U)}function w(){let L=r.newAttributes,U=r.enabledAttributes;for(let N=0,P=U.length;N<P;N++)U[N]!==L[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function T(L,U,N,P,D,Z,O){O===!0?i.vertexAttribIPointer(L,U,N,D,Z):i.vertexAttribPointer(L,U,N,P,D,Z)}function m(L,U,N,P){x();let D=P.attributes,Z=N.getAttributes(),O=U.defaultAttributeValues;for(let Y in Z){let q=Z[Y];if(q.location>=0){let ae=D[Y];if(ae===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor)),ae!==void 0){let Q=ae.normalized,ue=ae.itemSize,Ce=e.get(ae);if(Ce===void 0)continue;let k=Ce.buffer,ce=Ce.type,xe=Ce.bytesPerElement,Ee=ce===i.INT||ce===i.UNSIGNED_INT||ae.gpuType===oo;if(ae.isInterleavedBufferAttribute){let ge=ae.data,Se=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,ke=ae.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let ye=0;ye<q.locationSize;ye++)u(q.location+ye,ge.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ye=0;ye<q.locationSize;ye++)f(q.location+ye);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ye=0;ye<q.locationSize;ye++)T(q.location+ye,ue/q.locationSize,ce,Q,Se*xe,(ke+ue/q.locationSize*ye)*xe,Ee)}else{if(ae.isInstancedBufferAttribute){for(let ge=0;ge<q.locationSize;ge++)u(q.location+ge,ae.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ge=0;ge<q.locationSize;ge++)f(q.location+ge);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ge=0;ge<q.locationSize;ge++)T(q.location+ge,ue/q.locationSize,ce,Q,ue*xe,ue/q.locationSize*ge*xe,Ee)}}else if(O!==void 0){let Q=O[Y];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(q.location,Q);break;case 3:i.vertexAttrib3fv(q.location,Q);break;case 4:i.vertexAttrib4fv(q.location,Q);break;default:i.vertexAttrib1fv(q.location,Q)}}}}w()}function y(){C();for(let L in n){let U=n[L];for(let N in U){let P=U[N];for(let D in P){let Z=P[D];for(let O in Z)d(Z[O].object),delete Z[O];delete P[D]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let N in U){let P=U[N];for(let D in P){let Z=P[D];for(let O in Z)d(Z[O].object),delete Z[O];delete P[D]}}delete n[L.id]}function h(L){for(let U in n){let N=n[U];for(let P in N){let D=N[P];if(D[L.id]===void 0)continue;let Z=D[L.id];for(let O in Z)d(Z[O].object),delete Z[O];delete D[L.id]}}}function M(L){for(let U in n){let N=n[U],P=L.isInstancedMesh===!0?L.id:0,D=N[P];if(D!==void 0){for(let Z in D){let O=D[Z];for(let Y in O)d(O[Y].object),delete O[Y];delete D[Z]}delete N[P],Object.keys(N).length===0&&delete n[U]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:h,initAttributes:x,enableAttribute:f,disableUnusedAttributes:w}}function y0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let p=0;for(let _=0;_<d;_++)p+=c[_];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(h){return!(h!==Jn&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){let M=h===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==gn&&h!==_n&&!M&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Ze("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:_,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:f,maxAttributes:u,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:m,maxSamples:y,samples:S}}function M0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Xn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let _=g.length!==0||p||n!==0||s;return s=p,n=g.length,_},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){t=d(g,p,0)},this.setState=function(g,p,_){let v=g.clippingPlanes,x=g.clipIntersection,f=g.clipShadows,u=i.get(g);if(!s||v===null||v.length===0||r&&!f)r?d(null):c();else{let w=r?0:n,T=w*4,m=u.clippingState||null;l.value=m,m=d(v,p,T,_);for(let y=0;y!==T;++y)m[y]=t[y];u.clippingState=m,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(g,p,_,v){let x=g!==null?g.length:0,f=null;if(x!==0){if(f=l.value,v!==!0||f===null){let u=_+x*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(f===null||f.length<u)&&(f=new Float32Array(u));for(let T=0,m=_;T!==x;++T,m+=4)a.copy(g[T]).applyMatrix4(w,o),a.normal.toArray(f,m),f[m+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}var vu=256,b0=3,T0=20,zu=256,ku=16,w0=3,A0=new H,E0=new je,Xs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=A0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,p=l.autoClearColor,_=l.autoClearDepth,v=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(E0));let f=new zs(n,s,d);return f.position.copy(o),f.update(l,e),l.autoClear=g,l.autoClearColor=p,l.autoClearDepth=_,l.autoClearStencil=v,e.background=x,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vu,qo(e))}_fromTexture(e,t){e.mapping===bi||e.mapping===zi?this._setSize(e.image.length===0?vu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$o(e,!1,!1),n=Math.log2(e)-b0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$o(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R0(),this._integrationMaterial=C0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ku);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-w0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(zu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=I0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function R0(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function C0(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ku}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function I0(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function P0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,_=!1){return p==null?null:_?a(p):r(p)}function r(p){if(p&&p.isTexture){let _=p.mapping;if(_===Nr||_===Dr)if(e.has(p)){let v=e.get(p).texture;return o(v,p.mapping)}else{let v=p.image;if(v&&v.height>0){let x=new Hr(v.height);return x.fromEquirectangularTexture(i,p),e.set(p,x),p.addEventListener("dispose",c),o(x.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let _=p.mapping,v=_===Nr||_===Dr,x=_===bi||_===zi;if(v||x){let f=t.get(p),u=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==u)return n===null&&(n=new Xs(i)),f=v?n.fromEquirectangular(p,f):n.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),f.texture;if(f!==void 0)return f.texture;{let w=p.image;return v&&w&&w.height>0||x&&w&&l(w)?(n===null&&(n=new Xs(i)),f=v?n.fromEquirectangular(p):n.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),p.addEventListener("dispose",d),f.texture):null}}}return p}function o(p,_){return _===Nr?p.mapping=bi:_===Dr&&(p.mapping=zi),p}function l(p){let _=0,v=6;for(let x=0;x<v;x++)p[x]!==void 0&&_++;return _===v}function c(p){let _=p.target;_.removeEventListener("dispose",c);let v=e.get(_);v!==void 0&&(e.delete(_),v.dispose())}function d(p){let _=p.target;_.removeEventListener("dispose",d);let v=t.get(_);v!==void 0&&(t.delete(_),v.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function L0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&In("WebGLRenderer: "+n+" extension not supported."),s}}}function N0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let f in v.attributes)e.remove(v.attributes[f]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let x=r.get(v);x&&(e.remove(x),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function d(v){let x=v.attributes;for(let f in x)e.update(x[f],i.ARRAY_BUFFER)}function g(v){let x=v.index,f=v.attributes.position,u=0;if(f===void 0)return;let w=x!==null?x.count:f.count-1,T=f.count>=65535?Ns:Ls,m=new T(Math.ceil(w/3)*6,1),y=m.array;if(x!==null){let h=x.array;u=x.version;for(let M=0,C=0;M<w;M+=3){let R=h[M+0],L=h[M+1],U=h[M+2];y[C++]=R,y[C++]=L,y[C++]=L,y[C++]=U,y[C++]=U,y[C++]=R}}else{u=f.version;for(let h=0,M=0;h<w;h+=3){let C=h+0,R=h+1,L=h+2;y[M++]=C,y[M++]=R,y[M++]=R,y[M++]=L,y[M++]=L,y[M++]=C}}m.version=u;let S=r.get(v);S&&e.remove(S),r.set(v,m)}function p(v){let x=r.get(v);if(x){let f=v.index;f!==null&&x.version<f.version&&g(v)}else g(v);return r.get(v)}function _(){for(let v in s){let x=s[v].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:p,dispose:_}}function D0(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,p){i.drawElements(n,p,r,g*a),t.update(p,n,1)}function c(g,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,g*a,_),t.update(p,n,_))}function d(g,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,g,0,_);let x=0;for(let f=0;f<_;f++)x+=p[f];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function U0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function F0(i,e,t){let n=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=d!==void 0?d.length:0,p=n.get(o);if(p===void 0||p.count!==g){let C=function(){h.dispose(),n.delete(o),o.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],T=0;_===!0&&(T=1),v===!0&&(T=2),x===!0&&(T=3);let m=o.attributes.position.count*T,y=1;m>e.maxTextureSize&&(y=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let S=new Float32Array(m*y*4*g),h=new ur(S,m,y,g);h.type=_n,h.needsUpdate=!0;let M=T*4;for(let R=0;R<g;R++){let L=f[R],U=u[R],N=w[R],P=m*y*4*R;for(let D=0;D<L.count;D++){let Z=D*M;_===!0&&(s.fromBufferAttribute(L,D),S[P+Z+0]=s.x,S[P+Z+1]=s.y,S[P+Z+2]=s.z,S[P+Z+3]=0),v===!0&&(s.fromBufferAttribute(U,D),S[P+Z+4]=s.x,S[P+Z+5]=s.y,S[P+Z+6]=s.z,S[P+Z+7]=0),x===!0&&(s.fromBufferAttribute(N,D),S[P+Z+8]=s.x,S[P+Z+9]=s.y,S[P+Z+10]=s.z,S[P+Z+11]=N.itemSize===4?s.w:1)}}p={count:g,texture:h,size:new be(m,y)},n.set(o,p),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];let v=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function O0(i,e,t,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,g=c.geometry,p=e.get(c,g);if(r.get(p)!==d&&(e.update(p),r.set(p,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let _=c.skeleton;r.get(_)!==d&&(_.update(),r.set(_,d))}return p}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var B0={[ql]:"LINEAR_TONE_MAPPING",[Yl]:"REINHARD_TONE_MAPPING",[Zl]:"CINEON_TONE_MAPPING",[Lr]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Kl]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function z0(i,e,t,n,s,r){let a=new Sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Wt;d.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new rt([0,2,0,0,2,0],2));let g=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new zt(d,g),_=new Ir(-1,1,1,-1,0,1),v=null,x=null,f=!1,u,w=null,T=[],m=!1,y=performance.now();this.setSize=function(S,h){a.setSize(S,h),o!==null&&o.setSize(S,h),l!==null&&l.setSize(S,h);for(let M=0;M<T.length;M++){let C=T[M];C.setSize&&C.setSize(S,h)}},this.setEffects=function(S){T=S,m=T.length>0&&T[0].isRenderPass===!0;let h=a.width,M=a.height;T.length>0&&o===null&&(o=new Sn(h,M,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(h,M,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Si(h,M),r===!0&&(c.format=li,c.type=os)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<T.length;R++){let L=T[R];L.setSize&&L.setSize(h,M),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,h){if(f||S.toneMapping===oi&&T.length===0)return!1;if(w=h,h!==null){let M=h.width,C=h.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return m===!1&&S.setRenderTarget(a),u=S.toneMapping,S.toneMapping=oi,!0},this.hasRenderPass=function(){return m},this.end=function(S){S.toneMapping=u,f=!0;let h=performance.now(),M=(h-y)/1e3;y=h;let C=a,R=o;for(let L=0;L<T.length;L++){let U=T[L];U.enabled!==!1&&(U.render(S,R,C,M),U.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(v!==S.outputColorSpace||x!==S.toneMapping){v=S.outputColorSpace,x=S.toneMapping,g.defines={},ot.getTransfer(v)===gt&&(g.defines.SRGB_TRANSFER="");let L=B0[x];L&&(g.defines[L]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(w),S.render(p,_),w=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),g.dispose()}}var Gu=new pn,Vu=new Si(1,1),Hu=new gr(1),Wu=new ur,Xu=new Fa,qu=new mr,yu=[],Su=[],Mu=new Float32Array(16),bu=new Float32Array(9),Tu=new Float32Array(4);function Ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yu[s];if(r===void 0&&(r=new Float32Array(s),yu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jo(i,e){let t=Su[e];t===void 0&&(t=new Int32Array(e),Su[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function k0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function W0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Tu.set(n),i.uniformMatrix2fv(this.addr,!1,Tu),Vt(t,n)}}function X0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;bu.set(n),i.uniformMatrix3fv(this.addr,!1,bu),Vt(t,n)}}function q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Mu.set(n),i.uniformMatrix4fv(this.addr,!1,Mu),Vt(t,n)}}function Y0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function K0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Qo(i){return i.version===0&&(i.compareFunction=lc,i.needsUpdate=!0),i}function tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qo(Vu):r=Gu,t.setTexture2D(e||r,s)}function ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xu,s)}function ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qo(Hu):r=qu,t.setTextureCube(e||r,s)}function sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wu,s)}function rg(i){switch(i){case 5126:return k0;case 35664:return G0;case 35665:return V0;case 35666:return H0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return $0;case 5125:return K0;case 36294:return j0;case 36295:return Q0;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}function ag(i,e){i.uniform1fv(this.addr,e)}function og(i,e){let t=Ys(e,this.size,2);i.uniform2fv(this.addr,t)}function lg(i,e){let t=Ys(e,this.size,3);i.uniform3fv(this.addr,t)}function cg(i,e){let t=Ys(e,this.size,4);i.uniform4fv(this.addr,t)}function hg(i,e){let t=Ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ug(i,e){let t=Ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dg(i,e){let t=Ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fg(i,e){i.uniform1iv(this.addr,e)}function pg(i,e){i.uniform2iv(this.addr,e)}function mg(i,e){i.uniform3iv(this.addr,e)}function gg(i,e){i.uniform4iv(this.addr,e)}function _g(i,e){i.uniform1uiv(this.addr,e)}function xg(i,e){i.uniform2uiv(this.addr,e)}function vg(i,e){i.uniform3uiv(this.addr,e)}function yg(i,e){i.uniform4uiv(this.addr,e)}function Sg(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qo(Vu):a=Gu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Mg(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xu,r[a])}function bg(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qo(Hu):a=qu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Tg(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wu,r[a])}function wg(i){switch(i){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return xg;case 36295:return vg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Tg}}var wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rg(t.type)}},Ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wg(t.type)}},Ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function wu(i,e){i.seq.push(e),i.map[e.id]=e}function Ag(i,e,t){let n=i.name,s=n.length;for(Mc.lastIndex=0;;){let r=Mc.exec(n),a=Mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wu(t,c===void 0?new wc(o,i,e):new Ac(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new Ec(o),wu(t,g)),t=g}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ag(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Au(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Eg=37297,Rg=0;function Cg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Eu=new $e;function Ig(i){ot._getMatrix(Eu,ot.workingColorSpace,i);let e=`mat3( ${Eu.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case cr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ru(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cg(i.getShaderSource(e),o)}else return r}function Pg(i,e){let t=Ig(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lg={[ql]:"Linear",[Yl]:"Reinhard",[Zl]:"Cineon",[Lr]:"ACESFilmic",[$l]:"AgX",[Kl]:"Neutral",[Jl]:"Custom"};function Ng(i,e){let t=Lg[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zo=new H;function Dg(){ot.getLuminanceCoefficients(Zo);let i=Zo.x.toFixed(4),e=Zo.y.toFixed(4),t=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function Fg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Og(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Vr(i){return i!==""}function Cu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Iu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(Bg,zg)}function zg(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rc(t)}var kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(i){return i.replace(kg,Gg)}function Gg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Vg={[ss]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Hg(i){return Vg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wg={[zi]:"ENVMAP_MODE_REFRACTION"};function Xg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qg={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[qh]:"ENVMAP_BLENDING_MIX",[Yh]:"ENVMAP_BLENDING_ADD"};function Yg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qg[i.combine]||"ENVMAP_BLENDING_NONE"}function Zg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Hg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Xg(t),g=Yg(t),p=Ug(t),_=Fg(r),v=s.createProgram(),x,f,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Vr).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Vr).join(`
`),f.length>0&&(f+=`
`)):(x=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),f=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?nt.tonemapping_pars_fragment:"",t.toneMapping!==oi?Ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Pg("linearToOutputTexel",t.outputColorSpace),Dg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),a=Rc(a),a=Cu(a,t),a=Iu(a,t),o=Rc(o),o=Cu(o,t),o=Iu(o,t),a=Pu(a),o=Pu(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=u+x+a,T=u+f+o,m=Au(s,s.VERTEX_SHADER,w),y=Au(s,s.FRAGMENT_SHADER,T);s.attachShader(v,m),s.attachShader(v,y),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(m)||"",N=s.getShaderInfoLog(y)||"",P=L.trim(),D=U.trim(),Z=N.trim(),O=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,m,y);else{let q=Ru(s,m,"vertex"),ae=Ru(s,y,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+q+`
`+ae)}else P!==""?Ze("WebGLProgram: Program Info Log:",P):(D===""||Z==="")&&(Y=!1);Y&&(R.diagnostics={runnable:O,programLog:P,vertexShader:{log:D,prefix:x},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(m),s.deleteShader(y),h=new Ws(s,v),M=Og(s,v)}let h;this.getUniforms=function(){return h===void 0&&S(this),h};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(v,Eg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=m,this.fragmentShader=y,this}var Jg=0,Cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ic(e),t.set(e,n)),n}},Ic=class{constructor(e){this.id=Jg++,this.code=e,this.usedTimes=0}};function $g(i){return i===ki||i===zr||i===kr}function Kg(i,e,t,n,s,r){let a=new Is,o=new Cc,l=new Set,c=[],d=new Map,g=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(h){return l.add(h),h===0?"uv":`uv${h}`}function v(h,M,C,R,L,U){let N=R.fog,P=L.geometry,D=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?R.environment:null,Z=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,O=e.get(h.envMap||D,Z),Y=p[h.type],q=n.precision;h.precision!==null&&(q=n.getMaxPrecision(h.precision),q!==h.precision&&Ze("WebGLProgram.getParameters:",h.precision,"not supported, using",q,"instead."));let ae=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Q=ae!==void 0?ae.length:0,ue=0;P.morphAttributes.position!==void 0&&(ue=1),P.morphAttributes.normal!==void 0&&(ue=2),P.morphAttributes.color!==void 0&&(ue=3);let Ce,k,ce,xe;if(Y){let fe=hi[Y];Ce=fe.vertexShader,k=fe.fragmentShader}else{Ce=h.vertexShader,k=h.fragmentShader;let fe=o.getVertexShaderStage(h),We=o.getFragmentShaderStage(h);o.update(h,fe,We),ce=fe.id,xe=We.id}let Ee=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Se=L.isInstancedMesh===!0,ke=L.isBatchedMesh===!0,ye=!!h.map,Ve=!!h.matcap,Ne=!!O,oe=Ne&&O.isPMREMTexture===!0,pe=!!h.aoMap,ve=!!h.lightMap,Re=!!h.bumpMap&&h.wireframe===!1,Te=!!h.normalMap,Fe=!!h.displacementMap,ze=!!h.emissiveMap,et=!!h.metalnessMap,Ke=!!h.roughnessMap,lt=h.anisotropy>0,B=h.clearcoat>0,bt=h.diffuseRoughness>0,Qe=h.dispersion>0,mt=h.retroreflectivity>0,de=h.iridescence>0,xt=h.sheen>0,He=h.transmission>0,J=lt&&!!h.anisotropyMap,E=B&&!!h.clearcoatMap,b=B&&!!h.clearcoatNormalMap,V=B&&!!h.clearcoatRoughnessMap,se=bt&&!!h.diffuseRoughnessMap,ee=de&&!!h.iridescenceMap,F=de&&!!h.iridescenceThicknessMap,z=xt&&!!h.sheenColorMap,W=xt&&!!h.sheenRoughnessMap,X=!!h.specularMap,re=!!h.specularColorMap,me=!!h.specularIntensityMap,I=He&&!!h.transmissionMap,$=He&&!!h.thicknessMap,le=!!h.gradientMap,ie=!!h.alphaMap,he=h.alphaTest>0,Me=!!h.alphaHash,De=!!h.extensions,te=oi;h.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(te=i.toneMapping);let Ue=oe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,_e={shaderID:Y,shaderType:h.type,shaderName:h.name,vertexShader:Ce,fragmentShader:k,defines:h.defines,customVertexShaderID:ce,customFragmentShaderID:xe,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:q,batching:ke,batchingColor:ke&&L._colorsTexture!==null,instancing:Se,instancingColor:Se&&L.instanceColor!==null,instancingMorph:Se&&L.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:ye,matcap:Ve,envMap:Ne,envMapMode:Ne&&O.mapping,envMapPMREM:oe,envMapMaxLod:oe?Ue.length-1:null,envMapSize:oe?Ue[0].width:null,aoMap:pe,lightMap:ve,bumpMap:Re,normalMap:Te,displacementMap:Fe,emissiveMap:ze,normalMapObjectSpace:Te&&h.normalMapType===$h,normalMapTangentSpace:Te&&h.normalMapType===Xo,packedNormalMap:Te&&h.normalMapType===Xo&&$g(h.normalMap.format),metalnessMap:et,roughnessMap:Ke,anisotropy:lt,anisotropyMap:J,clearcoat:B,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:bt,diffuseRoughnessMap:se,dispersion:Qe,retroreflection:mt,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:F,sheen:xt,sheenColorMap:z,sheenRoughnessMap:W,specularMap:X,specularColorMap:re,specularIntensityMap:me,transmission:He,transmissionMap:I,thicknessMap:$,gradientMap:le,opaque:h.transparent===!1&&h.blending===Gs&&h.alphaToCoverage===!1,alphaMap:ie,alphaTest:he,alphaHash:Me,combine:h.combine,mapUv:ye&&_(h.map.channel),aoMapUv:pe&&_(h.aoMap.channel),lightMapUv:ve&&_(h.lightMap.channel),bumpMapUv:Re&&_(h.bumpMap.channel),normalMapUv:Te&&_(h.normalMap.channel),displacementMapUv:Fe&&_(h.displacementMap.channel),emissiveMapUv:ze&&_(h.emissiveMap.channel),metalnessMapUv:et&&_(h.metalnessMap.channel),roughnessMapUv:Ke&&_(h.roughnessMap.channel),anisotropyMapUv:J&&_(h.anisotropyMap.channel),clearcoatMapUv:E&&_(h.clearcoatMap.channel),clearcoatNormalMapUv:b&&_(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&_(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&_(h.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&_(h.iridescenceMap.channel),iridescenceThicknessMapUv:F&&_(h.iridescenceThicknessMap.channel),sheenColorMapUv:z&&_(h.sheenColorMap.channel),sheenRoughnessMapUv:W&&_(h.sheenRoughnessMap.channel),specularMapUv:X&&_(h.specularMap.channel),specularColorMapUv:re&&_(h.specularColorMap.channel),specularIntensityMapUv:me&&_(h.specularIntensityMap.channel),transmissionMapUv:I&&_(h.transmissionMap.channel),thicknessMapUv:$&&_(h.thicknessMap.channel),alphaMapUv:ie&&_(h.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Te||lt),vertexNormals:!!P.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(ye||ie),fog:!!N,useFog:h.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||P.attributes.normal===void 0&&Te===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ue,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:ye&&h.map.isVideoTexture===!0&&ot.getTransfer(h.map.colorSpace)===gt,decodeVideoTextureEmissive:ze&&h.emissiveMap.isVideoTexture===!0&&ot.getTransfer(h.emissiveMap.colorSpace)===gt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Nn,flipSided:h.side===mn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:De&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&h.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function x(h){let M=[];if(h.shaderID?M.push(h.shaderID):(M.push(h.customVertexShaderID),M.push(h.customFragmentShaderID)),h.defines!==void 0)for(let C in h.defines)M.push(C),M.push(h.defines[C]);return h.isRawShaderMaterial===!1&&(f(M,h),u(M,h)),M.push(h.customProgramCacheKey),M.join()}function f(h,M){h.push(M.precision),h.push(M.outputColorSpace),h.push(M.envMapMode),h.push(M.envMapPMREM),h.push(M.envMapMaxLod),h.push(M.envMapSize),h.push(M.mapUv),h.push(M.alphaMapUv),h.push(M.lightMapUv),h.push(M.aoMapUv),h.push(M.bumpMapUv),h.push(M.normalMapUv),h.push(M.displacementMapUv),h.push(M.emissiveMapUv),h.push(M.metalnessMapUv),h.push(M.roughnessMapUv),h.push(M.anisotropyMapUv),h.push(M.clearcoatMapUv),h.push(M.clearcoatNormalMapUv),h.push(M.clearcoatRoughnessMapUv),h.push(M.diffuseRoughnessMapUv),h.push(M.iridescenceMapUv),h.push(M.iridescenceThicknessMapUv),h.push(M.sheenColorMapUv),h.push(M.sheenRoughnessMapUv),h.push(M.specularMapUv),h.push(M.specularColorMapUv),h.push(M.specularIntensityMapUv),h.push(M.transmissionMapUv),h.push(M.thicknessMapUv),h.push(M.combine),h.push(M.fogExp2),h.push(M.sizeAttenuation),h.push(M.morphTargetsCount),h.push(M.numSunLights),h.push(M.numDirLights),h.push(M.numPointLights),h.push(M.numSpotLights),h.push(M.numSpotLightMaps),h.push(M.numHemiLights),h.push(M.numRectAreaLights),h.push(M.numSunLightShadows),h.push(M.numDirLightShadows),h.push(M.numPointLightShadows),h.push(M.numSpotLightShadows),h.push(M.numSpotLightShadowsWithMaps),h.push(M.numLightProbeGrids),h.push(M.shadowMapType),h.push(M.toneMapping),h.push(M.numClippingPlanes),h.push(M.numClipIntersection),h.push(M.depthPacking)}function u(h,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function w(h){let M=p[h.type],C;if(M){let R=hi[M];C=fu.clone(R.uniforms)}else C=h.uniforms;return C}function T(h,M){let C=d.get(M);return C!==void 0?++C.usedTimes:(C=new Zg(i,M,h,s),c.push(C),d.set(M,C)),C}function m(h){if(--h.usedTimes===0){let M=c.indexOf(h);c[M]=c[c.length-1],c.pop(),d.delete(h.cacheKey),h.destroy()}}function y(h){o.remove(h)}function S(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:w,acquireProgram:T,releaseProgram:m,releaseShaderCache:y,programs:c,dispose:S}}function jg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Du(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p){let _=0;return p.isInstancedMesh&&(_+=2),p.isSkinnedMesh&&(_+=1),_}function o(p,_,v,x,f,u){let w=i[e];return w===void 0?(w={id:p.id,object:p,geometry:_,material:v,materialVariant:a(p),groupOrder:x,renderOrder:p.renderOrder,z:f,group:u},i[e]=w):(w.id=p.id,w.object=p,w.geometry=_,w.material=v,w.materialVariant=a(p),w.groupOrder=x,w.renderOrder=p.renderOrder,w.z=f,w.group=u),e++,w}function l(p,_,v,x,f,u,w){w.reversedDepth===!0&&(f=-f);let T=o(p,_,v,x,f,u);v.transmission>0?n.push(T):v.transparent===!0?s.push(T):t.push(T)}function c(p,_,v,x,f,u){let w=o(p,_,v,x,f,u);v.transmission>0?n.unshift(w):v.transparent===!0?s.unshift(w):t.unshift(w)}function d(p,_){t.length>1&&t.sort(p||Qg),n.length>1&&n.sort(_||Nu),s.length>1&&s.sort(_||Nu)}function g(){for(let p=e,_=i.length;p<_;p++){let v=i[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:d}}function e_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Du,i.set(n,[a])):s>=r.length?(a=new Du,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function t_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new je};break;case"SpotLight":t={position:new H,direction:new H,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function n_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var i_=0;function s_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r_(i){let e=new t_,t=n_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ct,a=new ct;function o(c){let d=0,g=0,p=0,_=0,v=0,x=0,f=0,u=0,w=0,T=0,m=0,y=0,S=0,h=0,M=0,C=0;c.sort(s_);for(let L=0,U=c.length;L<U;L++){let N=c[L],P=N.color,D=N.intensity,Z=N.distance,O=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ki?O=N.shadow.map.texture:O=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=P.r*D,g+=P.g*D,p+=P.b*D;else if(N.isSunLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ae=t.get(N);ae.shadowIntensity=q.intensity,ae.shadowBias=q.bias,ae.shadowNormalBias=q.normalBias,ae.shadowRadius=q.radius,ae.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[v]=ae,n.sunShadowMap[v]=O;let Q=q.getViewportCount();for(let ue=0;ue<Q;ue++)n.sunShadowMatrix[x+ue]=q.getMatrix(ue),n.sunShadowCascade[x+ue]=q._cascadeData[ue];x+=Q,v++}n.sun[_]=Y,_++}else if(N.isDirectionalLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ae=t.get(N);ae.shadowIntensity=q.intensity,ae.shadowBias=q.bias,ae.shadowNormalBias=q.normalBias,ae.shadowRadius=q.radius,ae.shadowMapSize=q.mapSize,n.directionalShadow[f]=ae,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=N.shadow.matrix,y++}n.directional[f]=Y,f++}else if(N.isSpotLight){let Y=e.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(P).multiplyScalar(D),Y.distance=Z,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[w]=Y;let q=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,q.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[w]=q.matrix,N.castShadow){let ae=t.get(N);ae.shadowIntensity=q.intensity,ae.shadowBias=q.bias,ae.shadowNormalBias=q.normalBias,ae.shadowRadius=q.radius,ae.shadowMapSize=q.mapSize,n.spotShadow[w]=ae,n.spotShadowMap[w]=O,h++}w++}else if(N.isRectAreaLight){let Y=e.get(N);Y.color.copy(P).multiplyScalar(D),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=Y,T++}else if(N.isPointLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){let q=N.shadow,ae=t.get(N);ae.shadowIntensity=q.intensity,ae.shadowBias=q.bias,ae.shadowNormalBias=q.normalBias,ae.shadowRadius=q.radius,ae.shadowMapSize=q.mapSize,ae.shadowCameraNear=q.camera.near,ae.shadowCameraFar=q.camera.far,n.pointShadow[u]=ae,n.pointShadowMap[u]=O,n.pointShadowMatrix[u]=N.shadow.matrix,S++}n.point[u]=Y,u++}else if(N.isHemisphereLight){let Y=e.get(N);Y.skyColor.copy(N.color).multiplyScalar(D),Y.groundColor.copy(N.groundColor).multiplyScalar(D),n.hemi[m]=Y,m++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=g,n.ambient[2]=p;let R=n.hash;(R.sunLength!==_||R.directionalLength!==f||R.pointLength!==u||R.spotLength!==w||R.rectAreaLength!==T||R.hemiLength!==m||R.numSunShadows!==v||R.numDirectionalShadows!==y||R.numPointShadows!==S||R.numSpotShadows!==h||R.numSpotMaps!==M)&&(n.sun.length=_,n.directional.length=f,n.spot.length=w,n.rectArea.length=T,n.point.length=u,n.hemi.length=m,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,R.sunLength=_,R.directionalLength=f,R.pointLength=u,R.spotLength=w,R.rectAreaLength=T,R.hemiLength=m,R.numSunShadows=v,R.numDirectionalShadows=y,R.numPointShadows=S,R.numSpotShadows=h,R.numSpotMaps=M,n.version=i_++)}function l(c,d){let g=0,p=0,_=0,v=0,x=0,f=0,u=d.matrixWorldInverse;for(let w=0,T=c.length;w<T;w++){let m=c[w];if(m.isSunLight){let y=n.sun[g];y.direction.setFromMatrixPosition(m.matrixWorld),y.direction.transformDirection(u),g++}else if(m.isDirectionalLight){let y=n.directional[p];y.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(u),p++}else if(m.isSpotLight){let y=n.spot[v];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(u),y.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(u),v++}else if(m.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(u),a.identity(),r.copy(m.matrixWorld),r.premultiply(u),a.extractRotation(r),y.halfWidth.set(m.width*.5,0,0),y.halfHeight.set(0,m.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(m.isPointLight){let y=n.point[_];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(u),_++}else if(m.isHemisphereLight){let y=n.hemi[f];y.direction.setFromMatrixPosition(m.matrixWorld),y.direction.transformDirection(u),f++}}}return{setup:o,setupView:l,state:n}}function Uu(i){let e=new r_(i),t=[],n=[],s=[];function r(g){d.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function l(){e.setup(t),s.sort((g,p)=>g.priority-p.priority||g.id-p.id)}function c(g){e.setupView(t,g)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function a_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Uu(i),e.set(s,[o])):r>=a.length?(o=new Uu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,c_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],h_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Fu=new ct,Gr=new H,bc=new H;function u_(i,e,t){let n=new Di,s=new be,r=new be,a=new St,o=new Wa,l=new Xa,c={},d=t.maxTextureSize,g={[Bi]:mn,[mn]:Bi,[Nn]:Nn},p=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:o_,fragmentShader:l_}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new Wt;v.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(v,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ss;let u=this.type;this.render=function(S,h,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===Eh&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ss);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(rs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=u!==this.type;N&&h.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=S.length;P<D;P++){let Z=S[P],O=Z.shadow;if(O===void 0){Ze("WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Y=O.getFrameExtents();s.multiply(Y),r.copy(O.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Y.x),s.x=r.x*Y.x,O.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Y.y),s.y=r.y*Y.y,O.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ks){if(Z.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Sn(s.x,s.y,{format:ki,type:Zn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),O.map.texture.name=Z.name+".shadowMap",O.map.depthTexture=new Si(s.x,s.y,_n),O.map.depthTexture.name=Z.name+".shadowMapDepth",O.map.depthTexture.format=ni,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pt,O.map.depthTexture.magFilter=Pt}else Z.isPointLight?(O.map=new Hr(s.x),O.map.depthTexture=new gr(s.x,Yn)):(O.map=new Sn(s.x,s.y),O.map.depthTexture=new Si(s.x,s.y,Yn)),O.map.depthTexture.name=Z.name+".shadowMap",O.map.depthTexture.format=ni,this.type===ss?(O.map.depthTexture.compareFunction=q?oc:ac,O.map.depthTexture.minFilter=fn,O.map.depthTexture.magFilter=fn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pt,O.map.depthTexture.magFilter=Pt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let ae=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Z.isPointLight!==!0&&O.updateMatrices(Z,M);let Q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let ue=0;ue<ae;ue++){let Ce=O.getCamera(ue);if(Z.isPointLight){let k=O.camera,ce=O.matrix,xe=Z.distance||k.far;xe!==k.far&&(k.far=xe,k.updateProjectionMatrix()),Gr.setFromMatrixPosition(Z.matrixWorld),k.position.copy(Gr),bc.copy(k.position),bc.add(c_[ue]),k.up.copy(h_[ue]),k.lookAt(bc),k.updateMatrixWorld(),ce.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Fu.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Fu,k.coordinateSystem,k.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(O.map),i.clear());let k=O.getViewport(ue);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),U.viewport(a)}n=O.getFrustum(ue),m(h,M,Ce,Z,Q,this.type)}O.isPointLightShadow!==!0&&this.type===ks&&w(O,M),O.needsUpdate=!1}u=this.type,f.needsUpdate=!1,i.setRenderTarget(C,R,L)};function w(S,h){let M=e.update(x);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,_.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),S.mapPass===null?S.mapPass=new Sn(s.x,s.y,{format:ki,type:Zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(h,null,M,p,x,null),_.uniforms.shadow_pass.value=S.mapPass.texture,_.uniforms.resolution.value.set(S.map.width,S.map.height),_.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(h,null,M,_,x,null)}function T(S,h,M,C){let R=null,L=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let U=R.uuid,N=h.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let D=P[N];D===void 0&&(D=R.clone(),P[N]=D,h.addEventListener("dispose",y)),R=D}if(R.visible=h.visible,R.wireframe=h.wireframe,C===ks?R.side=h.shadowSide!==null?h.shadowSide:h.side:R.side=h.shadowSide!==null?h.shadowSide:g[h.side],R.alphaMap=h.alphaMap,R.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,R.map=h.map,R.clipShadows=h.clipShadows,R.clippingPlanes=h.clippingPlanes,R.clipIntersection=h.clipIntersection,R.displacementMap=h.displacementMap,R.displacementScale=h.displacementScale,R.displacementBias=h.displacementBias,R.wireframeLinewidth=h.wireframeLinewidth,R.linewidth=h.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=M}return R}function m(S,h,M,C,R,L){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===ks)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let P=e.update(S),D=S.material;if(Array.isArray(D)){let Z=P.groups;for(let O=0,Y=Z.length;O<Y;O++){let q=Z[O],ae=D[q.materialIndex];if(ae&&ae.visible){let Q=T(S,ae,C,L);S.onBeforeShadow(i,S,h,M,P,Q,q),i.renderBufferDirect(M,null,P,Q,S,q),S.onAfterShadow(i,S,h,M,P,Q,q)}}}else if(D.visible){let Z=T(S,D,C,L);S.onBeforeShadow(i,S,h,M,P,Z,null),i.renderBufferDirect(M,null,P,Z,S,null),S.onAfterShadow(i,S,h,M,P,Z,null)}}let N=S.children;for(let P=0,D=N.length;P<D;P++)m(N[P],h,M,C,R,L)}function y(S){S.target.removeEventListener("dispose",y);for(let M in c){let C=c[M],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function d_(i,e){function t(){let I=!1,$=new St,le=null,ie=new St(0,0,0,0);return{setMask:function(he){le!==he&&!I&&(i.colorMask(he,he,he,he),le=he)},setLocked:function(he){I=he},setClear:function(he,Me,De,te,Ue){Ue===!0&&(he*=te,Me*=te,De*=te),$.set(he,Me,De,te),ie.equals($)===!1&&(i.clearColor(he,Me,De,te),ie.copy($))},reset:function(){I=!1,le=null,ie.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,le=null,ie=null,he=null;return{setReversed:function(Me){if($!==Me){let De=e.get("EXT_clip_control");Me?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),$=Me;let te=he;he=null,this.setClear(te)}},getReversed:function(){return $},setTest:function(Me){Me?ge(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(Me){le!==Me&&!I&&(i.depthMask(Me),le=Me)},setFunc:function(Me){if($&&(Me=ou[Me]),ie!==Me){switch(Me){case Ta:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=Me}},setLocked:function(Me){I=Me},setClear:function(Me){he!==Me&&(he=Me,$&&(Me=1-Me),i.clearDepth(Me))},reset:function(){I=!1,le=null,ie=null,he=null,$=!1}}}function s(){let I=!1,$=null,le=null,ie=null,he=null,Me=null,De=null,te=null,Ue=null;return{setTest:function(_e){I||(_e?ge(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(_e){$!==_e&&!I&&(i.stencilMask(_e),$=_e)},setFunc:function(_e,fe,We){(le!==_e||ie!==fe||he!==We)&&(i.stencilFunc(_e,fe,We),le=_e,ie=fe,he=We)},setOp:function(_e,fe,We){(Me!==_e||De!==fe||te!==We)&&(i.stencilOp(_e,fe,We),Me=_e,De=fe,te=We)},setLocked:function(_e){I=_e},setClear:function(_e){Ue!==_e&&(i.clearStencil(_e),Ue=_e)},reset:function(){I=!1,$=null,le=null,ie=null,he=null,Me=null,De=null,te=null,Ue=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,d={},g={},p={},_=new WeakMap,v=[],x=null,f=!1,u=null,w=null,T=null,m=null,y=null,S=null,h=null,M=new je(0,0,0),C=0,R=!1,L=null,U=null,N=null,P=null,D=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=Y>=2);let ae=null,Q={},ue=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),k=new St().fromArray(ue),ce=new St().fromArray(Ce);function xe(I,$,le,ie){let he=new Uint8Array(4),Me=i.createTexture();i.bindTexture(I,Me),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<le;De++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D($+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return Me}let Ee={};Ee[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(ws),Te(!1),Fe(kl),ge(i.CULL_FACE),ve(rs);function ge(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function Se(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function ke(I,$){return I===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===$&&p[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),p[i.DRAW_FRAMEBUFFER]=$,p[i.READ_FRAMEBUFFER]=$,!0):p[I]===$?!1:(i.bindFramebuffer(I,$),p[I]=$,!0)}function ye(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),p[I]||null}function Ve(I,$){let le=v,ie=!1;if(I){le=_.get($),le===void 0&&(le=[],_.set($,le));let he=I.textures;if(le.length!==he.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,De=he.length;Me<De;Me++)le[Me]=i.COLOR_ATTACHMENT0+Me;le.length=he.length,ie=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,ie=!0);ie&&i.drawBuffers(le)}function Ne(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let oe={[as]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};oe[Ph]=i.MIN,oe[Lh]=i.MAX;let pe={[Nh]:i.ZERO,[Dh]:i.ONE,[Uh]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[Gh]:i.SRC_ALPHA_SATURATE,[zh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[Fh]:i.ONE_MINUS_SRC_COLOR,[Wl]:i.ONE_MINUS_SRC_ALPHA,[kh]:i.ONE_MINUS_DST_COLOR,[Bh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[Hh]:i.ONE_MINUS_CONSTANT_COLOR,[Wh]:i.CONSTANT_ALPHA,[Xh]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(I,$,le,ie,he,Me,De,te,Ue,_e){if(I===rs){f===!0&&(Se(i.BLEND),f=!1);return}if(f===!1&&(ge(i.BLEND),f=!0),I!==Rh){if(I!==u||_e!==R){if((w!==as||y!==as)&&(i.blendEquation(i.FUNC_ADD),w=as,y=as),_e)switch(I){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",I);break}else switch(I){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gl:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",I);break}T=null,m=null,S=null,h=null,M.set(0,0,0),C=0,u=I,R=_e}return}he=he||$,Me=Me||le,De=De||ie,($!==w||he!==y)&&(i.blendEquationSeparate(oe[$],oe[he]),w=$,y=he),(le!==T||ie!==m||Me!==S||De!==h)&&(i.blendFuncSeparate(pe[le],pe[ie],pe[Me],pe[De]),T=le,m=ie,S=Me,h=De),(te.equals(M)===!1||Ue!==C)&&(i.blendColor(te.r,te.g,te.b,Ue),M.copy(te),C=Ue),u=I,R=!1}function Re(I,$){I.side===Nn?Se(i.CULL_FACE):ge(i.CULL_FACE);let le=I.side===mn;$&&(le=!le),Te(le),I.blending===Gs&&I.transparent===!1?ve(rs):ve(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ie=I.stencilWrite;o.setTest(ie),ie&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),et(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function Fe(I){I!==wh?(ge(i.CULL_FACE),I!==U&&(I===kl?i.cullFace(i.BACK):I===Ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),U=I}function ze(I){I!==N&&(O&&i.lineWidth(I),N=I)}function et(I,$,le){I?(ge(i.POLYGON_OFFSET_FILL),(P!==$||D!==le)&&(P=$,D=le,a.getReversed()&&($=-$,le=-le),i.polygonOffset($,le))):Se(i.POLYGON_OFFSET_FILL)}function Ke(I){I?ge(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function lt(I){I===void 0&&(I=i.TEXTURE0+Z-1),ae!==I&&(i.activeTexture(I),ae=I)}function B(I,$,le){le===void 0&&(ae===null?le=i.TEXTURE0+Z-1:le=ae);let ie=Q[le];ie===void 0&&(ie={type:void 0,texture:void 0},Q[le]=ie),(ie.type!==I||ie.texture!==$)&&(ae!==le&&(i.activeTexture(le),ae=le),i.bindTexture(I,$||Ee[I]),ie.type=I,ie.texture=$)}function bt(){let I=Q[ae];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function de(){try{i.texSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function xt(){try{i.texSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function J(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function E(){try{i.texStorage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function b(){try{i.texStorage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function V(){try{i.texImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function se(){try{i.texImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function ee(I){return g[I]!==void 0?g[I]:i.getParameter(I)}function F(I,$){g[I]!==$&&(i.pixelStorei(I,$),g[I]=$)}function z(I){k.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),k.copy(I))}function W(I){ce.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ce.copy(I))}function X(I,$){let le=c.get($);le===void 0&&(le=new WeakMap,c.set($,le));let ie=le.get(I);ie===void 0&&(ie=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,ie,ie),le.set(I,ie))}function re(I,$,le){let he=c.get($).get(I);l[he]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,le),l[he]=le)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},g={},ae=null,Q={},p={},l={},_=new WeakMap,v=[],x=null,f=!1,u=null,w=null,T=null,m=null,y=null,S=null,h=null,M=new je(0,0,0),C=0,R=!1,L=null,U=null,N=null,P=null,D=null,k.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Se,bindFramebuffer:ke,getBoundFramebuffer:ye,drawBuffers:Ve,useProgram:Ne,setBlending:ve,setMaterial:Re,setFlipSided:Te,setCullFace:Fe,setLineWidth:ze,setPolygonOffset:et,setScissorTest:Ke,activeTexture:lt,bindTexture:B,unbindTexture:bt,compressedTexImage2D:Qe,compressedTexImage3D:mt,texImage2D:V,texImage3D:se,pixelStorei:F,getParameter:ee,updateUBOMapping:X,uniformBlockBinding:re,texStorage2D:E,texStorage3D:b,texSubImage2D:de,texSubImage3D:xt,compressedTexSubImage2D:He,compressedTexSubImage3D:J,scissor:z,viewport:W,reset:me}}function f_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,d=new WeakMap,g=new Set,p,_=new WeakMap,v=new Set,x=new FinalizationRegistry(E=>v.delete(E)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(E,b){return f?new OffscreenCanvas(E,b):hr("canvas")}function w(E,b,V){let se=1,ee=J(E);if((ee.width>V||ee.height>V)&&(se=V/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let F=Math.floor(se*ee.width),z=Math.floor(se*ee.height);p===void 0&&(p=u(F,z));let W=b?u(F,z):p;return W.width=F,W.height=z,W.getContext("2d").drawImage(E,0,0,F,z),Ze("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+F+"x"+z+")."),W}else return"data"in E&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function T(E){return E.type===_n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function m(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,b,V,se,ee,F=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let z;se&&(z=e.get("EXT_texture_norm16"),z||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=b;if(b===i.RED&&(V===i.FLOAT&&(W=i.R32F),V===i.HALF_FLOAT&&(W=i.R16F),V===i.UNSIGNED_BYTE&&(W=i.R8),V===i.UNSIGNED_SHORT&&z&&(W=z.R16_EXT),V===i.SHORT&&z&&(W=z.R16_SNORM_EXT)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.R8UI),V===i.UNSIGNED_SHORT&&(W=i.R16UI),V===i.UNSIGNED_INT&&(W=i.R32UI),V===i.BYTE&&(W=i.R8I),V===i.SHORT&&(W=i.R16I),V===i.INT&&(W=i.R32I)),b===i.RG&&(V===i.FLOAT&&(W=i.RG32F),V===i.HALF_FLOAT&&(W=i.RG16F),V===i.UNSIGNED_BYTE&&(W=i.RG8),V===i.UNSIGNED_SHORT&&z&&(W=z.RG16_EXT),V===i.SHORT&&z&&(W=z.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.RG8UI),V===i.UNSIGNED_SHORT&&(W=i.RG16UI),V===i.UNSIGNED_INT&&(W=i.RG32UI),V===i.BYTE&&(W=i.RG8I),V===i.SHORT&&(W=i.RG16I),V===i.INT&&(W=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.RGB8UI),V===i.UNSIGNED_SHORT&&(W=i.RGB16UI),V===i.UNSIGNED_INT&&(W=i.RGB32UI),V===i.BYTE&&(W=i.RGB8I),V===i.SHORT&&(W=i.RGB16I),V===i.INT&&(W=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),V===i.UNSIGNED_INT&&(W=i.RGBA32UI),V===i.BYTE&&(W=i.RGBA8I),V===i.SHORT&&(W=i.RGBA16I),V===i.INT&&(W=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_SHORT&&z&&(W=z.RGB16_EXT),V===i.SHORT&&z&&(W=z.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),b===i.RGBA){let X=F?cr:ot.getTransfer(ee);V===i.FLOAT&&(W=i.RGBA32F),V===i.HALF_FLOAT&&(W=i.RGBA16F),V===i.UNSIGNED_BYTE&&(W=X===gt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&z&&(W=z.RGBA16_EXT),V===i.SHORT&&z&&(W=z.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function h(E,b){let V;return E?b===null||b===Yn||b===os?V=i.DEPTH24_STENCIL8:b===_n?V=i.DEPTH32F_STENCIL8:b===Vs&&(V=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yn||b===os?V=i.DEPTH_COMPONENT24:b===_n?V=i.DEPTH_COMPONENT32F:b===Vs&&(V=i.DEPTH_COMPONENT16),V}function M(E,b){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Pt&&E.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function C(E){let b=new WeakRef(E);n.get(E).__ref=b,v.add(b),x.register(E,b,b)}function R(E){let b=n.get(E).__ref;b!==void 0&&(v.delete(b),x.unregister(b))}function L(E){N(E.target)}function U(E){P(E.target)}function N(E){E.removeEventListener("dispose",L),R(E),Z(E),E.isVideoTexture&&d.delete(E),E.isHTMLTexture&&g.delete(E)}function P(E){E.removeEventListener("dispose",U),R(E),Y(E)}function D(){for(let E of v){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):N(b))}v.clear(),g.clear()}function Z(E){let b=n.get(E);if(b.__webglInit===void 0)return;let V=E.source,se=_.get(V);if(se){let ee=se[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&O(E),Object.keys(se).length===0&&_.delete(V)}n.remove(E)}function O(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let V=E.source,se=_.get(V);delete se[b.__cacheKey],a.memory.textures--}function Y(E){let b=n.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&N(V),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let F=0;F<b.__webglFramebuffer[ee].length;F++)i.deleteFramebuffer(b.__webglFramebuffer[ee][F]);else i.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[ee]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let se=E.textures;for(let ee=0,F=se.length;ee<F;ee++){let z=n.get(se[ee]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(se[ee])}n.remove(E)}let q=0;function ae(){q=0}function Q(){return q}function ue(E){q=E}function Ce(){let E=q;return E>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function k(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function ce(E,b){let V=n.get(E);if(E.isVideoTexture&&xt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let se=E.image;if(se===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(V,E,b);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function xe(E,b){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ve(V,E,b);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function Ee(E,b){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ve(V,E,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function ge(E,b){let V=n.get(E);if(E.version>0&&V.__version!==E.version){Re(V,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let Se={[As]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},ke={[Pt]:i.NEAREST,[ao]:i.NEAREST_MIPMAP_NEAREST,[Ql]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Zh]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},ye={[jh]:i.NEVER,[lc]:i.ALWAYS,[Qh]:i.LESS,[ac]:i.LEQUAL,[eu]:i.EQUAL,[oc]:i.GEQUAL,[tu]:i.GREATER,[nu]:i.NOTEQUAL};function Ve(E,b){let V=b.magFilter,se=b.minFilter;if(b.type===_n&&b.format!==ni&&b.format!==li&&e.has("OES_texture_float_linear")===!1&&((V!==Pt||se!==Pt&&se!==ao)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Pt,se=se!==Pt&&se!==fn&&b.mipmaps.length>0?ao:Pt),i.texParameteri(E,i.TEXTURE_WRAP_S,Se[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Se[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Se[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ke[V]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ke[se]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Pt||b.minFilter!==Ql&&b.minFilter!==Ti||b.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ne(E,b){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",L),C(b));let se=b.source,ee=_.get(se);ee===void 0&&(ee={},_.set(se,ee));let F=k(b);if(F!==E.__cacheKey){ee[F]===void 0&&(ee[F]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[F].usedTimes++;let z=ee[E.__cacheKey];z!==void 0&&(ee[E.__cacheKey].usedTimes--,z.usedTimes===0&&O(b)),E.__cacheKey=F,E.__webglTexture=ee[F].texture}return V}function oe(E,b,V){return Math.floor(Math.floor(E/V)/b)}function pe(E,b,V,se){let F=E.updateRanges;if(F.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,se,b.data);else{F.sort((me,I)=>me.start-I.start);let z=0;for(let me=1;me<F.length;me++){let I=F[z],$=F[me],le=I.start+I.count,ie=oe($.start,b.width,4),he=oe(I.start,b.width,4);$.start<=le+1&&ie===he&&oe($.start+$.count-1,b.width,4)===ie?I.count=Math.max(I.count,$.start+$.count-I.start):(++z,F[z]=$)}F.length=z+1;let W=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let me=0,I=F.length;me<I;me++){let $=F[me],le=Math.floor($.start/4),ie=Math.ceil($.count/4),he=le%b.width,Me=Math.floor(le/b.width),De=ie,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,he,Me,De,te,V,se,b.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,W),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function ve(E,b,V){let se=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(se=i.TEXTURE_3D);let ee=Ne(E,b),F=b.source;t.bindTexture(se,E.__webglTexture,i.TEXTURE0+V);let z=n.get(F);if(F.version!==z.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let te=ot.getPrimaries(ot.workingColorSpace),Ue=b.colorSpace===An?null:ot.getPrimaries(b.colorSpace),_e=b.colorSpace===An||te===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let X=w(b.image,!1,s.maxTextureSize);X=He(b,X);let re=r.convert(b.format,b.colorSpace),me=r.convert(b.type),I=S(b.internalFormat,re,me,b.normalized,b.colorSpace,b.isVideoTexture);Ve(se,b);let $,le=b.mipmaps,ie=b.isVideoTexture!==!0,he=z.__version===void 0||ee===!0,Me=F.dataReady,De=M(b,X);if(b.isDepthTexture)I=h(b.format===li,b.type),he&&(ie?t.texStorage2D(i.TEXTURE_2D,1,I,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,I,X.width,X.height,0,re,me,null));else if(b.isDataTexture)if(le.length>0){ie&&he&&t.texStorage2D(i.TEXTURE_2D,De,I,le[0].width,le[0].height);for(let te=0,Ue=le.length;te<Ue;te++)$=le[te],ie?Me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,$.width,$.height,re,me,$.data):t.texImage2D(i.TEXTURE_2D,te,I,$.width,$.height,0,re,me,$.data);b.generateMipmaps=!1}else ie?(he&&t.texStorage2D(i.TEXTURE_2D,De,I,X.width,X.height),Me&&pe(b,X,re,me)):t.texImage2D(i.TEXTURE_2D,0,I,X.width,X.height,0,re,me,X.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ie&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,I,le[0].width,le[0].height,X.depth);for(let te=0,Ue=le.length;te<Ue;te++)if($=le[te],b.format!==Jn)if(re!==null)if(ie){if(Me)if(b.layerUpdates.size>0){let _e=gc($.width,$.height,b.format,b.type);for(let fe of b.layerUpdates){let We=$.data.subarray(fe*_e/$.data.BYTES_PER_ELEMENT,(fe+1)*_e/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,fe,$.width,$.height,1,re,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,$.width,$.height,X.depth,re,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,I,$.width,$.height,X.depth,0,$.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,$.width,$.height,X.depth,re,me,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,I,$.width,$.height,X.depth,0,re,me,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ie&&he&&t.texStorage2D(i.TEXTURE_2D,De,I,le[0].width,le[0].height);for(let te=0,Ue=le.length;te<Ue;te++)$=le[te],b.format!==Jn?re!==null?ie?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,$.width,$.height,re,$.data):t.compressedTexImage2D(i.TEXTURE_2D,te,I,$.width,$.height,0,$.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,$.width,$.height,re,me,$.data):t.texImage2D(i.TEXTURE_2D,te,I,$.width,$.height,0,re,me,$.data)}else if(b.isDataArrayTexture)if(ie){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,I,X.width,X.height,X.depth),Me)if(b.layerUpdates.size>0){let te=gc(X.width,X.height,b.format,b.type);for(let Ue of b.layerUpdates){let _e=X.data.subarray(Ue*te/X.data.BYTES_PER_ELEMENT,(Ue+1)*te/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,X.width,X.height,1,re,me,_e)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,re,me,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,X.width,X.height,X.depth,0,re,me,X.data);else if(b.isData3DTexture)ie?(he&&t.texStorage3D(i.TEXTURE_3D,De,I,X.width,X.height,X.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,re,me,X.data)):t.texImage3D(i.TEXTURE_3D,0,I,X.width,X.height,X.depth,0,re,me,X.data);else if(b.isFramebufferTexture){if(he)if(ie)t.texStorage2D(i.TEXTURE_2D,De,I,X.width,X.height);else{let te=X.width,Ue=X.height;for(let _e=0;_e<De;_e++)t.texImage2D(i.TEXTURE_2D,_e,I,te,Ue,0,re,me,null),te>>=1,Ue>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==te){te.appendChild(X),g.add(b),te.onpaint=We=>{let tt=We.changedElements;for(let Tt of g)tt.includes(Tt.image)&&(Tt.needsUpdate=!0)},te.requestPaint();return}let Ue;try{Ue=te.getElementImageDefaultSize(X)}catch(We){if(We.name!=="InvalidStateError")throw We;te.requestPaint();return}let _e=Math.ceil(Ue.width),fe=Math.ceil(Ue.height);if(_e===0||fe===0)return;(he||E.__width!==_e||E.__height!==fe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,_e,fe,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=_e,E.__height=fe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,X,{width:_e,height:fe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(ie&&he){let te=J(le[0]);t.texStorage2D(i.TEXTURE_2D,De,I,te.width,te.height)}for(let te=0,Ue=le.length;te<Ue;te++)$=le[te],ie?Me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,re,me,$):t.texImage2D(i.TEXTURE_2D,te,I,re,me,$);b.generateMipmaps=!1}else if(ie){if(he){let te=J(X);t.texStorage2D(i.TEXTURE_2D,De,I,te.width,te.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,me,X)}else t.texImage2D(i.TEXTURE_2D,0,I,re,me,X);T(b)&&b.mipmapsAutoUpdate===!0&&m(se),z.__version=F.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Re(E,b,V){if(b.image.length!==6)return;let se=Ne(E,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let F=n.get(ee);if(ee.version!==F.__version||se===!0){t.activeTexture(i.TEXTURE0+V);let z=ot.getPrimaries(ot.workingColorSpace),W=b.colorSpace===An?null:ot.getPrimaries(b.colorSpace),X=b.colorSpace===An||z===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let re=b.isCompressedTexture||b.image[0].isCompressedTexture,me=b.image[0]&&b.image[0].isDataTexture,I=[];for(let fe=0;fe<6;fe++)!re&&!me?I[fe]=w(b.image[fe],!0,s.maxCubemapSize):I[fe]=me?b.image[fe].image:b.image[fe],I[fe]=He(b,I[fe]);let $=I[0],le=r.convert(b.format,b.colorSpace),ie=r.convert(b.type),he=S(b.internalFormat,le,ie,b.normalized,b.colorSpace),Me=b.isVideoTexture!==!0,De=F.__version===void 0||se===!0,te=ee.dataReady,Ue=M(b,$);Ve(i.TEXTURE_CUBE_MAP,b);let _e;if(b.isDepthTexture){if(he=h(b.format===li,b.type),De)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,$.width,$.height);else for(let fe=0;fe<6;fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,he,$.width,$.height,0,le,ie,null)}else if(re){Me&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,he,$.width,$.height);for(let fe=0;fe<6;fe++){_e=I[fe].mipmaps;for(let We=0;We<_e.length;We++){let tt=_e[We];b.format!==Jn?le!==null?Me?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We,0,0,tt.width,tt.height,le,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We,he,tt.width,tt.height,0,tt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We,0,0,tt.width,tt.height,le,ie,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We,he,tt.width,tt.height,0,le,ie,tt.data)}}}else{if(_e=b.mipmaps,Me&&De){_e.length>0&&Ue++;let fe=J(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,he,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(me){Me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,I[fe].width,I[fe].height,le,ie,I[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,he,I[fe].width,I[fe].height,0,le,ie,I[fe].data);for(let We=0;We<_e.length;We++){let Tt=_e[We].image[fe].image;Me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We+1,0,0,Tt.width,Tt.height,le,ie,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We+1,he,Tt.width,Tt.height,0,le,ie,Tt.data)}}else{Me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,le,ie,I[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,he,le,ie,I[fe]);for(let We=0;We<_e.length;We++){let tt=_e[We];Me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We+1,0,0,le,ie,tt.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We+1,he,le,ie,tt.image[fe])}}}T(b)&&b.mipmapsAutoUpdate===!0&&m(i.TEXTURE_CUBE_MAP),F.__version=ee.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Te(E,b,V,se,ee,F){let z=r.convert(V.format,V.colorSpace),W=r.convert(V.type),X=S(V.internalFormat,z,W,V.normalized,V.colorSpace),re=n.get(b),me=n.get(V);if(me.__renderTarget=b,!re.__hasExternalTextures){let I=Math.max(1,b.width>>F),$=Math.max(1,b.height>>F);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,F,X,I,$,b.depth,0,z,W,null):t.texImage2D(ee,F,X,I,$,0,z,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),de(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ee,me.__webglTexture,0,mt(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ee,me.__webglTexture,F),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(E,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let se=b.depthTexture,ee=se&&se.isDepthTexture?se.type:null,F=h(b.stencilBuffer,ee),z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(b),F,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(b),F,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,F,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,E)}else{let se=b.textures;for(let ee=0;ee<se.length;ee++){let F=se[ee],z=r.convert(F.format,F.colorSpace),W=r.convert(F.type),X=S(F.internalFormat,z,W,F.normalized,F.colorSpace);de(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(b),X,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(b),X,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,X,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(E,b,V){let se=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(b.depthTexture);ee.__renderTarget=b;let F=se?b.depthTexture.image[0]:b.depthTexture.image;(!ee.__webglTexture||F.width!==b.width||F.height!==b.height)&&(F.width=b.width,F.height=b.height,b.depthTexture.needsUpdate=!0),se?ge(b.depthTexture,0):ce(b.depthTexture,0);let z=ee.__webglTexture,W=mt(b),X=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,re=b.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ni)de(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,X,z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,re,X,z,0);else if(b.depthTexture.format===li)de(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,X,z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,re,X,z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(E){let b=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let se=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),se){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=se}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let se=0;se<6;se++)ze(b.__webglFramebuffer[se],E,se);else E.texture.mipmaps.length>0?ze(b.__webglFramebuffer[0],E,0):ze(b.__webglFramebuffer,E,0);else if(V){b.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[se]),b.__webglDepthbuffer[se]===void 0)b.__webglDepthbuffer[se]=i.createRenderbuffer(),Fe(b.__webglDepthbuffer[se],E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=b.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,F)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Fe(b.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,F)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(E,b,V){let se=n.get(E);b!==void 0&&Te(se.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&et(E)}function lt(E){let b=E.texture,V=n.get(E),se=n.get(b);E.addEventListener("dispose",U),C(E);let ee=E.textures,F=E.isWebGLCubeRenderTarget===!0,z=ee.length>1;if(z||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=b.version,a.memory.textures++),F){V.__webglFramebuffer=[];for(let W=0;W<6;W++)if(b.mipmaps.length>0){V.__webglFramebuffer[W]=[];for(let X=0;X<b.mipmaps.length;X++)V.__webglFramebuffer[W][X]=i.createFramebuffer()}else V.__webglFramebuffer[W]=i.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let W=0;W<b.mipmaps.length;W++)V.__webglFramebuffer[W]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(z)for(let W=0,X=ee.length;W<X;W++){let re=n.get(ee[W]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&de(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let W=0;W<ee.length;W++){let X=ee[W];V.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[W]);let re=r.convert(X.format,X.colorSpace),me=r.convert(X.type),I=S(X.internalFormat,re,me,X.normalized,X.colorSpace,E.isXRRenderTarget===!0),$=mt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,I,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,V.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,b);for(let W=0;W<6;W++)if(b.mipmaps.length>0)for(let X=0;X<b.mipmaps.length;X++)Te(V.__webglFramebuffer[W][X],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,X);else Te(V.__webglFramebuffer[W],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);T(b)?m(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(z){for(let W=0,X=ee.length;W<X;W++){let re=ee[W],me=n.get(re),I=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,me.__webglTexture),Ve(I,re),Te(V.__webglFramebuffer,E,re,i.COLOR_ATTACHMENT0+W,I,0),T(re)&&m(I)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(W=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,se.__webglTexture),Ve(W,b),b.mipmaps.length>0)for(let X=0;X<b.mipmaps.length;X++)Te(V.__webglFramebuffer[X],E,b,i.COLOR_ATTACHMENT0,W,X);else Te(V.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,W,0);T(b)?m(W):b.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&et(E)}function B(E){let b=E.textures;for(let V=0,se=b.length;V<se;V++){let ee=b[V];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let F=y(E),z=n.get(ee).__webglTexture;t.bindTexture(F,z),m(F),t.unbindTexture()}}}let bt=[];function Qe(E){if(E.samples>0){if(de(E)===!1){let b=E.textures,V=E.width,se=E.height,ee=i.COLOR_BUFFER_BIT,F=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=n.get(E),W=b.length>1;if(W)for(let re=0;re<b.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let re=0;re<b.length;re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,z.__webglColorRenderbuffer[re]);let me=n.get(b[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,V,se,0,0,V,se,ee,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&bt.push(F),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let re=0;re<b.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,z.__webglColorRenderbuffer[re]);let me=n.get(b[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function mt(E){return Math.min(s.maxSamples,E.samples)}function de(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xt(E){let b=a.render.frame;d.get(E)!==b&&(d.set(E,b),E.update())}function He(E,b){let V=E.colorSpace,se=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==lr&&V!==An&&(ot.getTransfer(V)===gt?(se!==Jn||ee!==gn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",V)),b}function J(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ce,this.resetTextureUnits=ae,this.getTextureUnits=Q,this.setTextureUnits=ue,this.setTexture2D=ce,this.setTexture2DArray=xe,this.setTexture3D=Ee,this.setTextureCube=ge,this.rebindTextures=Ke,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=de,this.dispose=D}function p_(i,e){function t(n,s=An){let r,a=ot.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ic)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ec)return i.BYTE;if(n===tc)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===oo)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===sc)return i.ALPHA;if(n===rc)return i.RGB;if(n===Jn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===ho)return i.RED;if(n===uo)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===fo)return i.RG_INTEGER;if(n===po)return i.RGBA_INTEGER;if(n===Ur||n===Fr||n===Or||n===Br)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===go||n===_o||n===xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===yo||n===So||n===Mo||n===bo||n===zr||n===To)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===yo)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mo)return r.COMPRESSED_R11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zr)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wo||n===Ao||n===Eo||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===No||n===Do||n===Uo||n===Fo||n===Oo||n===Bo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ao)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===No)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===ko||n===Go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vo||n===Ho||n===kr||n===Wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ai({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lc=class extends ii{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,g=null,p=null,_=null,v=null,x=typeof XRWebGLBinding<"u",f=new Pc,u={},w=t.getContextAttributes(),T=null,m=null,y=[],S=[],h=new be,M=null,C=null,R=new dn;R.viewport=new St;let L=new dn;L.viewport=new St;let U=[R,L],N=new so,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ce=y[k];return ce===void 0&&(ce=new Ps,y[k]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(k){let ce=y[k];return ce===void 0&&(ce=new Ps,y[k]=ce),ce.getGripSpace()},this.getHand=function(k){let ce=y[k];return ce===void 0&&(ce=new Ps,y[k]=ce),ce.getHandSpace()};function Z(k){let ce=S.indexOf(k.inputSource);if(ce===-1)return;let xe=y[ce];xe!==void 0&&(xe.update(k.inputSource,k.frame,c||a),xe.dispatchEvent({type:k.type,data:k.inputSource}))}function O(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Y);for(let k=0;k<y.length;k++){let ce=S[k];ce!==null&&(S[k]=null,y[k].disconnect(ce))}P=null,D=null,f.reset();for(let k in u)delete u[k];if(e.setRenderTarget(T),_=null,p=null,g=null,s=null,m=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(h.width,h.height,!1),C!==null){let k=C.camera;k.fov=C.fov,k.zoom=C.zoom,k.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return g===null&&x&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Y),w.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(h),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ee=null,ge=null;w.depth&&(ge=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=w.stencil?li:ni,Ee=w.stencil?os:Yn);let Se={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(Se),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),m=new Sn(p.textureWidth,p.textureHeight,{format:Jn,type:gn,depthTexture:new Si(p.textureWidth,p.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let xe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),m=new Sn(_.framebufferWidth,_.framebufferHeight,{format:Jn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Y(k){for(let ce=0;ce<k.removed.length;ce++){let xe=k.removed[ce],Ee=S.indexOf(xe);Ee>=0&&(S[Ee]=null,y[Ee].disconnect(xe))}for(let ce=0;ce<k.added.length;ce++){let xe=k.added[ce],Ee=S.indexOf(xe);if(Ee===-1){for(let Se=0;Se<y.length;Se++)if(Se>=S.length){S.push(xe),Ee=Se;break}else if(S[Se]===null){S[Se]=xe,Ee=Se;break}if(Ee===-1)break}let ge=y[Ee];ge&&ge.connect(xe)}}function q(k,ce){ce===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ce.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let ce=k.near,xe=k.far;f.texture!==null&&(f.depthNear>0&&(ce=f.depthNear),f.depthFar>0&&(xe=f.depthFar)),N.near=L.near=R.near=ce,N.far=L.far=R.far=xe,(P!==N.near||D!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,D=N.far),N.layers.mask=k.layers.mask|6,R.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Ee=k.parent,ge=N.cameras;q(N,Ee);for(let Se=0;Se<ge.length;Se++)q(ge[Se],Ee);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&k.isPerspectiveCamera&&(C={camera:k,fov:k.fov,zoom:k.zoom}),ae(k,N,Ee)};function ae(k,ce,xe){xe===null?k.matrix.copy(ce.matrixWorld):(k.matrix.copy(xe.matrixWorld),k.matrix.invert(),k.matrix.multiply(ce.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ce.projectionMatrix),k.projectionMatrixInverse.copy(ce.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Na*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&_===null))return l},this.setFoveation=function(k){l=k,p!==null&&(p.fixedFoveation=k),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=k)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(k){return u[k]};let Q=null;function ue(k,ce){if(d=ce.getViewerPose(c||a),v=ce,d!==null){let xe=d.views;_!==null&&(e.setRenderTargetFramebuffer(m,_.framebuffer),e.setRenderTarget(m));let Ee=!1;xe.length!==N.cameras.length&&(N.cameras.length=0,Ee=!0);for(let ye=0;ye<xe.length;ye++){let Ve=xe[ye],Ne=null;if(_!==null)Ne=_.getViewport(Ve);else{let pe=g.getViewSubImage(p,Ve);Ne=pe.viewport,ye===0&&(e.setRenderTargetTextures(m,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(m))}let oe=U[ye];oe===void 0&&(oe=new dn,oe.layers.enable(ye),oe.viewport=new St,U[ye]=oe),oe.matrix.fromArray(Ve.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ve.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),ye===0&&(N.matrix.copy(oe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ee===!0&&N.cameras.push(oe)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){g=n.getBinding();let ye=g.getDepthInformation(xe[0]);ye&&ye.isValid&&ye.texture&&f.init(ye,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),g=n.getBinding();for(let ye=0;ye<xe.length;ye++){let Ve=xe[ye].camera;if(Ve){let Ne=u[Ve];Ne||(Ne=new _r,u[Ve]=Ne);let oe=g.getCameraImage(Ve);Ne.sourceTexture=oe}}}}for(let xe=0;xe<y.length;xe++){let Ee=S[xe],ge=y[xe];Ee!==null&&ge!==void 0&&ge.update(Ee,ce,c||a)}Q&&Q(k,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),v=null}let Ce=new Ou;Ce.setAnimationLoop(ue),this.setAnimationLoop=function(k){Q=k},this.dispose=function(){}}},__=new ct,Yu=new $e;Yu.set(-1,0,0,0,1,0,0,0,1);function x_(i,e){function t(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function n(f,u){u.color.getRGB(f.fogColor.value,fc(i)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function s(f,u,w,T,m){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(f,u):u.isMeshLambertMaterial?(r(f,u),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(f,u),g(f,u)):u.isMeshPhongMaterial?(r(f,u),d(f,u),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(f,u),p(f,u),u.isMeshPhysicalMaterial&&_(f,u,m)):u.isMeshMatcapMaterial?(r(f,u),v(f,u)):u.isMeshDepthMaterial?r(f,u):u.isMeshDistanceMaterial?(r(f,u),x(f,u)):u.isMeshNormalMaterial?r(f,u):u.isLineBasicMaterial?(a(f,u),u.isLineDashedMaterial&&o(f,u)):u.isPointsMaterial?l(f,u,w,T):u.isSpriteMaterial?c(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,t(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,t(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,t(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===mn&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,t(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===mn&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,t(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,t(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);let w=e.get(u),T=w.envMap,m=w.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(m)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Yu),f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap&&(f.lightMap.value=u.lightMap,f.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,f.lightMapTransform)),u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,f.aoMapTransform))}function a(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,t(u.map,f.mapTransform))}function o(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function l(f,u,w,T){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*w,f.scale.value=T*.5,u.map&&(f.map.value=u.map,t(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,t(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function c(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,t(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,t(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function d(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function g(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function p(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,f.roughnessMapTransform)),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function _(f,u,w){f.ior.value=u.ior,u.diffuseRoughness>0&&(f.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===mn&&f.clearcoatNormalScale.value.negate())),u.dispersion>0&&(f.dispersion.value=u.dispersion),u.retroreflectivity>0&&(f.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,u){u.matcap&&(f.matcap.value=u.matcap)}function x(f,u){let w=e.get(u).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v_(i,e,t,n){let s={},r={};function a(w,T){let m=T.program;n.uniformBlockBinding(w,m,s[w.id])}function o(w,T){let m=s[w.id];m===void 0&&(v(w),m=l(w),s[w.id]=m,w.addEventListener("dispose",f));let y=T.program;n.updateUBOMapping(w,y);let S=e.render.frame;r[w.id]!==S&&(c(w),r[w.id]=S)}function l(w){let T=i.createBuffer(),m=w.__size,y=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,m,y),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(w){let T=s[w.id],m=w.uniforms,y=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,h=m.length;S<h;S++){let M=m[S];if(Array.isArray(M))for(let C=0,R=M.length;C<R;C++)d(M[C],S,C,y);else d(M,S,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,T,m,y){if(p(w,T,m,y)===!0){let S=w.__offset,h=w.value;if(Array.isArray(h)){let M=0;for(let C=0;C<h.length;C++){let R=h[C],L=x(R,!0);g(R,w.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else g(h,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,w.__data)}}function g(w,T,m){typeof w=="number"||typeof w=="boolean"?T[m]=w:w.isMatrix3?(T[m]=w.elements[0],T[m+1]=w.elements[1],T[m+2]=w.elements[2],T[m+3]=0,T[m+4]=w.elements[3],T[m+5]=w.elements[4],T[m+6]=w.elements[5],T[m+7]=0,T[m+8]=w.elements[6],T[m+9]=w.elements[7],T[m+10]=w.elements[8],T[m+11]=0):ArrayBuffer.isView(w)?T.set(w.subarray(0,T.length-m),m):w.toArray(T,m)}function p(w,T,m,y){let S=w.value,h=T+"_"+m;if(Array.isArray(S)){y[h]===void 0&&(y[h]=[]);let M=y[h],C=!1;for(let R=0;R<S.length;R++)_(S[R],M,R)===!0&&(C=!0);return C}return _(S,y,h)}function _(w,T,m){if(T[m]===void 0)return typeof w=="number"||typeof w=="boolean"?T[m]=w:ArrayBuffer.isView(w)?T[m]=w.slice():T[m]=w.clone(),!0;{let y=T[m];if(typeof w=="number"||typeof w=="boolean"){if(y!==w)return T[m]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(y.equals(w)===!1)return y.copy(w),!0}}return!1}function v(w){let T=w.uniforms,m=0,y=16;for(let h=0,M=T.length;h<M;h++){let C=Array.isArray(T[h])?T[h]:[T[h]];for(let R=0,L=C.length;R<L;R++){let U=C[R],N=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(T[h])||Array.isArray(U.value),D=m;for(let O=0,Y=N.length;O<Y;O++){let q=N[O],ae=x(q,P),Q=m%y,ue=Q%ae.boundary,Ce=Q+ue;m+=ue,Ce!==0&&y-Ce<ae.storage&&(m+=y-Ce),O===0&&(D=m),m+=ae.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((m-D)/Float32Array.BYTES_PER_ELEMENT),U.__offset=D}}let S=m%y;return S>0&&(m+=y-S),w.__size=m,w.__cache={},this}function x(w,T){let m={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(m.boundary=4,m.storage=4):w.isVector2?(m.boundary=8,m.storage=8):w.isVector3||w.isColor?(m.boundary=16,m.storage=12):w.isVector4?(m.boundary=16,m.storage=16):w.isMatrix3?(m.boundary=16,m.storage=48):w.isMatrix4?(m.boundary=16,m.storage=64):w.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(m.boundary=16,m.storage=w.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",w),T===!0&&(m.boundary=16,m.storage=Math.ceil(m.storage/16)*16),m}function f(w){let T=w.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function u(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:u}}var y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function S_(){return ci===null&&(ci=new pr(y_,16,16,ki,Zn),ci.name="DFG_LUT",ci.minFilter=fn,ci.magFilter=fn,ci.wrapS=ti,ci.wrapT=ti,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var Ko=class{constructor(e={}){let{canvas:t=su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:_=gn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let x=_,f=new Set([po,fo,uo]),u=new Set([gn,Yn,Vs,os,lo,co]),w=new Uint32Array(4),T=new Int32Array(4),m={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,S=null,h=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,U=null,N=null,P=null,D=null;this._outputColorSpace=Zt;let Z=0,O=0,Y=null,q=-1,ae=null,Q=new St,ue=new St,Ce=null,k=new je(0),ce=0,xe=t.width,Ee=t.height,ge=1,Se=null,ke=null,ye=new St(0,0,xe,Ee),Ve=new St(0,0,xe,Ee),Ne=!1,oe=new Di,pe=new Oa,ve=!1,Re=!1,Te=new ct,Fe=new H,ze=new St,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function lt(){return Y===null?ge:1}let B=n;function bt(A,G){return t.getContext(A,G)}let Qe,mt,de,xt,He,J,E,b,V,se,ee,F,z,W,X,re,me,I,$,le,ie,he,Me;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",fe,!1),B===null){let G="webgl2";if(B=bt(G,A),B===null)throw bt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(A){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ye("WebGLRenderer: "+A.message),A}function De(){Qe=new L0(B),Qe.init(),ie=new p_(B,Qe),mt=new S0(B,Qe,e,ie),de=new d_(B,Qe),mt.reversedDepthBuffer&&p&&de.buffers.depth.setReversed(!0),N=B.createFramebuffer(),P=B.createFramebuffer(),D=B.createFramebuffer(),xt=new U0(B),He=new jg,J=new f_(B,Qe,de,He,mt,ie,xt),E=new P0(R),b=new Df(B),he=new v0(B,b),V=new N0(B,b,xt,he),se=new O0(B,V,b,he,xt),I=new F0(B,mt,J),X=new M0(He),ee=new Kg(R,E,Qe,mt,he,X),F=new x_(R,He),z=new e_,W=new a_(Qe),me=new x0(R,E,de,se,v,l),re=new u_(R,se,mt),Me=new v_(B,xt,mt,de),$=new y0(B,Qe,xt),le=new D0(B,Qe,xt),xt.programs=ee.programs,R.capabilities=mt,R.extensions=Qe,R.properties=He,R.renderLists=z,R.shadowMap=re,R.state=de,R.info=xt}x!==gn&&(C=new z0(x,t.width,t.height,o,s,r));let te=new Lc(R,B);this.xr=te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(A){A===void 0||A===ge||(ge=A,this.setSize(xe,Ee,!1))},this.getSize=function(A){return A.set(xe,Ee)},this.setSize=function(A,G,ne=!0){if(te.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=A,Ee=G,t.width=Math.floor(A*ge),t.height=Math.floor(G*ge),ne===!0&&(t.style.width=A+"px",t.style.height=G+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(xe*ge,Ee*ge).floor()},this.setDrawingBufferSize=function(A,G,ne){xe=A,Ee=G,ge=ne,t.width=Math.floor(A*ne),t.height=Math.floor(G*ne),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(x===gn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(ye)},this.setViewport=function(A,G,ne,K){A.isVector4?ye.set(A.x,A.y,A.z,A.w):ye.set(A,G,ne,K),de.viewport(Q.copy(ye).multiplyScalar(lt()).round())},this.getScissor=function(A){return A.copy(Ve)},this.setScissor=function(A,G,ne,K){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,G,ne,K),de.scissor(ue.copy(Ve).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(A){de.setScissorTest(Ne=A)},this.setOpaqueSort=function(A){Se=A},this.setTransparentSort=function(A){ke=A},this.getClearColor=function(A){return A.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ne=!0){let K=0;if(A){let j=!1;if(Y!==null){let we=Y.texture.format;j=f.has(we)}if(j){let we=Y.texture.type,Oe=u.has(we),Ae=me.getClearColor(),Pe=me.getClearAlpha(),qe=Ae.r,Je=Ae.g,at=Ae.b;Oe?(w[0]=qe,w[1]=Je,w[2]=at,w[3]=Pe,B.clearBufferuiv(B.COLOR,0,w)):(T[0]=qe,T[1]=Je,T[2]=at,T[3]=Pe,B.clearBufferiv(B.COLOR,0,T))}else K|=B.COLOR_BUFFER_BIT}G&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),C!==null&&C.dispose(),me.dispose(),z.dispose(),W.dispose(),J.dispose(),He.dispose(),E.dispose(),se.dispose(),V.dispose(),he.dispose(),Me.dispose(),ee.dispose(),te.dispose(),te.removeEventListener("sessionstart",$s),te.removeEventListener("sessionend",Ks),ut.stop()};function Ue(A){A.preventDefault(),hc("WebGLRenderer: Context Lost."),L=!0}function _e(){hc("WebGLRenderer: Context Restored."),L=!1;let A=xt.autoReset,G=re.enabled,ne=re.autoUpdate,K=re.needsUpdate,j=re.type;De(),xt.autoReset=A,re.enabled=G,re.autoUpdate=ne,re.needsUpdate=K,re.type=j}function fe(A){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function We(A){let G=A.target;G.removeEventListener("dispose",We),tt(G)}function tt(A){Tt(A),He.remove(A)}function Tt(A){let G=He.get(A).programs;G!==void 0&&(G.forEach(function(ne){ee.releaseProgram(ne)}),(A.isShaderMaterial||A.isNodeMaterial)&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ne,K,j,we){G===null&&(G=et);let Oe=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ae=ud(A,G,ne,K,j);de.setMaterial(K,Oe);let Pe=ne.index,qe=1;if(K.wireframe===!0){if(Pe=V.getWireframeAttribute(ne),Pe===void 0)return;qe=2}let Je=ne.drawRange,at=ne.attributes.position,Ge=Je.start*qe,st=(Je.start+Je.count)*qe;we!==null&&(Ge=Math.max(Ge,we.start*qe),st=Math.min(st,(we.start+we.count)*qe)),Pe!==null?(Ge=Math.max(Ge,0),st=Math.min(st,Pe.count)):at!=null&&(Ge=Math.max(Ge,0),st=Math.min(st,at.count));let Ut=st-Ge;if(Ut<0||Ut===1/0)return;he.setup(j,K,Ae,ne,Pe);let wt,yt=$;if(Pe!==null&&(wt=b.get(Pe),yt=le,yt.setIndex(wt)),j.isMesh)K.wireframe===!0?(de.setLineWidth(K.wireframeLinewidth*lt()),yt.setMode(B.LINES)):yt.setMode(B.TRIANGLES);else if(j.isLine){let Qt=K.linewidth;Qt===void 0&&(Qt=1),de.setLineWidth(Qt*lt()),j.isLineSegments?yt.setMode(B.LINES):j.isLineLoop?yt.setMode(B.LINE_LOOP):yt.setMode(B.LINE_STRIP)}else j.isPoints?yt.setMode(B.POINTS):j.isSprite&&yt.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))yt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Qt=j._multiDrawStarts,Be=j._multiDrawCounts,un=j._multiDrawCount,pt=Pe?b.get(Pe).bytesPerElement:1,Wi=He.get(K).currentProgram.getUniforms();for(let en=0;en<un;en++)Wi.setValue(B,"_gl_DrawID",en),yt.render(Qt[en]/pt,Be[en])}else if(j.isInstancedMesh)yt.renderInstances(Ge,Ut,j.count);else if(ne.isInstancedBufferGeometry){let Qt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Be=Math.min(ne.instanceCount,Qt);yt.renderInstances(Ge,Ut,Be)}else yt.render(Ge,Ut)};function Yt(A,G,ne,K){U!==null&&A.isNodeMaterial&&U.setObject(K,A),ve===!0&&X.setState(A,ne,!1),A.transparent===!0&&A.side===Nn&&A.forceSinglePass===!1?(A.side=mn,A.needsUpdate=!0,di(A,G,K),A.side=Bi,A.needsUpdate=!0,di(A,G,K),A.side=Nn):di(A,G,K)}this.compile=function(A,G,ne=null){ne===null&&(ne=A),U!==null&&U.renderStart(A,G,ne),S=W.get(ne),S.init(G),M.push(S),ne.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),A!==ne&&A.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Re=this.localClippingEnabled,ve=X.init(this.clippingPlanes,Re),ve===!0&&X.setGlobalState(this.clippingPlanes,G),U!==null&&re.render(S.state.shadowsArray,ne,G);let K=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let we=j.material;if(we)if(Array.isArray(we))for(let Oe=0;Oe<we.length;Oe++){let Ae=we[Oe];Yt(Ae,ne,G,j),K.add(Ae)}else Yt(we,ne,G,j),K.add(we)}),S=M.pop(),U!==null&&U.renderEnd(),K},this.compileAsync=function(A,G,ne=null){let K=this.compile(A,G,ne);return new Promise(j=>{function we(){if(K.forEach(function(Oe){let Pe=He.get(Oe).currentProgram;(Pe===void 0||Pe.isReady())&&K.delete(Oe)}),K.size===0){j(A);return}setTimeout(we,10)}Qe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let On=null;function Kn(A){On&&On(A)}function $s(){ut.stop()}function Ks(){ut.start()}let ut=new Ou;ut.setAnimationLoop(Kn),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(A){On=A,te.setAnimationLoop(A),A===null?ut.stop():ut.start()},te.addEventListener("sessionstart",$s),te.addEventListener("sessionend",Ks),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(A,G);let ne=te.enabled===!0&&te.isPresenting===!0,K=C!==null&&(Y===null||ne)&&C.begin(R,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(G),G=te.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,G,Y),S=W.get(A,M.length),S.init(G),S.state.textureUnits=J.getTextureUnits(),M.push(S),Te.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?pe.setFromArrayCamera(G):oe.setFromProjectionMatrix(Te,Cn,G.reversedDepth),Re=this.localClippingEnabled,ve=X.init(this.clippingPlanes,Re),y=z.get(A,h.length),y.init(),h.push(y),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Oe=R.xr.getDepthSensingMesh();Oe!==null&&jt(Oe,G,-1/0,R.sortObjects)}jt(A,G,0,R.sortObjects),y.finish(),U!==null&&U.updateLights(S.state.lightsArray),R.sortObjects===!0&&y.sort(Se,ke),Ke=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ke&&me.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&X.beginShadows();let j=S.state.shadowsArray;if(re.render(j,A,G),ve===!0&&X.endShadows(),(K&&C.hasRenderPass())===!1){let Oe=y.opaque,Ae=y.transmissive;if(S.setupLights(),G.isArrayCamera){let Pe=G.cameras;if(Ae.length>0)for(let qe=0,Je=Pe.length;qe<Je;qe++){let at=Pe[qe];Ai(Oe,Ae,A,at)}Ke&&me.render(A);for(let qe=0,Je=Pe.length;qe<Je;qe++){let at=Pe[qe];Ct(y,A,at,at.viewport)}}else Ae.length>0&&Ai(Oe,Ae,A,G),Ke&&me.render(A),Ct(y,A,G)}Y!==null&&O===0&&(J.updateMultisampleRenderTarget(Y),J.updateRenderTargetMipmap(Y)),K&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,G),he.resetDefaultState(),q=-1,ae=null,M.pop(),M.length>0?(S=M[M.length-1],J.setTextureUnits(S.state.textureUnits),ve===!0&&X.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,h.pop(),h.length>0?y=h[h.length-1]:y=null,U!==null&&U.renderEnd()};function jt(A,G,ne,K){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Oe=G.isArrayCamera?pe:oe;if(!A.frustumCulled||A.intersectsFrustum(Oe)){K&&ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);let Ae=se.update(A),Pe=A.material;Pe.visible&&y.push(A,Ae,Pe,ne,ze.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Oe=G.isArrayCamera?pe:oe;if(!A.frustumCulled||A.intersectsFrustum(Oe)){let Ae=se.update(A),Pe=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ze.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ze.copy(Ae.boundingSphere.center)),ze.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(Pe)){let qe=Ae.groups;for(let Je=0,at=qe.length;Je<at;Je++){let Ge=qe[Je],st=Pe[Ge.materialIndex];st&&st.visible&&y.push(A,Ae,st,ne,ze.z,Ge,G)}}else Pe.visible&&y.push(A,Ae,Pe,ne,ze.z,null,G)}}}let we=A.children;for(let Oe=0,Ae=we.length;Oe<Ae;Oe++)jt(we[Oe],G,ne,K)}function Ct(A,G,ne,K){let{opaque:j,transmissive:we,transparent:Oe}=A;S.setupLightsView(ne),ve===!0&&X.setGlobalState(R.clippingPlanes,ne),K&&de.viewport(Q.copy(K)),j.length>0&&hn(j,G,ne),we.length>0&&hn(we,G,ne),Oe.length>0&&hn(Oe,G,ne),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Ai(A,G,ne,K){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[K.id]===void 0){let Ge=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[K.id]=new Sn(1,1,{generateMipmaps:!0,type:Ge?Zn:gn,minFilter:Ti,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let we=S.state.transmissionRenderTarget[K.id],Oe=K.viewport||Q;we.setSize(Oe.z*R.transmissionResolutionScale,Oe.w*R.transmissionResolutionScale);let Ae=R.getRenderTarget(),Pe=R.getActiveCubeFace(),qe=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(k),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),Ke&&me.render(ne);let Je=R.toneMapping;R.toneMapping=oi;let at=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),S.setupLightsView(K),ve===!0&&X.setGlobalState(R.clippingPlanes,K),hn(A,ne,K),J.updateMultisampleRenderTarget(we),J.updateRenderTargetMipmap(we),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let st=0,Ut=G.length;st<Ut;st++){let wt=G[st],{object:yt,geometry:Qt,material:Be,group:un}=wt;if(Be.side===Nn&&yt.layers.test(K.layers)){let pt=Be.side;Be.side=mn,Be.needsUpdate=!0,Bn(yt,ne,K,Qt,Be,un),Be.side=pt,Be.needsUpdate=!0,Ge=!0}}Ge===!0&&(J.updateMultisampleRenderTarget(we),J.updateRenderTargetMipmap(we))}R.setRenderTarget(Ae,Pe,qe),R.setClearColor(k,ce),at!==void 0&&(K.viewport=at),R.toneMapping=Je}function hn(A,G,ne){let K=G.isScene===!0?G.overrideMaterial:null;for(let j=0,we=A.length;j<we;j++){let Oe=A[j],{object:Ae,geometry:Pe,group:qe}=Oe,Je=Oe.material;Je.allowOverride===!0&&K!==null&&(Je=K),Ae.layers.test(ne.layers)&&Bn(Ae,G,ne,Pe,Je,qe)}}function Bn(A,G,ne,K,j,we){U!==null&&j.isNodeMaterial&&U.setObject(A,j),A.onBeforeRender(R,G,ne,K,j,we),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(R,G,ne,K,A,we),j.transparent===!0&&j.side===Nn&&j.forceSinglePass===!1?(j.side=mn,j.needsUpdate=!0,R.renderBufferDirect(ne,G,K,j,A,we),j.side=Bi,j.needsUpdate=!0,R.renderBufferDirect(ne,G,K,j,A,we),j.side=Nn):R.renderBufferDirect(ne,G,K,j,A,we),A.onAfterRender(R,G,ne,K,j,we)}function zn(A){let G=0;for(let ne of A)ne.texture!==null&&G++;return G}function di(A,G,ne){G.isScene!==!0&&(G=et);let K=He.get(A),j=S.state.lights,we=S.state.shadowsArray,Oe=j.state.version,Ae=ee.getParameters(A,j.state,we,G,ne,S.state.lightProbeGridArray),Pe=ee.getProgramCacheKey(Ae),qe=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;let Je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=E.get(A.envMap||K.environment,Je),K.envMapRotation=K.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",We),qe=new Map,K.programs=qe,K.programVariants=new Map);let at=qe.get(Pe);if(at!==void 0){if(K.currentProgram===at&&K.lightsStateVersion===Oe)return kc(A,Ae),at}else Ae.uniforms=ee.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,ne,Ae),A.onBeforeCompile(Ae,R),at=ee.acquireProgram(Ae,Pe),qe.set(Pe,at),K.uniforms=Ae.uniforms;let Ge=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=X.uniform),kc(A,Ae),K.needsLights=fd(A),K.lightsStateVersion=Oe,K.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.sunLights.value=j.state.sun,Ge.sunLightShadows.value=j.state.sunShadow,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.sunShadowMatrix.value=j.state.sunShadowMatrix,Ge.sunShadowCascade.value=j.state.sunShadowCascade,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=zn(S.state.lightProbeGridArray),K.currentProgram=at,K.uniformsList=null,at}function Hi(A,G,ne,K,j){let we=He.get(A),Oe=we.currentProgram.id+","+K+","+j,Ae=we.programVariants.get(Oe);return Ae===void 0?(Ae=di(A,G,ne),we.programVariants.set(Oe,Ae)):(we.currentProgram=Ae,we.uniformsList=null,we.outputColorSpace=K,we.toneMapping=j),Ae}function qr(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Ws.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function kc(A,G){let ne=He.get(A);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function ud(A,G,ne,K,j){G.isScene!==!0&&(G=et),J.resetTextureUnits();let we=G.fog,Oe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,Ae=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ot.workingColorSpace,Pe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,qe=E.get(K.envMap||Oe,Pe),Je=K.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,at=!!ne.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ge=!!ne.morphAttributes.position,st=!!ne.morphAttributes.normal,Ut=!!ne.morphAttributes.color,wt=oi;K.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(wt=R.toneMapping);let yt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Qt=yt!==void 0?yt.length:0,Be=He.get(K),un=S.state.lights;if(ve===!0&&(Re===!0||A!==ae)){let At=A===ae&&K.id===q;X.setState(K,A,At)}let pt=!1,Wi=!1;K.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==un.state.version||j.isBatchedMesh&&Be.batching===!1||!j.isBatchedMesh&&Be.batching===!0||j.isBatchedMesh&&Be.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Be.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Be.instancing===!1||!j.isInstancedMesh&&Be.instancing===!0||j.isSkinnedMesh&&Be.skinning===!1||!j.isSkinnedMesh&&Be.skinning===!0||j.isInstancedMesh&&Be.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Be.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Be.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Be.instancingMorph===!1&&j.morphTexture!==null||Be.envMap!==qe||K.fog===!0&&Be.fog!==we||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==X.numPlanes||Be.numIntersection!==X.numIntersection)||Be.vertexAlphas!==Je||Be.vertexTangents!==at||Be.morphTargets!==Ge||Be.morphNormals!==st||Be.morphColors!==Ut||Be.morphTargetsCount!==Qt||Be.numLightProbeGrids!==zn(S.state.lightProbeGridArray)?pt=!0:(Be.outputColorSpace!==Ae||Be.toneMapping!==wt)&&(Wi=!0):(pt=!0,Be.__version=K.version);let en=Be.currentProgram;(pt===!0||Wi===!0)&&(en=Wi===!0?Hi(K,G,j,Ae,wt):di(K,G,j),U&&K.isNodeMaterial&&U.onUpdateProgram(K,en,Be));let Yr=!1,Ei=!1,Xi=!1,dt=en.getUniforms(),Ht=Be.uniforms;if(de.useProgram(en.program)&&(Yr=!0,Ei=!0,Xi=!0),K.id!==q&&(q=K.id,Ei=!0),Yr||ae!==A){de.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(B,"projectionMatrix",A.projectionMatrix),dt.setValue(B,"viewMatrix",A.matrixWorldInverse);let Bt=dt.map.cameraPosition;Bt!==void 0&&Bt.setValue(B,Fe.setFromMatrixPosition(A.matrixWorld)),mt.logarithmicDepthBuffer&&dt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&dt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),ae!==A&&(ae=A,Ei=!0,Xi=!0)}if(Be.needsLights&&(un.state.sunShadowMap.length>0&&dt.setValue(B,"sunShadowMap",un.state.sunShadowMap,J),un.state.directionalShadowMap.length>0&&dt.setValue(B,"directionalShadowMap",un.state.directionalShadowMap,J),un.state.spotShadowMap.length>0&&dt.setValue(B,"spotShadowMap",un.state.spotShadowMap,J),un.state.pointShadowMap.length>0&&dt.setValue(B,"pointShadowMap",un.state.pointShadowMap,J)),j.isSkinnedMesh){dt.setOptional(B,j,"bindMatrix"),dt.setOptional(B,j,"bindMatrixInverse");let At=j.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),dt.setValue(B,"boneTexture",At.boneTexture,J))}j.isBatchedMesh&&(dt.setOptional(B,j,"batchingTexture"),dt.setValue(B,"batchingTexture",j._matricesTexture,J),dt.setOptional(B,j,"batchingIdTexture"),dt.setValue(B,"batchingIdTexture",j._indirectTexture,J),dt.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&dt.setValue(B,"batchingColorTexture",j._colorsTexture,J));let kn=ne.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&I.update(j,ne,en),(Ei||Be.receiveShadow!==j.receiveShadow)&&(Be.receiveShadow=j.receiveShadow,dt.setValue(B,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(Ht.envMapIntensity.value=G.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=S_()),Ei){if(dt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Be.needsLights&&dd(Ht,Xi),we&&K.fog===!0&&F.refreshFogUniforms(Ht,we),F.refreshMaterialUniforms(Ht,K,ge,Ee,S.state.transmissionRenderTarget[A.id]),Be.needsLights&&Be.numLightProbeGrids>0){let At=m,Bt=0;for(let jn of S.state.lightProbeGridArray)jn.texture!==null&&(At.textures[Bt]=jn.texture,At.min[Bt]=jn.boundingBox.min,At.max[Bt]=jn.boundingBox.max,At.resolution[Bt]=jn.resolution,At.intensity[Bt]=jn.intensity,Bt++);for(let jn in At)At[jn].length=Bt;Ht.probesSH.value=At.textures,Ht.probesMin.value=At.min,Ht.probesMax.value=At.max,Ht.probesResolution.value=At.resolution,Ht.probesIntensity.value=At.intensity}Ws.upload(B,qr(Be),Ht,J)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ws.upload(B,qr(Be),Ht,J),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&dt.setValue(B,"center",j.center),dt.setValue(B,"modelViewMatrix",j.modelViewMatrix),dt.setValue(B,"normalMatrix",j.normalMatrix),dt.setValue(B,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let At=K.uniformsGroups;for(let Bt=0,jn=At.length;Bt<jn;Bt++){let Vc=At[Bt];Me.update(Vc,en),Me.bind(Vc,en)}}return en}function dd(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function fd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,G,ne){let K=He.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=G,He.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ne,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let ne=He.get(A);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ne=0){Y=A,Z=G,O=ne;let K=null,j=!1,we=!1;if(A){let Ae=He.get(A);if(Ae.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(B.FRAMEBUFFER,Ae.__webglFramebuffer),Q.copy(A.viewport),ue.copy(A.scissor),Ce=A.scissorTest,de.viewport(Q),de.scissor(ue),de.setScissorTest(Ce),q=-1;return}else if(Ae.__webglFramebuffer===void 0)J.setupRenderTarget(A);else if(Ae.__hasExternalTextures)J.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Je=A.depthTexture;if(Ae.__boundDepthTexture!==Je){if(Je!==null&&He.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(A)}}let Pe=A.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(we=!0);let qe=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?K=qe[G][ne]:K=qe[G],j=!0):A.samples>0&&J.useMultisampledRTT(A)===!1?K=He.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?K=qe[ne]:K=qe,Q.copy(A.viewport),ue.copy(A.scissor),Ce=A.scissorTest}else Q.copy(ye).multiplyScalar(ge).round(),ue.copy(Ve).multiplyScalar(ge).round(),Ce=Ne;if(ne!==0&&(K=N),de.bindFramebuffer(B.FRAMEBUFFER,K)&&de.drawBuffers(A,K),de.viewport(Q),de.scissor(ue),de.setScissorTest(Ce),j){let Ae=He.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ae.__webglTexture,ne)}else if(we){let Ae=G;for(let Pe=0;Pe<A.textures.length;Pe++){let qe=He.get(A.textures[Pe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pe,qe.__webglTexture,ne,Ae)}}else if(A!==null&&ne!==0){let Ae=He.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ae.__webglTexture,ne)}q=-1};function Gc(A){let G=He.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=mt.textureFormatReadable(A.format),G.__typeReadable=mt.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ne,K,j,we,Oe,Ae=0){if(!(A&&A.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Pe=Pe[Oe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let qe=de.getBoundFramebuffer(B.READ_FRAMEBUFFER);de.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);try{let Je=A.textures[Ae],at=Je.format,Ge=Je.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let st=Gc(Je);if(st.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-K&&ne>=0&&ne<=A.height-j&&B.readPixels(G,ne,K,j,ie.convert(at),ie.convert(Ge),we)}finally{de.bindFramebuffer(B.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,G,ne,K,j,we,Oe,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Pe=Pe[Oe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(G>=0&&G<=A.width-K&&ne>=0&&ne<=A.height-j){let qe=de.getBoundFramebuffer(B.READ_FRAMEBUFFER);de.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);let Je=A.textures[Ae],at=Je.format,Ge=Je.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let st=Gc(Je);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ut),B.bufferData(B.PIXEL_PACK_BUFFER,we.byteLength,B.STREAM_READ),B.readPixels(G,ne,K,j,ie.convert(at),ie.convert(Ge),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(B.READ_FRAMEBUFFER,qe);let wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await au(B,wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,we),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ut),B.deleteSync(wt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ne=0){let K=Math.pow(2,-ne),j=Math.floor(A.image.width*K),we=Math.floor(A.image.height*K),Oe=G!==null?G.x:0,Ae=G!==null?G.y:0;J.setTexture2D(A,0),de.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,ne,0,0,Oe,Ae,j,we),de.unbindTexture()},this.copyTextureToTexture=function(A,G,ne=null,K=null,j=0,we=0){let Oe,Ae,Pe,qe,Je,at,Ge,st,Ut,wt=A.isCompressedTexture?A.mipmaps[we]:A.image;if(ne!==null)Oe=ne.max.x-ne.min.x,Ae=ne.max.y-ne.min.y,Pe=ne.isBox3?ne.max.z-ne.min.z:1,qe=ne.min.x,Je=ne.min.y,at=ne.isBox3?ne.min.z:0;else{let dt=Math.pow(2,-j);Oe=Math.floor(A.width*dt),Ae=Math.floor(A.height*dt),A.isDataArrayTexture?Pe=wt.depth:A.isData3DTexture?Pe=Math.floor(wt.depth*dt):Pe=1,qe=0,Je=0,at=0}K!==null?(Ge=K.x,st=K.y,Ut=K.z):(Ge=0,st=0,Ut=0);let yt=ie.convert(G.format),Qt=ie.convert(G.type),Be;G.isData3DTexture?(J.setTexture3D(G,0),Be=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(J.setTexture2DArray(G,0),Be=B.TEXTURE_2D_ARRAY):(J.setTexture2D(G,0),Be=B.TEXTURE_2D),de.activeTexture(B.TEXTURE0),de.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),de.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),de.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let un=de.getParameter(B.UNPACK_ROW_LENGTH),pt=de.getParameter(B.UNPACK_IMAGE_HEIGHT),Wi=de.getParameter(B.UNPACK_SKIP_PIXELS),en=de.getParameter(B.UNPACK_SKIP_ROWS),Yr=de.getParameter(B.UNPACK_SKIP_IMAGES);de.pixelStorei(B.UNPACK_ROW_LENGTH,wt.width),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt.height),de.pixelStorei(B.UNPACK_SKIP_PIXELS,qe),de.pixelStorei(B.UNPACK_SKIP_ROWS,Je),de.pixelStorei(B.UNPACK_SKIP_IMAGES,at);let Ei=A.isDataArrayTexture||A.isData3DTexture,Xi=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let dt=He.get(A),Ht=He.get(G),kn=He.get(dt.__renderTarget),At=He.get(Ht.__renderTarget);de.bindFramebuffer(B.READ_FRAMEBUFFER,kn.__webglFramebuffer),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Bt=0;Bt<Pe;Bt++)Ei&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(A).__webglTexture,j,at+Bt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(G).__webglTexture,we,Ut+Bt)),B.blitFramebuffer(qe,Je,qe+Oe,Je+Ae,Ge,st,Ge+Oe,st+Ae,B.DEPTH_BUFFER_BIT,B.NEAREST);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||He.has(A)){let dt=He.get(A),Ht=He.get(G);de.bindFramebuffer(B.READ_FRAMEBUFFER,P),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let kn=0;kn<Pe;kn++)Ei?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dt.__webglTexture,j,at+kn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dt.__webglTexture,j),Xi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.__webglTexture,we,Ut+kn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ht.__webglTexture,we),j!==0?B.blitFramebuffer(qe,Je,qe+Oe,Je+Ae,Ge,st,Ge+Oe,st+Ae,B.COLOR_BUFFER_BIT,B.NEAREST):Xi?B.copyTexSubImage3D(Be,we,Ge,st,Ut+kn,qe,Je,Oe,Ae):B.copyTexSubImage2D(Be,we,Ge,st,qe,Je,Oe,Ae);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Xi?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Be,we,Ge,st,Ut,Oe,Ae,Pe,yt,Qt,wt.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Be,we,Ge,st,Ut,wt.width,wt.height,Pe,yt,wt.data):B.texSubImage3D(Be,we,Ge,st,Ut,Oe,Ae,Pe,yt,Qt,wt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,we,Ge,st,Oe,Ae,yt,Qt,wt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,we,Ge,st,wt.width,wt.height,yt,wt.data):B.texSubImage2D(B.TEXTURE_2D,we,Ge,st,Oe,Ae,yt,Qt,wt);de.pixelStorei(B.UNPACK_ROW_LENGTH,un),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pt),de.pixelStorei(B.UNPACK_SKIP_PIXELS,Wi),de.pixelStorei(B.UNPACK_SKIP_ROWS,en),de.pixelStorei(B.UNPACK_SKIP_IMAGES,Yr),we===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&B.generateMipmap(Be),de.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&J.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?J.setTextureCube(A,0):A.isData3DTexture?J.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?J.setTexture2DArray(A,0):J.setTexture2D(A,0),de.unbindTexture()},this.resetState=function(){Z=0,O=0,Y=null,de.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Xe=Math.PI,Ft=(i,e,t)=>i<e?e:i>t?t:i,Mt=(i,e,t)=>i+(e-i)*t,wi=i=>(i=Ft(i,0,1),i*i*(3-2*i)),Vi=i=>()=>(i=i*16807%2147483647)/2147483647;function Xt(i,e,t,n=12,s=2.4){let r=Math.min(t*1.15,i/2-1e-4,e/2-1e-4),a=[];return[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([o,l],c)=>{for(let d=0;d<=n;d++){let g=d/n*Xe/2,p=Math.cos(g),_=Math.sin(g),v=Math.max(c%2?_:p,0),x=Math.max(c%2?p:_,0),f=v**(2/s),u=x**(2/s),w=o*f**(s-1),T=l*u**(s-1),m=Math.hypot(w,T)||1;a.push([o*(i/2-r+r*f),l*(e/2-r+r*u),w/m,T/m])}}),a}function Ju(i,e,t,n=.05){let s=i.length,r=[0];for(let c=1;c<=s;c++)r.push(r[c-1]+Math.hypot(i[c%s][0]-i[c-1][0],i[c%s][1]-i[c-1][1]));let a=r[s],o=[],l=Math.max(2,Math.ceil((t-e)/n)+1);for(let c=0;c<l;c++){let d=((e+(t-e)*c/(l-1))%a+a)%a,g=0;for(;g<s-1&&r[g+1]<d;)g++;let p=(d-r[g])/(r[g+1]-r[g]||1),_=i[g],v=i[(g+1)%s],x=Mt(_[2],v[2],p),f=Mt(_[3],v[3],p),u=Math.hypot(x,f)||1;o.push([Mt(_[0],v[0],p),Mt(_[1],v[1],p),x/u,f/u])}return o}var $u=i=>i.reduce((e,t,n)=>{let s=i[(n+1)%i.length];return e+Math.hypot(s[0]-t[0],s[1]-t[1])},0),Nc=(i,e,t,n)=>{let s=new Wt;return s.setAttribute("position",new rt(i,3)),s.setAttribute("normal",new rt(e,3)),s.setAttribute("uv",new rt(t,2)),s.setIndex(n),s};function Nt(i,e,t=1,n=.4){let s=i.length,r=e.length,a=t?s+1:s,o=[],l=[],c=[],d=[],g=0;for(let p=0;p<a;p++){let _=i[p%s];if(p){let x=i[(p-1)%s];g+=Math.hypot(_[0]-x[0],_[1]-x[1])}let v=0;for(let x=0;x<r;x++){let f=e[x];x&&(v+=Math.hypot(f[0]-e[x-1][0],f[1]-e[x-1][1])),o.push(_[0]+_[2]*f[0],_[1]+_[3]*f[0],f[1]),l.push(_[2]*f[2],_[3]*f[2],f[3]),c.push(g*n,v*n)}}for(let p=0;p<a-1;p++)for(let _=0;_<r-1;_++){let v=p*r+_,x=v+r;d.push(v,v+1,x,x,v+1,x+1)}return Nc(o,l,c,d)}function on(i,e,t,n,s,r){let a=[0,0,t],o=[0,0,n],l=[.5,.5],c=[],d=i.length;i.forEach(g=>{let p=g[0]+g[2]*e,_=g[1]+g[3]*e;a.push(p,_,t),o.push(0,0,n),l.push(p/s+.5,_/r+.5)});for(let g=0;g<d;g++){let p=1+g,_=1+(g+1)%d;n>0?c.push(0,p,_):c.push(0,_,p)}return Nc(a,o,l,c)}var Un=(i,e,t,n,s,r=4)=>{let a=[];for(let o=0;o<=r;o++){let l=Mt(n,s,o/r);a.push([i+t*Math.sin(l),e+t*Math.cos(l),Math.sin(l),Math.cos(l)])}return a};function ht(i,e,t,n=.1,s=.03,r=6,a=3){let o=Xt(i,e,n,r),l=[...Un(-s,t/2-s,s,0,Xe/2,a),...Un(-s,-t/2+s,s,Xe/2,Xe,a)];return ft([Nt(o,l),on(o,-s,t/2,1,i,e),on(o,-s,-t/2,-1,i,e)])}var ln=(i,e,t=32,n=i)=>new ji(n,i,e,t).rotateX(Xe/2),ui=(i,e,t=48,n=10)=>new ns(i,e,n,t),Gi=new H,Zu=new $e;function ft(i){let e=[],t=[],n=[],s=[],r=0;for(let a of i){let[o,l,c,d]=Array.isArray(a)?a:[a],g=o,p=new ct;(l||c||d)&&p.compose(new H(...l||[0,0,0]),new Jt().setFromEuler(new Mn(...c||[0,0,0])),typeof d=="number"?new H(d,d,d):new H(...d||[1,1,1])),Zu.getNormalMatrix(p);let _=g.attributes,v=_.position.count;for(let x=0;x<v;x++)Gi.fromBufferAttribute(_.position,x).applyMatrix4(p),e.push(Gi.x,Gi.y,Gi.z),Gi.fromBufferAttribute(_.normal,x).applyMatrix3(Zu).normalize(),t.push(Gi.x,Gi.y,Gi.z),n.push(_.uv?_.uv.getX(x):0,_.uv?_.uv.getY(x):0);if(g.index)for(let x=0;x<g.index.count;x++)s.push(g.index.getX(x)+r);else for(let x=0;x<v;x++)s.push(x+r);r+=v}return Nc(e,t,n,s)}var Dc=(i,e,t=.02,n=2,s=12)=>new es(i,{depth:e-2*t,bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:n,curveSegments:s}).translate(0,0,-(e-2*t)/2);function Ku(i,e,t,n=.12,s=5,r=.09){let a=new ri,o=i*4;for(let c=0;c<o;c++){let d=(c+.5)/o*Xe*2,g=c%4<2?e:e-r;c?a.lineTo(Math.cos(d)*g,Math.sin(d)*g):a.moveTo(Math.cos(d)*g,Math.sin(d)*g)}a.closePath();let l=new Pn;if(l.absarc(0,0,n,0,Xe*2,!0),a.holes.push(l),s){let c=n+.1,d=e-r-.1;if(d>c+.06)for(let g=0;g<s;g++){let p=g/s*Xe*2+.16*(.5/d+.5),_=(g+1)/s*Xe*2-.16*(.5/d+.5),v=new Pn;v.absarc(0,0,d,p,_,!1),v.absarc(0,0,c,_-.02,p+.02,!0),v.closePath(),a.holes.push(v)}}return Dc(a,t,.012,1,10)}var ju=8,Qu=i=>ju=i;function Lt(i,e,t,n={}){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new yi(s);return a.colorSpace=n.datos?An:Zt,a.anisotropy=ju,n.rep&&(a.wrapS=a.wrapT=As,a.repeat.set(...n.rep)),a}var Dt='"Instrument Sans","IS f",Arial,sans-serif';function qt(i,e,t,n,s,r){i.beginPath(),i.roundRect(e,t,n,s,r)}function ed(i,e=1){let t=new Ki,n=(a,o,l,c,d,g,p,_=.35)=>{let v=Lt(128,128,(f,u,w)=>{f.fillStyle="#000",f.fillRect(0,0,u,w),f.filter="blur("+Math.round(u*_*.28)+"px)",f.fillStyle="#fff";let T=u*_*.5;f.fillRect(T,T,u-2*T,w-2*T)}),x=new zt(new Ln(a,o),new sn({map:v,color:new je(g).multiplyScalar(p*e),side:Nn,blending:Dn,depthWrite:!1}));x.position.set(l,c,d),x.lookAt(0,0,0),t.add(x)};t.background=new je(.0035,.0037,.0042),n(13,7,0,9.5,4,"#fff8f0",7.5),n(4.2,14,-10,1.5,3.5,"#eaf1ff",7.5,.5),n(3,14,10,1,2,"#fff1e6",8,.5),n(1.4,13,6.5,2,-8,"#ffffff",12,.6),n(1.4,13,-7.5,2,-7,"#dfe8ff",10,.6),n(9,3,2.5,-7,6,"#ffd9c2",1.3),n(3.2,9,-5.5,4,9.5,"#ffffff",2.1,.7),n(8,5,4,2.5,11,"#ffffff",.5,.6);let s=new Xs(i),r=s.fromScene(t,.018,.1,60).texture;return s.dispose(),t.traverse(a=>{a.isMesh&&(a.geometry.dispose(),a.material.map.dispose(),a.material.dispose())}),r}function td(){let i=Lt(256,256,(n,s,r)=>{let a=n.createImageData(s,r),o=Vi(9);for(let l=0;l<s*r;l++){let c=118+o()*80;a.data.set([c,c,c,255],l*4)}n.putImageData(a,0,0)},{datos:1,rep:[3,3]}),e=Lt(512,64,(n,s,r)=>{n.fillStyle="#9a9a9a",n.fillRect(0,0,s,r);let a=Vi(5);for(let o=0;o<900;o++){let l=110+a()*110|0;n.fillStyle="rgba("+l+","+l+","+l+",.35)",n.fillRect(a()*s-60,a()*r,60+a()*260,1)}},{datos:1,rep:[2,2]}),t=(n,s,r,a={})=>new kt({color:n,metalness:s,roughness:r,...a});return{ruido:i,cepillo:e,titan:t("#8f8982",1,.4,{roughnessMap:e}),titanC:t("#bdb7af",1,.2),aluminio:t("#b4b8be",1,.44,{roughnessMap:i}),acero:t("#c9ccd1",1,.26,{roughnessMap:e}),espejo:t("#e6e8ec",1,.08),oro:t("#d6a04a",1,.27),laton:t("#c99a4e",1,.3,{roughnessMap:e}),cobre:t("#c8703c",1,.3),negro:t("#15161a",.15,.52,{roughnessMap:i}),mate:t("#08090a",0,.85),brillo:t("#050608",0,.1),hule:t("#0a0a0b",0,.72),vidrio:new qn({color:"#060709",metalness:0,roughness:.07,clearcoat:1,clearcoatRoughness:.03,specularIntensity:1}),tapa:new qn({color:"#0b0c0e",metalness:.2,roughness:.42,clearcoat:.35,clearcoatRoughness:.3}),naranja:t("#ff5a1c",.72,.3),rubi:new qn({color:"#c3123c",roughness:.08,clearcoat:1,emissive:"#3a0210"}),azul:t("#2b4fae",1,.22),flex:t("#b4561f",.35,.42,{roughnessMap:i}),flexN:t("#26282d",.45,.5,{roughnessMap:i}),blanco:t("#e9e6df",0,.5),prende:new sn({color:new je("#ff6a26").multiplyScalar(1.6),toneMapped:!1}),S:t}}var $t=7.2,Kt=15.1,Uc=.84,Fc=6.84,Oc=14.74,Zs=1.28;function nd(i,e,t={}){let n=t.fino!==!1,s={},r=(x,f)=>{let u=new Ar(0,x,48,7),w=u.attributes.position;for(let T=0;T<w.count;T++){let m=Math.hypot(w.getX(T),w.getY(T))/x;w.setZ(T,f*(1-m*m))}return u.computeVertexNormals(),u},a=Lt(512,512,(x,f)=>{let u=x.createRadialGradient(f/2,f/2,6,f/2,f/2,f/2);u.addColorStop(0,"#020204"),u.addColorStop(.2,"#06060c"),u.addColorStop(.33,"#221246"),u.addColorStop(.42,"#0c2c49"),u.addColorStop(.52,"#050d13"),u.addColorStop(.7,"#08080d"),u.addColorStop(.86,"#21101a"),u.addColorStop(1,"#040405"),x.fillStyle=u,x.fillRect(0,0,f,f),x.fillStyle="rgba(190,215,255,.5)",x.beginPath(),x.ellipse(f*.36,f*.33,f*.09,f*.055,-.7,0,7),x.fill(),x.fillStyle="rgba(255,190,150,.28)",x.beginPath(),x.ellipse(f*.64,f*.68,f*.05,f*.03,-.7,0,7),x.fill()});i.lente=new qn({map:a,roughness:.05,metalness:.1,clearcoat:1,clearcoatRoughness:.02});let o=(x,f=[0,0,0])=>{let u=new Rt;return u.name=x,u.userData={id:x,p0:new H(...f),anima:null},u.position.set(...f),s[x]=u,u},l=(x,f,u,w,T,m)=>{let y=new zt(f,u);return w&&y.position.set(...w),T&&y.rotation.set(...T),m&&(typeof m=="number"?y.scale.setScalar(m):y.scale.set(...m)),y.castShadow=y.receiveShadow=!0,x.add(y),y},c=(x,f={})=>new kt({map:x,transparent:!0,roughness:.5,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,...f}),d=(x,f)=>new Ln(x,f),g=ft([[ln(.115,.07,18),[0,0,0]],[ln(.075,.02,18),[0,0,.045]]]),p=ft([[new rn(.1,.018,.01),[0,0,.057]],[new rn(.018,.1,.01),[0,0,.057]]]),_=(x,f,u=1)=>f.forEach(([w,T,m],y)=>{l(x,g,i.acero,[w,T,m],0,u),l(x,p,i.mate,[w,T,m],[0,0,y*.7],u)}),v=Xt($t,Kt,Zs,16);{let x=o("equipo"),f=Uc/2-.02,u=.17,w=[...Un(-u,f-u,u,0,Xe/2,6),...Un(-u,-f+u,u,Xe/2,Xe,6)],T=$u(v);l(x,Nt(v,w,1,.5),i.titan),l(x,ft([Nt(v,[[-.21,f,0,1],[-u,f,0,1]]),Nt(v,[[-u,-f,0,-1],[-.21,-f,0,-1]]),Nt(v,[[-.21,-f,-1,0],[-.21,f,-1,0]])]),i.titanC);let m=w.map(P=>[P[0]+.003,P[1],P[2],P[3]]),y=[],S=$t-2*Zs*1.15,h=Kt-2*Zs*1.15,M=(T-2*S-2*h)/4;for(let P of[M+.42,M+S-.42,M*2+S+.55,M*2+S+h-.55,M*3+S+h+.42,M*3+2*S+h-.42,M*4+2*S+h+.55,M*4+2*S+2*h-.55])y.push(Nt(Ju(v,P-.05,P+.05),m,0));l(x,ft(y),i.hule);let C=(P,D,Z,O)=>l(x,ht(.27,P,.12,.13,.045,6,3),D,[Z*($t/2+.02),O,0],[0,Z*Xe/2,0]);C(1.75,i.titanC,1,3.5),C(1.02,i.titanC,-1,3.15),C(1.02,i.titanC,-1,1.85),l(x,ht(.98,.36,.05,.175,.02,8,2),i.mate,[0,-Kt/2,0],[Xe/2,0,0]),l(x,Nt(Xt(.98,.36,.175,8),[[0,.026,0,1],[.05,.026,0,1]]),i.titanC,[0,-Kt/2+.002,0],[Xe/2,0,0]);let R=[];for(let P of[-1,1])for(let D=0;D<5;D++)R.push([new Mi(.075,16),[P*(1.05+D*.26),-Kt/2-.004,0],[Xe/2,0,0]]);l(x,ft(R),i.mate);let L=Lt(512,1074,(P,D,Z)=>{P.fillStyle="#3a3d43",P.fillRect(0,0,D,Z);let O=Vi(31);for(let Q=0;Q<1500;Q++)P.fillStyle="rgba(255,255,255,"+(.008+O()*.02)+")",P.fillRect(O()*D,O()*Z,1+O()*2,1);let Y=D/$t,q=Q=>(Q+$t/2)*Y,ae=Q=>(Kt/2-Q)*Y;P.strokeStyle="#6c7079",P.lineWidth=2.5,[[-3.2,2.05,6.4,6.2],[-3.25,-4.4,2.85,2.75],[-.3,-4.4,3.55,1.3],[-3.25,7.05,2.95,3.5]].forEach(Q=>{qt(P,q(Q[0]),ae(Q[1]),Q[2]*Y,Q[3]*Y,10),P.fillStyle="#24262b",P.fill(),P.stroke()}),P.fillStyle="rgba(255,255,255,.16)",P.font="600 15px "+Dt,P.fillText("BA Leads  \xB7  Hecho en Ciudad Ju\xE1rez",q(-2.95),ae(-3.6)),P.strokeStyle="rgba(201,154,78,.5)",P.lineWidth=2;for(let Q=0;Q<5;Q++)P.beginPath(),P.moveTo(q(3.05-Q*.09),ae(2.2)),P.lineTo(q(3.05-Q*.09),ae(-4.3)),P.stroke()});l(x,on(v,-.2,-.27,1,$t,Kt),new kt({map:L,metalness:.7,roughness:.5,roughnessMap:i.ruido})),l(x,on(v,-.2,-.3,-1,$t,Kt),i.titan);let U=[];[[-3.22,-1,.05,6.1],[3.22,-1,.05,6.1]].forEach(P=>U.push([new rn(P[2],P[3],.2),[P[0],P[1],-.17]])),[[0,2.12,6.4,.06],[0,-4.22,6.4,.06]].forEach(P=>U.push([new rn(P[2],P[3],.16),[P[0],P[1],-.19]])),l(x,ft(U),i.aluminio);let N=[];for(let[P,D]of[[-3.1,6.6],[3.1,6.6],[-3.1,2.5],[3.12,2.45],[-3.1,-4.5],[3.1,-4.5],[-2.6,-6.95],[2.6,-6.95],[-.15,6.9],[0,-4.55]])N.push([ln(.14,.16,18),[P,D,-.19]],[ui(.1,.03,18,6),[P,D,-.1]]);l(x,ft(N),i.oro),x.userData.caja=[$t+.3,Kt+.2]}{let x=o("clientes",[0,0,-Uc/2+.05]),f=$t-.1,u=Kt-.1,w=Xt(f,u,Zs-.05,14),T=.1;l(x,ft([Nt(w,[...Un(-.03,.02,.03,0,Xe/2,2),...Un(-.07,.02,.07,Xe/2,Xe,4)]),on(w,-.07,-T/2,-1,f,u)]),i.tapa),l(x,on(w,-.03,.05,1,f,u),i.flexN);let m=Lt(512,512,(C,R)=>{let L=C.createLinearGradient(0,0,R,R);L.addColorStop(0,"#ff8a3d"),L.addColorStop(1,"#ff4f12"),C.fillStyle=L,qt(C,30,30,R-60,R-60,118),C.fill(),C.fillStyle="#fff",C.font="700 226px "+Dt,C.textAlign="center",C.letterSpacing="-12px",C.fillText("BA",R/2-6,R/2+80)});l(x,d(1.5,1.5),c(m,{roughness:.25}),[0,.3,-T/2-.004],[0,Xe,0]);let y=Lt(1024,128,(C,R,L)=>{C.fillStyle="rgba(255,255,255,.42)",C.font="500 40px "+Dt,C.textAlign="center",C.fillText("Creada por Bryan \xC1vila en Ciudad Ju\xE1rez",R/2,76)});l(x,d(4.6,.575),c(y),[0,-6.3,-T/2-.004],[0,Xe,0]);let S=Xt(1.96,1.96,.98,16,2);for(let C of[6.03,4.13])l(x,ft([Nt(S,[[0,-.04,1,0],[0,-.17,1,0]]),Nt(S,[[0,-.17,0,-1],[-.13,-.17,0,-1]]),Nt(S,[[-.13,-.17,-1,0],[-.13,-.05,-1,0]])]),i.titanC,[-1.9,C,0]),l(x,r(.86,.03),i.lente,[-1.9,C,-.075],[0,Xe,0]);l(x,new Mi(.24,28),new kt({color:"#fff2d6",roughness:.25,emissive:"#2b2417"}),[-.67,6,-T/2-.004],[0,Xe,0]);let h=[];for(let C=0;C<(n?15:9);C++)h.push([ui(1.02+C*(n?.093:.155),n?.034:.05,64,6),[0,-1,.085]]);l(x,ft(h),i.cobre),l(x,ln(2.52,.02,56),i.mate,[0,-1,.055]),l(x,ln(.82,.03,40),i.negro,[0,-1,.065]);let M=[];for(let C=0;C<18;C++){let R=C/18*Xe*2;C!==4&&M.push([ht(.42,.86,.07,.05,.015,3,1),[Math.sin(R)*2.72,-1+Math.cos(R)*2.72,.075],[0,0,-R+Xe/2]])}l(x,ft(M),i.aluminio),l(x,ht(1.5,.5,.03,.08,.01,3,1),i.flex,[0,-4.1,.07]),l(x,ht(.6,2.6,.03,.1,.01,3,1),i.flex,[0,2.8,.07]),x.userData.caja=[$t,Kt]}{let x=o("chat",[0,0,Uc/2-.06]),f=Xt($t-.06,Kt-.06,Zs-.03,16),u=Xt(Fc,Oc,Zs-.19,14);l(x,ft([Nt(f,[...Un(-.11,-.05,.11,0,Xe/2,6),[0,-.14,1,0]],1),on(f,-.11,.06,1,$t,Kt)]),i.vidrio);let w=new sn({map:e.textura,toneMapped:!1});w.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>","vec3 q3=texture2D(map,vMapUv).rgb;diffuseColor.rgb*=mix(pow(q3*.9478672986+vec3(.0521327014),vec3(2.4)),q3*.0773993808,vec3(lessThanEqual(q3,vec3(.04045))));")},x.userData.luz=w;let T=l(x,on(u,0,.063,1,Fc,Oc),w);T.castShadow=!1,T.receiveShadow=!1,T.name="vidrio",x.userData.pant=T;let m=l(x,on(u,0,.066,1,Fc,Oc),new kt({color:"#000",metalness:0,roughness:.09,transparent:!0,blending:Dn,depthWrite:!1,envMapIntensity:.62}));m.castShadow=m.receiveShadow=!1,m.renderOrder=3,x.userData.reflejo=m,l(x,on(f,-.1,-.14,-1,$t,Kt),i.flexN),l(x,on(Xt($t-.7,Kt-.9,.7,8),0,-.146,-1,$t,Kt),i.aluminio),l(x,ht(3.2,1,.03,.08,.01,3,1),i.flex,[.6,-4.6,-.165]),l(x,ht(1.5,.55,.08,.05,.02,3,1),i.negro,[1.2,-5.1,-.2]),l(x,ht(.7,3.4,.03,.1,.01,3,1),i.flex,[1.4,-3,-.163]),x.userData.caja=[$t,Kt]}if(!t.solo){let x=o("placa",[0,0,-.06]),f=new ri;[[.06,7],[3.2,7],[3.28,6.9],[3.28,2.42],[3.16,2.3],[-3.18,2.3],[-3.28,2.4],[-3.28,3.12],[-3.18,3.22],[-.1,3.22],[-.02,3.3],[-.02,6.92]].forEach((k,ce)=>ce?f.lineTo(...k):f.moveTo(...k)),f.closePath();for(let[k,ce]of[[3.03,6.72],[3.03,2.58],[-3.02,2.76],[.22,6.76]]){let xe=new Pn;xe.absarc(k,ce,.13,0,Xe*2,!0),f.holes.push(xe)}let w=6.56,T=4.7,m=-3.28,y=2.3,S=Lt(1024,734,(k,ce,xe)=>{let Ee=ce/w,ge=ye=>(ye-m)*Ee,Se=ye=>xe-(ye-y)*Ee,ke=Vi(77);k.fillStyle="#0d2a22",k.fillRect(0,0,ce,xe),k.lineCap="round";for(let ye=0;ye<150;ye++){let Ve=ge(-3.2+ke()*6.5),Ne=Se(2.35+ke()*4.6),oe=(ke()*8|0)*Xe/4;k.strokeStyle=ke()>.5?"#1f6350":"#174f40",k.lineWidth=1.6+ke()*1.6,k.beginPath(),k.moveTo(Ve,Ne);for(let pe=0;pe<4;pe++){let ve=14+ke()*62;Ve+=Math.cos(oe)*ve,Ne+=Math.sin(oe)*ve,k.lineTo(Ve,Ne),oe+=(ke()>.5?1:-1)*Xe/4}k.stroke(),k.fillStyle="#b98f45",k.beginPath(),k.arc(Ve,Ne,2.6,0,7),k.fill()}for(let ye=0;ye<260;ye++)k.fillStyle="rgba(205,160,84,.75)",k.beginPath(),k.arc(ke()*ce,ke()*xe,1.5,0,7),k.fill();k.fillStyle="rgba(232,240,236,.75)",k.font="600 17px "+Dt,k.fillText("BA-LEADS 12",ge(-2.75),Se(2.42)),k.fillText("CD. JU\xC1REZ 2026",ge(.25),Se(2.42)),k.font="500 12px "+Dt;for(let ye=0;ye<34;ye++)k.fillText("RCUL"[ye%4]+(100+ye*7),ke()*ce,ke()*xe)}),h=Dc(f,.09,.012,1,10),M=h.attributes.uv,C=h.attributes.position;for(let k=0;k<M.count;k++)M.setXY(k,(C.getX(k)-m)/w,(C.getY(k)-y)/T);l(x,h,[new kt({map:S,roughness:.42,metalness:.25}),i.oro]);let R=Vi(12),L=[[.62,4.45,2.82,6.65],[.18,2.5,1.75,4.3],[1.8,2.5,3.2,4.1]],U=(k,ce,xe)=>!L.some(Ee=>k>Ee[0]-xe&&k<Ee[2]+xe&&ce>Ee[1]-xe&&ce<Ee[3]+xe)&&(k>.08&&k<3.18&&ce>2.4&&ce<6.95||k>-3.15&&ce>2.42&&ce<3.12&&k<3.15),N=["#6d5236","#8a6a43","#1b1c1f","#24262a","#3b3d42"],P=n?230:110,D=new Us(new rn(1,1,1),i.S("#ffffff",.1,.5),P),Z=new Us(new rn(1,1,1),i.S("#ffffff",.95,.3),P*2),O=new ct,Y=new je,q=0,ae=0;for(;q<P&&ae++<9e3;){let k=-3.15+R()*6.35,ce=2.4+R()*4.55,xe=R()>.75,Ee=xe?.17:.1,ge=xe?.1:.055,Se=R()>.5;if(!U(k,ce,.09))continue;let ke=Se?ge:Ee,ye=Se?Ee:ge,Ve=xe?.09:.05;O.makeScale(ke*.62+(Se?ge*.38:0),ye*.62+(Se?0:ge*.38),Ve).setPosition(k,ce,.045+Ve/2),D.setMatrixAt(q,O),D.setColorAt(q,Y.set(N[R()*N.length|0]));for(let Ne of[-1,1])O.makeScale(Se?ke:ke*.22,Se?ye*.22:ye,Ve*.96).setPosition(k+(Se?0:Ne*ke*.42),ce+(Se?Ne*ye*.42:0),.045+Ve/2),Z.setMatrixAt(q*2+(Ne>0?1:0),O),Z.setColorAt(q*2+(Ne>0?1:0),Y.set("#c4c6c9"));q++}D.count=q,Z.count=q*2,D.castShadow=Z.castShadow=!1,D.receiveShadow=!0,x.add(D,Z);let Q=[];[[-1.15,2.77,1.5,.56],[-2.5,2.77,.75,.5]].forEach(k=>Q.push([ht(k[2],k[3],.12,.05,.02,3,2),[k[0],k[1],.11]])),l(x,ft(Q),i.acero);let ue=[];[[.36,6.1,.28,.95],[.36,5,.28,.7]].forEach(k=>ue.push([ht(k[2],k[3],.1,.04,.015,2,1),[k[0],k[1],.1]])),l(x,ft(ue),i.negro);let Ce=[];[[1.72,5.55,2.06,2.06],[.96,3.4,1.42,1.62]].forEach(([k,ce,xe,Ee])=>{let ge=Xt(xe,Ee,.08,3);Ce.push([Nt(ge,[[-.05,.052,0,1],[0,.052,0,1]]),[k,ce,0]]);let Se=Math.round(xe/.2),ke=Math.round(Ee/.2);for(let ye=0;ye<Se;ye++)for(let Ve=0;Ve<ke;Ve++)Ce.push([new Mi(.05,6),[k+(ye-(Se-1)/2)*.19,ce+(Ve-(ke-1)/2)*.19,.052]])}),l(x,ft(Ce),i.oro).castShadow=!1,_(x,[[3.03,6.72,.07],[3.03,2.58,.07],[-3.02,2.76,.07],[.22,6.76,.07]]),x.userData.caja=[6.6,4.8]}if(!t.solo){let x=o("diana",[1.72,5.55,.1]),f=1.92;l(x,ht(f,f,.06,.06,.015,3,1),i.S("#0f2a22",.2,.45),[0,0,-.02]);let u=[];for(let h=0;h<9;h++)for(let M=0;M<9;M++)u.push([new ts(.05,8,6),[(h-4)*.19,(M-4)*.19,-.065]]);l(x,ft(u),i.oro).castShadow=!1;let w=[];for(let h=0;h<20;h++)for(let M of[0,1,2,3]){let C=(h-9.5)*.086;w.push([new Ln(M%2?.05:.045,M%2?.045:.05),M===0?[C,f/2-.05,.0145]:M===1?[f/2-.05,C,.0145]:M===2?[C,-f/2+.05,.0145]:[-f/2+.05,C,.0145]])}l(x,ft(w),i.oro).castShadow=!1;let T=l(x,Nt(Xt(1.7,1.7,.13,6),[[-.03,.018,0,1],[.012,.018,0,1]]),i.prende.clone());T.castShadow=!1,l(x,ht(1.66,1.66,.15,.12,.035,6,4),i.S("#34312e",1,.46,{roughnessMap:i.cepillo}),[0,0,.085]);let m=Lt(768,768,(h,M)=>{h.clearRect(0,0,M,M),h.fillStyle="#f5efe6",h.textAlign="center",h.font="600 212px "+Dt,h.letterSpacing="-9px",h.fillText("Diana",M/2-4,M/2+40),h.letterSpacing="0px",h.font="500 47px "+Dt,h.fillStyle="rgba(245,239,230,.72)",h.fillText("asistente virtual",M/2,M/2+122),h.beginPath(),h.arc(84,M-84,17,0,7),h.fill(),h.font="500 30px "+Dt,h.fillStyle="rgba(245,239,230,.5)",h.fillText("BA Leads  \xB7  Cd. Ju\xE1rez",M/2,M-74),h.textAlign="right",h.fillText("12 26",M-70,98)});l(x,d(1.56,1.56),c(m,{roughness:.62}),[0,0,.164]).castShadow=!1;let y=Lt(256,256,(h,M)=>{let C=h.createRadialGradient(M/2,M/2,M*.16,M/2,M/2,M/2);C.addColorStop(0,"rgba(255,116,44,.95)"),C.addColorStop(.45,"rgba(255,90,28,.32)"),C.addColorStop(1,"rgba(255,80,20,0)"),h.fillStyle=C,h.fillRect(0,0,M,M)}),S=l(x,d(4.6,4.6),new sn({map:y,transparent:!0,blending:Dn,depthWrite:!1,toneMapped:!1,opacity:0}),[0,0,-.12]);S.castShadow=S.receiveShadow=!1,S.renderOrder=-1,x.userData.caja=[1.95,1.95],x.userData.anima=(h,M,C=0)=>{M*=1-Math.min(1,C*2.2);let R=.72+.28*Math.sin(h*2.6);T.material.color.set("#ff6a26").multiplyScalar(.7+1.5*R*M),S.material.opacity=M*(.42+.2*R)}}if(!t.solo){let x=o("precios",[.96,3.4,.1]),f=1.3,u=1.5;l(x,ht(f,u,.06,.05,.015,3,1),i.S("#0f2a22",.2,.45),[0,0,-.02]);let w=[];for(let S=0;S<6;S++)for(let h=0;h<7;h++)w.push([new ts(.05,8,6),[(S-2.5)*.19,(h-3)*.19,-.065]]);l(x,ft(w),i.oro).castShadow=!1,l(x,ht(f-.04,u-.04,.14,.06,.03,4,3),i.negro,[0,0,.08]);let T=document.createElement("canvas");T.width=640,T.height=750;let m=new yi(T);m.colorSpace=Zt,m.anisotropy=8;let y=l(x,d(f-.12,u-.12),new kt({map:m,roughness:.55,metalness:0}),[0,0,.1535]);y.castShadow=!1,x.userData.pinta=S=>{let h=T.getContext("2d");h.fillStyle="#ece8e0",qt(h,0,0,640,750,30),h.fillRect(0,0,640,750),h.fillStyle="#ff5a1c",h.fillRect(0,0,640,150),h.fillStyle="#190700",h.font="700 76px "+Dt,h.letterSpacing="-3px",h.fillText("Tus precios",40,102),h.letterSpacing="0px",S.slice(0,4).forEach(([M,C],R)=>{let L=262+R*150;h.fillStyle="#24211e",h.font="600 46px "+Dt;let U=M;for(;h.measureText(U).width>560&&U.length>4;)U=U.slice(0,-2)+"\u2026";h.fillText(U,40,L-24),h.fillStyle="#0b0907",h.font="700 70px "+Dt,h.fillText(C,40,L+44),h.fillStyle="rgba(0,0,0,.13)",R<2&&h.fillRect(40,L+68,560,3)}),m.needsUpdate=!0},x.userData.caja=[f,u]}if(!t.solo){let x=o("agenda",[2.5,3.3,.12]),f=.8,u=Lt(512,512,(L,U)=>{L.fillStyle="#a9803f",L.fillRect(0,0,U,U);let N=26;for(let P=0;P<U+N;P+=N*.72)for(let D=0;D<U+N;D+=N*.72){let Z=L.createRadialGradient(D-3,P-3,1,D,P,N*.62);Z.addColorStop(0,"rgba(255,232,180,.55)"),Z.addColorStop(.7,"rgba(150,104,44,.2)"),Z.addColorStop(1,"rgba(60,36,10,.42)"),L.fillStyle=Z,L.beginPath(),L.arc(D,P,N*.62,0,7),L.fill()}}),w=ln(f,.07,56);l(x,w,i.laton,[0,0,-.06]);let T=new Mi(f-.03,56);l(x,T,new kt({map:u,metalness:.85,roughness:.34}),[0,0,-.023]),l(x,ft([[ui(f,.045,64,10)],[ui(f-.09,.012,64,6),[0,0,0]]]),i.espejo,[0,0,.01]);let m=[[24,.33,.05,-.22,.2,1,i.laton],[16,.21,.055,.255,.36,-1.55,i.acero],[30,.4,.045,.27,-.19,.8,i.laton],[14,.18,.06,-.28,-.27,-1.9,i.cobre],[12,.14,.07,-.03,-.05,2.4,i.acero]].map(([L,U,N,P,D,Z,O],Y)=>{let q=l(x,Ku(L,U,N,.045,U>.3?5:0,.045),O,[P,D,.012+Y*.016]);return l(x,new ts(.035,14,10),i.rubi,[P,D,.05+Y*.016],0,[1,1,.6]),[q,Z]}),y=new Rt;y.position.set(-.33,.42,.09),x.add(y),l(y,ft([[ui(.2,.018,40,8)],[new rn(.38,.022,.02)],[new rn(.022,.38,.02)]]),i.oro);let S=[];for(let L=0;L<=120;L++){let U=L/120*Xe*2*4.5,N=.03+L/120*.12;S.push(new H(Math.cos(U)*N,Math.sin(U)*N,.02))}l(y,new Er(new Os(S),150,.004,4),i.azul);let h=(L,U)=>l(x,ft([[ht(U,L,.018,U*.5,.006,3,1),[0,L/2-.08,0]],[ln(.05,.03,20)]]),i.azul,[0,0,.125]),M=h(.46,.05),C=h(.68,.036);C.position.z=.145,l(x,ln(.025,.05,14),i.oro,[0,0,.16]);let R=[];for(let L=0;L<12;L++){let U=L/12*Xe*2;R.push([new rn(L%3?.014:.026,L%3?.05:.09,.016),[Math.sin(U)*(f-.1),Math.cos(U)*(f-.1),.03],[0,0,-U]])}l(x,ft(R),i.blanco),l(x,new ji(.07,.07,.12,20).rotateZ(Xe/2),i.laton,[f+.07,0,-.02]),x.userData.caja=[1.75,1.7],x.userData.anima=(L,U)=>{m.forEach(([P,D])=>P.rotation.z=L*D*.7*U),y.rotation.z=Math.sin(L*9)*1.1*U;let N=t.hora?t.hora():10.1;M.rotation.z=-N/12*Xe*2,C.rotation.z=-(N%1)*Xe*2}}if(!t.solo){let x=o("bateria",[0,-1.05,-.05]),f=6.2,u=5.7,w=.36;l(x,ht(f,u,w,.32,.13,8,4),i.S("#17181c",.2,.42,{roughnessMap:i.ruido}));let T=Lt(1240,1140,(m,y,S)=>{m.clearRect(0,0,y,S),m.fillStyle="#f3efe8",m.font="600 430px "+Dt,m.letterSpacing="-26px",m.fillText("24 h",74,486),m.letterSpacing="-2px",m.font="500 74px "+Dt,m.fillStyle="rgba(243,239,232,.86)",m.fillText("7 d\xEDas a la semana",86,610),m.letterSpacing="0px",m.fillStyle="rgba(243,239,232,.45)",m.font="500 33px "+Dt,["Modelo BA-24  \xB7  Bater\xEDa de Diana","No se cansa. No sale a comer. No pide vacaciones.","Hecha en Ciudad Ju\xE1rez, Chihuahua, M\xE9xico"].forEach((M,C)=>m.fillText(M,86,730+C*52)),m.strokeStyle="rgba(243,239,232,.45)",m.lineWidth=5,qt(m,86,946,210,94,22),m.stroke(),m.fillStyle="rgba(243,239,232,.45)",qt(m,302,972,14,42,6),m.fill(),m.fillStyle="#38d07f";for(let M=0;M<4;M++)qt(m,102+M*46,962,38,62,9),m.fill();let h=Vi(3);for(let M=0;M<58;M++)m.fillStyle="rgba(243,239,232,.5)",m.fillRect(820+M*5.6,952,1+h()*3.2,84)});l(x,d(f-.1,u-.1),c(T,{roughness:.6}),[0,0,w/2+.003]).castShadow=!1,l(x,ht(f-.5,.42,.3,.06,.03,3,2),i.S("#b97a2a",.25,.35,{transparent:!0,opacity:.93}),[0,u/2+.13,-.01]),l(x,ht(1,.36,.05,.05,.01,3,1),i.flex,[1.9,u/2+.42,.05]),l(x,ht(.62,.3,.09,.04,.02,3,1),i.negro,[1.9,u/2+.66,.08]);for(let m of[-1.9,1.1])l(x,ht(.7,.5,.02,.08,.005,3,1),i.blanco,[m,-u/2-.12,-.12]);x.userData.caja=[f,u+.7]}if(!t.solo){let x=o("reporte",[-1.72,5.05,-.02]);l(x,ht(2.75,3.3,.14,.36,.04,8,3),i.aluminio,[0,0,.08]);let f=Lt(256,256,(u,w)=>{u.fillStyle="#d8b56a",u.fillRect(0,0,w,w),u.fillStyle="#8c6a2a";for(let m=0;m<9;m++)u.fillRect(24+m*24,20,10,w-40);u.fillStyle="#efe7d6",u.fillRect(46,70,164,116),u.fillStyle="#222";let T=Vi(8);for(let m=0;m<13;m++)for(let y=0;y<8;y++)T()>.5&&u.fillRect(62+m*10,84+y*11,9,10)});for(let u of[.98,-.92])l(x,ht(1.5,1.5,.1,.12,.02,4,2),i.negro,[-.18,u,.17]),l(x,d(1.08,1.08),new kt({map:f,metalness:.5,roughness:.4}),[-.18,u,.222]).castShadow=!1,l(x,ft([[ln(.94,.34,48),[0,0,-.14]],[ln(.84,.12,48),[0,0,-.34]]]),i.negro,[-.18,u,0]),l(x,ft([[ui(.86,.035,56,8),[0,0,-.4]],[ui(.62,.02,48,8),[0,0,-.385]],[ui(.42,.016,40,8),[0,0,-.37]]]),i.titanC,[-.18,u,0]),l(x,r(.6,.1),i.lente,[-.18,u,-.36],[0,Xe,0]);l(x,ln(.22,.16,28),i.blanco,[1.05,.95,-.06]),l(x,ln(.2,.12,28),i.vidrio,[1.05,.1,-.06]),l(x,ht(.5,1.9,.03,.1,.01,3,1),i.flex,[1.28,-1,.17]),l(x,ht(.42,.7,.1,.04,.02,3,1),i.negro,[1.28,-1.85,.2]),_(x,[[1.12,1.42,.17],[-1.16,-1.45,.17]],.85),x.userData.caja=[2.8,3.4]}if(!t.solo){let x=o("aviso",[1.55,-4.98,-.03]),f=3.1,u=1.04;l(x,ht(f,u,.3,.14,.035,5,3),i.acero);let w=Lt(1240,416,(y,S,h)=>{y.clearRect(0,0,S,h),y.fillStyle="rgba(20,20,22,.85)",y.font="600 116px "+Dt,y.letterSpacing="-4px",y.fillText("Aviso",70,190),y.letterSpacing="0px",y.font="500 40px "+Dt,y.fillStyle="rgba(20,20,22,.6)",y.fillText("vibra cuando cae una cita",74,262),y.lineWidth=3,y.strokeStyle="rgba(20,20,22,.35)";for(let M=0;M<9;M++)y.beginPath(),y.moveTo(74+M*46,330),y.lineTo(104+M*46,300),y.stroke()});l(x,d(f-.06,u-.06),c(w,{roughness:.8,metalness:.3}),[0,0,.153]).castShadow=!1,l(x,ht(1.02,.74,.03,.08,.01,4,1),i.mate,[.92,0,.145]);let T=new Rt;T.position.set(.92,0,.165),x.add(T);let m=[];for(let y=0;y<9;y++)m.push([new ns(.26,.022,6,30),[-.32+y*.08,0,-.02],[0,Xe/2,0],[1,1,1]]);l(T,ft(m),i.cobre,0,0,[1,1,.42]),l(T,ht(.16,.6,.09,.03,.02,2,1),i.oro,[-.42,0,.01]),l(T,ht(.16,.6,.09,.03,.02,2,1),i.oro,[.42,0,.01]),l(x,ht(.9,.4,.03,.08,.01,3,1),i.flex,[-1.35,.55,-.1],[0,0,.3]),_(x,[[-1.4,-.36,.13],[1.42,.4,.13]],.72),x.userData.caja=[f,u+.3],x.userData.anima=(y,S)=>{let h=t.vibra?t.vibra():0,M=(.012+h*.05)*S;T.position.x=.92+Math.sin(y*58)*M*1.6,x.userData.tiembla=[Math.sin(y*71)*h*.05*S,Math.cos(y*63)*h*.04*S]}}if(!t.solo){let x=o("recordatorio",[-1.9,-5.72,-.03]),f=2.75,u=2.5;l(x,ht(f,u,.34,.24,.05,6,3),i.negro);let w=Xt(1.95,1.4,.7,14,2.1);l(x,Nt(w,[[0,.172,0,1],[.09,.178,0,1],[.1,.16,1,0]]),i.titanC,[0,.22,0]);let T=new Rt;T.position.set(0,.22,.16),x.add(T),l(T,Nt(Xt(1.62,1.08,.54,14,2.1),Un(0,0,.13,-Xe/2,Xe/2,8)),i.hule);let m=Xt(1.42,.88,.44,14,2.1);l(T,ft([Nt(m,Un(-.12,-.06,.12,0,Xe/2,5)),on(m,-.12,.06,1,1.42,.88)]),i.laton);let y=Lt(1e3,240,h=>{h.clearRect(0,0,1e3,240),h.fillStyle="rgba(243,239,232,.9)",h.font="600 104px "+Dt,h.letterSpacing="-3px",h.fillText("Recordatorio",20,130),h.letterSpacing="0px",h.fillStyle="rgba(243,239,232,.5)",h.font="500 42px "+Dt,h.fillText("para que s\xED lleguen",24,196)});l(x,d(2.3,.552),c(y),[-.02,-.82,.174]).castShadow=!1,l(x,ht(.5,.5,.04,.06,.01,3,1),i.oro,[1.36,.9,.02]),_(x,[[-1.2,1.08,.15],[1.2,-1.08,.15]],.7);let S=[0,1,2].map(()=>{let h=l(x,Nt(Xt(1.9,1.35,.67,16,2.1),[[-.012,0,0,1],[.012,0,0,1]]),new sn({color:"#ffd2b8",transparent:!0,opacity:0,blending:Dn,depthWrite:!1,toneMapped:!1}),[0,.22,.3]);return h.castShadow=h.receiveShadow=!1,h});x.userData.caja=[f,u],x.userData.anima=(h,M)=>{let C=t.suena?t.suena():0;T.scale.z=1+Math.sin(h*46)*.2*M*(.25+C),S.forEach((R,L)=>{let U=(h*.62+L/3)%1;R.position.z=.24+U*1.5,R.scale.setScalar(1+U*1.15),R.material.opacity=M*(1-U)*(1-U)*Math.min(1,U*6)*.6})}}if(!t.solo){let x=o("numero",[2.45,-6.35,-.03]),f=1.95,u=1.36,w=Xt(f-.34,u-.22,.1,4),T=Xt(f,u,.16,6);l(x,ft([Nt(T,[...Un(-.02,.04,.02,0,Xe/2,2),...Un(-.02,-.04,.02,Xe/2,Xe,2)]),Nt(T,[[-.13,.06,0,1],[-.02,.06,0,1]]),Nt(T,[[-.02,-.06,0,-1],[-.13,-.06,0,-1]]),Nt(T,[[-.13,-.06,-1,0],[-.13,.06,-1,0]])]),i.acero),l(x,ht(.13,u+.3,.24,.06,.03,4,2),i.titanC,[f/2+.05,0,0]),l(x,new Mi(.03,12),i.mate,[f/2+.05,.55,.122]);let m=Lt(960,680,(S,h,M)=>{let C=S.createLinearGradient(0,0,h,M);C.addColorStop(0,"#fbf7ef"),C.addColorStop(1,"#e2dccf"),S.fillStyle=C,S.fillRect(0,0,h,M),S.fillStyle="#ff5a1c",S.beginPath(),S.moveTo(h,M),S.lineTo(h*.5,M),S.quadraticCurveTo(h*.86,M*.74,h,M*.3),S.fill(),S.fillStyle="#16120f",S.font="700 122px "+Dt,S.letterSpacing="-5px",S.fillText("Tu n\xFAmero",52,M-132),S.letterSpacing="0px",S.font="500 54px "+Dt,S.fillStyle="#57514a",S.fillText("el de siempre",56,M-60)});l(x,on(w,0,.045,1,f-.34,u-.22),new kt({map:m,roughness:.42})),l(x,on(w,0,-.045,-1,f-.34,u-.22),i.blanco);let y=Lt(256,256,(S,h)=>{S.fillStyle="#dba94f",S.fillRect(0,0,h,h),S.strokeStyle="#5d451a",S.lineWidth=7,qt(S,84,64,88,128,30),S.stroke(),[[0,64,84,64],[0,128,84,128],[0,192,84,192],[172,64,256,64],[172,128,256,128],[172,192,256,192],[128,0,128,64],[128,192,128,256]].forEach(M=>{S.beginPath(),S.moveTo(M[0],M[1]),S.lineTo(M[2],M[3]),S.stroke()})});l(x,on(Xt(.62,.52,.09,5),0,.049,1,.62,.52),new kt({map:y,metalness:.9,roughness:.28}),[-.4,.2,0]),x.userData.caja=[f+.2,u+.3]}{let x=o("boton",[-$t/2-.02,4.75,0]);x.rotation.y=-Xe/2,x.userData.r0=-Xe/2;let f=1.05,u=new Rt;x.add(u),l(u,ht(f*.36,f,.14,.18,.05,8,4),i.naranja),l(u,ft([[ln(.07,.3,18),[0,.26,-.2]],[ln(.07,.3,18),[0,-.26,-.2]]]),i.acero);let w=[];for(let m of[.26,-.26])for(let y=0;y<5;y++)w.push([ui(.1,.014,20,5),[0,m,-.12-y*.055]]);l(x,ft(w),i.espejo),l(x,ht(.4,1.3,.04,.1,.012,4,1),i.flex,[0,0,-.4]);let T=[];for(let m of[.26,-.26])T.push([ln(.13,.04,22),[0,m,-.36]]);l(x,ft(T),i.oro),x.userData.caja=[.6,1.35],x.userData.anima=(m,y)=>{u.position.z=-(t.aprieta?t.aprieta():0)*.07}}return s}var Le=720,vt=1552;function id(i=1){let e=document.createElement("canvas");e.width=Le*i,e.height=vt*i;let t=e.getContext("2d"),n=new yi(e);n.colorSpace=An,n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=Ti;let s={textura:n,lienzo:e,datos:null,ahora:0,clave:""},r={},a=(m,y=400)=>{t.font=y+" "+m+"px "+Dt},o=(m,y,S,h={})=>{a(h.s||34,h.w||400),t.fillStyle=h.c||"#eef2f5",t.textAlign=h.a||"left",t.letterSpacing=(h.k==null?-.012*(h.s||34):h.k)+"px";let M=String(m);if(h.m)for(;t.measureText(M).width>h.m&&M.length>2;)M=M.replace(/…$/,"").slice(0,-1)+"\u2026";t.fillText(M,y,S);let C=t.measureText(M).width;return t.letterSpacing="0px",t.textAlign="left",C},l=(m,y,S,h=400)=>{a(S,h),t.letterSpacing=-.012*S+"px";let M=[];for(let C of String(m).split(`
`)){let R="";for(let L of C.split(" ")){let U=R?R+" "+L:L;t.measureText(U).width>y&&R?(M.push(R),R=L):R=U}M.push(R)}return t.letterSpacing="0px",M},c=(m,y,S,h,M,C)=>{qt(t,m,y,S,h,M),t.fillStyle=C,t.fill()},d=(m,y="#eef2f5")=>{o(m.reloj||"11:47",62,66,{s:33,w:600,c:y}),c(270,28,180,50,25,"#000"),t.fillStyle="#0d1322",t.beginPath(),t.arc(424,53,11,0,7),t.fill(),t.fillStyle=y;for(let S=0;S<4;S++)qt(t,548+S*11,62-(S+1)*6,7,(S+1)*6,2),t.globalAlpha=(S<3,1),t.fill();t.globalAlpha=1,t.strokeStyle=y,t.lineWidth=3,qt(t,608,40,48,24,8),t.globalAlpha=.55,t.stroke(),t.globalAlpha=1,c(613,45,m.pila==null?33:33*m.pila,14,4,m.pila!=null&&m.pila<.2?"#ff5a4d":y),c(659,47,4,10,2,y)},g=(m,y,S)=>{t.strokeStyle=S?"#53bdeb":"#9fb0b7",t.lineWidth=3,t.lineCap=t.lineJoin="round",t.beginPath(),t.moveTo(m,y),t.lineTo(m+6,y+7),t.lineTo(m+19,y-8),t.moveTo(m+11,y+5.5),t.lineTo(m+13,y+7),t.lineTo(m+26,y-8),t.stroke()},p=(m,y,S,h,M="#2b6cb0")=>{t.fillStyle=M,t.beginPath(),t.arc(m,y,S,0,7),t.fill(),o(h,m,y+S*.34,{s:S*.92,w:700,a:"center"})},_=(m,y)=>{c(0,0,Le,206,0,"#17232b"),t.strokeStyle="#dfe7ea",t.lineWidth=5,t.lineCap=t.lineJoin="round",t.beginPath(),t.moveTo(44,132),t.lineTo(28,149),t.lineTo(44,166),t.stroke(),p(112,149,42,m.sig||"BA",m.co),o(m.nom,172,142,{s:36,w:600,m:500}),o(y||"en l\xEDnea",172,183,{s:28,c:"#93a7ae"})},v=(m,y,S,h)=>{let M=m.letra||35,C=M*1.36,R=Ft(m.ancho||560,300,600),L=y.map(P=>{let D=P.nace?1-(1-Ft((s.ahora-P.nace)/.26,0,1))**3:1;if(P.nota){let ue=l(P.t,560,28);return a(28),{m:P,e:D,q:ue,w:Math.max(...ue.map(Ce=>t.measureText(Ce).width))+56,h:ue.length*38+26,s:16}}if(P.f)return{m:P,e:D,w:460,h:394,s:14};let Z=l(P.t,R-52,M);a(M),t.letterSpacing=-.012*M+"px";let O=Math.max(...Z.map(ue=>t.measureText(ue).width)),Y=t.measureText(Z[Z.length-1]).width;t.letterSpacing="0px";let q=P.yo?178:138,ae=Z.length===1,Q=ae?Y+q<R-52:Y+q<O+4;return ae&&Q&&(O=Y+q),{m:P,e:D,q:Z,w:Math.max(O,q)+48,h:Z.length*C+(Q?18:42)+12,s:14}}),U=L.reduce((P,D)=>P+(D.h+D.s)*D.e,0)+(m.escribe?82:0),N=m.arriba?Math.min(h,S+22+U):h;if(t.save(),t.beginPath(),t.rect(0,S,Le,vt-S),t.clip(),m.escribe){c(24,N-66,124,62,26,"#1f2c33");for(let P=0;P<3;P++){let D=(Math.sin(s.ahora*7-P*.9)+1)/2;t.fillStyle="rgba(160,178,186,"+(.35+.65*D)+")",t.beginPath(),t.arc(58+P*28,N-35-D*5,8.5,0,7),t.fill()}N-=82}for(let P=L.length-1;P>=0&&N>S-40;P--){let{m:D,e:Z,q:O,w:Y,h:q,s:ae}=L[P];if(!(Z<=0)){if(t.save(),t.globalAlpha=Z,t.translate(0,(1-Z)*26),D.nota)c((Le-Y)/2,N-q,Y,q,18,D.mal?"#5a1a16":"#16222a"),O.forEach((Q,ue)=>o(Q,Le/2,N-q+41+ue*38,{s:28,w:D.mal?600:400,c:D.mal?"#ffc2b8":"#c6d2d7",a:"center"}));else if(D.f){let Q=D.yo?Le-24-Y:24;c(Q,N-q,Y,q,26,D.yo?"#005c4b":"#1f2c33");let ue=r[D.f];if(ue&&ue.ok){t.save(),qt(t,Q+8,N-q+8,Y-16,334,20),t.clip();let Ce=Math.max((Y-16)/ue.width,334/ue.height);t.drawImage(ue,Q+8+(Y-16-ue.width*Ce)/2,N-q+8+(334-ue.height*Ce)/2,ue.width*Ce,ue.height*Ce),t.restore()}else if(c(Q+8,N-q+8,Y-16,334,20,"#2a3942"),!ue){let Ce=new Image;Ce.crossOrigin="anonymous",Ce.onload=()=>{Ce.ok=1,s.pinta(s.datos,s.ahora)},Ce.src=D.f,r[D.f]=Ce}o(D.h||"",Q+Y-24-(D.yo?36:0),N-17,{s:23,c:"rgba(233,240,242,.62)",a:"right"})}else{let Q=D.yo?Le-24-Y:24;t.beginPath(),t.roundRect(Q,N-q,Y,q,D.yo?[30,8,30,30]:[8,30,30,30]),t.fillStyle=D.yo?"#005c4b":"#1f2c33",t.fill(),O.forEach((ue,Ce)=>{let k=N-q+C*.86+10+Ce*C;if(D.marca&&ue.includes(D.marca)){a(M),t.letterSpacing=-.012*M+"px";let ce=t.measureText(ue.slice(0,ue.indexOf(D.marca))).width,xe=t.measureText(D.marca).width;t.letterSpacing="0px",c(Q+18+ce,k-M*.88,xe+10,M*1.18,9,"rgba(255,107,44,.6)")}o(ue,Q+24,k,{s:M})}),o(D.h||"",Q+Y-24-(D.yo?36:0),N-17,{s:23,c:"rgba(233,240,242,.62)",a:"right"}),D.yo&&g(Q+Y-48,N-23,D.visto!==0)}t.restore(),N-=(q+ae)*Z}}t.restore()},x=(m,y)=>{c(0,vt-150,Le,150,0,"#101b22"),c(22,vt-132,Le-138,84,42,"#25343c"),o(m||"Mensaje",56,vt-78,{s:34,c:y||"#a5b5bb"}),t.fillStyle="#00a884",t.beginPath(),t.arc(Le-62,vt-90,42,0,7),t.fill(),t.fillStyle="#fff",t.beginPath(),t.moveTo(Le-80,vt-70),t.lineTo(Le-40,vt-90),t.lineTo(Le-80,vt-110),t.lineTo(Le-80,vt-95),t.lineTo(Le-58,vt-90),t.lineTo(Le-80,vt-85),t.closePath(),t.fill(),c(Le/2-120,vt-22,240,8,4,"rgba(255,255,255,.75)")},f=()=>{c(0,0,Le,vt,0,"#0a0b0e")},u=(m,y)=>{o(m,40,190,{s:62,w:600,k:-2.4}),y&&o(y,42,238,{s:31,c:"#9ba1ad"})},w=(m,y,S,h,M)=>{c(24,m,Le-48,168,44,M?"#3a1512":"rgba(246,248,252,.96)");let C=t.createLinearGradient(50,m+34,150,m+134);C.addColorStop(0,"#ff8a3d"),C.addColorStop(1,"#ff4f12"),qt(t,50,m+34,100,100,28),t.fillStyle=C,t.fill(),o("BA",100,m+101,{s:46,w:700,a:"center",c:"#fff"}),o(y,176,m+62,{s:35,w:700,c:M?"#ffd9d2":"#11141c",m:480}),o(S,176,m+103,{s:32,c:M?"#ffb4a8":"#3b4252",m:480}),o(h,176,m+141,{s:32,c:M?"#ffb4a8":"#3b4252",m:480})},T={tuyo(m){let y=m.col||"#ff6b2c",S=s.ahora,h=!!(m.gi&&m.nom&&m.pre),M=S%1.1<.6;c(0,0,Le,vt,0,"#0c0d11");let C=t.createRadialGradient(Le/2,370,10,Le/2,370,660);C.addColorStop(0,y+"8c"),C.addColorStop(.5,y+"2e"),C.addColorStop(1,y+"00"),t.fillStyle=C,t.fillRect(0,0,Le,1060),d(m);let R=378,L=138;t.beginPath(),t.arc(Le/2,R,L,0,7),m.sig?(t.fillStyle=y,t.fill(),o(m.sig,Le/2,R+46,{s:130,w:700,a:"center",c:"#160800",k:-4})):(t.fillStyle="rgba(255,255,255,.07)",t.fill(),t.strokeStyle="rgba(255,255,255,.42)",t.lineWidth=5,t.lineCap="butt",t.setLineDash([18.1,18.03]),t.stroke(),t.setLineDash([]),t.lineWidth=9,t.lineCap="round",t.strokeStyle="rgba(255,255,255,.8)",t.beginPath(),t.moveTo(Le/2-34,R),t.lineTo(Le/2+34,R),t.moveTo(Le/2,R-34),t.lineTo(Le/2,R+34),t.stroke());let U=o(m.nom||m.ph,Le/2,624,{s:58,w:600,a:"center",m:636,k:-2,c:m.nom?"#fff":"#b1b4bd"});m.foco===1&&M&&c(Le/2+(m.nom?U/2+6:-U/2-14),576,5,60,2,y),o("Contesta Diana, d\xEDa y noche",Le/2,682,{s:34,a:"center",c:"#b4b6bf"}),c(36,748,Le-72,176,46,"#1b1d23"),m.foco===2&&(t.strokeStyle=y,t.lineWidth=4,qt(t,36,748,Le-72,176,46),t.stroke()),o(m.serv,76,812,{s:33,w:500,m:560,c:"#b9bbc4"});let N=o(m.pre||"$",74,888,{s:64,w:600,k:-2.4,c:m.pre?"#fff":"#9a9da7"});m.foco===2&&M&&c(74+N+7,836,5,62,2,y),[[m.gi||"Tu negocio",m.gi],["Tu nombre",m.nom],["Tu precio",m.pre],["Diana, lista para contestar",h]].forEach(([P,D],Z)=>{let O=1006+Z*80;t.beginPath(),t.arc(78,O-13,26,0,7),D?(t.fillStyle=y,t.fill(),t.strokeStyle="#160800",t.lineWidth=6,t.lineCap=t.lineJoin="round",t.beginPath(),t.moveTo(66,O-13),t.lineTo(75,O-4),t.lineTo(91,O-22),t.stroke()):(t.strokeStyle="rgba(255,255,255,.34)",t.lineWidth=4,t.stroke()),o(P,130,O,{s:38,w:D?600:400,c:D?"#fff":"#b4b6bf",m:Le-170})}),c(36,vt-240,Le-72,130,65,h?y:"#2a2d35"),o(h?"Probarla":m.gi?m.nom?"Ponle tu precio":"Ponle tu nombre":"Escoge tu negocio",Le/2,vt-161,{s:43,w:600,a:"center",c:h?"#160800":"#eef0f4"}),c(Le/2-120,vt-22,240,8,4,"rgba(255,255,255,.75)")},chat(m){c(0,0,Le,vt,0,"#0b141a"),v(m,m.ms||[],206,m.y1||(m.pie===0?vt-40:vt-170)),_(m,m.lin),d(m),m.pie!==0&&x(m.hint)},precios(m){f(),d(m),u("Tus precios",m.nom);let y=300;(m.lista||[]).forEach(([S,h],M)=>{c(24,y,Le-48,146,34,M===m.sel?"rgba(255,107,44,.18)":"#17191f"),M===m.sel&&(t.strokeStyle="#ff6b2c",t.lineWidth=4,qt(t,24,y,Le-48,146,34),t.stroke()),o(S,58,y+90,{s:38,w:500,m:360}),o(h,Le-58,y+92,{s:44,w:600,a:"right",c:"#fff",k:-1.4}),y+=164}),m.duda&&(y+=18,c(24,y,Le-48,300,38,"#f6f8fc"),o("Diana no supo esto",58,y+66,{s:36,w:700,c:"#11141c"}),o(m.duda[0],58,y+114,{s:33,c:"#4b5262",m:600}),c(50,y+150,Le-100,112,28,m.duda[2]?"#dff6ea":"#fff"),t.strokeStyle=m.duda[2]?"#7ed7ab":"#c9d0df",t.lineWidth=3,qt(t,50,y+150,Le-100,112,28),t.stroke(),o(m.duda[2]?"Ya se lo sabe":m.duda[1],82,y+219,{s:36,w:m.duda[2]?700:400,c:m.duda[2]?"#0b7a53":"#11141c",m:560}))},agenda(m){f(),d(m),u(m.dia||"Ma\xF1ana",m.sub);let y=296;(m.citas||[]).forEach(S=>{let h=S.libre?96:S.mal?168:150;if(S.libre)o(S.h,44,y+60,{s:32,w:500,c:"#6d7481"}),t.strokeStyle="#23262e",t.lineWidth=3,qt(t,196,y+10,Le-220,h-20,26),t.setLineDash([10,10]),t.stroke(),t.setLineDash([]),o("libre",228,y+58,{s:30,c:"#6d7481"});else{let M=S.nace?Ft((s.ahora-S.nace)/.45,0,1):1,C=1-(1-M)**3;o(S.h,44,y+64,{s:34,w:600,c:S.mal?"#ff8d80":"#eef2f5"}),o(S.ap,44,y+100,{s:25,c:"#8a919e"}),t.save(),t.globalAlpha=C;let R=(1-C)*60;c(196+R,y,Le-220-R,h-16,30,S.mal?"#4a1613":S.nueva?"#ff6b2c":"#1b1e26"),o(S.n,228+R,y+58,{s:37,w:600,c:S.nueva?"#1b0800":"#fff",m:Le-290}),o(S.s,228+R,y+101,{s:31,c:S.nueva?"#4b1a04":S.mal?"#ffb4a8":"#a2a9b6",m:Le-290}),t.restore()}y+=h}),m.aviso&&w(vt-330,...m.aviso)},bloqueo(m){let y=t.createLinearGradient(0,0,0,vt);y.addColorStop(0,"#0c0f1d"),y.addColorStop(.55,"#1b1730"),y.addColorStop(1,m.mal?"#20130f":"#5b2a1c"),t.fillStyle=y,t.fillRect(0,0,Le,vt),d({...m,reloj:""}),o(m.fecha||"domingo",Le/2,236,{s:40,w:500,a:"center",c:"rgba(255,255,255,.82)"}),o(m.reloj||"10:12",Le/2,404,{s:196,w:600,a:"center",k:-9}),(m.avs||[]).forEach((S,h)=>{let M=S.nace?Ft((s.ahora-S.nace)/.5,0,1):1,C=1-(1-M)**3;t.save(),t.globalAlpha=C,t.translate(0,(1-C)*70),w(540+h*188,...S.t,S.mal),t.restore()}),m.nada&&o(m.nada,Le/2,640,{s:36,a:"center",c:"rgba(255,255,255,.5)"})},reporte(m){if(f(),d(m),u(m.mal?"\xBFC\xF3mo vas?":"Tu mes",m.mal?"No hay forma de saberlo":"Ejemplo"),m.mal){[0,1,2].forEach(S=>{c(24,300+S*250,Le-48,226,38,"#14161b"),o("\u2014",62,300+S*250+150,{s:120,w:600,c:"#3a3f4a"})});return}let y=300;m.nums.forEach(([S,h,M],C)=>{c(24,y,Le-48,226,38,C===1?"#ff6b2c":"#17191f"),o(Math.round(S*(m.k==null?1:m.k)),58,y+142,{s:132,w:600,k:-6,c:C===1?"#1b0800":"#fff"}),o(h,60,y+194,{s:34,c:C===1?"#4b1a04":"#a2a9b6"}),y+=246}),c(24,y,Le-48,300,38,"#17191f"),m.dias.forEach((S,h)=>{let M=190*S*(m.k==null?1:m.k);c(62+h*86,y+252-M,58,M+6,14,h===5?"#ff6b2c":"#3a4150")})},equipo(m){f(),d(m),u("Tu equipo",m.mal?"Todos contestan lo mismo":"Cada quien con sus clientes");let y=300;m.gente.forEach(([S,h,M,C])=>{c(24,y,Le-48,190,38,"#17191f"),p(104,y+95,50,M,C),o(S,182,y+84,{s:40,w:600,m:470}),o(h,182,y+134,{s:32,c:m.mal?"#ff8d80":"#a2a9b6",m:470}),y+=208})},clientes(m){if(f(),d(m),u("Tus clientes",m.mal?"":"Se bajan en Excel"),m.mal){o("Nadie los anot\xF3.",40,360,{s:40,c:"#7b828f"});return}let y=290;m.gente.forEach(([S,h,M,C],R)=>{R%2===0&&c(24,y,Le-48,122,24,"#14161b"),o(S,52,y+54,{s:36,w:600,m:330}),o(h,52,y+96,{s:28,c:"#9ba1ad",m:360}),a(27,600);let L=t.measureText(M).width+40;c(Le-50-L,y+36,L,52,26,C+"33"),o(M,Le-50-L/2,y+72,{s:27,w:600,a:"center",c:C}),y+=126}),c(24,vt-190,Le-48,116,58,"#f5f5f7"),o("Bajar en Excel",Le/2,vt-117,{s:39,w:600,a:"center",c:"#0b0b0d"})},numero(m){f(),d(m);let y=m.mal?"#ff8d80":"#2fd08a";p(Le/2,370,120,m.sig||"BA",m.co),o(m.nom,Le/2,576,{s:50,w:600,a:"center",m:640}),o(m.mal?"N\xFAmero nuevo":"656 000 0000",Le/2,640,{s:42,a:"center",c:"#c6ccd8"}),a(32,600);let S=m.mal?"Av\xEDsales a todos":"WhatsApp oficial",h=t.measureText(S).width+92;c((Le-h)/2,692,h,76,38,y+"2b"),t.strokeStyle=y,t.lineWidth=6,t.lineCap=t.lineJoin="round",t.beginPath();let M=(Le-h)/2+36;m.mal?(t.moveTo(M-9,720),t.lineTo(M+9,740),t.moveTo(M+9,720),t.lineTo(M-9,740)):(t.moveTo(M-12,731),t.lineTo(M-3,740),t.lineTo(M+13,721)),t.stroke(),o(S,(Le-h)/2+62,741,{s:32,w:600,c:y});let C=842;(m.chats||[]).forEach(([R,L,U,N])=>{c(24,C,Le-48,144,34,"#17191f"),p(92,C+72,38,R[0],N),o(R,152,C+62,{s:35,w:600,m:380}),o(L,152,C+106,{s:30,c:"#9ba1ad",m:470}),o(U,Le-54,C+60,{s:25,a:"right",c:"#7b828f"}),C+=160})}};return s.pinta=(m,y=0)=>{s.datos=m,s.ahora=y,t.setTransform(i,0,0,i,0,0),t.clearRect(0,0,Le,vt),(T[m.v]||T.chat)(m),m.apaga&&(t.fillStyle="rgba(0,0,0,"+m.apaga+")",t.fillRect(0,0,Le,vt)),n.needsUpdate=!0},s}var sd={dental:["#EEF3FF",[[-208,417,-147,412,-105,402,-42,379,0,375,42,379,105,402,147,412,208,417,244,413,278,403,308,386,336,365,359,338,379,309,395,276,407,241,414,204,417,167,412,111,399,53,370,-28,346,-69,321,-103,249,-311,232,-352,212,-386,190,-408,167,-417,118,-408,85,-386,63,-354,50,-314,31,-155,20,-133,0,-125,-20,-133,-31,-155,-50,-314,-63,-354,-85,-386,-118,-408,-167,-417,-190,-408,-212,-386,-232,-352,-249,-311,-321,-103,-358,-50,-391,24,-412,111,-417,167,-414,204,-407,241,-395,276,-379,309,-359,338,-336,365,-308,386,-278,403,-244,413]]],inmobiliaria:["#FF8A3D",[[90,-440,90,-120,-90,-120,-90,-440,-360,-440,-360,-10,-506,-9,-523,1,-530,16,-528,31,-520,42,-20,482,-4,490,7,489,20,482,520,42,527,33,530,22,525,3,516,-5,506,-9,360,-10,360,-440]]],estetica:["#FF6FA8",[[-108,8,-94,0,-79,-18,-73,-42,-76,-58,-83,-72,-101,-88,-125,-94,-142,-91,-156,-84,-171,-66,-177,-42,-174,-25,-167,-11,-149,5,-125,10],[142,8,156,0,171,-18,177,-42,174,-58,167,-72,149,-88,125,-94,108,-91,94,-84,79,-66,73,-42,76,-25,83,-11,101,5,125,10],[36,415,106,403,172,379,25,312,223,223,285,87,240,84,192,85,119,98,84,109,18,141,-13,161,-69,209,-94,237,-126,176,-145,148,-190,96,-242,53,-271,35,-333,5,-329,-54,-316,-106,-296,-153,-269,-197,-236,-236,-197,-269,-153,-296,-106,-316,-54,-329,0,-333,54,-329,106,-316,153,-296,197,-269,236,-236,269,-197,296,-153,316,-106,329,-54,333,6,328,59,379,172,407,89,416,18,417,-417,-417,-417,-417,0,-411,67,-395,131,-370,191,-336,246,-294,294,-246,336,-191,370,-131,395,-67,411,0,417],[458,312,358,267,312,167,267,267,167,312,267,358,312,458,358,358]]],medico:["#35CFC0",[[-417,417,-250,417,-250,292,-333,292,-331,15,-315,-35,-301,-57,-265,-93,-219,-116,-167,-125,-114,-116,-68,-93,-49,-76,-19,-35,-2,15,0,292,-83,292,-83,417,83,417,83,42,81,7,74,-26,62,-58,47,-88,27,-116,4,-140,-22,-162,-51,-180,-82,-194,-116,-204,-96,-246,-66,-281,-29,-307,14,-324,62,-330,93,-327,122,-320,149,-309,174,-294,214,-253,229,-228,240,-202,248,-173,250,-142,250,8,223,22,200,41,182,66,171,94,167,125,168,145,173,164,191,199,218,226,234,236,271,248,292,250,312,248,349,236,380,213,392,199,410,164,415,145,416,109,408,79,393,53,361,22,333,8,333,-146,330,-190,320,-231,303,-270,281,-306,254,-337,222,-364,187,-386,148,-403,106,-413,62,-417,25,-414,-12,-407,-46,-395,-79,-378,-108,-358,-135,-333,-158,-306,-177,-275,-192,-241,-202,-205,-238,-197,-272,-184,-303,-167,-331,-146,-356,-121,-377,-93,-394,-63,-406,-30,-414,5,-417,42],[292,167,278,165,262,155,252,138,250,125,252,112,262,96,278,86,292,83,305,86,321,96,331,112,333,125,331,138,321,155,305,165]]],autos:["#FF5C57",[[288,250,375,0,375,-333,373,-346,363,-363,346,-373,333,-375,285,-374,267,-367,255,-352,250,-340,250,-292,-250,-292,-250,-340,-255,-352,-267,-367,-285,-374,-333,-375,-346,-373,-363,-363,-373,-346,-375,-333,-375,0,-288,250,-272,275,-252,287,-229,292,229,292,245,290,266,280,282,264],[-292,42,292,42,229,229,-229,229],[229,-167,249,-164,273,-148,288,-124,292,-104,288,-84,273,-60,258,-49,229,-42,200,-49,185,-60,174,-75,167,-104,174,-133,185,-148,209,-164],[-229,-167,-209,-164,-185,-148,-174,-133,-167,-104,-174,-75,-185,-60,-200,-49,-229,-42,-258,-49,-273,-60,-288,-84,-292,-104,-288,-124,-273,-148,-249,-164]]],escuela:["#79B2FF",[[0,-208,292,-49,292,-216,0,-375,-292,-216,-292,-49],[458,125,458,-208,375,-208,375,80,0,-125,-458,125,0,375]]],barberia:["#FFCB52",[[417,-333,417,-375,292,-375,0,-83,-98,-182,-87,-214,-84,-243,-86,-277,-92,-303,-116,-348,-152,-384,-197,-408,-250,-417,-303,-408,-327,-398,-368,-368,-398,-327,-408,-303,-417,-250,-408,-197,-384,-152,-348,-116,-303,-92,-277,-86,-243,-84,-214,-87,-182,-98,-83,0,-182,98,-214,87,-243,84,-277,86,-303,92,-348,116,-384,152,-408,197,-417,250,-408,303,-398,327,-368,368,-327,398,-303,408,-250,417,-197,408,-173,398,-132,368,-102,327,-86,277,-85,228,-98,182],[-3,-21,10,-18,21,-3,18,10,3,21,-10,18,-21,3,-18,-10],[-236,-332,-212,-324,-183,-299,-168,-264,-168,-236,-176,-212,-201,-183,-236,-168,-264,-168,-288,-176,-317,-201,-332,-236,-332,-264,-324,-288,-299,-317,-264,-332],[-236,168,-212,176,-183,201,-168,236,-168,264,-176,288,-201,317,-236,332,-264,332,-288,324,-317,299,-332,264,-332,236,-324,212,-299,183,-264,168],[417,375,417,333,125,42,42,125,292,375]]],salon:["#BFA2FF",[[-125,-292,-123,-306,-113,-325,-52,-378,-22,-418,-4,-466,0,-500,-42,-500,-48,-460,-59,-436,-84,-405,-125,-375,-141,-357,-159,-326,-167,-292,-208,-292,-245,-34,-277,-23,-307,-8,-333,11,-357,34,-377,59,-393,87,-405,118,-413,149,-416,182,-414,216,-407,250,-396,281,-381,310,-361,336,-338,359,-313,379,-284,395,-254,407,-221,414,-188,417,-146,414,-47,399,57,375,208,333,208,42,63,2,-83,-30,-83,-292],[-155,89,-140,95,-114,114,-95,140,-89,155,-83,188,-89,220,-103,249,-114,261,-140,280,-155,286,-188,292,-220,286,-235,280,-261,261,-280,235,-286,220,-292,188,-286,155,-280,140,-261,114,-235,95,-220,89,-188,83],[417,42,388,43,360,50,288,79,250,83,250,125,298,120,371,90,417,83],[417,125,378,128,350,136,288,162,250,167,250,208,298,203,371,173,417,167],[417,208,388,210,360,216,288,246,250,250,250,292,298,286,371,256,417,250]]],veterinaria:["#FFB077",[[303,-290,294,-313,271,-344,252,-359,218,-372,171,-372,46,-335,-5,-328,-55,-335,-156,-368,-204,-375,-228,-373,-250,-365,-283,-338,-300,-314,-311,-287,-315,-245,-311,-227,-293,-196,-266,-168,-189,-104,-89,22,-50,53,-28,62,-5,65,19,62,41,53,80,23,179,-104,273,-194,296,-228,302,-246,305,-266],[-345,189,-313,182,-281,164,-267,152,-240,121,-221,82,-212,43,-211,25,-217,-9,-232,-36,-255,-53,-270,-58,-301,-57,-333,-45,-348,-35,-376,-7,-389,10,-408,48,-414,68,-418,105,-417,123,-407,153,-388,176,-375,183],[398,166,413,139,417,123,418,87,408,48,400,28,376,-7,348,-35,333,-45,301,-57,270,-58,242,-46,223,-23,217,-9,211,25,215,63,221,82,240,121,253,137,281,164,313,182,329,187,360,188,375,183],[-108,366,-81,345,-69,331,-49,296,-36,254,-32,211,-37,173,-42,156,-59,128,-83,111,-112,107,-126,110,-155,125,-180,151,-191,167,-208,206,-214,228,-218,270,-213,309,-207,326,-200,341,-179,364,-152,375,-123,372],[184,354,194,341,207,309,212,270,208,228,195,186,174,151,162,137,135,116,106,107,77,111,53,128,44,141,31,173,27,191,27,232,36,276,43,296,52,314,75,345,88,357,116,372,146,375,160,371]]],taller:["#9DB8E8",[[67,88,454,-301,458,-319,455,-332,447,-345,341,-450,323,-458,304,-456,288,-446,-92,-67,-151,-82,-212,-84,-271,-71,-300,-60,-354,-26,-379,-4,-402,22,-437,80,-456,144,-459,209,-446,274,-433,304,-250,125,-125,250,-304,429,-242,449,-176,454,-112,443,-50,417,-22,398,4,375,45,324,71,267,84,207,82,147]]],restaurante:["#FFE2A0",[[-42,417,42,417,40,99,24,51,-4,11,-22,-5,-65,-30,-115,-40,-115,-417,-219,-417,-219,-40,-268,-30,-311,-5,-345,30,-367,74,-375,125,-375,417,-292,417,-292,125,-208,125,-208,417,-125,417,-125,125,-42,125],[169,272,190,318,207,340,252,379,309,406,341,414,375,417,375,-417,271,-417,271,-83,167,-83,167,250]]],gimnasio:["#4FD98A",[[357,-119,417,-179,328,-268,387,-328,328,-387,268,-328,179,-417,119,-357,60,-417,0,-357,149,-208,-208,149,-357,0,-417,60,-357,119,-417,179,-328,268,-387,328,-328,387,-268,328,-179,417,-119,357,-60,417,0,357,-149,208,208,-149,357,0,417,-60]]]};var M_=new Float64Array(1),Xy=new Int32Array(M_.buffer);function rd(i,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let y=0;y<r;y++)a[3*y+0]=s.getX(y),a[3*y+1]=s.getY(y),a[3*y+2]=s.getZ(y)}let o=Math.cos(e),l=(1+1e-10)/t,c=r/3,d=new Float64Array(c*3);for(let y=0;y<c;y++){let S=9*y,h=a[S+0],M=a[S+1],C=a[S+2],R=a[S+3],L=a[S+4],U=a[S+5],N=a[S+6],P=a[S+7],D=a[S+8],Z=N-R,O=P-L,Y=D-U,q=h-R,ae=M-L,Q=C-U,ue=O*Q-Y*ae,Ce=Y*q-Z*Q,k=Z*ae-O*q,ce=1/(Math.sqrt(ue*ue+Ce*Ce+k*k)||1);d[3*y+0]=ue*ce,d[3*y+1]=Ce*ce,d[3*y+2]=k*ce}let g=new Int32Array(r),p=new Float64Array(r*3),_=1;for(;_<r*2;)_<<=1;let v=_-1,x=new Int32Array(_),f=0;for(let y=0;y<r;y++){let S=3*y,h=Math.trunc(a[S+0]*l),M=Math.trunc(a[S+1]*l),C=Math.trunc(a[S+2]*l),R=(Math.imul(h,73856093)^Math.imul(M,19349663)^Math.imul(C,83492791))&v;for(;;){let L=x[R];if(L===0){let N=3*f;p[N+0]=h,p[N+1]=M,p[N+2]=C,x[R]=f+1,g[y]=f++;break}let U=3*(L-1);if(p[U+0]===h&&p[U+1]===M&&p[U+2]===C){g[y]=L-1;break}R=R+1&v}}let u=new Int32Array(f+1);for(let y=0;y<r;y++)u[g[y]+1]++;for(let y=0;y<f;y++)u[y+1]+=u[y];let w=new Int32Array(r),T=u.slice(0,f);for(let y=0;y<c;y++){let S=3*y;w[T[g[S+0]]++]=y,w[T[g[S+1]]++]=y,w[T[g[S+2]]++]=y}let m=new Float32Array(r*3);for(let y=0;y<c;y++){let S=3*y,h=d[S+0],M=d[S+1],C=d[S+2];for(let R=0;R<3;R++){let L=S+R,U=g[L],N=0,P=0,D=0;for(let O=u[U],Y=u[U+1];O<Y;O++){let q=3*w[O],ae=d[q+0],Q=d[q+1],ue=d[q+2];h*ae+M*Q+C*ue>o&&(N+=ae,P+=Q,D+=ue)}let Z=1/(Math.sqrt(N*N+P*P+D*D)||1);m[3*L+0]=N*Z,m[3*L+1]=P*Z,m[3*L+2]=D*Z}}return n.setAttribute("normal",new yn(m,3,!1)),n}var ad={dental:.11,inmobiliaria:.05,estetica:.026,medico:.022,autos:.036,escuela:.03,barberia:.022,salon:.03,veterinaria:.055,taller:.045,restaurante:.018,gimnasio:.032},Fn=["diana","precios","agenda","aviso","recordatorio","bateria","numero","boton","reporte","equipo","clientes","chat"],Bc=Xe/180,b_={chat:[0,0,7.6,0],diana:[.5,.35,5.2,.16],agenda:[.95,-.2,4.5,.22],precios:[-.25,-.35,4,.2],placa:[.1,.1,2.5,.3],reporte:[-.7,.7,2.2,.34],aviso:[.35,-.1,2.7,.4],recordatorio:[-.25,-.3,2.9,.38],numero:[2.3,-.2,1.2,.46],bateria:[0,0,1.2,.5],boton:[-1.9,.2,-.6,.52],equipo:[0,0,-1.8,.5],clientes:[0,0,-5.2,.46]},T_={chat:[0,0,13.8,0],diana:[0,.9,8.3,.16],agenda:[-.7,-.6,7.9,.22],precios:[-.4,-1.1,6,.2],placa:[0,.25,4.1,.3],reporte:[-.7,1.1,1.9,.34],aviso:[.2,-.1,5,.4],recordatorio:[-.3,-.35,2.7,.38],numero:[2,-.35,5.4,.46],bateria:[0,-.1,1.7,.5],boton:[-1.9,.2,-.6,.52],equipo:[0,0,-1.8,.5],clientes:[0,0,-5.6,.46]},w_={diana:1.22,agenda:1.3,precios:1.25,aviso:1.12,numero:1.12,boton:1.25},od={clientes:[-2.75,-1.6,.1],equipo:[-3.3,-5.6,.3],chat:[-1.2,1.2,.1],chat2:[2.7,5.6,.1],bateria:[-1.6,-.4,.2],recordatorio:[-.9,0,.2],numero:[.2,.1,.1],aviso:[.4,0,.2],reporte:[-.3,.9,.2]},En=(i,e=7)=>({x:i,m:i,v:0,w:e,paso(t){let n=Math.exp(-this.w*t),s=this.x-this.m,r=(this.v+this.w*s)*t;return this.v=(this.v-this.w*r)*n,this.x=this.m+(s+r)*n,Math.abs(this.x-this.m)<1e-5&&Math.abs(this.v)<1e-4&&(this.x=this.m,this.v=0),this.x},ya(){this.x=this.m,this.v=0}});function ld(i,e={}){let t=e.chico,n=new Ko({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.toneMapping=Lr,n.toneMappingExposure=1.12,n.shadowMap.enabled=!0,n.shadowMap.type=ss,n.setClearColor(0,0),Qu(Math.min(8,n.capabilities.getMaxAnisotropy()));let s=new Ki,r=new dn(17,1,1,500),a=td();s.environment=ed(n);let o=new is("#fff6ec",2.1);o.position.set(-7,13,13),o.castShadow=!0;let l=o.shadow;l.mapSize.setScalar(t?1024:2048),l.camera.left=l.camera.bottom=-15,l.camera.right=l.camera.top=15,l.camera.near=1,l.camera.far=50,l.bias=-5e-4,l.normalBias=.03,l.radius=t?3:5,s.add(o,o.target);let c=new is("#dfe9ff",1.5);c.position.set(9,6,-9);let d=new is("#ffd9c0",1);d.position.set(-9,3,-7),s.add(c,d);let g=new Rt,p=new Rt,_=new Rt,v=new Rt;s.add(g),g.add(p),p.add(_),_.add(v);let x=id(e.esc||1.25),f={vibra:0,suena:0,aprieta:0,hora:10},u=nd(a,x,{solo:e.solo,fino:!t,vibra:()=>f.vibra,suena:()=>f.suena,aprieta:()=>f.aprieta,hora:()=>f.hora});for(let J in u){v.add(u[J]);let E=u[J].userData;E.e=En(0,6),E.f=En(0,5.2),E.fuera=En(0,5),E.q0=u[J].quaternion.clone()}let w=new Rt;p.add(w);let T=(J,E,b,V,se)=>{let ee=new zt(new Ln(J,E),b);return ee.rotation.x=-Xe/2,ee.position.y=V,ee.renderOrder=se,w.add(ee),ee},m=Lt(512,512,(J,E)=>{let b=J.createRadialGradient(E/2,E/2,0,E/2,E/2,E/2);[[0,.95],[.18,.72],[.38,.36],[.6,.12],[.8,.03],[1,0]].forEach(([V,se])=>b.addColorStop(V,"rgba(255,255,255,"+se+")")),J.fillStyle=b,J.fillRect(0,0,E,E)}),y=T(46,46,new sn({map:m,transparent:!0,opacity:.17,depthWrite:!1,blending:Dn,color:"#e8edf6"}),-.02,-5),S=Lt(1536,1536,(J,E)=>{let b=E/2,V=J.createRadialGradient(b,b,0,b,b,b*.97);V.addColorStop(0,"rgba(62,64,69,.92)"),V.addColorStop(.55,"rgba(40,42,46,.92)"),V.addColorStop(1,"rgba(22,23,26,.95)"),J.fillStyle=V,J.beginPath(),J.arc(b,b,b*.965,0,7),J.fill(),J.strokeStyle="rgba(255,255,255,.26)",J.lineWidth=2.5,J.beginPath(),J.arc(b,b,b*.962,0,7),J.stroke();for(let se=0;se<180;se++){let ee=se/180*Xe*2,F=se%15?b*.012:b*.03;J.strokeStyle="rgba(255,255,255,"+(se%15?.2:.5)+")",J.lineWidth=se%15?2:3.4,J.beginPath(),J.moveTo(b+Math.cos(ee)*b*.945,b+Math.sin(ee)*b*.945),J.lineTo(b+Math.cos(ee)*(b*.945-F),b+Math.sin(ee)*(b*.945-F)),J.stroke()}}),h=T(20,20,new kt({map:S,transparent:!0,roughness:.62,metalness:.15,opacity:0,depthWrite:!1}),-.01,-3);h.receiveShadow=!0;let M=Lt(256,256,(J,E)=>{J.filter="blur(20px)",J.fillStyle="rgba(0,0,0,1)",C(J,58,94,E-116,E-188,26),J.fill()});function C(J,E,b,V,se,ee){J.beginPath(),J.roundRect(E,b,V,se,ee)}let R=T(17,11,new sn({map:M,transparent:!0,opacity:.85,depthWrite:!1}),0,-1),L=new Rt,U=new Rt,N=new Rt;L.scale.y=-1,p.add(L),L.add(U),U.add(N);let P={};for(let J of["equipo","chat","boton"]){let E=u[J].clone(!0);E.traverse(b=>{b.castShadow=b.receiveShadow=!1,b.renderOrder=-10}),P[J]=E,N.add(E)}let D=Lt(64,256,(J,E,b)=>{let V=J.createLinearGradient(0,0,0,b);V.addColorStop(0,"rgba(0,0,0,.6)"),V.addColorStop(.42,"rgba(0,0,0,.6)"),V.addColorStop(.62,"rgba(0,0,0,.93)"),V.addColorStop(.8,"rgba(0,0,0,1)"),V.addColorStop(1,"rgba(0,0,0,1)"),J.fillStyle=V,J.fillRect(0,0,E,b)});D.repeat.set(1,3),D.offset.set(0,-2);let Z=T(100,90,new sn({map:D,transparent:!0,depthWrite:!1}),-.03,-8);Z.position.z=30;let O=new Rt;p.add(O);let Y={k:"",m:null,s:En(0,7),y:En(0,9),cola:null,hechas:{}},q=J=>{if(Y.hechas[J])return Y.hechas[J];let[E,b]=sd[J],V=b.map(I=>{let $=[];for(let le=0;le<I.length;le+=2)$.push(new be(I[le]/1e3,I[le+1]/1e3));return $}),se=I=>Math.abs(xi.area(I)),ee=(I,$)=>{let le=0;for(let ie=0,he=$.length-1;ie<$.length;he=ie++)$[ie].y>I.y!=$[he].y>I.y&&I.x<($[he].x-$[ie].x)*(I.y-$[ie].y)/($[he].y-$[ie].y)+$[ie].x&&(le=!le);return le},F=V.map((I,$)=>V.filter((le,ie)=>ie!==$&&se(le)>se(I)&&ee(I[0],le)).length),z=[];V.forEach((I,$)=>{if(F[$]%2)return;let le=new ri(I);V.forEach((ie,he)=>{F[he]===F[$]+1&&ee(ie[0],I)&&le.holes.push(new Pn(ie))}),z.push(le)});let W=new es(z,{depth:.06,bevelEnabled:!0,bevelThickness:.1,bevelSize:ad[J],bevelOffset:-ad[J]*.86,bevelSegments:12,curveSegments:8});W=rd(W,.72),W.center(),W.computeBoundingBox();let X=1/(W.boundingBox.max.y-W.boundingBox.min.y);W.scale(X,X,X);let re=new zt(W,new qn({color:E,roughness:.26,metalness:.08,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.15}));re.castShadow=!0;let me=new Rt;return me.add(re),me.userData.w=W.boundingBox.max.x-W.boundingBox.min.x,Y.hechas[J]=me},ae=T(1,1,new sn({map:M,transparent:!0,opacity:.8,depthWrite:!1}),.004,-1),Q={abre:0,sel:null,mal:!1,raton:[0,0],t:0,marco:{x:0,y:0,w:innerWidth,h:innerHeight},hero:1,ver:1,ligero:0},ue=En(0,5.2),Ce=En(0,3.6),k=En(0,6),ce=En(0,6),xe=En(0,5),Ee=En(0,4),ge=En(0,4),Se=En(e.entra?1:0,e.solo?2.3:1.55);Se.m=0;let ke=0,ye=0,Ve=1,Ne=!1,oe=null,pe=()=>{let J=i.clientWidth||innerWidth,E=i.clientHeight||innerHeight,b=J+"x"+E+"@"+Ve;b!==pe.k&&(pe.k=b,ke=J,ye=E,n.setPixelRatio(Ve),n.setSize(ke,ye,!1),r.aspect=ke/ye)},ve={ancho:{hero:[5,-21,0,8.3],abre:[13,48,0,8.1],foco:[6,-17,0,8.1]},alto:{hero:[4,-12,0,8.3],abre:[31,-37,1,7.2],foco:[5,-13,0,8.1]}},Re={ancho:{hero:J=>[Math.min(J.w/11,J.h/17),-.7,-.25],abre:J=>[Math.min(J.w/25.5,J.h/18.8),2.5,-.55],foco:J=>[Math.min(J.w/18.4,J.h/16.8),-3.5,-.2],roto:J=>[Math.min(J.w/11,J.h/16.6),-.4,-.2]},alto:{hero:J=>{let E=Math.min(J.w/8.5,J.h/6.2);return[E,.05,7.35+.42-J.h/E/2]},abre:J=>[Math.min(J.w/14.6,J.h/19.6),-.1,-.55],foco:J=>{let E=Math.min(J.w/11.7,J.h/9);return[E,-2.2,7.55+.5-J.h/E/2]},roto:J=>{let E=Math.min(J.w/9.4,J.h/7.6);return[E,0,7.55+.5-J.h/E/2]}}},Te={diana:[3.5,-.32,.5],precios:[3.4,-.18,.42],agenda:[4,-.3,.42],aviso:[2,-.4,.4],recordatorio:[2.3,-.3,.42],bateria:[1.18,-.22,.42],numero:[3.1,-.3,.42],boton:[3.3,.1,-.9],reporte:[2.05,.16,Xe-.5],equipo:[.62,-.12,.55],clientes:[.62,.08,Xe-.5],chat:[.62,-.1,.45]},Fe=new H,ze=new H,et=new Jt,Ke=new Jt,lt=new Jt,B=new Mn,bt=new ct,Qe=new Jt,mt=new H(1,1,1),de={E:Q,q:u,fx:f,pantalla:x,r:n,cam:r,esc:s,M:a,foco:ue,entra:Se};de.tam=pe,de.dpr=J=>{Ve=J,pe()},de.alTexto=J=>{let E=u.chat;Fe.set(0,7.37,0),E.localToWorld(Fe),Fe.project(r);let b=(1-Fe.y)/2*ye;Fe.set(0,-7.37,0),E.localToWorld(Fe),Fe.project(r);let V=(1-Fe.y)/2*ye;return(J-b)/(V-b)*1552},de.negocio=J=>{Y.k!==J&&(Y.cola=J)},de.pieza=(J,E=!1)=>{J!==Q.sel&&(Q.sel&&(u[Q.sel].userData.fuera.m=0),Q.sel=J,xe.x=1,xe.m=0,xe.v=0),Q.mal=E,J&&(u[J].userData.fuera.m=E?1:0)},de.arrastra=(J,E)=>{k.m=k.x=k.x+J,ce.m=ce.x=Ft(ce.x+E,-.7,.7),k.v=ce.v=0,oe=performance.now()},de.suelta=()=>{oe=null,setTimeout(()=>{oe||(k.m=Math.round(k.x/(Xe*2))*Xe*2,ce.m=0)},1500)},de.ya=()=>{[ue,Ce,k,ce,xe,Ee,ge,Se,Y.s,Y.y].forEach(J=>J.ya());for(let J in u){let E=u[J].userData;E.e.ya(),E.f.ya(),E.fuera.ya()}},de.donde=J=>{let E=u[J];return Fe.set(...od[!Ne&&od[J+"2"]?J+"2":J]||[0,0,.2]),E.localToWorld(Fe),Fe.project(r),[(Fe.x+1)/2*ke,(1-Fe.y)/2*ye]};let xt=new Pr,He=new be;return de.toca=(J,E)=>{He.set(J/ke*2-1,1-E/ye*2),xt.setFromCamera(He,r);let b=xt.intersectObjects([v,O],!0);for(let V of b){let se=V.object;if(se.isInstancedMesh||se.material.blending===Dn&&se.name!=="vidrio")continue;let ee=V.uv,F=se.name==="vidrio";for(;se&&!(se.userData&&se.userData.id)&&se!==O;)se=se.parent;if(se===O)return{id:"ficha"};if(se&&se.visible)return{id:se.userData.id==="placa"?"numero":se.userData.id,uv:ee,vidrio:F}}return null},de.paso=(J,E)=>{Q.t+=J;let b=Q.t,V=Ft(Q.abre,0,1),se=ve[Ne?"alto":"ancho"],ee=Re[Ne?"alto":"ancho"];ue.m=Q.sel?1:0,Ce.m=Q.sel&&Q.mal?1:0;let F=wi(ue.paso(J)),z=Se.paso(J);xe.paso(J),k.paso(J),ce.paso(J),Ee.m=Q.raton[0],ge.m=Q.raton[1],Ee.paso(J),ge.paso(J);let W=wi(V),X=ut=>Mt(Mt(se.hero[ut],se.abre[ut],W),se.foco[ut],F),re=Q.marco,me=ee.hero(re),I=ee.abre(re),$=ee.foco(re),le=ee.roto(re),ie=wi(Ce.paso(J)),he=ut=>Mt(Mt(me[ut],I[ut],W),Mt($[ut],le[ut],ie),F),Me=X(0)+z*9,De=X(1)+z*66,te=X(2),Ue=X(3),_e=E?0:Math.sin(b*.42)*2.6*(1-F*.4);g.rotation.x=Me*Bc+ce.x-ge.x*.05,p.position.y=-Ue,_.rotation.y=(De+_e)*Bc+k.x+Ee.x*.12,v.rotation.x=-Xe/2*te,v.position.y=Mt(8.1,6.4,te)+(E?0:Math.sin(b*.8)*.07*(1-te)),s.environmentIntensity=Mt(1.05,2.1,Math.max(W*(1-F),F*.75)),o.intensity=Mt(2.1,3.4,Math.max(W,F)),n.toneMappingExposure=Mt(1.12,1.22,W),g.updateMatrixWorld(!0);let fe=[he(1),he(2)],We=he(0)*Mt(1,.86,z),tt=ye/(2*Math.tan(r.fov*Bc/2)*We);r.position.set(fe[0]+z*(Ne?3.4:2.4),fe[1]+z*(Ne?1.2:0),tt),r.near=Math.max(1,tt-45),r.far=tt+60,r.setViewOffset(ke,ye,ke/2-(re.x+re.w/2),ye/2-(re.y+re.h/2),ke,ye);let Tt=Math.max(V*(1-F),xe.x*.34*F,e.solo?0:z*1.02);for(let ut in u){let jt=u[ut],Ct=jt.userData,Ai=(Ne?b_:T_)[ut];Ct.e.m=wi((Tt*(1+.62)-Ai[3])/.62*1),z>.002?Ct.e.x=Ct.e.m:Q.scrub?Ct.e.x=Mt(Ct.e.x,Ct.e.m,1-Math.exp(-14*J)):Ct.e.paso(J),Ct.f.m=ut===Q.sel?1:0;let hn=wi(Ct.f.paso(J)),Bn=Ct.fuera.paso(J),zn=Ct.e.x;if(jt.position.set(Ct.p0.x+Ai[0]*zn,Ct.p0.y+Ai[1]*zn,Ct.p0.z+Ai[2]*zn),jt.quaternion.copy(Ct.q0),jt.scale.setScalar(1+((w_[ut]||1)-1)*zn),!E&&zn>.01&&(jt.position.z+=Math.sin(b*.9+Ai[3]*17)*.07*zn),Ct.anima&&Ct.anima(b,E?1e-4:Math.max(zn*(ut==="diana"?.42:1),hn,ut==="diana"?.2:0),Bn),Ct.tiembla&&(hn>.01||zn>.5)&&(jt.position.x+=Ct.tiembla[0]*(1+hn*2),jt.position.y+=Ct.tiembla[1]*(1+hn*2)),hn>5e-4){let di=Te[ut],Hi=Ne;Fe.set((Hi?-5.5:-9.4)-Bn*(Hi?7:9),(Hi?1.75:-.4)+Math.sin(b*1.1)*(E?0:.12)-Bn*Bn*5,(Hi?5.5:4.6)+Math.sin(hn*Xe)*3),B.set(di[1]+Bn*1.2,di[2]+(E?0:Math.sin(b*.55)*.2)+k.x*.6+Ee.x*.25,-Bn*.7),Ke.setFromEuler(B);let qr=di[0]*(Hi?.63:1.12)*(1-Bn*.35);v.updateWorldMatrix(!0,!1),bt.copy(v.matrixWorld).invert(),Fe.applyMatrix4(bt),Qe.setFromRotationMatrix(bt),Ke.premultiply(Qe),jt.position.lerp(Fe,hn),jt.quaternion.slerp(Ke,hn),jt.scale.setScalar(Mt(jt.scale.x,qr,hn))}jt.visible=Bn<.985||hn<.02}let Yt=(1-W)*(1-F),On=Math.max(W*(1-F),F);if(y.material.opacity=Mt(.17,.11,On)*Q.ver,h.material.opacity=Ft(W*1.3-.15,0,1)*(1-F)*Q.ver,h.visible=h.material.opacity>.01,h.position.y=Mt(-.01,-.6,te),R.material.opacity=.85*(1-te)*(1-V*.8),R.rotation.z=_.rotation.y,Z.material.opacity=1,L.visible=(Yt>.02||F>.5&&!Ne)&&z<.35,Z.visible=L.visible,Z.material.color.setScalar(1),L.visible){U.rotation.y=_.rotation.y,N.position.y=v.position.y;for(let ut in P)P[ut].position.copy(u[ut].position),P[ut].quaternion.copy(u[ut].quaternion),P[ut].visible=u[ut].userData.f.x<.02&&Math.abs(u[ut].userData.e.x)<.3}(Y.cola&&Y.s.x<.03||Y.cola&&!Y.m)&&(Y.m&&O.remove(Y.m),Y.k=Y.cola,Y.cola=null,Y.m=q(Y.k),O.add(Y.m),Y.y.x=2.6,Y.y.v=0,Y.y.m=0),Y.s.m=Y.cola?0:Yt>.35&&z<.12?1:0,Y.s.paso(J),Y.y.paso(J);let Kn=(Ne?3.1:3.9)*Y.s.x,$s=Ne?3.5:-5.5,Ks=Ne?4.4:3.6;if(O.visible=Kn>.02&&Q.ficha!==0,ae.visible=O.visible&&!Ne,Y.m){let ut=Ne?6.35:Kn*.5+.32;O.position.set($s,ut+Y.y.x+(E?0:Math.sin(b*1.25)*.09),Ks),O.scale.setScalar(Math.max(Kn,.001)),O.rotation.set(0,(Ne?-.3:.42)+(E?0:Math.sin(b*.7)*.22)+Ee.x*.2+(1-Y.s.x)*2.6,0),ae.position.set($s,.004,Ks),ae.scale.set(Kn*1.5,Kn*.62,1)}return Math.abs(ue.v)+Math.abs(Se.v)+Math.abs(xe.v)},de.ppu=()=>Re[Ne?"alto":"ancho"].abre(Q.marco)[0],de.dibuja=()=>n.render(s,r),de.alto=J=>{Ne=J},de.tira=()=>{n.dispose(),n.forceContextLoss},pe(),de}var cn=null,Js=null,Wr=()=>cn.currentTime,cd=()=>{try{cn=cn||new(window.AudioContext||window.webkitAudioContext),cn.state==="suspended"&&cn.resume(),Js||(Js=cn.createGain(),Js.gain.value=.5,Js.connect(cn.destination))}catch{cn=null}},hd=(i,e,t,n,s)=>{let r=cn.createGain();return r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(s,e+t),r.gain.exponentialRampToValueAtTime(4e-4,e+t+n),i.connect(r),r.connect(Js),r},cs=(i,e,t,n,s,r="sine",a)=>{let o=cn.createOscillator();o.type=r,o.frequency.setValueAtTime(i,e),a&&o.frequency.exponentialRampToValueAtTime(a,e+t+n),hd(o,e,t,n,s),o.start(e),o.stop(e+t+n+.05)},tl=null,zc=(i,e,t,n,s,r,a=1.1)=>{if(!tl){tl=cn.createBuffer(1,cn.sampleRate,cn.sampleRate);let c=tl.getChannelData(0);for(let d=0;d<c.length;d++)c[d]=Math.random()*2-1}let o=cn.createBufferSource();o.buffer=tl;let l=cn.createBiquadFilter();l.type="bandpass",l.Q.value=a,l.frequency.setValueAtTime(i,t),l.frequency.exponentialRampToValueAtTime(e,t+n+s),o.connect(l),hd(l,t,n,s,r),o.start(t,Math.random()*.4),o.stop(t+n+s+.05)},A_={sale(){let i=Wr();cs(2100,i,.002,.035,.16,"square",900),zc(500,2600,i+.02,.12,.3,.2)},entra(){let i=Wr();zc(2200,480,i,.08,.2,.16),cs(1500,i+.24,.002,.04,.2,"square",620),cs(190,i+.24,.003,.09,.34,"sine",90)},cae(){let i=Wr();zc(1500,260,i,.05,.34,.2),cs(150,i+.3,.004,.24,.5,"sine",46),cs(620,i+.3,.002,.05,.1,"square",200)},vibra(){let i=Wr();for(let e of[0,.26])for(let t=0;t<9;t++)cs(158,i+e+t*.018,.004,.02,.3,"triangle")},campana(){let i=Wr();[[1318,.2],[1975,.12],[2637,.07]].forEach(([e,t],n)=>cs(e,i+n*.012,.004,.9-n*.2,t))}},Xr=i=>{if(cn&&Js)try{A_[i]()}catch{}};var $n=document,_t=i=>$n.getElementById(i),E_="#ff6b2c",R_=(i,e,t,n)=>{let s=i.E[i.k()],r=i.texto,a=i.mio.n||s.n,o={nom:a,sig:i.siglas(),lin:"en l\xEDnea",reloj:"11:48"},l=s.a,c=T=>n+T,d=i.k()==="restaurante",g=(T,m={})=>({...o,v:"chat",ms:T,...m}),p=(T,m,y,S)=>({yo:1,t:T,h:m,nace:c(y),...S}),_=(T,m,y,S)=>({t:T,h:m,nace:c(y),...S}),v=(T,m,y)=>({nota:1,t:T,nace:c(m),mal:y}),x=l[1].replace(", "," a las "),f=s.m.map(T=>[...T]),u=(T,m)=>{let[y,S]=T.split(":").map(Number);return(y%12+(m[0]==="p"?12:0))*60+S},w=T=>[((T/60|0)+11)%12+1+":"+String(T%60).padStart(2,"0"),T<720?"a.m.":"p.m."];switch(e){case"diana":return t?g([p(r(s.c[0]),"11:47 p.m.",.1),p("\xBFHola?","11:58 p.m.",.9),p("Gracias, ya encontr\xE9 otro lugar.","12:20 a.m.",1.8),v("Nadie contest\xF3",2.5,1)],{reloj:"12:21",lin:"\xFAltima vez hoy, 6:10 p.m."}):g([p(r(s.c[0]),"11:47 p.m.",.1),_(r(s.c[1]),"11:47 p.m.",1.3)],{reloj:"11:47",teclea:[.45,1.25]});case"precios":{let T=s.s.map((m,y)=>[y?m[0]:s.p[0],y===0&&i.mio.p?i.pes(i.mio.p):typeof m[1]=="number"?i.pes(m[1]):m[1]]);return t?g([p(r(s.c[0]),"11:47 p.m.",.1),_("D\xE9jame preguntar y te aviso.","11:47 p.m.",1.1),p("\xBFY entonces?","12:05 a.m.",2),v("No supo el precio",2.7,1)],{reloj:"12:06"}):{...o,v:"precios",lista:T,sel:0,duda:[s.d[0],s.d[2],i.ahora>c(2.2)?1:0],cambia:c(2.2)}}case"agenda":{let T=Math.max(0,f.findIndex(y=>y[2].split(" ")[0]===l[0].split(" ")[0]));if(t)return{...o,v:"agenda",dia:"Ma\xF1ana",sub:"Dos a la misma hora",citas:[{h:f[T][0],ap:f[T][1],n:f[T][2],s:f[T][3],mal:1,nace:c(.1)},{h:f[T][0],ap:f[T][1],n:f[(T+1)%3][2],s:f[(T+1)%3][3],mal:1,nace:c(.9)}]};let m=[];return f.forEach((y,S)=>{m.push({h:y[0],ap:y[1],n:y[2],s:y[3],nueva:S===T,nace:S===T?c(1):0});let h=f[S+1];if(h){let M=u(y[0],y[1])+60;M<u(h[0],h[1])&&m.push({libre:1,h:w(M)[0]})}}),{...o,v:"agenda",dia:"Ma\xF1ana",sub:a,citas:m,aviso:i.ahora>c(1.6)?[d?"Mesa apartada":"Cita apartada",l[0]+" \xB7 "+l[1],l[2]]:null,cambia:c(1.6)}}case"aviso":return t?{...o,v:"bloqueo",fecha:"",reloj:l[1].replace(/^\D*(\d+:\d+).*/,"$1").replace(/:(\d\d)/,(T,m)=>":"+String(Math.min(59,+m+4)).padStart(2,"0")),avs:[{t:[l[0].split(" ")[0]+" ya lleg\xF3","Nadie te avis\xF3 de su "+(d?"mesa":"cita"),""],mal:1,nace:c(.8)}],mal:1}:{...o,v:"bloqueo",reloj:"11:48",avs:[{t:[d?"Mesa apartada":"Cita apartada",l[0]+" \xB7 "+l[1],l[2]],nace:c(.7)}],late:1};case"recordatorio":return t?g([_(r(s.c[5]),"ayer",0),p("Ay, se me olvid\xF3. Perd\xF3n.","hoy",1.2),v("No lleg\xF3",2,1)],{reloj:"2:15"}):g([_("Hola, "+l[0].split(" ")[0]+". Te recuerdo tu "+(d?"mesa":"cita")+" de "+x.replace(/\.$/,"")+". \xBFNos vemos?","9:00 a.m.",.3),p("S\xED, ah\xED estar\xE9.","9:02 a.m.",1.7)],{reloj:"9:02",suena:1});case"bateria":return t?g([p(r(s.c[0]),"3:07 a.m.",.1),v("Nadie contesta hasta que abras",1.2,1)],{reloj:"3:09",pila:.05,lin:"\xFAltima vez hoy, 8:02 p.m.",apaga:.3}):g([p(r(s.c[0]),"3:07 a.m.",.1),_(r(s.c[1]).replace("\xA1Buenas noches!","\xA1Hola!"),"3:07 a.m.",1.3)],{reloj:"3:07",pila:1,teclea:[.45,1.25]});case"numero":return{...o,v:"numero",mal:t,chats:[[l[0],"Listo, nos vemos","11:48","#2b6cb0"],["Karla Soto","\xBFMe pueden llamar?","11:20","#8a4fbf"],["Hugo Ramos","Gracias","10:02","#2f855a"]]};case"boton":return t?g([p("\xBFMe hacen un descuento?","4:10 p.m.",.1),v("Quieres contestar t\xFA, y no puedes",1.2,1)],{reloj:"4:12"}):g([p("\xBFMe hacen un descuento?","4:10 p.m.",.1),v("Apagaste a Diana en este chat",1),_("Hola, soy el due\xF1o. Con gusto te ayudo.","4:11 p.m.",1.9)],{reloj:"4:11",aprieta:.9});case"reporte":return{...o,v:"reporte",mal:t,nums:[[148,"te escribieron"],[62,"citas"],[51,"s\xED vinieron"]],dias:[.42,.55,.5,.7,.62,1,.36],sube:c(.3)};case"equipo":return{...o,v:"equipo",mal:t,gente:[["T\xFA",t?"El mismo cliente":"Ves todos los chats","T\xDA",E_],["Laura",t?"El mismo cliente":"12 clientes","L","#2b6cb0"],["Marco",t?"El mismo cliente":"9 clientes","M","#2f855a"],["Sof\xEDa",t?"El mismo cliente":"11 clientes","S","#8a4fbf"]]};case"clientes":return{...o,v:"clientes",mal:t,gente:[...f.map(T=>[T[2],T[3],"Con cita","#2fd08a"]),[s.l[0],s.l[1],"Llamarle","#ff9a5c"],["Hugo Ramos","Pregunt\xF3 el precio","Nuevo","#8fb4ff"],["Elisa Cano",f[0][3],"Ya vino","#c9ccd6"],["Raquel Mora",f[1][3],"Ya vino","#c9ccd6"]]};default:return t?{...o,v:"chat",ms:[],apaga:1,pie:0}:g(s.c.slice(0,6).map((T,m)=>({yo:!(m%2),t:r(T),h:"11:4"+(7+(m/3|0))+" p.m.",nace:c(.1+m*.35)})))}};function c1(i){let e=_t("c3"),t=$n.documentElement,n=matchMedia("(min-width:900px)"),s=matchMedia("(prefers-reduced-motion:reduce)").matches,r=_t("h1"),a=_t("h2"),o=_t("h3"),l=_t("dentro"),c=_t("pin"),d=_t("qs"),g=_t("ms");if(!e||!r)return;let p=ld(e,{solo:!l,chico:!n.matches,entra:t.classList.contains("ent")&&scrollY<40,esc:Math.min(2.2,Math.max(1.25,(devicePixelRatio||1)*.85))}),_=p.E;_.scrub=!0,_.ficha=n.matches?1:0;let v=Math.max(n.matches?1.5:1,Math.min(devicePixelRatio||1,3)),x=1,f=0,u=null,w=!1,T=0,m=null,y=0,S=0,h=0,M=0,C=[],R=0,L={},U=new WeakMap;i.ahora=0;let N=()=>{p.alto(!n.matches),_.ficha=n.matches?1:0,p.dpr(v),x=1,P()},P=()=>{M=performance.now()},D=[],Z=0,O=null,Y=()=>{let F=[];if(Z=0,n.matches)O=null;else if(g.classList.contains("ed")){let z=[...g.children].filter(W=>W.querySelector(".tu"));O=z[z.length-1]||null}else O&&(!O.isConnected||[...g.children].some(z=>z.id==="w"||z!==O&&O.compareDocumentPosition(z)&4&&!U.has(z)))&&(O=null);for(let z of g.children){if(z.id==="w"){Z=1;continue}U.has(z)||U.set(z,z.classList.contains("nu")?i.ahora:0);let W={nace:U.get(z)};if(z.classList.contains("nt"))W.nota=1,W.t=(z.firstChild&&z.firstChild.nodeType===3?z.firstChild.nodeValue:z.textContent).trim();else{let X=z.querySelector("small"),re=z.querySelector("img");if(W.yo=z.classList.contains("yo"),W.h=X?X.textContent.trim():"",re){let me=new URL(re.src,location.href);W.f=me.origin===location.origin?me.href:re.src}else{let me=z.firstElementChild&&z.firstElementChild.tagName!=="SMALL"?z.firstElementChild:null;W.t=(me||{textContent:[...z.childNodes].filter($=>$!==X).map($=>$.textContent).join("")}).textContent.trim();let I=g.classList.contains("ed")&&z.querySelector(".tu");I&&I.textContent&&(W.marca=[...z.querySelectorAll(".tu")].map($=>$.textContent).pop())}}if(F.push(W),z===O)break}D=F,O&&(Z=0)};new MutationObserver(()=>{x=1,P()}).observe(g,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["class"]});let q=()=>{if(n.matches)return 1382;let F=d.getBoundingClientRect();return Ft(p.alTexto(F.top+22)-14,430,1382)},ae="#ff6b2c",Q=()=>new Date().toLocaleTimeString("es-MX",{hour:"numeric",minute:"2-digit"}).replace(/\s?[ap]\.?\s?m\.?/i,"").trim(),ue=()=>{let F=i.ahora,z;if(u){z=m=R_(i,u,w,T);let X=F-T;z.teclea&&(z.escribe=X>z.teclea[0]&&X<z.teclea[1]),z.sube&&(z.k=1-(1-Ft((F-z.sube)/1.1,0,1))**3),z.v==="chat"&&!n.matches&&(z.letra=39,z.ancho=600),z.arriba=1}else if(i.conf&&!i.conf()){let X=i.E[i.k()],re=$n.activeElement;z={v:"tuyo",gi:i.giro(),nom:i.mio.n,ph:_t("hn")?_t("hn").textContent:"Tu "+X.h,sig:i.mio.n?i.siglas():"",serv:i.que(),pre:i.mio.p?i.pes(i.mio.p):"",col:ae,foco:re===_t("mn")?1:re===_t("mp")?2:0,reloj:Q()}}else Y(),z={v:"chat",nom:_t("nom").textContent,sig:_t("ini").textContent,lin:_t("lin").textContent,reloj:Q(),ms:D,escribe:Z,y1:y,hint:"Escr\xEDbele como tu cliente",letra:n.matches?35:37,ancho:n.matches?560:590};let W=l?p.entra.x:0;W>.1?z.apaga=1:W>.02&&p.entra.v<0&&(z.apaga=Ft((W-.03)/.07,0,1),x=1),p.pantalla.pinta(z,F),z.apaga||(x=0),f=z.escribe||z.foco||(z.ms||z.avs||z.citas||[]).some(X=>X.nace&&F-X.nace<.6&&F-X.nace>-6)||z.sube&&F-z.sube<1.3||z.cambia&&F<z.cambia+.1||z.teclea&&F-T<z.teclea[1]+.1?1:0},Ce=()=>{let F=i.E[i.k()];ae=getComputedStyle(t).getPropertyValue("--ac").trim()||"#ff6b2c",p.q.precios&&p.q.precios.userData.pinta(F.s.map((z,W)=>[W?z[0]:F.p[0],W===0&&i.mio.p?i.pes(i.mio.p):typeof z[1]=="number"?i.pes(z[1]):z[1]])),p.negocio(i.k())},k=0,ce=0;i.oye.push((F,z)=>{F==="negocio"&&(Ce(),x=1),F==="conf"&&(x=1),F==="plat"&&(R=z,z||(x=1,P(),V())),P()}),["mn","mp"].forEach(F=>{let z=_t(F);z&&["focus","blur"].forEach(W=>z.addEventListener(W,()=>{x=1,P()})),z&&z.addEventListener("input",()=>{clearTimeout(ce),ce=setTimeout(Ce,60),x=1,P()})}),Ce();let xe=F=>_t("pz").querySelector('[data-p="'+F+'"]'),Ee=_t("seg"),ge=_t("quita"),Se=(F,z=!1,W)=>{if(!l)return;let X=F!==u;F?Xr(z?"cae":X?"sale":"entra"):u&&Xr("entra"),u=F,w=!!F&&z,T=i.ahora,p.pieza(F,w),c.classList.toggle("sel",!!F),c.classList.toggle("mal",w),[..._t("pz").children].forEach(me=>me.classList.toggle("on",me.dataset.p===F));let re=Fn.indexOf(F);if([...Ee.children].forEach((me,I)=>{me.classList.toggle("h",!!F&&I<=re),X&&(me.querySelector("u").style.cssText="")}),ge.setAttribute("aria-pressed",w),ge.textContent=w?"Ponerla":F==="boton"||F==="chip"?"Quitarlo":"Quitarla",x=1,P(),F&&!W){Re();let me=l.offsetTop+(l.offsetHeight-innerHeight)*.72;(Math.abs(scrollY-me)>l.offsetHeight*.3||scrollY<l.offsetTop-4)&&(k=performance.now()+1600,scrollTo({top:me,behavior:s?"auto":"smooth"}))}},ke=F=>{let z=u?Fn.indexOf(u):F>0?-1:Fn.length;Se(Fn[(z+F+Fn.length)%Fn.length])},ye=_t("oye"),Ve=["M6 3.5v17L20.5 12z","M6.5 4h4v16h-4zM13.5 4h4v16h-4z"],Ne=null,oe=0,pe=0,ve=F=>{ye.querySelector("path").setAttribute("d",Ve[F?1:0]),ye.querySelector("span").textContent=F?"Pausa":"Escuchar"},Re=()=>{oe&&(oe=0,pe++,Ne&&Ne.pause(),ve(0))},Te=(F,z)=>new Promise(W=>{let X=Ne||(Ne=new Audio),re=0,me=()=>{re||(re=1,X.onended=X.onerror=X.ontimeupdate=null,W())};X.onended=me,X.onerror=()=>setTimeout(me,3200),X.ontimeupdate=()=>{let $=F===u&&Ee.children[Fn.indexOf(F)];$&&X.duration&&($.querySelector("u").style.transform="scaleX("+Ft(X.currentTime/X.duration,0,1)+")")},X.src="/voz/"+F+".mp3?v=1";let I=X.play();I&&I.catch(()=>{z===pe&&setTimeout(me,3200)})}),Fe=async()=>{if(cd(),oe){Re();return}oe=1;let F=++pe;ve(1);let z=u?Fn.indexOf(u):0;u||await Te("hola",F);for(let W=z;W<Fn.length&&F===pe;W++){if(Se(Fn[W],!1,1),[...Ee.children].forEach((X,re)=>X.classList.toggle("h",re<W)),await Te(Fn[W],F),F!==pe)return;Ee.children[W].classList.add("h"),await new Promise(X=>setTimeout(X,450))}F===pe&&(Se(null),await Te("fin",F),F===pe&&(oe=0,ve(0)))};l&&(ye.onclick=Fe,_t("ant").onclick=()=>ke(-1),_t("sig").onclick=()=>ke(1),ge.onclick=()=>{Re(),Se(u,!w)},_t("todas").onclick=()=>{Re(),Se(null)},Ee.onclick=F=>{let z=F.target.closest("button");z&&Se(z.dataset.p)},_t("nm").onclick=F=>{let z=F.target.closest("button");z&&Se(z.dataset.p)},addEventListener("keydown",F=>{if(F.ctrlKey||F.metaKey||F.altKey||/INPUT|TEXTAREA/.test(F.target.tagName))return;if(F.key==="Escape"&&u){Re(),Se(null);return}let z=c.getBoundingClientRect();Math.abs(z.top)>60||(F.key==="ArrowRight"?ke(1):F.key==="ArrowLeft"&&ke(-1))})),[r,a].forEach(F=>{if(!F)return;let z=null,W=0;F.addEventListener("pointerdown",re=>{if(!re.button){z=[re.clientX,re.clientY,re.clientX,re.clientY,performance.now()],W=0;try{F.setPointerCapture(re.pointerId)}catch{}P()}}),F.addEventListener("pointermove",re=>{if(!z)return;let me=re.clientX-z[0],I=re.clientY-z[1];z[0]=re.clientX,z[1]=re.clientY,W=Math.max(W,Math.hypot(re.clientX-z[2],re.clientY-z[3])),W>5&&p.arrastra(me*.0085,re.pointerType==="mouse"?I*.005:0),P()});let X=re=>{if(!z)return;let me=W<7&&performance.now()-z[4]<600;if(z=null,p.suelta(),re.type!=="pointerup"||!me)return;let I=p.toca(re.clientX,re.clientY);if(F===r)if(I&&I.id==="ficha"){let $=Object.keys(i.E);_t("ay")&&i.convierte&&i.convierte($[($.indexOf(i.k())+1)%$.length],re.clientX,re.clientY)}else I&&i.abre();else I?I.id!=="ficha"&&I.id!==u?Se(I.id):I.id===u&&Se(u,!w):u&&Se(null)};F.addEventListener("pointerup",X),F.addEventListener("pointercancel",X)}),n.matches&&!s&&addEventListener("pointermove",F=>{F.pointerType==="mouse"&&(_.raton=[F.clientX/innerWidth*2-1,F.clientY/innerHeight*2-1],P())},{passive:!0});let ze=_t("nm"),et=_t("nl"),Ke=ze?[...ze.children].map(F=>({b:F,id:F.dataset.p,w:0,l:null})):[];et&&Ke.forEach(F=>{let z=$n.createElementNS("http://www.w3.org/2000/svg","g");z.innerHTML='<path/><circle r="2.6"/>',et.appendChild(z),F.g=z});let lt={diana:[.2,-2.5],agenda:[.1,2.3],precios:[-1.7,2.6],reporte:[-.2,-2.7],boton:[-3.4,-.9],clientes:[-2.5,.7],equipo:[-3.6,-.2],bateria:[-4.2,.35],recordatorio:[-3.1,1.4],aviso:[1.3,-1.8],numero:[-.6,1.9],chat:[2.6,-1.5]},B={chat:1,boton:1,bateria:1,recordatorio:1,equipo:1,clientes:1},bt={diana:-2.7,reporte:5.2,agenda:2.1,precios:3.4,aviso:2.4,numero:.8,boton:-.7,recordatorio:1.75,bateria:2.9,equipo:1.2,clientes:1.1},Qe=.25,mt=()=>{let F=c.getBoundingClientRect(),z=n.matches,W=a.getBoundingClientRect(),X=Ke.map(ie=>{let he=p.donde(ie.id);return ie.w||(ie.w=ie.b.offsetWidth),{o:ie,x:he[0]-F.left,y:he[1]-F.top}}),re=(ie,he,Me,De,te)=>{let Ue=ie.o;Ue.b.style.transform="translate("+he.toFixed(1)+"px,"+Me.toFixed(1)+"px)",Ue.g.firstChild.setAttribute("d","M"+De.map(_e=>_e[0].toFixed(1)+" "+_e[1].toFixed(1)).join("L")+"L"+ie.x.toFixed(1)+" "+ie.y.toFixed(1)),Ue.g.lastChild.setAttribute("cx",ie.x.toFixed(1)),Ue.g.lastChild.setAttribute("cy",ie.y.toFixed(1))};if(z){let ie=p.ppu(),he=W.left-F.left+6,Me=W.top-F.top+16,De=W.bottom-F.top-10;X.forEach(te=>{let[Ue,_e]=lt[te.o.id];te.a=Ue,te.b=_e,te.cx=Ft(te.x+Ue*ie,he+te.o.w/2,F.width-te.o.w/2-14),te.cy=Ft(te.y+_e*ie,Me,De)});for(let te=0;te<8;te++)for(let Ue=0;Ue<X.length;Ue++)for(let _e=Ue+1;_e<X.length;_e++){let fe=X[Ue],We=X[_e],tt=(fe.o.w+We.o.w)/2+7-Math.abs(fe.cx-We.cx),Tt=42-Math.abs(fe.cy-We.cy);if(tt>0&&Tt>0){let Yt=fe.cy<=We.cy?-1:1;fe.cy=Ft(fe.cy+Yt*Tt/2,Me,De),We.cy=Ft(We.cy-Yt*Tt/2,Me,De)}}X.forEach(te=>{let Ue=te.o.w,_e=Math.abs(te.a)>Math.abs(te.b)*1.1,fe=_e?te.cx+(te.a<0?Ue/2+3:-Ue/2-3):te.cx,We=_e?te.cy:te.cy+(te.b<0?19:-19);re(te,te.cx-Ue/2,te.cy-18,[[fe,We]])});return}let me=p.ppu();X.forEach(ie=>ie.t=ie.y+(bt[ie.o.id]||0)*me);let I=36,$=Math.max(0,W.left-F.left)+11,le=F.width-11;for(let ie of[0,1]){let he=X.filter(_e=>(B[_e.o.id]?0:1)===ie).sort((_e,fe)=>_e.t-fe.t),Me=W.top-F.top+4,De=W.bottom-F.top-20,te=-1e9;he.forEach(_e=>{_e.ly=Math.max(_e.t,te+I,Me+18),te=_e.ly});let Ue=De;for(let _e=he.length-1;_e>=0;_e--)he[_e].ly>Ue&&(he[_e].ly=Ue),Ue=he[_e].ly-I;he.forEach(_e=>{let fe=_e.o,We=ie?le-fe.w:$;(fe.ly==null||Math.abs(fe.ly-_e.ly)>90)&&(fe.ly=_e.ly),fe.ly+=(_e.ly-fe.ly)*Qe;let tt=ie?We-3:We+fe.w+3,Tt=ie?tt-9:tt+9;re(_e,We,fe.ly-15,[[tt,fe.ly+1],[Tt,fe.ly+1]])})}},de=0,xt=0,He=0,J=-1,E=400,b=F=>{if(!de)return;let z=scrollY,W=innerHeight;z!==J&&(J=z,P());let X=l?l.offsetTop+l.offsetHeight:r.getBoundingClientRect().bottom+z,re=o&&z>X?o.getBoundingClientRect():null,me=re&&re.top<W&&re.bottom>0;if($n.hidden||R||z>X+40&&!me){de=0,e.style.visibility=R||$n.hidden?"":"hidden";return}e.style.visibility="",requestAnimationFrame(b);let I=F-M<1600||f||p.entra.x>.002||u&&F-h>14&&i.ahora-T<5;if(!I&&F-h<31)return;let $=Math.min(.12,h?(F-h)/1e3:.016);if(I&&h&&F-h<200&&(C.push(F-h),C.length>=45)){let tt=C.sort((Tt,Yt)=>Tt-Yt)[22];C=[],tt>27&&He<4&&(He++,v=Math.max(1,v*.78),p.dpr(v),He===2&&(p.r.shadowMap.autoUpdate=!1))}h=F,i.ahora+=$;let le=r.getBoundingClientRect(),ie=le,he=0,Me=0;if(me)ie=re,u&&(Re(),Se(null,!1,1)),c&&c.classList.remove("abto");else if(l){let tt=l.offsetTop,Tt=Math.max(1,l.offsetHeight-W),Yt=a.getBoundingClientRect();he=wi(Ft(z/tt,0,1)),Me=Ft((z-tt*.5)/(tt*.5+Tt*.55),0,1),ie={left:Mt(le.left,Yt.left,he),top:Mt(le.top,Yt.top,he),width:Mt(le.width,Yt.width,he),height:Mt(le.height,Yt.height,he)},u&&he<.55&&F>k&&(Re(),Se(null,!1,1));let On=Me>.93&&!u&&he>.98&&p.foco.x<.12;c.classList.toggle("abto",On),Qe=1-Math.exp(-13*$),(On||c.classList.contains("abto"))&&mt()}if(l&&!me&&!n.matches&&p.foco.x>.001){let tt=_t("fic"),Tt=tt.offsetHeight?tt.getBoundingClientRect().top:E;E=Tt;let Yt=c.getBoundingClientRect(),On=wi(p.foco.x),Kn=Yt.top+66;(tt.getBoundingClientRect().right>ie.left+60||!tt.offsetHeight&&ie.left<80)&&(ie={left:ie.left,top:Mt(ie.top,Kn,On),width:ie.width,height:Mt(ie.height,Math.max(200,Tt-Kn+26),On)})}_.marco={x:ie.left,y:ie.top,w:ie.width,h:ie.height},_.abre=Me;let De=i.ahora-T,te=p.fx,Ue=_t("av"),_e=u==="aviso"&&!w&&De>.7&&(De-.7)%2.6<.55?1:0;_e&&!te.vibra&&De<4&&Xr("vibra"),te.vibra=_e,u==="recordatorio"&&!w&&!te.suena&&De>.2&&Xr("campana"),te.suena=u==="recordatorio"&&!w?1:0,te.aprieta=u==="boton"&&!w&&De>.7&&De<1.2?1:0;let fe=new Date;te.hora=fe.getHours()+fe.getMinutes()/60,p.paso($,s);let We=he<.35?me&&!n.matches?Ft(p.alTexto(Math.min(re.bottom,W-78))-30,430,1382):q():1382;S=Math.round(We/6)*6,Math.abs(S-y)>5&&(y+=(S-y)*(xt?.28:1),Math.abs(S-y)<4&&(y=S),u||(x=1)),(x||f)&&ue(),p.dibuja(),xt||(xt=1,requestAnimationFrame(()=>{t.classList.add("v3"),t.classList.remove("ent")}))},V=()=>{!de&&!$n.hidden&&!R&&(de=1,h=0,C=[],requestAnimationFrame(b))};addEventListener("scroll",()=>{P(),V()},{passive:!0}),$n.addEventListener("visibilitychange",V);let se=0;addEventListener("resize",()=>{clearTimeout(se),se=setTimeout(()=>{Ke.forEach(F=>F.w=0),N(),V()},80)}),n.addEventListener("change",()=>{N(),V()}),e.addEventListener("webglcontextlost",F=>{F.preventDefault(),t.classList.remove("v3","p3"),de=0}),N();let ee=()=>{Ke.forEach(F=>F.w=0),N(),V()};return $n.fonts&&$n.fonts.ready?$n.fonts.ready.then(ee):ee(),window.BA3={V:p,escoge:Se,paso:ke,get sel(){return u},anda:V},p}export{c1 as monta};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
