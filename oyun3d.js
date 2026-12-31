var Oyun3D=(()=>{var fl=Object.defineProperty;var Td=Object.getOwnPropertyDescriptor;var Ad=Object.getOwnPropertyNames;var Ed=Object.prototype.hasOwnProperty;var Cd=(n,t)=>{for(var e in t)fl(n,e,{get:t[e],enumerable:!0})},Rd=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ad(t))!Ed.call(n,s)&&s!==e&&fl(n,s,{get:()=>t[s],enumerable:!(i=Td(t,s))||i.enumerable});return n};var Id=n=>Rd(fl({},"__esModule",{value:!0}),n);var Xx={};Cd(Xx,{Ses:()=>Tn});var Ru=0,ql=1,Iu=2;var qs=1,Pu=2,Pr=3,ws=0,Yn=1,en=2,Ys=0,Ts=1,xa=2,Yl=3,Kl=4,As=5;var ri=100,Lu=101,Du=102,Uu=103,Nu=104,Es=200,zi=201,ku=202,Fu=203,Zl=204,va=205,Ou=206,Bu=207,zu=208,Gu=209,Vu=210,Hu=211,Wu=212,Xu=213,qu=214,To=0,Ao=1,Eo=2,Mr=3,Co=4,Ro=5,Io=6,Po=7,tc=0,Yu=1,Ku=2,Gi=0,jl=1,Jl=2,$l=3,Ql=4,th=5,eh=6,_a=7;var nh=300,is=301,Cs=302,ya=303,Ma=304,Ni=1e3,Di=1001,Lo=1002,ln=1003,ec=1004;var ih=1005;var pn=1006,Zu=1007;var Ln=1008;var $n=1009,sh=1010,rh=1011,Lr=1012,nc=1013,Ei=1014,ai=1015,oi=1016,ic=1017,sc=1018,Ks=1020,ah=35902,oh=35899,ch=1021,lh=1022,Dn=1023,ki=1026,Vi=1027,rc=1028,ac=1029,Rs=1030,oc=1031;var cc=1033,ba=33776,Sa=33777,wa=33778,Ta=33779,lc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37488,xc=37489,Aa=37490,vc=37491,_c=37808,yc=37809,Mc=37810,bc=37811,Sc=37812,wc=37813,Tc=37814,Ac=37815,Ec=37816,Cc=37817,Rc=37818,Ic=37819,Pc=37820,Lc=37821,Dc=36492,Uc=36494,Nc=36495,kc=36283,Fc=36284,Ea=36285,Oc=36286;var ta=2300,Do=2301,So=2302,Fl=2303,Ol=2400,Bl=2401,zl=2402;var ju=3200,Ca=3201;var Bc=0,Ju=1,Qn="",Rn="srgb",ea="srgb-linear",na="linear",Ke="srgb";var wo=7680;var $u=519,Qu=512,tf=513,ef=514,hh=515,nf=516,sf=517,uh=518,fh=519,rf=35044,Ra=35048;var dh="300 es",di=2e3,br=2001;function Pd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ld={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ld.Float16Array=Float16Array);function Dd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function af(){let n=ia("canvas");return n.style.display="block",n}var Qh={},Sr=null;function ph(...n){let t="THREE."+n.shift();Sr?Sr("log",t,...n):console.log(t,...n)}function of(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function be(...n){n=of(n);let t="THREE."+n.shift();if(Sr)Sr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ye(...n){n=of(n);let t="THREE."+n.shift();if(Sr)Sr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ui(...n){let t=n.join(" ");t in Qh||(Qh[t]=!0,be(...n))}function cf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var lf={[To]:To,[Eo]:Io,[Co]:Co,[Mr]:Ro,[Ao]:Ao,[Io]:Eo,[Po]:Po,[Ro]:Mr},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dl=Math.PI/180,Uo=180/Math.PI;function Ia(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function Fe(n,t,e){return Math.max(t,Math.min(e,n))}function Ud(n,t){return(n%t+t)%t}function pl(n,t,e){return(1-e)*n+e*t}function zc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function mh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function kd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var we=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3],u=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(h!==x||c!==u||l!==d||f!==m){let p=c*u+l*d+f*m+h*x;p<0&&(u=-u,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,c=c*g+u*o,l=l*g+d*o,f=f*g+m*o,h=h*g+x*o}else{c=c*g+u*o,l=l*g+d*o,f=f*g+m*o,h=h*g+x*o;let _=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=_,l*=_,f*=_,h*=_}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+f*h+c*d-l*u,t[e+1]=c*m+f*u+l*h-o*d,t[e+2]=l*m+f*d+o*u-c*h,t[e+3]=f*m-o*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),h=o(r/2),u=c(i/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"YZX":this._x=u*f*h+l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h-u*d*m;break;case"XZY":this._x=u*f*h-l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h+u*d*m;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),f=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+c*l+a*h-o*f,this.y=i+c*f+o*l-r*h,this.z=s+c*h+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new Z,tu=new on,Me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],h=i[7],u=i[2],d=i[5],m=i[8],x=s[0],p=s[3],g=s[6],_=s[1],y=s[4],M=s[7],w=s[2],b=s[5],v=s[8];return r[0]=a*x+o*_+c*w,r[3]=a*p+o*y+c*b,r[6]=a*g+o*M+c*v,r[1]=l*x+f*_+h*w,r[4]=l*p+f*y+h*b,r[7]=l*g+f*M+h*v,r[2]=u*x+d*_+m*w,r[5]=u*p+d*y+m*b,r[8]=u*g+d*M+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],h=f*a-o*l,u=o*c-f*r,d=l*r-a*c,m=e*h+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*l-f*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gl.makeScale(t,e)),this}rotate(t){return Ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return Ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new Me,eu=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){let n={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ke&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ke&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ea]:{primaries:t,whitePoint:i,transfer:na,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:i,transfer:Ke,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}var ke=Fd();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ar,No=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ar===void 0&&(ar=ia("canvas")),ar.width=t.width,ar.height=t.height;let s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ar}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(es(e[i]/255)*255):e[i]=es(e[i]);return{data:e,width:t.width,height:t.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Od=0,wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Ia(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xl(s[a].image)):r.push(xl(s[a]))}else r=xl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function xl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?No.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}var Bd=0,vl=new Z,kn=class n extends Fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Di,s=Di,r=pn,a=Ln,o=Dn,c=$n,l=n.DEFAULT_ANISOTROPY,f=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ia(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){be(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){be(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ni:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ni:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=nh;kn.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Fe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(d+1)/2,w=(g+1)/2,b=(f+u)/4,v=(h+x)/4,S=(m+p)/4;return y>M&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=v/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(h-x)/_,this.z=(u-f)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this.w=Fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this.w=Fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends Fi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends ko{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ti=class extends kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ae=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,f,h,u,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,f,h,u,d,m,x,p)}set(t,e,i,s,r,a,o,c,l,f,h,u,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=f,g[10]=h,g[14]=u,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),a=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*h,m=o*f,x=o*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+m*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*f,d=c*h,m=l*f,x=l*h;e[0]=u+x*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-m,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*f,d=c*h,m=l*f,x=l*h;e[0]=u-x*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*f,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*f,d=a*h,m=o*f,x=o*h;e[0]=c*f,e[4]=m*l-d,e[8]=u*l+x,e[1]=c*h,e[5]=x*l+u,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*l,m=o*c,x=o*l;e[0]=c*f,e[4]=x-u*h,e[8]=m*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=d*h+m,e[10]=u-x*h}else if(t.order==="XZY"){let u=a*c,d=a*l,m=o*c,x=o*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+x,e[5]=a*f,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*f,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,Gd)}lookAt(t,e,i){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),ls.crossVectors(i,ti),ls.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),ls.crossVectors(i,ti)),ls.normalize(),ja.crossVectors(ti,ls),s[0]=ls.x,s[4]=ja.x,s[8]=ti.x,s[1]=ls.y,s[5]=ja.y,s[9]=ti.y,s[2]=ls.z,s[6]=ja.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],h=i[5],u=i[9],d=i[13],m=i[2],x=i[6],p=i[10],g=i[14],_=i[3],y=i[7],M=i[11],w=i[15],b=s[0],v=s[4],S=s[8],R=s[12],E=s[1],N=s[5],z=s[9],k=s[13],O=s[2],W=s[6],at=s[10],D=s[14],Q=s[3],j=s[7],ot=s[11],bt=s[15];return r[0]=a*b+o*E+c*O+l*Q,r[4]=a*v+o*N+c*W+l*j,r[8]=a*S+o*z+c*at+l*ot,r[12]=a*R+o*k+c*D+l*bt,r[1]=f*b+h*E+u*O+d*Q,r[5]=f*v+h*N+u*W+d*j,r[9]=f*S+h*z+u*at+d*ot,r[13]=f*R+h*k+u*D+d*bt,r[2]=m*b+x*E+p*O+g*Q,r[6]=m*v+x*N+p*W+g*j,r[10]=m*S+x*z+p*at+g*ot,r[14]=m*R+x*k+p*D+g*bt,r[3]=_*b+y*E+M*O+w*Q,r[7]=_*v+y*N+M*W+w*j,r[11]=_*S+y*z+M*at+w*ot,r[15]=_*R+y*k+M*D+w*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=c*d-l*u,y=o*d-l*h,M=o*u-c*h,w=a*d-l*f,b=a*u-c*f,v=a*h-o*f;return e*(x*_-p*y+g*M)-i*(m*_-p*w+g*b)+s*(m*y-x*w+g*v)-r*(m*M-x*b+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],f=t[10];return e*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-i*a,y=e*c-s*a,M=e*l-r*a,w=i*c-s*o,b=i*l-r*o,v=s*l-r*c,S=f*x-h*m,R=f*p-u*m,E=f*g-d*m,N=h*p-u*x,z=h*g-d*x,k=u*g-d*p,O=_*k-y*z+M*N+w*E-b*R+v*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/O;return t[0]=(o*k-c*z+l*N)*W,t[1]=(s*z-i*k-r*N)*W,t[2]=(x*v-p*b+g*w)*W,t[3]=(u*b-h*v-d*w)*W,t[4]=(c*E-a*k-l*R)*W,t[5]=(e*k-s*E+r*R)*W,t[6]=(p*M-m*v-g*y)*W,t[7]=(f*v-u*M+d*y)*W,t[8]=(a*z-o*E+l*S)*W,t[9]=(i*E-e*z-r*S)*W,t[10]=(m*b-x*M+g*_)*W,t[11]=(h*M-f*b-d*_)*W,t[12]=(o*R-a*N-c*S)*W,t[13]=(e*N-i*R+s*S)*W,t[14]=(x*y-m*w-p*_)*W,t[15]=(f*w-h*y+u*_)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,h=o+o,u=r*l,d=r*f,m=r*h,x=a*f,p=a*h,g=o*h,_=c*l,y=c*f,M=c*h,w=i.x,b=i.y,v=i.z;return s[0]=(1-(x+g))*w,s[1]=(d+M)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(u+g))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(m+y)*v,s[9]=(p-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),c=or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yi.copy(this);let l=1/a,f=1/o,h=1/c;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=f,yi.elements[5]*=f,yi.elements[6]*=f,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,e.setFromRotationMatrix(yi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=di,c=!1){let l=this.elements,f=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===di)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===br)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=di,c=!1){let l=this.elements,f=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===di)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===br)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},or=new Z,yi=new Ae,zd=new Z(0,0,0),Gd=new Z(1,1,1),ls=new Z,ja=new Z,ti=new Z,iu=new Ae,su=new on,pi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vd=0,ru=new Z,cr=new on,ji=new Ae,Ja=new Z,Kr=new Z,Hd=new Z,Wd=new on,au=new Z(1,0,0),ou=new Z(0,1,0),cu=new Z(0,0,1),lu={type:"added"},Xd={type:"removed"},lr={type:"childadded",child:null},_l={type:"childremoved",child:null},yl=!0,Ml=!0,Zn=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Z,e=new pi,i=new on,s=new Z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Me}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=yl,this.matrixWorldAutoUpdate=Ml,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ja.copy(t):Ja.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Kr,Ja,this.up):ji.lookAt(Ja,Kr,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(ji),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),lr.child=t,this.dispatchEvent(lr),lr.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),_l.child=t,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml=t}};Zn.DEFAULT_UP=new Z(0,1,0);var ni=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qd={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ni;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},zs={h:0,s:0,l:0};function bl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=i,ke.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ke.workingColorSpace){if(t=Ud(t,1),e=Fe(e,0,1),i=Fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=bl(a,r,t+1/3),this.g=bl(a,r,t),this.b=bl(a,r,t-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(t,e=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&be("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:be("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);be("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let i=hf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):be("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return ke.workingToColorSpace(Gn.copy(this),t),Math.round(Fe(Gn.r*255,0,255))*65536+Math.round(Fe(Gn.g*255,0,255))*256+Math.round(Fe(Gn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(Gn.copy(this),e);let i=Gn.r,s=Gn.g,r=Gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=f<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=Rn){ke.workingToColorSpace(Gn.copy(this),t);let e=Gn.r,i=Gn.g,s=Gn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(zs),Mi.s===0&&(Mi.h=zs.h),zs.s===0&&(zs.h=Mi.h);let i=pl(Mi.h,zs.h,e),s=pl(Mi.s,zs.s,e),r=pl(Mi.l,zs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Gt;Gt.NAMES=hf;var ds=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ps=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new Z,Ji=new Z,Sl=new Z,$i=new Z,hr=new Z,ur=new Z,hu=new Z,wl=new Z,Tl=new Z,Al=new Z,El=new Ze,Cl=new Ze,Rl=new Ze,sa=class n{constructor(t=new Z,e=new Z,i=new Z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bi.subVectors(s,e),Ji.subVectors(i,e),Sl.subVectors(t,e);let a=bi.dot(bi),o=bi.dot(Ji),c=bi.dot(Sl),l=Ji.dot(Ji),f=Ji.dot(Sl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(l*c-o*f)*u,m=(a*f-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$i.x),c.addScaledVector(a,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return El.setScalar(0),Cl.setScalar(0),Rl.setScalar(0),El.fromBufferAttribute(t,e),Cl.fromBufferAttribute(t,i),Rl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(El,r.x),a.addScaledVector(Cl,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(t,e,i,s){return bi.subVectors(i,e),Ji.subVectors(t,e),bi.cross(Ji).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),bi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,i),ur.subVectors(r,i),wl.subVectors(t,i);let c=hr.dot(wl),l=ur.dot(wl);if(c<=0&&l<=0)return e.copy(i);Tl.subVectors(t,s);let f=hr.dot(Tl),h=ur.dot(Tl);if(f>=0&&h<=f)return e.copy(s);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(i).addScaledVector(hr,a);Al.subVectors(t,r);let d=hr.dot(Al),m=ur.dot(Al);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(i).addScaledVector(ur,o);let p=f*m-d*h;if(p<=0&&h-f>=0&&d-m>=0)return hu.subVectors(r,s),o=(h-f)/(h-f+(d-m)),e.copy(s).addScaledVector(hu,o);let g=1/(p+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(hr,a).addScaledVector(ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$a.copy(i.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zr),Qa.subVectors(this.max,Zr),fr.subVectors(t.a,Zr),dr.subVectors(t.b,Zr),pr.subVectors(t.c,Zr),!Il(Yd,fr,dr,pr,Qa)))return!1;hs.subVectors(dr,fr),us.subVectors(pr,dr),Gs.subVectors(fr,pr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Gs.z,Gs.y,hs.z,0,-hs.x,us.z,0,-us.x,Gs.z,0,-Gs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Gs.y,Gs.x,0];return Il(e,fr,dr,pr,Qa)?(to.crossVectors(hs,us),e=[to.x,to.y,to.z],Il(e,fr,dr,pr,Qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Si=new Z,$a=new Oi,fr=new Z,dr=new Z,pr=new Z,hs=new Z,us=new Z,Gs=new Z,Zr=new Z,Qa=new Z,to=new Z,Vs=new Z,Yd=[1,0,0,0,1,0,0,0,1];function Il(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Vs.fromArray(n,r);let o=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),c=t.dot(Vs),l=e.dot(Vs),f=i.dot(Vs);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var vn=new Z,eo=new we,Kd=0,nn=class extends Fi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rf,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kd(t,this.array)}};var ra=class extends nn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var aa=class extends nn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Je=class extends nn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zd=new Oi,jr=new Z,Pl=new Z,ms=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Zd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jr.subVectors(t,this.center);let e=jr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jr.copy(t.center).add(Pl)),this.expandByPoint(jr.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jd=0,fi=new Ae,Ll=new Zn,mr=new Z,ei=new Oi,Jr=new Oi,Pi=new Z,no=new Z,io=new Z,bn=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pd(t)?aa:ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Me().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,i){return fi.makeTranslation(t,e,i),this.applyMatrix4(fi),this}scale(t,e,i){return fi.makeScale(t,e,i),this.applyMatrix4(fi),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,ei.min),io.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(ei.min,Jr.min),io.addVectors(ei.max,Jr.max),ei.expandByPoint(no),ei.expandByPoint(io)):(ei.expandByPoint(Jr.min),ei.expandByPoint(Jr.max))}ei.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Pi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Pi.fromBufferAttribute(o,l),c&&(mr.fromBufferAttribute(t,l),Pi.add(mr)),s=Math.max(s,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new Z,c[R]=new Z;let f=new Z,h=new Z,u=new Z,d=new we,m=new we,x=new we,p=new Z,g=new Z;function _(R,E,N){l[R]=l[E]=l[N]=1,f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,N),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,N),h.sub(f),u.sub(f),m.sub(d),x.sub(d);let z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(z),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(z),o[R].add(p),o[E].add(p),o[N].add(p),c[R].add(g),c[E].add(g),c[N].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,E=y.length;R<E;++R){let N=y[R],z=N.start,k=N.count;for(let O=z,W=Math.min(t.count,z+k);O<W;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new Z,w=new Z,b=new Z,v=new Z;function S(R){b.fromBufferAttribute(s,R),v.copy(b);let E=o[R];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,E);let z=w.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,z)}for(let R=0,E=i.count;R<E;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,c=new Z,l=new Z,f=new Z,h=new Z;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),o.add(f),c.add(f),l.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,h=o.normalized,u=new l.constructor(c.length*f),d=0,m=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*f;for(let g=0;g<f;g++)u[m++]=l[d++]}return new nn(u,f,h)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=t(u,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dl=new Z,Jd=new Z,$d=new Me,wi=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Dl.subVectors(i,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$d.getNormalMatrix(t),s=this.coplanarPoint(Dl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qd=0,gs=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ia(),this.name="",this.type="Material",this.blending=Ts,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=va,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){be(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){be(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new we().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ts=new Z,Ul=new Z,so=new Z,ro=new Z,oa=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ul.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(Ul);let r=t.distanceTo(e)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),c=-ro.dot(so),l=ro.lengthSq(),f=Math.abs(1-a*a),h,u,d,m;if(f>0)if(h=a*c-o,u=a*o-c,m=r*f,h>=0)if(u>=-m)if(u<=m){let x=1/f;h*=x,u*=x,d=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ul).addScaledVector(so,u),d}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=i.x-a.x,_=i.y-a.y,y=i.z-a.z,M=Math.abs(c),w=Math.abs(l),b=Math.abs(f),v,S,R,E,N,z,k,O,W,at,D,Q;if(M>=w&&M>=b?(R=c,z=h,W=m,Q=g,c>=0?(v=l,S=f,E=u,N=d,k=x,O=p,at=_,D=y):(v=f,S=l,E=d,N=u,k=p,O=x,at=y,D=_)):w>=b?(R=l,z=u,W=x,Q=_,l>=0?(v=f,S=c,E=d,N=h,k=p,O=m,at=y,D=g):(v=c,S=f,E=h,N=d,k=m,O=p,at=g,D=y)):(R=f,z=d,W=p,Q=y,f>=0?(v=c,S=l,E=h,N=u,k=m,O=x,at=g,D=_):(v=l,S=c,E=u,N=h,k=x,O=m,at=_,D=g)),R===0)return null;let j=v/R,ot=S/R,bt=1/R,F=E-j*z,mt=N-ot*z,P=k-j*W,H=O-ot*W,q=at-j*Q,At=D-ot*Q,gt=q*H-At*P,Et=F*At-mt*q,ee=P*mt-H*F;if(s){if(gt<0||Et<0||ee<0)return null}else if((gt<0||Et<0||ee<0)&&(gt>0||Et>0||ee>0))return null;let Pt=gt+Et+ee;if(Pt===0)return null;let $t=bt*(gt*z+Et*W+ee*Q);return(Pt>0?$t<0:$t>0)?null:this.at($t/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oo=class extends gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uu=new Ae,Hs=new oa,ao=new ms,fu=new Z,oo=new Z,co=new Z,lo=new Z,du=new Z,pu=new Z,mu=new Z,ho=new we,uo=new we,fo=new we,Nl=new Ze,po=new Ze,gu=new Z,mo=new Z,Xe=class extends Zn{constructor(t=new bn,e=new Oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){po.setScalar(0);for(let l=0,f=a.length;l<f;l++){let h=c[l];h!==0&&(Nl.fromBufferAttribute(a[l],e),o?po.addScaledVector(Nl,h):po.addScaledVector(Nl.sub(i),h))}i.add(po)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ao.copy(i.boundingSphere),ao.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(ao.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(ao,fu)===null||Hs.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(uu.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(uu),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,w=y;M<w;M+=3){let b=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=go(this,g,t,i,l,f,h,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);s=go(this,a,t,i,l,f,h,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,w=y;M<w;M+=3){let b=M,v=M+1,S=M+2;s=go(this,g,t,i,l,f,h,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=p,y=p+1,M=p+2;s=go(this,a,t,i,l,f,h,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function tp(n,t,e,i,s,r,a,o){let c;if(t.side===Yn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===ws,o),c===null)return null;mo.copy(o),mo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(mo);return l<e.near||l>e.far?null:{distance:l,point:mo.clone(),object:n}}function go(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,oo),n.getVertexAttribute("position",c,co),n.getVertexAttribute("position",l,lo);let f=tp(n,t,e,i,oo,co,lo,gu);if(f){let h=new Z;sa.getBarycoord(gu,oo,co,lo,h),s&&(n.getVertexAttribute("uv",o,ho),n.getVertexAttribute("uv",c,uo),n.getVertexAttribute("uv",l,fo),f.uv=new we().addScaledVector(ho,h.x).addScaledVector(uo,h.y).addScaledVector(fo,h.z)),r&&(n.getVertexAttribute("uv1",o,ho),n.getVertexAttribute("uv1",c,uo),n.getVertexAttribute("uv1",l,fo),f.uv1=new we().addScaledVector(ho,h.x).addScaledVector(uo,h.y).addScaledVector(fo,h.z)),a&&(n.getVertexAttribute("normal",o,du),n.getVertexAttribute("normal",c,pu),n.getVertexAttribute("normal",l,mu),f.normal=new Z().addScaledVector(du,h.x).addScaledVector(pu,h.y).addScaledVector(mu,h.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new Z,materialIndex:0};sa.getNormal(oo,co,lo,u.normal),f.face=u,f.barycoord=h}return f}var Xs=class extends kn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=ln,f=ln,h,u){super(null,a,o,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class extends nn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new Ae,xu=new Ae,xo=[],vu=new Oi,ep=new Ae,$r=new Xe,Qr=new ms,jn=class extends Xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new In(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ep)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gr),vu.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gr),Qr.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),xu.multiplyMatrices(i,gr),$r.matrixWorld=xu,$r.raycast(t,xo);for(let a=0,o=xo.length;a<o;a++){let c=xo[a];c.instanceId=r,c.object=this,e.push(c)}xo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new In(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xs(new Float32Array(s*this.count),s,this.count,rc,ai));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new ms,np=new we(.5,.5),vo=new Z,xs=class{constructor(t=new wi,e=new wi,i=new wi,s=new wi,r=new wi,a=new wi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(l-a,d-f,g-m,w-_).normalize(),s[1].setComponents(l+a,d+f,g+m,w+_).normalize(),s[2].setComponents(l+o,d+h,g+x,w+y).normalize(),s[3].setComponents(l-o,d-h,g-x,w-y).normalize(),i)s[4].setComponents(c,u,p,M).normalize(),s[5].setComponents(l-c,d-u,g-p,w-M).normalize();else if(s[4].setComponents(l-c,d-u,g-p,w-M).normalize(),e===di)s[5].setComponents(l+c,d+u,g+p,w+M).normalize();else if(e===br)s[5].setComponents(c,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);let e=np.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(vo.x=s.normal.x>0?t.max.x:t.min.x,vo.y=s.normal.y>0?t.max.y:t.min.y,vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new Ae,Bo=class n{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new xs),i[s].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ca=class extends kn{constructor(t=[],e=is,i,s,r,a,o,c,l,f){super(t,e,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vs=class extends kn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends kn{constructor(t,e,i=Ei,s,r,a,o=ln,c=ln,l,f=ki,h=1){if(f!==ki&&f!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends ns{constructor(t,e=Ei,i=is,s,r,a=ln,o=ln,c,l=ki){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Er=class n extends bn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(h,2));function m(x,p,g,_,y,M,w,b,v,S,R){let E=M/v,N=w/S,z=M/2,k=w/2,O=b/2,W=v+1,at=S+1,D=0,Q=0,j=new Z;for(let ot=0;ot<at;ot++){let bt=ot*N-k;for(let F=0;F<W;F++){let mt=F*E-z;j[x]=mt*_,j[p]=bt*y,j[g]=O,l.push(j.x,j.y,j.z),j[x]=0,j[p]=0,j[g]=b>0?1:-1,f.push(j.x,j.y,j.z),h.push(F/v),h.push(1-ot/S),D+=1}}for(let ot=0;ot<S;ot++)for(let bt=0;bt<v;bt++){let F=u+bt+W*ot,mt=u+bt+W*(ot+1),P=u+(bt+1)+W*(ot+1),H=u+(bt+1)+W*ot;c.push(F,mt,H),c.push(mt,P,H),Q+=6}o.addGroup(d,Q,R),d+=Q,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zo=class n extends bn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),f(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new Z,M=new Z,w=new Z;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],M),d(e[b+2],w),c(y,M,w,_)}function c(_,y,M,w){let b=w+1,v=[];for(let S=0;S<=b;S++){v[S]=[];let R=_.clone().lerp(M,S/b),E=y.clone().lerp(M,S/b),N=b-S;for(let z=0;z<=N;z++)z===0&&S===b?v[S][z]=R:v[S][z]=R.clone().lerp(E,z/N)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){let E=Math.floor(R/2);R%2===0?(u(v[S][E+1]),u(v[S+1][E]),u(v[S][E])):(u(v[S][E+1]),u(v[S+1][E+1]),u(v[S+1][E]))}}function l(_){let y=new Z;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function f(){let _=new Z;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=p(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(M,1-w)}m(),h()}function h(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],w=a[_+4],b=Math.max(y,M,w),v=Math.min(y,M,w);b>.9&&v<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){let _=new Z,y=new Z,M=new Z,w=new Z,b=new we,v=new we,S=new we;for(let R=0,E=0;R<r.length;R+=9,E+=6){_.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),b.set(a[E+0],a[E+1]),v.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),w.copy(_).add(y).add(M).divideScalar(3);let N=p(w);x(b,E+0,_,N),x(v,E+2,y,N),x(S,E+4,M,N)}}function x(_,y,M,w){w<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=w/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ua=class n extends zo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var qn=class n extends bn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,h=t/o,u=e/c,d=[],m=[],x=[],p=[];for(let g=0;g<f;g++){let _=g*u-a;for(let y=0;y<l;y++){let M=y*h-r;m.push(M,-_,0),x.push(0,0,1),p.push(y/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let y=_+l*g,M=_+l*(g+1),w=_+1+l*(g+1),b=_+1+l*g;d.push(y,M,b),d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(yu(s))s.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Vn(n){let t={};for(let e=0;e<n.length;e++){let i=Zs(n[e]);for(let s in i)t[s]=i[s]}return t}function yu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ip(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var uf={clone:Zs,merge:Vn},sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sp,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new we().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Go=class extends Jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pn=class extends gs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_s=class extends gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function _o(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ys=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends ys{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bl:r=t,o=2*e-i;break;case zl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Bl:a=t,c=2*i-e;break;case zl:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,_=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-d)*p+(1.5+d)*x+.5*m,M=d*p-d*x;for(let w=0;w!==o;++w)r[w]=g*a[f+w]+_*a[l+w]+y*a[c+w]+M*a[h+w];return r}},Wo=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(i-e)/(s-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*f;return r}},Xo=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qo=class extends ys{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let m=(i-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*x+a[c+p]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let x=a[l+m],p=a[c+m],g=d*u+m*2,_=h[g],y=h[g+1],M=t*u+m*2,w=f[M],b=f[M+1],v=op(i,e,_,w,s);r[m]=ff(v,x,y,b,p)}return r}};function ff(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function ap(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function op(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=ff(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=ap(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var si=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),_o(t.settings)&&(i.settings={inTangents:xr(t.settings.inTangents,Array),outTangents:xr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case Fl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return be("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;_o(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;_o(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ye("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ye("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Dd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ye("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let m=0;m!==i;++m){let x=e[h+m];if(x!==e[u+m]||x!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function bu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Do;var Ms=class extends si{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ta;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends si{constructor(t,e,i,s){super(t,e,i,s)}};Yo.prototype.ValueTypeName="color";var Ko=class extends si{constructor(t,e,i,s){super(t,e,i,s)}};Ko.prototype.ValueTypeName="number";var Zo=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let f=l+o;l!==f;l+=4)on.slerpFlat(r,0,a,l-o,a,l,c);return r}},fa=class extends si{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends si{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ta;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends si{constructor(t,e,i,s){super(t,e,i,s)}};jo.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},df=new Jo,$o=class{constructor(t){this.manager=t!==void 0?t:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=class extends Zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ss=class extends Cr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},kl=new Ae,Su=new Z,wu=new Z,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Su.setFromMatrixPosition(t.matrixWorld),e.position.copy(Su),wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(kl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yo=new Z,Mo=new on,Li=new Z,pa=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yo,Mo,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Mo,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(yo,Mo,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Mo,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new Z,Tu=new we,Au=new we,Mn=class extends pa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,Tu,Au),e.subVectors(Au,Tu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gl=class extends da{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},Rr=class extends Cr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Gl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ma=class extends pa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vl=class extends da{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.target=new Zn,this.shadow=new Vl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ai=class extends bn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var vr=-90,_r=1,Ir=class extends Zn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(vr,_r,t,e);s.layers=this.layers,this.add(s);let r=new Mn(vr,_r,t,e);r.layers=this.layers,this.add(r);let a=new Mn(vr,_r,t,e);a.layers=this.layers,this.add(a);let o=new Mn(vr,_r,t,e);o.layers=this.layers,this.add(o);let c=new Mn(vr,_r,t,e);c.layers=this.layers,this.add(c);let l=new Mn(vr,_r,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Qo=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xh="\\[\\]\\.:\\/",cp=new RegExp("["+xh+"]","g"),vh="[^"+xh+"]",lp="[^"+xh.replace("\\.","")+"]",hp=/((?:WC+[\/:])*)/.source.replace("WC",vh),up=/(WCOD+)?/.source.replace("WCOD",lp),fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),pp=new RegExp("^"+hp+up+fp+dp+"$"),mp=["material","materials","bones","map"],bo=["__proto__","constructor","prototype"],Hl=class{constructor(t,e,i){let s=i||an.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},an=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cp,"")}static parseTrackName(t){let e=pp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);mp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(bo.includes(i)||bo.includes(e.objectIndex)||bo.includes(s)||bo.includes(r)){ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=Hl;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);var Eu=new Ae,ga=class{constructor(t,e,i=0,s=1/0){this.ray=new oa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(t,e=!0,i=[]){return Wl(t,this,i,e),i.sort(Cu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Wl(t[s],this,i,e);return i.sort(Cu),i}};function Cu(n,t){return n.distance-t.distance}function Wl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Wl(r[a],t,e,!0)}}var Xl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function _h(n,t,e,i){let s=gp(i);switch(e){case ch:return n*t;case rc:return n*t/s.components*s.byteLength;case ac:return n*t/s.components*s.byteLength;case Rs:return n*t*2/s.components*s.byteLength;case oc:return n*t*2/s.components*s.byteLength;case lh:return n*t*3/s.components*s.byteLength;case Dn:return n*t*4/s.components*s.byteLength;case cc:return n*t*4/s.components*s.byteLength;case ba:case Sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wa:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(n,16)*Math.max(t,8)/4;case lc:case uc:return Math.max(n,8)*Math.max(t,8)/2;case dc:case pc:case gc:case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mc:case Aa:case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Dc:case Uc:case Nc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kc:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ea:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gp(n){switch(n){case $n:case sh:return{byteLength:1,components:1};case Lr:case rh:case oi:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case Ei:case nc:case ai:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vp(n){let t=new WeakMap;function e(c,l){let f=c.array,h=c.usage,u=f.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,f,h),c.onUploadCallback();let m;if(f instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=n.HALF_FLOAT;else if(f instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=n.SHORT;else if(f instanceof Uint32Array)m=n.UNSIGNED_INT;else if(f instanceof Int32Array)m=n.INT;else if(f instanceof Int8Array)m=n.BYTE;else if(f instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,f){let h=l.array,u=l.updateRanges;if(n.bindBuffer(f,c),u.length===0)n.bufferSubData(f,0,h);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let x=u[d],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];n.bufferSubData(f,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,l),f.version=c.version}}return{get:r,remove:a,update:o}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hm=`#ifdef USE_ANISOTROPY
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`uniform sampler2D dfgLUT;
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
}`,xm=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cm=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,c0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform float backgroundBlurriness;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,T0=`#if DEPTH_PACKING == 3200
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
}`,A0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,k0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,B0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:_p,alphahash_pars_fragment:yp,alphamap_fragment:Mp,alphamap_pars_fragment:bp,alphatest_fragment:Sp,alphatest_pars_fragment:wp,aomap_fragment:Tp,aomap_pars_fragment:Ap,batching_pars_vertex:Ep,batching_vertex:Cp,begin_vertex:Rp,beginnormal_vertex:Ip,bsdfs:Pp,iridescence_fragment:Lp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:Bp,color_pars_vertex:zp,color_vertex:Gp,common:Vp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Yp,colorspace_fragment:Kp,colorspace_pars_fragment:Zp,envmap_fragment:jp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:$p,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:hm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:am,lights_lambert_fragment:om,lights_lambert_pars_fragment:cm,lights_pars_begin:lm,lights_toon_fragment:um,lights_toon_pars_fragment:fm,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:xm,lights_fragment_maps:vm,lights_fragment_end:_m,lightprobes_pars_fragment:ym,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:bm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:wm,map_fragment:Tm,map_pars_fragment:Am,map_particle_fragment:Em,map_particle_pars_fragment:Cm,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Im,morphinstance_vertex:Pm,morphcolor_vertex:Lm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Um,morphtarget_vertex:Nm,normal_fragment_begin:km,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:zm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:Xm,opaque_fragment:qm,packing:Ym,premultiplied_alpha_fragment:Km,project_vertex:Zm,dithering_fragment:jm,dithering_pars_fragment:Jm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:a0,skinnormal_vertex:o0,specularmap_fragment:c0,specularmap_pars_fragment:l0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:f0,transmission_pars_fragment:d0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:v0,background_frag:_0,backgroundCube_vert:y0,backgroundCube_frag:M0,cube_vert:b0,cube_frag:S0,depth_vert:w0,depth_frag:T0,distance_vert:A0,distance_frag:E0,equirect_vert:C0,equirect_frag:R0,linedashed_vert:I0,linedashed_frag:P0,meshbasic_vert:L0,meshbasic_frag:D0,meshlambert_vert:U0,meshlambert_frag:N0,meshmatcap_vert:k0,meshmatcap_frag:F0,meshnormal_vert:O0,meshnormal_frag:B0,meshphong_vert:z0,meshphong_frag:G0,meshphysical_vert:V0,meshphysical_frag:H0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Y0,shadow_vert:K0,shadow_frag:Z0,sprite_vert:j0,sprite_frag:J0},Da=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ca(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Er(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:Ys});r.uniforms.tEquirect.value=e;let a=new Xe(s,r),o=e.minFilter;return e.minFilter===Ln&&(e.minFilter=pn),new Ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Hc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new Xe(new Er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===is||t.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wc(n,t,e){return new Da(n,{minFilter:Ln,generateMipmaps:t,type:oi,colorSpace:ea,depthBuffer:e})}function Ur(n,t,e){return new Jn({name:n,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Yn,blending:Ys,depthTest:!1,depthWrite:!1})}function pf(n){return Ur(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mf(n){return Ur(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $0=256,gf=256,Q0=512,bh=class{constructor(t){this._cubeMapGenerator=new Hc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(zc(6/r),16),$0),o=Math.min(2*a,gf),c=2/o,l=2/a,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Wc(a,!1,!1),i.texture.minFilter=pn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=t1());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===is||t.mapping===Cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(zc(s),gf),Q0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function t1(){return Ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var jt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Wi={basic:{uniforms:Vn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Vn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Vn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Vn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Vn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Vn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Vn([jt.points,jt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Vn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Vn([jt.common,jt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Vn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Vn([jt.sprite,jt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Vn([jt.common,jt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Vn([jt.lights,jt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Wi.physical={uniforms:Vn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Gc={r:0,b:0,g:0},e1=new Ae,kf=new Me;kf.set(-1,0,0,0,1,0,0,0,1);function n1(n,t,e,i,s,r){let a=new Gt(0),o=s===!0?0:1,c,l,f=null,h=0,u=null,d=new WeakMap,m=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===is||v===Cs||v===ya||v===Ma)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let S=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new bh(n)),v.renderTarget=m.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(w){let b=!1,v=x(w);v===null?y(a,o):v&&v.isColor&&(y(v,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,b){let v=x(b);v&&v.isCubeTexture?(l===void 0&&(l=new Xe(new Er(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Zs(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(kf),l.material.toneMapped=ke.getTransfer(v.colorSpace)!==Ke,(f!==v||h!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,h=v.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Xe(new qn(2,2),new Jn({name:"BackgroundMaterial",uniforms:Zs(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ke.getTransfer(v.colorSpace)!==Ke,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function y(w,b){w.getRGB(Gc,gh(n)),e.buffers.color.setClear(Gc.r,Gc.g,Gc.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:g,addToRenderList:_,dispose:M}}function i1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(N,z,k,O,W){let at=!1,D=h(N,O,k,z);r!==D&&(r=D,l(r.object)),at=d(N,O,k,W),at&&m(N,O,k,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,M(N,z,k,O),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function f(N){return n.deleteVertexArray(N)}function h(N,z,k,O){let W=O.wireframe===!0,at=i[z.id];at===void 0&&(at={},i[z.id]=at);let D=N.isInstancedMesh===!0?N.id:0,Q=at[D];Q===void 0&&(Q={},at[D]=Q);let j=Q[k.id];j===void 0&&(j={},Q[k.id]=j);let ot=j[W];return ot===void 0&&(ot=u(c()),j[W]=ot),ot}function u(N){let z=[],k=[],O=[];for(let W=0;W<e;W++)z[W]=0,k[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:O,object:N,attributes:{},index:null}}function d(N,z,k,O){let W=r.attributes,at=z.attributes,D=0,Q=k.getAttributes();for(let j in Q)if(Q[j].location>=0){let bt=W[j],F=at[j];if(F===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(F=N.instanceColor)),bt===void 0||bt.attribute!==F||F&&bt.data!==F.data)return!0;D++}return r.attributesNum!==D||r.index!==O}function m(N,z,k,O){let W={},at=z.attributes,D=0,Q=k.getAttributes();for(let j in Q)if(Q[j].location>=0){let bt=at[j];bt===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(bt=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(bt=N.instanceColor));let F={};F.attribute=bt,bt&&bt.data&&(F.data=bt.data),W[j]=F,D++}r.attributes=W,r.attributesNum=D,r.index=O}function x(){let N=r.newAttributes;for(let z=0,k=N.length;z<k;z++)N[z]=0}function p(N){g(N,0)}function g(N,z){let k=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;k[N]=1,O[N]===0&&(n.enableVertexAttribArray(N),O[N]=1),W[N]!==z&&(n.vertexAttribDivisor(N,z),W[N]=z)}function _(){let N=r.newAttributes,z=r.enabledAttributes;for(let k=0,O=z.length;k<O;k++)z[k]!==N[k]&&(n.disableVertexAttribArray(k),z[k]=0)}function y(N,z,k,O,W,at,D){D===!0?n.vertexAttribIPointer(N,z,k,W,at):n.vertexAttribPointer(N,z,k,O,W,at)}function M(N,z,k,O){x();let W=O.attributes,at=k.getAttributes(),D=z.defaultAttributeValues;for(let Q in at){let j=at[Q];if(j.location>=0){let ot=W[Q];if(ot===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor)),ot!==void 0){let bt=ot.normalized,F=ot.itemSize,mt=t.get(ot);if(mt===void 0)continue;let P=mt.buffer,H=mt.type,q=mt.bytesPerElement,At=H===n.INT||H===n.UNSIGNED_INT||ot.gpuType===nc;if(ot.isInterleavedBufferAttribute){let gt=ot.data,Et=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,ee=ot.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Pt=0;Pt<j.locationSize;Pt++)g(j.location+Pt,gt.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Pt=0;Pt<j.locationSize;Pt++)p(j.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,P);for(let Pt=0;Pt<j.locationSize;Pt++)y(j.location+Pt,F/j.locationSize,H,bt,Et*q,(ee+F/j.locationSize*Pt)*q,At)}else{if(ot.isInstancedBufferAttribute){for(let gt=0;gt<j.locationSize;gt++)g(j.location+gt,ot.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let gt=0;gt<j.locationSize;gt++)p(j.location+gt);n.bindBuffer(n.ARRAY_BUFFER,P);for(let gt=0;gt<j.locationSize;gt++)y(j.location+gt,F/j.locationSize,H,bt,F*q,F/j.locationSize*gt*q,At)}}else if(D!==void 0){let bt=D[Q];if(bt!==void 0)switch(bt.length){case 2:n.vertexAttrib2fv(j.location,bt);break;case 3:n.vertexAttrib3fv(j.location,bt);break;case 4:n.vertexAttrib4fv(j.location,bt);break;default:n.vertexAttrib1fv(j.location,bt)}}}}_()}function w(){R();for(let N in i){let z=i[N];for(let k in z){let O=z[k];for(let W in O){let at=O[W];for(let D in at)f(at[D].object),delete at[D];delete O[W]}}delete i[N]}}function b(N){if(i[N.id]===void 0)return;let z=i[N.id];for(let k in z){let O=z[k];for(let W in O){let at=O[W];for(let D in at)f(at[D].object),delete at[D];delete O[W]}}delete i[N.id]}function v(N){for(let z in i){let k=i[z];for(let O in k){let W=k[O];if(W[N.id]===void 0)continue;let at=W[N.id];for(let D in at)f(at[D].object),delete at[D];delete W[N.id]}}}function S(N){for(let z in i){let k=i[z],O=N.isInstancedMesh===!0?N.id:0,W=k[O];if(W!==void 0){for(let at in W){let D=W[at];for(let Q in D)f(D[Q].object),delete D[Q];delete W[at]}delete k[O],Object.keys(k).length===0&&delete i[z]}}}function R(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function s1(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),e.update(l,i,f))}function o(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let u=0;for(let d=0;d<f;d++)u+=l[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function r1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Dn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==$n&&v!==ai&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(be("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:b}}function a1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new wi,o=new Me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||r&&!p)r?f(null):l();else{let _=r?0:i,y=_*4,M=g.clippingState||null;c.value=M,M=f(m,u,y,d);for(let w=0;w!==y;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,m){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=d+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var xf=256,o1=3,c1=20,Ff=256,Of=16,l1=3,h1=new Z,u1=new Gt,Xc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=h1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(u1));let p=new Ir(i,s,f);return p.position.copy(o),p.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xf,zc(t))}_fromTexture(t,e){t.mapping===is||t.mapping===Cs?this._setSize(t.image.length===0?xf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Wc(t,!1,!1),i=Math.log2(t)-o1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f1(),this._integrationMaterial=d1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Of);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-l1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function f1(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ff}u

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
	`)}function d1(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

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
	`)}function p1(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c1}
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
	`)}function m1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ya||d===Ma)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Da(m.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===ya||d===Ma,x=d===is||d===Cs;if(m||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Xc(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return m&&_&&_.height>0||x&&_&&c(_)?(i===null&&(i=new Xc(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",f),p.texture):null}}}return u}function o(u,d){return d===ya?u.mapping=is:d===Ma&&(u.mapping=Cs),u}function c(u){let d=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function g1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ui("WebGLRenderer: "+i+" extension not supported."),s}}}function x1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(m){let x=m.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function h(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,y=p.count>=65535?aa:ra,M=new y(Math.ceil(_/3)*6,1),w=M.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,R=0;S<_;S+=3){let E=v[S+0],N=v[S+1],z=v[S+2];w[R++]=E,w[R++]=N,w[R++]=N,w[R++]=z,w[R++]=z,w[R++]=E}}else{g=p.version;for(let v=0,S=0;v<_;v+=3){let R=v+0,E=v+1,N=v+2;w[S++]=R,w[S++]=E,w[S++]=E,w[S++]=N,w[S++]=N,w[S++]=R}}M.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,M)}function u(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:f,getWireframeAttribute:u,dispose:d}}function v1(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,u){n.drawElements(i,u,r,h*a),e.update(u,i,1)}function l(h,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,h*a,d),e.update(u,i,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function _1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function y1(n,t,e){let i=new WeakMap,s=new Ze;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==h){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*h),v=new Ti(b,M,w,h);v.type=ai,v.needsUpdate=!0;let S=y*4;for(let E=0;E<h;E++){let N=p[E],z=g[E],k=_[E],O=M*w*4*E;for(let W=0;W<N.count;W++){let at=W*S;d===!0&&(s.fromBufferAttribute(N,W),b[O+at+0]=s.x,b[O+at+1]=s.y,b[O+at+2]=s.z,b[O+at+3]=0),m===!0&&(s.fromBufferAttribute(z,W),b[O+at+4]=s.x,b[O+at+5]=s.y,b[O+at+6]=s.z,b[O+at+7]=0),x===!0&&(s.fromBufferAttribute(k,W),b[O+at+8]=s.x,b[O+at+9]=s.y,b[O+at+10]=s.z,b[O+at+11]=k.itemSize===4?s.w:1)}}u={count:h,texture:v,size:new we(M,w)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function M1(n,t,e,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var b1={[jl]:"LINEAR_TONE_MAPPING",[Jl]:"REINHARD_TONE_MAPPING",[$l]:"CINEON_TONE_MAPPING",[Ql]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[_a]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function S1(n,t,e,i,s,r){let a=new ii(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,f=new bn;f.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Je([0,2,0,0,2,0],2));let h=new Go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xe(f,h),d=new ma(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,y=[],M=!1,w=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),c!==null&&c.setSize(b,v);for(let S=0;S<y.length;S++){let R=y[S];R.setSize&&R.setSize(b,v)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let v=a.width,S=a.height;y.length>0&&o===null&&(o=new ii(v,S,{type:oi,depthBuffer:!1,stencilBuffer:!1}),c=new ii(v,S,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&y.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&l===null&&(l=new ns(v,S),r===!0&&(l.format=Vi,l.type=Ks)),a.dispose(),a.depthTexture=R?l:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<y.length;E++){let N=y[E];N.setSize&&N.setSize(v,S),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(b,v){if(p||b.toneMapping===Gi&&y.length===0)return!1;if(_=v,v!==null){let S=v.width,R=v.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Gi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,p=!0;let v=performance.now(),S=(v-w)/1e3;w=v;let R=a,E=o;for(let N=0;N<y.length;N++){let z=y[N];z.enabled!==!1&&(z.render(b,E,R,S),z.needsSwap!==!1&&(R=E,E=E===o?c:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,h.defines={},ke.getTransfer(m)===Ke&&(h.defines.SRGB_TRANSFER="");let N=b1[x];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(_),b.render(u,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}var Bf=new kn,zf=new ns(1,1),Gf=new la(1),Vf=new Ti,Hf=new Fo,Wf=new ca,vf=[],_f=[],yf=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function Nr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function wn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Yc(n,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function w1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function T1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2fv(this.addr,t),wn(e,t)}}function A1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;n.uniform3fv(this.addr,t),wn(e,t)}}function E1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4fv(this.addr,t),wn(e,t)}}function C1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(Sn(e,i))return;bf.set(i),n.uniformMatrix2fv(this.addr,!1,bf),wn(e,i)}}function R1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(Sn(e,i))return;Mf.set(i),n.uniformMatrix3fv(this.addr,!1,Mf),wn(e,i)}}function I1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(Sn(e,i))return;yf.set(i),n.uniformMatrix4fv(this.addr,!1,yf),wn(e,i)}}function P1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function L1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2iv(this.addr,t),wn(e,t)}}function D1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;n.uniform3iv(this.addr,t),wn(e,t)}}function U1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4iv(this.addr,t),wn(e,t)}}function N1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function k1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2uiv(this.addr,t),wn(e,t)}}function F1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;n.uniform3uiv(this.addr,t),wn(e,t)}}function O1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4uiv(this.addr,t),wn(e,t)}}function Kc(n){return n.version===0&&(n.compareFunction=fh,n.needsUpdate=!0),n}function B1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Kc(zf):r=Bf,e.setTexture2D(t||r,s)}function z1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hf,s)}function G1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Kc(Gf):r=Wf,e.setTextureCube(t||r,s)}function V1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Vf,s)}function H1(n){switch(n){case 5126:return w1;case 35664:return T1;case 35665:return A1;case 35666:return E1;case 35674:return C1;case 35675:return R1;case 35676:return I1;case 5124:case 35670:return P1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return U1;case 5125:return N1;case 36294:return k1;case 36295:return F1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return V1}}function W1(n,t){n.uniform1fv(this.addr,t)}function X1(n,t){let e=Nr(t,this.size,2);n.uniform2fv(this.addr,e)}function q1(n,t){let e=Nr(t,this.size,3);n.uniform3fv(this.addr,e)}function Y1(n,t){let e=Nr(t,this.size,4);n.uniform4fv(this.addr,e)}function K1(n,t){let e=Nr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Z1(n,t){let e=Nr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function j1(n,t){let e=Nr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function J1(n,t){n.uniform1iv(this.addr,t)}function $1(n,t){n.uniform2iv(this.addr,t)}function Q1(n,t){n.uniform3iv(this.addr,t)}function tg(n,t){n.uniform4iv(this.addr,t)}function eg(n,t){n.uniform1uiv(this.addr,t)}function ng(n,t){n.uniform2uiv(this.addr,t)}function ig(n,t){n.uniform3uiv(this.addr,t)}function sg(n,t){n.uniform4uiv(this.addr,t)}function rg(n,t,e){let i=this.cache,s=t.length,r=Yc(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Kc(zf):a=Bf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ag(n,t,e){let i=this.cache,s=t.length,r=Yc(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hf,r[a])}function og(n,t,e){let i=this.cache,s=t.length,r=Yc(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Kc(Gf):a=Wf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function cg(n,t,e){let i=this.cache,s=t.length,r=Yc(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vf,r[a])}function lg(n){switch(n){case 5126:return W1;case 35664:return X1;case 35665:return q1;case 35666:return Y1;case 35674:return K1;case 35675:return Z1;case 35676:return j1;case 5124:case 35670:return J1;case 35667:case 35671:return $1;case 35668:case 35672:return Q1;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return cg}}var Sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=H1(e.type)}},wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lg(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Sf(n,t){n.seq.push(t),n.map[t.id]=t}function hg(n,t,e){let i=n.name,s=i.length;for(yh.lastIndex=0;;){let r=yh.exec(i),a=yh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Sf(e,l===void 0?new Sh(o,n,t):new wh(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Th(o),Sf(e,h)),e=h}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);hg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function wf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ug=37297,fg=0;function dg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Tf=new Me;function pg(n){ke._getMatrix(Tf,ke.workingColorSpace,n);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(n)){case na:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Af(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dg(n.getShaderSource(t),o)}else return r}function mg(n,t){let e=pg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gg={[jl]:"Linear",[Jl]:"Reinhard",[$l]:"Cineon",[Ql]:"ACESFilmic",[eh]:"AgX",[_a]:"Neutral",[th]:"Custom"};function xg(n,t){let e=gg[t];return e===void 0?(be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new Z;function vg(){ke.getLuminanceCoefficients(Vc);let n=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function yg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function La(n){return n!==""}function Ef(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(n){return n.replace(bg,Sg)}function Sg(n,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(n){return n.replace(wg,Tg)}function Tg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function If(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ag={[qs]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function Eg(n){return Ag[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cg={[Cs]:"ENVMAP_MODE_REFRACTION"};function Rg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ig={[tc]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function Pg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ig[n.combine]||"ENVMAP_BLENDING_NONE"}function Lg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Eg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Rg(e),h=Pg(e),u=_g(e),d=yg(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(La).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(La).join(`
`),p.length>0&&(p+=`
`)):(x=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Gi?xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,mg("linearToOutputTexel",e.outputColorSpace),vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=Ah(a),a=Ef(a,e),a=Cf(a,e),o=Ah(o),o=Ef(o,e),o=Cf(o,e),a=Rf(a),o=Rf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+a,y=g+p+o,M=wf(s,s.VERTEX_SHADER,_),w=wf(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(E){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(w)||"",O=N.trim(),W=z.trim(),at=k.trim(),D=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,w);else{let j=Af(s,M,"vertex"),ot=Af(s,w,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+j+`
`+ot)}else O!==""?be("WebGLProgram: Program Info Log:",O):(W===""||at==="")&&(Q=!1);Q&&(E.diagnostics={runnable:D,programLog:O,vertexShader:{log:W,prefix:x},fragmentShader:{log:at,prefix:p}})}s.deleteShader(M),s.deleteShader(w),v=new Dr(s,m),S=Mg(s,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,ug)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}var Dg=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ch(t),e.set(t,i)),i}},Ch=class{constructor(t){this.id=Dg++,this.code=t,this.usedTimes=0}};function Ug(n){return n===Rs||n===Aa||n===Ea}function Ng(n,t,e,i,s,r){let a=new Tr,o=new Eh,c=new Set,l=[],f=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,S,R,E,N,z){let k=E.fog,O=N.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,at=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=t.get(v.envMap||W,at),Q=u[v.type],j=i.precision;v.precision!==null&&(j=i.getMaxPrecision(v.precision),j!==v.precision&&be("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let ot=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,bt=ot!==void 0?ot.length:0,F=0;O.morphAttributes.position!==void 0&&(F=1),O.morphAttributes.normal!==void 0&&(F=2),O.morphAttributes.color!==void 0&&(F=3);let mt,P,H,q;if(Q){let ft=Wi[Q];mt=ft.vertexShader,P=ft.fragmentShader}else{mt=v.vertexShader,P=v.fragmentShader;let ft=o.getVertexShaderStage(v),Se=o.getFragmentShaderStage(v);o.update(v,ft,Se),H=ft.id,q=Se.id}let At=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Et=N.isInstancedMesh===!0,ee=N.isBatchedMesh===!0,Pt=!!v.map,$t=!!v.matcap,Ht=!!D,Ct=Ht&&D.isPMREMTexture===!0,Wt=!!v.aoMap,xe=!!v.lightMap,Xt=!!v.bumpMap&&v.wireframe===!1,ce=!!v.normalMap,Ue=!!v.displacementMap,kt=!!v.emissiveMap,Ye=!!v.metalnessMap,gn=!!v.roughnessMap,He=v.anisotropy>0,X=v.clearcoat>0,We=v.diffuseRoughness>0,Le=v.dispersion>0,Ge=v.retroreflectivity>0,Lt=v.iridescence>0,tn=v.sheen>0,ue=v.transmission>0,me=He&&!!v.anisotropyMap,I=X&&!!v.clearcoatMap,T=X&&!!v.clearcoatNormalMap,et=X&&!!v.clearcoatRoughnessMap,St=We&&!!v.diffuseRoughnessMap,xt=Lt&&!!v.iridescenceMap,It=Lt&&!!v.iridescenceThicknessMap,Dt=tn&&!!v.sheenColorMap,dt=tn&&!!v.sheenRoughnessMap,L=!!v.specularMap,$=!!v.specularColorMap,ht=!!v.specularIntensityMap,C=ue&&!!v.transmissionMap,U=ue&&!!v.thicknessMap,tt=!!v.gradientMap,ct=!!v.alphaMap,_t=v.alphaTest>0,Mt=!!v.alphaHash,Jt=!!v.extensions,vt=Gi;v.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(vt=n.toneMapping);let Bt=Ct?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,qt={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:mt,fragmentShader:P,defines:v.defines,customVertexShaderID:H,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:ee,batchingColor:ee&&N._colorsTexture!==null,instancing:Et,instancingColor:Et&&N.instanceColor!==null,instancingMorph:Et&&N.morphTexture!==null,outputColorSpace:At===null?n.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:$t,envMap:Ht,envMapMode:Ht&&D.mapping,envMapPMREM:Ct,envMapMaxLod:Ct?Bt.length-1:null,envMapSize:Ct?Bt[0].width:null,aoMap:Wt,lightMap:xe,bumpMap:Xt,normalMap:ce,displacementMap:Ue,emissiveMap:kt,normalMapObjectSpace:ce&&v.normalMapType===Ju,normalMapTangentSpace:ce&&v.normalMapType===Bc,packedNormalMap:ce&&v.normalMapType===Bc&&Ug(v.normalMap.format),metalnessMap:Ye,roughnessMap:gn,anisotropy:He,anisotropyMap:me,clearcoat:X,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:et,diffuseRoughness:We,diffuseRoughnessMap:St,dispersion:Le,retroreflection:Ge,iridescence:Lt,iridescenceMap:xt,iridescenceThicknessMap:It,sheen:tn,sheenColorMap:Dt,sheenRoughnessMap:dt,specularMap:L,specularColorMap:$,specularIntensityMap:ht,transmission:ue,transmissionMap:C,thicknessMap:U,gradientMap:tt,opaque:v.transparent===!1&&v.blending===Ts&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:_t,alphaHash:Mt,combine:v.combine,mapUv:Pt&&d(v.map.channel),aoMapUv:Wt&&d(v.aoMap.channel),lightMapUv:xe&&d(v.lightMap.channel),bumpMapUv:Xt&&d(v.bumpMap.channel),normalMapUv:ce&&d(v.normalMap.channel),displacementMapUv:Ue&&d(v.displacementMap.channel),emissiveMapUv:kt&&d(v.emissiveMap.channel),metalnessMapUv:Ye&&d(v.metalnessMap.channel),roughnessMapUv:gn&&d(v.roughnessMap.channel),anisotropyMapUv:me&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:It&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:dt&&d(v.sheenRoughnessMap.channel),specularMapUv:L&&d(v.specularMap.channel),specularColorMapUv:$&&d(v.specularColorMap.channel),specularIntensityMapUv:ht&&d(v.specularIntensityMap.channel),transmissionMapUv:C&&d(v.transmissionMap.channel),thicknessMapUv:U&&d(v.thicknessMap.channel),alphaMapUv:ct&&d(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ce||He),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Pt||ct),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:gt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:F,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&ke.getTransfer(v.map.colorSpace)===Ke,decodeVideoTextureEmissive:kt&&v.emissiveMap.isVideoTexture===!0&&ke.getTransfer(v.emissiveMap.colorSpace)===Ke,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===en,flipSided:v.side===Yn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Jt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&v.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)S.push(R),S.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=u[v.type],R;if(S){let E=Wi[S];R=uf.clone(E.uniforms)}else R=v.uniforms;return R}function y(v,S){let R=f.get(S);return R!==void 0?++R.usedTimes:(R=new Lg(n,S,v,s),l.push(R),f.set(S,R)),R}function M(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),f.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:b}}function kg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Fg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Pf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,x,p,g){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},n[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=p,_.group=g),t++,_}function c(u,d,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let y=o(u,d,m,x,p,g);m.transmission>0?i.push(y):m.transparent===!0?s.push(y):e.push(y)}function l(u,d,m,x,p,g){let _=o(u,d,m,x,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function f(u,d){e.length>1&&e.sort(u||Fg),i.length>1&&i.sort(d||Pf),s.length>1&&s.sort(d||Pf)}function h(){for(let u=t,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:f}}function Og(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Lf,n.set(i,[a])):s>=r.length?(a=new Lf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Bg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Gt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[t.id]=e,e}}}function zg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Gg=0;function Vg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Hg(n){let t=new Bg,e=zg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new Ae,a=new Ae;function o(l){let f=0,h=0,u=0,d=0,m=0,x=0,p=0,g=0,_=0,y=0,M=0,w=0,b=0,v=0,S=0,R=0;l.sort(Vg);for(let N=0,z=l.length;N<z;N++){let k=l[N],O=k.color,W=k.intensity,at=k.distance,D=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Rs?D=k.shadow.map.texture:D=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)f+=O.r*W,h+=O.g*W,u+=O.b*W;else if(k.isSunLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let j=k.shadow,ot=e.get(k);ot.shadowIntensity=j.intensity,ot.shadowBias=j.bias,ot.shadowNormalBias=j.normalBias,ot.shadowRadius=j.radius,ot.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[m]=ot,i.sunShadowMap[m]=D;let bt=j.getViewportCount();for(let F=0;F<bt;F++)i.sunShadowMatrix[x+F]=j.getMatrix(F),i.sunShadowCascade[x+F]=j._cascadeData[F];x+=bt,m++}i.sun[d]=Q,d++}else if(k.isDirectionalLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let j=k.shadow,ot=e.get(k);ot.shadowIntensity=j.intensity,ot.shadowBias=j.bias,ot.shadowNormalBias=j.normalBias,ot.shadowRadius=j.radius,ot.shadowMapSize=j.mapSize,i.directionalShadow[p]=ot,i.directionalShadowMap[p]=D,i.directionalShadowMatrix[p]=k.shadow.matrix,w++}i.directional[p]=Q,p++}else if(k.isSpotLight){let Q=t.get(k);Q.position.setFromMatrixPosition(k.matrixWorld),Q.color.copy(O).multiplyScalar(W),Q.distance=at,Q.coneCos=Math.cos(k.angle),Q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Q.decay=k.decay,i.spot[_]=Q;let j=k.shadow;if(k.map&&(i.spotLightMap[S]=k.map,S++,j.updateMatrices(k),k.castShadow&&R++),i.spotLightMatrix[_]=j.matrix,k.castShadow){let ot=e.get(k);ot.shadowIntensity=j.intensity,ot.shadowBias=j.bias,ot.shadowNormalBias=j.normalBias,ot.shadowRadius=j.radius,ot.shadowMapSize=j.mapSize,i.spotShadow[_]=ot,i.spotShadowMap[_]=D,v++}_++}else if(k.isRectAreaLight){let Q=t.get(k);Q.color.copy(O).multiplyScalar(W),Q.halfWidth.set(k.width*.5,0,0),Q.halfHeight.set(0,k.height*.5,0),i.rectArea[y]=Q,y++}else if(k.isPointLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),Q.distance=k.distance,Q.decay=k.decay,k.castShadow){let j=k.shadow,ot=e.get(k);ot.shadowIntensity=j.intensity,ot.shadowBias=j.bias,ot.shadowNormalBias=j.normalBias,ot.shadowRadius=j.radius,ot.shadowMapSize=j.mapSize,ot.shadowCameraNear=j.camera.near,ot.shadowCameraFar=j.camera.far,i.pointShadow[g]=ot,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=k.shadow.matrix,b++}i.point[g]=Q,g++}else if(k.isHemisphereLight){let Q=t.get(k);Q.skyColor.copy(k.color).multiplyScalar(W),Q.groundColor.copy(k.groundColor).multiplyScalar(W),i.hemi[M]=Q,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=jt.LTC_FLOAT_1,i.rectAreaLTC2=jt.LTC_FLOAT_2):(i.rectAreaLTC1=jt.LTC_HALF_1,i.rectAreaLTC2=jt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let E=i.hash;(E.sunLength!==d||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==y||E.hemiLength!==M||E.numSunShadows!==m||E.numDirectionalShadows!==w||E.numPointShadows!==b||E.numSpotShadows!==v||E.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=y,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,E.sunLength=d,E.directionalLength=p,E.pointLength=g,E.spotLength=_,E.rectAreaLength=y,E.hemiLength=M,E.numSunShadows=m,E.numDirectionalShadows=w,E.numPointShadows=b,E.numSpotShadows=v,E.numSpotMaps=S,i.version=Gg++)}function c(l,f){let h=0,u=0,d=0,m=0,x=0,p=0,g=f.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let M=l[_];if(M.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(M.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:i}}function Df(n){let t=new Hg(n),e=[],i=[],s=[];function r(h){f.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Wg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Df(n),t.set(s,[o])):r>=a.length?(o=new Df(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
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
}`,Yg=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Kg=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Uf=new Ae,Pa=new Z,Mh=new Z;function Zg(n,t,e){let i=new xs,s=new we,r=new we,a=new Ze,o=new _s,c=new Vo,l={},f=e.maxTextureSize,h={[ws]:Yn,[Yn]:ws,[en]:en},u=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Xg,fragmentShader:qg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new bn;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let g=this.type;this.render=function(b,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Pu&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let R=n.getRenderTarget(),E=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ys),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=g!==this.type;k&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(W=>W.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,W=b.length;O<W;O++){let at=b[O],D=at.shadow;if(D===void 0){be("WebGLShadowMap:",at,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Q=D.getFrameExtents();s.multiply(Q),r.copy(D.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Q.x),s.x=r.x*Q.x,D.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Q.y),s.y=r.y*Q.y,D.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=j,D.map===null||k===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Pr){if(at.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new ii(s.x,s.y,{format:Rs,type:oi,minFilter:pn,magFilter:pn,generateMipmaps:!1}),D.map.texture.name=at.name+".shadowMap",D.map.depthTexture=new ns(s.x,s.y,ai),D.map.depthTexture.name=at.name+".shadowMapDepth",D.map.depthTexture.format=ki,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ln,D.map.depthTexture.magFilter=ln}else at.isPointLight?(D.map=new Da(s.x),D.map.depthTexture=new la(s.x,Ei)):(D.map=new ii(s.x,s.y),D.map.depthTexture=new ns(s.x,s.y,Ei)),D.map.depthTexture.name=at.name+".shadowMap",D.map.depthTexture.format=ki,this.type===qs?(D.map.depthTexture.compareFunction=j?uh:hh,D.map.depthTexture.minFilter=pn,D.map.depthTexture.magFilter=pn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ln,D.map.depthTexture.magFilter=ln);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let ot=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();at.isPointLight!==!0&&D.updateMatrices(at,S);let bt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let F=0;F<ot;F++){let mt=D.getCamera(F);if(at.isPointLight){let P=D.camera,H=D.matrix,q=at.distance||P.far;q!==P.far&&(P.far=q,P.updateProjectionMatrix()),Pa.setFromMatrixPosition(at.matrixWorld),P.position.copy(Pa),Mh.copy(P.position),Mh.add(Yg[F]),P.up.copy(Kg[F]),P.lookAt(Mh),P.updateMatrixWorld(),H.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Uf.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Uf,P.coordinateSystem,P.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,F),n.clear();else{F===0&&(n.setRenderTarget(D.map),n.clear());let P=D.getViewport(F);a.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),z.viewport(a)}i=D.getFrustum(F),M(v,S,mt,at,bt,this.type)}D.isPointLightShadow!==!0&&this.type===Pr&&_(D,S),D.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(R,E,N)};function _(b,v){let S=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new ii(s.x,s.y,{format:Rs,type:oi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,S,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,S,d,x,null)}function y(b,v,S,R){let E=null,N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)E=N;else if(E=S.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=E.uuid,k=v.uuid,O=l[z];O===void 0&&(O={},l[z]=O);let W=O[k];W===void 0&&(W=E.clone(),O[k]=W,v.addEventListener("dispose",w)),E=W}if(E.visible=v.visible,E.wireframe=v.wireframe,R===Pr?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:h[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let z=n.properties.get(E);z.light=S}return E}function M(b,v,S,R,E,N){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Pr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let O=t.update(b),W=b.material;if(Array.isArray(W)){let at=O.groups;for(let D=0,Q=at.length;D<Q;D++){let j=at[D],ot=W[j.materialIndex];if(ot&&ot.visible){let bt=y(b,ot,R,N);b.onBeforeShadow(n,b,v,S,O,bt,j),n.renderBufferDirect(S,null,O,bt,b,j),b.onAfterShadow(n,b,v,S,O,bt,j)}}}else if(W.visible){let at=y(b,W,R,N);b.onBeforeShadow(n,b,v,S,O,at,null),n.renderBufferDirect(S,null,O,at,b,null),b.onAfterShadow(n,b,v,S,O,at,null)}}let k=b.children;for(let O=0,W=k.length;O<W;O++)M(k[O],v,S,R,E,N)}function w(b){b.target.removeEventListener("dispose",w);for(let S in l){let R=l[S],E=b.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function jg(n,t){function e(){let C=!1,U=new Ze,tt=null,ct=new Ze(0,0,0,0);return{setMask:function(_t){tt!==_t&&!C&&(n.colorMask(_t,_t,_t,_t),tt=_t)},setLocked:function(_t){C=_t},setClear:function(_t,Mt,Jt,vt,Bt){Bt===!0&&(_t*=vt,Mt*=vt,Jt*=vt),U.set(_t,Mt,Jt,vt),ct.equals(U)===!1&&(n.clearColor(_t,Mt,Jt,vt),ct.copy(U))},reset:function(){C=!1,tt=null,ct.set(-1,0,0,0)}}}function i(){let C=!1,U=!1,tt=null,ct=null,_t=null;return{setReversed:function(Mt){if(U!==Mt){let Jt=t.get("EXT_clip_control");Mt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),U=Mt;let vt=_t;_t=null,this.setClear(vt)}},getReversed:function(){return U},setTest:function(Mt){Mt?gt(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(Mt){tt!==Mt&&!C&&(n.depthMask(Mt),tt=Mt)},setFunc:function(Mt){if(U&&(Mt=lf[Mt]),ct!==Mt){switch(Mt){case To:n.depthFunc(n.NEVER);break;case Ao:n.depthFunc(n.ALWAYS);break;case Eo:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case Co:n.depthFunc(n.EQUAL);break;case Ro:n.depthFunc(n.GEQUAL);break;case Io:n.depthFunc(n.GREATER);break;case Po:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=Mt}},setLocked:function(Mt){C=Mt},setClear:function(Mt){_t!==Mt&&(_t=Mt,U&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){C=!1,tt=null,ct=null,_t=null,U=!1}}}function s(){let C=!1,U=null,tt=null,ct=null,_t=null,Mt=null,Jt=null,vt=null,Bt=null;return{setTest:function(qt){C||(qt?gt(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(qt){U!==qt&&!C&&(n.stencilMask(qt),U=qt)},setFunc:function(qt,ft,Se){(tt!==qt||ct!==ft||_t!==Se)&&(n.stencilFunc(qt,ft,Se),tt=qt,ct=ft,_t=Se)},setOp:function(qt,ft,Se){(Mt!==qt||Jt!==ft||vt!==Se)&&(n.stencilOp(qt,ft,Se),Mt=qt,Jt=ft,vt=Se)},setLocked:function(qt){C=qt},setClear:function(qt){Bt!==qt&&(n.clearStencil(qt),Bt=qt)},reset:function(){C=!1,U=null,tt=null,ct=null,_t=null,Mt=null,Jt=null,vt=null,Bt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,f={},h={},u={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,y=null,M=null,w=null,b=null,v=null,S=new Gt(0,0,0),R=0,E=!1,N=null,z=null,k=null,O=null,W=null,at=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,Q=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),D=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),D=Q>=2);let ot=null,bt={},F=n.getParameter(n.SCISSOR_BOX),mt=n.getParameter(n.VIEWPORT),P=new Ze().fromArray(F),H=new Ze().fromArray(mt);function q(C,U,tt,ct){let _t=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(C,Mt),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<tt;Jt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(U,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(U+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return Mt}let At={};At[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(n.DEPTH_TEST),a.setFunc(Mr),ce(!1),Ue(ql),gt(n.CULL_FACE),xe(Ys);function gt(C){f[C]!==!0&&(n.enable(C),f[C]=!0)}function Et(C){f[C]!==!1&&(n.disable(C),f[C]=!1)}function ee(C,U){return C===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===U&&u[n.READ_FRAMEBUFFER]===U?!1:(n.bindFramebuffer(n.FRAMEBUFFER,U),u[n.DRAW_FRAMEBUFFER]=U,u[n.READ_FRAMEBUFFER]=U,!0):u[C]===U?!1:(n.bindFramebuffer(C,U),u[C]=U,!0)}function Pt(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),u[C]||null}function $t(C,U){let tt=m,ct=!1;if(C){tt=d.get(U),tt===void 0&&(tt=[],d.set(U,tt));let _t=C.textures;if(tt.length!==_t.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Jt=_t.length;Mt<Jt;Mt++)tt[Mt]=n.COLOR_ATTACHMENT0+Mt;tt.length=_t.length,ct=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,ct=!0);ct&&n.drawBuffers(tt)}function Ht(C){return x!==C?(n.useProgram(C),x=C,!0):!1}let Ct={[ri]:n.FUNC_ADD,[Lu]:n.FUNC_SUBTRACT,[Du]:n.FUNC_REVERSE_SUBTRACT};Ct[Uu]=n.MIN,Ct[Nu]=n.MAX;let Wt={[Es]:n.ZERO,[zi]:n.ONE,[ku]:n.SRC_COLOR,[Zl]:n.SRC_ALPHA,[Vu]:n.SRC_ALPHA_SATURATE,[zu]:n.DST_COLOR,[Ou]:n.DST_ALPHA,[Fu]:n.ONE_MINUS_SRC_COLOR,[va]:n.ONE_MINUS_SRC_ALPHA,[Gu]:n.ONE_MINUS_DST_COLOR,[Bu]:n.ONE_MINUS_DST_ALPHA,[Hu]:n.CONSTANT_COLOR,[Wu]:n.ONE_MINUS_CONSTANT_COLOR,[Xu]:n.CONSTANT_ALPHA,[qu]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(C,U,tt,ct,_t,Mt,Jt,vt,Bt,qt){if(C===Ys){p===!0&&(Et(n.BLEND),p=!1);return}if(p===!1&&(gt(n.BLEND),p=!0),C!==As){if(C!==g||qt!==E){if((_!==ri||w!==ri)&&(n.blendEquation(n.FUNC_ADD),_=ri,w=ri),qt)switch(C){case Ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xa:n.blendFunc(n.ONE,n.ONE);break;case Yl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ye("WebGLState: Invalid blending: ",C);break}else switch(C){case Ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yl:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",C);break}y=null,M=null,b=null,v=null,S.set(0,0,0),R=0,g=C,E=qt}return}_t=_t||U,Mt=Mt||tt,Jt=Jt||ct,(U!==_||_t!==w)&&(n.blendEquationSeparate(Ct[U],Ct[_t]),_=U,w=_t),(tt!==y||ct!==M||Mt!==b||Jt!==v)&&(n.blendFuncSeparate(Wt[tt],Wt[ct],Wt[Mt],Wt[Jt]),y=tt,M=ct,b=Mt,v=Jt),(vt.equals(S)===!1||Bt!==R)&&(n.blendColor(vt.r,vt.g,vt.b,Bt),S.copy(vt),R=Bt),g=C,E=!1}function Xt(C,U){C.side===en?Et(n.CULL_FACE):gt(n.CULL_FACE);let tt=C.side===Yn;U&&(tt=!tt),ce(tt),C.blending===Ts&&C.transparent===!1?xe(Ys):xe(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ct=C.stencilWrite;o.setTest(ct),ct&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ye(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(C){N!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),N=C)}function Ue(C){C!==Ru?(gt(n.CULL_FACE),C!==z&&(C===ql?n.cullFace(n.BACK):C===Iu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),z=C}function kt(C){C!==k&&(D&&n.lineWidth(C),k=C)}function Ye(C,U,tt){C?(gt(n.POLYGON_OFFSET_FILL),(O!==U||W!==tt)&&(O=U,W=tt,a.getReversed()&&(U=-U,tt=-tt),n.polygonOffset(U,tt))):Et(n.POLYGON_OFFSET_FILL)}function gn(C){C?gt(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function He(C){C===void 0&&(C=n.TEXTURE0+at-1),ot!==C&&(n.activeTexture(C),ot=C)}function X(C,U,tt){tt===void 0&&(ot===null?tt=n.TEXTURE0+at-1:tt=ot);let ct=bt[tt];ct===void 0&&(ct={type:void 0,texture:void 0},bt[tt]=ct),(ct.type!==C||ct.texture!==U)&&(ot!==tt&&(n.activeTexture(tt),ot=tt),n.bindTexture(C,U||At[C]),ct.type=C,ct.texture=U)}function We(){let C=bt[ot];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Le(){try{n.compressedTexImage2D(...arguments)}catch(C){ye("WebGLState:",C)}}function Ge(){try{n.compressedTexImage3D(...arguments)}catch(C){ye("WebGLState:",C)}}function Lt(){try{n.texSubImage2D(...arguments)}catch(C){ye("WebGLState:",C)}}function tn(){try{n.texSubImage3D(...arguments)}catch(C){ye("WebGLState:",C)}}function ue(){try{n.compressedTexSubImage2D(...arguments)}catch(C){ye("WebGLState:",C)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(C){ye("WebGLState:",C)}}function I(){try{n.texStorage2D(...arguments)}catch(C){ye("WebGLState:",C)}}function T(){try{n.texStorage3D(...arguments)}catch(C){ye("WebGLState:",C)}}function et(){try{n.texImage2D(...arguments)}catch(C){ye("WebGLState:",C)}}function St(){try{n.texImage3D(...arguments)}catch(C){ye("WebGLState:",C)}}function xt(C){return h[C]!==void 0?h[C]:n.getParameter(C)}function It(C,U){h[C]!==U&&(n.pixelStorei(C,U),h[C]=U)}function Dt(C){P.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),P.copy(C))}function dt(C){H.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),H.copy(C))}function L(C,U){let tt=l.get(U);tt===void 0&&(tt=new WeakMap,l.set(U,tt));let ct=tt.get(C);ct===void 0&&(ct=n.getUniformBlockIndex(U,C.name),n.uniformBlockBinding(U,ct,ct),tt.set(C,ct))}function $(C,U,tt){let _t=l.get(U).get(C);c[_t]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,_t,tt),c[_t]=tt)}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},h={},ot=null,bt={},u={},c={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,y=null,M=null,w=null,b=null,v=null,S=new Gt(0,0,0),R=0,E=!1,N=null,z=null,k=null,O=null,W=null,P.set(0,0,n.canvas.width,n.canvas.height),H.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Et,bindFramebuffer:ee,getBoundFramebuffer:Pt,drawBuffers:$t,useProgram:Ht,setBlending:xe,setMaterial:Xt,setFlipSided:ce,setCullFace:Ue,setLineWidth:kt,setPolygonOffset:Ye,setScissorTest:gn,activeTexture:He,bindTexture:X,unbindTexture:We,compressedTexImage2D:Le,compressedTexImage3D:Ge,texImage2D:et,texImage3D:St,pixelStorei:It,getParameter:xt,updateUBOMapping:L,uniformBlockBinding:$,texStorage2D:I,texStorage3D:T,texSubImage2D:Lt,texSubImage3D:tn,compressedTexSubImage2D:ue,compressedTexSubImage3D:me,scissor:Dt,viewport:dt,reset:ht}}function Jg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new we,f=new WeakMap,h=new Set,u,d=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return p?new OffscreenCanvas(I,T):ia("canvas")}function _(I,T,et){let St=1,xt=me(I);if((xt.width>et||xt.height>et)&&(St=et/Math.max(xt.width,xt.height)),St<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let It=Math.floor(St*xt.width),Dt=Math.floor(St*xt.height);u===void 0&&(u=g(It,Dt));let dt=T?g(It,Dt):u;return dt.width=It,dt.height=Dt,dt.getContext("2d").drawImage(I,0,0,It,Dt),be("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+It+"x"+Dt+")."),dt}else return"data"in I&&be("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),I;return I}function y(I){return I.type===ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,T,et,St,xt,It=!1){if(I!==null){if(n[I]!==void 0)return n[I];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Dt;St&&(Dt=t.get("EXT_texture_norm16"),Dt||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=T;if(T===n.RED&&(et===n.FLOAT&&(dt=n.R32F),et===n.HALF_FLOAT&&(dt=n.R16F),et===n.UNSIGNED_BYTE&&(dt=n.R8),et===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.R16_EXT),et===n.SHORT&&Dt&&(dt=Dt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.R8UI),et===n.UNSIGNED_SHORT&&(dt=n.R16UI),et===n.UNSIGNED_INT&&(dt=n.R32UI),et===n.BYTE&&(dt=n.R8I),et===n.SHORT&&(dt=n.R16I),et===n.INT&&(dt=n.R32I)),T===n.RG&&(et===n.FLOAT&&(dt=n.RG32F),et===n.HALF_FLOAT&&(dt=n.RG16F),et===n.UNSIGNED_BYTE&&(dt=n.RG8),et===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RG16_EXT),et===n.SHORT&&Dt&&(dt=Dt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RG8UI),et===n.UNSIGNED_SHORT&&(dt=n.RG16UI),et===n.UNSIGNED_INT&&(dt=n.RG32UI),et===n.BYTE&&(dt=n.RG8I),et===n.SHORT&&(dt=n.RG16I),et===n.INT&&(dt=n.RG32I)),T===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),et===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),et===n.UNSIGNED_INT&&(dt=n.RGB32UI),et===n.BYTE&&(dt=n.RGB8I),et===n.SHORT&&(dt=n.RGB16I),et===n.INT&&(dt=n.RGB32I)),T===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),et===n.UNSIGNED_INT&&(dt=n.RGBA32UI),et===n.BYTE&&(dt=n.RGBA8I),et===n.SHORT&&(dt=n.RGBA16I),et===n.INT&&(dt=n.RGBA32I)),T===n.RGB&&(et===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RGB16_EXT),et===n.SHORT&&Dt&&(dt=Dt.RGB16_SNORM_EXT),et===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),et===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),T===n.RGBA){let L=It?na:ke.getTransfer(xt);et===n.FLOAT&&(dt=n.RGBA32F),et===n.HALF_FLOAT&&(dt=n.RGBA16F),et===n.UNSIGNED_BYTE&&(dt=L===Ke?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RGBA16_EXT),et===n.SHORT&&Dt&&(dt=Dt.RGBA16_SNORM_EXT),et===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function v(I,T){let et;return I?T===null||T===Ei||T===Ks?et=n.DEPTH24_STENCIL8:T===ai?et=n.DEPTH32F_STENCIL8:T===Lr&&(et=n.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===Ks?et=n.DEPTH_COMPONENT24:T===ai?et=n.DEPTH_COMPONENT32F:T===Lr&&(et=n.DEPTH_COMPONENT16),et}function S(I,T){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==ln&&I.minFilter!==pn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);i.get(I).__ref=T,m.add(T),x.register(I,T,T)}function E(I){let T=i.get(I).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function N(I){k(I.target)}function z(I){O(I.target)}function k(I){I.removeEventListener("dispose",N),E(I),at(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&h.delete(I)}function O(I){I.removeEventListener("dispose",z),E(I),Q(I)}function W(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):k(T))}m.clear(),h.clear()}function at(I){let T=i.get(I);if(T.__webglInit===void 0)return;let et=I.source,St=d.get(et);if(St){let xt=St[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&D(I),Object.keys(St).length===0&&d.delete(et)}i.remove(I)}function D(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let et=I.source,St=d.get(et);delete St[T.__cacheKey],a.memory.textures--}function Q(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let et=I.depthTexture;if(et&&et.renderTarget===I&&k(et),I.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(T.__webglFramebuffer[xt]))for(let It=0;It<T.__webglFramebuffer[xt].length;It++)n.deleteFramebuffer(T.__webglFramebuffer[xt][It]);else n.deleteFramebuffer(T.__webglFramebuffer[xt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[xt])}else{if(Array.isArray(T.__webglFramebuffer))for(let xt=0;xt<T.__webglFramebuffer.length;xt++)n.deleteFramebuffer(T.__webglFramebuffer[xt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xt=0;xt<T.__webglColorRenderbuffer.length;xt++)T.__webglColorRenderbuffer[xt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[xt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let St=I.textures;for(let xt=0,It=St.length;xt<It;xt++){let Dt=i.get(St[xt]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),a.memory.textures--),i.remove(St[xt])}i.remove(I)}let j=0;function ot(){j=0}function bt(){return j}function F(I){j=I}function mt(){let I=j;return I>=s.maxTextures&&be("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,I}function P(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function H(I,T){let et=i.get(I);if(I.isVideoTexture&&tn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&et.__version!==I.version){let St=I.image;if(St===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(et,I,T);return}}else I.isExternalTexture&&(et.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+T)}function q(I,T){let et=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&et.__version!==I.version){xe(et,I,T);return}else I.isExternalTexture&&(et.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+T)}function At(I,T){let et=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&et.__version!==I.version){xe(et,I,T);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+T)}function gt(I,T){let et=i.get(I);if(I.version>0&&et.__version!==I.version){Xt(et,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+T)}let Et={[Ni]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Lo]:n.MIRRORED_REPEAT},ee={[ln]:n.NEAREST,[ec]:n.NEAREST_MIPMAP_NEAREST,[ih]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Zu]:n.LINEAR_MIPMAP_NEAREST,[Ln]:n.LINEAR_MIPMAP_LINEAR},Pt={[Qu]:n.NEVER,[fh]:n.ALWAYS,[tf]:n.LESS,[hh]:n.LEQUAL,[ef]:n.EQUAL,[uh]:n.GEQUAL,[nf]:n.GREATER,[sf]:n.NOTEQUAL};function $t(I,T){let et=T.magFilter,St=T.minFilter;if(T.type===ai&&T.format!==ki&&T.format!==Vi&&t.has("OES_texture_float_linear")===!1&&((et!==ln||St!==ln&&St!==ec)&&Ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=ln,St=St!==ln&&St!==pn&&T.mipmaps.length>0?ec:ln),n.texParameteri(I,n.TEXTURE_WRAP_S,Et[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Et[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Et[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ee[et]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ee[St]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==ih&&T.minFilter!==Ln||T.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ht(I,T){let et=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",N),R(T));let St=T.source,xt=d.get(St);xt===void 0&&(xt={},d.set(St,xt));let It=P(T);if(It!==I.__cacheKey){xt[It]===void 0&&(xt[It]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,et=!0),xt[It].usedTimes++;let Dt=xt[I.__cacheKey];Dt!==void 0&&(xt[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&D(T)),I.__cacheKey=It,I.__webglTexture=xt[It].texture}return et}function Ct(I,T,et){return Math.floor(Math.floor(I/et)/T)}function Wt(I,T,et,St){let It=I.updateRanges;if(It.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,et,St,T.data);else{It.sort((ht,C)=>ht.start-C.start);let Dt=0;for(let ht=1;ht<It.length;ht++){let C=It[Dt],U=It[ht],tt=C.start+C.count,ct=Ct(U.start,T.width,4),_t=Ct(C.start,T.width,4);U.start<=tt+1&&ct===_t&&Ct(U.start+U.count-1,T.width,4)===ct?C.count=Math.max(C.count,U.start+U.count-C.start):(++Dt,It[Dt]=U)}It.length=Dt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),L=e.getParameter(n.UNPACK_SKIP_PIXELS),$=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ht=0,C=It.length;ht<C;ht++){let U=It[ht],tt=Math.floor(U.start/4),ct=Math.ceil(U.count/4),_t=tt%T.width,Mt=Math.floor(tt/T.width),Jt=ct,vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(n.TEXTURE_2D,0,_t,Mt,Jt,vt,et,St,T.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,L),e.pixelStorei(n.UNPACK_SKIP_ROWS,$)}}function xe(I,T,et){let St=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(St=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(St=n.TEXTURE_3D);let xt=Ht(I,T),It=T.source;e.bindTexture(St,I.__webglTexture,n.TEXTURE0+et);let Dt=i.get(It);if(It.version!==Dt.__version||xt===!0){if(e.activeTexture(n.TEXTURE0+et),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let vt=ke.getPrimaries(ke.workingColorSpace),Bt=T.colorSpace===Qn?null:ke.getPrimaries(T.colorSpace),qt=T.colorSpace===Qn||vt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let L=_(T.image,!1,s.maxTextureSize);L=ue(T,L);let $=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),C=b(T.internalFormat,$,ht,T.normalized,T.colorSpace,T.isVideoTexture);$t(St,T);let U,tt=T.mipmaps,ct=T.isVideoTexture!==!0,_t=Dt.__version===void 0||xt===!0,Mt=It.dataReady,Jt=S(T,L);if(T.isDepthTexture)C=v(T.format===Vi,T.type),_t&&(ct?e.texStorage2D(n.TEXTURE_2D,1,C,L.width,L.height):e.texImage2D(n.TEXTURE_2D,0,C,L.width,L.height,0,$,ht,null));else if(T.isDataTexture)if(tt.length>0){ct&&_t&&e.texStorage2D(n.TEXTURE_2D,Jt,C,tt[0].width,tt[0].height);for(let vt=0,Bt=tt.length;vt<Bt;vt++)U=tt[vt],ct?Mt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,U.width,U.height,$,ht,U.data):e.texImage2D(n.TEXTURE_2D,vt,C,U.width,U.height,0,$,ht,U.data);T.generateMipmaps=!1}else ct?(_t&&e.texStorage2D(n.TEXTURE_2D,Jt,C,L.width,L.height),Mt&&Wt(T,L,$,ht)):e.texImage2D(n.TEXTURE_2D,0,C,L.width,L.height,0,$,ht,L.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ct&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,C,tt[0].width,tt[0].height,L.depth);for(let vt=0,Bt=tt.length;vt<Bt;vt++)if(U=tt[vt],T.format!==Dn)if($!==null)if(ct){if(Mt)if(T.layerUpdates.size>0){let qt=_h(U.width,U.height,T.format,T.type);for(let ft of T.layerUpdates){let Se=U.data.subarray(ft*qt/U.data.BYTES_PER_ELEMENT,(ft+1)*qt/U.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,ft,U.width,U.height,1,$,Se)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,U.width,U.height,L.depth,$,U.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,C,U.width,U.height,L.depth,0,U.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,U.width,U.height,L.depth,$,ht,U.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,C,U.width,U.height,L.depth,0,$,ht,U.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ct&&_t&&e.texStorage2D(n.TEXTURE_2D,Jt,C,tt[0].width,tt[0].height);for(let vt=0,Bt=tt.length;vt<Bt;vt++)U=tt[vt],T.format!==Dn?$!==null?ct?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,U.width,U.height,$,U.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,C,U.width,U.height,0,U.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Mt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,U.width,U.height,$,ht,U.data):e.texImage2D(n.TEXTURE_2D,vt,C,U.width,U.height,0,$,ht,U.data)}else if(T.isDataArrayTexture)if(ct){if(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,C,L.width,L.height,L.depth),Mt)if(T.layerUpdates.size>0){let vt=_h(L.width,L.height,T.format,T.type);for(let Bt of T.layerUpdates){let qt=L.data.subarray(Bt*vt/L.data.BYTES_PER_ELEMENT,(Bt+1)*vt/L.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Bt,L.width,L.height,1,$,ht,qt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,$,ht,L.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,L.width,L.height,L.depth,0,$,ht,L.data);else if(T.isData3DTexture)ct?(_t&&e.texStorage3D(n.TEXTURE_3D,Jt,C,L.width,L.height,L.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,$,ht,L.data)):e.texImage3D(n.TEXTURE_3D,0,C,L.width,L.height,L.depth,0,$,ht,L.data);else if(T.isFramebufferTexture){if(_t)if(ct)e.texStorage2D(n.TEXTURE_2D,Jt,C,L.width,L.height);else{let vt=L.width,Bt=L.height;for(let qt=0;qt<Jt;qt++)e.texImage2D(n.TEXTURE_2D,qt,C,vt,Bt,0,$,ht,null),vt>>=1,Bt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let vt=n.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),L.hasAttribute("drawable")||L.setAttribute("drawable",""),L.parentNode!==vt){vt.appendChild(L),h.add(T),vt.onpaint=Se=>{let Oe=Se.changedElements;for(let Y of h)Oe.includes(Y.image)&&(Y.needsUpdate=!0)},vt.requestPaint();return}let Bt;try{Bt=vt.getElementImageDefaultSize(L)}catch(Se){if(Se.name!=="InvalidStateError")throw Se;vt.requestPaint();return}let qt=Math.ceil(Bt.width),ft=Math.ceil(Bt.height);if(qt===0||ft===0)return;(_t||I.__width!==qt||I.__height!==ft)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,qt,ft,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=qt,I.__height=ft),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,L,{width:qt,height:ft}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(tt.length>0){if(ct&&_t){let vt=me(tt[0]);e.texStorage2D(n.TEXTURE_2D,Jt,C,vt.width,vt.height)}for(let vt=0,Bt=tt.length;vt<Bt;vt++)U=tt[vt],ct?Mt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,$,ht,U):e.texImage2D(n.TEXTURE_2D,vt,C,$,ht,U);T.generateMipmaps=!1}else if(ct){if(_t){let vt=me(L);e.texStorage2D(n.TEXTURE_2D,Jt,C,vt.width,vt.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$,ht,L)}else e.texImage2D(n.TEXTURE_2D,0,C,$,ht,L);y(T)&&T.mipmapsAutoUpdate===!0&&M(St),Dt.__version=It.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Xt(I,T,et){if(T.image.length!==6)return;let St=Ht(I,T),xt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+et);let It=i.get(xt);if(xt.version!==It.__version||St===!0){e.activeTexture(n.TEXTURE0+et);let Dt=ke.getPrimaries(ke.workingColorSpace),dt=T.colorSpace===Qn?null:ke.getPrimaries(T.colorSpace),L=T.colorSpace===Qn||Dt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let $=T.isCompressedTexture||T.image[0].isCompressedTexture,ht=T.image[0]&&T.image[0].isDataTexture,C=[];for(let ft=0;ft<6;ft++)!$&&!ht?C[ft]=_(T.image[ft],!0,s.maxCubemapSize):C[ft]=ht?T.image[ft].image:T.image[ft],C[ft]=ue(T,C[ft]);let U=C[0],tt=r.convert(T.format,T.colorSpace),ct=r.convert(T.type),_t=b(T.internalFormat,tt,ct,T.normalized,T.colorSpace),Mt=T.isVideoTexture!==!0,Jt=It.__version===void 0||St===!0,vt=xt.dataReady,Bt=S(T,U);$t(n.TEXTURE_CUBE_MAP,T);let qt;if(T.isDepthTexture){if(_t=v(T.format===Vi,T.type),Jt)if(Mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,_t,U.width,U.height);else for(let ft=0;ft<6;ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,_t,U.width,U.height,0,tt,ct,null)}else if($){Mt&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,_t,U.width,U.height);for(let ft=0;ft<6;ft++){qt=C[ft].mipmaps;for(let Se=0;Se<qt.length;Se++){let Oe=qt[Se];T.format!==Dn?tt!==null?Mt?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Se,0,0,Oe.width,Oe.height,tt,Oe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Se,_t,Oe.width,Oe.height,0,Oe.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Se,0,0,Oe.width,Oe.height,tt,ct,Oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Se,_t,Oe.width,Oe.height,0,tt,ct,Oe.data)}}}else{if(qt=T.mipmaps,Mt&&Jt){qt.length>0&&Bt++;let ft=me(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,_t,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(ht){Mt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,C[ft].width,C[ft].height,tt,ct,C[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,_t,C[ft].width,C[ft].height,0,tt,ct,C[ft].data);for(let Se=0;Se<qt.length;Se++){let Y=qt[Se].image[ft].image;Mt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Se+1,0,0,Y.width,Y.height,tt,ct,Y.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Se+1,_t,Y.width,Y.height,0,tt,ct,Y.data)}}else{Mt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,tt,ct,C[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,_t,tt,ct,C[ft]);for(let Se=0;Se<qt.length;Se++){let Oe=qt[Se];Mt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Se+1,0,0,tt,ct,Oe.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Se+1,_t,tt,ct,Oe.image[ft])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),It.__version=xt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ce(I,T,et,St,xt,It){let Dt=r.convert(et.format,et.colorSpace),dt=r.convert(et.type),L=b(et.internalFormat,Dt,dt,et.normalized,et.colorSpace),$=i.get(T),ht=i.get(et);if(ht.__renderTarget=T,!$.__hasExternalTextures){let C=Math.max(1,T.width>>It),U=Math.max(1,T.height>>It);xt===n.TEXTURE_3D||xt===n.TEXTURE_2D_ARRAY?e.texImage3D(xt,It,L,C,U,T.depth,0,Dt,dt,null):e.texImage2D(xt,It,L,C,U,0,Dt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Lt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,xt,ht.__webglTexture,0,Ge(T)):(xt===n.TEXTURE_2D||xt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,St,xt,ht.__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(I,T,et){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let St=T.depthTexture,xt=St&&St.isDepthTexture?St.type:null,It=v(T.stencilBuffer,xt),Dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Lt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(T),It,T.width,T.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(T),It,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,It,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,I)}else{let St=T.textures;for(let xt=0;xt<St.length;xt++){let It=St[xt],Dt=r.convert(It.format,It.colorSpace),dt=r.convert(It.type),L=b(It.internalFormat,Dt,dt,It.normalized,It.colorSpace);Lt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(T),L,T.width,T.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(T),L,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,L,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(I,T,et){let St=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=i.get(T.depthTexture);xt.__renderTarget=T;let It=St?T.depthTexture.image[0]:T.depthTexture.image;(!xt.__webglTexture||It.width!==T.width||It.height!==T.height)&&(It.width=T.width,It.height=T.height,T.depthTexture.needsUpdate=!0),St?gt(T.depthTexture,0):H(T.depthTexture,0);let Dt=xt.__webglTexture,dt=Ge(T),L=St?n.TEXTURE_CUBE_MAP_POSITIVE_X+et:n.TEXTURE_2D,$=T.depthTexture.format===Vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ki)Lt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,L,Dt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,$,L,Dt,0);else if(T.depthTexture.format===Vi)Lt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,L,Dt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,$,L,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(I){let T=i.get(I),et=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let St=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),St){let xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,St.removeEventListener("dispose",xt)};St.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=St}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(et)for(let St=0;St<6;St++)kt(T.__webglFramebuffer[St],I,St);else I.texture.mipmaps.length>0?kt(T.__webglFramebuffer[0],I,0):kt(T.__webglFramebuffer,I,0);else if(et){T.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[St]),T.__webglDepthbuffer[St]===void 0)T.__webglDepthbuffer[St]=n.createRenderbuffer(),Ue(T.__webglDepthbuffer[St],I,!1);else{let xt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=T.__webglDepthbuffer[St];n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,It)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ue(T.__webglDepthbuffer,I,!1);else{let xt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,It)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function gn(I,T,et){let St=i.get(I);T!==void 0&&ce(St.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&Ye(I)}function He(I){let T=I.texture,et=i.get(I),St=i.get(T);I.addEventListener("dispose",z),R(I);let xt=I.textures,It=I.isWebGLCubeRenderTarget===!0,Dt=xt.length>1;if(Dt||(St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture()),St.__version=T.version,a.memory.textures++),It){et.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0){et.__webglFramebuffer[dt]=[];for(let L=0;L<T.mipmaps.length;L++)et.__webglFramebuffer[dt][L]=n.createFramebuffer()}else et.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){et.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)et.__webglFramebuffer[dt]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let dt=0,L=xt.length;dt<L;dt++){let $=i.get(xt[dt]);$.__webglTexture===void 0&&($.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Lt(I)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let dt=0;dt<xt.length;dt++){let L=xt[dt];et.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[dt]);let $=r.convert(L.format,L.colorSpace),ht=r.convert(L.type),C=b(L.internalFormat,$,ht,L.normalized,L.colorSpace,I.isXRRenderTarget===!0),U=Ge(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,U,C,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,et.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(et.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,St.__webglTexture),$t(n.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0)for(let L=0;L<T.mipmaps.length;L++)ce(et.__webglFramebuffer[dt][L],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,L);else ce(et.__webglFramebuffer[dt],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);y(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let dt=0,L=xt.length;dt<L;dt++){let $=xt[dt],ht=i.get($),C=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(C=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,ht.__webglTexture),$t(C,$),ce(et.__webglFramebuffer,I,$,n.COLOR_ATTACHMENT0+dt,C,0),y($)&&M(C)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,St.__webglTexture),$t(dt,T),T.mipmaps.length>0)for(let L=0;L<T.mipmaps.length;L++)ce(et.__webglFramebuffer[L],I,T,n.COLOR_ATTACHMENT0,dt,L);else ce(et.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,dt,0);y(T)?M(dt):T.mipmaps.length>0&&n.texParameteri(dt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Ye(I)}function X(I){let T=I.textures;for(let et=0,St=T.length;et<St;et++){let xt=T[et];if(y(xt)&&xt.mipmapsAutoUpdate===!0){let It=w(I),Dt=i.get(xt).__webglTexture;e.bindTexture(It,Dt),M(It),e.unbindTexture()}}}let We=[];function Le(I){if(I.samples>0){if(Lt(I)===!1){let T=I.textures,et=I.width,St=I.height,xt=n.COLOR_BUFFER_BIT,It=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(I),dt=T.length>1;if(dt)for(let $=0;$<T.length;$++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let $=0;$<T.length;$++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(xt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(xt|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[$]);let ht=i.get(T[$]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,et,St,0,0,et,St,xt,n.NEAREST),c===!0&&(We.length=0,We.push(n.COLOR_ATTACHMENT0+$),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&We.push(It),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let $=0;$<T.length;$++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[$]);let ht=i.get(T[$]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ge(I){return Math.min(s.maxSamples,I.samples)}function Lt(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function tn(I){let T=a.render.frame;f.get(I)!==T&&(f.set(I,T),I.update())}function ue(I,T){let et=I.colorSpace,St=I.format,xt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||et!==ea&&et!==Qn&&(ke.getTransfer(et)===Ke?(St!==Dn||xt!==$n)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",et)),T}function me(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=mt,this.resetTextureUnits=ot,this.getTextureUnits=bt,this.setTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=q,this.setTexture3D=At,this.setTextureCube=gt,this.rebindTextures=gn,this.setupRenderTarget=He,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Lt,this.dispose=W}function $g(n,t){function e(i,s=Qn){let r,a=ke.getTransfer(s);if(i===$n)return n.UNSIGNED_BYTE;if(i===ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sh)return n.BYTE;if(i===rh)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===nc)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===oi)return n.HALF_FLOAT;if(i===ch)return n.ALPHA;if(i===lh)return n.RGB;if(i===Dn)return n.RGBA;if(i===ki)return n.DEPTH_COMPONENT;if(i===Vi)return n.DEPTH_STENCIL;if(i===rc)return n.RED;if(i===ac)return n.RED_INTEGER;if(i===Rs)return n.RG;if(i===oc)return n.RG_INTEGER;if(i===cc)return n.RGBA_INTEGER;if(i===ba||i===Sa||i===wa||i===Ta)if(a===Ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lc||i===hc||i===uc||i===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dc||i===pc||i===mc||i===gc||i===xc||i===Aa||i===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dc||i===pc)return a===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===gc)return r.COMPRESSED_R11_EAC;if(i===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Aa)return r.COMPRESSED_RG11_EAC;if(i===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_c||i===yc||i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===Ac||i===Ec||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_c)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ec)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ic)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dc||i===Uc||i===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Dc)return a===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kc||i===Fc||i===Ea||i===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Jn({vertexShader:Qg,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends Fi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new Rh,g={},_=e.getContextAttributes(),y=null,M=null,w=[],b=[],v=new we,S=null,R=null,E=new Mn;E.viewport=new Ze;let N=new Mn;N.viewport=new Ze;let z=[E,N],k=new Qo,O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let H=w[P];return H===void 0&&(H=new Ar,w[P]=H),H.getTargetRaySpace()},this.getControllerGrip=function(P){let H=w[P];return H===void 0&&(H=new Ar,w[P]=H),H.getGripSpace()},this.getHand=function(P){let H=w[P];return H===void 0&&(H=new Ar,w[P]=H),H.getHandSpace()};function at(P){let H=b.indexOf(P.inputSource);if(H===-1)return;let q=w[H];q!==void 0&&(q.update(P.inputSource,P.frame,l||a),q.dispatchEvent({type:P.type,data:P.inputSource}))}function D(){s.removeEventListener("select",at),s.removeEventListener("selectstart",at),s.removeEventListener("selectend",at),s.removeEventListener("squeeze",at),s.removeEventListener("squeezestart",at),s.removeEventListener("squeezeend",at),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",Q);for(let P=0;P<w.length;P++){let H=b[P];H!==null&&(b[P]=null,w[P].disconnect(H))}O=null,W=null,p.reset();for(let P in g)delete g[P];if(t.setRenderTarget(y),d=null,u=null,h=null,s=null,M=null,mt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),R!==null){let P=R.camera;P.fov=R.fov,P.zoom=R.zoom,P.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,i.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,i.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(P){l=P},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",at),s.addEventListener("selectstart",at),s.addEventListener("selectend",at),s.addEventListener("squeeze",at),s.addEventListener("squeezestart",at),s.addEventListener("squeezeend",at),s.addEventListener("end",D),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,At=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=_.stencil?Vi:ki,At=_.stencil?Ks:Ei);let Et={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Et),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ii(u.textureWidth,u.textureHeight,{format:Dn,type:$n,depthTexture:new ns(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ii(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(P){for(let H=0;H<P.removed.length;H++){let q=P.removed[H],At=b.indexOf(q);At>=0&&(b[At]=null,w[At].disconnect(q))}for(let H=0;H<P.added.length;H++){let q=P.added[H],At=b.indexOf(q);if(At===-1){for(let Et=0;Et<w.length;Et++)if(Et>=b.length){b.push(q),At=Et;break}else if(b[Et]===null){b[Et]=q,At=Et;break}if(At===-1)break}let gt=w[At];gt&&gt.connect(q)}}function j(P,H){H===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(H.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let H=P.near,q=P.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(q=p.depthFar)),k.near=N.near=E.near=H,k.far=N.far=E.far=q,(O!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),O=k.near,W=k.far),k.layers.mask=P.layers.mask|6,E.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let At=P.parent,gt=k.cameras;j(k,At);for(let Et=0;Et<gt.length;Et++)j(gt[Et],At);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&P.isPerspectiveCamera&&(R={camera:P,fov:P.fov,zoom:P.zoom}),ot(P,k,At)};function ot(P,H,q){q===null?P.matrix.copy(H.matrixWorld):(P.matrix.copy(q.matrixWorld),P.matrix.invert(),P.matrix.multiply(H.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(H.projectionMatrix),P.projectionMatrixInverse.copy(H.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Uo*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(P){c=P,u!==null&&(u.fixedFoveation=P),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=P)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(P){return g[P]};let bt=null;function F(P,H){if(f=H.getViewerPose(l||a),m=H,f!==null){let q=f.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let At=!1;q.length!==k.cameras.length&&(k.cameras.length=0,At=!0);for(let Pt=0;Pt<q.length;Pt++){let $t=q[Pt],Ht=null;if(d!==null)Ht=d.getViewport($t);else{let Wt=h.getViewSubImage(u,$t);Ht=Wt.viewport,Pt===0&&(t.setRenderTargetTextures(M,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(M))}let Ct=z[Pt];Ct===void 0&&(Ct=new Mn,Ct.layers.enable(Pt),Ct.viewport=new Ze,z[Pt]=Ct),Ct.matrix.fromArray($t.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray($t.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Pt===0&&(k.matrix.copy(Ct.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),At===!0&&k.cameras.push(Ct)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Pt=h.getDepthInformation(q[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,s.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let Pt=0;Pt<q.length;Pt++){let $t=q[Pt].camera;if($t){let Ht=g[$t];Ht||(Ht=new ha,g[$t]=Ht);let Ct=h.getCameraImage($t);Ht.sourceTexture=Ct}}}}for(let q=0;q<w.length;q++){let At=b[q],gt=w[q];At!==null&&gt!==void 0&&gt.update(At,H,l||a)}bt&&bt(P,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),m=null}let mt=new Nf;mt.setAnimationLoop(F),this.setAnimationLoop=function(P){bt=P},this.dispose=function(){}}},ex=new Ae,Xf=new Me;Xf.set(-1,0,0,0,1,0,0,0,1);function nx(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,gh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),f(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,_,y):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Yn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Yn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(ex.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Xf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,_,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function f(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ix(n,t,e,i){let s={},r={};function a(_,y){let M=y.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(m(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",p));let w=y.program;i.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let y=n.createBuffer(),M=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function l(_){let y=s[_.id],M=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,v=M.length;b<v;b++){let S=M[b];if(Array.isArray(S))for(let R=0,E=S.length;R<E;R++)f(S[R],b,R,w);else f(S,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,y,M,w){if(u(_,y,M,w)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let R=0;R<v.length;R++){let E=v[R],N=x(E,!0);h(E,_.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function h(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function u(_,y,M,w){let b=_.value,v=y+"_"+M;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let S=w[v],R=!1;for(let E=0;E<b.length;E++)d(b[E],S,E)===!0&&(R=!0);return R}return d(b,w,v)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let w=y[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function m(_){let y=_.uniforms,M=0,w=16;for(let v=0,S=y.length;v<S;v++){let R=Array.isArray(y[v])?y[v]:[y[v]];for(let E=0,N=R.length;E<N;E++){let z=R[E],k=Array.isArray(z.value)?z.value:[z.value],O=Array.isArray(y[v])||Array.isArray(z.value),W=M;for(let D=0,Q=k.length;D<Q;D++){let j=k[D],ot=x(j,O),bt=M%w,F=bt%ot.boundary,mt=bt+F;M+=F,mt!==0&&w-mt<ot.storage&&(M+=w-mt),D===0&&(W=M),M+=ot.storage}let at=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new at((M-W)/Float32Array.BYTES_PER_ELEMENT),z.__offset=W}}let b=M%w;return b>0&&(M+=w-b),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):be("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let y=_.target;y.removeEventListener("dispose",p),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var sx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function rx(){return Hi===null&&(Hi=new Xs(sx,16,16,Rs,oi),Hi.name="DFG_LUT",Hi.minFilter=pn,Hi.magFilter=pn,Hi.wrapS=Di,Hi.wrapT=Di,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var qc=class{constructor(t={}){let{canvas:e=af(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=$n}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=d,p=new Set([cc,oc,ac]),g=new Set([$n,Ei,Lr,Ks,ic,sc]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1,z=null,k=null,O=null,W=null;this._outputColorSpace=Rn;let at=0,D=0,Q=null,j=-1,ot=null,bt=new Ze,F=new Ze,mt=null,P=new Gt(0),H=0,q=e.width,At=e.height,gt=1,Et=null,ee=null,Pt=new Ze(0,0,q,At),$t=new Ze(0,0,q,At),Ht=!1,Ct=new xs,Wt=new Bo,xe=!1,Xt=!1,ce=new Ae,Ue=new Z,kt=new Ze,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function He(){return Q===null?gt:1}let X=i;function We(A,V){return e.getContext(A,V)}let Le,Ge,Lt,tn,ue,me,I,T,et,St,xt,It,Dt,dt,L,$,ht,C,U,tt,ct,_t,Mt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),X===null){let V="webgl2";if(X=We(V,A),X===null)throw We(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(A){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),ye("WebGLRenderer: "+A.message),A}function Jt(){Le=new g1(X),Le.init(),ct=new $g(X,Le),Ge=new r1(X,Le,t,ct),Lt=new jg(X,Le),Ge.reversedDepthBuffer&&u&&Lt.buffers.depth.setReversed(!0),k=X.createFramebuffer(),O=X.createFramebuffer(),W=X.createFramebuffer(),tn=new _1(X),ue=new kg,me=new Jg(X,Le,Lt,ue,Ge,ct,tn),I=new m1(E),T=new vp(X),_t=new i1(X,T),et=new x1(X,T,tn,_t),St=new M1(X,et,T,_t,tn),C=new y1(X,Ge,me),L=new a1(ue),xt=new Ng(E,I,Le,Ge,_t,L),It=new nx(E,ue),Dt=new Og,dt=new Wg(Le),ht=new n1(E,I,Lt,St,m,c),$=new Zg(E,St,Ge),Mt=new ix(X,tn,Ge,Lt),U=new s1(X,Le,tn),tt=new v1(X,Le,tn),tn.programs=xt.programs,E.capabilities=Ge,E.extensions=Le,E.properties=ue,E.renderLists=Dt,E.shadowMap=$,E.state=Lt,E.info=tn}x!==$n&&(R=new S1(x,e.width,e.height,o,s,r));let vt=new Ih(E,X);this.xr=vt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let A=Le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(A){A===void 0||A===gt||(gt=A,this.setSize(q,At,!1))},this.getSize=function(A){return A.set(q,At)},this.setSize=function(A,V,lt=!0){if(vt.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,At=V,e.width=Math.floor(A*gt),e.height=Math.floor(V*gt),lt===!0&&(e.style.width=A+"px",e.style.height=V+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(q*gt,At*gt).floor()},this.setDrawingBufferSize=function(A,V,lt){q=A,At=V,gt=lt,e.width=Math.floor(A*lt),e.height=Math.floor(V*lt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(x===$n){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(bt)},this.getViewport=function(A){return A.copy(Pt)},this.setViewport=function(A,V,lt,nt){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,V,lt,nt),Lt.viewport(bt.copy(Pt).multiplyScalar(He()).round())},this.getScissor=function(A){return A.copy($t)},this.setScissor=function(A,V,lt,nt){A.isVector4?$t.set(A.x,A.y,A.z,A.w):$t.set(A,V,lt,nt),Lt.scissor(F.copy($t).multiplyScalar(He()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(A){Lt.setScissorTest(Ht=A)},this.setOpaqueSort=function(A){Et=A},this.setTransparentSort=function(A){ee=A},this.getClearColor=function(A){return A.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,lt=!0){let nt=0;if(A){let st=!1;if(Q!==null){let Ft=Q.texture.format;st=p.has(Ft)}if(st){let Ft=Q.texture.type,ne=g.has(Ft),Ot=ht.getClearColor(),Kt=ht.getClearAlpha(),fe=Ot.r,ve=Ot.g,De=Ot.b;ne?(_[0]=fe,_[1]=ve,_[2]=De,_[3]=Kt,X.clearBufferuiv(X.COLOR,0,_)):(y[0]=fe,y[1]=ve,y[2]=De,y[3]=Kt,X.clearBufferiv(X.COLOR,0,y))}else nt|=X.COLOR_BUFFER_BIT}V&&(nt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(nt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&X.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),R!==null&&R.dispose(),ht.dispose(),Dt.dispose(),dt.dispose(),me.dispose(),ue.dispose(),I.dispose(),St.dispose(),et.dispose(),_t.dispose(),Mt.dispose(),xt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Qt),vt.removeEventListener("sessionend",Ne),Be.stop()};function Bt(A){A.preventDefault(),ph("WebGLRenderer: Context Lost."),N=!0}function qt(){ph("WebGLRenderer: Context Restored."),N=!1;let A=tn.autoReset,V=$.enabled,lt=$.autoUpdate,nt=$.needsUpdate,st=$.type;Jt(),tn.autoReset=A,$.enabled=V,$.autoUpdate=lt,$.needsUpdate=nt,$.type=st}function ft(A){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Se(A){let V=A.target;V.removeEventListener("dispose",Se),Oe(V)}function Oe(A){Y(A),ue.remove(A)}function Y(A){let V=ue.get(A).programs;V!==void 0&&(V.forEach(function(lt){xt.releaseProgram(lt)}),(A.isShaderMaterial||A.isNodeMaterial)&&xt.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,lt,nt,st,Ft){V===null&&(V=Ye);let ne=st.isMesh&&st.matrixWorld.determinantAffine()<0,Ot=Ya(A,V,lt,nt,st);Lt.setMaterial(nt,ne);let Kt=lt.index,fe=1;if(nt.wireframe===!0){if(Kt=et.getWireframeAttribute(lt),Kt===void 0)return;fe=2}let ve=lt.drawRange,De=lt.attributes.position,se=ve.start*fe,Ee=(ve.start+ve.count)*fe;Ft!==null&&(se=Math.max(se,Ft.start*fe),Ee=Math.min(Ee,(Ft.start+Ft.count)*fe)),Kt!==null?(se=Math.max(se,0),Ee=Math.min(Ee,Kt.count)):De!=null&&(se=Math.max(se,0),Ee=Math.min(Ee,De.count));let B=Ee-se;if(B<0||B===1/0)return;_t.setup(st,nt,Ot,lt,Kt);let J,rt=U;if(Kt!==null&&(J=T.get(Kt),rt=tt,rt.setIndex(J)),st.isMesh)nt.wireframe===!0?(Lt.setLineWidth(nt.wireframeLinewidth*He()),rt.setMode(X.LINES)):rt.setMode(X.TRIANGLES);else if(st.isLine){let it=nt.linewidth;it===void 0&&(it=1),Lt.setLineWidth(it*He()),st.isLineSegments?rt.setMode(X.LINES):st.isLineLoop?rt.setMode(X.LINE_LOOP):rt.setMode(X.LINE_STRIP)}else st.isPoints?rt.setMode(X.POINTS):st.isSprite&&rt.setMode(X.TRIANGLES);if(st.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))rt.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let it=st._multiDrawStarts,K=st._multiDrawCounts,ut=st._multiDrawCount,pt=Kt?T.get(Kt).bytesPerElement:1,Vt=ue.get(nt).currentProgram.getUniforms();for(let Tt=0;Tt<ut;Tt++)Vt.setValue(X,"_gl_DrawID",Tt),rt.render(it[Tt]/pt,K[Tt])}else if(st.isInstancedMesh)rt.renderInstances(se,B,st.count);else if(lt.isInstancedBufferGeometry){let it=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,K=Math.min(lt.instanceCount,it);rt.renderInstances(se,B,K)}else rt.render(se,B)};function zt(A,V,lt,nt){z!==null&&A.isNodeMaterial&&z.setObject(nt,A),xe===!0&&L.setState(A,lt,!1),A.transparent===!0&&A.side===en&&A.forceSinglePass===!1?(A.side=Yn,A.needsUpdate=!0,Ki(A,V,nt),A.side=ws,A.needsUpdate=!0,Ki(A,V,nt),A.side=en):Ki(A,V,nt)}this.compile=function(A,V,lt=null){lt===null&&(lt=A),z!==null&&z.renderStart(A,V,lt),b=dt.get(lt),b.init(V),S.push(b),lt.traverseVisible(function(st){st.isLight&&st.layers.test(V.layers)&&(b.pushLight(st),st.castShadow&&b.pushShadow(st))}),A!==lt&&A.traverseVisible(function(st){st.isLight&&st.layers.test(V.layers)&&(b.pushLight(st),st.castShadow&&b.pushShadow(st))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),Xt=this.localClippingEnabled,xe=L.init(this.clippingPlanes,Xt),xe===!0&&L.setGlobalState(this.clippingPlanes,V),z!==null&&$.render(b.state.shadowsArray,lt,V);let nt=new Set;return A.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Ft=st.material;if(Ft)if(Array.isArray(Ft))for(let ne=0;ne<Ft.length;ne++){let Ot=Ft[ne];zt(Ot,lt,V,st),nt.add(Ot)}else zt(Ft,lt,V,st),nt.add(Ft)}),b=S.pop(),z!==null&&z.renderEnd(),nt},this.compileAsync=function(A,V,lt=null){let nt=this.compile(A,V,lt);return new Promise(st=>{function Ft(){if(nt.forEach(function(ne){let Kt=ue.get(ne).currentProgram;(Kt===void 0||Kt.isReady())&&nt.delete(ne)}),nt.size===0){st(A);return}setTimeout(Ft,10)}Le.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let Ut=null;function ae(A){Ut&&Ut(A)}function Qt(){Be.stop()}function Ne(){Be.start()}let Be=new Nf;Be.setAnimationLoop(ae),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(A){Ut=A,vt.setAnimationLoop(A),A===null?Be.stop():Be.start()},vt.addEventListener("sessionstart",Qt),vt.addEventListener("sessionend",Ne),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(A,V);let lt=vt.enabled===!0&&vt.isPresenting===!0,nt=R!==null&&(Q===null||lt)&&R.begin(E,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(V),V=vt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,V,Q),b=dt.get(A,S.length),b.init(V),b.state.textureUnits=me.getTextureUnits(),S.push(b),ce.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Wt.setFromArrayCamera(V):Ct.setFromProjectionMatrix(ce,di,V.reversedDepth),Xt=this.localClippingEnabled,xe=L.init(this.clippingPlanes,Xt),w=Dt.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let ne=E.xr.getDepthSensingMesh();ne!==null&&xn(ne,V,-1/0,E.sortObjects)}xn(A,V,0,E.sortObjects),w.finish(),z!==null&&z.updateLights(b.state.lightsArray),E.sortObjects===!0&&w.sort(Et,ee),gn=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,gn&&ht.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),xe===!0&&L.beginShadows();let st=b.state.shadowsArray;if($.render(st,A,V),xe===!0&&L.endShadows(),(nt&&R.hasRenderPass())===!1){let ne=w.opaque,Ot=w.transmissive;if(b.setupLights(),V.isArrayCamera){let Kt=V.cameras;if(Ot.length>0)for(let fe=0,ve=Kt.length;fe<ve;fe++){let De=Kt[fe];yn(ne,Ot,A,De)}gn&&ht.render(A);for(let fe=0,ve=Kt.length;fe<ve;fe++){let De=Kt[fe];cn(w,A,De,De.viewport)}}else Ot.length>0&&yn(ne,Ot,A,V),gn&&ht.render(A),cn(w,A,V)}Q!==null&&D===0&&(me.updateMultisampleRenderTarget(Q),me.updateRenderTargetMipmap(Q)),nt&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,V),_t.resetDefaultState(),j=-1,ot=null,S.pop(),S.length>0?(b=S[S.length-1],me.setTextureUnits(b.state.textureUnits),xe===!0&&L.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,z!==null&&z.renderEnd()};function xn(A,V,lt,nt){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)lt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let ne=V.isArrayCamera?Wt:Ct;if(!A.frustumCulled||A.intersectsFrustum(ne)){nt&&kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ce);let Ot=St.update(A),Kt=A.material;Kt.visible&&w.push(A,Ot,Kt,lt,kt.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let ne=V.isArrayCamera?Wt:Ct;if(!A.frustumCulled||A.intersectsFrustum(ne)){let Ot=St.update(A),Kt=A.material;if(nt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),kt.copy(A.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),kt.copy(Ot.boundingSphere.center)),kt.applyMatrix4(A.matrixWorld).applyMatrix4(ce)),Array.isArray(Kt)){let fe=Ot.groups;for(let ve=0,De=fe.length;ve<De;ve++){let se=fe[ve],Ee=Kt[se.materialIndex];Ee&&Ee.visible&&w.push(A,Ot,Ee,lt,kt.z,se,V)}}else Kt.visible&&w.push(A,Ot,Kt,lt,kt.z,null,V)}}}let Ft=A.children;for(let ne=0,Ot=Ft.length;ne<Ot;ne++)xn(Ft[ne],V,lt,nt)}function cn(A,V,lt,nt){let{opaque:st,transmissive:Ft,transparent:ne}=A;b.setupLightsView(lt),xe===!0&&L.setGlobalState(E.clippingPlanes,lt),nt&&Lt.viewport(bt.copy(nt)),st.length>0&&dn(st,V,lt),Ft.length>0&&dn(Ft,V,lt),ne.length>0&&dn(ne,V,lt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function yn(A,V,lt,nt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[nt.id]===void 0){let se=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[nt.id]=new ii(1,1,{generateMipmaps:!0,type:se?oi:$n,minFilter:Ln,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let Ft=b.state.transmissionRenderTarget[nt.id],ne=nt.viewport||bt;Ft.setSize(ne.z*E.transmissionResolutionScale,ne.w*E.transmissionResolutionScale);let Ot=E.getRenderTarget(),Kt=E.getActiveCubeFace(),fe=E.getActiveMipmapLevel();E.setRenderTarget(Ft),E.getClearColor(P),H=E.getClearAlpha(),H<1&&E.setClearColor(16777215,.5),E.clear(),gn&&ht.render(lt);let ve=E.toneMapping;E.toneMapping=Gi;let De=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),b.setupLightsView(nt),xe===!0&&L.setGlobalState(E.clippingPlanes,nt),dn(A,lt,nt),me.updateMultisampleRenderTarget(Ft),me.updateRenderTargetMipmap(Ft),Le.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Ee=0,B=V.length;Ee<B;Ee++){let J=V[Ee],{object:rt,geometry:it,material:K,group:ut}=J;if(K.side===en&&rt.layers.test(nt.layers)){let pt=K.side;K.side=Yn,K.needsUpdate=!0,Kn(rt,lt,nt,it,K,ut),K.side=pt,K.needsUpdate=!0,se=!0}}se===!0&&(me.updateMultisampleRenderTarget(Ft),me.updateRenderTargetMipmap(Ft))}E.setRenderTarget(Ot,Kt,fe),E.setClearColor(P,H),De!==void 0&&(nt.viewport=De),E.toneMapping=ve}function dn(A,V,lt){let nt=V.isScene===!0?V.overrideMaterial:null;for(let st=0,Ft=A.length;st<Ft;st++){let ne=A[st],{object:Ot,geometry:Kt,group:fe}=ne,ve=ne.material;ve.allowOverride===!0&&nt!==null&&(ve=nt),Ot.layers.test(lt.layers)&&Kn(Ot,V,lt,Kt,ve,fe)}}function Kn(A,V,lt,nt,st,Ft){z!==null&&st.isNodeMaterial&&z.setObject(A,st),A.onBeforeRender(E,V,lt,nt,st,Ft),A.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),st.onBeforeRender(E,V,lt,nt,A,Ft),st.transparent===!0&&st.side===en&&st.forceSinglePass===!1?(st.side=Yn,st.needsUpdate=!0,E.renderBufferDirect(lt,V,nt,st,A,Ft),st.side=ws,st.needsUpdate=!0,E.renderBufferDirect(lt,V,nt,st,A,Ft),st.side=en):E.renderBufferDirect(lt,V,nt,st,A,Ft),A.onAfterRender(E,V,lt,nt,st,Ft)}function On(A){let V=0;for(let lt of A)lt.texture!==null&&V++;return V}function Ki(A,V,lt){V.isScene!==!0&&(V=Ye);let nt=ue.get(A),st=b.state.lights,Ft=b.state.shadowsArray,ne=st.state.version,Ot=xt.getParameters(A,st.state,Ft,V,lt,b.state.lightProbeGridArray),Kt=xt.getProgramCacheKey(Ot),fe=nt.programs;nt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,nt.fog=V.fog;let ve=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;nt.envMap=I.get(A.envMap||nt.environment,ve),nt.envMapRotation=nt.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,fe===void 0&&(A.addEventListener("dispose",Se),fe=new Map,nt.programs=fe,nt.programVariants=new Map);let De=fe.get(Kt);if(De!==void 0){if(nt.currentProgram===De&&nt.lightsStateVersion===ne)return qa(A,Ot),De}else Ot.uniforms=xt.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,lt,Ot),A.onBeforeCompile(Ot,E),De=xt.acquireProgram(Ot,Kt),fe.set(Kt,De),nt.uniforms=Ot.uniforms;let se=nt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(se.clippingPlanes=L.uniform),qa(A,Ot),nt.needsLights=Ka(A),nt.lightsStateVersion=ne,nt.needsLights&&(se.ambientLightColor.value=st.state.ambient,se.sunLights.value=st.state.sun,se.sunLightShadows.value=st.state.sunShadow,se.directionalLights.value=st.state.directional,se.directionalLightShadows.value=st.state.directionalShadow,se.spotLights.value=st.state.spot,se.spotLightShadows.value=st.state.spotShadow,se.rectAreaLights.value=st.state.rectArea,se.ltc_1.value=st.state.rectAreaLTC1,se.ltc_2.value=st.state.rectAreaLTC2,se.pointLights.value=st.state.point,se.pointLightShadows.value=st.state.pointShadow,se.hemisphereLights.value=st.state.hemi,se.sunShadowMatrix.value=st.state.sunShadowMatrix,se.sunShadowCascade.value=st.state.sunShadowCascade,se.directionalShadowMatrix.value=st.state.directionalShadowMatrix,se.spotLightMatrix.value=st.state.spotLightMatrix,se.spotLightMap.value=st.state.spotLightMap,se.pointShadowMatrix.value=st.state.pointShadowMatrix),nt.numLightProbeGrids=On(b.state.lightProbeGridArray),nt.currentProgram=De,nt.uniformsList=null,De}function Xr(A,V,lt,nt,st){let Ft=ue.get(A),ne=Ft.currentProgram.id+","+nt+","+st,Ot=Ft.programVariants.get(ne);return Ot===void 0?(Ot=Ki(A,V,lt),Ft.programVariants.set(ne,Ot)):(Ft.currentProgram=Ot,Ft.uniformsList=null,Ft.outputColorSpace=nt,Ft.toneMapping=st),Ot}function qr(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Dr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function qa(A,V){let lt=ue.get(A);lt.outputColorSpace=V.outputColorSpace,lt.batching=V.batching,lt.batchingColor=V.batchingColor,lt.instancing=V.instancing,lt.instancingColor=V.instancingColor,lt.instancingMorph=V.instancingMorph,lt.skinning=V.skinning,lt.morphTargets=V.morphTargets,lt.morphNormals=V.morphNormals,lt.morphColors=V.morphColors,lt.morphTargetsCount=V.morphTargetsCount,lt.numClippingPlanes=V.numClippingPlanes,lt.numIntersection=V.numClipIntersection,lt.vertexAlphas=V.vertexAlphas,lt.vertexTangents=V.vertexTangents,lt.toneMapping=V.toneMapping}function Ya(A,V,lt,nt,st){V.isScene!==!0&&(V=Ye),me.resetTextureUnits();let Ft=V.fog,ne=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?V.environment:null,Ot=Q===null?E.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ke.workingColorSpace,Kt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,fe=I.get(nt.envMap||ne,Kt),ve=nt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,De=!!lt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),se=!!lt.morphAttributes.position,Ee=!!lt.morphAttributes.normal,B=!!lt.morphAttributes.color,J=Gi;nt.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(J=E.toneMapping);let rt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,it=rt!==void 0?rt.length:0,K=ue.get(nt),ut=b.state.lights;if(xe===!0&&(Xt===!0||A!==ot)){let Yt=A===ot&&nt.id===j;L.setState(nt,A,Yt)}let pt=!1,Vt=!1;nt.version===K.__version?K.needsLights&&K.lightsStateVersion!==ut.state.version||st.isBatchedMesh&&K.batching===!1||!st.isBatchedMesh&&K.batching===!0||st.isBatchedMesh&&K.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&K.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&K.instancing===!1||!st.isInstancedMesh&&K.instancing===!0||st.isSkinnedMesh&&K.skinning===!1||!st.isSkinnedMesh&&K.skinning===!0||st.isInstancedMesh&&K.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&K.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&K.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&K.instancingMorph===!1&&st.morphTexture!==null||K.envMap!==fe||nt.fog===!0&&K.fog!==Ft||K.numClippingPlanes!==void 0&&(K.numClippingPlanes!==L.numPlanes||K.numIntersection!==L.numIntersection)||K.vertexAlphas!==ve||K.vertexTangents!==De||K.morphTargets!==se||K.morphNormals!==Ee||K.morphColors!==B||K.morphTargetsCount!==it||K.numLightProbeGrids!==On(b.state.lightProbeGridArray)?pt=!0:(K.outputColorSpace!==Ot||K.toneMapping!==J)&&(Vt=!0):(pt=!0,K.__version=nt.version);let Tt=K.currentProgram;(pt===!0||Vt===!0)&&(Tt=Vt===!0?Xr(nt,V,st,Ot,J):Ki(nt,V,st),z&&nt.isNodeMaterial&&z.onUpdateProgram(nt,Tt,K));let le=!1,pe=!1,ie=!1,wt=Tt.getUniforms(),Zt=K.uniforms;if(Lt.useProgram(Tt.program)&&(le=!0,pe=!0,ie=!0),nt.id!==j&&(j=nt.id,pe=!0),le||ot!==A){Lt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),wt.setValue(X,"projectionMatrix",A.projectionMatrix),wt.setValue(X,"viewMatrix",A.matrixWorldInverse);let Nt=wt.map.cameraPosition;Nt!==void 0&&Nt.setValue(X,Ue.setFromMatrixPosition(A.matrixWorld)),Ge.logarithmicDepthBuffer&&wt.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&wt.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),ot!==A&&(ot=A,pe=!0,ie=!0)}if(K.needsLights&&(ut.state.sunShadowMap.length>0&&wt.setValue(X,"sunShadowMap",ut.state.sunShadowMap,me),ut.state.directionalShadowMap.length>0&&wt.setValue(X,"directionalShadowMap",ut.state.directionalShadowMap,me),ut.state.spotShadowMap.length>0&&wt.setValue(X,"spotShadowMap",ut.state.spotShadowMap,me),ut.state.pointShadowMap.length>0&&wt.setValue(X,"pointShadowMap",ut.state.pointShadowMap,me)),st.isSkinnedMesh){wt.setOptional(X,st,"bindMatrix"),wt.setOptional(X,st,"bindMatrixInverse");let Yt=st.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),wt.setValue(X,"boneTexture",Yt.boneTexture,me))}st.isBatchedMesh&&(wt.setOptional(X,st,"batchingTexture"),wt.setValue(X,"batchingTexture",st._matricesTexture,me),wt.setOptional(X,st,"batchingIdTexture"),wt.setValue(X,"batchingIdTexture",st._indirectTexture,me),wt.setOptional(X,st,"batchingColorTexture"),st._colorsTexture!==null&&wt.setValue(X,"batchingColorTexture",st._colorsTexture,me));let re=lt.morphAttributes;if((re.position!==void 0||re.normal!==void 0||re.color!==void 0)&&C.update(st,lt,Tt),(pe||K.receiveShadow!==st.receiveShadow)&&(K.receiveShadow=st.receiveShadow,wt.setValue(X,"receiveShadow",st.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&V.environment!==null&&(Zt.envMapIntensity.value=V.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=rx()),pe){if(wt.setValue(X,"toneMappingExposure",E.toneMappingExposure),K.needsLights&&Yr(Zt,ie),Ft&&nt.fog===!0&&It.refreshFogUniforms(Zt,Ft),It.refreshMaterialUniforms(Zt,nt,gt,At,b.state.transmissionRenderTarget[A.id]),K.needsLights&&K.numLightProbeGrids>0){let Yt=M,Nt=0;for(let he of b.state.lightProbeGridArray)he.texture!==null&&(Yt.textures[Nt]=he.texture,Yt.min[Nt]=he.boundingBox.min,Yt.max[Nt]=he.boundingBox.max,Yt.resolution[Nt]=he.resolution,Yt.intensity[Nt]=he.intensity,Nt++);for(let he in Yt)Yt[he].length=Nt;Zt.probesSH.value=Yt.textures,Zt.probesMin.value=Yt.min,Zt.probesMax.value=Yt.max,Zt.probesResolution.value=Yt.resolution,Zt.probesIntensity.value=Yt.intensity}Dr.upload(X,qr(K),Zt,me)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Dr.upload(X,qr(K),Zt,me),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&wt.setValue(X,"center",st.center),wt.setValue(X,"modelViewMatrix",st.modelViewMatrix),wt.setValue(X,"normalMatrix",st.normalMatrix),wt.setValue(X,"modelMatrix",st.matrixWorld),nt.uniformsGroups!==void 0){let Yt=nt.uniformsGroups;for(let Nt=0,he=Yt.length;Nt<he;Nt++){let Re=Yt[Nt];Mt.update(Re,Tt),Mt.bind(Re,Tt)}}return Tt}function Yr(A,V){A.ambientLightColor.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Ka(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return at},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,V,lt){let nt=ue.get(A);nt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),ue.get(A.texture).__webglTexture=V,ue.get(A.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:lt,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let lt=ue.get(A);lt.__webglFramebuffer=V,lt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,lt=0){Q=A,at=V,D=lt;let nt=null,st=!1,Ft=!1;if(A){let Ot=ue.get(A);if(Ot.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(X.FRAMEBUFFER,Ot.__webglFramebuffer),bt.copy(A.viewport),F.copy(A.scissor),mt=A.scissorTest,Lt.viewport(bt),Lt.scissor(F),Lt.setScissorTest(mt),j=-1;return}else if(Ot.__webglFramebuffer===void 0)me.setupRenderTarget(A);else if(Ot.__hasExternalTextures)me.rebindTextures(A,ue.get(A.texture).__webglTexture,ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ve=A.depthTexture;if(Ot.__boundDepthTexture!==ve){if(ve!==null&&ue.has(ve)&&(A.width!==ve.image.width||A.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(A)}}let Kt=A.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ft=!0);let fe=ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(fe[V])?nt=fe[V][lt]:nt=fe[V],st=!0):A.samples>0&&me.useMultisampledRTT(A)===!1?nt=ue.get(A).__webglMultisampledFramebuffer:Array.isArray(fe)?nt=fe[lt]:nt=fe,bt.copy(A.viewport),F.copy(A.scissor),mt=A.scissorTest}else bt.copy(Pt).multiplyScalar(gt).round(),F.copy($t).multiplyScalar(gt).round(),mt=Ht;if(lt!==0&&(nt=k),Lt.bindFramebuffer(X.FRAMEBUFFER,nt)&&Lt.drawBuffers(A,nt),Lt.viewport(bt),Lt.scissor(F),Lt.setScissorTest(mt),st){let Ot=ue.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ot.__webglTexture,lt)}else if(Ft){let Ot=V;for(let Kt=0;Kt<A.textures.length;Kt++){let fe=ue.get(A.textures[Kt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Kt,fe.__webglTexture,lt,Ot)}}else if(A!==null&&lt!==0){let Ot=ue.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ot.__webglTexture,lt)}j=-1};function sr(A){let V=ue.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=Ge.textureFormatReadable(A.format),V.__typeReadable=Ge.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,lt,nt,st,Ft,ne,Ot=0){if(!(A&&A.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ne!==void 0&&(Kt=Kt[ne]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt){let fe=Lt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Lt.bindFramebuffer(X.READ_FRAMEBUFFER,Kt);try{let ve=A.textures[Ot],De=ve.format,se=ve.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ot);let Ee=sr(ve);if(Ee.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-nt&&lt>=0&&lt<=A.height-st&&X.readPixels(V,lt,nt,st,ct.convert(De),ct.convert(se),Ft)}finally{Lt.bindFramebuffer(X.READ_FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(A,V,lt,nt,st,Ft,ne,Ot=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ne!==void 0&&(Kt=Kt[ne]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt)if(V>=0&&V<=A.width-nt&&lt>=0&&lt<=A.height-st){let fe=Lt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Lt.bindFramebuffer(X.READ_FRAMEBUFFER,Kt);let ve=A.textures[Ot],De=ve.format,se=ve.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ot);let Ee=sr(ve);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let B=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,B),X.bufferData(X.PIXEL_PACK_BUFFER,Ft.byteLength,X.STREAM_READ),X.readPixels(V,lt,nt,st,ct.convert(De),ct.convert(se),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Lt.bindFramebuffer(X.READ_FRAMEBUFFER,fe);let J=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await cf(X,J,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,B),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ft),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(B),X.deleteSync(J),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,lt=0){let nt=Math.pow(2,-lt),st=Math.floor(A.image.width*nt),Ft=Math.floor(A.image.height*nt),ne=V!==null?V.x:0,Ot=V!==null?V.y:0;me.setTexture2D(A,0),Lt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,lt,0,0,ne,Ot,st,Ft),Lt.unbindTexture()},this.copyTextureToTexture=function(A,V,lt=null,nt=null,st=0,Ft=0){let ne,Ot,Kt,fe,ve,De,se,Ee,B,J=A.isCompressedTexture?A.mipmaps[Ft]:A.image;if(lt!==null)ne=lt.max.x-lt.min.x,Ot=lt.max.y-lt.min.y,Kt=lt.isBox3?lt.max.z-lt.min.z:1,fe=lt.min.x,ve=lt.min.y,De=lt.isBox3?lt.min.z:0;else{let wt=Math.pow(2,-st);ne=Math.floor(A.width*wt),Ot=Math.floor(A.height*wt),A.isDataArrayTexture?Kt=J.depth:A.isData3DTexture?Kt=Math.floor(J.depth*wt):Kt=1,fe=0,ve=0,De=0}nt!==null?(se=nt.x,Ee=nt.y,B=nt.z):(se=0,Ee=0,B=0);let rt=ct.convert(V.format),it=ct.convert(V.type),K;V.isData3DTexture?(me.setTexture3D(V,0),K=X.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(me.setTexture2DArray(V,0),K=X.TEXTURE_2D_ARRAY):(me.setTexture2D(V,0),K=X.TEXTURE_2D),Lt.activeTexture(X.TEXTURE0),Lt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,V.flipY),Lt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Lt.pixelStorei(X.UNPACK_ALIGNMENT,V.unpackAlignment);let ut=Lt.getParameter(X.UNPACK_ROW_LENGTH),pt=Lt.getParameter(X.UNPACK_IMAGE_HEIGHT),Vt=Lt.getParameter(X.UNPACK_SKIP_PIXELS),Tt=Lt.getParameter(X.UNPACK_SKIP_ROWS),le=Lt.getParameter(X.UNPACK_SKIP_IMAGES);Lt.pixelStorei(X.UNPACK_ROW_LENGTH,J.width),Lt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,J.height),Lt.pixelStorei(X.UNPACK_SKIP_PIXELS,fe),Lt.pixelStorei(X.UNPACK_SKIP_ROWS,ve),Lt.pixelStorei(X.UNPACK_SKIP_IMAGES,De);let pe=A.isDataArrayTexture||A.isData3DTexture,ie=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let wt=ue.get(A),Zt=ue.get(V),re=ue.get(wt.__renderTarget),Yt=ue.get(Zt.__renderTarget);Lt.bindFramebuffer(X.READ_FRAMEBUFFER,re.__webglFramebuffer),Lt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Nt=0;Nt<Kt;Nt++)pe&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ue.get(A).__webglTexture,st,De+Nt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ue.get(V).__webglTexture,Ft,B+Nt)),X.blitFramebuffer(fe,ve,fe+ne,ve+Ot,se,Ee,se+ne,Ee+Ot,X.DEPTH_BUFFER_BIT,X.NEAREST);Lt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(st!==0||A.isRenderTargetTexture||ue.has(A)){let wt=ue.get(A),Zt=ue.get(V);Lt.bindFramebuffer(X.READ_FRAMEBUFFER,O),Lt.bindFramebuffer(X.DRAW_FRAMEBUFFER,W);for(let re=0;re<Kt;re++)pe?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,wt.__webglTexture,st,De+re):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,wt.__webglTexture,st),ie?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Zt.__webglTexture,Ft,B+re):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Zt.__webglTexture,Ft),st!==0?X.blitFramebuffer(fe,ve,fe+ne,ve+Ot,se,Ee,se+ne,Ee+Ot,X.COLOR_BUFFER_BIT,X.NEAREST):ie?X.copyTexSubImage3D(K,Ft,se,Ee,B+re,fe,ve,ne,Ot):X.copyTexSubImage2D(K,Ft,se,Ee,fe,ve,ne,Ot);Lt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else ie?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(K,Ft,se,Ee,B,ne,Ot,Kt,rt,it,J.data):V.isCompressedArrayTexture?X.compressedTexSubImage3D(K,Ft,se,Ee,B,J.width,J.height,Kt,rt,J.data):X.texSubImage3D(K,Ft,se,Ee,B,ne,Ot,Kt,rt,it,J):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ft,se,Ee,ne,Ot,rt,it,J.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ft,se,Ee,J.width,J.height,rt,J.data):X.texSubImage2D(X.TEXTURE_2D,Ft,se,Ee,ne,Ot,rt,it,J);Lt.pixelStorei(X.UNPACK_ROW_LENGTH,ut),Lt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,pt),Lt.pixelStorei(X.UNPACK_SKIP_PIXELS,Vt),Lt.pixelStorei(X.UNPACK_SKIP_ROWS,Tt),Lt.pixelStorei(X.UNPACK_SKIP_IMAGES,le),Ft===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&X.generateMipmap(K),Lt.unbindTexture()},this.initRenderTarget=function(A){ue.get(A).__webglFramebuffer===void 0&&me.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?me.setTextureCube(A,0):A.isData3DTexture?me.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?me.setTexture2DArray(A,0):me.setTexture2D(A,0),Lt.unbindTexture()},this.resetState=function(){at=0,D=0,Q=null,Lt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};var Js=["duz","ahsap","kalas","arduvaz","padavra","saz","yosun","tas","kumtasi","siva","turkuaz","toprakis","altin","demir","kumas","kabuk","yaprak","kaya","igne","duz","z0a","z0b","z0c","z0d","z1a","z1b","z1d","z2a","z2b","z2d","kahsap","kkiremit","kmoloz","ksiva","ktugla","kpervaz"],Zc=[[.3201,.3201,.3201],[.2048,.1036,.045],[.1768,.0902,.0396],[.095,.1443,.2387],[.1508,.0897,.0482],[.3177,.1902,.0547],[.0995,.1494,.0216],[.2102,.236,.2524],[.6624,.4824,.2971],[.6948,.6272,.4653],[.0361,.2828,.2809],[.6301,.3408,.2046],[.6025,.346,.0574],[.2121,.2379,.2632],[.427,.427,.427],[.1534,.0902,.0458],[.1275,.2275,.0324],[.29,.3048,.3121],[.0372,.0947,.0317],[.3201,.3201,.3201],[.2559,.2754,.3016],[.2198,.1624,.1074],[.3079,.3239,.2785],[.1312,.1198,.1095],[.6534,.2347,.1151],[.6102,.3976,.2014],[.4514,.2088,.1173],[.2447,.256,.1535],[.2524,.229,.1313],[.2264,.2413,.1383],[.232,.1613,.1166],[.3283,.3143,.2939],[.2482,.1961,.1404],[.427,.3424,.2126],[.2945,.2403,.1821],[.2902,.248,.2036]];var ze=Object.fromEntries(Js.map((n,t)=>[n,Js.indexOf(n)])),ax={duz:3,ahsap:1.5,kalas:1.8,arduvaz:2.2,padavra:2.4,saz:2.4,yosun:2.4,tas:2.5,kumtasi:3.2,siva:3,turkuaz:.34,toprakis:.34,altin:3.6,demir:1.5,kumas:1.6,kabuk:1.5,yaprak:1.7,kaya:4,igne:1.5,kahsap:2.4,kkiremit:2.2,kmoloz:2.2,ksiva:2.6,ktugla:2,kpervaz:1.6},Ua=Js.map(n=>ax[n]||1),$e=(n,t=1)=>{let e=Zc[ze[n]].map(i=>i*t);return e.m=ze[n],e},Ph=new Set([ze.ahsap,ze.kalas,ze.kabuk]),jc=new Set([ze.turkuaz,ze.toprakis]),Zf=new Map,Un=(n,...t)=>t.forEach(e=>Zf.set(e.toLowerCase(),ze[n])),ox=n=>{let t={h:0,s:0,l:0},e=new Gt(n),[i,s,r]=[1,3,5].map(f=>parseInt(n.slice(f,f+2),16)/255),a=Math.max(i,s,r),o=Math.min(i,s,r),c=a?(a-o)/a:0,l=a===o?0:a===i?60*((s-r)/(a-o)):999;return l>21&&l<39&&c>.34&&c<.72&&a>.2&&a<.73?ze.ahsap:0},Ci=n=>{let t=n*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},qf=new Map,Jc=new Gt,Ve=n=>{if(Array.isArray(n))return n;let t=qf.get(n);return t||(Jc.set(n),qf.set(n,t=[Jc.r,Jc.g,Jc.b]),t.m=Zf.get(n.toLowerCase())??(n.length===7?ox(n):0)),t},$c=(n,t)=>{let e=[n[0]*t,n[1]*t,n[2]*t];return e.m=n.m,e},Ce=(n,t,e)=>{n=Ve(n),t=Ve(t);let i=[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e];return i.m=n.m,i},_n=(n,t,e)=>new Z(n,t,e),Yf=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),Kf={},cx=n=>Kf[n]||(Kf[n]=(()=>{let t=new ua(1,n).attributes.position,e=[];for(let i=0;i<t.count;i++)e.push([t.getX(i),t.getY(i),t.getZ(i)]);return e})()),ci={};async function jf(n){let t=await fetch(n);if(!t.ok)throw new Error("yap\u0131 par\xE7alar\u0131 y\xFCklenemedi");let e=await t.arrayBuffer();new Uint8Array(e,0,2)[0]===31&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let i=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i))),r=4+i;for(let a in s)ci[a]=s[a].map(([o,c,l,f,h])=>{let u=new Int16Array(e,r+h,c*3),d=new Int16Array(e,r+h+c*6,c*2),m=new Int8Array(e,r+h+c*10,c*3);return{ly:o,c,p:Float32Array.from(u,x=>x/32767*l),u:Float32Array.from(d,x=>x/32767*f),n:Float32Array.from(m,x=>x/127)}})}var Hn=class{kit(t,e=0,i=0,s=0,r=0,a=1,o=null,c={}){let l=ci[t];if(!l)return;this.push(e,i,s,r,a);let f=this.m.elements,h=new Me().getNormalMatrix(this.m).elements,u=1+(this.r()-.5)*.1;for(let d of l){let m=d.ly==="cam",x=m?0:ze[d.ly],p=m?Ve("#54381f"):o&&o[d.ly]||$e(d.ly),g=d.ly==="kkiremit"?1:this.kind;if(!(m&&c.cam===0))for(let _=0;_<d.c;_++){let y=_*3,M=d.p[y],w=d.p[y+1],b=d.p[y+2],v=d.n[y],S=d.n[y+1],R=d.n[y+2],E=f[1]*M+f[5]*w+f[9]*b+f[13],N=h[0]*v+h[3]*S+h[6]*R,z=h[1]*v+h[4]*S+h[7]*R,k=h[2]*v+h[5]*S+h[8]*R,O=Math.hypot(N,z,k)||1;z/=O;let W=u*(this.ao&&z<.75?.66+.34*Yf(-.1,1.5,E):1);this.p.push(f[0]*M+f[4]*w+f[8]*b+f[12],E,f[2]*M+f[6]*w+f[10]*b+f[14]),this.n.push(N/O,z,k/O),this.c.push(p[0]*W,p[1]*W,p[2]*W),this.a.push(m?1:0,0,g),this.uv.push(d.u[_*2],d.u[_*2+1],x),E>this.top&&(this.top=E)}}this.pop()}constructor(t=1){this.p=[],this.n=[],this.c=[],this.a=[],this.r=Ci(t),this.m=new Ae,this.st=[],this.fires=[],this.smokes=[],this.lamps=[],this.ao=1,this.kind=0,this.em=0,this.top=0,this.uv=[],this.q=Ci(t*3+11),this.mat=null,this.gr=null,this.cy=null,this.UV=null,this.o=[0,0],this.bd=null}with(t,e){let i=this.mat;return this.mat=typeof t=="string"?ze[t]:t,e(),this.mat=i,this}sc(){let t=this.m.elements;return Math.hypot(t[0],t[1],t[2])}push(t=0,e=0,i=0,s=0,r=1,a=0,o=0){this.st.push(this.m.clone());let c=new Ae().compose(_n(t,e,i),new on().setFromEuler(new pi(a,s,o,"YXZ")),Array.isArray(r)?_n(...r):_n(r,r,r));return this.m.multiply(c),this}pop(){return this.m=this.st.pop(),this}at(t,e,i){return _n(t,e,i).applyMatrix4(this.m)}j(t,e){if(t=Ve(t),!e)return t;let i=1+(this.r()-.5)*2*e,s=(this.r()-.5)*e*.35,r=[t[0]*i*(1+s),t[1]*i,t[2]*i*(1-s)];return r.m=t.m,r}tri(t,e,i,s,r,a,o,c){let l=[t,e,i].map(d=>_n(d[0],d[1],d[2]).applyMatrix4(this.m)),f;if(r){let d=new Me().getNormalMatrix(this.m);f=[r,a,o].map(m=>_n(m[0],m[1],m[2]).applyMatrix3(d).normalize())}else{let d=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0]));if(d.lengthSq()<1e-12)return;d.normalize(),f=[d,d,d]}let h=this.mat??s.m??s[0].m??0,u=Ua[h];if(this.UV)for(let d of this.UV)this.uv.push(d[0],d[1],h);else if(this.cy){let[d,m,x,p,g]=this.cy,_=this.sc(),y=[t,e,i].map(b=>Math.atan2(b[0]-d,b[2]-m)),M=Math.atan2(y.reduce((b,v)=>b+Math.sin(v),0),y.reduce((b,v)=>b+Math.cos(v),0)),w=Math.max(1,Math.round(6.2832*x*_/(g?g*_:u)));[t,e,i].forEach((b,v)=>{let S=y[v]-M;S=Math.atan2(Math.sin(S),Math.cos(S)),Math.hypot(b[0]-d,b[2]-m)<1e-4&&(S=0);let R=(M+S)/6.2832*w;Math.abs(f[v].y)>.9&&!g?this.uv.push(l[v].x/u,l[v].z/u,h):this.uv.push(R+this.o[0],g?(b[1]-p)/g:(b[1]-p)*_/u+this.o[1],h)})}else{let d=f[0],m,x;if(this.gr&&Ph.has(h)){let g=this.m.elements,_=this.gr,y=_n(g[0]*_[0]+g[4]*_[1]+g[8]*_[2],g[1]*_[0]+g[5]*_[1]+g[9]*_[2],g[2]*_[0]+g[6]*_[1]+g[10]*_[2]).normalize();x=y.addScaledVector(d,-y.dot(d)),x.length()>.3?(x.normalize(),m=x.clone().cross(d)):m=null}m||(Math.abs(d.y)>.97?(m=_n(1,0,0),x=_n(0,0,-1)):(m=_n(d.z,0,-d.x).normalize(),x=d.clone().cross(m)));let p=this.bd&&jc.has(h)&&Math.abs(d.y)<.6;for(let g of l)p?this.uv.push(g.dot(m)/this.bd[1],(g.y-this.bd[0])/this.bd[1],h):this.uv.push(g.dot(m)/u+this.o[0],g.dot(x)/u+this.o[1],h)}for(let d=0;d<3;d++){let m=l[d],x=m.y,p=this.ao&&f[d].y<.75?.6+.4*Yf(-.1,1.5,x):1,g=Array.isArray(s[0])?s[d]:s;this.p.push(m.x,m.y,m.z),this.n.push(f[d].x,f[d].y,f[d].z),this.c.push(g[0]*p,g[1]*p,g[2]*p),this.a.push(this.em,c?c[d]:0,this.kind),x>this.top&&(this.top=x)}}quad(t,e,i,s,r,a,o){r=Ve(r);let c=this.UV;o&&(this.UV=[o[0],o[1],o[2]]),this.tri(t,e,i,r,0,0,0,a&&[a[0],a[1],a[2]]),o&&(this.UV=[o[0],o[2],o[3]]),this.tri(t,i,s,r,0,0,0,a&&[a[0],a[2],a[3]]),this.UV=c}box(t,e,i,s,r,a,o,c={}){let l=this.j(o,c.j??.05),f=this.gr,h=this.o,u=this.bd,d=this.mat??l.m;if(Ph.has(d)&&(this.gr=r>=s&&r>=a?[0,1,0]:s>=a?[1,0,0]:[0,0,1],this.o=[this.q()*7,this.q()*7]),(c.ry||c.rx||c.rz)&&(this.push(t,e,i,c.ry||0,1,c.rx||0,c.rz||0),t=e=i=0),jc.has(d)){let y=this.m.elements,M=Math.hypot(y[4],y[5],y[6]);this.bd=[_n(t,e,i).applyMatrix4(this.m).y,r*M]}let m=c.tp??1,x=c.tz??m,p=s/2,g=a/2,_=[[t-p,e,i-g],[t+p,e,i-g],[t+p,e,i+g],[t-p,e,i+g],[t-p*m,e+r,i-g*x],[t+p*m,e+r,i-g*x],[t+p*m,e+r,i+g*x],[t-p*m,e+r,i+g*x]];this.quad(_[3],_[2],_[6],_[7],l),this.quad(_[1],_[0],_[4],_[5],l),this.quad(_[2],_[1],_[5],_[6],l),this.quad(_[0],_[3],_[7],_[4],l),this.quad(_[7],_[6],_[5],_[4],c.top?Ve(c.top):l),c.bot&&this.quad(_[0],_[1],_[2],_[3],l),this.gr=f,this.o=h,this.bd=u,(c.ry||c.rx||c.rz)&&this.pop()}beam(t,e,i,s,r={}){let a=_n(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=a.length(),c=r.e||0,l=new Ae().compose(_n(...t),new on().setFromUnitVectors(_n(0,1,0),a.normalize()),_n(1,1,1));this.st.push(this.m.clone()),this.m.multiply(l),r.n?this.cyl(0,-c,0,i/2,i/2*(r.tp||1),o+2*c,r.n,s,{cap:1}):this.box(0,-c,0,i,o+2*c,r.d||i,s,{bot:1,tp:r.tp}),this.pop()}cyl(t,e,i,s,r,a,o,c,l={}){c=Ve(c);let f=this.cy,h=this.o,u=this.mat??c.m;this.cy=[t,i,Math.max(.05,(s+r)/2),e,jc.has(u)?a:0],Ph.has(u)&&(this.o=[Math.floor(this.q()*9),this.q()*7]);let d=l.smooth,m=l.rot||0,x=(s-r)/(a||1),p=(g,_,y)=>{let M=g/o*6.2832+m;return[t+Math.sin(M)*_,y,i+Math.cos(M)*_]};for(let g=0;g<o;g++){let _=l.j?this.j(c,l.j):c,y=p(g,s,e),M=p(g+1,s,e),w=p(g+1,r,e+a),b=p(g,r,e+a);if(d){let v=g/o*6.2832+m,S=(g+1)/o*6.2832+m,R=[Math.sin(v),x,Math.cos(v)],E=[Math.sin(S),x,Math.cos(S)];this.tri(y,M,w,_,R,E,E),r&&this.tri(y,w,b,_,R,E,R)}else this.tri(y,M,w,_),r&&this.tri(y,w,b,_);l.cap&&r&&this.tri(p(g,r,e+a),p(g+1,r,e+a),[t,e+a,i],l.top?Ve(l.top):c),l.bot&&this.tri(p(g+1,s,e),p(g,s,e),[t,e,i],c)}this.cy=f,this.o=h}ball(t,e,i,s,r,a={}){let o=cx(a.d??1),c=a.rough??0,l=a.sy??1,f=this.r()*99,h=d=>1+c*(Math.sin(d[0]*3.1+f)*Math.cos(d[1]*2.7+f*1.3)+Math.sin(d[2]*3.7-f));r=Ve(r);let u=a.c2?Ve(a.c2):null;for(let d=0;d<o.length;d+=3){let m=[0,1,2].map(p=>{let g=o[d+p],_=s*h(g);return[t+g[0]*_,e+g[1]*_*l,i+g[2]*_]}),x=u?[0,1,2].map(p=>Ce(r,u,(o[d+p][1]+1)/2)):this.j(r,a.j??.06);a.smooth?this.tri(m[0],m[1],m[2],x,o[d],o[d+1],o[d+2],a.fx?[a.fx,a.fx,a.fx]:0):this.tri(m[0],m[1],m[2],x,0,0,0,a.fx?[a.fx,a.fx,a.fx]:0)}}sprig(t,e,i,s,r,a,o,c,l=.85,f=0){let h=this.mat,u=this.kind;this.mat=ze.yaprak,this.kind=5;for(let d=0;d<o;d++){let m=1-1.75*(d+.5)/o,x=d*2.39996+this.q()*.5,p=Math.sqrt(Math.max(0,1-m*m)),g=[Math.sin(x)*p,m,Math.cos(x)*p],_=[t+g[0]*s*1.02,e+g[1]*s*l*1.02,i+g[2]*s*1.02],y=this.q()*6.283,M=_n(Math.cos(y),.25,Math.sin(y)).cross(_n(...g)).normalize(),w=_n(...g).cross(M),b=.55+this.q()*.5,v=c*(.7+this.q()*.6),S=Ce(r,a,Math.min(1,(m+1)/2+.12)),R=$c(S,.78),E=[_[0]+(M.x+g[0]*b)*v,_[1]+(M.y+g[1]*b)*v-v*.1,_[2]+(M.z+g[2]*b)*v],N=[_[0]+w.x*v*.5,_[1]+w.y*v*.5,_[2]+w.z*v*.5],z=[_[0]-w.x*v*.5,_[1]-w.y*v*.5,_[2]-w.z*v*.5],k=[f,f,f];this.tri(z,N,E,[R,R,S],g,g,g,k),this.tri(N,z,E,[R,R,S],g,g,g,k)}this.mat=h,this.kind=u}lathe(t,e,i,s,r,a,o={}){a=Ve(a);let c=this.mat??a.m??0,l=this.sc()/Ua[c],f=Math.max(...s.map(x=>x[0])),h=Math.max(1,Math.round(6.2832*f*l)),u=0,d=s.map((x,p)=>u+=p?Math.hypot(x[0]-s[p-1][0],x[1]-s[p-1][1])*l:0),m=this.UV;for(let x=0;x<s.length-1;x++){let[p,g]=s[x],[_,y]=s[x+1],M=v=>{let S=s[Math.max(0,v-1)],R=s[Math.min(s.length-1,v+1)],E=Math.hypot(R[0]-S[0],R[1]-S[1])||1;return[(R[1]-S[1])/E,-(R[0]-S[0])/E]},w=M(x),b=M(x+1);for(let v=0;v<r;v++){let S=v/r*6.2832,R=(v+1)/r*6.2832,E=(D,Q,j)=>[t+Math.sin(D)*Q,e+j,i+Math.cos(D)*Q],N=(D,Q)=>[Math.sin(D)*Q[0],Q[1],Math.cos(D)*Q[0]],z=o.rib&&v%2?$c(a,.93):a,k=v/r*h,O=(v+1)/r*h,W=d[x],at=d[x+1];this.UV=[[k,W],[O,W],[O,at]],p&&this.tri(E(S,p,g),E(R,p,g),E(R,_,y),z,N(S,w),N(R,w),N(R,b)),this.UV=[[k,W],[O,at],[k,at]],_&&this.tri(E(S,p,g),E(R,_,y),E(S,_,y),z,N(S,w),N(R,b),N(S,b))}}this.UV=m}slope(t,e,i,s,r,a,o,c={}){if(this.skel){let N=(O,W,at)=>[O[0]+(W[0]-O[0])*at,O[1]+(W[1]-O[1])*at,O[2]+(W[2]-O[2])*at],z=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),k=Math.max(2,Math.round(z/.72));for(let O=0;O<=k;O++)this.beam(N(t,e,O/k),N(s,i,O/k),.13,"#8c6844");for(let O of[.04,.5])this.beam(N(t,s,O),N(e,i,O),.12,"#7a5a3c");return}o=Ve(o);let l=(N,z,k)=>[N[0]+(z[0]-N[0])*k,N[1]+(z[1]-N[1])*k,N[2]+(z[2]-N[2])*k],f=c.sag||0,h=_n(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(_n(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize(),u=(N,z)=>[N[0]+h.x*z,N[1]+h.y*z,N[2]+h.z*z],d=this.mat??o.m??0,m=d===ze.saz,x=this.sc(),p=Ua[d]/x,g=(c.th||(m?.17:.075))/Math.sqrt(x),_=(N,z)=>{let k=l(l(t,e,N),l(s,i,N),z);return u(k,-f*Math.sin(z*Math.PI))},y=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),M=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),w=Math.max(2,Math.round(y/(p*.25))),b=Math.max(1,Math.round(M/1.1)),v=this.kind,S=Math.floor(this.q()*4)*.25,R=this.q()*5,E=m?.05:.014;this.kind=c.kind??(m?3:1);for(let N=0;N<w;N++){let z=N/w,k=Math.min(1,(N+1.06)/w),O=Array.from({length:b+1},()=>(this.q()-.5)*2*E/y),W=S+N*.25;for(let at=0;at<b;at++){let D=at/b,Q=(at+1)/b,j=u(_(D,Math.max(0,z+O[at])),g),ot=u(_(Q,Math.max(0,z+O[at+1])),g),bt=u(_(Q,k),.005),F=u(_(D,k),.005),mt=R+D*M/p,P=R+Q*M/p;this.quad(j,ot,bt,F,o,0,[[mt,W],[P,W],[P,W+.265],[mt,W+.265]]);let H=u(j,-g-.05),q=u(ot,-g-.05);this.quad(H,q,ot,j,$c(o,m?.62:.5),0,[[mt,W-.05],[P,W-.05],[P,W+.02],[mt,W+.02]])}}if(c.ice!==0&&M>1.2){let N=Math.round(M/.42);this.kind=6,this.with(ze.duz,()=>{for(let z=0;z<N;z++){if(this.q()<.4)continue;let k=(z+this.q())/N,O=u(_(Math.min(.98,k),0),g*.3),W=(.22+this.q()*.5)/x,at=.055/x,D=Ve("#cfe6f2"),Q=[0,2.1,4.2].map(ot=>[O[0]+Math.cos(ot)*at,O[1]-.02,O[2]+Math.sin(ot)*at]),j=[O[0],O[1]-W,O[2]];for(let ot=0;ot<3;ot++)this.tri(Q[ot],Q[(ot+1)%3],j,D)}})}this.kind=v,this.with(ze.ahsap,()=>this.quad(u(s,-.04),u(i,-.04),u(e,-.04),u(t,-.04),"#3a2a1c")),this.kind=v}gable(t,e,i,s,r,a,o,c={}){let l=c.e??.35,f=s/2+(c.ex??l),h=r/2+l,u=e-a*l/(r/2),d=c.rows||Math.max(4,Math.round(Math.hypot(h,a)/.42)),m=e+a,x=c.tw||.42,p=c.lift||0;this.push(t,0,i),this.slope([-f,u,h],[f,u,h],[f,m,0],[-f,m,0],d,x,o,c),this.slope([f,u,-h],[-f,u,-h],[-f,m,0],[f,m,0],d,x,o,c);let g=Ve(c.trim||"#5b3a1e");jc.has(g.m)&&(g=Ve("#8a6544"));for(let _ of[-1,1])for(let y of[-1,1])this.beam([_*(f+.03),u-.06,y*(h+.03)],[_*(f+.03),m+.08,0],.16,g,{d:.2});if(this.beam([-f-.08,m+.1,0],[f+.08,m+.1,0],.24,g),c.bat){let _=Math.max(2,Math.round(s/2));for(let y=1;y<_;y++)for(let M of[-1,1])this.beam([-s/2+y*s/_,u+.12,M*(h+.02)],[-s/2+y*s/_,m+.13,0],.13,g,{d:.16})}if(Ve(o).m===ze.saz&&c.pole!==0){let _=Math.max(2,Math.round(s/1.3));for(let y=0;y<_;y++){let M=-s/2+(y+.5)*s/_;for(let w of[-1,1])this.beam([M-.1*w,m+.42,-.26*w],[M+.1*w,m-a*.34,w*h*.36+.1*w],.09,g,{n:5})}}this.pop()}vault(t,e,i,s,r,a,o,c){o=Ve(o),this.push(t,e,i);let l=9,f=(x,p=0)=>{let g=Math.PI*(1-x/l);return[Math.cos(g)*(r/2+p),Math.pow(Math.sin(g),.8)*(a+p)]},h=s/2+.35,u=Ua[o.m??0]/this.sc(),d=Math.max(1,Math.round(s/1.1));if(!this.skel){let x=this.kind;this.kind=3;let p=0;for(let g=0;g<l;g++){let[_,y]=f(g),[M,w]=f(g+1),b=Math.hypot(M-_,w-y)/u;for(let v=0;v<d;v++){let S=-h+v/d*2*h,R=-h+(v+1)/d*2*h;g<l/2?this.quad([S,y,_],[S,w,M],[R,w,M],[R,y,_].slice(),o,0,[[S/u,p],[S/u,p+b],[R/u,p+b],[R/u,p]]):this.quad([S,y,_],[S,w,M],[R,w,M],[R,y,_],o,0,[[S/u,p+b],[S/u,p],[R/u,p],[R/u,p+b]])}p+=b}this.kind=x}let m=Math.max(2,Math.round(s/1.5));for(let x=0;x<=m;x++){let p=-h+x/m*2*h;for(let g=0;g<l;g++){let _=f(g,.06),y=f(g+1,.06);this.beam([p,_[1],_[0]],[p,y[1],y[0]],x%m?.15:.24,c,{d:.2,e:.03})}}this.beam([-h-.3,a+.16,0],[h+.3,a+.16,0],.22,c),this.beam([h+.25,a+.16,0],[h+.8,a+.55,0],.22,c,{tp:.6});for(let x of[2.5,6.5]){let p=f(x,.07);this.beam([-h,p[1],p[0]],[h,p[1],p[0]],.1,c)}this.pop()}vfill(t,e,i,s,r,a,o){a=Ve(a);let l=f=>{let h=Math.PI*(1-f/9);return[t,e+Math.pow(Math.sin(h),.8)*r,i+Math.cos(h)*s/2]};for(let f=0;f<9;f++){let h=l(f),u=l(f+1);this.tri([t,e,i],u,h,a),this.tri([t,e,i],h,u,a)}}gfill(t,e,i,s,r,a,o){let c=[t,e,i-s/2],l=[t,e,i+s/2],f=[t,e+r,i];o>0?this.tri(l,c,f,Ve(a)):this.tri(c,l,f,Ve(a))}croof(t,e,i,s,r,a,o,c={}){if(o=Ve(o),this.skel){r*=o.m===ze.saz?1.05:1.45;let w=c.n||10,b=c.rot||0,v=Math.max(.05,c.r1||0),S=(R,E)=>[t+Math.sin(R)*(s+(v-s)*E),e+r*E,i+Math.cos(R)*(s+(v-s)*E)];for(let R=0;R<w;R++){let E=R/w*6.2832+b,N=(R+1)/w*6.2832+b;this.beam(S(E,0),S(E,1),.13,"#8c6844");for(let z of[0,.5])this.beam(S(E,z),S(N,z),.11,"#7a5a3c")}return}let l=this.mat??o.m??0,f=l===ze.saz,h=this.sc(),u=Ua[l]/h;r*=f?1.05:1.45;let d=c.r1||0,m=Math.max(2,Math.round(Math.hypot(s-d,r)/(u*.25))),x=this.kind,p=c.n||Math.max(10,Math.min(28,Math.round(s*9))),g=c.rot||0,_=f?.16:.07,y=f?.05:.01;this.kind=f?3:1;let M=w=>d+(s-d)*(c.bell?Math.pow(1-w,f?1.25:1.12):1-w);for(let w=0;w<m;w++){let b=w/m,v=Math.min(1,(w+1.05)/m),S=M(b)+_,R=M(v),E=Math.max(1,Math.round(6.2832*(S+R)/2/u*2)/2),N=Array.from({length:p},()=>(this.q()-.5)*2*y),z=w%4*.25,k=this.q();for(let O=0;O<p;O++){let W=O/p*6.2832+g,at=(O+1)/p*6.2832+g,D=(P,H,q)=>[t+Math.sin(P)*H,q,i+Math.cos(P)*H],Q=N[O],j=N[(O+1)%p],ot=D(W,S+Q,e+r*b+_*.5),bt=D(at,S+j,e+r*b+_*.5),F=k+O/p*E,mt=k+(O+1)/p*E;this.quad(ot,bt,D(at,R,e+r*v+.01),D(W,R,e+r*v+.01),o,0,[[F,z],[mt,z],[mt,z+.262],[F,z+.262]]),this.quad(D(W,S-.1,e+r*b-.07),D(at,S-.1,e+r*b-.07),bt,ot,$c(o,f?.62:.5),0,[[F,z-.05],[mt,z-.05],[mt,z+.02],[F,z+.02]])}}this.kind=x}done(){let t=new bn;return t.setAttribute("position",new Je(this.p,3)),t.setAttribute("normal",new Je(this.n,3)),t.setAttribute("color",new Je(this.c,3)),t.setAttribute("fx",new Je(this.a,3)),t.setAttribute("uvm",new Je(this.uv,3)),t.computeBoundingSphere(),t}};var Lh=[[.1202,.1659,.0338],[.3094,.205,.1128],[.4493,.406,.3272],[.3514,.3023,.215],[.6581,.4478,.2225],[.3244,.3152,.2876],[.6835,.7416,.81],[.1402,.1173,.0499]];var Dh=[[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.953,1.008,.528,.031],[.958,1.096,.246,.042],[.971,1.31,.556,.159],[.971,1.153,.63,.118],[.971,2.187,.449,.318],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.971,1.067,.51,.067],[.971,1.014,.422,.061],[.65,.911,.5,.043],[.834,1.085,.3,.076],[.685,.947,.459,.036]];var Na={},kr={tD:{value:null},uT:{value:0},uS:{value:0},uN:{value:0}},$s={cam:[["cam0","cam1","cam2"],["#5f8a3e","#4f7c3f","#6b9144"]],ikiz:[["ikiz0","cam2"],["#4d7a45","#5c8a48"]],hus:[["hus0","hus1","hus2"],["#a9b64a","#c2b44a","#93aa48"]],egri:[["egri0"],["#5a8044"]],kuru:[["kuru0","kuru1","kuru2"],["#ffffff"]],hurma:[["hurma0","hurma1"],["#9db040","#aeb044"]],palm:[["palm0","palm1"],["#8fb43c","#a2b544"]],akasya:[["akasya0","akasya1"],["#9aa24c","#86984a"]],ilgin:[["ilgin0"],["#d9a0a4","#c9b27c"]],yuka:[["yuka0"],["#8b9c52"]],mese:[["mese0","mese1","mese2"],["#7d9f3c","#6f9238","#8caa42"]],kiraz:[["kiraz0","kiraz1"],["#f3b3cb","#eaa0c0"]],sogut:[["sogut0","sogut1"],["#a2bd55","#93b04c"]],uvez:[["uvez0","uvez1"],["#d98a3a","#c9602f","#dba645"]],akhus:[["akhus0","akhus1"],["#9fba4c","#b9bd4e"]],ulu:[["ulu0","ulu1"],["#7ea046","#8aa64a"]],bush:[["cali0","cali1","cali2","cali1"],["#74923e","#658539","#82994a"]],fern:[["egrelti0"],["#8fa07a"]],flower:[["cicek0","cicek1","cicek3"],["#ffffff"]],grass:[["ot0","ot1"],["#d6dc9c","#c4d08c"]],mantar:[["mantar0"],["#ffffff"]],bitki:[["bitki0","yonca0"],["#c8d8a0"]],kaya3:[["kaya0","kaya1","kaya2"],["#ffffff"]]},Fr={kayalar:2.7,kutukler:2.6,magara:4.6,buz:3,cukur:3,yigin:2.8,tumsek:3.2,dalga:3.6,sirt:3.6};$s.sivri=[["sivri0","sivri1","sivri2"],["#ffffff"]];$s.buzk=[["buz0","buz1"],["#b2dcec","#c6e8f2"]];$s.kutuk=[["kutuk0","kutuk1"],["#ffffff"]];$s.kart=[["kar0","kar1"],["#ffffff"]];function ka(n,t,e,i,s,r,a){let o=[],c=(l,f,h,u,d)=>{for(let m=0;m<f;m++){let x=m*2.4+r()*1.2,p=h*s*Math.sqrt((m+.15)/f),g=t+Math.cos(x)*p,_=i+Math.sin(x)*p,y=s*u*(1-.5*m/f)*(.85+r()*.3);o.push([l,g,(a?a(g,_):e)-y*d,_,y,1,1])}};return n==="kayalar"?c("kaya3",5,.42,.42,.12):n==="kutukler"?c("kutuk",3,.16,1,0):n==="magara"?(c("sivri",4,.34,.95,.1),c("kaya3",4,.55,.4,.12)):n==="buz"||n==="cukur"?c("buzk",4,.36,.5,.16):c("kart",n==="yigin"?1:2,.3,1.15,0),o}var Qc=[["kaya0",.36],["kaya2",.5],["kaya1",.62],["sivri1",1.05],["sivri0",1.62]],Uh={};function Fa(n,t){let e=n+(t?"c":"");if(Uh[e])return Uh[e];let i=Na[Qc[n][0]].clone();return i.scale(Qc[n][1],Qc[n][1],Qc[n][1]),t&&i.attributes.kat.array.fill(15),Uh[e]=i}var Oa={bush:1.25,fern:.5,flower:.75,grass:.62,mantar:.34,bitki:.5},Jf=`#include <common>
attribute float kat; attribute float ao; varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform float uT;`,$f=`#include <begin_vertex>
vK=kat; vAo=ao; vT=uv; vH=position.y; vTi=vec3(1.);
#ifdef USE_INSTANCING_COLOR
vTi=instanceColor.rgb;
#endif
#ifdef USE_INSTANCING
{ vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float yk=step(kat,7.5)+step(13.5,kat); float wv=sin(uT*1.3+ip.x*.4+ip.z*.3)+.5*sin(uT*2.7+ip.x+position.x*5.); transformed.xz+=wv*yk*.022*position.y*position.y*vec2(1.,.55); }
#endif`,Qf="varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform sampler2DArray tD; uniform float uS,uN;",Nh=n=>{let t=new Pn({color:"#fff",side:en,alphaTest:.5,alphaToCoverage:!0,blending:As,blendEquation:ri,blendSrc:zi,blendDst:Es,blendSrcAlpha:Es,blendDstAlpha:zi});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,kr,n?{uS:n}:{}),e.vertexShader=e.vertexShader.replace("#include <common>",Jf).replace("#include <begin_vertex>",$f).replace("#include <color_vertex>","").replace("#include <project_vertex>",`#include <project_vertex>
{ vec3 q=objectNormal;
#ifdef USE_INSTANCING
q=mat3(instanceMatrix)*q;
#endif
vNy=normalize(q).y; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Qf).replace("#include <color_fragment>",`vec4 dt=texture(tD,vec3(vT,floor(vK+.5))); float yk=step(vK,4.5), bt=step(vK,7.5)*(1.-yk)+step(13.5,vK)+step(11.5,vK)*step(vK,12.5); if(vK>13.5&&vK<14.5&&uS<.5)discard; vec3 dc=dt.rgb; float lu=dot(dc,vec3(.3,.55,.15));
dc=mix(dc,mix(vec3(.42),dc,.68),yk); dc=mix(dc,dc*vTi*mix(vec3(.80,.97,1.08),vec3(1.12,1.04,.82),smoothstep(.08,.6,lu*vAo)),yk); { float g0=dot(dc,vec3(.3,.55,.15)); dc=mix(vec3(g0),dc,1.-.16*yk)*(1.-.12*yk); } dc=mix(dc,dc*vTi,bt); float sf=smoothstep(.15,.75,vNy+(lu-.35)*.7)*(vK>11.5&&vK<12.5||vK>14.5?1.:vK>13.5?0.:.9); dc*=.30+.78*vAo; dc=mix(dc,vec3(.86,.91,.97)*(.72+.3*vAo),uS*sf*(yk>.5?.72:.85)); diffuseColor=vec4(dc,dt.a);`).replace("#include <color_pars_fragment>","").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); if(vK>7.5) normal*=gl_FrontFacing?1.:-1.; vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*yk*vAo*mix(.16,.02,uN);")},t.customProgramCacheKey=()=>"doga",t},kh=Nh(),tl=Nh({value:1}),el=Nh({value:0}),Is=new _s({depthPacking:Ca,side:en});Is.onBeforeCompile=n=>{Object.assign(n.uniforms,kr),n.vertexShader=n.vertexShader.replace("#include <common>",Jf).replace("#include <begin_vertex>",$f),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Qf).replace("#include <map_fragment>","if(vK>13.5&&vK<14.5&&uS<.5||texture(tD,vec3(vT,floor(vK+.5))).a<.45)discard;")};Is.customProgramCacheKey=()=>"dogad";var lx=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),hx=null;function td(n,t,e,i=1){return hx||=(async()=>{kr.uT=e.time,kr.uS=e.snow,kr.uN=e.night;let[s,r]=await Promise.all([lx(n+"doga.webp?v="+t),fetch(n+"doga.bin?v="+t).then(h=>h.arrayBuffer())]);{let h=i?512:256,u=document.createElement("canvas"),d=u.getContext("2d",{willReadFrequently:!0}),m=s.naturalWidth/8,x=new Uint8Array(h*h*4*16);u.width=u.height=h;for(let g=0;g<16;g++){let _=Math.floor(g/4)*m,y=g%4*m;d.drawImage(s,y+4*m,_,m,m,0,0,h,h);let M=d.getImageData(0,0,h,h).data;d.drawImage(s,y,_,m,m,0,0,h,h);let w=d.getImageData(0,0,h,h).data;for(let b=0;b<h*h*4;b+=4)w[b+3]=M[b];x.set(w,g*h*h*4)}let p=new Ti(x,h,h,16);p.format=Dn,p.colorSpace=Rn,p.wrapS=p.wrapT=Ni,p.minFilter=Ln,p.magFilter=pn,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,kr.tD.value=p}let a=new Uint8Array(r);a[0]===31&&a[1]===139&&(a=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let o=new DataView(a.buffer,a.byteOffset),c=o.getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(a.subarray(4,4+c))),f=4+c;for(let h in l){let[u,d]=l[h],m=new Float32Array(u*3),x=new Float32Array(u*3),p=new Float32Array(u),g=new Float32Array(u),_=new Float32Array(u*2);for(let w=0;w<u;w++,f+=16){for(let b=0;b<3;b++)m[w*3+b]=o.getInt16(f+b*2,!0)/16e3,x[w*3+b]=o.getInt8(f+8+b)/127;g[w]=o.getInt16(f+6,!0),p[w]=a[f+11]/255,_[w*2]=o.getInt16(f+12,!0)/2700,_[w*2+1]=o.getInt16(f+14,!0)/2700}let y=new Uint16Array(d);for(let w=0;w<d;w++,f+=2)y[w]=o.getUint16(f,!0);d*2%4&&(f+=2);let M=new bn;M.setAttribute("position",new nn(m,3)),M.setAttribute("normal",new nn(x,3)),M.setAttribute("uv",new nn(_,2)),M.setAttribute("kat",new nn(g,1)),M.setAttribute("ao",new nn(p,1)),M.setIndex(new nn(y,1)),Na[h]=M}for(let[h,u]of[["buz0","kaya1"],["buz1","sivri1"]])(Na[h]=Na[u].clone()).attributes.kat.array.fill(14)})()}function Ps(n,t,e=!0,i=kh){let s={},r=[],a=new Ae,o=new on,c=new Z(0,1,0),l=new Gt;for(let f of n){let h=$s[f[0]];h&&(s[h[0][Math.floor(t()*h[0].length)]]||=[]).push([f,h[1][Math.floor(t()*h[1].length)]])}for(let f in s){let h=new jn(Na[f],i,s[f].length);s[f].forEach(([u,d],m)=>{let x=u[4],p=.92+t()*.18;h.setMatrixAt(m,a.compose(new Z(u[1],u[2],u[3]),o.setFromAxisAngle(c,t()*6.283),new Z(x*p,x,x*p))),h.setColorAt(m,l.set(d).multiplyScalar((u[6]??1)*1.15))}),h.customDepthMaterial=Is,h.castShadow=e,h.receiveShadow=!0,h.frustumCulled=!1,h.userData.ortak=1,r.push(h)}return r}Un("ahsap","#80603f","#977350","#5a4129","#6f5136","#94704b","#5f452e","#8a6544","#a07a54","#5d432d","#75563a","#7a5a3c","#93704b","#4f3a27","#66492f","#8c6844","#523c29");Un("tas","#949b9f","#7b8287","#949a8e","#7a8073");Un("arduvaz","#5a6a80","#6d747b");Un("padavra","#7d6246","#b9714f","#a9684a","#c07a57");Un("saz","#b0955f","#9c8656","#a78c55");Un("kumtasi","#e0c49c","#dbbd92","#bf7a60");Un("siva","#ddd3b6","#d9cdae");Un("turkuaz","#3f9f9d");Un("toprakis","#c98467");Un("saz","#c2a158","#c4a55c");Un("arduvaz","#3b8a8c");Un("siva","#c98a6c");Un("kumtasi","#a2614a");Un("kaya","#ab6a50","#9c644c","#94604a","#93604a");Un("altin","#d6a748","#b97f4e");Un("kumas","#2c62a8","#17898c","#3f7d3a","#a8432f","#e8dcc0","#c2402e","#f3e6c6","#d99a2b","#3f8a4a","#8a4a9a");Un("kabuk","#6e5539");var gi=[{wood:"#80603f",wood2:"#977350",dark:"#5a4129",stone:"#949b9f",stone2:"#7b8287",roof:"#5a6a80",low:"#7d6246",low2:"#6d747b",trim:"#94704b",post:"#6f5136",ban:"#2c62a8",wall:"#d9cdae",acc:"#a8432f",door:"#5f452e",gold:"#d6a748"},{wood:"#8a6544",wood2:"#a07a54",dark:"#5d432d",stone:"#dbbd92",stone2:"#bf7a60",roof:"#b9714f",low:"#a9684a",low2:"#c07a57",trim:"#3f9f9d",post:"#75563a",ban:"#17898c",wall:"#e0c49c",acc:"#c98467",door:"#7a5a3c",gold:"#d6a748",cop:"#b97f4e"},{wood:"#7a5a3c",wood2:"#93704b",dark:"#4f3a27",stone:"#949a8e",stone2:"#7a8073",roof:"#b0955f",low:"#9c8656",low2:"#a78c55",trim:"#8c6844",post:"#66492f",ban:"#3f7d3a",wall:"#ddd3b6",acc:"#a8432f",door:"#523c29",gold:"#d6a748"}],Rt=Math.PI;var Qs=n=>n<1?0:n<4?1:n<8?2:n<13?3:n<18?4:5,mi=(n,t)=>t<2?n.low:t<3?n.low2:n.roof,G={arch(n,t,e,i,s,r,a,o,c={}){n.push(t,e,i,a);let l=8,f=r-s/2,h=[];for(let d=0;d<=l;d++){let m=Rt-d/l*Rt;h.push([Math.cos(m)*s/2,f+Math.sin(m)*s/2*(c.pt||1),0])}let u=n.em;n.em=c.em||0,o=Ve(o),n.quad([-s/2,0,0],[s/2,0,0],[s/2,f,0],[-s/2,f,0],o);for(let d=0;d<l;d++)n.tri([0,f,0],h[d+1],h[d],o);if(n.em=u,c.fr){let d=Ve(c.fr),m=c.fw||.1;for(let x=0;x<l;x++)n.beam([h[x][0]*1.08,f+(h[x][1]-f)*1.08,0],[h[x+1][0]*1.08,f+(h[x+1][1]-f)*1.08,0],m,d);for(let x of[-1,1])n.beam([x*s*.54,0,0],[x*s*.54,f,0],m,d)}n.pop()},win(n,t,e,i,s,r,a,o=.5,c=.62){if(e===2&&ci.Window_Wide_Round1){let f=o/1.2,h=c/1.45;return n.kit("Window_Wide_Round1",i+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[f,h,.6])}if(e===0&&ci.Window_Wide_Flat1){let f=o/1.25,h=c/1.4;return n.kit("Window_Wide_Flat1",i+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[f,h,.5])}if(e===1)return G.arch(n,i,s,r,o*.8,c*1.25,a,"#3b2a1d",{em:.3,fr:t.trim,fw:.07});if(e===2){G.arch(n,i,s,r,o*.85,c*1.2,a,"#2f6b35",{em:0,fr:t.dark,fw:.09}),n.push(i,s,r+0,a),n.em=1.5;let f="#3fae52",h=o*.22;n.beam([0,.08,.03],[0,c*1.05,.03],.045,f),n.beam([0,c*.8,.03],[h,c*.55,.03],.04,f),n.beam([0,c*.55,.03],[-h,c*.3,.03],.04,f),n.beam([0,c*.55,.03],[-h,c*.8,.03],.04,f),n.beam([0,c*.3,.03],[h,c*.12,.03],.04,f),n.em=0,n.pop();return}n.push(i,s,r,a),n.em=1,n.quad([-o/2,0,.02],[o/2,0,.02],[o/2,c,.02],[-o/2,c,.02],"#54381f"),n.em=0;let l=e===2?t.trim:t.dark;for(let f of[-1,1])n.box(f*o/2,-.04,.03,.08,c+.08,.1,l);n.box(0,-.08,.04,o+.2,.09,.16,l),n.box(0,c,.04,o+.2,.09,.14,l),n.box(0,0,.03,.05,c,.05,l),n.beam([0,.05,.04],[0,c-.05,.04],.04,l),n.pop()},door(n,t,e,i,s,r,a,o=.9,c=1.35){if(e!==1&&ci.Door_1_Round){let l=o/1.12,f=c/2.25;n.push(i,s,r,a),n.kit("DoorFrame_Round_WoodDark",0,0,0,0,[l,f,.6]),n.kit("Door_1_Round",-.51*l,0,.04,0,[l,f,.6]),n.pop();return}if(e===1){G.arch(n,i,s,r+0,o,c*1.1,a,t.door,{fr:t.trim,fw:.13,pt:1.15});return}n.push(i,s,r,a);for(let l=0;l<4;l++)n.box((l-1.5)*o/4,0,.03,o/4-.02,c,.07,t.door,{j:.15});for(let l of[-1,1])n.box(l*(o/2+.07),0,.05,.15,c+.1,.16,t.dark);n.box(0,c,.06,o+.42,.17,.2,t.dark),n.box(0,c*.3,.08,o,.07,.03,"#3a3a3e"),n.box(0,c*.72,.08,o,.07,.03,"#3a3a3e"),n.ball(o*.28,c*.5,.1,.05,t.trim,{d:0}),n.pop()},steps(n,t,e,i,s,r){for(let a=0;a<s;a++)n.box(t,0,e+(s-a)*.28-.14,i,.16*(a+1),.3,r,{j:.08})},banner(n,t,e,i,s=3.2,r=1,a=0){n.beam([e,a,i],[e,a+s,i],.11,t.dark,{n:5}),n.ball(e,a+s+.06,i,.1,t.trim,{d:0}),n.beam([e-.42*r,a+s-.15,i+.02],[e+.42*r,a+s-.15,i+.02],.07,t.dark),G.cloth(n,e,a+s-.18,i+.05,.72*r,1.35*r,t.ban,t.trim)},cloth(n,t,e,i,s,r,a,o){let l=n.kind;n.kind=0;for(let f=0;f<5;f++){let h=f/5,u=(f+1)/5,d=h*.5,m=u*.5,x=s/2,p=e-h*r,g=e-u*r,_=(M,w,b,v,S=g,R=g)=>{n.quad([t+M,S,i+v],[t+w,R,i+v],[t+w,p,i+v],[t+M,p,i+v],b,[m,m,d,d]),n.quad([t+w,R,i-v-.01],[t+M,S,i-v-.01],[t+M,p,i-v-.01],[t+w,p,i-v-.01],b,[m,m,d,d])},y=f===4;_(-x,0,a,.01,y?g+r*.12:g,y?g-r*.1:g),_(0,x,a,.01,y?g-r*.1:g,y?g+r*.12:g),o&&(_(-x,-x+s*.12,o,.02,y?g+r*.12:g,y?g+r*.07:g),_(x-s*.12,x,o,.02,y?g+r*.07:g,y?g+r*.12:g),(f===1||f===2)&&_(-s*.16,s*.16,o,.02))}n.kind=l},flag(n,t,e,i,s,r,a,o=0){n.push(t,e,i,o);let c=4;for(let l=0;l<c;l++){let f=l/c,h=(l+1)/c,u=x=>r/2*(1-x*.85),d=f*.6,m=h*.6;for(let x of[1,-1]){let p=[f*s,-u(f),x*.008],g=[h*s,-u(h),x*.008],_=[h*s,u(h),x*.008],y=[f*s,u(f),x*.008];x>0?n.quad(p,g,_,y,a,[d,m,m,d]):n.quad(g,p,y,_,a,[m,d,d,m])}}n.pop()},barrel(n,t,e,i=1,s=0){n.lathe(t,s,e,[[.26*i,0],[.32*i,.2*i],[.33*i,.4*i],[.27*i,.68*i],[0,.68*i]],9,"#8a5a30",{rib:1});for(let r of[.14,.5])n.cyl(t,s+r*i,e,.335*i,.335*i,.06*i,9,"#4b4d52")},crate(n,t,e,i=.7,s=0,r=0,a="#a5753f"){n.push(t,r,e,s),n.box(0,0,0,i,i,i,a,{j:.1});let o=i/2,c=Ce(a,"#3a2413",.45);for(let l of[-1,1]){for(let f of[-1,1])n.box(l*o,0,f*o,.09,i+.02,.09,c);n.box(0,i-.06,l*o,i,.09,.08,c),n.box(0,0,l*o,i,.09,.08,c),n.box(l*o,i-.06,0,.08,.09,i,c)}n.pop()},sack(n,t,e,i=.4,s=0,r="#cdb07c"){n.ball(t,s+i*.62,e,i*.72,r,{sy:1,d:1,rough:.1,j:.05}),n.cyl(t,s+i*1.18,e,i*.16,i*.3,i*.25,5,Ce(r,"#5a4020",.3))},logs(n,t,e,i,s=2.2,r=0,a=.2,o="#8a5c34"){n.push(t,0,e,r);let c=a,l=i,f=0;for(;l>0;){for(let h=0;h<l;h++){let u=(h-(l-1)/2)*a*2.02,d=(n.r()-.5)*.25;n.push(u,c,-s/2+d,0,1,Rt/2),n.cyl(0,0,0,a,a,s,7,n.j(o,.12),{cap:1,bot:1,top:"#d9ae74"}),n.pop()}if(c+=a*1.75,l--,++f>5)break}n.pop()},fence(n,t,e,i=.75){for(let s=0;s<t.length-1;s++){let[r,a]=[t[s],t[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.max(1,Math.round(o/1.1));for(let l=0;l<=c;l++){let f=l/c,h=r[0]+(a[0]-r[0])*f,u=r[1]+(a[1]-r[1])*f;(l<c||s===t.length-2)&&n.box(h,0,u,.13,i*(1+n.r()*.14),.13,e,{j:.15,ry:n.r()})}for(let l of[.36,.72])n.beam([r[0],i*l,r[1]],[a[0],i*(l+(n.r()-.5)*.06),a[1]],.07,n.j(e,.1),{d:.05})}},brazier(n,t,e,i=1,s=1,r=0){for(let a=0;a<3;a++){let o=a/3*6.283;n.beam([t+Math.sin(o)*.3*s,r,e+Math.cos(o)*.3*s],[t+Math.sin(o)*.1*s,r+i,e+Math.cos(o)*.1*s],.07*s,"#34302f")}n.lathe(t,r+i-.12*s,e,[[.12*s,0],[.36*s,.3*s],[.3*s,.32*s],[.12*s,.2*s],[0,.2*s]],8,"#4a4340"),n.fires.push([...n.at(t,r+i+.1*s,e).toArray(),.85*s])},lamp(n,t,e,i,s=0,r=2.1){n.push(e,0,i,s),n.beam([0,0,0],[0,r,0],.12,t.post,{n:5}),n.beam([0,r-.12,0],[.55,r-.06,0],.08,t.post),n.beam([0,r-.55,0],[.35,r-.1,0],.06,t.post),n.em=1.4,n.box(.5,r-.5,0,.2,.27,.2,"#e8a53a",{j:0}),n.em=0,n.box(.5,r-.24,0,.28,.07,.28,"#33291f"),n.box(.5,r-.55,0,.25,.06,.25,"#33291f"),n.lamps.push([...n.at(.5,r-.37,0).toArray(),1]),n.pop()},chim(n,t,e,i,s,r,a){n.box(t,e,i,.55*r,s,.55*r,a,{j:.06});for(let o=0;o<s*5;o++)n.box(t+(n.r()-.5)*.3*r,e+n.r()*(s-.2),i+(n.r()<.5?-1:1)*.275*r,.22*r,.14,.05,a,{j:.22});n.box(t,e+s,i,.72*r,.13,.72*r,Ce(a,"#222",.25)),n.box(t,e+s+.1,i,.34*r,.06,.34*r,"#1c1613"),n.smokes.push(n.at(t,e+s+.2,i).toArray())},rocks(n,t,e,i,s,r,a=.4){n.with("kaya",()=>{for(let o=0;o<i;o++){let c=n.r()*6.28,l=Math.sqrt(n.r())*s,f=a*(.5+n.r());n.ball(t+Math.sin(c)*l,f*.25,e+Math.cos(c)*l,f,r,{d:1,rough:.16,sy:.72,j:.1})}})},stones(n,t,e,i,s,r,a=0){s=Math.round(s*.3);let o=n.mat;n.mat=ze.kaya,r=Ce(r,"#ffffff",.05);for(let c=0;c<s;c++){let l=n.r()*4|0,f=n.r()-.5,h=.26+n.r()*.3,u=.15+n.r()*.14,d=a+n.r()*Math.max(.01,e-u);l<2?n.box(f*(t-h),d,(l?1:-1)*i/2,h,u,.09,r,{j:.2}):n.box((l===2?1:-1)*t/2,d,f*(i-h),.09,u,h,r,{j:.2})}n.mat=o},rstones(n,t,e,i,s,r=0,a=t){i=Math.round(i*.22);let o=n.mat;n.mat=ze.kaya;for(let c=0;c<i;c++){let l=n.r()*6.283,f=r+n.r()*(e-.2),h=t+(a-t)*(f-r)/e;n.box(Math.sin(l)*h,f,Math.cos(l)*h,.3+n.r()*.34,.16+n.r()*.18,.12,s,{j:.22,ry:l})}n.mat=o},anvil(n,t,e){n.cyl(t,0,e,.24,.2,.42,7,"#6d4727",{cap:1}),n.box(t,.42,e,.2,.12,.16,"#3e4249"),n.box(t,.52,e,.56,.14,.2,"#565b63")},rack(n,t,e,i,s){n.push(e,0,i,s);for(let r of[-1,1])n.box(r*.75,0,0,.1,1.15,.1,t.post);n.box(0,.95,0,1.6,.09,.09,t.post),n.box(0,.3,0,1.6,.09,.09,t.post);for(let r=0;r<5;r++){let a=-.55+r*.28;n.beam([a,.05,.16],[a,1.45,.02],.05,t.wood2),r%2?n.box(a,1.4,.02,.13,.3,.04,"#b8bfc6",{tp:.1}):n.box(a+.1,1.18,.03,.24,.24,.04,"#b8bfc6")}n.pop()},target(n,t,e,i){n.push(t,0,e,i);for(let s of[-1,1])n.beam([s*.4,0,-.2],[s*.1,1.35,0],.07,"#6d4727");n.push(0,.85,.06,0,1,Rt/2-.12),[[.55,"#d9bd84"],[.4,"#b4342b"],[.25,"#f0e0bb"],[.11,"#b4342b"]].forEach(([s,r],a)=>n.cyl(0,0,0,s,s,.1+a*.02,12,r,{cap:1})),n.pop(),n.pop()},dummy(n,t,e,i){n.push(t,0,e,i),n.beam([0,0,0],[0,1.5,0],.1,"#6d4727"),n.beam([-.5,1.05,0],[.5,1.05,0],.09,"#6d4727"),n.cyl(0,.55,0,.2,.26,.65,7,"#cfae6b",{j:.1,cap:1}),n.ball(0,1.42,0,.19,"#d8bb7c"),n.cyl(0,1.5,0,.22,.04,.2,7,"#6b7077"),n.cyl(-.42,.82,.1,.02,.02,.02,4,"#444"),n.pop()},hay(n,t,e,i=1){n.lathe(t,0,e,[[.62*i,0],[.72*i,.3*i],[.52*i,.75*i],[.12*i,1.1*i],[0,1.12*i]],9,"#c4a55c",{rib:1})},bale(n,t,e,i,s=0){n.box(t,s,e,.9,.5,.5,"#c2a158",{ry:i,j:.1}),n.box(t,s,e,.06,.52,.52,"#7a5a26",{ry:i})},horse(n,t,e,i,s="#7a4a28",r){n.push(t,0,e,i,.95);let a=Ce(s,"#1c120a",.6);for(let[c,l]of[[-.17,.42],[.17,.42],[-.17,-.45],[.17,-.45]])n.beam([c,.72,l],[c,.1,l+.02],.13,s,{tp:.7}),n.box(c,0,l+.02,.12,.12,.14,a);n.push(0,.92,0,0,[.62,.72,1.5]),n.ball(0,0,0,.42,s,{d:1,j:.03}),n.pop();let o=r?[0,.35,1.12]:[0,1.62,.95];if(n.beam([0,1,.45],o,.27,s,{d:.34,tp:.75}),n.beam(o,[0,o[1]-.16,o[2]+.42],.2,s,{d:.24,tp:.75}),!r)for(let c of[-1,1])n.box(c*.07,o[1]+.06,o[2],.05,.16,.05,s);n.beam([0,1.2,.42],[0,o[1]+.08,o[2]-.12],.09,a,{d:.22}),n.beam([0,1.1,-.62],[0,.5,-.86],.12,a),n.pop()},cart(n,t,e,i,s){n.push(t,0,e,i);for(let r of[-1,1])G.wheel(n,r*.62,.42,0,.42);n.box(0,.5,0,1.05,.1,1.7,"#8a5c34");for(let r of[-1,1])n.box(r*.52,.6,0,.07,.34,1.7,"#9a6a3c",{j:.1});if(n.box(0,.6,-.82,1.05,.34,.07,"#9a6a3c"),n.beam([-.3,.55,.85],[-.24,.3,1.75],.07,"#6d4727"),n.beam([.3,.55,.85],[.24,.3,1.75],.07,"#6d4727"),s==="g")for(let r=0;r<5;r++)G.sack(n,(r%2-.5)*.5,-.5+r*.25,.3,.6);else if(s==="c")G.crate(n,-.2,-.4,.5,.1,.6),G.crate(n,.15,.2,.5,.3,.6);else if(s)for(let r=0;r<9;r++)n.ball((n.r()-.5)*.7,.72+n.r()*.15,(n.r()-.5)*1.2,.2,s,{d:0,j:.15});n.pop()},wheel(n,t,e,i,s){n.push(t,e,i,0,1,0,Rt/2);let r=10;for(let a=0;a<r;a++){let o=a/r*6.283,c=(a+1)/r*6.283;n.beam([Math.sin(o)*s,0,Math.cos(o)*s],[Math.sin(c)*s,0,Math.cos(c)*s],.09,"#5a3a20"),a%2&&n.beam([0,0,0],[Math.sin(o)*s,0,Math.cos(o)*s],.05,"#7a4f2c")}n.cyl(0,-.09,0,.1,.1,.18,6,"#3b3c40",{cap:1,bot:1}),n.pop()},well(n,t,e,i){n.push(e,0,i),n.cyl(0,0,0,.75,.72,.62,10,t.stone,{j:.16}),n.cyl(0,.62,0,.8,.8,.1,10,t.stone2,{j:.1}),n.cyl(0,.73,0,.55,.55,.01,10,"#1d2b33",{cap:1,top:"#24455a"});for(let s of[-1,1])n.box(s*.7,.6,0,.12,1.25,.12,t.post);n.beam([-.8,1.55,0],[.8,1.55,0],.12,t.wood2,{n:6}),n.gable(0,1.85,0,1.6,1.2,.55,t.roof,{rows:3,e:.12,trim:t.post}),n.beam([.1,1.5,0],[.1,1,0],.03,"#c9b07a"),n.cyl(.1,.8,0,.11,.14,.22,7,t.wood2,{cap:1}),n.pop()},crenel(n,t,e,i,s,r=.36,a=.3){for(let[o,c,l]of[[t,e,0],[e,t,1]]){let f=Math.max(2,Math.round(o/(r+a)));for(let h=0;h<=f;h++){if(l&&(h===0||h===f))continue;let u=-o/2+h*o/f;for(let d of[-1,1])l?n.box(d*c/2,i,u,.2,.3,r,s,{j:.05}):n.box(u,i,d*c/2,r,.3,.2,s,{j:.05})}}},dome(n,t,e,i,s,r,a={}){if(r==="#3f9f9d"&&(r="#3b8a8c"),r==="#e0c49c"&&(r="#c98a6c"),n.skel){n.cyl(t,e-.02,i,s*1.08,s*1.05,.22+s*.1,a.n||18,"#e0c49c");return}let o=n.kind;n.kind=2,s>.5&&n.cyl(t,e-.02,i,s*1.06,s*1.04,.13+s*.07,a.n||18,r==="#d6a748"?"#3f9f9d":"#c98467",{smooth:1});let c=[],l=s*(a.h||1.05);for(let f=0;f<=9;f++){let h=f/9,u=s*Math.cos(h*Rt/2)*(1+.1*Math.sin(h*Rt)*(a.on??1));c.push([f===9?0:u,l*Math.sin(h*Rt/2)+(h>.7?(h-.7)*s*.5:0)])}n.lathe(t,e,i,c,a.n||18,r,{rib:a.rib??1}),n.beam([t,e+l+s*.12,i],[t,e+l+s*.12+.34*Math.sqrt(s),i],.06,"#d6a748"),n.ball(t,e+l+s*.15+.14,i,.11*Math.sqrt(s)+.02,"#d6a748",{d:1}),n.kind=o},finial(n,t,e,i,s,r){let a=[[0,0,0],[.22,.34,0],[.34,.72,0],[.62,.92,0]];for(let o=0;o<3;o++)n.beam([t+a[o][0]*s,e+a[o][1],i],[t+a[o+1][0]*s,e+a[o+1][1],i],.17-o*.03,r.trim);n.beam([t+.34*s,e+.74,i],[t+.2*s,e+1.02,i],.07,r.trim)},antler(n,t,e,i,s,r=0){n.push(t,e,i,r,s);let a="#c2ab86";for(let o of[-1,1]){let c=[[.05,0,0],[.3,.28,0],[.52,.62,.04],[.5,1.05,.1],[.36,1.38,.1]];for(let l=0;l<4;l++)n.beam([c[l][0]*o,c[l][1],c[l][2]],[c[l+1][0]*o,c[l+1][1],c[l+1][2]],.11-l*.018,a,{n:5,tp:.85,e:.01});for(let[l,f,h]of[[1,.3,.22],[2,.3,.26],[3,.26,.26],[2,-.12,.34]])n.beam([c[l][0]*o,c[l][1],c[l][2]],[(c[l][0]+f)*o,c[l][1]+h,c[l][2]+.05],.065,a,{n:4,tp:.25})}n.pop()},awning(n,t,e,i,s,r,a,o,c="#d9c08a",l="#f3e6c6"){if(n.skel)return;n.push(e,0,i,o);for(let m of[-1,1])n.beam([m*(s/2-.06),0,r/2],[m*(s/2-.06),a,r/2],.1,t.dark,{n:5});let f=n.kind;n.kind=4;let h=6,u=4,d=m=>a+.55*(1-m)-.22*Math.sin(m*Rt);for(let m=0;m<h;m++)for(let x=0;x<u;x++){let p=-s/2+m*s/h,g=p+s/h,_=x/u,y=(x+1)/u,M=-r/2+_*r*1.06,w=-r/2+y*r*1.06,b=m%2?c:l;n.quad([p,d(y),w],[g,d(y),w],[g,d(_),M],[p,d(_),M],b),n.quad([g,d(y)-.03,w],[p,d(y)-.03,w],[p,d(_)-.03,M],[g,d(_)-.03,M],Ce(b,"#2a1c10",.5))}n.kind=f,n.pop()},pot(n,t,e,i=1,s="#b8734f",r=0){n.with("siva",()=>{n.lathe(t,r,e,[[.18*i,0],[.34*i,.22*i],[.36*i,.42*i],[.24*i,.62*i],[.27*i,.72*i],[.2*i,.72*i],[.17*i,.6*i]],10,s)})},shield(n,t,e,i,s="#8a5a3c"){n.push(t,.42,e,i,1,Rt/2-.28),n.cyl(0,0,0,.44,.44,.06,14,s,{cap:1,bot:1}),n.cyl(0,.01,0,.47,.47,.05,14,"#8d949a"),n.ball(0,.08,0,.11,"#aab0b5",{d:0}),n.pop()},low(n,t,e,i=.85){for(let s=0;s<e.length-1;s++){let[r,a]=[e[s],e[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.atan2(-(a[1]-r[1]),a[0]-r[0]);n.box((r[0]+a[0])/2,0,(r[1]+a[1])/2,o,i,.5,t.stone,{ry:c,j:.05});let l=Math.round(o/.6);n.with("kaya",()=>{for(let f=0;f<l;f++)n.box(r[0]+(a[0]-r[0])*(f+.5)/l,i-.04,r[1]+(a[1]-r[1])*(f+.5)/l,.54,.16+n.r()*.1,.58,Ce(t.stone,"#7f9a58",.3*n.r()),{ry:c,j:.1,tp:.92})})}for(let s of e)n.box(s[0],0,s[1],.72,i+.5,.72,t.stone,{j:.05}),n.with("kaya",()=>n.box(s[0],i+.48,s[1],.82,.18,.82,t.stone,{j:.08,tp:.9}))},tent(n,t,e,i,s,r){let a="#efe6cd",o="#d6a748",c=n.kind;n.push(e,0,i),n.kind=4;let l=8;n.with("kumas",()=>{for(let f=0;f<l;f++){let h=f/l*6.283,u=(f+1)/l*6.283,d=(m,x,p)=>[Math.sin(m)*x,p,Math.cos(m)*x];f!==l-1&&n.quad(d(h,s*1.05,0),d(u,s*1.05,0),d(u,s*.92,r*.55),d(h,s*.92,r*.55),f%2?a:Ce(a,"#c9b58a",.25)),n.quad(d(h,s*1.12,r*.52),d(u,s*1.12,r*.52),d(u,s*.3,r*.88),d(h,s*.3,r*.88),f%2?a:Ce(a,"#c9b58a",.25)),n.tri(d(h,s*.3,r*.88),d(u,s*.3,r*.88),[0,r*1.15,0],Ve(a)),n.quad(d(h,s*1.13,r*.42),d(u,s*1.13,r*.42),d(u,s*1.13,r*.54),d(h,s*1.13,r*.54),"#c89a42")}}),n.kind=0,n.cyl(0,0,0,s*.86,s*.86,r*.5,8,"#33261a"),n.beam([0,r,0],[0,r*1.35,0],.06,t.dark),n.ball(0,r*1.38,0,.08,o,{d:0}),n.kind=c,n.pop()},scaf(n,t,e,i){let s="#a07a54",r="#7a5a3c";for(let a of[-1,1]){for(let o of[-e*.55,e*.15,e*.8])n.beam([a*e*.92,0,o],[a*e*.92,i,o],.12,r,{n:5});for(let o of[i*.42,i*.82])n.box(a*e*.92,o,e*.12,.75,.08,e*1.5,s,{j:.1});n.beam([a*e*.92,.1,-e*.5],[a*e*.92,i*.8,e*.75],.08,r)}G.logs(n,-e*.45,e*1.02,4,2,1.5,.16),n.with("kaya",()=>{for(let a=0;a<7;a++)n.box(e*.3+a%3*.46,(a/3|0)*.3,e*1,.42,.28,.34,t.stone,{j:.1})});for(let a of[-1,0,1])n.workers.push([a*e*.55,e*(a?.92:1.15),Rt+a*.5,1])},tree(n,t,e,i,s){if(n.skel)return;n.oak=[...n.at(t,e-.95,i).toArray(),7.6*s]},rune(n,t,e,i,s,r){n.push(e,0,i,r),n.box(0,0,0,.62,s,.3,t.stone,{tp:.6,j:.1});let a=n.em;n.em=1.5;for(let o=0;o<3;o++)n.box((o%2-.5)*.12,s*(.25+o*.2),.14,.06,s*.16,.03,"#3fae52",{j:0}),n.box(0,s*(.31+o*.2),.14,.2,.05,.03,"#3fae52",{j:0,rz:.5});n.em=a,n.pop()}},nl=(n,t)=>{let e=[...n];return e.m=ze[t],e},Oh=n=>n<2?nl([.2,.115,.062],"kkiremit"):n<3?nl([.235,.1,.062],"kkiremit"):nl([.098,.142,.205],"kkiremit"),ux={4:3.42,6:4.62,8:5.66},Or;function il(n,t,e,i,s,r,a,o,c,l={}){let f=n;Or&&(n={kit:(x,p,g,_,y,M)=>f.kit(x,p,g,_,y,M,Or)});let h=t/a/2,u=i/3.06,d=Math.min(h,.75),m=r?"UnevenBrick":"Plaster";for(let x=0;x<a;x++){let p=(x+.5)*t/a-t/2,g=o(x),_=[h,u,d];if(g==="kapi"){n.kit("Wall_"+m+"_Door_Flat",p,e,s,0,_);let y=[Math.min(h*1.15,.62),u,d];n.kit("DoorFrame_Flat_WoodDark",p,e,s,0,y),n.kit("Door_1_Flat",p-.51*y[0],e,s+.02,0,y)}else g==="pen"?(n.kit("Wall_"+m+"_Window_Wide_Flat",p,e,s,0,_),n.kit("Window_Wide_Flat1",p,e,s,0,_),l.kep&&n.kit("WindowShutters_Wide_Flat_Open",p,e,s-.1*d,0,[h*.78,u,d])):g==="kemer"?(n.kit("Wall_"+m+"_Window_Wide_Round",p,e,s,0,_),n.kit("Window_Wide_Round1",p,e,s,0,_)):g==="kemerkapi"?(n.kit("Wall_"+m+"_Door_Round",p,e,s,0,_),n.kit("DoorFrame_Round_WoodDark",p,e,s,0,_),n.kit("Door_1_Round",p-.51*h,e,s+.02,0,_)):n.kit(g==="izgara"&&!r?"Wall_Plaster_WoodGrid":g==="L"&&!r?"Wall_Plaster_Straight_L":g==="R"&&!r?"Wall_Plaster_Straight_R":"Wall_"+m+"_Straight",p,e,s,0,_)}}function fx(n,t,e,i,s,r,a={}){let o=a.sp||(i<3?4:i<5.4?6:8),c={4:[4,6,8],6:[6,8,10],8:[8,10,12]}[o],l=c.reduce((h,u)=>Math.abs(u-o*e/i)<Math.abs(h-o*e/i)?u:h),f=s/ux[o];if(n.skel){n.gable(0,t,0,e,i,s,"#5a6a80",{e:.3});return}n.kit(`Roof_RoundTiles_${o}x${l}`,0,t,0,Rt/2,[i/o,f,e/l],{kkiremit:Oh(r)});for(let h of[-1,1])n.kit("Roof_Front_Brick"+o,h*(e/2-.02),t,0,h*Rt/2,[i/o,f,.6])}function dx(n,t,e,i,s,r,a){let o=a.base??.4,c=n.r,l=a.fl||(r>2.95?2:1),f=r/l,h=Math.max(1,Math.round(i/1.45)),u=Math.max(1,Math.round(s/1.45));if(o&&n.with("kmoloz",()=>{n.box(0,0,0,i+.26,o,s+.26,$e("kmoloz",.95),{j:.03}),n.with("kpervaz",()=>{for(let g of[-1,1])n.box(0,o-.1,g*(s/2+.06),i+.36,.12,.2,$e("kpervaz",1.05),{j:.03}),n.box(g*(i/2+.06),o-.1,0,.2,.12,s+.36,$e("kpervaz",1.05),{j:.03})})}),n.box(0,o,0,i-.32,r,s-.32,"#1d130c",{j:0}),a.open)return;let d=a.door===0?-1:px(Math.round(((a.dx||0)+i/2)/i*h-.5),h);for(let g=0;g<l;g++){let _=a.tas??(g===0&&e>2&&(l>1||r>1.9)),y=o+g*f,M=g&&!a.duz?.1:0,w=i+M*2,b=s+M*2;for(let[S,R,E,N,z]of[[w,h,b/2,0,1],[w,h,b/2,Rt,0],[b,u,w/2,Rt/2,0],[b,u,w/2,-Rt/2,2]]){let k=(R-1)/2,O=c()*9|0;n.push(0,0,0,N),il(n,S,y,f,E,_,R,W=>g===0&&z===1&&W===d?"kapi":g===0&&z===2&&a.gd?Math.abs(W-k)<.6?"kemerkapi":"duz":a.win===0?R>2&&W===0?"L":R>2&&W===R-1?"R":"izgara":R>2&&(W===0||W===R-1)?g||R>3&&(W+O)%2?W?"R":"L":"pen":R<3?R===1||(W+O)%2?"pen":"izgara":Math.abs(W-k)%2<.6?"pen":"izgara",0,{kep:e>1&&g===l-1&&z===1}),n.pop()}let v=Math.min(1,f/2.2);for(let S of[-1,1])for(let R of[-1,1])n.kit("Corner_ExteriorWide_Wood",S*w/2,y,R*b/2,0,[.85*v,f/3,.85*v]);M&&n.with("kahsap",()=>{for(let S of[-1,1]){n.box(0,y-.1,S*b/2,w+.16,.16,.18,$e("kahsap",.9),{j:.04}),n.box(S*w/2,y-.1,0,.18,.16,b+.16,$e("kahsap",.9),{j:.04});let R=Math.max(2,h);for(let E=0;E<=R;E++)n.beam([(E/R-.5)*i,y-.42,S*(s/2+.02)],[(E/R-.5)*i,y-.08,S*(b/2+.04)],.1,$e("kahsap",.8))}})}let m=o+r,x=l>1&&!a.duz?.2:0,p=(a.rh??s*.62)*1.12;if(!a.noroof){if(fx(n,m,i+x,s+x,p,e,a),e>2&&!a.nofin)for(let g of[-1,1])G.finial(n,g*(i/2+.32),m+p+.02,0,g,t);if(e>3&&i>4&&a.cum!==0&&!n.skel)for(let g of i>5.5?[-.24,.24]:[0])n.kit("Roof_Dormer_RoundTile",g*i,m+p*.2,s*.3,-Rt/2,[s*.2,s*.2,s*.2],{kkiremit:Oh(e)})}o>.3&&d>=0&&G.steps(n,(d+.5)*i/h-i/2,s/2+.08,1.3,2,t.stone),a.chim&&(n.kit("Prop_Chimney2",i*.28,o+r*.6,-s*.22,0,[.62,(r*.4+p*.95)/3,.62]),n.smokes.push(n.at(i*.28,o+r+p*.98,-s*.22).toArray()))}var px=(n,t)=>Math.max(0,Math.min(t-1,n));function mx(n,t,e,i,s,r){let a=i*1.9,o=s*.74,c=Math.max(1,Math.round(o/1.7));n.with("kmoloz",()=>{n.box(0,0,0,a+.42,.45,a+.42,$e("kmoloz",.9),{j:.03}),n.box(0,.4,0,a,o-.4,a,$e("kmoloz",1),{j:.02,tp:.96})}),n.with("kpervaz",()=>{for(let d of[-1,1])for(let m of[-1,1])for(let x=0;x<o/.36;x++)n.box(d*a/2*.985,.42+x*.36,m*a/2*.985,x%2?.4:.26,.33,x%2?.26:.4,$e("kpervaz",1.02),{j:.08})});for(let d=0;d<4;d++)for(let m=0;m<c;m++)(d+m)%2===0&&!(r.door&&d===0&&m===0)&&(n.push(0,0,0,d*Rt/2),G.win(n,t,0,0,.7+(m+.35)*(o-.6)/c,a/2*.985,0,.4,.55),n.pop());let l=a*1.24,f=Math.max(1.1,s*.3);n.with("kahsap",()=>{for(let d=0;d<4;d++){n.push(0,0,0,d*Rt/2);for(let m of[-.42,0,.42])n.beam([m*a,o-.5,a/2*.95],[m*l,o+.04,l/2],.13,$e("kahsap",.8));n.pop()}n.box(0,o-.02,0,l+.1,.16,l+.1,$e("kahsap",.85),{j:.03})}),n.box(0,o+.1,0,l-.25,f,l-.25,"#1d130c",{j:0});for(let d=0;d<4;d++)n.push(0,0,0,d*Rt/2),il(n,l,o+.12,f,l/2,0,l>2.7?2:1,()=>"pen"),n.pop();for(let d of[-1,1])for(let m of[-1,1])n.kit("Corner_ExteriorWide_Wood",d*l/2,o+.12,m*l/2,0,[.7,f/3,.7]);let h=o+.12+f,u=l/4.1;n.skel?n.croof(0,h,0,l*.8,l*.9,4,"#5a6a80",{n:4,rot:Rt/4}):n.kit("Roof_Tower_RoundTiles",0,h+.02,0,0,[u,u*.8,u],{kkiremit:Oh(e)}),n.beam([0,h+5*u,0],[0,h+5.4*u+.9,0],.07,t.dark),G.flag(n,0,h+5.4*u+.65,0,1,.5,t.ban,.4),G.cloth(n,0,o-.35,a/2+.04,i*.62,s*.34,t.ban,t.gold),r.fire!==0&&n.lamps.push([...n.at(0,o+f*.5,0).toArray(),1.1])}var ed={get kmoloz(){return nl([.3,.29,.245],"kmoloz")}};function Ba(n,t,e,i,s,r,a,o={}){Or=ed;let c=2*t*Math.tan(Rt/s)*1.01;for(let l=0;l<s;l++){let f=l/s*2*Rt;if(n.push(0,0,0,f),il(n,c,e,i,t,r,1,()=>a(l),0,{}),n.pop(),o.direk!==0){let h=f+Rt/s,u=t/Math.cos(Rt/s);n.with("kahsap",()=>n.box(Math.sin(h)*u,e-.02,Math.cos(h)*u,o.dk||.22,i+.04,o.dk||.22,$e("kahsap",.72),{ry:h,j:.05}))}}Or=null}function gx(n,t,e,i,s,r,a,o){let c=(i+s)/4,l=i/(2*c),f=s/(2*c),h=r*.9,u=a.base??.4,d=c>3,m=d?14:c>1.7?10:8;if(n.push(0,0,0,0,[l,1,f]),n.with("kmoloz",()=>n.cyl(0,0,0,c+.34,c+.22,u,18,$e("kmoloz",.88),{cap:1,j:.04})),Ba(n,c*.985,u,h,m,1,x=>{if(x===0)return a.door===0||a.open?"duz":"kemerkapi";if(a.win===0)return"duz";let p=Math.min(x,m-x);return p===(d?2:1)+(m<10,0)||p===(d?5:3)?"kemer":"duz"},{dk:d?.32:.22}),n.with("kahsap",()=>{n.cyl(0,u+h-.1,0,c+.2,c+.2,.2,m,$e("kahsap",.8),{rot:Rt/m});for(let x=0;x<m*2;x++){let p=(x+.5)/m*Rt,g=c+.5;n.beam([Math.sin(p)*c*.9,u+h+.02,Math.cos(p)*c*.9],[Math.sin(p)*g,u+h-.12,Math.cos(p)*g],.11,$e("kahsap",.75))}}),!a.noroof){let x=a.rh??c*.82;n.croof(0,u+h+.02,0,c+.72,x*1.06,Math.round(c*9),o,{r1:c*.22,bell:1,kind:3,j:.16}),n.cyl(0,u+h-.06,0,c+.8,c+.74,.15,20,e>2?t.trim:t.wood2,{cap:0}),n.with("kmoloz",()=>n.cyl(0,u+h+x-.1,0,c*.25,c*.2,.32,9,$e("kmoloz",.95),{cap:1,j:.08,top:"#241a14"})),a.smoke&&n.smokes.push(n.at(0,u+h+x+.3,0).toArray())}if(n.pop(),a.door!==0&&!a.open){let x=s/2+.1;n.em=1.5;for(let p of[-1,1])n.beam([p*.16,u+h*.84,x+.02],[0,u+h*.96,x+.02],.045,"#3fae52");n.em=0,u>.3&&G.steps(n,0,x+.02,1.3,2,t.stone)}}function xx(n,t,e,i,s,r,a,o){Or=ed;let c=Math.max(a.base??.4,.4),l=(a.base??.4)+r-c,f=c+l,h=Math.max(1,Math.round(i/1.4)),u=Math.max(1,Math.round(s/1.4)),d=l>2.9?2:1,m=t.dark;if(n.with("kmoloz",()=>n.box(0,0,0,i+.3,c,s+.3,$e("kmoloz",.9),{j:.04})),n.with("kpervaz",()=>{for(let p of[-1,1])n.box(0,c-.1,p*(s/2+.08),i+.4,.12,.2,$e("kpervaz",1),{j:.03}),n.box(p*(i/2+.08),c-.1,0,.2,.12,s+.4,$e("kpervaz",1),{j:.03})}),!a.open){let p=a.door===0?-1:Math.max(0,Math.min(h-1,Math.round((a.dx||0)/i*h+(h-1)/2))),g=l*(d>1?.5:1);for(let _=0;_<d;_++)for(let[y,M,w,b,v]of[[i,h,s/2,0,1],[i,h,s/2,Rt,0],[s,u,i/2,Rt/2,2],[s,u,i/2,-Rt/2,2]]){let S=(M-1)/2;n.push(0,0,0,b),il(n,y,c+_*g,g,w,_?0:1,M,R=>!_&&v===1&&R===p?"kemerkapi":a.win===0?"duz":_?(R+v)%2?"kemer":"izgara":v===2?Math.abs(R-S)<.6?"kemer":"duz":(R-Math.max(p,0))%2?"kemer":"duz",0,{}),n.pop()}if(p>=0){let _=(p+.5)*i/h-i/2;n.em=1.5;for(let y of[-1,1])n.beam([_+y*.16,c+g*.86,s/2+.12],[_,c+g*.97,s/2+.12],.045,"#3fae52");n.em=0,c>.3&&G.steps(n,_,s/2+.1,1.3,2,t.stone)}}n.with("kahsap",()=>{let p=$e("kahsap",.74);for(let g of[-1,1])for(let _ of[-1,1])n.box(g*i/2,c,_*s/2,.3,l,.3,p,{j:.05});for(let g of[-1,1]){n.box(0,f-.14,g*s/2,i+.3,.2,.24,p,{j:.04}),n.box(g*i/2,f-.14,0,.24,.2,s+.3,p,{j:.04});for(let y=1;y<h;y++)a.open||n.box(-i/2+y*i/h,c,g*(s/2+.02),.17,l,.16,p,{j:.06});let _=Math.max(3,h*2);for(let y=0;y<=_;y++)n.beam([(y/_-.5)*i,f+.08,g*s*.4],[(y/_-.5)*i,f-.12,g*(s/2+.42)],.1,p)}});let x=(a.rh??s*.5)*1.25;if(!a.noroof){for(let p of[-1,1])n.with("ksiva",()=>n.gfill(p*(i/2-.03),f,0,s,x,$e("ksiva",.98),p)),n.with("kahsap",()=>{let g=$e("kahsap",.74);for(let _ of[-1,1])n.beam([p*(i/2+.02),f,_*s*.27],[p*(i/2+.02),f+x*.8,0],.14,g),n.beam([p*(i/2+.02),f+x*.36,_*s*.3],[p*(i/2+.02),f+x*.36,0],.13,g);n.box(p*(i/2+.02),f,0,.16,x,.16,g)});n.gable(0,f,0,i,s,x,o,{trim:t.trim,e:.55,sag:-.12,ex:.6}),e>2&&!a.nofin&&G.antler(n,i/2+.5,f+x+.05,0,.66,Rt/2)}a.chim&&n.kit("Prop_Chimney2",i*.28,f+(a.rh??s*.5)*.3,-s*.16,0,[.62,.62,.62]),a.chim&&n.smokes.push(n.at(i*.28,f+(a.rh??s*.5)*.3+2,-s*.16).toArray()),Or=null}function sn(n,t,e,i,s,r,a,o,c,l={}){if(n.push(s,l.y||0,r,l.ry||0),e===0&&ci.Wall_Plaster_Straight){dx(n,t,l.t??i,a,o,c,l),n.pop();return}let f=mi(t,l.t??i),h=l.base??.4;if(e===2&&ci.Wall_Plaster_Straight){(l.long??a/o>1.18?xx:gx)(n,t,l.t??i,a,o,c,l,f),n.pop();return}if(e===0){h&&(n.box(0,0,0,a+.24,h,o+.24,t.stone2,{j:.04}),G.stones(n,a+.24,h,o+.24,(a+o)*5|0,t.stone));let x=Math.max(3,Math.round(c/.34)),p=c/x,g=Ve("#2a1a0f");if(n.box(0,h,0,a-.1,c,o-.1,g,{j:0}),!l.open)for(let M=0;M<x;M++){let w=Ce(t.wood,t.wood2,n.r()),b=h+M*p;for(let v of[-1,1])n.box(0,b+.015,v*(o/2-.06),a+(M%2?.3:0),p-.03,.16,w,{j:.09}),n.box(v*(a/2-.06),b+.015,0,.16,p-.03,o+(M%2?0:.3),w,{j:.09})}for(let M of[-1,1])for(let w of[-1,1])n.box(M*a/2,h,w*o/2,.26,c+.05,.26,t.dark,{j:.1});let _=l.rh??o*.62,y=h+c;if(!l.noroof){for(let M of[-1,1]){n.gfill(M*(a/2-.02),y,0,o,_,t.wood2,M);for(let w=0;w<4;w++){let b=(w-1.5)*o/5;n.box(M*(a/2+.02),y,b,.06,Math.max(.1,_*(1-Math.abs(b)/(o/2))-.08),.07,t.dark)}n.box(M*(a/2+.02),y-.06,0,.14,.16,o,t.dark)}if(n.gable(0,y,0,a,o,_,f,{trim:i>2?t.trim:t.post,e:l.e??.4,sag:.1,ex:.5,bat:l.bat}),i>2&&!l.nofin)for(let M of[-1,1])G.finial(n,M*(a/2+.4),y+_+.1,0,M,t)}}else if(e===1){let x=t.wall;n.box(0,0,0,a+.22,h,o+.22,t.stone2,{j:.04}),n.box(0,h,0,a,c,o,x,{tp:.96,j:.03});for(let g=0;g<0;g++){let _=n.r()*4|0,y=n.r()-.5,M=.3+n.r()*.3,w=h+n.r()*(c-.3),b=1-.04*(w-h)/c;_<2?n.box(y*(a-M)*b,w,(_?1:-1)*o/2*b,M,.17,.05,x,{j:.14}):n.box((_===2?1:-1)*a/2*b,w,y*(o-M)*b,.05,.17,M,x,{j:.14})}let p=h+c;if(!l.open){let g=Math.round(a/.8);for(let _=0;_<g;_++)for(let y of[1])n.beam([(_-(g-1)/2)*.8,p-.5,y*o/2*.9],[(_-(g-1)/2)*.8,p-.5,y*(o/2+.22)],.13,t.wood,{n:5})}if(n.box(0,p-.3,0,a*.963+.06,.3,o*.963+.06,i>2?t.trim:t.acc,{j:.02}),n.box(0,p-.02,0,a*.96+.2,.1,o*.96+.2,t.wall,{j:.02}),n.box(0,h,0,a+.06,.42,o+.06,t.stone2,{j:.03}),!l.noroof){n.box(0,p+.02,0,a*.96,.1,o*.96,Ce(x,"#8a5f36",.3),{j:.02}),n.push(0,0,0);for(let[g,_,y,M]of[[0,1,a*.96,.2],[0,-1,a*.96,.2],[1,0,.2,o*.96],[-1,0,.2,o*.96]])n.box(g*(a*.48-.1),p,_*(o*.48-.1),y,.32,M,x,{j:.04});i>1&&!l.nocren&&G.crenel(n,a*.96-.2,o*.96-.2,p+.3,x),n.pop()}}else if(l.long??a/o>1.18){let x=Math.max(h,.5);n.box(0,0,0,a+.2,x,o+.2,t.stone,{j:.04}),G.stones(n,a+.2,x,o+.2,30,t.stone);let p=h+c-x;l.open||n.box(0,x,0,a-.06,p,o-.06,t.wall,{j:.02});let g=t.dark,_=x,y=x+p;for(let b of[-1,1])for(let v of[-1,1])n.box(b*a/2,_,v*o/2,.24,p,.24,g);let M=Math.max(2,Math.round(a/1.5));for(let b of[-1,1]){for(let v of[_,y-.16,_+p*.5])v!==_+p*.5&&(n.box(0,v,b*o/2,a+.12,.17,.16,g),n.box(b*a/2,v,0,.16,.17,o+.12,g));for(let v=1;v<M;v++)n.box(-a/2+v*a/M,_,b*o/2,.15,p,.13,g);for(let v of[-1,1])n.beam([v*(a/2-.1),_+.1,b*o/2],[v*(a/2-a/M+.1),y-.1,b*o/2],.12,g),n.beam([b*a/2,_+.1,v*(o/2-.1)],[b*a/2,y-.1,v*.2],.12,g)}let w=(l.rh??o*.5)*1.25;if(!l.noroof){for(let b of[-1,1]){n.gfill(b*(a/2-.03),y,0,o,w,t.wall,b);for(let v of[-1,1])n.beam([b*a/2,y,v*o*.25],[b*a/2,y+w*.75,0],.12,g);n.box(b*a/2,y,0,.14,w,.14,g),n.box(b*(a/2+.01),y-.05,0,.17,.18,o+.1,g)}n.gable(0,y,0,a,o,w,f,{trim:t.trim,e:.5,sag:-.12,ex:.55}),i>2&&!l.nofin&&G.antler(n,a/2+.45,y+w+.05,0,.62,Rt/2)}}else{let x=(a+o)/4,p=a/(2*x),g=o/(2*x);n.push(0,0,0,0,[p,1,g]);let _=c*.9;n.cyl(0,0,0,x+.12,x,h+_,16,t.stone,{j:.1}),l.open||G.rstones(n,x+.06,h+_,x*24|0,t.stone,0,x);for(let y=0;y<12;y++){let M=(y+.5)/12*6.283;n.box(Math.sin(M)*(x+.02),h*.3,Math.cos(M)*(x+.02),.2,h*.7+_,.2,t.dark,{ry:M,j:.1})}if(n.cyl(0,h+_-.06,0,x+.16,x+.16,.16,16,t.wood2),!l.noroof){let y=l.rh??x*.82;n.croof(0,h+_+.02,0,x+.62,y,Math.round(x*9),f,{r1:x*.22,bell:1,kind:3,j:.16}),n.cyl(0,h+_-.05,0,x+.7,x+.66,.12,18,i>2?t.trim:t.wood2,{cap:0}),n.cyl(0,h+_+y-.1,0,x*.25,x*.2,.3,9,t.stone,{cap:1,j:.1,top:"#241a14"}),l.smoke&&n.smokes.push(n.at(0,h+_+y+.3,0).toArray())}n.pop()}let u=e===2&&(l.long??a/o>1.18),d=u?o/2+.09:e===2?o/2+.1:e===1?o/2*.99+.02:o/2+.04,m=h;if(l.door!==0&&!l.open&&(G.door(n,t,e,l.dx||0,e===2&&!u?.1:m,d,0,l.dw||.9,Math.min(l.dh||1.35,c*.8)),h>.3&&e!==2&&G.steps(n,l.dx||0,d-.02,(l.dw||.9)+.5,2,t.stone)),!l.open&&l.win!==0){let x=m+c*.42,p=Math.min(.55,c*.3);if(e===2&&!u)for(let g of[-.95,.95,-1.75,1.75])G.win(n,t,e,Math.sin(g)*(a/2+.08),x,Math.cos(g)*(o/2+.08),g,p,p*1.1);else{let g=Math.floor((a-1.4)/1.5),_=l.fl||1;for(let y=0;y<_;y++)for(let M=0;M<g;M++){let w=M%2?1:-1,b=w*(1.1+(M>>1)*1.45);Math.abs(b)<a/2-.3&&G.win(n,t,e,b,m+c/_*(y+.4),d,0,p,p*1.15)}for(let y of[-1,1])for(let M=0;M<_;M++)o>2&&G.win(n,t,e,y*(a/2+.03)*(e===1?.985:1),m+c/_*(M+.4),0,y*Rt/2,p,p*1.15)}}l.chim&&(e!==2||u)&&G.chim(n,a*.28,h+c,-o*.16,(e===0?o*.62:.5)+.5,1,t.stone),n.pop()}function Xi(n,t,e,i,s,r,a,o,c={}){if(n.push(s,c.y||0,r),e===0&&ci.Wall_Plaster_Straight){mx(n,t,i,a,o,c),c.door&&G.door(n,t,0,0,.05,a*.97,0,.8,1.3),n.pop();return}if(e===0){n.box(0,0,0,a*2.1,o*.22,a*2.1,t.stone2,{tp:.95}),G.stones(n,a*2.05,o*.22,a*2.05,26,t.stone);let l=a*.92,f=o*.2;for(let h of[-1,1])for(let u of[-1,1])n.beam([h*l,f,u*l],[h*l*.82,o,u*l*.82],.2,t.dark);for(let h=0;h<3;h++){let u=f+(o-f)*h/3,d=f+(o-f)*(h+1)/3,m=1-.18*h/3,x=1-.18*(h+1)/3;for(let[p,g]of[[0,1],[0,-1],[1,1],[1,-1]]){let _=(y,M,w)=>p?[g*l*w,M,y*l*w]:[y*l*w,M,g*l*w];n.beam(_(-1,u,m),_(1,d,x),.1,t.wood2),n.beam(_(1,u,m),_(-1,d,x),.1,t.wood2),n.beam(_(-1,d,x),_(1,d,x),.13,t.wood)}}n.box(0,f,0,l*1.86,o-f,l*1.86,t.wall,{tp:.82,j:.02}),n.box(0,o,0,a*2.5,.16,a*2.5,t.wood2);for(let h of[-1,1])for(let u of[-1,1])n.box(h*a*1.05,o,u*a*1.05,.14,1.55,.14,t.dark);for(let h of[-1,1])n.box(0,o+.12,h*a*1.18,a*2.5,.55,.1,t.wood,{j:.1}),n.box(h*a*1.18,o+.12,0,.1,.55,a*2.5,t.wood,{j:.1});n.croof(0,o+1.5,0,a*2.15,a*1.05,4,mi(t,i),{n:4,rot:Rt/4});for(let h=0;h<4;h++){let u=Rt/4+h*Rt/2;n.beam([Math.sin(u)*a*2.28,o+1.52,Math.cos(u)*a*2.28],[0,o+1.62+a*1.53,0],.14,t.trim)}n.beam([0,o+1.5+a*1.4,0],[0,o+2.5+a*1.6,0],.07,t.dark),G.flag(n,0,o+2.35+a*1.6,0,1,.5,t.ban,.4),G.cloth(n,0,o-.1,a*1.02,a*.7,o*.4,t.ban,t.gold),c.fire!==0&&G.brazier(n,0,0,.35,1.05,o+.14)}else if(e===1){let l=o*(c.wall?.8:.4),f=a*1.25;n.box(0,0,0,f*2.1,.45,f*2.1,t.stone2,{j:.03}),n.box(0,.3,0,f*2,l,f*2,t.wall,{tp:.97,j:.02}),n.box(0,l+.28,0,f*2.06,.12,f*2.06,t.wall),G.crenel(n,f*1.85,f*1.85,l+.4,t.wall,.3,.22);for(let u=0;u<4;u++)G.win(n,t,e,Math.sin(u*Rt/2)*f*1,l*.62,Math.cos(u*Rt/2)*f*1,u*Rt/2,.34,.45);let h=a*.78;n.cyl(0,l+.3,0,h,h*.82,o-l,8,t.wall,{rot:Rt/8});for(let u=0;u<4;u++)G.win(n,t,e,Math.sin(u*Rt/2)*h*.86,o*.74,Math.cos(u*Rt/2)*h*.86,u*Rt/2,.3,.42);n.cyl(0,o+.16,0,h*.85,h*1.35,.22,8,t.wall,{cap:1,rot:Rt/8});for(let u=0;u<16;u++){let d=u/16*6.283;n.cyl(Math.sin(d)*h*1.22,o+.38,Math.cos(d)*h*1.22,.05,.05,.34,5,t.wall)}n.cyl(0,o+.7,0,h*1.3,h*1.3,.08,8,t.wall,{cap:1,rot:Rt/8,bot:1});for(let u=0;u<8;u++){let d=u/8*6.283;n.cyl(Math.sin(d)*h*.8,o+.7,Math.cos(d)*h*.8,.09,.08,1.05,6,t.wall)}n.cyl(0,o+1.72,0,h*.98,h*.98,.1,12,t.wall,{cap:1,bot:1}),n.cyl(0,o+1.82,0,h*.92,h*.9,.22,12,t.wall,{smooth:1}),G.dome(n,0,o+2.02,0,h*.97,c.gold?t.gold:t.trim,{n:14}),c.fire!==0&&(n.fires.push([...n.at(0,o+.8,0).toArray(),.5]),n.lamps.push([...n.at(0,o+1.1,0).toArray(),1.1]))}else{let l=o*.52,f=t.dark;if(ci.Wall_Plaster_Straight){n.with("kmoloz",()=>{n.cyl(0,0,0,a*1.22,a*1.1,.35,12,$e("kmoloz",.85),{cap:1,j:.04}),n.cyl(0,l-.02,0,a*1.12,a*1.02,.16,12,$e("kmoloz",.9),{cap:1,j:.04})});let u=Math.max(1,Math.round((l-.3)/1.5));for(let d=0;d<u;d++)Ba(n,a*1.02,.3+d*(l-.3)/u,(l-.3)/u,8,1,m=>m===0&&!d&&c.door?"kemerkapi":(m+d)%4===2?"kemer":"duz",{direk:0})}else n.cyl(0,0,0,a*1.12,a*.95,l,10,t.stone,{j:.05,cap:1}),G.rstones(n,a*1.1,l,60,t.stone,0,a*.96);for(let u=0;u<4;u++){let d=Rt/4+u*Rt/2,m=Math.sin(d),x=Math.cos(d);n.beam([m*a*1.75,-.1,x*a*1.75],[m*a*1.32,o*.45,x*a*1.32],.3,"#6e5539",{n:6,tp:.8}),n.beam([m*a*1.32,o*.43,x*a*1.32],[m*a*1.42,o,x*a*1.42],.24,"#6e5539",{n:6});let p=d+Rt/2;n.beam([m*a*1.34,o*.5,x*a*1.34],[Math.sin(p)*a*1.38,o*.92,Math.cos(p)*a*1.38],.13,t.wood,{n:5}),n.beam([Math.sin(p)*a*1.34,o*.5,Math.cos(p)*a*1.34],[m*a*1.38,o*.92,x*a*1.38],.13,t.wood,{n:5})}let h=a*1.08;n.box(0,o,0,h*2.3,.16,h*2.3,t.wood2);for(let u of[-1,1]){n.box(0,o+.14,u*h*1.1,h*2.3,.5,.1,t.wood),n.box(u*h*1.1,o+.14,0,.1,.5,h*2.3,t.wood),n.box(0,o+.62,u*h*1.1,h*2.4,.1,.16,f),n.box(u*h*1.1,o+.62,0,.16,.1,h*2.4,f);for(let d of[-1,1])n.box(u*h,o,d*h,.16,1.75,.16,f)}c.fire!==0&&G.brazier(n,0,0,.35,1.1,o+.14),n.croof(0,o+1.65,0,h*1.95,h*1.35,4,mi(t,i),{n:4,rot:Rt/4}),i>1&&G.antler(n,0,o+1.65+h*1.35,0,.85)}c.door&&!(e===2&&ci.Wall_Plaster_Straight)&&G.door(n,t,e,0,.05,e===2?a*1.14:e===1?a*1.26:a*1.11,0,.8,1.3),n.pop()}var vx={main(n,t,e,i){n.push(0,.02,-.8);let s=.8+i*.056;if(n.push(0,0,0,0,s),e===0){let r=i>2?4.2:2.6,a=i>2?2:1;if(sn(n,t,0,i,0,-.4,8.4,5,r,{rh:3.3,door:0,chim:1,base:.6,fl:a,cum:0}),n.push(0,0,2.7,Rt/2),sn(n,t,0,i,.2,0,3.4,3.7,r-.15,{rh:2.7,door:0,base:.6,fl:a,gd:1,cum:0}),n.pop(),G.steps(n,0,4.35,2.4,3,t.stone),i>2&&(n.kit("Balcony_Cross_Straight",0,.6+r/2,3.9,0,[1.5,.8,.8]),n.with("kahsap",()=>{n.box(0,.52+r/2,4.5,3,.1,.8,$e("kahsap",.85));for(let o of[-1.3,1.3])n.beam([o,r/2-.1,4.25],[o,.55+r/2,4.8],.13,$e("kahsap",.8))})),n.push(0,r+1.75,4.56,0,1,Rt/2),n.with("kumas",()=>n.cyl(0,0,0,.4,.34,.08,6,t.ban,{cap:1})),n.cyl(0,-.02,0,.47,.47,.08,6,t.gold),n.pop(),i>1)for(let o of[-1,1])G.cloth(n,o*2.9,r*.95+.5,2.26,.7,1.7,t.ban,t.gold);if(i>3)for(let o of[-1,1])n.push(o*5.2,0,.3,Rt/2),sn(n,t,0,i,0,0,4.8,3,2.2,{rh:2.1,door:0,cum:0}),n.pop();if(i>4)for(let o of[-1,1])Xi(n,t,0,i,o*5.5,-3,1.05,6.4,{fire:0})}else if(e===1){let r=i>2?10:7,a=i>2?7.4:5.6,o=(h,u,d,m,x)=>{for(let p=0;p<m;p++){let g=(p-(m-1)/2)*x;n.push(h,.5,u,d),G.arch(n,g,0,.03,x*.66,1.55,0,"#3b2a1d",{em:.1,fr:t.wall,fw:.13,pt:1.15});for(let _ of[-1,1])n.cyl(g+_*x*.42,0,.1,.1,.08,1.15,7,t.wall);n.pop()}},c=(h,u,d,m)=>{n.push(h,d,u,0,m),n.cyl(0,0,0,.52,.5,.95,8,t.wall);for(let x=0;x<4;x++)G.arch(n,Math.sin(x*Rt/2)*.5,.15,Math.cos(x*Rt/2)*.5,.3,.6,x*Rt/2,"#3b2a1d",{em:.25});n.cyl(0,.95,0,.64,.64,.08,8,t.wall,{cap:1,bot:1}),G.dome(n,0,1.06,0,.56,t.gold,{n:12}),n.pop()};n.box(0,0,0,r+.5,.5,a+.5,t.stone2,{j:.02}),n.box(0,.5,0,r,2.35,a,t.wall,{j:.02}),n.box(0,2.3,0,r+.07,.36,a+.07,t.trim),n.box(0,2.72,0,r+.28,.16,a+.28,t.wall);for(let[h,u,d,m]of[[0,a/2,r+.2,.16],[0,-a/2,r+.2,.16],[r/2,0,.16,a+.2],[-r/2,0,.16,a+.2]])n.box(h,2.86,u,d,.22,m,t.wall);let l=i>2?3:2;for(let h of[-1,1])o(h*(r/2+1.7)/2,a/2,0,l-(i>2?0:1),1.15),o(h*r/2,0,h*Rt/2,i>2?5:4,1.2);n.box(0,.5,a/2+.1,3,3.5,.7,t.wall,{j:.02}),n.box(0,3.55,a/2+.12,3.06,.34,.74,t.trim),n.box(0,3.95,a/2+.1,3.2,.14,.9,t.wall),G.arch(n,0,.5,a/2+.48,1.75,2.75,0,t.trim,{fr:t.wall,fw:.16,pt:1.2}),G.arch(n,0,.5,a/2+.52,1.15,2.1,0,"#3b2a1d",{em:.22,fr:t.gold,fw:.08,pt:1.2}),G.steps(n,0,a/2+.5,2.8,3,t.stone),n.box(0,2.8,-.2,5,1.5,4.4,t.wall,{j:.02}),n.box(0,3.95,-.2,5.07,.32,4.47,t.trim),n.box(0,4.27,-.2,5.25,.13,4.65,t.wall);let f=4.4;n.cyl(0,f,-.2,1.98,1.95,.75,20,t.wall);for(let h=0;h<10;h++)G.arch(n,Math.sin(h*.6283)*1.98,f+.14,-.2+Math.cos(h*.6283)*1.98,.34,.52,h*.6283,"#3b2a1d",{em:.3});if(G.dome(n,0,f+.75,-.2,[1.6,1.6,1.8,2,2.05,2.15][i],t.gold,{n:26,h:1.1}),i>1)for(let h of[-1,1])c(h*(r/2-.7),a/2-.7,2.88,1.1);if(i>2)for(let h of[-1,1])c(h*(r/2-.7),-a/2+.7,2.88,1.1),n.cyl(h*3.3,2.86,a/2-1.5,.95,.93,.35,14,t.wall),G.dome(n,h*3.3,3.2,a/2-1.5,.95,t.gold,{n:16});if(i>3)for(let h of[-1,1])for(let u of[-2,1.6])c(h*2.1,u,4.38,.85);if(i>4)for(let h of[-1,1])Xi(n,t,1,i,h*5.3,-4,.95,6,{gold:1});for(let h of[-1,1])G.palmPot(n,h*2,a/2+1.1),G.palmPot(n,h*4.2,a/2+.8)}else{sn(n,t,2,i,0,0,9,8.2,2.3,{rh:2.3,door:0,base:.4,long:0});for(let[r,a,o]of[[0,0,3.7],[Rt/2,4.1,0],[-Rt/2,-4.1,0]]){n.push(a,0,o,r),n.push(0,0,0,Rt/2),n.gable(0,2,0,2.6,2.7,1.5,mi(t,i),{trim:t.trim,pole:0,e:.35}),n.gfill(-1.2,2,0,2.7,1.5,t.wall,-1),n.pop();for(let c of[-1,1])n.beam([c*1.1,0,1.2],[c*1.1,2.1,1.2],.26,t.dark,{n:6}),n.beam([c*1.1,1.3,1.2],[c*.4,2.05,1.2],.13,t.dark);n.em=1.4,G.arch(n,0,.1,.62,1.15,1.85,0,"#2f8a44",{em:1.4,fr:t.dark,fw:.2}),n.em=0,G.steps(n,0,1.2,2,3,t.stone),i>1&&G.antler(n,0,3.45,1.45,1),n.pop()}for(let r=0;r<16;r++){let a=r/16*6.283,o=(r+1)/16*6.283;n.beam([Math.sin(a)*2.1,4.55,Math.cos(a)*2],[Math.sin(o)*2.1,4.55,Math.cos(o)*2],.16,t.dark),r%2&&n.beam([Math.sin(a)*2.1,4.1,Math.cos(a)*2],[Math.sin(a)*2.45,4.95,Math.cos(a)*2.35],.1,t.dark,{tp:.3})}n.kind=3,n.with("yosun",()=>n.lathe(0,4.35,0,[[2.3,0],[1.6,.32],[.8,.5],[0,.55]],16,"#66803a")),n.kind=0,G.tree(n,0,4.75,0,[.5,.5,.68,.95,1.12,1.28][i]);for(let r of[-1,1])for(let a=0;a<(i>2?3:1);a++)G.rune(n,t,r*(3+a*1.05),5-a*1.25,1.9-a*.3,r*.3);if(i>4)for(let r of[-1,1])Xi(n,t,2,i,r*5.7,-3.2,.95,3.8,{})}n.pop(),n.pop();for(let r of[-1,1])G.brazier(n,r*3.1,6.6,1.05,1.15,0),i>1&&G.banner(n,t,r*4.4,5.3,3.8,1.15,0),i>3&&G.banner(n,t,r*6,3.4,3.8,1.15,0)},palace(n,t,e,i){let s=.78+i*.05;if(n.push(0,0,0,0,s),e===0){sn(n,t,0,i,-.6,0,5,3.6,3.6,{rh:2.6,fl:2,chim:1,dw:1.1,dh:1.6}),n.box(-.6,2.35,2.35,3,.12,1,t.wood2);for(let r of[-2,-.6,.8])n.beam([r,0,2.75],[r,2.35,2.75],.16,t.dark);for(let r=0;r<7;r++)n.box(-2+r*.47,2.45,2.8,.08,.5,.08,t.trim);n.box(-.6,2.95,2.8,3,.09,.1,t.dark),Xi(n,t,0,i,2.9,-.3,.95,i>2?5.4:3.8,{}),i>3&&(n.push(-3.9,0,.2,Rt/2),sn(n,t,0,i,0,0,3.6,2.4,1.8,{door:0}),n.pop())}else if(e===1){sn(n,t,1,i,0,-.6,5.6,3.6,3.2,{fl:2,door:0}),n.box(0,0,2,5.4,.5,1.6,t.stone2);for(let r=0;r<6;r++){let a=-2.35+r*.94;n.cyl(a,.5,2.4,.15,.12,1.9,8,"#f1dcb4",{smooth:1}),n.box(a,2.35,2.4,.36,.14,.36,t.trim),n.box(a,.5,2.4,.34,.12,.34,t.trim)}if(n.box(0,2.48,1.9,5.5,.22,1.5,t.wall),n.box(0,2.7,1.9,5.6,.1,1.6,t.trim),G.arch(n,0,.5,1.22,1.2,1.9,0,"#4a2f1c",{em:.7,fr:t.gold}),G.steps(n,0,2.8,2.2,3,t.stone),G.dome(n,0,3.7,-.6,1.25,t.trim,{n:18}),i>2)for(let r of[-1,1])n.cyl(r*2.2,3.7,-.6,.55,.55,.5,10,t.wall),G.dome(n,r*2.2,4.2,-.6,.6,t.gold,{n:12})}else sn(n,t,2,i,-.8,.2,5,4.6,2.3,{rh:1.7,smoke:1}),Xi(n,t,2,i,2.3,-.8,1.25,i>2?5.6:4,{fire:i>3?1:0}),i>2&&sn(n,t,2,i,-3.4,1.4,2.4,2.4,1.5,{});if(n.pop(),i>1)for(let r of[-1,1])G.banner(n,t,r*1.9,3.7,2.8,.9);for(let r of[-1,1])G.lamp(n,t,r*3.4,3.2,r<0?0:Rt)},tower(n,t,e,i){Xi(n,t,e,i,0,0,1.15+i*.06,3.6+i*.75,{door:1}),G.barrel(n,1.7,.8),G.crate(n,-1.7,.7,.6,.3),i>2&&G.banner(n,t,-1.5,1.7,2.6,.8)},acad(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),sn(n,t,e,i,-.5,0,4.6,3.4,2.4,{chim:0,rh:e===2?1.3:2});let r=i>2?4.2:3;e===0?(n.cyl(2.7,0,-.4,1.25,1.15,r,8,t.stone2,{j:.1}),G.push,n.push(2.7,0,-.4),G.rstones(n,1.22,r,34,t.stone,0,1.12),n.pop(),n.cyl(2.7,r,-.4,1.4,1.4,.18,8,t.dark,{cap:1})):(n.push(2.7,0,-.4),n.cyl(0,0,0,1.25,1.12,r,12,t.wall,{j:.04}),e===2&&ci.Wall_Plaster_Straight?(Ba(n,1.24,0,r/2,8,1,c=>c%4===1?"kemer":"duz",{direk:0}),Ba(n,1.2,r/2,r/2,8,0,c=>c%2?"kemer":"izgara",{dk:.16})):G.rstones(n,1.22,r,24,e===1?t.wall:t.stone,0,1.1),n.pop(),n.cyl(2.7,r,-.4,1.35,1.35,.18,12,t.trim,{cap:1}));for(let c=0;c<4;c++)G.win(n,t,e,2.7+Math.sin(c*Rt/2+.3)*1.2,r*.62,-.4+Math.cos(c*Rt/2+.3)*1.2,c*Rt/2+.3,.36,.5);let a=n.sub([2.7,r+1.15,-.4],[0,1,0],.35),o=(c,l,f,h)=>{a.push(0,0,0,0,1,l,f);for(let u=0;u<18;u++){let d=u/18*6.283,m=(u+1)/18*6.283;a.beam([Math.sin(d)*c,0,Math.cos(d)*c],[Math.sin(m)*c,0,Math.cos(m)*c],.08,h)}a.pop()};o(.95,0,0,"#e2b244"),o(.9,Rt/2,0,"#c9912f"),o(.82,.5,Rt/2,"#e2b244"),a.em=.7,a.ball(0,0,0,.3,"#5fb7e6",{d:1,smooth:1}),a.em=0,a.beam([0,-1.05,0],[0,1.05,0],.05,"#8a6420"),n.cyl(2.7,r+.1,-.4,.5,.12,.3,8,t.dark),n.pop(),n.box(-2.2,.55,2.6,1.3,.1,.7,t.wood2);for(let c of[-1,1])n.box(-2.2+c*.5,0,2.6,.1,.55,.5,t.dark);n.box(-2.4,.65,2.6,.34,.1,.26,"#a83a2c",{ry:.3}),n.box(-1.95,.65,2.55,.3,.16,.24,"#2d5fa8",{ry:-.2}),n.cyl(-2.7,.65,2.7,.05,.05,.25,5,"#f3ead2"),G.lamp(n,t,1.4,2.9,0),i>2&&G.banner(n,t,-3.3,1.8,2.7,.85)},embassy(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),sn(n,t,e,i,0,-.4,4.2,3.2,2.5,{fl:1,rh:e===2?1.4:2.1}),e!==2){for(let a of[-1,1])n.beam([a*1.1,0,2.2],[a*1.1,2.1,2.2],.18,e?"#f1dcb4":t.dark,{n:7});n.box(0,2.1,1.75,2.6,.12,1.2,t.wood2),n.push(0,0,0),n.slope([-1.4,2.2,2.6],[1.4,2.2,2.6],[1.3,2.8,1.2],[-1.3,2.8,1.2],4,.4,mi(t,i),{}),n.pop()}n.pop();let r=["#2c62a8","#17898c","#3f7d3a","#a8432f","#d99a2b","#8a4a9a"];for(let a=0;a<2+i;a++){let o=-1.15+a*2.3/(1+i),c=Math.sin(o)*3.2,l=Math.cos(o)*2.6+.5;n.beam([c,0,l],[c,3.4,l],.09,t.dark,{n:5}),n.ball(c,3.45,l,.1,t.trim,{d:0}),G.flag(n,c,3,l,1.15,.75,r[a%6],.25)}G.lamp(n,t,-1.6,3,Rt)},market(n,t,e,i){let s=2+i,r=[["#c2402e","#f3e6c6"],[t.ban,"#f3e6c6"],["#d99a2b","#f3e6c6"],["#3f8a4a","#f3e6c6"],["#8a4a9a","#f3e6c6"]];i>2&&(n.push(0,0,-1.9,0,.72),sn(n,t,e,i,0,0,4.6,2.8,2.2,{}),n.pop());for(let a=0;a<s;a++){let o=s<4?-1.1+a*2.2/(s-1):-1.75+a*3.5/(s-1),c=2.75;n.push(Math.sin(o)*c,0,Math.cos(o)*c*.8-.2,o+(Math.abs(o)>1.2,0));let l=r[a%5];for(let u of[-1,1])for(let d of[-1,1])n.box(u*.75,0,d*.5,.09,d<0?1.9:1.5,.09,t.dark);n.box(0,0,.45,1.5,.66,.5,t.wood2,{j:.08}),n.box(0,.66,.45,1.6,.07,.6,t.wood);let f=n.kind;n.kind=4;for(let u=0;u<6;u++){let d=-.95+u*.3167,m=d+.3167;n.quad([d,1.42,.95],[m,1.42,.95],[m,2.05,-.6],[d,2.05,-.6],l[u%2]),n.quad([m,1.38,.95],[d,1.38,.95],[d,2.01,-.6],[m,2.01,-.6],Ce(l[u%2],"#000",.4)),n.quad([d,1.2,.97],[m,1.2,.97],[m,1.42,.95],[d,1.42,.95],l[u%2])}n.kind=f;let h=["#d23b2a","#e08a22","#7fae35","#e2c23c","#8a5bb0"][a%5];for(let u=0;u<14;u++)n.ball(-.6+u%7*.2,.79,.32+(u/7|0)*.22,.09,h,{d:0,j:.2});n.pop()}G.crate(n,-1,1.1,.55,.4),G.barrel(n,.9,1.2,.9),G.sack(n,.2,1.6,.36),G.sack(n,-.25,1.3,.32),i>1&&G.cart(n,.1,3.2,.7,"#c07a35"),G.lamp(n,t,-3.3,1.6,0)},smith(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),sn(n,t,e,i,-1,-.5,3.4,3.2,2,{rh:e===2?1.2:1.9,chim:0}),e===1){n.cyl(-1,2.4,-.5,1.3,1.28,.3,16,t.wall),G.dome(n,-1,2.7,-.5,1.25,t.trim,{n:18});for(let r of[-2.4,.4])n.cyl(r,2.3,-1.6,.16,.16,1.9,9,t.cop,{smooth:1}),n.cyl(r,4.1,-1.6,.24,.24,.16,9,t.cop,{cap:1,top:"#2a1c14"}),n.smokes.push(n.at(r,4.4,-1.6).toArray())}if(e===1){n.push(1.9,0,.2),n.with("kaya",()=>{for(let a of[-1,1])for(let o of[-.7,.7])n.box(a*.7,0,o,.3,.5,.3,"#8a8177");n.box(0,.45,0,1.9,.22,1.9,"#8a8177")}),n.with("altin",()=>n.lathe(0,.66,0,[[.95,0],[1,.4],[.85,1],[.45,1.45],[.3,1.6]],16,"#8f6a50")),G.arch(n,0,.74,.99,.75,.8,0,"#ff6a14",{em:1.9,fr:"#5c4a3e",fw:.14}),n.fires.push([...n.at(0,.8,.9).toArray(),.45]);let r=[[0,2.2,0],[0,2.75,0],[-.35,3.05,-.1],[-1,3.05,-.3]];n.with("altin",()=>{for(let a=0;a<3;a++)n.beam(r[a],r[a+1],.42,t.cop,{n:9,e:.08})}),n.pop(),G.awning(n,t,3.1,-1,1.7,1.9,1.7,Rt/2,"#b9804f","#cf9a68");for(let[a,o,c]of[[3,1.3,1.1],[2.9,2,.8],[-2.6,1.9,1.2],[-3.1,1.3,.9],[-2,2.3,.8],[.7,1.7,.9]])G.pot(n,a,o,c,c>1?"#a8653f":"#b8734f")}else{n.push(1.8,0,-.7),n.box(0,0,0,2.2,.85,1.9,t.stone2,{j:.05}),G.stones(n,2.2,.85,1.9,34,t.stone),n.em=2.2,n.box(0,.82,.35,1.2,.07,.8,e===2?"#35c455":"#ff6212",{j:0}),e===2&&n.ball(0,1.05,.35,.3,"#4fdc6e",{d:1,smooth:1}),n.em=0;for(let r=0;r<12;r++)n.ball((n.r()-.5)*1.1,.9,.35+(n.r()-.5)*.7,.11,"#2a2220",{d:0});n.box(0,.85,-.6,1.9,1.1,.7,t.stone2),n.box(0,1.95,-.4,2,.5,1.1,t.stone,{tp:.55}),G.chim(n,0,2.4,-.45,1.3+i*.22,1.3,t.stone),e!==2&&n.fires.push([...n.at(0,.95,.35).toArray(),.9]);for(let r of[-1,1])n.beam([r*1.35,0,1.7],[r*1.35,2.5,1.7],.18,t.dark);if(G.arch(n,0,.95,-.22,1.3,.95,0,e===2?"#3fdc66":"#ff6a14",{em:1.6,fr:t.stone,fw:.2}),n.slope([-1.75,2.45,1.95],[1.75,2.45,1.95],[1.75,3.25,-.4],[-1.75,3.25,-.4],5,.42,mi(t,i)),n.pop(),e===0)G.shield(n,3.3,1.2,.5),G.shield(n,3.6,.4,.8,"#a8432f");else{G.rune(n,t,-2.9,2.2,1.7,.4),n.box(3.2,.5,1.4,.6,.1,1.5,t.wood2,{ry:.3});for(let r of[.9,1.9])n.box(3.2,0,r,.4,.5,.12,t.dark,{ry:.3})}}n.pop(),G.anvil(n,1.3,1.9),n.workers.push([1.3,2.5,Rt,1]),G.barrel(n,2.7,2,.95),e!==1&&G.rack(n,t,-1.3,2.4,.1),i>2&&(e===0&&G.rack(n,t,-2.9,1.7,.7),n.box(3,0,.4,.9,.35,.6,"#5d6066",{j:.1}),n.box(3,.35,.4,.6,.25,.45,"#80858c"))},ware(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),sn(n,t,e,i,0,-.4,5.4,3.9,2.3,{rh:e===2?1.6:2.5,dw:1.9,dh:1.75,win:0}),i>3&&sn(n,t,e,i,e===2?3.4:3.7,.4,2.2,2.6,1.6,{win:0}),n.pop();let r=2+i*2;for(let a=0;a<r;a++){let o=a%2?1:-1,c=o*(1.7+(a>>1)%3*.72),l=2.35+a%3*.28;a%3?G.crate(n,c,l,.62,n.r()):G.barrel(n,c,l),a>5&&G.crate(n,c-o*.1,l,.5,n.r(),.62)}G.logs(n,-3,.5,Math.min(4,1+i),2,0),e===1&&(G.awning(n,t,2.9,2.4,2.4,1.6,1.5,0),G.pot(n,-2.9,2.2,1.1)),i>1&&G.cart(n,.4,3.4,1.1,"c")},gran(n,t,e,i){let s=Math.min(4,1+Math.ceil(i/1.5)),r=[[0,-.6],[-2.3,.6],[2.3,.5],[0,2.2]];for(let a=0;a<s;a++){let[o,c]=s===1?[0,0]:r[a],l=a?.95:1.25+i*.05,f=a?1.9:2.5+i*.16;n.push(o,0,c);for(let h=0;h<6;h++){let u=h/6*6.283;n.beam([Math.sin(u)*l*.8,0,Math.cos(u)*l*.8],[Math.sin(u)*l*.8,.6,Math.cos(u)*l*.8],.2,t.dark)}if(n.cyl(0,.55,0,l+.15,l+.15,.14,14,t.wood2,{cap:1,bot:1}),e===0){for(let h=0;h<14;h++){let u=h/14*6.283;n.box(Math.sin(u)*l,.69,Math.cos(u)*l,l*.46,f,.14,t.wood2,{ry:u,j:.16})}n.cyl(0,.69,0,l,l,f,12,t.dark);for(let h of[.3,.72])n.cyl(0,.69+f*h,0,l+.11,l+.11,.12,14,"#4b4d52")}else n.cyl(0,.69,0,l,l*(e===1?.9:1),f,14,e===1?t.wall:t.stone,{j:.05}),e===2&&ci.Wall_Plaster_Straight?Ba(n,l*1.02,.69,f,8,1,()=>"duz",{dk:.16}):e===2?G.rstones(n,l+.02,f,34,t.stone,.69):n.cyl(0,.69+f*.7,0,l*.96,l*.95,.16,14,t.trim);e===1?G.dome(n,0,.69+f,0,l*.95,t.wall,{n:14}):n.croof(0,.66+f,0,l+.5,l*1.15,16,mi(t,i),{bell:1,kind:e===2?3:1}),G.door(n,t,e,0,.75,l+.08,0,.6,.95),n.beam([-.22,.72,l+.1],[-.22,0,l+.95],.07,t.wood),n.beam([.22,.72,l+.1],[.22,0,l+.95],.07,t.wood);for(let h=1;h<5;h++){let u=h/5;n.beam([-.22,.72*(1-u),l+.1+.85*u],[.22,.72*(1-u),l+.1+.85*u],.06,t.wood)}n.pop()}for(let a=0;a<2+i;a++)G.sack(n,1.2+a%3*.5,2.6+(a/3|0)*.45,.36);i>1&&G.cart(n,-1.7,3,-.8,"g")},barr(n,t,e,i){let s=.82+i*.04;if(e===1){n.push(0,0,0,0,s);let r=4.7,a=-4,o=3.6,c=1.5+i*.12,l=(h,u,d,m)=>{n.push(h,0,u,m),n.box(0,0,0,d,.42,.74,t.stone2),n.box(0,.4,0,d,c,.62,t.wall,{j:.02}),n.box(0,.4+c,.22,d,.22,.16,t.wall);let x=Math.round(d/.62);for(let p=0;p<x;p++)n.box(-d/2+(p+.5)*d/x,.62+c,.22,.32,.28,.2,t.wall,{j:.04});n.pop()},f=(h,u,d,m)=>{n.push(h,0,u),n.box(0,0,0,d*2+.14,.5,d*2+.14,t.stone2),n.box(0,.45,0,d*2,m,d*2,t.wall,{tp:.97,j:.02}),n.box(0,m+.4,0,d*2+.12,.14,d*2+.12,t.wall),G.crenel(n,d*1.9,d*1.9,m+.5,t.wall,.32,.24);for(let x=0;x<4;x++)G.win(n,t,1,Math.sin(x*Rt/2)*d*.99,m*.62,Math.cos(x*Rt/2)*d*.99,x*Rt/2,.38,.5);n.pop()};l(0,a,2*r,Rt),l(-r,(a+o)/2,o-a,-Rt/2),l(r,(a+o)/2,o-a,Rt/2);for(let h of[-1,1])l(h*(r/2+.65),o,r-1.3,0);f(-1.6,-3,1.5,i>2?4.3:3);for(let h of[-1,1])f(h*r,o,.85,c+.8),f(h*r,a,i>1?1:.8,c+1.1);n.box(0,0,o,2.7,c+1.4,1,t.wall,{j:.02}),G.arch(n,0,0,o+.52,1.35,c+.55,0,"#3b2a1d",{fr:t.stone2,fw:.18,pt:1.15}),n.box(0,c+1.35,o,2.85,.13,1.15,t.wall),G.crenel(n,2.6,.9,c+1.45,t.wall),G.tent(n,t,1.9,-.9,1.35,1.9);for(let h of[-1,1])G.cloth(n,h*1.75,c+.4,o+.36,.55,1.2,"#c89a42","#7a5a3c");G.dummy(n,-2.6,1.2,.3),G.target(n,3.4,1.7,-.6),G.rack(n,t,-.6,.2,.1),n.pop(),n.workers.push([-1.8*s,1.5*s,-1.2,1]),G.brazier(n,1.7,4.4,.9);return}if(e===2){n.push(-.5,0,-1.8,0,s);let r=6.6,a=3.8,o=3.1;n.box(0,0,0,r+.2,.6,a+.3,t.stone,{j:.04});for(let c of[-1,1]){n.vfill(c*r/2,.55,0,a,o,t.wood2,c);for(let l of[-1,0,1])n.box(c*(r/2+.03),.55,l,.1,o*(l?.8:1),.14,t.dark)}n.vault(0,.55,0,r,a,o,t.roof,t.trim),n.push(.4,0,a/2-.1),n.push(0,0,0,Rt/2),n.gable(0,1.95,0,1.6,1.9,1.1,t.roof,{trim:t.trim,pole:0,e:.25}),n.gfill(-.75,1.95,0,1.9,1.1,t.wood2,-1),n.pop();for(let c of[-1,1])n.box(c*.8,0,.7,.2,2,.2,t.dark);G.arch(n,0,.3,.72,.95,1.5,0,t.door,{fr:t.dark,fw:.16}),G.steps(n,0,.75,1.5,2,t.stone),n.push(0,2.35,.82,0,1,Rt/2),n.em=1.5,n.cyl(0,0,0,.24,.24,.05,10,"#3fae52",{cap:1}),n.em=0,n.pop(),n.pop();for(let c of[-2,2.3])G.win(n,t,2,c,1.05,a/2+.02,0,.5,.6);n.pop(),G.low(n,t,[[1.4,4.2],[4.4,4.2],[4.4,-.6]]),G.low(n,t,[[-1.2,4.2],[-4,4.2],[-4,2]]),G.target(n,3.5,.1,-.55),G.target(n,3.6,1.3,-.7),i>1&&G.target(n,3.5,2.5,-.9),G.dummy(n,-2.6,2.4,.3),G.rack(n,t,-.9,1.3,.1),G.banner(n,t,-1.2,4.7,2.9,.9),i>1&&G.banner(n,t,4.3,-.3,3.2,.9),n.workers.push([1.6,2.4,1.2,1]),i>3&&Xi(n,t,2,i,-4,-3,.85,4,{});return}if(n.push(0,0,0,0,s),sn(n,t,0,1,-.6,-1.8,6.4,3.2,2.2,{rh:2.2,chim:1,bat:1}),n.push(-.6,3.5,-.65,Rt/2),n.gable(0,0,0,1.7,1.3,.8,t.low,{e:.15,trim:t.trim}),n.gfill(-.75,0,0,1.3,.8,t.wood,-1),n.pop(),i>1&&(n.push(-4.2,0,-1.8,0),n.box(0,0,0,1.4,.4,2.4,t.stone2),n.box(0,.4,0,1.3,1.3,2.3,t.wood),n.push(0,0,0,-Rt/2),n.slope([-1.4,1.6,1],[1.4,1.6,1],[1.4,2.4,-.8],[-1.4,2.4,-.8],4,.4,t.low),n.pop(),n.pop()),i>2&&Xi(n,t,0,1,3.8,-2,.85,4,{}),i>1)for(let r of[-2.4,1.3])G.cloth(n,r,2.5,.02,.55,1.5,t.ban,t.gold);if(n.pop(),G.fence(n,[[-4.2,.6],[-4.2,3.9],[-.9,4.3]],t.wood2),G.fence(n,[[.9,4.3],[4.2,3.9],[4.2,.6]],t.wood2),G.dummy(n,-2.9,1.7,.3),G.dummy(n,-1.7,2.6,-.2),G.target(n,3.2,1,-.5),i>1&&G.target(n,2,.9,-.2),G.rack(n,t,.3,.9,0),i>2&&G.rack(n,t,-3.3,3.2,.7),n.workers.push([-2.4,2.1,-1.2,1],[1.8,2.9,2.6,1]),G.brazier(n,3.6,3.2,.9),i>1)for(let r of[-1,1])G.banner(n,t,r*1.05,4.3,2.9,.85)},stab(n,t,e,i){let s=2+Math.ceil(i/2),r=s*1.35;n.push(0,0,-1.7,0,.95),n.box(0,0,-.9,r+.3,2,.16,t.wood,{j:.05});for(let o=0;o<=s;o++){let c=-r/2+o*1.35;n.box(c,0,0,.12,1.25,1.9,t.wood2,{j:.1}),n.box(c,0,.95,.2,2.05,.2,t.dark),n.box(c,0,-.85,.2,2.05,.2,t.dark)}for(let o=0;o<s;o++){let c=-r/2+(o+.5)*1.35;n.box(c,.02,0,1.2,.06,1.7,"#c79f45",{j:.1}),o<s-1&&G.horse(n,c,.15,.05,["#7a4a28","#3b2a20","#c9b79c","#96602e"][o%4]),n.box(c,.75,.98,1.1,.1,.08,t.wood2)}n.gable(0,2,0,r+.3,2.5,1.25,mi(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1,e:.45});for(let o of[-1,1])n.gfill(o*(r/2+.1),2,0,2.5,1.25,t.wall,o);n.pop(),G.fence(n,[[-4,-.2],[-4,3.6],[-1,4],[2.6,3.8],[3.9,2.4],[3.9,-.2]],t.wood2),G.horse(n,-1.7,1.9,1.1,"#96602e"),i>2&&G.horse(n,1.7,2.1,-.7,"#3b2a20"),i>1&&G.hay(n,3,.6,.95),G.bale(n,-3.1,.5,.4),G.bale(n,-3.2,1.1,.1),n.box(.2,0,3.1,1.5,.36,.5,t.wood2),n.box(.2,.3,3.1,1.3,.07,.34,"#3f87a8")},work(n,t,e,i){let s=.85+i*.04;n.push(-1.2,0,-1,0,s);for(let r of[-2,0,2])for(let a of[-1.4,1.4])n.box(r,0,a,.24,2.3,.24,t.dark);n.box(0,0,-1.4,4.2,2,.14,t.wood,{j:.05}),n.box(-2,0,-.6,.14,1.4,1.6,t.wood2),n.gable(0,2.3,0,4.4,3.2,1.6,mi(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1});for(let r of[-1,1])n.gfill(r*2.1,2.3,0,3.2,1.6,t.wood2,r);n.box(-.7,.7,-.6,1.9,.12,.8,t.wood2);for(let r of[-1,1])n.box(-.7+r*.8,0,-.6,.12,.7,.6,t.dark);G.wheel(n,-.4,.95,-.5,.3),G.wheel(n,1.4,.5,-1.1,.5),n.pop(),n.push(1.9,0,1.6,-.5,.95+i*.05);for(let r of[-1,1]){n.box(r*.55,.4,0,.18,.2,2.6,t.wood);for(let a of[-.95,.95])G.wheel(n,r*.78,.42,a,.42);n.beam([r*.55,.55,-.4],[r*.5,1.7,.1],.15,t.dark),n.beam([r*.55,.55,.7],[r*.5,1.7,.1],.15,t.dark)}n.beam([-.65,1.65,.1],[.65,1.65,.1],.16,t.wood2),n.beam([-.6,.5,-1.15],[.6,.5,-1.15],.16,t.wood2),n.beam([0,.75,.75],[0,2.5,-1.2],.15,t.wood2),n.lathe(0,2.45,-1.25,[[.1,0],[.34,.18],[.36,.3],[.2,.16],[0,.14]],8,"#6d4727"),n.ball(0,2.75,-1.25,.24,"#7d7f80",{d:1}),n.box(0,.75,.85,.6,.5,.5,"#5e5f62"),n.pop(),G.logs(n,-3.2,2,Math.min(4,2+(i>>1)),2.2,.3),n.box(-.6,.62,2.6,1.8,.14,.3,t.wood2);for(let r of[-1,1])n.beam([-.6+r*.6,0,2.4],[-.6+r*.55,.65,2.6],.09,t.dark),n.beam([-.6+r*.6,0,2.8],[-.6+r*.55,.65,2.6],.09,t.dark);if(n.workers.push([-.6,3.1,Rt,1]),i>3){n.push(3.4,0,-1.4,.2),n.box(0,.3,0,1,.16,2.2,t.wood);for(let r of[-1,1])for(let a of[-.8,.8])G.wheel(n,r*.6,.34,a,.34);n.gable(0,1.2,0,1.2,1.1,.5,t.wood2,{rows:3}),n.beam([0,.85,-1],[0,.85,1.8],.26,t.dark,{n:7}),n.pop()}},cranny(n,t,e,i){let s=.8+i*.06;n.push(0,0,-.3,0,s);let r=e===0?"#8f9aa6":e===1?"#cfa66c":"#5b8a3a";n.kind=e===2?3:1,n.with(e===2?"yosun":e===1?"kumtasi":"kaya",()=>n.ball(0,.1,-.5,2.2,r,{d:2,rough:.06,sy:.72,j:.03})),n.kind=0,G.rocks(n,0,-.4,9,2.4,t.stone2,.5),n.box(0,0,1.2,2,1.7,.9,t.stone2,{j:.05}),G.push,n.push(0,0,1.2),G.stones(n,2,1.7,.9,30,t.stone),n.pop(),n.box(0,1.65,1.35,2.4,.26,1.2,t.stone),G.door(n,t,0,0,.05,1.68,0,1,1.35),n.pop(),G.barrel(n,1.7,1.4,.8),G.lamp(n,t,-1.6,1.7,Rt,1.6),i>2&&G.crate(n,1.9,.5,.5,.5)},treas(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),e===0?sn(n,t,0,i,0,-.4,3.8,3.2,2.2,{rh:2,win:0,base:1,dw:1.1,dh:1.5}):e===1?(sn(n,t,1,i,0,-.4,3.9,3.4,2.7,{win:0,dw:1.2,dh:1.7}),G.dome(n,0,3.2,-.4,1.2,t.gold,{n:18})):sn(n,t,2,i,0,-.4,4,3.8,2.4,{win:0,dw:1.1,dh:1.6}),i>1)for(let a of[-1,1])for(let o of[-1.9,1.2])n.cyl(a*2.05,0,o,.42,.36,3,8,t.stone,{j:.08}),n.cyl(a*2.05,3,o,.5,.5,.16,8,t.trim,{cap:1}),i>3&&(e===1?G.dome(n,a*2.05,3.2,o,.5,t.gold,{n:12}):n.croof(a*2.05,3.15,o,.62,.7,8,mi(t,i)));n.pop(),n.kind=2;let r=14+i*14;n.lathe(-1.9,0,2.5,[[.6+i*.05,0],[.4+i*.04,.2+i*.02],[.12,.4+i*.05],[0,.44+i*.05]],9,"#e6ac2a");for(let a=0;a<r;a++){let o=n.r()*6.28,c=Math.sqrt(n.r())*(.7+i*.06),l=Math.max(.02,(.42+i*.05)*(1-c/(.62+i*.05)));n.cyl(-1.9+Math.sin(o)*c,l,2.5+Math.cos(o)*c,.085,.085,.035,6,n.j("#f5c53c",.15),{cap:1})}n.kind=0,n.push(1.7,0,2.5,-.3),n.box(0,0,0,.95,.42,.6,"#7a4a26"),n.kind=2,n.box(0,.4,0,.82,.1,.48,"#f0bd38"),n.kind=0,n.box(0,.46,-.34,.95,.1,.55,"#7a4a26",{rx:-1.1});for(let a of[-1,0,1])n.box(a*.4,0,.01,.08,.44,.64,t.trim);n.pop();for(let a of[-1,1])G.brazier(n,a*1.05,2.3,.85,.8)},rally(n,t,e,i){n.cyl(0,-.12,0,3.2,3.1,.2,24,t.stone2,{cap:1,top:Ce(t.stone,"#7b6a50",.35),j:.1});for(let r=0;r<12;r++){let a=r/12*6.283;n.ball(Math.sin(a)*.85,.14,Math.cos(a)*.85,.2,t.stone2,{d:1,j:.15})}for(let r=0;r<6;r++){let a=r*1.05;n.beam([Math.sin(a)*.62,.1,Math.cos(a)*.62],[Math.sin(a)*-.06,.85,Math.cos(a)*-.06],.14,"#4a2f1a",{n:5})}n.em=1.6,n.ball(0,.16,0,.42,"#ff6212",{d:1,sy:.4}),n.em=0,n.fires.push([...n.at(0,.3,0).toArray(),1.7+i*.12]),n.smokes.push(n.at(0,1.9,0).toArray());for(let r=0;r<4;r++){let a=.8+r*1.571;n.push(Math.sin(a)*1.9,.08,Math.cos(a)*1.9,a),n.push(-.55,.16,0,0,1,0,-Rt/2),n.cyl(0,0,0,.17,.17,1.1,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop()}let s=1+i;for(let r=0;r<s;r++){let a=Rt+(r-(s-1)/2)*.52;G.banner(n,t,Math.sin(a)*3,Math.cos(a)*3,3+(r===s>>1?.7:0),.95)}for(let r=0;r<Math.min(3,i-1);r++){let a=[2.2,4.1,1.45][r],o=Math.sin(a)*4.1,c=Math.cos(a)*3.6;n.push(o,0,c,a+Rt);let l=n.kind;n.kind=4;let f=r%2?"#e8dcc0":t.ban,h=.95,u=1.15,d=1.5;for(let m of[-1,1]){let x=[m*h,0,u],p=[m*h,0,-u],g=[0,d,-u],_=[0,d,u];n.quad(x,p,g,_,n.j(f,.03)),n.quad(_,g,p,x,n.j(f,.03))}n.tri([h,0,-u],[0,d,-u],[-h,0,-u],Ce(f,"#000",.2)),n.tri([-h,0,u],[-.18,0,u],[0,d,u],Ve(f)),n.tri([.18,0,u],[h,0,u],[0,d,u],Ve(f)),n.tri([-.18,0,u-.02],[.18,0,u-.02],[0,d,u-.02],Ve("#2a1c12")),n.kind=l,n.pop()}},trap(n,t,e,i){n.lathe(0,-.5,0,[[1.4,0],[1.75,.55],[2.1,.75],[2.35,.62],[2.5,.48]],16,"#6b4c2c"),n.cyl(0,-.48,0,1.45,1.45,.02,14,"#2d1d10",{cap:1,top:"#23160c"});for(let s=0;s<6+i*3;s++){let r=n.r()*6.28,a=Math.sqrt(n.r())*1.2;n.beam([Math.sin(r)*a,-.45,Math.cos(r)*a],[Math.sin(r)*a*.9,.35+n.r()*.3,Math.cos(r)*a*.9],.14,"#a5794a",{tp:.05})}for(let s=0;s<10;s++){let r=s/10*6.28;n.beam([Math.sin(r)*2.3,0,Math.cos(r)*2.3],[Math.sin(r)*2.9,.75,Math.cos(r)*2.9],.13,t.wood2,{tp:.1})}},f0(n,t,e,i){let s=.85+i*.04;n.push(0,0,0,0,s),sn(n,t,e,i,-.2,-.3,3.8,3,1.9,{rh:e===2?1.2:1.9}),n.pop();let r=n.sub([-3.05*s+.25,1.05,-.3],[1,0,0],-.8);for(let a of[-.35,.35])for(let o=0;o<12;o++){let c=o/12*6.283,l=(o+1)/12*6.283,f=1.55;r.beam([a,Math.sin(c)*f,Math.cos(c)*f],[a,Math.sin(l)*f,Math.cos(l)*f],.13,t.dark),o%2&&r.beam([a,0,0],[a,Math.sin(c)*f,Math.cos(c)*f],.09,t.wood2)}for(let a=0;a<12;a++){let o=a/12*6.283;r.push(0,Math.sin(o)*1.45,Math.cos(o)*1.45,0,1,-o),r.box(0,-.04,0,.8,.07,.5,t.wood2),r.pop()}n.beam([-3.4*s,1.05,-.3],[-1.6,1.05,-.3],.18,t.dark,{n:6}),n.box(-3.45*s,-1,-.3,.2,2.2,.3,t.dark),G.logs(n,2.4,1.6,Math.min(5,2+i),2.4,.15),i>1&&G.logs(n,.2,3,Math.min(4,1+i),2,1.6,.17),n.box(1.6,.5,3.4,1.6,.1,.7,t.wood2),n.box(1.6,0,3.4,.9,.5,.5,t.dark),n.cyl(1.7,.6,3.4,.01,.01,.01,3,"#aaa"),n.push(1.7,.6,3.4,0,1,0,Rt/2),n.cyl(0,-.02,0,.34,.34,.04,14,"#c3c9ce",{cap:1,bot:1}),n.pop(),n.workers.push([.9,3.6,1.6,1]);for(let a=0;a<4;a++)n.cyl(-1.4+n.r()*1.5,0,2+n.r(),.22,.17,.3,7,"#7a5230",{cap:1,top:"#d9ae74"})},f1(n,t,e,i){for(let s=0;s<12;s++)n.box(-1-s*.42,.22,.4,.38,.1,1.7,t.wood2,{j:.16});for(let s=0;s<4;s++)for(let r of[-.45,1.25])n.beam([-1.3-s*1.35,-1.6,r],[-1.3-s*1.35,.75,r],.2,t.dark,{n:6});n.push(1.6,0,-1,0,.7+i*.035),sn(n,t,e===1?1:e,i,0,0,2.8,2.4,1.6,{}),n.pop(),n.push(-.5,0,-1),n.beam([0,0,0],[0,3,0],.26,t.dark),n.beam([-1.7,3.3,0],[.9,2.7,0],.18,t.wood2),n.beam([0,2,0],[-1,3.1,0],.1,t.dark),n.beam([-1.6,3.25,0],[-1.6,1.4,0],.04,"#d6c08a"),n.push(-1.6,1.2,-.8,0,1,Rt/2),n.cyl(0,0,0,.18,.18,1.6,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop(),G.logs(n,1.7,1.9,Math.min(5,2+i),2.6,1.5),i>2&&G.logs(n,2.9,-.3,3,2,.2),n.workers.push([.4,1.2,1.2,1]);for(let s=0;s<5;s++)n.push(-3.4-s*.36,-.42,2.2,0,1,Rt/2),n.cyl(0,0,0,.17,.17,2.6,6,n.j("#8a5c34",.1),{cap:1,bot:1}),n.pop();G.lamp(n,t,-5.6,1.1,Rt,1.7)},f2(n,t,e,i){let s="#a2614a";n.push(-.8,0,-.6,0,.85+i*.04),n.lathe(0,0,0,[[1.5,0],[1.55,.7],[1.3,1.6],[.7,2.3],[.45,2.7],[.4,3.1],[.28,3.1],[.28,2.8]],14,s,{rib:1}),G.rstones(n,1.55,.8,30,"#ab6a50"),G.arch(n,0,0,1.56,.95,1.1,0,"#ff8a2a",{em:1.8,fr:"#8a3d20",fw:.18}),n.fires.push([...n.at(0,.15,1.55).toArray(),.6]),n.smokes.push(n.at(0,3.2,0).toArray()),n.pop();let r=(a,o,c,l)=>{n.push(a,0,o,l);for(let f=0;f<c;f++)for(let h=0;h<4;h++)for(let u=0;u<2;u++)n.box((h-1.5)*.34,f*.19,(u-.5)*.5,.3,.17,.46,s,{j:.16});n.pop()};r(1.6,.4,2+i,.1),r(1.9,1.7,1+i,-.2),i>2&&r(.4,2.3,i,.4),n.ball(-2.4,0,1.7,.8,"#94604a",{sy:.55,d:1,rough:.1});for(let a of[-1,1])n.box(2.4,0,-1.5+a*.8,.14,1.7,.14,t.dark);n.slope([1.3,1.6,-.4],[3.4,1.6,-.4],[3.4,2.2,-2.4],[1.3,2.2,-2.4],5,.4,mi(t,i),{kind:e===2?3:1}),r(2.4,-1.6,3,0),n.workers.push([.6,1.1,1.8,1])},f3(n,t,e,i){n.lathe(0,-.9,0,[[1.1,0],[1.6,.25],[1.7,.5],[2.2,.62],[2.35,.92],[2.7,1.02],[3,.88]],16,"#93604a",{rib:1}),n.cyl(0,-.86,0,1.2,1.2,.02,12,"#6b3a28",{cap:1,top:"#7d4a38"}),n.push(0,0,0);for(let s of[-1,1])n.beam([s*1.9,-.2,-1.2],[s*.1,2.7,0],.17,t.dark),n.beam([s*1.9,-.2,1.2],[s*.1,2.7,0],.17,t.dark);n.beam([-.5,2.7,0],[.5,2.7,0],.15,t.wood2,{n:6}),n.beam([0,2.7,0],[0,.7,0],.04,"#d6c08a"),n.cyl(0,.35,0,.24,.32,.4,8,t.wood2,{cap:1,top:"#93604a"}),n.pop(),n.beam([-2.6,.1,1.2],[-1.2,-.75,.5],.1,t.wood),n.beam([-2.3,.1,1.6],[-.9,-.75,.9],.1,t.wood);for(let s=1;s<6;s++){let r=s/6;n.beam([-2.6+1.4*r,.1-.85*r,1.2-.7*r],[-2.3+1.4*r,.1-.85*r,1.6-.7*r],.07,t.wood2)}n.ball(2.9,0,1.5,.8,"#9c644c",{sy:.6,rough:.1}),n.ball(2.4,0,2.3,.5,"#9c644c",{sy:.6,rough:.1}),G.cart(n,1.2,3.1,1.3,"#9c644c"),i>1&&(n.push(-2.6,0,-2,.4,.6+i*.03),sn(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop()),n.workers.push([2.2,1.6,1,1]);for(let s=0;s<i;s++)n.lathe(-2.4+s*.5,0,2.9,[[.13,0],[.24,.2],[.2,.42],[.1,.5],[.14,.58]],8,"#b8683f")},f4(n,t,e,i){let s=e===1?"#b98a58":"#75777a";n.kind=1;for(let[r,a,o,c]of[[0,.3,-2.2,2.9],[-2.2,.1,-1.4,1.9],[2.3,.1,-1.6,2],[.8,1.8,-2.8,1.8],[-1.2,1.4,-3,1.6]])n.with("kaya",()=>n.ball(r,a,o,c,s,{d:2,rough:.12,j:.05}));n.kind=0,n.box(0,0,.4,1.7,1.9,1.4,"#17110d",{j:0});for(let r of[-1,1])n.box(r*.95,0,1.15,.28,2,.28,t.dark);n.box(0,1.95,1.15,2.5,.3,.34,t.dark),n.beam([-.95,1.5,1.15],[-.5,2,1.15],.13,t.wood),n.beam([.95,1.5,1.15],[.5,2,1.15],.13,t.wood),n.em=1.2,n.box(.7,1.3,1.34,.16,.24,.16,"#ffb347",{j:0}),n.em=0,n.lamps.push([...n.at(.7,1.4,1.5).toArray(),1]);for(let r of[-.35,.35])n.beam([r,.1,.6],[r,.1,4.2],.07,"#5d6168");for(let r=0;r<9;r++)n.box(0,.02,.9+r*.4,1.05,.07,.14,t.wood);n.push(0,.1,2.7),n.box(0,.22,0,.85,.5,1.05,"#54402e",{tp:1.15});for(let r of[-1,1])for(let a of[-.3,.3])n.push(r*.38,.16,a,0,1,0,Rt/2),n.cyl(0,-.05,0,.17,.17,.1,8,"#33363b",{cap:1,bot:1}),n.pop();for(let r=0;r<9;r++)n.ball((n.r()-.5)*.6,.76,(n.r()-.5)*.8,.2,r%3?"#6f7f92":"#b7c4d2",{d:0,j:.15});n.pop();for(let r=0;r<4+i*3;r++)n.ball(1.9+(n.r()-.5)*1.1,.15+n.r()*.15*i,1.9+(n.r()-.5)*1.1,.26,r%3?"#6d7c8f":"#c4d0dc",{d:0,j:.15});n.workers.push([-1.6,1.8,2.8,1]),i>2&&(n.push(-2.8,0,1.7,.4,.55),sn(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop())},f5(n,t,e,i){let s=e===1?"#d2aa72":e===0?"#9299a1":"#9a9a8c",r=[3.4,2.3,1.2];n.kind=1,r.forEach((a,o)=>{for(let c=0;c<6;c++){let l=-3+c*1.2,f=-2.7+o*1.05;n.box(l+(n.r()-.5)*.2,-.2,f,1.24,a+n.r()*.45,1.25,s,{j:.08})}}),n.kind=0,G.rocks(n,0,.9,10,3,s,.35);for(let a=0;a<2+i*2;a++)n.box(-1.9+a%4*.8,(a/4|0)*.5,2.3,.72,.48,.6,Ce(s,"#fff",.18),{j:.06,ry:(n.r()-.5)*.1});n.push(2.3,0,1.1,-.5),n.beam([0,0,0],[0,3.1,0],.24,t.dark);for(let a of[-1,1])n.beam([a*.8,0,.3],[0,1.7,0],.13,t.dark);n.beam([.8,2.6,0],[-1.9,3.9,0],.17,t.wood2),n.beam([-1.85,3.85,0],[-1.85,1.9,0],.04,"#d6c08a"),n.box(-1.85,1.45,0,.6,.45,.5,Ce(s,"#fff",.2)),G.wheel(n,.1,1,.25,.5),n.pop(),n.workers.push([-.4,1.5,Rt,1],[.9,1.8,2.6,1]),i>2&&G.cart(n,.8,3.3,1.4,s)},f6(n,t,e,i){Fh(n,t,e,i,4.4,3.4,0)},f7(n,t,e,i){Fh(n,t,e,i,4.2,3.4,1)},f8(n,t,e,i){Fh(n,t,e,i,4.4,3.2,2)}};G.palmPot=(n,t,e)=>{n.lathe(t,0,e,[[.2,0],[.32,.3],[.28,.4],[.2,.36],[0,.36]],8,"#b8683f");for(let i=0;i<7;i++){let s=i*.9;n.beam([t,.4,e],[t+Math.sin(s)*.5,.95+i%2*.25,e+Math.cos(s)*.5],.1,"#4f8a3a",{d:.03,tp:.2})}};function Fh(n,t,e,i,s,r,a){let o=s,c=r,l=e===1?"#a87a44":"#6b4a2b",f=a===1?["#b8933f","#d3b566"]:a===0?["#ab8839","#c8aa58"]:["#76893c","#b9a04c"];n.box(0,-.12,.3,o*2,.2,c*2-.6,l,{j:.02});let h=9,u=.55+i*.09;for(let m=0;m<h;m++){let x=-c+.95+m*(c*2-1.3)/(h-1);n.box(0,.04,x,o*1.94,.1,.36,l,{tz:.5,tp:.99,j:.08});let p=Math.round(o*2/.26*u);for(let g=0;g<p;g++){let _=-o+.25+(g+n.r()*.7)*(o*2-.5)/p;if(a===0&&_<-o+3&&x<-c+3||a===1&&_>-1.7&&_<3.6&&x<-c+3.2)continue;let y=(.55+i*.06)*(.8+n.r()*.4),M=n.r()*3,w=Math.cos(M)*.13,b=Math.sin(M)*.13,v=Ce(f[0],f[1],n.r()),S=Ce(v,l,.5);for(let[R,E]of[[w,b],[-b,w]]){let N=[_-R,.1,x-E],z=[_+R,.1,x+E],k=[_+R*1.25,.1+y,x+E*1.25],O=[_-R*1.25,.1+y,x-E*1.25],W=[0,1,.25],at=n.ao,D=n.kind;n.ao=0,n.kind=2,n.tri(N,z,k,[S,S,v],W,W,W,[0,0,.28]),n.tri(N,k,O,[S,v,v],W,W,W,[0,.28,.28]),n.tri(z,N,O,[S,S,v],W,W,W,[0,0,.28]),n.tri(z,O,k,[S,v,v],W,W,W,[0,.28,.28]),n.ao=at,n.kind=D}}}if(G.fence(n,[[-o-.3,-c+.2],[-o-.3,c+.3],[-.9,c+.3]],t.wood2,.65),G.fence(n,[[.9,c+.3],[o+.3,c+.3],[o+.3,-c+.2]],t.wood2,.65),a===0)n.push(-o+1.3,0,-c+1.1,.2,.62+i*.03),sn(n,t,e,i,0,0,3.2,2.7,1.7,{chim:1}),n.pop(),G.hay(n,o-.8,-c+.5,1);else if(a===1){let m=2.7+i*.3;n.push(0,0,-c+1.2),e===0?n.cyl(0,0,0,1.25,.85,m,8,t.wood2,{j:.12}):(n.cyl(0,0,0,1.3,.9,m,12,t.wall,{j:.04}),e===2&&G.rstones(n,1.28,m,40,t.stone,0,.9)),G.door(n,t,e,0,0,1.22,0,.7,1.15),G.win(n,t,e,0,m*.6,1.05,0,.36,.45),e===1?G.dome(n,0,m,0,.95,t.trim,{n:12}):n.croof(0,m-.05,0,1.2,1.2,12,mi(t,i),{bell:1,kind:e===2?3:1});let x=n.sub([0,m*.97,1.35],[0,0,1],.7);for(let p=0;p<4;p++){x.push(0,0,0,0,1,0,p*Rt/2+.3),x.beam([0,0,0],[0,2.3,0],.1,t.dark);for(let _=0;_<6;_++)x.box(.24,.55+_*.3,.02,.5,.05,.04,t.wood);let g=x.kind;x.kind=4,x.quad([.02,.5,.05],[.5,.5,.05],[.5,2.2,.05],[.02,2.2,.05],"#efe2c0"),x.quad([.5,.5,.03],[.02,.5,.03],[.02,2.2,.03],[.5,2.2,.03],"#cdbd96"),x.kind=g,x.pop()}if(x.ball(0,0,.05,.16,t.trim,{d:0}),n.beam([0,m*.97,.6],[0,m*.97,1.35],.16,t.dark,{n:6}),i>2){if(n.push(2.5,0,.1),e===0){for(let p=0;p<12;p++){let g=p/12*6.283;n.box(Math.sin(g)*.8,0,Math.cos(g)*.8,.43,2.5,.12,t.wood2,{ry:g,j:.14})}n.cyl(0,0,0,.78,.78,2.5,12,t.dark);for(let p of[.5,1.5])n.cyl(0,p,0,.89,.89,.11,12,t.dark);n.croof(0,2.45,0,1.15,.75,12,t.low)}else if(e===1)n.cyl(0,0,0,.82,.8,.6,14,t.stone2),n.cyl(0,.6,0,.8,.78,1.8,14,t.wall),n.cyl(0,2.1,0,.81,.81,.3,14,t.acc),G.dome(n,0,2.4,0,.78,t.wall,{n:14});else{for(let p=0;p<4;p++){let g=p*1.571+.8;n.beam([Math.sin(g)*.6,0,Math.cos(g)*.6],[Math.sin(g)*.6,.5,Math.cos(g)*.6],.14,t.dark)}n.with("saz",()=>n.cyl(0,.5,0,.76,.8,1.8,12,"#8d7044")),n.croof(0,2.25,0,1.15,.65,12,t.low2)}n.pop()}n.pop()}else for(let m=0;m<2+(i>>1);m++)G.hay(n,o-.9-m*1.3,-c+.4,.8);let d=a===1?2.6:1.2;n.beam([d,0,.6],[d,1.7,.6],.08,t.dark),n.beam([d-.55,1.2,.6],[d+.55,1.2,.6],.07,t.dark),n.box(d,.7,.6,.42,.62,.26,t.acc,{tp:.8}),n.box(d-.42,1.08,.6,.4,.2,.18,t.acc),n.box(d+.42,1.08,.6,.4,.2,.18,t.acc),n.ball(d,1.55,.6,.18,"#d8bb7c"),n.cyl(d,1.66,.6,.34,.3,.05,8,"#8a6a30",{cap:1}),n.cyl(d,1.7,.6,.17,.1,.22,8,"#8a6a30",{cap:1}),n.workers.push([-1.2,c-.4,2.6,1]),i>1&&G.sack(n,1.5,c+.9,.36)}function _x(n,t,e){for(let s=0;s<6;s++){let r=s/6*6.283+.5,a=(s+1)/6*6.283+.5;n.box(Math.sin(r)*e,0,Math.cos(r)*e,.13,.62,.13,t.wood2,{j:.15}),n.beam([Math.sin(r)*e,.5,Math.cos(r)*e],[Math.sin(a)*e,.5,Math.cos(a)*e],.035,"#dcc48e")}n.box(0,0,e*.4,.1,1,.1,t.post),n.box(0,.7,e*.4+.06,.8,.45,.07,t.wood2),n.box(0,.88,e*.4+.11,.3,.07,.03,"#f3e2b4",{j:0}),n.box(0,.77,e*.4+.11,.07,.3,.03,"#f3e2b4",{j:0}),G.logs(n,-e*.35,-e*.1,2,1.4,.5,.13),G.crate(n,e*.4,-.2,.45,.3)}function Br(n,t,e,i,s){let r=gi[t],a=new Hn(n.length*31+n.charCodeAt(0)*7+n.charCodeAt(n.length-1)+t*101);a.workers=[],a.subs=[],a.sub=(l,f,h)=>{let u=new Hn(5);return u.ao=0,a.subs.push({g:u,p:a.at(...l),ax:f,sp:h,m:a.m.clone()}),u};let o=Qs(e),c=id(n);return a.t=o,c&&(Mx(a,r,t,n,i),a.push(0,c,0)),!o&&n[0]!=="f"?(_x(a,r,i*.62),a.workers=[]):(a.skel=!!s,vx[n](a,r,t,Math.max(1,o)),s&&(a.skel=!1,a.fires=[],a.smokes=[],a.workers=[],a.subs=[],G.scaf(a,r,i,Math.min(4.6,Math.max(2.6,a.top*.62))))),a.workers.forEach(l=>l[3]=c),a}var nd={main:"a",palace:"a",acad:"a",treas:"c",embassy:"c",market:"d",smith:"d",barr:"b",stab:"b",work:"b",ware:"b",gran:"c",tower:"c",cranny:"c"},yx=[{a:"z0a",b:"z0b",c:"z0c",d:"z0d"},{a:"z1a",b:"z1b",c:"z1b",d:"z1d"},{a:"z2a",b:"z2b",c:"z2b",d:"z2d"}],id=n=>n==="main"?.34:nd[n]?.2:0;function Mx(n,t,e,i,s){let r=yx[e][nd[i]];e===0&&i==="market"&&(r="z0c"),e===1&&i==="embassy"&&(r="z1a"),e===2&&i==="market"&&(r="z2b");let a=id(i),o=i==="main"?7.3:s*.94,c=4,l=n.ao,f=$e(r,e===1?.94:1),h=e===1&&r==="z1d"?"#bf7a60":t.stone;n.ao=0,n.kind=2;for(let u=0;u<c;u++)for(let d=0;d<c;d++){let m=-o+u*2*o/c,x=m+2*o/c,p=-o+d*2*o/c,g=p+2*o/c,_=Math.max(1,Math.round(2*o/4.6)),y=u/c*_,M=(u+1)/c*_,w=(1-d/c)*_,b=(1-(d+1)/c)*_;n.quad([m,a,g],[x,a,g],[x,a,p],[m,a,p],f,0,[[y,b],[M,b],[M,w],[y,w]])}n.kind=0;for(let[u,d,m]of[[0,o,0],[o,0,Rt/2],[0,-o,Rt],[-o,0,-Rt/2]]){n.push(u,0,d,m);let x=Math.round(2*o/1.05);for(let p=0;p<x;p++){let g=2*o/x;n.with(e===1?r==="z1a"&&p%1===0?"siva":"kumtasi":"kaya",()=>n.box(-o+(p+.5)*g,-.1,-.04,g-.04,a+.08+n.r()*.05,.3,h,{j:.1,tz:.86,tp:.97}))}e===1&&i==="main"&&n.box(0,.02,.13,2*o,a*.7,.06,t.trim),n.pop()}if(r==="z2d"){n.em=1.5;for(let[u,d]of[[0,-.8],[.73,0],[0,.78],[-.76,0]])for(let m=0;m<4;m++){let x=m*1.571+.4;n.box(u*o+Math.sin(x)*.13,a-.02,d*o+Math.cos(x)*.13,.15,.05,.15,"#58d66c",{ry:x,j:0})}n.em=0}if(i==="tower"){if(e===1)for(let u=0;u<3;u++)n.box(0,0,o+.55-u*.25,1.7,.08+u*.07,.28,t.stone);else G.rocks(n,0,0,9,o*.1,t.stone,.1);n.with("kaya",()=>{for(let u=0;u<9;u++){let d=u*.7+.3,m=o*(1+n.r()*.15);n.ball(Math.sin(d)*m,.1,Math.cos(d)*m,.28+n.r()*.32,e===1?"#cdb084":t.stone,{d:1,rough:.17,sy:.75,j:.08})}})}n.ao=l}function sd(n,t,e,i){let s=gi[n],r=new Hn(77+n),a=Qs(t),o=e.n,c=i;r.workers=[],r.subs=[];let l=x=>e.at(x),f=120,h=e.gate,u=[];for(let x=0;x<=f;x++){let p=h+e.gap+(6.28318-2*e.gap)*x/f,g=l(p);u.push([g[0],c(g[0],g[1]),g[1],p])}let d=[.9,2.1,2.5,3,3.4,3.8][a],m=a<3&&n!==1||!a;for(let x=0;x<f;x++){let p=u[x],g=u[x+1],_=g[0]-p[0],y=g[2]-p[2],M=Math.hypot(_,y),w=Math.atan2(-y,_),b=Math.min(p[1],g[1])-.3;if(r.push((p[0]+g[0])/2,b,(p[2]+g[2])/2,w),a)if(m){let v=Math.round(M/.42);for(let S=0;S<v;S++){let R=-M/2+(S+.5)*M/v,E=d+.3+r.r()*.25;r.cyl(R,0,0,.23,.2,E,6,r.j(s.wood,.16)),r.cyl(R,E,0,.2,0,.36,6,s.wood2)}r.box(0,d*.45,-.2,M,.14,.1,s.dark),r.box(0,d*.85,-.2,M,.14,.1,s.dark),r.box(0,d*.45,.22,M,.12,.08,s.dark),a>1&&(r.box(0,d*.62,-.62,M+.05,.12,.8,s.wood2,{j:.1}),r.box(0,.2,-.9,.14,d*.62,.14,s.dark))}else{let v=n===1?s.wall:s.stone,S=2.1;r.box(0,0,0,M+.12,d+.3,S,v,{j:.05,tz:.86,tp:1});for(let E=0;E<(n===1?5:11);E++){let N=(r.r()-.5)*(M-.3),z=.2+r.r()*(d-.3);for(let k of[1,-1])r.r()<.7&&r.box(N,z,k*S/2*(1-.14*z/d),.3+r.r()*.35,.17+r.r()*.15,.1,v,{j:.2})}n===1&&r.box(0,d*.78,0,M+.1,.16,S*.96,s.trim),r.box(0,d+.28,0,M+.1,.12,S*.95,n===1?s.stone:s.stone2);let R=Math.max(1,Math.round(M/.8));for(let E=0;E<R;E++){let N=-M/2+(E+.5)*M/R;n===0?(r.cyl(N-.2,d+.3,S*.38,.16,.13,.85,5,r.j(s.wood,.15)),r.cyl(N-.2,d+1.15,S*.38,.13,0,.25,5,s.wood2),r.cyl(N+.18,d+.3,S*.38,.16,.13,.75,5,r.j(s.wood,.15)),r.cyl(N+.18,d+1.05,S*.38,.13,0,.25,5,s.wood2)):n===1?r.box(N,d+.36,S*.38,.44,.5,.26,v,{tp:.7}):r.box(N,d+.36,S*.38,.5,.42,.3,v,{j:.12})}r.box(0,d+.36,-S*.4,M,.3,.1,n===1?v:s.wood,{})}else if(r.box(-M/2,0,0,.16,1.3,.16,s.wood2,{j:.15}),x%9)for(let v of[.7,1.1])r.box(0,v,0,M,.1,.08,s.wood2,{j:.12});r.pop()}if(a){let x=a<3?[1,3,5,7]:[1,2,3,4,5,6,7];for(let p of x){let g=p/8*6.28318,_=l(g),y=c(_[0],_[1])-.3;if(r.push(_[0],y,_[1],0),m)Xi(r,s,0,2,0,0,.95,d+1.5,{fire:1});else if(n===0){r.cyl(0,0,0,1.45,1.3,d+1.3,12,s.stone,{j:.08}),G.rstones(r,1.42,d+1.2,54,s.stone,0,1.3),r.cyl(0,d+1.2,0,1.6,1.6,.2,12,s.dark,{cap:1});for(let M=0;M<8;M++){let w=M/8*6.283;r.box(Math.sin(w)*1.35,d+1.4,Math.cos(w)*1.35,.16,1.1,.16,s.dark)}r.cyl(0,d+1.4,0,1.45,1.45,.45,12,s.wood,{j:.12}),r.croof(0,d+2.4,0,2,1.7,18,s.roof,{bell:1}),G.flag(r,0,d+4.6,0,1.1,.5,s.ban,.5),r.beam([0,d+3.9,0],[0,d+4.9,0],.07,s.trim),r.lamps.push([...r.at(0,d+1.9,0).toArray(),1.1])}else Xi(r,s,n,a,0,0,n===1?1.35:1.3,d+(n===1?2.2:1.5),{wall:1});r.pop()}}if(a){let x=l(h),p=c(x[0],x[1])-.3,g=2.2;r.push(x[0],p,x[1]);let _=m?s.wood:n===1?s.wall:s.stone,y=d+1.6;for(let M of[-1,1]){if(r.push(M*(g+.5),0,0),n===2&&!m)r.cyl(0,0,0,1.45,1.25,y,14,_,{j:.08}),G.rstones(r,1.42,y,60,_,0,1.25),r.cyl(0,y,0,1.5,1.5,.25,14,s.wood2,{cap:1}),G.brazier(r,0,0,.5,1.5,y+.2);else{if(r.box(0,0,0,2.2,y,2.3,_,{j:.04,tp:.94}),m)for(let w=0;w<6;w++)for(let b of[-1.12,1.12])r.box(-.95+w*.38,0,b,.3,y,.14,s.wood2,{j:.14});else G.stones(r,2.2,y,2.3,n===1?26:60,_);if(n===1&&!m)r.box(0,y-.7,0,2.24,.2,2.34,s.trim),G.crenel(r,2,2.1,y,_),G.dome(r,0,y,0,.72,s.gold,{n:14});else{r.box(0,y,0,2.5,.16,2.6,s.wood2);for(let w of[-1,1])for(let b of[-1,1])r.box(w*1.05,y,b*1.1,.16,1.2,.16,s.dark);for(let w of[-1.2,1.2])r.box(0,y+.1,w,2.4,.5,.1,s.wood);r.croof(0,y+1.2,0,1.95,1.5,16,m?s.low:s.roof,{bell:1,kind:1})}}G.cloth(r,0,y-.5,1.32,1,2,s.ban,s.trim),r.pop(),G.brazier(r,M*1.75,2.3,1.1,1.1,.3)}r.box(0,2.6,0,g*2-.8,y-2.9,1.5,_,{bot:1,j:.03}),n===0||m?r.gable(0,y-.3,0,g*2-1,2,1.1,m?s.low:s.roof,{trim:s.trim,e:.25}):G.crenel(r,g*2-1,1.4,y-.3,_);for(let M of[-1,1]){r.push(M*(g-.75),.3,-.7,M*-1.25);for(let w=0;w<4;w++)r.box(-M*(.2+w*.34),0,0,.32,2.35,.12,s.door,{j:.12});r.box(-M*.7,.5,.08,1.35,.12,.06,"#45474c"),r.box(-M*.7,1.7,.08,1.35,.12,.06,"#45474c"),r.pop()}for(let M=0;M<6;M++)r.beam([-1.25+M*.5,2.2,.3],[-1.25+M*.5,3,.3],.09,"#3a3c40");r.pop()}return r}var bx=["#e8b48a","#c98c5c","#dfa87c"],Bh=class extends Hn{part(t,e){let i=this.fxv;this.fxv=t,e(),this.fxv=i}tri(t,e,i,s,r,a,o){let c=this.fxv||0;super.tri(t,e,i,s,r,a,o,[c,c,c])}};function Sx(n,t){let e=new Bh(3+t),i=gi[t],s=i.ban,r=bx[t],a=t===1?"#d9b04a":"#b6bec6",o="#3a2a1e";e.ao=0,e.mat=ze.duz;let c=(m,x)=>{for(let[p,g]of[[-1,1],[1,2]])e.part(g,()=>{e.box(p*.11,.1,0,.15,.44,.17,m,{j:0}),e.box(p*.11,0,.03,.17,.13,.27,x,{j:0})})},l=(m,x,p)=>{for(let[g,_,y]of[[-1,3,x],[1,4,p]])e.part(_,()=>{e.box(g*.3,.62,0,.13,.38,.15,m,{j:0}),e.ball(g*.3,.58,.01,.08,r,{d:0,j:0}),y&&y(g*.3)})},f=(m=1.3)=>{e.ball(0,m,0,.2,r,{d:1,j:0,smooth:1}),e.box(0,m-.03,.19,.05,.06,.05,Ce(r,"#a05a30",.3),{j:0})},h=(m,x=o)=>{e.box(0,.5,0,.42,.56,.28,m,{tp:.9,j:0}),e.box(0,.54,0,.45,.08,.31,x,{j:0})},u=(m=1.36)=>{if(t===0)e.cyl(0,m,0,.23,.05,.24,9,a,{cap:1}),e.cyl(0,m-.03,0,.245,.245,.07,9,"#c99a3c"),e.box(0,m-.16,.2,.05,.18,.05,a,{j:0});else if(t===1)e.lathe(0,m-.06,0,[[.23,0],[.27,.1],[.2,.24],[.05,.33],[0,.42]],9,"#f0e6cc"),e.ball(0,m+.16,.19,.06,"#16a09a",{d:0});else{e.cyl(0,m,0,.23,.1,.2,9,a,{cap:1});for(let x of[-1,1])e.beam([x*.2,m+.06,0],[x*.36,m+.16,0],.08,"#efe6cf"),e.beam([x*.36,m+.16,0],[x*.38,m+.34,0],.06,"#efe6cf",{tp:.3})}},d=m=>{e.push(m-.1,.68,.12,-Math.PI/2+.25,1,Math.PI/2),e.cyl(0,0,0,.33,.33,.05,12,s,{cap:1,bot:1}),e.cyl(0,.02,0,.35,.35,.05,12,i.trim),e.ball(0,.07,0,.09,a,{d:0}),e.pop()};if(n==="inf")c("#6d5a45",o),h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0,tp:.92}),l(s,d,m=>{e.beam([m,.56,.05],[m,.62,.78],.07,"#dfe5ea",{d:.03,tp:.4}),e.box(m,.53,.14,.22,.06,.06,"#c99a3c",{j:0})}),f(),u(),e.box(0,.62,-.19,.4,.5,.04,Ce(s,"#000",.2),{j:0});else if(n==="spr")c("#6d5a45",o),h(Ce(s,"#fff",.15)),e.box(0,.74,0,.47,.26,.32,"#8c6a42",{j:0,tp:.92}),l(s,d,m=>{e.beam([m,.1,.12],[m,1.95,.12],.05,"#8a5c34"),e.box(m,1.93,.12,.11,.3,.04,a,{tp:.05,j:0}),e.box(m,1.7,.12,.02,.2,.02,s,{j:0})}),f(),u();else if(n==="arc"){c("#7d6a4c","#5b3f28"),h(Ce(s,"#6b7a3a",.35),"#7a5230"),l("#a98a5c",m=>{for(let p=0;p<6;p++){let g=(p/6-.5)*2.4,_=((p+1)/6-.5)*2.4;e.beam([m,.62+Math.sin(g)*.55,.1+Math.cos(g)*.24],[m,.62+Math.sin(_)*.55,.1+Math.cos(_)*.24],.05,"#7a4a24")}e.beam([m,.11,.18],[m,1.13,.18],.015,"#efe6cf")}),f(),e.cyl(0,1.22,-.03,.25,.06,.36,8,s,{cap:1}),e.beam([.14,.62,-.2],[-.12,1.12,-.22],.15,"#7a5230",{n:6});for(let m=0;m<3;m++)e.beam([-.1+m*.04,1.1,-.22],[-.16+m*.05,1.28,-.23],.03,"#f3e6c6")}else if(n==="cav"){let m=["#8a5a34","#c9b190","#5a3a26"][t],x=Ce(m,"#1c120a",.55);for(let[p,g,_]of[[-.17,.42,5],[.17,.42,6],[-.17,-.46,7],[.17,-.46,8]])e.part(_,()=>{e.beam([p,.78,g],[p,.1,g],.15,m,{tp:.7}),e.box(p,0,g+.02,.15,.13,.18,x,{j:0})});e.push(0,.96,0,0,[.66,.74,1.6]),e.ball(0,0,0,.42,m,{d:1,j:0,smooth:1}),e.pop(),e.beam([0,1.05,.46],[0,1.68,.95],.3,m,{d:.38,tp:.7}),e.beam([0,1.7,.88],[0,1.5,1.34],.22,m,{d:.27,tp:.7});for(let p of[-1,1])e.box(p*.07,1.78,.92,.05,.14,.05,m,{j:0});e.beam([0,1.25,.4],[0,1.82,.82],.08,x,{d:.24}),e.beam([0,1.14,-.64],[0,.5,-.95],.14,x),e.box(0,1.08,-.05,.62,.22,.8,s,{j:0}),e.box(0,.84,-.05,.64,.26,.6,s,{j:0}),e.box(0,.8,-.05,.66,.07,.62,i.trim,{j:0}),e.push(0,.72,-.05);for(let p of[-1,1])e.box(p*.3,.1,.08,.16,.5,.2,"#6d5a45",{j:0});h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0}),e.box(-.3,.62,0,.13,.38,.15,s,{j:0}),e.box(.3,.62,.06,.13,.38,.15,s,{j:0}),d(-.3),e.beam([.34,.2,-.5],[.34,1.3,1.1],.055,"#8a5c34"),e.beam([.34,1.28,1.08],[.34,1.5,1.4],.1,a,{tp:.1}),f(),u(),e.pop()}else if(n==="sheep"){for(let[m,x,p]of[[-.13,.2,5],[.13,.2,6],[-.13,-.2,7],[.13,-.2,8]])e.part(p,()=>e.box(m,0,x,.08,.34,.08,"#3b332e",{j:0}));e.push(0,.5,0,0,[.8,.8,1.15]),e.ball(0,0,0,.36,"#f6f1e4",{d:1,rough:.1,j:.03}),e.pop(),e.ball(0,.62,.44,.14,"#3b332e",{d:1,j:0,sy:1.1}),e.ball(0,.72,.36,.12,"#f6f1e4",{d:0})}else{let m=+n[1];e.kind=9,m===1?(e.cyl(0,.06,0,.33,.2,.6,9,"#ffffff",{cap:1}),e.kind=0):(e.kind=0,c("#6b5138",o)),e.kind=9,e.box(0,.5,0,.4,.55,.27,"#ffffff",{tp:.88,j:0}),e.kind=0,e.box(0,.55,0,.43,.07,.3,o,{j:0}),m===1&&e.box(0,.3,.2,.24,.5,.06,"#efe3c6",{j:0,rx:-.1}),e.kind=9,l("#ffffff",0,m===2?x=>{e.kind=0,e.beam([x,.56,-.2],[x,.56,.55],.05,"#8a5c34"),e.box(x,.44,.52,.12,.24,.16,"#8b929a",{j:0}),e.kind=9}:0),e.kind=0,f(),m===1?e.ball(0,1.36,-.04,.23,["#a8522a","#efe6cf","#c98a3a"][t],{d:1,sy:.85,j:0}):t===1?e.lathe(0,1.34,0,[[.23,0],[.27,.08],[.19,.2],[0,.25]],8,"#f3ead2"):t===2?(e.cyl(0,1.38,0,.36,.33,.04,9,"#c9a24a",{cap:1}),e.cyl(0,1.41,0,.2,.13,.17,8,"#c9a24a",{cap:1})):(e.ball(0,1.37,-.02,.22,"#6b4528",{d:1,sy:.8,j:0}),e.ball(0,1.18,.12,.15,"#6b4528",{d:0,sy:.9,j:0}))}return e.done()}function wx(n,t,e,i,s){let r=new jn(t,e,i),a=new Float32Array(i*4);return t.setAttribute("an",new In(a,4)),r.frustumCulled=!1,r.instanceMatrix.setUsage(Ra),r.count=0,r.receiveShadow=!0,n.add(r),{m:r,an:a,attr:t.getAttribute("an")}}var rd={inf:"inf",spr:"eli",arc:"arc",cav:"cav",v0:"koy",v1:"kad",v2:"isc"},ad={},Tx=n=>ad[n]||(ad[n]=(t=>[t.r*.62,t.g*.62,t.b*.62])(new Gt(n)));function od(n,t,e,{blobG:i,blobM:s,quad:r,WALL:a,HS:o,asker:c}){let l=Ci(5+t),f=[],h=new Ae,u=new on,d=new Z(0,1,0),m=new Z,x=new Z,p={},g={v0:40,v1:24,v2:40,inf:60,spr:60,arc:60,cav:24,sheep:16};for(let D in g){let Q=Sx(D,t);D[0],p[D]=wx(n,Q,e,g[D]),p[D].list=[]}let _=[["#3f6fb5","#b5483a","#c99a3c","#5d7d3c","#8a6a4a"],["#1f9a98","#f0e0b8","#c4552b","#d99a2b","#7a5a8a"],["#4d8a3a","#b5512a","#c9a24a","#5a7a9a","#8a6a4a"]][t],y=new Gt,M=[[[2.9,7.6],[2.9,13],[6.4,19],[2.9,25],[2.9,36],[-2.9,36],[-2.9,25],[-6.4,19],[-2.9,13],[-2.9,7.6]],[[8.3,8.3],[8.3,-8.3],[-8.3,-8.3],[-8.3,8.3]],[[8,1.2],[34,1.2],[34,-1.2],[8,-1.2]],[[-8,-1.2],[-34,-1.2],[-34,1.2],[-8,1.2]],[[3,14.2],[34.6,14.2],[34.6,1],[9,1],[8.4,8],[2.9,9]],[[-3,14.2],[-34.6,14.2],[-34.6,.6],[-9,.6],[-8.4,8],[-2.9,9]],[[1.2,-8],[1.2,-24.4],[34.6,-24.4],[34.6,-12.8],[2.6,-12.8]],[[-1.2,-8],[-1.2,-23.8],[-33,-23.8],[-33,-23.4],[-8.7,-23.4],[-8.7,-3],[-3,-8.4]],[[1,34],[1,48],[-1,48],[-1,34]]],w=D=>{let Q=[],j=0;for(let ot=0;ot<D.length;ot++){let bt=D[ot],F=D[(ot+1)%D.length],mt=Math.hypot(F[0]-bt[0],F[1]-bt[1]);Q.push([bt,F,mt,j]),j+=mt}return{o:Q,s:j}},b=M.map(w),v=(D,Q)=>{Q=(Q%D.s+D.s)%D.s;for(let[j,ot,bt,F]of D.o)if(Q<=F+bt){let mt=(Q-F)/bt;return[j[0]+(ot[0]-j[0])*mt,j[1]+(ot[1]-j[1])*mt,Math.atan2(ot[0]-j[0],ot[1]-j[1])]}return[D.o[0][0][0],D.o[0][0][1],0]},S=(D,Q)=>(p[D].list.push(Q),f.push(Q),Q.k=D,Q.ph=l()*6.28,Q.s=Q.s||1,Q),R=1.12;for(let D=0;D<34;D++){let Q=b[D%b.length];S(["v0","v1","v0"][D%3],{lp:Q,d:l()*Q.s,v:(.9+l()*.5)*(l()<.5?1:-1),off:(l()-.5)*1.1,s:R*(.94+l()*.1),c:_[D%5]})}for(let D=0;D<16;D++){let Q=D>>1,j=D%2?.62:-.62;S(D<4?"cav":D<10?"inf":"spr",{lp:b[0],d:-(Q*(D<4?2.3:1.35))-(D>=4?1.9:0)+20,v:1.55,off:j,s:D<4?1.2:1.25,sync:1})}for(let D=0;D<20;D++)S(D<12?"inf":"arc",{x:-20+D%4*1.35-(D<12,0),z:28.4+(D>>2)*1.25,ry:0,drill:D<12?1:0,s:1.22,sync:1});for(let D=0;D<9;D++)S("cav",{x:-31.4+D%3*1.9,z:28.6+(D/3|0)*2.5,ry:0,s:1.15});for(let D=0;D<12;D++)S("spr",{x:15.6+D%4*1.35,z:28.6+(D>>2)*1.35,ry:0,s:1.22,sync:1});for(let D=0;D<18;D++){let Q=(D+.5)/18*6.283,j=a.at(Q);Math.abs(j[0])<6&&j[1]>30||S(D%3?"spr":"arc",{wall:Q,v:.0022*(D%2?1:-1),s:1.15})}for(let D of[-1,1])S("spr",{x:D*2.1,z:40.4,ry:0,s:1.25}),S("inf",{x:D*3.3,z:7.9,ry:0,s:1.25});for(let D=0;D<8;D++)S("sheep",{x:24.5+l()*8.5,z:26.5+l()*7.5,ry:l()*6,s:1,gr:1});let E=0,N=[],z=300,k=new Float32Array(z*4);i.index=r.index,i.setAttribute("position",r.attributes.position),i.setAttribute("uv",r.attributes.uv),i.setAttribute("ip",new In(k,4));let O=new Xe(i,s);O.frustumCulled=!1,O.renderOrder=2,n.add(O);let W=0;return{workers(D){p.v2.list=p.v2.list.filter(Q=>!Q.wk),f.splice(0,f.length,...f.filter(Q=>!Q.wk)),D.forEach(([Q,j,ot,bt],F)=>S("v2",{x:Q,z:j,ry:ot,y:bt,wk:1,s:R,c:_[F%5]}))},wallH(D){W=D},tick(D,Q){let j=0;for(let ot in p){let bt=p[ot],F=bt.list,mt=rd[ot]&&c?c(rd[ot]):null;if(bt.m.count=mt?0:F.length,mt&&mt.bas(),F.forEach((P,H)=>{let q=P.x,At=P.z,gt=P.ry||0,Et=P.y||0,ee=0,Pt=0,$t=0;if(P.lp){P.d+=P.v*Q;let Ct=v(P.lp,P.d),Wt=P.v<0?Math.PI:0;P.a==null&&(P.a=Ct[2]+Wt);let xe=Ct[2]+Wt-P.a;xe=Math.atan2(Math.sin(xe),Math.cos(xe)),P.a+=xe*Math.min(1,Q*5),gt=P.a,q=Ct[0]+Math.cos(Ct[2])*P.off,At=Ct[1]-Math.sin(Ct[2])*P.off,ee=.55,$t=Math.abs(P.v)*(ot==="cav"?4.6:5.6)}else if(P.wall!=null){P.wall+=P.v*Q;let Ct=a.at(P.wall),Wt=a.at(P.wall+.002*Math.sign(P.v));Math.abs(Ct[0])<6&&Ct[1]>30&&(P.v=-P.v),q=Ct[0],At=Ct[1],gt=Math.atan2(Wt[0]-Ct[0],Wt[1]-Ct[1]),Et=W,ee=.4,$t=5}else P.wk?Pt=1:P.drill?Pt=.7:P.gr&&(ee=0);if(Et+=P.wk||P.drill||P.lp?0:Math.abs(Math.sin(D*1.6+P.ph))*.02,mt){let Ct=P.ph*.4,Wt=P.wk?0:P.drill||ot==="arc"&&!P.lp&&P.wall==null?(D+(P.drill?0:(H>>2)*.35))%2.5:9;mt.ekle(q,(P.y||0)+(P.wall!=null?W:0)+.04,At,gt,P.s*.86,P.wk?"sal":P.lp||P.wall!=null?"yur":Wt<1.35?"sal":P.drill?"haz":"dur",P.lp||P.wall!=null?D*Math.max(.75,Math.abs(P.v)*.62)+(P.sync?0:Ct):P.wk?D+P.ph:Wt<1.35?Wt:D+Ct,P.c?Tx(P.c):null)}else bt.m.setMatrixAt(H,h.compose(m.set(q,Et+.04,At),u.setFromAxisAngle(d,gt),x.setScalar(P.s)));let Ht=P.sync?0:P.ph;bt.an[H*4]=Ht,bt.an[H*4+1]=$t,bt.an[H*4+2]=ee,bt.an[H*4+3]=Pt,P.c&&!P.cs&&bt.m.setColorAt(H,y.set(P.c)),j<z&&Et<1&&(k[j*4+3]=Et+.1,k[j*4]=q+.12,k[j*4+1]=At-.06,k[j*4+2]=(ot==="cav"?2.1:1.05)*P.s,j++)}),mt){mt.son();continue}bt.m.instanceMatrix.needsUpdate=!0,bt.attr.needsUpdate=!0,bt.m.instanceColor&&(bt.m.instanceColor.needsUpdate=!0)}i.instanceCount=j,i.attributes.ip.needsUpdate=!0},dispose(){for(let D in p)n.remove(p[D].m),p[D].m.geometry.dispose(),p[D].m.dispose();n.remove(O)}}}var ss={kuk0:[.1,3.3362],kuk1:[3.5562,3.3492],kuk2:[7.0253,2.6393],kuk3:[9.7846,2.7093],kuk4:[12.6139,2.9854],sal0:[15.7193,1.7783],sal1:[17.6176,2.4293],sal2:[20.1669,1.5404],sal3:[21.8273,.8867],sal4:[22.834,1.4725],olum:[24.4266,4.2999],kilic0:[28.8465,.2989],kilic1:[29.2654,.3134],kilic2:[29.6988,.532],ok:[30.3509,.22],okvur:[30.6909,.4305],ah0:[31.2414,.4896],ah1:[31.851,.5631],ah2:[32.5341,.5389],boru:[33.193,2.6196],zafer:[35.9326,2.814],yenilgi:[38.8665,3.1896],tik:[42.1761,.1883],ac:[42.4844,.4228],para:[43.0271,.4824],cekic:[43.6295,.2511],uluma:[44.0006,2.3962],d_ruzgar:[46.6668,6.5],d_kus:[53.5668,8],d_gece:[61.9668,4.5],d_ordu:[66.8668,3.2]};var mn=null,zr=null,tr=null,Gr=!0,zh=0,cd="",Gh={},Vh={},Hh={},Ax={kilic:.05,ok:.07,okvur:.09,ah:.22,kuk:.8,sal:.3,tik:.05},Tn={kur(n,t){cd=n,Gr=t;let e=()=>{Gr&&Tn.uyan()};for(let i of["pointerup","touchend","keydown"])addEventListener(i,e,{passive:!0});document.addEventListener("visibilitychange",()=>{mn&&(document.hidden?mn.suspend():Gr&&mn.resume())})},uyan(){try{if(!mn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;mn=new n,tr=mn.createGain();let t=mn.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,tr.gain.value=.85,tr.connect(t),t.connect(mn.destination)}mn.state==="suspended"&&mn.resume(),zh||(zh=1,fetch(cd).then(n=>{if(!n.ok)throw new Error("ses y\xFCklenemedi");return n.arrayBuffer()}).then(n=>new Promise((t,e)=>mn.decodeAudioData(n,t,e))).then(n=>{zr=n;for(let t in Hh)Tn.dongu(t,Hh[t])}).catch(n=>{console.error(n),setTimeout(()=>zh=0,5e3)}))}catch(n){console.error(n)}},acik:()=>Gr,ayar(n){Gr=n,n&&Tn.uyan(),tr&&tr.gain.setTargetAtTime(n?.85:0,mn.currentTime,.08)},cal(n,t=1,e=0,i=1){if(!zr||!Gr||!ss[n]||t<.02)return;let s=n.replace(/\d+$/,""),r=mn.currentTime;if(Gh[s]&&r-Gh[s]<(Ax[s]||.03))return;Gh[s]=r;let a=mn.createBufferSource(),o=mn.createGain();a.buffer=zr,a.playbackRate.value=i*(.96+Math.random()*.08),o.gain.value=t;let c=o;mn.createStereoPanner&&e&&(c=mn.createStereoPanner(),c.pan.value=Math.max(-.8,Math.min(.8,e)),o.connect(c)),a.connect(o),c.connect(tr),a.start(0,ss[n][0],ss[n][1]+.05)},dongu(n,t){if(Hh[n]=t,!zr)return;let e=Vh[n];if(!e){if(t<.01)return;let i=mn.createBufferSource(),s=mn.createGain();i.buffer=zr,i.loop=!0,i.loopStart=ss[n][0],i.loopEnd=ss[n][0]+ss[n][1],s.gain.value=0,i.connect(s),s.connect(tr),i.start(0,ss[n][0]+Math.random()*ss[n][1]),e=Vh[n]={n:s,v:0}}Math.abs(e.v-t)>.01&&(e.v=t,e.n.gain.setTargetAtTime(t,mn.currentTime,.5))},durum:()=>({ac:mn&&mn.state,buf:!!zr,d:Object.fromEntries(Object.entries(Vh).map(([n,t])=>[n,t.v]))})};var li={tC:{value:null},uT:{value:0},uN:{value:0},uSD:{value:new Z(0,1,0)}};async function za(n){if(li.tC.value)return;let t=await new Promise((o,c)=>{let l=new Image;l.onload=()=>o(l),l.onerror=()=>c(new Error("doku y\xFCklenemedi: "+n)),l.src=n}),e=512,i=document.createElement("canvas"),s=i.getContext("2d",{willReadFrequently:!0});i.width=i.height=e;let r=new Uint8Array(e*e*4*12);for(let o=0;o<12;o++)s.drawImage(t,o%4*e,Math.floor(o/4)*e,e,e,0,0,e,e),r.set(s.getImageData(0,0,e,e).data,o*e*e*4);let a=new Ti(r,e,e,12);a.format=Dn,a.wrapS=a.wrapT=Ni,a.minFilter=Ln,a.magFilter=pn,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,li.tC.value=a}async function Vr(n){let t=await fetch(n);if(!t.ok)throw new Error("model y\xFCklenemedi: "+n);let e=await t.arrayBuffer(),i=new Uint8Array(e,0,2);return i[0]===31&&i[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Ex(e)}function Ex(n){let t=new DataView(n),e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r=(f,h)=>{let[u,d]=i.off[f];return new h(n.slice(s+u,s+u+d*h.BYTES_PER_ELEMENT))},a={p:r("p",Uint16Array),nm:r("nm",Int8Array),c:r("c",Uint8Array),bi:r("bi",Uint8Array),bw:r("bw",Uint8Array),ix:r("ix",i.i32?Uint32Array:Uint16Array)},o=r("an",Uint16Array),c=i.nb*3,l=new Xs(o,c,i.fr,Dn,oi);return l.minFilter=l.magFilter=pn,l.generateMipmaps=!1,l.needsUpdate=!0,{H:i,g:a,tb:l}}var ld=`attribute vec4 rp; attribute vec4 rn; attribute vec4 rc; attribute vec4 rb; attribute vec4 rw; attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; uniform sampler2D tB; uniform vec4 uQ; uniform vec2 uW; varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI;
mat4 kem(float b,float f){ float y=(f+.5)/uW.y,x=b*3.; vec4 a=textureLod(tB,vec2((x+.5)/uW.x,y),0.),c=textureLod(tB,vec2((x+1.5)/uW.x,y),0.),d=textureLod(tB,vec2((x+2.5)/uW.x,y),0.); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 isk(float f){ vec3 j=floor(rb.xyz*255.+.5); mat4 m=kem(j.x,f)*rw.x; if(rw.y>.01)m+=kem(j.y,f)*rw.y; if(rw.z>.01)m+=kem(j.z,f)*rw.z; return m; }
mat3 don(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}`,hd="vec3 bp=rp.xyz*uQ.w+uQ.xyz; mat4 K=isk(iB.y); if(iB.w>.01)K=K*(1.-iB.w)+isk(iB.z)*iB.w; float kw=rw.x+rw.y+rw.z; mat3 Y=don(iA.w); vec3 q=(K*vec4(bp,1.)).xyz/kw;",Cx={v:n=>n.replace("#include <common>",`#include <common>
`+ld).replace("#include <beginnormal_vertex>",hd+`
vec3 objectNormal=Y*(mat3(K)*rn.xyz);`).replace("#include <begin_vertex>","vec3 transformed=Y*q*iB.x+iA.xyz; vBp=bp; vBn=rn.xyz; vC=vec4(rc.rgb*rc.rgb,rc.a); vE=rb.w; vM=floor(rn.w*127.+.5); vI=iC;")},Rx=`varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI; uniform sampler2DArray tC; uniform float uT,uN; uniform vec3 uGl,uSD; uniform float uTs[12]; vec3 gTx; float gM;
vec3 tri(vec3 p,vec3 n,float l){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec3 r=vec3(0.); vec2 dx=dFdx(p.xy),dy=dFdy(p.xy); if(w.x>.02)r+=texture(tC,vec3(p.z,p.y,l)).rgb*w.x; if(w.y>.02)r+=texture(tC,vec3(p.x,p.z,l)).rgb*w.y; if(w.z>.02)r+=texture(tC,vec3(p.x,p.y,l)).rgb*w.z; return r; }
vec3 kab(vec3 vp,vec3 N,float h,float k){ vec3 sx=dFdx(vp),sy=dFdy(vp); vec3 a=cross(sy,N),b=cross(N,sx); float d=dot(sx,a); vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b); float lod=clamp(1.15-length(fwidth(vBp))*7.,0.,1.); return normalize(abs(d)*N-k*lod*g); }`;function Ix(n,{gl:t="#ff7a20",ts:e,kb:i=.05,boya:s=0}={}){let r={tB:{value:n.tb},uQ:{value:new Ze(...n.H.lo,n.H.s)},uW:{value:new we(n.H.nb*3,n.H.fr)},uGl:{value:new Gt(t)},uTs:{value:e||[.5,.62,.34,.3,.6,.55,.7,.4,1.6,1,1,1.5]}},a=new Pn({shadowSide:en});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r,li),c.vertexShader=Cx.v(c.vertexShader),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+Rx).replace("#include <color_fragment>",`gM=vM; gTx=tri(vBp*uTs[int(gM)],vBn,gM); vec3 al=vC.rgb; ${s?"float bo=step(.4,vE)*step(vE,.6); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo);":""} diffuseColor.rgb=al*(gTx.r*2.)*(.35+.65*vC.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=kab(-vViewPosition,normal,gTx.g,${i.toFixed(3)});`).replace("#include <emissivemap_fragment>",`{ float cr=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?smoothstep(.25,.9,gTx.b)*1.5+.1:gM>6.5&&gM<7.5?gTx.b*.8+.35:1.; ${s?"float e=0.;":"float e=vE;"} vec3 gc=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?uGl:mix(vC.rgb,uGl,.25); totalEmissiveRadiance+=gc*e*cr*(.95+.25*sin(uT*2.2+vBp.y*1.3))*(1.+uN*.5); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.55; }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normal,H)),rim=pow(1.-max(0.,dot(normal,V)),3.); float gz=gM>7.5&&gM<9.5?1.:gM>2.5&&gM<3.5?1.2:gM>.5&&gM<1.5?.2:gM<.5?.3:gM>3.5&&gM<4.5?.5:gM>5.5&&gM<6.5?.4:.08; float pw=gM>2.5&&gM<3.5?60.:gM>7.5&&gM<9.5?34.:18.; outgoingLight+=mix(vec3(1.),diffuseColor.rgb*3.,gM>7.5&&gM<9.5?.6:.25)*pow(nh,pw)*gz*vec3(1.,.95,.84)*(1.-uN*.75)*(.4+.6*gTx.b+.3*gTx.g); outgoingLight+=(diffuseColor.rgb*.6+.05)*rim*(uSD.y*.5+.5)*${s?".35":".7"}; }
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>"canli"+s+i;let o=new _s({depthPacking:Ca,side:en});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+ld).replace("#include <begin_vertex>",hd+"vec3 transformed=Y*q*iB.x+iA.xyz;")},o.customProgramCacheKey=()=>"canliD",{m:a,d:o}}var Ls=class{constructor(t,e={}){this.M=t,this.max=e.max||1;let i=new Ai,s=t.g,r=(c,l,f)=>new nn(c,l,f);i.setAttribute("position",r(s.p,4,!0)),i.setAttribute("rp",i.attributes.position),i.setAttribute("rn",r(s.nm,4,!1)),i.setAttribute("rc",r(s.c,4,!0)),i.setAttribute("rb",r(s.bi,4,!0)),i.setAttribute("rw",r(s.bw,4,!0)),i.setIndex(r(s.ix,1)),i.attributes.rn.normalized=!0,this.a=["iA","iB","iC"].map(c=>{let l=new In(new Float32Array(this.max*4),4);return l.setUsage(Ra),i.setAttribute(c,l),l}),i.instanceCount=0;let{m:a,d:o}=Ix(t,e);this.mesh=new Xe(i,a),this.mesh.customDepthMaterial=o,this.mesh.castShadow=e.golge!==!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.n=0}bas(){this.n=0}kare(t,e){let i=this.M.H.clip[t];return i[0]+(i[3]?(e/i[2]%1+1)%1:Math.min(1,Math.max(0,e/i[2])))*i[1]}ekle(t,e,i,s,r,a,o,c,l,f,h,u=0){if(this.n>=this.max)return;let d=this.n++*4,[m,x,p]=this.a;m.array[d]=t,m.array[d+1]=e,m.array[d+2]=i,m.array[d+3]=s,x.array[d]=r,x.array[d+1]=this.kare(a,o),x.array[d+2]=f>0?this.kare(c,l):0,x.array[d+3]=f||0,p.array[d]=h?h[0]:1,p.array[d+1]=h?h[1]:1,p.array[d+2]=h?h[2]:1,p.array[d+3]=u}son(){let t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}sure(t){return this.M.H.clip[t][2]}},Wh=[{gl:"#ff6a18",kb:.05},{gl:"#3dff86",kb:.07,ts:[.5,.62,.42,.3,.6,.55,.7,.4,1,1,1,1]},{gl:"#7fdcff",kb:.05},{gl:"#ff9a20",kb:.045},{gl:"#38f0c0",kb:.045}];var An={main:[0,0,7.4,0],palace:[10.5,-18,4.6,0],treas:[20,-18.6,3.8,0],acad:[14,-7.6,4,0],embassy:[23.6,-7.4,3.8,0],tower:[32,-7.4,2.6,0],smith:[-13.5,8.2,3.9,0],work:[-24,8.4,4.3,0],stab:[-13.2,20.6,4.5,0],barr:[-24.4,20.4,4.8,0],rally:[0,19,4.4,0],market:[13.4,8.4,4,0],ware:[23.8,8.4,4.2,0],gran:[13.4,20,3.8,0],cranny:[22.6,20,3,0],trap:[8.4,31,2.8,0],wall:[0,38,4,0],f6:[-10,-29.6,5,0],f7:[-20.4,-29.6,5,0],f8:[-30.6,-29.6,5,0],f1:[-13.6,-19.6,4.2,0],f0:[-14,-9.4,4.2,0],f2:[9.4,-30,4,0],f3:[18.6,-30,4,0],f4:[29.8,-30.4,4.4,0],f5:[30.4,-19,4.2,0]},qi="75f0bbe",Va=38,Ga=6,Cn=(n,t,e)=>Math.max(t,Math.min(e,n)),En=(n,t,e)=>(e=Cn((e-n)/(t-n),0,1),e*e*(3-2*e)),ud=(()=>{let n=Va-Ga,t=Math.PI*Ga/2,e=2*n+t,i=e*4;return{gate:0,gap:3.5/i*6.28318,cz:0,at(s){let r=(s/6.28318%1+1)%1*i,a=Math.floor((r+n)/e)%4,o=r+n-Math.floor((r+n)/e)*e,c,l;if(o<2*n)c=o-n,l=Va;else{let f=(o-2*n)/Ga;c=n+Math.sin(f)*Ga,l=n+Math.cos(f)*Ga}for(let f=0;f<a;f++)[c,l]=[l,-c];return[c,l]}}})(),xi=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},os=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return(xi(e,i)*(1-a)+xi(e+1,i)*a)*(1-o)+(xi(e,i+1)*(1-a)+xi(e+1,i+1)*a)*o},Ds=(n,t)=>os(n,t)*.55+os(n*2.1+9,t*2.1)*.3+os(n*4.3,t*4.3+5)*.15,Fn=[-23.6,-14.4,5.4,8],sl=[-66,44,21,26],as=(n,t,e,i=1)=>{let s=Math.atan2(t-e[1],n-e[0]);return Math.hypot((n-e[0])/e[2],(t-e[1])/e[3])-1-i*(.09*Math.sin(s*3+1)+.06*Math.sin(s*5))},rl=(n,t)=>{let e=58+7*Math.sin(t*.045)+3*Math.sin(t*.11);return(Math.abs(n-e)-5.2)/5},rs=(n,t)=>{let e=Math.max(Math.abs(n),Math.abs(t)),i=Math.hypot(n,t),s=En(43,62,e),r=s*((Ds(n*.05+3,t*.05)-.42)*9)+En(78,135,i)*(Ds(n*.035,t*.035+8)*40-4)+(Ds(n*.2,t*.2)-.5)*.5*s,a=Math.abs(n+3*Math.sin((t-40)*.06));t>36&&t<110&&(r*=En(3,12,a)*.9+.1*0),r=Math.max(r,0);let o=c=>{let l=En(.45,-.35,c);r=r*(1-En(1.1,.2,c))-l*2.4};return o(as(n,t,Fn)),o(as(n,t,sl)),o(rl(n,t)),r};var fd=[{g0:"#74893f",g1:"#8f9f52",g2:"#5a7433",dirt:"#a88a5c",pave:"#dcd6c6",pave2:"#b9b2a2",edge:"#f2ecdc",sky:"#a9d3ee",fog:"#c5dfeb",w0:"#1f7fae",w1:"#5cc6d6",rock:"#8d949c",trees:["cam","cam","ikiz","ikiz","cam","hus","egri","kuru"],row:["cam","ikiz","hus"],hi:"#eef4f8"},{g0:"#d3b27c",g1:"#e2c795",g2:"#b9a468",dirt:"#bd8f52",pave:"#f0dcb2",pave2:"#d3b483",edge:"#fff0cc",sky:"#a8d8ee",fog:"#eedfbe",w0:"#1589a5",w1:"#63d3cd",rock:"#c39a64",trees:["hurma","palm","akasya","palm","hurma","ilgin","yuka","akasya"],row:["hurma","palm","ilgin"],hi:"#e6c48a"},{g0:"#6d8a3b",g1:"#8aa34c",g2:"#4f7230",dirt:"#a08350",pave:"#d8cfb4",pave2:"#b3a98c",edge:"#efe6cb",sky:"#a4d6ea",fog:"#cbe3da",w0:"#22809c",w1:"#62c9c2",rock:"#96968a",trees:["mese","kiraz","akhus","uvez","mese","sogut","uvez","akhus"],row:["mese","kiraz","uvez"],hi:"#a9ad9c"}],dd=(n,t,e,i)=>{let s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0});s.width=s.height=e;let a=new Uint8Array(e*e*4*i);for(let c=0;c<i;c++){let l=n.naturalWidth/t;r.drawImage(n,c%t*l,Math.floor(c/t)*l,l,l,0,0,e,e),a.set(r.getImageData(0,0,e,e).data,c*e*e*4)}let o=new Ti(a,e,e,i);return o.format=Dn,o.colorSpace=Rn,o.wrapS=o.wrapT=Ni,o.minFilter=Ln,o.magFilter=pn,o.generateMipmaps=!0,o.anisotropy=6,o.needsUpdate=!0,o},Xh=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),Wn={tA:{value:null},tG:{value:null},mA:{value:Zc.map(n=>new Z(...n))},mG:{value:Lh.map(n=>new Z(...n))},uSD:{value:new Z(0,1,0)}};async function md(n="",t=1){if(Wn.tA.value)return;let[e,i,s]=await Promise.all([Xh(n+"doku.webp?v="+qi),Xh(n+"zemin.webp?v="+qi),Xh(n+"agac.webp?v="+qi),jf(n+"kit.bin?v="+qi),td(n,qi,_e,t)]),r=Ns.tT.value=new kn(s);r.colorSpace=Rn,r.generateMipmaps=!0,r.minFilter=Ln,r.anisotropy=4,r.premultiplyAlpha=!1,r.needsUpdate=!0,Wn.tA.value=dd(e,5,t?512:256,Js.length),Wn.tG.value=dd(i,2,t?1024:512,Lh.length)}var _e={time:{value:0},night:{value:0},snow:{value:0},tr:{value:0}},Us=(n,t,e=_e.snow)=>(n.onBeforeCompile=i=>{Object.assign(i.uniforms,{uT:_e.time,uN:_e.night,uS:e,tA:Wn.tA,mA:Wn.mA,uSD:Wn.uSD});let s=t==="inst"||t==="char";i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fx; attribute vec3 uvm; varying vec3 vUvm; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uT; ${t==="char"?"attribute vec4 an; mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t==="char"?`float lc=floor(fx.y+.5); float sw=sin(uT*an.y+an.x); float A=0.; float pv=.52;
if(lc==1.)A=sw*an.z; else if(lc==2.)A=-sw*an.z; else if(lc==3.){A=-sw*an.z*.8;pv=.98;} else if(lc==4.){pv=.98; A= an.w>0. ? -1.5+1.15*pow(.5+.5*sin(uT*3.4*an.w+an.x),3.) : sw*an.z*.8;} else if(lc==5.||lc==8.){pv=.72;A=sw*an.z*1.1;} else if(lc==6.||lc==7.){pv=.72;A=-sw*an.z*1.1;}
objectNormal.yz=rot(A)*objectNormal.yz;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFx=fx; vUvm=uvm; ${t==="char"?"if(lc>0.){vec2 q=transformed.yz-vec2(pv,0.);transformed.yz=rot(A)*q+vec2(pv,0.);} transformed.y+=abs(sw)*an.z*.07; vFx.y=0.;":""}
${t==="inst"?"vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float wv=sin(uT*1.5+ip.x*.35+ip.z*.27)+.5*sin(uT*2.9+ip.x); transformed.x+=wv*fx.y*.09; transformed.z+=wv*fx.y*.05;":""}
${t==="std"?"if(fx.y>0.){float ww=uT*3.4+position.x*.9+position.z*.7+position.y*1.1; transformed.x+=sin(ww)*fx.y*.28; transformed.z+=cos(ww*.9)*fx.y*.42;}":""}`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 wq=vec4(transformed,1.); vec3 wn=objectNormal; ${s?"wq=instanceMatrix*wq; wn=mat3(instanceMatrix)*wn;":""} wq=modelMatrix*wq; vWp=wq.xyz; vNy=normalize(mat3(modelMatrix)*wn).y;}`),t==="char"&&(i.vertexShader=i.vertexShader.replace("#include <color_vertex>",`vColor = vec4(color,1.);
#ifdef USE_INSTANCING_COLOR
if(fx.z>8.) vColor.rgb*=instanceColor.rgb;
#endif`)),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vUvm; uniform sampler2DArray tA; uniform vec3 mA[${Js.length}]; uniform vec3 uSD; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uN,uS; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float ly=floor(vUvm.z+.5); int li=int(ly); vec3 tx=texture(tA,vec3(vUvm.xy,ly)).rgb/mA[li]; float nz=n3(vWp*1.7);
${t==="std"?`if(vFx.z>2.5&&vFx.z<3.5&&ly==${ze.saz}.){ float mn=n3(vWp*vec3(.75,.5,.75)+7.)*.62+n3(vWp*2.3)*.38; float ms=smoothstep(.50,.60,mn); vec3 mo=texture(tA,vec3(vWp.x*.42+vWp.y*.2,vWp.z*.42+vWp.y*.33,${ze.yosun}.)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb*tx,mo*vec3(1.12,1.08,1.05),ms*.93); } else`:""} diffuseColor.rgb*=mix(vec3(1.),tx,${t==="char"?".6":"1."});
diffuseColor.rgb*=.93+.14*nz; ${t==="char"?"":`float kd=vFx.z; if(kd>5.5&&kd<6.5&&uS<.5)discard; float sc=uS*smoothstep(.38,.68,vNy+(nz-.5)*.42)*(kd>1.5&&kd<2.5||kd>3.5&&kd<4.5?.25:1.)*(vFx.x>.3?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.9,.97)*(.78+.24*clamp(tx.g,.2,1.25)),sc*.93);
`}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float e=vFx.x; vec3 hot=e>1.2?diffuseColor.rgb*2.2:vec3(1.,.62,.22)*1.5; if(e>.05) totalEmissiveRadiance+=hot*(e>1.2?mix(.75,1.3,uN):mix(.42,1.1,uN)*min(e,1.));}`).replace("#include <opaque_fragment>",`if(ly==${ze.altin}.){ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)); float rf=.5+.5*dot(normalize(normal),uSD); outgoingLight*=.62+.62*rf; outgoingLight+=vec3(1.,.86,.52)*(pow(nh,70.)*1.1+pow(nh,12.)*.28)*(1.-uN*.85); }
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"rr"+t,n),qh={std:Us(new Pn({vertexColors:!0,shadowSide:en}),"std"),inst:Us(new Pn({vertexColors:!0}),"inst"),char:Us(new Pn({vertexColors:!0}),"char")},Ns={tT:{value:null},ag:{value:Dh.map(n=>new Ze(...n))},uT:_e.time,uN:_e.night,uS:_e.snow,fg:{value:new Gt}},er={cam:[0,5,6.3],ikiz:[1,6,6.2],hus:[2,7,5.6],egri:[3,8,5.7],kuru:[4,9,5.5],hurma:[10,10,5.8],palm:[11,11,5.8],akasya:[12,12,6.6],ilgin:[13,13,5.8],yuka:[14,14,4.6],mese:[15,20,7],kiraz:[16,21,6.2],sogut:[17,22,6.3],uvez:[18,23,5.8],akhus:[19,24,5.8],cam2:[25,30,6.6],cam3:[26,31,6],hus2:[27,32,5.2],mese2:[28,33,7.2],uvez2:[29,34,5.4],hurma2:[35,35,5.6],akasya2:[36,36,6.2],kuru2:[37,37,4.2],ulu:[38,38,9],akhus2:[39,39,5.6]},Lx={cam:["cam2","cam3"],ikiz:["cam2"],hus:["hus2"],mese:["mese2"],uvez:["uvez2"],hurma:["hurma2"],akasya:["akasya2"],kuru:["kuru2"],akhus:["akhus2"]},gd=`attribute vec4 it; attribute vec4 iu; uniform vec4 ag[${Dh.length}]; uniform float uT,uS; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ float ci=uS>.5?iu.y:iu.x; vec4 g=ag[int(max(ci,0.)+.5)]; vec2 q=position.xy+.5; vec3 R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); float up=max(.2,viewMatrix[1][1]); float st=ISO; vec3 p=it.xyz; float bo=it.w*g.y, sw=(sin(uT*1.3+it.x*.4+it.z*.3)+.5*sin(uT*2.7+it.x))*.035*q.y*q.y; p+=R*((q.x-g.z)*iu.z+sw)*bo; p.y+=(q.y-g.w)*bo*st; float col=mod(ci,5.),row=floor(ci/5.); vQ=q; vU=vec2((col+q.x)/5.,1.-(row+1.-q.y)/${8}.); if(ci<-.5)p=vec3(0.,-90.,0.); vI=iu.w; vK=ci; vec4 m=viewMatrix*vec4(p,1.); vF=-m.z; gl_Position=projectionMatrix*m; }`,Dx=new Jn({uniforms:Ns,side:en,alphaToCoverage:!0,blending:As,blendEquation:ri,blendSrc:zi,blendDst:Es,blendSrcAlpha:Es,blendDstAlpha:zi,vertexShader:gd.replace("ISO","clamp(1./up,1.,1.6)"),fragmentShader:`uniform sampler2D tT; uniform float uN,uS; uniform vec3 fg; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ vec4 t=texture2D(tT,vU); float a=(t.a-.45)/max(fwidth(t.a),.0001)+.5; if(a<.04)discard; vec3 c=t.rgb; c*=vI*1.02*mix(vec3(1.05,1.,.93),vec3(.10,.15,.33),uN); c=mix(c,fg,smoothstep(170.,460.,vF)); gl_FragColor=vec4(c,clamp(a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Ux=new Jn({uniforms:Ns,side:en,vertexShader:gd.replace("ISO","1.05"),fragmentShader:"uniform sampler2D tT; varying vec2 vU; void main(){ if(texture2D(tT,vU).a<.45)discard; gl_FragColor=vec4(1.); }"});function al(n){let t=new Ai,e=new qn(1,1),i=n.length,s=new Float32Array(i*4),r=new Float32Array(i*4);t.index=e.index,t.setAttribute("position",e.attributes.position),n.forEach(([o,c,l,f,h,u,d,m],x)=>{let p=Lx[o],g=xi(c,f);p&&g>.45&&(o=p[Math.floor((g-.45)/.5501*p.length)]),s.set([c,l,f,h],x*4),r.set([er[o][m?1:0],er[o][1],u,d],x*4)}),t.setAttribute("it",new In(s,4)),t.setAttribute("iu",new In(r,4)),t.instanceCount=i;let a=new Xe(t,Dx);return a.customDepthMaterial=Ux,a.castShadow=!0,a.frustumCulled=!1,a}var pd={round:["#4a6f2b","#93b04c"],olive:["#6c7d45","#a5b272"],autumn:["#a9602c","#d99a45"],blossom:["#b0669a","#e6acd0"]};function Nx(n,t){let e=new Hn(t*7+n.length*13);e.ao=0;let i=(s,r,a,o,c)=>{e.kind=5,e.mat=ze.yaprak,e.ball(s,r,a,o,Ce(c[0],"#1f3a18",.18),{c2:c[1],d:1,rough:.13,fx:r*.55,sy:.9,smooth:1}),e.kind=0,e.mat=null,e.sprig(s,r,a,o,Ce(c[0],"#1f3a18",.1),c[1],11,.34,.9,r*.55)};if(pd[n]){let s=pd[n];e.cyl(0,-.2,0,.24,.15,1.5+.6,6,"#7a5230"),e.beam([0,1,0],[.5,1.9,.1],.12,"#7a5230"),e.beam([0,1.1,0],[-.45,1.9,-.2],.12,"#7a5230"),[[0,2.7,0,1.12],[.82,2.15,.28,.8],[-.78,2.2,-.22,.84],[.1,2.1,.82,.78],[-.05,2.2,-.82,.74],[.35,3.3,-.2,.68]].slice(0,t?6:5).forEach(a=>i(...a,s))}else if(n==="pine"){e.cyl(0,-.2,0,.2,.14,1.2,6,"#6a452a"),e.kind=1,e.mat=ze.igne;let s=4+t;for(let r=0;r<s;r++){let a=r/s,o=1.25*(1-a*.8),c=.75+r*.78,l=Ce("#33583a","#6b8f4f",a*.8),f=9,h=e.r();for(let u=0;u<f;u++){let d=(u+h)/f*6.283,m=(u+1+h)/f*6.283,x=(d+m)/2,p=c*.3;e.tri([Math.sin(d)*o*.84,c+.12,Math.cos(d)*o*.84],[Math.sin(x)*o*1.08,c-.16,Math.cos(x)*o*1.08],[0,c+1.3,0],[Ce(l,"#1d3a24",.35),Ce(l,"#1d3a24",.3),l],0,0,0,[p,p,p+.3]),e.tri([Math.sin(x)*o*1.08,c-.16,Math.cos(x)*o*1.08],[Math.sin(m)*o*.84,c+.12,Math.cos(m)*o*.84],[0,c+1.3,0],[Ce(l,"#1d3a24",.3),Ce(l,"#1d3a24",.35),Ce(l,"#ffffff",.05)],0,0,0,[p,p,p+.3])}}}else if(n==="cyp")e.kind=5,e.cyl(0,-.2,0,.14,.1,.7,6,"#7a5230"),e.ball(0,2.3,0,.72,"#3c7d2f",{c2:"#86bb45",sy:2.5,d:2,rough:.06,fx:.7,smooth:1});else if(n==="palm"){let s=0,r=-.2,a=7,o=.1+t*.07;for(let l=0;l<a;l++){let f=s+o*l*.13,h=r+.56;e.beam([s,r,0],[f,h,0],.28-l*.018,l%2?"#a87c4c":"#94693c",{n:6}),s=f,r=h}let c=10;for(let l=0;l<c;l++){let f=l/c*6.283+t,h=l%2?.45:.15,u=Ce("#4b7a35","#8fae4e",e.r()),d=[s,r,0],m=.1;for(let x=1;x<=5;x++){let p=x/5,g=p*2.1,_=r+h*Math.sin(p*2.2)*1.2-p*p*1.25,y=[s+Math.sin(f)*g,_,Math.cos(f)*g],M=x===5?.02:.34*Math.sin(p*2.4+.4),w=Math.cos(f),b=-Math.sin(f),v=1.1+p*.9;for(let S of[-1,1]){let R=d,E=y,N=[y[0]+w*M*S,y[1]-.14,y[2]+b*M*S],z=[d[0]+w*m*S,d[1]-.06,d[2]+b*m*S],k=S>0?u:Ce(u,"#2a5a20",.25);e.quad(R,E,N,z,k,[v,v,v,v]),e.quad(z,N,E,R,Ce(k,"#1f4a1a",.35),[v,v,v,v])}d=y,m=M}}for(let l=0;l<4;l++)e.ball(s+Math.sin(l*1.6)*.2,r-.16,Math.cos(l*1.6)*.2,.14,"#c98a2e",{d:0})}else if(n==="bush")e.kind=5,e.mat=ze.yaprak,e.ball(0,.28,0,.55,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15}),e.ball(.45,.2,.2,.38,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15});else if(n==="rock")e.mat=ze.kaya,e.ball(0,.15,0,.6,"#a9aaa6",{rough:.18,d:1,sy:.7,j:.08}),e.ball(.6,.05,.25,.32,"#999a96",{rough:.18,d:1,sy:.7,j:.08});else if(n==="fern")for(let s=0;s<9;s++){let r=s/9*6.283+t,a=.75+e.r()*.3;for(let o=0;o<6;o++){let c=(o+.5)/6,l=c*a,f=.5*Math.sin(c*2.3),h=.2*(1-c*.8),u=Math.sin(r)*l,d=Math.cos(r)*l,m=Ce("#3f6a2a","#8fb04a",c);for(let x of[-1,1]){let p=[u+Math.cos(r)*h*x+Math.sin(r)*.07,f-.03,d-Math.sin(r)*h*x+Math.cos(r)*.07],g=[u-Math.sin(r)*.06,f,d-Math.cos(r)*.06],_=[u+Math.sin(r)*.07,f+.02,d+Math.cos(r)*.07],y=[0,1,.1];e.tri(g,p,_,m,y,y,y,[.3,.3,.3]),e.tri(_,p,g,m,y,y,y,[.3,.3,.3])}}}else if(n==="reed")for(let s=0;s<12;s++){let r=s*2.4,a=.3*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.8+e.r()*.7,f=Math.sin(r)*.25,h=Math.cos(r)*.25,u=[0,1,0],d=Ve("#4f6a2c"),m=Ve("#9fae55");for(let x of[1,-1])e.tri([o-Math.cos(r)*.05*x,0,c+Math.sin(r)*.05*x],[o+Math.cos(r)*.05*x,0,c-Math.sin(r)*.05*x],[o+f,l,c+h],[d,d,m],u,u,u,[0,0,1.1]);s%4===0&&(e.beam([o,0,c],[o,l+.25,c],.03,"#7b8a45"),e.cyl(o,l,c,.06,.055,.28,5,"#6b4327",{cap:1}))}else if(n==="stump"){e.mat=ze.kabuk,e.lathe(0,-.1,0,[[.8,0],[.55,.3],[.46,.75],[.44,.95]],9,"#6e5539");for(let s=0;s<6;s++){let r=s*1.05+.3;e.beam([Math.sin(r)*.4,.3,Math.cos(r)*.4],[Math.sin(r)*1.25,-.08,Math.cos(r)*1.25],.22,"#6e5539",{n:5,tp:.35})}e.mat=ze.yosun,e.cyl(0,.82,0,.45,.3,.12,9,"#66803a",{cap:1}),e.mat=null}else if(n==="grass")for(let s=0;s<7;s++){let r=s*2.4,a=.16*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.3+e.r()*.28,f=Math.sin(r)*.16,h=Math.cos(r)*.16,u=.045,d=[0,1,0],m=Ve("#4f6e2a"),x=Ve("#9db458");for(let p of[1,-1]){let g=[o-Math.cos(r)*u*p,0,c+Math.sin(r)*u*p],_=[o+Math.cos(r)*u*p,0,c-Math.sin(r)*u*p];e.tri(g,_,[o+f,l,c+h],[m,m,x],d,d,d,[0,0,.9])}}else if(n==="flower"){let s=["#ffffff","#ffd84a","#f0688f","#8f7bf0"];for(let r=0;r<6;r++){let a=(e.r()-.5)*.9,o=(e.r()-.5)*.9,c=.2+e.r()*.16;e.beam([a,0,o],[a,c,o],.03,"#5f9232"),e.ball(a,c+.03,o,.085,s[(t+(r>4))%4],{d:0,sy:.6})}}return e.done()}var xd=100,Hr=[[-2,7,2,38],[7,-2,35,2],[-35,-2,-7,2],[-2,-35,2,-7],[-35.4,13.3,-2,15.1],[2,13.3,35.4,15.1],[2,-13.5,35.4,-11.9],[2,-25.3,35.4,-23.7],[-34.4,-24.5,-2,-22.9],[-9.5,-22.9,-7.9,-2],[-9,-9,9,9]];function kx(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=e/xd,a=Ci(12+n);s.fillStyle="#000",s.fillRect(0,0,e,e),s.setTransform(r,0,0,r,e/2,e/2),s.globalCompositeOperation="lighter";let o=(l,f,h,u,d)=>{let m=s.createRadialGradient(l,f,0,l,f,h),x=p=>`rgb(${[0,1,2].map(g=>g===u?Math.round(p*255):0).join()})`;m.addColorStop(0,x(d)),m.addColorStop(.55,x(d*.72)),m.addColorStop(1,x(0)),s.fillStyle=m,s.fillRect(l-h,f-h,2*h,2*h)};s.fillStyle="#f00";for(let[l,f,h,u]of Hr)s.fillRect(l,f,h-l,u-f);s.beginPath(),s.arc(0,19,5.4,0,7),s.fill();for(let l in t){let[f,h,u]=t[l];if(l==="wall")continue;let d=l[0]==="f";for(let m=0;m<12;m++)o(f+(a()-.5)*u*1.5,h+(a()-.5)*u*1.5,u*(.55+a()*.5),2,d?.34:.26);if(!(["main","rally","trap"].includes(l)||d))for(let m=0;m<34;m++){let x=a()*4|0,p=(a()-.5)*2*u;o(f+(x<2?p:x===2?u:-u),h+(x<2?x?u:-u:p),.7+a()*.7,a()<.3?1:2,.5)}}for(let l=0;l<46;l++)o((a()-.5)*74,(a()-.5)*74,1+a()*2.2,2,.4);for(let[l,f,h,u]of[[-32.6,27,-14,35],[14.6,27.4,21,32.6]])for(let d=0;d<60;d++)o(l+a()*(h-l),f+a()*(u-f),1.3+a()*1.5,2,.4);for(let[l,f,h,u]of Hr)for(let d=0;d<(h-l+u-f)*.8;d++){let m=a()*4|0;o(m<2?l+a()*(h-l):m===2?l:h,m<2?m?u:f:f+a()*(u-f),.5+a()*.6,2,.55)}for(let l=38;l<50;l+=.3){let f=-3*Math.sin((l-40)*.06);o(f+(a()-.5)*1.6,l,1.3+a()*.9,2,.5),a()<.3&&o(f+(a()-.5)*2,l,.7,1,.7)}for(let l=0;l<90;l++){let f=l/90*6.283,h=1;for(let u=.8;u<1.5;u+=.01)if(as(Fn[0]+Math.cos(f)*u*Fn[2],Fn[1]+Math.sin(f)*u*Fn[3],Fn)>.06){h=u;break}o(Fn[0]+Math.cos(f)*h*Fn[2],Fn[1]+Math.sin(f)*h*Fn[3],1+a()*.5,2,.8)}let c=new vs(i);return c.colorSpace=Qn,c.anisotropy=4,c.generateMipmaps=!0,c.minFilter=Ln,c}function Fx(n){let t=new Hn(8+n),e=gi[n];t.ao=0;let i=(r,a,o)=>Hr.some((c,l)=>l!==o&&r>c[0]+.25&&r<c[2]-.25&&a>c[1]+.25&&a<c[3]-.25)||Math.hypot(r,a-19)<5.2||Math.abs(a)>36.4&&Math.abs(r)>2.4,s=(r,a,o,c)=>t.with(n===1?"siva":"kaya",()=>t.box(r,-.12,a,c,.24+t.r()*.07,.34+t.r()*.06,n===1?"#d9bf98":n===2?"#a5a797":"#a4a7a6",{j:.1,tp:.9,tz:.82,ry:o+(t.r()-.5)*.05}));Hr.forEach(([r,a,o,c],l)=>{for(let[f,h,u,d,m]of[[r,a,o,a,0],[r,c,o,c,0],[r,a,r,c,Math.PI/2],[o,a,o,c,Math.PI/2]]){let x=Math.hypot(u-f,d-h),p=0;for(;p<x-.2;){let g=Math.min(x-p,.62+t.r()*.6),_=(p+g/2)/x,y=f+(u-f)*_,M=h+(d-h)*_;!i(y,M,l)&&t.r()>.03&&s(y,M,m,g-.06),p+=g}}});for(let r=0;r<40;r++){let a=r/40*6.283,o=Math.sin(a)*5.4,c=19+Math.cos(a)*5.4;Hr.some(l=>o>l[0]&&o<l[2]&&c>l[1]&&c<l[3])||s(o,c,a,.8)}return t}function vd(n,t={}){let e=t.q??1,i=new qc({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.shot});i.setPixelRatio(Math.min(devicePixelRatio||1,e?2:1.4)),i.shadowMap.enabled=!0,i.shadowMap.type=qs,i.shadowMap.autoUpdate=!1,i.toneMapping=_a,i.toneMappingExposure=1.08;let s=new ps,r=new Mn(28,1,4,700);s.fog=new ds("#c5dfeb",170,460),s.background=new Gt("#a9d3ee");let a=new Bi("#fff0d0",3.1),o=new Ss("#cfe6ff","#a08c5c",1.75),c=new Bi("#ffe0b8",.5);a.position.set(-46,88,62),c.position.set(60,40,10),a.castShadow=!0;let l=Math.min(i.capabilities.maxTextureSize,e?4096:2048);a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-56,right:56,top:52,bottom:-52,near:20,far:220}),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,a.shadow.radius=2.2,s.add(a,a.target,o,c);let f=new Rr("#ff9a3c",0,26,1.6),h=new Rr("#ffb860",0,30,1.6);f.position.set(0,2.4,19),h.position.set(0,4,8),s.add(f,h);let u=_e.tr.value=t.tr??0,d=t.lv||(()=>1),m={},x=null,p=null,g=0,_=!0,y=()=>{let L={...An};return u!==2&&delete L.trap,L},M=(L,$,ht,C={})=>new Jn({vertexShader:L,fragmentShader:$,uniforms:ht,transparent:!0,depthWrite:!1,...C}),w={tMap:{value:null},c0:{value:new Gt},c1:{value:new Gt},c2:{value:new Gt},rk:{value:new Gt},hi:{value:new Gt},sh:{value:new Gt("#d8c391")}},b=new Pn({color:"#fff"});b.onBeforeCompile=L=>{Object.assign(L.uniforms,w,{uS:_e.snow,uT:_e.time,tG:Wn.tG,mG:Wn.mG,uTr:_e.tr}),L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw; uniform sampler2D tMap; uniform sampler2DArray tG; uniform vec3 mG[8]; uniform float uTr; vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb;} uniform vec3 c0,c1,c2,rk,hi,sh; uniform float uS,uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.13)*.6+n2(w*.37+4.)*.4, b=n2(w*2.6)*.5+n2(w*7.)*.5; vec2 wr=mat2(.8,-.6,.6,.8)*w; bool des=uTr>.5&&uTr<1.5; int bl=des?4:0;
vec3 g=mix(c0,c1,smoothstep(.35,.75,a)); g=mix(g,c2,smoothstep(.6,.3,a)*.7); vec3 gt0=mix(G(w/(des?7.:4.6),bl),G(wr/(des?11.:7.3)+.37,bl),smoothstep(.35,.65,n2(w*.31+9.)))/mG[bl]; vec3 bs=g*gt0; if(!des){ float om=smoothstep(.56,.72,n2(w*.085+17.)*.65+n2(w*.23+3.)*.35)*smoothstep(44.,56.,max(abs(w.x),abs(w.y))); vec3 or0=mix(G(w/6.,7),G(wr/9.+.2,7),smoothstep(.4,.6,n2(w*.4))); bs=mix(bs,or0*1.15,om*.85); }
float sl=1.-vNw.y; vec3 rkt=G(vec2(w.x*.8+w.y*.6,vWp.y+w.y*.3)/7.,5)/mG[5]; bs=mix(bs,rk*rkt,smoothstep(.13,.27,sl+(b-.5)*.1)); bs=mix(bs,hi*mix(vec3(1.),rkt,.5),smoothstep(13.,21.,vWp.y+(b-.5)*5.)*.9);
vec3 soil=G(w/4.4,1); if(des) soil=soil*vec3(1.42,1.28,1.05); float in_=step(max(abs(w.x),abs(w.y)),49.); vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${xd.toFixed(1)}+.5).rgb*in_; float nn=b-.5;
float dm=smoothstep(.34,.62,mk.b+nn*.5); bs=mix(bs,soil,dm*.92); vec3 mud=soil*.62; bs=mix(bs,mud,smoothstep(.12,-.12,vWp.y)*(1.-smoothstep(-.12,-.3,vWp.y))*.7); bs=mix(bs,sh*(.7+.4*soil/mG[1]),smoothstep(-.1,-.38,vWp.y));
float cm=smoothstep(.40,.56,mk.g+nn*.45), pm=smoothstep(.44,.54,mk.r+nn*.10); vec3 cb=G(w/5.2,3), pv=G(w/5.6,2); if(des){cb*=vec3(1.38,1.2,.98);pv*=vec3(1.28,1.12,.92);} else if(uTr>1.5){pv*=vec3(.96,.98,.9);} bs*=1.-.45*smoothstep(.15,.42,mk.g+nn*.3)*(1.-cm); bs=mix(bs,cb,cm); bs*=1.-.45*smoothstep(.1,.45,mk.r)*(1.-pm); bs=mix(bs,pv*(.9+.16*n2(w*.45)),pm);
float s=uS*smoothstep(.18,.5,a*.5+b*.4+.12)*(1.-.68*max(pm,cm*.8))*smoothstep(-.35,.1,vWp.y); vec3 kr=mix(G(w/9.,6),G(wr/13.+.3,6),smoothstep(.35,.65,n2(w*.2+5.)))/mG[6]; bs=mix(bs,vec3(.80,.86,.94)*(kr*.9+.1),s*.96); diffuseColor.rgb*=bs;`)};let v=e?160:120,S=new qn(300,300,v,v).rotateX(-Math.PI/2),R=S.attributes.position,E=L=>{let $=Math.sign(L),ht=Math.abs(L)/150;return $*150*(ht*.55+ht*ht*.45)};for(let L=0;L<R.count;L++){let $=E(R.getX(L)),ht=E(R.getZ(L));R.setXYZ(L,$,rs($,ht),ht)}S.computeVertexNormals();let N=new Xe(S,b);N.receiveShadow=!0,N.frustumCulled=!1,s.add(N);let z={uT:_e.time,w0:{value:new Gt},w1:{value:new Gt},uN:_e.night,fg:{value:new Gt},uS:_e.snow},k=M("attribute float dp; varying float vD; varying vec3 vP; void main(){vD=dp;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying float vD; varying vec3 vP; uniform float uT,uN,uS; uniform vec3 w0,w1,fg; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){ if(vD<-.02)discard; vec2 p=vP.xz; float a=n2(p*.9+vec2(uT*.35,uT*.2)),b=n2(p*2.1-vec2(uT*.3,uT*.45)),c=n2(p*.35-uT*.1); float d=smoothstep(0.,1.7,vD); vec3 k=mix(w1,w0,d*.85+.15*c); float rp=smoothstep(.66,.8,a*.6+b*.4)*.07; k+=rp*.45; float sp=pow(max(0.,a*b*1.9-.8),2.)*1.1; k+=sp*vec3(1.,.97,.85)*(1.-uN)*.5; float f=smoothstep(.34,.0,vD+.12*sin(uT*1.3+p.x*1.7+p.y*1.3)+(b-.5)*.22); k=mix(k,vec3(.93,.98,1.),f*.8); vec2 iq=p*.55; vec2 ig=floor(iq); float i1=9.,i2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)); vec2 h=vec2(h2(ig+o),h2(ig+o+17.)); float dd=length(o+h-fract(iq)); if(dd<i1){i2=i1;i1=dd;}else if(dd<i2)i2=dd;} float ck=smoothstep(.09,.0,i2-i1); vec3 ice=mix(vec3(.50,.68,.74),vec3(.72,.85,.89),.5*c+.3*b); ice=mix(ice,vec3(.93,.97,1.),ck*.8+f*.9+smoothstep(.62,.8,n2(p*.5+3.))*.7); k=mix(k,ice,smoothstep(.35,.8,uS)); k*=mix(1.,.13,uN); k+=uN*vec3(.02,.06,.13); float fd=smoothstep(170.,460.,distance(cameraPosition,vP)); k=mix(k,fg,fd); gl_FragColor=vec4(k,mix(.72,.94,d));
#include <colorspace_fragment>
}`,z),O=(L,$,ht,C,U,tt)=>{let ct=new qn(ht-L,C-$,U,tt).rotateX(-Math.PI/2).translate((L+ht)/2,-.42,($+C)/2),_t=ct.attributes.position,Mt=new Float32Array(_t.count);for(let vt=0;vt<_t.count;vt++)Mt[vt]=-.42-rs(_t.getX(vt),_t.getZ(vt));ct.setAttribute("dp",new nn(Mt,1));let Jt=new Xe(ct,k);Jt.renderOrder=1,s.add(Jt)};O(-31,-25,-16.5,-4,48,64),O(-94,10,-40,78,60,70),O(42,-150,74,150,32,200);let W=new qn(1,1),at=(L,$,ht)=>{let C=new Ai;C.index=W.index,C.setAttribute("position",W.attributes.position),C.setAttribute("uv",W.attributes.uv),C.instanceCount=0;let U=new Xe(C,M(L,$,{uT:_e.time,uN:_e.night},{blending:ht?xa:Ts}));return U.frustumCulled=!1,U.renderOrder=3,s.add(U),{g:C,m:U,set(tt){let ct=new Float32Array(tt.flat());C.setAttribute("ip",new In(ct,4)),C.instanceCount=tt.length}}},D="attribute vec4 ip; varying vec2 vU; varying float vA,vF; uniform float uT,uN; void bb(vec3 c,vec2 s){vec4 m=viewMatrix*vec4(c,1.); m.xy+=position.xy*s; gl_Position=projectionMatrix*m; vU=uv;}",j=at(D+"void main(){vF=ip.x+ip.z; bb(ip.xyz+vec3(0.,ip.w*.75,0.),vec2(ip.w*1.25,ip.w*1.9));}",`varying vec2 vU; varying float vF; uniform float uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){vec2 p=vU*2.-1.; float y=vU.y, n=n2(vec2(p.x*2.2+vF*7.,y*2.4-uT*2.6))*.6+n2(vec2(p.x*5.,y*5.-uT*4.2+vF))*.4; float w=(1.-y)*.72*smoothstep(0.,.16,y)+.02; float d=abs(p.x+(n-.5)*.55*y)/w; float a=smoothstep(1.,.35,d)*smoothstep(1.,.5,y+(n-.5)*.7); vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.8,.25),smoothstep(.8,.1,d+y*.55)); c=mix(c,vec3(1.,1.,.8),smoothstep(.45,0.,d+y)); gl_FragColor=vec4(c*1.25,a);
#include <colorspace_fragment>
}`),ot=at(D+"void main(){float s=ip.w, f=fract(uT*.09+s); vF=s; vec3 c=ip.xyz+vec3(f*1.9+.25*sin(f*6.+s*20.),f*4.6,f*-.7); float z=.45+f*1.9; vA=smoothstep(0.,.12,f)*(1.-f)*.5; bb(c,vec2(z));}",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){vec2 p=vU*2.-1.; float d=length(p+.12*vec2(sin(p.y*4.+vF*30.),cos(p.x*5.+vF*17.))); float a=smoothstep(1.,.2,d); vec3 c=mix(vec3(.72,.72,.74),vec3(1.),vU.y*.8+.1)*mix(1.,.3,uN); gl_FragColor=vec4(c,a*vA);
#include <colorspace_fragment>
}`),bt=at(D+"void main(){vF=ip.x; bb(ip.xyz,vec2(ip.w*(3.+.25*sin(uT*8.+ip.x*3.))));}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),2.2); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(.12+.75*uN),a);
#include <colorspace_fragment>
}`,1),F=at("attribute vec4 ip; varying vec2 vU; uniform float uT; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.w,.25,ip.z-position.y*ip.w); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),1.7); gl_FragColor=vec4(vec3(1.,.55,.2)*a*.55*uN,a);
#include <colorspace_fragment>
}`,1),mt={value:new Z},P=at(D.replace("uniform float uT,uN;","uniform float uT,uN,uS; uniform vec3 uC;")+"void main(){ vec3 B=vec3(74.,34.,74.); vec3 c=ip.xyz*B; c.y-=uT*(2.6+ip.w*2.2); c.x+=uT*1.5+sin(uT*.9+ip.w*40.)*.8; c.z+=uT*.6+cos(uT*.7+ip.w*30.)*.7; vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vF=ip.w; vA=uS*smoothstep(0.,1.5,c.y); bb(c,vec2(.13+ip.w*.14)); }",`varying vec2 vU; varying float vA,vF; uniform float uN,uT; uniform sampler2D tT; void main(){ float a; vec3 k=vec3(1.); a=smoothstep(1.,.15,length(vU*2.-1.))*.9; gl_FragColor=vec4(k*mix(1.,.45,uN),a*vA*.92);
#include <colorspace_fragment>
}`);P.m.material.uniforms.uS=_e.snow,P.m.material.uniforms.uC=mt,P.m.material.uniforms.tT=Ns.tT;{let L=Ci(4);P.set(Array.from({length:e?900:420},()=>[L(),L(),L(),L()]))}let H=at(D+"void main(){ float f=fract(uT*.07+ip.y); vec3 c=vec3(ip.x+sin(uT*.8+ip.y*40.)*.5+f*1.6,ip.w*(1.-f)+.1,ip.z+cos(uT*.6+ip.y*30.)*.4); vF=ip.y; vA=smoothstep(0.,.08,f)*smoothstep(1.,.9,f); bb(c,vec2(.17*(.55+.45*abs(sin(uT*2.4+ip.y*50.))),.13)); }",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); if(d>1.)discard; gl_FragColor=vec4(mix(vec3(.92,.55,.68),vec3(1.,.8,.87),vU.y)*mix(1.,.3,uN),vA);
#include <colorspace_fragment>
}`),q=new Ai,At=M("attribute vec4 ip; varying vec2 vU; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.z,.0,ip.y-position.y*ip.z*.8); c.y=ip.w+.04; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}","varying vec2 vU; void main(){float d=length(vU*2.-1.); gl_FragColor=vec4(.08,.07,.12,smoothstep(1.,.25,d)*.42);}",{}),gt=(L,$)=>{let ht=new Xe(L.done(),qh.std);return ht.castShadow=ht.receiveShadow=!0,$&&ht.position.set(...$),ht},Et={};function ee(L){let $=m[L];$&&(s.remove($.grp),$.grp.traverse(Bt=>Bt.geometry&&!Bt.userData.ortak&&Bt.geometry.dispose()));let[ht,C,U,tt]=An[L],ct=d(L),_t=new ni,Mt;L==="wall"?Mt=sd(u,ct,ud,()=>0):(Mt=Br(L,u,ct,U,Et[L]),_t.position.set(ht,.02,C),_t.rotation.y=tt),_t.add(gt(Mt));let Jt=[];for(let Bt of Mt.subs){let qt=gt(Bt.g);qt.position.copy(Bt.p);let ft=new on,Se=new Z,Oe=new Z;Bt.m.decompose(Se,ft,Oe),qt.scale.copy(Oe),qt.quaternion.copy(ft),qt.receiveShadow=!1,_t.add(qt),Jt.push([qt,new Z(...Bt.ax),Bt.sp])}if(Mt.oak)for(let Bt of Ps([["ulu",Mt.oak[0],Mt.oak[1]+.1,Mt.oak[2],Mt.oak[3]*.92,1,1]],()=>.1))_t.add(Bt);s.add(_t);let vt=Bt=>[Bt[0]+(L==="wall"?0:ht),Bt[1],Bt[2]+(L==="wall"?0:C),Bt[3]];m[L]={grp:_t,spin:Jt,l:ct,top:L==="wall"?6:Mt.top,fires:Mt.fires.map(vt),smokes:Mt.smokes.map(vt),lamps:Mt.lamps.map(vt),workers:Mt.workers.map(Bt=>[Bt[0]+ht,Bt[1]+C,Bt[2]+tt,Bt[3]||0]),born:0}}function Pt(){let L=[],$=[],ht=[],C=[];for(let U in m){for(let tt of m[U].fires)L.push(tt),ht.push([tt[0],tt[1]+tt[3]*.6,tt[2],tt[3]*1.5]),tt[1]<4&&C.push([tt[0],0,tt[2],5+tt[3]*5]);m[U].smokes.forEach((tt,ct)=>{for(let _t=0;_t<7;_t++)$.push([tt[0],tt[1],tt[2],(_t/7+xi(tt[0],tt[2]+ct))%1])});for(let tt of m[U].lamps)ht.push([tt[0],tt[1],tt[2],tt[3]*.9]),tt[1]<4&&C.push([tt[0],0,tt[2],7*tt[3]]);U!=="wall"&&m[U].l&&U!=="rally"&&C.push([An[U][0]+1,0,An[U][1]+An[U][2]*.7,An[U][2]*2.1])}j.set(L.length?L:[[0,-50,0,0]]),ot.set($.length?$:[[0,-50,0,0]]),bt.set(ht),F.set(C),p&&p.wallH(m.wall?[0,1.6,1.9,3.15,3.55,3.95][Qs(m.wall.l)]:0),p&&p.workers(Object.values(m).flatMap(U=>U.workers)),i.shadowMap.needsUpdate=!0}let $t=[],Ht=null;function Ct(){$t.forEach(Y=>{s.remove(Y),Y.userData.ortak||Y.geometry.dispose(),Y.dispose&&Y.dispose()});let L=[],$=[],ht=[[],[],[],[],[]];$t=[];let C=fd[u],U=Ci(99+u),tt={},ct=(Y,zt,Ut,ae,Qt)=>{if(Fr[Y]){$.push(...ka(Y,zt,Qt??rs(zt,Ut),Ut,ae*Fr[Y],U,rs));return}if(er[Y]){L.push([Y,zt,Qt??rs(zt,Ut)-.04,Ut,ae*er[Y][2]*(.92+U()*.16),U()<.5?1:-1,.9+U()*.16]);return}if(Oa[Y]){$.push([Y,zt,Qt??rs(zt,Ut)-.03,Ut,ae*Oa[Y]*(.85+U()*.3),1,.9+U()*.2]);return}if(Y==="rock"||Y==="dikili"){let xn=Y==="dikili"?4:[0,1,2,3,1,0][Math.floor(U()*6)];ht[xn].push([zt,Qt??rs(zt,Ut)-.05,Ut,ae*(Y==="rock"?1.9:1.55),U()*6.28]);return}let Ne=U()<.5?0:1,Be=Y+Ne;(tt[Be]=tt[Be]||[]).push([zt,Qt??rs(zt,Ut)-.04,Ut,ae,U()*6.28])},_t=y(),Mt=[[-33,26.6,-12,36],[13.6,27,22,33],[25,24.2,32,31.4]],Jt=(Y,zt,Ut)=>{if(Mt.some(ae=>Y>ae[0]-Ut*.3&&Y<ae[2]+Ut*.3&&zt>ae[1]-Ut*.3&&zt<ae[3]+Ut*.3))return!1;for(let ae in _t){let[Qt,Ne,Be]=_t[ae];if(ae!=="wall"&&Math.abs(Y-Qt)<Be+Ut&&Math.abs(zt-Ne)<Be+Ut)return!1}return!0},vt=(Y,zt,Ut)=>[...Hr,[-5.6,13.4,5.6,24.6]].some(Qt=>Y>Qt[0]-Ut&&Y<Qt[2]+Ut&&zt>Qt[1]-Ut&&zt<Qt[3]+Ut);for(let Y=0;Y<7;Y++){let zt=Y/7*6.283+.2,Ut=28.4+Math.sin(zt)*3.1,ae=27.8+Math.cos(zt)*3.1;ht[Y%2?4:3].push([Ut,0,ae,Y%2?1.35:1.8,zt+Math.PI])}ht[0].push([28.4,0,27.8,3.4,.4]);for(let Y=0;Y<22;Y++){let zt=U()*6.283,Ut=48+U()*55,ae=Math.cos(zt)*Ut,Qt=Math.sin(zt)*Ut;if(!(Math.max(Math.abs(ae),Math.abs(Qt))<45||rl(ae,Qt)<.5||as(ae,Qt,sl)<.2||Qt>36&&Math.abs(ae)<6)){ct("dikili",ae,Qt,1+U()*1.1);for(let Ne=0;Ne<3;Ne++)ct("rock",ae+(U()-.5)*5,Qt+(U()-.5)*5,.7+U()*.8)}}for(let[Y,zt]of[[4.6,40.6],[-4.6,40.6]])ct("dikili",Y,zt,.95);{let Y=(zt,Ut,ae,Qt,Ne)=>{for(let Be=0,xn=0;Be<zt*14&&xn<zt;Be++){let cn=U()*6.283,yn=ae+U()*(Qt-ae),dn=Qt<50,Kn=dn?(U()-.5)*68:Math.cos(cn)*yn,On=dn?(U()-.5)*68:Math.sin(cn)*yn;(dn?!Jt(Kn,On,1.1)||vt(Kn,On,.8)||as(Kn,On,Fn)<.25:Math.max(Math.abs(Kn),Math.abs(On))<45||rl(Kn,On)<.5||as(Kn,On,sl)<.2||On>36&&Math.abs(Kn)<6)||(ct(Ut[Math.floor(U()*Ut.length)],Kn,On,Ne*(.8+U()*.4)),xn++)}};Y(9,["kayalar","kutukler"],0,1,.8),Y(u===1?6:22,["yigin","tumsek","tumsek","yigin"],0,1,.72),Y(26,["kayalar","kayalar","kutukler"],48,110,1.1),u!==1&&Y(34,["yigin","tumsek","dalga","sirt","buz","cukur"],47,95,1.25),u===0&&(ct("magara",-52,-30,1.6),ct("magara",48,34,1.4),ct("buz",-29.2,-21.5,.62),ct("buz",-18.6,-5.6,.55))}let Bt=Va-2.9;for(let Y=-Bt+2;Y<=Bt-2;Y+=2.7){let zt=()=>(U()-.5)*.5,Ut=C.row[Math.floor((Y+60)/9.5)%3];ct(Ut,Y+zt(),-Bt+zt(),.6+U()*.14),ct(Ut,-Bt+zt(),Y+zt(),.6+U()*.14),Math.abs(Y)>5&&ct(U()<.35?C.row[2]:"bush",Y+zt(),Bt+zt()-.2,U()<.5?.5:.6),ct(U()<.35?C.row[1]:"bush",Bt+zt()-.2,Y+zt(),.52)}for(let[Y,zt,Ut]of[[1,25.5,35],[0,26,35],[0,-35,-27]])for(let ae=zt;ae<Ut;ae+=2.6)for(let Qt of[-1,1]){let Ne=Y?Qt*3.1:ae,Be=Y?ae:Qt*3.1;Jt(Ne,Be,-.4)&&ct("bush",Ne,Be,.8)}for(let Y=0;Y<260;Y++){let zt=(U()-.5)*70,Ut=(U()-.5)*70;!Jt(zt,Ut,.9)||vt(zt,Ut,1)||as(zt,Ut,Fn)<.3||Ds(zt*.16+5,Ut*.16)>.52&&ct(U()<.7?C.trees[Math.floor(U()*8)]:"bush",zt,Ut,.6+U()*.22)}for(let Y=0;Y<(e?1500:600);Y++){let zt=(U()-.5)*90,Ut=(U()-.5)*90;if(!Jt(zt,Ut,.12)||vt(zt,Ut,.1)||as(zt,Ut,Fn)<.12||Math.abs(Math.max(Math.abs(zt),Math.abs(Ut))-Va)<1.9)continue;let ae=U();ae<.82?ct("grass",zt,Ut,.8+U()*.6):ae<.92?ct(u===1?"grass":"flower",zt,Ut,.7+U()*.4):ae<.965?ct("rock",zt,Ut,.4+U()*.5):u===1?ct("rock",zt,Ut,.6+U()*.4):ct("fern",zt,Ut,.8+U()*.5)}if(u!==1)for(let[Y,zt]of[[-31.5,-19.5],[31.5,12.4],[5.6,-14.8],[-31.8,3.6]])Jt(Y,zt,.3)&&ct("stump",Y,zt,.95);for(let Y=0;Y<26;Y++){let zt=U()*6.283,Ut=Fn[0]+Math.cos(zt)*Fn[2]*1.16,ae=Fn[1]+Math.sin(zt)*Fn[3]*1.12;if(Jt(Ut,ae,-.6)){let Qt=U();ct(Qt<.4?"rock":Qt<.8?"reed":"bush",Ut,ae,Qt<.4||Qt>=.8?.4+U()*.4:.8+U()*.4)}}for(let Y=0;Y<(e?1500:800);Y++){let zt=U()*6.283,Ut=47+Math.pow(U(),.8)*95,ae=Math.cos(zt)*Ut*1.02,Qt=Math.sin(zt)*Ut;if(Math.max(Math.abs(ae),Math.abs(Qt))<45||rl(ae,Qt)<.5||as(ae,Qt,sl)<.2||Qt>36&&Math.abs(ae+3*Math.sin((Qt-40)*.06))<5||Ds(ae*.06,Qt*.06+20)<.43&&U()<.85)continue;let Be=rs(ae,Qt);Be>17||ct(U()<.9?C.trees[Math.floor(U()*8)]:U()<.5?"rock":"bush",ae,Qt,.85+U()*.5,Be-.1)}let qt=new Ae,ft=new on,Se=new Z(0,1,0),Oe=new Gt;{let Y=e?60:44,zt=L.filter(Qt=>$s[Qt[0]]&&Math.hypot(Qt[1],Qt[3])<Y),Ut=L.filter(Qt=>!zt.includes(Qt)),ae=al(Ut);for(let Qt of[...Ps(zt,U),...Ps($.filter(Ne=>Ne[0]==="bush"||!Oa[Ne[0]]),U),...Ps($.filter(Ne=>Ne[0]!=="bush"&&Oa[Ne[0]]),U,!1)])s.add(Qt),$t.push(Qt);s.add(ae),$t.push(ae),H.set(u===2?L.filter(Qt=>Qt[0]==="kiraz"&&Math.abs(Qt[1])<40&&Math.abs(Qt[3])<40).flatMap(Qt=>[0,1,2,3].map(Ne=>[Qt[1]+(xi(Ne,Qt[1])-.5)*3,xi(Qt[3],Ne),Qt[3]+(xi(Qt[1],Ne)-.5)*3,3+Ne*.4])):[[0,0,0,-50]])}ht.forEach((Y,zt)=>{if(!Y.length)return;let Ut=new jn(Fa(zt,u===1),kh,Y.length),ae=new Gt(u===1?"#fff0d8":u===2?"#e8efdf":"#e6edf5");Ut.customDepthMaterial=Is,Ut.userData.ortak=1,Y.forEach(([Qt,Ne,Be,xn,cn],yn)=>{Ut.setMatrixAt(yn,qt.compose(new Z(Qt,Ne,Be),ft.setFromAxisAngle(Se,cn),new Z(xn,xn*(.9+U()*.25),xn))),Ut.setColorAt(yn,Oe.copy(ae).multiplyScalar(.95+U()*.3))}),Ut.castShadow=Ut.receiveShadow=!0,Ut.frustumCulled=!1,s.add(Ut),$t.push(Ut)});for(let Y in tt){let zt=Y.slice(0,-1),Ut=new jn(Nx(zt,+Y.slice(-1)),qh.inst,tt[Y].length);tt[Y].forEach(([ae,Qt,Ne,Be,xn],cn)=>{Ut.setMatrixAt(cn,qt.compose(new Z(ae,Qt,Ne),ft.setFromAxisAngle(Se,xn),new Z(Be,Be*(.92+U()*.2),Be)));let yn=.86+U()*.26;Ut.setColorAt(cn,zt==="grass"||zt==="reed"?Oe.set((Ce(C.g1,"#ffffff",.25).map,"#fff")).setRGB(u===1?1.25:yn,u===1?1:yn,u===1?.7:yn):zt==="rock"?Oe.set(C.rock).multiplyScalar(1.9):Oe.setRGB(yn,yn,yn*.95))}),Ut.castShadow=!["grass","flower","fern","reed"].includes(zt),Ut.receiveShadow=!0,Ut.frustumCulled=!1,s.add(Ut),$t.push(Ut)}}function Wt(){let L=fd[u],$=_e.night.value;w.c0.value.set(L.g0),w.c1.value.set(L.g1),w.c2.value.set(L.g2),w.rk.value.set(L.rock),w.hi.value.set(L.hi),z.w0.value.set(L.w0),z.w1.value.set(L.w1);let ht=new Gt(L.sky).lerp(new Gt("#0e1a35"),$),C=new Gt(L.fog).lerp(new Gt("#142240"),$);s.background.copy(ht.lerp(C,.6)),s.fog.color.copy(C),z.fg.value.copy(C),Ns.fg.value.copy(C),a.color.set("#fff0d2").lerp(new Gt("#7fa4ff"),$),a.intensity=3.1*(1-$)+.95*$,o.intensity=1.75*(1-$)+.62*$,o.color.set("#d2e8ff").lerp(new Gt("#5a76c8"),$),o.groundColor.set(u===1?"#c09a5c":"#9a9a5c").lerp(new Gt("#28305a"),$),c.intensity=.5*(1-$)+.06*$,f.intensity=26*(.25+$*2.2),h.intensity=60*$}let xe=0,Xt={},ce=L=>{let $="u"+u+L;return Xt[$]?Xt[$].mesh?Xt[$]:null:(Xt[$]={},Promise.all([Vr($+".bin?v="+qi),za("canli.webp?v="+qi)]).then(([ht])=>{let C=[[.16,.36,.72],[.04,.5,.46],[.26,.52,.14]][+$[1]],U=new Ls(ht,{max:70,boya:1,kb:.012,ts:[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],golge:!1}),tt=U.ekle;U.ekle=(ct,_t,Mt,Jt,vt,Bt,qt,ft)=>tt.call(U,ct,_t,Mt,Jt,vt,Bt,qt,0,0,0,ft||C,0),s.add(U.mesh),Xt[$]=U}).catch(ht=>{console.error(ht)}),null)};function Ue(){for(let L in Xt)Xt[L].mesh&&(Xt[L].mesh.visible=!1);w.tMap.value&&w.tMap.value.dispose(),w.tMap.value=kx(u,y(),e?2048:1024),Ht&&(s.remove(Ht),Ht.geometry.dispose()),Ht=gt(Fx(u)),s.add(Ht);for(let L in m)L in y()||(s.remove(m[L].grp),delete m[L]);for(let L in y())ee(L);Ct(),p&&p.dispose(),p=od(s,u,qh.char,{blobG:q,blobM:At,quad:W,WALL:ud,HS:Va,asker:ce}),Pt(),Wt()}let kt={x:1,z:7,d:130,a:Math.PI/4,p:.78,tx:1,tz:7,td:130,ta:Math.PI/4,tp:.78},Ye=()=>{kt.td=Cn(kt.td,34,210),kt.tx=Cn(kt.tx,-36,36),kt.tz=Cn(kt.tz,-36,40),kt.tp=Cn(kt.tp,.42,1.2)},gn=()=>{let L=Math.cos(kt.p)*kt.d;r.position.set(kt.x+Math.sin(kt.a)*L,Math.sin(kt.p)*kt.d,kt.z+Math.cos(kt.a)*L),r.lookAt(kt.x,1,kt.z)},He=new Map,X=0,We=0,Le=0,Ge=0,Lt=(L,$)=>{let ht=2*Math.tan(r.fov*Math.PI/360)*kt.d/n.clientHeight,C=-L*ht,U=-$*ht/Math.sin(kt.p),tt=Math.sin(kt.a),ct=Math.cos(kt.a);return[C*ct+U*tt,-C*tt+U*ct]},tn=null;n.addEventListener("pointerdown",L=>{if(!tn){try{n.setPointerCapture(L.pointerId)}catch{}He.set(L.pointerId,[L.clientX,L.clientY]),He.size===1&&(X=0),We=Le=0,t.touch&&t.touch()}}),n.addEventListener("pointermove",L=>{let $=He.get(L.pointerId);if(!$)return;let ht=[L.clientX,L.clientY];if(He.size===1){let C=ht[0]-$[0],U=ht[1]-$[1];if(X+=Math.abs(C)+Math.abs(U),X<7)return;if(L.buttons===2||L.shiftKey)kt.ta-=C*.006,kt.tp+=U*.004;else{let[tt,ct]=Lt(C,U);kt.tx+=tt,kt.tz+=ct,kt.x+=tt,kt.z+=ct,We=tt,Le=ct}}else{X=99;let C=[...He.entries()].find(([Bt])=>Bt!==L.pointerId)[1],U=Math.hypot($[0]-C[0],$[1]-C[1]),tt=Math.hypot(ht[0]-C[0],ht[1]-C[1]),ct=Math.atan2($[1]-C[1],$[0]-C[0]),_t=Math.atan2(ht[1]-C[1],ht[0]-C[0]);U>8&&tt>8&&(kt.td*=U/tt);let Mt=_t-ct;Mt>3&&(Mt-=6.283),Mt<-3&&(Mt+=6.283),kt.ta+=Mt;let[Jt,vt]=Lt((ht[0]-$[0])/2,(ht[1]-$[1])/2);kt.tx+=Jt,kt.tz+=vt}He.set(L.pointerId,ht),Ye()});let ue=L=>{if(He.has(L.pointerId)){if(He.delete(L.pointerId),L.type==="pointerup"&&X<7&&!He.size){let $=n.getBoundingClientRect(),ht=T(L.clientX-$.left,L.clientY-$.top);t.tap&&t.tap(ht)}He.size&&(X=99)}};n.addEventListener("pointerup",ue),n.addEventListener("pointercancel",ue),n.addEventListener("contextmenu",L=>L.preventDefault()),n.addEventListener("wheel",L=>{L.preventDefault(),!tn&&(kt.td*=Math.exp(L.deltaY*.0012),Ye())},{passive:!1});let me=new Z,I=(L,$,ht)=>(me.set(L,$,ht).project(r),[(me.x*.5+.5)*n.clientWidth,(-me.y*.5+.5)*n.clientHeight,me.z]);function T(L,$){let ht=null,C=1;for(let U in m){let[tt,ct,_t]=An[U],Mt=Math.min(m[U].top,9),Jt=I(tt,Mt*.4,ct),vt=I(tt+Math.cos(kt.a)*_t,Mt*.4,ct-Math.sin(kt.a)*_t),Bt=Math.hypot(vt[0]-Jt[0],vt[1]-Jt[1]),qt=Math.hypot((L-Jt[0])/Bt,($-Jt[1])/(Bt*.9));qt<C&&(C=qt,ht=U)}return ht}let et=()=>{let L=n.clientWidth,$=n.clientHeight;!L||!$||(i.setSize(L,$,!1),r.aspect=L/$,r.updateProjectionMatrix())};new ResizeObserver(et).observe(n),et(),Ue(),gn();let St=performance.now(),xt=0,It=0,Dt=0;function dt(L){if(t.elle||(g=requestAnimationFrame(dt)),!_)return;let $=Math.min(.1,(L-Ge)/1e3||.016);Ge=L;let ht=_e.time.value=(L-St)/1e3;if(Dt++,tn){tn.kare($,L,ht);return}if(Wn.uSD.value.copy(a.position).normalize().transformDirection(r.matrixWorldInverse),(xe-=$)<0){xe=.3+Math.random()*.4;let U=_e.night.value,tt=_e.snow.value;if(Tn.dongu("d_ruzgar",.08+tt*.24),Tn.dongu("d_kus",(1-tt)*(1-U)*.34),Tn.dongu("d_gece",(1-tt)*U*.3),U<.5&&Math.random()<.5){let ct=An.smith;if(ct){let _t=Math.hypot(ct[0]-kt.x,ct[1]-kt.z);Tn.cal("cekic",.22*Math.max(0,1-_t/(kt.d*.6+10)),0,1)}}}li.uT.value=ht,li.uN.value=_e.night.value,li.uSD.value.copy(Wn.uSD.value),He.size||(kt.tx+=We,kt.tz+=Le,We*=.92,Le*=.92,Ye());let C=1-Math.exp(-$*11);for(let U of["x","z","d","a","p"])kt[U]+=(kt["t"+U]-kt[U])*C;if(gn(),Math.abs(xt-_e.night.value)>.002&&(_e.night.value+=(xt-_e.night.value)*Math.min(1,$*2.2),Wt()),Math.abs(It-_e.snow.value)>.002){let U=_e.snow.value;_e.snow.value+=(It-U)*Math.min(1,$*1.6),U>.5!=_e.snow.value>.5&&(i.shadowMap.needsUpdate=!0)}for(let U in m){let tt=m[U];for(let[ct,_t,Mt]of tt.spin)ct.rotateOnAxis(_t,Mt*$);if(tt.born){let ct=(L-tt.born)/620;if(ct<1){let _t=1+.16*Math.sin(ct*Math.PI)*(1-ct)-Math.pow(1-ct,4)*.5;tt.grp.scale.set(2-_t,_t,2-_t)}else tt.grp.scale.set(1,1,1),tt.born=0}}f.intensity=26*(.25+_e.night.value*2.2)*(1+.14*Math.sin(ht*11)*Math.sin(ht*7.3)),mt.value.set(kt.x+Math.sin(kt.a)*8,0,kt.z+Math.cos(kt.a)*8),P.m.visible=_e.snow.value>.02,p&&p.tick(ht,$),i.render(s,r),t.frame&&t.frame(I,L)}return t.elle||(g=requestAnimationFrame(dt)),{kare:dt,sc:s,yeni(L){u=L,_e.tr.value=L;for(let $ in Et)delete Et[$];Ue()},ic:{wm:k,WU:z,smat:M,look:Wt},alt(L){tn=L,He.clear(),We=Le=0,L||(Wt(),et(),i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0)},size:et,C:kt,S:m,re:i,SLOT:An,scr:I,pick:T,stage:Qs,lim:Ye,set(L){if(L.lv&&(d=L.lv),L.tr!=null&&L.tr!==u)u=L.tr,_e.tr.value=u,Ue();else if(L.lv){let $=0;for(let ht in y())(!m[ht]||m[ht].l!==d(ht))&&((m[ht]?Qs(m[ht].l):-1)!==Qs(d(ht))&&!Et[ht]?(ee(ht),m[ht].born=performance.now(),$=1):m[ht].l=d(ht));$&&Pt()}L.night!=null&&(xt=+L.night),L.snow!=null&&(It=L.snow?1:0)},insa(L,$){["wall","rally","trap"].includes(L)||!m[L]||!!Et[L]==!!$||(Et[L]=$?1:0,ee(L),m[L].born=performance.now(),Pt())},focus(L,$){let[ht,C,U]=An[L];kt.tx=ht+.5,kt.tz=C+.5,kt.td=$||Math.max(46,U*11),We=Le=0,Ye()},live(L){_=L},frames:()=>Dt,info:()=>i.info.render}}var Ox=150,Ha=6.28318;var Wr=(n,t,e)=>n+(t-n)*e;var Bx=121,iM=2*Ox/(Bx-1);var ol=class n{constructor(t){this.L=t,this.d=[0];for(let e=1;e<t.length;e++)this.d.push(this.d[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.u=this.d[t.length-1]}at(t){let{L:e,d:i}=this;if(t<=0){let c=Math.atan2(e[1][0]-e[0][0],e[1][1]-e[0][1]);return[e[0][0]+Math.sin(c)*t,e[0][1]+Math.cos(c)*t,c]}t=Math.min(t,this.u);let s=1;for(;s<i.length-1&&i[s]<t;)s++;let r=(t-i[s-1])/(i[s]-i[s-1]||1),a=e[s-1],o=e[s];return[Wr(a[0],o[0],r),Wr(a[1],o[1],r),Math.atan2(o[0]-a[0],o[1]-a[1])]}kes(t){let e=[];for(let i=0;i<this.L.length;i++)this.d[i]<t&&e.push(this.L[i]);return e.push(this.at(t).slice(0,2)),new n(e)}ters(){return new n([...this.L].reverse())}};function Yh(n,t){let e=Br("main",n,t,7.4),i=gi[n],s=t<8?2:t<13?3:t<18?4:5,r=13.2;e.ao=0;let a=7,o=n===1?i.wall:t<9?i.wood:i.stone,c=1.9+s*.28;e.push(0,0,0);for(let h=0;h<a;h++){let u=.62+h/(a-1)*(Ha-1.24),d=10.1;sn(e,i,n,Math.max(1,s-1),Math.sin(u)*d,Math.cos(u)*d,2.5,2.1,1.35,{ry:u+Math.PI,rh:n===1?.8:1.3})}let l=34,f=.2;for(let h=0;h<l;h++){let u=f+(Ha-2*f)*(h+.5)/l,d=Ha*r/l*.96;e.push(Math.sin(u)*r,0,Math.cos(u)*r,u),e.with(n===1?"siva":t<9?"kalas":"kaya",()=>{e.box(0,-.5,0,d,c+.5,.8,o,{j:.05,tz:.85});for(let m of[-1,1])e.box(m*d*.25,c,.18,d*.26,.42,.32,o,{j:.06})}),e.box(0,c*.72,.4,d,.14,.08,n===1?i.trim:i.wood2),e.pop()}for(let h=0;h<8;h++){let u=h<2?(h?1:-1)*f*1.05:f+(Ha-2*f)*(h-1)/7,d=Math.sin(u)*r,m=Math.cos(u)*r;e.push(d,0,m,u),e.with(n===1?"siva":"kaya",()=>e.cyl(0,-.5,0,1.05,.92,c+1.7,9,o===i.wood?i.stone:o,{j:.06})),n===1?G.dome(e,0,c+1.2,0,.85,h<2?i.gold:i.roof,{n:10}):(e.cyl(0,c+1.15,0,1.15,1.15,.22,9,i.dark,{cap:1}),e.croof(0,c+1.35,0,1.35,1.5,9,i.roof,{bell:1})),h<2&&G.flag(e,0,c+3,0,1.3,.7,i.ban,.5),e.pop()}return e.pop(),e}function Kh(n){let t=new Hn(31),e=gi[n];t.workers=[],t.subs=[];for(let i=0;i<4;i++){let s=i*1.45+2.2,r=4.1;t.push(Math.sin(s)*r,0,Math.cos(s)*r,s),t.with("kumas",()=>{t.cyl(0,0,0,1.5,0,2.3,8,i%2?"#8a4a3a":"#6d5a48",{j:.06})});for(let a=0;a<4;a++)t.beam([0,2,0],[Math.sin(a*1.57+.4)*.5,2.8,Math.cos(a*1.57+.4)*.5],.08,e.wood2);t.pop()}for(let i=0;i<12;i++){let s=i/12*Ha+.1;i>9||(t.push(Math.sin(s+1)*6.2,0,Math.cos(s+1)*6.2,s+1),t.beam([0,-.2,0],[0,1.6,.7],.22,e.wood,{tp:.3}),t.beam([.5,-.2,0],[.5,1.4,.6],.2,e.wood2,{tp:.3}),t.pop())}return G.logs,t.with("kaya",()=>{for(let i=0;i<7;i++)t.box(Math.sin(i*.9)*.75,0,Math.cos(i*.9)*.75,.4,.28,.3,"#8a8a86",{j:.15,ry:i})}),G.flag(t,2.2,3.2,-1.4,1.4,.8,"#7a1f1a",.5),t.beam([2.2,0,-1.4],[2.2,3.6,-1.4],.1,e.wood),t}var cl=class{constructor(t,e,i=520){this.n=i,this.i=0,this.p=Array.from({length:i},()=>({o:9,u:1}));let s=this.g=new Ai,r=new qn(1,1);s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv),this.a=new In(new Float32Array(i*4),4),this.c=new In(new Float32Array(i*4),4),this.e=new In(new Float32Array(i*2),2),s.setAttribute("ip",this.a),s.setAttribute("ic",this.c),s.setAttribute("ie",this.e);let a=new Xe(s,e("attribute vec4 ip,ic; attribute vec2 ie; varying vec2 vU; varying vec4 vC; varying vec2 vE; void main(){ vU=uv*2.-1.; vC=ic; vE=ie; vec4 m=viewMatrix*vec4(ip.xyz,1.); float c=cos(ie.y),s=sin(ie.y); m.xy+=mat2(c,s,-s,c)*position.xy*ip.w; gl_Position=projectionMatrix*m; }",`varying vec2 vU; varying vec4 vC; varying vec2 vE; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){ float d=length(vU); float n=n2(vU*2.3+vE.y*7.)*.6+n2(vU*5.+vE.y*3.)*.4; float a=smoothstep(1.,.15,d+(n-.5)*.75)*vC.a; if(a<.004)discard; vec3 c=vC.rgb*(.72+.6*n)*(1.+vE.x*.8*(1.-d)); gl_FragColor=vec4(c*a,a*(1.-vE.x));
#include <colorspace_fragment>
}`,{},{blending:As,blendEquation:ri,blendSrc:zi,blendDst:va}));a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.m=a}at(t,e,i,s,r,a,o,c,l,f,h,u=0,d=0,m=1.2){let x=this.p[this.i=(this.i+1)%this.n];Object.assign(x,{x:t,y:e,z:i,vx:s,vy:r,vz:a,r:o,r2:c,u:l,a:h,ek:u,g:d,sr:m,o:0,d:Math.random()*6}),x.c=f}kare(t){let e=0;for(let i of this.p){if(i.o>=i.u)continue;i.o+=t;let s=i.o/i.u;if(s>=1)continue;let r=Math.exp(-i.sr*t);i.vx*=r,i.vz*=r,i.vy=i.vy*r-i.g*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;let a=e++;this.a.setXYZW(a,i.x,i.y,i.z,Wr(i.r,i.r2,Math.sqrt(s)));let o=i.c[0],c=i.c[1]||o;this.c.setXYZW(a,Wr(o.r,c.r,s),Wr(o.g,c.g,s),Wr(o.b,c.b,s),i.a*Math.min(1,s*9)*(1-s)**.8),this.e.setXY(a,i.ek,i.d+i.o*.5)}if(this.g.instanceCount=e,this.m.visible=e>0,e)for(let i of[this.a,this.c,this.e])i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0}},Qe=n=>new Gt(n),nr={ates:[Qe("#ff9a2e"),Qe("#c81e04")],duman:[Qe("#5a4a44"),Qe("#2a2526")],toz:[Qe("#cbb48c"),Qe("#a8946c")],buz:[Qe("#d4f1ff"),Qe("#74bfe6")],kaya:[Qe("#8f8d80"),Qe("#6b6a60")],yesil:[Qe("#b8ffcf"),Qe("#2fdc7c")],zehir:[Qe("#ffe28a"),Qe("#e08a1c")],su:[Qe("#ffffff"),Qe("#9fdfe0")],sudk:[Qe("#5fd8c0"),Qe("#2b8f98")],kan:[Qe("#ffd8b0"),Qe("#c8583a")],altin:[Qe("#fff3b0"),Qe("#ffc23a")],kar:[Qe("#ffffff"),Qe("#dbe8f4")]};function _d(n,t){let e={tMap:{value:n},tC:li.tC,uT:_e.time,tG:Wn.tG,mG:Wn.mG,uN:_e.night},i=new Pn({color:"#fff"});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aw; varying vec3 vWp,vNw; varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal; vA=aw;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp,vNw; varying vec4 vA; uniform sampler2D tMap; uniform sampler2DArray tG,tC; uniform vec3 mG[8]; uniform float uT,uN; float gLv,gKy; vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb/mG[l];} float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.09)*.6+n2(w*.24+4.)*.4, b=n2(w*2.2)*.5+n2(w*6.)*.5; vec2 wr=mat2(.8,-.6,.6,.8)*w; float e=(b-.5)*.45+(a-.5)*.5; float sn=smoothstep(.36,.64,vA.x+e*step(.01,vA.x)), ds=smoothstep(.36,.64,vA.y+e*step(.01,vA.y)), yn=smoothstep(.3,.7,vA.z+e*step(.01,vA.z)); float mx=smoothstep(.35,.65,n2(w*.21+9.));
vec3 gA=mix(G(w/6.5,0),G(wr/10.+.37,0),mx), gr=mix(vec3(.100,.155,.040),vec3(.205,.235,.065),smoothstep(.3,.75,a)); gr=mix(gr,vec3(.055,.105,.03),smoothstep(.58,.3,n2(w*.045+30.))*.6); vec3 bs=gr*gA*1.12; float om=vA.w*smoothstep(.25,.6,n2(w*.35+21.)*.5+vA.w*.45)*(1.-ds); if(om>.003){ vec3 or0=mix(G(w/7.5,7),G(wr/11.+.2,7),mx); bs=mix(bs,vec3(.095,.098,.038)*or0*1.15,om*.8); }
if(ds>.003){ vec3 gB=mix(G(w/9.,4),G(wr/14.+.37,4),mx); bs=mix(bs,mix(vec3(.60,.40,.20),vec3(.70,.51,.28),a)*gB,ds); }
if(sn>.003){ vec3 kr=mix(G(w/11.,6),G(wr/17.+.3,6),mx); bs=mix(bs,vec3(.78,.84,.93)*(.84+.14*a)*(kr*.9+.1),sn*.97); }
float sl=1.-vNw.y; vec3 rk=mix(G(vec2(w.x*.8+w.y*.6,vWp.y*1.1+w.y*.3)/9.,5),G(vec2(w.x*.6-w.y*.8,vWp.y)/21.,5),.45), rc=mix(mix(vec3(.24,.25,.235),vec3(.52,.335,.175),ds),vec3(.29,.33,.39),sn); float rm=smoothstep(.10,.24,sl+(b-.5)*.12); bs=mix(bs,rc*rk,rm);
bs=mix(bs,vec3(.84,.89,.96),smoothstep(mix(.55,.42,sn),mix(.8,.66,sn),vNw.y+(b-.5)*.3)*smoothstep(mix(9.,.5,sn),mix(15.,4.,sn),vWp.y+(b-.5)*5.)*(1.-ds)*.95);
vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${(2*t).toFixed(1)}+.5).rgb; vec3 so=G(w/5.,1)*mix(mix(vec3(.30,.20,.11),vec3(.47,.31,.165),ds),vec3(.40,.37,.36),sn*.75); float rd=smoothstep(.30,.62,mk.r+(b-.5)*.45); bs*=1.-.3*smoothstep(.08,.4,mk.r)*(1.-rd); bs=mix(bs,so,rd*.93); gKy=smoothstep(.1,.75,mk.b)*n2(w*.35); float cp=smoothstep(.35,.6,mk.b+(b-.5)*.25); bs=mix(bs,mix(G(w/5.6,2)*mix(vec3(.33,.32,.29),vec3(.52,.38,.22),ds),vec3(.62,.66,.72),sn*.35),cp);
bs=mix(bs,so*.62,smoothstep(.15,-.15,vWp.y)*(1.-ds)); bs=mix(bs,mix(vec3(.40,.33,.20),vec3(.55,.42,.24),ds)*(.7+.5*so),smoothstep(-.12,-.42,vWp.y));
if(yn>.003){ vec3 c2=texture(tC,vec3(w/17.,2.)).rgb; bs=mix(bs,vec3(.062,.052,.05)*(rk*.8+.5)*(.55+c2.g),yn*.96); gLv=smoothstep(.62,1.,c2.b)*smoothstep(.55,.95,yn)*(1.-rd*.5)*smoothstep(3.,.8,vWp.y); } else gLv=0.;
float gb=n2(w*.013+vec2(uT*.012,uT*.008))*.65+n2(w*.03+vec2(uT*.02,0.))*.35; bs*=1.-.26*smoothstep(.5,.68,gb)*(1.-uN); diffuseColor.rgb=bs;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.42,.2,.07)*uN*gKy*.55+mix(vec3(.75,.09,.005),vec3(1.,.36,.03),gLv)*gLv*(1.05+.3*sin(uT*1.4+vWp.x*.5+vWp.z*.4));")},i}var sM=["#6fa3e0","#35c2b8","#8cc45c"].map(Qe),yd=Qe("#a03028"),Md=[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6];var Nn=15,Ri=Nn*.8660254,hn=(n,t)=>Nn*(n+.5*(t&1)),un=n=>-n*Ri,ir=6.28318,vi=(n,t,e)=>new Z(n,t,e),Yi=(n,t,e)=>n+(t-n)*e,hi=(n=1)=>(Math.random()-.5)*2*n,bd=vi(-46,88,62).normalize(),Zh=(n,t)=>1-Math.abs(2*os(n,t)-1),zx=["#5b93d8","#2fb8ae","#7fbf50"].map(Qe),Gx={me:"#4fd0e0",ally:"#5fd36a",foe:"#ef4b3c",npc:"#b98a55"};function Vx(n){let t=new Hn(17),e="#8a5c34",i="#5a3a20";t.ao=0;let s=(r,a)=>{for(let o of[-1,1])for(let c of r)G.wheel(t,o*.8,a,c,a)};if(n==="cat"){s([-.8,.8],.42);for(let r of[-1,1])t.box(r*.55,.42,0,.16,.18,2.5,e),t.beam([r*.55,.55,.5],[r*.5,1.7,0],.15,e),t.beam([r*.55,.55,-.6],[r*.5,1.7,0],.13,e);t.box(0,1.62,0,1.2,.16,.18,i),t.box(0,.42,1.1,1.2,.16,.16,i),t.box(0,.42,-1.1,1.2,.16,.16,i),t.beam([0,.75,.75],[0,1.95,-1.15],.14,"#a5753f"),t.ball(0,2.05,-1.25,.24,"#8b8f92",{d:1,rough:.08}),t.box(0,.45,.62,.4,.45,.4,"#6b6f72")}else if(n==="ram"){s([-.8,0,.8],.36);for(let r of[-1,1]){t.box(r*.55,.34,0,.14,.16,2.5,e);for(let a of[-1,1])t.beam([r*.55,.4,a],[r*.42,1.65,a],.13,e)}t.push(0,0,0,Math.PI/2),t.gable(0,1.62,0,2.5,1.35,.62,"#6d4a2c",{e:.1}),t.pop(),t.beam([0,.95,-1.1],[0,.95,1.75],.3,i,{n:7}),t.ball(0,.95,1.8,.24,"#8f969c",{d:1,sy:1})}else G.cart(t,0,0,0,n==="yuk"?"g":void 0),G.sack(t,.2,.2,.3,.62),G.sack(t,-.25,-.2,.32,.62),G.crate(t,0,-.45,.42,.2,.62);return t.done()}function Hx(){let n=new Hn(77),t=gi[2];n.workers=[],n.subs=[];for(let e=0;e<7;e++){let i=e/7*ir;e!==3&&G.rune(n,t,Math.sin(i)*4,Math.cos(i)*4,2.4+e%3*.5,i)}return n.with("kaya",()=>{n.cyl(0,0,0,2.3,2.1,.4,12,"#a7a99c",{cap:1,j:.06}),n.cyl(0,.4,0,1.3,1.1,.5,9,"#b9bbae",{cap:1,j:.06})}),n.em=1.6,n.cyl(0,.92,0,.8,.8,.05,12,"#5ff0d0",{cap:1}),n.em=0,n}function Wx(n){let t=Kh(n),e=gi[n];t.with("kalas",()=>{for(let i=0;i<26;i++){let s=i/26*ir;if(i>24||i<1)continue;let r=Math.sin(s)*6.6,a=Math.cos(s)*6.6;t.cyl(r,-.3,a,.34,.3,2.7+i%3*.2,6,e.wood),t.cyl(r,2.4+i%3*.2,a,.3,0,.5,6,e.wood2)}});for(let i of[-1,1]){t.push(i*1.9,0,6.4);for(let s of[-1,1])for(let r of[-1,1])t.beam([s*.7,0,r*.7],[s*.55,4,r*.55],.2,e.wood2);t.box(0,3.6,0,1.7,.16,1.7,e.wood),t.croof(0,4.8,0,1.5,1.1,4,"#7a3a26",{n:4,rot:Math.PI/4}),t.pop()}return t}async function Sd(n,{E:t,G:e,bio:i,q:s=1,v:r="0",sec:a,isaret:o,gun:c}){let{re:l,ic:f}=n,h=l.domElement,u=new ps,d=new Mn(30,1,3,620),m=e.W.seed,x=t.RAD,p=6;u.fog=new ds("#c5dfeb",150,400),u.background=new Gt("#a9d3ee"),await za("canli.webp?v="+r);let g=new Bi("#fff0d0",3.1),_=new Ss("#cfe6ff","#a08c5c",1.75),y=new Bi("#ffe0b8",.45),M=s?2048:1024;g.castShadow=!0,g.shadow.mapSize.set(M,M),g.shadow.bias=-7e-4,g.shadow.normalBias=.08,g.shadow.radius=2,y.position.set(60,40,10),u.add(g,g.target,_,y);let w=2.5,b=(x+p)*Nn,v=(x+p)*Ri,S=Math.ceil(2*b/w),R=Math.ceil(2*v/w),E=new Float32Array(S*R*8),N=(B,J)=>t.inW(B,J)?t.tile(B,J,m):{k:"lake"};{let B=new Float32Array(S*R),J=Math.ceil(Nn*1.15/w),rt=(Nn*.46)**2;for(let it=-x-p;it<=x+p;it++)for(let K=-x-p;K<=x+p;K++){let ut=N(K,it),pt=i(K,it,m),Vt=[ut.k==="lake"?1:0,ut.k==="wood"?1:0,ut.k==="mount"?1:0,ut.k==="hill"?1:0,pt[0],pt[1],pt[2],ut.k==="npc"||ut.k==="oasis"?1:0],Tt=(hn(K,it)+b)/w,le=(un(it)+v)/w;for(let pe=Math.max(0,Math.floor(le-J));pe<=Math.min(R-1,le+J);pe++)for(let ie=Math.max(0,Math.floor(Tt-J));ie<=Math.min(S-1,Tt+J);ie++){let wt=(ie+.5-Tt)*w,Zt=(pe+.5-le)*w,re=Math.exp(-(wt*wt+Zt*Zt)/rt);if(re<.004)continue;let Yt=pe*S+ie;B[Yt]+=re;for(let Nt=0;Nt<8;Nt++)Vt[Nt]&&(E[Yt*8+Nt]+=Vt[Nt]*re)}}for(let it=0;it<S*R;it++)for(let K=0;K<8;K++)E[it*8+K]=B[it]<.01?K?0:1:E[it*8+K]/B[it]}let z=new Float32Array(8),k=(B,J)=>{let rt=Cn((B+b)/w-.5,0,S-1.001),it=Cn((J+v)/w-.5,0,R-1.001),K=rt|0,ut=it|0,pt=rt-K,Vt=it-ut,Tt=(ut*S+K)*8,le=Tt+8,pe=Tt+S*8,ie=pe+8,wt=(1-pt)*(1-Vt),Zt=pt*(1-Vt),re=(1-pt)*Vt,Yt=pt*Vt;for(let Nt=0;Nt<8;Nt++)z[Nt]=E[Tt+Nt]*wt+E[le+Nt]*Zt+E[pe+Nt]*re+E[ie+Nt]*Yt;return z},O=(B,J)=>{let rt=k(B,J),it=rt[0]+(os(B*.16+5,J*.16)-.5)*.16,K=1-En(.25,.6,rt[7]),ut=En(.32,.8,rt[2]+(os(B*.1,J*.1)-.5)*.12)*K,pt=Math.max(0,(Ds(B*.06+3,J*.06)-.4)*1.5)*K;ut>.002&&(pt+=ut*(1.2+7.5*Math.pow(Zh(B*.062+9,J*.062+3),1.5)+3.2*Zh(B*.16+2,J*.16)+1.3*Zh(B*.37,J*.37+7)));let Vt=En(.3,.85,rt[3])*K;Vt>.002&&(pt+=Vt*(1.2+1.5*os(B*.13,J*.13)));let Tt=En(.45,.62,it);return pt*(1-En(.3,.47,it))-Tt*2.4},W=(B,J)=>Math.max(O(B,J),-.5),at=480,D=s?1536:1024,Q=document.createElement("canvas");Q.width=Q.height=D;let j=Q.getContext("2d"),ot=D/(2*at),bt=new vs(Q);bt.colorSpace=Qn,bt.generateMipmaps=!0,bt.minFilter=Ln,bt.anisotropy=4;let F=(B,J,rt,it,K)=>{let ut=(B+at)*ot,pt=(J+at)*ot,Vt=j.createRadialGradient(ut,pt,0,ut,pt,rt*ot);Vt.addColorStop(0,`rgba(${it},${K})`),Vt.addColorStop(.72,`rgba(${it},${K})`),Vt.addColorStop(1,`rgba(${it},0)`),j.fillStyle=Vt,j.beginPath(),j.arc(ut,pt,rt*ot,0,ir),j.fill()},mt="";function P(){let B=Object.keys(e.V).filter(J=>e.V[J].kind==="v").sort().join();if(B!==mt){mt=B,j.globalCompositeOperation="source-over",j.fillStyle="#000",j.fillRect(0,0,D,D),j.globalCompositeOperation="lighter";for(let J=-x;J<=x;J++)for(let rt=-x;rt<=x;rt++){let it=N(rt,J);it.k==="npc"?F(hn(rt,J),un(J),6.2,"255,0,0",.75):it.k==="oasis"&&F(hn(rt,J),un(J),5,"255,0,0",.5)}for(let J in e.V)if(e.V[J].kind==="v"){let[rt,it]=t.xy(J);F(hn(rt,it),un(it),8.6,"255,0,0",.8),F(hn(rt,it),un(it),6.6,"0,0,255",1)}bt.needsUpdate=!0}}P();let H=_d(bt,at),q=60,At=s?26:20,gt=new Map,Et=["cam","cam","ikiz","hus","cam","egri","kuru"],ee=["mese","mese","akhus","cam","ikiz","mese","hus","akhus","cam","sogut","mese","ulu","kiraz"],Pt=["hurma","palm","akasya","yuka","ilgin","hurma"],$t=["uvez","uvez","akhus","hus","uvez","mese"],Ht=.62;function Ct(B,J){let rt=B*q,it=J*q,K=new ni,ut=new qn(q,q,At,At).rotateX(-Math.PI/2).translate(rt+q/2,0,it+q/2),pt=ut.attributes.position,Vt=ut.attributes.normal,Tt=new Float32Array(pt.count*4),le=.7,pe=!1;for(let yt=0;yt<pt.count;yt++){let oe=pt.getX(yt),ge=pt.getZ(yt),de=O(oe,ge);de<-.3&&(pe=!0),pt.setY(yt,de);let je=vi(O(oe-le,ge)-O(oe+le,ge),2*le,O(oe,ge-le)-O(oe,ge+le)).normalize();Vt.setXYZ(yt,je.x,je.y,je.z);let Te=k(oe,ge);Tt[yt*4]=Te[4],Tt[yt*4+1]=Te[5],Tt[yt*4+3]=En(.25,.6,Te[1])*(1-En(.2,.5,Te[7]))}ut.setAttribute("aw",new nn(Tt,4)),ut.computeBoundingSphere();let ie=new Xe(ut,H);if(ie.receiveShadow=!0,K.add(ie),pe){let yt=new qn(q,q,22,22).rotateX(-Math.PI/2).translate(rt+q/2,-.42,it+q/2),oe=yt.attributes.position,ge=new Float32Array(oe.count);for(let je=0;je<oe.count;je++)ge[je]=-.42-O(oe.getX(je),oe.getZ(je));yt.setAttribute("dp",new nn(ge,1));let de=new Xe(yt,f.wm);de.renderOrder=1,K.add(de)}let wt=Ci(B*311+J*97+9001),Zt=[],re={0:{},1:{},2:{}},Yt=[[],[]];for(let yt=0;yt<(s?330:210);yt++){let oe=rt+wt()*q,ge=it+wt()*q,de=k(oe,ge),je=wt(),Te=wt(),Bn=wt(),Xn=wt();if(de[0]>.4||de[7]>.3)continue;let ui=En(.3,.62,de[1])*.95,Ii=En(.3,.6,de[2]);if(je>Math.max(ui,Ii*.22,.035))continue;let Zi=O(oe,ge);if(Zi>8||Zi<.02||xe(oe,ge))continue;let cs=de[4]>.5,Os=de[5]>.5,Za=de[6]>.5,Bs=cs?Et:Os?Pt:Za?$t:ee;if(Os&&ui>.3&&Bn>.62)continue;let rr=Bs[Math.floor(Te*Bs.length)];rr==="kiraz"&&Bn>.35||Zt.push([rr,oe,Zi-.08,ge,er[rr][2]*(.74+Bn*.36)*Ht,Xn<.5?1:-1,.88+Xn*.2,cs?1:0])}Zt.length&&K.add(al(Zt));for(let yt=0;yt<90;yt++){let oe=rt+wt()*q,ge=it+wt()*q,de=k(oe,ge),je=wt(),Te=wt(),Bn=wt();if(de[7]>.3)continue;let Xn=En(.35,.7,de[2]),ui=En(.4,.8,de[3]);if(je>Xn*.5+ui*.16+.02||de[0]>.55)continue;let Ii=de[5]>.5?0:de[4]>.5?2:1,Zi=O(oe,ge),cs=Xn>.4?1.3+Te*2.6:.5+Te*.8;(re[Ii][Bn*3|0]||=[]).push([oe,Zi-cs*.06,ge,cs,Te*ir])}let Nt=new Ae,he=new on,Re=vi(0,1,0),Pe=new Gt;for(let yt in re)for(let oe in re[yt]){let ge=re[yt][oe],de=new jn(Fa([0,1,3][oe],yt==="0"),yt==="2"?tl:el,ge.length);de.customDepthMaterial=Is,ge.forEach(([je,Te,Bn,Xn,ui],Ii)=>{de.setMatrixAt(Ii,Nt.compose(vi(je,Te,Bn),he.setFromAxisAngle(Re,ui),vi(Xn,Xn,Xn))),de.setColorAt(Ii,Pe.set(["#fff0d8","#e6e9df","#e6edf5"][yt]).multiplyScalar(.95+ui%1*.3))}),de.castShadow=de.receiveShadow=!0,de.computeBoundingSphere(),K.add(de)}for(let yt=0;yt<5;yt++){let oe=rt+wt()*q,ge=it+wt()*q,de=k(oe,ge),je=de[4]>.5;if(de[0]>.35||de[7]>.2||de[2]>.4||xe(oe,ge)){wt();continue}let Te=je?["yigin","tumsek","buz"]:["kayalar","kutukler","kayalar"],Bn=Te[Math.floor(wt()*3)];Yt[je?1:0].push(...ka(Bn,oe,0,ge,Fr[Bn]*.55,wt,O))}for(let yt of[0,1])if(Yt[yt].length)for(let oe of Ps(Yt[yt],wt,!0,yt?tl:el))oe.computeBoundingSphere(),oe.frustumCulled=!0,K.add(oe);return u.add(K),{grp:K,x:rt+q/2,z:it+q/2}}let Wt=B=>{u.remove(B.grp),B.grp.traverse(J=>{J.isInstancedMesh?J.dispose():J.geometry&&J.geometry.dispose()})},xe=(B,J)=>{let[rt,it]=Xt(B,J),K=t.id(rt,it),ut=e.V[K];return(ut&&ut.kind==="v"||e.bossAt&&e.bossAt(K))&&Math.hypot(hn(rt,it)-B,un(it)-J)<7.8};function Xt(B,J){let rt=Math.round(-J/Ri),it=1e9,K=[0,0];for(let ut=rt-1;ut<=rt+1;ut++){let pt=Math.round(B/Nn-.5*(ut&1));for(let Vt=pt-1;Vt<=pt+1;Vt++){let Tt=Math.hypot(B-hn(Vt,ut),J-un(ut));Tt<it&&(it=Tt,K=[Vt,ut])}}return K}let ce=0;function Ue(B){let J=Cn(Y.d*.95+46,80,215),rt=[],it=Math.floor((Y.x-J)/q),K=Math.floor((Y.x+J)/q),ut=Math.floor((Y.z-J)/q),pt=Math.floor((Y.z+J)/q),Vt=Math.ceil(b/q),Tt=Math.ceil(v/q);for(let ie=it;ie<=K;ie++)for(let wt=ut;wt<=pt;wt++){if(ie<-Vt||ie>=Vt||wt<-Tt||wt>=Tt)continue;let Zt=(ie+.5)*q,re=(wt+.5)*q,Yt=Math.hypot(Zt-Y.x+Math.sin(Y.a)*Y.d*.22,re-Y.z+Math.cos(Y.a)*Y.d*.22);Yt<J+q*.5&&rt.push([Yt,ie,wt])}rt.sort((ie,wt)=>ie[0]-wt[0]);let le=0,pe=new Set;for(let[ie,wt,Zt]of rt){let re=wt+"_"+Zt;if(pe.add(re),!gt.has(re)&&(B||le<1)&&(gt.set(re,Ct(wt,Zt)),le++,B&&le>B))break}if(gt.size>(s?64:44)){for(let[ie,wt]of gt)if(!pe.has(ie)&&(Wt(wt),gt.delete(ie),gt.size<=(s?56:38)))break}return le}let kt=Us(new Pn({vertexColors:!0,shadowSide:en}),"std",{value:0}),Ye=Us(new Pn({vertexColors:!0,shadowSide:en}),"std",{value:1}),gn={},He=[],X=(B,J)=>gn[B]||=(()=>{let rt=J();return{g:rt.done(),sub:(rt.subs||[]).map(it=>({g:it.g.done(),p:it.p,m:it.m,ax:vi(...it.ax),sp:it.sp})),ates:(rt.fires||[]).map(it=>it.slice())}})(),We=new Map;function Le(B,J,rt,it,K,ut,pt){let Vt=new ni,Tt=pt?Ye:kt,le=new Xe(it.g,Tt),pe=[];le.castShadow=le.receiveShadow=!0,Vt.add(le);for(let Zt of it.sub){let re=new Xe(Zt.g,Tt);re.position.copy(Zt.p);let Yt=vi(0,0,0),Nt=new on,he=vi(1,1,1);Zt.m.decompose(Yt,Nt,he),re.scale.copy(he),re.quaternion.copy(Nt),re.castShadow=!0,Vt.add(re),pe.push([re,Zt.ax,Zt.sp])}let ie=hn(J,rt),wt=un(rt);return Vt.position.set(ie,Math.max(0,O(ie,wt))+.03,wt),Vt.rotation.y=ut,Vt.scale.setScalar(K),u.add(Vt),{g:Vt,sp:pe,X:ie,Z:wt,y:Vt.position.y,s:K,ates:it.ates}}let Ge=B=>{let J=t.lv(B,"main")||1;return J<5?4:J<10?9:J<15?13:J<18?17:20};function Lt(){let B=Cn(Y.d*.9+24,60,175),J=Math.min(x,Math.ceil(-(Y.z-B)/Ri)),rt=Math.max(-x,Math.floor(-(Y.z+B)/Ri)),it=new Set;for(let K=rt;K<=J;K++)for(let ut=Math.max(-x,Math.floor((Y.x-B)/Nn)-1);ut<=Math.min(x,Math.ceil((Y.x+B)/Nn));ut++){let pt=hn(ut,K),Vt=un(K);if(Math.hypot(pt-Y.x,Vt-Y.z)>B)continue;let Tt=t.id(ut,K),le=e.V[Tt],pe=N(ut,K),ie=null,wt,Zt=1,re=0,Yt=i(ut,K,m),Nt=Yt[0]>.5,he=Nt?0:Yt[1]>.5?1:2;if(le&&le.kind==="v"){let Pe=Ge(le),yt=le.tr<3?le.tr:0;ie="koy"+yt+Pe,wt=()=>Yh(yt,Pe),Zt=.47+Pe*.003}else if(pe.k==="npc"){let Pe=pe.L;if(Pe<4)ie="kamp"+(he===1?1:0),wt=()=>Kh(he===1?1:0),Zt=.78;else if(Pe<7)ie="burc"+(he===1?1:0),wt=()=>Wx(he===1?1:0),Zt=.82;else{let yt=he===1?1:0,oe=Pe>8?17:9;ie="kale"+yt+oe,wt=()=>Yh(yt,oe),Zt=.44}re=(xi(ut,K)-.5)*.8}else if(pe.k==="oasis"){let Pe=pe.o;if(Pe===4)ie="harabe",wt=Hx,Zt=.95;else{let yt=["f0","f2","f4","f6"][Pe];ie=yt+he,wt=()=>Br(yt,he,9,4.2),Zt=.95}re=(xi(ut,K)-.5)*.5}else continue;it.add(Tt);let Re=We.get(Tt);Re&&Re.id===ie&&Re.kr===Nt||(Re&&u.remove(Re.g),We.set(Tt,Object.assign(Le(Tt,ut,K,X(ie,wt),Zt,re,Nt),{id:ie,kr:Nt})))}for(let[K,ut]of We)it.has(K)||(u.remove(ut.g),We.delete(K))}let tn=[],ue=B=>{let J=B&1;return[[1,0],[J,-1],[J-1,-1],[-1,0],[J-1,1],[J,1]]},me=[[330,30],[30,90],[90,150],[150,210],[210,270],[270,330]].map(B=>B.map(J=>[Math.cos(J*Math.PI/180)*Nn/1.7320508,Math.sin(J*Math.PI/180)*Nn/1.7320508])),I="";function T(){let B={};for(let it in e.V){let K=e.V[it];if(K.o==="npc"||!K.o)continue;let[ut,pt]=t.xy(it),Vt=K.kind==="v"?[[ut,pt],...ue(pt).map(([le,pe])=>[ut+le,pt+pe])]:[[ut,pt]],Tt=e.rel(K.o);for(let le of Vt){let pe=t.id(...le);(!B[pe]||le[0]===ut&&le[1]===pt)&&(B[pe]=[K.o,Tt])}}let J=Object.entries(B).map(it=>it[0]+it[1][1]+it[1][0].slice(0,4)).sort().join();if(J===I)return;I=J;for(let it of tn.splice(0))u.remove(it),it.geometry.dispose(),it.material.dispose();let rt={};for(let it in B){let[K,ut]=t.xy(it),[pt,Vt]=B[it],Tt=rt[Vt]||={p:[],u:[],i:[]},le=hn(K,ut),pe=un(ut);ue(ut).forEach(([ie,wt],Zt)=>{let re=B[t.id(K+ie,ut+wt)];if(re&&re[0]===pt)return;let[Yt,Nt]=me[Zt],he=6;for(let Re=0;Re<=he;Re++){let Pe=Re/he,yt=Yi(Yt[0],Nt[0],Pe),oe=Yi(Yt[1],Nt[1],Pe);for(let ge of[.985,.84]){let de=le+yt*ge,je=pe+oe*ge;Tt.p.push(de,W(de,je)+.2,je),Tt.u.push(ge>.9?1:0,Pe*Nn*.577)}if(Re){let ge=Tt.p.length/3-4;Tt.i.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}}})}for(let it in rt){let K=new bn,ut=rt[it];K.setAttribute("position",new Je(ut.p,3)),K.setAttribute("uv",new Je(ut.u,2)),K.setIndex(ut.i);let pt=new Xe(K,f.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; uniform vec3 uC; void main(){ float e=smoothstep(.80,.86,vU.x)*smoothstep(1.,.97,vU.x); float a=.42*vU.x*vU.x+e*.55; float d=step(.86,fract(vU.y*.12-uT*.12))*e; gl_FragColor=vec4(mix(uC,vec3(1.),d*.8),a);
#include <colorspace_fragment>
}`,{uT:_e.time,uC:{value:new Gt(Gx[it])}},{side:en,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));pt.renderOrder=2,pt.frustumCulled=!1,u.add(pt),tn.push(pt)}}let et=(()=>{let B=new bn,J=[],rt=[],it=[],K=48;for(let pt=0;pt<=K;pt++)for(let Vt of[0,1])if(J.push(0,0,0),rt.push(Vt,pt/K),pt&&Vt){let Tt=pt*2;it.push(Tt-2,Tt-1,Tt,Tt-1,Tt+1,Tt)}B.setAttribute("position",new Je(J,3)),B.setAttribute("uv",new Je(rt,2)),B.setIndex(it);let ut=new Xe(B,f.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; void main(){ float a=smoothstep(0.,1.,vU.x); float e=smoothstep(.8,.9,vU.x); gl_FragColor=vec4(mix(vec3(1.,.82,.35),vec3(1.,.97,.8),e),(a*a*.5+e*.6)*(.72+.28*sin(uT*4.)));
#include <colorspace_fragment>
}`,{uT:_e.time},{side:en,depthTest:!1}));return ut.renderOrder=3,ut.frustumCulled=!1,ut.visible=!1,u.add(ut),ut})(),St=null,xt=B=>{if(B===St||(St=B,et.visible=!!B,!B))return;let[J,rt]=t.xy(B),it=hn(J,rt),K=un(rt),ut=et.geometry.attributes.position;for(let pt=0;pt<=48;pt++){let Vt=Math.min(5,pt/8|0),Tt=pt/8-Vt,[le,pe]=me[Vt],ie=Yi(le[0],pe[0],Tt),wt=Yi(le[1],pe[1],Tt);[.78,.97].forEach((Zt,re)=>ut.setXYZ(pt*2+re,it+ie*Zt,W(it+ie*Zt,K+wt*Zt)+.25,K+wt*Zt))}ut.needsUpdate=!0},It={},Dt=(B,J)=>{let rt=B+">"+J;if(It[rt])return It[rt];let[it,K]=t.xy(B),[ut,pt]=t.xy(J),Vt=(Nt,he)=>{if(!t.inW(Nt,he))return 99;let Re=t.id(Nt,he);if(Re===B||Re===J)return 1;let Pe=N(Nt,he);return(Pe.k==="lake"?14:Pe.k==="mount"?5:Pe.k==="npc"||Pe.k==="oasis"?4:Pe.k==="wood"?1.5:1)+(e.V[Re]&&e.V[Re].kind==="v"?5:0)},Tt={[B]:0},le={},pe=[[0,it,K]],ie=(Nt,he)=>Math.hypot(hn(Nt,he)-hn(ut,pt),un(he)-un(pt))/Nn*.98,wt=0;for(;pe.length&&wt++<2600;){let Nt=0;for(let yt=1;yt<pe.length;yt++)pe[yt][0]<pe[Nt][0]&&(Nt=yt);let[,he,Re]=pe.splice(Nt,1)[0],Pe=t.id(he,Re);if(Pe===J)break;for(let[yt,oe]of ue(Re)){let ge=he+yt,de=Re+oe,je=t.id(ge,de),Te=Tt[Pe]+Vt(ge,de);Te<(Tt[je]??1e9)&&(Tt[je]=Te,le[je]=Pe,pe.push([Te+ie(ge,de),ge,de]))}}let Zt=[];for(let Nt=J;Nt;Nt=le[Nt]){let[he,Re]=t.xy(Nt);if(Zt.push([hn(he,Re),un(Re)]),Nt===B)break}Zt.reverse(),Zt.length<2&&(Zt=[[hn(it,K),un(K)],[hn(ut,pt),un(pt)]]);let re=[];for(let Nt=0;Nt<Zt.length-1;Nt++)for(let he=0;he<6;he++)re.push([Yi(Zt[Nt][0],Zt[Nt+1][0],he/6),Yi(Zt[Nt][1],Zt[Nt+1][1],he/6)]);re.push(Zt[Zt.length-1]);for(let Nt=0;Nt<14;Nt++)re=re.map((he,Re)=>Re&&Re<re.length-1?[(re[Re-1][0]+2*he[0]+re[Re+1][0])/4,(re[Re-1][1]+2*he[1]+re[Re+1][1])/4]:he);let Yt=new ol(re);return Yt.bas=5.4,Yt.son=Yt.u-6.2,Yt.son<Yt.bas+1&&(Yt.bas=Yt.u*.3,Yt.son=Yt.u*.7),It[rt]=Yt},dt={},L={},$=(B,J)=>{let rt="u"+B+J;return dt[rt]?dt[rt]:(L[rt]||(L[rt]=Vr(rt+".bin?v="+r).then(it=>{let K=dt[rt]=new Ls(it,{max:140,boya:1,kb:.012,ts:Md});u.add(K.mesh)}).catch(it=>{console.error(it),setTimeout(()=>delete L[rt],4e3)})),null)},ht={},C=B=>ht[B]||=(()=>{let J=new jn(Vx(B),kt,40),rt=J.geometry.getAttribute("fx");return J.count=0,J.castShadow=!0,J.receiveShadow=!0,J.frustumCulled=!1,u.add(J),J})(),U=Us(new Pn({vertexColors:!0}),"inst",{value:0}),tt=new Map,ct=.92;function _t(B){let J=B.tr>2?0:B.tr||0,rt=B.o!==e.uid&&e.rel(B.o)!=="ally",it=B.o===e.uid?zx[J]:rt?yd:Qe("#4fae5a"),K=[],ut=B.u||[],pt=t.sum(ut),Vt=0,Tt=(wt,Zt,re,Yt,Nt={})=>{for(let he=0;he<Zt;he+=re){let Re=Math.min(re,Zt-he);for(let Pe=0;Pe<Re;Pe++)K.push({tp:wt,w:(Pe-(Re-1)/2)*(Nt.ar||1.02),b:Vt,tr:J,c:it,t:Math.random()*2,s:ct*(.96+Math.random()*.08)*(Nt.s||1),a:null,...Nt.ek});Vt+=Yt}};if(B.k==="trd"){for(let wt=0;wt<Math.min(4,B.mc||1);wt++)Tt("koy",2,2,1.7,{ar:1.7}),Tt("*yuk",1,1,2.6);return K}if(rt)return B.k==="sco"?Tt("cav",1,1,2):(Tt("cav",1,1,2,{s:1.1}),Tt("inf",9,3,1.15)),K;let le=pt>=12&&B.k!=="sco"&&B.k!=="set";(B.h||le)&&Tt("cav",1,1,2.1,{s:1.16});let pe=1+2.4*Math.log2(1+pt/5),ie=wt=>ut[wt]?Math.max(1,Math.round(pe*Math.sqrt(ut[wt]/pt))):0;return ut[2]&&Tt("cav",Math.min(9,ie(2)),3,2,{ar:1.35}),ut[3]&&Tt("eli",Math.min(9,ie(3)),3,1.15),ut[0]&&Tt("inf",Math.min(12,ie(0)),4,1.05),ut[1]&&Tt("arc",Math.min(12,ie(1)),4,1.05),ut[4]&&Tt("cav",Math.min(2,ie(4)),1,1.9,{s:.92}),ut[7]&&Tt("eli",Math.min(2,ut[7]),1,1.3,{s:1.15}),ut[8]&&(Tt("kad",Math.min(3,ut[8]),3,1.1),Tt("koy",Math.min(3,ut[8]),3,1.2),Tt("*yuk",1,1,2.6)),ut[5]&&Tt("*ram",Math.min(3,Math.ceil(ut[5]/8)),1,3.2),ut[6]&&Tt("*cat",Math.min(3,Math.ceil(ut[6]/8)),1,3.2),B.k==="ret"&&B.r&&t.sum(B.r)>0&&(Vt+=.6,Tt("*yuk",t.sum(B.r)>1500?2:1,1,2.6)),K.length||Tt("cav",1,1,1),K}let Mt=(B,J)=>{let rt=new bn,it=[],K=[],ut=[],pt=Math.ceil((B.son-B.bas)/1.1);for(let Tt=0;Tt<=pt;Tt++){let le=B.bas+(B.son-B.bas)*Tt/pt,[pe,ie,wt]=B.at(le),Zt=Math.cos(wt)*.5,re=-Math.sin(wt)*.5;for(let Yt of[-1,1]){let Nt=pe+Zt*Yt,he=ie+re*Yt;it.push(Nt,W(Nt,he)+.22,he),K.push(Yt*.5+.5,le)}if(Tt){let Yt=Tt*2;ut.push(Yt-2,Yt-1,Yt,Yt-1,Yt+1,Yt)}}rt.setAttribute("position",new Je(it,3)),rt.setAttribute("uv",new Je(K,2)),rt.setIndex(ut);let Vt=new Xe(rt,f.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT,uB; uniform vec3 uC; void main(){ float k=step(uB,vU.y); float f=fract((vU.y-abs(vU.x-.5)*1.3)*.5-uT*.6); float a=smoothstep(.0,.08,f)*smoothstep(.55,.45,f); float e=smoothstep(.5,.38,abs(vU.x-.5)); gl_FragColor=vec4(uC,mix(.13*e,a*.85+.2*e,k));
#include <colorspace_fragment>
}`,{uT:_e.time,uC:{value:new Gt(J)},uB:{value:0}},{side:en,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return Vt.renderOrder=2,Vt.frustumCulled=!1,u.add(Vt),Vt},Jt=(B,J)=>"atk raid sco boss".includes(B.k)?J?"#ff9b3d":"#ff3b2a":B.k==="trd"?"#7be04a":B.k==="ret"?"#ffe27a":B.k==="set"?"#e9f3ff":"#6fc6ff";function vt(){let B=Date.now(),J=new Set;for(let rt of e.moves()){let it=e.V[rt.to],K=rt.o===e.uid,ut=it&&it.o===e.uid;if(!K&&!ut&&e.rel(rt.o)!=="ally")continue;J.add(rt.id);let pt=tt.get(rt.id);if(!pt){let Vt=Dt(rt.from,rt.to);pt={m:rt,y:Vt,L:_t(rt),ser:Mt(Vt,Jt(rt,K)),me:K},tt.set(rt.id,pt)}pt.m=rt}for(let[rt,it]of tt)J.has(rt)||(u.remove(it.ser),it.ser.geometry.dispose(),it.ser.material.dispose(),tt.delete(rt),"atk raid boss".includes(it.m.k)&&B-it.m.arr<9e3&&qt(it.m.to))}let Bt=[],qt=B=>{let[J,rt]=t.xy(B);Bt.push({x:hn(J,rt),z:un(rt),t:0})},ft=null;function Se(){let B=e.boss&&e.boss(),J=B&&!B.dead?B.k:null;if(ft&&(ft.key!==J||ft.ty!==B.ty)&&(ft.K&&(u.remove(ft.K.mesh),ft.K.mesh.geometry.dispose()),ft=null),J&&!ft){let[rt,it]=t.xy(J),K=hn(rt,it),ut=un(it);ft={key:J,ty:B.ty,x:K,z:ut,y:Math.max(0,O(K,ut)),a:.2,k:"dur",t:0,k0:"dur",t0:0,bl:0,next:4};let pt=ft;Vr("bos"+B.ty+".bin?v="+r).then(Vt=>{ft===pt&&(pt.K=new Ls(Vt,{max:1,...Wh[B.ty]}),u.add(pt.K.mesh))}).catch(Vt=>console.error(Vt))}}let Oe=new cl(u,f.smat,s?520:300),Y={x:0,z:0,d:90,a:0,p:.8,tx:0,tz:0,td:90,ta:0,tp:.8},zt=x*Nn+4,Ut=x*Ri+4,ae=()=>{Y.td=Cn(Y.td,26,165),Y.tx=Cn(Y.tx,-zt,zt),Y.tz=Cn(Y.tz,-Ut,Ut),Y.tp=Cn(Y.tp,.55,1.3)},Qt=0,Ne=0,Be=0,xn=0,cn=null,yn=0,dn=new Map,Kn=(B,J)=>{let rt=2*Math.tan(d.fov*Math.PI/360)*Y.d/h.clientHeight,it=-B*rt,K=-J*rt/Math.sin(Y.p),ut=Math.sin(Y.a),pt=Math.cos(Y.a);return[it*pt+K*ut,-it*ut+K*pt]};h.addEventListener("pointerdown",B=>{if(Qt){try{h.setPointerCapture(B.pointerId)}catch{}dn.set(B.pointerId,[B.clientX,B.clientY]),dn.size===1&&(Ne=0),Be=xn=0,cn=null}}),h.addEventListener("pointermove",B=>{let J=dn.get(B.pointerId);if(!J||!Qt)return;let rt=[B.clientX,B.clientY];if(dn.size===1){let it=rt[0]-J[0],K=rt[1]-J[1];if(Ne+=Math.abs(it)+Math.abs(K),Ne<7)return;if(yn||(yn=1,o&&o("moved")),B.buttons===2||B.shiftKey)Y.ta-=it*.006,Y.tp+=K*.004;else{let[ut,pt]=Kn(it,K);Y.tx+=ut,Y.tz+=pt,Y.x+=ut,Y.z+=pt,Be=ut,xn=pt}}else{Ne=99;let it=[...dn.entries()].find(([ie])=>ie!==B.pointerId)[1],K=Math.hypot(J[0]-it[0],J[1]-it[1]),ut=Math.hypot(rt[0]-it[0],rt[1]-it[1]),pt=Math.atan2(J[1]-it[1],J[0]-it[0]),Vt=Math.atan2(rt[1]-it[1],rt[0]-it[0]);K>8&&ut>8&&(Y.td*=K/ut);let Tt=Vt-pt;Tt>3&&(Tt-=ir),Tt<-3&&(Tt+=ir),Y.ta+=Tt;let[le,pe]=Kn((rt[0]-J[0])/2,(rt[1]-J[1])/2);Y.tx+=le,Y.tz+=pe}dn.set(B.pointerId,rt),ae()});let On=vi(0,0,0),Ki=(B,J,rt)=>(On.set(B,J,rt).project(d),[(On.x*.5+.5)*h.clientWidth,(-On.y*.5+.5)*h.clientHeight,On.z]),Xr=new ga,qr=new we,qa=(B,J)=>{qr.set(B/h.clientWidth*2-1,1-J/h.clientHeight*2),Xr.setFromCamera(qr,d);let rt=Xr.ray.origin,it=Xr.ray.direction;if(it.y>-.02)return null;let K=0,ut=0;for(let pt=0;pt<4;pt++)ut=(K-rt.y)/it.y,K=Math.max(0,W(rt.x+it.x*ut,rt.z+it.z*ut));return[rt.x+it.x*ut,rt.z+it.z*ut]},Ya=B=>{if(dn.has(B.pointerId)){if(dn.delete(B.pointerId),dn.size||(yn=0),Qt&&B.type==="pointerup"&&Ne<7&&!dn.size){let J=h.getBoundingClientRect(),rt=B.clientX-J.left,it=B.clientY-J.top,K=null;if(ft){let ut=Ki(ft.x,ft.y+3.5,ft.z),pt=Ki(ft.x+4*Math.cos(Y.a),ft.y+3.5,ft.z-4*Math.sin(Y.a));Math.hypot(rt-ut[0],(it-ut[1])*.8)<Math.max(26,Math.hypot(pt[0]-ut[0],pt[1]-ut[1]))&&(K=ft.key)}if(!K){let ut=qa(rt,it);if(ut){let[pt,Vt]=Xt(...ut);t.inW(pt,Vt)&&(K=t.id(pt,Vt))}}K&&a(K)}dn.size&&(Ne=99)}};h.addEventListener("pointerup",Ya),h.addEventListener("pointercancel",Ya),h.addEventListener("wheel",B=>{Qt&&(Y.td*=Math.exp(B.deltaY*.0012),ae())},{passive:!0});let Yr=()=>{let B=h.clientWidth,J=h.clientHeight;!B||!J||(d.aspect=B/J,d.fov=B<J?34:28,d.updateProjectionMatrix())};new ResizeObserver(()=>Qt&&Yr()).observe(h),Yr();let Ka=()=>{let B=_e.night.value,J=new Gt("#c9dde6").lerp(new Gt("#142240"),B);u.background.copy(J),u.fog.color.copy(J),Ns.fg.value.copy(J),f.WU.fg.value.copy(J),f.WU.w0.value.set("#1f7a9c"),f.WU.w1.value.set("#5cc0c8"),g.color.set("#fff0d2").lerp(new Gt("#7fa4ff"),B),g.intensity=3.1*(1-B)+1.7*B,_.intensity=1.75*(1-B)+1.35*B,_.color.set("#d2e8ff").lerp(new Gt("#5a76c8"),B),_.groundColor.set("#a09a62").lerp(new Gt("#28305a"),B),y.intensity=.45*(1-B)+.05*B},sr=-1,A=0,V=0,lt=0,nt=0,st=0,Ft=new Ae,ne=new on,Ot=vi(0,1,0),Kt=vi(1,1,1),fe=vi(0,0,0),ve=(B,J)=>{let rt=Math.hypot(B-Y.x,J-Y.z),it=Y.d*.75+12;return rt>it?0:(1-(rt/it)**2)*Cn(1.25-Y.d/170,.25,1)};function De(B,J,rt){let it=c?c():0;if(Math.abs(it-_e.night.value)>.002&&(_e.night.value+=(it-_e.night.value)*Math.min(1,B*2.2)),Math.abs(sr-_e.night.value)>.004&&(sr=_e.night.value,Ka()),li.uT.value=rt,li.uN.value=_e.night.value,cn){cn.t+=B/cn.s;let yt=Math.min(1,cn.t),oe=yt*yt*(3-2*yt);Y.tx=Y.x=Yi(cn.x0,cn.x1,oe),Y.tz=Y.z=Yi(cn.z0,cn.z1,oe),yt>=1&&(cn=null)}else dn.size||(Y.tx+=Be,Y.tz+=xn,Be*=.92,xn*=.92);ae();let K=1-Math.exp(-B*10);for(let yt of["x","z","d","a","p"])Y[yt]+=(Y["t"+yt]-Y[yt])*K;let ut=Yi(1.12,.78,En(120,30,Y.d)),pt=Math.min(Y.p,1.3),Vt=Math.cos(pt)*Y.d,Tt=Math.max(0,W(Y.x,Y.z))*.4+.6;d.position.set(Y.x+Math.sin(Y.a)*Vt,Tt+Math.sin(pt)*Y.d,Y.z+Math.cos(Y.a)*Vt),d.lookAt(Y.x,Tt,Y.z),d.updateMatrixWorld(),(A-=B)<0&&(A=.35,Lt(),vt(),Se(),T(),P()),Ue(0);for(let yt in dt)dt[yt].bas();let le={},pe=Date.now(),ie=0;for(let yt of tt.values()){let oe=Cn((pe-yt.m.dep)/Math.max(1,yt.m.arr-yt.m.dep),0,1),ge=Yi(yt.y.bas,yt.y.son,oe);yt.ser.material.uniforms.uB.value=ge;let de=yt.y.at(ge);if(yt.px=de[0],yt.pz=de[1],!(Math.abs(de[0]-Y.x)+Math.abs(de[1]-Y.z)>Y.d*1.3+30)){ie=Math.max(ie,ve(de[0],de[1])*(yt.me?.5:.35));for(let Te of yt.L){let[Bn,Xn,ui]=yt.y.at(ge-Te.b),Ii=Bn+Math.cos(ui)*Te.w,Zi=Xn-Math.sin(ui)*Te.w,cs=W(Ii,Zi);Te.a==null&&(Te.a=ui);let Os=ui-Te.a;if(Os=Math.atan2(Math.sin(Os),Math.cos(Os)),Te.a+=Os*Math.min(1,B*5),Te.t+=B,Te.tp[0]==="*"){let Bs=Te.tp.slice(1),rr=C(Bs);rr.material=U;let $h=le[Bs]=le[Bs]||0;$h<40&&(rr.setMatrixAt($h,Ft.compose(fe.set(Ii,cs,Zi),ne.setFromAxisAngle(Ot,Te.a),Kt.setScalar(.8))),le[Bs]++);continue}let Za=$(Te.tr,Te.tp);Za&&Za.ekle(Ii,cs,Zi,Te.a,Te.s,"yur",Te.t*1.1,"yur",0,0,[Te.c.r,Te.c.g,Te.c.b],0)}if(Math.random()<B*5){let Te=yt.L[Math.random()*yt.L.length|0],[Bn,Xn]=yt.y.at(ge-Te.b);Oe.at(Bn+hi(.6),W(Bn,Xn)+.2,Xn+hi(.6),hi(.4),.5,hi(.4),.4,1.4,1.3,k(Bn,Xn)[4]>.5?nr.kar:nr.toz,.28,0,0,1)}}}for(let yt in ht)ht[yt].count=le[yt]||0,le[yt]&&(ht[yt].instanceMatrix.needsUpdate=!0);for(let yt in dt)dt[yt].son();for(let yt=Bt.length-1;yt>=0;yt--){let oe=Bt[yt];if(oe.t+=B,oe.t>4){Bt.splice(yt,1);continue}if(Math.random()<B*40){let ge=Math.random()*ir,de=4+Math.random()*3;Oe.at(oe.x+Math.sin(ge)*de,.8,oe.z+Math.cos(ge)*de,hi(2),1.5,hi(2),.8,2.6,1,Math.random()<.3?nr.ates:nr.toz,.5,Math.random()<.3?.7:0,0,1.5)}Math.random()<B*5&&Tn.cal("kilic"+(Math.random()*3|0),ve(oe.x,oe.z)*.5)}if(ft&&ft.K){let yt=ft.K,oe=yt.sure(ft.k),ge=ft.t/oe;ft.t+=B,ft.t0+=B,ft.bl=Math.max(0,ft.bl-B/.28);let de=ft.t/oe;ft.k==="ulu"&&de>.12&&ge<=.12&&Tn.cal("kuk"+ft.ty,ve(ft.x,ft.z)*.8);let je=Te=>{ft.k0=ft.k,ft.t0=ft.t,ft.bl=1,ft.k=Te,ft.t=0};ft.k!=="dur"&&de>=1&&je("dur"),ft.k==="dur"&&(ft.next-=B)<0&&(je(Math.random()<.55?"ulu":"sal"),ft.next=7+Math.random()*8),yt.bas(),yt.ekle(ft.x,ft.y-(ft.ty===4?.2:0),ft.z,ft.a,1.02,ft.k,ft.t,ft.k0,ft.t0,ft.bl,null,0),yt.son()}for(let yt of We.values())for(let[oe,ge,de]of yt.sp)oe.rotateOnAxis(ge,de*B);if((V-=B)<0){V=.07;for(let yt of We.values())if(yt.ates.length&&Math.abs(yt.X-Y.x)+Math.abs(yt.Z-Y.z)<Y.d*.9)for(let oe of yt.ates.slice(0,3))Oe.at(yt.X+oe[0]*yt.s+hi(.1),yt.y+oe[1]*yt.s,yt.Z+oe[2]*yt.s+hi(.1),hi(.2),1.3,hi(.2),.4*(oe[3]||1),.1,.5,nr.ates,.8,.85,-.5,.5)}let wt=k(Y.x,Y.z),Zt=wt[4],re=wt[5];for(lt+=B*(Zt>.5?26:0);lt>1;){lt--;let yt=Y.d*.42;Oe.at(Y.x+hi(yt),7+Math.random()*7,Y.z+hi(yt),1.2+hi(.6),-3,.6,.18,.18,4,nr.kar,.95,0,0,0)}if(Oe.kare(B),(nt-=B)<0){nt=.25;let yt=_e.night.value;Tn.dongu("d_ordu",ie),Tn.dongu("d_ruzgar",Cn(.1+Zt*.35+re*.18+(Y.d-90)*.002,.05,.5)),Tn.dongu("d_kus",(1-Zt)*(1-re*.7)*(1-yt)*.3),Tn.dongu("d_gece",(1-Zt)*yt*.3)}let Yt=Cn(Y.d*.62,24,78),Nt=Yt*2/M*4,he=Math.round(Y.x/Nt)*Nt,Re=Math.round(Y.z/Nt)*Nt,Pe=g.shadow.camera;Math.abs(Pe.right-Yt)>2&&(Pe.left=-Yt,Pe.right=Yt,Pe.top=Yt,Pe.bottom=-Yt,Pe.near=10,Pe.far=260,Pe.updateProjectionMatrix()),g.target.position.set(he,0,Re),g.position.set(he,0,Re).addScaledVector(bd,130),Wn.uSD.value.copy(bd).transformDirection(d.matrixWorldInverse),li.uSD.value.copy(Wn.uSD.value),l.render(u,d),st=J}let se=0,Ee={kare:De,C:Y,scr:Ki,lim:ae,secim:xt,altigen:Xt,yer:O,zem:W,MV:tt,YP:We,sc:u,cam:d,isik:Ka,toz:Oe,merkez:()=>Xt(Y.x,Y.z),bosss:()=>ft,git(B,J,rt=1){let[it,K]=t.xy(B);if(Be=xn=0,cn=null,Y.tx=hn(it,K),Y.tz=un(K)+1,J&&(Y.td=J),ae(),rt)for(let ut of["x","z","d"])Y[ut]=Y["t"+ut]},suz(B,J){cn={x0:Y.x,z0:Y.z,x1:B,z1:J,t:0,s:.75}},goster(B){Qt=B,dn.clear(),Be=xn=0,B?(se=_e.snow.value,_e.snow.value=0,l.shadowMap.autoUpdate=!0,sr=-1,Yr(),n.alt(Ee)):(_e.snow.value=se,Tn.dongu("d_ordu",0),n.alt(null))},hazirla(B){return Ue(B)}};return Ee}var _i=window.E,rn=window.G,qe=window.VillageView,fn=window.MapView,Xa=window.Anim,ks=window.MapGL,Wa={vi:qe.init,mi:fn.init,gi:ks.init},ll=Xa.gs==="d"||Xa.q>1?0:1,hl=Object.assign(document.createElement("canvas"),{id:"g3",className:"sc"}),Fs=document.getElementById("app"),jh=n=>document.getElementById(n);Fs.insertBefore(hl,Fs.firstChild);var Jh=document.createElement("style");Jh.textContent="#g3{position:absolute;inset:0;width:100%;height:100%;touch-action:none;background:#8fb0bf}#cv,#cm,#cgl,#cmg{pointer-events:none!important}#cgl,#cmg,#lt{display:none!important}#yuk3{position:absolute;inset:0;z-index:9;display:grid;place-items:center;background:#22313a;color:#ffe9b8;font:700 22px/1.3 Grenze,Georgia,serif;text-align:center;transition:opacity .6s}#yuk3.g{opacity:0;pointer-events:none}#yuk3 i{display:block;width:44px;height:44px;margin:0 auto 14px;border-radius:50%;border:4px solid #ffe9b833;border-top-color:#ffd257;animation:yk3 1s linear infinite}@keyframes yk3{to{transform:rotate(1turn)}}";document.head.append(Jh);var ul=!0;try{let n=document.createElement("canvas").getContext("webgl2");if(!n)ul=!1;else{let t=n.getExtension("WEBGL_lose_context");t&&t.loseContext()}}catch{ul=!1}var te=window.R3={K:null,D:null,hata:null,q:ll,ek:[],canvas:hl,VER:qi},wd=ul?md("",ll):Promise.reject(new Error("webgl2 yok"));wd.catch(n=>{te.hata=n,console.warn("3D a\xE7\u0131lamad\u0131",n)});if(ul){ks.init=()=>{ks.ok=!1};let n=document.createElement("div");n.id="yuk3",n.innerHTML="<div><i></i>D\xFCnya kuruluyor\u2026</div>";let t=()=>{n.classList.add("g"),setTimeout(()=>n.remove(),700)},e=F=>{let mt=Xa.dpr([2.5,1.5,2][Xa.q]||2),P=F.clientWidth,H=F.clientHeight,q=Math.round(P*mt),At=Math.round(H*mt);(F.width!==q||F.height!==At)&&(F.width=q,F.height=At);let gt=F.getContext("2d");return gt.setTransform(mt,0,0,mt,0,0),gt.clearRect(0,0,P,H),[P,H,gt]},i=()=>rn.V[rn.cur],s=F=>{let mt=i();return mt&&_i.lv(mt,F)||0},r=()=>window.Day.now().n,a=30,o=0,c=0,l=1;Xa.pace=()=>{};let f=()=>{let F=performance.now(),mt=F-c;if(c=F,!(mt>300||mt<5)&&(a+=(mt-a)*.06,++o>70&&a>48&&l>.5)){l=l>.8?.75:.5,o=0,a=34;let P=te.K.re;P.setPixelRatio(Math.max(.75,P.getPixelRatio()*.75)),te.K.size(),l<=.5&&(P.shadowMap.enabled=!1)}},h=null,u=null,d=null,m=0,x=-1,p=-1,g={},_=0;Object.assign(qe,{burst:{},ub:{},bq:{},hs:{}}),fn.gl={},fn.bst={},qe.init=function(F,mt){h=F,u=mt,Fs.append(n);let P;qe.cam={get z(){return te.K?95/te.K.C.td:1},set z(H){te.K&&(te.K.C.td=95/H,te.K.lim())},x:0,y:0,min:()=>1,fix(){},glide(){}},wd.then(()=>{te.K=vd(hl,{q:ll,tr:i()?i().tr:0,lv:s,elle:1,tap:H=>{H&&(d=H,m=performance.now(),u(H))}}),p=rn.cur,x=i()?i().tr:0,te.K.C.d=150;for(let H of te.ek)H(te.K);requestAnimationFrame(()=>requestAnimationFrame(t))}).catch(H=>{te.hata=H,t(),console.error(H),y()})};let y=()=>{Jh.remove(),hl.remove(),qe.init=Wa.vi,fn.init=Wa.mi,ks.init=Wa.gi,qe.draw=fn.draw=()=>{},Wa.vi(jh("cv"),u),Wa.mi(jh("cm"),R),ks.init(jh("cmg"))};qe.focus=F=>{te.K&&An[F]&&(te.K.focus(F,F==="main"?60:48),d=F,m=performance.now())},qe.reset=()=>{if(te.K){let F=te.K.C;F.tx=1,F.tz=7,F.td=95,te.K.lim()}};let M=F=>{let[mt,P,H]=An[F],q=te.K.C;return[mt+Math.sin(q.a)*H*.82,.3,P+Math.cos(q.a)*H*.82]};qe.screen=F=>{if(!te.K||!te.K.S[F])return[Fs.clientWidth/2,Fs.clientHeight/2];if(F==="wall")return te.K.scr(0,4,38);let[mt,P]=An[F];return te.K.scr(mt,Math.min(te.K.S[F].top,8)*.4,P)};let w=(F,mt,P,H,q,At,gt,Et)=>{let ee=12.5*Et;F.save(),F.translate(mt,P),F.beginPath(),F.arc(0,0,ee+1.8,0,7),F.fillStyle="#2a1a10",F.fill(),F.beginPath(),F.arc(0,0,ee,0,7),F.fillStyle=q?"#4b7a34":"#5b4028",F.fill(),F.lineWidth=1.6,F.strokeStyle=q?"#d9ec9a":"#c9a066",F.stroke(),At&&(F.beginPath(),F.arc(0,0,ee+.4,-Math.PI/2,-Math.PI/2+6.283*Math.min(1,(Date.now()-At.b)/(At.e-At.b))),F.strokeStyle="#ffd257",F.lineWidth=3,F.stroke()),F.fillStyle="#fff4d8",F.font=`700 ${13*Et}px "Roboto Condensed",sans-serif`,F.textAlign="center",F.textBaseline="middle",F.fillText(H||"+",0,.8),F.restore()},b=F=>{let mt=Math.max(0,Math.ceil(F/1e3)),P=mt/3600|0,H=mt%3600/60|0;return mt%=60,(P?P+":"+String(H).padStart(2,"0"):H)+":"+String(mt).padStart(2,"0")},v=(F,mt,P,H,q,At="#fff4d8")=>{F.font=`700 ${q}px "Roboto Condensed",sans-serif`,F.textAlign="center",F.textBaseline="middle",F.lineJoin="round",F.lineWidth=q*.3,F.strokeStyle="rgba(24,12,4,.85)",F.strokeText(mt,P,H),F.fillStyle=At,F.fillText(mt,P,H)};qe.draw=function(F){let[mt,P,H]=e(h),q=te.K,At=i();if(!q||!At)return;if(te.D&&te.acik==="map"&&te.D.goster(0),te.acik="koy",qe.done||(qe.done=1,qe.reset()),p!==rn.cur||x!==At.tr){p=rn.cur,x=At.tr;for(let Xt in g)q.insa(Xt,0);g={},q.yeni(At.tr),q.C.d=140}let gt=r(),[Et,ee]=_i.xy(rn.cur),Pt=ks.bio(Et,ee,rn.W.seed);q.set({lv:s,night:gt,snow:Pt[0]>.5?1:0});let $t={},Ht=Date.now();(At.q||[]).forEach(Xt=>$t[Xt.s]=$t[Xt.s]||Xt);for(let Xt in q.S){let ce=!!($t[Xt]&&$t[Xt].b<=Ht);ce!==!!g[Xt]&&(g[Xt]=ce,q.insa(Xt,ce))}f(),q.kare(performance.now());let Ct=F/1e3,Wt=performance.now();for(let Xt in qe.bq)qe.burst[Xt]=Wt,delete qe.bq[Xt];for(let Xt in qe.ub)Wt-qe.ub[Xt]<1500?qe.burst.barr=qe.ub[Xt]:delete qe.ub[Xt];let xe=Math.max(.86,Math.min(1.2,62/q.C.d+.32));for(let Xt in qe.burst){let ce=(Wt-qe.burst[Xt])/1900;if(ce<0)continue;if(ce>1||!q.S[Xt]){delete qe.burst[Xt];continue}let Ue=qe.screen(Xt),kt=900/q.C.d*(An[Xt]?An[Xt][2]:6)*.22,Ye=1-ce;H.save(),H.globalCompositeOperation="lighter";let gn=H.createRadialGradient(Ue[0],Ue[1],0,Ue[0],Ue[1],kt*2);gn.addColorStop(0,`rgba(255,220,120,${.6*Ye})`),gn.addColorStop(1,"rgba(255,170,50,0)"),H.fillStyle=gn,H.fillRect(Ue[0]-kt*2,Ue[1]-kt*2,kt*4,kt*4);for(let He=0;He<18;He++){let X=He*2.4,We=Math.min(1,ce*1.25),Le=Ue[0]+Math.cos(X)*kt*(.4+We*1.2),Ge=Ue[1]+Math.sin(X)*kt*.5-Math.sin(We*2.6)*kt*(1+He%4*.25),Lt=4.5*(1-We);H.fillStyle=`rgba(255,${210+He%3*18},130,${1-We})`,H.beginPath(),H.moveTo(Le,Ge-Lt*1.7),H.lineTo(Le+Lt*.6,Ge),H.lineTo(Le,Ge+Lt*1.7),H.lineTo(Le-Lt*.6,Ge),H.fill()}H.restore()}for(let Xt in q.S){if(!An[Xt]&&Xt!=="wall")continue;let ce=Xt==="wall"?q.scr(0,5.4,38):q.scr(...M(Xt));if(ce[2]>1||ce[0]<-30||ce[1]<40||ce[0]>mt+30||ce[1]>P)continue;let Ue=s(Xt),kt=qe.can&&qe.can[Xt],Ye=$t[Xt];w(H,ce[0],ce[1],Ue,kt,Ye&&Ye.b<=Ht?Ye:null,Ct,xe),Ye&&Ye.b<=Ht&&v(H,b(Ye.e-Ht),ce[0],ce[1]+21*xe,13.5*xe,"#ffe08a")}if(d&&Wt-m<420&&q.S[d]){let Xt=qe.screen(d),ce=(Wt-m)/420;H.strokeStyle=`rgba(255,236,160,${1-ce})`,H.lineWidth=3,H.beginPath(),H.ellipse(Xt[0],Xt[1],26+ce*26,14+ce*15,0,0,7),H.stroke()}if(qe.hint&&q.S[qe.hint]){let Xt=qe.hint,ce=Xt==="wall"?q.scr(0,8,38):q.scr(An[Xt][0],Math.min(q.S[Xt].top,11)+1,An[Xt][1]),Ue=ce[1]-8+Math.sin(Ct*5)*5;H.fillStyle="#ffd257",H.strokeStyle="#2a1a10",H.lineWidth=2,H.beginPath(),H.moveTo(ce[0],Ue+14),H.lineTo(ce[0]-12,Ue),H.lineTo(ce[0]-5,Ue),H.lineTo(ce[0]-5,Ue-14),H.lineTo(ce[0]+5,Ue-14),H.lineTo(ce[0]+5,Ue),H.lineTo(ce[0]+12,Ue),H.closePath(),H.fill(),H.stroke()}};let S=null,R=null,E=null,N=Math.sqrt(3)*40,z=48,k=132,O=F=>k/F;fn.init=function(F,mt){S=F,R=mt,fn.cam={get x(){return te.D?te.D.C.x/Nn*N:0},get y(){return te.D?te.D.C.z/Ri*z:0},set x(P){te.D&&(te.D.C.tx=te.D.C.x=P/N*Nn)},set y(P){te.D&&(te.D.C.tz=te.D.C.z=P/z*Ri)},get z(){return te.D?k/te.D.C.td:1.1},set z(P){te.D&&(te.D.C.td=k/P,te.D.lim())},min:()=>.55,max:3,fix(){},glide(){}}};let W=()=>{te.dp||!te.K||(te.dp=1,Fs.append(n),n.classList.remove("g"),setTimeout(()=>Sd(te.K,{E:_i,G:rn,q:ll,v:qi,bio:ks.bio,gun:r,sec:F=>{fn.sel=F,R(F)},isaret:()=>{fn.sel=null}}).then(F=>{te.D=F;let mt=E||[rn.cur,1.25];F.git(mt[0],O(mt[1]||1.25));for(let P=0;P<30&&F.hazirla(6);P++);E=null,t()}).catch(F=>{console.error(F),te.hata=F,te.dp=0,t()}),30))};fn.go=(F,mt)=>{fn.done=1,te.D?te.D.git(F,mt?O(mt):0):E=[F,mt||1.25],fn.sel=F},fn.glide=(F,mt)=>{if(!te.D){E=[F,1.2];return}let[P,H]=_i.xy(F),[q,At]=_i.xy(mt),gt=hn(P,H),Et=un(H),ee=hn(q,At)-gt,Pt=un(At)-Et,$t=Math.hypot(ee,Pt)||1,Ht=Math.min(.5,14/$t);te.D.suz(gt+ee*Ht,Et+Pt*Ht)},fn.screen=F=>{if(!te.D)return[Fs.clientWidth/2,Fs.clientHeight/2];let[mt,P]=_i.xy(F);return te.D.scr(hn(mt,P),1.5,un(P))},fn.center=()=>te.D?te.D.merkez():[0,0],fn.pick=(F,mt)=>te.D?te.D.altigen(F/N*Nn,mt/z*Ri):[0,0];let at={me:"#4fd0e0",ally:"#5fd36a",foe:"#ef4b3c",npc:"#b98a55"},D=_i.RAD,Q=null;fn.mini=F=>{let mt=2*D+1,P=4,H=rn.W.seed;F.width!==mt*P&&(F.width=F.height=mt*P);let q=F.getContext("2d");if(!Q){Q=document.createElement("canvas"),Q.width=Q.height=mt*P;let Et=Q.getContext("2d");Et.fillStyle="#2f8fae",Et.fillRect(0,0,mt*P,mt*P);for(let ee=D;ee>=-D;ee--)for(let Pt=-D;Pt<=D;Pt++){let $t=_i.tile(Pt,ee,H).k,Ht=ks.kind(Pt,ee,H),Ct=(Pt+D+.5*(ee&1))*P,Wt=(D-ee)*P;Et.fillStyle=$t==="lake"?"#2f8fae":$t==="mount"?{s:"#b8c4d2",d:"#a96f45",a:"#8d8372",g:"#87867c"}[Ht]:$t==="wood"?{s:"#7fa093",d:"#9d9a4d",a:"#c46f2a",g:"#3f7a30"}[Ht]:{s:"#eaf1f8",d:"#ecca86",a:"#dca94c",g:"#86b04a"}[Ht],Et.fillRect(Ct,Wt,P+.5,P+.5),($t==="npc"||$t==="oasis")&&(Et.fillStyle=$t==="npc"?"#7a2a1a":"#fff3a6",Et.fillRect(Ct+1,Wt+1,2,2))}}q.drawImage(Q,0,0);let At=(Et,ee,Pt,$t)=>{for(let[Ht,Ct]of[[Pt+1.5,"#1c120b"],[Pt,$t]])q.beginPath(),q.arc(Et,ee,Ht,0,7),q.fillStyle=Ct,q.fill()};for(let Et in rn.V){let ee=rn.V[Et];if(ee.o==="npc"||ee.kind!=="v")continue;let[Pt,$t]=_i.xy(Et);At((Pt+D+.5)*P,(D-$t+.5)*P,4,at[rn.rel(ee.o)])}let gt=rn.boss&&rn.boss();if(gt&&!gt.dead){let[Et,ee]=_i.xy(gt.k);At((Et+D+.5)*P,(D-ee+.5)*P,4,"#ff9b3d")}if(te.D){let Et=te.D.C,ee=P/Nn,Pt=P/Ri,$t=Et.x*ee+(D+.5)*P,Ht=Et.z*Pt+(D+.5)*P,Ct=Et.d*.56*S.clientWidth/S.clientHeight*ee,Wt=Et.d*.62*Pt;q.save(),q.translate($t,Ht),q.rotate(-Et.a);for(let[xe,Xt]of[[4,"rgba(0,0,0,.6)"],[2,"#fff"]])q.strokeStyle=Xt,q.lineWidth=xe,q.beginPath(),q.moveTo(-Ct*1.3,-Wt),q.lineTo(Ct*1.3,-Wt),q.lineTo(Ct*.85,Wt*.75),q.lineTo(-Ct*.85,Wt*.75),q.closePath(),q.stroke();q.restore()}};let j={me:["#1d7d95","#0f4d60","#e2fbff"],ally:["#3b8a3f","#1f5527","#e9ffe4"],foe:["#a83224","#661810","#ffeae2"],npc:["#7a5a38","#4a3320","#fff0d2"],war:["#d81f12","#5c0505","#ffe58a"],boss:["#8a2a10","#3a0d06","#ffdf9a"]},ot=(F,mt,P,H,q,At)=>{let[gt,Et,ee]=j[q];F.font=`700 ${At}px "Roboto Condensed",sans-serif`,F.textAlign="center",F.textBaseline="middle";let Pt=F.measureText(mt).width+At*1.3,$t=At*1.55,Ht=At*.5;F.beginPath(),F.moveTo(P-Pt/2-Ht,H-$t/2),F.lineTo(P+Pt/2+Ht,H-$t/2),F.lineTo(P+Pt/2,H),F.lineTo(P+Pt/2+Ht,H+$t/2),F.lineTo(P-Pt/2-Ht,H+$t/2),F.lineTo(P-Pt/2,H),F.closePath();let Ct=F.createLinearGradient(0,H-$t/2,0,H+$t/2);return Ct.addColorStop(0,gt),Ct.addColorStop(1,Et),F.lineJoin="round",F.lineWidth=At*.34,F.strokeStyle="rgba(20,10,4,.55)",F.stroke(),F.fillStyle=Ct,F.fill(),F.lineWidth=At*.1,F.strokeStyle="#e8c27a",F.stroke(),F.fillStyle=ee,F.fillText(mt,P,H+At*.06),Pt},bt=(F,mt,P,H,q)=>{let At=mt<4?["#7fb53c","#3f6f1c"]:mt<7?["#e6a52e","#96600f"]:["#d8432f","#7c160d"];F.beginPath(),F.moveTo(P-q,H-q*.95),F.quadraticCurveTo(P,H-q*1.35,P+q,H-q*.95),F.lineTo(P+q,H+q*.15),F.quadraticCurveTo(P+q*.8,H+q*.95,P,H+q*1.35),F.quadraticCurveTo(P-q*.8,H+q*.95,P-q,H+q*.15),F.closePath(),F.lineWidth=q*.5,F.strokeStyle="rgba(20,10,4,.6)",F.stroke();let gt=F.createLinearGradient(0,H-q,0,H+q);gt.addColorStop(0,At[0]),gt.addColorStop(1,At[1]),F.fillStyle=gt,F.fill(),F.lineWidth=q*.2,F.strokeStyle="#ffe3a6",F.stroke(),F.fillStyle="#fff",F.font=`700 ${q*1.45}px "Roboto Condensed",sans-serif`,F.textAlign="center",F.textBaseline="middle",F.fillText(mt,P,H+q*.08)};fn.draw=function(F){let[mt,P,H]=e(S);if(!te.K)return;if(!te.D)return W();let q=te.D;te.acik!=="map"&&(q.goster(1),te.acik="map"),fn.done||(fn.done=1,rn.cur&&fn.go(rn.cur,1.25),fn.sel=null),q.secim(fn.sel||null),f(),te.K.kare(performance.now());let At=q.C.d,gt=Math.max(.72,Math.min(1.15,78/At+.1)),Et=[];for(let[Ht,Ct]of q.YP){let Wt=q.scr(Ct.X,Ct.y,Ct.Z+6.6);if(Wt[2]>1||Wt[0]<-80||Wt[0]>mt+80||Wt[1]<30||Wt[1]>P+20)continue;let xe=rn.V[Ht];if(xe&&xe.kind==="v"){let Xt=rn.rel(xe.o);Et.push([Wt[1],()=>ot(H,xe.n,Wt[0],Wt[1],Xt==="foe"&&rn.warFoe&&rn.warFoe(xe.o)?"war":Xt,13*gt)])}else if(Ct.id[0]==="h"||Ct.id[0]==="f")xe&&xe.o&&xe.o!=="npc"&&Et.push([Wt[1],()=>{let Xt=rn.rel(xe.o);H.fillStyle={me:"#1f7f9a",ally:"#2f8a3d",foe:"#b3271c",npc:"#6a4a2c"}[Xt],H.strokeStyle="#ffe3a6",H.lineWidth=1.5,H.beginPath(),H.moveTo(Wt[0],Wt[1]-22*gt),H.lineTo(Wt[0]+17*gt,Wt[1]-16*gt),H.lineTo(Wt[0],Wt[1]-10*gt),H.closePath(),H.fill(),H.stroke(),H.beginPath(),H.moveTo(Wt[0],Wt[1]-24*gt),H.lineTo(Wt[0],Wt[1]),H.strokeStyle="#3a2616",H.lineWidth=2.4,H.stroke()}]);else if(At<168){let Xt=_i.tile(..._i.xy(Ht),rn.W.seed);Xt.L&&Et.push([Wt[1],()=>bt(H,Xt.L,Wt[0],Wt[1],9*gt)])}}let ee=rn.boss&&rn.boss(),Pt=q.bosss();if(ee&&Pt&&!ee.dead){let Ht=q.scr(Pt.x,Pt.y+9.4,Pt.z);Ht[2]<1&&Et.push([1e4,()=>{let Ct=84*gt,Wt=window.E.boss.N[ee.ty].n;ot(H,Wt,Ht[0],Ht[1],"boss",14*gt),H.fillStyle="#1c0f08d9",H.fillRect(Ht[0]-Ct/2-2,Ht[1]+13*gt,Ct+4,8*gt),H.fillStyle="#d8432f",H.fillRect(Ht[0]-Ct/2,Ht[1]+14.5*gt,Ct*Math.max(0,ee.hp/ee.mx),5*gt)}])}let $t=Date.now();for(let Ht of q.MV.values()){if(Ht.px==null)continue;let Ct=q.scr(Ht.px,q.zem(Ht.px,Ht.pz)+3.6,Ht.pz);if(Ct[2]>1||Ct[0]<-20||Ct[0]>mt+20||Ct[1]<40||Ct[1]>P)continue;let Wt=Ht.m,xe=!Ht.me&&rn.rel(Wt.o)!=="ally";Et.push([2e4,()=>v(H,(xe?"\u2694 ":"")+b(Wt.arr-$t),Ct[0],Ct[1],13*gt,xe?"#ff9a86":Wt.k==="ret"?"#ffe59a":Wt.k==="trd"?"#c6f0a6":"#ffffff")])}Et.sort((Ht,Ct)=>Ht[0]-Ct[0]).forEach(Ht=>Ht[1]())}}return Id(Xx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
