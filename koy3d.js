var Koy3D=(()=>{var ao=Object.defineProperty;var tu=Object.getOwnPropertyDescriptor;var eu=Object.getOwnPropertyNames;var nu=Object.prototype.hasOwnProperty;var iu=(n,t)=>{for(var e in t)ao(n,e,{get:t[e],enumerable:!0})},su=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of eu(t))!nu.call(n,s)&&s!==e&&ao(n,s,{get:()=>t[s],enumerable:!(i=tu(t,s))||i.enumerable});return n};var ru=n=>su(ao({},"__esModule",{value:!0}),n);var X0={};iu(X0,{SLOT:()=>vn,mount:()=>Zh});var vc=0,ko=1,yc=2;var xi=1,Mc=2,ji=3,ri=0,We=1,rn=2,vi=0,ai=1,Ds=2,Vo=3,Go=4,bc=5;var yi=100,Sc=101,wc=102,Tc=103,Ac=104,Ec=200,Rc=201,Cc=202,Ic=203,Ho=204,Wo=205,Pc=206,Lc=207,Dc=208,Nc=209,Uc=210,Fc=211,Oc=212,Bc=213,zc=214,Rr=0,Cr=1,Ir=2,ki=3,Pr=4,Lr=5,Dr=6,Nr=7,aa=0,kc=1,Vc=2,Cn=0,Xo=1,qo=2,Yo=3,Zo=4,Jo=5,$o=6,Ns=7;var jo=300,Hn=301,oi=302,Us=303,Fs=304,Ur=1e3,Sn=1001,Fr=1002,de=1003,oa=1004;var Ko=1005;var Ge=1006,Gc=1007;var Wn=1008;var Ye=1009,Qo=1010,tl=1011,Ki=1012,la=1013,gn=1014,Qe=1015,_n=1016,ca=1017,ha=1018,Mi=1020,el=35902,nl=35899,il=1021,sl=1022,xn=1023,Tn=1026,In=1027,ua=1028,fa=1029,li=1030,da=1031;var pa=1033,Os=33776,Bs=33777,zs=33778,ks=33779,ma=35840,ga=35841,_a=35842,xa=35843,va=36196,ya=37492,Ma=37496,ba=37488,Sa=37489,Vs=37490,wa=37491,Ta=37808,Aa=37809,Ea=37810,Ra=37811,Ca=37812,Ia=37813,Pa=37814,La=37815,Da=37816,Na=37817,Ua=37818,Fa=37819,Oa=37820,Ba=37821,za=36492,ka=36494,Va=36495,Ga=36283,Ha=36284,Gs=36285,Wa=36286;var us=2300,Or=2301,Ar=2302,Lo=2303,Do=2400,No=2401,Uo=2402;var Hc=3200;var Xa=0,Wc=1,Xn="",Ve="srgb",fs="srgb-linear",ds="linear",ee="srgb";var Er=7680;var Xc=519,qc=512,Yc=513,Zc=514,rl=515,Jc=516,$c=517,al=518,ol=519,jc=35044,ll=35048;var cl="300 es",en=2e3,Vi=2001;function au(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var ou={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ou.Float16Array=Float16Array);function lu(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ps(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kc(){let n=ps("canvas");return n.style.display="block",n}var Xl={},Gi=null;function hl(...n){let t="THREE."+n.shift();Gi?Gi("log",t,...n):console.log(t,...n)}function Qc(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ft(...n){n=Qc(n);let t="THREE."+n.shift();if(Gi)Gi("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Nt(...n){n=Qc(n);let t="THREE."+n.shift();if(Gi)Gi("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function wn(...n){let t=n.join(" ");t in Xl||(Xl[t]=!0,Ft(...n))}function th(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var eh={[Rr]:Rr,[Ir]:Dr,[Pr]:Pr,[ki]:Lr,[Cr]:Cr,[Dr]:Ir,[Nr]:Nr,[Lr]:ki},An=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oo=Math.PI/180,Br=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function Jt(n,t,e){return Math.max(t,Math.min(e,n))}function cu(n,t){return(n%t+t)%t}function lo(n,t,e){return(1-e)*n+e*t}function qa(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ul(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function uu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],m=i[s+3],u=r[a+0],g=r[a+1],f=r[a+2],x=r[a+3];if(m!==x||l!==u||c!==g||h!==f){let d=l*u+c*g+h*f+m*x;d<0&&(u=-u,g=-g,f=-f,x=-x,d=-d);let p=1-o;if(d<.9995){let v=Math.acos(d),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,l=l*p+u*o,c=c*p+g*o,h=h*p+f*o,m=m*p+x*o}else{l=l*p+u*o,c=c*p+g*o,h=h*p+f*o,m=m*p+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=v,c*=v,h*=v,m*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],m=r[a],u=r[a+1],g=r[a+2],f=r[a+3];return t[e]=o*f+h*m+l*g-c*u,t[e+1]=l*f+h*u+c*m-o*g,t[e+2]=c*f+h*g+o*u-l*m,t[e+3]=h*f-o*m-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),m=o(r/2),u=l(i/2),g=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*m+c*g*f,this._y=c*g*m-u*h*f,this._z=c*h*f+u*g*m,this._w=c*h*m-u*g*f;break;case"YXZ":this._x=u*h*m+c*g*f,this._y=c*g*m-u*h*f,this._z=c*h*f-u*g*m,this._w=c*h*m+u*g*f;break;case"ZXY":this._x=u*h*m-c*g*f,this._y=c*g*m+u*h*f,this._z=c*h*f+u*g*m,this._w=c*h*m-u*g*f;break;case"ZYX":this._x=u*h*m-c*g*f,this._y=c*g*m+u*h*f,this._z=c*h*f-u*g*m,this._w=c*h*m+u*g*f;break;case"YZX":this._x=u*h*m+c*g*f,this._y=c*g*m+u*h*f,this._z=c*h*f-u*g*m,this._w=c*h*m-u*g*f;break;case"XZY":this._x=u*h*m-c*g*f,this._y=c*g*m-u*h*f,this._z=c*h*f+u*g*m,this._w=c*h*m+u*g*f;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],u=i+o+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>m){let g=2*Math.sqrt(1+i-o-m);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>m){let g=2*Math.sqrt(1+o-i-m);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+m-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ql.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),m=2*(r*i-a*e);return this.x=e+l*c+a*m-o*h,this.y=i+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return co.copy(this).projectOnVector(t),this.sub(co)}reflect(t){return this.sub(co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},co=new H,ql=new Re,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],m=i[7],u=i[2],g=i[5],f=i[8],x=s[0],d=s[3],p=s[6],v=s[1],S=s[4],b=s[7],E=s[2],A=s[5],_=s[8];return r[0]=a*x+o*v+l*E,r[3]=a*d+o*S+l*A,r[6]=a*p+o*b+l*_,r[1]=c*x+h*v+m*E,r[4]=c*d+h*S+m*A,r[7]=c*p+h*b+m*_,r[2]=u*x+g*v+f*E,r[5]=u*d+g*S+f*A,r[8]=u*p+g*b+f*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,u=o*l-h*r,g=c*r-a*l,f=e*m+i*u+s*g;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=m*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=g*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ho.makeScale(t,e)),this}rotate(t){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ho.makeRotation(-t)),this}translate(t,e){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ho=new Ot,Yl=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zl=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fu(){let n={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ee&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?ds:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fs]:{primaries:t,whitePoint:i,transfer:ds,toXYZ:Yl,fromXYZ:Zl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:i,transfer:ee,toXYZ:Yl,fromXYZ:Zl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),n}var Zt=fu();function kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ti,zr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ti===void 0&&(Ti=ps("canvas")),Ti.width=t.width,Ti.height=t.height;let s=Ti.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ti}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ps("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(kn(e[i]/255)*255):e[i]=kn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},du=0,Hi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uo(s[a].image)):r.push(uo(s[a]))}else r=uo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function uo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var pu=0,fo=new H,He=class n extends An{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Sn,s=Sn,r=Ge,a=Wn,o=xn,l=Ye,c=n.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Hs(),this.name="",this.source=new Hi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fo).x}get height(){return this.source.getSize(fo).y}get depth(){return this.source.getSize(fo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ur:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case Fr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ur:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case Fr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=jo;He.DEFAULT_ANISOTROPY=1;var he=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],u=l[1],g=l[5],f=l[9],x=l[2],d=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-x)<.01&&Math.abs(f-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+x)<.1&&Math.abs(f+d)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(g+1)/2,E=(p+1)/2,A=(h+u)/4,_=(m+x)/4,T=(f+d)/4;return S>b&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=A/i,r=_/i):b>E?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=A/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=T/r),this.set(i,s,r,e),this}let v=Math.sqrt((d-f)*(d-f)+(m-x)*(m-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(d-f)/v,this.y=(m-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kr=class extends An{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new He({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends kr{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ms=class extends He{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=de,this.minFilter=de,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vr=class extends He{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=de,this.minFilter=de,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,m,u,g,f,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,m,u,g,f,x,d)}set(t,e,i,s,r,a,o,l,c,h,m,u,g,f,x,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=m,p[14]=u,p[3]=g,p[7]=f,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),a=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*m,f=o*h,x=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=g+f*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=f+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*m,f=c*h,x=c*m;e[0]=u+x*o,e[4]=f*o-g,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=g*o-f,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*m,f=c*h,x=c*m;e[0]=u-x*o,e[4]=-a*m,e[8]=f+g*o,e[1]=g+f*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*m,f=o*h,x=o*m;e[0]=l*h,e[4]=f*c-g,e[8]=u*c+x,e[1]=l*m,e[5]=x*c+u,e[9]=g*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=x-u*m,e[8]=f*m+g,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*m+f,e[10]=u-x*m}else if(t.order==="XZY"){let u=a*l,g=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=u*m+x,e[5]=a*h,e[9]=g*m-f,e[2]=f*m-g,e[6]=o*h,e[10]=x*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mu,t,gu)}lookAt(t,e,i){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Zn.crossVectors(i,Ze),Zn.lengthSq()===0&&(Math.abs(i.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Zn.crossVectors(i,Ze)),Zn.normalize(),tr.crossVectors(Ze,Zn),s[0]=Zn.x,s[4]=tr.x,s[8]=Ze.x,s[1]=Zn.y,s[5]=tr.y,s[9]=Ze.y,s[2]=Zn.z,s[6]=tr.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],m=i[5],u=i[9],g=i[13],f=i[2],x=i[6],d=i[10],p=i[14],v=i[3],S=i[7],b=i[11],E=i[15],A=s[0],_=s[4],T=s[8],I=s[12],R=s[1],N=s[5],O=s[9],L=s[13],V=s[2],Y=s[6],U=s[10],B=s[14],tt=s[3],Z=s[7],nt=s[11],pt=s[15];return r[0]=a*A+o*R+l*V+c*tt,r[4]=a*_+o*N+l*Y+c*Z,r[8]=a*T+o*O+l*U+c*nt,r[12]=a*I+o*L+l*B+c*pt,r[1]=h*A+m*R+u*V+g*tt,r[5]=h*_+m*N+u*Y+g*Z,r[9]=h*T+m*O+u*U+g*nt,r[13]=h*I+m*L+u*B+g*pt,r[2]=f*A+x*R+d*V+p*tt,r[6]=f*_+x*N+d*Y+p*Z,r[10]=f*T+x*O+d*U+p*nt,r[14]=f*I+x*L+d*B+p*pt,r[3]=v*A+S*R+b*V+E*tt,r[7]=v*_+S*N+b*Y+E*Z,r[11]=v*T+S*O+b*U+E*nt,r[15]=v*I+S*L+b*B+E*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],u=t[10],g=t[14],f=t[3],x=t[7],d=t[11],p=t[15],v=l*g-c*u,S=o*g-c*m,b=o*u-l*m,E=a*g-c*h,A=a*u-l*h,_=a*m-o*h;return e*(x*v-d*S+p*b)-i*(f*v-d*E+p*A)+s*(f*S-x*E+p*_)-r*(f*b-x*A+d*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],u=t[10],g=t[11],f=t[12],x=t[13],d=t[14],p=t[15],v=e*o-i*a,S=e*l-s*a,b=e*c-r*a,E=i*l-s*o,A=i*c-r*o,_=s*c-r*l,T=h*x-m*f,I=h*d-u*f,R=h*p-g*f,N=m*d-u*x,O=m*p-g*x,L=u*p-g*d,V=v*L-S*O+b*N+E*R-A*I+_*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/V;return t[0]=(o*L-l*O+c*N)*Y,t[1]=(s*O-i*L-r*N)*Y,t[2]=(x*_-d*A+p*E)*Y,t[3]=(u*A-m*_-g*E)*Y,t[4]=(l*R-a*L-c*I)*Y,t[5]=(e*L-s*R+r*I)*Y,t[6]=(d*b-f*_-p*S)*Y,t[7]=(h*_-u*b+g*S)*Y,t[8]=(a*O-o*R+c*T)*Y,t[9]=(i*R-e*O-r*T)*Y,t[10]=(f*A-x*b+p*v)*Y,t[11]=(m*b-h*A-g*v)*Y,t[12]=(o*I-a*N-l*T)*Y,t[13]=(e*N-i*I+s*T)*Y,t[14]=(x*S-f*E-d*v)*Y,t[15]=(h*E-m*S+u*v)*Y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,u=r*c,g=r*h,f=r*m,x=a*h,d=a*m,p=o*m,v=l*c,S=l*h,b=l*m,E=i.x,A=i.y,_=i.z;return s[0]=(1-(x+p))*E,s[1]=(g+b)*E,s[2]=(f-S)*E,s[3]=0,s[4]=(g-b)*A,s[5]=(1-(u+p))*A,s[6]=(d+v)*A,s[7]=0,s[8]=(f+S)*_,s[9]=(d-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ai.set(s[0],s[1],s[2]).length(),o=Ai.set(s[4],s[5],s[6]).length(),l=Ai.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hn.copy(this);let c=1/a,h=1/o,m=1/l;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=m,hn.elements[9]*=m,hn.elements[10]*=m,e.setFromRotationMatrix(hn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=en,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(i-s),u=(e+t)/(e-t),g=(i+s)/(i-s),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===en)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vi)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=en,l=!1){let c=this.elements,h=2/(e-t),m=2/(i-s),u=-(e+t)/(e-t),g=-(i+s)/(i-s),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===en)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vi)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ai=new H,hn=new $t,mu=new H(0,0,0),gu=new H(1,1,1),Zn=new H,tr=new H,Ze=new H,Jl=new $t,$l=new Re,mn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_u=0,jl=new H,Ei=new Re,Nn=new $t,er=new H,rs=new H,xu=new H,vu=new Re,Kl=new H(1,0,0),Ql=new H(0,1,0),tc=new H(0,0,1),ec={type:"added"},yu={type:"removed"},Ri={type:"childadded",child:null},po={type:"childremoved",child:null},mo=!0,go=!0,qe=class n extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new mn,i=new Re,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Ot}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=mo,this.matrixWorldAutoUpdate=go,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(Kl,t)}rotateY(t){return this.rotateOnAxis(Ql,t)}rotateZ(t){return this.rotateOnAxis(tc,t)}translateOnAxis(t,e){return jl.copy(t).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kl,t)}translateY(t){return this.translateOnAxis(Ql,t)}translateZ(t){return this.translateOnAxis(tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?er.copy(t):er.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(rs,er,this.up):Nn.lookAt(er,rs,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ec),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yu),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ec),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,t,xu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),u=a(t.skeletons),g=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),u.length>0&&(i.skeletons=u),g.length>0&&(i.animations=g),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go=t}};qe.DEFAULT_UP=new H(0,1,0);var zn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mu={type:"move"},Wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,i),p=this._getHandJoint(c,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),g=.02,f=.005;c.inputState.pinching&&u>g+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},fi={h:0,s:0,l:0};function _o(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var At=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Zt.workingColorSpace){if(t=cu(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=_o(a,r,t+1/3),this.g=_o(a,r,t),this.b=_o(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function i(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let i=nh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Zt.workingToColorSpace(Oe.copy(this),t),Math.round(Jt(Oe.r*255,0,255))*65536+Math.round(Jt(Oe.g*255,0,255))*256+Math.round(Jt(Oe.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(Oe.copy(this),e);let i=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ve){Zt.workingToColorSpace(Oe.copy(this),t);let e=Oe.r,i=Oe.g,s=Oe.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(un),this.setHSL(un.h+t,un.s+e,un.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(un),t.getHSL(fi),un.s===0&&(un.h=fi.h),fi.s===0&&(fi.h=un.h);let i=lo(un.h,fi.h,e),s=lo(un.s,fi.s,e),r=lo(un.l,fi.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new At;At.NAMES=nh;var _s=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xs=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fn=new H,Un=new H,xo=new H,Fn=new H,Ci=new H,Ii=new H,nc=new H,vo=new H,yo=new H,Mo=new H,bo=new he,So=new he,wo=new he,vs=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fn.subVectors(t,e),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){fn.subVectors(s,e),Un.subVectors(i,e),xo.subVectors(t,e);let a=fn.dot(fn),o=fn.dot(Un),l=fn.dot(xo),c=Un.dot(Un),h=Un.dot(xo),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-g-f,f,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return bo.setScalar(0),So.setScalar(0),wo.setScalar(0),bo.fromBufferAttribute(t,e),So.fromBufferAttribute(t,i),wo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bo,r.x),a.addScaledVector(So,r.y),a.addScaledVector(wo,r.z),a}static isFrontFacing(t,e,i,s){return fn.subVectors(i,e),Un.subVectors(t,e),fn.cross(Un).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),fn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ci.subVectors(s,i),Ii.subVectors(r,i),vo.subVectors(t,i);let l=Ci.dot(vo),c=Ii.dot(vo);if(l<=0&&c<=0)return e.copy(i);yo.subVectors(t,s);let h=Ci.dot(yo),m=Ii.dot(yo);if(h>=0&&m<=h)return e.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ci,a);Mo.subVectors(t,r);let g=Ci.dot(Mo),f=Ii.dot(Mo);if(f>=0&&g<=f)return e.copy(r);let x=g*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(Ii,o);let d=h*f-g*m;if(d<=0&&m-h>=0&&g-f>=0)return nc.subVectors(r,s),o=(m-h)/(m-h+(g-f)),e.copy(s).addScaledVector(nc,o);let p=1/(d+x+u);return a=x*p,o=u*p,e.copy(i).addScaledVector(Ci,a).addScaledVector(Ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},En=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nr.copy(i.boundingBox)),nr.applyMatrix4(t.matrixWorld),this.union(nr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(as),ir.subVectors(this.max,as),Pi.subVectors(t.a,as),Li.subVectors(t.b,as),Di.subVectors(t.c,as),!To(bu,Pi,Li,Di,ir)))return!1;Jn.subVectors(Li,Pi),$n.subVectors(Di,Li),di.subVectors(Pi,Di);let e=[0,-Jn.z,Jn.y,0,-$n.z,$n.y,0,-di.z,di.y,Jn.z,0,-Jn.x,$n.z,0,-$n.x,di.z,0,-di.x,-Jn.y,Jn.x,0,-$n.y,$n.x,0,-di.y,di.x,0];return To(e,Pi,Li,Di,ir)?(sr.crossVectors(Jn,$n),e=[sr.x,sr.y,sr.z],To(e,Pi,Li,Di,ir)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},On=[new H,new H,new H,new H,new H,new H,new H,new H],dn=new H,nr=new En,Pi=new H,Li=new H,Di=new H,Jn=new H,$n=new H,di=new H,as=new H,ir=new H,sr=new H,pi=new H,bu=[1,0,0,0,1,0,0,0,1];function To(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){pi.fromArray(n,r);let o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=i.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ve=new H,rr=new Vt,Su=0,$e=class extends An{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Su++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jc,this.updateRanges=[],this.gpuType=Qe,this.version=0,this._normalizationScale=t!==void 0?ul(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rr.fromBufferAttribute(this,e),rr.applyMatrix3(t),this.setXY(e,rr.x,rr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uu(t,this.array)}};var ys=class extends $e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ms=class extends $e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ye=class extends $e{constructor(t,e,i){super(new Float32Array(t),e,i)}},wu=new En,os=new H,Ao=new H,Kn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):wu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);let e=os.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(os,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(Ao)),this.expandByPoint(os.copy(t.center).sub(Ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tu=0,tn=new $t,Eo=new qe,Ni=new H,Je=new En,ls=new En,Mn=new H,ar=new H,or=new H,nn=class n extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(au(t)?Ms:ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,i){return tn.makeTranslation(t,e,i),this.applyMatrix4(tn),this}scale(t,e,i){return tn.makeScale(t,e,i),this.applyMatrix4(tn),this}lookAt(t){return Eo.lookAt(t),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(ar.addVectors(this.boundingBox.min,Je.min),or.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(ar),this.boundingBox.expandByPoint(or)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(ar.addVectors(Je.min,ls.min),or.addVectors(Je.max,ls.max),Je.expandByPoint(ar),Je.expandByPoint(or)):(Je.expandByPoint(ls.min),Je.expandByPoint(ls.max))}Je.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mn.fromBufferAttribute(o,c),l&&(Ni.fromBufferAttribute(t,c),Mn.add(Ni)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $e(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new H,l[I]=new H;let h=new H,m=new H,u=new H,g=new Vt,f=new Vt,x=new Vt,d=new H,p=new H;function v(I,R,N){c[I]=c[R]=c[N]=1,h.fromBufferAttribute(i,I),m.fromBufferAttribute(i,R),u.fromBufferAttribute(i,N),g.fromBufferAttribute(r,I),f.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),m.sub(h),u.sub(h),f.sub(g),x.sub(g);let O=1/(f.x*x.y-x.x*f.y);isFinite(O)&&(d.copy(m).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(O),p.copy(u).multiplyScalar(f.x).addScaledVector(m,-x.x).multiplyScalar(O),o[I].add(d),o[R].add(d),o[N].add(d),l[I].add(p),l[R].add(p),l[N].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,R=S.length;I<R;++I){let N=S[I],O=N.start,L=N.count;for(let V=O,Y=Math.min(t.count,O+L);V<Y;V+=3)v(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let b=new H,E=new H,A=new H,_=new H;function T(I){A.fromBufferAttribute(s,I),_.copy(A);let R=o[I];b.copy(R),b.sub(A.multiplyScalar(A.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),E.crossVectors(_,R);let O=E.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,O)}for(let I=0,R=i.count;I<R;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,g=i.count;u<g;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,m=new H;if(t)for(let u=0,g=t.count;u<g;u+=3){let f=t.getX(u+0),x=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,u=new c.constructor(l.length*h),g=0,f=0;for(let x=0,d=l.length;x<d;x++){o.isInterleavedBufferAttribute?g=l[x]*o.data.stride+o.offset:g=l[x]*h;for(let p=0;p<h;p++)u[f++]=c[g++]}return new $e(u,h,m)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let u=c[h],g=t(u,i);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let g=c[m];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,g=m.length;u<g;u++)h.push(m[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ro=new H,Au=new H,Eu=new Ot,pn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ro.subVectors(i,e).cross(Au.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ro),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Eu.getNormalMatrix(t),s=this.coplanarPoint(Ro).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ru=0,Qn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=ai,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Wo,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bn=new H,Co=new H,lr=new H,cr=new H,Gr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Co.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),cr.copy(this.origin).sub(Co);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lr),o=cr.dot(this.direction),l=-cr.dot(lr),c=cr.lengthSq(),h=Math.abs(1-a*a),m,u,g,f;if(h>0)if(m=a*l-o,u=a*o-l,f=r*h,m>=0)if(u>=-f)if(u<=f){let x=1/h;m*=x,u*=x,g=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u<=-f?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c):u<=f?(m=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Co).addScaledVector(lr,u),g}intersectSphere(t,e){if(t.radius<0)return null;Bn.subVectors(t.center,this.origin);let i=Bn.dot(this.direction),s=Bn.dot(Bn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(o=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,u=t.y-a.y,g=t.z-a.z,f=e.x-a.x,x=e.y-a.y,d=e.z-a.z,p=i.x-a.x,v=i.y-a.y,S=i.z-a.z,b=Math.abs(l),E=Math.abs(c),A=Math.abs(h),_,T,I,R,N,O,L,V,Y,U,B,tt;if(b>=E&&b>=A?(I=l,O=m,Y=f,tt=p,l>=0?(_=c,T=h,R=u,N=g,L=x,V=d,U=v,B=S):(_=h,T=c,R=g,N=u,L=d,V=x,U=S,B=v)):E>=A?(I=c,O=u,Y=x,tt=v,c>=0?(_=h,T=l,R=g,N=m,L=d,V=f,U=S,B=p):(_=l,T=h,R=m,N=g,L=f,V=d,U=p,B=S)):(I=h,O=g,Y=d,tt=S,h>=0?(_=l,T=c,R=m,N=u,L=f,V=x,U=p,B=v):(_=c,T=l,R=u,N=m,L=x,V=f,U=v,B=p)),I===0)return null;let Z=_/I,nt=T/I,pt=1/I,at=R-Z*O,Bt=N-nt*O,it=L-Z*Y,_t=V-nt*Y,bt=U-Z*tt,Rt=B-nt*tt,mt=bt*_t-Rt*it,Dt=at*Rt-Bt*bt,re=it*Bt-_t*at;if(s){if(mt<0||Dt<0||re<0)return null}else if((mt<0||Dt<0||re<0)&&(mt>0||Dt>0||re>0))return null;let It=mt+Dt+re;if(It===0)return null;let ft=pt*(mt*O+Dt*Y+re*tt);return(It>0?ft<0:ft>0)?null:this.at(ft/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hr=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ic=new $t,mi=new Gr,hr=new Kn,sc=new H,ur=new H,fr=new H,dr=new H,rc=new H,ac=new H,oc=new H,pr=new Vt,mr=new Vt,gr=new Vt,Io=new he,_r=new he,lc=new H,xr=new H,Se=class extends qe{constructor(t=new nn,e=new Hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){_r.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=l[c];m!==0&&(Io.fromBufferAttribute(a[c],e),o?_r.addScaledVector(Io,m):_r.addScaledVector(Io.sub(i),m))}i.add(_r)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere),hr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(hr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(hr,sc)===null||mi.origin.distanceToSquared(sc)>(t.far-t.near)**2))&&(ic.copy(r).invert(),mi.copy(t.ray).applyMatrix4(ic),!(i.boundingBox!==null&&mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let d=u[f],p=a[d.materialIndex],v=Math.max(d.start,g.start),S=Math.min(o.count,Math.min(d.start+d.count,g.start+g.count));for(let b=v,E=S;b<E;b+=3){let A=o.getX(b),_=o.getX(b+1),T=o.getX(b+2);s=vr(this,p,t,i,c,h,m,A,_,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let f=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let d=f,p=x;d<p;d+=3){let v=o.getX(d),S=o.getX(d+1),b=o.getX(d+2);s=vr(this,a,t,i,c,h,m,v,S,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let d=u[f],p=a[d.materialIndex],v=Math.max(d.start,g.start),S=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let b=v,E=S;b<E;b+=3){let A=b,_=b+1,T=b+2;s=vr(this,p,t,i,c,h,m,A,_,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let f=Math.max(0,g.start),x=Math.min(l.count,g.start+g.count);for(let d=f,p=x;d<p;d+=3){let v=d,S=d+1,b=d+2;s=vr(this,a,t,i,c,h,m,v,S,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Cu(n,t,e,i,s,r,a,o){let l;if(t.side===We?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ri,o),l===null)return null;xr.copy(o),xr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xr);return c<e.near||c>e.far?null:{distance:c,point:xr.clone(),object:n}}function vr(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ur),n.getVertexAttribute("position",l,fr),n.getVertexAttribute("position",c,dr);let h=Cu(n,t,e,i,ur,fr,dr,lc);if(h){let m=new H;vs.getBarycoord(lc,ur,fr,dr,m),s&&(n.getVertexAttribute("uv",o,pr),n.getVertexAttribute("uv",l,mr),n.getVertexAttribute("uv",c,gr),h.uv=new Vt().addScaledVector(pr,m.x).addScaledVector(mr,m.y).addScaledVector(gr,m.z)),r&&(n.getVertexAttribute("uv1",o,pr),n.getVertexAttribute("uv1",l,mr),n.getVertexAttribute("uv1",c,gr),h.uv1=new Vt().addScaledVector(pr,m.x).addScaledVector(mr,m.y).addScaledVector(gr,m.z)),a&&(n.getVertexAttribute("normal",o,rc),n.getVertexAttribute("normal",l,ac),n.getVertexAttribute("normal",c,oc),h.normal=new H().addScaledVector(rc,m.x).addScaledVector(ac,m.y).addScaledVector(oc,m.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};vs.getNormal(ur,fr,dr,u.normal),h.face=u,h.barycoord=m}return h}var bs=class extends He{constructor(t=null,e=1,i=1,s,r,a,o,l,c=de,h=de,m,u){super(null,a,o,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class extends $e{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ui=new $t,cc=new $t,yr=[],hc=new En,Iu=new $t,cs=new Se,hs=new Kn,_i=class extends Se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Iu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ui),hc.copy(t.boundingBox).applyMatrix4(Ui),this.boundingBox.union(hc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ui),hs.copy(t.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(i),t.ray.intersectsSphere(hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ui),cc.multiplyMatrices(i,Ui),cs.matrixWorld=cc,cs.raycast(t,yr);for(let a=0,o=yr.length;a<o;a++){let l=yr[a];l.instanceId=r,l.object=this,e.push(l)}yr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new bs(new Float32Array(s*this.count),s,this.count,ua,Qe));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gi=new Kn,Pu=new Vt(.5,.5),Mr=new H,ti=class{constructor(t=new pn,e=new pn,i=new pn,s=new pn,r=new pn,a=new pn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=en,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],g=r[7],f=r[8],x=r[9],d=r[10],p=r[11],v=r[12],S=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,g-h,p-f,E-v).normalize(),s[1].setComponents(c+a,g+h,p+f,E+v).normalize(),s[2].setComponents(c+o,g+m,p+x,E+S).normalize(),s[3].setComponents(c-o,g-m,p-x,E-S).normalize(),i)s[4].setComponents(l,u,d,b).normalize(),s[5].setComponents(c-l,g-u,p-d,E-b).normalize();else if(s[4].setComponents(c-l,g-u,p-d,E-b).normalize(),e===en)s[5].setComponents(c+l,g+u,p+d,E+b).normalize();else if(e===Vi)s[5].setComponents(l,u,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);let e=Pu.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uc=new $t,Wr=class n{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ti),i[s].setFromProjectionMatrix(uc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ti),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ss=class extends He{constructor(t=[],e=Hn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ws=class extends He{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vn=class extends He{constructor(t,e,i=gn,s,r,a,o=de,l=de,c,h=Tn,m=1){if(h!==Tn&&h!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ts=class extends Vn{constructor(t,e=gn,i=Hn,s,r,a=de,o=de,l,c=Tn){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},As=class extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xi=class n extends nn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],u=0,g=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,s,a,2),f("x","z","y",1,-1,t,i,-e,s,a,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(m,2));function f(x,d,p,v,S,b,E,A,_,T,I){let R=b/_,N=E/T,O=b/2,L=E/2,V=A/2,Y=_+1,U=T+1,B=0,tt=0,Z=new H;for(let nt=0;nt<U;nt++){let pt=nt*N-L;for(let at=0;at<Y;at++){let Bt=at*R-O;Z[x]=Bt*v,Z[d]=pt*S,Z[p]=V,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[d]=0,Z[p]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),m.push(at/_),m.push(1-nt/T),B+=1}}for(let nt=0;nt<T;nt++)for(let pt=0;pt<_;pt++){let at=u+pt+Y*nt,Bt=u+pt+Y*(nt+1),it=u+(pt+1)+Y*(nt+1),_t=u+(pt+1)+Y*nt;l.push(at,Bt,_t),l.push(Bt,it,_t),tt+=6}o.addGroup(g,tt,I),g+=tt,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xr=class n extends nn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new H,b=new H,E=new H;for(let A=0;A<e.length;A+=3)g(e[A+0],S),g(e[A+1],b),g(e[A+2],E),l(S,b,E,v)}function l(v,S,b,E){let A=E+1,_=[];for(let T=0;T<=A;T++){_[T]=[];let I=v.clone().lerp(b,T/A),R=S.clone().lerp(b,T/A),N=A-T;for(let O=0;O<=N;O++)O===0&&T===A?_[T][O]=I:_[T][O]=I.clone().lerp(R,O/N)}for(let T=0;T<A;T++)for(let I=0;I<2*(A-T)-1;I++){let R=Math.floor(I/2);I%2===0?(u(_[T][R+1]),u(_[T+1][R]),u(_[T][R])):(u(_[T][R+1]),u(_[T+1][R+1]),u(_[T+1][R]))}}function c(v){let S=new H;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(v),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function h(){let v=new H;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let b=d(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;a.push(b,1-E)}f(),m()}function m(){for(let v=0;v<a.length;v+=6){let S=a[v+0],b=a[v+2],E=a[v+4],A=Math.max(S,b,E),_=Math.min(S,b,E);A>.9&&_<.1&&(S<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function g(v,S){let b=v*3;S.x=t[b+0],S.y=t[b+1],S.z=t[b+2]}function f(){let v=new H,S=new H,b=new H,E=new H,A=new Vt,_=new Vt,T=new Vt;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),A.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),T.set(a[R+4],a[R+5]),E.copy(v).add(S).add(b).divideScalar(3);let N=d(E);x(A,R+0,v,N),x(_,R+2,S,N),x(T,R+4,b,N)}}function x(v,S,b,E){E<0&&v.x===1&&(a[S]=v.x-1),b.x===0&&b.z===0&&(a[S]=E/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Es=class n extends Xr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Gn=class n extends nn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,m=t/o,u=e/l,g=[],f=[],x=[],d=[];for(let p=0;p<h;p++){let v=p*u-a;for(let S=0;S<c;S++){let b=S*m-r;f.push(b,-v,0),x.push(0,0,1),d.push(S/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let S=v+c*p,b=v+c*(p+1),E=v+1+c*(p+1),A=v+1+c*p;g.push(S,b,A),g.push(b,E,A)}this.setIndex(g),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function bi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(fc(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(fc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ze(n){let t={};for(let e=0;e<n.length;e++){let i=bi(n[e]);for(let s in i)t[s]=i[s]}return t}function fc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Lu(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var ih={clone:bi,merge:ze},Du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Du,this.fragmentShader=Nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bi(t.uniforms),this.uniformsGroups=Lu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new At().setHex(s.value);break;case"v2":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new he().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qr=class extends sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ei=class extends Qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=aa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yr=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zr=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fi(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function br(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ni=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jr=class extends ni{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Do,endingEnd:Do}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case No:r=t,o=2*e-i;break;case Uo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case No:a=t,l=2*i-e;break;case Uo:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,f=(i-e)/(s-e),x=f*f,d=x*f,p=-u*d+2*u*x-u*f,v=(1+u)*d+(-1.5-2*u)*x+(-.5+u)*f+1,S=(-1-g)*d+(1.5+g)*x+.5*f,b=g*d-g*x;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+v*a[c+E]+S*a[l+E]+b*a[m+E];return r}},$r=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),m=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*h;return r}},jr=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kr=class extends ni{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let f=(i-e)/(s-e),x=1-f;for(let d=0;d!==o;++d)r[d]=a[c+d]*x+a[l+d]*f;return r}let u=o*2,g=t-1;for(let f=0;f!==o;++f){let x=a[c+f],d=a[l+f],p=g*u+f*2,v=m[p],S=m[p+1],b=t*u+f*2,E=h[b],A=h[b+1],_=Fu(i,e,v,E,s);r[f]=sh(_,x,S,A,d)}return r}};function sh(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Uu(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Fu(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=sh(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Uu(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ke=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fi(e,this.TimeBufferType),this.values=Fi(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fi(t.times,Array),values:Fi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),br(t.settings)&&(i.settings={inTangents:Fi(t.settings.inTangents,Array),outTangents:Fi(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $r(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Kr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case us:e=this.InterpolantFactoryMethodDiscrete;break;case Or:e=this.InterpolantFactoryMethodLinear;break;case Ar:e=this.InterpolantFactoryMethodSmooth;break;case Lo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return us;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Ar;case this.InterpolantFactoryMethodBezier:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;br(this.settings)&&(dc(this.settings.inTangents,t),dc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;br(this.settings)&&(pc(this.settings.inTangents,t),pc(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&lu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ar,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*i,u=m-i,g=m+i;for(let f=0;f!==i;++f){let x=e[m+f];if(x!==e[u+f]||x!==e[g+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*i,u=a*i;for(let g=0;g!==i;++g)e[u+g]=e[m+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,br(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function pc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ke.prototype.ValueTypeName="";Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=Or;var ii=class extends Ke{constructor(t,e,i){super(t,e,i)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=us;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends Ke{constructor(t,e,i,s){super(t,e,i,s)}};Qr.prototype.ValueTypeName="color";var ta=class extends Ke{constructor(t,e,i,s){super(t,e,i,s)}};ta.prototype.ValueTypeName="number";var ea=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Re.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rs=class extends Ke{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends Ke{constructor(t,e,i){super(t,e,i)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=us;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Ke{constructor(t,e,i,s){super(t,e,i,s)}};na.prototype.ValueTypeName="vector";var ia=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let g=c[m],f=c[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rh=new ia,sa=class{constructor(t){this.manager=t!==void 0?t:rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Cs=class extends qi{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Po=new $t,mc=new H,gc=new H,Is=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=Ye,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ti,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(mc),gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Po,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sr=new H,wr=new Re,bn=new H,Ps=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sr,wr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,wr,bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Sr,wr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,wr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},jn=new H,_c=new Vt,xc=new Vt,Be=class extends Ps{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,_c,xc),e.subVectors(xc,_c)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fo=class extends Is{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0}},Yi=class extends qi{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ls=class extends Ps{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Oo=class extends Is{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends qi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Oo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ji=class extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Oi=-90,Bi=1,$i=class extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Oi,Bi,t,e);s.layers=this.layers,this.add(s);let r=new Be(Oi,Bi,t,e);r.layers=this.layers,this.add(r);let a=new Be(Oi,Bi,t,e);a.layers=this.layers,this.add(a);let o=new Be(Oi,Bi,t,e);o.layers=this.layers,this.add(o);let l=new Be(Oi,Bi,t,e);l.layers=this.layers,this.add(l);let c=new Be(Oi,Bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===en)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vi)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,g),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},ra=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dl="\\[\\]\\.:\\/",Ou=new RegExp("["+dl+"]","g"),pl="[^"+dl+"]",Bu="[^"+dl.replace("\\.","")+"]",zu=/((?:WC+[\/:])*)/.source.replace("WC",pl),ku=/(WCOD+)?/.source.replace("WCOD",Bu),Vu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pl),Gu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pl),Hu=new RegExp("^"+zu+ku+Vu+Gu+"$"),Wu=["material","materials","bones","map"],Tr=["__proto__","constructor","prototype"],Bo=class{constructor(t,e,i){let s=i||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ou,"")}static parseTrackName(t){let e=Hu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Wu.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Tr.includes(i)||Tr.includes(e.objectIndex)||Tr.includes(s)||Tr.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Bo;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y0=new Float32Array(1);var zo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function ml(n,t,e,i){let s=Xu(i);switch(e){case il:return n*t;case ua:return n*t/s.components*s.byteLength;case fa:return n*t/s.components*s.byteLength;case li:return n*t*2/s.components*s.byteLength;case da:return n*t*2/s.components*s.byteLength;case sl:return n*t*3/s.components*s.byteLength;case xn:return n*t*4/s.components*s.byteLength;case pa:return n*t*4/s.components*s.byteLength;case Os:case Bs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zs:case ks:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ga:case xa:return Math.max(n,16)*Math.max(t,8)/4;case ma:case _a:return Math.max(n,8)*Math.max(t,8)/2;case va:case ya:case ba:case Sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Vs:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case La:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Da:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Na:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case za:case ka:case Va:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ga:case Ha:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gs:case Wa:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xu(n){switch(n){case Ye:case Qo:return{byteLength:1,components:1};case Ki:case tl:case _n:return{byteLength:2,components:1};case ca:case ha:return{byteLength:2,components:4};case gn:case la:case Qe:return{byteLength:4,components:1};case el:case nl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Eh(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Yu(n){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,u=h.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,h,m),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let m=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,m);else{u.sort(s);let g=0;for(let f=1;f<u.length;f++){let x=u[g],d=u[f];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++g,u[g]=d)}u.length=g+1;for(let f=0,x=u.length;f<x;f++){let d=u[f];n.bufferSubData(h,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ju=`#ifdef USE_ALPHAHASH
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
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,vf=`vec3 transformedNormal = objectNormal;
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
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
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
}`,Ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kf=`#ifdef USE_ANISOTROPY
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
#endif`,Vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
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
#endif`,qf=`uniform sampler2D dfgLUT;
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
}`,Yf=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sd=`#if defined( USE_POINTS_UV )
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
#endif`,rd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,od=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ld=`#if defined( USE_MORPHCOLORS )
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
#endif`,cd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hd=`#ifdef USE_MORPHTARGETS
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
#endif`,ud=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_d=`#ifdef USE_NORMALMAP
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
#endif`,xd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Md=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Td=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ad=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ed=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Id=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ld=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dd=`float getShadowMask() {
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
}`,Nd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ud=`#ifdef USE_SKINNING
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
#endif`,Fd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Od=`#ifdef USE_SKINNING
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
#endif`,Bd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gd=`#ifdef USE_TRANSMISSION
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
#endif`,Hd=`#ifdef USE_TRANSMISSION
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jd=`uniform sampler2D t2D;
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
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jd=`uniform float backgroundBlurriness;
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`#include <common>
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
}`,ep=`#if DEPTH_PACKING == 3200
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
}`,np=`#define DISTANCE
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
}`,ip=`#define DISTANCE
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`uniform float scale;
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
}`,op=`uniform vec3 diffuse;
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
}`,lp=`#include <common>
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
}`,cp=`uniform vec3 diffuse;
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
}`,hp=`#define LAMBERT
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
}`,up=`#define LAMBERT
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
}`,fp=`#define MATCAP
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
}`,dp=`#define MATCAP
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
}`,pp=`#define NORMAL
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
}`,mp=`#define NORMAL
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
}`,gp=`#define PHONG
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
}`,_p=`#define PHONG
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
}`,xp=`#define STANDARD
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
}`,vp=`#define STANDARD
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
}`,yp=`#define TOON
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
}`,Mp=`#define TOON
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
}`,bp=`uniform float size;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Tp=`uniform vec3 color;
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
}`,Ap=`uniform float rotation;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Zu,alphahash_pars_fragment:Ju,alphamap_fragment:$u,alphamap_pars_fragment:ju,alphatest_fragment:Ku,alphatest_pars_fragment:Qu,aomap_fragment:tf,aomap_pars_fragment:ef,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:ff,clipping_planes_vertex:df,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:_f,common:xf,defaultnormal_vertex:vf,displacementmap_pars_vertex:yf,displacementmap_vertex:Mf,emissivemap_fragment:bf,emissivemap_pars_fragment:Sf,colorspace_fragment:wf,colorspace_pars_fragment:Tf,envmap_fragment:Af,envmap_common_pars_fragment:Ef,envmap_pars_fragment:Rf,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:kf,envmap_vertex:If,fog_vertex:Pf,fog_pars_vertex:Lf,fog_fragment:Df,fog_pars_fragment:Nf,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Ff,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Bf,lights_pars_begin:zf,lights_toon_fragment:Vf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Hf,lights_phong_pars_fragment:Wf,lights_physical_fragment:Xf,lights_physical_pars_fragment:qf,lights_fragment_begin:Yf,lights_fragment_maps:Zf,lights_fragment_end:Jf,lightprobes_pars_fragment:$f,logdepthbuf_fragment:jf,logdepthbuf_pars_fragment:Kf,logdepthbuf_pars_vertex:Qf,logdepthbuf_vertex:td,map_fragment:ed,map_pars_fragment:nd,map_particle_fragment:id,map_particle_pars_fragment:sd,metalnessmap_fragment:rd,metalnessmap_pars_fragment:ad,morphinstance_vertex:od,morphcolor_vertex:ld,morphnormal_vertex:cd,morphtarget_pars_vertex:hd,morphtarget_vertex:ud,normal_fragment_begin:fd,normal_fragment_maps:dd,normal_pars_fragment:pd,normal_pars_vertex:md,normal_vertex:gd,normalmap_pars_fragment:_d,clearcoat_normal_fragment_begin:xd,clearcoat_normal_fragment_maps:vd,clearcoat_pars_fragment:yd,iridescence_pars_fragment:Md,opaque_fragment:bd,packing:Sd,premultiplied_alpha_fragment:wd,project_vertex:Td,dithering_fragment:Ad,dithering_pars_fragment:Ed,roughnessmap_fragment:Rd,roughnessmap_pars_fragment:Cd,shadowmap_pars_fragment:Id,shadowmap_pars_vertex:Pd,shadowmap_vertex:Ld,shadowmask_pars_fragment:Dd,skinbase_vertex:Nd,skinning_pars_vertex:Ud,skinning_vertex:Fd,skinnormal_vertex:Od,specularmap_fragment:Bd,specularmap_pars_fragment:zd,tonemapping_fragment:kd,tonemapping_pars_fragment:Vd,transmission_fragment:Gd,transmission_pars_fragment:Hd,uv_pars_fragment:Wd,uv_pars_vertex:Xd,uv_vertex:qd,worldpos_vertex:Yd,background_vert:Zd,background_frag:Jd,backgroundCube_vert:$d,backgroundCube_frag:jd,cube_vert:Kd,cube_frag:Qd,depth_vert:tp,depth_frag:ep,distance_vert:np,distance_frag:ip,equirect_vert:sp,equirect_frag:rp,linedashed_vert:ap,linedashed_frag:op,meshbasic_vert:lp,meshbasic_frag:cp,meshlambert_vert:hp,meshlambert_frag:up,meshmatcap_vert:fp,meshmatcap_frag:dp,meshnormal_vert:pp,meshnormal_frag:mp,meshphong_vert:gp,meshphong_frag:_p,meshphysical_vert:xp,meshphysical_frag:vp,meshtoon_vert:yp,meshtoon_frag:Mp,points_vert:bp,points_frag:Sp,shadow_vert:wp,shadow_frag:Tp,sprite_vert:Ap,sprite_frag:Ep},qs=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ss(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:bi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:vi});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===Wn&&(e.minFilter=Ge),new $i(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ja=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $i(1,10,null),this._boxMesh=new Se(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Hn||t.mapping===oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ah(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $a(n,t,e){return new qs(n,{minFilter:Wn,generateMipmaps:t,type:_n,colorSpace:fs,depthBuffer:e})}function ts(n,t,e){return new sn({name:n,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:We,blending:vi,depthTest:!1,depthWrite:!1})}function ah(n){return ts(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function oh(n){return ts(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rp=256,lh=256,Cp=512,xl=class{constructor(t){this._cubeMapGenerator=new Ja(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qa(6/r),16),Rp),o=Math.min(2*a,lh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=$a(a,!1,!1),i.texture.minFilter=Ge);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ip());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Hn||t.mapping===oi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(qa(s),lh),Cp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$a(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ip(){return ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Ln={basic:{uniforms:ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:ze([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:ze([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new At(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:ze([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:ze([yt.points,yt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:ze([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:ze([yt.common,yt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:ze([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:ze([yt.sprite,yt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:ze([yt.common,yt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:ze([yt.lights,yt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Ln.physical={uniforms:ze([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Ya={r:0,b:0,g:0},Pp=new $t,Rh=new Ot;Rh.set(-1,0,0,0,1,0,0,0,1);function Lp(n,t,e,i,s,r){let a=new At(0),o=s===!0?0:1,l,c,h=null,m=0,u=null,g=new WeakMap,f=null;function x(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let _=A.mapping;(_===Hn||_===oi||_===Us||_===Fs)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=d(E):A=t.get(A)}return A}function d(E){let A=E.background,_=g.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},g.set(E,_));let T=E.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==T){let I=A.image;if(!(I&&(A.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;f===null&&(f=new xl(n)),_.renderTarget=f.fromTexture(A,T,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function p(E){let A=!1,_=x(E);_===null?S(a,o):_&&_.isColor&&(S(_,1),A=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,A){let _=x(A);_&&_.isCubeTexture?(c===void 0&&(c=new Se(new Xi(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:bi(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rh),c.material.toneMapped=Zt.getTransfer(_.colorSpace)!==ee,(h!==_||m!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,m=_.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Se(new Gn(2,2),new sn({name:"BackgroundMaterial",uniforms:bi(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(_.colorSpace)!==ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||m!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,m=_.version,u=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,A){E.getRGB(Ya,fl(n)),e.buffers.color.setClear(Ya.r,Ya.g,Ya.b,A,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(E,A=1){a.set(E),o=A,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:p,addToRenderList:v,dispose:b}}function Dp(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(N,O,L,V,Y){let U=!1,B=m(N,V,L,O);r!==B&&(r=B,c(r.object)),U=g(N,V,L,Y),U&&f(N,V,L,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(N,O,L,V),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function m(N,O,L,V){let Y=V.wireframe===!0,U=i[O.id];U===void 0&&(U={},i[O.id]=U);let B=N.isInstancedMesh===!0?N.id:0,tt=U[B];tt===void 0&&(tt={},U[B]=tt);let Z=tt[L.id];Z===void 0&&(Z={},tt[L.id]=Z);let nt=Z[Y];return nt===void 0&&(nt=u(l()),Z[Y]=nt),nt}function u(N){let O=[],L=[],V=[];for(let Y=0;Y<e;Y++)O[Y]=0,L[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:V,object:N,attributes:{},index:null}}function g(N,O,L,V){let Y=r.attributes,U=O.attributes,B=0,tt=L.getAttributes();for(let Z in tt)if(tt[Z].location>=0){let pt=Y[Z],at=U[Z];if(at===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(at=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(at=N.instanceColor)),pt===void 0||pt.attribute!==at||at&&pt.data!==at.data)return!0;B++}return r.attributesNum!==B||r.index!==V}function f(N,O,L,V){let Y={},U=O.attributes,B=0,tt=L.getAttributes();for(let Z in tt)if(tt[Z].location>=0){let pt=U[Z];pt===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(pt=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(pt=N.instanceColor));let at={};at.attribute=pt,pt&&pt.data&&(at.data=pt.data),Y[Z]=at,B++}r.attributes=Y,r.attributesNum=B,r.index=V}function x(){let N=r.newAttributes;for(let O=0,L=N.length;O<L;O++)N[O]=0}function d(N){p(N,0)}function p(N,O){let L=r.newAttributes,V=r.enabledAttributes,Y=r.attributeDivisors;L[N]=1,V[N]===0&&(n.enableVertexAttribArray(N),V[N]=1),Y[N]!==O&&(n.vertexAttribDivisor(N,O),Y[N]=O)}function v(){let N=r.newAttributes,O=r.enabledAttributes;for(let L=0,V=O.length;L<V;L++)O[L]!==N[L]&&(n.disableVertexAttribArray(L),O[L]=0)}function S(N,O,L,V,Y,U,B){B===!0?n.vertexAttribIPointer(N,O,L,Y,U):n.vertexAttribPointer(N,O,L,V,Y,U)}function b(N,O,L,V){x();let Y=V.attributes,U=L.getAttributes(),B=O.defaultAttributeValues;for(let tt in U){let Z=U[tt];if(Z.location>=0){let nt=Y[tt];if(nt===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor)),nt!==void 0){let pt=nt.normalized,at=nt.itemSize,Bt=t.get(nt);if(Bt===void 0)continue;let it=Bt.buffer,_t=Bt.type,bt=Bt.bytesPerElement,Rt=_t===n.INT||_t===n.UNSIGNED_INT||nt.gpuType===la;if(nt.isInterleavedBufferAttribute){let mt=nt.data,Dt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,re=nt.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let It=0;It<Z.locationSize;It++)p(Z.location+It,mt.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let It=0;It<Z.locationSize;It++)d(Z.location+It);n.bindBuffer(n.ARRAY_BUFFER,it);for(let It=0;It<Z.locationSize;It++)S(Z.location+It,at/Z.locationSize,_t,pt,Dt*bt,(re+at/Z.locationSize*It)*bt,Rt)}else{if(nt.isInstancedBufferAttribute){for(let mt=0;mt<Z.locationSize;mt++)p(Z.location+mt,nt.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let mt=0;mt<Z.locationSize;mt++)d(Z.location+mt);n.bindBuffer(n.ARRAY_BUFFER,it);for(let mt=0;mt<Z.locationSize;mt++)S(Z.location+mt,at/Z.locationSize,_t,pt,at*bt,at/Z.locationSize*mt*bt,Rt)}}else if(B!==void 0){let pt=B[tt];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(Z.location,pt);break;case 3:n.vertexAttrib3fv(Z.location,pt);break;case 4:n.vertexAttrib4fv(Z.location,pt);break;default:n.vertexAttrib1fv(Z.location,pt)}}}}v()}function E(){I();for(let N in i){let O=i[N];for(let L in O){let V=O[L];for(let Y in V){let U=V[Y];for(let B in U)h(U[B].object),delete U[B];delete V[Y]}}delete i[N]}}function A(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let L in O){let V=O[L];for(let Y in V){let U=V[Y];for(let B in U)h(U[B].object),delete U[B];delete V[Y]}}delete i[N.id]}function _(N){for(let O in i){let L=i[O];for(let V in L){let Y=L[V];if(Y[N.id]===void 0)continue;let U=Y[N.id];for(let B in U)h(U[B].object),delete U[B];delete Y[N.id]}}}function T(N){for(let O in i){let L=i[O],V=N.isInstancedMesh===!0?N.id:0,Y=L[V];if(Y!==void 0){for(let U in Y){let B=Y[U];for(let tt in B)h(B[tt].object),delete B[tt];delete Y[U]}delete L[V],Object.keys(L).length===0&&delete i[O]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function Np(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Up(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==xn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ye&&_!==Qe&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:b,maxSamples:E,samples:A}}function Fp(n){let t=this,e=null,i=0,s=!1,r=!1,a=new pn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||i!==0||s;return s=u,i=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,g){let f=m.clippingPlanes,x=m.clipIntersection,d=m.clipShadows,p=n.get(m);if(!s||f===null||f.length===0||r&&!d)r?h(null):c();else{let v=r?0:i,S=v*4,b=p.clippingState||null;l.value=b,b=h(f,u,S,g);for(let E=0;E!==S;++E)b[E]=e[E];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(m,u,g,f){let x=m!==null?m.length:0,d=null;if(x!==0){if(d=l.value,f!==!0||d===null){let p=g+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<p)&&(d=new Float32Array(p));for(let S=0,b=g;S!==x;++S,b+=4)a.copy(m[S]).applyMatrix4(v,o),a.normal.toArray(d,b),d[b+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var ch=256,Op=3,Bp=20,Ch=256,Ih=16,zp=3,kp=new H,Vp=new At,ja=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ja(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=kp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Vp));let d=new $i(i,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ch,qa(t))}_fromTexture(t,e){t.mapping===Hn||t.mapping===oi?this._setSize(t.image.length===0?ch:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=$a(t,!1,!1),i=Math.log2(t)-Op;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$a(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gp(),this._integrationMaterial=Hp());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ih);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-zp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ch*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Wp());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Gp(){return ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ch}u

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
	`)}function Hp(){return ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ih}},`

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
	`)}function Wp(){return ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bp}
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
	`)}function Xp(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Us||g===Fs)if(t.has(u)){let f=t.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let x=new qs(f.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,f=g===Us||g===Fs,x=g===Hn||g===oi;if(f||x){let d=e.get(u),p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new ja(n)),d=f?i.fromEquirectangular(u,d):i.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let v=u.image;return f&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new ja(n)),d=f?i.fromEquirectangular(u):i.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,g){return g===Us?u.mapping=Hn:g===Fs&&(u.mapping=oi),u}function l(u){let g=0,f=6;for(let x=0;x<f;x++)u[x]!==void 0&&g++;return g===f}function c(u){let g=u.target;g.removeEventListener("dispose",c);let f=t.get(g);f!==void 0&&(t.delete(g),f.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let f=e.get(g);f!==void 0&&(e.delete(g),f.dispose())}function m(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function qp(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&wn("WebGLRenderer: "+i+" extension not supported."),s}}}function Yp(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let d in f.attributes)t.remove(f.attributes[d]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let d in x)t.update(x[d],n.ARRAY_BUFFER)}function m(f){let x=f.index,d=f.attributes.position,p=0;if(d===void 0)return;let v=x!==null?x.count:d.count-1,S=d.count>=65535?Ms:ys,b=new S(Math.ceil(v/3)*6,1),E=b.array;if(x!==null){let _=x.array;p=x.version;for(let T=0,I=0;T<v;T+=3){let R=_[T+0],N=_[T+1],O=_[T+2];E[I++]=R,E[I++]=N,E[I++]=N,E[I++]=O,E[I++]=O,E[I++]=R}}else{p=d.version;for(let _=0,T=0;_<v;_+=3){let I=_+0,R=_+1,N=_+2;E[T++]=I,E[T++]=R,E[T++]=R,E[T++]=N,E[T++]=N,E[T++]=I}}b.version=p;let A=r.get(f);A&&t.remove(A),r.set(f,b)}function u(f){let x=r.get(f);if(x){let d=f.index;d!==null&&x.version<d.version&&m(f)}else m(f);return r.get(f)}function g(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function Zp(n,t,e){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){n.drawElements(i,u,r,m*a),e.update(u,i,1)}function c(m,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,m*a,g),e.update(u,i,g))}function h(m,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,m,0,g);let x=0;for(let d=0;d<g;d++)x+=u[d];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Jp(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $p(n,t,e){let i=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==m){let I=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;g===!0&&(S=1),f===!0&&(S=2),x===!0&&(S=3);let b=o.attributes.position.count*S,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*E*4*m),_=new ms(A,b,E,m);_.type=Qe,_.needsUpdate=!0;let T=S*4;for(let R=0;R<m;R++){let N=d[R],O=p[R],L=v[R],V=b*E*4*R;for(let Y=0;Y<N.count;Y++){let U=Y*T;g===!0&&(s.fromBufferAttribute(N,Y),A[V+U+0]=s.x,A[V+U+1]=s.y,A[V+U+2]=s.z,A[V+U+3]=0),f===!0&&(s.fromBufferAttribute(O,Y),A[V+U+4]=s.x,A[V+U+5]=s.y,A[V+U+6]=s.z,A[V+U+7]=0),x===!0&&(s.fromBufferAttribute(L,Y),A[V+U+8]=s.x,A[V+U+9]=s.y,A[V+U+10]=s.z,A[V+U+11]=L.itemSize===4?s.w:1)}}u={count:m,texture:_,size:new Vt(b,E)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];let f=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function jp(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Kp={[Xo]:"LINEAR_TONE_MAPPING",[qo]:"REINHARD_TONE_MAPPING",[Yo]:"CINEON_TONE_MAPPING",[Zo]:"ACES_FILMIC_TONE_MAPPING",[$o]:"AGX_TONE_MAPPING",[Ns]:"NEUTRAL_TONE_MAPPING",[Jo]:"CUSTOM_TONE_MAPPING"};function Qp(n,t,e,i,s,r){let a=new je(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let m=new qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Se(h,m),g=new Ls(-1,1,1,-1,0,1),f=null,x=null,d=!1,p,v=null,S=[],b=!1,E=performance.now();this.setSize=function(A,_){a.setSize(A,_),o!==null&&o.setSize(A,_),l!==null&&l.setSize(A,_);for(let T=0;T<S.length;T++){let I=S[T];I.setSize&&I.setSize(A,_)}},this.setEffects=function(A){S=A,b=S.length>0&&S[0].isRenderPass===!0;let _=a.width,T=a.height;S.length>0&&o===null&&(o=new je(_,T,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new je(_,T,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&S.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Vn(_,T),r===!0&&(c.format=In,c.type=Mi)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<S.length;R++){let N=S[R];N.setSize&&N.setSize(_,T),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(A,_){if(d||A.toneMapping===Cn&&S.length===0)return!1;if(v=_,_!==null){let T=_.width,I=_.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return b===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Cn,!0},this.hasRenderPass=function(){return b},this.end=function(A){A.toneMapping=p,d=!0;let _=performance.now(),T=(_-E)/1e3;E=_;let I=a,R=o;for(let N=0;N<S.length;N++){let O=S[N];O.enabled!==!1&&(O.render(A,R,I,T),O.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(f!==A.outputColorSpace||x!==A.toneMapping){f=A.outputColorSpace,x=A.toneMapping,m.defines={},Zt.getTransfer(f)===ee&&(m.defines.SRGB_TRANSFER="");let N=Kp[x];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=I.texture,A.setRenderTarget(v),A.render(u,g),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var Ph=new He,Lh=new Vn(1,1),Dh=new Ts(1),Nh=new ms,Uh=new Vr,Fh=new Ss,hh=[],uh=[],fh=new Float32Array(16),dh=new Float32Array(9),ph=new Float32Array(4);function es(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hh[s];if(r===void 0&&(r=new Float32Array(s),hh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function we(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Te(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qa(n,t){let e=uh[t];e===void 0&&(e=new Int32Array(t),uh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function tm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function em(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2fv(this.addr,t),Te(e,t)}}function nm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;n.uniform3fv(this.addr,t),Te(e,t)}}function im(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4fv(this.addr,t),Te(e,t)}}function sm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,i))return;ph.set(i),n.uniformMatrix2fv(this.addr,!1,ph),Te(e,i)}}function rm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,i))return;dh.set(i),n.uniformMatrix3fv(this.addr,!1,dh),Te(e,i)}}function am(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,i))return;fh.set(i),n.uniformMatrix4fv(this.addr,!1,fh),Te(e,i)}}function om(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function lm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2iv(this.addr,t),Te(e,t)}}function cm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3iv(this.addr,t),Te(e,t)}}function hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4iv(this.addr,t),Te(e,t)}}function um(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2uiv(this.addr,t),Te(e,t)}}function dm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3uiv(this.addr,t),Te(e,t)}}function pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4uiv(this.addr,t),Te(e,t)}}function to(n){return n.version===0&&(n.compareFunction=ol,n.needsUpdate=!0),n}function mm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=to(Lh):r=Ph,e.setTexture2D(t||r,s)}function gm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Uh,s)}function _m(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=to(Dh):r=Fh,e.setTextureCube(t||r,s)}function xm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Nh,s)}function vm(n){switch(n){case 5126:return tm;case 35664:return em;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return rm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return fm;case 36295:return dm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return xm}}function ym(n,t){n.uniform1fv(this.addr,t)}function Mm(n,t){let e=es(t,this.size,2);n.uniform2fv(this.addr,e)}function bm(n,t){let e=es(t,this.size,3);n.uniform3fv(this.addr,e)}function Sm(n,t){let e=es(t,this.size,4);n.uniform4fv(this.addr,e)}function wm(n,t){let e=es(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Tm(n,t){let e=es(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Am(n,t){let e=es(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Em(n,t){n.uniform1iv(this.addr,t)}function Rm(n,t){n.uniform2iv(this.addr,t)}function Cm(n,t){n.uniform3iv(this.addr,t)}function Im(n,t){n.uniform4iv(this.addr,t)}function Pm(n,t){n.uniform1uiv(this.addr,t)}function Lm(n,t){n.uniform2uiv(this.addr,t)}function Dm(n,t){n.uniform3uiv(this.addr,t)}function Nm(n,t){n.uniform4uiv(this.addr,t)}function Um(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=to(Lh):a=Ph;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Fm(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Uh,r[a])}function Om(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=to(Dh):a=Fh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Bm(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nh,r[a])}function zm(n){switch(n){case 5126:return ym;case 35664:return Mm;case 35665:return bm;case 35666:return Sm;case 35674:return wm;case 35675:return Tm;case 35676:return Am;case 5124:case 35670:return Em;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Im;case 5125:return Pm;case 36294:return Lm;case 36295:return Dm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}var vl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vm(e.type)}},yl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zm(e.type)}},Ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},gl=/(\w+)(\])?(\[|\.)?/g;function mh(n,t){n.seq.push(t),n.map[t.id]=t}function km(n,t,e){let i=n.name,s=i.length;for(gl.lastIndex=0;;){let r=gl.exec(i),a=gl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mh(e,c===void 0?new vl(o,n,t):new yl(o,n,t));break}else{let m=e.map[o];m===void 0&&(m=new Ml(o),mh(e,m)),e=m}}}var Qi=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);km(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function gh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Vm=37297,Gm=0;function Hm(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var _h=new Ot;function Wm(n){Zt._getMatrix(_h,Zt.workingColorSpace,n);let t=`mat3( ${_h.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(n)){case ds:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hm(n.getShaderSource(t),o)}else return r}function Xm(n,t){let e=Wm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qm={[Xo]:"Linear",[qo]:"Reinhard",[Yo]:"Cineon",[Zo]:"ACESFilmic",[$o]:"AgX",[Ns]:"Neutral",[Jo]:"Custom"};function Ym(n,t){let e=qm[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Za=new H;function Zm(){Zt.getLuminanceCoefficients(Za);let n=Za.x.toFixed(4),t=Za.y.toFixed(4),e=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function $m(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function jm(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Xs(n){return n!==""}function vh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(n){return n.replace(Km,Qm)}function Qm(n,t){let e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bl(e)}var t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(n){return n.replace(t0,e0)}function e0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var n0={[xi]:"SHADOWMAP_TYPE_PCF",[ji]:"SHADOWMAP_TYPE_VSM"};function i0(n){return n0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s0={[oi]:"ENVMAP_MODE_REFRACTION"};function r0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":s0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a0={[aa]:"ENVMAP_BLENDING_MULTIPLY",[kc]:"ENVMAP_BLENDING_MIX",[Vc]:"ENVMAP_BLENDING_ADD"};function o0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":a0[n.combine]||"ENVMAP_BLENDING_NONE"}function l0(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=i0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=r0(e),m=o0(e),u=Jm(e),g=$m(r),f=s.createProgram(),x,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),d.length>0&&(d+=`
`)):(x=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),d=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Cn?Ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Xm("linearToOutputTexel",e.outputColorSpace),Zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),a=bl(a),a=vh(a,e),a=yh(a,e),o=bl(o),o=vh(o,e),o=yh(o,e),a=Mh(a),o=Mh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=p+x+a,S=p+d+o,b=gh(s,s.VERTEX_SHADER,v),E=gh(s,s.FRAGMENT_SHADER,S);s.attachShader(f,b),s.attachShader(f,E),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function A(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(f)||"",O=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(E)||"",V=N.trim(),Y=O.trim(),U=L.trim(),B=!0,tt=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,b,E);else{let Z=xh(s,b,"vertex"),nt=xh(s,E,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+Z+`
`+nt)}else V!==""?Ft("WebGLProgram: Program Info Log:",V):(Y===""||U==="")&&(tt=!1);tt&&(R.diagnostics={runnable:B,programLog:V,vertexShader:{log:Y,prefix:x},fragmentShader:{log:U,prefix:d}})}s.deleteShader(b),s.deleteShader(E),_=new Qi(s,f),T=jm(s,f)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(f,Vm)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gm++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=E,this}var c0=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wl(t),e.set(t,i)),i}},wl=class{constructor(t){this.id=c0++,this.code=t,this.usedTimes=0}};function h0(n){return n===li||n===Vs||n===Gs}function u0(n,t,e,i,s,r){let a=new gs,o=new Sl,l=new Set,c=[],h=new Map,m=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,T,I,R,N,O){let L=R.fog,V=N.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||Y,U),tt=u[_.type],Z=i.precision;_.precision!==null&&(Z=i.getMaxPrecision(_.precision),Z!==_.precision&&Ft("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));let nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pt=nt!==void 0?nt.length:0,at=0;V.morphAttributes.position!==void 0&&(at=1),V.morphAttributes.normal!==void 0&&(at=2),V.morphAttributes.color!==void 0&&(at=3);let Bt,it,_t,bt;if(tt){let gt=Ln[tt];Bt=gt.vertexShader,it=gt.fragmentShader}else{Bt=_.vertexShader,it=_.fragmentShader;let gt=o.getVertexShaderStage(_),Gt=o.getFragmentShaderStage(_);o.update(_,gt,Gt),_t=gt.id,bt=Gt.id}let Rt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Dt=N.isInstancedMesh===!0,re=N.isBatchedMesh===!0,It=!!_.map,ft=!!_.matcap,qt=!!B,zt=qt&&B.isPMREMTexture===!0,ne=!!_.aoMap,ie=!!_.lightMap,Ae=!!_.bumpMap&&_.wireframe===!1,te=!!_.normalMap,Xe=!!_.displacementMap,_e=!!_.emissiveMap,Le=!!_.metalnessMap,Ce=!!_.roughnessMap,Ie=_.anisotropy>0,F=_.clearcoat>0,De=_.diffuseRoughness>0,le=_.dispersion>0,se=_.retroreflectivity>0,dt=_.iridescence>0,me=_.sheen>0,Lt=_.transmission>0,G=Ie&&!!_.anisotropyMap,M=F&&!!_.clearcoatMap,y=F&&!!_.clearcoatNormalMap,P=F&&!!_.clearcoatRoughnessMap,j=De&&!!_.diffuseRoughnessMap,k=dt&&!!_.iridescenceMap,st=dt&&!!_.iridescenceThicknessMap,ot=me&&!!_.sheenColorMap,X=me&&!!_.sheenRoughnessMap,Q=!!_.specularMap,ct=!!_.specularColorMap,ut=!!_.specularIntensityMap,C=Lt&&!!_.transmissionMap,z=Lt&&!!_.thicknessMap,J=!!_.gradientMap,et=!!_.alphaMap,lt=_.alphaTest>0,ht=!!_.alphaHash,Ct=!!_.extensions,rt=Cn;_.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(rt=n.toneMapping);let kt=zt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Tt={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:Bt,fragmentShader:it,defines:_.defines,customVertexShaderID:_t,customFragmentShaderID:bt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:re,batchingColor:re&&N._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&N.instanceColor!==null,instancingMorph:Dt&&N.morphTexture!==null,outputColorSpace:Rt===null?n.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:It,matcap:ft,envMap:qt,envMapMode:qt&&B.mapping,envMapPMREM:zt,envMapMaxLod:zt?kt.length-1:null,envMapSize:zt?kt[0].width:null,aoMap:ne,lightMap:ie,bumpMap:Ae,normalMap:te,displacementMap:Xe,emissiveMap:_e,normalMapObjectSpace:te&&_.normalMapType===Wc,normalMapTangentSpace:te&&_.normalMapType===Xa,packedNormalMap:te&&_.normalMapType===Xa&&h0(_.normalMap.format),metalnessMap:Le,roughnessMap:Ce,anisotropy:Ie,anisotropyMap:G,clearcoat:F,clearcoatMap:M,clearcoatNormalMap:y,clearcoatRoughnessMap:P,diffuseRoughness:De,diffuseRoughnessMap:j,dispersion:le,retroreflection:se,iridescence:dt,iridescenceMap:k,iridescenceThicknessMap:st,sheen:me,sheenColorMap:ot,sheenRoughnessMap:X,specularMap:Q,specularColorMap:ct,specularIntensityMap:ut,transmission:Lt,transmissionMap:C,thicknessMap:z,gradientMap:J,opaque:_.transparent===!1&&_.blending===ai&&_.alphaToCoverage===!1,alphaMap:et,alphaTest:lt,alphaHash:ht,combine:_.combine,mapUv:It&&g(_.map.channel),aoMapUv:ne&&g(_.aoMap.channel),lightMapUv:ie&&g(_.lightMap.channel),bumpMapUv:Ae&&g(_.bumpMap.channel),normalMapUv:te&&g(_.normalMap.channel),displacementMapUv:Xe&&g(_.displacementMap.channel),emissiveMapUv:_e&&g(_.emissiveMap.channel),metalnessMapUv:Le&&g(_.metalnessMap.channel),roughnessMapUv:Ce&&g(_.roughnessMap.channel),anisotropyMapUv:G&&g(_.anisotropyMap.channel),clearcoatMapUv:M&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:k&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:st&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:X&&g(_.sheenRoughnessMap.channel),specularMapUv:Q&&g(_.specularMap.channel),specularColorMapUv:ct&&g(_.specularColorMap.channel),specularIntensityMapUv:ut&&g(_.specularIntensityMap.channel),transmissionMapUv:C&&g(_.transmissionMap.channel),thicknessMapUv:z&&g(_.thicknessMap.channel),alphaMapUv:et&&g(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(te||Ie),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(It||et),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:at,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:It&&_.map.isVideoTexture===!0&&Zt.getTransfer(_.map.colorSpace)===ee,decodeVideoTextureEmissive:_e&&_.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(_.emissiveMap.colorSpace)===ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===rn,flipSided:_.side===We,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ct&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&_.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)T.push(I),T.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(d(T,_),p(T,_)),T.push(_.customProgramCacheKey),T.join()}function d(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function p(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let T=u[_.type],I;if(T){let R=Ln[T];I=ih.clone(R.uniforms)}else I=_.uniforms;return I}function S(_,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new l0(n,T,_,s),c.push(I),h.set(T,I)),I}function b(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:A}}function f0(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function d0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Sh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,f,x,d,p){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:g,material:f,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:p},n[t]=v):(v.id=u.id,v.object=u,v.geometry=g,v.material=f,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=d,v.group=p),t++,v}function l(u,g,f,x,d,p,v){v.reversedDepth===!0&&(d=-d);let S=o(u,g,f,x,d,p);f.transmission>0?i.push(S):f.transparent===!0?s.push(S):e.push(S)}function c(u,g,f,x,d,p){let v=o(u,g,f,x,d,p);f.transmission>0?i.unshift(v):f.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,g){e.length>1&&e.sort(u||d0),i.length>1&&i.sort(g||Sh),s.length>1&&s.sort(g||Sh)}function m(){for(let u=t,g=n.length;u<g;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function p0(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new wh,n.set(i,[a])):s>=r.length?(a=new wh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function m0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new At};break;case"SpotLight":e={position:new H,direction:new H,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function g0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var _0=0;function x0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function v0(n){let t=new m0,e=g0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new $t,a=new $t;function o(c){let h=0,m=0,u=0,g=0,f=0,x=0,d=0,p=0,v=0,S=0,b=0,E=0,A=0,_=0,T=0,I=0;c.sort(x0);for(let N=0,O=c.length;N<O;N++){let L=c[N],V=L.color,Y=L.intensity,U=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===li?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*Y,m+=V.g*Y,u+=V.b*Y;else if(L.isSunLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,nt=e.get(L);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[f]=nt,i.sunShadowMap[f]=B;let pt=Z.getViewportCount();for(let at=0;at<pt;at++)i.sunShadowMatrix[x+at]=Z.getMatrix(at),i.sunShadowCascade[x+at]=Z._cascadeData[at];x+=pt,f++}i.sun[g]=tt,g++}else if(L.isDirectionalLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,nt=e.get(L);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,i.directionalShadow[d]=nt,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=L.shadow.matrix,E++}i.directional[d]=tt,d++}else if(L.isSpotLight){let tt=t.get(L);tt.position.setFromMatrixPosition(L.matrixWorld),tt.color.copy(V).multiplyScalar(Y),tt.distance=U,tt.coneCos=Math.cos(L.angle),tt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),tt.decay=L.decay,i.spot[v]=tt;let Z=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,Z.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[v]=Z.matrix,L.castShadow){let nt=e.get(L);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,i.spotShadow[v]=nt,i.spotShadowMap[v]=B,_++}v++}else if(L.isRectAreaLight){let tt=t.get(L);tt.color.copy(V).multiplyScalar(Y),tt.halfWidth.set(L.width*.5,0,0),tt.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=tt,S++}else if(L.isPointLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),tt.distance=L.distance,tt.decay=L.decay,L.castShadow){let Z=L.shadow,nt=e.get(L);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,nt.shadowCameraNear=Z.camera.near,nt.shadowCameraFar=Z.camera.far,i.pointShadow[p]=nt,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=L.shadow.matrix,A++}i.point[p]=tt,p++}else if(L.isHemisphereLight){let tt=t.get(L);tt.skyColor.copy(L.color).multiplyScalar(Y),tt.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[b]=tt,b++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=u;let R=i.hash;(R.sunLength!==g||R.directionalLength!==d||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==b||R.numSunShadows!==f||R.numDirectionalShadows!==E||R.numPointShadows!==A||R.numSpotShadows!==_||R.numSpotMaps!==T)&&(i.sun.length=g,i.directional.length=d,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,R.sunLength=g,R.directionalLength=d,R.pointLength=p,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=b,R.numSunShadows=f,R.numDirectionalShadows=E,R.numPointShadows=A,R.numSpotShadows=_,R.numSpotMaps=T,i.version=_0++)}function l(c,h){let m=0,u=0,g=0,f=0,x=0,d=0,p=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let b=c[v];if(b.isSunLight){let E=i.sun[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),m++}else if(b.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(b.isSpotLight){let E=i.spot[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(b.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let E=i.point[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),g++}else if(b.isHemisphereLight){let E=i.hemi[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:i}}function Th(n){let t=new v0(n),e=[],i=[],s=[];function r(m){h.camera=m,e.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){i.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function y0(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Th(n),t.set(s,[o])):r>=a.length?(o=new Th(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var M0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b0=`uniform sampler2D shadow_pass;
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
}`,S0=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],w0=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ah=new $t,Ws=new H,_l=new H;function T0(n,t,e){let i=new ti,s=new Vt,r=new Vt,a=new he,o=new Yr,l=new Zr,c={},h=e.maxTextureSize,m={[ri]:We,[We]:ri,[rn]:rn},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:M0,fragmentShader:b0}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let f=new nn;f.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(f,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xi;let p=this.type;this.render=function(A,_,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;this.type===Mc&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xi);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),O=n.state;O.setBlending(vi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=p!==this.type;L&&_.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Y=>Y.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Y=A.length;V<Y;V++){let U=A[V],B=U.shadow;if(B===void 0){Ft("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let tt=B.getFrameExtents();s.multiply(tt),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,B.mapSize.y=r.y));let Z=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Z,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ji){if(U.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new je(s.x,s.y,{format:li,type:_n,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new Vn(s.x,s.y,Qe),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=Tn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=de,B.map.depthTexture.magFilter=de}else U.isPointLight?(B.map=new qs(s.x),B.map.depthTexture=new Ts(s.x,gn)):(B.map=new je(s.x,s.y),B.map.depthTexture=new Vn(s.x,s.y,gn)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=Tn,this.type===xi?(B.map.depthTexture.compareFunction=Z?al:rl,B.map.depthTexture.minFilter=Ge,B.map.depthTexture.magFilter=Ge):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=de,B.map.depthTexture.magFilter=de);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let nt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,T);let pt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:T.layers;for(let at=0;at<nt;at++){let Bt=B.getCamera(at);if(U.isPointLight){let it=B.camera,_t=B.matrix,bt=U.distance||it.far;bt!==it.far&&(it.far=bt,it.updateProjectionMatrix()),Ws.setFromMatrixPosition(U.matrixWorld),it.position.copy(Ws),_l.copy(it.position),_l.add(S0[at]),it.up.copy(w0[at]),it.lookAt(_l),it.updateMatrixWorld(),_t.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Ah.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ah,it.coordinateSystem,it.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,at),n.clear();else{at===0&&(n.setRenderTarget(B.map),n.clear());let it=B.getViewport(at);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),O.viewport(a)}i=B.getFrustum(at),b(_,T,Bt,U,pt,this.type)}B.isPointLightShadow!==!0&&this.type===ji&&v(B,T),B.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(I,R,N)};function v(A,_){let T=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new je(s.x,s.y,{format:li,type:_n}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(_,null,T,u,x,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(_,null,T,g,x,null)}function S(A,_,T,I){let R=null,N=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,L=_.uuid,V=c[O];V===void 0&&(V={},c[O]=V);let Y=V[L];Y===void 0&&(Y=R.clone(),V[L]=Y,_.addEventListener("dispose",E)),R=Y}if(R.visible=_.visible,R.wireframe=_.wireframe,I===ji?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:m[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=T}return R}function b(A,_,T,I,R,N){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===ji)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let V=t.update(A),Y=A.material;if(Array.isArray(Y)){let U=V.groups;for(let B=0,tt=U.length;B<tt;B++){let Z=U[B],nt=Y[Z.materialIndex];if(nt&&nt.visible){let pt=S(A,nt,I,N);A.onBeforeShadow(n,A,_,T,V,pt,Z),n.renderBufferDirect(T,null,V,pt,A,Z),A.onAfterShadow(n,A,_,T,V,pt,Z)}}}else if(Y.visible){let U=S(A,Y,I,N);A.onBeforeShadow(n,A,_,T,V,U,null),n.renderBufferDirect(T,null,V,U,A,null),A.onAfterShadow(n,A,_,T,V,U,null)}}let L=A.children;for(let V=0,Y=L.length;V<Y;V++)b(L[V],_,T,I,R,N)}function E(A){A.target.removeEventListener("dispose",E);for(let T in c){let I=c[T],R=A.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function A0(n,t){function e(){let C=!1,z=new he,J=null,et=new he(0,0,0,0);return{setMask:function(lt){J!==lt&&!C&&(n.colorMask(lt,lt,lt,lt),J=lt)},setLocked:function(lt){C=lt},setClear:function(lt,ht,Ct,rt,kt){kt===!0&&(lt*=rt,ht*=rt,Ct*=rt),z.set(lt,ht,Ct,rt),et.equals(z)===!1&&(n.clearColor(lt,ht,Ct,rt),et.copy(z))},reset:function(){C=!1,J=null,et.set(-1,0,0,0)}}}function i(){let C=!1,z=!1,J=null,et=null,lt=null;return{setReversed:function(ht){if(z!==ht){let Ct=t.get("EXT_clip_control");ht?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),z=ht;let rt=lt;lt=null,this.setClear(rt)}},getReversed:function(){return z},setTest:function(ht){ht?mt(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(ht){J!==ht&&!C&&(n.depthMask(ht),J=ht)},setFunc:function(ht){if(z&&(ht=eh[ht]),et!==ht){switch(ht){case Rr:n.depthFunc(n.NEVER);break;case Cr:n.depthFunc(n.ALWAYS);break;case Ir:n.depthFunc(n.LESS);break;case ki:n.depthFunc(n.LEQUAL);break;case Pr:n.depthFunc(n.EQUAL);break;case Lr:n.depthFunc(n.GEQUAL);break;case Dr:n.depthFunc(n.GREATER);break;case Nr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=ht}},setLocked:function(ht){C=ht},setClear:function(ht){lt!==ht&&(lt=ht,z&&(ht=1-ht),n.clearDepth(ht))},reset:function(){C=!1,J=null,et=null,lt=null,z=!1}}}function s(){let C=!1,z=null,J=null,et=null,lt=null,ht=null,Ct=null,rt=null,kt=null;return{setTest:function(Tt){C||(Tt?mt(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Tt){z!==Tt&&!C&&(n.stencilMask(Tt),z=Tt)},setFunc:function(Tt,gt,Gt){(J!==Tt||et!==gt||lt!==Gt)&&(n.stencilFunc(Tt,gt,Gt),J=Tt,et=gt,lt=Gt)},setOp:function(Tt,gt,Gt){(ht!==Tt||Ct!==gt||rt!==Gt)&&(n.stencilOp(Tt,gt,Gt),ht=Tt,Ct=gt,rt=Gt)},setLocked:function(Tt){C=Tt},setClear:function(Tt){kt!==Tt&&(n.clearStencil(Tt),kt=Tt)},reset:function(){C=!1,z=null,J=null,et=null,lt=null,ht=null,Ct=null,rt=null,kt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},m={},u={},g=new WeakMap,f=[],x=null,d=!1,p=null,v=null,S=null,b=null,E=null,A=null,_=null,T=new At(0,0,0),I=0,R=!1,N=null,O=null,L=null,V=null,Y=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,tt=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),B=tt>=1):Z.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),B=tt>=2);let nt=null,pt={},at=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),it=new he().fromArray(at),_t=new he().fromArray(Bt);function bt(C,z,J,et){let lt=new Uint8Array(4),ht=n.createTexture();n.bindTexture(C,ht),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<J;Ct++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(z,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(z+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return ht}let Rt={};Rt[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),Rt[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Rt[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc(ki),te(!1),Xe(ko),mt(n.CULL_FACE),ie(vi);function mt(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Dt(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function re(C,z){return C===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===z&&u[n.READ_FRAMEBUFFER]===z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,z),u[n.DRAW_FRAMEBUFFER]=z,u[n.READ_FRAMEBUFFER]=z,!0):u[C]===z?!1:(n.bindFramebuffer(C,z),u[C]=z,!0)}function It(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),u[C]||null}function ft(C,z){let J=f,et=!1;if(C){J=g.get(z),J===void 0&&(J=[],g.set(z,J));let lt=C.textures;if(J.length!==lt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Ct=lt.length;ht<Ct;ht++)J[ht]=n.COLOR_ATTACHMENT0+ht;J.length=lt.length,et=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,et=!0);et&&n.drawBuffers(J)}function qt(C){return x!==C?(n.useProgram(C),x=C,!0):!1}let zt={[yi]:n.FUNC_ADD,[Sc]:n.FUNC_SUBTRACT,[wc]:n.FUNC_REVERSE_SUBTRACT};zt[Tc]=n.MIN,zt[Ac]=n.MAX;let ne={[Ec]:n.ZERO,[Rc]:n.ONE,[Cc]:n.SRC_COLOR,[Ho]:n.SRC_ALPHA,[Uc]:n.SRC_ALPHA_SATURATE,[Dc]:n.DST_COLOR,[Pc]:n.DST_ALPHA,[Ic]:n.ONE_MINUS_SRC_COLOR,[Wo]:n.ONE_MINUS_SRC_ALPHA,[Nc]:n.ONE_MINUS_DST_COLOR,[Lc]:n.ONE_MINUS_DST_ALPHA,[Fc]:n.CONSTANT_COLOR,[Oc]:n.ONE_MINUS_CONSTANT_COLOR,[Bc]:n.CONSTANT_ALPHA,[zc]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(C,z,J,et,lt,ht,Ct,rt,kt,Tt){if(C===vi){d===!0&&(Dt(n.BLEND),d=!1);return}if(d===!1&&(mt(n.BLEND),d=!0),C!==bc){if(C!==p||Tt!==R){if((v!==yi||E!==yi)&&(n.blendEquation(n.FUNC_ADD),v=yi,E=yi),Tt)switch(C){case ai:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFunc(n.ONE,n.ONE);break;case Vo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Go:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Nt("WebGLState: Invalid blending: ",C);break}else switch(C){case ai:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vo:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Go:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",C);break}S=null,b=null,A=null,_=null,T.set(0,0,0),I=0,p=C,R=Tt}return}lt=lt||z,ht=ht||J,Ct=Ct||et,(z!==v||lt!==E)&&(n.blendEquationSeparate(zt[z],zt[lt]),v=z,E=lt),(J!==S||et!==b||ht!==A||Ct!==_)&&(n.blendFuncSeparate(ne[J],ne[et],ne[ht],ne[Ct]),S=J,b=et,A=ht,_=Ct),(rt.equals(T)===!1||kt!==I)&&(n.blendColor(rt.r,rt.g,rt.b,kt),T.copy(rt),I=kt),p=C,R=!1}function Ae(C,z){C.side===rn?Dt(n.CULL_FACE):mt(n.CULL_FACE);let J=C.side===We;z&&(J=!J),te(J),C.blending===ai&&C.transparent===!1?ie(vi):ie(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let et=C.stencilWrite;o.setTest(et),et&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Le(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(C){N!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),N=C)}function Xe(C){C!==vc?(mt(n.CULL_FACE),C!==O&&(C===ko?n.cullFace(n.BACK):C===yc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),O=C}function _e(C){C!==L&&(B&&n.lineWidth(C),L=C)}function Le(C,z,J){C?(mt(n.POLYGON_OFFSET_FILL),(V!==z||Y!==J)&&(V=z,Y=J,a.getReversed()&&(z=-z,J=-J),n.polygonOffset(z,J))):Dt(n.POLYGON_OFFSET_FILL)}function Ce(C){C?mt(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function Ie(C){C===void 0&&(C=n.TEXTURE0+U-1),nt!==C&&(n.activeTexture(C),nt=C)}function F(C,z,J){J===void 0&&(nt===null?J=n.TEXTURE0+U-1:J=nt);let et=pt[J];et===void 0&&(et={type:void 0,texture:void 0},pt[J]=et),(et.type!==C||et.texture!==z)&&(nt!==J&&(n.activeTexture(J),nt=J),n.bindTexture(C,z||Rt[C]),et.type=C,et.texture=z)}function De(){let C=pt[nt];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function le(){try{n.compressedTexImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function se(){try{n.compressedTexImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function dt(){try{n.texSubImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function me(){try{n.texSubImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Lt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function G(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function M(){try{n.texStorage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function y(){try{n.texStorage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function P(){try{n.texImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function j(){try{n.texImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function k(C){return m[C]!==void 0?m[C]:n.getParameter(C)}function st(C,z){m[C]!==z&&(n.pixelStorei(C,z),m[C]=z)}function ot(C){it.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),it.copy(C))}function X(C){_t.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),_t.copy(C))}function Q(C,z){let J=c.get(z);J===void 0&&(J=new WeakMap,c.set(z,J));let et=J.get(C);et===void 0&&(et=n.getUniformBlockIndex(z,C.name),n.uniformBlockBinding(z,et,et),J.set(C,et))}function ct(C,z,J){let lt=c.get(z).get(C);l[lt]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,lt,J),l[lt]=J)}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},m={},nt=null,pt={},u={},l={},g=new WeakMap,f=[],x=null,d=!1,p=null,v=null,S=null,b=null,E=null,A=null,_=null,T=new At(0,0,0),I=0,R=!1,N=null,O=null,L=null,V=null,Y=null,it.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Dt,bindFramebuffer:re,getBoundFramebuffer:It,drawBuffers:ft,useProgram:qt,setBlending:ie,setMaterial:Ae,setFlipSided:te,setCullFace:Xe,setLineWidth:_e,setPolygonOffset:Le,setScissorTest:Ce,activeTexture:Ie,bindTexture:F,unbindTexture:De,compressedTexImage2D:le,compressedTexImage3D:se,texImage2D:P,texImage3D:j,pixelStorei:st,getParameter:k,updateUBOMapping:Q,uniformBlockBinding:ct,texStorage2D:M,texStorage3D:y,texSubImage2D:dt,texSubImage3D:me,compressedTexSubImage2D:Lt,compressedTexSubImage3D:G,scissor:ot,viewport:X,reset:ut}}function E0(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,m=new Set,u,g=new WeakMap,f=new Set,x=new FinalizationRegistry(M=>f.delete(M)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(M,y){return d?new OffscreenCanvas(M,y):ps("canvas")}function v(M,y,P){let j=1,k=G(M);if((k.width>P||k.height>P)&&(j=P/Math.max(k.width,k.height)),j<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let st=Math.floor(j*k.width),ot=Math.floor(j*k.height);u===void 0&&(u=p(st,ot));let X=y?p(st,ot):u;return X.width=st,X.height=ot,X.getContext("2d").drawImage(M,0,0,st,ot),Ft("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+st+"x"+ot+")."),X}else return"data"in M&&Ft("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),M;return M}function S(M){return M.type===Qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function b(M){n.generateMipmap(M)}function E(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(M,y,P,j,k,st=!1){if(M!==null){if(n[M]!==void 0)return n[M];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let ot;j&&(ot=t.get("EXT_texture_norm16"),ot||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=y;if(y===n.RED&&(P===n.FLOAT&&(X=n.R32F),P===n.HALF_FLOAT&&(X=n.R16F),P===n.UNSIGNED_BYTE&&(X=n.R8),P===n.UNSIGNED_SHORT&&ot&&(X=ot.R16_EXT),P===n.SHORT&&ot&&(X=ot.R16_SNORM_EXT)),y===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(X=n.R8UI),P===n.UNSIGNED_SHORT&&(X=n.R16UI),P===n.UNSIGNED_INT&&(X=n.R32UI),P===n.BYTE&&(X=n.R8I),P===n.SHORT&&(X=n.R16I),P===n.INT&&(X=n.R32I)),y===n.RG&&(P===n.FLOAT&&(X=n.RG32F),P===n.HALF_FLOAT&&(X=n.RG16F),P===n.UNSIGNED_BYTE&&(X=n.RG8),P===n.UNSIGNED_SHORT&&ot&&(X=ot.RG16_EXT),P===n.SHORT&&ot&&(X=ot.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(X=n.RG8UI),P===n.UNSIGNED_SHORT&&(X=n.RG16UI),P===n.UNSIGNED_INT&&(X=n.RG32UI),P===n.BYTE&&(X=n.RG8I),P===n.SHORT&&(X=n.RG16I),P===n.INT&&(X=n.RG32I)),y===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(X=n.RGB8UI),P===n.UNSIGNED_SHORT&&(X=n.RGB16UI),P===n.UNSIGNED_INT&&(X=n.RGB32UI),P===n.BYTE&&(X=n.RGB8I),P===n.SHORT&&(X=n.RGB16I),P===n.INT&&(X=n.RGB32I)),y===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),P===n.UNSIGNED_INT&&(X=n.RGBA32UI),P===n.BYTE&&(X=n.RGBA8I),P===n.SHORT&&(X=n.RGBA16I),P===n.INT&&(X=n.RGBA32I)),y===n.RGB&&(P===n.UNSIGNED_SHORT&&ot&&(X=ot.RGB16_EXT),P===n.SHORT&&ot&&(X=ot.RGB16_SNORM_EXT),P===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),P===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),y===n.RGBA){let Q=st?ds:Zt.getTransfer(k);P===n.FLOAT&&(X=n.RGBA32F),P===n.HALF_FLOAT&&(X=n.RGBA16F),P===n.UNSIGNED_BYTE&&(X=Q===ee?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT&&ot&&(X=ot.RGBA16_EXT),P===n.SHORT&&ot&&(X=ot.RGBA16_SNORM_EXT),P===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(M,y){let P;return M?y===null||y===gn||y===Mi?P=n.DEPTH24_STENCIL8:y===Qe?P=n.DEPTH32F_STENCIL8:y===Ki&&(P=n.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===gn||y===Mi?P=n.DEPTH_COMPONENT24:y===Qe?P=n.DEPTH_COMPONENT32F:y===Ki&&(P=n.DEPTH_COMPONENT16),P}function T(M,y){return S(M)===!0||M.isFramebufferTexture&&M.minFilter!==de&&M.minFilter!==Ge?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function I(M){let y=new WeakRef(M);i.get(M).__ref=y,f.add(y),x.register(M,y,y)}function R(M){let y=i.get(M).__ref;y!==void 0&&(f.delete(y),x.unregister(y))}function N(M){L(M.target)}function O(M){V(M.target)}function L(M){M.removeEventListener("dispose",N),R(M),U(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&m.delete(M)}function V(M){M.removeEventListener("dispose",O),R(M),tt(M)}function Y(){for(let M of f){let y=M.deref();y!==void 0&&(y.isRenderTarget===!0?V(y):L(y))}f.clear(),m.clear()}function U(M){let y=i.get(M);if(y.__webglInit===void 0)return;let P=M.source,j=g.get(P);if(j){let k=j[y.__cacheKey];k.usedTimes--,k.usedTimes===0&&B(M),Object.keys(j).length===0&&g.delete(P)}i.remove(M)}function B(M){let y=i.get(M);n.deleteTexture(y.__webglTexture);let P=M.source,j=g.get(P);delete j[y.__cacheKey],a.memory.textures--}function tt(M){let y=i.get(M);y.__depthDisposeCallback&&y.__depthDisposeCallback();let P=M.depthTexture;if(P&&P.renderTarget===M&&L(P),M.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(y.__webglFramebuffer[k]))for(let st=0;st<y.__webglFramebuffer[k].length;st++)n.deleteFramebuffer(y.__webglFramebuffer[k][st]);else n.deleteFramebuffer(y.__webglFramebuffer[k]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[k])}else{if(Array.isArray(y.__webglFramebuffer))for(let k=0;k<y.__webglFramebuffer.length;k++)n.deleteFramebuffer(y.__webglFramebuffer[k]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let k=0;k<y.__webglColorRenderbuffer.length;k++)y.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[k]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let j=M.textures;for(let k=0,st=j.length;k<st;k++){let ot=i.get(j[k]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),a.memory.textures--),i.remove(j[k])}i.remove(M)}let Z=0;function nt(){Z=0}function pt(){return Z}function at(M){Z=M}function Bt(){let M=Z;return M>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,M}function it(M){let y=[];return y.push(M.wrapS),y.push(M.wrapT),y.push(M.wrapR||0),y.push(M.magFilter),y.push(M.minFilter),y.push(M.anisotropy),y.push(M.internalFormat),y.push(M.format),y.push(M.type),y.push(M.generateMipmaps),y.push(M.mipmapsAutoUpdate),y.push(M.premultiplyAlpha),y.push(M.flipY),y.push(M.unpackAlignment),y.push(M.colorSpace),y.join()}function _t(M,y){let P=i.get(M);if(M.isVideoTexture&&me(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&P.__version!==M.version){let j=M.image;if(j===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(P,M,y);return}}else M.isExternalTexture&&(P.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+y)}function bt(M,y){let P=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&P.__version!==M.version){ie(P,M,y);return}else M.isExternalTexture&&(P.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+y)}function Rt(M,y){let P=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&P.__version!==M.version){ie(P,M,y);return}e.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+y)}function mt(M,y){let P=i.get(M);if(M.version>0&&P.__version!==M.version){Ae(P,M,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+y)}let Dt={[Ur]:n.REPEAT,[Sn]:n.CLAMP_TO_EDGE,[Fr]:n.MIRRORED_REPEAT},re={[de]:n.NEAREST,[oa]:n.NEAREST_MIPMAP_NEAREST,[Ko]:n.NEAREST_MIPMAP_LINEAR,[Ge]:n.LINEAR,[Gc]:n.LINEAR_MIPMAP_NEAREST,[Wn]:n.LINEAR_MIPMAP_LINEAR},It={[qc]:n.NEVER,[ol]:n.ALWAYS,[Yc]:n.LESS,[rl]:n.LEQUAL,[Zc]:n.EQUAL,[al]:n.GEQUAL,[Jc]:n.GREATER,[$c]:n.NOTEQUAL};function ft(M,y){let P=y.magFilter,j=y.minFilter;if(y.type===Qe&&y.format!==Tn&&y.format!==In&&t.has("OES_texture_float_linear")===!1&&((P!==de||j!==de&&j!==oa)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=de,j=j!==de&&j!==Ge&&y.mipmaps.length>0?oa:de),n.texParameteri(M,n.TEXTURE_WRAP_S,Dt[y.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,Dt[y.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,Dt[y.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,re[P]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,re[j]),y.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,It[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===de||y.minFilter!==Ko&&y.minFilter!==Wn||y.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(M,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function qt(M,y){let P=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",N),I(y));let j=y.source,k=g.get(j);k===void 0&&(k={},g.set(j,k));let st=it(y);if(st!==M.__cacheKey){k[st]===void 0&&(k[st]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,P=!0),k[st].usedTimes++;let ot=k[M.__cacheKey];ot!==void 0&&(k[M.__cacheKey].usedTimes--,ot.usedTimes===0&&B(y)),M.__cacheKey=st,M.__webglTexture=k[st].texture}return P}function zt(M,y,P){return Math.floor(Math.floor(M/P)/y)}function ne(M,y,P,j){let st=M.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,P,j,y.data);else{st.sort((ut,C)=>ut.start-C.start);let ot=0;for(let ut=1;ut<st.length;ut++){let C=st[ot],z=st[ut],J=C.start+C.count,et=zt(z.start,y.width,4),lt=zt(C.start,y.width,4);z.start<=J+1&&et===lt&&zt(z.start+z.count-1,y.width,4)===et?C.count=Math.max(C.count,z.start+z.count-C.start):(++ot,st[ot]=z)}st.length=ot+1;let X=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ut=0,C=st.length;ut<C;ut++){let z=st[ut],J=Math.floor(z.start/4),et=Math.ceil(z.count/4),lt=J%y.width,ht=Math.floor(J/y.width),Ct=et,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(n.TEXTURE_2D,0,lt,ht,Ct,rt,P,j,y.data)}M.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,X),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,ct)}}function ie(M,y,P){let j=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=n.TEXTURE_3D);let k=qt(M,y),st=y.source;e.bindTexture(j,M.__webglTexture,n.TEXTURE0+P);let ot=i.get(st);if(st.version!==ot.__version||k===!0){if(e.activeTexture(n.TEXTURE0+P),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let rt=Zt.getPrimaries(Zt.workingColorSpace),kt=y.colorSpace===Xn?null:Zt.getPrimaries(y.colorSpace),Tt=y.colorSpace===Xn||rt===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=v(y.image,!1,s.maxTextureSize);Q=Lt(y,Q);let ct=r.convert(y.format,y.colorSpace),ut=r.convert(y.type),C=A(y.internalFormat,ct,ut,y.normalized,y.colorSpace,y.isVideoTexture);ft(j,y);let z,J=y.mipmaps,et=y.isVideoTexture!==!0,lt=ot.__version===void 0||k===!0,ht=st.dataReady,Ct=T(y,Q);if(y.isDepthTexture)C=_(y.format===In,y.type),lt&&(et?e.texStorage2D(n.TEXTURE_2D,1,C,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,C,Q.width,Q.height,0,ct,ut,null));else if(y.isDataTexture)if(J.length>0){et&&lt&&e.texStorage2D(n.TEXTURE_2D,Ct,C,J[0].width,J[0].height);for(let rt=0,kt=J.length;rt<kt;rt++)z=J[rt],et?ht&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,z.width,z.height,ct,ut,z.data):e.texImage2D(n.TEXTURE_2D,rt,C,z.width,z.height,0,ct,ut,z.data);y.generateMipmaps=!1}else et?(lt&&e.texStorage2D(n.TEXTURE_2D,Ct,C,Q.width,Q.height),ht&&ne(y,Q,ct,ut)):e.texImage2D(n.TEXTURE_2D,0,C,Q.width,Q.height,0,ct,ut,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){et&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,C,J[0].width,J[0].height,Q.depth);for(let rt=0,kt=J.length;rt<kt;rt++)if(z=J[rt],y.format!==xn)if(ct!==null)if(et){if(ht)if(y.layerUpdates.size>0){let Tt=ml(z.width,z.height,y.format,y.type);for(let gt of y.layerUpdates){let Gt=z.data.subarray(gt*Tt/z.data.BYTES_PER_ELEMENT,(gt+1)*Tt/z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,gt,z.width,z.height,1,ct,Gt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,z.width,z.height,Q.depth,ct,z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,C,z.width,z.height,Q.depth,0,z.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?ht&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,z.width,z.height,Q.depth,ct,ut,z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,C,z.width,z.height,Q.depth,0,ct,ut,z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{et&&lt&&e.texStorage2D(n.TEXTURE_2D,Ct,C,J[0].width,J[0].height);for(let rt=0,kt=J.length;rt<kt;rt++)z=J[rt],y.format!==xn?ct!==null?et?ht&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,z.width,z.height,ct,z.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,C,z.width,z.height,0,z.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?ht&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,z.width,z.height,ct,ut,z.data):e.texImage2D(n.TEXTURE_2D,rt,C,z.width,z.height,0,ct,ut,z.data)}else if(y.isDataArrayTexture)if(et){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,C,Q.width,Q.height,Q.depth),ht)if(y.layerUpdates.size>0){let rt=ml(Q.width,Q.height,y.format,y.type);for(let kt of y.layerUpdates){let Tt=Q.data.subarray(kt*rt/Q.data.BYTES_PER_ELEMENT,(kt+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,kt,Q.width,Q.height,1,ct,ut,Tt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ct,ut,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,Q.width,Q.height,Q.depth,0,ct,ut,Q.data);else if(y.isData3DTexture)et?(lt&&e.texStorage3D(n.TEXTURE_3D,Ct,C,Q.width,Q.height,Q.depth),ht&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ct,ut,Q.data)):e.texImage3D(n.TEXTURE_3D,0,C,Q.width,Q.height,Q.depth,0,ct,ut,Q.data);else if(y.isFramebufferTexture){if(lt)if(et)e.texStorage2D(n.TEXTURE_2D,Ct,C,Q.width,Q.height);else{let rt=Q.width,kt=Q.height;for(let Tt=0;Tt<Ct;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,C,rt,kt,0,ct,ut,null),rt>>=1,kt>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==rt){rt.appendChild(Q),m.add(y),rt.onpaint=Gt=>{let xe=Gt.changedElements;for(let ln of m)xe.includes(ln.image)&&(ln.needsUpdate=!0)},rt.requestPaint();return}let kt;try{kt=rt.getElementImageDefaultSize(Q)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;rt.requestPaint();return}let Tt=Math.ceil(kt.width),gt=Math.ceil(kt.height);if(Tt===0||gt===0)return;(lt||M.__width!==Tt||M.__height!==gt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Tt,gt,0,n.RGBA,n.UNSIGNED_BYTE,null),M.__width=Tt,M.__height=gt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Tt,height:gt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(J.length>0){if(et&&lt){let rt=G(J[0]);e.texStorage2D(n.TEXTURE_2D,Ct,C,rt.width,rt.height)}for(let rt=0,kt=J.length;rt<kt;rt++)z=J[rt],et?ht&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ct,ut,z):e.texImage2D(n.TEXTURE_2D,rt,C,ct,ut,z);y.generateMipmaps=!1}else if(et){if(lt){let rt=G(Q);e.texStorage2D(n.TEXTURE_2D,Ct,C,rt.width,rt.height)}ht&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,ut,Q)}else e.texImage2D(n.TEXTURE_2D,0,C,ct,ut,Q);S(y)&&y.mipmapsAutoUpdate===!0&&b(j),ot.__version=st.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function Ae(M,y,P){if(y.image.length!==6)return;let j=qt(M,y),k=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+P);let st=i.get(k);if(k.version!==st.__version||j===!0){e.activeTexture(n.TEXTURE0+P);let ot=Zt.getPrimaries(Zt.workingColorSpace),X=y.colorSpace===Xn?null:Zt.getPrimaries(y.colorSpace),Q=y.colorSpace===Xn||ot===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ct=y.isCompressedTexture||y.image[0].isCompressedTexture,ut=y.image[0]&&y.image[0].isDataTexture,C=[];for(let gt=0;gt<6;gt++)!ct&&!ut?C[gt]=v(y.image[gt],!0,s.maxCubemapSize):C[gt]=ut?y.image[gt].image:y.image[gt],C[gt]=Lt(y,C[gt]);let z=C[0],J=r.convert(y.format,y.colorSpace),et=r.convert(y.type),lt=A(y.internalFormat,J,et,y.normalized,y.colorSpace),ht=y.isVideoTexture!==!0,Ct=st.__version===void 0||j===!0,rt=k.dataReady,kt=T(y,z);ft(n.TEXTURE_CUBE_MAP,y);let Tt;if(y.isDepthTexture){if(lt=_(y.format===In,y.type),Ct)if(ht)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,lt,z.width,z.height);else for(let gt=0;gt<6;gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,z.width,z.height,0,J,et,null)}else if(ct){ht&&Ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,lt,z.width,z.height);for(let gt=0;gt<6;gt++){Tt=C[gt].mipmaps;for(let Gt=0;Gt<Tt.length;Gt++){let xe=Tt[Gt];y.format!==xn?J!==null?ht?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,xe.width,xe.height,J,xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,lt,xe.width,xe.height,0,xe.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,xe.width,xe.height,J,et,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,lt,xe.width,xe.height,0,J,et,xe.data)}}}else{if(Tt=y.mipmaps,ht&&Ct){Tt.length>0&&kt++;let gt=G(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,lt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(ut){ht?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,C[gt].width,C[gt].height,J,et,C[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,C[gt].width,C[gt].height,0,J,et,C[gt].data);for(let Gt=0;Gt<Tt.length;Gt++){let ln=Tt[Gt].image[gt].image;ht?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,ln.width,ln.height,J,et,ln.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,lt,ln.width,ln.height,0,J,et,ln.data)}}else{ht?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,J,et,C[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,J,et,C[gt]);for(let Gt=0;Gt<Tt.length;Gt++){let xe=Tt[Gt];ht?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,J,et,xe.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,lt,J,et,xe.image[gt])}}}S(y)&&y.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),st.__version=k.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function te(M,y,P,j,k,st){let ot=r.convert(P.format,P.colorSpace),X=r.convert(P.type),Q=A(P.internalFormat,ot,X,P.normalized,P.colorSpace),ct=i.get(y),ut=i.get(P);if(ut.__renderTarget=y,!ct.__hasExternalTextures){let C=Math.max(1,y.width>>st),z=Math.max(1,y.height>>st);k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?e.texImage3D(k,st,Q,C,z,y.depth,0,ot,X,null):e.texImage2D(k,st,Q,C,z,0,ot,X,null)}e.bindFramebuffer(n.FRAMEBUFFER,M),dt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,k,ut.__webglTexture,0,se(y)):(k===n.TEXTURE_2D||k>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,k,ut.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(M,y,P){if(n.bindRenderbuffer(n.RENDERBUFFER,M),y.depthBuffer){let j=y.depthTexture,k=j&&j.isDepthTexture?j.type:null,st=_(y.stencilBuffer,k),ot=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;dt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se(y),st,y.width,y.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,se(y),st,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,st,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,M)}else{let j=y.textures;for(let k=0;k<j.length;k++){let st=j[k],ot=r.convert(st.format,st.colorSpace),X=r.convert(st.type),Q=A(st.internalFormat,ot,X,st.normalized,st.colorSpace);dt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se(y),Q,y.width,y.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,se(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(M,y,P){let j=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,M),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=i.get(y.depthTexture);k.__renderTarget=y;let st=j?y.depthTexture.image[0]:y.depthTexture.image;(!k.__webglTexture||st.width!==y.width||st.height!==y.height)&&(st.width=y.width,st.height=y.height,y.depthTexture.needsUpdate=!0),j?mt(y.depthTexture,0):_t(y.depthTexture,0);let ot=k.__webglTexture,X=se(y),Q=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+P:n.TEXTURE_2D,ct=y.depthTexture.format===In?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Tn)dt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,Q,ot,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,ct,Q,ot,0);else if(y.depthTexture.format===In)dt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,Q,ot,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,ct,Q,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(M){let y=i.get(M),P=M.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==M.depthTexture){let j=M.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){let k=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",k)};j.addEventListener("dispose",k),y.__depthDisposeCallback=k}y.__boundDepthTexture=j}if(M.depthTexture&&!y.__autoAllocateDepthBuffer)if(P)for(let j=0;j<6;j++)_e(y.__webglFramebuffer[j],M,j);else M.texture.mipmaps.length>0?_e(y.__webglFramebuffer[0],M,0):_e(y.__webglFramebuffer,M,0);else if(P){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=n.createRenderbuffer(),Xe(y.__webglDepthbuffer[j],M,!1);else{let k=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,st)}}else if(M.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Xe(y.__webglDepthbuffer,M,!1);else{let k=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(M,y,P){let j=i.get(M);y!==void 0&&te(j.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&Le(M)}function Ie(M){let y=M.texture,P=i.get(M),j=i.get(y);M.addEventListener("dispose",O),I(M);let k=M.textures,st=M.isWebGLCubeRenderTarget===!0,ot=k.length>1;if(ot||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=y.version,a.memory.textures++),st){P.__webglFramebuffer=[];for(let X=0;X<6;X++)if(y.mipmaps.length>0){P.__webglFramebuffer[X]=[];for(let Q=0;Q<y.mipmaps.length;Q++)P.__webglFramebuffer[X][Q]=n.createFramebuffer()}else P.__webglFramebuffer[X]=n.createFramebuffer()}else{if(y.mipmaps.length>0){P.__webglFramebuffer=[];for(let X=0;X<y.mipmaps.length;X++)P.__webglFramebuffer[X]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(ot)for(let X=0,Q=k.length;X<Q;X++){let ct=i.get(k[X]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(M.samples>0&&dt(M)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let X=0;X<k.length;X++){let Q=k[X];P.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[X]);let ct=r.convert(Q.format,Q.colorSpace),ut=r.convert(Q.type),C=A(Q.internalFormat,ct,ut,Q.normalized,Q.colorSpace,M.isXRRenderTarget===!0),z=se(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,z,C,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,P.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),Xe(P.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ft(n.TEXTURE_CUBE_MAP,y);for(let X=0;X<6;X++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)te(P.__webglFramebuffer[X][Q],M,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,Q);else te(P.__webglFramebuffer[X],M,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);S(y)?b(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let X=0,Q=k.length;X<Q;X++){let ct=k[X],ut=i.get(ct),C=n.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(C=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,ut.__webglTexture),ft(C,ct),te(P.__webglFramebuffer,M,ct,n.COLOR_ATTACHMENT0+X,C,0),S(ct)&&b(C)}e.unbindTexture()}else{let X=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(X=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(X,j.__webglTexture),ft(X,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)te(P.__webglFramebuffer[Q],M,y,n.COLOR_ATTACHMENT0,X,Q);else te(P.__webglFramebuffer,M,y,n.COLOR_ATTACHMENT0,X,0);S(y)?b(X):y.mipmaps.length>0&&n.texParameteri(X,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}M.depthBuffer&&Le(M)}function F(M){let y=M.textures;for(let P=0,j=y.length;P<j;P++){let k=y[P];if(S(k)&&k.mipmapsAutoUpdate===!0){let st=E(M),ot=i.get(k).__webglTexture;e.bindTexture(st,ot),b(st),e.unbindTexture()}}}let De=[];function le(M){if(M.samples>0){if(dt(M)===!1){let y=M.textures,P=M.width,j=M.height,k=n.COLOR_BUFFER_BIT,st=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=i.get(M),X=y.length>1;if(X)for(let ct=0;ct<y.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let ct=0;ct<y.length;ct++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(k|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(k|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ot.__webglColorRenderbuffer[ct]);let ut=i.get(y[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,P,j,0,0,P,j,k,n.NEAREST),l===!0&&(De.length=0,De.push(n.COLOR_ATTACHMENT0+ct),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&De.push(st),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let ct=0;ct<y.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,ot.__webglColorRenderbuffer[ct]);let ut=i.get(y[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let y=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function se(M){return Math.min(s.maxSamples,M.samples)}function dt(M){let y=i.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function me(M){let y=a.render.frame;h.get(M)!==y&&(h.set(M,y),M.update())}function Lt(M,y){let P=M.colorSpace,j=M.format,k=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||P!==fs&&P!==Xn&&(Zt.getTransfer(P)===ee?(j!==xn||k!==Ye)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",P)),y}function G(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=nt,this.getTextureUnits=pt,this.setTextureUnits=at,this.setTexture2D=_t,this.setTexture2DArray=bt,this.setTexture3D=Rt,this.setTextureCube=mt,this.rebindTextures=Ce,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=te,this.useMultisampledRTT=dt,this.dispose=Y}function R0(n,t){function e(i,s=Xn){let r,a=Zt.getTransfer(s);if(i===Ye)return n.UNSIGNED_BYTE;if(i===ca)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ha)return n.UNSIGNED_SHORT_5_5_5_1;if(i===el)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qo)return n.BYTE;if(i===tl)return n.SHORT;if(i===Ki)return n.UNSIGNED_SHORT;if(i===la)return n.INT;if(i===gn)return n.UNSIGNED_INT;if(i===Qe)return n.FLOAT;if(i===_n)return n.HALF_FLOAT;if(i===il)return n.ALPHA;if(i===sl)return n.RGB;if(i===xn)return n.RGBA;if(i===Tn)return n.DEPTH_COMPONENT;if(i===In)return n.DEPTH_STENCIL;if(i===ua)return n.RED;if(i===fa)return n.RED_INTEGER;if(i===li)return n.RG;if(i===da)return n.RG_INTEGER;if(i===pa)return n.RGBA_INTEGER;if(i===Os||i===Bs||i===zs||i===ks)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Os)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Os)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ma||i===ga||i===_a||i===xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===va||i===ya||i===Ma||i===ba||i===Sa||i===Vs||i===wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===va||i===ya)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ma)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ba)return r.COMPRESSED_R11_EAC;if(i===Sa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vs)return r.COMPRESSED_RG11_EAC;if(i===wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ta||i===Aa||i===Ea||i===Ra||i===Ca||i===Ia||i===Pa||i===La||i===Da||i===Na||i===Ua||i===Fa||i===Oa||i===Ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ta)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Aa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ea)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ra)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ca)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ia)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===La)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Da)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Na)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ua)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ba)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===za||i===ka||i===Va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===za)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ga||i===Ha||i===Gs||i===Wa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var C0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I0=`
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

}`,Tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new As(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new sn({vertexShader:C0,fragmentShader:I0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Al=class extends An{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,u=null,g=null,f=null,x=typeof XRWebGLBinding<"u",d=new Tl,p={},v=e.getContextAttributes(),S=null,b=null,E=[],A=[],_=new Vt,T=null,I=null,R=new Be;R.viewport=new he;let N=new Be;N.viewport=new he;let O=[R,N],L=new ra,V=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let _t=E[it];return _t===void 0&&(_t=new Wi,E[it]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(it){let _t=E[it];return _t===void 0&&(_t=new Wi,E[it]=_t),_t.getGripSpace()},this.getHand=function(it){let _t=E[it];return _t===void 0&&(_t=new Wi,E[it]=_t),_t.getHandSpace()};function U(it){let _t=A.indexOf(it.inputSource);if(_t===-1)return;let bt=E[_t];bt!==void 0&&(bt.update(it.inputSource,it.frame,c||a),bt.dispatchEvent({type:it.type,data:it.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",tt);for(let it=0;it<E.length;it++){let _t=A[it];_t!==null&&(A[it]=null,E[it].disconnect(_t))}V=null,Y=null,d.reset();for(let it in p)delete p[it];if(t.setRenderTarget(S),g=null,u=null,m=null,s=null,b=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),I!==null){let it=I.camera;it.fov=I.fov,it.zoom=I.zoom,it.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Rt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?In:Tn,Rt=v.stencil?Mi:gn);let Dt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new je(u.textureWidth,u.textureHeight,{format:xn,type:Ye,depthTexture:new Vn(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new je(g.framebufferWidth,g.framebufferHeight,{format:xn,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function tt(it){for(let _t=0;_t<it.removed.length;_t++){let bt=it.removed[_t],Rt=A.indexOf(bt);Rt>=0&&(A[Rt]=null,E[Rt].disconnect(bt))}for(let _t=0;_t<it.added.length;_t++){let bt=it.added[_t],Rt=A.indexOf(bt);if(Rt===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=A.length){A.push(bt),Rt=Dt;break}else if(A[Dt]===null){A[Dt]=bt,Rt=Dt;break}if(Rt===-1)break}let mt=E[Rt];mt&&mt.connect(bt)}}function Z(it,_t){_t===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(_t.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let _t=it.near,bt=it.far;d.texture!==null&&(d.depthNear>0&&(_t=d.depthNear),d.depthFar>0&&(bt=d.depthFar)),L.near=N.near=R.near=_t,L.far=N.far=R.far=bt,(V!==L.near||Y!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,Y=L.far),L.layers.mask=it.layers.mask|6,R.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Rt=it.parent,mt=L.cameras;Z(L,Rt);for(let Dt=0;Dt<mt.length;Dt++)Z(mt[Dt],Rt);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&it.isPerspectiveCamera&&(I={camera:it,fov:it.fov,zoom:it.zoom}),nt(it,L,Rt)};function nt(it,_t,bt){bt===null?it.matrix.copy(_t.matrixWorld):(it.matrix.copy(bt.matrixWorld),it.matrix.invert(),it.matrix.multiply(_t.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(_t.projectionMatrix),it.projectionMatrixInverse.copy(_t.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Br*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(it){l=it,u!==null&&(u.fixedFoveation=it),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=it)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(it){return p[it]};let pt=null;function at(it,_t){if(h=_t.getViewerPose(c||a),f=_t,h!==null){let bt=h.views;g!==null&&(t.setRenderTargetFramebuffer(b,g.framebuffer),t.setRenderTarget(b));let Rt=!1;bt.length!==L.cameras.length&&(L.cameras.length=0,Rt=!0);for(let It=0;It<bt.length;It++){let ft=bt[It],qt=null;if(g!==null)qt=g.getViewport(ft);else{let ne=m.getViewSubImage(u,ft);qt=ne.viewport,It===0&&(t.setRenderTargetTextures(b,ne.colorTexture,ne.depthStencilTexture),t.setRenderTarget(b))}let zt=O[It];zt===void 0&&(zt=new Be,zt.layers.enable(It),zt.viewport=new he,O[It]=zt),zt.matrix.fromArray(ft.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(ft.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(qt.x,qt.y,qt.width,qt.height),It===0&&(L.matrix.copy(zt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Rt===!0&&L.cameras.push(zt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){m=i.getBinding();let It=m.getDepthInformation(bt[0]);It&&It.isValid&&It.texture&&d.init(It,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),m=i.getBinding();for(let It=0;It<bt.length;It++){let ft=bt[It].camera;if(ft){let qt=p[ft];qt||(qt=new As,p[ft]=qt);let zt=m.getCameraImage(ft);qt.sourceTexture=zt}}}}for(let bt=0;bt<E.length;bt++){let Rt=A[bt],mt=E[bt];Rt!==null&&mt!==void 0&&mt.update(Rt,_t,c||a)}pt&&pt(it,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),f=null}let Bt=new Eh;Bt.setAnimationLoop(at),this.setAnimationLoop=function(it){pt=it},this.dispose=function(){}}},P0=new $t,Oh=new Ot;Oh.set(-1,0,0,0,1,0,0,0,1);function L0(n,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,fl(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,v,S,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),m(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&g(d,p,b)):p.isMeshMatcapMaterial?(r(d,p),f(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),x(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,v,S):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===We&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===We&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let v=t.get(p),S=v.envMap,b=v.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(P0.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Oh),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,v,S){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*v,d.scale.value=S*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function m(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function g(d,p,v){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function f(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){let v=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function D0(n,t,e,i){let s={},r={};function a(v,S){let b=S.program;i.uniformBlockBinding(v,b,s[v.id])}function o(v,S){let b=s[v.id];b===void 0&&(f(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",d));let E=S.program;i.updateUBOMapping(v,E);let A=t.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let S=n.createBuffer(),b=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],b=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,_=b.length;A<_;A++){let T=b[A];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)h(T[I],A,I,E);else h(T,A,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,b,E){if(u(v,S,b,E)===!0){let A=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let I=0;I<_.length;I++){let R=_[I],N=x(R,!0);m(R,v.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function m(v,S,b){typeof v=="number"||typeof v=="boolean"?S[b]=v:v.isMatrix3?(S[b]=v.elements[0],S[b+1]=v.elements[1],S[b+2]=v.elements[2],S[b+3]=0,S[b+4]=v.elements[3],S[b+5]=v.elements[4],S[b+6]=v.elements[5],S[b+7]=0,S[b+8]=v.elements[6],S[b+9]=v.elements[7],S[b+10]=v.elements[8],S[b+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-b),b):v.toArray(S,b)}function u(v,S,b,E){let A=v.value,_=S+"_"+b;if(Array.isArray(A)){E[_]===void 0&&(E[_]=[]);let T=E[_],I=!1;for(let R=0;R<A.length;R++)g(A[R],T,R)===!0&&(I=!0);return I}return g(A,E,_)}function g(v,S,b){if(S[b]===void 0)return typeof v=="number"||typeof v=="boolean"?S[b]=v:ArrayBuffer.isView(v)?S[b]=v.slice():S[b]=v.clone(),!0;{let E=S[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function f(v){let S=v.uniforms,b=0,E=16;for(let _=0,T=S.length;_<T;_++){let I=Array.isArray(S[_])?S[_]:[S[_]];for(let R=0,N=I.length;R<N;R++){let O=I[R],L=Array.isArray(O.value)?O.value:[O.value],V=Array.isArray(S[_])||Array.isArray(O.value),Y=b;for(let B=0,tt=L.length;B<tt;B++){let Z=L[B],nt=x(Z,V),pt=b%E,at=pt%nt.boundary,Bt=pt+at;b+=at,Bt!==0&&E-Bt<nt.storage&&(b+=E-Bt),B===0&&(Y=b),b+=nt.storage}let U=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new U((b-Y)/Float32Array.BYTES_PER_ELEMENT),O.__offset=Y}}let A=b%E;return A>0&&(b+=E-A),v.__size=b,v.__cache={},this}function x(v,S){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(v){let S=v.target;S.removeEventListener("dispose",d),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var N0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function U0(){return Pn===null&&(Pn=new bs(N0,16,16,li,_n),Pn.name="DFG_LUT",Pn.minFilter=Ge,Pn.magFilter=Ge,Pn.wrapS=Sn,Pn.wrapT=Sn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var Ka=class{constructor(t={}){let{canvas:e=Kc(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Ye}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=g,d=new Set([pa,da,fa]),p=new Set([Ye,gn,Ki,Mi,ca,ha]),v=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,A=null,_=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,L=null,V=null,Y=null;this._outputColorSpace=Ve;let U=0,B=0,tt=null,Z=-1,nt=null,pt=new he,at=new he,Bt=null,it=new At(0),_t=0,bt=e.width,Rt=e.height,mt=1,Dt=null,re=null,It=new he(0,0,bt,Rt),ft=new he(0,0,bt,Rt),qt=!1,zt=new ti,ne=new Wr,ie=!1,Ae=!1,te=new $t,Xe=new H,_e=new he,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Ie(){return tt===null?mt:1}let F=i;function De(w,D){return e.getContext(w,D)}let le,se,dt,me,Lt,G,M,y,P,j,k,st,ot,X,Q,ct,ut,C,z,J,et,lt,ht;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){let D="webgl2";if(F=De(D,w),F===null)throw De(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(w){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Nt("WebGLRenderer: "+w.message),w}function Ct(){le=new qp(F),le.init(),et=new R0(F,le),se=new Up(F,le,t,et),dt=new A0(F,le),se.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),L=F.createFramebuffer(),V=F.createFramebuffer(),Y=F.createFramebuffer(),me=new Jp(F),Lt=new f0,G=new E0(F,le,dt,Lt,se,et,me),M=new Xp(R),y=new Yu(F),lt=new Dp(F,y),P=new Yp(F,y,me,lt),j=new jp(F,P,y,lt,me),C=new $p(F,se,G),Q=new Fp(Lt),k=new u0(R,M,le,se,lt,Q),st=new L0(R,Lt),ot=new p0,X=new y0(le),ut=new Lp(R,M,dt,j,f,l),ct=new T0(R,j,se),ht=new D0(F,me,se,dt),z=new Np(F,le,me),J=new Zp(F,le,me),me.programs=k.programs,R.capabilities=se,R.extensions=le,R.properties=Lt,R.renderLists=ot,R.shadowMap=ct,R.state=dt,R.info=me}x!==Ye&&(I=new Qp(x,e.width,e.height,o,s,r));let rt=new Al(R,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(w){w===void 0||w===mt||(mt=w,this.setSize(bt,Rt,!1))},this.getSize=function(w){return w.set(bt,Rt)},this.setSize=function(w,D,K=!0){if(rt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=w,Rt=D,e.width=Math.floor(w*mt),e.height=Math.floor(D*mt),K===!0&&(e.style.width=w+"px",e.style.height=D+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(bt*mt,Rt*mt).floor()},this.setDrawingBufferSize=function(w,D,K){bt=w,Rt=D,mt=K,e.width=Math.floor(w*K),e.height=Math.floor(D*K),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(x===Ye){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(pt)},this.getViewport=function(w){return w.copy(It)},this.setViewport=function(w,D,K,W){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,D,K,W),dt.viewport(pt.copy(It).multiplyScalar(Ie()).round())},this.getScissor=function(w){return w.copy(ft)},this.setScissor=function(w,D,K,W){w.isVector4?ft.set(w.x,w.y,w.z,w.w):ft.set(w,D,K,W),dt.scissor(at.copy(ft).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(w){dt.setScissorTest(qt=w)},this.setOpaqueSort=function(w){Dt=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,K=!0){let W=0;if(w){let q=!1;if(tt!==null){let xt=tt.texture.format;q=d.has(xt)}if(q){let xt=tt.texture.type,St=p.has(xt),vt=ut.getClearColor(),Mt=ut.getClearAlpha(),Pt=vt.r,Ut=vt.g,Yt=vt.b;St?(v[0]=Pt,v[1]=Ut,v[2]=Yt,v[3]=Mt,F.clearBufferuiv(F.COLOR,0,v)):(S[0]=Pt,S[1]=Ut,S[2]=Yt,S[3]=Mt,F.clearBufferiv(F.COLOR,0,S))}else W|=F.COLOR_BUFFER_BIT}D&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),I!==null&&I.dispose(),ut.dispose(),ot.dispose(),X.dispose(),G.dispose(),Lt.dispose(),M.dispose(),j.dispose(),P.dispose(),lt.dispose(),ht.dispose(),k.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ul),rt.removeEventListener("sessionend",Fl),ci.stop()};function kt(w){w.preventDefault(),hl("WebGLRenderer: Context Lost."),N=!0}function Tt(){hl("WebGLRenderer: Context Restored."),N=!1;let w=me.autoReset,D=ct.enabled,K=ct.autoUpdate,W=ct.needsUpdate,q=ct.type;Ct(),me.autoReset=w,ct.enabled=D,ct.autoUpdate=K,ct.needsUpdate=W,ct.type=q}function gt(w){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Gt(w){let D=w.target;D.removeEventListener("dispose",Gt),xe(D)}function xe(w){ln(w),Lt.remove(w)}function ln(w){let D=Lt.get(w).programs;D!==void 0&&(D.forEach(function(K){k.releaseProgram(K)}),(w.isShaderMaterial||w.isNodeMaterial)&&k.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,K,W,q,xt){D===null&&(D=Le);let St=q.isMesh&&q.matrixWorld.determinantAffine()<0,vt=jh(w,D,K,W,q);dt.setMaterial(W,St);let Mt=K.index,Pt=1;if(W.wireframe===!0){if(Mt=P.getWireframeAttribute(K),Mt===void 0)return;Pt=2}let Ut=K.drawRange,Yt=K.attributes.position,Et=Ut.start*Pt,Xt=(Ut.start+Ut.count)*Pt;xt!==null&&(Et=Math.max(Et,xt.start*Pt),Xt=Math.min(Xt,(xt.start+xt.count)*Pt)),Mt!==null?(Et=Math.max(Et,0),Xt=Math.min(Xt,Mt.count)):Yt!=null&&(Et=Math.max(Et,0),Xt=Math.min(Xt,Yt.count));let ge=Xt-Et;if(ge<0||ge===1/0)return;lt.setup(q,W,vt,K,Mt);let ce,ae=z;if(Mt!==null&&(ce=y.get(Mt),ae=J,ae.setIndex(ce)),q.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*Ie()),ae.setMode(F.LINES)):ae.setMode(F.TRIANGLES);else if(q.isLine){let Ne=W.linewidth;Ne===void 0&&(Ne=1),dt.setLineWidth(Ne*Ie()),q.isLineSegments?ae.setMode(F.LINES):q.isLineLoop?ae.setMode(F.LINE_LOOP):ae.setMode(F.LINE_STRIP)}else q.isPoints?ae.setMode(F.POINTS):q.isSprite&&ae.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ae.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ne=q._multiDrawStarts,wt=q._multiDrawCounts,ke=q._multiDrawCount,Qt=Mt?y.get(Mt).bytesPerElement:1,hi=Lt.get(W).currentProgram.getUniforms();for(let Ue=0;Ue<ke;Ue++)hi.setValue(F,"_gl_DrawID",Ue),ae.render(Ne[Ue]/Qt,wt[Ue])}else if(q.isInstancedMesh)ae.renderInstances(Et,ge,q.count);else if(K.isInstancedBufferGeometry){let Ne=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,wt=Math.min(K.instanceCount,Ne);ae.renderInstances(Et,ge,wt)}else ae.render(Et,ge)};function Nl(w,D,K,W){O!==null&&w.isNodeMaterial&&O.setObject(W,w),ie===!0&&Q.setState(w,K,!1),w.transparent===!0&&w.side===rn&&w.forceSinglePass===!1?(w.side=We,w.needsUpdate=!0,ss(w,D,W),w.side=ri,w.needsUpdate=!0,ss(w,D,W),w.side=rn):ss(w,D,W)}this.compile=function(w,D,K=null){K===null&&(K=w),O!==null&&O.renderStart(w,D,K),A=X.get(K),A.init(D),T.push(A),K.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),w!==K&&w.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),Ae=this.localClippingEnabled,ie=Q.init(this.clippingPlanes,Ae),ie===!0&&Q.setGlobalState(this.clippingPlanes,D),O!==null&&ct.render(A.state.shadowsArray,K,D);let W=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let St=0;St<xt.length;St++){let vt=xt[St];Nl(vt,K,D,q),W.add(vt)}else Nl(xt,K,D,q),W.add(xt)}),A=T.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(w,D,K=null){let W=this.compile(w,D,K);return new Promise(q=>{function xt(){if(W.forEach(function(St){let Mt=Lt.get(St).currentProgram;(Mt===void 0||Mt.isReady())&&W.delete(St)}),W.size===0){q(w);return}setTimeout(xt,10)}le.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let so=null;function Jh(w){so&&so(w)}function Ul(){ci.stop()}function Fl(){ci.start()}let ci=new Eh;ci.setAnimationLoop(Jh),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(w){so=w,rt.setAnimationLoop(w),w===null?ci.stop():ci.start()},rt.addEventListener("sessionstart",Ul),rt.addEventListener("sessionend",Fl),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(w,D);let K=rt.enabled===!0&&rt.isPresenting===!0,W=I!==null&&(tt===null||K)&&I.begin(R,tt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(D),D=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,D,tt),A=X.get(w,T.length),A.init(D),A.state.textureUnits=G.getTextureUnits(),T.push(A),te.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ne.setFromArrayCamera(D):zt.setFromProjectionMatrix(te,en,D.reversedDepth),Ae=this.localClippingEnabled,ie=Q.init(this.clippingPlanes,Ae),E=ot.get(w,_.length),E.init(),_.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&ro(St,D,-1/0,R.sortObjects)}ro(w,D,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(A.state.lightsArray),R.sortObjects===!0&&E.sort(Dt,re),Ce=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ce&&ut.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ie===!0&&Q.beginShadows();let q=A.state.shadowsArray;if(ct.render(q,w,D),ie===!0&&Q.endShadows(),(W&&I.hasRenderPass())===!1){let St=E.opaque,vt=E.transmissive;if(A.setupLights(),D.isArrayCamera){let Mt=D.cameras;if(vt.length>0)for(let Pt=0,Ut=Mt.length;Pt<Ut;Pt++){let Yt=Mt[Pt];Bl(St,vt,w,Yt)}Ce&&ut.render(w);for(let Pt=0,Ut=Mt.length;Pt<Ut;Pt++){let Yt=Mt[Pt];Ol(E,w,Yt,Yt.viewport)}}else vt.length>0&&Bl(St,vt,w,D),Ce&&ut.render(w),Ol(E,w,D)}tt!==null&&B===0&&(G.updateMultisampleRenderTarget(tt),G.updateRenderTargetMipmap(tt)),W&&I.end(R),w.isScene===!0&&w.onAfterRender(R,w,D),lt.resetDefaultState(),Z=-1,nt=null,T.pop(),T.length>0?(A=T[T.length-1],G.setTextureUnits(A.state.textureUnits),ie===!0&&Q.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,O!==null&&O.renderEnd()};function ro(w,D,K,W){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let St=D.isArrayCamera?ne:zt;if(!w.frustumCulled||w.intersectsFrustum(St)){W&&_e.setFromMatrixPosition(w.matrixWorld).applyMatrix4(te);let vt=j.update(w),Mt=w.material;Mt.visible&&E.push(w,vt,Mt,K,_e.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let St=D.isArrayCamera?ne:zt;if(!w.frustumCulled||w.intersectsFrustum(St)){let vt=j.update(w),Mt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),_e.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),_e.copy(vt.boundingSphere.center)),_e.applyMatrix4(w.matrixWorld).applyMatrix4(te)),Array.isArray(Mt)){let Pt=vt.groups;for(let Ut=0,Yt=Pt.length;Ut<Yt;Ut++){let Et=Pt[Ut],Xt=Mt[Et.materialIndex];Xt&&Xt.visible&&E.push(w,vt,Xt,K,_e.z,Et,D)}}else Mt.visible&&E.push(w,vt,Mt,K,_e.z,null,D)}}}let xt=w.children;for(let St=0,vt=xt.length;St<vt;St++)ro(xt[St],D,K,W)}function Ol(w,D,K,W){let{opaque:q,transmissive:xt,transparent:St}=w;A.setupLightsView(K),ie===!0&&Q.setGlobalState(R.clippingPlanes,K),W&&dt.viewport(pt.copy(W)),q.length>0&&Ks(q,D,K),xt.length>0&&Ks(xt,D,K),St.length>0&&Ks(St,D,K),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Bl(w,D,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[W.id]===void 0){let Et=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[W.id]=new je(1,1,{generateMipmaps:!0,type:Et?_n:Ye,minFilter:Wn,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let xt=A.state.transmissionRenderTarget[W.id],St=W.viewport||pt;xt.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),Mt=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(it),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),Ce&&ut.render(K);let Ut=R.toneMapping;R.toneMapping=Cn;let Yt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),A.setupLightsView(W),ie===!0&&Q.setGlobalState(R.clippingPlanes,W),Ks(w,K,W),G.updateMultisampleRenderTarget(xt),G.updateRenderTargetMipmap(xt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Xt=0,ge=D.length;Xt<ge;Xt++){let ce=D[Xt],{object:ae,geometry:Ne,material:wt,group:ke}=ce;if(wt.side===rn&&ae.layers.test(W.layers)){let Qt=wt.side;wt.side=We,wt.needsUpdate=!0,zl(ae,K,W,Ne,wt,ke),wt.side=Qt,wt.needsUpdate=!0,Et=!0}}Et===!0&&(G.updateMultisampleRenderTarget(xt),G.updateRenderTargetMipmap(xt))}R.setRenderTarget(vt,Mt,Pt),R.setClearColor(it,_t),Yt!==void 0&&(W.viewport=Yt),R.toneMapping=Ut}function Ks(w,D,K){let W=D.isScene===!0?D.overrideMaterial:null;for(let q=0,xt=w.length;q<xt;q++){let St=w[q],{object:vt,geometry:Mt,group:Pt}=St,Ut=St.material;Ut.allowOverride===!0&&W!==null&&(Ut=W),vt.layers.test(K.layers)&&zl(vt,D,K,Mt,Ut,Pt)}}function zl(w,D,K,W,q,xt){O!==null&&q.isNodeMaterial&&O.setObject(w,q),w.onBeforeRender(R,D,K,W,q,xt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(R,D,K,W,w,xt),q.transparent===!0&&q.side===rn&&q.forceSinglePass===!1?(q.side=We,q.needsUpdate=!0,R.renderBufferDirect(K,D,W,q,w,xt),q.side=ri,q.needsUpdate=!0,R.renderBufferDirect(K,D,W,q,w,xt),q.side=rn):R.renderBufferDirect(K,D,W,q,w,xt),w.onAfterRender(R,D,K,W,q,xt)}function kl(w){let D=0;for(let K of w)K.texture!==null&&D++;return D}function ss(w,D,K){D.isScene!==!0&&(D=Le);let W=Lt.get(w),q=A.state.lights,xt=A.state.shadowsArray,St=q.state.version,vt=k.getParameters(w,q.state,xt,D,K,A.state.lightProbeGridArray),Mt=k.getProgramCacheKey(vt),Pt=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,W.fog=D.fog;let Ut=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=M.get(w.envMap||W.environment,Ut),W.envMapRotation=W.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",Gt),Pt=new Map,W.programs=Pt,W.programVariants=new Map);let Yt=Pt.get(Mt);if(Yt!==void 0){if(W.currentProgram===Yt&&W.lightsStateVersion===St)return Gl(w,vt),Yt}else vt.uniforms=k.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,K,vt),w.onBeforeCompile(vt,R),Yt=k.acquireProgram(vt,Mt),Pt.set(Mt,Yt),W.uniforms=vt.uniforms;let Et=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=Q.uniform),Gl(w,vt),W.needsLights=Qh(w),W.lightsStateVersion=St,W.needsLights&&(Et.ambientLightColor.value=q.state.ambient,Et.sunLights.value=q.state.sun,Et.sunLightShadows.value=q.state.sunShadow,Et.directionalLights.value=q.state.directional,Et.directionalLightShadows.value=q.state.directionalShadow,Et.spotLights.value=q.state.spot,Et.spotLightShadows.value=q.state.spotShadow,Et.rectAreaLights.value=q.state.rectArea,Et.ltc_1.value=q.state.rectAreaLTC1,Et.ltc_2.value=q.state.rectAreaLTC2,Et.pointLights.value=q.state.point,Et.pointLightShadows.value=q.state.pointShadow,Et.hemisphereLights.value=q.state.hemi,Et.sunShadowMatrix.value=q.state.sunShadowMatrix,Et.sunShadowCascade.value=q.state.sunShadowCascade,Et.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Et.spotLightMatrix.value=q.state.spotLightMatrix,Et.spotLightMap.value=q.state.spotLightMap,Et.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=kl(A.state.lightProbeGridArray),W.currentProgram=Yt,W.uniformsList=null,Yt}function $h(w,D,K,W,q){let xt=Lt.get(w),St=xt.currentProgram.id+","+W+","+q,vt=xt.programVariants.get(St);return vt===void 0?(vt=ss(w,D,K),xt.programVariants.set(St,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=W,xt.toneMapping=q),vt}function Vl(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=Qi.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Gl(w,D){let K=Lt.get(w);K.outputColorSpace=D.outputColorSpace,K.batching=D.batching,K.batchingColor=D.batchingColor,K.instancing=D.instancing,K.instancingColor=D.instancingColor,K.instancingMorph=D.instancingMorph,K.skinning=D.skinning,K.morphTargets=D.morphTargets,K.morphNormals=D.morphNormals,K.morphColors=D.morphColors,K.morphTargetsCount=D.morphTargetsCount,K.numClippingPlanes=D.numClippingPlanes,K.numIntersection=D.numClipIntersection,K.vertexAlphas=D.vertexAlphas,K.vertexTangents=D.vertexTangents,K.toneMapping=D.toneMapping}function jh(w,D,K,W,q){D.isScene!==!0&&(D=Le),G.resetTextureUnits();let xt=D.fog,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?D.environment:null,vt=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Zt.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pt=M.get(W.envMap||St,Mt),Ut=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Yt=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Et=!!K.morphAttributes.position,Xt=!!K.morphAttributes.normal,ge=!!K.morphAttributes.color,ce=Cn;W.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ce=R.toneMapping);let ae=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ne=ae!==void 0?ae.length:0,wt=Lt.get(W),ke=A.state.lights;if(ie===!0&&(Ae===!0||w!==nt)){let ue=w===nt&&W.id===Z;Q.setState(W,w,ue)}let Qt=!1,hi=!1;W.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==ke.state.version||q.isBatchedMesh&&wt.batching===!1||!q.isBatchedMesh&&wt.batching===!0||q.isBatchedMesh&&wt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&wt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&wt.instancing===!1||!q.isInstancedMesh&&wt.instancing===!0||q.isSkinnedMesh&&wt.skinning===!1||!q.isSkinnedMesh&&wt.skinning===!0||q.isInstancedMesh&&wt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&wt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&wt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&wt.instancingMorph===!1&&q.morphTexture!==null||wt.envMap!==Pt||W.fog===!0&&wt.fog!==xt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Q.numPlanes||wt.numIntersection!==Q.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==Yt||wt.morphTargets!==Et||wt.morphNormals!==Xt||wt.morphColors!==ge||wt.morphTargetsCount!==Ne||wt.numLightProbeGrids!==kl(A.state.lightProbeGridArray)?Qt=!0:(wt.outputColorSpace!==vt||wt.toneMapping!==ce)&&(hi=!0):(Qt=!0,wt.__version=W.version);let Ue=wt.currentProgram;(Qt===!0||hi===!0)&&(Ue=hi===!0?$h(W,D,q,vt,ce):ss(W,D,q),O&&W.isNodeMaterial&&O.onUpdateProgram(W,Ue,wt));let Qs=!1,Yn=!1,ui=!1,Kt=Ue.getUniforms(),Ee=wt.uniforms;if(dt.useProgram(Ue.program)&&(Qs=!0,Yn=!0,ui=!0),W.id!==Z&&(Z=W.id,Yn=!0),Qs||nt!==w){dt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Kt.setValue(F,"projectionMatrix",w.projectionMatrix),Kt.setValue(F,"viewMatrix",w.matrixWorldInverse);let be=Kt.map.cameraPosition;be!==void 0&&be.setValue(F,Xe.setFromMatrixPosition(w.matrixWorld)),se.logarithmicDepthBuffer&&Kt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Kt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),nt!==w&&(nt=w,Yn=!0,ui=!0)}if(wt.needsLights&&(ke.state.sunShadowMap.length>0&&Kt.setValue(F,"sunShadowMap",ke.state.sunShadowMap,G),ke.state.directionalShadowMap.length>0&&Kt.setValue(F,"directionalShadowMap",ke.state.directionalShadowMap,G),ke.state.spotShadowMap.length>0&&Kt.setValue(F,"spotShadowMap",ke.state.spotShadowMap,G),ke.state.pointShadowMap.length>0&&Kt.setValue(F,"pointShadowMap",ke.state.pointShadowMap,G)),q.isSkinnedMesh){Kt.setOptional(F,q,"bindMatrix"),Kt.setOptional(F,q,"bindMatrixInverse");let ue=q.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),Kt.setValue(F,"boneTexture",ue.boneTexture,G))}q.isBatchedMesh&&(Kt.setOptional(F,q,"batchingTexture"),Kt.setValue(F,"batchingTexture",q._matricesTexture,G),Kt.setOptional(F,q,"batchingIdTexture"),Kt.setValue(F,"batchingIdTexture",q._indirectTexture,G),Kt.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&Kt.setValue(F,"batchingColorTexture",q._colorsTexture,G));let cn=K.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&C.update(q,K,Ue),(Yn||wt.receiveShadow!==q.receiveShadow)&&(wt.receiveShadow=q.receiveShadow,Kt.setValue(F,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&D.environment!==null&&(Ee.envMapIntensity.value=D.environmentIntensity),Ee.dfgLUT!==void 0&&(Ee.dfgLUT.value=U0()),Yn){if(Kt.setValue(F,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&Kh(Ee,ui),xt&&W.fog===!0&&st.refreshFogUniforms(Ee,xt),st.refreshMaterialUniforms(Ee,W,mt,Rt,A.state.transmissionRenderTarget[w.id]),wt.needsLights&&wt.numLightProbeGrids>0){let ue=b,be=0;for(let yn of A.state.lightProbeGridArray)yn.texture!==null&&(ue.textures[be]=yn.texture,ue.min[be]=yn.boundingBox.min,ue.max[be]=yn.boundingBox.max,ue.resolution[be]=yn.resolution,ue.intensity[be]=yn.intensity,be++);for(let yn in ue)ue[yn].length=be;Ee.probesSH.value=ue.textures,Ee.probesMin.value=ue.min,Ee.probesMax.value=ue.max,Ee.probesResolution.value=ue.resolution,Ee.probesIntensity.value=ue.intensity}Qi.upload(F,Vl(wt),Ee,G)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Qi.upload(F,Vl(wt),Ee,G),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Kt.setValue(F,"center",q.center),Kt.setValue(F,"modelViewMatrix",q.modelViewMatrix),Kt.setValue(F,"normalMatrix",q.normalMatrix),Kt.setValue(F,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let ue=W.uniformsGroups;for(let be=0,yn=ue.length;be<yn;be++){let Wl=ue[be];ht.update(Wl,Ue),ht.bind(Wl,Ue)}}return Ue}function Kh(w,D){w.ambientLightColor.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Qh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(w,D,K){let W=Lt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Lt.get(w.texture).__webglTexture=D,Lt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let K=Lt.get(w);K.__webglFramebuffer=D,K.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,K=0){tt=w,U=D,B=K;let W=null,q=!1,xt=!1;if(w){let vt=Lt.get(w);if(vt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(F.FRAMEBUFFER,vt.__webglFramebuffer),pt.copy(w.viewport),at.copy(w.scissor),Bt=w.scissorTest,dt.viewport(pt),dt.scissor(at),dt.setScissorTest(Bt),Z=-1;return}else if(vt.__webglFramebuffer===void 0)G.setupRenderTarget(w);else if(vt.__hasExternalTextures)G.rebindTextures(w,Lt.get(w.texture).__webglTexture,Lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ut=w.depthTexture;if(vt.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(w.width!==Ut.image.width||w.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(w)}}let Mt=w.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(xt=!0);let Pt=Lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pt[D])?W=Pt[D][K]:W=Pt[D],q=!0):w.samples>0&&G.useMultisampledRTT(w)===!1?W=Lt.get(w).__webglMultisampledFramebuffer:Array.isArray(Pt)?W=Pt[K]:W=Pt,pt.copy(w.viewport),at.copy(w.scissor),Bt=w.scissorTest}else pt.copy(It).multiplyScalar(mt).round(),at.copy(ft).multiplyScalar(mt).round(),Bt=qt;if(K!==0&&(W=L),dt.bindFramebuffer(F.FRAMEBUFFER,W)&&dt.drawBuffers(w,W),dt.viewport(pt),dt.scissor(at),dt.setScissorTest(Bt),q){let vt=Lt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,vt.__webglTexture,K)}else if(xt){let vt=D;for(let Mt=0;Mt<w.textures.length;Mt++){let Pt=Lt.get(w.textures[Mt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,K,vt)}}else if(w!==null&&K!==0){let vt=Lt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,K)}Z=-1};function Hl(w){let D=Lt.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=se.textureFormatReadable(w.format),D.__typeReadable=se.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,K,W,q,xt,St,vt=0){if(!(w&&w.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Pt=dt.getBoundFramebuffer(F.READ_FRAMEBUFFER);dt.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);try{let Ut=w.textures[vt],Yt=Ut.format,Et=Ut.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+vt);let Xt=Hl(Ut);if(Xt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-W&&K>=0&&K<=w.height-q&&F.readPixels(D,K,W,q,et.convert(Yt),et.convert(Et),xt)}finally{dt.bindFramebuffer(F.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,D,K,W,q,xt,St,vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(D>=0&&D<=w.width-W&&K>=0&&K<=w.height-q){let Pt=dt.getBoundFramebuffer(F.READ_FRAMEBUFFER);dt.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);let Ut=w.textures[vt],Yt=Ut.format,Et=Ut.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+vt);let Xt=Hl(Ut);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ge),F.bufferData(F.PIXEL_PACK_BUFFER,xt.byteLength,F.STREAM_READ),F.readPixels(D,K,W,q,et.convert(Yt),et.convert(Et),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(F.READ_FRAMEBUFFER,Pt);let ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await th(F,ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ge),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ge),F.deleteSync(ce),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,K=0){let W=Math.pow(2,-K),q=Math.floor(w.image.width*W),xt=Math.floor(w.image.height*W),St=D!==null?D.x:0,vt=D!==null?D.y:0;G.setTexture2D(w,0),dt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,St,vt,q,xt),dt.unbindTexture()},this.copyTextureToTexture=function(w,D,K=null,W=null,q=0,xt=0){let St,vt,Mt,Pt,Ut,Yt,Et,Xt,ge,ce=w.isCompressedTexture?w.mipmaps[xt]:w.image;if(K!==null)St=K.max.x-K.min.x,vt=K.max.y-K.min.y,Mt=K.isBox3?K.max.z-K.min.z:1,Pt=K.min.x,Ut=K.min.y,Yt=K.isBox3?K.min.z:0;else{let Kt=Math.pow(2,-q);St=Math.floor(w.width*Kt),vt=Math.floor(w.height*Kt),w.isDataArrayTexture?Mt=ce.depth:w.isData3DTexture?Mt=Math.floor(ce.depth*Kt):Mt=1,Pt=0,Ut=0,Yt=0}W!==null?(Et=W.x,Xt=W.y,ge=W.z):(Et=0,Xt=0,ge=0);let ae=et.convert(D.format),Ne=et.convert(D.type),wt;D.isData3DTexture?(G.setTexture3D(D,0),wt=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(G.setTexture2DArray(D,0),wt=F.TEXTURE_2D_ARRAY):(G.setTexture2D(D,0),wt=F.TEXTURE_2D),dt.activeTexture(F.TEXTURE0),dt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),dt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),dt.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let ke=dt.getParameter(F.UNPACK_ROW_LENGTH),Qt=dt.getParameter(F.UNPACK_IMAGE_HEIGHT),hi=dt.getParameter(F.UNPACK_SKIP_PIXELS),Ue=dt.getParameter(F.UNPACK_SKIP_ROWS),Qs=dt.getParameter(F.UNPACK_SKIP_IMAGES);dt.pixelStorei(F.UNPACK_ROW_LENGTH,ce.width),dt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce.height),dt.pixelStorei(F.UNPACK_SKIP_PIXELS,Pt),dt.pixelStorei(F.UNPACK_SKIP_ROWS,Ut),dt.pixelStorei(F.UNPACK_SKIP_IMAGES,Yt);let Yn=w.isDataArrayTexture||w.isData3DTexture,ui=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let Kt=Lt.get(w),Ee=Lt.get(D),cn=Lt.get(Kt.__renderTarget),ue=Lt.get(Ee.__renderTarget);dt.bindFramebuffer(F.READ_FRAMEBUFFER,cn.__webglFramebuffer),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let be=0;be<Mt;be++)Yn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(w).__webglTexture,q,Yt+be),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(D).__webglTexture,xt,ge+be)),F.blitFramebuffer(Pt,Ut,Pt+St,Ut+vt,Et,Xt,Et+St,Xt+vt,F.DEPTH_BUFFER_BIT,F.NEAREST);dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Lt.has(w)){let Kt=Lt.get(w),Ee=Lt.get(D);dt.bindFramebuffer(F.READ_FRAMEBUFFER,V),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Y);for(let cn=0;cn<Mt;cn++)Yn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.__webglTexture,q,Yt+cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Kt.__webglTexture,q),ui?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.__webglTexture,xt,ge+cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,xt),q!==0?F.blitFramebuffer(Pt,Ut,Pt+St,Ut+vt,Et,Xt,Et+St,Xt+vt,F.COLOR_BUFFER_BIT,F.NEAREST):ui?F.copyTexSubImage3D(wt,xt,Et,Xt,ge+cn,Pt,Ut,St,vt):F.copyTexSubImage2D(wt,xt,Et,Xt,Pt,Ut,St,vt);dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ui?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(wt,xt,Et,Xt,ge,St,vt,Mt,ae,Ne,ce.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,xt,Et,Xt,ge,ce.width,ce.height,Mt,ae,ce.data):F.texSubImage3D(wt,xt,Et,Xt,ge,St,vt,Mt,ae,Ne,ce):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xt,Et,Xt,St,vt,ae,Ne,ce.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xt,Et,Xt,ce.width,ce.height,ae,ce.data):F.texSubImage2D(F.TEXTURE_2D,xt,Et,Xt,St,vt,ae,Ne,ce);dt.pixelStorei(F.UNPACK_ROW_LENGTH,ke),dt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qt),dt.pixelStorei(F.UNPACK_SKIP_PIXELS,hi),dt.pixelStorei(F.UNPACK_SKIP_ROWS,Ue),dt.pixelStorei(F.UNPACK_SKIP_IMAGES,Qs),xt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(wt),dt.unbindTexture()},this.initRenderTarget=function(w){Lt.get(w).__webglFramebuffer===void 0&&G.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?G.setTextureCube(w,0):w.isData3DTexture?G.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?G.setTexture2DArray(w,0):G.setTexture2D(w,0),dt.unbindTexture()},this.resetState=function(){U=0,B=0,tt=null,dt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var ns=n=>{let t=n*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Bh=new Map,eo=new At,pe=n=>{if(Array.isArray(n))return n;let t=Bh.get(n);return t||(eo.set(n),Bh.set(n,t=[eo.r,eo.g,eo.b])),t},jt=(n,t,e)=>(n=pe(n),t=pe(t),[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e]),an=(n,t,e)=>new H(n,t,e),F0=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),zh={},O0=n=>zh[n]||(zh[n]=(()=>{let t=new Es(1,n).attributes.position,e=[];for(let i=0;i<t.count;i++)e.push([t.getX(i),t.getY(i),t.getZ(i)]);return e})()),Dn=class{constructor(t=1){this.p=[],this.n=[],this.c=[],this.a=[],this.r=ns(t),this.m=new $t,this.st=[],this.fires=[],this.smokes=[],this.lamps=[],this.ao=1,this.kind=0,this.em=0,this.top=0}push(t=0,e=0,i=0,s=0,r=1,a=0,o=0){this.st.push(this.m.clone());let l=new $t().compose(an(t,e,i),new Re().setFromEuler(new mn(a,s,o,"YXZ")),Array.isArray(r)?an(...r):an(r,r,r));return this.m.multiply(l),this}pop(){return this.m=this.st.pop(),this}at(t,e,i){return an(t,e,i).applyMatrix4(this.m)}j(t,e){if(t=pe(t),!e)return t;let i=1+(this.r()-.5)*2*e,s=(this.r()-.5)*e*.35;return[t[0]*i*(1+s),t[1]*i,t[2]*i*(1-s)]}tri(t,e,i,s,r,a,o,l){let c=[t,e,i].map(m=>an(m[0],m[1],m[2]).applyMatrix4(this.m)),h;if(r){let m=new Ot().getNormalMatrix(this.m);h=[r,a,o].map(u=>an(u[0],u[1],u[2]).applyMatrix3(m).normalize())}else{let m=c[1].clone().sub(c[0]).cross(c[2].clone().sub(c[0]));if(m.lengthSq()<1e-12)return;m.normalize(),h=[m,m,m]}for(let m=0;m<3;m++){let u=c[m],g=u.y,f=this.ao&&h[m].y<.75?.6+.4*F0(-.1,1.5,g):1,x=Array.isArray(s[0])?s[m]:s;this.p.push(u.x,u.y,u.z),this.n.push(h[m].x,h[m].y,h[m].z),this.c.push(x[0]*f,x[1]*f,x[2]*f),this.a.push(this.em,l?l[m]:0,this.kind),g>this.top&&(this.top=g)}}quad(t,e,i,s,r,a){r=pe(r),this.tri(t,e,i,r,0,0,0,a&&[a[0],a[1],a[2]]),this.tri(t,i,s,r,0,0,0,a&&[a[0],a[2],a[3]])}box(t,e,i,s,r,a,o,l={}){let c=this.j(o,l.j??.05);(l.ry||l.rx||l.rz)&&(this.push(t,e,i,l.ry||0,1,l.rx||0,l.rz||0),t=e=i=0);let h=l.tp??1,m=l.tz??h,u=s/2,g=a/2,f=[[t-u,e,i-g],[t+u,e,i-g],[t+u,e,i+g],[t-u,e,i+g],[t-u*h,e+r,i-g*m],[t+u*h,e+r,i-g*m],[t+u*h,e+r,i+g*m],[t-u*h,e+r,i+g*m]];this.quad(f[3],f[2],f[6],f[7],c),this.quad(f[1],f[0],f[4],f[5],c),this.quad(f[2],f[1],f[5],f[6],c),this.quad(f[0],f[3],f[7],f[4],c),this.quad(f[7],f[6],f[5],f[4],l.top?pe(l.top):c),l.bot&&this.quad(f[0],f[1],f[2],f[3],c),(l.ry||l.rx||l.rz)&&this.pop()}beam(t,e,i,s,r={}){let a=an(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=a.length(),l=r.e||0,c=new $t().compose(an(...t),new Re().setFromUnitVectors(an(0,1,0),a.normalize()),an(1,1,1));this.st.push(this.m.clone()),this.m.multiply(c),r.n?this.cyl(0,-l,0,i/2,i/2*(r.tp||1),o+2*l,r.n,s,{cap:1}):this.box(0,-l,0,i,o+2*l,r.d||i,s,{bot:1,tp:r.tp}),this.pop()}cyl(t,e,i,s,r,a,o,l,c={}){l=pe(l);let h=c.smooth,m=c.rot||0,u=(s-r)/(a||1),g=(f,x,d)=>{let p=f/o*6.2832+m;return[t+Math.sin(p)*x,d,i+Math.cos(p)*x]};for(let f=0;f<o;f++){let x=c.j?this.j(l,c.j):l,d=g(f,s,e),p=g(f+1,s,e),v=g(f+1,r,e+a),S=g(f,r,e+a);if(h){let b=f/o*6.2832+m,E=(f+1)/o*6.2832+m,A=[Math.sin(b),u,Math.cos(b)],_=[Math.sin(E),u,Math.cos(E)];this.tri(d,p,v,x,A,_,_),r&&this.tri(d,v,S,x,A,_,A)}else this.tri(d,p,v,x),r&&this.tri(d,v,S,x);c.cap&&r&&this.tri(g(f,r,e+a),g(f+1,r,e+a),[t,e+a,i],c.top?pe(c.top):l),c.bot&&this.tri(g(f+1,s,e),g(f,s,e),[t,e,i],l)}}ball(t,e,i,s,r,a={}){let o=O0(a.d??1),l=a.rough??0,c=a.sy??1,h=this.r()*99,m=g=>1+l*(Math.sin(g[0]*3.1+h)*Math.cos(g[1]*2.7+h*1.3)+Math.sin(g[2]*3.7-h));r=pe(r);let u=a.c2?pe(a.c2):null;for(let g=0;g<o.length;g+=3){let f=[0,1,2].map(d=>{let p=o[g+d],v=s*m(p);return[t+p[0]*v,e+p[1]*v*c,i+p[2]*v]}),x=u?[0,1,2].map(d=>jt(r,u,(o[g+d][1]+1)/2)):this.j(r,a.j??.06);a.smooth?this.tri(f[0],f[1],f[2],x,o[g],o[g+1],o[g+2],a.fx?[a.fx,a.fx,a.fx]:0):this.tri(f[0],f[1],f[2],x,0,0,0,a.fx?[a.fx,a.fx,a.fx]:0)}}lathe(t,e,i,s,r,a,o={}){a=pe(a);for(let l=0;l<s.length-1;l++){let[c,h]=s[l],[m,u]=s[l+1],g=d=>{let p=s[Math.max(0,d-1)],v=s[Math.min(s.length-1,d+1)],S=Math.hypot(v[0]-p[0],v[1]-p[1])||1;return[(v[1]-p[1])/S,-(v[0]-p[0])/S]},f=g(l),x=g(l+1);for(let d=0;d<r;d++){let p=d/r*6.2832,v=(d+1)/r*6.2832,S=(A,_,T)=>[t+Math.sin(A)*_,e+T,i+Math.cos(A)*_],b=(A,_)=>[Math.sin(A)*_[0],_[1],Math.cos(A)*_[0]],E=o.rib&&d%2?a.map(A=>A*.86):a;c&&this.tri(S(p,c,h),S(v,c,h),S(v,m,u),E,b(p,f),b(v,f),b(v,x)),m&&this.tri(S(p,c,h),S(v,m,u),S(p,m,u),E,b(p,f),b(v,x),b(p,x))}}}slope(t,e,i,s,r,a,o,l={}){let c=(d,p,v)=>[d[0]+(p[0]-d[0])*v,d[1]+(p[1]-d[1])*v,d[2]+(p[2]-d[2])*v],h=l.sag||0,m=an(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(an(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize(),u=(d,p)=>[d[0]+m.x*p,d[1]+m.y*p,d[2]+m.z*p],g=l.th||.09,f=(d,p)=>{let v=c(c(t,e,d),c(s,i,d),p);return u(v,-h*Math.sin(p*Math.PI))},x=this.kind;this.kind=l.kind??1;for(let d=0;d<r;d++){let p=d/r,v=Math.min(1,(d+1.12)/r),S=f(0,p),b=f(1,p),E=Math.hypot(b[0]-S[0],b[1]-S[1],b[2]-S[2]),A=Math.max(1,Math.round(E/a)),_=d%2?.5:0;for(let T=0;T<A+(_?1:0);T++){let I=Math.max(0,(T-_)/A),R=Math.min(1,(T+1-_)/A);if(R-I<.01)continue;let N=(this.r()-.5)*.16/r,O=.015/Math.max(1,E),L=u(f(I+O,Math.max(0,p+N)),g*(1+this.r()*.5)),V=u(f(R-O,Math.max(0,p+N)),g*(1+this.r()*.5)),Y=u(f(R-O,v),.01),U=u(f(I+O,v),.01),B=this.j(o,l.j??.13);this.quad(L,V,Y,U,B);let tt=u(f(I+O,Math.max(0,p+N)),-.03),Z=u(f(R-O,Math.max(0,p+N)),-.03);this.quad(tt,Z,V,L,B.map(nt=>nt*.62))}}this.quad(u(s,-.04),u(i,-.04),u(e,-.04),u(t,-.04),jt(o,"#1c120a",.55)),this.kind=x}gable(t,e,i,s,r,a,o,l={}){let c=l.e??.35,h=s/2+(l.ex??c),m=r/2+c,u=e-a*c/(r/2),g=l.rows||Math.max(4,Math.round(Math.hypot(m,a)/.42)),f=e+a,x=l.tw||.42,d=l.lift||0;this.push(t,0,i),this.slope([-h,u,m],[h,u,m],[h,f,0],[-h,f,0],g,x,o,l),this.slope([h,u,-m],[-h,u,-m],[-h,f,0],[h,f,0],g,x,o,l);let p=pe(l.trim||"#5b3a1e");for(let v of[-1,1])for(let S of[-1,1])this.beam([v*(h+.03),u-.06,S*(m+.03)],[v*(h+.03),f+.08,0],.16,p,{d:.2});this.beam([-h-.08,f+.1,0],[h+.08,f+.1,0],.2,p),this.pop()}gfill(t,e,i,s,r,a,o){let l=[t,e,i-s/2],c=[t,e,i+s/2],h=[t,e+r,i];o>0?this.tri(c,l,h,pe(a)):this.tri(l,c,h,pe(a))}croof(t,e,i,s,r,a,o,l={}){r*=l.kind===3?1.05:1.55;let c=l.r1||0,h=l.rows||Math.max(3,Math.round(Math.hypot(s-c,r)/.42)),m=this.kind;this.kind=l.kind??1;let u=g=>c+(s-c)*(l.bell?Math.pow(1-g,l.kind===3?1.3:1.12):1-g);for(let g=0;g<h;g++){let f=g/h,x=Math.min(1,(g+1.1)/h),d=u(f)+.13,p=u(x),v=Math.max(5,Math.round(a*(.35+.65*u(f)/s))),S=g%2?.5:0;for(let b=0;b<v;b++){let E=(b+S)/v*6.2832,A=(b+1+S)/v*6.2832,_=(O,L,V)=>[t+Math.sin(O)*L,V,i+Math.cos(O)*L],T=(this.r()-.5)*.05,I=this.j(o,l.j??.2),R=_(E,d+T,e+r*f),N=_(A,d+T,e+r*f);this.quad(R,N,_(A,p,e+r*x+.02),_(E,p,e+r*x+.02),I),this.quad(_(E,d-.12,e+r*f-.08),_(A,d-.12,e+r*f-.08),N,R,I.map(O=>O*.5))}}this.kind=m}done(){let t=new nn;return t.setAttribute("position",new ye(this.p,3)),t.setAttribute("normal",new ye(this.n,3)),t.setAttribute("color",new ye(this.c,3)),t.setAttribute("fx",new ye(this.a,3)),t.computeBoundingSphere(),t}};var no=[{wood:"#7a4f2e",wood2:"#94663c",dark:"#432a18",stone:"#b3b5b4",stone2:"#8f9293",roof:"#4474b4",low:"#8a6a48",low2:"#667c92",trim:"#d9b062",post:"#5b3a20",ban:"#1f56ad",wall:"#7a4f2e",acc:"#b4342b",door:"#50311b"},{wood:"#95683c",wood2:"#b08250",dark:"#5a3a20",stone:"#d3b083",stone2:"#b98f60",roof:"#cf9f66",low:"#c4935a",low2:"#cc8f58",trim:"#1fa19d",post:"#8a5f36",ban:"#0f9296",wall:"#e2bd88",acc:"#c4552b",door:"#6b431f",gold:"#efb42e"},{wood:"#6f4a2b",wood2:"#8d6238",dark:"#3c2716",stone:"#bdb8a2",stone2:"#98937e",roof:"#6b9546",low:"#a08f50",low2:"#839549",trim:"#cf9f45",post:"#5f3f22",ban:"#2b7f36",wall:"#c9bd9c",acc:"#b5512a",door:"#4b2f1a"}],Wt=Math.PI;var Si=n=>n<1?0:n<4?1:n<8?2:n<13?3:n<18?4:5,on=(n,t)=>t<2?n.low:t<3?n.low2:n.roof,$={arch(n,t,e,i,s,r,a,o,l={}){n.push(t,e,i,a);let c=8,h=r-s/2,m=[];for(let g=0;g<=c;g++){let f=Wt-g/c*Wt;m.push([Math.cos(f)*s/2,h+Math.sin(f)*s/2*(l.pt||1),0])}let u=n.em;n.em=l.em||0,o=pe(o),n.quad([-s/2,0,0],[s/2,0,0],[s/2,h,0],[-s/2,h,0],o);for(let g=0;g<c;g++)n.tri([0,h,0],m[g+1],m[g],o);if(n.em=u,l.fr){let g=pe(l.fr),f=l.fw||.1;for(let x=0;x<c;x++)n.beam([m[x][0]*1.08,h+(m[x][1]-h)*1.08,0],[m[x+1][0]*1.08,h+(m[x+1][1]-h)*1.08,0],f,g);for(let x of[-1,1])n.beam([x*s*.54,0,0],[x*s*.54,h,0],f,g)}n.pop()},win(n,t,e,i,s,r,a,o=.5,l=.62){if(e===1)return $.arch(n,i,s,r,o*.8,l*1.25,a,"#4a2f1c",{em:.9,fr:t.trim,fw:.07});n.push(i,s,r,a),n.em=1,n.quad([-o/2,0,.02],[o/2,0,.02],[o/2,l,.02],[-o/2,l,.02],"#54381f"),n.em=0;let c=e===2?t.trim:t.dark;for(let h of[-1,1])n.box(h*o/2,-.04,.03,.08,l+.08,.1,c);if(n.box(0,-.08,.04,o+.2,.09,.16,c),n.box(0,l,.04,o+.2,.09,.14,c),n.box(0,0,.03,.05,l,.05,c),e===0)for(let h of[-1,1])n.box(h*(o/2+.17),0,.03,.24,l,.05,t.ban,{j:.1});n.pop()},door(n,t,e,i,s,r,a,o=.9,l=1.35){if(e===1){$.arch(n,i,s,r+0,o,l*1.1,a,t.door,{fr:t.trim,fw:.13,pt:1.15});return}n.push(i,s,r,a);for(let c=0;c<4;c++)n.box((c-1.5)*o/4,0,.03,o/4-.02,l,.07,t.door,{j:.15});for(let c of[-1,1])n.box(c*(o/2+.07),0,.05,.15,l+.1,.16,t.dark);n.box(0,l,.06,o+.42,.17,.2,t.dark),n.box(0,l*.3,.08,o,.07,.03,"#3a3a3e"),n.box(0,l*.72,.08,o,.07,.03,"#3a3a3e"),n.ball(o*.28,l*.5,.1,.05,t.trim,{d:0}),n.pop()},steps(n,t,e,i,s,r){for(let a=0;a<s;a++)n.box(t,0,e+(s-a)*.28-.14,i,.16*(a+1),.3,r,{j:.08})},banner(n,t,e,i,s=3.2,r=1,a=0){n.beam([e,a,i],[e,a+s,i],.11,t.dark,{n:5}),n.ball(e,a+s+.06,i,.1,t.trim,{d:0}),n.beam([e-.42*r,a+s-.15,i+.02],[e+.42*r,a+s-.15,i+.02],.07,t.dark),$.cloth(n,e,a+s-.18,i+.05,.72*r,1.35*r,t.ban,t.trim)},cloth(n,t,e,i,s,r,a,o){let c=n.kind;n.kind=0;for(let h=0;h<5;h++){let m=h/5,u=(h+1)/5,g=m*.5,f=u*.5,x=s/2,d=e-m*r,p=e-u*r,v=(b,E,A,_,T=p,I=p)=>{n.quad([t+b,T,i+_],[t+E,I,i+_],[t+E,d,i+_],[t+b,d,i+_],A,[f,f,g,g]),n.quad([t+E,I,i-_-.01],[t+b,T,i-_-.01],[t+b,d,i-_-.01],[t+E,d,i-_-.01],A,[f,f,g,g])},S=h===4;v(-x,0,a,.01,S?p+r*.12:p,S?p-r*.1:p),v(0,x,a,.01,S?p-r*.1:p,S?p+r*.12:p),o&&(v(-x,-x+s*.12,o,.02,S?p+r*.12:p,S?p+r*.07:p),v(x-s*.12,x,o,.02,S?p+r*.07:p,S?p+r*.12:p),(h===1||h===2)&&v(-s*.16,s*.16,o,.02))}n.kind=c},flag(n,t,e,i,s,r,a,o=0){n.push(t,e,i,o);let l=4;for(let c=0;c<l;c++){let h=c/l,m=(c+1)/l,u=x=>r/2*(1-x*.85),g=h*.6,f=m*.6;for(let x of[1,-1]){let d=[h*s,-u(h),x*.008],p=[m*s,-u(m),x*.008],v=[m*s,u(m),x*.008],S=[h*s,u(h),x*.008];x>0?n.quad(d,p,v,S,a,[g,f,f,g]):n.quad(p,d,S,v,a,[f,g,g,f])}}n.pop()},barrel(n,t,e,i=1,s=0){n.lathe(t,s,e,[[.26*i,0],[.32*i,.2*i],[.33*i,.4*i],[.27*i,.68*i],[0,.68*i]],9,"#8a5a30",{rib:1});for(let r of[.14,.5])n.cyl(t,s+r*i,e,.335*i,.335*i,.06*i,9,"#4b4d52")},crate(n,t,e,i=.7,s=0,r=0,a="#a5753f"){n.push(t,r,e,s),n.box(0,0,0,i,i,i,a,{j:.1});let o=i/2,l=jt(a,"#3a2413",.45);for(let c of[-1,1]){for(let h of[-1,1])n.box(c*o,0,h*o,.09,i+.02,.09,l);n.box(0,i-.06,c*o,i,.09,.08,l),n.box(0,0,c*o,i,.09,.08,l),n.box(c*o,i-.06,0,.08,.09,i,l)}n.pop()},sack(n,t,e,i=.4,s=0,r="#cdb07c"){n.ball(t,s+i*.62,e,i*.72,r,{sy:1,d:1,rough:.1,j:.05}),n.cyl(t,s+i*1.18,e,i*.16,i*.3,i*.25,5,jt(r,"#5a4020",.3))},logs(n,t,e,i,s=2.2,r=0,a=.2,o="#8a5c34"){n.push(t,0,e,r);let l=a,c=i,h=0;for(;c>0;){for(let m=0;m<c;m++){let u=(m-(c-1)/2)*a*2.02,g=(n.r()-.5)*.25;n.push(u,l,-s/2+g,0,1,Wt/2),n.cyl(0,0,0,a,a,s,7,n.j(o,.12),{cap:1,bot:1,top:"#d9ae74"}),n.pop()}if(l+=a*1.75,c--,++h>5)break}n.pop()},fence(n,t,e,i=.75){for(let s=0;s<t.length-1;s++){let[r,a]=[t[s],t[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),l=Math.max(1,Math.round(o/1.1));for(let c=0;c<=l;c++){let h=c/l,m=r[0]+(a[0]-r[0])*h,u=r[1]+(a[1]-r[1])*h;(c<l||s===t.length-2)&&n.box(m,0,u,.13,i*(1+n.r()*.14),.13,e,{j:.15,ry:n.r()})}for(let c of[.36,.72])n.beam([r[0],i*c,r[1]],[a[0],i*(c+(n.r()-.5)*.06),a[1]],.07,n.j(e,.1),{d:.05})}},brazier(n,t,e,i=1,s=1,r=0){for(let a=0;a<3;a++){let o=a/3*6.283;n.beam([t+Math.sin(o)*.3*s,r,e+Math.cos(o)*.3*s],[t+Math.sin(o)*.1*s,r+i,e+Math.cos(o)*.1*s],.07*s,"#34302f")}n.lathe(t,r+i-.12*s,e,[[.12*s,0],[.36*s,.3*s],[.3*s,.32*s],[.12*s,.2*s],[0,.2*s]],8,"#4a4340"),n.fires.push([...n.at(t,r+i+.1*s,e).toArray(),.85*s])},lamp(n,t,e,i,s=0,r=2.1){n.push(e,0,i,s),n.beam([0,0,0],[0,r,0],.12,t.post,{n:5}),n.beam([0,r-.12,0],[.55,r-.06,0],.08,t.post),n.beam([0,r-.55,0],[.35,r-.1,0],.06,t.post),n.em=1.4,n.box(.5,r-.5,0,.2,.27,.2,"#e8a53a",{j:0}),n.em=0,n.box(.5,r-.24,0,.28,.07,.28,"#33291f"),n.box(.5,r-.55,0,.25,.06,.25,"#33291f"),n.lamps.push([...n.at(.5,r-.37,0).toArray(),1]),n.pop()},chim(n,t,e,i,s,r,a){n.box(t,e,i,.55*r,s,.55*r,a,{j:.06});for(let o=0;o<s*5;o++)n.box(t+(n.r()-.5)*.3*r,e+n.r()*(s-.2),i+(n.r()<.5?-1:1)*.275*r,.22*r,.14,.05,a,{j:.22});n.box(t,e+s,i,.72*r,.13,.72*r,jt(a,"#222",.25)),n.box(t,e+s+.1,i,.34*r,.06,.34*r,"#1c1613"),n.smokes.push(n.at(t,e+s+.2,i).toArray())},rocks(n,t,e,i,s,r,a=.4){for(let o=0;o<i;o++){let l=n.r()*6.28,c=Math.sqrt(n.r())*s,h=a*(.5+n.r());n.ball(t+Math.sin(l)*c,h*.25,e+Math.cos(l)*c,h,r,{d:1,rough:.16,sy:.72,j:.1})}},stones(n,t,e,i,s,r,a=0){for(let o=0;o<s;o++){let l=n.r()*4|0,c=n.r()-.5,h=.26+n.r()*.3,m=.15+n.r()*.14,u=a+n.r()*Math.max(.01,e-m);l<2?n.box(c*(t-h),u,(l?1:-1)*i/2,h,m,.09,r,{j:.2}):n.box((l===2?1:-1)*t/2,u,c*(i-h),.09,m,h,r,{j:.2})}},rstones(n,t,e,i,s,r=0,a=t){for(let o=0;o<i;o++){let l=n.r()*6.283,c=r+n.r()*(e-.2),h=t+(a-t)*(c-r)/e;n.box(Math.sin(l)*h,c,Math.cos(l)*h,.3+n.r()*.34,.16+n.r()*.18,.12,s,{j:.22,ry:l})}},anvil(n,t,e){n.cyl(t,0,e,.24,.2,.42,7,"#6d4727",{cap:1}),n.box(t,.42,e,.2,.12,.16,"#3e4249"),n.box(t,.52,e,.56,.14,.2,"#565b63")},rack(n,t,e,i,s){n.push(e,0,i,s);for(let r of[-1,1])n.box(r*.75,0,0,.1,1.15,.1,t.post);n.box(0,.95,0,1.6,.09,.09,t.post),n.box(0,.3,0,1.6,.09,.09,t.post);for(let r=0;r<5;r++){let a=-.55+r*.28;n.beam([a,.05,.16],[a,1.45,.02],.05,t.wood2),r%2?n.box(a,1.4,.02,.13,.3,.04,"#b8bfc6",{tp:.1}):n.box(a+.1,1.18,.03,.24,.24,.04,"#b8bfc6")}n.pop()},target(n,t,e,i){n.push(t,0,e,i);for(let s of[-1,1])n.beam([s*.4,0,-.2],[s*.1,1.35,0],.07,"#6d4727");n.push(0,.85,.06,0,1,Wt/2-.12),[[.55,"#d9bd84"],[.4,"#b4342b"],[.25,"#f0e0bb"],[.11,"#b4342b"]].forEach(([s,r],a)=>n.cyl(0,0,0,s,s,.1+a*.02,12,r,{cap:1})),n.pop(),n.pop()},dummy(n,t,e,i){n.push(t,0,e,i),n.beam([0,0,0],[0,1.5,0],.1,"#6d4727"),n.beam([-.5,1.05,0],[.5,1.05,0],.09,"#6d4727"),n.cyl(0,.55,0,.2,.26,.65,7,"#cfae6b",{j:.1,cap:1}),n.ball(0,1.42,0,.19,"#d8bb7c"),n.cyl(0,1.5,0,.22,.04,.2,7,"#6b7077"),n.cyl(-.42,.82,.1,.02,.02,.02,4,"#444"),n.pop()},hay(n,t,e,i=1){n.lathe(t,0,e,[[.62*i,0],[.72*i,.3*i],[.52*i,.75*i],[.12*i,1.1*i],[0,1.12*i]],9,"#d8b14e",{rib:1})},bale(n,t,e,i,s=0){n.box(t,s,e,.9,.5,.5,"#d2aa48",{ry:i,j:.1}),n.box(t,s,e,.06,.52,.52,"#7a5a26",{ry:i})},horse(n,t,e,i,s="#7a4a28",r){n.push(t,0,e,i,.95);let a=jt(s,"#1c120a",.6);for(let[l,c]of[[-.17,.42],[.17,.42],[-.17,-.45],[.17,-.45]])n.beam([l,.72,c],[l,.1,c+.02],.13,s,{tp:.7}),n.box(l,0,c+.02,.12,.12,.14,a);n.push(0,.92,0,0,[.62,.72,1.5]),n.ball(0,0,0,.42,s,{d:1,j:.03}),n.pop();let o=r?[0,.35,1.12]:[0,1.62,.95];if(n.beam([0,1,.45],o,.27,s,{d:.34,tp:.75}),n.beam(o,[0,o[1]-.16,o[2]+.42],.2,s,{d:.24,tp:.75}),!r)for(let l of[-1,1])n.box(l*.07,o[1]+.06,o[2],.05,.16,.05,s);n.beam([0,1.2,.42],[0,o[1]+.08,o[2]-.12],.09,a,{d:.22}),n.beam([0,1.1,-.62],[0,.5,-.86],.12,a),n.pop()},cart(n,t,e,i,s){n.push(t,0,e,i);for(let r of[-1,1])$.wheel(n,r*.62,.42,0,.42);n.box(0,.5,0,1.05,.1,1.7,"#8a5c34");for(let r of[-1,1])n.box(r*.52,.6,0,.07,.34,1.7,"#9a6a3c",{j:.1});if(n.box(0,.6,-.82,1.05,.34,.07,"#9a6a3c"),n.beam([-.3,.55,.85],[-.24,.3,1.75],.07,"#6d4727"),n.beam([.3,.55,.85],[.24,.3,1.75],.07,"#6d4727"),s==="g")for(let r=0;r<5;r++)$.sack(n,(r%2-.5)*.5,-.5+r*.25,.3,.6);else if(s==="c")$.crate(n,-.2,-.4,.5,.1,.6),$.crate(n,.15,.2,.5,.3,.6);else if(s)for(let r=0;r<9;r++)n.ball((n.r()-.5)*.7,.72+n.r()*.15,(n.r()-.5)*1.2,.2,s,{d:0,j:.15});n.pop()},wheel(n,t,e,i,s){n.push(t,e,i,0,1,0,Wt/2);let r=10;for(let a=0;a<r;a++){let o=a/r*6.283,l=(a+1)/r*6.283;n.beam([Math.sin(o)*s,0,Math.cos(o)*s],[Math.sin(l)*s,0,Math.cos(l)*s],.09,"#5a3a20"),a%2&&n.beam([0,0,0],[Math.sin(o)*s,0,Math.cos(o)*s],.05,"#7a4f2c")}n.cyl(0,-.09,0,.1,.1,.18,6,"#3b3c40",{cap:1,bot:1}),n.pop()},well(n,t,e,i){n.push(e,0,i),n.cyl(0,0,0,.75,.72,.62,10,t.stone,{j:.16}),n.cyl(0,.62,0,.8,.8,.1,10,t.stone2,{j:.1}),n.cyl(0,.73,0,.55,.55,.01,10,"#1d2b33",{cap:1,top:"#24455a"});for(let s of[-1,1])n.box(s*.7,.6,0,.12,1.25,.12,t.post);n.beam([-.8,1.55,0],[.8,1.55,0],.12,t.wood2,{n:6}),n.gable(0,1.85,0,1.6,1.2,.55,t.roof,{rows:3,e:.12,trim:t.post}),n.beam([.1,1.5,0],[.1,1,0],.03,"#c9b07a"),n.cyl(.1,.8,0,.11,.14,.22,7,t.wood2,{cap:1}),n.pop()},crenel(n,t,e,i,s,r=.36,a=.3){for(let[o,l,c]of[[t,e,0],[e,t,1]]){let h=Math.max(2,Math.round(o/(r+a)));for(let m=0;m<=h;m++){if(c&&(m===0||m===h))continue;let u=-o/2+m*o/h;for(let g of[-1,1])c?n.box(g*l/2,i,u,.2,.3,r,s,{j:.05}):n.box(u,i,g*l/2,r,.3,.2,s,{j:.05})}}},dome(n,t,e,i,s,r,a={}){let o=n.kind;n.kind=2;let l=[],c=s*(a.h||1.05);for(let h=0;h<=9;h++){let m=h/9,u=s*Math.cos(m*Wt/2)*(1+.1*Math.sin(m*Wt)*(a.on??1));l.push([h===9?0:u,c*Math.sin(m*Wt/2)+(m>.7?(m-.7)*s*.5:0)])}n.lathe(t,e,i,l,a.n||18,r,{rib:a.rib??1}),n.beam([t,e+c+s*.12,i],[t,e+c+s*.12+.34*Math.sqrt(s),i],.06,"#f0c34a"),n.ball(t,e+c+s*.15+.14,i,.11*Math.sqrt(s)+.02,"#f0c34a",{d:1}),n.kind=o},finial(n,t,e,i,s,r){let a=[[0,0,0],[.22,.34,0],[.34,.72,0],[.62,.92,0]];for(let o=0;o<3;o++)n.beam([t+a[o][0]*s,e+a[o][1],i],[t+a[o+1][0]*s,e+a[o+1][1],i],.17-o*.03,r.trim);n.beam([t+.34*s,e+.74,i],[t+.2*s,e+1.02,i],.07,r.trim)},rune(n,t,e,i,s,r){n.push(e,0,i,r),n.box(0,0,0,.62,s,.3,t.stone,{tp:.6,j:.1});let a=n.em;n.em=.8;for(let o=0;o<3;o++)n.box((o%2-.5)*.12,s*(.25+o*.2),.14,.06,s*.16,.03,"#4c9a78",{j:0}),n.box(0,s*(.31+o*.2),.14,.2,.05,.03,"#4c9a78",{j:0,rz:.5});n.em=a,n.pop()}};function oe(n,t,e,i,s,r,a,o,l,c={}){n.push(s,c.y||0,r,c.ry||0);let h=on(t,c.t??i),m=c.base??.4;if(e===0){m&&(n.box(0,0,0,a+.24,m,o+.24,t.stone2,{j:.04}),$.stones(n,a+.24,m,o+.24,(a+o)*5|0,t.stone));let f=Math.max(3,Math.round(l/.34)),x=l/f,d=pe("#2a1a0f");if(n.box(0,m,0,a-.1,l,o-.1,d,{j:0}),!c.open)for(let S=0;S<f;S++){let b=jt(t.wood,t.wood2,n.r()),E=m+S*x;for(let A of[-1,1])n.box(0,E+.015,A*(o/2-.06),a+(S%2?.3:0),x-.03,.16,b,{j:.09}),n.box(A*(a/2-.06),E+.015,0,.16,x-.03,o+(S%2?0:.3),b,{j:.09})}for(let S of[-1,1])for(let b of[-1,1])n.box(S*a/2,m,b*o/2,.26,l+.05,.26,t.dark,{j:.1});let p=c.rh??o*.62,v=m+l;if(!c.noroof){for(let S of[-1,1]){n.gfill(S*(a/2-.02),v,0,o,p,t.wood2,S);for(let b=0;b<4;b++){let E=(b-1.5)*o/5;n.box(S*(a/2+.02),v,E,.06,Math.max(.1,p*(1-Math.abs(E)/(o/2))-.08),.07,t.dark)}n.box(S*(a/2+.02),v-.06,0,.14,.16,o,t.dark)}if(n.gable(0,v,0,a,o,p,h,{trim:i>2?t.trim:t.post,e:c.e??.4,sag:.1,ex:.5}),i>2&&!c.nofin)for(let S of[-1,1])$.finial(n,S*(a/2+.4),v+p+.1,0,S,t)}}else if(e===1){let f=t.wall;n.box(0,0,0,a+.22,m,o+.22,t.stone2,{j:.04}),n.box(0,m,0,a,l,o,f,{tp:.96,j:.03});for(let d=0;d<(a+o)*l*.8;d++){let p=n.r()*4|0,v=n.r()-.5,S=.3+n.r()*.3,b=m+n.r()*(l-.3),E=1-.04*(b-m)/l;p<2?n.box(v*(a-S)*E,b,(p?1:-1)*o/2*E,S,.17,.05,f,{j:.14}):n.box((p===2?1:-1)*a/2*E,b,v*(o-S)*E,.05,.17,S,f,{j:.14})}let x=m+l;if(!c.open){let d=Math.round(a/.8);for(let p=0;p<d;p++)for(let v of[1])n.beam([(p-(d-1)/2)*.8,x-.3,v*o/2*.9],[(p-(d-1)/2)*.8,x-.3,v*(o/2+.22)],.13,t.wood,{n:5})}if(n.box(0,x-.1,0,a*.96+.16,.14,o*.96+.16,i>2?t.trim:t.stone2,{j:.02}),!c.noroof){n.box(0,x+.02,0,a*.96,.1,o*.96,jt(f,"#8a5f36",.3),{j:.02}),n.push(0,0,0);for(let[d,p,v,S]of[[0,1,a*.96,.2],[0,-1,a*.96,.2],[1,0,.2,o*.96],[-1,0,.2,o*.96]])n.box(d*(a*.48-.1),x,p*(o*.48-.1),v,.32,S,f,{j:.04});i>1&&!c.nocren&&$.crenel(n,a*.96-.2,o*.96-.2,x+.3,f),n.pop()}}else{let f=(a+o)/4,x=a/(2*f),d=o/(2*f);n.push(0,0,0,0,[x,1,d]);let p=l*.9;n.cyl(0,0,0,f+.12,f,m+p,16,t.stone,{j:.1}),c.open||$.rstones(n,f+.06,m+p,f*24|0,t.stone,0,f);for(let v=0;v<12;v++){let S=(v+.5)/12*6.283;n.box(Math.sin(S)*(f+.02),m*.3,Math.cos(S)*(f+.02),.2,m*.7+p,.2,t.dark,{ry:S,j:.1})}if(n.cyl(0,m+p-.06,0,f+.16,f+.16,.16,16,t.wood2),!c.noroof){let v=c.rh??f*.82;n.croof(0,m+p+.02,0,f+.62,v,Math.round(f*9),h,{r1:f*.22,bell:1,kind:3,j:.16}),n.cyl(0,m+p-.05,0,f+.7,f+.66,.12,18,i>2?t.trim:t.wood2,{cap:0}),n.cyl(0,m+p+v-.1,0,f*.25,f*.2,.3,9,t.stone,{cap:1,j:.1,top:"#241a14"}),c.smoke&&n.smokes.push(n.at(0,m+p+v+.3,0).toArray())}n.pop()}let u=e===2?o/2+.1:e===1?o/2*.99+.02:o/2+.04,g=m;if(c.door!==0&&!c.open&&($.door(n,t,e,c.dx||0,e===2?.1:g,u,0,c.dw||.9,Math.min(c.dh||1.35,l*.8)),m>.3&&e!==2&&$.steps(n,c.dx||0,u-.02,(c.dw||.9)+.5,2,t.stone)),!c.open&&c.win!==0){let f=g+l*.42,x=Math.min(.55,l*.3);if(e===2)for(let d of[-.95,.95,-1.75,1.75])$.win(n,t,e,Math.sin(d)*(a/2+.08),f,Math.cos(d)*(o/2+.08),d,x,x*1.1);else{let d=Math.floor((a-1.4)/1.5),p=c.fl||1;for(let v=0;v<p;v++)for(let S=0;S<d;S++){let b=S%2?1:-1,E=b*(1.1+(S>>1)*1.45);Math.abs(E)<a/2-.3&&$.win(n,t,e,E,g+l/p*(v+.4),u,0,x,x*1.15)}for(let v of[-1,1])for(let S=0;S<p;S++)o>2&&$.win(n,t,e,v*(a/2+.03)*(e===1?.985:1),g+l/p*(S+.4),0,v*Wt/2,x,x*1.15)}}c.chim&&e!==2&&$.chim(n,a*.28,m+l,-o*.16,(e===0?o*.62:.5)+.5,1,t.stone),n.pop()}function qn(n,t,e,i,s,r,a,o,l={}){if(n.push(s,l.y||0,r),e===0){n.box(0,0,0,a*2.1,o*.22,a*2.1,t.stone2,{tp:.95}),$.stones(n,a*2.05,o*.22,a*2.05,26,t.stone);let c=a*.92,h=o*.2;for(let m of[-1,1])for(let u of[-1,1])n.beam([m*c,h,u*c],[m*c*.82,o,u*c*.82],.2,t.dark);for(let m=0;m<3;m++){let u=h+(o-h)*m/3,g=h+(o-h)*(m+1)/3,f=1-.18*m/3,x=1-.18*(m+1)/3;for(let[d,p]of[[0,1],[0,-1],[1,1],[1,-1]]){let v=(S,b,E)=>d?[p*c*E,b,S*c*E]:[S*c*E,b,p*c*E];n.beam(v(-1,u,f),v(1,g,x),.1,t.wood2),n.beam(v(1,u,f),v(-1,g,x),.1,t.wood2),n.beam(v(-1,g,x),v(1,g,x),.13,t.wood)}}i>2&&n.box(0,h,0,c*1.75,(o-h)*.6,c*1.75,t.wood,{tp:.9,j:.04}),n.box(0,o,0,a*2.5,.16,a*2.5,t.wood2);for(let m of[-1,1])for(let u of[-1,1])n.box(m*a*1.05,o,u*a*1.05,.14,1.55,.14,t.dark);for(let m of[-1,1])n.box(0,o+.12,m*a*1.18,a*2.5,.55,.1,t.wood,{j:.1}),n.box(m*a*1.18,o+.12,0,.1,.55,a*2.5,t.wood,{j:.1});n.croof(0,o+1.5,0,a*1.75,a*1.5,16,on(t,i),{bell:1}),n.beam([0,o+1.5+a*1.4,0],[0,o+2.5+a*1.5,0],.07,t.trim),$.flag(n,0,o+2.3+a*1.5,0,1,.5,t.ban,.4),l.fire!==0&&n.lamps.push([...n.at(0,o+.9,0).toArray(),1.4])}else if(e===1){n.box(0,0,0,a*2.2,o,a*2.2,t.wall,{tp:.82,j:.02}),n.push(0,0,0),$.stones(n,a*2.1,o*.5,a*2.1,30,t.wall),n.pop(),n.box(0,o*.62,0,a*1.96,.16,a*1.96,t.trim);for(let h=0;h<4;h++)$.win(n,t,e,Math.sin(h*Wt/2)*a*.96,o*.72,Math.cos(h*Wt/2)*a*.96,h*Wt/2,.5,.6);n.box(0,o,0,a*2.25,.2,a*2.25,t.stone2),$.crenel(n,a*2.05,a*2.05,o+.2,t.wall,.3,.22);let c=a*.62;n.cyl(0,o+.2,0,c,c,.8,10,t.wall);for(let h=0;h<5;h++)$.arch(n,Math.sin(h*1.2566)*(c+.01),o+.3,Math.cos(h*1.2566)*(c+.01),.34,.6,h*1.2566,"#4a2f1c",{em:1});$.dome(n,0,o+1,0,c*1.12,i>3?t.gold:t.trim,{n:14}),l.fire!==0&&n.lamps.push([...n.at(0,o+.8,0).toArray(),1.2])}else{n.cyl(0,0,0,a*1.18,a*.9,o,14,t.stone,{j:.1}),$.rstones(n,a*1.16,o,60,t.stone,0,a*.9);for(let c=0;c<3;c++)$.win(n,t,e,Math.sin(c*2.1+.3)*a*1.02,o*(.35+c*.16),Math.cos(c*2.1+.3)*a*1.02,c*2.1+.3,.3,.5);n.cyl(0,o-.1,0,a*.95,a*1.35,.35,14,t.wood2,{cap:1});for(let c=0;c<12;c++){let h=c/12*6.283,m=(c+1)/12*6.283,u=a*1.28;n.box(Math.sin(h)*u,o+.22,Math.cos(h)*u,.13,.65,.13,t.dark,{ry:h}),n.beam([Math.sin(h)*u,o+.75,Math.cos(h)*u],[Math.sin(m)*u,o+.75,Math.cos(m)*u],.1,t.wood),n.beam([Math.sin(h)*u,o+.48,Math.cos(h)*u],[Math.sin(m)*u,o+.48,Math.cos(m)*u],.07,t.wood)}l.fire!==0?$.brazier(n,0,0,.55,1.5,o+.22):n.croof(0,o+1,0,a*1.5,a*1.3,16,on(t,i),{bell:1,kind:3})}l.door&&$.door(n,t,e,0,.05,a*(e===2?1.19:1.11),0,.8,1.3),n.pop()}var B0={main(n,t,e,i){n.cyl(0,-.3,0,7.5,7.2,.55,32,t.stone2,{cap:1,top:jt(t.stone,e===1?"#e8cfa0":"#8f8a7c",.4),j:.1}),n.push(0,.25,-.8);let s=.86+i*.06;if(n.push(0,0,0,0,s),e===0){if(oe(n,t,0,i,0,0,8.4,5,2.5,{rh:3.5,door:0,chim:1,base:.6}),n.push(0,0,2.6,Wt/2),oe(n,t,0,i,0,0,3.6,3.4,2.3,{rh:2.2,door:0,win:0,base:.6,nofin:0}),n.pop(),$.door(n,t,0,0,.6,4.46,0,1.3,1.8),$.steps(n,0,4.45,2.4,4,t.stone),n.em=1,n.ball(0,3.6,4.5,.28,"#e8a53a",{d:1,sy:1}),n.em=0,i>2){oe(n,t,0,i,0,0,4,2.6,1,{y:4.6,base:0,rh:1.9,door:0,win:0});for(let r of[-1.2,0,1.2])$.win(n,t,0,r,4.9,1.38,0,.5,.5)}if(i>3)for(let r of[-1,1])n.push(r*5.1,0,.6,Wt/2),oe(n,t,0,i,0,0,5,2.8,1.7,{rh:1.9,door:0}),n.pop();if(i>4)for(let r of[-1,1])qn(n,t,0,i,r*5.6,-2.8,.95,5.2,{fire:0})}else if(e===1){oe(n,t,1,i,0,0,6,4.6,3,{door:0,base:.5}),n.box(0,.5,2.4,2.7,3.7,.7,t.wall,{j:.02}),n.box(0,4.1,2.4,2.9,.2,.85,t.trim),$.arch(n,0,.5,2.77,1.7,2.9,0,t.trim,{fr:t.gold,fw:.1}),$.arch(n,0,.5,2.8,1.15,2.1,0,"#4a2f1c",{em:.8,fr:t.wall,fw:.12}),$.steps(n,0,2.75,2.4,3,t.stone);let r=3.6;if(i>1){n.cyl(0,r,0,1.95,1.9,.8,18,t.wall,{}),n.cyl(0,r+.8,0,2.02,2.02,.16,18,t.trim);for(let a=0;a<9;a++)$.arch(n,Math.sin(a*.698)*1.95,r+.12,Math.cos(a*.698)*1.95,.36,.6,a*.698,"#4a2f1c",{em:1});$.dome(n,0,r+.95,0,1.95,i>2?t.gold:t.trim,{n:24})}if(i>2)for(let a of[-1,1]){oe(n,t,1,i,a*4.5,.5,3,3.6,2,{door:0}),n.box(a*4.9,2.4,-.4,.95,1.8,.95,t.wall);for(let o=0;o<4;o++)$.arch(n,a*4.9+Math.sin(o*Wt/2)*.49,3.1,-.4+Math.cos(o*Wt/2)*.49,.5,.85,o*Wt/2,"#5a3a20");n.box(a*4.9,4.2,-.4,1.15,.14,1.15,t.trim)}if(i>3)for(let a of[-1,1])qn(n,t,1,i,a*4.9,-3,1.05,5.8+i*.2,{});n.box(0,0,5.4,1.5,.22,2.2,t.stone2),n.box(0,.2,5.4,1.2,.05,1.9,"#2fa8c4",{j:0});for(let a of[-1,1])$.palmPot(n,a*1.4,4.7)}else{oe(n,t,2,i,0,0,8.2,7.4,2.1,{rh:1.9,door:0,base:.4}),n.push(0,0,3.4,Wt/2),n.gable(0,1.75,0,2.2,2.4,1.1,on(t,i),{kind:3,trim:i>2?t.trim:t.post,rows:5}),n.pop();for(let a of[-1,1])n.beam([a*1,0,4.4],[a*1,1.8,4.4],.26,t.dark,{n:6});if($.door(n,t,2,0,.1,3.86,0,1.3,1.7),i>1){n.cyl(0,2.9,0,2.5,2.4,1.3,16,t.stone,{j:.1});for(let a=0;a<7;a++)$.win(n,t,2,Math.sin(a*.9-.45)*2.48,3.3,Math.cos(a*.9-.45)*2.48,a*.9-.45,.42,.46);n.croof(0,4.1,0,3.15,1.6,26,on(t,i),{r1:.6,bell:1,kind:3,j:.16}),n.cyl(0,4.04,0,3.24,3.18,.13,20,i>2?t.trim:t.wood2)}if(i>3){n.cyl(0,4.9,0,1.4,1.35,1.1,12,t.stone,{j:.1});for(let a=0;a<5;a++)$.win(n,t,2,Math.sin(a*1.257)*1.4,5.3,Math.cos(a*1.257)*1.4,a*1.257,.34,.4);n.croof(0,5.95,0,1.95,1.2,16,t.roof,{r1:.4,bell:1,kind:3}),n.cyl(0,5.9,0,2.02,1.98,.12,16,t.trim)}let r=i>3?7.1:i>1?5.6:4;n.cyl(0,r-.1,0,.55,.45,.5,9,t.stone,{cap:1,top:"#1c1613",j:.1}),n.smokes.push(n.at(0,r+.5,0).toArray());for(let a of[-1,1])for(let o=0;o<(i>2?3:1);o++)$.rune(n,t,a*(3.2+o*1.1),4.9-o*1.3,1.9-o*.3,a*.3);if(i>4)for(let a of[-1,1])qn(n,t,2,i,a*5.7,-2.4,1.05,4.2,{})}n.pop(),n.pop();for(let r of[-1,1])$.brazier(n,r*2.9,6,1.05,1.15,.25),i>1&&$.banner(n,t,r*4.4,5.3,3.8,1.15,.25),i>3&&$.banner(n,t,r*6,3.4,3.8,1.15,.25)},palace(n,t,e,i){let s=.78+i*.05;if(n.push(0,0,0,0,s),e===0){oe(n,t,0,i,-.6,0,5,3.6,3.6,{rh:2.6,fl:2,chim:1,dw:1.1,dh:1.6}),n.box(-.6,2.35,2.35,3,.12,1,t.wood2);for(let r of[-2,-.6,.8])n.beam([r,0,2.75],[r,2.35,2.75],.16,t.dark);for(let r=0;r<7;r++)n.box(-2+r*.47,2.45,2.8,.08,.5,.08,t.trim);n.box(-.6,2.95,2.8,3,.09,.1,t.dark),qn(n,t,0,i,2.9,-.3,.95,i>2?5.4:3.8,{}),i>3&&(n.push(-3.9,0,.2,Wt/2),oe(n,t,0,i,0,0,3.6,2.4,1.8,{door:0}),n.pop())}else if(e===1){oe(n,t,1,i,0,-.6,5.6,3.6,3.2,{fl:2,door:0}),n.box(0,0,2,5.4,.5,1.6,t.stone2);for(let r=0;r<6;r++){let a=-2.35+r*.94;n.cyl(a,.5,2.4,.15,.12,1.9,8,"#f1dcb4",{smooth:1}),n.box(a,2.35,2.4,.36,.14,.36,t.trim),n.box(a,.5,2.4,.34,.12,.34,t.trim)}if(n.box(0,2.48,1.9,5.5,.22,1.5,t.wall),n.box(0,2.7,1.9,5.6,.1,1.6,t.trim),$.arch(n,0,.5,1.22,1.2,1.9,0,"#4a2f1c",{em:.7,fr:t.gold}),$.steps(n,0,2.8,2.2,3,t.stone),$.dome(n,0,3.7,-.6,1.25,t.trim,{n:18}),i>2)for(let r of[-1,1])n.cyl(r*2.2,3.7,-.6,.55,.55,.5,10,t.wall),$.dome(n,r*2.2,4.2,-.6,.6,t.gold,{n:12})}else oe(n,t,2,i,-.8,.2,5,4.6,2.3,{rh:1.7,smoke:1}),qn(n,t,2,i,2.3,-.8,1.25,i>2?5.6:4,{fire:i>3?1:0}),i>2&&oe(n,t,2,i,-3.4,1.4,2.4,2.4,1.5,{});if(n.pop(),i>1)for(let r of[-1,1])$.banner(n,t,r*1.9,3.7,2.8,.9);for(let r of[-1,1])$.lamp(n,t,r*3.4,3.2,r<0?0:Wt)},tower(n,t,e,i){n.cyl(0,-.1,0,2.2,2.1,.25,14,t.stone2,{cap:1,j:.1}),qn(n,t,e,i,0,0,1.15+i*.06,3.6+i*.75,{door:1}),$.barrel(n,1.7,.8),$.crate(n,-1.7,.7,.6,.3),i>2&&$.banner(n,t,-1.5,1.7,2.6,.8)},acad(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),oe(n,t,e,i,-.5,0,4.6,3.4,2.4,{chim:0,rh:e===2?1.3:2});let r=i>2?4.2:3;e===0?(n.cyl(2.7,0,-.4,1.25,1.15,r,8,t.stone2,{j:.1}),$.push,n.push(2.7,0,-.4),$.rstones(n,1.22,r,34,t.stone,0,1.12),n.pop(),n.cyl(2.7,r,-.4,1.4,1.4,.18,8,t.dark,{cap:1})):(n.push(2.7,0,-.4),n.cyl(0,0,0,1.25,1.12,r,12,t.wall,{j:.04}),$.rstones(n,1.22,r,24,e===1?t.wall:t.stone,0,1.1),n.pop(),n.cyl(2.7,r,-.4,1.35,1.35,.18,12,t.trim,{cap:1}));for(let l=0;l<4;l++)$.win(n,t,e,2.7+Math.sin(l*Wt/2+.3)*1.2,r*.62,-.4+Math.cos(l*Wt/2+.3)*1.2,l*Wt/2+.3,.36,.5);let a=n.sub([2.7,r+1.15,-.4],[0,1,0],.35),o=(l,c,h,m)=>{a.push(0,0,0,0,1,c,h);for(let u=0;u<18;u++){let g=u/18*6.283,f=(u+1)/18*6.283;a.beam([Math.sin(g)*l,0,Math.cos(g)*l],[Math.sin(f)*l,0,Math.cos(f)*l],.08,m)}a.pop()};o(.95,0,0,"#e2b244"),o(.9,Wt/2,0,"#c9912f"),o(.82,.5,Wt/2,"#e2b244"),a.em=.7,a.ball(0,0,0,.3,"#5fb7e6",{d:1,smooth:1}),a.em=0,a.beam([0,-1.05,0],[0,1.05,0],.05,"#8a6420"),n.cyl(2.7,r+.1,-.4,.5,.12,.3,8,t.dark),n.pop(),n.box(-2.2,.55,2.6,1.3,.1,.7,t.wood2);for(let l of[-1,1])n.box(-2.2+l*.5,0,2.6,.1,.55,.5,t.dark);n.box(-2.4,.65,2.6,.34,.1,.26,"#a83a2c",{ry:.3}),n.box(-1.95,.65,2.55,.3,.16,.24,"#2d5fa8",{ry:-.2}),n.cyl(-2.7,.65,2.7,.05,.05,.25,5,"#f3ead2"),$.lamp(n,t,1.4,2.9,0),i>2&&$.banner(n,t,-3.3,1.8,2.7,.85)},embassy(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),oe(n,t,e,i,0,-.4,4.2,3.2,2.5,{fl:1,rh:e===2?1.4:2.1}),e!==2){for(let a of[-1,1])n.beam([a*1.1,0,2.2],[a*1.1,2.1,2.2],.18,e?"#f1dcb4":t.dark,{n:7});n.box(0,2.1,1.75,2.6,.12,1.2,t.wood2),n.push(0,0,0),n.slope([-1.4,2.2,2.6],[1.4,2.2,2.6],[1.3,2.8,1.2],[-1.3,2.8,1.2],4,.4,on(t,i),{}),n.pop()}n.pop();let r=["#1f56ad","#0f9296","#2b7f36","#b4342b","#d29a2c","#7d3f98"];for(let a=0;a<2+i;a++){let o=-1.15+a*2.3/(1+i),l=Math.sin(o)*3.2,c=Math.cos(o)*2.6+.5;n.beam([l,0,c],[l,3.4,c],.09,t.dark,{n:5}),n.ball(l,3.45,c,.1,t.trim,{d:0}),$.flag(n,l,3,c,1.15,.75,r[a%6],.25)}$.lamp(n,t,-1.6,3,Wt)},market(n,t,e,i){let s=2+i,r=[["#c2402e","#f3e6c6"],[t.ban,"#f3e6c6"],["#d99a2b","#f3e6c6"],["#3f8a4a","#f3e6c6"],["#8a4a9a","#f3e6c6"]];i>2&&(n.push(0,0,-1.9,0,.72),oe(n,t,e,i,0,0,4.6,2.8,2.2,{}),n.pop());for(let a=0;a<s;a++){let o=s<4?-1.1+a*2.2/(s-1):-1.75+a*3.5/(s-1),l=2.75;n.push(Math.sin(o)*l,0,Math.cos(o)*l*.8-.2,o+(Math.abs(o)>1.2,0));let c=r[a%5];for(let u of[-1,1])for(let g of[-1,1])n.box(u*.75,0,g*.5,.09,g<0?1.9:1.5,.09,t.dark);n.box(0,0,.45,1.5,.66,.5,t.wood2,{j:.08}),n.box(0,.66,.45,1.6,.07,.6,t.wood);let h=n.kind;n.kind=4;for(let u=0;u<6;u++){let g=-.95+u*.3167,f=g+.3167;n.quad([g,1.42,.95],[f,1.42,.95],[f,2.05,-.6],[g,2.05,-.6],c[u%2]),n.quad([f,1.38,.95],[g,1.38,.95],[g,2.01,-.6],[f,2.01,-.6],jt(c[u%2],"#000",.4)),n.quad([g,1.2,.97],[f,1.2,.97],[f,1.42,.95],[g,1.42,.95],c[u%2])}n.kind=h;let m=["#d23b2a","#e08a22","#7fae35","#e2c23c","#8a5bb0"][a%5];for(let u=0;u<14;u++)n.ball(-.6+u%7*.2,.79,.32+(u/7|0)*.22,.09,m,{d:0,j:.2});n.pop()}$.crate(n,-1,1.1,.55,.4),$.barrel(n,.9,1.2,.9),$.sack(n,.2,1.6,.36),$.sack(n,-.25,1.3,.32),i>1&&$.cart(n,.1,3.2,.7,"#d9822b"),$.lamp(n,t,-3.3,1.6,0)},smith(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),oe(n,t,e,i,-1,-.5,3.4,3.2,2,{rh:e===2?1.2:1.9}),n.push(1.8,0,-.7),n.box(0,0,0,2.2,.85,1.9,t.stone2,{j:.05}),$.stones(n,2.2,.85,1.9,34,t.stone),n.em=2.2,n.box(0,.82,.35,1.2,.07,.8,"#ff7a1c",{j:0}),n.em=0;for(let r=0;r<12;r++)n.ball((n.r()-.5)*1.1,.9,.35+(n.r()-.5)*.7,.11,"#2a2220",{d:0});n.box(0,.85,-.6,1.9,1.1,.7,t.stone2),n.box(0,1.95,-.4,2,.5,1.1,t.stone,{tp:.55}),$.chim(n,0,2.4,-.45,1.3+i*.22,1.3,t.stone),n.fires.push([...n.at(0,.95,.35).toArray(),.9]);for(let r of[-1,1])n.beam([r*1.35,0,1.7],[r*1.35,2.2,1.7],.16,t.dark);n.slope([-1.7,2.1,2],[1.7,2.1,2],[1.7,2.9,-.2],[-1.7,2.9,-.2],5,.42,on(t,i),{kind:e===2?3:1}),n.pop(),n.pop(),$.anvil(n,1.3,1.9),n.workers.push([1.3,2.5,Wt,1]),$.barrel(n,2.7,2,.95),$.rack(n,t,-1.3,2.4,.1),i>2&&($.rack(n,t,-2.9,1.7,.7),n.box(3,0,.4,.9,.35,.6,"#5d6066",{j:.1}),n.box(3,.35,.4,.6,.25,.45,"#80858c"))},ware(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),oe(n,t,e,i,0,-.4,5.4,3.9,2.3,{rh:e===2?1.6:2.5,dw:1.9,dh:1.75,win:0}),i>3&&oe(n,t,e,i,e===2?3.4:3.7,.4,2.2,2.6,1.6,{win:0}),n.pop();let r=2+i*2;for(let a=0;a<r;a++){let o=a%2?1:-1,l=o*(1.7+(a>>1)%3*.72),c=2.35+a%3*.28;a%3?$.crate(n,l,c,.62,n.r()):$.barrel(n,l,c),a>5&&$.crate(n,l-o*.1,c,.5,n.r(),.62)}$.logs(n,-3,.5,Math.min(4,1+i),2,0),i>1&&$.cart(n,.4,3.4,1.1,"c")},gran(n,t,e,i){let s=Math.min(4,1+Math.ceil(i/1.5)),r=[[0,-.6],[-2.3,.6],[2.3,.5],[0,2.2]];for(let a=0;a<s;a++){let[o,l]=s===1?[0,0]:r[a],c=a?.95:1.25+i*.05,h=a?1.9:2.5+i*.16;n.push(o,0,l);for(let m=0;m<6;m++){let u=m/6*6.283;n.beam([Math.sin(u)*c*.8,0,Math.cos(u)*c*.8],[Math.sin(u)*c*.8,.6,Math.cos(u)*c*.8],.2,t.dark)}if(n.cyl(0,.55,0,c+.15,c+.15,.14,14,t.wood2,{cap:1,bot:1}),e===0){for(let m=0;m<14;m++){let u=m/14*6.283;n.box(Math.sin(u)*c,.69,Math.cos(u)*c,c*.46,h,.14,t.wood2,{ry:u,j:.16})}n.cyl(0,.69,0,c,c,h,12,t.dark);for(let m of[.3,.72])n.cyl(0,.69+h*m,0,c+.11,c+.11,.12,14,"#4b4d52")}else n.cyl(0,.69,0,c,c*(e===1?.9:1),h,14,e===1?t.wall:t.stone,{j:.05}),e===2?$.rstones(n,c+.02,h,34,t.stone,.69):n.cyl(0,.69+h*.7,0,c*.96,c*.95,.16,14,t.trim);e===1?$.dome(n,0,.69+h,0,c*.95,i>3?t.gold:t.wall,{n:14}):n.croof(0,.66+h,0,c+.5,c*1.15,16,on(t,i),{bell:1,kind:e===2?3:1}),$.door(n,t,e,0,.75,c+.08,0,.6,.95),n.beam([-.22,.72,c+.1],[-.22,0,c+.95],.07,t.wood),n.beam([.22,.72,c+.1],[.22,0,c+.95],.07,t.wood);for(let m=1;m<5;m++){let u=m/5;n.beam([-.22,.72*(1-u),c+.1+.85*u],[.22,.72*(1-u),c+.1+.85*u],.06,t.wood)}n.pop()}for(let a=0;a<2+i;a++)$.sack(n,1.2+a%3*.5,2.6+(a/3|0)*.45,.36);i>1&&$.cart(n,-1.7,3,-.8,"g")},barr(n,t,e,i){let s=.82+i*.04;if(n.push(0,0,0,0,s),oe(n,t,e,i,-.6,-1.8,e===2?5:6.4,e===2?3.8:3,2.1,{rh:e===2?1.5:2,chim:1}),i>2&&qn(n,t,e,i,3.8,-2,.85,4,{}),n.pop(),$.fence(n,[[-4.2,.6],[-4.2,3.9],[-.9,4.3]],t.wood2),$.fence(n,[[.9,4.3],[4.2,3.9],[4.2,.6]],t.wood2),$.dummy(n,-2.9,1.7,.3),$.dummy(n,-1.7,2.6,-.2),$.target(n,3.2,1,-.5),i>1&&$.target(n,2,.9,-.2),$.rack(n,t,.3,.7,0),i>3&&$.dummy(n,-3.2,3.1,.6),n.workers.push([-2.4,2.1,-1.2,1],[1.8,2.9,2.6,1]),$.brazier(n,3.6,3.2,.9),i>1)for(let r of[-1,1])$.banner(n,t,r*1.05,4.3,2.9,.85)},stab(n,t,e,i){let s=2+Math.ceil(i/2),r=s*1.35;n.push(0,0,-1.7,0,.95),n.box(0,0,-.9,r+.3,2,.16,t.wood,{j:.05});for(let o=0;o<=s;o++){let l=-r/2+o*1.35;n.box(l,0,0,.12,1.25,1.9,t.wood2,{j:.1}),n.box(l,0,.95,.2,2.05,.2,t.dark),n.box(l,0,-.85,.2,2.05,.2,t.dark)}for(let o=0;o<s;o++){let l=-r/2+(o+.5)*1.35;n.box(l,.02,0,1.2,.06,1.7,"#c79f45",{j:.1}),o<s-1&&$.horse(n,l,.15,.05,["#7a4a28","#3b2a20","#c9b79c","#96602e"][o%4]),n.box(l,.75,.98,1.1,.1,.08,t.wood2)}n.gable(0,2,0,r+.3,2.5,1.25,on(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1,e:.45});for(let o of[-1,1])n.gfill(o*(r/2+.1),2,0,2.5,1.25,t.wood2,o);n.pop(),$.fence(n,[[-4,-.2],[-4,3.6],[-1,4],[2.6,3.8],[3.9,2.4],[3.9,-.2]],t.wood2),$.horse(n,-1.7,1.9,1.1,"#96602e"),i>2&&$.horse(n,1.7,2.1,-.7,"#3b2a20"),i>1&&$.hay(n,3,.6,.95),$.bale(n,-3.1,.5,.4),$.bale(n,-3.2,1.1,.1),n.box(.2,0,3.1,1.5,.36,.5,t.wood2),n.box(.2,.3,3.1,1.3,.07,.34,"#3f87a8")},work(n,t,e,i){let s=.85+i*.04;n.push(-1.2,0,-1,0,s);for(let r of[-2,0,2])for(let a of[-1.4,1.4])n.box(r,0,a,.24,2.3,.24,t.dark);n.box(0,0,-1.4,4.2,2,.14,t.wood,{j:.05}),n.box(-2,0,-.6,.14,1.4,1.6,t.wood2),n.gable(0,2.3,0,4.4,3.2,1.6,on(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1});for(let r of[-1,1])n.gfill(r*2.1,2.3,0,3.2,1.6,t.wood2,r);n.box(-.7,.7,-.6,1.9,.12,.8,t.wood2);for(let r of[-1,1])n.box(-.7+r*.8,0,-.6,.12,.7,.6,t.dark);$.wheel(n,-.4,.95,-.5,.3),$.wheel(n,1.4,.5,-1.1,.5),n.pop(),n.push(1.9,0,1.6,-.5,.95+i*.05);for(let r of[-1,1]){n.box(r*.55,.4,0,.18,.2,2.6,t.wood);for(let a of[-.95,.95])$.wheel(n,r*.78,.42,a,.42);n.beam([r*.55,.55,-.4],[r*.5,1.7,.1],.15,t.dark),n.beam([r*.55,.55,.7],[r*.5,1.7,.1],.15,t.dark)}n.beam([-.65,1.65,.1],[.65,1.65,.1],.16,t.wood2),n.beam([-.6,.5,-1.15],[.6,.5,-1.15],.16,t.wood2),n.beam([0,.75,.75],[0,2.5,-1.2],.15,t.wood2),n.lathe(0,2.45,-1.25,[[.1,0],[.34,.18],[.36,.3],[.2,.16],[0,.14]],8,"#6d4727"),n.ball(0,2.75,-1.25,.24,"#7d7f80",{d:1}),n.box(0,.75,.85,.6,.5,.5,"#5e5f62"),n.pop(),$.logs(n,-3.2,2,Math.min(4,2+(i>>1)),2.2,.3),n.box(-.6,.62,2.6,1.8,.14,.3,t.wood2);for(let r of[-1,1])n.beam([-.6+r*.6,0,2.4],[-.6+r*.55,.65,2.6],.09,t.dark),n.beam([-.6+r*.6,0,2.8],[-.6+r*.55,.65,2.6],.09,t.dark);if(n.workers.push([-.6,3.1,Wt,1]),i>3){n.push(3.4,0,-1.4,.2),n.box(0,.3,0,1,.16,2.2,t.wood);for(let r of[-1,1])for(let a of[-.8,.8])$.wheel(n,r*.6,.34,a,.34);n.gable(0,1.2,0,1.2,1.1,.5,t.wood2,{rows:3}),n.beam([0,.85,-1],[0,.85,1.8],.26,t.dark,{n:7}),n.pop()}},cranny(n,t,e,i){let s=.8+i*.06;n.push(0,0,-.3,0,s);let r=e===0?"#8f9aa6":e===1?"#cfa66c":"#5b8a3a";n.kind=e===2?3:1,n.ball(0,.1,-.5,2.2,r,{d:2,rough:.06,sy:.72,j:.07}),n.kind=0,$.rocks(n,0,-.4,9,2.4,t.stone2,.5),n.box(0,0,1.2,2,1.7,.9,t.stone2,{j:.05}),$.push,n.push(0,0,1.2),$.stones(n,2,1.7,.9,30,t.stone),n.pop(),n.box(0,1.65,1.35,2.4,.26,1.2,t.stone),$.door(n,t,0,0,.05,1.68,0,1,1.35),n.pop(),$.barrel(n,1.7,1.4,.8),$.lamp(n,t,-1.6,1.7,Wt,1.6),i>2&&$.crate(n,1.9,.5,.5,.5)},treas(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),e===0?oe(n,t,0,i,0,-.4,3.8,3.2,2.2,{rh:2,win:0,base:1,dw:1.1,dh:1.5}):e===1?(oe(n,t,1,i,0,-.4,3.9,3.4,2.7,{win:0,dw:1.2,dh:1.7}),$.dome(n,0,3.2,-.4,1.2,t.gold,{n:18})):oe(n,t,2,i,0,-.4,4,3.8,2.4,{win:0,dw:1.1,dh:1.6}),i>1)for(let a of[-1,1])for(let o of[-1.9,1.2])n.cyl(a*2.05,0,o,.42,.36,3,8,t.stone,{j:.08}),n.cyl(a*2.05,3,o,.5,.5,.16,8,t.trim,{cap:1}),i>3&&n.croof(a*2.05,3.15,o,.6,.8,8,t.trim,{rows:3,kind:2});n.pop(),n.kind=2;let r=14+i*14;n.lathe(-1.9,0,2.5,[[.6+i*.05,0],[.4+i*.04,.2+i*.02],[.12,.4+i*.05],[0,.44+i*.05]],9,"#e6ac2a");for(let a=0;a<r;a++){let o=n.r()*6.28,l=Math.sqrt(n.r())*(.7+i*.06),c=Math.max(.02,(.42+i*.05)*(1-l/(.62+i*.05)));n.cyl(-1.9+Math.sin(o)*l,c,2.5+Math.cos(o)*l,.085,.085,.035,6,n.j("#f5c53c",.15),{cap:1})}n.kind=0,n.push(1.7,0,2.5,-.3),n.box(0,0,0,.95,.42,.6,"#7a4a26"),n.kind=2,n.box(0,.4,0,.82,.1,.48,"#f0bd38"),n.kind=0,n.box(0,.46,-.34,.95,.1,.55,"#7a4a26",{rx:-1.1});for(let a of[-1,0,1])n.box(a*.4,0,.01,.08,.44,.64,t.trim);n.pop();for(let a of[-1,1])$.brazier(n,a*1.05,2.3,.85,.8)},rally(n,t,e,i){n.cyl(0,-.12,0,3.2,3.1,.2,24,t.stone2,{cap:1,top:jt(t.stone,"#7b6a50",.35),j:.1});for(let r=0;r<12;r++){let a=r/12*6.283;n.ball(Math.sin(a)*.85,.14,Math.cos(a)*.85,.2,t.stone2,{d:1,j:.15})}for(let r=0;r<6;r++){let a=r*1.05;n.beam([Math.sin(a)*.62,.1,Math.cos(a)*.62],[Math.sin(a)*-.06,.85,Math.cos(a)*-.06],.14,"#4a2f1a",{n:5})}n.em=1.6,n.ball(0,.16,0,.42,"#ff7a1c",{d:1,sy:.4}),n.em=0,n.fires.push([...n.at(0,.3,0).toArray(),1.7+i*.12]),n.smokes.push(n.at(0,1.9,0).toArray());for(let r=0;r<4;r++){let a=.8+r*1.571;n.push(Math.sin(a)*1.9,.08,Math.cos(a)*1.9,a),n.push(-.55,.16,0,0,1,0,-Wt/2),n.cyl(0,0,0,.17,.17,1.1,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop()}let s=1+i;for(let r=0;r<s;r++){let a=Wt+(r-(s-1)/2)*.52;$.banner(n,t,Math.sin(a)*3,Math.cos(a)*3,3+(r===s>>1?.7:0),.95)}for(let r=0;r<Math.min(3,i-1);r++){let a=[2.2,4.1,1.45][r],o=Math.sin(a)*4.1,l=Math.cos(a)*3.6;n.push(o,0,l,a+Wt);let c=n.kind;n.kind=4;let h=r%2?"#e4d3a8":t.ban,m=.95,u=1.15,g=1.5;for(let f of[-1,1]){let x=[f*m,0,u],d=[f*m,0,-u],p=[0,g,-u],v=[0,g,u];n.quad(x,d,p,v,n.j(h,.03)),n.quad(v,p,d,x,n.j(h,.03))}n.tri([m,0,-u],[0,g,-u],[-m,0,-u],jt(h,"#000",.2)),n.tri([-m,0,u],[-.18,0,u],[0,g,u],pe(h)),n.tri([.18,0,u],[m,0,u],[0,g,u],pe(h)),n.tri([-.18,0,u-.02],[.18,0,u-.02],[0,g,u-.02],pe("#2a1c12")),n.kind=c,n.pop()}},trap(n,t,e,i){n.lathe(0,-.5,0,[[1.4,0],[1.75,.55],[2.1,.75],[2.35,.62],[2.5,.48]],16,"#6b4c2c"),n.cyl(0,-.48,0,1.45,1.45,.02,14,"#2d1d10",{cap:1,top:"#23160c"});for(let s=0;s<6+i*3;s++){let r=n.r()*6.28,a=Math.sqrt(n.r())*1.2;n.beam([Math.sin(r)*a,-.45,Math.cos(r)*a],[Math.sin(r)*a*.9,.35+n.r()*.3,Math.cos(r)*a*.9],.14,"#a5794a",{tp:.05})}for(let s=0;s<10;s++){let r=s/10*6.28;n.beam([Math.sin(r)*2.3,0,Math.cos(r)*2.3],[Math.sin(r)*2.9,.75,Math.cos(r)*2.9],.13,t.wood2,{tp:.1})}},f0(n,t,e,i){let s=.85+i*.04;n.push(0,0,0,0,s),oe(n,t,e===1?0:e===2?2:0,i,-.2,-.3,3.8,3,1.9,{rh:e===2?1.2:1.9}),n.pop();let r=n.sub([-3.05*s+.25,1.05,-.3],[1,0,0],-.8);for(let a of[-.35,.35])for(let o=0;o<12;o++){let l=o/12*6.283,c=(o+1)/12*6.283,h=1.55;r.beam([a,Math.sin(l)*h,Math.cos(l)*h],[a,Math.sin(c)*h,Math.cos(c)*h],.13,t.dark),o%2&&r.beam([a,0,0],[a,Math.sin(l)*h,Math.cos(l)*h],.09,t.wood2)}for(let a=0;a<12;a++){let o=a/12*6.283;r.push(0,Math.sin(o)*1.45,Math.cos(o)*1.45,0,1,-o),r.box(0,-.04,0,.8,.07,.5,t.wood2),r.pop()}n.beam([-3.4*s,1.05,-.3],[-1.6,1.05,-.3],.18,t.dark,{n:6}),n.box(-3.45*s,-1,-.3,.2,2.2,.3,t.dark),$.logs(n,2.4,1.6,Math.min(5,2+i),2.4,.15),i>1&&$.logs(n,.2,3,Math.min(4,1+i),2,1.6,.17),n.box(1.6,.5,3.4,1.6,.1,.7,t.wood2),n.box(1.6,0,3.4,.9,.5,.5,t.dark),n.cyl(1.7,.6,3.4,.01,.01,.01,3,"#aaa"),n.push(1.7,.6,3.4,0,1,0,Wt/2),n.cyl(0,-.02,0,.34,.34,.04,14,"#c3c9ce",{cap:1,bot:1}),n.pop(),n.workers.push([.9,3.6,1.6,1]);for(let a=0;a<4;a++)n.cyl(-1.4+n.r()*1.5,0,2+n.r(),.22,.17,.3,7,"#7a5230",{cap:1,top:"#d9ae74"})},f1(n,t,e,i){for(let s=0;s<12;s++)n.box(-1-s*.42,.22,.4,.38,.1,1.7,t.wood2,{j:.16});for(let s=0;s<4;s++)for(let r of[-.45,1.25])n.beam([-1.3-s*1.35,-1.6,r],[-1.3-s*1.35,.75,r],.2,t.dark,{n:6});n.push(1.6,0,-1,0,.7+i*.035),oe(n,t,e===1?1:e,i,0,0,2.8,2.4,1.6,{}),n.pop(),n.push(-.5,0,-1),n.beam([0,0,0],[0,3,0],.26,t.dark),n.beam([-1.7,3.3,0],[.9,2.7,0],.18,t.wood2),n.beam([0,2,0],[-1,3.1,0],.1,t.dark),n.beam([-1.6,3.25,0],[-1.6,1.4,0],.04,"#d6c08a"),n.push(-1.6,1.2,-.8,0,1,Wt/2),n.cyl(0,0,0,.18,.18,1.6,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop(),$.logs(n,1.7,1.9,Math.min(5,2+i),2.6,1.5),i>2&&$.logs(n,2.9,-.3,3,2,.2),n.workers.push([.4,1.2,1.2,1]);for(let s=0;s<5;s++)n.push(-3.4-s*.36,-.42,2.2,0,1,Wt/2),n.cyl(0,0,0,.17,.17,2.6,6,n.j("#8a5c34",.1),{cap:1,bot:1}),n.pop();$.lamp(n,t,-5.6,1.1,Wt,1.7)},f2(n,t,e,i){let s="#b5532e";n.push(-.8,0,-.6,0,.85+i*.04),n.lathe(0,0,0,[[1.5,0],[1.55,.7],[1.3,1.6],[.7,2.3],[.45,2.7],[.4,3.1],[.28,3.1],[.28,2.8]],14,s,{rib:1}),$.rstones(n,1.55,.8,30,"#c0633a"),$.arch(n,0,0,1.56,.95,1.1,0,"#ff8a2a",{em:1.8,fr:"#8a3d20",fw:.18}),n.fires.push([...n.at(0,.15,1.55).toArray(),.6]),n.smokes.push(n.at(0,3.2,0).toArray()),n.pop();let r=(a,o,l,c)=>{n.push(a,0,o,c);for(let h=0;h<l;h++)for(let m=0;m<4;m++)for(let u=0;u<2;u++)n.box((m-1.5)*.34,h*.19,(u-.5)*.5,.3,.17,.46,s,{j:.16});n.pop()};r(1.6,.4,2+i,.1),r(1.9,1.7,1+i,-.2),i>2&&r(.4,2.3,i,.4),n.ball(-2.4,0,1.7,.8,"#a45a36",{sy:.55,d:1,rough:.1});for(let a of[-1,1])n.box(2.4,0,-1.5+a*.8,.14,1.7,.14,t.dark);n.slope([1.3,1.6,-.4],[3.4,1.6,-.4],[3.4,2.2,-2.4],[1.3,2.2,-2.4],5,.4,on(t,i),{kind:e===2?3:1}),r(2.4,-1.6,3,0),n.workers.push([.6,1.1,1.8,1])},f3(n,t,e,i){n.lathe(0,-.9,0,[[1.1,0],[1.6,.25],[1.7,.5],[2.2,.62],[2.35,.92],[2.7,1.02],[3,.88]],16,"#a8593a",{rib:1}),n.cyl(0,-.86,0,1.2,1.2,.02,12,"#6b3a28",{cap:1,top:"#7d4a38"}),n.push(0,0,0);for(let s of[-1,1])n.beam([s*1.9,-.2,-1.2],[s*.1,2.7,0],.17,t.dark),n.beam([s*1.9,-.2,1.2],[s*.1,2.7,0],.17,t.dark);n.beam([-.5,2.7,0],[.5,2.7,0],.15,t.wood2,{n:6}),n.beam([0,2.7,0],[0,.7,0],.04,"#d6c08a"),n.cyl(0,.35,0,.24,.32,.4,8,t.wood2,{cap:1,top:"#a8593a"}),n.pop(),n.beam([-2.6,.1,1.2],[-1.2,-.75,.5],.1,t.wood),n.beam([-2.3,.1,1.6],[-.9,-.75,.9],.1,t.wood);for(let s=1;s<6;s++){let r=s/6;n.beam([-2.6+1.4*r,.1-.85*r,1.2-.7*r],[-2.3+1.4*r,.1-.85*r,1.6-.7*r],.07,t.wood2)}n.ball(2.9,0,1.5,.8,"#b0603c",{sy:.6,rough:.1}),n.ball(2.4,0,2.3,.5,"#b0603c",{sy:.6,rough:.1}),$.cart(n,1.2,3.1,1.3,"#b0603c"),i>1&&(n.push(-2.6,0,-2,.4,.6+i*.03),oe(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop()),n.workers.push([2.2,1.6,1,1]);for(let s=0;s<i;s++)n.lathe(-2.4+s*.5,0,2.9,[[.13,0],[.24,.2],[.2,.42],[.1,.5],[.14,.58]],8,"#b8683f")},f4(n,t,e,i){let s=e===1?"#b98a58":"#75777a";n.kind=1;for(let[r,a,o,l]of[[0,.3,-2.2,2.9],[-2.2,.1,-1.4,1.9],[2.3,.1,-1.6,2],[.8,1.8,-2.8,1.8],[-1.2,1.4,-3,1.6]])n.ball(r,a,o,l,s,{d:2,rough:.12,j:.1});n.kind=0,n.box(0,0,.4,1.7,1.9,1.4,"#17110d",{j:0});for(let r of[-1,1])n.box(r*.95,0,1.15,.28,2,.28,t.dark);n.box(0,1.95,1.15,2.5,.3,.34,t.dark),n.beam([-.95,1.5,1.15],[-.5,2,1.15],.13,t.wood),n.beam([.95,1.5,1.15],[.5,2,1.15],.13,t.wood),n.em=1.2,n.box(.7,1.3,1.34,.16,.24,.16,"#ffb347",{j:0}),n.em=0,n.lamps.push([...n.at(.7,1.4,1.5).toArray(),1]);for(let r of[-.35,.35])n.beam([r,.1,.6],[r,.1,4.2],.07,"#5d6168");for(let r=0;r<9;r++)n.box(0,.02,.9+r*.4,1.05,.07,.14,t.wood);n.push(0,.1,2.7),n.box(0,.22,0,.85,.5,1.05,"#54402e",{tp:1.15});for(let r of[-1,1])for(let a of[-.3,.3])n.push(r*.38,.16,a,0,1,0,Wt/2),n.cyl(0,-.05,0,.17,.17,.1,8,"#33363b",{cap:1,bot:1}),n.pop();for(let r=0;r<9;r++)n.ball((n.r()-.5)*.6,.76,(n.r()-.5)*.8,.2,r%3?"#6f7f92":"#b7c4d2",{d:0,j:.15});n.pop();for(let r=0;r<4+i*3;r++)n.ball(1.9+(n.r()-.5)*1.1,.15+n.r()*.15*i,1.9+(n.r()-.5)*1.1,.26,r%3?"#6d7c8f":"#c4d0dc",{d:0,j:.15});n.workers.push([-1.6,1.8,2.8,1]),i>2&&(n.push(-2.8,0,1.7,.4,.55),oe(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop())},f5(n,t,e,i){let s=e===1?"#d2aa72":e===0?"#9299a1":"#9a9a8c",r=[3.4,2.3,1.2];n.kind=1,r.forEach((a,o)=>{for(let l=0;l<6;l++){let c=-3+l*1.2,h=-2.7+o*1.05;n.box(c+(n.r()-.5)*.2,-.2,h,1.24,a+n.r()*.45,1.25,s,{j:.08})}}),n.kind=0,$.rocks(n,0,.9,10,3,s,.35);for(let a=0;a<2+i*2;a++)n.box(-1.9+a%4*.8,(a/4|0)*.5,2.3,.72,.48,.6,jt(s,"#fff",.18),{j:.06,ry:(n.r()-.5)*.1});n.push(2.3,0,1.1,-.5),n.beam([0,0,0],[0,3.1,0],.24,t.dark);for(let a of[-1,1])n.beam([a*.8,0,.3],[0,1.7,0],.13,t.dark);n.beam([.8,2.6,0],[-1.9,3.9,0],.17,t.wood2),n.beam([-1.85,3.85,0],[-1.85,1.9,0],.04,"#d6c08a"),n.box(-1.85,1.45,0,.6,.45,.5,jt(s,"#fff",.2)),$.wheel(n,.1,1,.25,.5),n.pop(),n.workers.push([-.4,1.5,Wt,1],[.9,1.8,2.6,1]),i>2&&$.cart(n,.8,3.3,1.4,s)},f6(n,t,e,i){Rl(n,t,e,i,4.4,3.4,0)},f7(n,t,e,i){Rl(n,t,e,i,4.2,3.4,1)},f8(n,t,e,i){Rl(n,t,e,i,4.4,3.2,2)}};$.palmPot=(n,t,e)=>{n.lathe(t,0,e,[[.2,0],[.32,.3],[.28,.4],[.2,.36],[0,.36]],8,"#b8683f");for(let i=0;i<7;i++){let s=i*.9;n.beam([t,.4,e],[t+Math.sin(s)*.5,.95+i%2*.25,e+Math.cos(s)*.5],.1,"#4f8a3a",{d:.03,tp:.2})}};function Rl(n,t,e,i,s,r,a){let o=s,l=r,c=e===1?"#a87a44":"#6b4a2b",h=a===1?["#e6bb3f","#f2d163"]:a===0?["#d9ad38","#ecc856"]:["#8bae3c","#e2c04a"];n.box(0,-.12,.3,o*2,.2,l*2-.6,c,{j:.02});let m=9,u=.55+i*.09;for(let f=0;f<m;f++){let x=-l+.95+f*(l*2-1.3)/(m-1);n.box(0,.04,x,o*1.94,.1,.36,c,{tz:.5,tp:.99,j:.08});let d=Math.round(o*2/.26*u);for(let p=0;p<d;p++){let v=-o+.25+(p+n.r()*.7)*(o*2-.5)/d;if(a===0&&v<-o+3&&x<-l+3||a===1&&Math.abs(v)<1.7&&x<-l+3.2)continue;let S=(.55+i*.06)*(.8+n.r()*.4),b=n.r()*3,E=Math.cos(b)*.13,A=Math.sin(b)*.13,_=jt(h[0],h[1],n.r()),T=jt(_,c,.5);for(let[I,R]of[[E,A],[-A,E]]){let N=[v-I,.1,x-R],O=[v+I,.1,x+R],L=[v+I*1.25,.1+S,x+R*1.25],V=[v-I*1.25,.1+S,x-R*1.25],Y=[0,1,.25],U=n.ao,B=n.kind;n.ao=0,n.kind=2,n.tri(N,O,L,[T,T,_],Y,Y,Y,[0,0,.28]),n.tri(N,L,V,[T,_,_],Y,Y,Y,[0,.28,.28]),n.tri(O,N,V,[T,T,_],Y,Y,Y,[0,0,.28]),n.tri(O,V,L,[T,_,_],Y,Y,Y,[0,.28,.28]),n.ao=U,n.kind=B}}}if($.fence(n,[[-o-.3,-l+.2],[-o-.3,l+.3],[-.9,l+.3]],t.wood2,.65),$.fence(n,[[.9,l+.3],[o+.3,l+.3],[o+.3,-l+.2]],t.wood2,.65),a===0)n.push(-o+1.3,0,-l+1.1,.2,.62+i*.03),oe(n,t,e,i,0,0,3.2,2.7,1.7,{chim:1}),n.pop(),$.hay(n,o-.8,-l+.5,1);else if(a===1){let f=2.7+i*.3;n.push(0,0,-l+1.2),e===0?n.cyl(0,0,0,1.25,.85,f,8,t.wood2,{j:.12}):(n.cyl(0,0,0,1.3,.9,f,12,t.wall,{j:.04}),e===2&&$.rstones(n,1.28,f,40,t.stone,0,.9)),$.door(n,t,e,0,0,1.22,0,.7,1.15),$.win(n,t,e,0,f*.6,1.05,0,.36,.45),e===1?$.dome(n,0,f,0,.95,t.trim,{n:12}):n.croof(0,f-.05,0,1.2,1.2,12,on(t,i),{bell:1,kind:e===2?3:1});let x=n.sub([0,f*.97,1.35],[0,0,1],.7);for(let d=0;d<4;d++){x.push(0,0,0,0,1,0,d*Wt/2+.3),x.beam([0,0,0],[0,2.3,0],.1,t.dark);for(let v=0;v<6;v++)x.box(.24,.55+v*.3,.02,.5,.05,.04,t.wood);let p=x.kind;x.kind=4,x.quad([.02,.5,.05],[.5,.5,.05],[.5,2.2,.05],[.02,2.2,.05],"#efe2c0"),x.quad([.5,.5,.03],[.02,.5,.03],[.02,2.2,.03],[.5,2.2,.03],"#cdbd96"),x.kind=p,x.pop()}x.ball(0,0,.05,.16,t.trim,{d:0}),n.beam([0,f*.97,.6],[0,f*.97,1.35],.16,t.dark,{n:6}),n.pop()}else for(let f=0;f<2+(i>>1);f++)$.hay(n,o-.9-f*1.3,-l+.4,.8);let g=a===1?2.6:1.2;n.beam([g,0,.6],[g,1.7,.6],.08,t.dark),n.beam([g-.55,1.2,.6],[g+.55,1.2,.6],.07,t.dark),n.box(g,.7,.6,.42,.62,.26,t.acc,{tp:.8}),n.box(g-.42,1.08,.6,.4,.2,.18,t.acc),n.box(g+.42,1.08,.6,.4,.2,.18,t.acc),n.ball(g,1.55,.6,.18,"#d8bb7c"),n.cyl(g,1.66,.6,.34,.3,.05,8,"#8a6a30",{cap:1}),n.cyl(g,1.7,.6,.17,.1,.22,8,"#8a6a30",{cap:1}),n.workers.push([-1.2,l-.4,2.6,1]),i>1&&$.sack(n,1.5,l+.9,.36)}function z0(n,t,e){for(let s=0;s<6;s++){let r=s/6*6.283+.5,a=(s+1)/6*6.283+.5;n.box(Math.sin(r)*e,0,Math.cos(r)*e,.13,.62,.13,t.wood2,{j:.15}),n.beam([Math.sin(r)*e,.5,Math.cos(r)*e],[Math.sin(a)*e,.5,Math.cos(a)*e],.035,"#dcc48e")}n.box(0,0,e*.4,.1,1,.1,t.post),n.box(0,.7,e*.4+.06,.8,.45,.07,t.wood2),n.box(0,.88,e*.4+.11,.3,.07,.03,"#f3e2b4",{j:0}),n.box(0,.77,e*.4+.11,.07,.3,.03,"#f3e2b4",{j:0}),$.logs(n,-e*.35,-e*.1,2,1.4,.5,.13),$.crate(n,e*.4,-.2,.45,.3)}function kh(n,t,e,i){let s=no[t],r=new Dn(n.length*31+n.charCodeAt(0)*7+n.charCodeAt(n.length-1)+t*101);r.workers=[],r.subs=[],r.sub=(o,l,c)=>{let h=new Dn(5);return h.ao=0,r.subs.push({g:h,p:r.at(...o),ax:l,sp:c,m:r.m.clone()}),h};let a=Si(e);return r.t=a,!a&&n[0]!=="f"?(z0(r,s,i*.62),r.workers=[]):B0[n](r,s,t,Math.max(1,a)),r}function Vh(n,t,e,i){let s=no[n],r=new Dn(77+n),a=Si(t),o=e.n,l=i;r.workers=[],r.subs=[];let c=x=>e.at(x),h=120,m=e.gate,u=[];for(let x=0;x<=h;x++){let d=m+e.gap+(6.28318-2*e.gap)*x/h,p=c(d);u.push([p[0],l(p[0],p[1]),p[1],d])}let g=[.9,2.1,2.5,3,3.4,3.8][a],f=a<3&&n!==1||!a;for(let x=0;x<h;x++){let d=u[x],p=u[x+1],v=p[0]-d[0],S=p[2]-d[2],b=Math.hypot(v,S),E=Math.atan2(-S,v),A=Math.min(d[1],p[1])-.3;if(r.push((d[0]+p[0])/2,A,(d[2]+p[2])/2,E),a)if(f){let _=Math.round(b/.42);for(let T=0;T<_;T++){let I=-b/2+(T+.5)*b/_,R=g+.3+r.r()*.25;r.cyl(I,0,0,.23,.2,R,6,r.j(s.wood,.16)),r.cyl(I,R,0,.2,0,.36,6,s.wood2)}r.box(0,g*.45,-.2,b,.14,.1,s.dark),r.box(0,g*.85,-.2,b,.14,.1,s.dark),r.box(0,g*.45,.22,b,.12,.08,s.dark),a>1&&(r.box(0,g*.62,-.62,b+.05,.12,.8,s.wood2,{j:.1}),r.box(0,.2,-.9,.14,g*.62,.14,s.dark))}else{let _=n===1?s.wall:s.stone,T=2.1;r.box(0,0,0,b+.12,g+.3,T,_,{j:.05,tz:.86,tp:1});for(let R=0;R<(n===1?5:11);R++){let N=(r.r()-.5)*(b-.3),O=.2+r.r()*(g-.3);for(let L of[1,-1])r.r()<.7&&r.box(N,O,L*T/2*(1-.14*O/g),.3+r.r()*.35,.17+r.r()*.15,.1,_,{j:.2})}n===1&&r.box(0,g*.78,0,b+.1,.16,T*.96,s.trim),r.box(0,g+.28,0,b+.1,.12,T*.95,s.stone2);let I=Math.max(1,Math.round(b/.8));for(let R=0;R<I;R++){let N=-b/2+(R+.5)*b/I;n===0?(r.cyl(N-.2,g+.3,T*.38,.16,.13,.85,5,r.j(s.wood,.15)),r.cyl(N-.2,g+1.15,T*.38,.13,0,.25,5,s.wood2),r.cyl(N+.18,g+.3,T*.38,.16,.13,.75,5,r.j(s.wood,.15)),r.cyl(N+.18,g+1.05,T*.38,.13,0,.25,5,s.wood2)):n===1?r.box(N,g+.36,T*.38,.44,.5,.26,_,{tp:.7}):r.box(N,g+.36,T*.38,.5,.42,.3,_,{j:.12})}r.box(0,g+.36,-T*.4,b,.3,.1,n===1?_:s.wood,{})}else if(r.box(-b/2,0,0,.16,1.3,.16,s.wood2,{j:.15}),x%9)for(let _ of[.7,1.1])r.box(0,_,0,b,.1,.08,s.wood2,{j:.12});r.pop()}if(a){let x=a<3?[1,3,5,7]:[1,2,3,4,5,6,7];for(let d of x){let p=d/8*6.28318,v=c(p),S=l(v[0],v[1])-.3;if(r.push(v[0],S,v[1],0),f)qn(r,s,0,2,0,0,.95,g+1.5,{fire:1});else if(n===0){r.cyl(0,0,0,1.45,1.3,g+1.3,12,s.stone,{j:.08}),$.rstones(r,1.42,g+1.2,54,s.stone,0,1.3),r.cyl(0,g+1.2,0,1.6,1.6,.2,12,s.dark,{cap:1});for(let b=0;b<8;b++){let E=b/8*6.283;r.box(Math.sin(E)*1.35,g+1.4,Math.cos(E)*1.35,.16,1.1,.16,s.dark)}r.cyl(0,g+1.4,0,1.45,1.45,.45,12,s.wood,{j:.12}),r.croof(0,g+2.4,0,2,1.7,18,s.roof,{bell:1}),$.flag(r,0,g+4.6,0,1.1,.5,s.ban,.5),r.beam([0,g+3.9,0],[0,g+4.9,0],.07,s.trim),r.lamps.push([...r.at(0,g+1.9,0).toArray(),1.1])}else qn(r,s,n,a,0,0,n===1?1.25:1.3,g+1.5,{});r.pop()}}if(a){let x=c(m),d=l(x[0],x[1])-.3,p=2.2;r.push(x[0],d,x[1]);let v=f?s.wood:n===1?s.wall:s.stone,S=g+1.6;for(let b of[-1,1]){if(r.push(b*(p+.5),0,0),n===2&&!f)r.cyl(0,0,0,1.45,1.25,S,14,v,{j:.08}),$.rstones(r,1.42,S,60,v,0,1.25),r.cyl(0,S,0,1.5,1.5,.25,14,s.wood2,{cap:1}),$.brazier(r,0,0,.5,1.5,S+.2);else{if(r.box(0,0,0,2.2,S,2.3,v,{j:.04,tp:.94}),f)for(let E=0;E<6;E++)for(let A of[-1.12,1.12])r.box(-.95+E*.38,0,A,.3,S,.14,s.wood2,{j:.14});else $.stones(r,2.2,S,2.3,n===1?26:60,v);if(n===1&&!f)r.box(0,S-.7,0,2.24,.2,2.34,s.trim),$.crenel(r,2,2.1,S,v),$.dome(r,0,S,0,.72,s.gold,{n:14});else{r.box(0,S,0,2.5,.16,2.6,s.wood2);for(let E of[-1,1])for(let A of[-1,1])r.box(E*1.05,S,A*1.1,.16,1.2,.16,s.dark);for(let E of[-1.2,1.2])r.box(0,S+.1,E,2.4,.5,.1,s.wood);r.croof(0,S+1.2,0,1.95,1.5,16,f?s.low:s.roof,{bell:1,kind:1})}}$.cloth(r,0,S-.5,1.32,1,2,s.ban,s.trim),r.pop(),$.brazier(r,b*1.75,2.3,1.1,1.1,.3)}r.box(0,2.6,0,p*2-.8,S-2.9,1.5,v,{bot:1,j:.03}),n===0||f?r.gable(0,S-.3,0,p*2-1,2,1.1,f?s.low:s.roof,{trim:s.trim,e:.25}):$.crenel(r,p*2-1,1.4,S-.3,v);for(let b of[-1,1]){r.push(b*(p-.75),.3,-.7,b*-1.25);for(let E=0;E<4;E++)r.box(-b*(.2+E*.34),0,0,.32,2.35,.12,s.door,{j:.12});r.box(-b*.7,.5,.08,1.35,.12,.06,"#45474c"),r.box(-b*.7,1.7,.08,1.35,.12,.06,"#45474c"),r.pop()}for(let b=0;b<6;b++)r.beam([-1.25+b*.5,2.2,.3],[-1.25+b*.5,3,.3],.09,"#3a3c40");r.pop()}return r}var k0=["#e8b48a","#c98c5c","#dfa87c"],Cl=class extends Dn{part(t,e){let i=this.fxv;this.fxv=t,e(),this.fxv=i}tri(t,e,i,s,r,a,o){let l=this.fxv||0;super.tri(t,e,i,s,r,a,o,[l,l,l])}};function V0(n,t){let e=new Cl(3+t),i=no[t],s=i.ban,r=k0[t],a=t===1?"#d9b04a":"#b6bec6",o="#3a2a1e";e.ao=0;let l=(f,x)=>{for(let[d,p]of[[-1,1],[1,2]])e.part(p,()=>{e.box(d*.11,.1,0,.15,.44,.17,f,{j:0}),e.box(d*.11,0,.03,.17,.13,.27,x,{j:0})})},c=(f,x,d)=>{for(let[p,v,S]of[[-1,3,x],[1,4,d]])e.part(v,()=>{e.box(p*.3,.62,0,.13,.38,.15,f,{j:0}),e.ball(p*.3,.58,.01,.08,r,{d:0,j:0}),S&&S(p*.3)})},h=(f=1.3)=>{e.ball(0,f,0,.2,r,{d:1,j:0,smooth:1}),e.box(0,f-.03,.19,.05,.06,.05,jt(r,"#a05a30",.3),{j:0})},m=(f,x=o)=>{e.box(0,.5,0,.42,.56,.28,f,{tp:.9,j:0}),e.box(0,.54,0,.45,.08,.31,x,{j:0})},u=(f=1.36)=>{if(t===0)e.cyl(0,f,0,.23,.05,.24,9,a,{cap:1}),e.cyl(0,f-.03,0,.245,.245,.07,9,"#c99a3c"),e.box(0,f-.16,.2,.05,.18,.05,a,{j:0});else if(t===1)e.lathe(0,f-.06,0,[[.23,0],[.27,.1],[.2,.24],[.05,.33],[0,.42]],9,"#f0e6cc"),e.ball(0,f+.16,.19,.06,"#16a09a",{d:0});else{e.cyl(0,f,0,.23,.1,.2,9,a,{cap:1});for(let x of[-1,1])e.beam([x*.2,f+.06,0],[x*.36,f+.16,0],.08,"#efe6cf"),e.beam([x*.36,f+.16,0],[x*.38,f+.34,0],.06,"#efe6cf",{tp:.3})}},g=f=>{e.push(f-.1,.68,.12,-Math.PI/2+.25,1,Math.PI/2),e.cyl(0,0,0,.33,.33,.05,12,s,{cap:1,bot:1}),e.cyl(0,.02,0,.35,.35,.05,12,i.trim),e.ball(0,.07,0,.09,a,{d:0}),e.pop()};if(n==="inf")l("#6d5a45",o),m(s),e.box(0,.74,0,.47,.3,.32,a,{j:0,tp:.92}),c(s,g,f=>{e.beam([f,.56,.05],[f,.62,.78],.07,"#dfe5ea",{d:.03,tp:.4}),e.box(f,.53,.14,.22,.06,.06,"#c99a3c",{j:0})}),h(),u(),e.box(0,.62,-.19,.4,.5,.04,jt(s,"#000",.2),{j:0});else if(n==="spr")l("#6d5a45",o),m(jt(s,"#fff",.15)),e.box(0,.74,0,.47,.26,.32,"#8c6a42",{j:0,tp:.92}),c(s,g,f=>{e.beam([f,.1,.12],[f,1.95,.12],.05,"#8a5c34"),e.box(f,1.93,.12,.11,.3,.04,a,{tp:.05,j:0}),e.box(f,1.7,.12,.02,.2,.02,s,{j:0})}),h(),u();else if(n==="arc"){l("#7d6a4c","#5b3f28"),m(jt(s,"#6b7a3a",.35),"#7a5230"),c("#a98a5c",f=>{for(let d=0;d<6;d++){let p=(d/6-.5)*2.4,v=((d+1)/6-.5)*2.4;e.beam([f,.62+Math.sin(p)*.55,.1+Math.cos(p)*.24],[f,.62+Math.sin(v)*.55,.1+Math.cos(v)*.24],.05,"#7a4a24")}e.beam([f,.11,.18],[f,1.13,.18],.015,"#efe6cf")}),h(),e.cyl(0,1.22,-.03,.25,.06,.36,8,s,{cap:1}),e.beam([.14,.62,-.2],[-.12,1.12,-.22],.15,"#7a5230",{n:6});for(let f=0;f<3;f++)e.beam([-.1+f*.04,1.1,-.22],[-.16+f*.05,1.28,-.23],.03,"#f3e6c6")}else if(n==="cav"){let f=["#8a5a34","#c9b190","#5a3a26"][t],x=jt(f,"#1c120a",.55);for(let[d,p,v]of[[-.17,.42,5],[.17,.42,6],[-.17,-.46,7],[.17,-.46,8]])e.part(v,()=>{e.beam([d,.78,p],[d,.1,p],.15,f,{tp:.7}),e.box(d,0,p+.02,.15,.13,.18,x,{j:0})});e.push(0,.96,0,0,[.66,.74,1.6]),e.ball(0,0,0,.42,f,{d:1,j:0,smooth:1}),e.pop(),e.beam([0,1.05,.46],[0,1.68,.95],.3,f,{d:.38,tp:.7}),e.beam([0,1.7,.88],[0,1.5,1.34],.22,f,{d:.27,tp:.7});for(let d of[-1,1])e.box(d*.07,1.78,.92,.05,.14,.05,f,{j:0});e.beam([0,1.25,.4],[0,1.82,.82],.08,x,{d:.24}),e.beam([0,1.14,-.64],[0,.5,-.95],.14,x),e.box(0,1.08,-.05,.62,.22,.8,s,{j:0}),e.box(0,.84,-.05,.64,.26,.6,s,{j:0}),e.box(0,.8,-.05,.66,.07,.62,i.trim,{j:0}),e.push(0,.72,-.05);for(let d of[-1,1])e.box(d*.3,.1,.08,.16,.5,.2,"#6d5a45",{j:0});m(s),e.box(0,.74,0,.47,.3,.32,a,{j:0}),e.box(-.3,.62,0,.13,.38,.15,s,{j:0}),e.box(.3,.62,.06,.13,.38,.15,s,{j:0}),g(-.3),e.beam([.34,.2,-.5],[.34,1.3,1.1],.055,"#8a5c34"),e.beam([.34,1.28,1.08],[.34,1.5,1.4],.1,a,{tp:.1}),h(),u(),e.pop()}else if(n==="sheep"){for(let[f,x,d]of[[-.13,.2,5],[.13,.2,6],[-.13,-.2,7],[.13,-.2,8]])e.part(d,()=>e.box(f,0,x,.08,.34,.08,"#3b332e",{j:0}));e.push(0,.5,0,0,[.8,.8,1.15]),e.ball(0,0,0,.36,"#f6f1e4",{d:1,rough:.1,j:.03}),e.pop(),e.ball(0,.62,.44,.14,"#3b332e",{d:1,j:0,sy:1.1}),e.ball(0,.72,.36,.12,"#f6f1e4",{d:0})}else{let f=+n[1];e.kind=9,f===1?(e.cyl(0,.06,0,.33,.2,.6,9,"#ffffff",{cap:1}),e.kind=0):(e.kind=0,l("#6b5138",o)),e.kind=9,e.box(0,.5,0,.4,.55,.27,"#ffffff",{tp:.88,j:0}),e.kind=0,e.box(0,.55,0,.43,.07,.3,o,{j:0}),f===1&&e.box(0,.3,.2,.24,.5,.06,"#efe3c6",{j:0,rx:-.1}),e.kind=9,c("#ffffff",0,f===2?x=>{e.kind=0,e.beam([x,.56,-.2],[x,.56,.55],.05,"#8a5c34"),e.box(x,.44,.52,.12,.24,.16,"#8b929a",{j:0}),e.kind=9}:0),e.kind=0,h(),f===1?e.ball(0,1.36,-.04,.23,["#a8522a","#efe6cf","#c98a3a"][t],{d:1,sy:.85,j:0}):t===1?e.lathe(0,1.34,0,[[.23,0],[.27,.08],[.19,.2],[0,.25]],8,"#f3ead2"):t===2?(e.cyl(0,1.38,0,.36,.33,.04,9,"#c9a24a",{cap:1}),e.cyl(0,1.41,0,.2,.13,.17,8,"#c9a24a",{cap:1})):(e.ball(0,1.37,-.02,.22,"#6b4528",{d:1,sy:.8,j:0}),e.ball(0,1.18,.12,.15,"#6b4528",{d:0,sy:.9,j:0}))}return e.done()}function G0(n,t,e,i,s){let r=new _i(t,e,i),a=new Float32Array(i*4);return t.setAttribute("an",new Rn(a,4)),r.frustumCulled=!1,r.instanceMatrix.setUsage(ll),r.count=0,r.receiveShadow=!0,n.add(r),{m:r,an:a,attr:t.getAttribute("an")}}function Gh(n,t,e,{blobG:i,blobM:s,quad:r,WALL:a,HS:o}){let l=ns(5+t),c=[],h=new $t,m=new Re,u=new H(0,1,0),g=new H,f=new H,x={},d={v0:40,v1:24,v2:40,inf:60,spr:60,arc:60,cav:24,sheep:16};for(let U in d){let B=V0(U,t);U[0],x[U]=G0(n,B,e,d[U]),x[U].list=[]}let p=[["#3f6fb5","#b5483a","#c99a3c","#5d7d3c","#8a6a4a"],["#1f9a98","#f0e0b8","#c4552b","#d99a2b","#7a5a8a"],["#4d8a3a","#b5512a","#c9a24a","#5a7a9a","#8a6a4a"]][t],v=new At,S=[[[2.9,7.6],[2.9,13],[6.4,19],[2.9,25],[2.9,36],[-2.9,36],[-2.9,25],[-6.4,19],[-2.9,13],[-2.9,7.6]],[[8.3,8.3],[8.3,-8.3],[-8.3,-8.3],[-8.3,8.3]],[[8,1.2],[34,1.2],[34,-1.2],[8,-1.2]],[[-8,-1.2],[-34,-1.2],[-34,1.2],[-8,1.2]],[[3,14.2],[34.6,14.2],[34.6,1],[9,1],[8.4,8],[2.9,9]],[[-3,14.2],[-34.6,14.2],[-34.6,.6],[-9,.6],[-8.4,8],[-2.9,9]],[[1.2,-8],[1.2,-24.4],[34.6,-24.4],[34.6,-12.8],[2.6,-12.8]],[[-1.2,-8],[-1.2,-23.8],[-33,-23.8],[-33,-23.4],[-8.7,-23.4],[-8.7,-3],[-3,-8.4]],[[1,34],[1,48],[-1,48],[-1,34]]],b=U=>{let B=[],tt=0;for(let Z=0;Z<U.length;Z++){let nt=U[Z],pt=U[(Z+1)%U.length],at=Math.hypot(pt[0]-nt[0],pt[1]-nt[1]);B.push([nt,pt,at,tt]),tt+=at}return{o:B,s:tt}},E=S.map(b),A=(U,B)=>{B=(B%U.s+U.s)%U.s;for(let[tt,Z,nt,pt]of U.o)if(B<=pt+nt){let at=(B-pt)/nt;return[tt[0]+(Z[0]-tt[0])*at,tt[1]+(Z[1]-tt[1])*at,Math.atan2(Z[0]-tt[0],Z[1]-tt[1])]}return[U.o[0][0][0],U.o[0][0][1],0]},_=(U,B)=>(x[U].list.push(B),c.push(B),B.k=U,B.ph=l()*6.28,B.s=B.s||1,B),T=1.12;for(let U=0;U<34;U++){let B=E[U%E.length];_(["v0","v1","v0"][U%3],{lp:B,d:l()*B.s,v:(.9+l()*.5)*(l()<.5?1:-1),off:(l()-.5)*1.1,s:T*(.94+l()*.1),c:p[U%5]})}for(let U=0;U<16;U++){let B=U>>1,tt=U%2?.62:-.62;_(U<4?"cav":U<10?"inf":"spr",{lp:E[0],d:-(B*(U<4?2.3:1.35))-(U>=4?1.9:0)+20,v:1.55,off:tt,s:U<4?1.2:1.25,sync:1})}for(let U=0;U<20;U++)_(U<12?"inf":"arc",{x:-20+U%4*1.35-(U<12,0),z:28.4+(U>>2)*1.25,ry:0,drill:U<12?1:0,s:1.22,sync:1});for(let U=0;U<9;U++)_("cav",{x:-31.4+U%3*1.9,z:28.6+(U/3|0)*2.5,ry:0,s:1.15});for(let U=0;U<12;U++)_("spr",{x:15.6+U%4*1.35,z:28.6+(U>>2)*1.35,ry:0,s:1.22,sync:1});for(let U=0;U<18;U++){let B=(U+.5)/18*6.283,tt=a.at(B);Math.abs(tt[0])<6&&tt[1]>30||_(U%3?"spr":"arc",{wall:B,v:.0022*(U%2?1:-1),s:1.15})}for(let U of[-1,1])_("spr",{x:U*2.1,z:40.4,ry:0,s:1.25}),_("inf",{x:U*3.3,z:7.9,ry:0,s:1.25});for(let U=0;U<8;U++)_("sheep",{x:24.5+l()*8.5,z:26.5+l()*7.5,ry:l()*6,s:1,gr:1});let I=0,R=[],N=300,O=new Float32Array(N*3);i.index=r.index,i.setAttribute("position",r.attributes.position),i.setAttribute("uv",r.attributes.uv),i.setAttribute("ip",new Rn(O,3));let L=new Se(i,s);L.frustumCulled=!1,L.renderOrder=2,n.add(L);let V=0;return{workers(U){x.v2.list=x.v2.list.filter(B=>!B.wk),c.splice(0,c.length,...c.filter(B=>!B.wk)),U.forEach(([B,tt,Z],nt)=>_("v2",{x:B,z:tt,ry:Z,wk:1,s:T,c:p[nt%5]}))},wallH(U){V=U},tick(U,B){let tt=0;for(let Z in x){let nt=x[Z],pt=nt.list;nt.m.count=pt.length,pt.forEach((at,Bt)=>{let it=at.x,_t=at.z,bt=at.ry||0,Rt=0,mt=0,Dt=0,re=0;if(at.lp){at.d+=at.v*B;let ft=A(at.lp,at.d),qt=at.v<0?Math.PI:0;at.a==null&&(at.a=ft[2]+qt);let zt=ft[2]+qt-at.a;zt=Math.atan2(Math.sin(zt),Math.cos(zt)),at.a+=zt*Math.min(1,B*5),bt=at.a,it=ft[0]+Math.cos(ft[2])*at.off,_t=ft[1]-Math.sin(ft[2])*at.off,mt=.55,re=Math.abs(at.v)*(Z==="cav"?4.6:5.6)}else if(at.wall!=null){at.wall+=at.v*B;let ft=a.at(at.wall),qt=a.at(at.wall+.002*Math.sign(at.v));Math.abs(ft[0])<6&&ft[1]>30&&(at.v=-at.v),it=ft[0],_t=ft[1],bt=Math.atan2(qt[0]-ft[0],qt[1]-ft[1]),Rt=V,mt=.4,re=5}else at.wk?Dt=1:at.drill?Dt=.7:at.gr&&(mt=0);Rt+=at.wk||at.drill||at.lp?0:Math.abs(Math.sin(U*1.6+at.ph))*.02,nt.m.setMatrixAt(Bt,h.compose(g.set(it,Rt+.04,_t),m.setFromAxisAngle(u,bt),f.setScalar(at.s)));let It=at.sync?0:at.ph;nt.an[Bt*4]=It,nt.an[Bt*4+1]=re,nt.an[Bt*4+2]=mt,nt.an[Bt*4+3]=Dt,at.c&&!at.cs&&nt.m.setColorAt(Bt,v.set(at.c)),tt<N&&Rt<1&&(O[tt*3]=it+.12,O[tt*3+1]=_t-.06,O[tt*3+2]=(Z==="cav"?2.1:1.05)*at.s,tt++)}),nt.m.instanceMatrix.needsUpdate=!0,nt.attr.needsUpdate=!0,nt.m.instanceColor&&(nt.m.instanceColor.needsUpdate=!0)}i.instanceCount=tt,i.attributes.ip.needsUpdate=!0},dispose(){for(let U in x)n.remove(x[U].m),x[U].m.geometry.dispose(),x[U].m.dispose();n.remove(L)}}}var vn={main:[0,0,7.4,0],palace:[10.5,-18,4.6,0],treas:[20,-18.6,3.8,0],acad:[14,-7.6,4,0],embassy:[23.6,-7.4,3.8,0],tower:[32,-7.4,2.6,0],smith:[-13.5,8.2,3.9,0],work:[-24,8.4,4.3,0],stab:[-13.2,20.6,4.5,0],barr:[-24.4,20.4,4.8,0],rally:[0,19,4.4,0],market:[13.4,8.4,4,0],ware:[23.8,8.4,4.2,0],gran:[13.4,20,3.8,0],cranny:[22.6,20,3,0],trap:[8.4,31,2.8,0],wall:[0,38,4,0],f6:[-10,-29.6,5,0],f7:[-20.4,-29.6,5,0],f8:[-30.6,-29.6,5,0],f1:[-13.6,-19.6,4.2,0],f0:[-14,-9.4,4.2,0],f2:[9.4,-30,4,0],f3:[18.6,-30,4,0],f4:[29.8,-30.4,4.4,0],f5:[30.4,-19,4.2,0]},$s=38,Ys=6,is=(n,t,e)=>Math.max(t,Math.min(e,n)),Zs=(n,t,e)=>(e=is((e-n)/(t-n),0,1),e*e*(3-2*e)),Hh=(()=>{let n=$s-Ys,t=Math.PI*Ys/2,e=2*n+t,i=e*4;return{gate:0,gap:3.5/i*6.28318,cz:0,at(s){let r=(s/6.28318%1+1)%1*i,a=Math.floor((r+n)/e)%4,o=r+n-Math.floor((r+n)/e)*e,l,c;if(o<2*n)l=o-n,c=$s;else{let h=(o-2*n)/Ys;l=n+Math.sin(h)*Ys,c=n+Math.cos(h)*Ys}for(let h=0;h<a;h++)[l,c]=[c,-l];return[l,c]}}})(),Js=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Il=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Js(e,i)*(1-a)+Js(e+1,i)*a)*(1-o)+(Js(e,i+1)*(1-a)+Js(e+1,i+1)*a)*o},js=(n,t)=>Il(n,t)*.55+Il(n*2.1+9,t*2.1)*.3+Il(n*4.3,t*4.3+5)*.15,Pe=[-23.6,-14.4,5.4,8],Xh=[-66,44,21,26],wi=(n,t,e,i=1)=>{let s=Math.atan2(t-e[1],n-e[0]);return Math.hypot((n-e[0])/e[2],(t-e[1])/e[3])-1-i*(.09*Math.sin(s*3+1)+.06*Math.sin(s*5))},qh=(n,t)=>{let e=58+7*Math.sin(t*.045)+3*Math.sin(t*.11);return(Math.abs(n-e)-5.2)/5},io=(n,t)=>{let e=Math.max(Math.abs(n),Math.abs(t)),i=Math.hypot(n,t),s=Zs(43,62,e),r=s*((js(n*.05+3,t*.05)-.42)*9)+Zs(78,135,i)*(js(n*.035,t*.035+8)*40-4)+(js(n*.2,t*.2)-.5)*.5*s,a=Math.abs(n+3*Math.sin((t-40)*.06));t>36&&t<110&&(r*=Zs(3,12,a)*.9+.1*0),r=Math.max(r,0);let o=l=>{let c=Zs(.45,-.35,l);r=r*(1-Zs(1.1,.2,l))-c*2.4};return o(wi(n,t,Pe)),o(wi(n,t,Xh)),o(qh(n,t)),r};var Dl=[{g0:"#83a74a",g1:"#a2bd5e",g2:"#668f3e",dirt:"#a88a5c",pave:"#dcd6c6",pave2:"#b9b2a2",edge:"#f2ecdc",sky:"#a9d3ee",fog:"#c5dfeb",w0:"#1f7fae",w1:"#5cc6d6",rock:"#8d949c",trees:["pine","pine","round","autumn"],row:["pine","round"],hi:"#eef4f8"},{g0:"#d8b36a",g1:"#e8c986",g2:"#b7b45c",dirt:"#bd8f52",pave:"#f0dcb2",pave2:"#d3b483",edge:"#fff0cc",sky:"#a8d8ee",fog:"#eedfbe",w0:"#1589a5",w1:"#63d3cd",rock:"#c39a64",trees:["palm","palm","palm","olive"],row:["palm","olive"],hi:"#e6c48a"},{g0:"#7ba645",g1:"#9fc257",g2:"#578a38",dirt:"#a08350",pave:"#d8cfb4",pave2:"#b3a98c",edge:"#efe6cb",sky:"#a4d6ea",fog:"#cbe3da",w0:"#22809c",w1:"#62c9c2",rock:"#96968a",trees:["round","round","cyp","blossom"],row:["round","blossom"],hi:"#a9ad9c"}],Me={time:{value:0},night:{value:0},snow:{value:0},tr:{value:0}},Pl=(n,t)=>(n.onBeforeCompile=e=>{Object.assign(e.uniforms,{uT:Me.time,uN:Me.night,uS:Me.snow});let i=t==="inst"||t==="char";e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fx; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uT; ${t==="char"?"attribute vec4 an; mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t==="char"?`float lc=floor(fx.y+.5); float sw=sin(uT*an.y+an.x); float A=0.; float pv=.52;
if(lc==1.)A=sw*an.z; else if(lc==2.)A=-sw*an.z; else if(lc==3.){A=-sw*an.z*.8;pv=.98;} else if(lc==4.){pv=.98; A= an.w>0. ? -1.5+1.15*pow(.5+.5*sin(uT*3.4*an.w+an.x),3.) : sw*an.z*.8;} else if(lc==5.||lc==8.){pv=.72;A=sw*an.z*1.1;} else if(lc==6.||lc==7.){pv=.72;A=-sw*an.z*1.1;}
objectNormal.yz=rot(A)*objectNormal.yz;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFx=fx; ${t==="char"?"if(lc>0.){vec2 q=transformed.yz-vec2(pv,0.);transformed.yz=rot(A)*q+vec2(pv,0.);} transformed.y+=abs(sw)*an.z*.07; vFx.y=0.;":""}
${t==="inst"?"vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float wv=sin(uT*1.5+ip.x*.35+ip.z*.27)+.5*sin(uT*2.9+ip.x); transformed.x+=wv*fx.y*.09; transformed.z+=wv*fx.y*.05;":""}
${t==="std"?"if(fx.y>0.){float ww=uT*3.4+position.x*.9+position.z*.7+position.y*1.1; transformed.x+=sin(ww)*fx.y*.28; transformed.z+=cos(ww*.9)*fx.y*.42;}":""}`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 wq=vec4(transformed,1.); vec3 wn=objectNormal; ${i?"wq=instanceMatrix*wq; wn=mat3(instanceMatrix)*wn;":""} wq=modelMatrix*wq; vWp=wq.xyz; vNy=normalize(mat3(modelMatrix)*wn).y;}`),t==="char"&&(e.vertexShader=e.vertexShader.replace("#include <color_vertex>",`vColor = vec4(color,1.);
#ifdef USE_INSTANCING_COLOR
if(fx.z>8.) vColor.rgb*=instanceColor.rgb;
#endif`)),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uN,uS; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float nz=n3(vWp*3.1)*.6+n3(vWp*9.)*.4; diffuseColor.rgb*=.93+.14*nz; ${t==="char"?"":`float kd=vFx.z; float sc=uS*smoothstep(.42,.78,vNy+(nz-.5)*.5)*(kd>1.5&&kd<2.5?.25:1.)*(vFx.x>.3?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,.97),sc*.95);
if(kd>2.5&&kd<3.5){diffuseColor.rgb*=.86+.3*n3(vWp*5.);} else if(kd>4.5&&kd<5.5){float lf=n3(vWp*6.5)*.6+n3(vWp*13.)*.4; diffuseColor.rgb*=.62+.76*smoothstep(.22,.72,lf);}`}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float e=vFx.x; vec3 hot=e>1.2?diffuseColor.rgb*2.2:vec3(1.,.62,.22)*1.5; if(e>.05) totalEmissiveRadiance+=hot*(e>1.2?mix(.75,1.3,uN):uN*min(e,1.)*1.1);}`)},n.customProgramCacheKey=()=>"rr"+t,n),Ll={std:Pl(new ei({vertexColors:!0,shadowSide:rn}),"std"),inst:Pl(new ei({vertexColors:!0}),"inst"),char:Pl(new ei({vertexColors:!0}),"char")},Wh={round:["#4f9a2c","#a9d94a"],olive:["#7d9445","#bccb74"],autumn:["#cf6a26","#f3ac3f"],blossom:["#c765a8","#f4b0dd"]};function H0(n,t){let e=new Dn(t*7+n.length*13);e.ao=0;let i=(s,r,a,o,l)=>{e.kind=5,e.ball(s,r,a,o,jt(l[0],"#1f3a18",.18),{c2:l[1],d:1,rough:.13,fx:r*.55,sy:.9,smooth:1}),e.kind=0};if(Wh[n]){let s=Wh[n];e.cyl(0,-.2,0,.24,.15,1.5+.6,6,"#7a5230"),e.beam([0,1,0],[.5,1.9,.1],.12,"#7a5230"),e.beam([0,1.1,0],[-.45,1.9,-.2],.12,"#7a5230"),[[0,2.7,0,1.12],[.82,2.15,.28,.8],[-.78,2.2,-.22,.84],[.1,2.1,.82,.78],[-.05,2.2,-.82,.74],[.35,3.3,-.2,.68]].slice(0,t?6:5).forEach(a=>i(...a,s))}else if(n==="pine"){e.cyl(0,-.2,0,.2,.14,1.2,6,"#6a452a"),e.kind=1;let s=4+t;for(let r=0;r<s;r++){let a=r/s,o=1.25*(1-a*.8),l=.75+r*.78,c=jt("#2f7a3a","#79b94a",a*.8),h=9,m=e.r();for(let u=0;u<h;u++){let g=(u+m)/h*6.283,f=(u+1+m)/h*6.283,x=(g+f)/2,d=l*.3;e.tri([Math.sin(g)*o*.84,l+.12,Math.cos(g)*o*.84],[Math.sin(x)*o*1.08,l-.16,Math.cos(x)*o*1.08],[0,l+1.3,0],[jt(c,"#184a26",.35),jt(c,"#184a26",.3),c],0,0,0,[d,d,d+.3]),e.tri([Math.sin(x)*o*1.08,l-.16,Math.cos(x)*o*1.08],[Math.sin(f)*o*.84,l+.12,Math.cos(f)*o*.84],[0,l+1.3,0],[jt(c,"#184a26",.3),jt(c,"#184a26",.35),jt(c,"#ffffff",.05)],0,0,0,[d,d,d+.3])}}}else if(n==="cyp")e.kind=5,e.cyl(0,-.2,0,.14,.1,.7,6,"#7a5230"),e.ball(0,2.3,0,.72,"#3c7d2f",{c2:"#86bb45",sy:2.5,d:2,rough:.06,fx:.7,smooth:1});else if(n==="palm"){let s=0,r=-.2,a=7,o=.1+t*.07;for(let c=0;c<a;c++){let h=s+o*c*.13,m=r+.56;e.beam([s,r,0],[h,m,0],.28-c*.018,c%2?"#a87c4c":"#94693c",{n:6}),s=h,r=m}let l=10;for(let c=0;c<l;c++){let h=c/l*6.283+t,m=c%2?.45:.15,u=jt("#4c9a35","#a5d352",e.r()),g=[s,r,0],f=.1;for(let x=1;x<=5;x++){let d=x/5,p=d*2.1,v=r+m*Math.sin(d*2.2)*1.2-d*d*1.25,S=[s+Math.sin(h)*p,v,Math.cos(h)*p],b=x===5?.02:.34*Math.sin(d*2.4+.4),E=Math.cos(h),A=-Math.sin(h),_=1.1+d*.9;for(let T of[-1,1]){let I=g,R=S,N=[S[0]+E*b*T,S[1]-.14,S[2]+A*b*T],O=[g[0]+E*f*T,g[1]-.06,g[2]+A*f*T],L=T>0?u:jt(u,"#2a5a20",.25);e.quad(I,R,N,O,L,[_,_,_,_]),e.quad(O,N,R,I,jt(L,"#1f4a1a",.35),[_,_,_,_])}g=S,f=b}}for(let c=0;c<4;c++)e.ball(s+Math.sin(c*1.6)*.2,r-.16,Math.cos(c*1.6)*.2,.14,"#c98a2e",{d:0})}else if(n==="bush")e.kind=5,e.ball(0,.28,0,.55,"#4b9130",{smooth:1,c2:"#a4d34c",rough:.12,d:1,sy:.8,fx:.15}),e.ball(.45,.2,.2,.38,"#4b9130",{smooth:1,c2:"#a4d34c",rough:.12,d:1,sy:.8,fx:.15});else if(n==="rock")e.ball(0,.15,0,.6,"#a9aaa6",{rough:.18,d:1,sy:.7,j:.08}),e.ball(.6,.05,.25,.32,"#999a96",{rough:.18,d:1,sy:.7,j:.08});else if(n==="grass")for(let s=0;s<7;s++){let r=s*2.4,a=.16*e.r(),o=Math.sin(r)*a,l=Math.cos(r)*a,c=.3+e.r()*.28,h=Math.sin(r)*.16,m=Math.cos(r)*.16,u=.045,g=[0,1,0],f=pe("#6f9f35"),x=pe("#b8d860");for(let d of[1,-1]){let p=[o-Math.cos(r)*u*d,0,l+Math.sin(r)*u*d],v=[o+Math.cos(r)*u*d,0,l-Math.sin(r)*u*d];e.tri(p,v,[o+h,c,l+m],[f,f,x],g,g,g,[0,0,.9])}}else if(n==="flower"){let s=["#ffffff","#ffd84a","#f0688f","#8f7bf0"];for(let r=0;r<6;r++){let a=(e.r()-.5)*.9,o=(e.r()-.5)*.9,l=.2+e.r()*.16;e.beam([a,0,o],[a,l,o],.03,"#5f9232"),e.ball(a,l+.03,o,.085,s[(t+(r>4))%4],{d:0,sy:.6})}}return e.done()}var Yh=100;function W0(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=e/Yh,a=Dl[n],o=ns(12+n);s.setTransform(r,0,0,r,e/2,e/2);let l=(x,d=1,p=1)=>{let v=new At(x);return`rgba(${[v.r,v.g,v.b].map(S=>(S=S<=.0031308?S*12.92:1.055*Math.pow(S,1/2.4)-.055,is(Math.round(S*255*p),0,255))).join()},${d})`},c=(x,d,p,v,S)=>{let b=s.createRadialGradient(x,d,0,x,d,p);b.addColorStop(0,l(v,S)),b.addColorStop(.6,l(v,S*.7)),b.addColorStop(1,l(v,0)),s.fillStyle=b,s.fillRect(x-p,d-p,2*p,2*p)};for(let x in t){let[d,p,v]=t[x];if(x!=="wall")for(let S=0;S<9;S++)c(d+(o()-.5)*v*1.3,p+(o()-.5)*v*1.3,v*(.5+o()*.5),a.dirt,.22)}for(let x=0;x<60;x++)c((o()-.5)*74,(o()-.5)*74,1+o()*2.4,o()<.5?a.g2:a.g1,.25);let h=(x,d,p,v,S,b)=>{let E=p-x,A=v-d,_=Math.round(E/S),T=Math.round(A/S);s.fillStyle=l(a.pave2,.95,.8),b||s.fillRect(x,d,E,A);for(let I=0;I<T;I++)for(let R=-1;R<_;R++){let N=I%2?.5:0,O=Math.max(x,x+(R+N)*E/_),L=Math.min(p,x+(R+1+N)*E/_),V=d+I*A/T;if(L-O<.1)continue;if(b){let U=Math.min(O-x,p-L,V-d,v-V-A/T);if(o()<(U<.3?.42:.06))continue;s.fillStyle=l(a.pave2,.9,.72),s.fillRect(O,V,L-O,A/T)}let Y=.9+o()*.17;s.fillStyle=l(o()<.8?a.pave:a.pave2,1,Y),s.fillRect(O+.035,V+.035,L-O-.07,A/T-.07),s.fillStyle="rgba(255,255,255,.2)",s.fillRect(O+.035,V+.035,L-O-.07,.05),s.fillStyle="rgba(70,50,30,.2)",s.fillRect(O+.035,V+A/T-.09,L-O-.07,.055)}},m=(x,d,p,v)=>{let S=Math.hypot(p-x,v-d),b=Math.round(S/.62),E=Math.abs(p-x)>Math.abs(v-d);for(let A=0;A<b;A++){let _=x+(p-x)*(A+.5)/b,T=d+(v-d)*(A+.5)/b,I=E?.56:.4,R=E?.4:.56;s.fillStyle="rgba(70,50,30,.45)",s.fillRect(_-I/2-.03,T-R/2-.03,I+.08,R+.1),s.fillStyle=l(a.edge,1,.92+o()*.1),s.fillRect(_-I/2,T-R/2,I,R)}},u=(x,d,p,v)=>{m(x,d,p,d),m(x,v,p,v),m(x,d,x,v),m(p,d,p,v)},g=(x,d,p,v)=>{h(x,d,p,v,.78),u(x,d,p,v)};g(-2,7,2,38),g(7,-2,35,2),g(-35,-2,-7,2),g(-2,-35,2,-7),g(-35.4,13.4,-2,15),g(2,13.4,35.4,15),g(2,-13.4,35.4,-12),g(2,-25.2,35.4,-23.8),g(-34.4,-24.4,-2,-23),g(-9.4,-22,-8,-2),h(-9,-9,9,9,.9),u(-9,-9,9,9),u(-7.6,-7.6,7.6,7.6),s.save(),s.beginPath(),s.arc(0,19,5.4,0,7),s.clip(),h(-5.6,13.4,5.6,24.6,.74),s.restore();for(let x=0;x<48;x++){let d=x/48*6.283;s.save(),s.translate(Math.cos(d)*5.4,19+Math.sin(d)*5.4),s.rotate(d),s.fillStyle="rgba(70,50,30,.45)",s.fillRect(-.24,-.33,.5,.66),s.fillStyle=l(a.edge,1,.92+o()*.1),s.fillRect(-.2,-.28,.4,.56),s.restore()}for(let x in t){if(["main","rally","wall","trap"].includes(x)||x[0]==="f")continue;let[d,p,v]=t[x];h(d-v,p-v*.9,d+v,p+v*.95,.72,1)}for(let x=0;x<260;x++){let d=(o()-.5)*70,p=(o()-.5)*70;wi(d,p,Pe)<.3||(s.fillStyle=l(a.pave2,.55,.9+o()*.2),s.beginPath(),s.ellipse(d,p,.1+o()*.16,.08+o()*.1,o()*3,0,7),s.fill())}for(let[x,d,p,v]of[[-32.6,27,-14,35],[14.6,27.4,21,32.6]])for(let S=0;S<70;S++)c(x+o()*(p-x),d+o()*(v-d),1.2+o()*1.4,a.dirt,.28);for(let x=38;x<50;x+=.3){let d=-3*Math.sin((x-40)*.06);c(d+(o()-.5)*1.6,x,1.3+o()*.8,a.dirt,.5)}for(let x=0;x<90;x++){let d=x/90*6.283,p=1;for(let b=.8;b<1.5;b+=.01)if(wi(Pe[0]+Math.cos(d)*b*Pe[2],Pe[1]+Math.sin(d)*b*Pe[3],Pe)>.06){p=b;break}let v=Pe[0]+Math.cos(d)*p*Pe[2],S=Pe[1]+Math.sin(d)*p*Pe[3];c(v,S,.9+o()*.4,"#cdb886",.7)}let f=new ws(i);return f.colorSpace=Ve,f.anisotropy=8,f.generateMipmaps=!0,f.minFilter=Wn,f}function Zh(n,t={}){let e=t.q??1,i=new Ka({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.shot});i.setPixelRatio(Math.min(devicePixelRatio||1,e?2:1.4)),i.shadowMap.enabled=!0,i.shadowMap.type=xi,i.shadowMap.autoUpdate=!1,i.toneMapping=Ns,i.toneMappingExposure=1.08;let s=new xs,r=new Be(28,1,4,700);s.fog=new _s("#c5dfeb",170,460),s.background=new At("#a9d3ee");let a=new Zi("#fff0d0",3.1),o=new Cs("#cfe6ff","#a08c5c",1.75),l=new Zi("#ffe0b8",.5);a.position.set(-46,88,62),l.position.set(60,40,10),a.castShadow=!0;let c=Math.min(i.capabilities.maxTextureSize,e?4096:2048);a.shadow.mapSize.set(c,c),Object.assign(a.shadow.camera,{left:-56,right:56,top:52,bottom:-52,near:20,far:220}),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,a.shadow.radius=2.2,s.add(a,a.target,o,l);let h=new Yi("#ff9a3c",0,26,1.6),m=new Yi("#ffb860",0,30,1.6);h.position.set(0,2.4,19),m.position.set(0,4,8),s.add(h,m);let u=t.tr??0,g=t.lv||(()=>1),f={},x=null,d=null,p=0,v=!0,S=()=>{let G={...vn};return u!==2&&delete G.trap,G},b=(G,M,y,P={})=>new sn({vertexShader:G,fragmentShader:M,uniforms:y,transparent:!0,depthWrite:!1,...P}),E={tMap:{value:null},c0:{value:new At},c1:{value:new At},c2:{value:new At},rk:{value:new At},hi:{value:new At},sh:{value:new At("#d8c391")}},A=new ei({color:"#fff"});A.onBeforeCompile=G=>{Object.assign(G.uniforms,E,{uS:Me.snow,uT:Me.time}),G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw; uniform sampler2D tMap; uniform vec3 c0,c1,c2,rk,hi,sh; uniform float uS,uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.13)*.6+n2(w*.37+4.)*.4, b=n2(w*2.6)*.5+n2(w*7.)*.5, st=n2(vec2(w.x*3.+w.y*3.,w.x*14.-w.y*14.)*.6); vec3 g=mix(c0,c1,smoothstep(.35,.75,a)); g=mix(g,c2,smoothstep(.6,.3,a)*.6); g*=.88+.2*b+.08*st; float sl=1.-vNw.y; g=mix(g,rk*(.8+.4*b),smoothstep(.16,.34,sl+(b-.5)*.08)); g=mix(g,hi,smoothstep(13.,21.,vWp.y+(b-.5)*5.)*.9); g=mix(g,sh*(.85+.25*b),smoothstep(-.1,-.38,vWp.y));
vec4 tx=texture2D(tMap,vec2(w.x,-w.y)/${Yh.toFixed(1)}+.5); float in_=step(max(abs(w.x),abs(w.y)),49.); g=mix(g,tx.rgb,tx.a*in_); float s=uS*smoothstep(.18,.5,a*.5+b*.4+.12)*(1.-.72*tx.a*in_)*smoothstep(-.35,.1,vWp.y); g=mix(g,vec3(.85,.9,.96),s*.95); diffuseColor.rgb*=g;`)};let _=e?200:130,T=new Gn(300,300,_,_).rotateX(-Math.PI/2),I=T.attributes.position,R=G=>{let M=Math.sign(G),y=Math.abs(G)/150;return M*150*(y*.55+y*y*.45)};for(let G=0;G<I.count;G++){let M=R(I.getX(G)),y=R(I.getZ(G));I.setXYZ(G,M,io(M,y),y)}T.computeVertexNormals();let N=new Se(T,A);N.receiveShadow=!0,N.frustumCulled=!1,s.add(N);let O={uT:Me.time,w0:{value:new At},w1:{value:new At},uN:Me.night,fg:{value:new At},uS:Me.snow},L=b("attribute float dp; varying float vD; varying vec3 vP; void main(){vD=dp;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying float vD; varying vec3 vP; uniform float uT,uN,uS; uniform vec3 w0,w1,fg; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){ if(vD<-.02)discard; vec2 p=vP.xz; float a=n2(p*.9+vec2(uT*.35,uT*.2)),b=n2(p*2.1-vec2(uT*.3,uT*.45)),c=n2(p*.35-uT*.1); float d=smoothstep(0.,1.7,vD); vec3 k=mix(w1,w0,d*.85+.15*c); float rp=smoothstep(.70,.75,a*.6+b*.4)*.16; k+=rp*.45; float sp=pow(max(0.,a*b*1.9-.72),2.)*2.2; k+=sp*vec3(1.,.97,.85)*(1.-uN)*.5; float f=smoothstep(.34,.0,vD+.12*sin(uT*1.3+p.x*1.7+p.y*1.3)+(b-.5)*.22); k=mix(k,vec3(.93,.98,1.),f*.8); k*=mix(1.,.13,uN); k+=uN*vec3(.02,.06,.13); float fd=smoothstep(170.,460.,distance(cameraPosition,vP)); k=mix(k,fg,fd); gl_FragColor=vec4(k,mix(.72,.94,d));
#include <colorspace_fragment>
}`,O),V=(G,M,y,P,j,k)=>{let st=new Gn(y-G,P-M,j,k).rotateX(-Math.PI/2).translate((G+y)/2,-.42,(M+P)/2),ot=st.attributes.position,X=new Float32Array(ot.count);for(let ct=0;ct<ot.count;ct++)X[ct]=-.42-io(ot.getX(ct),ot.getZ(ct));st.setAttribute("dp",new $e(X,1));let Q=new Se(st,L);Q.renderOrder=1,s.add(Q)};V(-31,-25,-16.5,-4,48,64),V(-94,10,-40,78,60,70),V(42,-150,74,150,32,200);let Y=new Gn(1,1),U=(G,M,y)=>{let P=new Ji;P.index=Y.index,P.setAttribute("position",Y.attributes.position),P.setAttribute("uv",Y.attributes.uv),P.instanceCount=0;let j=new Se(P,b(G,M,{uT:Me.time,uN:Me.night},{blending:y?Ds:ai}));return j.frustumCulled=!1,j.renderOrder=3,s.add(j),{g:P,set(k){let st=new Float32Array(k.flat());P.setAttribute("ip",new Rn(st,4)),P.instanceCount=k.length}}},B="attribute vec4 ip; varying vec2 vU; varying float vA,vF; uniform float uT,uN; void bb(vec3 c,vec2 s){vec4 m=viewMatrix*vec4(c,1.); m.xy+=position.xy*s; gl_Position=projectionMatrix*m; vU=uv;}",Z=U(B+"void main(){vF=ip.x+ip.z; bb(ip.xyz+vec3(0.,ip.w*.75,0.),vec2(ip.w*1.25,ip.w*1.9));}",`varying vec2 vU; varying float vF; uniform float uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){vec2 p=vU*2.-1.; float y=vU.y, n=n2(vec2(p.x*2.2+vF*7.,y*2.4-uT*2.6))*.6+n2(vec2(p.x*5.,y*5.-uT*4.2+vF))*.4; float w=(1.-y)*.72*smoothstep(0.,.16,y)+.02; float d=abs(p.x+(n-.5)*.55*y)/w; float a=smoothstep(1.,.35,d)*smoothstep(1.,.5,y+(n-.5)*.7); vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.8,.25),smoothstep(.8,.1,d+y*.55)); c=mix(c,vec3(1.,1.,.8),smoothstep(.45,0.,d+y)); gl_FragColor=vec4(c*1.25,a);
#include <colorspace_fragment>
}`),nt=U(B+"void main(){float s=ip.w, f=fract(uT*.09+s); vF=s; vec3 c=ip.xyz+vec3(f*1.9+.25*sin(f*6.+s*20.),f*4.6,f*-.7); float z=.45+f*1.9; vA=smoothstep(0.,.12,f)*(1.-f)*.5; bb(c,vec2(z));}",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){vec2 p=vU*2.-1.; float d=length(p+.12*vec2(sin(p.y*4.+vF*30.),cos(p.x*5.+vF*17.))); float a=smoothstep(1.,.2,d); vec3 c=mix(vec3(.72,.72,.74),vec3(1.),vU.y*.8+.1)*mix(1.,.3,uN); gl_FragColor=vec4(c,a*vA);
#include <colorspace_fragment>
}`),pt=U(B+"void main(){vF=ip.x; bb(ip.xyz,vec2(ip.w*(3.+.25*sin(uT*8.+ip.x*3.))));}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),2.2); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(.12+.75*uN),a);
#include <colorspace_fragment>
}`,1),at=U("attribute vec4 ip; varying vec2 vU; uniform float uT; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.w,.14,ip.z-position.y*ip.w); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),1.7); gl_FragColor=vec4(vec3(1.,.55,.2)*a*.55*uN,a);
#include <colorspace_fragment>
}`,1),Bt=new Ji,it=b("attribute vec3 ip; varying vec2 vU; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.z,.0,ip.y-position.y*ip.z*.8); c.y=.16; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}","varying vec2 vU; void main(){float d=length(vU*2.-1.); gl_FragColor=vec4(.08,.07,.12,smoothstep(1.,.25,d)*.42);}",{}),_t=(G,M)=>{let y=new Se(G.done(),Ll.std);return y.castShadow=y.receiveShadow=!0,M&&y.position.set(...M),y};function bt(G){let M=f[G];M&&(s.remove(M.grp),M.grp.traverse(ut=>ut.geometry&&ut.geometry.dispose()));let[y,P,j,k]=vn[G],st=g(G),ot=new zn,X;G==="wall"?X=Vh(u,st,Hh,()=>0):(X=kh(G,u,st,j),ot.position.set(y,.02,P),ot.rotation.y=k),ot.add(_t(X));let Q=[];for(let ut of X.subs){let C=_t(ut.g);C.position.copy(ut.p);let z=new Re,J=new H,et=new H;ut.m.decompose(J,z,et),C.scale.copy(et),C.quaternion.copy(z),C.receiveShadow=!1,ot.add(C),Q.push([C,new H(...ut.ax),ut.sp])}s.add(ot);let ct=ut=>[ut[0]+(G==="wall"?0:y),ut[1],ut[2]+(G==="wall"?0:P),ut[3]];f[G]={grp:ot,spin:Q,l:st,top:G==="wall"?6:X.top,fires:X.fires.map(ct),smokes:X.smokes.map(ct),lamps:X.lamps.map(ct),workers:X.workers.map(ut=>[ut[0]+y,ut[1]+P,ut[2]+k]),born:0}}function Rt(){let G=[],M=[],y=[],P=[];for(let j in f){for(let k of f[j].fires)G.push(k),y.push([k[0],k[1]+k[3]*.6,k[2],k[3]*1.5]),k[1]<4&&P.push([k[0],0,k[2],5+k[3]*5]);f[j].smokes.forEach((k,st)=>{for(let ot=0;ot<7;ot++)M.push([k[0],k[1],k[2],(ot/7+Js(k[0],k[2]+st))%1])});for(let k of f[j].lamps)y.push([k[0],k[1],k[2],k[3]*.9]),k[1]<4&&P.push([k[0],0,k[2],7*k[3]]);j!=="wall"&&f[j].l&&j!=="rally"&&P.push([vn[j][0]+1,0,vn[j][1]+vn[j][2]*.7,vn[j][2]*2.1])}Z.set(G.length?G:[[0,-50,0,0]]),nt.set(M.length?M:[[0,-50,0,0]]),pt.set(y),at.set(P),d&&d.wallH(f.wall?[0,1.6,1.9,3.15,3.55,3.95][Si(f.wall.l)]:0),d&&d.workers(Object.values(f).flatMap(j=>j.workers)),i.shadowMap.needsUpdate=!0}let mt=[];function Dt(){mt.forEach(z=>{s.remove(z),z.geometry.dispose(),z.dispose()}),mt=[];let G=Dl[u],M=ns(99+u),y={},P=(z,J,et,lt,ht)=>{let Ct=M()<.5?0:1,rt=z+Ct;(y[rt]=y[rt]||[]).push([J,ht??io(J,et)-.04,et,lt,M()*6.28])},j=S(),k=[[-33,26.6,-12,36],[13.6,27,22,33]],st=(z,J,et)=>{if(k.some(lt=>z>lt[0]-et*.3&&z<lt[2]+et*.3&&J>lt[1]-et*.3&&J<lt[3]+et*.3))return!1;for(let lt in j){let[ht,Ct,rt]=j[lt];if(lt!=="wall"&&Math.abs(z-ht)<rt+et&&Math.abs(J-Ct)<rt+et)return!1}return!0},ot=(z,J,et)=>[[-2,7,2,38],[7,-2,35,2],[-35,-2,-7,2],[-2,-35,2,-7],[-35.4,13.4,35.4,15],[2,-13.4,35.4,-12],[2,-25.2,35.4,-23.8],[-34.4,-24.4,-2,-23],[-9.4,-22,-8,-2],[-9,-9,9,9],[-5.6,13.4,5.6,24.6]].some(ht=>z>ht[0]-et&&z<ht[2]+et&&J>ht[1]-et&&J<ht[3]+et),X=$s-2.9;for(let z=-X+3;z<=X-3;z+=2.15){let J=()=>(M()-.5)*.4,et=G.row[Math.floor((z+60)/13)%2];P(et,z+J(),-X+J(),.62+M()*.16),P(et,-X+J(),z+J(),.62+M()*.16),Math.abs(z)>5&&P(G.row[1],z+J(),X+J(),.5+M()*.12),z%2&&P(G.row[1],X+J(),z+J(),.5+M()*.12)}for(let[z,J,et]of[[1,25.5,35],[0,26,35],[0,-35,-27]])for(let lt=J;lt<et;lt+=2.6)for(let ht of[-1,1]){let Ct=z?ht*3.1:lt,rt=z?lt:ht*3.1;st(Ct,rt,-.4)&&P("bush",Ct,rt,.8)}for(let z=0;z<260;z++){let J=(M()-.5)*70,et=(M()-.5)*70;!st(J,et,.9)||ot(J,et,1)||wi(J,et,Pe)<.3||js(J*.16+5,et*.16)>.52&&P(M()<.7?G.trees[Math.floor(M()*4)]:"bush",J,et,.6+M()*.22)}for(let z=0;z<(e?1500:600);z++){let J=(M()-.5)*90,et=(M()-.5)*90;!st(J,et,-.3)||ot(J,et,.1)||wi(J,et,Pe)<.12||Math.abs(Math.max(Math.abs(J),Math.abs(et))-$s)<1.9||P(M()<.84?"grass":M()<.75?"flower":"rock",J,et,M()<.84?.8+M()*.6:.5+M()*.5)}for(let z=0;z<26;z++){let J=M()*6.283,et=Pe[0]+Math.cos(J)*Pe[2]*1.16,lt=Pe[1]+Math.sin(J)*Pe[3]*1.12;st(et,lt,-.6)&&P(M()<.5?"rock":"bush",et,lt,.4+M()*.4)}for(let z=0;z<(e?1500:800);z++){let J=M()*6.283,et=47+Math.pow(M(),.8)*95,lt=Math.cos(J)*et*1.02,ht=Math.sin(J)*et;if(Math.max(Math.abs(lt),Math.abs(ht))<45||qh(lt,ht)<.5||wi(lt,ht,Xh)<.2||ht>36&&Math.abs(lt+3*Math.sin((ht-40)*.06))<5||js(lt*.06,ht*.06+20)<.43&&M()<.85)continue;let rt=io(lt,ht);rt>17||P(M()<.9?G.trees[Math.floor(M()*4)]:M()<.5?"rock":"bush",lt,ht,.85+M()*.5,rt-.1)}let Q=new $t,ct=new Re,ut=new H(0,1,0),C=new At;for(let z in y){let J=z.slice(0,-1),et=new _i(H0(J,+z.slice(-1)),Ll.inst,y[z].length);y[z].forEach(([lt,ht,Ct,rt,kt],Tt)=>{et.setMatrixAt(Tt,Q.compose(new H(lt,ht,Ct),ct.setFromAxisAngle(ut,kt),new H(rt,rt*(.92+M()*.2),rt)));let gt=.86+M()*.26;et.setColorAt(Tt,J==="grass"?C.set((jt(G.g1,"#ffffff",.25).map,"#fff")).setRGB(u===1?1.25:gt,u===1?1:gt,u===1?.7:gt):J==="rock"?C.set(G.rock).multiplyScalar(1.7):C.setRGB(gt,gt,gt*.95))}),et.castShadow=J!=="grass"&&J!=="flower",et.receiveShadow=!0,et.frustumCulled=!1,s.add(et),mt.push(et)}}function re(){let G=Dl[u],M=Me.night.value;E.c0.value.set(G.g0),E.c1.value.set(G.g1),E.c2.value.set(G.g2),E.rk.value.set(G.rock),E.hi.value.set(G.hi),O.w0.value.set(G.w0),O.w1.value.set(G.w1);let y=new At(G.sky).lerp(new At("#0e1a35"),M),P=new At(G.fog).lerp(new At("#142240"),M);s.background.copy(y.lerp(P,.6)),s.fog.color.copy(P),O.fg.value.copy(P),a.color.set("#fff0d2").lerp(new At("#7fa4ff"),M),a.intensity=3.1*(1-M)+.95*M,o.intensity=1.75*(1-M)+.62*M,o.color.set("#d2e8ff").lerp(new At("#5a76c8"),M),o.groundColor.set(u===1?"#c09a5c":"#9a9a5c").lerp(new At("#28305a"),M),l.intensity=.5*(1-M)+.06*M,h.intensity=26*(.25+M*2.2),m.intensity=60*M}function It(){E.tMap.value&&E.tMap.value.dispose(),E.tMap.value=W0(u,S(),e?2048:1024);for(let G in f)G in S()||(s.remove(f[G].grp),delete f[G]);for(let G in S())bt(G);Dt(),d&&d.dispose(),d=Gh(s,u,Ll.char,{blobG:Bt,blobM:it,quad:Y,WALL:Hh,HS:$s}),Rt(),re()}let ft={x:1,z:7,d:130,a:Math.PI/4,p:.78,tx:1,tz:7,td:130,ta:Math.PI/4,tp:.78},qt=()=>{ft.td=is(ft.td,34,210),ft.tx=is(ft.tx,-36,36),ft.tz=is(ft.tz,-36,40),ft.tp=is(ft.tp,.42,1.2)},zt=()=>{let G=Math.cos(ft.p)*ft.d;r.position.set(ft.x+Math.sin(ft.a)*G,Math.sin(ft.p)*ft.d,ft.z+Math.cos(ft.a)*G),r.lookAt(ft.x,1,ft.z)},ne=new Map,ie=0,Ae=0,te=0,Xe=0,_e=(G,M)=>{let y=2*Math.tan(r.fov*Math.PI/360)*ft.d/n.clientHeight,P=-G*y,j=-M*y/Math.sin(ft.p),k=Math.sin(ft.a),st=Math.cos(ft.a);return[P*st+j*k,-P*k+j*st]};n.addEventListener("pointerdown",G=>{try{n.setPointerCapture(G.pointerId)}catch{}ne.set(G.pointerId,[G.clientX,G.clientY]),ne.size===1&&(ie=0),Ae=te=0,t.touch&&t.touch()}),n.addEventListener("pointermove",G=>{let M=ne.get(G.pointerId);if(!M)return;let y=[G.clientX,G.clientY];if(ne.size===1){let P=y[0]-M[0],j=y[1]-M[1];if(ie+=Math.abs(P)+Math.abs(j),ie<7)return;if(G.buttons===2||G.shiftKey)ft.ta-=P*.006,ft.tp+=j*.004;else{let[k,st]=_e(P,j);ft.tx+=k,ft.tz+=st,ft.x+=k,ft.z+=st,Ae=k,te=st}}else{ie=99;let P=[...ne.entries()].find(([ut])=>ut!==G.pointerId)[1],j=Math.hypot(M[0]-P[0],M[1]-P[1]),k=Math.hypot(y[0]-P[0],y[1]-P[1]),st=Math.atan2(M[1]-P[1],M[0]-P[0]),ot=Math.atan2(y[1]-P[1],y[0]-P[0]);j>8&&k>8&&(ft.td*=j/k);let X=ot-st;X>3&&(X-=6.283),X<-3&&(X+=6.283),ft.ta+=X;let[Q,ct]=_e((y[0]-M[0])/2,(y[1]-M[1])/2);ft.tx+=Q,ft.tz+=ct}ne.set(G.pointerId,y),qt()});let Le=G=>{if(ne.has(G.pointerId)){if(ne.delete(G.pointerId),G.type==="pointerup"&&ie<7&&!ne.size){let M=n.getBoundingClientRect(),y=F(G.clientX-M.left,G.clientY-M.top);t.tap&&t.tap(y)}ne.size&&(ie=99)}};n.addEventListener("pointerup",Le),n.addEventListener("pointercancel",Le),n.addEventListener("contextmenu",G=>G.preventDefault()),n.addEventListener("wheel",G=>{G.preventDefault(),ft.td*=Math.exp(G.deltaY*.0012),qt()},{passive:!1});let Ce=new H,Ie=(G,M,y)=>(Ce.set(G,M,y).project(r),[(Ce.x*.5+.5)*n.clientWidth,(-Ce.y*.5+.5)*n.clientHeight,Ce.z]);function F(G,M){let y=null,P=1;for(let j in f){let[k,st,ot]=vn[j],X=Math.min(f[j].top,9),Q=Ie(k,X*.4,st),ct=Ie(k+Math.cos(ft.a)*ot,X*.4,st-Math.sin(ft.a)*ot),ut=Math.hypot(ct[0]-Q[0],ct[1]-Q[1]),C=Math.hypot((G-Q[0])/ut,(M-Q[1])/(ut*.9));C<P&&(P=C,y=j)}return y}let De=()=>{let G=n.clientWidth,M=n.clientHeight;!G||!M||(i.setSize(G,M,!1),r.aspect=G/M,r.updateProjectionMatrix())};new ResizeObserver(De).observe(n),De(),It(),zt();let le=performance.now(),se=0,dt=0,me=0;function Lt(G){if(p=requestAnimationFrame(Lt),!v)return;let M=Math.min(.1,(G-Xe)/1e3||.016);Xe=G;let y=Me.time.value=(G-le)/1e3;me++,ne.size||(ft.tx+=Ae,ft.tz+=te,Ae*=.92,te*=.92,qt());let P=1-Math.exp(-M*11);for(let j of["x","z","d","a","p"])ft[j]+=(ft["t"+j]-ft[j])*P;zt(),Math.abs(se-Me.night.value)>.002&&(Me.night.value+=(se-Me.night.value)*Math.min(1,M*2.2),re()),Math.abs(dt-Me.snow.value)>.002&&(Me.snow.value+=(dt-Me.snow.value)*Math.min(1,M*1.6));for(let j in f){let k=f[j];for(let[st,ot,X]of k.spin)st.rotateOnAxis(ot,X*M);if(k.born){let st=(G-k.born)/620;if(st<1){let ot=1+.16*Math.sin(st*Math.PI)*(1-st)-Math.pow(1-st,4)*.5;k.grp.scale.set(2-ot,ot,2-ot)}else k.grp.scale.set(1,1,1),k.born=0}}h.intensity=26*(.25+Me.night.value*2.2)*(1+.14*Math.sin(y*11)*Math.sin(y*7.3)),d&&d.tick(y,M),i.render(s,r),t.frame&&t.frame(Ie,G)}return p=requestAnimationFrame(Lt),{size:De,C:ft,S:f,re:i,SLOT:vn,scr:Ie,pick:F,stage:Si,lim:qt,set(G){if(G.lv&&(g=G.lv),G.tr!=null&&G.tr!==u)u=G.tr,Me.tr.value=u,It();else if(G.lv){let M=0;for(let y in S())(!f[y]||f[y].l!==g(y))&&((f[y]?Si(f[y].l):-1)!==Si(g(y))?(bt(y),f[y].born=performance.now(),M=1):f[y].l=g(y));M&&Rt()}G.night!=null&&(se=G.night?1:0),G.snow!=null&&(dt=G.snow?1:0)},focus(G,M){let[y,P,j]=vn[G];ft.tx=y+.5,ft.tz=P+.5,ft.td=M||Math.max(46,j*11),Ae=te=0,qt()},live(G){v=G},frames:()=>me,info:()=>i.info.render}}return ru(X0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
