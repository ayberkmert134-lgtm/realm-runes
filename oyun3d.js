var Oyun3D=(()=>{var th=Object.defineProperty;var Pp=Object.getOwnPropertyDescriptor;var kp=Object.getOwnPropertyNames;var Lp=Object.prototype.hasOwnProperty;var Dp=(n,t)=>{for(var e in t)th(n,e,{get:t[e],enumerable:!0})},Up=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of kp(t))!Lp.call(n,s)&&s!==e&&th(n,s,{get:()=>t[s],enumerable:!(i=Pp(t,s))||i.enumerable});return n};var Np=n=>Up(th({},"__esModule",{value:!0}),n);var hv={};Dp(hv,{Ses:()=>Qn});var Sf=0,Dh=1,Tf=2;var Er=1,Af=2,va=3,hr=0,hi=1,Ye=2,Cr=0,ur=1,co=2,Uh=3,Nh=4,fr=5;var Li=100,Ef=101,Cf=102,Rf=103,If=104,dr=200,_s=201,Pf=202,kf=203,Fh=204,lo=205,Lf=206,Df=207,Uf=208,Nf=209,Ff=210,zf=211,Of=212,Bf=213,Gf=214,gc=0,xc=1,vc=2,la=3,yc=4,_c=5,Mc=6,bc=7,Wc=0,Vf=1,Hf=2,Ms=0,zh=1,Oh=2,Bh=3,Gh=4,Vh=5,Hh=6,ho=7;var Wh=300,Bs=301,pr=302,uo=303,fo=304,ds=1e3,us=1001,wc=1002,kn=1003,Xc=1004;var Xh=1005;var vn=1006,Wf=1007;var zn=1008;var Ti=1009,qh=1010,Yh=1011,ya=1012,qc=1013,is=1014,Di=1015,ui=1016,Yc=1017,Kc=1018,Rr=1020,Kh=35902,jh=35899,Zh=1021,$h=1022,si=1023,ps=1026,bs=1027,_a=1028,jc=1029,mr=1030,Zc=1031;var $c=1033,po=33776,mo=33777,go=33778,xo=33779,Jc=35840,Qc=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,al=37489,vo=37490,ol=37491,cl=37808,ll=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,vl=37818,yl=37819,_l=37820,Ml=37821,bl=36492,wl=36494,Sl=36495,Tl=36283,Al=36284,yo=36285,El=36286;var Xa=2300,Sc=2301,pc=2302,Th=2303,Ah=2400,Eh=2401,Ch=2402;var Xf=3200,Ma=3201;var _o=0,qf=1,ri="",qn="srgb",qa="srgb-linear",Ya="linear",un="srgb";var mc=7680;var Yf=519,Kf=512,jf=513,Zf=514,Jh=515,$f=516,Jf=517,Qh=518,tu=519,Qf=35044,Ir=35048;var eu="300 es",zi=2e3,ha=2001;function Fp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var zp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zp.Float16Array=Float16Array);function Op(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function td(){let n=Ka("canvas");return n.style.display="block",n}var Yu={},ua=null;function nu(...n){let t="THREE."+n.shift();ua?ua("log",t,...n):console.log(t,...n)}function ed(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=ed(n);let t="THREE."+n.shift();if(ua)ua("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Pe(...n){n=ed(n);let t="THREE."+n.shift();if(ua)ua("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function fs(...n){let t=n.join(" ");t in Yu||(Yu[t]=!0,Le(...n))}function nd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var id={[gc]:gc,[vc]:Mc,[yc]:yc,[la]:_c,[xc]:xc,[Mc]:vc,[bc]:bc,[_c]:la},ms=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eh=Math.PI/180,Tc=180/Math.PI;function Mo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mi[n&255]+mi[n>>8&255]+mi[n>>16&255]+mi[n>>24&255]+"-"+mi[t&255]+mi[t>>8&255]+"-"+mi[t>>16&15|64]+mi[t>>24&255]+"-"+mi[e&63|128]+mi[e>>8&255]+"-"+mi[e>>16&255]+mi[e>>24&255]+mi[i&255]+mi[i>>8&255]+mi[i>>16&255]+mi[i>>24&255]).toLowerCase()}function qe(n,t,e){return Math.max(t,Math.min(e,n))}function Bp(n,t){return(n%t+t)%t}function nh(n,t,e){return(1-e)*n+e*t}function Cl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function iu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Vp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ke=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],u=i[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==h||l!==d||f!==p){let m=c*h+l*d+f*p+u*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);g=Math.sin(g*y)/b,o=Math.sin(o*y)/b,c=c*g+h*o,l=l*g+d*o,f=f*g+p*o,u=u*g+x*o}else{c=c*g+h*o,l=l*g+d*o,f=f*g+p*o,u=u*g+x*o;let y=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=y,l*=y,f*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],u=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*u+c*d-l*h,t[e+1]=c*p+f*h+l*u-o*d,t[e+2]=l*p+f*d+o*h-c*u,t[e+3]=f*p-o*u-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),u=o(r/2),h=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*f*u+l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u+h*d*p;break;case"YZX":this._x=h*f*u+l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u-h*d*p;break;case"XZY":this._x=h*f*u-l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u+h*d*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],u=e[10],h=i+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},et=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),f=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*f,this.y=i+c*f+o*l-r*u,this.z=s+c*u+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this.z=qe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this.z=qe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ih.copy(this).projectOnVector(t),this.sub(ih)}reflect(t){return this.sub(ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ih=new et,Ku=new gn,De=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],u=i[7],h=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],y=s[1],b=s[4],M=s[7],w=s[2],S=s[5],v=s[8];return r[0]=a*x+o*y+c*w,r[3]=a*m+o*b+c*S,r[6]=a*g+o*M+c*v,r[1]=l*x+f*y+u*w,r[4]=l*m+f*b+u*S,r[7]=l*g+f*M+u*v,r[2]=h*x+d*y+p*w,r[5]=h*m+d*b+p*S,r[8]=h*g+d*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=f*a-o*l,h=o*c-f*r,d=l*r-a*c,p=e*u+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-f*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(t,e)),this}rotate(t){return fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-t)),this}translate(t,e){return fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sh=new De,ju=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){let n={enabled:!0,workingColorSpace:qa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===un&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===un&&(s.r=ca(s.r),s.g=ca(s.g),s.b=ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?Ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qa]:{primaries:t,whitePoint:i,transfer:Ya,toXYZ:ju,fromXYZ:Zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:i,transfer:un,toXYZ:ju,fromXYZ:Zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),n}var je=Hp();function Ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ca(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Kr,Ac=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Kr===void 0&&(Kr=Ka("canvas")),Kr.width=t.width,Kr.height=t.height;let s=Kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Kr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ka("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ns(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ns(e[i]/255)*255):e[i]=Ns(e[i]);return{data:e,width:t.width,height:t.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wp=0,fa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Mo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rh(s[a].image)):r.push(rh(s[a]))}else r=rh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function rh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Xp=0,ah=new et,Zn=class n extends ms{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=us,s=us,r=vn,a=zn,o=si,c=Ti,l=n.DEFAULT_ANISOTROPY,f=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Mo(),this.name="",this.source=new fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ds:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case wc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ds:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case wc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=Wh;Zn.DEFAULT_ANISOTROPY=1;var rn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,M=(d+1)/2,w=(g+1)/2,S=(f+h)/4,v=(u+x)/4,T=(p+m)/4;return b>M&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=v/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=T/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=T/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(h-f)/y,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this.z=qe(this.z,t.z,e.z),this.w=qe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this.z=qe(this.z,t,e),this.w=qe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends ms{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends Ec{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},es=class extends Zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends Zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ne=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,f,u,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,f,u,h,d,p,x,m)}set(t,e,i,s,r,a,o,c,l,f,u,h,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/jr.setFromMatrixColumn(t,0).length(),r=1/jr.setFromMatrixColumn(t,1).length(),a=1/jr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*f,d=a*u,p=o*f,x=o*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=h-x*l,e[9]=-o*c,e[2]=x-h*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*f,d=c*u,p=l*f,x=l*u;e[0]=h+x*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=x+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*f,d=c*u,p=l*f,x=l*u;e[0]=h-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=x-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*f,d=a*u,p=o*f,x=o*u;e[0]=c*f,e[4]=p*l-d,e[8]=h*l+x,e[1]=c*u,e[5]=x*l+h,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*f,e[4]=x-h*u,e[8]=p*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=d*u+p,e[10]=h-x*u}else if(t.order==="XZY"){let h=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=h*u+x,e[5]=a*f,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*f,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,Yp)}lookAt(t,e,i){let s=this.elements;return Ri.subVectors(t,e),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),er.crossVectors(i,Ri),er.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),er.crossVectors(i,Ri)),er.normalize(),Vo.crossVectors(Ri,er),s[0]=er.x,s[4]=Vo.x,s[8]=Ri.x,s[1]=er.y,s[5]=Vo.y,s[9]=Ri.y,s[2]=er.z,s[6]=Vo.z,s[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],u=i[5],h=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],b=i[7],M=i[11],w=i[15],S=s[0],v=s[4],T=s[8],R=s[12],I=s[1],N=s[5],G=s[9],z=s[13],X=s[2],Z=s[6],dt=s[10],U=s[14],nt=s[3],it=s[7],pt=s[11],Ut=s[15];return r[0]=a*S+o*I+c*X+l*nt,r[4]=a*v+o*N+c*Z+l*it,r[8]=a*T+o*G+c*dt+l*pt,r[12]=a*R+o*z+c*U+l*Ut,r[1]=f*S+u*I+h*X+d*nt,r[5]=f*v+u*N+h*Z+d*it,r[9]=f*T+u*G+h*dt+d*pt,r[13]=f*R+u*z+h*U+d*Ut,r[2]=p*S+x*I+m*X+g*nt,r[6]=p*v+x*N+m*Z+g*it,r[10]=p*T+x*G+m*dt+g*pt,r[14]=p*R+x*z+m*U+g*Ut,r[3]=y*S+b*I+M*X+w*nt,r[7]=y*v+b*N+M*Z+w*it,r[11]=y*T+b*G+M*dt+w*pt,r[15]=y*R+b*z+M*U+w*Ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],u=t[6],h=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=c*d-l*h,b=o*d-l*u,M=o*h-c*u,w=a*d-l*f,S=a*h-c*f,v=a*u-o*f;return e*(x*y-m*b+g*M)-i*(p*y-m*w+g*S)+s*(p*b-x*w+g*v)-r*(p*M-x*S+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],f=t[10];return e*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*o-i*a,b=e*c-s*a,M=e*l-r*a,w=i*c-s*o,S=i*l-r*o,v=s*l-r*c,T=f*x-u*p,R=f*m-h*p,I=f*g-d*p,N=u*m-h*x,G=u*g-d*x,z=h*g-d*m,X=y*z-b*G+M*N+w*I-S*R+v*T;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/X;return t[0]=(o*z-c*G+l*N)*Z,t[1]=(s*G-i*z-r*N)*Z,t[2]=(x*v-m*S+g*w)*Z,t[3]=(h*S-u*v-d*w)*Z,t[4]=(c*I-a*z-l*R)*Z,t[5]=(e*z-s*I+r*R)*Z,t[6]=(m*M-p*v-g*b)*Z,t[7]=(f*v-h*M+d*b)*Z,t[8]=(a*G-o*I+l*T)*Z,t[9]=(i*I-e*G-r*T)*Z,t[10]=(p*S-x*M+g*y)*Z,t[11]=(u*M-f*S-d*y)*Z,t[12]=(o*R-a*N-c*T)*Z,t[13]=(e*N-i*R+s*T)*Z,t[14]=(x*b-p*w-m*y)*Z,t[15]=(f*w-u*b+h*y)*Z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,u=o+o,h=r*l,d=r*f,p=r*u,x=a*f,m=a*u,g=o*u,y=c*l,b=c*f,M=c*u,w=i.x,S=i.y,v=i.z;return s[0]=(1-(x+g))*w,s[1]=(d+M)*w,s[2]=(p-b)*w,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(h+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+b)*v,s[9]=(m-y)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=jr.set(s[0],s[1],s[2]).length(),o=jr.set(s[4],s[5],s[6]).length(),c=jr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zi.copy(this);let l=1/a,f=1/o,u=1/c;return Zi.elements[0]*=l,Zi.elements[1]*=l,Zi.elements[2]*=l,Zi.elements[4]*=f,Zi.elements[5]*=f,Zi.elements[6]*=f,Zi.elements[8]*=u,Zi.elements[9]*=u,Zi.elements[10]*=u,e.setFromRotationMatrix(Zi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=zi,c=!1){let l=this.elements,f=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===zi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ha)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=zi,c=!1){let l=this.elements,f=2/(e-t),u=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===zi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ha)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},jr=new et,Zi=new Ne,qp=new et(0,0,0),Yp=new et(1,1,1),er=new et,Vo=new et,Ri=new et,$u=new Ne,Ju=new gn,Pi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $u.makeRotationFromQuaternion(t),this.setFromRotationMatrix($u,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,Qu=new et,Zr=new gn,Is=new Ne,Ho=new et,Oa=new et,jp=new et,Zp=new gn,tf=new et(1,0,0),ef=new et(0,1,0),nf=new et(0,0,1),sf={type:"added"},$p={type:"removed"},$r={type:"childadded",child:null},oh={type:"childremoved",child:null},ch=!0,lh=!0,ii=class n extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new et,e=new Pi,i=new gn,s=new et(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new De}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=ch,this.matrixWorldAutoUpdate=lh,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.premultiply(Zr),this}rotateX(t){return this.rotateOnAxis(tf,t)}rotateY(t){return this.rotateOnAxis(ef,t)}rotateZ(t){return this.rotateOnAxis(nf,t)}translateOnAxis(t,e){return Qu.copy(t).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tf,t)}translateY(t){return this.translateOnAxis(ef,t)}translateZ(t){return this.translateOnAxis(nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ho.copy(t):Ho.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(Oa,Ho,this.up):Is.lookAt(Ho,Oa,this.up),this.quaternion.setFromRotationMatrix(Is),s&&(Is.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(Is),this.quaternion.premultiply(Zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sf),$r.child=t,this.dispatchEvent($r),$r.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($p),oh.child=t,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Is.multiply(t.parent.matrixWorld)),t.applyMatrix4(Is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sf),$r.child=t,this.dispatchEvent($r),$r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,t,jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ch}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ch=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh=t}};ii.DEFAULT_UP=new et(0,1,0);var Fn=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},_r={h:0,s:0,l:0};function hh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,je.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=je.workingColorSpace){return this.r=t,this.g=e,this.b=i,je.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=je.workingColorSpace){if(t=Bp(t,1),e=qe(e,0,1),i=qe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=hh(a,r,t+1/3),this.g=hh(a,r,t),this.b=hh(a,r,t-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(t,e=qn){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qn){let i=sd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}copyLinearToSRGB(t){return this.r=ca(t.r),this.g=ca(t.g),this.b=ca(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return je.workingToColorSpace(gi.copy(this),t),Math.round(qe(gi.r*255,0,255))*65536+Math.round(qe(gi.g*255,0,255))*256+Math.round(qe(gi.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=je.workingColorSpace){je.workingToColorSpace(gi.copy(this),e);let i=gi.r,s=gi.g,r=gi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=je.workingColorSpace){return je.workingToColorSpace(gi.copy(this),e),t.r=gi.r,t.g=gi.g,t.b=gi.b,t}getStyle(t=qn){je.workingToColorSpace(gi.copy(this),t);let e=gi.r,i=gi.g,s=gi.b;return t!==qn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(_r),$i.s===0&&($i.h=_r.h),_r.s===0&&(_r.h=$i.h);let i=nh($i.h,_r.h,e),s=nh($i.s,_r.s,e),r=nh($i.l,_r.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new Yt;Yt.NAMES=sd;var gs=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mi=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ji=new et,Ps=new et,uh=new et,ks=new et,Jr=new et,Qr=new et,rf=new et,fh=new et,dh=new et,ph=new et,mh=new rn,gh=new rn,xh=new rn,ja=class n{constructor(t=new et,e=new et,i=new et){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ji.subVectors(t,e),s.cross(Ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ji.subVectors(s,e),Ps.subVectors(i,e),uh.subVectors(t,e);let a=Ji.dot(Ji),o=Ji.dot(Ps),c=Ji.dot(uh),l=Ps.dot(Ps),f=Ps.dot(uh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(l*c-o*f)*h,p=(a*f-o*c)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ks)===null?!1:ks.x>=0&&ks.y>=0&&ks.x+ks.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,ks)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ks.x),c.addScaledVector(a,ks.y),c.addScaledVector(o,ks.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,i),xh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mh,r.x),a.addScaledVector(gh,r.y),a.addScaledVector(xh,r.z),a}static isFrontFacing(t,e,i,s){return Ji.subVectors(i,e),Ps.subVectors(t,e),Ji.cross(Ps).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),Ps.subVectors(this.a,this.b),Ji.cross(Ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Jr.subVectors(s,i),Qr.subVectors(r,i),fh.subVectors(t,i);let c=Jr.dot(fh),l=Qr.dot(fh);if(c<=0&&l<=0)return e.copy(i);dh.subVectors(t,s);let f=Jr.dot(dh),u=Qr.dot(dh);if(f>=0&&u<=f)return e.copy(s);let h=c*u-f*l;if(h<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(i).addScaledVector(Jr,a);ph.subVectors(t,r);let d=Jr.dot(ph),p=Qr.dot(ph);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Qr,o);let m=f*p-d*u;if(m<=0&&u-f>=0&&d-p>=0)return rf.subVectors(r,s),o=(u-f)/(u-f+(d-p)),e.copy(s).addScaledVector(rf,o);let g=1/(m+x+h);return a=x*g,o=h*g,e.copy(i).addScaledVector(Jr,a).addScaledVector(Qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qi):Qi.fromBufferAttribute(r,a),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wo.copy(i.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ba),Xo.subVectors(this.max,Ba),ta.subVectors(t.a,Ba),ea.subVectors(t.b,Ba),na.subVectors(t.c,Ba),!vh(Qp,ta,ea,na,Xo)))return!1;nr.subVectors(ea,ta),ir.subVectors(na,ea),Mr.subVectors(ta,na);let e=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Mr.z,Mr.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Mr.z,0,-Mr.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Mr.y,Mr.x,0];return vh(e,ta,ea,na,Xo)?(qo.crossVectors(nr,ir),e=[qo.x,qo.y,qo.z],vh(e,ta,ea,na,Xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ls=[new et,new et,new et,new et,new et,new et,new et,new et],Qi=new et,Wo=new Oi,ta=new et,ea=new et,na=new et,nr=new et,ir=new et,Mr=new et,Ba=new et,Xo=new et,qo=new et,br=new et,Qp=[1,0,0,0,1,0,0,0,1];function vh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){br.fromArray(n,r);let o=s.x*Math.abs(br.x)+s.y*Math.abs(br.y)+s.z*Math.abs(br.z),c=t.dot(br),l=e.dot(br),f=i.dot(br);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Xn=new et,Yo=new ke,t0=0,mn=class extends ms{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qf,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=t!==void 0?iu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix3(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix4(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyNormalMatrix(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.transformDirection(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.array)}};var Za=class extends mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $a=class extends mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var nn=class extends mn{constructor(t,e,i){super(new Float32Array(t),e,i)}},e0=new Oi,Ga=new et,yh=new et,xs=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):e0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ga.subVectors(t,this.center);let e=Ga.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ga,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ga.copy(t.center).add(yh)),this.expandByPoint(Ga.copy(t.center).sub(yh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},n0=0,Fi=new Ne,_h=new ii,ia=new et,Ii=new Oi,Va=new Oi,ls=new et,Ko=new et,jo=new et,Gn=class n extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fp(t)?$a:Za)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new De().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,i){return Fi.makeTranslation(t,e,i),this.applyMatrix4(Fi),this}scale(t,e,i){return Fi.makeScale(t,e,i),this.applyMatrix4(Fi),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Ko.addVectors(this.boundingBox.min,Ii.min),jo.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Ko),this.boundingBox.expandByPoint(jo)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(Ko.addVectors(Ii.min,Va.min),jo.addVectors(Ii.max,Va.max),Ii.expandByPoint(Ko),Ii.expandByPoint(jo)):(Ii.expandByPoint(Va.min),Ii.expandByPoint(Va.max))}Ii.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ls.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ls));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)ls.fromBufferAttribute(o,l),c&&(ia.fromBufferAttribute(t,l),ls.add(ia)),s=Math.max(s,i.distanceToSquared(ls))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new et,c[R]=new et;let f=new et,u=new et,h=new et,d=new ke,p=new ke,x=new ke,m=new et,g=new et;function y(R,I,N){l[R]=l[I]=l[N]=1,f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,N),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,N),u.sub(f),h.sub(f),p.sub(d),x.sub(d);let G=1/(p.x*x.y-x.x*p.y);isFinite(G)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(G),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(G),o[R].add(m),o[I].add(m),o[N].add(m),c[R].add(g),c[I].add(g),c[N].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,I=b.length;R<I;++R){let N=b[R],G=N.start,z=N.count;for(let X=G,Z=Math.min(t.count,G+z);X<Z;X+=3)y(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let M=new et,w=new et,S=new et,v=new et;function T(R){S.fromBufferAttribute(s,R),v.copy(S);let I=o[R];M.copy(I),M.sub(S.multiplyScalar(S.dot(I))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,I);let G=w.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,G)}for(let R=0,I=i.count;R<I;++R)l[R]&&T(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new et,r=new et,a=new et,o=new et,c=new et,l=new et,f=new et,u=new et;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(f),c.add(f),l.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ls.fromBufferAttribute(t,e),ls.normalize(),t.setXYZ(e,ls.x,ls.y,ls.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*f;for(let g=0;g<f;g++)h[p++]=l[d++]}return new mn(h,f,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,u=l.length;f<u;f++){let h=l[f],d=t(h,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],u=r[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mh=new et,i0=new et,s0=new De,ts=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Mh.subVectors(i,e).cross(i0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||s0.getNormalMatrix(t),s=this.coplanarPoint(Mh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},r0=0,Fs=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Mo(),this.name="",this.type="Material",this.blending=ur,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=lo,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ts().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ds=new et,bh=new et,Zo=new et,$o=new et,Ja=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ds.copy(this.origin).addScaledVector(this.direction,e),Ds.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bh.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),$o.copy(this.origin).sub(bh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zo),o=$o.dot(this.direction),c=-$o.dot(Zo),l=$o.lengthSq(),f=Math.abs(1-a*a),u,h,d,p;if(f>0)if(u=a*c-o,h=a*o-c,p=r*f,u>=0)if(h>=-p)if(h<=p){let x=1/f;u*=x,h*=x,d=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l):h<=p?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bh).addScaledVector(Zo,h),d}intersectSphere(t,e){if(t.radius<0)return null;Ds.subVectors(t.center,this.origin);let i=Ds.dot(this.direction),s=Ds.dot(Ds)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ds)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,u=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,b=i.z-a.z,M=Math.abs(c),w=Math.abs(l),S=Math.abs(f),v,T,R,I,N,G,z,X,Z,dt,U,nt;if(M>=w&&M>=S?(R=c,G=u,Z=p,nt=g,c>=0?(v=l,T=f,I=h,N=d,z=x,X=m,dt=y,U=b):(v=f,T=l,I=d,N=h,z=m,X=x,dt=b,U=y)):w>=S?(R=l,G=h,Z=x,nt=y,l>=0?(v=f,T=c,I=d,N=u,z=m,X=p,dt=b,U=g):(v=c,T=f,I=u,N=d,z=p,X=m,dt=g,U=b)):(R=f,G=d,Z=m,nt=b,f>=0?(v=c,T=l,I=u,N=h,z=p,X=x,dt=g,U=y):(v=l,T=c,I=h,N=u,z=x,X=p,dt=y,U=g)),R===0)return null;let it=v/R,pt=T/R,Ut=1/R,rt=I-it*G,Pt=N-pt*G,L=z-it*Z,mt=X-pt*Z,ct=dt-it*nt,At=U-pt*nt,D=ct*mt-At*L,_=rt*At-Pt*ct,K=L*Pt-mt*rt;if(s){if(D<0||_<0||K<0)return null}else if((D<0||_<0||K<0)&&(D>0||_>0||K>0))return null;let H=D+_+K;if(H===0)return null;let O=Ut*(D*G+_*Z+K*nt);return(H>0?O<0:O>0)?null:this.at(O/H,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ma=class extends Fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},af=new Ne,wr=new Ja,Jo=new xs,of=new et,Qo=new et,tc=new et,ec=new et,cf=new et,lf=new et,hf=new et,nc=new ke,ic=new ke,sc=new ke,wh=new rn,rc=new rn,uf=new et,ac=new et,Te=class extends ii{constructor(t=new Gn,e=new ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){rc.setScalar(0);for(let l=0,f=a.length;l<f;l++){let u=c[l];u!==0&&(wh.fromBufferAttribute(a[l],e),o?rc.addScaledVector(wh,u):rc.addScaledVector(wh.sub(i),u))}i.add(rc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),wr.copy(t.ray).recast(t.near),!(Jo.containsPoint(wr.origin)===!1&&(wr.intersectSphere(Jo,of)===null||wr.origin.distanceToSquared(of)>(t.far-t.near)**2))&&(af.copy(r).invert(),wr.copy(t.ray).applyMatrix4(af),!(i.boundingBox!==null&&wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,wr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,w=b;M<w;M+=3){let S=o.getX(M),v=o.getX(M+1),T=o.getX(M+2);s=oc(this,g,t,i,l,f,u,S,v,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=oc(this,a,t,i,l,f,u,y,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,w=b;M<w;M+=3){let S=M,v=M+1,T=M+2;s=oc(this,g,t,i,l,f,u,S,v,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,b=m+1,M=m+2;s=oc(this,a,t,i,l,f,u,y,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function a0(n,t,e,i,s,r,a,o){let c;if(t.side===hi?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===hr,o),c===null)return null;ac.copy(o),ac.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ac);return l<e.near||l>e.far?null:{distance:l,point:ac.clone(),object:n}}function oc(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Qo),n.getVertexAttribute("position",c,tc),n.getVertexAttribute("position",l,ec);let f=a0(n,t,e,i,Qo,tc,ec,uf);if(f){let u=new et;ja.getBarycoord(uf,Qo,tc,ec,u),s&&(n.getVertexAttribute("uv",o,nc),n.getVertexAttribute("uv",c,ic),n.getVertexAttribute("uv",l,sc),f.uv=new ke().addScaledVector(nc,u.x).addScaledVector(ic,u.y).addScaledVector(sc,u.z)),r&&(n.getVertexAttribute("uv1",o,nc),n.getVertexAttribute("uv1",c,ic),n.getVertexAttribute("uv1",l,sc),f.uv1=new ke().addScaledVector(nc,u.x).addScaledVector(ic,u.y).addScaledVector(sc,u.z)),a&&(n.getVertexAttribute("normal",o,cf),n.getVertexAttribute("normal",c,lf),n.getVertexAttribute("normal",l,hf),f.normal=new et().addScaledVector(cf,u.x).addScaledVector(lf,u.y).addScaledVector(hf,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new et,materialIndex:0};ja.getNormal(Qo,tc,ec,h.normal),f.face=h,f.barycoord=u}return f}var ns=class extends Zn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=kn,f=kn,u,h){super(null,a,o,c,l,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class extends mn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sa=new Ne,ff=new Ne,cc=[],df=new Oi,o0=new Ne,Ha=new Te,Wa=new xs,Vn=class extends Te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,o0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sa),df.copy(t.boundingBox).applyMatrix4(sa),this.boundingBox.union(df)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sa),Wa.copy(t.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(Wa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(i),t.ray.intersectsSphere(Wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sa),ff.multiplyMatrices(i,sa),Ha.matrixWorld=ff,Ha.raycast(t,cc);for(let a=0,o=cc.length;a<o;a++){let c=cc[a];c.instanceId=r,c.object=this,e.push(c)}cc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ns(new Float32Array(s*this.count),s,this.count,_a,Di));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sr=new xs,c0=new ke(.5,.5),lc=new et,vs=class{constructor(t=new ts,e=new ts,i=new ts,s=new ts,r=new ts,a=new ts){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],u=r[5],h=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],b=r[13],M=r[14],w=r[15];if(s[0].setComponents(l-a,d-f,g-p,w-y).normalize(),s[1].setComponents(l+a,d+f,g+p,w+y).normalize(),s[2].setComponents(l+o,d+u,g+x,w+b).normalize(),s[3].setComponents(l-o,d-u,g-x,w-b).normalize(),i)s[4].setComponents(c,h,m,M).normalize(),s[5].setComponents(l-c,d-h,g-m,w-M).normalize();else if(s[4].setComponents(l-c,d-h,g-m,w-M).normalize(),e===zi)s[5].setComponents(l+c,d+h,g+m,w+M).normalize();else if(e===ha)s[5].setComponents(c,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(t){Sr.center.set(0,0,0);let e=c0.distanceTo(t.center);return Sr.radius=.7071067811865476+e,Sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(lc.x=s.normal.x>0?t.max.x:t.min.x,lc.y=s.normal.y>0?t.max.y:t.min.y,lc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pf=new Ne,Rc=class n{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new vs),i[s].setFromProjectionMatrix(pf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Qa=class extends Zn{constructor(t=[],e=Bs,i,s,r,a,o,c,l,f){super(t,e,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bi=class extends Zn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zs=class extends Zn{constructor(t,e,i=is,s,r,a,o=kn,c=kn,l,f=ps,u=1){if(f!==ps&&f!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},to=class extends zs{constructor(t,e=is,i=Bs,s,r,a=kn,o=kn,c,l=ps){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},eo=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rr=class n extends Gn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new nn(l,3)),this.setAttribute("normal",new nn(f,3)),this.setAttribute("uv",new nn(u,2));function p(x,m,g,y,b,M,w,S,v,T,R){let I=M/v,N=w/T,G=M/2,z=w/2,X=S/2,Z=v+1,dt=T+1,U=0,nt=0,it=new et;for(let pt=0;pt<dt;pt++){let Ut=pt*N-z;for(let rt=0;rt<Z;rt++){let Pt=rt*I-G;it[x]=Pt*y,it[m]=Ut*b,it[g]=X,l.push(it.x,it.y,it.z),it[x]=0,it[m]=0,it[g]=S>0?1:-1,f.push(it.x,it.y,it.z),u.push(rt/v),u.push(1-pt/T),U+=1}}for(let pt=0;pt<T;pt++)for(let Ut=0;Ut<v;Ut++){let rt=h+Ut+Z*pt,Pt=h+Ut+Z*(pt+1),L=h+(Ut+1)+Z*(pt+1),mt=h+(Ut+1)+Z*pt;c.push(rt,Pt,mt),c.push(Pt,L,mt),nt+=6}o.addGroup(d,nt,R),d+=nt,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var no=class n extends Gn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],p=0,x=[],m=i/2,g=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new nn(u,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(d,2));function y(){let M=new et,w=new et,S=0,v=(e-t)/i;for(let T=0;T<=r;T++){let R=[],I=T/r,N=I*(e-t)+t;for(let G=0;G<=s;G++){let z=G/s,X=z*c+o,Z=Math.sin(X),dt=Math.cos(X);w.x=N*Z,w.y=-I*i+m,w.z=N*dt,u.push(w.x,w.y,w.z),M.set(Z,v,dt).normalize(),h.push(M.x,M.y,M.z),d.push(z,1-I),R.push(p++)}x.push(R)}for(let T=0;T<s;T++)for(let R=0;R<r;R++){let I=x[R][T],N=x[R+1][T],G=x[R+1][T+1],z=x[R][T+1];(t>0||R!==0)&&(f.push(I,N,z),S+=3),(e>0||R!==r-1)&&(f.push(N,G,z),S+=3)}l.addGroup(g,S,0),g+=S}function b(M){let w=p,S=new ke,v=new et,T=0,R=M===!0?t:e,I=M===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*I,0),h.push(0,I,0),d.push(.5,.5),p++;let N=p;for(let G=0;G<=s;G++){let X=G/s*c+o,Z=Math.cos(X),dt=Math.sin(X);v.x=R*dt,v.y=m*I,v.z=R*Z,u.push(v.x,v.y,v.z),h.push(0,I,0),S.x=Z*.5+.5,S.y=dt*.5*I+.5,d.push(S.x,S.y),p++}for(let G=0;G<s;G++){let z=w+G,X=N+G;M===!0?f.push(X,X+1,z):f.push(X+1,X,z),T+=3}l.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ic=class n extends Gn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),f(),this.setAttribute("position",new nn(r,3)),this.setAttribute("normal",new nn(r.slice(),3)),this.setAttribute("uv",new nn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new et,M=new et,w=new et;for(let S=0;S<e.length;S+=3)d(e[S+0],b),d(e[S+1],M),d(e[S+2],w),c(b,M,w,y)}function c(y,b,M,w){let S=w+1,v=[];for(let T=0;T<=S;T++){v[T]=[];let R=y.clone().lerp(M,T/S),I=b.clone().lerp(M,T/S),N=S-T;for(let G=0;G<=N;G++)G===0&&T===S?v[T][G]=R:v[T][G]=R.clone().lerp(I,G/N)}for(let T=0;T<S;T++)for(let R=0;R<2*(S-T)-1;R++){let I=Math.floor(R/2);R%2===0?(h(v[T][I+1]),h(v[T+1][I]),h(v[T][I])):(h(v[T][I+1]),h(v[T+1][I+1]),h(v[T+1][I]))}}function l(y){let b=new et;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function f(){let y=new et;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let M=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;a.push(M,1-w)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],M=a[y+2],w=a[y+4],S=Math.max(b,M,w),v=Math.min(b,M,w);S>.9&&v<.1&&(b<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,b){let M=y*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let y=new et,b=new et,M=new et,w=new et,S=new ke,v=new ke,T=new ke;for(let R=0,I=0;R<r.length;R+=9,I+=6){y.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),S.set(a[I+0],a[I+1]),v.set(a[I+2],a[I+3]),T.set(a[I+4],a[I+5]),w.copy(y).add(b).add(M).divideScalar(3);let N=m(w);x(S,I+0,y,N),x(v,I+2,b,N),x(T,I+4,M,N)}}function x(y,b,M,w){w<0&&y.x===1&&(a[b]=y.x-1),M.x===0&&M.z===0&&(a[b]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Tr=class n extends Ic{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Tn=class n extends Gn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,u=t/o,h=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<f;g++){let y=g*h-a;for(let b=0;b<l;b++){let M=b*u-r;p.push(M,-y,0),x.push(0,0,1),m.push(b/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let b=y+l*g,M=y+l*(g+1),w=y+1+l*(g+1),S=y+1+l*g;d.push(b,M,S),d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new nn(p,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Pr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(mf(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(mf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vi(n){let t={};for(let e=0;e<n.length;e++){let i=Pr(n[e]);for(let s in i)t[s]=i[s]}return t}function mf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function l0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function su(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:je.workingColorSpace}var rd={clone:Pr,merge:vi},h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=l0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new et().fromArray(s.value);break;case"v4":this.uniforms[i].value=new rn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new De().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pc=class extends Yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ar=class extends Fs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dn=class extends Fs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Os=class extends Fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kc=class extends Fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ra(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function hc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var or=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lc=class extends or{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eh:r=t,o=2*e-i;break;case Ch:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Eh:a=t,c=2*i-e;break;case Ch:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,b=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let w=0;w!==o;++w)r[w]=g*a[f+w]+y*a[l+w]+b*a[c+w]+M*a[u+w];return r}},Dc=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(i-e)/(s-e),u=1-f;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*f;return r}},Uc=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nc=class extends or{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*h+p*2,y=u[g],b=u[g+1],M=t*h+p*2,w=f[M],S=f[M+1],v=d0(i,e,y,w,s);r[p]=ad(v,x,b,S,m)}return r}};function ad(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function f0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function d0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=ad(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=f0(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ki=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),hc(t.settings)&&(i.settings={inTangents:ra(t.settings.inTangents,Array),outTangents:ra(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xa:e=this.InterpolantFactoryMethodDiscrete;break;case Sc:e=this.InterpolantFactoryMethodLinear;break;case pc:e=this.InterpolantFactoryMethodSmooth;break;case Th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return pc;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;hc(this.settings)&&(gf(this.settings.inTangents,t),gf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;hc(this.settings)&&(xf(this.settings.inTangents,t),xf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Pe("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Pe("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Op(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Pe("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,h=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[h+p]||x!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,hc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function xf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=Sc;var cr=class extends ki{constructor(t,e,i){super(t,e,i)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Xa;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}};Fc.prototype.ValueTypeName="color";var zc=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}};zc.prototype.ValueTypeName="number";var Oc=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let f=l+o;l!==f;l+=4)gn.slerpFlat(r,0,a,l-o,a,l,c);return r}},io=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends ki{constructor(t,e,i){super(t,e,i)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Xa;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}};Bc.prototype.ValueTypeName="vector";var Gc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},od=new Gc,Vc=class{constructor(t){this.manager=t!==void 0?t:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends ii{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Gi=class extends ga{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sh=new Ne,vf=new et,yf=new et,so=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vf.setFromMatrixPosition(t.matrixWorld),e.position.copy(vf),yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Sh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ha||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uc=new et,fc=new gn,hs=new et,ro=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uc,fc,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,fc,hs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(uc,fc,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,fc,hs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},sr=new et,_f=new ke,Mf=new ke,Pn=class extends ro{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tc*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(sr.x,sr.y).multiplyScalar(-t/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-t/sr.z)}getViewSize(t,e){return this.getViewBounds(t,_f,Mf),e.subVectors(Mf,_f)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rh=class extends so{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},ys=class extends ga{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ar=class extends ro{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ih=class extends so{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.target=new ii,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var li=class extends Gn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var aa=-90,oa=1,xa=class extends ii{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(aa,oa,t,e);s.layers=this.layers,this.add(s);let r=new Pn(aa,oa,t,e);r.layers=this.layers,this.add(r);let a=new Pn(aa,oa,t,e);a.layers=this.layers,this.add(a);let o=new Pn(aa,oa,t,e);o.layers=this.layers,this.add(o);let c=new Pn(aa,oa,t,e);c.layers=this.layers,this.add(c);let l=new Pn(aa,oa,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Hc=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",p0=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",m0="[^"+ru.replace("\\.","")+"]",g0=/((?:WC+[\/:])*)/.source.replace("WC",au),x0=/(WCOD+)?/.source.replace("WCOD",m0),v0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),_0=new RegExp("^"+g0+x0+v0+y0+"$"),M0=["material","materials","bones","map"],dc=["__proto__","constructor","prototype"],Ph=class{constructor(t,e,i){let s=i||Sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Sn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(p0,"")}static parseTrackName(t){let e=_0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);M0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(dc.includes(i)||dc.includes(e.objectIndex)||dc.includes(s)||dc.includes(r)){Pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Pe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sn.Composite=Ph;Sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Sn.prototype.GetterByBindingType=[Sn.prototype._getValue_direct,Sn.prototype._getValue_array,Sn.prototype._getValue_arrayElement,Sn.prototype._getValue_toArray];Sn.prototype.SetterByBindingTypeAndVersioning=[[Sn.prototype._setValue_direct,Sn.prototype._setValue_direct_setNeedsUpdate,Sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_array,Sn.prototype._setValue_array_setNeedsUpdate,Sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_arrayElement,Sn.prototype._setValue_arrayElement_setNeedsUpdate,Sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_fromArray,Sn.prototype._setValue_fromArray_setNeedsUpdate,Sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);var bf=new Ne,ao=class{constructor(t,e,i=0,s=1/0){this.ray=new Ja(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bf),this}intersectObject(t,e=!0,i=[]){return kh(t,this,i,e),i.sort(wf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)kh(t[s],this,i,e);return i.sort(wf),i}};function wf(n,t){return n.distance-t.distance}function kh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)kh(r[a],t,e,!0)}}var Lh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Us=b0();function b0(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function w0(n){Math.abs(n)>65504&&Le("DataUtils.toHalfFloat(): Value out of range."),n=qe(n,-65504,65504),Us.floatView[0]=n;let t=Us.uint32View[0],e=t>>23&511;return Us.baseTable[e]+((t&8388607)>>Us.shiftTable[e])}function S0(n){let t=n>>10;return Us.uint32View[0]=Us.mantissaTable[Us.offsetTable[t]+(n&1023)]+Us.exponentTable[t],Us.floatView[0]}var oo=class{static toHalfFloat(t){return w0(t)}static fromHalfFloat(t){return S0(t)}};function ou(n,t,e,i){let s=T0(i);switch(e){case Zh:return n*t;case _a:return n*t/s.components*s.byteLength;case jc:return n*t/s.components*s.byteLength;case mr:return n*t*2/s.components*s.byteLength;case Zc:return n*t*2/s.components*s.byteLength;case $h:return n*t*3/s.components*s.byteLength;case si:return n*t*4/s.components*s.byteLength;case $c:return n*t*4/s.components*s.byteLength;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case go:case xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:case el:return Math.max(n,16)*Math.max(t,8)/4;case Jc:case tl:return Math.max(n,8)*Math.max(t,8)/2;case nl:case il:case rl:case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sl:case vo:case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case bl:case wl:case Sl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tl:case Al:return Math.ceil(n/4)*Math.ceil(t/4)*8;case yo:case El:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T0(n){switch(n){case Ti:case qh:return{byteLength:1,components:1};case ya:case Yh:case ui:return{byteLength:2,components:1};case Yc:case Kc:return{byteLength:2,components:4};case is:case qc:case Di:return{byteLength:4,components:1};case Kh:case jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function E0(n){let t=new WeakMap;function e(c,l){let f=c.array,u=c.usage,h=f.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,f,u),c.onUploadCallback();let p;if(f instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=n.HALF_FLOAT;else if(f instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=n.SHORT;else if(f instanceof Uint32Array)p=n.UNSIGNED_INT;else if(f instanceof Int32Array)p=n.INT;else if(f instanceof Int8Array)p=n.BYTE;else if(f instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,f){let u=l.array,h=l.updateRanges;if(n.bindBuffer(f,c),h.length===0)n.bufferSubData(f,0,u);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let x=h[d],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];n.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,l),f.version=c.version}}return{get:r,remove:a,update:o}}var C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D0=`#ifdef USE_AOMAP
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
#endif`,U0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N0=`#ifdef USE_BATCHING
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
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,V0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,J0=`vec3 transformedNormal = objectNormal;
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
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,im="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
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
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ym=`#ifdef USE_ANISOTROPY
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,Tm=`uniform sampler2D dfgLUT;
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
}`,Am=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fm=`#if defined( USE_POINTS_UV )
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
#endif`,zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,$m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f1=`float getShadowMask() {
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
}`,d1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p1=`#ifdef USE_SKINNING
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
#endif`,m1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,x1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C1=`uniform sampler2D t2D;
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`uniform float backgroundBlurriness;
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`#include <common>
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
}`,D1=`#if DEPTH_PACKING == 3200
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
}`,U1=`#define DISTANCE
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
}`,N1=`#define DISTANCE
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`uniform float scale;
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
}`,B1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,V1=`uniform vec3 diffuse;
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
}`,H1=`#define LAMBERT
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
}`,W1=`#define LAMBERT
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
}`,X1=`#define MATCAP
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
}`,q1=`#define MATCAP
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
}`,Y1=`#define NORMAL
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
}`,K1=`#define NORMAL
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
}`,j1=`#define PHONG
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
}`,Z1=`#define PHONG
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
}`,$1=`#define STANDARD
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
}`,J1=`#define STANDARD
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
}`,Q1=`#define TOON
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
}`,tg=`#define TOON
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
}`,eg=`uniform float size;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 color;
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
}`,rg=`uniform float rotation;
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
}`,ag=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:C0,alphahash_pars_fragment:R0,alphamap_fragment:I0,alphamap_pars_fragment:P0,alphatest_fragment:k0,alphatest_pars_fragment:L0,aomap_fragment:D0,aomap_pars_fragment:U0,batching_pars_vertex:N0,batching_vertex:F0,begin_vertex:z0,beginnormal_vertex:O0,bsdfs:B0,iridescence_fragment:G0,bumpmap_pars_fragment:V0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:q0,color_fragment:Y0,color_pars_fragment:K0,color_pars_vertex:j0,color_vertex:Z0,common:$0,defaultnormal_vertex:J0,displacementmap_pars_vertex:Q0,displacementmap_vertex:tm,emissivemap_fragment:em,emissivemap_pars_fragment:nm,colorspace_fragment:im,colorspace_pars_fragment:sm,envmap_fragment:rm,envmap_common_pars_fragment:am,envmap_pars_fragment:om,envmap_pars_vertex:cm,envmap_physical_pars_fragment:ym,envmap_vertex:lm,fog_vertex:hm,fog_pars_vertex:um,fog_fragment:fm,fog_pars_fragment:dm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:xm,lights_pars_begin:vm,lights_toon_fragment:_m,lights_toon_pars_fragment:Mm,lights_phong_fragment:bm,lights_phong_pars_fragment:wm,lights_physical_fragment:Sm,lights_physical_pars_fragment:Tm,lights_fragment_begin:Am,lights_fragment_maps:Em,lights_fragment_end:Cm,lightprobes_pars_fragment:Rm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Um,map_particle_fragment:Nm,map_particle_pars_fragment:Fm,metalnessmap_fragment:zm,metalnessmap_pars_fragment:Om,morphinstance_vertex:Bm,morphcolor_vertex:Gm,morphnormal_vertex:Vm,morphtarget_pars_vertex:Hm,morphtarget_vertex:Wm,normal_fragment_begin:Xm,normal_fragment_maps:qm,normal_pars_fragment:Ym,normal_pars_vertex:Km,normal_vertex:jm,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:$m,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Qm,iridescence_pars_fragment:t1,opaque_fragment:e1,packing:n1,premultiplied_alpha_fragment:i1,project_vertex:s1,dithering_fragment:r1,dithering_pars_fragment:a1,roughnessmap_fragment:o1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:l1,shadowmap_pars_vertex:h1,shadowmap_vertex:u1,shadowmask_pars_fragment:f1,skinbase_vertex:d1,skinning_pars_vertex:p1,skinning_vertex:m1,skinnormal_vertex:g1,specularmap_fragment:x1,specularmap_pars_fragment:v1,tonemapping_fragment:y1,tonemapping_pars_fragment:_1,transmission_fragment:M1,transmission_pars_fragment:b1,uv_pars_fragment:w1,uv_pars_vertex:S1,uv_vertex:T1,worldpos_vertex:A1,background_vert:E1,background_frag:C1,backgroundCube_vert:R1,backgroundCube_frag:I1,cube_vert:P1,cube_frag:k1,depth_vert:L1,depth_frag:D1,distance_vert:U1,distance_frag:N1,equirect_vert:F1,equirect_frag:z1,linedashed_vert:O1,linedashed_frag:B1,meshbasic_vert:G1,meshbasic_frag:V1,meshlambert_vert:H1,meshlambert_frag:W1,meshmatcap_vert:X1,meshmatcap_frag:q1,meshnormal_vert:Y1,meshnormal_frag:K1,meshphong_vert:j1,meshphong_frag:Z1,meshphysical_vert:$1,meshphysical_frag:J1,meshtoon_vert:Q1,meshtoon_frag:tg,points_vert:eg,points_frag:ng,shadow_vert:ig,shadow_frag:sg,sprite_vert:rg,sprite_frag:ag},So=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rr(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:Cr});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===zn&&(e.minFilter=vn),new xa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Pl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xa(1,10,null),this._boxMesh=new Te(new rr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Bs||t.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kl(n,t,e){return new So(n,{minFilter:zn,generateMipmaps:t,type:ui,colorSpace:qa,depthBuffer:e})}function Sa(n,t,e){return new Yn({name:n,uniforms:t,vertexShader:Be.cube_vert,fragmentShader:e,side:hi,blending:Cr,depthTest:!1,depthWrite:!1})}function cd(n){return Sa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ld(n){return Sa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var og=256,hd=256,cg=512,hu=class{constructor(t){this._cubeMapGenerator=new Pl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Cl(6/r),16),og),o=Math.min(2*a,hd),c=2/o,l=2/a,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=kl(a,!1,!1),i.texture.minFilter=vn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=lg());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bs||t.mapping===pr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Cl(s),hd),cg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function lg(){return Sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var de={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Ss={basic:{uniforms:vi([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:vi([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:vi([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:vi([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:vi([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:vi([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:vi([de.points,de.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:vi([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:vi([de.common,de.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:vi([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:vi([de.sprite,de.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:vi([de.common,de.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:vi([de.lights,de.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Ss.physical={uniforms:vi([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var Rl={r:0,b:0,g:0},hg=new Ne,Id=new De;Id.set(-1,0,0,0,1,0,0,0,1);function ug(n,t,e,i,s,r){let a=new Yt(0),o=s===!0?0:1,c,l,f=null,u=0,h=null,d=new WeakMap,p=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Bs||v===pr||v===uo||v===fo)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let T=w.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==T){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new hu(n)),v.renderTarget=p.fromTexture(S,T,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function g(w){let S=!1,v=x(w);v===null?b(a,o):v&&v.isColor&&(b(v,1),S=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,S){let v=x(S);v&&v.isCubeTexture?(l===void 0&&(l=new Te(new rr(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Pr(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Id),l.material.toneMapped=je.getTransfer(v.colorSpace)!==un,(f!==v||u!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Te(new Tn(2,2),new Yn({name:"BackgroundMaterial",uniforms:Pr(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=je.getTransfer(v.colorSpace)!==un,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function b(w,S){w.getRGB(Rl,su(n)),e.buffers.color.setClear(Rl.r,Rl.g,Rl.b,S,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,b(a,o)},render:g,addToRenderList:y,dispose:M}}function fg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(N,G,z,X,Z){let dt=!1,U=u(N,X,z,G);r!==U&&(r=U,l(r.object)),dt=d(N,X,z,Z),dt&&p(N,X,z,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(dt||a)&&(a=!1,M(N,G,z,X),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function f(N){return n.deleteVertexArray(N)}function u(N,G,z,X){let Z=X.wireframe===!0,dt=i[G.id];dt===void 0&&(dt={},i[G.id]=dt);let U=N.isInstancedMesh===!0?N.id:0,nt=dt[U];nt===void 0&&(nt={},dt[U]=nt);let it=nt[z.id];it===void 0&&(it={},nt[z.id]=it);let pt=it[Z];return pt===void 0&&(pt=h(c()),it[Z]=pt),pt}function h(N){let G=[],z=[],X=[];for(let Z=0;Z<e;Z++)G[Z]=0,z[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:z,attributeDivisors:X,object:N,attributes:{},index:null}}function d(N,G,z,X){let Z=r.attributes,dt=G.attributes,U=0,nt=z.getAttributes();for(let it in nt)if(nt[it].location>=0){let Ut=Z[it],rt=dt[it];if(rt===void 0&&(it==="instanceMatrix"&&N.instanceMatrix&&(rt=N.instanceMatrix),it==="instanceColor"&&N.instanceColor&&(rt=N.instanceColor)),Ut===void 0||Ut.attribute!==rt||rt&&Ut.data!==rt.data)return!0;U++}return r.attributesNum!==U||r.index!==X}function p(N,G,z,X){let Z={},dt=G.attributes,U=0,nt=z.getAttributes();for(let it in nt)if(nt[it].location>=0){let Ut=dt[it];Ut===void 0&&(it==="instanceMatrix"&&N.instanceMatrix&&(Ut=N.instanceMatrix),it==="instanceColor"&&N.instanceColor&&(Ut=N.instanceColor));let rt={};rt.attribute=Ut,Ut&&Ut.data&&(rt.data=Ut.data),Z[it]=rt,U++}r.attributes=Z,r.attributesNum=U,r.index=X}function x(){let N=r.newAttributes;for(let G=0,z=N.length;G<z;G++)N[G]=0}function m(N){g(N,0)}function g(N,G){let z=r.newAttributes,X=r.enabledAttributes,Z=r.attributeDivisors;z[N]=1,X[N]===0&&(n.enableVertexAttribArray(N),X[N]=1),Z[N]!==G&&(n.vertexAttribDivisor(N,G),Z[N]=G)}function y(){let N=r.newAttributes,G=r.enabledAttributes;for(let z=0,X=G.length;z<X;z++)G[z]!==N[z]&&(n.disableVertexAttribArray(z),G[z]=0)}function b(N,G,z,X,Z,dt,U){U===!0?n.vertexAttribIPointer(N,G,z,Z,dt):n.vertexAttribPointer(N,G,z,X,Z,dt)}function M(N,G,z,X){x();let Z=X.attributes,dt=z.getAttributes(),U=G.defaultAttributeValues;for(let nt in dt){let it=dt[nt];if(it.location>=0){let pt=Z[nt];if(pt===void 0&&(nt==="instanceMatrix"&&N.instanceMatrix&&(pt=N.instanceMatrix),nt==="instanceColor"&&N.instanceColor&&(pt=N.instanceColor)),pt!==void 0){let Ut=pt.normalized,rt=pt.itemSize,Pt=t.get(pt);if(Pt===void 0)continue;let L=Pt.buffer,mt=Pt.type,ct=Pt.bytesPerElement,At=mt===n.INT||mt===n.UNSIGNED_INT||pt.gpuType===qc;if(pt.isInterleavedBufferAttribute){let D=pt.data,_=D.isInterleavedBuffer===!0?D.stride:D.itemSize,K=pt.offset;if(D.isInstancedInterleavedBuffer||D.isInstancedBufferAttribute){for(let H=0;H<it.locationSize;H++)g(it.location+H,D.meshPerAttribute);N.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let H=0;H<it.locationSize;H++)m(it.location+H);n.bindBuffer(n.ARRAY_BUFFER,L);for(let H=0;H<it.locationSize;H++)b(it.location+H,rt/it.locationSize,mt,Ut,_*ct,(K+rt/it.locationSize*H)*ct,At)}else{if(pt.isInstancedBufferAttribute){for(let D=0;D<it.locationSize;D++)g(it.location+D,pt.meshPerAttribute);N.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let D=0;D<it.locationSize;D++)m(it.location+D);n.bindBuffer(n.ARRAY_BUFFER,L);for(let D=0;D<it.locationSize;D++)b(it.location+D,rt/it.locationSize,mt,Ut,rt*ct,rt/it.locationSize*D*ct,At)}}else if(U!==void 0){let Ut=U[nt];if(Ut!==void 0)switch(Ut.length){case 2:n.vertexAttrib2fv(it.location,Ut);break;case 3:n.vertexAttrib3fv(it.location,Ut);break;case 4:n.vertexAttrib4fv(it.location,Ut);break;default:n.vertexAttrib1fv(it.location,Ut)}}}}y()}function w(){R();for(let N in i){let G=i[N];for(let z in G){let X=G[z];for(let Z in X){let dt=X[Z];for(let U in dt)f(dt[U].object),delete dt[U];delete X[Z]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let G=i[N.id];for(let z in G){let X=G[z];for(let Z in X){let dt=X[Z];for(let U in dt)f(dt[U].object),delete dt[U];delete X[Z]}}delete i[N.id]}function v(N){for(let G in i){let z=i[G];for(let X in z){let Z=z[X];if(Z[N.id]===void 0)continue;let dt=Z[N.id];for(let U in dt)f(dt[U].object),delete dt[U];delete Z[N.id]}}}function T(N){for(let G in i){let z=i[G],X=N.isInstancedMesh===!0?N.id:0,Z=z[X];if(Z!==void 0){for(let dt in Z){let U=Z[dt];for(let nt in U)f(U[nt].object),delete U[nt];delete Z[dt]}delete z[X],Object.keys(z).length===0&&delete i[G]}}}function R(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function dg(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),e.update(l,i,f))}function o(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let h=0;for(let d=0;d<f;d++)h+=l[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function pg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==si&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ti&&v!==Di&&!T&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(Le("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:w,samples:S}}function mg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ts,o=new De,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?f(null):l();else{let y=r?0:i,b=y*4,M=g.clippingState||null;c.value=M,M=f(p,h,b,d);for(let w=0;w!==b;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,h,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=d;b!==x;++b,M+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ud=256,gg=3,xg=20,Pd=256,kd=16,vg=3,yg=new et,_g=new Yt,wa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=yg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(_g));let m=new xa(i,s,f);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ud,Cl(t))}_fromTexture(t,e){t.mapping===Bs||t.mapping===pr?this._setSize(t.image.length===0?ud:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=kl(t,!1,!1),i=Math.log2(t)-gg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mg(),this._integrationMaterial=bg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-vg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Pd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Mg(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pd}u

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
	`)}function bg(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kd}},`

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
	`)}function wg(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xg}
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
	`)}function Sg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===uo||d===fo)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new So(p.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===uo||d===fo,x=d===Bs||d===pr;if(p||x){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new wa(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new wa(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,d){return d===uo?h.mapping=Bs:d===fo&&(h.mapping=pr),h}function c(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Tg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fs("WebGLRenderer: "+i+" extension not supported."),s}}}function Ag(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,b=m.count>=65535?$a:Za,M=new b(Math.ceil(y/3)*6,1),w=M.array;if(x!==null){let v=x.array;g=x.version;for(let T=0,R=0;T<y;T+=3){let I=v[T+0],N=v[T+1],G=v[T+2];w[R++]=I,w[R++]=N,w[R++]=N,w[R++]=G,w[R++]=G,w[R++]=I}}else{g=m.version;for(let v=0,T=0;v<y;v+=3){let R=v+0,I=v+1,N=v+2;w[T++]=R,w[T++]=I,w[T++]=I,w[T++]=N,w[T++]=N,w[T++]=R}}M.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:f,getWireframeAttribute:h,dispose:d}}function Eg(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,h){n.drawElements(i,h,r,u*a),e.update(h,i,1)}function l(u,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,u*a,d),e.update(h,i,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Cg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Rg(n,t,e){let i=new WeakMap,s=new rn;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==u){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let M=o.attributes.position.count*b,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*w*4*u),v=new es(S,M,w,u);v.type=Di,v.needsUpdate=!0;let T=b*4;for(let I=0;I<u;I++){let N=m[I],G=g[I],z=y[I],X=M*w*4*I;for(let Z=0;Z<N.count;Z++){let dt=Z*T;d===!0&&(s.fromBufferAttribute(N,Z),S[X+dt+0]=s.x,S[X+dt+1]=s.y,S[X+dt+2]=s.z,S[X+dt+3]=0),p===!0&&(s.fromBufferAttribute(G,Z),S[X+dt+4]=s.x,S[X+dt+5]=s.y,S[X+dt+6]=s.z,S[X+dt+7]=0),x===!0&&(s.fromBufferAttribute(z,Z),S[X+dt+8]=s.x,S[X+dt+9]=s.y,S[X+dt+10]=s.z,S[X+dt+11]=z.itemSize===4?s.w:1)}}h={count:u,texture:v,size:new ke(M,w)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Ig(n,t,e,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Pg={[zh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[Hh]:"AGX_TONE_MAPPING",[ho]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function kg(n,t,e,i,s,r){let a=new _i(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,f=new Gn;f.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new nn([0,2,0,0,2,0],2));let u=new Pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Te(f,u),d=new Ar(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,b=[],M=!1,w=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),c!==null&&c.setSize(S,v);for(let T=0;T<b.length;T++){let R=b[T];R.setSize&&R.setSize(S,v)}},this.setEffects=function(S){b=S,M=b.length>0&&b[0].isRenderPass===!0;let v=a.width,T=a.height;b.length>0&&o===null&&(o=new _i(v,T,{type:ui,depthBuffer:!1,stencilBuffer:!1}),c=new _i(v,T,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(I=>I.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&l===null&&(l=new zs(v,T),r===!0&&(l.format=bs,l.type=Rr)),a.dispose(),a.depthTexture=R?l:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let I=0;I<b.length;I++){let N=b[I];N.setSize&&N.setSize(v,T),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(S,v){if(m||S.toneMapping===Ms&&b.length===0)return!1;if(y=v,v!==null){let T=v.width,R=v.height;(a.width!==T||a.height!==R)&&this.setSize(T,R)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Ms,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let v=performance.now(),T=(v-w)/1e3;w=v;let R=a,I=o;for(let N=0;N<b.length;N++){let G=b[N];G.enabled!==!1&&(G.render(S,I,R,T),G.needsSwap!==!1&&(R=I,I=I===o?c:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},je.getTransfer(p)===un&&(u.defines.SRGB_TRANSFER="");let N=Pg[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(y),S.render(h,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}var Ld=new Zn,Dd=new zs(1,1),Ud=new to(1),Nd=new es,Fd=new Cc,zd=new Qa,fd=[],dd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function Ta(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=fd[s];if(r===void 0&&(r=new Float32Array(s),fd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function $n(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Jn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Dl(n,t){let e=dd[t];e===void 0&&(e=new Int32Array(t),dd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Lg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;n.uniform2fv(this.addr,t),Jn(e,t)}}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($n(e,t))return;n.uniform3fv(this.addr,t),Jn(e,t)}}function Ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;n.uniform4fv(this.addr,t),Jn(e,t)}}function Fg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($n(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Jn(e,t)}else{if($n(e,i))return;gd.set(i),n.uniformMatrix2fv(this.addr,!1,gd),Jn(e,i)}}function zg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($n(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Jn(e,t)}else{if($n(e,i))return;md.set(i),n.uniformMatrix3fv(this.addr,!1,md),Jn(e,i)}}function Og(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($n(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Jn(e,t)}else{if($n(e,i))return;pd.set(i),n.uniformMatrix4fv(this.addr,!1,pd),Jn(e,i)}}function Bg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;n.uniform2iv(this.addr,t),Jn(e,t)}}function Vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($n(e,t))return;n.uniform3iv(this.addr,t),Jn(e,t)}}function Hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;n.uniform4iv(this.addr,t),Jn(e,t)}}function Wg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;n.uniform2uiv(this.addr,t),Jn(e,t)}}function qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($n(e,t))return;n.uniform3uiv(this.addr,t),Jn(e,t)}}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;n.uniform4uiv(this.addr,t),Jn(e,t)}}function Ul(n){return n.version===0&&(n.compareFunction=tu,n.needsUpdate=!0),n}function Kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ul(Dd):r=Ld,e.setTexture2D(t||r,s)}function jg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Fd,s)}function Zg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ul(Ud):r=zd,e.setTextureCube(t||r,s)}function $g(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Nd,s)}function Jg(n){switch(n){case 5126:return Lg;case 35664:return Dg;case 35665:return Ug;case 35666:return Ng;case 35674:return Fg;case 35675:return zg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Hg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return $g}}function Qg(n,t){n.uniform1fv(this.addr,t)}function t2(n,t){let e=Ta(t,this.size,2);n.uniform2fv(this.addr,e)}function e2(n,t){let e=Ta(t,this.size,3);n.uniform3fv(this.addr,e)}function n2(n,t){let e=Ta(t,this.size,4);n.uniform4fv(this.addr,e)}function i2(n,t){let e=Ta(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function s2(n,t){let e=Ta(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function r2(n,t){let e=Ta(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function a2(n,t){n.uniform1iv(this.addr,t)}function o2(n,t){n.uniform2iv(this.addr,t)}function c2(n,t){n.uniform3iv(this.addr,t)}function l2(n,t){n.uniform4iv(this.addr,t)}function h2(n,t){n.uniform1uiv(this.addr,t)}function u2(n,t){n.uniform2uiv(this.addr,t)}function f2(n,t){n.uniform3uiv(this.addr,t)}function d2(n,t){n.uniform4uiv(this.addr,t)}function p2(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);$n(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ul(Dd):a=Ld;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function m2(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);$n(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fd,r[a])}function g2(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);$n(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ul(Ud):a=zd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function x2(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);$n(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nd,r[a])}function v2(n){switch(n){case 5126:return Qg;case 35664:return t2;case 35665:return e2;case 35666:return n2;case 35674:return i2;case 35675:return s2;case 35676:return r2;case 5124:case 35670:return a2;case 35667:case 35671:return o2;case 35668:case 35672:return c2;case 35669:case 35673:return l2;case 5125:return h2;case 36294:return u2;case 36295:return f2;case 36296:return d2;case 35678:case 36198:case 36298:case 36306:case 35682:return p2;case 35679:case 36299:case 36307:return m2;case 35680:case 36300:case 36308:case 36293:return g2;case 36289:case 36303:case 36311:case 36292:return x2}}var uu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Jg(e.type)}},fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v2(e.type)}},du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},cu=/(\w+)(\])?(\[|\.)?/g;function xd(n,t){n.seq.push(t),n.map[t.id]=t}function y2(n,t,e){let i=n.name,s=i.length;for(cu.lastIndex=0;;){let r=cu.exec(i),a=cu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){xd(e,l===void 0?new uu(o,n,t):new fu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new du(o),xd(e,u)),e=u}}}var ba=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);y2(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function vd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var _2=37297,M2=0;function b2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var yd=new De;function w2(n){je._getMatrix(yd,je.workingColorSpace,n);let t=`mat3( ${yd.elements.map(e=>e.toFixed(4))} )`;switch(je.getTransfer(n)){case Ya:return[t,"LinearTransferOETF"];case un:return[t,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _d(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+b2(n.getShaderSource(t),o)}else return r}function S2(n,t){let e=w2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var T2={[zh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[Gh]:"ACESFilmic",[Hh]:"AgX",[ho]:"Neutral",[Vh]:"Custom"};function A2(n,t){let e=T2[t];return e===void 0?(Le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Il=new et;function E2(){je.getLuminanceCoefficients(Il);let n=Il.x.toFixed(4),t=Il.y.toFixed(4),e=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function R2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function I2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function wo(n){return n!==""}function Md(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P2=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(n){return n.replace(P2,k2)}function k2(n,t){let e=Be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pu(e)}var L2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(n){return n.replace(L2,D2)}function D2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var U2={[Er]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function N2(n){return U2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var F2={[pr]:"ENVMAP_MODE_REFRACTION"};function z2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":F2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O2={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function B2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":O2[n.combine]||"ENVMAP_BLENDING_NONE"}function G2(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=N2(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=z2(e),u=B2(e),h=C2(e),d=R2(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(wo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(wo).join(`
`),m.length>0&&(m+=`
`)):(x=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),m=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ms?"#define TONE_MAPPING":"",e.toneMapping!==Ms?Be.tonemapping_pars_fragment:"",e.toneMapping!==Ms?A2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,S2("linearToOutputTexel",e.outputColorSpace),E2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wo).join(`
`)),a=pu(a),a=Md(a,e),a=bd(a,e),o=pu(o),o=Md(o,e),o=bd(o,e),a=wd(a),o=wd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,b=g+m+o,M=vd(s,s.VERTEX_SHADER,y),w=vd(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(I){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(w)||"",X=N.trim(),Z=G.trim(),dt=z.trim(),U=!0,nt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,w);else{let it=_d(s,M,"vertex"),pt=_d(s,w,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+it+`
`+pt)}else X!==""?Le("WebGLProgram: Program Info Log:",X):(Z===""||dt==="")&&(nt=!1);nt&&(I.diagnostics={runnable:U,programLog:X,vertexShader:{log:Z,prefix:x},fragmentShader:{log:dt,prefix:m}})}s.deleteShader(M),s.deleteShader(w),v=new ba(s,p),T=I2(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,_2)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var V2=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new gu(t),e.set(t,i)),i}},gu=class{constructor(t){this.id=V2++,this.code=t,this.usedTimes=0}};function H2(n){return n===mr||n===vo||n===yo}function W2(n,t,e,i,s,r){let a=new da,o=new mu,c=new Set,l=[],f=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,T,R,I,N,G){let z=I.fog,X=N.geometry,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,dt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=t.get(v.envMap||Z,dt),nt=h[v.type],it=i.precision;v.precision!==null&&(it=i.getMaxPrecision(v.precision),it!==v.precision&&Le("WebGLProgram.getParameters:",v.precision,"not supported, using",it,"instead."));let pt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ut=pt!==void 0?pt.length:0,rt=0;X.morphAttributes.position!==void 0&&(rt=1),X.morphAttributes.normal!==void 0&&(rt=2),X.morphAttributes.color!==void 0&&(rt=3);let Pt,L,mt,ct;if(nt){let Bt=Ss[nt];Pt=Bt.vertexShader,L=Bt.fragmentShader}else{Pt=v.vertexShader,L=v.fragmentShader;let Bt=o.getVertexShaderStage(v),ee=o.getFragmentShaderStage(v);o.update(v,Bt,ee),mt=Bt.id,ct=ee.id}let At=n.getRenderTarget(),D=n.state.buffers.depth.getReversed(),_=N.isInstancedMesh===!0,K=N.isBatchedMesh===!0,H=!!v.map,O=!!v.matcap,Q=!!U,lt=Q&&U.isPMREMTexture===!0,Nt=!!v.aoMap,zt=!!v.lightMap,Gt=!!v.bumpMap&&v.wireframe===!1,Zt=!!v.normalMap,Xt=!!v.displacementMap,B=!!v.emissiveMap,_t=!!v.metalnessMap,kt=!!v.roughnessMap,ht=v.anisotropy>0,P=v.clearcoat>0,Et=v.diffuseRoughness>0,$=v.dispersion>0,Ft=v.retroreflectivity>0,Lt=v.iridescence>0,Kt=v.sheen>0,Ht=v.transmission>0,wt=ht&&!!v.anisotropyMap,E=P&&!!v.clearcoatMap,A=P&&!!v.clearcoatNormalMap,q=P&&!!v.clearcoatRoughnessMap,Ct=Et&&!!v.diffuseRoughnessMap,St=Lt&&!!v.iridescenceMap,Wt=Lt&&!!v.iridescenceThicknessMap,qt=Kt&&!!v.sheenColorMap,It=Kt&&!!v.sheenRoughnessMap,F=!!v.specularMap,ot=!!v.specularColorMap,Tt=!!v.specularIntensityMap,k=Ht&&!!v.transmissionMap,W=Ht&&!!v.thicknessMap,ft=!!v.gradientMap,V=!!v.alphaMap,st=v.alphaTest>0,Dt=!!v.alphaHash,ne=!!v.extensions,bt=Ms;v.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(bt=n.toneMapping);let Qt=lt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,te={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:Pt,fragmentShader:L,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:it,batching:K,batchingColor:K&&N._colorsTexture!==null,instancing:_,instancingColor:_&&N.instanceColor!==null,instancingMorph:_&&N.morphTexture!==null,outputColorSpace:At===null?n.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:H,matcap:O,envMap:Q,envMapMode:Q&&U.mapping,envMapPMREM:lt,envMapMaxLod:lt?Qt.length-1:null,envMapSize:lt?Qt[0].width:null,aoMap:Nt,lightMap:zt,bumpMap:Gt,normalMap:Zt,displacementMap:Xt,emissiveMap:B,normalMapObjectSpace:Zt&&v.normalMapType===qf,normalMapTangentSpace:Zt&&v.normalMapType===_o,packedNormalMap:Zt&&v.normalMapType===_o&&H2(v.normalMap.format),metalnessMap:_t,roughnessMap:kt,anisotropy:ht,anisotropyMap:wt,clearcoat:P,clearcoatMap:E,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:Et,diffuseRoughnessMap:Ct,dispersion:$,retroreflection:Ft,iridescence:Lt,iridescenceMap:St,iridescenceThicknessMap:Wt,sheen:Kt,sheenColorMap:qt,sheenRoughnessMap:It,specularMap:F,specularColorMap:ot,specularIntensityMap:Tt,transmission:Ht,transmissionMap:k,thicknessMap:W,gradientMap:ft,opaque:v.transparent===!1&&v.blending===ur&&v.alphaToCoverage===!1,alphaMap:V,alphaTest:st,alphaHash:Dt,combine:v.combine,mapUv:H&&d(v.map.channel),aoMapUv:Nt&&d(v.aoMap.channel),lightMapUv:zt&&d(v.lightMap.channel),bumpMapUv:Gt&&d(v.bumpMap.channel),normalMapUv:Zt&&d(v.normalMap.channel),displacementMapUv:Xt&&d(v.displacementMap.channel),emissiveMapUv:B&&d(v.emissiveMap.channel),metalnessMapUv:_t&&d(v.metalnessMap.channel),roughnessMapUv:kt&&d(v.roughnessMap.channel),anisotropyMapUv:wt&&d(v.anisotropyMap.channel),clearcoatMapUv:E&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:St&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:It&&d(v.sheenRoughnessMap.channel),specularMapUv:F&&d(v.specularMap.channel),specularColorMapUv:ot&&d(v.specularColorMap.channel),specularIntensityMapUv:Tt&&d(v.specularIntensityMap.channel),transmissionMapUv:k&&d(v.transmissionMap.channel),thicknessMapUv:W&&d(v.thicknessMap.channel),alphaMapUv:V&&d(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Zt||ht),vertexNormals:!!X.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(H||V),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||X.attributes.normal===void 0&&Zt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:D,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:rt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:H&&v.map.isVideoTexture===!0&&je.getTransfer(v.map.colorSpace)===un,decodeVideoTextureEmissive:B&&v.emissiveMap.isVideoTexture===!0&&je.getTransfer(v.emissiveMap.colorSpace)===un,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ye,flipSided:v.side===hi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ne&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&v.extensions.multiDraw===!0||K)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function x(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)T.push(R),T.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(T,v),g(T,v)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function g(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let T=h[v.type],R;if(T){let I=Ss[T];R=rd.clone(I.uniforms)}else R=v.uniforms;return R}function b(v,T){let R=f.get(T);return R!==void 0?++R.usedTimes:(R=new G2(n,T,v,s),l.push(R),f.set(T,R)),R}function M(v){if(--v.usedTimes===0){let T=l.indexOf(v);l[T]=l[l.length-1],l.pop(),f.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:S}}function X2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function q2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Td(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ad(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,m,g){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},n[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function c(h,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let b=o(h,d,p,x,m,g);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):e.push(b)}function l(h,d,p,x,m,g){let y=o(h,d,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function f(h,d){e.length>1&&e.sort(h||q2),i.length>1&&i.sort(d||Td),s.length>1&&s.sort(d||Td)}function u(){for(let h=t,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:f}}function Y2(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Ad,n.set(i,[a])):s>=r.length?(a=new Ad,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function K2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new et,color:new Yt};break;case"SpotLight":e={position:new et,direction:new et,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new et,halfWidth:new et,halfHeight:new et};break}return n[t.id]=e,e}}}function j2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Z2=0;function $2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function J2(n){let t=new K2,e=j2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new et,r=new Ne,a=new Ne;function o(l){let f=0,u=0,h=0,d=0,p=0,x=0,m=0,g=0,y=0,b=0,M=0,w=0,S=0,v=0,T=0,R=0;l.sort($2);for(let N=0,G=l.length;N<G;N++){let z=l[N],X=z.color,Z=z.intensity,dt=z.distance,U=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===mr?U=z.shadow.map.texture:U=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=X.r*Z,u+=X.g*Z,h+=X.b*Z;else if(z.isSunLight){let nt=t.get(z);if(nt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let it=z.shadow,pt=e.get(z);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[p]=pt,i.sunShadowMap[p]=U;let Ut=it.getViewportCount();for(let rt=0;rt<Ut;rt++)i.sunShadowMatrix[x+rt]=it.getMatrix(rt),i.sunShadowCascade[x+rt]=it._cascadeData[rt];x+=Ut,p++}i.sun[d]=nt,d++}else if(z.isDirectionalLight){let nt=t.get(z);if(nt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let it=z.shadow,pt=e.get(z);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize=it.mapSize,i.directionalShadow[m]=pt,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=z.shadow.matrix,w++}i.directional[m]=nt,m++}else if(z.isSpotLight){let nt=t.get(z);nt.position.setFromMatrixPosition(z.matrixWorld),nt.color.copy(X).multiplyScalar(Z),nt.distance=dt,nt.coneCos=Math.cos(z.angle),nt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),nt.decay=z.decay,i.spot[y]=nt;let it=z.shadow;if(z.map&&(i.spotLightMap[T]=z.map,T++,it.updateMatrices(z),z.castShadow&&R++),i.spotLightMatrix[y]=it.matrix,z.castShadow){let pt=e.get(z);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize=it.mapSize,i.spotShadow[y]=pt,i.spotShadowMap[y]=U,v++}y++}else if(z.isRectAreaLight){let nt=t.get(z);nt.color.copy(X).multiplyScalar(Z),nt.halfWidth.set(z.width*.5,0,0),nt.halfHeight.set(0,z.height*.5,0),i.rectArea[b]=nt,b++}else if(z.isPointLight){let nt=t.get(z);if(nt.color.copy(z.color).multiplyScalar(z.intensity),nt.distance=z.distance,nt.decay=z.decay,z.castShadow){let it=z.shadow,pt=e.get(z);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize=it.mapSize,pt.shadowCameraNear=it.camera.near,pt.shadowCameraFar=it.camera.far,i.pointShadow[g]=pt,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=z.shadow.matrix,S++}i.point[g]=nt,g++}else if(z.isHemisphereLight){let nt=t.get(z);nt.skyColor.copy(z.color).multiplyScalar(Z),nt.groundColor.copy(z.groundColor).multiplyScalar(Z),i.hemi[M]=nt,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;let I=i.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==b||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==w||I.numPointShadows!==S||I.numSpotShadows!==v||I.numSpotMaps!==T)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-R,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=R,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=y,I.rectAreaLength=b,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=w,I.numPointShadows=S,I.numSpotShadows=v,I.numSpotMaps=T,i.version=Z2++)}function c(l,f){let u=0,h=0,d=0,p=0,x=0,m=0,g=f.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){let M=l[y];if(M.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(M.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Ed(n){let t=new J2(n),e=[],i=[],s=[];function r(u){f.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Q2(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ed(n),t.set(s,[o])):r>=a.length?(o=new Ed(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`,nx=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],ix=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],Cd=new Ne,bo=new et,lu=new et;function sx(n,t,e){let i=new vs,s=new ke,r=new ke,a=new rn,o=new Os,c=new kc,l={},f=e.maxTextureSize,u={[hr]:hi,[hi]:hr,[Ye]:Ye},h=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Gn;p.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let g=this.type;this.render=function(S,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Af&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let R=n.getRenderTarget(),I=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Cr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let z=g!==this.type;z&&v.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(Z=>Z.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,Z=S.length;X<Z;X++){let dt=S[X],U=dt.shadow;if(U===void 0){Le("WebGLShadowMap:",dt,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let nt=U.getFrameExtents();s.multiply(nt),r.copy(U.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/nt.x),s.x=r.x*nt.x,U.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/nt.y),s.y=r.y*nt.y,U.mapSize.y=r.y));let it=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=it,U.map===null||z===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===va){if(dt.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new _i(s.x,s.y,{format:mr,type:ui,minFilter:vn,magFilter:vn,generateMipmaps:!1}),U.map.texture.name=dt.name+".shadowMap",U.map.depthTexture=new zs(s.x,s.y,Di),U.map.depthTexture.name=dt.name+".shadowMapDepth",U.map.depthTexture.format=ps,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=kn,U.map.depthTexture.magFilter=kn}else dt.isPointLight?(U.map=new So(s.x),U.map.depthTexture=new to(s.x,is)):(U.map=new _i(s.x,s.y),U.map.depthTexture=new zs(s.x,s.y,is)),U.map.depthTexture.name=dt.name+".shadowMap",U.map.depthTexture.format=ps,this.type===Er?(U.map.depthTexture.compareFunction=it?Qh:Jh,U.map.depthTexture.minFilter=vn,U.map.depthTexture.magFilter=vn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=kn,U.map.depthTexture.magFilter=kn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let pt=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();dt.isPointLight!==!0&&U.updateMatrices(dt,T);let Ut=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:T.layers;for(let rt=0;rt<pt;rt++){let Pt=U.getCamera(rt);if(dt.isPointLight){let L=U.camera,mt=U.matrix,ct=dt.distance||L.far;ct!==L.far&&(L.far=ct,L.updateProjectionMatrix()),bo.setFromMatrixPosition(dt.matrixWorld),L.position.copy(bo),lu.copy(L.position),lu.add(nx[rt]),L.up.copy(ix[rt]),L.lookAt(lu),L.updateMatrixWorld(),mt.makeTranslation(-bo.x,-bo.y,-bo.z),Cd.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Cd,L.coordinateSystem,L.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,rt),n.clear();else{rt===0&&(n.setRenderTarget(U.map),n.clear());let L=U.getViewport(rt);a.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),G.viewport(a)}i=U.getFrustum(rt),M(v,T,Pt,dt,Ut,this.type)}U.isPointLightShadow!==!0&&this.type===va&&y(U,T),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,I,N)};function y(S,v){let T=t.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new _i(s.x,s.y,{format:mr,type:ui}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,T,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,T,d,x,null)}function b(S,v,T,R){let I=null,N=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)I=N;else if(I=T.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=I.uuid,z=v.uuid,X=l[G];X===void 0&&(X={},l[G]=X);let Z=X[z];Z===void 0&&(Z=I.clone(),X[z]=Z,v.addEventListener("dispose",w)),I=Z}if(I.visible=v.visible,I.wireframe=v.wireframe,R===va?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:u[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let G=n.properties.get(I);G.light=T}return I}function M(S,v,T,R,I,N){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===va)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let X=t.update(S),Z=S.material;if(Array.isArray(Z)){let dt=X.groups;for(let U=0,nt=dt.length;U<nt;U++){let it=dt[U],pt=Z[it.materialIndex];if(pt&&pt.visible){let Ut=b(S,pt,R,N);S.onBeforeShadow(n,S,v,T,X,Ut,it),n.renderBufferDirect(T,null,X,Ut,S,it),S.onAfterShadow(n,S,v,T,X,Ut,it)}}}else if(Z.visible){let dt=b(S,Z,R,N);S.onBeforeShadow(n,S,v,T,X,dt,null),n.renderBufferDirect(T,null,X,dt,S,null),S.onAfterShadow(n,S,v,T,X,dt,null)}}let z=S.children;for(let X=0,Z=z.length;X<Z;X++)M(z[X],v,T,R,I,N)}function w(S){S.target.removeEventListener("dispose",w);for(let T in l){let R=l[T],I=S.target.uuid;I in R&&(R[I].dispose(),delete R[I])}}}function rx(n,t){function e(){let k=!1,W=new rn,ft=null,V=new rn(0,0,0,0);return{setMask:function(st){ft!==st&&!k&&(n.colorMask(st,st,st,st),ft=st)},setLocked:function(st){k=st},setClear:function(st,Dt,ne,bt,Qt){Qt===!0&&(st*=bt,Dt*=bt,ne*=bt),W.set(st,Dt,ne,bt),V.equals(W)===!1&&(n.clearColor(st,Dt,ne,bt),V.copy(W))},reset:function(){k=!1,ft=null,V.set(-1,0,0,0)}}}function i(){let k=!1,W=!1,ft=null,V=null,st=null;return{setReversed:function(Dt){if(W!==Dt){let ne=t.get("EXT_clip_control");Dt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),W=Dt;let bt=st;st=null,this.setClear(bt)}},getReversed:function(){return W},setTest:function(Dt){Dt?D(n.DEPTH_TEST):_(n.DEPTH_TEST)},setMask:function(Dt){ft!==Dt&&!k&&(n.depthMask(Dt),ft=Dt)},setFunc:function(Dt){if(W&&(Dt=id[Dt]),V!==Dt){switch(Dt){case gc:n.depthFunc(n.NEVER);break;case xc:n.depthFunc(n.ALWAYS);break;case vc:n.depthFunc(n.LESS);break;case la:n.depthFunc(n.LEQUAL);break;case yc:n.depthFunc(n.EQUAL);break;case _c:n.depthFunc(n.GEQUAL);break;case Mc:n.depthFunc(n.GREATER);break;case bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}V=Dt}},setLocked:function(Dt){k=Dt},setClear:function(Dt){st!==Dt&&(st=Dt,W&&(Dt=1-Dt),n.clearDepth(Dt))},reset:function(){k=!1,ft=null,V=null,st=null,W=!1}}}function s(){let k=!1,W=null,ft=null,V=null,st=null,Dt=null,ne=null,bt=null,Qt=null;return{setTest:function(te){k||(te?D(n.STENCIL_TEST):_(n.STENCIL_TEST))},setMask:function(te){W!==te&&!k&&(n.stencilMask(te),W=te)},setFunc:function(te,Bt,ee){(ft!==te||V!==Bt||st!==ee)&&(n.stencilFunc(te,Bt,ee),ft=te,V=Bt,st=ee)},setOp:function(te,Bt,ee){(Dt!==te||ne!==Bt||bt!==ee)&&(n.stencilOp(te,Bt,ee),Dt=te,ne=Bt,bt=ee)},setLocked:function(te){k=te},setClear:function(te){Qt!==te&&(n.clearStencil(te),Qt=te)},reset:function(){k=!1,W=null,ft=null,V=null,st=null,Dt=null,ne=null,bt=null,Qt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,f={},u={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,b=null,M=null,w=null,S=null,v=null,T=new Yt(0,0,0),R=0,I=!1,N=null,G=null,z=null,X=null,Z=null,dt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,nt=0,it=n.getParameter(n.VERSION);it.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(it)[1]),U=nt>=1):it.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),U=nt>=2);let pt=null,Ut={},rt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),L=new rn().fromArray(rt),mt=new rn().fromArray(Pt);function ct(k,W,ft,V){let st=new Uint8Array(4),Dt=n.createTexture();n.bindTexture(k,Dt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<ft;ne++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(W,0,n.RGBA,1,1,V,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(W+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return Dt}let At={};At[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),D(n.DEPTH_TEST),a.setFunc(la),Zt(!1),Xt(Dh),D(n.CULL_FACE),zt(Cr);function D(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function _(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function K(k,W){return k===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===W&&h[n.READ_FRAMEBUFFER]===W?!1:(n.bindFramebuffer(n.FRAMEBUFFER,W),h[n.DRAW_FRAMEBUFFER]=W,h[n.READ_FRAMEBUFFER]=W,!0):h[k]===W?!1:(n.bindFramebuffer(k,W),h[k]=W,!0)}function H(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),h[k]||null}function O(k,W){let ft=p,V=!1;if(k){ft=d.get(W),ft===void 0&&(ft=[],d.set(W,ft));let st=k.textures;if(ft.length!==st.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let Dt=0,ne=st.length;Dt<ne;Dt++)ft[Dt]=n.COLOR_ATTACHMENT0+Dt;ft.length=st.length,V=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,V=!0);V&&n.drawBuffers(ft)}function Q(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let lt={[Li]:n.FUNC_ADD,[Ef]:n.FUNC_SUBTRACT,[Cf]:n.FUNC_REVERSE_SUBTRACT};lt[Rf]=n.MIN,lt[If]=n.MAX;let Nt={[dr]:n.ZERO,[_s]:n.ONE,[Pf]:n.SRC_COLOR,[Fh]:n.SRC_ALPHA,[Ff]:n.SRC_ALPHA_SATURATE,[Uf]:n.DST_COLOR,[Lf]:n.DST_ALPHA,[kf]:n.ONE_MINUS_SRC_COLOR,[lo]:n.ONE_MINUS_SRC_ALPHA,[Nf]:n.ONE_MINUS_DST_COLOR,[Df]:n.ONE_MINUS_DST_ALPHA,[zf]:n.CONSTANT_COLOR,[Of]:n.ONE_MINUS_CONSTANT_COLOR,[Bf]:n.CONSTANT_ALPHA,[Gf]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(k,W,ft,V,st,Dt,ne,bt,Qt,te){if(k===Cr){m===!0&&(_(n.BLEND),m=!1);return}if(m===!1&&(D(n.BLEND),m=!0),k!==fr){if(k!==g||te!==I){if((y!==Li||w!==Li)&&(n.blendEquation(n.FUNC_ADD),y=Li,w=Li),te)switch(k){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case co:n.blendFunc(n.ONE,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Pe("WebGLState: Invalid blending: ",k);break}else switch(k){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uh:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",k);break}b=null,M=null,S=null,v=null,T.set(0,0,0),R=0,g=k,I=te}return}st=st||W,Dt=Dt||ft,ne=ne||V,(W!==y||st!==w)&&(n.blendEquationSeparate(lt[W],lt[st]),y=W,w=st),(ft!==b||V!==M||Dt!==S||ne!==v)&&(n.blendFuncSeparate(Nt[ft],Nt[V],Nt[Dt],Nt[ne]),b=ft,M=V,S=Dt,v=ne),(bt.equals(T)===!1||Qt!==R)&&(n.blendColor(bt.r,bt.g,bt.b,Qt),T.copy(bt),R=Qt),g=k,I=!1}function Gt(k,W){k.side===Ye?_(n.CULL_FACE):D(n.CULL_FACE);let ft=k.side===hi;W&&(ft=!ft),Zt(ft),k.blending===ur&&k.transparent===!1?zt(Cr):zt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let V=k.stencilWrite;o.setTest(V),V&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),_t(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?D(n.SAMPLE_ALPHA_TO_COVERAGE):_(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(k){N!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),N=k)}function Xt(k){k!==Sf?(D(n.CULL_FACE),k!==G&&(k===Dh?n.cullFace(n.BACK):k===Tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_(n.CULL_FACE),G=k}function B(k){k!==z&&(U&&n.lineWidth(k),z=k)}function _t(k,W,ft){k?(D(n.POLYGON_OFFSET_FILL),(X!==W||Z!==ft)&&(X=W,Z=ft,a.getReversed()&&(W=-W,ft=-ft),n.polygonOffset(W,ft))):_(n.POLYGON_OFFSET_FILL)}function kt(k){k?D(n.SCISSOR_TEST):_(n.SCISSOR_TEST)}function ht(k){k===void 0&&(k=n.TEXTURE0+dt-1),pt!==k&&(n.activeTexture(k),pt=k)}function P(k,W,ft){ft===void 0&&(pt===null?ft=n.TEXTURE0+dt-1:ft=pt);let V=Ut[ft];V===void 0&&(V={type:void 0,texture:void 0},Ut[ft]=V),(V.type!==k||V.texture!==W)&&(pt!==ft&&(n.activeTexture(ft),pt=ft),n.bindTexture(k,W||At[k]),V.type=k,V.texture=W)}function Et(){let k=Ut[pt];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function $(){try{n.compressedTexImage2D(...arguments)}catch(k){Pe("WebGLState:",k)}}function Ft(){try{n.compressedTexImage3D(...arguments)}catch(k){Pe("WebGLState:",k)}}function Lt(){try{n.texSubImage2D(...arguments)}catch(k){Pe("WebGLState:",k)}}function Kt(){try{n.texSubImage3D(...arguments)}catch(k){Pe("WebGLState:",k)}}function Ht(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Pe("WebGLState:",k)}}function wt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Pe("WebGLState:",k)}}function E(){try{n.texStorage2D(...arguments)}catch(k){Pe("WebGLState:",k)}}function A(){try{n.texStorage3D(...arguments)}catch(k){Pe("WebGLState:",k)}}function q(){try{n.texImage2D(...arguments)}catch(k){Pe("WebGLState:",k)}}function Ct(){try{n.texImage3D(...arguments)}catch(k){Pe("WebGLState:",k)}}function St(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function Wt(k,W){u[k]!==W&&(n.pixelStorei(k,W),u[k]=W)}function qt(k){L.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),L.copy(k))}function It(k){mt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),mt.copy(k))}function F(k,W){let ft=l.get(W);ft===void 0&&(ft=new WeakMap,l.set(W,ft));let V=ft.get(k);V===void 0&&(V=n.getUniformBlockIndex(W,k.name),n.uniformBlockBinding(W,V,V),ft.set(k,V))}function ot(k,W,ft){let st=l.get(W).get(k);c[st]!==ft&&(n.bindBufferBase(n.UNIFORM_BUFFER,st,ft),c[st]=ft)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},pt=null,Ut={},h={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,b=null,M=null,w=null,S=null,v=null,T=new Yt(0,0,0),R=0,I=!1,N=null,G=null,z=null,X=null,Z=null,L.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:D,disable:_,bindFramebuffer:K,getBoundFramebuffer:H,drawBuffers:O,useProgram:Q,setBlending:zt,setMaterial:Gt,setFlipSided:Zt,setCullFace:Xt,setLineWidth:B,setPolygonOffset:_t,setScissorTest:kt,activeTexture:ht,bindTexture:P,unbindTexture:Et,compressedTexImage2D:$,compressedTexImage3D:Ft,texImage2D:q,texImage3D:Ct,pixelStorei:Wt,getParameter:St,updateUBOMapping:F,uniformBlockBinding:ot,texStorage2D:E,texStorage3D:A,texSubImage2D:Lt,texSubImage3D:Kt,compressedTexSubImage2D:Ht,compressedTexSubImage3D:wt,scissor:qt,viewport:It,reset:Tt}}function ax(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,f=new WeakMap,u=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,A){return m?new OffscreenCanvas(E,A):Ka("canvas")}function y(E,A,q){let Ct=1,St=wt(E);if((St.width>q||St.height>q)&&(Ct=q/Math.max(St.width,St.height)),Ct<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Wt=Math.floor(Ct*St.width),qt=Math.floor(Ct*St.height);h===void 0&&(h=g(Wt,qt));let It=A?g(Wt,qt):h;return It.width=Wt,It.height=qt,It.getContext("2d").drawImage(E,0,0,Wt,qt),Le("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Wt+"x"+qt+")."),It}else return"data"in E&&Le("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),E;return E}function b(E){return E.type===Di&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function M(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,A,q,Ct,St,Wt=!1){if(E!==null){if(n[E]!==void 0)return n[E];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let qt;Ct&&(qt=t.get("EXT_texture_norm16"),qt||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let It=A;if(A===n.RED&&(q===n.FLOAT&&(It=n.R32F),q===n.HALF_FLOAT&&(It=n.R16F),q===n.UNSIGNED_BYTE&&(It=n.R8),q===n.UNSIGNED_SHORT&&qt&&(It=qt.R16_EXT),q===n.SHORT&&qt&&(It=qt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(It=n.R8UI),q===n.UNSIGNED_SHORT&&(It=n.R16UI),q===n.UNSIGNED_INT&&(It=n.R32UI),q===n.BYTE&&(It=n.R8I),q===n.SHORT&&(It=n.R16I),q===n.INT&&(It=n.R32I)),A===n.RG&&(q===n.FLOAT&&(It=n.RG32F),q===n.HALF_FLOAT&&(It=n.RG16F),q===n.UNSIGNED_BYTE&&(It=n.RG8),q===n.UNSIGNED_SHORT&&qt&&(It=qt.RG16_EXT),q===n.SHORT&&qt&&(It=qt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(It=n.RG8UI),q===n.UNSIGNED_SHORT&&(It=n.RG16UI),q===n.UNSIGNED_INT&&(It=n.RG32UI),q===n.BYTE&&(It=n.RG8I),q===n.SHORT&&(It=n.RG16I),q===n.INT&&(It=n.RG32I)),A===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(It=n.RGB8UI),q===n.UNSIGNED_SHORT&&(It=n.RGB16UI),q===n.UNSIGNED_INT&&(It=n.RGB32UI),q===n.BYTE&&(It=n.RGB8I),q===n.SHORT&&(It=n.RGB16I),q===n.INT&&(It=n.RGB32I)),A===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(It=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(It=n.RGBA16UI),q===n.UNSIGNED_INT&&(It=n.RGBA32UI),q===n.BYTE&&(It=n.RGBA8I),q===n.SHORT&&(It=n.RGBA16I),q===n.INT&&(It=n.RGBA32I)),A===n.RGB&&(q===n.UNSIGNED_SHORT&&qt&&(It=qt.RGB16_EXT),q===n.SHORT&&qt&&(It=qt.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(It=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(It=n.R11F_G11F_B10F)),A===n.RGBA){let F=Wt?Ya:je.getTransfer(St);q===n.FLOAT&&(It=n.RGBA32F),q===n.HALF_FLOAT&&(It=n.RGBA16F),q===n.UNSIGNED_BYTE&&(It=F===un?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&qt&&(It=qt.RGBA16_EXT),q===n.SHORT&&qt&&(It=qt.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(It=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(It=n.RGB5_A1)}return(It===n.R16F||It===n.R32F||It===n.RG16F||It===n.RG32F||It===n.RGBA16F||It===n.RGBA32F)&&t.get("EXT_color_buffer_float"),It}function v(E,A){let q;return E?A===null||A===is||A===Rr?q=n.DEPTH24_STENCIL8:A===Di?q=n.DEPTH32F_STENCIL8:A===ya&&(q=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===is||A===Rr?q=n.DEPTH_COMPONENT24:A===Di?q=n.DEPTH_COMPONENT32F:A===ya&&(q=n.DEPTH_COMPONENT16),q}function T(E,A){return b(E)===!0||E.isFramebufferTexture&&E.minFilter!==kn&&E.minFilter!==vn?Math.log2(Math.max(A.width,A.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?A.mipmaps.length:1}function R(E){let A=new WeakRef(E);i.get(E).__ref=A,p.add(A),x.register(E,A,A)}function I(E){let A=i.get(E).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function N(E){z(E.target)}function G(E){X(E.target)}function z(E){E.removeEventListener("dispose",N),I(E),dt(E),E.isVideoTexture&&f.delete(E),E.isHTMLTexture&&u.delete(E)}function X(E){E.removeEventListener("dispose",G),I(E),nt(E)}function Z(){for(let E of p){let A=E.deref();A!==void 0&&(A.isRenderTarget===!0?X(A):z(A))}p.clear(),u.clear()}function dt(E){let A=i.get(E);if(A.__webglInit===void 0)return;let q=E.source,Ct=d.get(q);if(Ct){let St=Ct[A.__cacheKey];St.usedTimes--,St.usedTimes===0&&U(E),Object.keys(Ct).length===0&&d.delete(q)}i.remove(E)}function U(E){let A=i.get(E);n.deleteTexture(A.__webglTexture);let q=E.source,Ct=d.get(q);delete Ct[A.__cacheKey],a.memory.textures--}function nt(E){let A=i.get(E);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=E.depthTexture;if(q&&q.renderTarget===E&&z(q),E.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(A.__webglFramebuffer[St]))for(let Wt=0;Wt<A.__webglFramebuffer[St].length;Wt++)n.deleteFramebuffer(A.__webglFramebuffer[St][Wt]);else n.deleteFramebuffer(A.__webglFramebuffer[St]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[St])}else{if(Array.isArray(A.__webglFramebuffer))for(let St=0;St<A.__webglFramebuffer.length;St++)n.deleteFramebuffer(A.__webglFramebuffer[St]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let St=0;St<A.__webglColorRenderbuffer.length;St++)A.__webglColorRenderbuffer[St]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[St]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Ct=E.textures;for(let St=0,Wt=Ct.length;St<Wt;St++){let qt=i.get(Ct[St]);qt.__webglTexture&&(n.deleteTexture(qt.__webglTexture),a.memory.textures--),i.remove(Ct[St])}i.remove(E)}let it=0;function pt(){it=0}function Ut(){return it}function rt(E){it=E}function Pt(){let E=it;return E>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,E}function L(E){let A=[];return A.push(E.wrapS),A.push(E.wrapT),A.push(E.wrapR||0),A.push(E.magFilter),A.push(E.minFilter),A.push(E.anisotropy),A.push(E.internalFormat),A.push(E.format),A.push(E.type),A.push(E.generateMipmaps),A.push(E.mipmapsAutoUpdate),A.push(E.premultiplyAlpha),A.push(E.flipY),A.push(E.unpackAlignment),A.push(E.colorSpace),A.join()}function mt(E,A){let q=i.get(E);if(E.isVideoTexture&&Kt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&q.__version!==E.version){let Ct=E.image;if(Ct===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(q,E,A);return}}else E.isExternalTexture&&(q.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function ct(E,A){let q=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&q.__version!==E.version){zt(q,E,A);return}else E.isExternalTexture&&(q.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function At(E,A){let q=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&q.__version!==E.version){zt(q,E,A);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function D(E,A){let q=i.get(E);if(E.version>0&&q.__version!==E.version){Gt(q,E,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}let _={[ds]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},K={[kn]:n.NEAREST,[Xc]:n.NEAREST_MIPMAP_NEAREST,[Xh]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Wf]:n.LINEAR_MIPMAP_NEAREST,[zn]:n.LINEAR_MIPMAP_LINEAR},H={[Kf]:n.NEVER,[tu]:n.ALWAYS,[jf]:n.LESS,[Jh]:n.LEQUAL,[Zf]:n.EQUAL,[Qh]:n.GEQUAL,[$f]:n.GREATER,[Jf]:n.NOTEQUAL};function O(E,A){let q=A.magFilter,Ct=A.minFilter;if(A.type===Di&&A.format!==ps&&A.format!==bs&&t.has("OES_texture_float_linear")===!1&&((q!==kn||Ct!==kn&&Ct!==Xc)&&fs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=kn,Ct=Ct!==kn&&Ct!==vn&&A.mipmaps.length>0?Xc:kn),n.texParameteri(E,n.TEXTURE_WRAP_S,_[A.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,_[A.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,_[A.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,K[q]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,K[Ct]),A.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===kn||A.minFilter!==Xh&&A.minFilter!==zn||A.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let St=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,St.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Q(E,A){let q=!1;E.__webglInit===void 0&&(E.__webglInit=!0,A.addEventListener("dispose",N),R(A));let Ct=A.source,St=d.get(Ct);St===void 0&&(St={},d.set(Ct,St));let Wt=L(A);if(Wt!==E.__cacheKey){St[Wt]===void 0&&(St[Wt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),St[Wt].usedTimes++;let qt=St[E.__cacheKey];qt!==void 0&&(St[E.__cacheKey].usedTimes--,qt.usedTimes===0&&U(A)),E.__cacheKey=Wt,E.__webglTexture=St[Wt].texture}return q}function lt(E,A,q){return Math.floor(Math.floor(E/q)/A)}function Nt(E,A,q,Ct){let Wt=E.updateRanges;if(Wt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,q,Ct,A.data);else{Wt.sort((Tt,k)=>Tt.start-k.start);let qt=0;for(let Tt=1;Tt<Wt.length;Tt++){let k=Wt[qt],W=Wt[Tt],ft=k.start+k.count,V=lt(W.start,A.width,4),st=lt(k.start,A.width,4);W.start<=ft+1&&V===st&&lt(W.start+W.count-1,A.width,4)===V?k.count=Math.max(k.count,W.start+W.count-k.start):(++qt,Wt[qt]=W)}Wt.length=qt+1;let It=e.getParameter(n.UNPACK_ROW_LENGTH),F=e.getParameter(n.UNPACK_SKIP_PIXELS),ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Tt=0,k=Wt.length;Tt<k;Tt++){let W=Wt[Tt],ft=Math.floor(W.start/4),V=Math.ceil(W.count/4),st=ft%A.width,Dt=Math.floor(ft/A.width),ne=V,bt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(n.TEXTURE_2D,0,st,Dt,ne,bt,q,Ct,A.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,It),e.pixelStorei(n.UNPACK_SKIP_PIXELS,F),e.pixelStorei(n.UNPACK_SKIP_ROWS,ot)}}function zt(E,A,q){let Ct=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ct=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ct=n.TEXTURE_3D);let St=Q(E,A),Wt=A.source;e.bindTexture(Ct,E.__webglTexture,n.TEXTURE0+q);let qt=i.get(Wt);if(Wt.version!==qt.__version||St===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let bt=je.getPrimaries(je.workingColorSpace),Qt=A.colorSpace===ri?null:je.getPrimaries(A.colorSpace),te=A.colorSpace===ri||bt===Qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let F=y(A.image,!1,s.maxTextureSize);F=Ht(A,F);let ot=r.convert(A.format,A.colorSpace),Tt=r.convert(A.type),k=S(A.internalFormat,ot,Tt,A.normalized,A.colorSpace,A.isVideoTexture);O(Ct,A);let W,ft=A.mipmaps,V=A.isVideoTexture!==!0,st=qt.__version===void 0||St===!0,Dt=Wt.dataReady,ne=T(A,F);if(A.isDepthTexture)k=v(A.format===bs,A.type),st&&(V?e.texStorage2D(n.TEXTURE_2D,1,k,F.width,F.height):e.texImage2D(n.TEXTURE_2D,0,k,F.width,F.height,0,ot,Tt,null));else if(A.isDataTexture)if(ft.length>0){V&&st&&e.texStorage2D(n.TEXTURE_2D,ne,k,ft[0].width,ft[0].height);for(let bt=0,Qt=ft.length;bt<Qt;bt++)W=ft[bt],V?Dt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,W.width,W.height,ot,Tt,W.data):e.texImage2D(n.TEXTURE_2D,bt,k,W.width,W.height,0,ot,Tt,W.data);A.generateMipmaps=!1}else V?(st&&e.texStorage2D(n.TEXTURE_2D,ne,k,F.width,F.height),Dt&&Nt(A,F,ot,Tt)):e.texImage2D(n.TEXTURE_2D,0,k,F.width,F.height,0,ot,Tt,F.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ne,k,ft[0].width,ft[0].height,F.depth);for(let bt=0,Qt=ft.length;bt<Qt;bt++)if(W=ft[bt],A.format!==si)if(ot!==null)if(V){if(Dt)if(A.layerUpdates.size>0){let te=ou(W.width,W.height,A.format,A.type);for(let Bt of A.layerUpdates){let ee=W.data.subarray(Bt*te/W.data.BYTES_PER_ELEMENT,(Bt+1)*te/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,Bt,W.width,W.height,1,ot,ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,W.width,W.height,F.depth,ot,W.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,bt,k,W.width,W.height,F.depth,0,W.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,W.width,W.height,F.depth,ot,Tt,W.data):e.texImage3D(n.TEXTURE_2D_ARRAY,bt,k,W.width,W.height,F.depth,0,ot,Tt,W.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{V&&st&&e.texStorage2D(n.TEXTURE_2D,ne,k,ft[0].width,ft[0].height);for(let bt=0,Qt=ft.length;bt<Qt;bt++)W=ft[bt],A.format!==si?ot!==null?V?Dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,bt,0,0,W.width,W.height,ot,W.data):e.compressedTexImage2D(n.TEXTURE_2D,bt,k,W.width,W.height,0,W.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Dt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,W.width,W.height,ot,Tt,W.data):e.texImage2D(n.TEXTURE_2D,bt,k,W.width,W.height,0,ot,Tt,W.data)}else if(A.isDataArrayTexture)if(V){if(st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ne,k,F.width,F.height,F.depth),Dt)if(A.layerUpdates.size>0){let bt=ou(F.width,F.height,A.format,A.type);for(let Qt of A.layerUpdates){let te=F.data.subarray(Qt*bt/F.data.BYTES_PER_ELEMENT,(Qt+1)*bt/F.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qt,F.width,F.height,1,ot,Tt,te)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,ot,Tt,F.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,k,F.width,F.height,F.depth,0,ot,Tt,F.data);else if(A.isData3DTexture)V?(st&&e.texStorage3D(n.TEXTURE_3D,ne,k,F.width,F.height,F.depth),Dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,ot,Tt,F.data)):e.texImage3D(n.TEXTURE_3D,0,k,F.width,F.height,F.depth,0,ot,Tt,F.data);else if(A.isFramebufferTexture){if(st)if(V)e.texStorage2D(n.TEXTURE_2D,ne,k,F.width,F.height);else{let bt=F.width,Qt=F.height;for(let te=0;te<ne;te++)e.texImage2D(n.TEXTURE_2D,te,k,bt,Qt,0,ot,Tt,null),bt>>=1,Qt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let bt=n.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),F.hasAttribute("drawable")||F.setAttribute("drawable",""),F.parentNode!==bt){bt.appendChild(F),u.add(A),bt.onpaint=ee=>{let Ee=ee.changedElements;for(let Ot of u)Ee.includes(Ot.image)&&(Ot.needsUpdate=!0)},bt.requestPaint();return}let Qt;try{Qt=bt.getElementImageDefaultSize(F)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;bt.requestPaint();return}let te=Math.ceil(Qt.width),Bt=Math.ceil(Qt.height);if(te===0||Bt===0)return;(st||E.__width!==te||E.__height!==Bt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,te,Bt,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=te,E.__height=Bt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,F,{width:te,height:Bt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ft.length>0){if(V&&st){let bt=wt(ft[0]);e.texStorage2D(n.TEXTURE_2D,ne,k,bt.width,bt.height)}for(let bt=0,Qt=ft.length;bt<Qt;bt++)W=ft[bt],V?Dt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,ot,Tt,W):e.texImage2D(n.TEXTURE_2D,bt,k,ot,Tt,W);A.generateMipmaps=!1}else if(V){if(st){let bt=wt(F);e.texStorage2D(n.TEXTURE_2D,ne,k,bt.width,bt.height)}Dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,Tt,F)}else e.texImage2D(n.TEXTURE_2D,0,k,ot,Tt,F);b(A)&&A.mipmapsAutoUpdate===!0&&M(Ct),qt.__version=Wt.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function Gt(E,A,q){if(A.image.length!==6)return;let Ct=Q(E,A),St=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+q);let Wt=i.get(St);if(St.version!==Wt.__version||Ct===!0){e.activeTexture(n.TEXTURE0+q);let qt=je.getPrimaries(je.workingColorSpace),It=A.colorSpace===ri?null:je.getPrimaries(A.colorSpace),F=A.colorSpace===ri||qt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let ot=A.isCompressedTexture||A.image[0].isCompressedTexture,Tt=A.image[0]&&A.image[0].isDataTexture,k=[];for(let Bt=0;Bt<6;Bt++)!ot&&!Tt?k[Bt]=y(A.image[Bt],!0,s.maxCubemapSize):k[Bt]=Tt?A.image[Bt].image:A.image[Bt],k[Bt]=Ht(A,k[Bt]);let W=k[0],ft=r.convert(A.format,A.colorSpace),V=r.convert(A.type),st=S(A.internalFormat,ft,V,A.normalized,A.colorSpace),Dt=A.isVideoTexture!==!0,ne=Wt.__version===void 0||Ct===!0,bt=St.dataReady,Qt=T(A,W);O(n.TEXTURE_CUBE_MAP,A);let te;if(A.isDepthTexture){if(st=v(A.format===bs,A.type),ne)if(Dt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,st,W.width,W.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,st,W.width,W.height,0,ft,V,null)}else if(ot){Dt&&ne&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Qt,st,W.width,W.height);for(let Bt=0;Bt<6;Bt++){te=k[Bt].mipmaps;for(let ee=0;ee<te.length;ee++){let Ee=te[ee];A.format!==si?ft!==null?Dt?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee,0,0,Ee.width,Ee.height,ft,Ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee,st,Ee.width,Ee.height,0,Ee.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee,0,0,Ee.width,Ee.height,ft,V,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee,st,Ee.width,Ee.height,0,ft,V,Ee.data)}}}else{if(te=A.mipmaps,Dt&&ne){te.length>0&&Qt++;let Bt=wt(k[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Qt,st,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Tt){Dt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,k[Bt].width,k[Bt].height,ft,V,k[Bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,st,k[Bt].width,k[Bt].height,0,ft,V,k[Bt].data);for(let ee=0;ee<te.length;ee++){let Ot=te[ee].image[Bt].image;Dt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee+1,0,0,Ot.width,Ot.height,ft,V,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee+1,st,Ot.width,Ot.height,0,ft,V,Ot.data)}}else{Dt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,ft,V,k[Bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,st,ft,V,k[Bt]);for(let ee=0;ee<te.length;ee++){let Ee=te[ee];Dt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee+1,0,0,ft,V,Ee.image[Bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee+1,st,ft,V,Ee.image[Bt])}}}b(A)&&A.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Wt.__version=St.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function Zt(E,A,q,Ct,St,Wt){let qt=r.convert(q.format,q.colorSpace),It=r.convert(q.type),F=S(q.internalFormat,qt,It,q.normalized,q.colorSpace),ot=i.get(A),Tt=i.get(q);if(Tt.__renderTarget=A,!ot.__hasExternalTextures){let k=Math.max(1,A.width>>Wt),W=Math.max(1,A.height>>Wt);St===n.TEXTURE_3D||St===n.TEXTURE_2D_ARRAY?e.texImage3D(St,Wt,F,k,W,A.depth,0,qt,It,null):e.texImage2D(St,Wt,F,k,W,0,qt,It,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),Lt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,St,Tt.__webglTexture,0,Ft(A)):(St===n.TEXTURE_2D||St>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ct,St,Tt.__webglTexture,Wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(E,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,E),A.depthBuffer){let Ct=A.depthTexture,St=Ct&&Ct.isDepthTexture?Ct.type:null,Wt=v(A.stencilBuffer,St),qt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Lt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(A),Wt,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(A),Wt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Wt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,qt,n.RENDERBUFFER,E)}else{let Ct=A.textures;for(let St=0;St<Ct.length;St++){let Wt=Ct[St],qt=r.convert(Wt.format,Wt.colorSpace),It=r.convert(Wt.type),F=S(Wt.internalFormat,qt,It,Wt.normalized,Wt.colorSpace);Lt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(A),F,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(A),F,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,F,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function B(E,A,q){let Ct=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let St=i.get(A.depthTexture);St.__renderTarget=A;let Wt=Ct?A.depthTexture.image[0]:A.depthTexture.image;(!St.__webglTexture||Wt.width!==A.width||Wt.height!==A.height)&&(Wt.width=A.width,Wt.height=A.height,A.depthTexture.needsUpdate=!0),Ct?D(A.depthTexture,0):mt(A.depthTexture,0);let qt=St.__webglTexture,It=Ft(A),F=Ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,ot=A.depthTexture.format===bs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===ps)Lt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,F,qt,0,It):n.framebufferTexture2D(n.FRAMEBUFFER,ot,F,qt,0);else if(A.depthTexture.format===bs)Lt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,F,qt,0,It):n.framebufferTexture2D(n.FRAMEBUFFER,ot,F,qt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(E){let A=i.get(E),q=E.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==E.depthTexture){let Ct=E.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ct){let St=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ct.removeEventListener("dispose",St)};Ct.addEventListener("dispose",St),A.__depthDisposeCallback=St}A.__boundDepthTexture=Ct}if(E.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let Ct=0;Ct<6;Ct++)B(A.__webglFramebuffer[Ct],E,Ct);else E.texture.mipmaps.length>0?B(A.__webglFramebuffer[0],E,0):B(A.__webglFramebuffer,E,0);else if(q){A.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Ct]),A.__webglDepthbuffer[Ct]===void 0)A.__webglDepthbuffer[Ct]=n.createRenderbuffer(),Xt(A.__webglDepthbuffer[Ct],E,!1);else{let St=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=A.__webglDepthbuffer[Ct];n.bindRenderbuffer(n.RENDERBUFFER,Wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,Wt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Xt(A.__webglDepthbuffer,E,!1);else{let St=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,Wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(E,A,q){let Ct=i.get(E);A!==void 0&&Zt(Ct.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&_t(E)}function ht(E){let A=E.texture,q=i.get(E),Ct=i.get(A);E.addEventListener("dispose",G),R(E);let St=E.textures,Wt=E.isWebGLCubeRenderTarget===!0,qt=St.length>1;if(qt||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture()),Ct.__version=A.version,a.memory.textures++),Wt){q.__webglFramebuffer=[];for(let It=0;It<6;It++)if(A.mipmaps.length>0){q.__webglFramebuffer[It]=[];for(let F=0;F<A.mipmaps.length;F++)q.__webglFramebuffer[It][F]=n.createFramebuffer()}else q.__webglFramebuffer[It]=n.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let It=0;It<A.mipmaps.length;It++)q.__webglFramebuffer[It]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(qt)for(let It=0,F=St.length;It<F;It++){let ot=i.get(St[It]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&Lt(E)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let It=0;It<St.length;It++){let F=St[It];q.__webglColorRenderbuffer[It]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[It]);let ot=r.convert(F.format,F.colorSpace),Tt=r.convert(F.type),k=S(F.internalFormat,ot,Tt,F.normalized,F.colorSpace,E.isXRRenderTarget===!0),W=Ft(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,k,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,q.__webglColorRenderbuffer[It])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Xt(q.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Wt){e.bindTexture(n.TEXTURE_CUBE_MAP,Ct.__webglTexture),O(n.TEXTURE_CUBE_MAP,A);for(let It=0;It<6;It++)if(A.mipmaps.length>0)for(let F=0;F<A.mipmaps.length;F++)Zt(q.__webglFramebuffer[It][F],E,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+It,F);else Zt(q.__webglFramebuffer[It],E,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);b(A)?M(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(qt){for(let It=0,F=St.length;It<F;It++){let ot=St[It],Tt=i.get(ot),k=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(k=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,Tt.__webglTexture),O(k,ot),Zt(q.__webglFramebuffer,E,ot,n.COLOR_ATTACHMENT0+It,k,0),b(ot)&&M(k)}e.unbindTexture()}else{let It=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(It=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(It,Ct.__webglTexture),O(It,A),A.mipmaps.length>0)for(let F=0;F<A.mipmaps.length;F++)Zt(q.__webglFramebuffer[F],E,A,n.COLOR_ATTACHMENT0,It,F);else Zt(q.__webglFramebuffer,E,A,n.COLOR_ATTACHMENT0,It,0);b(A)?M(It):A.mipmaps.length>0&&n.texParameteri(It,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&_t(E)}function P(E){let A=E.textures;for(let q=0,Ct=A.length;q<Ct;q++){let St=A[q];if(b(St)&&St.mipmapsAutoUpdate===!0){let Wt=w(E),qt=i.get(St).__webglTexture;e.bindTexture(Wt,qt),M(Wt),e.unbindTexture()}}}let Et=[];function $(E){if(E.samples>0){if(Lt(E)===!1){let A=E.textures,q=E.width,Ct=E.height,St=n.COLOR_BUFFER_BIT,Wt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qt=i.get(E),It=A.length>1;if(It)for(let ot=0;ot<A.length;ot++)e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let ot=0;ot<A.length;ot++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(St|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(St|=n.STENCIL_BUFFER_BIT)),It){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,qt.__webglColorRenderbuffer[ot]);let Tt=i.get(A[ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,q,Ct,0,0,q,Ct,St,n.NEAREST),c===!0&&(Et.length=0,Et.push(n.COLOR_ATTACHMENT0+ot),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Et.push(Wt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),It)for(let ot=0;ot<A.length;ot++){e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,qt.__webglColorRenderbuffer[ot]);let Tt=i.get(A[ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let A=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ft(E){return Math.min(s.maxSamples,E.samples)}function Lt(E){let A=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Kt(E){let A=a.render.frame;f.get(E)!==A&&(f.set(E,A),E.update())}function Ht(E,A){let q=E.colorSpace,Ct=E.format,St=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||q!==qa&&q!==ri&&(je.getTransfer(q)===un?(Ct!==si||St!==Ti)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",q)),A}function wt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Pt,this.resetTextureUnits=pt,this.getTextureUnits=Ut,this.setTextureUnits=rt,this.setTexture2D=mt,this.setTexture2DArray=ct,this.setTexture3D=At,this.setTextureCube=D,this.rebindTextures=kt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=Lt,this.dispose=Z}function ox(n,t){function e(i,s=ri){let r,a=je.getTransfer(s);if(i===Ti)return n.UNSIGNED_BYTE;if(i===Yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qh)return n.BYTE;if(i===Yh)return n.SHORT;if(i===ya)return n.UNSIGNED_SHORT;if(i===qc)return n.INT;if(i===is)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===ui)return n.HALF_FLOAT;if(i===Zh)return n.ALPHA;if(i===$h)return n.RGB;if(i===si)return n.RGBA;if(i===ps)return n.DEPTH_COMPONENT;if(i===bs)return n.DEPTH_STENCIL;if(i===_a)return n.RED;if(i===jc)return n.RED_INTEGER;if(i===mr)return n.RG;if(i===Zc)return n.RG_INTEGER;if(i===$c)return n.RGBA_INTEGER;if(i===po||i===mo||i===go||i===xo)if(a===un)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jc||i===Qc||i===tl||i===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nl||i===il||i===sl||i===rl||i===al||i===vo||i===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nl||i===il)return a===un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sl)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===rl)return r.COMPRESSED_R11_EAC;if(i===al)return r.COMPRESSED_SIGNED_R11_EAC;if(i===vo)return r.COMPRESSED_RG11_EAC;if(i===ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cl||i===ll||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===vl||i===yl||i===_l||i===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cl)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vl)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_l)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===wl||i===Sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bl)return a===un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===Al||i===yo||i===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Yn({vertexShader:cx,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends ms{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new xu,g={},y=e.getContextAttributes(),b=null,M=null,w=[],S=[],v=new ke,T=null,R=null,I=new Pn;I.viewport=new rn;let N=new Pn;N.viewport=new rn;let G=[I,N],z=new Hc,X=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let mt=w[L];return mt===void 0&&(mt=new pa,w[L]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(L){let mt=w[L];return mt===void 0&&(mt=new pa,w[L]=mt),mt.getGripSpace()},this.getHand=function(L){let mt=w[L];return mt===void 0&&(mt=new pa,w[L]=mt),mt.getHandSpace()};function dt(L){let mt=S.indexOf(L.inputSource);if(mt===-1)return;let ct=w[mt];ct!==void 0&&(ct.update(L.inputSource,L.frame,l||a),ct.dispatchEvent({type:L.type,data:L.inputSource}))}function U(){s.removeEventListener("select",dt),s.removeEventListener("selectstart",dt),s.removeEventListener("selectend",dt),s.removeEventListener("squeeze",dt),s.removeEventListener("squeezestart",dt),s.removeEventListener("squeezeend",dt),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",nt);for(let L=0;L<w.length;L++){let mt=S[L];mt!==null&&(S[L]=null,w[L].disconnect(mt))}X=null,Z=null,m.reset();for(let L in g)delete g[L];if(t.setRenderTarget(b),d=null,h=null,u=null,s=null,M=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),R!==null){let L=R.camera;L.fov=R.fov,L.zoom=R.zoom,L.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",dt),s.addEventListener("selectstart",dt),s.addEventListener("selectend",dt),s.addEventListener("squeeze",dt),s.addEventListener("squeezestart",dt),s.addEventListener("squeezeend",dt),s.addEventListener("end",U),s.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,At=null,D=null;y.depth&&(D=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=y.stencil?bs:ps,At=y.stencil?Rr:is);let _={colorFormat:e.RGBA8,depthFormat:D,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(_),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new _i(h.textureWidth,h.textureHeight,{format:si,type:Ti,depthTexture:new zs(h.textureWidth,h.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new _i(d.framebufferWidth,d.framebufferHeight,{format:si,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(L){for(let mt=0;mt<L.removed.length;mt++){let ct=L.removed[mt],At=S.indexOf(ct);At>=0&&(S[At]=null,w[At].disconnect(ct))}for(let mt=0;mt<L.added.length;mt++){let ct=L.added[mt],At=S.indexOf(ct);if(At===-1){for(let _=0;_<w.length;_++)if(_>=S.length){S.push(ct),At=_;break}else if(S[_]===null){S[_]=ct,At=_;break}if(At===-1)break}let D=w[At];D&&D.connect(ct)}}function it(L,mt){mt===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(mt.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let mt=L.near,ct=L.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),z.near=N.near=I.near=mt,z.far=N.far=I.far=ct,(X!==z.near||Z!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),X=z.near,Z=z.far),z.layers.mask=L.layers.mask|6,I.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;let At=L.parent,D=z.cameras;it(z,At);for(let _=0;_<D.length;_++)it(D[_],At);z.projectionMatrix.copy(I.projectionMatrix),z.projectionMatrixInverse.copy(I.projectionMatrixInverse),R===null&&L.isPerspectiveCamera&&(R={camera:L,fov:L.fov,zoom:L.zoom}),pt(L,z,At)};function pt(L,mt,ct){ct===null?L.matrix.copy(mt.matrixWorld):(L.matrix.copy(ct.matrixWorld),L.matrix.invert(),L.matrix.multiply(mt.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(mt.projectionMatrix),L.projectionMatrixInverse.copy(mt.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Tc*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(L){c=L,h!==null&&(h.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(L){return g[L]};let Ut=null;function rt(L,mt){if(f=mt.getViewerPose(l||a),p=mt,f!==null){let ct=f.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let At=!1;ct.length!==z.cameras.length&&(z.cameras.length=0,At=!0);for(let H=0;H<ct.length;H++){let O=ct[H],Q=null;if(d!==null)Q=d.getViewport(O);else{let Nt=u.getViewSubImage(h,O);Q=Nt.viewport,H===0&&(t.setRenderTargetTextures(M,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(M))}let lt=G[H];lt===void 0&&(lt=new Pn,lt.layers.enable(H),lt.viewport=new rn,G[H]=lt),lt.matrix.fromArray(O.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(O.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Q.x,Q.y,Q.width,Q.height),H===0&&(z.matrix.copy(lt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),At===!0&&z.cameras.push(lt)}let D=s.enabledFeatures;if(D&&D.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let H=u.getDepthInformation(ct[0]);H&&H.isValid&&H.texture&&m.init(H,s.renderState)}if(D&&D.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let H=0;H<ct.length;H++){let O=ct[H].camera;if(O){let Q=g[O];Q||(Q=new eo,g[O]=Q);let lt=u.getCameraImage(O);Q.sourceTexture=lt}}}}for(let ct=0;ct<w.length;ct++){let At=S[ct],D=w[ct];At!==null&&D!==void 0&&D.update(At,mt,l||a)}Ut&&Ut(L,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Pt=new Rd;Pt.setAnimationLoop(rt),this.setAnimationLoop=function(L){Ut=L},this.dispose=function(){}}},hx=new Ne,Od=new De;Od.set(-1,0,0,0,1,0,0,0,1);function ux(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,su(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,y,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),b=y.envMap,M=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Od),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fx(n,t,e,i){let s={},r={};function a(y,b){let M=b.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,b){let M=s[y.id];M===void 0&&(p(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let w=b.program;i.updateUBOMapping(y,w);let S=t.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let b=n.createBuffer(),M=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(y){let b=s[y.id],M=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,v=M.length;S<v;S++){let T=M[S];if(Array.isArray(T))for(let R=0,I=T.length;R<I;R++)f(T[R],S,R,w);else f(T,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,b,M,w){if(h(y,b,M,w)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let T=0;for(let R=0;R<v.length;R++){let I=v[R],N=x(I,!0);u(I,y.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function u(y,b,M){typeof y=="number"||typeof y=="boolean"?b[M]=y:y.isMatrix3?(b[M]=y.elements[0],b[M+1]=y.elements[1],b[M+2]=y.elements[2],b[M+3]=0,b[M+4]=y.elements[3],b[M+5]=y.elements[4],b[M+6]=y.elements[5],b[M+7]=0,b[M+8]=y.elements[6],b[M+9]=y.elements[7],b[M+10]=y.elements[8],b[M+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-M),M):y.toArray(b,M)}function h(y,b,M,w){let S=y.value,v=b+"_"+M;if(Array.isArray(S)){w[v]===void 0&&(w[v]=[]);let T=w[v],R=!1;for(let I=0;I<S.length;I++)d(S[I],T,I)===!0&&(R=!0);return R}return d(S,w,v)}function d(y,b,M){if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:ArrayBuffer.isView(y)?b[M]=y.slice():b[M]=y.clone(),!0;{let w=b[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return b[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let b=y.uniforms,M=0,w=16;for(let v=0,T=b.length;v<T;v++){let R=Array.isArray(b[v])?b[v]:[b[v]];for(let I=0,N=R.length;I<N;I++){let G=R[I],z=Array.isArray(G.value)?G.value:[G.value],X=Array.isArray(b[v])||Array.isArray(G.value),Z=M;for(let U=0,nt=z.length;U<nt;U++){let it=z[U],pt=x(it,X),Ut=M%w,rt=Ut%pt.boundary,Pt=Ut+rt;M+=rt,Pt!==0&&w-Pt<pt.storage&&(M+=w-Pt),U===0&&(Z=M),M+=pt.storage}let dt=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new dt((M-Z)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Z}}let S=M%w;return S>0&&(M+=w-S),y.__size=M,y.__cache={},this}function x(y,b){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let b=y.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;function px(){return ws===null&&(ws=new ns(dx,16,16,mr,ui),ws.name="DFG_LUT",ws.minFilter=vn,ws.magFilter=vn,ws.wrapS=us,ws.wrapT=us,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var Ll=class{constructor(t={}){let{canvas:e=td(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ti}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([$c,Zc,jc]),g=new Set([Ti,is,ya,Rr,Yc,Kc]),y=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,v=[],T=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,G=null,z=null,X=null,Z=null;this._outputColorSpace=qn;let dt=0,U=0,nt=null,it=-1,pt=null,Ut=new rn,rt=new rn,Pt=null,L=new Yt(0),mt=0,ct=e.width,At=e.height,D=1,_=null,K=null,H=new rn(0,0,ct,At),O=new rn(0,0,ct,At),Q=!1,lt=new vs,Nt=new Rc,zt=!1,Gt=!1,Zt=new Ne,Xt=new et,B=new rn,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function ht(){return nt===null?D:1}let P=i;function Et(C,J){return e.getContext(C,J)}let $,Ft,Lt,Kt,Ht,wt,E,A,q,Ct,St,Wt,qt,It,F,ot,Tt,k,W,ft,V,st,Dt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),P===null){let J="webgl2";if(P=Et(J,C),P===null)throw Et(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(C){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Pe("WebGLRenderer: "+C.message),C}function ne(){$=new Tg(P),$.init(),V=new ox(P,$),Ft=new pg(P,$,t,V),Lt=new rx(P,$),Ft.reversedDepthBuffer&&h&&Lt.buffers.depth.setReversed(!0),z=P.createFramebuffer(),X=P.createFramebuffer(),Z=P.createFramebuffer(),Kt=new Cg(P),Ht=new X2,wt=new ax(P,$,Lt,Ht,Ft,V,Kt),E=new Sg(I),A=new E0(P),st=new fg(P,A),q=new Ag(P,A,Kt,st),Ct=new Ig(P,q,A,st,Kt),k=new Rg(P,Ft,wt),F=new mg(Ht),St=new W2(I,E,$,Ft,st,F),Wt=new ux(I,Ht),qt=new Y2,It=new Q2($),Tt=new ug(I,E,Lt,Ct,p,c),ot=new sx(I,Ct,Ft),Dt=new fx(P,Kt,Ft,Lt),W=new dg(P,$,Kt),ft=new Eg(P,$,Kt),Kt.programs=St.programs,I.capabilities=Ft,I.extensions=$,I.properties=Ht,I.renderLists=qt,I.shadowMap=ot,I.state=Lt,I.info=Kt}x!==Ti&&(R=new kg(x,e.width,e.height,o,s,r));let bt=new vu(I,P);this.xr=bt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=$.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=$.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(C){C===void 0||C===D||(D=C,this.setSize(ct,At,!1))},this.getSize=function(C){return C.set(ct,At)},this.setSize=function(C,J,yt=!0){if(bt.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=C,At=J,e.width=Math.floor(C*D),e.height=Math.floor(J*D),yt===!0&&(e.style.width=C+"px",e.style.height=J+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(ct*D,At*D).floor()},this.setDrawingBufferSize=function(C,J,yt){ct=C,At=J,D=yt,e.width=Math.floor(C*yt),e.height=Math.floor(J*yt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,J)},this.setEffects=function(C){if(x===Ti){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let J=0;J<C.length;J++)if(C[J].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Ut)},this.getViewport=function(C){return C.copy(H)},this.setViewport=function(C,J,yt,gt){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,J,yt,gt),Lt.viewport(Ut.copy(H).multiplyScalar(ht()).round())},this.getScissor=function(C){return C.copy(O)},this.setScissor=function(C,J,yt,gt){C.isVector4?O.set(C.x,C.y,C.z,C.w):O.set(C,J,yt,gt),Lt.scissor(rt.copy(O).multiplyScalar(ht()).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(C){Lt.setScissorTest(Q=C)},this.setOpaqueSort=function(C){_=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,yt=!0){let gt=0;if(C){let xt=!1;if(nt!==null){let re=nt.texture.format;xt=m.has(re)}if(xt){let re=nt.texture.type,ye=g.has(re),oe=Tt.getClearColor(),fe=Tt.getClearAlpha(),Ce=oe.r,Ie=oe.g,Ge=oe.b;ye?(y[0]=Ce,y[1]=Ie,y[2]=Ge,y[3]=fe,P.clearBufferuiv(P.COLOR,0,y)):(b[0]=Ce,b[1]=Ie,b[2]=Ge,b[3]=fe,P.clearBufferiv(P.COLOR,0,b))}else gt|=P.COLOR_BUFFER_BIT}J&&(gt|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),yt&&(gt|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),gt!==0&&P.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),G=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),R!==null&&R.dispose(),Tt.dispose(),qt.dispose(),It.dispose(),wt.dispose(),Ht.dispose(),E.dispose(),Ct.dispose(),q.dispose(),st.dispose(),Dt.dispose(),St.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",ue),bt.removeEventListener("sessionend",He),tn.stop()};function Qt(C){C.preventDefault(),nu("WebGLRenderer: Context Lost."),N=!0}function te(){nu("WebGLRenderer: Context Restored."),N=!1;let C=Kt.autoReset,J=ot.enabled,yt=ot.autoUpdate,gt=ot.needsUpdate,xt=ot.type;ne(),Kt.autoReset=C,ot.enabled=J,ot.autoUpdate=yt,ot.needsUpdate=gt,ot.type=xt}function Bt(C){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ee(C){let J=C.target;J.removeEventListener("dispose",ee),Ee(J)}function Ee(C){Ot(C),Ht.remove(C)}function Ot(C){let J=Ht.get(C).programs;J!==void 0&&(J.forEach(function(yt){St.releaseProgram(yt)}),(C.isShaderMaterial||C.isNodeMaterial)&&St.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,yt,gt,xt,re){J===null&&(J=_t);let ye=xt.isMesh&&xt.matrixWorld.determinantAffine()<0,oe=ji(C,J,yt,gt,xt);Lt.setMaterial(gt,ye);let fe=yt.index,Ce=1;if(gt.wireframe===!0){if(fe=q.getWireframeAttribute(yt),fe===void 0)return;Ce=2}let Ie=yt.drawRange,Ge=yt.attributes.position,Me=Ie.start*Ce,Fe=(Ie.start+Ie.count)*Ce;re!==null&&(Me=Math.max(Me,re.start*Ce),Fe=Math.min(Fe,(re.start+re.count)*Ce)),fe!==null?(Me=Math.max(Me,0),Fe=Math.min(Fe,fe.count)):Ge!=null&&(Me=Math.max(Me,0),Fe=Math.min(Fe,Ge.count));let bn=Fe-Me;if(bn<0||bn===1/0)return;st.setup(xt,gt,oe,yt,fe);let cn,ln=W;if(fe!==null&&(cn=A.get(fe),ln=ft,ln.setIndex(cn)),xt.isMesh)gt.wireframe===!0?(Lt.setLineWidth(gt.wireframeLinewidth*ht()),ln.setMode(P.LINES)):ln.setMode(P.TRIANGLES);else if(xt.isLine){let ti=gt.linewidth;ti===void 0&&(ti=1),Lt.setLineWidth(ti*ht()),xt.isLineSegments?ln.setMode(P.LINES):xt.isLineLoop?ln.setMode(P.LINE_LOOP):ln.setMode(P.LINE_STRIP)}else xt.isPoints?ln.setMode(P.POINTS):xt.isSprite&&ln.setMode(P.TRIANGLES);if(xt.isBatchedMesh)if($.get("WEBGL_multi_draw"))ln.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let ti=xt._multiDrawStarts,_e=xt._multiDrawCounts,ci=xt._multiDrawCount,en=fe?A.get(fe).bytesPerElement:1,Rs=Ht.get(gt).currentProgram.getUniforms();for(let ei=0;ei<ci;ei++)Rs.setValue(P,"_gl_DrawID",ei),ln.render(ti[ei]/en,_e[ei])}else if(xt.isInstancedMesh)ln.renderInstances(Me,bn,xt.count);else if(yt.isInstancedBufferGeometry){let ti=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,_e=Math.min(yt.instanceCount,ti);ln.renderInstances(Me,bn,_e)}else ln.render(Me,bn)};function se(C,J,yt,gt){G!==null&&C.isNodeMaterial&&G.setObject(gt,C),zt===!0&&F.setState(C,yt,!1),C.transparent===!0&&C.side===Ye&&C.forceSinglePass===!1?(C.side=hi,C.needsUpdate=!0,Nn(C,J,gt),C.side=hr,C.needsUpdate=!0,Nn(C,J,gt),C.side=Ye):Nn(C,J,gt)}this.compile=function(C,J,yt=null){yt===null&&(yt=C),G!==null&&G.renderStart(C,J,yt),S=It.get(yt),S.init(J),T.push(S),yt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(J.layers)&&(S.pushLight(xt),xt.castShadow&&S.pushShadow(xt))}),C!==yt&&C.traverseVisible(function(xt){xt.isLight&&xt.layers.test(J.layers)&&(S.pushLight(xt),xt.castShadow&&S.pushShadow(xt))}),S.setupLights(),G!==null&&G.updateLights(S.state.lightsArray),Gt=this.localClippingEnabled,zt=F.init(this.clippingPlanes,Gt),zt===!0&&F.setGlobalState(this.clippingPlanes,J),G!==null&&ot.render(S.state.shadowsArray,yt,J);let gt=new Set;return C.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let re=xt.material;if(re)if(Array.isArray(re))for(let ye=0;ye<re.length;ye++){let oe=re[ye];se(oe,yt,J,xt),gt.add(oe)}else se(re,yt,J,xt),gt.add(re)}),S=T.pop(),G!==null&&G.renderEnd(),gt},this.compileAsync=function(C,J,yt=null){let gt=this.compile(C,J,yt);return new Promise(xt=>{function re(){if(gt.forEach(function(ye){let fe=Ht.get(ye).currentProgram;(fe===void 0||fe.isReady())&&gt.delete(ye)}),gt.size===0){xt(C);return}setTimeout(re,10)}$.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let ie=null;function be(C){ie&&ie(C)}function ue(){tn.stop()}function He(){tn.start()}let tn=new Rd;tn.setAnimationLoop(be),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(C){ie=C,bt.setAnimationLoop(C),C===null?tn.stop():tn.start()},bt.addEventListener("sessionstart",ue),bt.addEventListener("sessionend",He),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(C,J);let yt=bt.enabled===!0&&bt.isPresenting===!0,gt=R!==null&&(nt===null||yt)&&R.begin(I,nt);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(J),J=bt.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,J,nt),S=It.get(C,T.length),S.init(J),S.state.textureUnits=wt.getTextureUnits(),T.push(S),Zt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Nt.setFromArrayCamera(J):lt.setFromProjectionMatrix(Zt,zi,J.reversedDepth),Gt=this.localClippingEnabled,zt=F.init(this.clippingPlanes,Gt),w=qt.get(C,v.length),w.init(),v.push(w),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let ye=I.xr.getDepthSensingMesh();ye!==null&&xn(ye,J,-1/0,I.sortObjects)}xn(C,J,0,I.sortObjects),w.finish(),G!==null&&G.updateLights(S.state.lightsArray),I.sortObjects===!0&&w.sort(_,K),kt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,kt&&Tt.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),zt===!0&&F.beginShadows();let xt=S.state.shadowsArray;if(ot.render(xt,C,J),zt===!0&&F.endShadows(),(gt&&R.hasRenderPass())===!1){let ye=w.opaque,oe=w.transmissive;if(S.setupLights(),J.isArrayCamera){let fe=J.cameras;if(oe.length>0)for(let Ce=0,Ie=fe.length;Ce<Ie;Ce++){let Ge=fe[Ce];me(ye,oe,C,Ge)}kt&&Tt.render(C);for(let Ce=0,Ie=fe.length;Ce<Ie;Ce++){let Ge=fe[Ce];jn(w,C,Ge,Ge.viewport)}}else oe.length>0&&me(ye,oe,C,J),kt&&Tt.render(C),jn(w,C,J)}nt!==null&&U===0&&(wt.updateMultisampleRenderTarget(nt),wt.updateRenderTargetMipmap(nt)),gt&&R.end(I),C.isScene===!0&&C.onAfterRender(I,C,J),st.resetDefaultState(),it=-1,pt=null,T.pop(),T.length>0?(S=T[T.length-1],wt.setTextureUnits(S.state.textureUnits),zt===!0&&F.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,G!==null&&G.renderEnd()};function xn(C,J,yt,gt){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)yt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let ye=J.isArrayCamera?Nt:lt;if(!C.frustumCulled||C.intersectsFrustum(ye)){gt&&B.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Zt);let oe=Ct.update(C),fe=C.material;fe.visible&&w.push(C,oe,fe,yt,B.z,null,J)}}else if(C.isMesh||C.isLine||C.isPoints){let ye=J.isArrayCamera?Nt:lt;if(!C.frustumCulled||C.intersectsFrustum(ye)){let oe=Ct.update(C),fe=C.material;if(gt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),B.copy(C.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),B.copy(oe.boundingSphere.center)),B.applyMatrix4(C.matrixWorld).applyMatrix4(Zt)),Array.isArray(fe)){let Ce=oe.groups;for(let Ie=0,Ge=Ce.length;Ie<Ge;Ie++){let Me=Ce[Ie],Fe=fe[Me.materialIndex];Fe&&Fe.visible&&w.push(C,oe,Fe,yt,B.z,Me,J)}}else fe.visible&&w.push(C,oe,fe,yt,B.z,null,J)}}}let re=C.children;for(let ye=0,oe=re.length;ye<oe;ye++)xn(re[ye],J,yt,gt)}function jn(C,J,yt,gt){let{opaque:xt,transmissive:re,transparent:ye}=C;S.setupLightsView(yt),zt===!0&&F.setGlobalState(I.clippingPlanes,yt),gt&&Lt.viewport(Ut.copy(gt)),xt.length>0&&Ei(xt,J,yt),re.length>0&&Ei(re,J,yt),ye.length>0&&Ei(ye,J,yt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function me(C,J,yt,gt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[gt.id]===void 0){let Me=$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[gt.id]=new _i(1,1,{generateMipmaps:!0,type:Me?ui:Ti,minFilter:zn,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let re=S.state.transmissionRenderTarget[gt.id],ye=gt.viewport||Ut;re.setSize(ye.z*I.transmissionResolutionScale,ye.w*I.transmissionResolutionScale);let oe=I.getRenderTarget(),fe=I.getActiveCubeFace(),Ce=I.getActiveMipmapLevel();I.setRenderTarget(re),I.getClearColor(L),mt=I.getClearAlpha(),mt<1&&I.setClearColor(16777215,.5),I.clear(),kt&&Tt.render(yt);let Ie=I.toneMapping;I.toneMapping=Ms;let Ge=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),S.setupLightsView(gt),zt===!0&&F.setGlobalState(I.clippingPlanes,gt),Ei(C,yt,gt),wt.updateMultisampleRenderTarget(re),wt.updateRenderTargetMipmap(re),$.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Fe=0,bn=J.length;Fe<bn;Fe++){let cn=J[Fe],{object:ln,geometry:ti,material:_e,group:ci}=cn;if(_e.side===Ye&&ln.layers.test(gt.layers)){let en=_e.side;_e.side=hi,_e.needsUpdate=!0,Hn(ln,yt,gt,ti,_e,ci),_e.side=en,_e.needsUpdate=!0,Me=!0}}Me===!0&&(wt.updateMultisampleRenderTarget(re),wt.updateRenderTargetMipmap(re))}I.setRenderTarget(oe,fe,Ce),I.setClearColor(L,mt),Ge!==void 0&&(gt.viewport=Ge),I.toneMapping=Ie}function Ei(C,J,yt){let gt=J.isScene===!0?J.overrideMaterial:null;for(let xt=0,re=C.length;xt<re;xt++){let ye=C[xt],{object:oe,geometry:fe,group:Ce}=ye,Ie=ye.material;Ie.allowOverride===!0&&gt!==null&&(Ie=gt),oe.layers.test(yt.layers)&&Hn(oe,J,yt,fe,Ie,Ce)}}function Hn(C,J,yt,gt,xt,re){G!==null&&xt.isNodeMaterial&&G.setObject(C,xt),C.onBeforeRender(I,J,yt,gt,xt,re),C.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),xt.onBeforeRender(I,J,yt,gt,C,re),xt.transparent===!0&&xt.side===Ye&&xt.forceSinglePass===!1?(xt.side=hi,xt.needsUpdate=!0,I.renderBufferDirect(yt,J,gt,xt,C,re),xt.side=hr,xt.needsUpdate=!0,I.renderBufferDirect(yt,J,gt,xt,C,re),xt.side=Ye):I.renderBufferDirect(yt,J,gt,xt,C,re),C.onAfterRender(I,J,yt,gt,xt,re)}function Rt(C){let J=0;for(let yt of C)yt.texture!==null&&J++;return J}function Nn(C,J,yt){J.isScene!==!0&&(J=_t);let gt=Ht.get(C),xt=S.state.lights,re=S.state.shadowsArray,ye=xt.state.version,oe=St.getParameters(C,xt.state,re,J,yt,S.state.lightProbeGridArray),fe=St.getProgramCacheKey(oe),Ce=gt.programs;gt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?J.environment:null,gt.fog=J.fog;let Ie=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;gt.envMap=E.get(C.envMap||gt.environment,Ie),gt.envMapRotation=gt.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,Ce===void 0&&(C.addEventListener("dispose",ee),Ce=new Map,gt.programs=Ce,gt.programVariants=new Map);let Ge=Ce.get(fe);if(Ge!==void 0){if(gt.currentProgram===Ge&&gt.lightsStateVersion===ye)return pi(C,oe),Ge}else oe.uniforms=St.getUniforms(C),G!==null&&C.isNodeMaterial&&G.build(C,yt,oe),C.onBeforeCompile(oe,I),Ge=St.acquireProgram(oe,fe),Ce.set(fe,Ge),gt.uniforms=oe.uniforms;let Me=gt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Me.clippingPlanes=F.uniform),pi(C,oe),gt.needsLights=Js(C),gt.lightsStateVersion=ye,gt.needsLights&&(Me.ambientLightColor.value=xt.state.ambient,Me.sunLights.value=xt.state.sun,Me.sunLightShadows.value=xt.state.sunShadow,Me.directionalLights.value=xt.state.directional,Me.directionalLightShadows.value=xt.state.directionalShadow,Me.spotLights.value=xt.state.spot,Me.spotLightShadows.value=xt.state.spotShadow,Me.rectAreaLights.value=xt.state.rectArea,Me.ltc_1.value=xt.state.rectAreaLTC1,Me.ltc_2.value=xt.state.rectAreaLTC2,Me.pointLights.value=xt.state.point,Me.pointLightShadows.value=xt.state.pointShadow,Me.hemisphereLights.value=xt.state.hemi,Me.sunShadowMatrix.value=xt.state.sunShadowMatrix,Me.sunShadowCascade.value=xt.state.sunShadowCascade,Me.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,Me.spotLightMatrix.value=xt.state.spotLightMatrix,Me.spotLightMap.value=xt.state.spotLightMap,Me.pointShadowMatrix.value=xt.state.pointShadowMatrix),gt.numLightProbeGrids=Rt(S.state.lightProbeGridArray),gt.currentProgram=Ge,gt.uniformsList=null,Ge}function Si(C,J,yt,gt,xt){let re=Ht.get(C),ye=re.currentProgram.id+","+gt+","+xt,oe=re.programVariants.get(ye);return oe===void 0?(oe=Nn(C,J,yt),re.programVariants.set(ye,oe)):(re.currentProgram=oe,re.uniformsList=null,re.outputColorSpace=gt,re.toneMapping=xt),oe}function Wn(C){if(C.uniformsList===null){let J=C.currentProgram.getUniforms();C.uniformsList=ba.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function pi(C,J){let yt=Ht.get(C);yt.outputColorSpace=J.outputColorSpace,yt.batching=J.batching,yt.batchingColor=J.batchingColor,yt.instancing=J.instancing,yt.instancingColor=J.instancingColor,yt.instancingMorph=J.instancingMorph,yt.skinning=J.skinning,yt.morphTargets=J.morphTargets,yt.morphNormals=J.morphNormals,yt.morphColors=J.morphColors,yt.morphTargetsCount=J.morphTargetsCount,yt.numClippingPlanes=J.numClippingPlanes,yt.numIntersection=J.numClipIntersection,yt.vertexAlphas=J.vertexAlphas,yt.vertexTangents=J.vertexTangents,yt.toneMapping=J.toneMapping}function ji(C,J,yt,gt,xt){J.isScene!==!0&&(J=_t),wt.resetTextureUnits();let re=J.fog,ye=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial?J.environment:null,oe=nt===null?I.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:je.workingColorSpace,fe=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial&&!gt.envMap||gt.isMeshPhongMaterial&&!gt.envMap,Ce=E.get(gt.envMap||ye,fe),Ie=gt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,Ge=!!yt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),Me=!!yt.morphAttributes.position,Fe=!!yt.morphAttributes.normal,bn=!!yt.morphAttributes.color,cn=Ms;gt.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(cn=I.toneMapping);let ln=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,ti=ln!==void 0?ln.length:0,_e=Ht.get(gt),ci=S.state.lights;if(zt===!0&&(Gt===!0||C!==pt)){let at=C===pt&&gt.id===it;F.setState(gt,C,at)}let en=!1,Rs=!1;gt.version===_e.__version?_e.needsLights&&_e.lightsStateVersion!==ci.state.version||xt.isBatchedMesh&&_e.batching===!1||!xt.isBatchedMesh&&_e.batching===!0||xt.isBatchedMesh&&_e.batchingColor===!0&&xt._colorsTexture===null||xt.isBatchedMesh&&_e.batchingColor===!1&&xt._colorsTexture!==null||xt.isInstancedMesh&&_e.instancing===!1||!xt.isInstancedMesh&&_e.instancing===!0||xt.isSkinnedMesh&&_e.skinning===!1||!xt.isSkinnedMesh&&_e.skinning===!0||xt.isInstancedMesh&&_e.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&_e.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&_e.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&_e.instancingMorph===!1&&xt.morphTexture!==null||_e.envMap!==Ce||gt.fog===!0&&_e.fog!==re||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==F.numPlanes||_e.numIntersection!==F.numIntersection)||_e.vertexAlphas!==Ie||_e.vertexTangents!==Ge||_e.morphTargets!==Me||_e.morphNormals!==Fe||_e.morphColors!==bn||_e.morphTargetsCount!==ti||_e.numLightProbeGrids!==Rt(S.state.lightProbeGridArray)?en=!0:(_e.outputColorSpace!==oe||_e.toneMapping!==cn)&&(Rs=!0):(en=!0,_e.__version=gt.version);let ei=_e.currentProgram;(en===!0||Rs===!0)&&(ei=Rs===!0?Si(gt,J,xt,oe,cn):Nn(gt,J,xt),G&&gt.isNodeMaterial&&G.onUpdateProgram(gt,ei,_e));let Qs=!1,os=!1,cs=!1,Ke=ei.getUniforms(),Y=_e.uniforms;if(Lt.useProgram(ei.program)&&(Qs=!0,os=!0,cs=!0),gt.id!==it&&(it=gt.id,os=!0),Qs||pt!==C){Lt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ke.setValue(P,"projectionMatrix",C.projectionMatrix),Ke.setValue(P,"viewMatrix",C.matrixWorldInverse);let ut=Ke.map.cameraPosition;ut!==void 0&&ut.setValue(P,Xt.setFromMatrixPosition(C.matrixWorld)),Ft.logarithmicDepthBuffer&&Ke.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&Ke.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),pt!==C&&(pt=C,os=!0,cs=!0)}if(_e.needsLights&&(ci.state.sunShadowMap.length>0&&Ke.setValue(P,"sunShadowMap",ci.state.sunShadowMap,wt),ci.state.directionalShadowMap.length>0&&Ke.setValue(P,"directionalShadowMap",ci.state.directionalShadowMap,wt),ci.state.spotShadowMap.length>0&&Ke.setValue(P,"spotShadowMap",ci.state.spotShadowMap,wt),ci.state.pointShadowMap.length>0&&Ke.setValue(P,"pointShadowMap",ci.state.pointShadowMap,wt)),xt.isSkinnedMesh){Ke.setOptional(P,xt,"bindMatrix"),Ke.setOptional(P,xt,"bindMatrixInverse");let at=xt.skeleton;at&&(at.boneTexture===null&&at.computeBoneTexture(),Ke.setValue(P,"boneTexture",at.boneTexture,wt))}xt.isBatchedMesh&&(Ke.setOptional(P,xt,"batchingTexture"),Ke.setValue(P,"batchingTexture",xt._matricesTexture,wt),Ke.setOptional(P,xt,"batchingIdTexture"),Ke.setValue(P,"batchingIdTexture",xt._indirectTexture,wt),Ke.setOptional(P,xt,"batchingColorTexture"),xt._colorsTexture!==null&&Ke.setValue(P,"batchingColorTexture",xt._colorsTexture,wt));let tt=yt.morphAttributes;if((tt.position!==void 0||tt.normal!==void 0||tt.color!==void 0)&&k.update(xt,yt,ei),(os||_e.receiveShadow!==xt.receiveShadow)&&(_e.receiveShadow=xt.receiveShadow,Ke.setValue(P,"receiveShadow",xt.receiveShadow)),(gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial)&&gt.envMap===null&&J.environment!==null&&(Y.envMapIntensity.value=J.environmentIntensity),Y.dfgLUT!==void 0&&(Y.dfgLUT.value=px()),os){if(Ke.setValue(P,"toneMappingExposure",I.toneMappingExposure),_e.needsLights&&$s(Y,cs),re&&gt.fog===!0&&Wt.refreshFogUniforms(Y,re),Wt.refreshMaterialUniforms(Y,gt,D,At,S.state.transmissionRenderTarget[C.id]),_e.needsLights&&_e.numLightProbeGrids>0){let at=M,ut=0;for(let vt of S.state.lightProbeGridArray)vt.texture!==null&&(at.textures[ut]=vt.texture,at.min[ut]=vt.boundingBox.min,at.max[ut]=vt.boundingBox.max,at.resolution[ut]=vt.resolution,at.intensity[ut]=vt.intensity,ut++);for(let vt in at)at[vt].length=ut;Y.probesSH.value=at.textures,Y.probesMin.value=at.min,Y.probesMax.value=at.max,Y.probesResolution.value=at.resolution,Y.probesIntensity.value=at.intensity}ba.upload(P,Wn(_e),Y,wt)}if(gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(ba.upload(P,Wn(_e),Y,wt),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&Ke.setValue(P,"center",xt.center),Ke.setValue(P,"modelViewMatrix",xt.modelViewMatrix),Ke.setValue(P,"normalMatrix",xt.normalMatrix),Ke.setValue(P,"modelMatrix",xt.matrixWorld),gt.uniformsGroups!==void 0){let at=gt.uniformsGroups;for(let ut=0,vt=at.length;ut<vt;ut++){let Mt=at[ut];Dt.update(Mt,ei),Dt.bind(Mt,ei)}}return ei}function $s(C,J){C.ambientLightColor.needsUpdate=J,C.sunLights.needsUpdate=J,C.sunLightShadows.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function Js(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return dt},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(C,J,yt){let gt=Ht.get(C);gt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),Ht.get(C.texture).__webglTexture=J,Ht.get(C.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:yt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){let yt=Ht.get(C);yt.__webglFramebuffer=J,yt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(C,J=0,yt=0){nt=C,dt=J,U=yt;let gt=null,xt=!1,re=!1;if(C){let oe=Ht.get(C);if(oe.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(P.FRAMEBUFFER,oe.__webglFramebuffer),Ut.copy(C.viewport),rt.copy(C.scissor),Pt=C.scissorTest,Lt.viewport(Ut),Lt.scissor(rt),Lt.setScissorTest(Pt),it=-1;return}else if(oe.__webglFramebuffer===void 0)wt.setupRenderTarget(C);else if(oe.__hasExternalTextures)wt.rebindTextures(C,Ht.get(C.texture).__webglTexture,Ht.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ie=C.depthTexture;if(oe.__boundDepthTexture!==Ie){if(Ie!==null&&Ht.has(Ie)&&(C.width!==Ie.image.width||C.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(C)}}let fe=C.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(re=!0);let Ce=Ht.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ce[J])?gt=Ce[J][yt]:gt=Ce[J],xt=!0):C.samples>0&&wt.useMultisampledRTT(C)===!1?gt=Ht.get(C).__webglMultisampledFramebuffer:Array.isArray(Ce)?gt=Ce[yt]:gt=Ce,Ut.copy(C.viewport),rt.copy(C.scissor),Pt=C.scissorTest}else Ut.copy(H).multiplyScalar(D).round(),rt.copy(O).multiplyScalar(D).round(),Pt=Q;if(yt!==0&&(gt=z),Lt.bindFramebuffer(P.FRAMEBUFFER,gt)&&Lt.drawBuffers(C,gt),Lt.viewport(Ut),Lt.scissor(rt),Lt.setScissorTest(Pt),xt){let oe=Ht.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+J,oe.__webglTexture,yt)}else if(re){let oe=J;for(let fe=0;fe<C.textures.length;fe++){let Ce=Ht.get(C.textures[fe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+fe,Ce.__webglTexture,yt,oe)}}else if(C!==null&&yt!==0){let oe=Ht.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,oe.__webglTexture,yt)}it=-1};function Cs(C){let J=Ht.get(C);return(J.__readFormat!==C.format||J.__readType!==C.type)&&(J.__readFormat=C.format,J.__readType=C.type,J.__formatReadable=Ft.textureFormatReadable(C.format),J.__typeReadable=Ft.textureTypeReadable(C.type)),J}this.readRenderTargetPixels=function(C,J,yt,gt,xt,re,ye,oe=0){if(!(C&&C.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=Ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(fe=fe[ye]),Array.isArray(fe)&&(fe=fe[0]),fe){let Ce=Lt.getBoundFramebuffer(P.READ_FRAMEBUFFER);Lt.bindFramebuffer(P.READ_FRAMEBUFFER,fe);try{let Ie=C.textures[oe],Ge=Ie.format,Me=Ie.type;C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+oe);let Fe=Cs(Ie);if(Fe.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-gt&&yt>=0&&yt<=C.height-xt&&P.readPixels(J,yt,gt,xt,V.convert(Ge),V.convert(Me),re)}finally{Lt.bindFramebuffer(P.READ_FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(C,J,yt,gt,xt,re,ye,oe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=Ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(fe=fe[ye]),Array.isArray(fe)&&(fe=fe[0]),fe)if(J>=0&&J<=C.width-gt&&yt>=0&&yt<=C.height-xt){let Ce=Lt.getBoundFramebuffer(P.READ_FRAMEBUFFER);Lt.bindFramebuffer(P.READ_FRAMEBUFFER,fe);let Ie=C.textures[oe],Ge=Ie.format,Me=Ie.type;C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+oe);let Fe=Cs(Ie);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bn=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,bn),P.bufferData(P.PIXEL_PACK_BUFFER,re.byteLength,P.STREAM_READ),P.readPixels(J,yt,gt,xt,V.convert(Ge),V.convert(Me),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),Lt.bindFramebuffer(P.READ_FRAMEBUFFER,Ce);let cn=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await nd(P,cn,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,bn),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,re),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(bn),P.deleteSync(cn),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,yt=0){let gt=Math.pow(2,-yt),xt=Math.floor(C.image.width*gt),re=Math.floor(C.image.height*gt),ye=J!==null?J.x:0,oe=J!==null?J.y:0;wt.setTexture2D(C,0),Lt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,yt,0,0,ye,oe,xt,re),Lt.unbindTexture()},this.copyTextureToTexture=function(C,J,yt=null,gt=null,xt=0,re=0){let ye,oe,fe,Ce,Ie,Ge,Me,Fe,bn,cn=C.isCompressedTexture?C.mipmaps[re]:C.image;if(yt!==null)ye=yt.max.x-yt.min.x,oe=yt.max.y-yt.min.y,fe=yt.isBox3?yt.max.z-yt.min.z:1,Ce=yt.min.x,Ie=yt.min.y,Ge=yt.isBox3?yt.min.z:0;else{let Ke=Math.pow(2,-xt);ye=Math.floor(C.width*Ke),oe=Math.floor(C.height*Ke),C.isDataArrayTexture?fe=cn.depth:C.isData3DTexture?fe=Math.floor(cn.depth*Ke):fe=1,Ce=0,Ie=0,Ge=0}gt!==null?(Me=gt.x,Fe=gt.y,bn=gt.z):(Me=0,Fe=0,bn=0);let ln=V.convert(J.format),ti=V.convert(J.type),_e;J.isData3DTexture?(wt.setTexture3D(J,0),_e=P.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(wt.setTexture2DArray(J,0),_e=P.TEXTURE_2D_ARRAY):(wt.setTexture2D(J,0),_e=P.TEXTURE_2D),Lt.activeTexture(P.TEXTURE0),Lt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,J.flipY),Lt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Lt.pixelStorei(P.UNPACK_ALIGNMENT,J.unpackAlignment);let ci=Lt.getParameter(P.UNPACK_ROW_LENGTH),en=Lt.getParameter(P.UNPACK_IMAGE_HEIGHT),Rs=Lt.getParameter(P.UNPACK_SKIP_PIXELS),ei=Lt.getParameter(P.UNPACK_SKIP_ROWS),Qs=Lt.getParameter(P.UNPACK_SKIP_IMAGES);Lt.pixelStorei(P.UNPACK_ROW_LENGTH,cn.width),Lt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,cn.height),Lt.pixelStorei(P.UNPACK_SKIP_PIXELS,Ce),Lt.pixelStorei(P.UNPACK_SKIP_ROWS,Ie),Lt.pixelStorei(P.UNPACK_SKIP_IMAGES,Ge);let os=C.isDataArrayTexture||C.isData3DTexture,cs=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){let Ke=Ht.get(C),Y=Ht.get(J),tt=Ht.get(Ke.__renderTarget),at=Ht.get(Y.__renderTarget);Lt.bindFramebuffer(P.READ_FRAMEBUFFER,tt.__webglFramebuffer),Lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let ut=0;ut<fe;ut++)os&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ht.get(C).__webglTexture,xt,Ge+ut),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ht.get(J).__webglTexture,re,bn+ut)),P.blitFramebuffer(Ce,Ie,Ce+ye,Ie+oe,Me,Fe,Me+ye,Fe+oe,P.DEPTH_BUFFER_BIT,P.NEAREST);Lt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(xt!==0||C.isRenderTargetTexture||Ht.has(C)){let Ke=Ht.get(C),Y=Ht.get(J);Lt.bindFramebuffer(P.READ_FRAMEBUFFER,X),Lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Z);for(let tt=0;tt<fe;tt++)os?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ke.__webglTexture,xt,Ge+tt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ke.__webglTexture,xt),cs?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Y.__webglTexture,re,bn+tt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Y.__webglTexture,re),xt!==0?P.blitFramebuffer(Ce,Ie,Ce+ye,Ie+oe,Me,Fe,Me+ye,Fe+oe,P.COLOR_BUFFER_BIT,P.NEAREST):cs?P.copyTexSubImage3D(_e,re,Me,Fe,bn+tt,Ce,Ie,ye,oe):P.copyTexSubImage2D(_e,re,Me,Fe,Ce,Ie,ye,oe);Lt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else cs?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(_e,re,Me,Fe,bn,ye,oe,fe,ln,ti,cn.data):J.isCompressedArrayTexture?P.compressedTexSubImage3D(_e,re,Me,Fe,bn,cn.width,cn.height,fe,ln,cn.data):P.texSubImage3D(_e,re,Me,Fe,bn,ye,oe,fe,ln,ti,cn):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,re,Me,Fe,ye,oe,ln,ti,cn.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,re,Me,Fe,cn.width,cn.height,ln,cn.data):P.texSubImage2D(P.TEXTURE_2D,re,Me,Fe,ye,oe,ln,ti,cn);Lt.pixelStorei(P.UNPACK_ROW_LENGTH,ci),Lt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,en),Lt.pixelStorei(P.UNPACK_SKIP_PIXELS,Rs),Lt.pixelStorei(P.UNPACK_SKIP_ROWS,ei),Lt.pixelStorei(P.UNPACK_SKIP_IMAGES,Qs),re===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&P.generateMipmap(_e),Lt.unbindTexture()},this.initRenderTarget=function(C){Ht.get(C).__webglFramebuffer===void 0&&wt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?wt.setTextureCube(C,0):C.isData3DTexture?wt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?wt.setTexture2DArray(C,0):wt.setTexture2D(C,0),Lt.unbindTexture()},this.resetState=function(){dt=0,U=0,nt=null,Lt.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=je._getDrawingBufferColorSpace(t),e.unpackColorSpace=je._getUnpackColorSpace()}};var kr=["duz","ahsap","kalas","arduvaz","padavra","saz","yosun","tas","kumtasi","siva","turkuaz","toprakis","altin","demir","kumas","kabuk","yaprak","kaya","igne","duz","z0a","z0b","z0c","z0d","z1a","z1b","z1d","z2a","z2b","z2d","kahsap","kkiremit","kmoloz","ksiva","ktugla","kpervaz"],Nl=[[.3201,.3201,.3201],[.2048,.1036,.045],[.1768,.0902,.0396],[.095,.1443,.2387],[.1508,.0897,.0482],[.3177,.1902,.0547],[.0995,.1494,.0216],[.2102,.236,.2524],[.6624,.4824,.2971],[.6948,.6272,.4653],[.0361,.2828,.2809],[.6301,.3408,.2046],[.6025,.346,.0574],[.2121,.2379,.2632],[.427,.427,.427],[.1534,.0902,.0458],[.1275,.2275,.0324],[.29,.3048,.3121],[.0372,.0947,.0317],[.3201,.3201,.3201],[.2559,.2754,.3016],[.2198,.1624,.1074],[.3079,.3239,.2785],[.1312,.1198,.1095],[.6534,.2347,.1151],[.6102,.3976,.2014],[.4514,.2088,.1173],[.2447,.256,.1535],[.2524,.229,.1313],[.2264,.2413,.1383],[.232,.1613,.1166],[.3283,.3143,.2939],[.2482,.1961,.1404],[.427,.3424,.2126],[.2945,.2403,.1821],[.2902,.248,.2036]];var Ze=Object.fromEntries(kr.map((n,t)=>[n,kr.indexOf(n)])),mx={duz:3,ahsap:1.5,kalas:1.8,arduvaz:2.2,padavra:2.4,saz:2.4,yosun:2.4,tas:2.5,kumtasi:3.2,siva:3,turkuaz:.34,toprakis:.34,altin:3.6,demir:1.5,kumas:1.6,kabuk:1.5,yaprak:1.7,kaya:4,igne:1.5,kahsap:2.4,kkiremit:2.2,kmoloz:2.2,ksiva:2.6,ktugla:2,kpervaz:1.6},To=kr.map(n=>mx[n]||1),pn=(n,t=1)=>{let e=Nl[Ze[n]].map(i=>i*t);return e.m=Ze[n],e},yu=new Set([Ze.ahsap,Ze.kalas,Ze.kabuk]),Fl=new Set([Ze.turkuaz,Ze.toprakis]),Hd=new Map,ai=(n,...t)=>t.forEach(e=>Hd.set(e.toLowerCase(),Ze[n])),gx=n=>{let t={h:0,s:0,l:0},e=new Yt(n),[i,s,r]=[1,3,5].map(f=>parseInt(n.slice(f,f+2),16)/255),a=Math.max(i,s,r),o=Math.min(i,s,r),c=a?(a-o)/a:0,l=a===o?0:a===i?60*((s-r)/(a-o)):999;return l>21&&l<39&&c>.34&&c<.72&&a>.2&&a<.73?Ze.ahsap:0},bi=n=>{let t=n*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Bd=new Map,zl=new Yt,$e=n=>{if(Array.isArray(n))return n;let t=Bd.get(n);return t||(zl.set(n),Bd.set(n,t=[zl.r,zl.g,zl.b]),t.m=Hd.get(n.toLowerCase())??(n.length===7?gx(n):0)),t},Ol=(n,t)=>{let e=[n[0]*t,n[1]*t,n[2]*t];return e.m=n.m,e},ze=(n,t,e)=>{n=$e(n),t=$e(t);let i=[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e];return i.m=n.m,i},Kn=(n,t,e)=>new et(n,t,e),Gd=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),Vd={},xx=n=>Vd[n]||(Vd[n]=(()=>{let t=new Tr(1,n).attributes.position,e=[];for(let i=0;i<t.count;i++)e.push([t.getX(i),t.getY(i),t.getZ(i)]);return e})()),Ui={};async function Wd(n){let t=await fetch(n);if(!t.ok)throw new Error("yap\u0131 par\xE7alar\u0131 y\xFCklenemedi");let e=await t.arrayBuffer();new Uint8Array(e,0,2)[0]===31&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let i=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i))),r=4+i;for(let a in s)Ui[a]=s[a].map(([o,c,l,f,u])=>{let h=new Int16Array(e,r+u,c*3),d=new Int16Array(e,r+u+c*6,c*2),p=new Int8Array(e,r+u+c*10,c*3);return{ly:o,c,p:Float32Array.from(h,x=>x/32767*l),u:Float32Array.from(d,x=>x/32767*f),n:Float32Array.from(p,x=>x/127)}})}var An=class{kit(t,e=0,i=0,s=0,r=0,a=1,o=null,c={}){let l=Ui[t];if(!l)return;this.push(e,i,s,r,a);let f=this.m.elements,u=new De().getNormalMatrix(this.m).elements,h=1+(this.r()-.5)*.1;for(let d of l){let p=d.ly==="cam",x=p?0:Ze[d.ly],m=p?$e("#54381f"):o&&o[d.ly]||pn(d.ly),g=d.ly==="kkiremit"?1:this.kind;if(!(p&&c.cam===0))for(let y=0;y<d.c;y++){let b=y*3,M=d.p[b],w=d.p[b+1],S=d.p[b+2],v=d.n[b],T=d.n[b+1],R=d.n[b+2],I=f[1]*M+f[5]*w+f[9]*S+f[13],N=u[0]*v+u[3]*T+u[6]*R,G=u[1]*v+u[4]*T+u[7]*R,z=u[2]*v+u[5]*T+u[8]*R,X=Math.hypot(N,G,z)||1;G/=X;let Z=h*(this.ao&&G<.75?.66+.34*Gd(-.1,1.5,I):1);this.p.push(f[0]*M+f[4]*w+f[8]*S+f[12],I,f[2]*M+f[6]*w+f[10]*S+f[14]),this.n.push(N/X,G,z/X),this.c.push(m[0]*Z,m[1]*Z,m[2]*Z),this.a.push(p?1:0,0,g),this.uv.push(d.u[y*2],d.u[y*2+1],x),I>this.top&&(this.top=I)}}this.pop()}constructor(t=1){this.p=[],this.n=[],this.c=[],this.a=[],this.r=bi(t),this.m=new Ne,this.st=[],this.fires=[],this.smokes=[],this.lamps=[],this.ao=1,this.kind=0,this.em=0,this.top=0,this.uv=[],this.q=bi(t*3+11),this.mat=null,this.gr=null,this.cy=null,this.UV=null,this.o=[0,0],this.bd=null}with(t,e){let i=this.mat;return this.mat=typeof t=="string"?Ze[t]:t,e(),this.mat=i,this}sc(){let t=this.m.elements;return Math.hypot(t[0],t[1],t[2])}push(t=0,e=0,i=0,s=0,r=1,a=0,o=0){this.st.push(this.m.clone());let c=new Ne().compose(Kn(t,e,i),new gn().setFromEuler(new Pi(a,s,o,"YXZ")),Array.isArray(r)?Kn(...r):Kn(r,r,r));return this.m.multiply(c),this}pop(){return this.m=this.st.pop(),this}at(t,e,i){return Kn(t,e,i).applyMatrix4(this.m)}j(t,e){if(t=$e(t),!e)return t;let i=1+(this.r()-.5)*2*e,s=(this.r()-.5)*e*.35,r=[t[0]*i*(1+s),t[1]*i,t[2]*i*(1-s)];return r.m=t.m,r}tri(t,e,i,s,r,a,o,c){let l=[t,e,i].map(d=>Kn(d[0],d[1],d[2]).applyMatrix4(this.m)),f;if(r){let d=new De().getNormalMatrix(this.m);f=[r,a,o].map(p=>Kn(p[0],p[1],p[2]).applyMatrix3(d).normalize())}else{let d=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0]));if(d.lengthSq()<1e-12)return;d.normalize(),f=[d,d,d]}let u=this.mat??s.m??s[0].m??0,h=To[u];if(this.UV)for(let d of this.UV)this.uv.push(d[0],d[1],u);else if(this.cy){let[d,p,x,m,g]=this.cy,y=this.sc(),b=[t,e,i].map(S=>Math.atan2(S[0]-d,S[2]-p)),M=Math.atan2(b.reduce((S,v)=>S+Math.sin(v),0),b.reduce((S,v)=>S+Math.cos(v),0)),w=Math.max(1,Math.round(6.2832*x*y/(g?g*y:h)));[t,e,i].forEach((S,v)=>{let T=b[v]-M;T=Math.atan2(Math.sin(T),Math.cos(T)),Math.hypot(S[0]-d,S[2]-p)<1e-4&&(T=0);let R=(M+T)/6.2832*w;Math.abs(f[v].y)>.9&&!g?this.uv.push(l[v].x/h,l[v].z/h,u):this.uv.push(R+this.o[0],g?(S[1]-m)/g:(S[1]-m)*y/h+this.o[1],u)})}else{let d=f[0],p,x;if(this.gr&&yu.has(u)){let g=this.m.elements,y=this.gr,b=Kn(g[0]*y[0]+g[4]*y[1]+g[8]*y[2],g[1]*y[0]+g[5]*y[1]+g[9]*y[2],g[2]*y[0]+g[6]*y[1]+g[10]*y[2]).normalize();x=b.addScaledVector(d,-b.dot(d)),x.length()>.3?(x.normalize(),p=x.clone().cross(d)):p=null}p||(Math.abs(d.y)>.97?(p=Kn(1,0,0),x=Kn(0,0,-1)):(p=Kn(d.z,0,-d.x).normalize(),x=d.clone().cross(p)));let m=this.bd&&Fl.has(u)&&Math.abs(d.y)<.6;for(let g of l)m?this.uv.push(g.dot(p)/this.bd[1],(g.y-this.bd[0])/this.bd[1],u):this.uv.push(g.dot(p)/h+this.o[0],g.dot(x)/h+this.o[1],u)}for(let d=0;d<3;d++){let p=l[d],x=p.y,m=this.ao&&f[d].y<.75?.6+.4*Gd(-.1,1.5,x):1,g=Array.isArray(s[0])?s[d]:s;this.p.push(p.x,p.y,p.z),this.n.push(f[d].x,f[d].y,f[d].z),this.c.push(g[0]*m,g[1]*m,g[2]*m),this.a.push(this.em,c?c[d]:0,this.kind),x>this.top&&(this.top=x)}}quad(t,e,i,s,r,a,o){r=$e(r);let c=this.UV;o&&(this.UV=[o[0],o[1],o[2]]),this.tri(t,e,i,r,0,0,0,a&&[a[0],a[1],a[2]]),o&&(this.UV=[o[0],o[2],o[3]]),this.tri(t,i,s,r,0,0,0,a&&[a[0],a[2],a[3]]),this.UV=c}box(t,e,i,s,r,a,o,c={}){let l=this.j(o,c.j??.05),f=this.gr,u=this.o,h=this.bd,d=this.mat??l.m;if(yu.has(d)&&(this.gr=r>=s&&r>=a?[0,1,0]:s>=a?[1,0,0]:[0,0,1],this.o=[this.q()*7,this.q()*7]),(c.ry||c.rx||c.rz)&&(this.push(t,e,i,c.ry||0,1,c.rx||0,c.rz||0),t=e=i=0),Fl.has(d)){let b=this.m.elements,M=Math.hypot(b[4],b[5],b[6]);this.bd=[Kn(t,e,i).applyMatrix4(this.m).y,r*M]}let p=c.tp??1,x=c.tz??p,m=s/2,g=a/2,y=[[t-m,e,i-g],[t+m,e,i-g],[t+m,e,i+g],[t-m,e,i+g],[t-m*p,e+r,i-g*x],[t+m*p,e+r,i-g*x],[t+m*p,e+r,i+g*x],[t-m*p,e+r,i+g*x]];this.quad(y[3],y[2],y[6],y[7],l),this.quad(y[1],y[0],y[4],y[5],l),this.quad(y[2],y[1],y[5],y[6],l),this.quad(y[0],y[3],y[7],y[4],l),this.quad(y[7],y[6],y[5],y[4],c.top?$e(c.top):l),c.bot&&this.quad(y[0],y[1],y[2],y[3],l),this.gr=f,this.o=u,this.bd=h,(c.ry||c.rx||c.rz)&&this.pop()}beam(t,e,i,s,r={}){let a=Kn(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=a.length(),c=r.e||0,l=new Ne().compose(Kn(...t),new gn().setFromUnitVectors(Kn(0,1,0),a.normalize()),Kn(1,1,1));this.st.push(this.m.clone()),this.m.multiply(l),r.n?this.cyl(0,-c,0,i/2,i/2*(r.tp||1),o+2*c,r.n,s,{cap:1}):this.box(0,-c,0,i,o+2*c,r.d||i,s,{bot:1,tp:r.tp}),this.pop()}cyl(t,e,i,s,r,a,o,c,l={}){c=$e(c);let f=this.cy,u=this.o,h=this.mat??c.m;this.cy=[t,i,Math.max(.05,(s+r)/2),e,Fl.has(h)?a:0],yu.has(h)&&(this.o=[Math.floor(this.q()*9),this.q()*7]);let d=l.smooth,p=l.rot||0,x=(s-r)/(a||1),m=(g,y,b)=>{let M=g/o*6.2832+p;return[t+Math.sin(M)*y,b,i+Math.cos(M)*y]};for(let g=0;g<o;g++){let y=l.j?this.j(c,l.j):c,b=m(g,s,e),M=m(g+1,s,e),w=m(g+1,r,e+a),S=m(g,r,e+a);if(d){let v=g/o*6.2832+p,T=(g+1)/o*6.2832+p,R=[Math.sin(v),x,Math.cos(v)],I=[Math.sin(T),x,Math.cos(T)];this.tri(b,M,w,y,R,I,I),r&&this.tri(b,w,S,y,R,I,R)}else this.tri(b,M,w,y),r&&this.tri(b,w,S,y);l.cap&&r&&this.tri(m(g,r,e+a),m(g+1,r,e+a),[t,e+a,i],l.top?$e(l.top):c),l.bot&&this.tri(m(g+1,s,e),m(g,s,e),[t,e,i],c)}this.cy=f,this.o=u}ball(t,e,i,s,r,a={}){let o=xx(a.d??1),c=a.rough??0,l=a.sy??1,f=this.r()*99,u=d=>1+c*(Math.sin(d[0]*3.1+f)*Math.cos(d[1]*2.7+f*1.3)+Math.sin(d[2]*3.7-f));r=$e(r);let h=a.c2?$e(a.c2):null;for(let d=0;d<o.length;d+=3){let p=[0,1,2].map(m=>{let g=o[d+m],y=s*u(g);return[t+g[0]*y,e+g[1]*y*l,i+g[2]*y]}),x=h?[0,1,2].map(m=>ze(r,h,(o[d+m][1]+1)/2)):this.j(r,a.j??.06);a.smooth?this.tri(p[0],p[1],p[2],x,o[d],o[d+1],o[d+2],a.fx?[a.fx,a.fx,a.fx]:0):this.tri(p[0],p[1],p[2],x,0,0,0,a.fx?[a.fx,a.fx,a.fx]:0)}}sprig(t,e,i,s,r,a,o,c,l=.85,f=0){let u=this.mat,h=this.kind;this.mat=Ze.yaprak,this.kind=5;for(let d=0;d<o;d++){let p=1-1.75*(d+.5)/o,x=d*2.39996+this.q()*.5,m=Math.sqrt(Math.max(0,1-p*p)),g=[Math.sin(x)*m,p,Math.cos(x)*m],y=[t+g[0]*s*1.02,e+g[1]*s*l*1.02,i+g[2]*s*1.02],b=this.q()*6.283,M=Kn(Math.cos(b),.25,Math.sin(b)).cross(Kn(...g)).normalize(),w=Kn(...g).cross(M),S=.55+this.q()*.5,v=c*(.7+this.q()*.6),T=ze(r,a,Math.min(1,(p+1)/2+.12)),R=Ol(T,.78),I=[y[0]+(M.x+g[0]*S)*v,y[1]+(M.y+g[1]*S)*v-v*.1,y[2]+(M.z+g[2]*S)*v],N=[y[0]+w.x*v*.5,y[1]+w.y*v*.5,y[2]+w.z*v*.5],G=[y[0]-w.x*v*.5,y[1]-w.y*v*.5,y[2]-w.z*v*.5],z=[f,f,f];this.tri(G,N,I,[R,R,T],g,g,g,z),this.tri(N,G,I,[R,R,T],g,g,g,z)}this.mat=u,this.kind=h}lathe(t,e,i,s,r,a,o={}){a=$e(a);let c=this.mat??a.m??0,l=this.sc()/To[c],f=Math.max(...s.map(x=>x[0])),u=Math.max(1,Math.round(6.2832*f*l)),h=0,d=s.map((x,m)=>h+=m?Math.hypot(x[0]-s[m-1][0],x[1]-s[m-1][1])*l:0),p=this.UV;for(let x=0;x<s.length-1;x++){let[m,g]=s[x],[y,b]=s[x+1],M=v=>{let T=s[Math.max(0,v-1)],R=s[Math.min(s.length-1,v+1)],I=Math.hypot(R[0]-T[0],R[1]-T[1])||1;return[(R[1]-T[1])/I,-(R[0]-T[0])/I]},w=M(x),S=M(x+1);for(let v=0;v<r;v++){let T=v/r*6.2832,R=(v+1)/r*6.2832,I=(U,nt,it)=>[t+Math.sin(U)*nt,e+it,i+Math.cos(U)*nt],N=(U,nt)=>[Math.sin(U)*nt[0],nt[1],Math.cos(U)*nt[0]],G=o.rib&&v%2?Ol(a,.93):a,z=v/r*u,X=(v+1)/r*u,Z=d[x],dt=d[x+1];this.UV=[[z,Z],[X,Z],[X,dt]],m&&this.tri(I(T,m,g),I(R,m,g),I(R,y,b),G,N(T,w),N(R,w),N(R,S)),this.UV=[[z,Z],[X,dt],[z,dt]],y&&this.tri(I(T,m,g),I(R,y,b),I(T,y,b),G,N(T,w),N(R,S),N(T,S))}}this.UV=p}slope(t,e,i,s,r,a,o,c={}){if(this.skel){let N=(X,Z,dt)=>[X[0]+(Z[0]-X[0])*dt,X[1]+(Z[1]-X[1])*dt,X[2]+(Z[2]-X[2])*dt],G=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),z=Math.max(2,Math.round(G/.72));for(let X=0;X<=z;X++)this.beam(N(t,e,X/z),N(s,i,X/z),.13,"#8c6844");for(let X of[.04,.5])this.beam(N(t,s,X),N(e,i,X),.12,"#7a5a3c");return}o=$e(o);let l=(N,G,z)=>[N[0]+(G[0]-N[0])*z,N[1]+(G[1]-N[1])*z,N[2]+(G[2]-N[2])*z],f=c.sag||0,u=Kn(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(Kn(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize(),h=(N,G)=>[N[0]+u.x*G,N[1]+u.y*G,N[2]+u.z*G],d=this.mat??o.m??0,p=d===Ze.saz,x=this.sc(),m=To[d]/x,g=(c.th||(p?.17:.075))/Math.sqrt(x),y=(N,G)=>{let z=l(l(t,e,N),l(s,i,N),G);return h(z,-f*Math.sin(G*Math.PI))},b=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),M=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),w=Math.max(2,Math.round(b/(m*.25))),S=Math.max(1,Math.round(M/1.1)),v=this.kind,T=Math.floor(this.q()*4)*.25,R=this.q()*5,I=p?.05:.014;this.kind=c.kind??(p?3:1);for(let N=0;N<w;N++){let G=N/w,z=Math.min(1,(N+1.06)/w),X=Array.from({length:S+1},()=>(this.q()-.5)*2*I/b),Z=T+N*.25;for(let dt=0;dt<S;dt++){let U=dt/S,nt=(dt+1)/S,it=h(y(U,Math.max(0,G+X[dt])),g),pt=h(y(nt,Math.max(0,G+X[dt+1])),g),Ut=h(y(nt,z),.005),rt=h(y(U,z),.005),Pt=R+U*M/m,L=R+nt*M/m;this.quad(it,pt,Ut,rt,o,0,[[Pt,Z],[L,Z],[L,Z+.265],[Pt,Z+.265]]);let mt=h(it,-g-.05),ct=h(pt,-g-.05);this.quad(mt,ct,pt,it,Ol(o,p?.62:.5),0,[[Pt,Z-.05],[L,Z-.05],[L,Z+.02],[Pt,Z+.02]])}}if(c.ice!==0&&M>1.2){let N=Math.round(M/.42);this.kind=6,this.with(Ze.duz,()=>{for(let G=0;G<N;G++){if(this.q()<.4)continue;let z=(G+this.q())/N,X=h(y(Math.min(.98,z),0),g*.3),Z=(.22+this.q()*.5)/x,dt=.055/x,U=$e("#cfe6f2"),nt=[0,2.1,4.2].map(pt=>[X[0]+Math.cos(pt)*dt,X[1]-.02,X[2]+Math.sin(pt)*dt]),it=[X[0],X[1]-Z,X[2]];for(let pt=0;pt<3;pt++)this.tri(nt[pt],nt[(pt+1)%3],it,U)}})}this.kind=v,this.with(Ze.ahsap,()=>this.quad(h(s,-.04),h(i,-.04),h(e,-.04),h(t,-.04),"#3a2a1c")),this.kind=v}gable(t,e,i,s,r,a,o,c={}){let l=c.e??.35,f=s/2+(c.ex??l),u=r/2+l,h=e-a*l/(r/2),d=c.rows||Math.max(4,Math.round(Math.hypot(u,a)/.42)),p=e+a,x=c.tw||.42,m=c.lift||0;this.push(t,0,i),this.slope([-f,h,u],[f,h,u],[f,p,0],[-f,p,0],d,x,o,c),this.slope([f,h,-u],[-f,h,-u],[-f,p,0],[f,p,0],d,x,o,c);let g=$e(c.trim||"#5b3a1e");Fl.has(g.m)&&(g=$e("#8a6544"));for(let y of[-1,1])for(let b of[-1,1])this.beam([y*(f+.03),h-.06,b*(u+.03)],[y*(f+.03),p+.08,0],.16,g,{d:.2});if(this.beam([-f-.08,p+.1,0],[f+.08,p+.1,0],.24,g),c.bat){let y=Math.max(2,Math.round(s/2));for(let b=1;b<y;b++)for(let M of[-1,1])this.beam([-s/2+b*s/y,h+.12,M*(u+.02)],[-s/2+b*s/y,p+.13,0],.13,g,{d:.16})}if($e(o).m===Ze.saz&&c.pole!==0){let y=Math.max(2,Math.round(s/1.3));for(let b=0;b<y;b++){let M=-s/2+(b+.5)*s/y;for(let w of[-1,1])this.beam([M-.1*w,p+.42,-.26*w],[M+.1*w,p-a*.34,w*u*.36+.1*w],.09,g,{n:5})}}this.pop()}vault(t,e,i,s,r,a,o,c){o=$e(o),this.push(t,e,i);let l=9,f=(x,m=0)=>{let g=Math.PI*(1-x/l);return[Math.cos(g)*(r/2+m),Math.pow(Math.sin(g),.8)*(a+m)]},u=s/2+.35,h=To[o.m??0]/this.sc(),d=Math.max(1,Math.round(s/1.1));if(!this.skel){let x=this.kind;this.kind=3;let m=0;for(let g=0;g<l;g++){let[y,b]=f(g),[M,w]=f(g+1),S=Math.hypot(M-y,w-b)/h;for(let v=0;v<d;v++){let T=-u+v/d*2*u,R=-u+(v+1)/d*2*u;g<l/2?this.quad([T,b,y],[T,w,M],[R,w,M],[R,b,y].slice(),o,0,[[T/h,m],[T/h,m+S],[R/h,m+S],[R/h,m]]):this.quad([T,b,y],[T,w,M],[R,w,M],[R,b,y],o,0,[[T/h,m+S],[T/h,m],[R/h,m],[R/h,m+S]])}m+=S}this.kind=x}let p=Math.max(2,Math.round(s/1.5));for(let x=0;x<=p;x++){let m=-u+x/p*2*u;for(let g=0;g<l;g++){let y=f(g,.06),b=f(g+1,.06);this.beam([m,y[1],y[0]],[m,b[1],b[0]],x%p?.15:.24,c,{d:.2,e:.03})}}this.beam([-u-.3,a+.16,0],[u+.3,a+.16,0],.22,c),this.beam([u+.25,a+.16,0],[u+.8,a+.55,0],.22,c,{tp:.6});for(let x of[2.5,6.5]){let m=f(x,.07);this.beam([-u,m[1],m[0]],[u,m[1],m[0]],.1,c)}this.pop()}vfill(t,e,i,s,r,a,o){a=$e(a);let l=f=>{let u=Math.PI*(1-f/9);return[t,e+Math.pow(Math.sin(u),.8)*r,i+Math.cos(u)*s/2]};for(let f=0;f<9;f++){let u=l(f),h=l(f+1);this.tri([t,e,i],h,u,a),this.tri([t,e,i],u,h,a)}}gfill(t,e,i,s,r,a,o){let c=[t,e,i-s/2],l=[t,e,i+s/2],f=[t,e+r,i];o>0?this.tri(l,c,f,$e(a)):this.tri(c,l,f,$e(a))}croof(t,e,i,s,r,a,o,c={}){if(o=$e(o),this.skel){r*=o.m===Ze.saz?1.05:1.45;let w=c.n||10,S=c.rot||0,v=Math.max(.05,c.r1||0),T=(R,I)=>[t+Math.sin(R)*(s+(v-s)*I),e+r*I,i+Math.cos(R)*(s+(v-s)*I)];for(let R=0;R<w;R++){let I=R/w*6.2832+S,N=(R+1)/w*6.2832+S;this.beam(T(I,0),T(I,1),.13,"#8c6844");for(let G of[0,.5])this.beam(T(I,G),T(N,G),.11,"#7a5a3c")}return}let l=this.mat??o.m??0,f=l===Ze.saz,u=this.sc(),h=To[l]/u;r*=f?1.05:1.45;let d=c.r1||0,p=Math.max(2,Math.round(Math.hypot(s-d,r)/(h*.25))),x=this.kind,m=c.n||Math.max(10,Math.min(28,Math.round(s*9))),g=c.rot||0,y=f?.16:.07,b=f?.05:.01;this.kind=f?3:1;let M=w=>d+(s-d)*(c.bell?Math.pow(1-w,f?1.25:1.12):1-w);for(let w=0;w<p;w++){let S=w/p,v=Math.min(1,(w+1.05)/p),T=M(S)+y,R=M(v),I=Math.max(1,Math.round(6.2832*(T+R)/2/h*2)/2),N=Array.from({length:m},()=>(this.q()-.5)*2*b),G=w%4*.25,z=this.q();for(let X=0;X<m;X++){let Z=X/m*6.2832+g,dt=(X+1)/m*6.2832+g,U=(L,mt,ct)=>[t+Math.sin(L)*mt,ct,i+Math.cos(L)*mt],nt=N[X],it=N[(X+1)%m],pt=U(Z,T+nt,e+r*S+y*.5),Ut=U(dt,T+it,e+r*S+y*.5),rt=z+X/m*I,Pt=z+(X+1)/m*I;this.quad(pt,Ut,U(dt,R,e+r*v+.01),U(Z,R,e+r*v+.01),o,0,[[rt,G],[Pt,G],[Pt,G+.262],[rt,G+.262]]),this.quad(U(Z,T-.1,e+r*S-.07),U(dt,T-.1,e+r*S-.07),Ut,pt,Ol(o,f?.62:.5),0,[[rt,G-.05],[Pt,G-.05],[Pt,G+.02],[rt,G+.02]])}}this.kind=x}done(){let t=new Gn;return t.setAttribute("position",new nn(this.p,3)),t.setAttribute("normal",new nn(this.n,3)),t.setAttribute("color",new nn(this.c,3)),t.setAttribute("fx",new nn(this.a,3)),t.setAttribute("uvm",new nn(this.uv,3)),t.computeBoundingSphere(),t}};var _u=[[.1202,.1659,.0338],[.3094,.205,.1128],[.4493,.406,.3272],[.3514,.3023,.215],[.6581,.4478,.2225],[.3244,.3152,.2876],[.6835,.7416,.81],[.1402,.1173,.0499]];var Mu=[[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.953,1.008,.528,.031],[.958,1.096,.246,.042],[.971,1.31,.556,.159],[.971,1.153,.63,.118],[.971,2.187,.449,.318],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.971,1.067,.51,.067],[.971,1.014,.422,.061],[.65,.911,.5,.043],[.834,1.085,.3,.076],[.685,.947,.459,.036]];var Ao={},Aa={tD:{value:null},uT:{value:0},uS:{value:0},uN:{value:0}},Lr={cam:[["cam0","cam1","cam2"],["#5f8a3e","#4f7c3f","#6b9144"]],ikiz:[["ikiz0","cam2"],["#4d7a45","#5c8a48"]],hus:[["hus0","hus1","hus2"],["#a9b64a","#c2b44a","#93aa48"]],egri:[["egri0"],["#5a8044"]],kuru:[["kuru0","kuru1","kuru2"],["#ffffff"]],hurma:[["hurma0","hurma1"],["#9db040","#aeb044"]],palm:[["palm0","palm1"],["#8fb43c","#a2b544"]],akasya:[["akasya0","akasya1"],["#9aa24c","#86984a"]],ilgin:[["ilgin0"],["#d9a0a4","#c9b27c"]],yuka:[["yuka0"],["#8b9c52"]],mese:[["mese0","mese1","mese2"],["#7d9f3c","#6f9238","#8caa42"]],kiraz:[["kiraz0","kiraz1"],["#f3b3cb","#eaa0c0"]],sogut:[["sogut0","sogut1"],["#a2bd55","#93b04c"]],uvez:[["uvez0","uvez1"],["#d98a3a","#c9602f","#dba645"]],akhus:[["akhus0","akhus1"],["#9fba4c","#b9bd4e"]],ulu:[["ulu0","ulu1"],["#7ea046","#8aa64a"]],bush:[["cali0","cali1","cali2","cali1"],["#74923e","#658539","#82994a"]],fern:[["egrelti0"],["#8fa07a"]],flower:[["cicek0","cicek1","cicek3"],["#ffffff"]],grass:[["ot0","ot1"],["#d6dc9c","#c4d08c"]],mantar:[["mantar0"],["#ffffff"]],bitki:[["bitki0","yonca0"],["#c8d8a0"]],kaya3:[["kaya0","kaya1","kaya2"],["#ffffff"]]},Ea={kayalar:2.7,kutukler:2.6,magara:4.6,buz:3,cukur:3,yigin:2.8,tumsek:3.2,dalga:3.6,sirt:3.6};Lr.sivri=[["sivri0","sivri1","sivri2"],["#ffffff"]];Lr.buzk=[["buz0","buz1"],["#b2dcec","#c6e8f2"]];Lr.kutuk=[["kutuk0","kutuk1"],["#ffffff"]];Lr.kart=[["kar0","kar1"],["#ffffff"]];function Dr(n,t,e,i,s,r,a){let o=[],c=(l,f,u,h,d)=>{for(let p=0;p<f;p++){let x=p*2.4+r()*1.2,m=u*s*Math.sqrt((p+.15)/f),g=t+Math.cos(x)*m,y=i+Math.sin(x)*m,b=s*h*(1-.5*p/f)*(.85+r()*.3);o.push([l,g,(a?a(g,y):e)-b*d,y,b,1,1])}};return n==="kayalar"?c("kaya3",5,.42,.42,.12):n==="kutukler"?c("kutuk",3,.16,1,0):n==="magara"?(c("sivri",4,.34,.95,.1),c("kaya3",4,.55,.4,.12)):n==="buz"||n==="cukur"?c("buzk",4,.36,.5,.16):c("kart",n==="yigin"?1:2,.3,1.15,0),o}var Bl=[["kaya0",.36],["kaya2",.5],["kaya1",.62],["sivri1",1.05],["sivri0",1.62]],bu={};function Eo(n,t){let e=n+(t?"c":"");if(bu[e])return bu[e];let i=Ao[Bl[n][0]].clone();return i.scale(Bl[n][1],Bl[n][1],Bl[n][1]),t&&i.attributes.kat.array.fill(15),bu[e]=i}var Co={bush:1.25,fern:.5,flower:.75,grass:.62,mantar:.34,bitki:.5},Xd=`#include <common>
attribute float kat; attribute float ao; varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform float uT;`,qd=`#include <begin_vertex>
vK=kat; vAo=ao; vT=uv; vH=position.y; vTi=vec3(1.);
#ifdef USE_INSTANCING_COLOR
vTi=instanceColor.rgb;
#endif
#ifdef USE_INSTANCING
{ vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float yk=step(kat,7.5)+step(13.5,kat); float wv=sin(uT*1.3+ip.x*.4+ip.z*.3)+.5*sin(uT*2.7+ip.x+position.x*5.); transformed.xz+=wv*yk*.022*position.y*position.y*vec2(1.,.55); }
#endif`,Yd="varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform sampler2DArray tD; uniform float uS,uN;",wu=n=>{let t=new dn({color:"#fff",side:Ye,alphaTest:.5,alphaToCoverage:!0,blending:fr,blendEquation:Li,blendSrc:_s,blendDst:dr,blendSrcAlpha:dr,blendDstAlpha:_s});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Aa,n?{uS:n}:{}),e.vertexShader=e.vertexShader.replace("#include <common>",Xd).replace("#include <begin_vertex>",qd).replace("#include <color_vertex>","").replace("#include <project_vertex>",`#include <project_vertex>
{ vec3 q=objectNormal;
#ifdef USE_INSTANCING
q=mat3(instanceMatrix)*q;
#endif
vNy=normalize(q).y; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Yd).replace("#include <color_fragment>",`vec4 dt=texture(tD,vec3(vT,floor(vK+.5))); float yk=step(vK,4.5), bt=step(vK,7.5)*(1.-yk)+step(13.5,vK)+step(11.5,vK)*step(vK,12.5); if(vK>13.5&&vK<14.5&&uS<.5)discard; vec3 dc=dt.rgb; float lu=dot(dc,vec3(.3,.55,.15));
dc=mix(dc,mix(vec3(.42),dc,.68),yk); dc=mix(dc,dc*vTi*mix(vec3(.80,.97,1.08),vec3(1.12,1.04,.82),smoothstep(.08,.6,lu*vAo)),yk); { float g0=dot(dc,vec3(.3,.55,.15)); dc=mix(vec3(g0),dc,1.-.16*yk)*(1.-.12*yk); } dc=mix(dc,dc*vTi,bt); float sf=smoothstep(.15,.75,vNy+(lu-.35)*.7)*(vK>11.5&&vK<12.5||vK>14.5?1.:vK>13.5?0.:.9); dc*=.30+.78*vAo; dc=mix(dc,vec3(.86,.91,.97)*(.72+.3*vAo),uS*sf*(yk>.5?.72:.85)); diffuseColor=vec4(dc,dt.a);`).replace("#include <color_pars_fragment>","").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); if(vK>7.5) normal*=gl_FrontFacing?1.:-1.; vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*yk*vAo*mix(.16,.02,uN);")},t.customProgramCacheKey=()=>"doga",t},Su=wu(),Ca=wu({value:1}),Ra=wu({value:0}),gr=new Os({depthPacking:Ma,side:Ye});gr.onBeforeCompile=n=>{Object.assign(n.uniforms,Aa),n.vertexShader=n.vertexShader.replace("#include <common>",Xd).replace("#include <begin_vertex>",qd),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Yd).replace("#include <map_fragment>","if(vK>13.5&&vK<14.5&&uS<.5||texture(tD,vec3(vT,floor(vK+.5))).a<.45)discard;")};gr.customProgramCacheKey=()=>"dogad";var vx=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),yx=null;function Kd(n,t,e,i=1){return yx||=(async()=>{Aa.uT=e.time,Aa.uS=e.snow,Aa.uN=e.night;let[s,r]=await Promise.all([vx(n+"doga.webp?v="+t),fetch(n+"doga.bin?v="+t).then(u=>u.arrayBuffer())]);{let u=i?512:256,h=document.createElement("canvas"),d=h.getContext("2d",{willReadFrequently:!0}),p=s.naturalWidth/8,x=new Uint8Array(u*u*4*16);h.width=h.height=u;for(let g=0;g<16;g++){let y=Math.floor(g/4)*p,b=g%4*p;d.drawImage(s,b+4*p,y,p,p,0,0,u,u);let M=d.getImageData(0,0,u,u).data;d.drawImage(s,b,y,p,p,0,0,u,u);let w=d.getImageData(0,0,u,u).data;for(let S=0;S<u*u*4;S+=4)w[S+3]=M[S];x.set(w,g*u*u*4)}let m=new es(x,u,u,16);m.format=si,m.colorSpace=qn,m.wrapS=m.wrapT=ds,m.minFilter=zn,m.magFilter=vn,m.generateMipmaps=!0,m.anisotropy=4,m.needsUpdate=!0,Aa.tD.value=m}let a=new Uint8Array(r);a[0]===31&&a[1]===139&&(a=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let o=new DataView(a.buffer,a.byteOffset),c=o.getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(a.subarray(4,4+c))),f=4+c;for(let u in l){let[h,d]=l[u],p=new Float32Array(h*3),x=new Float32Array(h*3),m=new Float32Array(h),g=new Float32Array(h),y=new Float32Array(h*2);for(let w=0;w<h;w++,f+=16){for(let S=0;S<3;S++)p[w*3+S]=o.getInt16(f+S*2,!0)/16e3,x[w*3+S]=o.getInt8(f+8+S)/127;g[w]=o.getInt16(f+6,!0),m[w]=a[f+11]/255,y[w*2]=o.getInt16(f+12,!0)/2700,y[w*2+1]=o.getInt16(f+14,!0)/2700}let b=new Uint16Array(d);for(let w=0;w<d;w++,f+=2)b[w]=o.getUint16(f,!0);d*2%4&&(f+=2);let M=new Gn;M.setAttribute("position",new mn(p,3)),M.setAttribute("normal",new mn(x,3)),M.setAttribute("uv",new mn(y,2)),M.setAttribute("kat",new mn(g,1)),M.setAttribute("ao",new mn(m,1)),M.setIndex(new mn(b,1)),Ao[u]=M}for(let[u,h]of[["buz0","kaya1"],["buz1","sivri1"]])(Ao[u]=Ao[h].clone()).attributes.kat.array.fill(14)})()}function Ts(n,t,e=!0,i=Su){let s={},r=[],a=new Ne,o=new gn,c=new et(0,1,0),l=new Yt;for(let f of n){let u=Lr[f[0]];u&&(s[u[0][Math.floor(t()*u[0].length)]]||=[]).push([f,u[1][Math.floor(t()*u[1].length)]])}for(let f in s){let u=new Vn(Ao[f],i,s[f].length);s[f].forEach(([h,d],p)=>{let x=h[4],m=.92+t()*.18;u.setMatrixAt(p,a.compose(new et(h[1],h[2],h[3]),o.setFromAxisAngle(c,t()*6.283),new et(x*m,x,x*m))),u.setColorAt(p,l.set(d).multiplyScalar((h[6]??1)*1.15))}),u.customDepthMaterial=gr,u.castShadow=e,u.receiveShadow=!0,u.frustumCulled=!1,u.userData.ortak=1,r.push(u)}return r}ai("ahsap","#80603f","#977350","#5a4129","#6f5136","#94704b","#5f452e","#8a6544","#a07a54","#5d432d","#75563a","#7a5a3c","#93704b","#4f3a27","#66492f","#8c6844","#523c29");ai("tas","#949b9f","#7b8287","#949a8e","#7a8073");ai("arduvaz","#5a6a80","#6d747b");ai("padavra","#7d6246","#b9714f","#a9684a","#c07a57");ai("saz","#b0955f","#9c8656","#a78c55");ai("kumtasi","#e0c49c","#dbbd92","#bf7a60");ai("siva","#ddd3b6","#d9cdae");ai("turkuaz","#3f9f9d");ai("toprakis","#c98467");ai("saz","#c2a158","#c4a55c");ai("arduvaz","#3b8a8c");ai("siva","#c98a6c");ai("kumtasi","#a2614a");ai("kaya","#ab6a50","#9c644c","#94604a","#93604a");ai("altin","#d6a748","#b97f4e");ai("kumas","#2c62a8","#17898c","#3f7d3a","#a8432f","#e8dcc0","#c2402e","#f3e6c6","#d99a2b","#3f8a4a","#8a4a9a");ai("kabuk","#6e5539");var fi=[{wood:"#80603f",wood2:"#977350",dark:"#5a4129",stone:"#949b9f",stone2:"#7b8287",roof:"#5a6a80",low:"#7d6246",low2:"#6d747b",trim:"#94704b",post:"#6f5136",ban:"#2c62a8",wall:"#d9cdae",acc:"#a8432f",door:"#5f452e",gold:"#d6a748"},{wood:"#8a6544",wood2:"#a07a54",dark:"#5d432d",stone:"#dbbd92",stone2:"#bf7a60",roof:"#b9714f",low:"#a9684a",low2:"#c07a57",trim:"#3f9f9d",post:"#75563a",ban:"#17898c",wall:"#e0c49c",acc:"#c98467",door:"#7a5a3c",gold:"#d6a748",cop:"#b97f4e"},{wood:"#7a5a3c",wood2:"#93704b",dark:"#4f3a27",stone:"#949a8e",stone2:"#7a8073",roof:"#b0955f",low:"#9c8656",low2:"#a78c55",trim:"#8c6844",post:"#66492f",ban:"#3f7d3a",wall:"#ddd3b6",acc:"#a8432f",door:"#523c29",gold:"#d6a748"}],Jt=Math.PI;var Ur=n=>n<1?0:n<4?1:n<8?2:n<13?3:n<18?4:5,Hi=(n,t)=>t<2?n.low:t<3?n.low2:n.roof,j={arch(n,t,e,i,s,r,a,o,c={}){n.push(t,e,i,a);let l=8,f=r-s/2,u=[];for(let d=0;d<=l;d++){let p=Jt-d/l*Jt;u.push([Math.cos(p)*s/2,f+Math.sin(p)*s/2*(c.pt||1),0])}let h=n.em;n.em=c.em||0,o=$e(o),n.quad([-s/2,0,0],[s/2,0,0],[s/2,f,0],[-s/2,f,0],o);for(let d=0;d<l;d++)n.tri([0,f,0],u[d+1],u[d],o);if(n.em=h,c.fr){let d=$e(c.fr),p=c.fw||.1;for(let x=0;x<l;x++)n.beam([u[x][0]*1.08,f+(u[x][1]-f)*1.08,0],[u[x+1][0]*1.08,f+(u[x+1][1]-f)*1.08,0],p,d);for(let x of[-1,1])n.beam([x*s*.54,0,0],[x*s*.54,f,0],p,d)}n.pop()},win(n,t,e,i,s,r,a,o=.5,c=.62){if(e===2&&Ui.Window_Wide_Round1){let f=o/1.2,u=c/1.45;return n.kit("Window_Wide_Round1",i+Math.sin(a)*.03,s-.98*u,r+Math.cos(a)*.03,a,[f,u,.6])}if(e===0&&Ui.Window_Wide_Flat1){let f=o/1.25,u=c/1.4;return n.kit("Window_Wide_Flat1",i+Math.sin(a)*.03,s-.98*u,r+Math.cos(a)*.03,a,[f,u,.5])}if(e===1)return j.arch(n,i,s,r,o*.8,c*1.25,a,"#3b2a1d",{em:.3,fr:t.trim,fw:.07});if(e===2){j.arch(n,i,s,r,o*.85,c*1.2,a,"#2f6b35",{em:0,fr:t.dark,fw:.09}),n.push(i,s,r+0,a),n.em=1.5;let f="#3fae52",u=o*.22;n.beam([0,.08,.03],[0,c*1.05,.03],.045,f),n.beam([0,c*.8,.03],[u,c*.55,.03],.04,f),n.beam([0,c*.55,.03],[-u,c*.3,.03],.04,f),n.beam([0,c*.55,.03],[-u,c*.8,.03],.04,f),n.beam([0,c*.3,.03],[u,c*.12,.03],.04,f),n.em=0,n.pop();return}n.push(i,s,r,a),n.em=1,n.quad([-o/2,0,.02],[o/2,0,.02],[o/2,c,.02],[-o/2,c,.02],"#54381f"),n.em=0;let l=e===2?t.trim:t.dark;for(let f of[-1,1])n.box(f*o/2,-.04,.03,.08,c+.08,.1,l);n.box(0,-.08,.04,o+.2,.09,.16,l),n.box(0,c,.04,o+.2,.09,.14,l),n.box(0,0,.03,.05,c,.05,l),n.beam([0,.05,.04],[0,c-.05,.04],.04,l),n.pop()},door(n,t,e,i,s,r,a,o=.9,c=1.35){if(e!==1&&Ui.Door_1_Round){let l=o/1.12,f=c/2.25;n.push(i,s,r,a),n.kit("DoorFrame_Round_WoodDark",0,0,0,0,[l,f,.6]),n.kit("Door_1_Round",-.51*l,0,.04,0,[l,f,.6]),n.pop();return}if(e===1){j.arch(n,i,s,r+0,o,c*1.1,a,t.door,{fr:t.trim,fw:.13,pt:1.15});return}n.push(i,s,r,a);for(let l=0;l<4;l++)n.box((l-1.5)*o/4,0,.03,o/4-.02,c,.07,t.door,{j:.15});for(let l of[-1,1])n.box(l*(o/2+.07),0,.05,.15,c+.1,.16,t.dark);n.box(0,c,.06,o+.42,.17,.2,t.dark),n.box(0,c*.3,.08,o,.07,.03,"#3a3a3e"),n.box(0,c*.72,.08,o,.07,.03,"#3a3a3e"),n.ball(o*.28,c*.5,.1,.05,t.trim,{d:0}),n.pop()},steps(n,t,e,i,s,r){for(let a=0;a<s;a++)n.box(t,0,e+(s-a)*.28-.14,i,.16*(a+1),.3,r,{j:.08})},banner(n,t,e,i,s=3.2,r=1,a=0){n.beam([e,a,i],[e,a+s,i],.11,t.dark,{n:5}),n.ball(e,a+s+.06,i,.1,t.trim,{d:0}),n.beam([e-.42*r,a+s-.15,i+.02],[e+.42*r,a+s-.15,i+.02],.07,t.dark),j.cloth(n,e,a+s-.18,i+.05,.72*r,1.35*r,t.ban,t.trim)},cloth(n,t,e,i,s,r,a,o){let l=n.kind;n.kind=0;for(let f=0;f<5;f++){let u=f/5,h=(f+1)/5,d=u*.5,p=h*.5,x=s/2,m=e-u*r,g=e-h*r,y=(M,w,S,v,T=g,R=g)=>{n.quad([t+M,T,i+v],[t+w,R,i+v],[t+w,m,i+v],[t+M,m,i+v],S,[p,p,d,d]),n.quad([t+w,R,i-v-.01],[t+M,T,i-v-.01],[t+M,m,i-v-.01],[t+w,m,i-v-.01],S,[p,p,d,d])},b=f===4;y(-x,0,a,.01,b?g+r*.12:g,b?g-r*.1:g),y(0,x,a,.01,b?g-r*.1:g,b?g+r*.12:g),o&&(y(-x,-x+s*.12,o,.02,b?g+r*.12:g,b?g+r*.07:g),y(x-s*.12,x,o,.02,b?g+r*.07:g,b?g+r*.12:g),(f===1||f===2)&&y(-s*.16,s*.16,o,.02))}n.kind=l},flag(n,t,e,i,s,r,a,o=0){n.push(t,e,i,o);let c=4;for(let l=0;l<c;l++){let f=l/c,u=(l+1)/c,h=x=>r/2*(1-x*.85),d=f*.6,p=u*.6;for(let x of[1,-1]){let m=[f*s,-h(f),x*.008],g=[u*s,-h(u),x*.008],y=[u*s,h(u),x*.008],b=[f*s,h(f),x*.008];x>0?n.quad(m,g,y,b,a,[d,p,p,d]):n.quad(g,m,b,y,a,[p,d,d,p])}}n.pop()},barrel(n,t,e,i=1,s=0){n.lathe(t,s,e,[[.26*i,0],[.32*i,.2*i],[.33*i,.4*i],[.27*i,.68*i],[0,.68*i]],9,"#8a5a30",{rib:1});for(let r of[.14,.5])n.cyl(t,s+r*i,e,.335*i,.335*i,.06*i,9,"#4b4d52")},crate(n,t,e,i=.7,s=0,r=0,a="#a5753f"){n.push(t,r,e,s),n.box(0,0,0,i,i,i,a,{j:.1});let o=i/2,c=ze(a,"#3a2413",.45);for(let l of[-1,1]){for(let f of[-1,1])n.box(l*o,0,f*o,.09,i+.02,.09,c);n.box(0,i-.06,l*o,i,.09,.08,c),n.box(0,0,l*o,i,.09,.08,c),n.box(l*o,i-.06,0,.08,.09,i,c)}n.pop()},sack(n,t,e,i=.4,s=0,r="#cdb07c"){n.ball(t,s+i*.62,e,i*.72,r,{sy:1,d:1,rough:.1,j:.05}),n.cyl(t,s+i*1.18,e,i*.16,i*.3,i*.25,5,ze(r,"#5a4020",.3))},logs(n,t,e,i,s=2.2,r=0,a=.2,o="#8a5c34"){n.push(t,0,e,r);let c=a,l=i,f=0;for(;l>0;){for(let u=0;u<l;u++){let h=(u-(l-1)/2)*a*2.02,d=(n.r()-.5)*.25;n.push(h,c,-s/2+d,0,1,Jt/2),n.cyl(0,0,0,a,a,s,7,n.j(o,.12),{cap:1,bot:1,top:"#d9ae74"}),n.pop()}if(c+=a*1.75,l--,++f>5)break}n.pop()},fence(n,t,e,i=.75){for(let s=0;s<t.length-1;s++){let[r,a]=[t[s],t[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.max(1,Math.round(o/1.1));for(let l=0;l<=c;l++){let f=l/c,u=r[0]+(a[0]-r[0])*f,h=r[1]+(a[1]-r[1])*f;(l<c||s===t.length-2)&&n.box(u,0,h,.13,i*(1+n.r()*.14),.13,e,{j:.15,ry:n.r()})}for(let l of[.36,.72])n.beam([r[0],i*l,r[1]],[a[0],i*(l+(n.r()-.5)*.06),a[1]],.07,n.j(e,.1),{d:.05})}},brazier(n,t,e,i=1,s=1,r=0){for(let a=0;a<3;a++){let o=a/3*6.283;n.beam([t+Math.sin(o)*.3*s,r,e+Math.cos(o)*.3*s],[t+Math.sin(o)*.1*s,r+i,e+Math.cos(o)*.1*s],.07*s,"#34302f")}n.lathe(t,r+i-.12*s,e,[[.12*s,0],[.36*s,.3*s],[.3*s,.32*s],[.12*s,.2*s],[0,.2*s]],8,"#4a4340"),n.fires.push([...n.at(t,r+i+.1*s,e).toArray(),.85*s])},lamp(n,t,e,i,s=0,r=2.1){n.push(e,0,i,s),n.beam([0,0,0],[0,r,0],.12,t.post,{n:5}),n.beam([0,r-.12,0],[.55,r-.06,0],.08,t.post),n.beam([0,r-.55,0],[.35,r-.1,0],.06,t.post),n.em=1.4,n.box(.5,r-.5,0,.2,.27,.2,"#e8a53a",{j:0}),n.em=0,n.box(.5,r-.24,0,.28,.07,.28,"#33291f"),n.box(.5,r-.55,0,.25,.06,.25,"#33291f"),n.lamps.push([...n.at(.5,r-.37,0).toArray(),1]),n.pop()},chim(n,t,e,i,s,r,a){n.box(t,e,i,.55*r,s,.55*r,a,{j:.06});for(let o=0;o<s*5;o++)n.box(t+(n.r()-.5)*.3*r,e+n.r()*(s-.2),i+(n.r()<.5?-1:1)*.275*r,.22*r,.14,.05,a,{j:.22});n.box(t,e+s,i,.72*r,.13,.72*r,ze(a,"#222",.25)),n.box(t,e+s+.1,i,.34*r,.06,.34*r,"#1c1613"),n.smokes.push(n.at(t,e+s+.2,i).toArray())},rocks(n,t,e,i,s,r,a=.4){n.with("kaya",()=>{for(let o=0;o<i;o++){let c=n.r()*6.28,l=Math.sqrt(n.r())*s,f=a*(.5+n.r());n.ball(t+Math.sin(c)*l,f*.25,e+Math.cos(c)*l,f,r,{d:1,rough:.16,sy:.72,j:.1})}})},stones(n,t,e,i,s,r,a=0){s=Math.round(s*.3);let o=n.mat;n.mat=Ze.kaya,r=ze(r,"#ffffff",.05);for(let c=0;c<s;c++){let l=n.r()*4|0,f=n.r()-.5,u=.26+n.r()*.3,h=.15+n.r()*.14,d=a+n.r()*Math.max(.01,e-h);l<2?n.box(f*(t-u),d,(l?1:-1)*i/2,u,h,.09,r,{j:.2}):n.box((l===2?1:-1)*t/2,d,f*(i-u),.09,h,u,r,{j:.2})}n.mat=o},rstones(n,t,e,i,s,r=0,a=t){i=Math.round(i*.22);let o=n.mat;n.mat=Ze.kaya;for(let c=0;c<i;c++){let l=n.r()*6.283,f=r+n.r()*(e-.2),u=t+(a-t)*(f-r)/e;n.box(Math.sin(l)*u,f,Math.cos(l)*u,.3+n.r()*.34,.16+n.r()*.18,.12,s,{j:.22,ry:l})}n.mat=o},anvil(n,t,e){n.cyl(t,0,e,.24,.2,.42,7,"#6d4727",{cap:1}),n.box(t,.42,e,.2,.12,.16,"#3e4249"),n.box(t,.52,e,.56,.14,.2,"#565b63")},rack(n,t,e,i,s){n.push(e,0,i,s);for(let r of[-1,1])n.box(r*.75,0,0,.1,1.15,.1,t.post);n.box(0,.95,0,1.6,.09,.09,t.post),n.box(0,.3,0,1.6,.09,.09,t.post);for(let r=0;r<5;r++){let a=-.55+r*.28;n.beam([a,.05,.16],[a,1.45,.02],.05,t.wood2),r%2?n.box(a,1.4,.02,.13,.3,.04,"#b8bfc6",{tp:.1}):n.box(a+.1,1.18,.03,.24,.24,.04,"#b8bfc6")}n.pop()},target(n,t,e,i){n.push(t,0,e,i);for(let s of[-1,1])n.beam([s*.4,0,-.2],[s*.1,1.35,0],.07,"#6d4727");n.push(0,.85,.06,0,1,Jt/2-.12),[[.55,"#d9bd84"],[.4,"#b4342b"],[.25,"#f0e0bb"],[.11,"#b4342b"]].forEach(([s,r],a)=>n.cyl(0,0,0,s,s,.1+a*.02,12,r,{cap:1})),n.pop(),n.pop()},dummy(n,t,e,i){n.push(t,0,e,i),n.beam([0,0,0],[0,1.5,0],.1,"#6d4727"),n.beam([-.5,1.05,0],[.5,1.05,0],.09,"#6d4727"),n.cyl(0,.55,0,.2,.26,.65,7,"#cfae6b",{j:.1,cap:1}),n.ball(0,1.42,0,.19,"#d8bb7c"),n.cyl(0,1.5,0,.22,.04,.2,7,"#6b7077"),n.cyl(-.42,.82,.1,.02,.02,.02,4,"#444"),n.pop()},hay(n,t,e,i=1){n.lathe(t,0,e,[[.62*i,0],[.72*i,.3*i],[.52*i,.75*i],[.12*i,1.1*i],[0,1.12*i]],9,"#c4a55c",{rib:1})},bale(n,t,e,i,s=0){n.box(t,s,e,.9,.5,.5,"#c2a158",{ry:i,j:.1}),n.box(t,s,e,.06,.52,.52,"#7a5a26",{ry:i})},horse(n,t,e,i,s="#7a4a28",r){n.push(t,0,e,i,.95);let a=ze(s,"#1c120a",.6);for(let[c,l]of[[-.17,.42],[.17,.42],[-.17,-.45],[.17,-.45]])n.beam([c,.72,l],[c,.1,l+.02],.13,s,{tp:.7}),n.box(c,0,l+.02,.12,.12,.14,a);n.push(0,.92,0,0,[.62,.72,1.5]),n.ball(0,0,0,.42,s,{d:1,j:.03}),n.pop();let o=r?[0,.35,1.12]:[0,1.62,.95];if(n.beam([0,1,.45],o,.27,s,{d:.34,tp:.75}),n.beam(o,[0,o[1]-.16,o[2]+.42],.2,s,{d:.24,tp:.75}),!r)for(let c of[-1,1])n.box(c*.07,o[1]+.06,o[2],.05,.16,.05,s);n.beam([0,1.2,.42],[0,o[1]+.08,o[2]-.12],.09,a,{d:.22}),n.beam([0,1.1,-.62],[0,.5,-.86],.12,a),n.pop()},cart(n,t,e,i,s){n.push(t,0,e,i);for(let r of[-1,1])j.wheel(n,r*.62,.42,0,.42);n.box(0,.5,0,1.05,.1,1.7,"#8a5c34");for(let r of[-1,1])n.box(r*.52,.6,0,.07,.34,1.7,"#9a6a3c",{j:.1});if(n.box(0,.6,-.82,1.05,.34,.07,"#9a6a3c"),n.beam([-.3,.55,.85],[-.24,.3,1.75],.07,"#6d4727"),n.beam([.3,.55,.85],[.24,.3,1.75],.07,"#6d4727"),s==="g")for(let r=0;r<5;r++)j.sack(n,(r%2-.5)*.5,-.5+r*.25,.3,.6);else if(s==="c")j.crate(n,-.2,-.4,.5,.1,.6),j.crate(n,.15,.2,.5,.3,.6);else if(s)for(let r=0;r<9;r++)n.ball((n.r()-.5)*.7,.72+n.r()*.15,(n.r()-.5)*1.2,.2,s,{d:0,j:.15});n.pop()},wheel(n,t,e,i,s){n.push(t,e,i,0,1,0,Jt/2);let r=10;for(let a=0;a<r;a++){let o=a/r*6.283,c=(a+1)/r*6.283;n.beam([Math.sin(o)*s,0,Math.cos(o)*s],[Math.sin(c)*s,0,Math.cos(c)*s],.09,"#5a3a20"),a%2&&n.beam([0,0,0],[Math.sin(o)*s,0,Math.cos(o)*s],.05,"#7a4f2c")}n.cyl(0,-.09,0,.1,.1,.18,6,"#3b3c40",{cap:1,bot:1}),n.pop()},well(n,t,e,i){n.push(e,0,i),n.cyl(0,0,0,.75,.72,.62,10,t.stone,{j:.16}),n.cyl(0,.62,0,.8,.8,.1,10,t.stone2,{j:.1}),n.cyl(0,.73,0,.55,.55,.01,10,"#1d2b33",{cap:1,top:"#24455a"});for(let s of[-1,1])n.box(s*.7,.6,0,.12,1.25,.12,t.post);n.beam([-.8,1.55,0],[.8,1.55,0],.12,t.wood2,{n:6}),n.gable(0,1.85,0,1.6,1.2,.55,t.roof,{rows:3,e:.12,trim:t.post}),n.beam([.1,1.5,0],[.1,1,0],.03,"#c9b07a"),n.cyl(.1,.8,0,.11,.14,.22,7,t.wood2,{cap:1}),n.pop()},crenel(n,t,e,i,s,r=.36,a=.3){for(let[o,c,l]of[[t,e,0],[e,t,1]]){let f=Math.max(2,Math.round(o/(r+a)));for(let u=0;u<=f;u++){if(l&&(u===0||u===f))continue;let h=-o/2+u*o/f;for(let d of[-1,1])l?n.box(d*c/2,i,h,.2,.3,r,s,{j:.05}):n.box(h,i,d*c/2,r,.3,.2,s,{j:.05})}}},dome(n,t,e,i,s,r,a={}){if(r==="#3f9f9d"&&(r="#3b8a8c"),r==="#e0c49c"&&(r="#c98a6c"),n.skel){n.cyl(t,e-.02,i,s*1.08,s*1.05,.22+s*.1,a.n||18,"#e0c49c");return}let o=n.kind;n.kind=2,s>.5&&n.cyl(t,e-.02,i,s*1.06,s*1.04,.13+s*.07,a.n||18,r==="#d6a748"?"#3f9f9d":"#c98467",{smooth:1});let c=[],l=s*(a.h||1.05);for(let f=0;f<=9;f++){let u=f/9,h=s*Math.cos(u*Jt/2)*(1+.1*Math.sin(u*Jt)*(a.on??1));c.push([f===9?0:h,l*Math.sin(u*Jt/2)+(u>.7?(u-.7)*s*.5:0)])}n.lathe(t,e,i,c,a.n||18,r,{rib:a.rib??1}),n.beam([t,e+l+s*.12,i],[t,e+l+s*.12+.34*Math.sqrt(s),i],.06,"#d6a748"),n.ball(t,e+l+s*.15+.14,i,.11*Math.sqrt(s)+.02,"#d6a748",{d:1}),n.kind=o},finial(n,t,e,i,s,r){let a=[[0,0,0],[.22,.34,0],[.34,.72,0],[.62,.92,0]];for(let o=0;o<3;o++)n.beam([t+a[o][0]*s,e+a[o][1],i],[t+a[o+1][0]*s,e+a[o+1][1],i],.17-o*.03,r.trim);n.beam([t+.34*s,e+.74,i],[t+.2*s,e+1.02,i],.07,r.trim)},antler(n,t,e,i,s,r=0){n.push(t,e,i,r,s);let a="#c2ab86";for(let o of[-1,1]){let c=[[.05,0,0],[.3,.28,0],[.52,.62,.04],[.5,1.05,.1],[.36,1.38,.1]];for(let l=0;l<4;l++)n.beam([c[l][0]*o,c[l][1],c[l][2]],[c[l+1][0]*o,c[l+1][1],c[l+1][2]],.11-l*.018,a,{n:5,tp:.85,e:.01});for(let[l,f,u]of[[1,.3,.22],[2,.3,.26],[3,.26,.26],[2,-.12,.34]])n.beam([c[l][0]*o,c[l][1],c[l][2]],[(c[l][0]+f)*o,c[l][1]+u,c[l][2]+.05],.065,a,{n:4,tp:.25})}n.pop()},awning(n,t,e,i,s,r,a,o,c="#d9c08a",l="#f3e6c6"){if(n.skel)return;n.push(e,0,i,o);for(let p of[-1,1])n.beam([p*(s/2-.06),0,r/2],[p*(s/2-.06),a,r/2],.1,t.dark,{n:5});let f=n.kind;n.kind=4;let u=6,h=4,d=p=>a+.55*(1-p)-.22*Math.sin(p*Jt);for(let p=0;p<u;p++)for(let x=0;x<h;x++){let m=-s/2+p*s/u,g=m+s/u,y=x/h,b=(x+1)/h,M=-r/2+y*r*1.06,w=-r/2+b*r*1.06,S=p%2?c:l;n.quad([m,d(b),w],[g,d(b),w],[g,d(y),M],[m,d(y),M],S),n.quad([g,d(b)-.03,w],[m,d(b)-.03,w],[m,d(y)-.03,M],[g,d(y)-.03,M],ze(S,"#2a1c10",.5))}n.kind=f,n.pop()},pot(n,t,e,i=1,s="#b8734f",r=0){n.with("siva",()=>{n.lathe(t,r,e,[[.18*i,0],[.34*i,.22*i],[.36*i,.42*i],[.24*i,.62*i],[.27*i,.72*i],[.2*i,.72*i],[.17*i,.6*i]],10,s)})},shield(n,t,e,i,s="#8a5a3c"){n.push(t,.42,e,i,1,Jt/2-.28),n.cyl(0,0,0,.44,.44,.06,14,s,{cap:1,bot:1}),n.cyl(0,.01,0,.47,.47,.05,14,"#8d949a"),n.ball(0,.08,0,.11,"#aab0b5",{d:0}),n.pop()},low(n,t,e,i=.85){for(let s=0;s<e.length-1;s++){let[r,a]=[e[s],e[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.atan2(-(a[1]-r[1]),a[0]-r[0]);n.box((r[0]+a[0])/2,0,(r[1]+a[1])/2,o,i,.5,t.stone,{ry:c,j:.05});let l=Math.round(o/.6);n.with("kaya",()=>{for(let f=0;f<l;f++)n.box(r[0]+(a[0]-r[0])*(f+.5)/l,i-.04,r[1]+(a[1]-r[1])*(f+.5)/l,.54,.16+n.r()*.1,.58,ze(t.stone,"#7f9a58",.3*n.r()),{ry:c,j:.1,tp:.92})})}for(let s of e)n.box(s[0],0,s[1],.72,i+.5,.72,t.stone,{j:.05}),n.with("kaya",()=>n.box(s[0],i+.48,s[1],.82,.18,.82,t.stone,{j:.08,tp:.9}))},tent(n,t,e,i,s,r){let a="#efe6cd",o="#d6a748",c=n.kind;n.push(e,0,i),n.kind=4;let l=8;n.with("kumas",()=>{for(let f=0;f<l;f++){let u=f/l*6.283,h=(f+1)/l*6.283,d=(p,x,m)=>[Math.sin(p)*x,m,Math.cos(p)*x];f!==l-1&&n.quad(d(u,s*1.05,0),d(h,s*1.05,0),d(h,s*.92,r*.55),d(u,s*.92,r*.55),f%2?a:ze(a,"#c9b58a",.25)),n.quad(d(u,s*1.12,r*.52),d(h,s*1.12,r*.52),d(h,s*.3,r*.88),d(u,s*.3,r*.88),f%2?a:ze(a,"#c9b58a",.25)),n.tri(d(u,s*.3,r*.88),d(h,s*.3,r*.88),[0,r*1.15,0],$e(a)),n.quad(d(u,s*1.13,r*.42),d(h,s*1.13,r*.42),d(h,s*1.13,r*.54),d(u,s*1.13,r*.54),"#c89a42")}}),n.kind=0,n.cyl(0,0,0,s*.86,s*.86,r*.5,8,"#33261a"),n.beam([0,r,0],[0,r*1.35,0],.06,t.dark),n.ball(0,r*1.38,0,.08,o,{d:0}),n.kind=c,n.pop()},scaf(n,t,e,i){let s="#a07a54",r="#7a5a3c";for(let a of[-1,1]){for(let o of[-e*.55,e*.15,e*.8])n.beam([a*e*.92,0,o],[a*e*.92,i,o],.12,r,{n:5});for(let o of[i*.42,i*.82])n.box(a*e*.92,o,e*.12,.75,.08,e*1.5,s,{j:.1});n.beam([a*e*.92,.1,-e*.5],[a*e*.92,i*.8,e*.75],.08,r)}j.logs(n,-e*.45,e*1.02,4,2,1.5,.16),n.with("kaya",()=>{for(let a=0;a<7;a++)n.box(e*.3+a%3*.46,(a/3|0)*.3,e*1,.42,.28,.34,t.stone,{j:.1})});for(let a of[-1,0,1])n.workers.push([a*e*.55,e*(a?.92:1.15),Jt+a*.5,1])},tree(n,t,e,i,s){if(n.skel)return;n.oak=[...n.at(t,e-.95,i).toArray(),7.6*s]},rune(n,t,e,i,s,r){n.push(e,0,i,r),n.box(0,0,0,.62,s,.3,t.stone,{tp:.6,j:.1});let a=n.em;n.em=1.5;for(let o=0;o<3;o++)n.box((o%2-.5)*.12,s*(.25+o*.2),.14,.06,s*.16,.03,"#3fae52",{j:0}),n.box(0,s*(.31+o*.2),.14,.2,.05,.03,"#3fae52",{j:0,rz:.5});n.em=a,n.pop()}},Gl=(n,t)=>{let e=[...n];return e.m=Ze[t],e},Au=n=>n<2?Gl([.2,.115,.062],"kkiremit"):n<3?Gl([.235,.1,.062],"kkiremit"):Gl([.098,.142,.205],"kkiremit"),_x={4:3.42,6:4.62,8:5.66},Ia;function Vl(n,t,e,i,s,r,a,o,c,l={}){let f=n;Ia&&(n={kit:(x,m,g,y,b,M)=>f.kit(x,m,g,y,b,M,Ia)});let u=t/a/2,h=i/3.06,d=Math.min(u,.75),p=r?"UnevenBrick":"Plaster";for(let x=0;x<a;x++){let m=(x+.5)*t/a-t/2,g=o(x),y=[u,h,d];if(g==="kapi"){n.kit("Wall_"+p+"_Door_Flat",m,e,s,0,y);let b=[Math.min(u*1.15,.62),h,d];n.kit("DoorFrame_Flat_WoodDark",m,e,s,0,b),n.kit("Door_1_Flat",m-.51*b[0],e,s+.02,0,b)}else g==="pen"?(n.kit("Wall_"+p+"_Window_Wide_Flat",m,e,s,0,y),n.kit("Window_Wide_Flat1",m,e,s,0,y),l.kep&&n.kit("WindowShutters_Wide_Flat_Open",m,e,s-.1*d,0,[u*.78,h,d])):g==="kemer"?(n.kit("Wall_"+p+"_Window_Wide_Round",m,e,s,0,y),n.kit("Window_Wide_Round1",m,e,s,0,y)):g==="kemerkapi"?(n.kit("Wall_"+p+"_Door_Round",m,e,s,0,y),n.kit("DoorFrame_Round_WoodDark",m,e,s,0,y),n.kit("Door_1_Round",m-.51*u,e,s+.02,0,y)):n.kit(g==="izgara"&&!r?"Wall_Plaster_WoodGrid":g==="L"&&!r?"Wall_Plaster_Straight_L":g==="R"&&!r?"Wall_Plaster_Straight_R":"Wall_"+p+"_Straight",m,e,s,0,y)}}function Mx(n,t,e,i,s,r,a={}){let o=a.sp||(i<3?4:i<5.4?6:8),c={4:[4,6,8],6:[6,8,10],8:[8,10,12]}[o],l=c.reduce((u,h)=>Math.abs(h-o*e/i)<Math.abs(u-o*e/i)?h:u),f=s/_x[o];if(n.skel){n.gable(0,t,0,e,i,s,"#5a6a80",{e:.3});return}n.kit(`Roof_RoundTiles_${o}x${l}`,0,t,0,Jt/2,[i/o,f,e/l],{kkiremit:Au(r)});for(let u of[-1,1])n.kit("Roof_Front_Brick"+o,u*(e/2-.02),t,0,u*Jt/2,[i/o,f,.6])}function bx(n,t,e,i,s,r,a){let o=a.base??.4,c=n.r,l=a.fl||(r>2.95?2:1),f=r/l,u=Math.max(1,Math.round(i/1.45)),h=Math.max(1,Math.round(s/1.45));if(o&&n.with("kmoloz",()=>{n.box(0,0,0,i+.26,o,s+.26,pn("kmoloz",.95),{j:.03}),n.with("kpervaz",()=>{for(let g of[-1,1])n.box(0,o-.1,g*(s/2+.06),i+.36,.12,.2,pn("kpervaz",1.05),{j:.03}),n.box(g*(i/2+.06),o-.1,0,.2,.12,s+.36,pn("kpervaz",1.05),{j:.03})})}),n.box(0,o,0,i-.32,r,s-.32,"#1d130c",{j:0}),a.open)return;let d=a.door===0?-1:wx(Math.round(((a.dx||0)+i/2)/i*u-.5),u);for(let g=0;g<l;g++){let y=a.tas??(g===0&&e>2&&(l>1||r>1.9)),b=o+g*f,M=g&&!a.duz?.1:0,w=i+M*2,S=s+M*2;for(let[T,R,I,N,G]of[[w,u,S/2,0,1],[w,u,S/2,Jt,0],[S,h,w/2,Jt/2,0],[S,h,w/2,-Jt/2,2]]){let z=(R-1)/2,X=c()*9|0;n.push(0,0,0,N),Vl(n,T,b,f,I,y,R,Z=>g===0&&G===1&&Z===d?"kapi":g===0&&G===2&&a.gd?Math.abs(Z-z)<.6?"kemerkapi":"duz":a.win===0?R>2&&Z===0?"L":R>2&&Z===R-1?"R":"izgara":R>2&&(Z===0||Z===R-1)?g||R>3&&(Z+X)%2?Z?"R":"L":"pen":R<3?R===1||(Z+X)%2?"pen":"izgara":Math.abs(Z-z)%2<.6?"pen":"izgara",0,{kep:e>1&&g===l-1&&G===1}),n.pop()}let v=Math.min(1,f/2.2);for(let T of[-1,1])for(let R of[-1,1])n.kit("Corner_ExteriorWide_Wood",T*w/2,b,R*S/2,0,[.85*v,f/3,.85*v]);M&&n.with("kahsap",()=>{for(let T of[-1,1]){n.box(0,b-.1,T*S/2,w+.16,.16,.18,pn("kahsap",.9),{j:.04}),n.box(T*w/2,b-.1,0,.18,.16,S+.16,pn("kahsap",.9),{j:.04});let R=Math.max(2,u);for(let I=0;I<=R;I++)n.beam([(I/R-.5)*i,b-.42,T*(s/2+.02)],[(I/R-.5)*i,b-.08,T*(S/2+.04)],.1,pn("kahsap",.8))}})}let p=o+r,x=l>1&&!a.duz?.2:0,m=(a.rh??s*.62)*1.12;if(!a.noroof){if(Mx(n,p,i+x,s+x,m,e,a),e>2&&!a.nofin)for(let g of[-1,1])j.finial(n,g*(i/2+.32),p+m+.02,0,g,t);if(e>3&&i>4&&a.cum!==0&&!n.skel)for(let g of i>5.5?[-.24,.24]:[0])n.kit("Roof_Dormer_RoundTile",g*i,p+m*.2,s*.3,-Jt/2,[s*.2,s*.2,s*.2],{kkiremit:Au(e)})}o>.3&&d>=0&&j.steps(n,(d+.5)*i/u-i/2,s/2+.08,1.3,2,t.stone),a.chim&&(n.kit("Prop_Chimney2",i*.28,o+r*.6,-s*.22,0,[.62,(r*.4+m*.95)/3,.62]),n.smokes.push(n.at(i*.28,o+r+m*.98,-s*.22).toArray()))}var wx=(n,t)=>Math.max(0,Math.min(t-1,n));function Sx(n,t,e,i,s,r){let a=i*1.9,o=s*.74,c=Math.max(1,Math.round(o/1.7));n.with("kmoloz",()=>{n.box(0,0,0,a+.42,.45,a+.42,pn("kmoloz",.9),{j:.03}),n.box(0,.4,0,a,o-.4,a,pn("kmoloz",1),{j:.02,tp:.96})}),n.with("kpervaz",()=>{for(let d of[-1,1])for(let p of[-1,1])for(let x=0;x<o/.36;x++)n.box(d*a/2*.985,.42+x*.36,p*a/2*.985,x%2?.4:.26,.33,x%2?.26:.4,pn("kpervaz",1.02),{j:.08})});for(let d=0;d<4;d++)for(let p=0;p<c;p++)(d+p)%2===0&&!(r.door&&d===0&&p===0)&&(n.push(0,0,0,d*Jt/2),j.win(n,t,0,0,.7+(p+.35)*(o-.6)/c,a/2*.985,0,.4,.55),n.pop());let l=a*1.24,f=Math.max(1.1,s*.3);n.with("kahsap",()=>{for(let d=0;d<4;d++){n.push(0,0,0,d*Jt/2);for(let p of[-.42,0,.42])n.beam([p*a,o-.5,a/2*.95],[p*l,o+.04,l/2],.13,pn("kahsap",.8));n.pop()}n.box(0,o-.02,0,l+.1,.16,l+.1,pn("kahsap",.85),{j:.03})}),n.box(0,o+.1,0,l-.25,f,l-.25,"#1d130c",{j:0});for(let d=0;d<4;d++)n.push(0,0,0,d*Jt/2),Vl(n,l,o+.12,f,l/2,0,l>2.7?2:1,()=>"pen"),n.pop();for(let d of[-1,1])for(let p of[-1,1])n.kit("Corner_ExteriorWide_Wood",d*l/2,o+.12,p*l/2,0,[.7,f/3,.7]);let u=o+.12+f,h=l/4.1;n.skel?n.croof(0,u,0,l*.8,l*.9,4,"#5a6a80",{n:4,rot:Jt/4}):n.kit("Roof_Tower_RoundTiles",0,u+.02,0,0,[h,h*.8,h],{kkiremit:Au(e)}),n.beam([0,u+5*h,0],[0,u+5.4*h+.9,0],.07,t.dark),j.flag(n,0,u+5.4*h+.65,0,1,.5,t.ban,.4),j.cloth(n,0,o-.35,a/2+.04,i*.62,s*.34,t.ban,t.gold),r.fire!==0&&n.lamps.push([...n.at(0,o+f*.5,0).toArray(),1.1])}var jd={get kmoloz(){return Gl([.3,.29,.245],"kmoloz")}};function Ro(n,t,e,i,s,r,a,o={}){Ia=jd;let c=2*t*Math.tan(Jt/s)*1.01;for(let l=0;l<s;l++){let f=l/s*2*Jt;if(n.push(0,0,0,f),Vl(n,c,e,i,t,r,1,()=>a(l),0,{}),n.pop(),o.direk!==0){let u=f+Jt/s,h=t/Math.cos(Jt/s);n.with("kahsap",()=>n.box(Math.sin(u)*h,e-.02,Math.cos(u)*h,o.dk||.22,i+.04,o.dk||.22,pn("kahsap",.72),{ry:u,j:.05}))}}Ia=null}function Tx(n,t,e,i,s,r,a,o){let c=(i+s)/4,l=i/(2*c),f=s/(2*c),u=r*.9,h=a.base??.4,d=c>3,p=d?14:c>1.7?10:8;if(n.push(0,0,0,0,[l,1,f]),n.with("kmoloz",()=>n.cyl(0,0,0,c+.34,c+.22,h,18,pn("kmoloz",.88),{cap:1,j:.04})),Ro(n,c*.985,h,u,p,1,x=>{if(x===0)return a.door===0||a.open?"duz":"kemerkapi";if(a.win===0)return"duz";let m=Math.min(x,p-x);return m===(d?2:1)+(p<10,0)||m===(d?5:3)?"kemer":"duz"},{dk:d?.32:.22}),n.with("kahsap",()=>{n.cyl(0,h+u-.1,0,c+.2,c+.2,.2,p,pn("kahsap",.8),{rot:Jt/p});for(let x=0;x<p*2;x++){let m=(x+.5)/p*Jt,g=c+.5;n.beam([Math.sin(m)*c*.9,h+u+.02,Math.cos(m)*c*.9],[Math.sin(m)*g,h+u-.12,Math.cos(m)*g],.11,pn("kahsap",.75))}}),!a.noroof){let x=a.rh??c*.82;n.croof(0,h+u+.02,0,c+.72,x*1.06,Math.round(c*9),o,{r1:c*.22,bell:1,kind:3,j:.16}),n.cyl(0,h+u-.06,0,c+.8,c+.74,.15,20,e>2?t.trim:t.wood2,{cap:0}),n.with("kmoloz",()=>n.cyl(0,h+u+x-.1,0,c*.25,c*.2,.32,9,pn("kmoloz",.95),{cap:1,j:.08,top:"#241a14"})),a.smoke&&n.smokes.push(n.at(0,h+u+x+.3,0).toArray())}if(n.pop(),a.door!==0&&!a.open){let x=s/2+.1;n.em=1.5;for(let m of[-1,1])n.beam([m*.16,h+u*.84,x+.02],[0,h+u*.96,x+.02],.045,"#3fae52");n.em=0,h>.3&&j.steps(n,0,x+.02,1.3,2,t.stone)}}function Ax(n,t,e,i,s,r,a,o){Ia=jd;let c=Math.max(a.base??.4,.4),l=(a.base??.4)+r-c,f=c+l,u=Math.max(1,Math.round(i/1.4)),h=Math.max(1,Math.round(s/1.4)),d=l>2.9?2:1,p=t.dark;if(n.with("kmoloz",()=>n.box(0,0,0,i+.3,c,s+.3,pn("kmoloz",.9),{j:.04})),n.with("kpervaz",()=>{for(let m of[-1,1])n.box(0,c-.1,m*(s/2+.08),i+.4,.12,.2,pn("kpervaz",1),{j:.03}),n.box(m*(i/2+.08),c-.1,0,.2,.12,s+.4,pn("kpervaz",1),{j:.03})}),!a.open){let m=a.door===0?-1:Math.max(0,Math.min(u-1,Math.round((a.dx||0)/i*u+(u-1)/2))),g=l*(d>1?.5:1);for(let y=0;y<d;y++)for(let[b,M,w,S,v]of[[i,u,s/2,0,1],[i,u,s/2,Jt,0],[s,h,i/2,Jt/2,2],[s,h,i/2,-Jt/2,2]]){let T=(M-1)/2;n.push(0,0,0,S),Vl(n,b,c+y*g,g,w,y?0:1,M,R=>!y&&v===1&&R===m?"kemerkapi":a.win===0?"duz":y?(R+v)%2?"kemer":"izgara":v===2?Math.abs(R-T)<.6?"kemer":"duz":(R-Math.max(m,0))%2?"kemer":"duz",0,{}),n.pop()}if(m>=0){let y=(m+.5)*i/u-i/2;n.em=1.5;for(let b of[-1,1])n.beam([y+b*.16,c+g*.86,s/2+.12],[y,c+g*.97,s/2+.12],.045,"#3fae52");n.em=0,c>.3&&j.steps(n,y,s/2+.1,1.3,2,t.stone)}}n.with("kahsap",()=>{let m=pn("kahsap",.74);for(let g of[-1,1])for(let y of[-1,1])n.box(g*i/2,c,y*s/2,.3,l,.3,m,{j:.05});for(let g of[-1,1]){n.box(0,f-.14,g*s/2,i+.3,.2,.24,m,{j:.04}),n.box(g*i/2,f-.14,0,.24,.2,s+.3,m,{j:.04});for(let b=1;b<u;b++)a.open||n.box(-i/2+b*i/u,c,g*(s/2+.02),.17,l,.16,m,{j:.06});let y=Math.max(3,u*2);for(let b=0;b<=y;b++)n.beam([(b/y-.5)*i,f+.08,g*s*.4],[(b/y-.5)*i,f-.12,g*(s/2+.42)],.1,m)}});let x=(a.rh??s*.5)*1.25;if(!a.noroof){for(let m of[-1,1])n.with("ksiva",()=>n.gfill(m*(i/2-.03),f,0,s,x,pn("ksiva",.98),m)),n.with("kahsap",()=>{let g=pn("kahsap",.74);for(let y of[-1,1])n.beam([m*(i/2+.02),f,y*s*.27],[m*(i/2+.02),f+x*.8,0],.14,g),n.beam([m*(i/2+.02),f+x*.36,y*s*.3],[m*(i/2+.02),f+x*.36,0],.13,g);n.box(m*(i/2+.02),f,0,.16,x,.16,g)});n.gable(0,f,0,i,s,x,o,{trim:t.trim,e:.55,sag:-.12,ex:.6}),e>2&&!a.nofin&&j.antler(n,i/2+.5,f+x+.05,0,.66,Jt/2)}a.chim&&n.kit("Prop_Chimney2",i*.28,f+(a.rh??s*.5)*.3,-s*.16,0,[.62,.62,.62]),a.chim&&n.smokes.push(n.at(i*.28,f+(a.rh??s*.5)*.3+2,-s*.16).toArray()),Ia=null}function yn(n,t,e,i,s,r,a,o,c,l={}){if(n.push(s,l.y||0,r,l.ry||0),e===0&&Ui.Wall_Plaster_Straight){bx(n,t,l.t??i,a,o,c,l),n.pop();return}let f=Hi(t,l.t??i),u=l.base??.4;if(e===2&&Ui.Wall_Plaster_Straight){(l.long??a/o>1.18?Ax:Tx)(n,t,l.t??i,a,o,c,l,f),n.pop();return}if(e===0){u&&(n.box(0,0,0,a+.24,u,o+.24,t.stone2,{j:.04}),j.stones(n,a+.24,u,o+.24,(a+o)*5|0,t.stone));let x=Math.max(3,Math.round(c/.34)),m=c/x,g=$e("#2a1a0f");if(n.box(0,u,0,a-.1,c,o-.1,g,{j:0}),!l.open)for(let M=0;M<x;M++){let w=ze(t.wood,t.wood2,n.r()),S=u+M*m;for(let v of[-1,1])n.box(0,S+.015,v*(o/2-.06),a+(M%2?.3:0),m-.03,.16,w,{j:.09}),n.box(v*(a/2-.06),S+.015,0,.16,m-.03,o+(M%2?0:.3),w,{j:.09})}for(let M of[-1,1])for(let w of[-1,1])n.box(M*a/2,u,w*o/2,.26,c+.05,.26,t.dark,{j:.1});let y=l.rh??o*.62,b=u+c;if(!l.noroof){for(let M of[-1,1]){n.gfill(M*(a/2-.02),b,0,o,y,t.wood2,M);for(let w=0;w<4;w++){let S=(w-1.5)*o/5;n.box(M*(a/2+.02),b,S,.06,Math.max(.1,y*(1-Math.abs(S)/(o/2))-.08),.07,t.dark)}n.box(M*(a/2+.02),b-.06,0,.14,.16,o,t.dark)}if(n.gable(0,b,0,a,o,y,f,{trim:i>2?t.trim:t.post,e:l.e??.4,sag:.1,ex:.5,bat:l.bat}),i>2&&!l.nofin)for(let M of[-1,1])j.finial(n,M*(a/2+.4),b+y+.1,0,M,t)}}else if(e===1){let x=t.wall;n.box(0,0,0,a+.22,u,o+.22,t.stone2,{j:.04}),n.box(0,u,0,a,c,o,x,{tp:.96,j:.03});for(let g=0;g<0;g++){let y=n.r()*4|0,b=n.r()-.5,M=.3+n.r()*.3,w=u+n.r()*(c-.3),S=1-.04*(w-u)/c;y<2?n.box(b*(a-M)*S,w,(y?1:-1)*o/2*S,M,.17,.05,x,{j:.14}):n.box((y===2?1:-1)*a/2*S,w,b*(o-M)*S,.05,.17,M,x,{j:.14})}let m=u+c;if(!l.open){let g=Math.round(a/.8);for(let y=0;y<g;y++)for(let b of[1])n.beam([(y-(g-1)/2)*.8,m-.5,b*o/2*.9],[(y-(g-1)/2)*.8,m-.5,b*(o/2+.22)],.13,t.wood,{n:5})}if(n.box(0,m-.3,0,a*.963+.06,.3,o*.963+.06,i>2?t.trim:t.acc,{j:.02}),n.box(0,m-.02,0,a*.96+.2,.1,o*.96+.2,t.wall,{j:.02}),n.box(0,u,0,a+.06,.42,o+.06,t.stone2,{j:.03}),!l.noroof){n.box(0,m+.02,0,a*.96,.1,o*.96,ze(x,"#8a5f36",.3),{j:.02}),n.push(0,0,0);for(let[g,y,b,M]of[[0,1,a*.96,.2],[0,-1,a*.96,.2],[1,0,.2,o*.96],[-1,0,.2,o*.96]])n.box(g*(a*.48-.1),m,y*(o*.48-.1),b,.32,M,x,{j:.04});i>1&&!l.nocren&&j.crenel(n,a*.96-.2,o*.96-.2,m+.3,x),n.pop()}}else if(l.long??a/o>1.18){let x=Math.max(u,.5);n.box(0,0,0,a+.2,x,o+.2,t.stone,{j:.04}),j.stones(n,a+.2,x,o+.2,30,t.stone);let m=u+c-x;l.open||n.box(0,x,0,a-.06,m,o-.06,t.wall,{j:.02});let g=t.dark,y=x,b=x+m;for(let S of[-1,1])for(let v of[-1,1])n.box(S*a/2,y,v*o/2,.24,m,.24,g);let M=Math.max(2,Math.round(a/1.5));for(let S of[-1,1]){for(let v of[y,b-.16,y+m*.5])v!==y+m*.5&&(n.box(0,v,S*o/2,a+.12,.17,.16,g),n.box(S*a/2,v,0,.16,.17,o+.12,g));for(let v=1;v<M;v++)n.box(-a/2+v*a/M,y,S*o/2,.15,m,.13,g);for(let v of[-1,1])n.beam([v*(a/2-.1),y+.1,S*o/2],[v*(a/2-a/M+.1),b-.1,S*o/2],.12,g),n.beam([S*a/2,y+.1,v*(o/2-.1)],[S*a/2,b-.1,v*.2],.12,g)}let w=(l.rh??o*.5)*1.25;if(!l.noroof){for(let S of[-1,1]){n.gfill(S*(a/2-.03),b,0,o,w,t.wall,S);for(let v of[-1,1])n.beam([S*a/2,b,v*o*.25],[S*a/2,b+w*.75,0],.12,g);n.box(S*a/2,b,0,.14,w,.14,g),n.box(S*(a/2+.01),b-.05,0,.17,.18,o+.1,g)}n.gable(0,b,0,a,o,w,f,{trim:t.trim,e:.5,sag:-.12,ex:.55}),i>2&&!l.nofin&&j.antler(n,a/2+.45,b+w+.05,0,.62,Jt/2)}}else{let x=(a+o)/4,m=a/(2*x),g=o/(2*x);n.push(0,0,0,0,[m,1,g]);let y=c*.9;n.cyl(0,0,0,x+.12,x,u+y,16,t.stone,{j:.1}),l.open||j.rstones(n,x+.06,u+y,x*24|0,t.stone,0,x);for(let b=0;b<12;b++){let M=(b+.5)/12*6.283;n.box(Math.sin(M)*(x+.02),u*.3,Math.cos(M)*(x+.02),.2,u*.7+y,.2,t.dark,{ry:M,j:.1})}if(n.cyl(0,u+y-.06,0,x+.16,x+.16,.16,16,t.wood2),!l.noroof){let b=l.rh??x*.82;n.croof(0,u+y+.02,0,x+.62,b,Math.round(x*9),f,{r1:x*.22,bell:1,kind:3,j:.16}),n.cyl(0,u+y-.05,0,x+.7,x+.66,.12,18,i>2?t.trim:t.wood2,{cap:0}),n.cyl(0,u+y+b-.1,0,x*.25,x*.2,.3,9,t.stone,{cap:1,j:.1,top:"#241a14"}),l.smoke&&n.smokes.push(n.at(0,u+y+b+.3,0).toArray())}n.pop()}let h=e===2&&(l.long??a/o>1.18),d=h?o/2+.09:e===2?o/2+.1:e===1?o/2*.99+.02:o/2+.04,p=u;if(l.door!==0&&!l.open&&(j.door(n,t,e,l.dx||0,e===2&&!h?.1:p,d,0,l.dw||.9,Math.min(l.dh||1.35,c*.8)),u>.3&&e!==2&&j.steps(n,l.dx||0,d-.02,(l.dw||.9)+.5,2,t.stone)),!l.open&&l.win!==0){let x=p+c*.42,m=Math.min(.55,c*.3);if(e===2&&!h)for(let g of[-.95,.95,-1.75,1.75])j.win(n,t,e,Math.sin(g)*(a/2+.08),x,Math.cos(g)*(o/2+.08),g,m,m*1.1);else{let g=Math.floor((a-1.4)/1.5),y=l.fl||1;for(let b=0;b<y;b++)for(let M=0;M<g;M++){let w=M%2?1:-1,S=w*(1.1+(M>>1)*1.45);Math.abs(S)<a/2-.3&&j.win(n,t,e,S,p+c/y*(b+.4),d,0,m,m*1.15)}for(let b of[-1,1])for(let M=0;M<y;M++)o>2&&j.win(n,t,e,b*(a/2+.03)*(e===1?.985:1),p+c/y*(M+.4),0,b*Jt/2,m,m*1.15)}}l.chim&&(e!==2||h)&&j.chim(n,a*.28,u+c,-o*.16,(e===0?o*.62:.5)+.5,1,t.stone),n.pop()}function As(n,t,e,i,s,r,a,o,c={}){if(n.push(s,c.y||0,r),e===0&&Ui.Wall_Plaster_Straight){Sx(n,t,i,a,o,c),c.door&&j.door(n,t,0,0,.05,a*.97,0,.8,1.3),n.pop();return}if(e===0){n.box(0,0,0,a*2.1,o*.22,a*2.1,t.stone2,{tp:.95}),j.stones(n,a*2.05,o*.22,a*2.05,26,t.stone);let l=a*.92,f=o*.2;for(let u of[-1,1])for(let h of[-1,1])n.beam([u*l,f,h*l],[u*l*.82,o,h*l*.82],.2,t.dark);for(let u=0;u<3;u++){let h=f+(o-f)*u/3,d=f+(o-f)*(u+1)/3,p=1-.18*u/3,x=1-.18*(u+1)/3;for(let[m,g]of[[0,1],[0,-1],[1,1],[1,-1]]){let y=(b,M,w)=>m?[g*l*w,M,b*l*w]:[b*l*w,M,g*l*w];n.beam(y(-1,h,p),y(1,d,x),.1,t.wood2),n.beam(y(1,h,p),y(-1,d,x),.1,t.wood2),n.beam(y(-1,d,x),y(1,d,x),.13,t.wood)}}n.box(0,f,0,l*1.86,o-f,l*1.86,t.wall,{tp:.82,j:.02}),n.box(0,o,0,a*2.5,.16,a*2.5,t.wood2);for(let u of[-1,1])for(let h of[-1,1])n.box(u*a*1.05,o,h*a*1.05,.14,1.55,.14,t.dark);for(let u of[-1,1])n.box(0,o+.12,u*a*1.18,a*2.5,.55,.1,t.wood,{j:.1}),n.box(u*a*1.18,o+.12,0,.1,.55,a*2.5,t.wood,{j:.1});n.croof(0,o+1.5,0,a*2.15,a*1.05,4,Hi(t,i),{n:4,rot:Jt/4});for(let u=0;u<4;u++){let h=Jt/4+u*Jt/2;n.beam([Math.sin(h)*a*2.28,o+1.52,Math.cos(h)*a*2.28],[0,o+1.62+a*1.53,0],.14,t.trim)}n.beam([0,o+1.5+a*1.4,0],[0,o+2.5+a*1.6,0],.07,t.dark),j.flag(n,0,o+2.35+a*1.6,0,1,.5,t.ban,.4),j.cloth(n,0,o-.1,a*1.02,a*.7,o*.4,t.ban,t.gold),c.fire!==0&&j.brazier(n,0,0,.35,1.05,o+.14)}else if(e===1){let l=o*(c.wall?.8:.4),f=a*1.25;n.box(0,0,0,f*2.1,.45,f*2.1,t.stone2,{j:.03}),n.box(0,.3,0,f*2,l,f*2,t.wall,{tp:.97,j:.02}),n.box(0,l+.28,0,f*2.06,.12,f*2.06,t.wall),j.crenel(n,f*1.85,f*1.85,l+.4,t.wall,.3,.22);for(let h=0;h<4;h++)j.win(n,t,e,Math.sin(h*Jt/2)*f*1,l*.62,Math.cos(h*Jt/2)*f*1,h*Jt/2,.34,.45);let u=a*.78;n.cyl(0,l+.3,0,u,u*.82,o-l,8,t.wall,{rot:Jt/8});for(let h=0;h<4;h++)j.win(n,t,e,Math.sin(h*Jt/2)*u*.86,o*.74,Math.cos(h*Jt/2)*u*.86,h*Jt/2,.3,.42);n.cyl(0,o+.16,0,u*.85,u*1.35,.22,8,t.wall,{cap:1,rot:Jt/8});for(let h=0;h<16;h++){let d=h/16*6.283;n.cyl(Math.sin(d)*u*1.22,o+.38,Math.cos(d)*u*1.22,.05,.05,.34,5,t.wall)}n.cyl(0,o+.7,0,u*1.3,u*1.3,.08,8,t.wall,{cap:1,rot:Jt/8,bot:1});for(let h=0;h<8;h++){let d=h/8*6.283;n.cyl(Math.sin(d)*u*.8,o+.7,Math.cos(d)*u*.8,.09,.08,1.05,6,t.wall)}n.cyl(0,o+1.72,0,u*.98,u*.98,.1,12,t.wall,{cap:1,bot:1}),n.cyl(0,o+1.82,0,u*.92,u*.9,.22,12,t.wall,{smooth:1}),j.dome(n,0,o+2.02,0,u*.97,c.gold?t.gold:t.trim,{n:14}),c.fire!==0&&(n.fires.push([...n.at(0,o+.8,0).toArray(),.5]),n.lamps.push([...n.at(0,o+1.1,0).toArray(),1.1]))}else{let l=o*.52,f=t.dark;if(Ui.Wall_Plaster_Straight){n.with("kmoloz",()=>{n.cyl(0,0,0,a*1.22,a*1.1,.35,12,pn("kmoloz",.85),{cap:1,j:.04}),n.cyl(0,l-.02,0,a*1.12,a*1.02,.16,12,pn("kmoloz",.9),{cap:1,j:.04})});let h=Math.max(1,Math.round((l-.3)/1.5));for(let d=0;d<h;d++)Ro(n,a*1.02,.3+d*(l-.3)/h,(l-.3)/h,8,1,p=>p===0&&!d&&c.door?"kemerkapi":(p+d)%4===2?"kemer":"duz",{direk:0})}else n.cyl(0,0,0,a*1.12,a*.95,l,10,t.stone,{j:.05,cap:1}),j.rstones(n,a*1.1,l,60,t.stone,0,a*.96);for(let h=0;h<4;h++){let d=Jt/4+h*Jt/2,p=Math.sin(d),x=Math.cos(d);n.beam([p*a*1.75,-.1,x*a*1.75],[p*a*1.32,o*.45,x*a*1.32],.3,"#6e5539",{n:6,tp:.8}),n.beam([p*a*1.32,o*.43,x*a*1.32],[p*a*1.42,o,x*a*1.42],.24,"#6e5539",{n:6});let m=d+Jt/2;n.beam([p*a*1.34,o*.5,x*a*1.34],[Math.sin(m)*a*1.38,o*.92,Math.cos(m)*a*1.38],.13,t.wood,{n:5}),n.beam([Math.sin(m)*a*1.34,o*.5,Math.cos(m)*a*1.34],[p*a*1.38,o*.92,x*a*1.38],.13,t.wood,{n:5})}let u=a*1.08;n.box(0,o,0,u*2.3,.16,u*2.3,t.wood2);for(let h of[-1,1]){n.box(0,o+.14,h*u*1.1,u*2.3,.5,.1,t.wood),n.box(h*u*1.1,o+.14,0,.1,.5,u*2.3,t.wood),n.box(0,o+.62,h*u*1.1,u*2.4,.1,.16,f),n.box(h*u*1.1,o+.62,0,.16,.1,u*2.4,f);for(let d of[-1,1])n.box(h*u,o,d*u,.16,1.75,.16,f)}c.fire!==0&&j.brazier(n,0,0,.35,1.1,o+.14),n.croof(0,o+1.65,0,u*1.95,u*1.35,4,Hi(t,i),{n:4,rot:Jt/4}),i>1&&j.antler(n,0,o+1.65+u*1.35,0,.85)}c.door&&!(e===2&&Ui.Wall_Plaster_Straight)&&j.door(n,t,e,0,.05,e===2?a*1.14:e===1?a*1.26:a*1.11,0,.8,1.3),n.pop()}var Ex={main(n,t,e,i){n.push(0,.02,-.8);let s=.8+i*.056;if(n.push(0,0,0,0,s),e===0){let r=i>2?4.2:2.6,a=i>2?2:1;if(yn(n,t,0,i,0,-.4,8.4,5,r,{rh:3.3,door:0,chim:1,base:.6,fl:a,cum:0}),n.push(0,0,2.7,Jt/2),yn(n,t,0,i,.2,0,3.4,3.7,r-.15,{rh:2.7,door:0,base:.6,fl:a,gd:1,cum:0}),n.pop(),j.steps(n,0,4.35,2.4,3,t.stone),i>2&&(n.kit("Balcony_Cross_Straight",0,.6+r/2,3.9,0,[1.5,.8,.8]),n.with("kahsap",()=>{n.box(0,.52+r/2,4.5,3,.1,.8,pn("kahsap",.85));for(let o of[-1.3,1.3])n.beam([o,r/2-.1,4.25],[o,.55+r/2,4.8],.13,pn("kahsap",.8))})),n.push(0,r+1.75,4.56,0,1,Jt/2),n.with("kumas",()=>n.cyl(0,0,0,.4,.34,.08,6,t.ban,{cap:1})),n.cyl(0,-.02,0,.47,.47,.08,6,t.gold),n.pop(),i>1)for(let o of[-1,1])j.cloth(n,o*2.9,r*.95+.5,2.26,.7,1.7,t.ban,t.gold);if(i>3)for(let o of[-1,1])n.push(o*5.2,0,.3,Jt/2),yn(n,t,0,i,0,0,4.8,3,2.2,{rh:2.1,door:0,cum:0}),n.pop();if(i>4)for(let o of[-1,1])As(n,t,0,i,o*5.5,-3,1.05,6.4,{fire:0})}else if(e===1){let r=i>2?10:7,a=i>2?7.4:5.6,o=(u,h,d,p,x)=>{for(let m=0;m<p;m++){let g=(m-(p-1)/2)*x;n.push(u,.5,h,d),j.arch(n,g,0,.03,x*.66,1.55,0,"#3b2a1d",{em:.1,fr:t.wall,fw:.13,pt:1.15});for(let y of[-1,1])n.cyl(g+y*x*.42,0,.1,.1,.08,1.15,7,t.wall);n.pop()}},c=(u,h,d,p)=>{n.push(u,d,h,0,p),n.cyl(0,0,0,.52,.5,.95,8,t.wall);for(let x=0;x<4;x++)j.arch(n,Math.sin(x*Jt/2)*.5,.15,Math.cos(x*Jt/2)*.5,.3,.6,x*Jt/2,"#3b2a1d",{em:.25});n.cyl(0,.95,0,.64,.64,.08,8,t.wall,{cap:1,bot:1}),j.dome(n,0,1.06,0,.56,t.gold,{n:12}),n.pop()};n.box(0,0,0,r+.5,.5,a+.5,t.stone2,{j:.02}),n.box(0,.5,0,r,2.35,a,t.wall,{j:.02}),n.box(0,2.3,0,r+.07,.36,a+.07,t.trim),n.box(0,2.72,0,r+.28,.16,a+.28,t.wall);for(let[u,h,d,p]of[[0,a/2,r+.2,.16],[0,-a/2,r+.2,.16],[r/2,0,.16,a+.2],[-r/2,0,.16,a+.2]])n.box(u,2.86,h,d,.22,p,t.wall);let l=i>2?3:2;for(let u of[-1,1])o(u*(r/2+1.7)/2,a/2,0,l-(i>2?0:1),1.15),o(u*r/2,0,u*Jt/2,i>2?5:4,1.2);n.box(0,.5,a/2+.1,3,3.5,.7,t.wall,{j:.02}),n.box(0,3.55,a/2+.12,3.06,.34,.74,t.trim),n.box(0,3.95,a/2+.1,3.2,.14,.9,t.wall),j.arch(n,0,.5,a/2+.48,1.75,2.75,0,t.trim,{fr:t.wall,fw:.16,pt:1.2}),j.arch(n,0,.5,a/2+.52,1.15,2.1,0,"#3b2a1d",{em:.22,fr:t.gold,fw:.08,pt:1.2}),j.steps(n,0,a/2+.5,2.8,3,t.stone),n.box(0,2.8,-.2,5,1.5,4.4,t.wall,{j:.02}),n.box(0,3.95,-.2,5.07,.32,4.47,t.trim),n.box(0,4.27,-.2,5.25,.13,4.65,t.wall);let f=4.4;n.cyl(0,f,-.2,1.98,1.95,.75,20,t.wall);for(let u=0;u<10;u++)j.arch(n,Math.sin(u*.6283)*1.98,f+.14,-.2+Math.cos(u*.6283)*1.98,.34,.52,u*.6283,"#3b2a1d",{em:.3});if(j.dome(n,0,f+.75,-.2,[1.6,1.6,1.8,2,2.05,2.15][i],t.gold,{n:26,h:1.1}),i>1)for(let u of[-1,1])c(u*(r/2-.7),a/2-.7,2.88,1.1);if(i>2)for(let u of[-1,1])c(u*(r/2-.7),-a/2+.7,2.88,1.1),n.cyl(u*3.3,2.86,a/2-1.5,.95,.93,.35,14,t.wall),j.dome(n,u*3.3,3.2,a/2-1.5,.95,t.gold,{n:16});if(i>3)for(let u of[-1,1])for(let h of[-2,1.6])c(u*2.1,h,4.38,.85);if(i>4)for(let u of[-1,1])As(n,t,1,i,u*5.3,-4,.95,6,{gold:1});for(let u of[-1,1])j.palmPot(n,u*2,a/2+1.1),j.palmPot(n,u*4.2,a/2+.8)}else{yn(n,t,2,i,0,0,9,8.2,2.3,{rh:2.3,door:0,base:.4,long:0});for(let[r,a,o]of[[0,0,3.7],[Jt/2,4.1,0],[-Jt/2,-4.1,0]]){n.push(a,0,o,r),n.push(0,0,0,Jt/2),n.gable(0,2,0,2.6,2.7,1.5,Hi(t,i),{trim:t.trim,pole:0,e:.35}),n.gfill(-1.2,2,0,2.7,1.5,t.wall,-1),n.pop();for(let c of[-1,1])n.beam([c*1.1,0,1.2],[c*1.1,2.1,1.2],.26,t.dark,{n:6}),n.beam([c*1.1,1.3,1.2],[c*.4,2.05,1.2],.13,t.dark);n.em=1.4,j.arch(n,0,.1,.62,1.15,1.85,0,"#2f8a44",{em:1.4,fr:t.dark,fw:.2}),n.em=0,j.steps(n,0,1.2,2,3,t.stone),i>1&&j.antler(n,0,3.45,1.45,1),n.pop()}for(let r=0;r<16;r++){let a=r/16*6.283,o=(r+1)/16*6.283;n.beam([Math.sin(a)*2.1,4.55,Math.cos(a)*2],[Math.sin(o)*2.1,4.55,Math.cos(o)*2],.16,t.dark),r%2&&n.beam([Math.sin(a)*2.1,4.1,Math.cos(a)*2],[Math.sin(a)*2.45,4.95,Math.cos(a)*2.35],.1,t.dark,{tp:.3})}n.kind=3,n.with("yosun",()=>n.lathe(0,4.35,0,[[2.3,0],[1.6,.32],[.8,.5],[0,.55]],16,"#66803a")),n.kind=0,j.tree(n,0,4.75,0,[.5,.5,.68,.95,1.12,1.28][i]);for(let r of[-1,1])for(let a=0;a<(i>2?3:1);a++)j.rune(n,t,r*(3+a*1.05),5-a*1.25,1.9-a*.3,r*.3);if(i>4)for(let r of[-1,1])As(n,t,2,i,r*5.7,-3.2,.95,3.8,{})}n.pop(),n.pop();for(let r of[-1,1])j.brazier(n,r*3.1,6.6,1.05,1.15,0),i>1&&j.banner(n,t,r*4.4,5.3,3.8,1.15,0),i>3&&j.banner(n,t,r*6,3.4,3.8,1.15,0)},palace(n,t,e,i){let s=.78+i*.05;if(n.push(0,0,0,0,s),e===0){yn(n,t,0,i,-.6,0,5,3.6,3.6,{rh:2.6,fl:2,chim:1,dw:1.1,dh:1.6}),n.box(-.6,2.35,2.35,3,.12,1,t.wood2);for(let r of[-2,-.6,.8])n.beam([r,0,2.75],[r,2.35,2.75],.16,t.dark);for(let r=0;r<7;r++)n.box(-2+r*.47,2.45,2.8,.08,.5,.08,t.trim);n.box(-.6,2.95,2.8,3,.09,.1,t.dark),As(n,t,0,i,2.9,-.3,.95,i>2?5.4:3.8,{}),i>3&&(n.push(-3.9,0,.2,Jt/2),yn(n,t,0,i,0,0,3.6,2.4,1.8,{door:0}),n.pop())}else if(e===1){yn(n,t,1,i,0,-.6,5.6,3.6,3.2,{fl:2,door:0}),n.box(0,0,2,5.4,.5,1.6,t.stone2);for(let r=0;r<6;r++){let a=-2.35+r*.94;n.cyl(a,.5,2.4,.15,.12,1.9,8,"#f1dcb4",{smooth:1}),n.box(a,2.35,2.4,.36,.14,.36,t.trim),n.box(a,.5,2.4,.34,.12,.34,t.trim)}if(n.box(0,2.48,1.9,5.5,.22,1.5,t.wall),n.box(0,2.7,1.9,5.6,.1,1.6,t.trim),j.arch(n,0,.5,1.22,1.2,1.9,0,"#4a2f1c",{em:.7,fr:t.gold}),j.steps(n,0,2.8,2.2,3,t.stone),j.dome(n,0,3.7,-.6,1.25,t.trim,{n:18}),i>2)for(let r of[-1,1])n.cyl(r*2.2,3.7,-.6,.55,.55,.5,10,t.wall),j.dome(n,r*2.2,4.2,-.6,.6,t.gold,{n:12})}else yn(n,t,2,i,-.8,.2,5,4.6,2.3,{rh:1.7,smoke:1}),As(n,t,2,i,2.3,-.8,1.25,i>2?5.6:4,{fire:i>3?1:0}),i>2&&yn(n,t,2,i,-3.4,1.4,2.4,2.4,1.5,{});if(n.pop(),i>1)for(let r of[-1,1])j.banner(n,t,r*1.9,3.7,2.8,.9);for(let r of[-1,1])j.lamp(n,t,r*3.4,3.2,r<0?0:Jt)},tower(n,t,e,i){As(n,t,e,i,0,0,1.15+i*.06,3.6+i*.75,{door:1}),j.barrel(n,1.7,.8),j.crate(n,-1.7,.7,.6,.3),i>2&&j.banner(n,t,-1.5,1.7,2.6,.8)},acad(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),yn(n,t,e,i,-.5,0,4.6,3.4,2.4,{chim:0,rh:e===2?1.3:2});let r=i>2?4.2:3;e===0?(n.cyl(2.7,0,-.4,1.25,1.15,r,8,t.stone2,{j:.1}),j.push,n.push(2.7,0,-.4),j.rstones(n,1.22,r,34,t.stone,0,1.12),n.pop(),n.cyl(2.7,r,-.4,1.4,1.4,.18,8,t.dark,{cap:1})):(n.push(2.7,0,-.4),n.cyl(0,0,0,1.25,1.12,r,12,t.wall,{j:.04}),e===2&&Ui.Wall_Plaster_Straight?(Ro(n,1.24,0,r/2,8,1,c=>c%4===1?"kemer":"duz",{direk:0}),Ro(n,1.2,r/2,r/2,8,0,c=>c%2?"kemer":"izgara",{dk:.16})):j.rstones(n,1.22,r,24,e===1?t.wall:t.stone,0,1.1),n.pop(),n.cyl(2.7,r,-.4,1.35,1.35,.18,12,t.trim,{cap:1}));for(let c=0;c<4;c++)j.win(n,t,e,2.7+Math.sin(c*Jt/2+.3)*1.2,r*.62,-.4+Math.cos(c*Jt/2+.3)*1.2,c*Jt/2+.3,.36,.5);let a=n.sub([2.7,r+1.15,-.4],[0,1,0],.35),o=(c,l,f,u)=>{a.push(0,0,0,0,1,l,f);for(let h=0;h<18;h++){let d=h/18*6.283,p=(h+1)/18*6.283;a.beam([Math.sin(d)*c,0,Math.cos(d)*c],[Math.sin(p)*c,0,Math.cos(p)*c],.08,u)}a.pop()};o(.95,0,0,"#e2b244"),o(.9,Jt/2,0,"#c9912f"),o(.82,.5,Jt/2,"#e2b244"),a.em=.7,a.ball(0,0,0,.3,"#5fb7e6",{d:1,smooth:1}),a.em=0,a.beam([0,-1.05,0],[0,1.05,0],.05,"#8a6420"),n.cyl(2.7,r+.1,-.4,.5,.12,.3,8,t.dark),n.pop(),n.box(-2.2,.55,2.6,1.3,.1,.7,t.wood2);for(let c of[-1,1])n.box(-2.2+c*.5,0,2.6,.1,.55,.5,t.dark);n.box(-2.4,.65,2.6,.34,.1,.26,"#a83a2c",{ry:.3}),n.box(-1.95,.65,2.55,.3,.16,.24,"#2d5fa8",{ry:-.2}),n.cyl(-2.7,.65,2.7,.05,.05,.25,5,"#f3ead2"),j.lamp(n,t,1.4,2.9,0),i>2&&j.banner(n,t,-3.3,1.8,2.7,.85)},embassy(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),yn(n,t,e,i,0,-.4,4.2,3.2,2.5,{fl:1,rh:e===2?1.4:2.1}),e!==2){for(let a of[-1,1])n.beam([a*1.1,0,2.2],[a*1.1,2.1,2.2],.18,e?"#f1dcb4":t.dark,{n:7});n.box(0,2.1,1.75,2.6,.12,1.2,t.wood2),n.push(0,0,0),n.slope([-1.4,2.2,2.6],[1.4,2.2,2.6],[1.3,2.8,1.2],[-1.3,2.8,1.2],4,.4,Hi(t,i),{}),n.pop()}n.pop();let r=["#2c62a8","#17898c","#3f7d3a","#a8432f","#d99a2b","#8a4a9a"];for(let a=0;a<2+i;a++){let o=-1.15+a*2.3/(1+i),c=Math.sin(o)*3.2,l=Math.cos(o)*2.6+.5;n.beam([c,0,l],[c,3.4,l],.09,t.dark,{n:5}),n.ball(c,3.45,l,.1,t.trim,{d:0}),j.flag(n,c,3,l,1.15,.75,r[a%6],.25)}j.lamp(n,t,-1.6,3,Jt)},market(n,t,e,i){let s=2+i,r=[["#c2402e","#f3e6c6"],[t.ban,"#f3e6c6"],["#d99a2b","#f3e6c6"],["#3f8a4a","#f3e6c6"],["#8a4a9a","#f3e6c6"]];i>2&&(n.push(0,0,-1.9,0,.72),yn(n,t,e,i,0,0,4.6,2.8,2.2,{}),n.pop());for(let a=0;a<s;a++){let o=s<4?-1.1+a*2.2/(s-1):-1.75+a*3.5/(s-1),c=2.75;n.push(Math.sin(o)*c,0,Math.cos(o)*c*.8-.2,o+(Math.abs(o)>1.2,0));let l=r[a%5];for(let h of[-1,1])for(let d of[-1,1])n.box(h*.75,0,d*.5,.09,d<0?1.9:1.5,.09,t.dark);n.box(0,0,.45,1.5,.66,.5,t.wood2,{j:.08}),n.box(0,.66,.45,1.6,.07,.6,t.wood);let f=n.kind;n.kind=4;for(let h=0;h<6;h++){let d=-.95+h*.3167,p=d+.3167;n.quad([d,1.42,.95],[p,1.42,.95],[p,2.05,-.6],[d,2.05,-.6],l[h%2]),n.quad([p,1.38,.95],[d,1.38,.95],[d,2.01,-.6],[p,2.01,-.6],ze(l[h%2],"#000",.4)),n.quad([d,1.2,.97],[p,1.2,.97],[p,1.42,.95],[d,1.42,.95],l[h%2])}n.kind=f;let u=["#d23b2a","#e08a22","#7fae35","#e2c23c","#8a5bb0"][a%5];for(let h=0;h<14;h++)n.ball(-.6+h%7*.2,.79,.32+(h/7|0)*.22,.09,u,{d:0,j:.2});n.pop()}j.crate(n,-1,1.1,.55,.4),j.barrel(n,.9,1.2,.9),j.sack(n,.2,1.6,.36),j.sack(n,-.25,1.3,.32),i>1&&j.cart(n,.1,3.2,.7,"#c07a35"),j.lamp(n,t,-3.3,1.6,0)},smith(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),yn(n,t,e,i,-1,-.5,3.4,3.2,2,{rh:e===2?1.2:1.9,chim:0}),e===1){n.cyl(-1,2.4,-.5,1.3,1.28,.3,16,t.wall),j.dome(n,-1,2.7,-.5,1.25,t.trim,{n:18});for(let r of[-2.4,.4])n.cyl(r,2.3,-1.6,.16,.16,1.9,9,t.cop,{smooth:1}),n.cyl(r,4.1,-1.6,.24,.24,.16,9,t.cop,{cap:1,top:"#2a1c14"}),n.smokes.push(n.at(r,4.4,-1.6).toArray())}if(e===1){n.push(1.9,0,.2),n.with("kaya",()=>{for(let a of[-1,1])for(let o of[-.7,.7])n.box(a*.7,0,o,.3,.5,.3,"#8a8177");n.box(0,.45,0,1.9,.22,1.9,"#8a8177")}),n.with("altin",()=>n.lathe(0,.66,0,[[.95,0],[1,.4],[.85,1],[.45,1.45],[.3,1.6]],16,"#8f6a50")),j.arch(n,0,.74,.99,.75,.8,0,"#ff6a14",{em:1.9,fr:"#5c4a3e",fw:.14}),n.fires.push([...n.at(0,.8,.9).toArray(),.45]);let r=[[0,2.2,0],[0,2.75,0],[-.35,3.05,-.1],[-1,3.05,-.3]];n.with("altin",()=>{for(let a=0;a<3;a++)n.beam(r[a],r[a+1],.42,t.cop,{n:9,e:.08})}),n.pop(),j.awning(n,t,3.1,-1,1.7,1.9,1.7,Jt/2,"#b9804f","#cf9a68");for(let[a,o,c]of[[3,1.3,1.1],[2.9,2,.8],[-2.6,1.9,1.2],[-3.1,1.3,.9],[-2,2.3,.8],[.7,1.7,.9]])j.pot(n,a,o,c,c>1?"#a8653f":"#b8734f")}else{n.push(1.8,0,-.7),n.box(0,0,0,2.2,.85,1.9,t.stone2,{j:.05}),j.stones(n,2.2,.85,1.9,34,t.stone),n.em=2.2,n.box(0,.82,.35,1.2,.07,.8,e===2?"#35c455":"#ff6212",{j:0}),e===2&&n.ball(0,1.05,.35,.3,"#4fdc6e",{d:1,smooth:1}),n.em=0;for(let r=0;r<12;r++)n.ball((n.r()-.5)*1.1,.9,.35+(n.r()-.5)*.7,.11,"#2a2220",{d:0});n.box(0,.85,-.6,1.9,1.1,.7,t.stone2),n.box(0,1.95,-.4,2,.5,1.1,t.stone,{tp:.55}),j.chim(n,0,2.4,-.45,1.3+i*.22,1.3,t.stone),e!==2&&n.fires.push([...n.at(0,.95,.35).toArray(),.9]);for(let r of[-1,1])n.beam([r*1.35,0,1.7],[r*1.35,2.5,1.7],.18,t.dark);if(j.arch(n,0,.95,-.22,1.3,.95,0,e===2?"#3fdc66":"#ff6a14",{em:1.6,fr:t.stone,fw:.2}),n.slope([-1.75,2.45,1.95],[1.75,2.45,1.95],[1.75,3.25,-.4],[-1.75,3.25,-.4],5,.42,Hi(t,i)),n.pop(),e===0)j.shield(n,3.3,1.2,.5),j.shield(n,3.6,.4,.8,"#a8432f");else{j.rune(n,t,-2.9,2.2,1.7,.4),n.box(3.2,.5,1.4,.6,.1,1.5,t.wood2,{ry:.3});for(let r of[.9,1.9])n.box(3.2,0,r,.4,.5,.12,t.dark,{ry:.3})}}n.pop(),j.anvil(n,1.3,1.9),n.workers.push([1.3,2.5,Jt,1]),j.barrel(n,2.7,2,.95),e!==1&&j.rack(n,t,-1.3,2.4,.1),i>2&&(e===0&&j.rack(n,t,-2.9,1.7,.7),n.box(3,0,.4,.9,.35,.6,"#5d6066",{j:.1}),n.box(3,.35,.4,.6,.25,.45,"#80858c"))},ware(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),yn(n,t,e,i,0,-.4,5.4,3.9,2.3,{rh:e===2?1.6:2.5,dw:1.9,dh:1.75,win:0}),i>3&&yn(n,t,e,i,e===2?3.4:3.7,.4,2.2,2.6,1.6,{win:0}),n.pop();let r=2+i*2;for(let a=0;a<r;a++){let o=a%2?1:-1,c=o*(1.7+(a>>1)%3*.72),l=2.35+a%3*.28;a%3?j.crate(n,c,l,.62,n.r()):j.barrel(n,c,l),a>5&&j.crate(n,c-o*.1,l,.5,n.r(),.62)}j.logs(n,-3,.5,Math.min(4,1+i),2,0),e===1&&(j.awning(n,t,2.9,2.4,2.4,1.6,1.5,0),j.pot(n,-2.9,2.2,1.1)),i>1&&j.cart(n,.4,3.4,1.1,"c")},gran(n,t,e,i){let s=Math.min(4,1+Math.ceil(i/1.5)),r=[[0,-.6],[-2.3,.6],[2.3,.5],[0,2.2]];for(let a=0;a<s;a++){let[o,c]=s===1?[0,0]:r[a],l=a?.95:1.25+i*.05,f=a?1.9:2.5+i*.16;n.push(o,0,c);for(let u=0;u<6;u++){let h=u/6*6.283;n.beam([Math.sin(h)*l*.8,0,Math.cos(h)*l*.8],[Math.sin(h)*l*.8,.6,Math.cos(h)*l*.8],.2,t.dark)}if(n.cyl(0,.55,0,l+.15,l+.15,.14,14,t.wood2,{cap:1,bot:1}),e===0){for(let u=0;u<14;u++){let h=u/14*6.283;n.box(Math.sin(h)*l,.69,Math.cos(h)*l,l*.46,f,.14,t.wood2,{ry:h,j:.16})}n.cyl(0,.69,0,l,l,f,12,t.dark);for(let u of[.3,.72])n.cyl(0,.69+f*u,0,l+.11,l+.11,.12,14,"#4b4d52")}else n.cyl(0,.69,0,l,l*(e===1?.9:1),f,14,e===1?t.wall:t.stone,{j:.05}),e===2&&Ui.Wall_Plaster_Straight?Ro(n,l*1.02,.69,f,8,1,()=>"duz",{dk:.16}):e===2?j.rstones(n,l+.02,f,34,t.stone,.69):n.cyl(0,.69+f*.7,0,l*.96,l*.95,.16,14,t.trim);e===1?j.dome(n,0,.69+f,0,l*.95,t.wall,{n:14}):n.croof(0,.66+f,0,l+.5,l*1.15,16,Hi(t,i),{bell:1,kind:e===2?3:1}),j.door(n,t,e,0,.75,l+.08,0,.6,.95),n.beam([-.22,.72,l+.1],[-.22,0,l+.95],.07,t.wood),n.beam([.22,.72,l+.1],[.22,0,l+.95],.07,t.wood);for(let u=1;u<5;u++){let h=u/5;n.beam([-.22,.72*(1-h),l+.1+.85*h],[.22,.72*(1-h),l+.1+.85*h],.06,t.wood)}n.pop()}for(let a=0;a<2+i;a++)j.sack(n,1.2+a%3*.5,2.6+(a/3|0)*.45,.36);i>1&&j.cart(n,-1.7,3,-.8,"g")},barr(n,t,e,i){let s=.82+i*.04;if(e===1){n.push(0,0,0,0,s);let r=4.7,a=-4,o=3.6,c=1.5+i*.12,l=(u,h,d,p)=>{n.push(u,0,h,p),n.box(0,0,0,d,.42,.74,t.stone2),n.box(0,.4,0,d,c,.62,t.wall,{j:.02}),n.box(0,.4+c,.22,d,.22,.16,t.wall);let x=Math.round(d/.62);for(let m=0;m<x;m++)n.box(-d/2+(m+.5)*d/x,.62+c,.22,.32,.28,.2,t.wall,{j:.04});n.pop()},f=(u,h,d,p)=>{n.push(u,0,h),n.box(0,0,0,d*2+.14,.5,d*2+.14,t.stone2),n.box(0,.45,0,d*2,p,d*2,t.wall,{tp:.97,j:.02}),n.box(0,p+.4,0,d*2+.12,.14,d*2+.12,t.wall),j.crenel(n,d*1.9,d*1.9,p+.5,t.wall,.32,.24);for(let x=0;x<4;x++)j.win(n,t,1,Math.sin(x*Jt/2)*d*.99,p*.62,Math.cos(x*Jt/2)*d*.99,x*Jt/2,.38,.5);n.pop()};l(0,a,2*r,Jt),l(-r,(a+o)/2,o-a,-Jt/2),l(r,(a+o)/2,o-a,Jt/2);for(let u of[-1,1])l(u*(r/2+.65),o,r-1.3,0);f(-1.6,-3,1.5,i>2?4.3:3);for(let u of[-1,1])f(u*r,o,.85,c+.8),f(u*r,a,i>1?1:.8,c+1.1);n.box(0,0,o,2.7,c+1.4,1,t.wall,{j:.02}),j.arch(n,0,0,o+.52,1.35,c+.55,0,"#3b2a1d",{fr:t.stone2,fw:.18,pt:1.15}),n.box(0,c+1.35,o,2.85,.13,1.15,t.wall),j.crenel(n,2.6,.9,c+1.45,t.wall),j.tent(n,t,1.9,-.9,1.35,1.9);for(let u of[-1,1])j.cloth(n,u*1.75,c+.4,o+.36,.55,1.2,"#c89a42","#7a5a3c");j.dummy(n,-2.6,1.2,.3),j.target(n,3.4,1.7,-.6),j.rack(n,t,-.6,.2,.1),n.pop(),n.workers.push([-1.8*s,1.5*s,-1.2,1]),j.brazier(n,1.7,4.4,.9);return}if(e===2){n.push(-.5,0,-1.8,0,s);let r=6.6,a=3.8,o=3.1;n.box(0,0,0,r+.2,.6,a+.3,t.stone,{j:.04});for(let c of[-1,1]){n.vfill(c*r/2,.55,0,a,o,t.wood2,c);for(let l of[-1,0,1])n.box(c*(r/2+.03),.55,l,.1,o*(l?.8:1),.14,t.dark)}n.vault(0,.55,0,r,a,o,t.roof,t.trim),n.push(.4,0,a/2-.1),n.push(0,0,0,Jt/2),n.gable(0,1.95,0,1.6,1.9,1.1,t.roof,{trim:t.trim,pole:0,e:.25}),n.gfill(-.75,1.95,0,1.9,1.1,t.wood2,-1),n.pop();for(let c of[-1,1])n.box(c*.8,0,.7,.2,2,.2,t.dark);j.arch(n,0,.3,.72,.95,1.5,0,t.door,{fr:t.dark,fw:.16}),j.steps(n,0,.75,1.5,2,t.stone),n.push(0,2.35,.82,0,1,Jt/2),n.em=1.5,n.cyl(0,0,0,.24,.24,.05,10,"#3fae52",{cap:1}),n.em=0,n.pop(),n.pop();for(let c of[-2,2.3])j.win(n,t,2,c,1.05,a/2+.02,0,.5,.6);n.pop(),j.low(n,t,[[1.4,4.2],[4.4,4.2],[4.4,-.6]]),j.low(n,t,[[-1.2,4.2],[-4,4.2],[-4,2]]),j.target(n,3.5,.1,-.55),j.target(n,3.6,1.3,-.7),i>1&&j.target(n,3.5,2.5,-.9),j.dummy(n,-2.6,2.4,.3),j.rack(n,t,-.9,1.3,.1),j.banner(n,t,-1.2,4.7,2.9,.9),i>1&&j.banner(n,t,4.3,-.3,3.2,.9),n.workers.push([1.6,2.4,1.2,1]),i>3&&As(n,t,2,i,-4,-3,.85,4,{});return}if(n.push(0,0,0,0,s),yn(n,t,0,1,-.6,-1.8,6.4,3.2,2.2,{rh:2.2,chim:1,bat:1}),n.push(-.6,3.5,-.65,Jt/2),n.gable(0,0,0,1.7,1.3,.8,t.low,{e:.15,trim:t.trim}),n.gfill(-.75,0,0,1.3,.8,t.wood,-1),n.pop(),i>1&&(n.push(-4.2,0,-1.8,0),n.box(0,0,0,1.4,.4,2.4,t.stone2),n.box(0,.4,0,1.3,1.3,2.3,t.wood),n.push(0,0,0,-Jt/2),n.slope([-1.4,1.6,1],[1.4,1.6,1],[1.4,2.4,-.8],[-1.4,2.4,-.8],4,.4,t.low),n.pop(),n.pop()),i>2&&As(n,t,0,1,3.8,-2,.85,4,{}),i>1)for(let r of[-2.4,1.3])j.cloth(n,r,2.5,.02,.55,1.5,t.ban,t.gold);if(n.pop(),j.fence(n,[[-4.2,.6],[-4.2,3.9],[-.9,4.3]],t.wood2),j.fence(n,[[.9,4.3],[4.2,3.9],[4.2,.6]],t.wood2),j.dummy(n,-2.9,1.7,.3),j.dummy(n,-1.7,2.6,-.2),j.target(n,3.2,1,-.5),i>1&&j.target(n,2,.9,-.2),j.rack(n,t,.3,.9,0),i>2&&j.rack(n,t,-3.3,3.2,.7),n.workers.push([-2.4,2.1,-1.2,1],[1.8,2.9,2.6,1]),j.brazier(n,3.6,3.2,.9),i>1)for(let r of[-1,1])j.banner(n,t,r*1.05,4.3,2.9,.85)},stab(n,t,e,i){let s=2+Math.ceil(i/2),r=s*1.35;n.push(0,0,-1.7,0,.95),n.box(0,0,-.9,r+.3,2,.16,t.wood,{j:.05});for(let o=0;o<=s;o++){let c=-r/2+o*1.35;n.box(c,0,0,.12,1.25,1.9,t.wood2,{j:.1}),n.box(c,0,.95,.2,2.05,.2,t.dark),n.box(c,0,-.85,.2,2.05,.2,t.dark)}for(let o=0;o<s;o++){let c=-r/2+(o+.5)*1.35;n.box(c,.02,0,1.2,.06,1.7,"#c79f45",{j:.1}),o<s-1&&j.horse(n,c,.15,.05,["#7a4a28","#3b2a20","#c9b79c","#96602e"][o%4]),n.box(c,.75,.98,1.1,.1,.08,t.wood2)}n.gable(0,2,0,r+.3,2.5,1.25,Hi(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1,e:.45});for(let o of[-1,1])n.gfill(o*(r/2+.1),2,0,2.5,1.25,t.wall,o);n.pop(),j.fence(n,[[-4,-.2],[-4,3.6],[-1,4],[2.6,3.8],[3.9,2.4],[3.9,-.2]],t.wood2),j.horse(n,-1.7,1.9,1.1,"#96602e"),i>2&&j.horse(n,1.7,2.1,-.7,"#3b2a20"),i>1&&j.hay(n,3,.6,.95),j.bale(n,-3.1,.5,.4),j.bale(n,-3.2,1.1,.1),n.box(.2,0,3.1,1.5,.36,.5,t.wood2),n.box(.2,.3,3.1,1.3,.07,.34,"#3f87a8")},work(n,t,e,i){let s=.85+i*.04;n.push(-1.2,0,-1,0,s);for(let r of[-2,0,2])for(let a of[-1.4,1.4])n.box(r,0,a,.24,2.3,.24,t.dark);n.box(0,0,-1.4,4.2,2,.14,t.wood,{j:.05}),n.box(-2,0,-.6,.14,1.4,1.6,t.wood2),n.gable(0,2.3,0,4.4,3.2,1.6,Hi(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1});for(let r of[-1,1])n.gfill(r*2.1,2.3,0,3.2,1.6,t.wood2,r);n.box(-.7,.7,-.6,1.9,.12,.8,t.wood2);for(let r of[-1,1])n.box(-.7+r*.8,0,-.6,.12,.7,.6,t.dark);j.wheel(n,-.4,.95,-.5,.3),j.wheel(n,1.4,.5,-1.1,.5),n.pop(),n.push(1.9,0,1.6,-.5,.95+i*.05);for(let r of[-1,1]){n.box(r*.55,.4,0,.18,.2,2.6,t.wood);for(let a of[-.95,.95])j.wheel(n,r*.78,.42,a,.42);n.beam([r*.55,.55,-.4],[r*.5,1.7,.1],.15,t.dark),n.beam([r*.55,.55,.7],[r*.5,1.7,.1],.15,t.dark)}n.beam([-.65,1.65,.1],[.65,1.65,.1],.16,t.wood2),n.beam([-.6,.5,-1.15],[.6,.5,-1.15],.16,t.wood2),n.beam([0,.75,.75],[0,2.5,-1.2],.15,t.wood2),n.lathe(0,2.45,-1.25,[[.1,0],[.34,.18],[.36,.3],[.2,.16],[0,.14]],8,"#6d4727"),n.ball(0,2.75,-1.25,.24,"#7d7f80",{d:1}),n.box(0,.75,.85,.6,.5,.5,"#5e5f62"),n.pop(),j.logs(n,-3.2,2,Math.min(4,2+(i>>1)),2.2,.3),n.box(-.6,.62,2.6,1.8,.14,.3,t.wood2);for(let r of[-1,1])n.beam([-.6+r*.6,0,2.4],[-.6+r*.55,.65,2.6],.09,t.dark),n.beam([-.6+r*.6,0,2.8],[-.6+r*.55,.65,2.6],.09,t.dark);if(n.workers.push([-.6,3.1,Jt,1]),i>3){n.push(3.4,0,-1.4,.2),n.box(0,.3,0,1,.16,2.2,t.wood);for(let r of[-1,1])for(let a of[-.8,.8])j.wheel(n,r*.6,.34,a,.34);n.gable(0,1.2,0,1.2,1.1,.5,t.wood2,{rows:3}),n.beam([0,.85,-1],[0,.85,1.8],.26,t.dark,{n:7}),n.pop()}},cranny(n,t,e,i){let s=.8+i*.06;n.push(0,0,-.3,0,s);let r=e===0?"#8f9aa6":e===1?"#cfa66c":"#5b8a3a";n.kind=e===2?3:1,n.with(e===2?"yosun":e===1?"kumtasi":"kaya",()=>n.ball(0,.1,-.5,2.2,r,{d:2,rough:.06,sy:.72,j:.03})),n.kind=0,j.rocks(n,0,-.4,9,2.4,t.stone2,.5),n.box(0,0,1.2,2,1.7,.9,t.stone2,{j:.05}),j.push,n.push(0,0,1.2),j.stones(n,2,1.7,.9,30,t.stone),n.pop(),n.box(0,1.65,1.35,2.4,.26,1.2,t.stone),j.door(n,t,0,0,.05,1.68,0,1,1.35),n.pop(),j.barrel(n,1.7,1.4,.8),j.lamp(n,t,-1.6,1.7,Jt,1.6),i>2&&j.crate(n,1.9,.5,.5,.5)},treas(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),e===0?yn(n,t,0,i,0,-.4,3.8,3.2,2.2,{rh:2,win:0,base:1,dw:1.1,dh:1.5}):e===1?(yn(n,t,1,i,0,-.4,3.9,3.4,2.7,{win:0,dw:1.2,dh:1.7}),j.dome(n,0,3.2,-.4,1.2,t.gold,{n:18})):yn(n,t,2,i,0,-.4,4,3.8,2.4,{win:0,dw:1.1,dh:1.6}),i>1)for(let a of[-1,1])for(let o of[-1.9,1.2])n.cyl(a*2.05,0,o,.42,.36,3,8,t.stone,{j:.08}),n.cyl(a*2.05,3,o,.5,.5,.16,8,t.trim,{cap:1}),i>3&&(e===1?j.dome(n,a*2.05,3.2,o,.5,t.gold,{n:12}):n.croof(a*2.05,3.15,o,.62,.7,8,Hi(t,i)));n.pop(),n.kind=2;let r=14+i*14;n.lathe(-1.9,0,2.5,[[.6+i*.05,0],[.4+i*.04,.2+i*.02],[.12,.4+i*.05],[0,.44+i*.05]],9,"#e6ac2a");for(let a=0;a<r;a++){let o=n.r()*6.28,c=Math.sqrt(n.r())*(.7+i*.06),l=Math.max(.02,(.42+i*.05)*(1-c/(.62+i*.05)));n.cyl(-1.9+Math.sin(o)*c,l,2.5+Math.cos(o)*c,.085,.085,.035,6,n.j("#f5c53c",.15),{cap:1})}n.kind=0,n.push(1.7,0,2.5,-.3),n.box(0,0,0,.95,.42,.6,"#7a4a26"),n.kind=2,n.box(0,.4,0,.82,.1,.48,"#f0bd38"),n.kind=0,n.box(0,.46,-.34,.95,.1,.55,"#7a4a26",{rx:-1.1});for(let a of[-1,0,1])n.box(a*.4,0,.01,.08,.44,.64,t.trim);n.pop();for(let a of[-1,1])j.brazier(n,a*1.05,2.3,.85,.8)},rally(n,t,e,i){n.cyl(0,-.12,0,3.2,3.1,.2,24,t.stone2,{cap:1,top:ze(t.stone,"#7b6a50",.35),j:.1});for(let r=0;r<12;r++){let a=r/12*6.283;n.ball(Math.sin(a)*.85,.14,Math.cos(a)*.85,.2,t.stone2,{d:1,j:.15})}for(let r=0;r<6;r++){let a=r*1.05;n.beam([Math.sin(a)*.62,.1,Math.cos(a)*.62],[Math.sin(a)*-.06,.85,Math.cos(a)*-.06],.14,"#4a2f1a",{n:5})}n.em=1.6,n.ball(0,.16,0,.42,"#ff6212",{d:1,sy:.4}),n.em=0,n.fires.push([...n.at(0,.3,0).toArray(),1.7+i*.12]),n.smokes.push(n.at(0,1.9,0).toArray());for(let r=0;r<4;r++){let a=.8+r*1.571;n.push(Math.sin(a)*1.9,.08,Math.cos(a)*1.9,a),n.push(-.55,.16,0,0,1,0,-Jt/2),n.cyl(0,0,0,.17,.17,1.1,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop()}let s=1+i;for(let r=0;r<s;r++){let a=Jt+(r-(s-1)/2)*.52;j.banner(n,t,Math.sin(a)*3,Math.cos(a)*3,3+(r===s>>1?.7:0),.95)}for(let r=0;r<Math.min(3,i-1);r++){let a=[2.2,4.1,1.45][r],o=Math.sin(a)*4.1,c=Math.cos(a)*3.6;n.push(o,0,c,a+Jt);let l=n.kind;n.kind=4;let f=r%2?"#e8dcc0":t.ban,u=.95,h=1.15,d=1.5;for(let p of[-1,1]){let x=[p*u,0,h],m=[p*u,0,-h],g=[0,d,-h],y=[0,d,h];n.quad(x,m,g,y,n.j(f,.03)),n.quad(y,g,m,x,n.j(f,.03))}n.tri([u,0,-h],[0,d,-h],[-u,0,-h],ze(f,"#000",.2)),n.tri([-u,0,h],[-.18,0,h],[0,d,h],$e(f)),n.tri([.18,0,h],[u,0,h],[0,d,h],$e(f)),n.tri([-.18,0,h-.02],[.18,0,h-.02],[0,d,h-.02],$e("#2a1c12")),n.kind=l,n.pop()}},trap(n,t,e,i){n.lathe(0,-.5,0,[[1.4,0],[1.75,.55],[2.1,.75],[2.35,.62],[2.5,.48]],16,"#6b4c2c"),n.cyl(0,-.48,0,1.45,1.45,.02,14,"#2d1d10",{cap:1,top:"#23160c"});for(let s=0;s<6+i*3;s++){let r=n.r()*6.28,a=Math.sqrt(n.r())*1.2;n.beam([Math.sin(r)*a,-.45,Math.cos(r)*a],[Math.sin(r)*a*.9,.35+n.r()*.3,Math.cos(r)*a*.9],.14,"#a5794a",{tp:.05})}for(let s=0;s<10;s++){let r=s/10*6.28;n.beam([Math.sin(r)*2.3,0,Math.cos(r)*2.3],[Math.sin(r)*2.9,.75,Math.cos(r)*2.9],.13,t.wood2,{tp:.1})}},f0(n,t,e,i){let s=.85+i*.04;n.push(0,0,0,0,s),yn(n,t,e,i,-.2,-.3,3.8,3,1.9,{rh:e===2?1.2:1.9}),n.pop();let r=n.sub([-3.05*s+.25,1.05,-.3],[1,0,0],-.8);for(let a of[-.35,.35])for(let o=0;o<12;o++){let c=o/12*6.283,l=(o+1)/12*6.283,f=1.55;r.beam([a,Math.sin(c)*f,Math.cos(c)*f],[a,Math.sin(l)*f,Math.cos(l)*f],.13,t.dark),o%2&&r.beam([a,0,0],[a,Math.sin(c)*f,Math.cos(c)*f],.09,t.wood2)}for(let a=0;a<12;a++){let o=a/12*6.283;r.push(0,Math.sin(o)*1.45,Math.cos(o)*1.45,0,1,-o),r.box(0,-.04,0,.8,.07,.5,t.wood2),r.pop()}n.beam([-3.4*s,1.05,-.3],[-1.6,1.05,-.3],.18,t.dark,{n:6}),n.box(-3.45*s,-1,-.3,.2,2.2,.3,t.dark),j.logs(n,2.4,1.6,Math.min(5,2+i),2.4,.15),i>1&&j.logs(n,.2,3,Math.min(4,1+i),2,1.6,.17),n.box(1.6,.5,3.4,1.6,.1,.7,t.wood2),n.box(1.6,0,3.4,.9,.5,.5,t.dark),n.cyl(1.7,.6,3.4,.01,.01,.01,3,"#aaa"),n.push(1.7,.6,3.4,0,1,0,Jt/2),n.cyl(0,-.02,0,.34,.34,.04,14,"#c3c9ce",{cap:1,bot:1}),n.pop(),n.workers.push([.9,3.6,1.6,1]);for(let a=0;a<4;a++)n.cyl(-1.4+n.r()*1.5,0,2+n.r(),.22,.17,.3,7,"#7a5230",{cap:1,top:"#d9ae74"})},f1(n,t,e,i){for(let s=0;s<12;s++)n.box(-1-s*.42,.22,.4,.38,.1,1.7,t.wood2,{j:.16});for(let s=0;s<4;s++)for(let r of[-.45,1.25])n.beam([-1.3-s*1.35,-1.6,r],[-1.3-s*1.35,.75,r],.2,t.dark,{n:6});n.push(1.6,0,-1,0,.7+i*.035),yn(n,t,e===1?1:e,i,0,0,2.8,2.4,1.6,{}),n.pop(),n.push(-.5,0,-1),n.beam([0,0,0],[0,3,0],.26,t.dark),n.beam([-1.7,3.3,0],[.9,2.7,0],.18,t.wood2),n.beam([0,2,0],[-1,3.1,0],.1,t.dark),n.beam([-1.6,3.25,0],[-1.6,1.4,0],.04,"#d6c08a"),n.push(-1.6,1.2,-.8,0,1,Jt/2),n.cyl(0,0,0,.18,.18,1.6,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop(),j.logs(n,1.7,1.9,Math.min(5,2+i),2.6,1.5),i>2&&j.logs(n,2.9,-.3,3,2,.2),n.workers.push([.4,1.2,1.2,1]);for(let s=0;s<5;s++)n.push(-3.4-s*.36,-.42,2.2,0,1,Jt/2),n.cyl(0,0,0,.17,.17,2.6,6,n.j("#8a5c34",.1),{cap:1,bot:1}),n.pop();j.lamp(n,t,-5.6,1.1,Jt,1.7)},f2(n,t,e,i){let s="#a2614a";n.push(-.8,0,-.6,0,.85+i*.04),n.lathe(0,0,0,[[1.5,0],[1.55,.7],[1.3,1.6],[.7,2.3],[.45,2.7],[.4,3.1],[.28,3.1],[.28,2.8]],14,s,{rib:1}),j.rstones(n,1.55,.8,30,"#ab6a50"),j.arch(n,0,0,1.56,.95,1.1,0,"#ff8a2a",{em:1.8,fr:"#8a3d20",fw:.18}),n.fires.push([...n.at(0,.15,1.55).toArray(),.6]),n.smokes.push(n.at(0,3.2,0).toArray()),n.pop();let r=(a,o,c,l)=>{n.push(a,0,o,l);for(let f=0;f<c;f++)for(let u=0;u<4;u++)for(let h=0;h<2;h++)n.box((u-1.5)*.34,f*.19,(h-.5)*.5,.3,.17,.46,s,{j:.16});n.pop()};r(1.6,.4,2+i,.1),r(1.9,1.7,1+i,-.2),i>2&&r(.4,2.3,i,.4),n.ball(-2.4,0,1.7,.8,"#94604a",{sy:.55,d:1,rough:.1});for(let a of[-1,1])n.box(2.4,0,-1.5+a*.8,.14,1.7,.14,t.dark);n.slope([1.3,1.6,-.4],[3.4,1.6,-.4],[3.4,2.2,-2.4],[1.3,2.2,-2.4],5,.4,Hi(t,i),{kind:e===2?3:1}),r(2.4,-1.6,3,0),n.workers.push([.6,1.1,1.8,1])},f3(n,t,e,i){n.lathe(0,-.9,0,[[1.1,0],[1.6,.25],[1.7,.5],[2.2,.62],[2.35,.92],[2.7,1.02],[3,.88]],16,"#93604a",{rib:1}),n.cyl(0,-.86,0,1.2,1.2,.02,12,"#6b3a28",{cap:1,top:"#7d4a38"}),n.push(0,0,0);for(let s of[-1,1])n.beam([s*1.9,-.2,-1.2],[s*.1,2.7,0],.17,t.dark),n.beam([s*1.9,-.2,1.2],[s*.1,2.7,0],.17,t.dark);n.beam([-.5,2.7,0],[.5,2.7,0],.15,t.wood2,{n:6}),n.beam([0,2.7,0],[0,.7,0],.04,"#d6c08a"),n.cyl(0,.35,0,.24,.32,.4,8,t.wood2,{cap:1,top:"#93604a"}),n.pop(),n.beam([-2.6,.1,1.2],[-1.2,-.75,.5],.1,t.wood),n.beam([-2.3,.1,1.6],[-.9,-.75,.9],.1,t.wood);for(let s=1;s<6;s++){let r=s/6;n.beam([-2.6+1.4*r,.1-.85*r,1.2-.7*r],[-2.3+1.4*r,.1-.85*r,1.6-.7*r],.07,t.wood2)}n.ball(2.9,0,1.5,.8,"#9c644c",{sy:.6,rough:.1}),n.ball(2.4,0,2.3,.5,"#9c644c",{sy:.6,rough:.1}),j.cart(n,1.2,3.1,1.3,"#9c644c"),i>1&&(n.push(-2.6,0,-2,.4,.6+i*.03),yn(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop()),n.workers.push([2.2,1.6,1,1]);for(let s=0;s<i;s++)n.lathe(-2.4+s*.5,0,2.9,[[.13,0],[.24,.2],[.2,.42],[.1,.5],[.14,.58]],8,"#b8683f")},f4(n,t,e,i){let s=e===1?"#b98a58":"#75777a";n.kind=1;for(let[r,a,o,c]of[[0,.3,-2.2,2.9],[-2.2,.1,-1.4,1.9],[2.3,.1,-1.6,2],[.8,1.8,-2.8,1.8],[-1.2,1.4,-3,1.6]])n.with("kaya",()=>n.ball(r,a,o,c,s,{d:2,rough:.12,j:.05}));n.kind=0,n.box(0,0,.4,1.7,1.9,1.4,"#17110d",{j:0});for(let r of[-1,1])n.box(r*.95,0,1.15,.28,2,.28,t.dark);n.box(0,1.95,1.15,2.5,.3,.34,t.dark),n.beam([-.95,1.5,1.15],[-.5,2,1.15],.13,t.wood),n.beam([.95,1.5,1.15],[.5,2,1.15],.13,t.wood),n.em=1.2,n.box(.7,1.3,1.34,.16,.24,.16,"#ffb347",{j:0}),n.em=0,n.lamps.push([...n.at(.7,1.4,1.5).toArray(),1]);for(let r of[-.35,.35])n.beam([r,.1,.6],[r,.1,4.2],.07,"#5d6168");for(let r=0;r<9;r++)n.box(0,.02,.9+r*.4,1.05,.07,.14,t.wood);n.push(0,.1,2.7),n.box(0,.22,0,.85,.5,1.05,"#54402e",{tp:1.15});for(let r of[-1,1])for(let a of[-.3,.3])n.push(r*.38,.16,a,0,1,0,Jt/2),n.cyl(0,-.05,0,.17,.17,.1,8,"#33363b",{cap:1,bot:1}),n.pop();for(let r=0;r<9;r++)n.ball((n.r()-.5)*.6,.76,(n.r()-.5)*.8,.2,r%3?"#6f7f92":"#b7c4d2",{d:0,j:.15});n.pop();for(let r=0;r<4+i*3;r++)n.ball(1.9+(n.r()-.5)*1.1,.15+n.r()*.15*i,1.9+(n.r()-.5)*1.1,.26,r%3?"#6d7c8f":"#c4d0dc",{d:0,j:.15});n.workers.push([-1.6,1.8,2.8,1]),i>2&&(n.push(-2.8,0,1.7,.4,.55),yn(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop())},f5(n,t,e,i){let s=e===1?"#d2aa72":e===0?"#9299a1":"#9a9a8c",r=[3.4,2.3,1.2];n.kind=1,r.forEach((a,o)=>{for(let c=0;c<6;c++){let l=-3+c*1.2,f=-2.7+o*1.05;n.box(l+(n.r()-.5)*.2,-.2,f,1.24,a+n.r()*.45,1.25,s,{j:.08})}}),n.kind=0,j.rocks(n,0,.9,10,3,s,.35);for(let a=0;a<2+i*2;a++)n.box(-1.9+a%4*.8,(a/4|0)*.5,2.3,.72,.48,.6,ze(s,"#fff",.18),{j:.06,ry:(n.r()-.5)*.1});n.push(2.3,0,1.1,-.5),n.beam([0,0,0],[0,3.1,0],.24,t.dark);for(let a of[-1,1])n.beam([a*.8,0,.3],[0,1.7,0],.13,t.dark);n.beam([.8,2.6,0],[-1.9,3.9,0],.17,t.wood2),n.beam([-1.85,3.85,0],[-1.85,1.9,0],.04,"#d6c08a"),n.box(-1.85,1.45,0,.6,.45,.5,ze(s,"#fff",.2)),j.wheel(n,.1,1,.25,.5),n.pop(),n.workers.push([-.4,1.5,Jt,1],[.9,1.8,2.6,1]),i>2&&j.cart(n,.8,3.3,1.4,s)},f6(n,t,e,i){Tu(n,t,e,i,4.4,3.4,0)},f7(n,t,e,i){Tu(n,t,e,i,4.2,3.4,1)},f8(n,t,e,i){Tu(n,t,e,i,4.4,3.2,2)}};j.palmPot=(n,t,e)=>{n.lathe(t,0,e,[[.2,0],[.32,.3],[.28,.4],[.2,.36],[0,.36]],8,"#b8683f");for(let i=0;i<7;i++){let s=i*.9;n.beam([t,.4,e],[t+Math.sin(s)*.5,.95+i%2*.25,e+Math.cos(s)*.5],.1,"#4f8a3a",{d:.03,tp:.2})}};function Tu(n,t,e,i,s,r,a){let o=s,c=r,l=e===1?"#a87a44":"#6b4a2b",f=a===1?["#b8933f","#d3b566"]:a===0?["#ab8839","#c8aa58"]:["#76893c","#b9a04c"];n.box(0,-.12,.3,o*2,.2,c*2-.6,l,{j:.02});let u=9,h=.55+i*.09;for(let p=0;p<u;p++){let x=-c+.95+p*(c*2-1.3)/(u-1);n.box(0,.04,x,o*1.94,.1,.36,l,{tz:.5,tp:.99,j:.08});let m=Math.round(o*2/.26*h);for(let g=0;g<m;g++){let y=-o+.25+(g+n.r()*.7)*(o*2-.5)/m;if(a===0&&y<-o+3&&x<-c+3||a===1&&y>-1.7&&y<3.6&&x<-c+3.2)continue;let b=(.55+i*.06)*(.8+n.r()*.4),M=n.r()*3,w=Math.cos(M)*.13,S=Math.sin(M)*.13,v=ze(f[0],f[1],n.r()),T=ze(v,l,.5);for(let[R,I]of[[w,S],[-S,w]]){let N=[y-R,.1,x-I],G=[y+R,.1,x+I],z=[y+R*1.25,.1+b,x+I*1.25],X=[y-R*1.25,.1+b,x-I*1.25],Z=[0,1,.25],dt=n.ao,U=n.kind;n.ao=0,n.kind=2,n.tri(N,G,z,[T,T,v],Z,Z,Z,[0,0,.28]),n.tri(N,z,X,[T,v,v],Z,Z,Z,[0,.28,.28]),n.tri(G,N,X,[T,T,v],Z,Z,Z,[0,0,.28]),n.tri(G,X,z,[T,v,v],Z,Z,Z,[0,.28,.28]),n.ao=dt,n.kind=U}}}if(j.fence(n,[[-o-.3,-c+.2],[-o-.3,c+.3],[-.9,c+.3]],t.wood2,.65),j.fence(n,[[.9,c+.3],[o+.3,c+.3],[o+.3,-c+.2]],t.wood2,.65),a===0)n.push(-o+1.3,0,-c+1.1,.2,.62+i*.03),yn(n,t,e,i,0,0,3.2,2.7,1.7,{chim:1}),n.pop(),j.hay(n,o-.8,-c+.5,1);else if(a===1){let p=2.7+i*.3;n.push(0,0,-c+1.2),e===0?n.cyl(0,0,0,1.25,.85,p,8,t.wood2,{j:.12}):(n.cyl(0,0,0,1.3,.9,p,12,t.wall,{j:.04}),e===2&&j.rstones(n,1.28,p,40,t.stone,0,.9)),j.door(n,t,e,0,0,1.22,0,.7,1.15),j.win(n,t,e,0,p*.6,1.05,0,.36,.45),e===1?j.dome(n,0,p,0,.95,t.trim,{n:12}):n.croof(0,p-.05,0,1.2,1.2,12,Hi(t,i),{bell:1,kind:e===2?3:1});let x=n.sub([0,p*.97,1.35],[0,0,1],.7);for(let m=0;m<4;m++){x.push(0,0,0,0,1,0,m*Jt/2+.3),x.beam([0,0,0],[0,2.3,0],.1,t.dark);for(let y=0;y<6;y++)x.box(.24,.55+y*.3,.02,.5,.05,.04,t.wood);let g=x.kind;x.kind=4,x.quad([.02,.5,.05],[.5,.5,.05],[.5,2.2,.05],[.02,2.2,.05],"#efe2c0"),x.quad([.5,.5,.03],[.02,.5,.03],[.02,2.2,.03],[.5,2.2,.03],"#cdbd96"),x.kind=g,x.pop()}if(x.ball(0,0,.05,.16,t.trim,{d:0}),n.beam([0,p*.97,.6],[0,p*.97,1.35],.16,t.dark,{n:6}),i>2){if(n.push(2.5,0,.1),e===0){for(let m=0;m<12;m++){let g=m/12*6.283;n.box(Math.sin(g)*.8,0,Math.cos(g)*.8,.43,2.5,.12,t.wood2,{ry:g,j:.14})}n.cyl(0,0,0,.78,.78,2.5,12,t.dark);for(let m of[.5,1.5])n.cyl(0,m,0,.89,.89,.11,12,t.dark);n.croof(0,2.45,0,1.15,.75,12,t.low)}else if(e===1)n.cyl(0,0,0,.82,.8,.6,14,t.stone2),n.cyl(0,.6,0,.8,.78,1.8,14,t.wall),n.cyl(0,2.1,0,.81,.81,.3,14,t.acc),j.dome(n,0,2.4,0,.78,t.wall,{n:14});else{for(let m=0;m<4;m++){let g=m*1.571+.8;n.beam([Math.sin(g)*.6,0,Math.cos(g)*.6],[Math.sin(g)*.6,.5,Math.cos(g)*.6],.14,t.dark)}n.with("saz",()=>n.cyl(0,.5,0,.76,.8,1.8,12,"#8d7044")),n.croof(0,2.25,0,1.15,.65,12,t.low2)}n.pop()}n.pop()}else for(let p=0;p<2+(i>>1);p++)j.hay(n,o-.9-p*1.3,-c+.4,.8);let d=a===1?2.6:1.2;n.beam([d,0,.6],[d,1.7,.6],.08,t.dark),n.beam([d-.55,1.2,.6],[d+.55,1.2,.6],.07,t.dark),n.box(d,.7,.6,.42,.62,.26,t.acc,{tp:.8}),n.box(d-.42,1.08,.6,.4,.2,.18,t.acc),n.box(d+.42,1.08,.6,.4,.2,.18,t.acc),n.ball(d,1.55,.6,.18,"#d8bb7c"),n.cyl(d,1.66,.6,.34,.3,.05,8,"#8a6a30",{cap:1}),n.cyl(d,1.7,.6,.17,.1,.22,8,"#8a6a30",{cap:1}),n.workers.push([-1.2,c-.4,2.6,1]),i>1&&j.sack(n,1.5,c+.9,.36)}function Cx(n,t,e){for(let s=0;s<6;s++){let r=s/6*6.283+.5,a=(s+1)/6*6.283+.5;n.box(Math.sin(r)*e,0,Math.cos(r)*e,.13,.62,.13,t.wood2,{j:.15}),n.beam([Math.sin(r)*e,.5,Math.cos(r)*e],[Math.sin(a)*e,.5,Math.cos(a)*e],.035,"#dcc48e")}n.box(0,0,e*.4,.1,1,.1,t.post),n.box(0,.7,e*.4+.06,.8,.45,.07,t.wood2),n.box(0,.88,e*.4+.11,.3,.07,.03,"#f3e2b4",{j:0}),n.box(0,.77,e*.4+.11,.07,.3,.03,"#f3e2b4",{j:0}),j.logs(n,-e*.35,-e*.1,2,1.4,.5,.13),j.crate(n,e*.4,-.2,.45,.3)}function Wi(n,t,e,i,s){let r=fi[t],a=new An(n.length*31+n.charCodeAt(0)*7+n.charCodeAt(n.length-1)+t*101);a.workers=[],a.subs=[],a.sub=(l,f,u)=>{let h=new An(5);return h.ao=0,a.subs.push({g:h,p:a.at(...l),ax:f,sp:u,m:a.m.clone()}),h};let o=Ur(e),c=$d(n);return a.t=o,c&&(Ix(a,r,t,n,i),a.push(0,c,0)),!o&&n[0]!=="f"?(Cx(a,r,i*.62),a.workers=[]):(a.skel=!!s,Ex[n](a,r,t,Math.max(1,o)),s&&(a.skel=!1,a.fires=[],a.smokes=[],a.workers=[],a.subs=[],j.scaf(a,r,i,Math.min(4.6,Math.max(2.6,a.top*.62))))),a.workers.forEach(l=>l[3]=c),a}var Zd={main:"a",palace:"a",acad:"a",treas:"c",embassy:"c",market:"d",smith:"d",barr:"b",stab:"b",work:"b",ware:"b",gran:"c",tower:"c",cranny:"c"},Rx=[{a:"z0a",b:"z0b",c:"z0c",d:"z0d"},{a:"z1a",b:"z1b",c:"z1b",d:"z1d"},{a:"z2a",b:"z2b",c:"z2b",d:"z2d"}],$d=n=>n==="main"?.34:Zd[n]?.2:0;function Ix(n,t,e,i,s){let r=Rx[e][Zd[i]];e===0&&i==="market"&&(r="z0c"),e===1&&i==="embassy"&&(r="z1a"),e===2&&i==="market"&&(r="z2b");let a=$d(i),o=i==="main"?7.3:s*.94,c=4,l=n.ao,f=pn(r,e===1?.94:1),u=e===1&&r==="z1d"?"#bf7a60":t.stone;n.ao=0,n.kind=2;for(let h=0;h<c;h++)for(let d=0;d<c;d++){let p=-o+h*2*o/c,x=p+2*o/c,m=-o+d*2*o/c,g=m+2*o/c,y=Math.max(1,Math.round(2*o/4.6)),b=h/c*y,M=(h+1)/c*y,w=(1-d/c)*y,S=(1-(d+1)/c)*y;n.quad([p,a,g],[x,a,g],[x,a,m],[p,a,m],f,0,[[b,S],[M,S],[M,w],[b,w]])}n.kind=0;for(let[h,d,p]of[[0,o,0],[o,0,Jt/2],[0,-o,Jt],[-o,0,-Jt/2]]){n.push(h,0,d,p);let x=Math.round(2*o/1.05);for(let m=0;m<x;m++){let g=2*o/x;n.with(e===1?r==="z1a"&&m%1===0?"siva":"kumtasi":"kaya",()=>n.box(-o+(m+.5)*g,-.1,-.04,g-.04,a+.08+n.r()*.05,.3,u,{j:.1,tz:.86,tp:.97}))}e===1&&i==="main"&&n.box(0,.02,.13,2*o,a*.7,.06,t.trim),n.pop()}if(r==="z2d"){n.em=1.5;for(let[h,d]of[[0,-.8],[.73,0],[0,.78],[-.76,0]])for(let p=0;p<4;p++){let x=p*1.571+.4;n.box(h*o+Math.sin(x)*.13,a-.02,d*o+Math.cos(x)*.13,.15,.05,.15,"#58d66c",{ry:x,j:0})}n.em=0}if(i==="tower"){if(e===1)for(let h=0;h<3;h++)n.box(0,0,o+.55-h*.25,1.7,.08+h*.07,.28,t.stone);else j.rocks(n,0,0,9,o*.1,t.stone,.1);n.with("kaya",()=>{for(let h=0;h<9;h++){let d=h*.7+.3,p=o*(1+n.r()*.15);n.ball(Math.sin(d)*p,.1,Math.cos(d)*p,.28+n.r()*.32,e===1?"#cdb084":t.stone,{d:1,rough:.17,sy:.75,j:.08})}})}n.ao=l}function Jd(n,t,e,i){let s=fi[n],r=new An(77+n),a=Ur(t),o=e.n,c=i;r.workers=[],r.subs=[];let l=x=>e.at(x),f=120,u=e.gate,h=[];for(let x=0;x<=f;x++){let m=u+e.gap+(6.28318-2*e.gap)*x/f,g=l(m);h.push([g[0],c(g[0],g[1]),g[1],m])}let d=[.9,2.1,2.5,3,3.4,3.8][a],p=a<3&&n!==1||!a;for(let x=0;x<f;x++){let m=h[x],g=h[x+1],y=g[0]-m[0],b=g[2]-m[2],M=Math.hypot(y,b),w=Math.atan2(-b,y),S=Math.min(m[1],g[1])-.3;if(r.push((m[0]+g[0])/2,S,(m[2]+g[2])/2,w),a)if(p){let v=Math.round(M/.42);for(let T=0;T<v;T++){let R=-M/2+(T+.5)*M/v,I=d+.3+r.r()*.25;r.cyl(R,0,0,.23,.2,I,6,r.j(s.wood,.16)),r.cyl(R,I,0,.2,0,.36,6,s.wood2)}r.box(0,d*.45,-.2,M,.14,.1,s.dark),r.box(0,d*.85,-.2,M,.14,.1,s.dark),r.box(0,d*.45,.22,M,.12,.08,s.dark),a>1&&(r.box(0,d*.62,-.62,M+.05,.12,.8,s.wood2,{j:.1}),r.box(0,.2,-.9,.14,d*.62,.14,s.dark))}else{let v=n===1?s.wall:s.stone,T=2.1;r.box(0,0,0,M+.12,d+.3,T,v,{j:.05,tz:.86,tp:1});for(let I=0;I<(n===1?5:11);I++){let N=(r.r()-.5)*(M-.3),G=.2+r.r()*(d-.3);for(let z of[1,-1])r.r()<.7&&r.box(N,G,z*T/2*(1-.14*G/d),.3+r.r()*.35,.17+r.r()*.15,.1,v,{j:.2})}n===1&&r.box(0,d*.78,0,M+.1,.16,T*.96,s.trim),r.box(0,d+.28,0,M+.1,.12,T*.95,n===1?s.stone:s.stone2);let R=Math.max(1,Math.round(M/.8));for(let I=0;I<R;I++){let N=-M/2+(I+.5)*M/R;n===0?(r.cyl(N-.2,d+.3,T*.38,.16,.13,.85,5,r.j(s.wood,.15)),r.cyl(N-.2,d+1.15,T*.38,.13,0,.25,5,s.wood2),r.cyl(N+.18,d+.3,T*.38,.16,.13,.75,5,r.j(s.wood,.15)),r.cyl(N+.18,d+1.05,T*.38,.13,0,.25,5,s.wood2)):n===1?r.box(N,d+.36,T*.38,.44,.5,.26,v,{tp:.7}):r.box(N,d+.36,T*.38,.5,.42,.3,v,{j:.12})}r.box(0,d+.36,-T*.4,M,.3,.1,n===1?v:s.wood,{})}else if(r.box(-M/2,0,0,.16,1.3,.16,s.wood2,{j:.15}),x%9)for(let v of[.7,1.1])r.box(0,v,0,M,.1,.08,s.wood2,{j:.12});r.pop()}if(a){let x=a<3?[1,3,5,7]:[1,2,3,4,5,6,7];for(let m of x){let g=m/8*6.28318,y=l(g),b=c(y[0],y[1])-.3;if(r.push(y[0],b,y[1],0),p)As(r,s,0,2,0,0,.95,d+1.5,{fire:1});else if(n===0){r.cyl(0,0,0,1.45,1.3,d+1.3,12,s.stone,{j:.08}),j.rstones(r,1.42,d+1.2,54,s.stone,0,1.3),r.cyl(0,d+1.2,0,1.6,1.6,.2,12,s.dark,{cap:1});for(let M=0;M<8;M++){let w=M/8*6.283;r.box(Math.sin(w)*1.35,d+1.4,Math.cos(w)*1.35,.16,1.1,.16,s.dark)}r.cyl(0,d+1.4,0,1.45,1.45,.45,12,s.wood,{j:.12}),r.croof(0,d+2.4,0,2,1.7,18,s.roof,{bell:1}),j.flag(r,0,d+4.6,0,1.1,.5,s.ban,.5),r.beam([0,d+3.9,0],[0,d+4.9,0],.07,s.trim),r.lamps.push([...r.at(0,d+1.9,0).toArray(),1.1])}else As(r,s,n,a,0,0,n===1?1.35:1.3,d+(n===1?2.2:1.5),{wall:1});r.pop()}}if(a){let x=l(u),m=c(x[0],x[1])-.3,g=2.2;r.push(x[0],m,x[1]);let y=p?s.wood:n===1?s.wall:s.stone,b=d+1.6;for(let M of[-1,1]){if(r.push(M*(g+.5),0,0),n===2&&!p)r.cyl(0,0,0,1.45,1.25,b,14,y,{j:.08}),j.rstones(r,1.42,b,60,y,0,1.25),r.cyl(0,b,0,1.5,1.5,.25,14,s.wood2,{cap:1}),j.brazier(r,0,0,.5,1.5,b+.2);else{if(r.box(0,0,0,2.2,b,2.3,y,{j:.04,tp:.94}),p)for(let w=0;w<6;w++)for(let S of[-1.12,1.12])r.box(-.95+w*.38,0,S,.3,b,.14,s.wood2,{j:.14});else j.stones(r,2.2,b,2.3,n===1?26:60,y);if(n===1&&!p)r.box(0,b-.7,0,2.24,.2,2.34,s.trim),j.crenel(r,2,2.1,b,y),j.dome(r,0,b,0,.72,s.gold,{n:14});else{r.box(0,b,0,2.5,.16,2.6,s.wood2);for(let w of[-1,1])for(let S of[-1,1])r.box(w*1.05,b,S*1.1,.16,1.2,.16,s.dark);for(let w of[-1.2,1.2])r.box(0,b+.1,w,2.4,.5,.1,s.wood);r.croof(0,b+1.2,0,1.95,1.5,16,p?s.low:s.roof,{bell:1,kind:1})}}j.cloth(r,0,b-.5,1.32,1,2,s.ban,s.trim),r.pop(),j.brazier(r,M*1.75,2.3,1.1,1.1,.3)}r.box(0,2.6,0,g*2-.8,b-2.9,1.5,y,{bot:1,j:.03}),n===0||p?r.gable(0,b-.3,0,g*2-1,2,1.1,p?s.low:s.roof,{trim:s.trim,e:.25}):j.crenel(r,g*2-1,1.4,b-.3,y);for(let M of[-1,1]){r.push(M*(g-.75),.3,-.7,M*-1.25);for(let w=0;w<4;w++)r.box(-M*(.2+w*.34),0,0,.32,2.35,.12,s.door,{j:.12});r.box(-M*.7,.5,.08,1.35,.12,.06,"#45474c"),r.box(-M*.7,1.7,.08,1.35,.12,.06,"#45474c"),r.pop()}for(let M=0;M<6;M++)r.beam([-1.25+M*.5,2.2,.3],[-1.25+M*.5,3,.3],.09,"#3a3c40");r.pop()}return r}var Px=["#e8b48a","#c98c5c","#dfa87c"],Eu=class extends An{part(t,e){let i=this.fxv;this.fxv=t,e(),this.fxv=i}tri(t,e,i,s,r,a,o){let c=this.fxv||0;super.tri(t,e,i,s,r,a,o,[c,c,c])}};function kx(n,t){let e=new Eu(3+t),i=fi[t],s=i.ban,r=Px[t],a=t===1?"#d9b04a":"#b6bec6",o="#3a2a1e";e.ao=0,e.mat=Ze.duz;let c=(p,x)=>{for(let[m,g]of[[-1,1],[1,2]])e.part(g,()=>{e.box(m*.11,.1,0,.15,.44,.17,p,{j:0}),e.box(m*.11,0,.03,.17,.13,.27,x,{j:0})})},l=(p,x,m)=>{for(let[g,y,b]of[[-1,3,x],[1,4,m]])e.part(y,()=>{e.box(g*.3,.62,0,.13,.38,.15,p,{j:0}),e.ball(g*.3,.58,.01,.08,r,{d:0,j:0}),b&&b(g*.3)})},f=(p=1.3)=>{e.ball(0,p,0,.2,r,{d:1,j:0,smooth:1}),e.box(0,p-.03,.19,.05,.06,.05,ze(r,"#a05a30",.3),{j:0})},u=(p,x=o)=>{e.box(0,.5,0,.42,.56,.28,p,{tp:.9,j:0}),e.box(0,.54,0,.45,.08,.31,x,{j:0})},h=(p=1.36)=>{if(t===0)e.cyl(0,p,0,.23,.05,.24,9,a,{cap:1}),e.cyl(0,p-.03,0,.245,.245,.07,9,"#c99a3c"),e.box(0,p-.16,.2,.05,.18,.05,a,{j:0});else if(t===1)e.lathe(0,p-.06,0,[[.23,0],[.27,.1],[.2,.24],[.05,.33],[0,.42]],9,"#f0e6cc"),e.ball(0,p+.16,.19,.06,"#16a09a",{d:0});else{e.cyl(0,p,0,.23,.1,.2,9,a,{cap:1});for(let x of[-1,1])e.beam([x*.2,p+.06,0],[x*.36,p+.16,0],.08,"#efe6cf"),e.beam([x*.36,p+.16,0],[x*.38,p+.34,0],.06,"#efe6cf",{tp:.3})}},d=p=>{e.push(p-.1,.68,.12,-Math.PI/2+.25,1,Math.PI/2),e.cyl(0,0,0,.33,.33,.05,12,s,{cap:1,bot:1}),e.cyl(0,.02,0,.35,.35,.05,12,i.trim),e.ball(0,.07,0,.09,a,{d:0}),e.pop()};if(n==="inf")c("#6d5a45",o),u(s),e.box(0,.74,0,.47,.3,.32,a,{j:0,tp:.92}),l(s,d,p=>{e.beam([p,.56,.05],[p,.62,.78],.07,"#dfe5ea",{d:.03,tp:.4}),e.box(p,.53,.14,.22,.06,.06,"#c99a3c",{j:0})}),f(),h(),e.box(0,.62,-.19,.4,.5,.04,ze(s,"#000",.2),{j:0});else if(n==="spr")c("#6d5a45",o),u(ze(s,"#fff",.15)),e.box(0,.74,0,.47,.26,.32,"#8c6a42",{j:0,tp:.92}),l(s,d,p=>{e.beam([p,.1,.12],[p,1.95,.12],.05,"#8a5c34"),e.box(p,1.93,.12,.11,.3,.04,a,{tp:.05,j:0}),e.box(p,1.7,.12,.02,.2,.02,s,{j:0})}),f(),h();else if(n==="arc"){c("#7d6a4c","#5b3f28"),u(ze(s,"#6b7a3a",.35),"#7a5230"),l("#a98a5c",p=>{for(let m=0;m<6;m++){let g=(m/6-.5)*2.4,y=((m+1)/6-.5)*2.4;e.beam([p,.62+Math.sin(g)*.55,.1+Math.cos(g)*.24],[p,.62+Math.sin(y)*.55,.1+Math.cos(y)*.24],.05,"#7a4a24")}e.beam([p,.11,.18],[p,1.13,.18],.015,"#efe6cf")}),f(),e.cyl(0,1.22,-.03,.25,.06,.36,8,s,{cap:1}),e.beam([.14,.62,-.2],[-.12,1.12,-.22],.15,"#7a5230",{n:6});for(let p=0;p<3;p++)e.beam([-.1+p*.04,1.1,-.22],[-.16+p*.05,1.28,-.23],.03,"#f3e6c6")}else if(n==="cav"){let p=["#8a5a34","#c9b190","#5a3a26"][t],x=ze(p,"#1c120a",.55);for(let[m,g,y]of[[-.17,.42,5],[.17,.42,6],[-.17,-.46,7],[.17,-.46,8]])e.part(y,()=>{e.beam([m,.78,g],[m,.1,g],.15,p,{tp:.7}),e.box(m,0,g+.02,.15,.13,.18,x,{j:0})});e.push(0,.96,0,0,[.66,.74,1.6]),e.ball(0,0,0,.42,p,{d:1,j:0,smooth:1}),e.pop(),e.beam([0,1.05,.46],[0,1.68,.95],.3,p,{d:.38,tp:.7}),e.beam([0,1.7,.88],[0,1.5,1.34],.22,p,{d:.27,tp:.7});for(let m of[-1,1])e.box(m*.07,1.78,.92,.05,.14,.05,p,{j:0});e.beam([0,1.25,.4],[0,1.82,.82],.08,x,{d:.24}),e.beam([0,1.14,-.64],[0,.5,-.95],.14,x),e.box(0,1.08,-.05,.62,.22,.8,s,{j:0}),e.box(0,.84,-.05,.64,.26,.6,s,{j:0}),e.box(0,.8,-.05,.66,.07,.62,i.trim,{j:0}),e.push(0,.72,-.05);for(let m of[-1,1])e.box(m*.3,.1,.08,.16,.5,.2,"#6d5a45",{j:0});u(s),e.box(0,.74,0,.47,.3,.32,a,{j:0}),e.box(-.3,.62,0,.13,.38,.15,s,{j:0}),e.box(.3,.62,.06,.13,.38,.15,s,{j:0}),d(-.3),e.beam([.34,.2,-.5],[.34,1.3,1.1],.055,"#8a5c34"),e.beam([.34,1.28,1.08],[.34,1.5,1.4],.1,a,{tp:.1}),f(),h(),e.pop()}else if(n==="sheep"){for(let[p,x,m]of[[-.13,.2,5],[.13,.2,6],[-.13,-.2,7],[.13,-.2,8]])e.part(m,()=>e.box(p,0,x,.08,.34,.08,"#3b332e",{j:0}));e.push(0,.5,0,0,[.8,.8,1.15]),e.ball(0,0,0,.36,"#f6f1e4",{d:1,rough:.1,j:.03}),e.pop(),e.ball(0,.62,.44,.14,"#3b332e",{d:1,j:0,sy:1.1}),e.ball(0,.72,.36,.12,"#f6f1e4",{d:0})}else{let p=+n[1];e.kind=9,p===1?(e.cyl(0,.06,0,.33,.2,.6,9,"#ffffff",{cap:1}),e.kind=0):(e.kind=0,c("#6b5138",o)),e.kind=9,e.box(0,.5,0,.4,.55,.27,"#ffffff",{tp:.88,j:0}),e.kind=0,e.box(0,.55,0,.43,.07,.3,o,{j:0}),p===1&&e.box(0,.3,.2,.24,.5,.06,"#efe3c6",{j:0,rx:-.1}),e.kind=9,l("#ffffff",0,p===2?x=>{e.kind=0,e.beam([x,.56,-.2],[x,.56,.55],.05,"#8a5c34"),e.box(x,.44,.52,.12,.24,.16,"#8b929a",{j:0}),e.kind=9}:0),e.kind=0,f(),p===1?e.ball(0,1.36,-.04,.23,["#a8522a","#efe6cf","#c98a3a"][t],{d:1,sy:.85,j:0}):t===1?e.lathe(0,1.34,0,[[.23,0],[.27,.08],[.19,.2],[0,.25]],8,"#f3ead2"):t===2?(e.cyl(0,1.38,0,.36,.33,.04,9,"#c9a24a",{cap:1}),e.cyl(0,1.41,0,.2,.13,.17,8,"#c9a24a",{cap:1})):(e.ball(0,1.37,-.02,.22,"#6b4528",{d:1,sy:.8,j:0}),e.ball(0,1.18,.12,.15,"#6b4528",{d:0,sy:.9,j:0}))}return e.done()}function Lx(n,t,e,i,s){let r=new Vn(t,e,i),a=new Float32Array(i*4);return t.setAttribute("an",new En(a,4)),r.frustumCulled=!1,r.instanceMatrix.setUsage(Ir),r.count=0,r.receiveShadow=!0,n.add(r),{m:r,an:a,attr:t.getAttribute("an")}}var Qd={inf:"inf",spr:"eli",arc:"arc",cav:"cav",v0:"koy",v1:"kad",v2:"isc"},tp={},Dx=n=>tp[n]||(tp[n]=(t=>[t.r*.62,t.g*.62,t.b*.62])(new Yt(n)));function ep(n,t,e,{blobG:i,blobM:s,quad:r,WALL:a,HS:o,asker:c}){let l=bi(5+t),f=[],u=new Ne,h=new gn,d=new et(0,1,0),p=new et,x=new et,m={},g={v0:40,v1:24,v2:40,inf:60,spr:60,arc:60,cav:24,sheep:16};for(let U in g){let nt=kx(U,t);U[0],m[U]=Lx(n,nt,e,g[U]),m[U].list=[]}let y=[["#3f6fb5","#b5483a","#c99a3c","#5d7d3c","#8a6a4a"],["#1f9a98","#f0e0b8","#c4552b","#d99a2b","#7a5a8a"],["#4d8a3a","#b5512a","#c9a24a","#5a7a9a","#8a6a4a"]][t],b=new Yt,M=[[[2.9,7.6],[2.9,13],[6.4,19],[2.9,25],[2.9,36],[-2.9,36],[-2.9,25],[-6.4,19],[-2.9,13],[-2.9,7.6]],[[8.3,8.3],[8.3,-8.3],[-8.3,-8.3],[-8.3,8.3]],[[8,1.2],[34,1.2],[34,-1.2],[8,-1.2]],[[-8,-1.2],[-34,-1.2],[-34,1.2],[-8,1.2]],[[3,14.2],[34.6,14.2],[34.6,1],[9,1],[8.4,8],[2.9,9]],[[-3,14.2],[-34.6,14.2],[-34.6,.6],[-9,.6],[-8.4,8],[-2.9,9]],[[1.2,-8],[1.2,-24.4],[34.6,-24.4],[34.6,-12.8],[2.6,-12.8]],[[-1.2,-8],[-1.2,-23.8],[-33,-23.8],[-33,-23.4],[-8.7,-23.4],[-8.7,-3],[-3,-8.4]],[[1,34],[1,48],[-1,48],[-1,34]]],w=U=>{let nt=[],it=0;for(let pt=0;pt<U.length;pt++){let Ut=U[pt],rt=U[(pt+1)%U.length],Pt=Math.hypot(rt[0]-Ut[0],rt[1]-Ut[1]);nt.push([Ut,rt,Pt,it]),it+=Pt}return{o:nt,s:it}},S=M.map(w),v=(U,nt)=>{nt=(nt%U.s+U.s)%U.s;for(let[it,pt,Ut,rt]of U.o)if(nt<=rt+Ut){let Pt=(nt-rt)/Ut;return[it[0]+(pt[0]-it[0])*Pt,it[1]+(pt[1]-it[1])*Pt,Math.atan2(pt[0]-it[0],pt[1]-it[1])]}return[U.o[0][0][0],U.o[0][0][1],0]},T=(U,nt)=>(m[U].list.push(nt),f.push(nt),nt.k=U,nt.ph=l()*6.28,nt.s=nt.s||1,nt),R=1.12;for(let U=0;U<34;U++){let nt=S[U%S.length];T(["v0","v1","v0"][U%3],{lp:nt,d:l()*nt.s,v:(.9+l()*.5)*(l()<.5?1:-1),off:(l()-.5)*1.1,s:R*(.94+l()*.1),c:y[U%5]})}for(let U=0;U<16;U++){let nt=U>>1,it=U%2?.62:-.62;T(U<4?"cav":U<10?"inf":"spr",{lp:S[0],d:-(nt*(U<4?2.3:1.35))-(U>=4?1.9:0)+20,v:1.55,off:it,s:U<4?1.2:1.25,sync:1})}for(let U=0;U<20;U++)T(U<12?"inf":"arc",{x:-20+U%4*1.35-(U<12,0),z:28.4+(U>>2)*1.25,ry:0,drill:U<12?1:0,s:1.22,sync:1});for(let U=0;U<9;U++)T("cav",{x:-31.4+U%3*1.9,z:28.6+(U/3|0)*2.5,ry:0,s:1.15});for(let U=0;U<12;U++)T("spr",{x:15.6+U%4*1.35,z:28.6+(U>>2)*1.35,ry:0,s:1.22,sync:1});for(let U=0;U<18;U++){let nt=(U+.5)/18*6.283,it=a.at(nt);Math.abs(it[0])<6&&it[1]>30||T(U%3?"spr":"arc",{wall:nt,v:.0022*(U%2?1:-1),s:1.15})}for(let U of[-1,1])T("spr",{x:U*2.1,z:40.4,ry:0,s:1.25}),T("inf",{x:U*3.3,z:7.9,ry:0,s:1.25});for(let U=0;U<8;U++)T("sheep",{x:24.5+l()*8.5,z:26.5+l()*7.5,ry:l()*6,s:1,gr:1});let I=0,N=[],G=300,z=new Float32Array(G*4);i.index=r.index,i.setAttribute("position",r.attributes.position),i.setAttribute("uv",r.attributes.uv),i.setAttribute("ip",new En(z,4));let X=new Te(i,s);X.frustumCulled=!1,X.renderOrder=2,n.add(X);let Z=0;return{workers(U){m.v2.list=m.v2.list.filter(nt=>!nt.wk),f.splice(0,f.length,...f.filter(nt=>!nt.wk)),U.forEach(([nt,it,pt,Ut],rt)=>T("v2",{x:nt,z:it,ry:pt,y:Ut,wk:1,s:R,c:y[rt%5]}))},wallH(U){Z=U},tick(U,nt){let it=0;for(let pt in m){let Ut=m[pt],rt=Ut.list,Pt=Qd[pt]&&c?c(Qd[pt]):null;if(Ut.m.count=Pt?0:rt.length,Pt&&Pt.bas(),rt.forEach((L,mt)=>{let ct=L.x,At=L.z,D=L.ry||0,_=L.y||0,K=0,H=0,O=0;if(L.lp){L.d+=L.v*nt;let lt=v(L.lp,L.d),Nt=L.v<0?Math.PI:0;L.a==null&&(L.a=lt[2]+Nt);let zt=lt[2]+Nt-L.a;zt=Math.atan2(Math.sin(zt),Math.cos(zt)),L.a+=zt*Math.min(1,nt*5),D=L.a,ct=lt[0]+Math.cos(lt[2])*L.off,At=lt[1]-Math.sin(lt[2])*L.off,K=.55,O=Math.abs(L.v)*(pt==="cav"?4.6:5.6)}else if(L.wall!=null){L.wall+=L.v*nt;let lt=a.at(L.wall),Nt=a.at(L.wall+.002*Math.sign(L.v));Math.abs(lt[0])<6&&lt[1]>30&&(L.v=-L.v),ct=lt[0],At=lt[1],D=Math.atan2(Nt[0]-lt[0],Nt[1]-lt[1]),_=Z,K=.4,O=5}else L.wk?H=1:L.drill?H=.7:L.gr&&(K=0);if(_+=L.wk||L.drill||L.lp?0:Math.abs(Math.sin(U*1.6+L.ph))*.02,Pt){let lt=L.ph*.4,Nt=L.wk?0:L.drill||pt==="arc"&&!L.lp&&L.wall==null?(U+(L.drill?0:(mt>>2)*.35))%2.5:9;Pt.ekle(ct,(L.y||0)+(L.wall!=null?Z:0)+.04,At,D,L.s*.86,L.wk?"sal":L.lp||L.wall!=null?"yur":Nt<1.35?"sal":L.drill?"haz":"dur",L.lp||L.wall!=null?U*Math.max(.75,Math.abs(L.v)*.62)+(L.sync?0:lt):L.wk?U+L.ph:Nt<1.35?Nt:U+lt,L.c?Dx(L.c):null)}else Ut.m.setMatrixAt(mt,u.compose(p.set(ct,_+.04,At),h.setFromAxisAngle(d,D),x.setScalar(L.s)));let Q=L.sync?0:L.ph;Ut.an[mt*4]=Q,Ut.an[mt*4+1]=O,Ut.an[mt*4+2]=K,Ut.an[mt*4+3]=H,L.c&&!L.cs&&Ut.m.setColorAt(mt,b.set(L.c)),it<G&&_<1&&(z[it*4+3]=_+.1,z[it*4]=ct+.12,z[it*4+1]=At-.06,z[it*4+2]=(pt==="cav"?2.1:1.05)*L.s,it++)}),Pt){Pt.son();continue}Ut.m.instanceMatrix.needsUpdate=!0,Ut.attr.needsUpdate=!0,Ut.m.instanceColor&&(Ut.m.instanceColor.needsUpdate=!0)}i.instanceCount=it,i.attributes.ip.needsUpdate=!0},dispose(){for(let U in m)n.remove(m[U].m),m[U].m.geometry.dispose(),m[U].m.dispose();n.remove(X)}}}var Gs={kuk0:[.1,3.3362],kuk1:[3.5562,3.3492],kuk2:[7.0253,2.6393],kuk3:[9.7846,2.7093],kuk4:[12.6139,2.9854],sal0:[15.7193,1.7783],sal1:[17.6176,2.4293],sal2:[20.1669,1.5404],sal3:[21.8273,.8867],sal4:[22.834,1.4725],olum:[24.4266,4.2999],kilic0:[28.8465,.2989],kilic1:[29.2654,.3134],kilic2:[29.6988,.532],ok:[30.3509,.22],okvur:[30.6909,.4305],ah0:[31.2414,.4896],ah1:[31.851,.5631],ah2:[32.5341,.5389],boru:[33.193,2.6196],zafer:[35.9326,2.814],yenilgi:[38.8665,3.1896],tik:[42.1761,.1883],ac:[42.4844,.4228],para:[43.0271,.4824],cekic:[43.6295,.2511],uluma:[44.0006,2.3962],d_ruzgar:[46.6668,6.5],d_kus:[53.5668,8],d_gece:[61.9668,4.5],d_ordu:[66.8668,3.2]};var On=null,Pa=null,Nr=null,ka=!0,Cu=0,np="",Ru={},Iu={},Pu={},Ux={kilic:.05,ok:.07,okvur:.09,ah:.22,kuk:.8,sal:.3,tik:.05},Qn={kur(n,t){np=n,ka=t;let e=()=>{ka&&Qn.uyan()};for(let i of["pointerup","touchend","keydown"])addEventListener(i,e,{passive:!0});document.addEventListener("visibilitychange",()=>{On&&(document.hidden?On.suspend():ka&&On.resume())})},uyan(){try{if(!On){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;On=new n,Nr=On.createGain();let t=On.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,Nr.gain.value=.85,Nr.connect(t),t.connect(On.destination)}On.state==="suspended"&&On.resume(),Cu||(Cu=1,fetch(np).then(n=>{if(!n.ok)throw new Error("ses y\xFCklenemedi");return n.arrayBuffer()}).then(n=>new Promise((t,e)=>On.decodeAudioData(n,t,e))).then(n=>{Pa=n;for(let t in Pu)Qn.dongu(t,Pu[t])}).catch(n=>{console.error(n),setTimeout(()=>Cu=0,5e3)}))}catch(n){console.error(n)}},acik:()=>ka,ayar(n){ka=n,n&&Qn.uyan(),Nr&&Nr.gain.setTargetAtTime(n?.85:0,On.currentTime,.08)},cal(n,t=1,e=0,i=1){if(!Pa||!ka||!Gs[n]||t<.02)return;let s=n.replace(/\d+$/,""),r=On.currentTime;if(Ru[s]&&r-Ru[s]<(Ux[s]||.03))return;Ru[s]=r;let a=On.createBufferSource(),o=On.createGain();a.buffer=Pa,a.playbackRate.value=i*(.96+Math.random()*.08),o.gain.value=t;let c=o;On.createStereoPanner&&e&&(c=On.createStereoPanner(),c.pan.value=Math.max(-.8,Math.min(.8,e)),o.connect(c)),a.connect(o),c.connect(Nr),a.start(0,Gs[n][0],Gs[n][1]+.05)},dongu(n,t){if(Pu[n]=t,!Pa)return;let e=Iu[n];if(!e){if(t<.01)return;let i=On.createBufferSource(),s=On.createGain();i.buffer=Pa,i.loop=!0,i.loopStart=Gs[n][0],i.loopEnd=Gs[n][0]+Gs[n][1],s.gain.value=0,i.connect(s),s.connect(Nr),i.start(0,Gs[n][0]+Math.random()*Gs[n][1]),e=Iu[n]={n:s,v:0}}Math.abs(e.v-t)>.01&&(e.v=t,e.n.gain.setTargetAtTime(t,On.currentTime,.5))},durum:()=>({ac:On&&On.state,buf:!!Pa,d:Object.fromEntries(Object.entries(Iu).map(([n,t])=>[n,t.v]))})};var fn={tC:{value:null},uT:{value:0},uN:{value:0},uSD:{value:new et(0,1,0)}};async function Vs(n){if(fn.tC.value)return;let t=await new Promise((o,c)=>{let l=new Image;l.onload=()=>o(l),l.onerror=()=>c(new Error("doku y\xFCklenemedi: "+n)),l.src=n}),e=512,i=document.createElement("canvas"),s=i.getContext("2d",{willReadFrequently:!0});i.width=i.height=e;let r=new Uint8Array(e*e*4*12);for(let o=0;o<12;o++)s.drawImage(t,o%4*e,Math.floor(o/4)*e,e,e,0,0,e,e),r.set(s.getImageData(0,0,e,e).data,o*e*e*4);let a=new es(r,e,e,12);a.format=si,a.wrapS=a.wrapT=ds,a.minFilter=zn,a.magFilter=vn,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,fn.tC.value=a}async function Xi(n){let t=await fetch(n);if(!t.ok)throw new Error("model y\xFCklenemedi: "+n);let e=await t.arrayBuffer(),i=new Uint8Array(e,0,2);return i[0]===31&&i[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Nx(e)}function Nx(n){let t=new DataView(n),e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r=(f,u)=>{let[h,d]=i.off[f];return new u(n.slice(s+h,s+h+d*u.BYTES_PER_ELEMENT))},a={p:r("p",Uint16Array),nm:r("nm",Int8Array),c:r("c",Uint8Array),bi:r("bi",Uint8Array),bw:r("bw",Uint8Array),ix:r("ix",i.i32?Uint32Array:Uint16Array)};if(i.uv&&(a.uv=r("uv",Uint16Array)),!i.fr)return{H:i,g:a};let o=r("an",Uint16Array),c=i.nb*3,l=new ns(o,c,i.fr,si,ui);return l.minFilter=l.magFilter=vn,l.generateMipmaps=!1,l.needsUpdate=!0,{H:i,g:a,tb:l}}var ku=`attribute vec4 rp; attribute vec4 rn; attribute vec4 rc; attribute vec4 rb; attribute vec4 rw; attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; uniform sampler2D tB; uniform vec4 uQ; uniform vec2 uW; varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI;
mat4 kem(float b,float f){ float y=(f+.5)/uW.y,x=b*3.; vec4 a=textureLod(tB,vec2((x+.5)/uW.x,y),0.),c=textureLod(tB,vec2((x+1.5)/uW.x,y),0.),d=textureLod(tB,vec2((x+2.5)/uW.x,y),0.); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 isk(float f){ vec3 j=floor(rb.xyz*255.+.5); mat4 m=kem(j.x,f)*rw.x; if(rw.y>.01)m+=kem(j.y,f)*rw.y; if(rw.z>.01)m+=kem(j.z,f)*rw.z; return m; }
mat3 don(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}`,Lu="vec3 bp=rp.xyz*uQ.w+uQ.xyz; mat4 K=isk(iB.y); if(iB.w>.01)K=K*(1.-iB.w)+isk(iB.z)*iB.w; float kw=rw.x+rw.y+rw.z; mat3 Y=don(iA.w); vec3 q=(K*vec4(bp,1.)).xyz/kw;",ip={v:n=>n.replace("#include <common>",`#include <common>
`+ku).replace("#include <beginnormal_vertex>",Lu+`
vec3 objectNormal=Y*(mat3(K)*rn.xyz);`).replace("#include <begin_vertex>","vec3 transformed=Y*q*iB.x+iA.xyz; vBp=bp; vBn=rn.xyz; vC=vec4(rc.rgb*rc.rgb,rc.a); vE=rb.w; vM=floor(rn.w*127.+.5); vI=iC;")},sp=`varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI; uniform sampler2DArray tC; uniform float uT,uN; uniform vec3 uGl,uSD; uniform float uTs[12]; vec3 gTx; float gM;
vec3 tri(vec3 p,vec3 n,float l){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec3 r=vec3(0.); vec2 dx=dFdx(p.xy),dy=dFdy(p.xy); if(w.x>.02)r+=texture(tC,vec3(p.z,p.y,l)).rgb*w.x; if(w.y>.02)r+=texture(tC,vec3(p.x,p.z,l)).rgb*w.y; if(w.z>.02)r+=texture(tC,vec3(p.x,p.y,l)).rgb*w.z; return r; }
vec3 kab(vec3 vp,vec3 N,float h,float k){ vec3 sx=dFdx(vp),sy=dFdy(vp); vec3 a=cross(sy,N),b=cross(N,sx); float d=dot(sx,a); vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b); float lod=clamp(1.15-length(fwidth(vBp))*7.,0.,1.); return normalize(abs(d)*N-k*lod*g); }`;function Fx(n,{gl:t="#ff7a20",ts:e,kb:i=.05,boya:s=0}={}){let r={tB:{value:n.tb},uQ:{value:new rn(...n.H.lo,n.H.s)},uW:{value:new ke(n.H.nb*3,n.H.fr)},uGl:{value:new Yt(t)},uTs:{value:e||[.5,.62,.34,.3,.6,.55,.7,.4,1.6,1,1,1.5]}},a=new dn({shadowSide:Ye});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r,fn),c.vertexShader=ip.v(c.vertexShader),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+sp).replace("#include <color_fragment>",`gM=vM; gTx=tri(vBp*uTs[int(gM)],vBn,gM); vec3 al=vC.rgb; ${s?"float bo=step(.4,vE)*step(vE,.6); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo);":""} diffuseColor.rgb=al*(gTx.r*2.)*(.35+.65*vC.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=kab(-vViewPosition,normal,gTx.g,${i.toFixed(3)});`).replace("#include <emissivemap_fragment>",`{ float cr=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?smoothstep(.25,.9,gTx.b)*1.5+.1:gM>6.5&&gM<7.5?gTx.b*.8+.35:1.; ${s?"float e=0.;":"float e=vE;"} vec3 gc=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?uGl:mix(vC.rgb,uGl,.25); totalEmissiveRadiance+=gc*e*cr*(.95+.25*sin(uT*2.2+vBp.y*1.3))*(1.+uN*.5); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.55; }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normal,H)),rim=pow(1.-max(0.,dot(normal,V)),3.); float gz=gM>7.5&&gM<9.5?1.:gM>2.5&&gM<3.5?1.2:gM>.5&&gM<1.5?.2:gM<.5?.3:gM>3.5&&gM<4.5?.5:gM>5.5&&gM<6.5?.4:.08; float pw=gM>2.5&&gM<3.5?60.:gM>7.5&&gM<9.5?34.:18.; outgoingLight+=mix(vec3(1.),diffuseColor.rgb*3.,gM>7.5&&gM<9.5?.6:.25)*pow(nh,pw)*gz*vec3(1.,.95,.84)*(1.-uN*.75)*(.4+.6*gTx.b+.3*gTx.g); outgoingLight+=(diffuseColor.rgb*.6+.05)*rim*(uSD.y*.5+.5)*${s?".35":".7"}; }
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>"canli"+s+i;let o=new Os({depthPacking:Ma,side:Ye});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+ku).replace("#include <begin_vertex>",Lu+"vec3 transformed=Y*q*iB.x+iA.xyz;")},o.customProgramCacheKey=()=>"canliD",{m:a,d:o}}function zx(n,{tU:t=null,gl:e="#ffb347",kb:i=.01,ts:s}={}){let r={tB:{value:n.tb},uQ:{value:new rn(...n.H.lo,n.H.s)},uW:{value:new ke(n.nb*3,n.fr)},uGl:{value:new Yt(e)},uTs:{value:s||[2.4,2.6,2,2,2.4,2.2,1.9,2,5,3.1,4.6,6]},tU:{value:t}},a=!!n.H.uv,o=new ar({shadowSide:Ye,alphaToCoverage:!!t,side:Ye,roughness:.8,metalness:0});o.onBeforeCompile=l=>{Object.assign(l.uniforms,r,fn),l.vertexShader=ip.v(l.vertexShader),a&&(l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 ru; varying vec2 vUg;`).replace("vBp=bp;","vBp=bp; vUg=ru;")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tU; varying vec2 vUg; float gR,gMt;
`+sp).replace("#include <color_fragment>",`gM=vM; vec3 al=vC.rgb; float bo=step(.4,vE)*step(vE,.6); gR=.8; gMt=0.; gTx=vec3(.5,.5,0.);
${a?"if(gM>11.5){ vec4 k=texture2D(tU,vUg); if(gM>13.5&&gM<14.5){ float a=clamp((k.a-.42)/max(fwidth(k.a),.001)+.5,0.,1.); if(a<.05)discard; diffuseColor.a=a; gR=.62; } else if(gM<12.5)gR=.52; else if(gM>15.5){ gR=.4; gMt=.7; } else if(gM>14.5)gR=.12; else { gR=.78; gTx.g=dot(k.rgb,vec3(.4)); } al*=pow(k.rgb,vec3(2.2)); if(gM>12.5&&gM<13.5)al=mix(al,vI.rgb*dot(al,vec3(.4))*2.6,bo); } else":""}
{ gTx=tri(vBp*uTs[int(gM)],vBn,gM); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo); al*=.55+gTx.r*.9; if(gM>7.5&&gM<9.5){ gMt=gM>8.5?1.:.85; gR=gM>8.5?.22+.22*(1.-gTx.g)+.1*gTx.b:.42; } else if(gM>.5&&gM<3.5){ gMt=.55; gR=.34+.2*(1.-gTx.g); } else if(gM>9.5&&gM<10.5)gR=.55; else if(gM>5.5&&gM<6.5)gR=.62; else gR=.88; } diffuseColor.rgb=al*(.3+.7*vC.a);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gMt;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=gM>11.5?normalize(vNormal):kab(-vViewPosition,normal,gTx.g,gM>9.5?${(i*.35).toFixed(4)}:gM>7.5&&gM<8.5?${(i*.5).toFixed(4)}:${(i*.28).toFixed(4)});`).replace("#include <emissivemap_fragment>","if(vE>.7){ totalEmissiveRadiance+=mix(uGl,vI.rgb*1.6+uGl*.25,.6)*(vE-.7)*3.3*(1.1+.45*sin(uT*2.4+vBp.y*6.)); } if(gM>11.5&&gM<12.5)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.035,.02); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.5;")},o.customProgramCacheKey=()=>"canliG"+(a?1:0)+i;let c=new Os({depthPacking:Ma,side:Ye});return c.onBeforeCompile=l=>{Object.assign(l.uniforms,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
`+ku).replace("#include <begin_vertex>",Lu+"vec3 transformed=Y*q*iB.x+iA.xyz;")},c.customProgramCacheKey=()=>"canliD",{m:o,d:c}}var wi=class{constructor(t,e={}){this.M=t,this.max=e.max||1;let i=new li,s=t.g,r=(c,l,f)=>new mn(c,l,f);i.setAttribute("position",r(s.p,4,!0)),i.setAttribute("rp",i.attributes.position),i.setAttribute("rn",r(s.nm,4,!1)),i.setAttribute("rc",r(s.c,4,!0)),i.setAttribute("rb",r(s.bi,4,!0)),i.setAttribute("rw",r(s.bw,4,!0)),i.setIndex(r(s.ix,1)),i.attributes.rn.normalized=!0,i.setAttribute("normal",i.attributes.rn),this.a=["iA","iB","iC"].map(c=>{let l=new En(new Float32Array(this.max*4),4);return l.setUsage(Ir),i.setAttribute(c,l),l}),i.instanceCount=0,s.uv&&i.setAttribute("ru",r(s.uv,2,!0)),e.ar&&i.setDrawRange(e.ar[0],e.ar[1]);let{m:a,d:o}=e.g?zx(t,e):Fx(t,e);this.mesh=new Te(i,a),this.mesh.customDepthMaterial=o,this.mesh.castShadow=e.golge!==!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.n=0}bas(){this.n=0}kare(t,e){let i=this.M.H.clip[t];return i[0]+(i[3]?(e/i[2]%1+1)%1:Math.min(1,Math.max(0,e/i[2])))*i[1]}ekle(t,e,i,s,r,a,o,c,l,f,u,h=0){if(this.n>=this.max)return;let d=this.n++*4,[p,x,m]=this.a;p.array[d]=t,p.array[d+1]=e,p.array[d+2]=i,p.array[d+3]=s,x.array[d]=r,x.array[d+1]=this.kare(a,o),x.array[d+2]=f>0?this.kare(c,l):0,x.array[d+3]=f||0,m.array[d]=u?u[0]:1,m.array[d+1]=u?u[1]:1,m.array[d+2]=u?u[2]:1,m.array[d+3]=h}son(){let t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}sure(t){return this.M.H.clip[t][2]}},ss=[{gl:"#ff6a18",kb:.05},{gl:"#3dff86",kb:.07,ts:[.5,.62,.42,.3,.6,.55,.7,.4,1,1,1,1]},{gl:"#7fdcff",kb:.05},{gl:"#ff9a20",kb:.045},{gl:"#38f0c0",kb:.045}];var Ln={main:[0,0,7.4,0],palace:[10.5,-18,4.6,0],treas:[20,-18.6,3.8,0],acad:[14,-7.6,4,0],embassy:[23.6,-7.4,3.8,0],tower:[32,-7.4,2.6,0],smith:[-13.5,8.2,3.9,0],work:[-24,8.4,4.3,0],stab:[-13.2,20.6,4.5,0],barr:[-24.4,20.4,4.8,0],rally:[0,19,4.4,0],market:[13.4,8.4,4,0],ware:[23.8,8.4,4.2,0],gran:[13.4,20,3.8,0],cranny:[22.6,20,3,0],trap:[8.4,31,2.8,0],wall:[0,38,4,0],f6:[-10,-29.6,5,0],f7:[-20.4,-29.6,5,0],f8:[-30.6,-29.6,5,0],f1:[-13.6,-19.6,4.2,0],f0:[-14,-9.4,4.2,0],f2:[9.4,-30,4,0],f3:[18.6,-30,4,0],f4:[29.8,-30.4,4.4,0],f5:[30.4,-19,4.2,0]},qi="f8f4c1a",Po=38,Io=6,Je=(n,t,e)=>Math.max(t,Math.min(e,n)),_n=(n,t,e)=>(e=Je((e-n)/(t-n),0,1),e*e*(3-2*e)),rp=(()=>{let n=Po-Io,t=Math.PI*Io/2,e=2*n+t,i=e*4;return{gate:0,gap:3.5/i*6.28318,cz:0,at(s){let r=(s/6.28318%1+1)%1*i,a=Math.floor((r+n)/e)%4,o=r+n-Math.floor((r+n)/e)*e,c,l;if(o<2*n)c=o-n,l=Po;else{let f=(o-2*n)/Io;c=n+Math.sin(f)*Io,l=n+Math.cos(f)*Io}for(let f=0;f<a;f++)[c,l]=[l,-c];return[c,l]}}})(),Yi=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Es=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Yi(e,i)*(1-a)+Yi(e+1,i)*a)*(1-o)+(Yi(e,i+1)*(1-a)+Yi(e+1,i+1)*a)*o},xr=(n,t)=>Es(n,t)*.55+Es(n*2.1+9,t*2.1)*.3+Es(n*4.3,t*4.3+5)*.15,di=[-23.6,-14.4,5.4,8],Hl=[-66,44,21,26],Ws=(n,t,e,i=1)=>{let s=Math.atan2(t-e[1],n-e[0]);return Math.hypot((n-e[0])/e[2],(t-e[1])/e[3])-1-i*(.09*Math.sin(s*3+1)+.06*Math.sin(s*5))},Wl=(n,t)=>{let e=58+7*Math.sin(t*.045)+3*Math.sin(t*.11);return(Math.abs(n-e)-5.2)/5},Hs=(n,t)=>{let e=Math.max(Math.abs(n),Math.abs(t)),i=Math.hypot(n,t),s=_n(43,62,e),r=s*((xr(n*.05+3,t*.05)-.42)*9)+_n(78,135,i)*(xr(n*.035,t*.035+8)*40-4)+(xr(n*.2,t*.2)-.5)*.5*s,a=Math.abs(n+3*Math.sin((t-40)*.06));t>36&&t<110&&(r*=_n(3,12,a)*.9+.1*0),r=Math.max(r,0);let o=c=>{let l=_n(.45,-.35,c);r=r*(1-_n(1.1,.2,c))-l*2.4};return o(Ws(n,t,di)),o(Ws(n,t,Hl)),o(Wl(n,t)),r};var ap=[{g0:"#74893f",g1:"#8f9f52",g2:"#5a7433",dirt:"#a88a5c",pave:"#dcd6c6",pave2:"#b9b2a2",edge:"#f2ecdc",sky:"#a9d3ee",fog:"#c5dfeb",w0:"#1f7fae",w1:"#5cc6d6",rock:"#8d949c",trees:["cam","cam","ikiz","ikiz","cam","hus","egri","kuru"],row:["cam","ikiz","hus"],hi:"#eef4f8"},{g0:"#d3b27c",g1:"#e2c795",g2:"#b9a468",dirt:"#bd8f52",pave:"#f0dcb2",pave2:"#d3b483",edge:"#fff0cc",sky:"#a8d8ee",fog:"#eedfbe",w0:"#1589a5",w1:"#63d3cd",rock:"#c39a64",trees:["hurma","palm","akasya","palm","hurma","ilgin","yuka","akasya"],row:["hurma","palm","ilgin"],hi:"#e6c48a"},{g0:"#6d8a3b",g1:"#8aa34c",g2:"#4f7230",dirt:"#a08350",pave:"#d8cfb4",pave2:"#b3a98c",edge:"#efe6cb",sky:"#a4d6ea",fog:"#cbe3da",w0:"#22809c",w1:"#62c9c2",rock:"#96968a",trees:["mese","kiraz","akhus","uvez","mese","sogut","uvez","akhus"],row:["mese","kiraz","uvez"],hi:"#a9ad9c"}],Xl=(n,t,e,i)=>{let s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0});s.width=s.height=e;let a=new Uint8Array(e*e*4*i);for(let c=0;c<i;c++){let l=n.naturalWidth/t;r.drawImage(n,c%t*l,Math.floor(c/t)*l,l,l,0,0,e,e),a.set(r.getImageData(0,0,e,e).data,c*e*e*4)}let o=new es(a,e,e,i);return o.format=si,o.colorSpace=qn,o.wrapS=o.wrapT=ds,o.minFilter=zn,o.magFilter=vn,o.generateMipmaps=!0,o.anisotropy=6,o.needsUpdate=!0,o},ko=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),Mn={tA:{value:null},tG:{value:null},mA:{value:Nl.map(n=>new et(...n))},mG:{value:_u.map(n=>new et(...n))},uSD:{value:new et(0,1,0)}};async function cp(n="",t=1){if(Mn.tA.value)return;let[e,i,s]=await Promise.all([ko(n+"doku.webp?v="+qi),ko(n+"zemin.webp?v="+qi),ko(n+"agac.webp?v="+qi),Wd(n+"kit.bin?v="+qi),Kd(n,qi,pe,t)]),r=Bn.tT.value=new Zn(s);r.colorSpace=qn,r.generateMipmaps=!0,r.minFilter=zn,r.anisotropy=4,r.premultiplyAlpha=!1,r.needsUpdate=!0,Mn.tA.value=Xl(e,5,t?512:256,kr.length),Mn.tG.value=Xl(i,2,t?1024:512,_u.length)}var pe={time:{value:0},night:{value:0},snow:{value:0},tr:{value:0}},Ai=(n,t,e=pe.snow)=>(n.onBeforeCompile=i=>{Object.assign(i.uniforms,{uT:pe.time,uN:pe.night,uS:e,tA:Mn.tA,mA:Mn.mA,uSD:Mn.uSD});let s=t==="inst"||t==="char";i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
varying vec3 vUvm; uniform sampler2DArray tA; uniform vec3 mA[${kr.length}]; uniform vec3 uSD; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uN,uS; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float ly=floor(vUvm.z+.5); int li=int(ly); vec3 tx=texture(tA,vec3(vUvm.xy,ly)).rgb/mA[li]; float nz=n3(vWp*1.7);
${t==="std"?`if(vFx.z>2.5&&vFx.z<3.5&&ly==${Ze.saz}.){ float mn=n3(vWp*vec3(.75,.5,.75)+7.)*.62+n3(vWp*2.3)*.38; float ms=smoothstep(.50,.60,mn); vec3 mo=texture(tA,vec3(vWp.x*.42+vWp.y*.2,vWp.z*.42+vWp.y*.33,${Ze.yosun}.)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb*tx,mo*vec3(1.12,1.08,1.05),ms*.93); } else`:""} diffuseColor.rgb*=mix(vec3(1.),tx,${t==="char"?".6":"1."});
diffuseColor.rgb*=.93+.14*nz; ${t==="char"?"":`float kd=vFx.z; if(kd>5.5&&kd<6.5&&uS<.5)discard; float sc=uS*smoothstep(.38,.68,vNy+(nz-.5)*.42)*(kd>1.5&&kd<2.5||kd>3.5&&kd<4.5?.25:1.)*(vFx.x>.3?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.9,.97)*(.78+.24*clamp(tx.g,.2,1.25)),sc*.93);
`}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float e=vFx.x; vec3 hot=e>1.2?diffuseColor.rgb*2.2:vec3(1.,.62,.22)*1.5; if(e>.05) totalEmissiveRadiance+=hot*(e>1.2?mix(.75,1.3,uN):mix(.42,1.1,uN)*min(e,1.));}`).replace("#include <opaque_fragment>",`if(ly==${Ze.altin}.){ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)); float rf=.5+.5*dot(normalize(normal),uSD); outgoingLight*=.62+.62*rf; outgoingLight+=vec3(1.,.86,.52)*(pow(nh,70.)*1.1+pow(nh,12.)*.28)*(1.-uN*.85); }
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"rr"+t,n),Du={std:Ai(new dn({vertexColors:!0,shadowSide:Ye}),"std"),inst:Ai(new dn({vertexColors:!0}),"inst"),char:Ai(new dn({vertexColors:!0}),"char")},Bn={uF:{value:new ke(170,460)},uB:{value:1},tT:{value:null},ag:{value:Mu.map(n=>new rn(...n))},uT:pe.time,uN:pe.night,uS:pe.snow,fg:{value:new Yt}},Xs={cam:[0,5,6.3],ikiz:[1,6,6.2],hus:[2,7,5.6],egri:[3,8,5.7],kuru:[4,9,5.5],hurma:[10,10,5.8],palm:[11,11,5.8],akasya:[12,12,6.6],ilgin:[13,13,5.8],yuka:[14,14,4.6],mese:[15,20,7],kiraz:[16,21,6.2],sogut:[17,22,6.3],uvez:[18,23,5.8],akhus:[19,24,5.8],cam2:[25,30,6.6],cam3:[26,31,6],hus2:[27,32,5.2],mese2:[28,33,7.2],uvez2:[29,34,5.4],hurma2:[35,35,5.6],akasya2:[36,36,6.2],kuru2:[37,37,4.2],ulu:[38,38,9],akhus2:[39,39,5.6]},Bx={cam:["cam2","cam3"],ikiz:["cam2"],hus:["hus2"],mese:["mese2"],uvez:["uvez2"],hurma:["hurma2"],akasya:["akasya2"],kuru:["kuru2"],akhus:["akhus2"]},lp=`attribute vec4 it; attribute vec4 iu; uniform vec4 ag[${Mu.length}]; uniform float uT,uS,uB; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ float ci=uS>.5?iu.y:iu.x; vec4 g=ag[int(max(ci,0.)+.5)]; vec2 q=position.xy+.5; vec3 R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); float up=max(.2,viewMatrix[1][1]); float st=ISO; vec3 p=it.xyz; float bo=it.w*g.y*uB, sw=(sin(uT*1.3+it.x*.4+it.z*.3)+.5*sin(uT*2.7+it.x))*.035*q.y*q.y; p+=R*((q.x-g.z)*iu.z+sw)*bo; p.y+=(q.y-g.w)*bo*st; float col=mod(ci,5.),row=floor(ci/5.); vQ=q; vU=vec2((col+q.x)/5.,1.-(row+1.-q.y)/${8}.); if(ci<-.5)p=vec3(0.,-90.,0.); vI=iu.w; vK=ci; vec4 m=viewMatrix*vec4(p,1.); vF=-m.z; gl_Position=projectionMatrix*m; }`,Gx=new Yn({uniforms:Bn,side:Ye,alphaToCoverage:!0,blending:fr,blendEquation:Li,blendSrc:_s,blendDst:dr,blendSrcAlpha:dr,blendDstAlpha:_s,vertexShader:lp.replace("ISO","clamp(1./up,1.,1.6)"),fragmentShader:`uniform sampler2D tT; uniform float uN,uS; uniform vec2 uF; uniform vec3 fg; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ vec4 t=texture2D(tT,vU); float a=(t.a-.45)/max(fwidth(t.a),.0001)+.5; if(a<.04)discard; vec3 c=t.rgb; c*=vI*1.02*mix(vec3(1.05,1.,.93),vec3(.10,.15,.33),uN); c=mix(c,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(c,clamp(a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Vx=new Yn({uniforms:Bn,side:Ye,vertexShader:lp.replace("ISO","1.05"),fragmentShader:"uniform sampler2D tT; varying vec2 vU; void main(){ if(texture2D(tT,vU).a<.45)discard; gl_FragColor=vec4(1.); }"});function qs(n){let t=new li,e=new Tn(1,1),i=n.length,s=new Float32Array(i*4),r=new Float32Array(i*4);t.index=e.index,t.setAttribute("position",e.attributes.position),n.forEach(([o,c,l,f,u,h,d,p],x)=>{let m=Bx[o],g=Yi(c,f);m&&g>.45&&(o=m[Math.floor((g-.45)/.5501*m.length)]),s.set([c,l,f,u],x*4),r.set([Xs[o][p?1:0],Xs[o][1],h,d],x*4)}),t.setAttribute("it",new En(s,4)),t.setAttribute("iu",new En(r,4)),t.instanceCount=i;let a=new Te(t,Gx);return a.customDepthMaterial=Vx,a.castShadow=!0,a.frustumCulled=!1,a}var op={round:["#4a6f2b","#93b04c"],olive:["#6c7d45","#a5b272"],autumn:["#a9602c","#d99a45"],blossom:["#b0669a","#e6acd0"]};function Hx(n,t){let e=new An(t*7+n.length*13);e.ao=0;let i=(s,r,a,o,c)=>{e.kind=5,e.mat=Ze.yaprak,e.ball(s,r,a,o,ze(c[0],"#1f3a18",.18),{c2:c[1],d:1,rough:.13,fx:r*.55,sy:.9,smooth:1}),e.kind=0,e.mat=null,e.sprig(s,r,a,o,ze(c[0],"#1f3a18",.1),c[1],11,.34,.9,r*.55)};if(op[n]){let s=op[n];e.cyl(0,-.2,0,.24,.15,1.5+.6,6,"#7a5230"),e.beam([0,1,0],[.5,1.9,.1],.12,"#7a5230"),e.beam([0,1.1,0],[-.45,1.9,-.2],.12,"#7a5230"),[[0,2.7,0,1.12],[.82,2.15,.28,.8],[-.78,2.2,-.22,.84],[.1,2.1,.82,.78],[-.05,2.2,-.82,.74],[.35,3.3,-.2,.68]].slice(0,t?6:5).forEach(a=>i(...a,s))}else if(n==="pine"){e.cyl(0,-.2,0,.2,.14,1.2,6,"#6a452a"),e.kind=1,e.mat=Ze.igne;let s=4+t;for(let r=0;r<s;r++){let a=r/s,o=1.25*(1-a*.8),c=.75+r*.78,l=ze("#33583a","#6b8f4f",a*.8),f=9,u=e.r();for(let h=0;h<f;h++){let d=(h+u)/f*6.283,p=(h+1+u)/f*6.283,x=(d+p)/2,m=c*.3;e.tri([Math.sin(d)*o*.84,c+.12,Math.cos(d)*o*.84],[Math.sin(x)*o*1.08,c-.16,Math.cos(x)*o*1.08],[0,c+1.3,0],[ze(l,"#1d3a24",.35),ze(l,"#1d3a24",.3),l],0,0,0,[m,m,m+.3]),e.tri([Math.sin(x)*o*1.08,c-.16,Math.cos(x)*o*1.08],[Math.sin(p)*o*.84,c+.12,Math.cos(p)*o*.84],[0,c+1.3,0],[ze(l,"#1d3a24",.3),ze(l,"#1d3a24",.35),ze(l,"#ffffff",.05)],0,0,0,[m,m,m+.3])}}}else if(n==="cyp")e.kind=5,e.cyl(0,-.2,0,.14,.1,.7,6,"#7a5230"),e.ball(0,2.3,0,.72,"#3c7d2f",{c2:"#86bb45",sy:2.5,d:2,rough:.06,fx:.7,smooth:1});else if(n==="palm"){let s=0,r=-.2,a=7,o=.1+t*.07;for(let l=0;l<a;l++){let f=s+o*l*.13,u=r+.56;e.beam([s,r,0],[f,u,0],.28-l*.018,l%2?"#a87c4c":"#94693c",{n:6}),s=f,r=u}let c=10;for(let l=0;l<c;l++){let f=l/c*6.283+t,u=l%2?.45:.15,h=ze("#4b7a35","#8fae4e",e.r()),d=[s,r,0],p=.1;for(let x=1;x<=5;x++){let m=x/5,g=m*2.1,y=r+u*Math.sin(m*2.2)*1.2-m*m*1.25,b=[s+Math.sin(f)*g,y,Math.cos(f)*g],M=x===5?.02:.34*Math.sin(m*2.4+.4),w=Math.cos(f),S=-Math.sin(f),v=1.1+m*.9;for(let T of[-1,1]){let R=d,I=b,N=[b[0]+w*M*T,b[1]-.14,b[2]+S*M*T],G=[d[0]+w*p*T,d[1]-.06,d[2]+S*p*T],z=T>0?h:ze(h,"#2a5a20",.25);e.quad(R,I,N,G,z,[v,v,v,v]),e.quad(G,N,I,R,ze(z,"#1f4a1a",.35),[v,v,v,v])}d=b,p=M}}for(let l=0;l<4;l++)e.ball(s+Math.sin(l*1.6)*.2,r-.16,Math.cos(l*1.6)*.2,.14,"#c98a2e",{d:0})}else if(n==="bush")e.kind=5,e.mat=Ze.yaprak,e.ball(0,.28,0,.55,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15}),e.ball(.45,.2,.2,.38,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15});else if(n==="rock")e.mat=Ze.kaya,e.ball(0,.15,0,.6,"#a9aaa6",{rough:.18,d:1,sy:.7,j:.08}),e.ball(.6,.05,.25,.32,"#999a96",{rough:.18,d:1,sy:.7,j:.08});else if(n==="fern")for(let s=0;s<9;s++){let r=s/9*6.283+t,a=.75+e.r()*.3;for(let o=0;o<6;o++){let c=(o+.5)/6,l=c*a,f=.5*Math.sin(c*2.3),u=.2*(1-c*.8),h=Math.sin(r)*l,d=Math.cos(r)*l,p=ze("#3f6a2a","#8fb04a",c);for(let x of[-1,1]){let m=[h+Math.cos(r)*u*x+Math.sin(r)*.07,f-.03,d-Math.sin(r)*u*x+Math.cos(r)*.07],g=[h-Math.sin(r)*.06,f,d-Math.cos(r)*.06],y=[h+Math.sin(r)*.07,f+.02,d+Math.cos(r)*.07],b=[0,1,.1];e.tri(g,m,y,p,b,b,b,[.3,.3,.3]),e.tri(y,m,g,p,b,b,b,[.3,.3,.3])}}}else if(n==="reed")for(let s=0;s<12;s++){let r=s*2.4,a=.3*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.8+e.r()*.7,f=Math.sin(r)*.25,u=Math.cos(r)*.25,h=[0,1,0],d=$e("#4f6a2c"),p=$e("#9fae55");for(let x of[1,-1])e.tri([o-Math.cos(r)*.05*x,0,c+Math.sin(r)*.05*x],[o+Math.cos(r)*.05*x,0,c-Math.sin(r)*.05*x],[o+f,l,c+u],[d,d,p],h,h,h,[0,0,1.1]);s%4===0&&(e.beam([o,0,c],[o,l+.25,c],.03,"#7b8a45"),e.cyl(o,l,c,.06,.055,.28,5,"#6b4327",{cap:1}))}else if(n==="stump"){e.mat=Ze.kabuk,e.lathe(0,-.1,0,[[.8,0],[.55,.3],[.46,.75],[.44,.95]],9,"#6e5539");for(let s=0;s<6;s++){let r=s*1.05+.3;e.beam([Math.sin(r)*.4,.3,Math.cos(r)*.4],[Math.sin(r)*1.25,-.08,Math.cos(r)*1.25],.22,"#6e5539",{n:5,tp:.35})}e.mat=Ze.yosun,e.cyl(0,.82,0,.45,.3,.12,9,"#66803a",{cap:1}),e.mat=null}else if(n==="grass")for(let s=0;s<7;s++){let r=s*2.4,a=.16*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.3+e.r()*.28,f=Math.sin(r)*.16,u=Math.cos(r)*.16,h=.045,d=[0,1,0],p=$e("#4f6e2a"),x=$e("#9db458");for(let m of[1,-1]){let g=[o-Math.cos(r)*h*m,0,c+Math.sin(r)*h*m],y=[o+Math.cos(r)*h*m,0,c-Math.sin(r)*h*m];e.tri(g,y,[o+f,l,c+u],[p,p,x],d,d,d,[0,0,.9])}}else if(n==="flower"){let s=["#ffffff","#ffd84a","#f0688f","#8f7bf0"];for(let r=0;r<6;r++){let a=(e.r()-.5)*.9,o=(e.r()-.5)*.9,c=.2+e.r()*.16;e.beam([a,0,o],[a,c,o],.03,"#5f9232"),e.ball(a,c+.03,o,.085,s[(t+(r>4))%4],{d:0,sy:.6})}}return e.done()}var hp=100,La=[[-2,7,2,38],[7,-2,35,2],[-35,-2,-7,2],[-2,-35,2,-7],[-35.4,13.3,-2,15.1],[2,13.3,35.4,15.1],[2,-13.5,35.4,-11.9],[2,-25.3,35.4,-23.7],[-34.4,-24.5,-2,-22.9],[-9.5,-22.9,-7.9,-2],[-9,-9,9,9]];function Wx(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=e/hp,a=bi(12+n);s.fillStyle="#000",s.fillRect(0,0,e,e),s.setTransform(r,0,0,r,e/2,e/2),s.globalCompositeOperation="lighter";let o=(l,f,u,h,d)=>{let p=s.createRadialGradient(l,f,0,l,f,u),x=m=>`rgb(${[0,1,2].map(g=>g===h?Math.round(m*255):0).join()})`;p.addColorStop(0,x(d)),p.addColorStop(.55,x(d*.72)),p.addColorStop(1,x(0)),s.fillStyle=p,s.fillRect(l-u,f-u,2*u,2*u)};s.fillStyle="#f00";for(let[l,f,u,h]of La)s.fillRect(l,f,u-l,h-f);s.beginPath(),s.arc(0,19,5.4,0,7),s.fill();for(let l in t){let[f,u,h]=t[l];if(l==="wall")continue;let d=l[0]==="f";for(let p=0;p<12;p++)o(f+(a()-.5)*h*1.5,u+(a()-.5)*h*1.5,h*(.55+a()*.5),2,d?.34:.26);if(!(["main","rally","trap"].includes(l)||d))for(let p=0;p<34;p++){let x=a()*4|0,m=(a()-.5)*2*h;o(f+(x<2?m:x===2?h:-h),u+(x<2?x?h:-h:m),.7+a()*.7,a()<.3?1:2,.5)}}for(let l=0;l<46;l++)o((a()-.5)*74,(a()-.5)*74,1+a()*2.2,2,.4);for(let[l,f,u,h]of[[-32.6,27,-14,35],[14.6,27.4,21,32.6]])for(let d=0;d<60;d++)o(l+a()*(u-l),f+a()*(h-f),1.3+a()*1.5,2,.4);for(let[l,f,u,h]of La)for(let d=0;d<(u-l+h-f)*.8;d++){let p=a()*4|0;o(p<2?l+a()*(u-l):p===2?l:u,p<2?p?h:f:f+a()*(h-f),.5+a()*.6,2,.55)}for(let l=38;l<50;l+=.3){let f=-3*Math.sin((l-40)*.06);o(f+(a()-.5)*1.6,l,1.3+a()*.9,2,.5),a()<.3&&o(f+(a()-.5)*2,l,.7,1,.7)}for(let l=0;l<90;l++){let f=l/90*6.283,u=1;for(let h=.8;h<1.5;h+=.01)if(Ws(di[0]+Math.cos(f)*h*di[2],di[1]+Math.sin(f)*h*di[3],di)>.06){u=h;break}o(di[0]+Math.cos(f)*u*di[2],di[1]+Math.sin(f)*u*di[3],1+a()*.5,2,.8)}let c=new Bi(i);return c.colorSpace=ri,c.anisotropy=4,c.generateMipmaps=!0,c.minFilter=zn,c}function Xx(n){let t=new An(8+n),e=fi[n];t.ao=0;let i=(r,a,o)=>La.some((c,l)=>l!==o&&r>c[0]+.25&&r<c[2]-.25&&a>c[1]+.25&&a<c[3]-.25)||Math.hypot(r,a-19)<5.2||Math.abs(a)>36.4&&Math.abs(r)>2.4,s=(r,a,o,c)=>t.with(n===1?"siva":"kaya",()=>t.box(r,-.12,a,c,.24+t.r()*.07,.34+t.r()*.06,n===1?"#d9bf98":n===2?"#a5a797":"#a4a7a6",{j:.1,tp:.9,tz:.82,ry:o+(t.r()-.5)*.05}));La.forEach(([r,a,o,c],l)=>{for(let[f,u,h,d,p]of[[r,a,o,a,0],[r,c,o,c,0],[r,a,r,c,Math.PI/2],[o,a,o,c,Math.PI/2]]){let x=Math.hypot(h-f,d-u),m=0;for(;m<x-.2;){let g=Math.min(x-m,.62+t.r()*.6),y=(m+g/2)/x,b=f+(h-f)*y,M=u+(d-u)*y;!i(b,M,l)&&t.r()>.03&&s(b,M,p,g-.06),m+=g}}});for(let r=0;r<40;r++){let a=r/40*6.283,o=Math.sin(a)*5.4,c=19+Math.cos(a)*5.4;La.some(l=>o>l[0]&&o<l[2]&&c>l[1]&&c<l[3])||s(o,c,a,.8)}return t}function up(n,t={}){let e=t.q??1,i=new Ll({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.shot});i.setPixelRatio(Math.min(devicePixelRatio||1,e?2:1.4)),i.shadowMap.enabled=!0,i.shadowMap.type=Er,i.shadowMap.autoUpdate=!1,i.toneMapping=ho,i.toneMappingExposure=1.08;let s=new Mi,r=new Pn(28,1,4,700);s.fog=new gs("#c5dfeb",170,460),s.background=new Yt("#a9d3ee");let a=new xi("#fff0d0",3.1),o=new Gi("#cfe6ff","#a08c5c",1.75),c=new xi("#ffe0b8",.5);a.position.set(-46,88,62),c.position.set(60,40,10),a.castShadow=!0;let l=Math.min(i.capabilities.maxTextureSize,e?4096:2048);a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-56,right:56,top:52,bottom:-52,near:20,far:220}),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,a.shadow.radius=2.2,s.add(a,a.target,o,c);let f=new ys("#ff9a3c",0,26,1.6),u=new ys("#ffb860",0,30,1.6);f.position.set(0,2.4,19),u.position.set(0,4,8),s.add(f,u);let h=pe.tr.value=t.tr??0,d=t.lv||(()=>1),p={},x=null,m=null,g=0,y=!0,b=()=>{let F={...Ln};return h!==2&&delete F.trap,F},M=(F,ot,Tt,k={})=>new Yn({vertexShader:F,fragmentShader:ot,uniforms:Tt,transparent:!0,depthWrite:!1,...k}),w={tMap:{value:null},c0:{value:new Yt},c1:{value:new Yt},c2:{value:new Yt},rk:{value:new Yt},hi:{value:new Yt},sh:{value:new Yt("#d8c391")}},S=new dn({color:"#fff"});S.onBeforeCompile=F=>{Object.assign(F.uniforms,w,{uS:pe.snow,uT:pe.time,tG:Mn.tG,mG:Mn.mG,uTr:pe.tr}),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw; uniform sampler2D tMap; uniform sampler2DArray tG; uniform vec3 mG[8]; uniform float uTr; vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb;} uniform vec3 c0,c1,c2,rk,hi,sh; uniform float uS,uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.13)*.6+n2(w*.37+4.)*.4, b=n2(w*2.6)*.5+n2(w*7.)*.5; vec2 wr=mat2(.8,-.6,.6,.8)*w; bool des=uTr>.5&&uTr<1.5; int bl=des?4:0;
vec3 g=mix(c0,c1,smoothstep(.35,.75,a)); g=mix(g,c2,smoothstep(.6,.3,a)*.7); vec3 gt0=mix(G(w/(des?7.:4.6),bl),G(wr/(des?11.:7.3)+.37,bl),smoothstep(.35,.65,n2(w*.31+9.)))/mG[bl]; vec3 bs=g*gt0; if(!des){ float om=smoothstep(.56,.72,n2(w*.085+17.)*.65+n2(w*.23+3.)*.35)*smoothstep(44.,56.,max(abs(w.x),abs(w.y))); vec3 or0=mix(G(w/6.,7),G(wr/9.+.2,7),smoothstep(.4,.6,n2(w*.4))); bs=mix(bs,or0*1.15,om*.85); }
float sl=1.-vNw.y; vec3 rkt=G(vec2(w.x*.8+w.y*.6,vWp.y+w.y*.3)/7.,5)/mG[5]; bs=mix(bs,rk*rkt,smoothstep(.13,.27,sl+(b-.5)*.1)); bs=mix(bs,hi*mix(vec3(1.),rkt,.5),smoothstep(13.,21.,vWp.y+(b-.5)*5.)*.9);
vec3 soil=G(w/4.4,1); if(des) soil=soil*vec3(1.42,1.28,1.05); float in_=step(max(abs(w.x),abs(w.y)),49.); vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${hp.toFixed(1)}+.5).rgb*in_; float nn=b-.5;
float dm=smoothstep(.34,.62,mk.b+nn*.5); bs=mix(bs,soil,dm*.92); vec3 mud=soil*.62; bs=mix(bs,mud,smoothstep(.12,-.12,vWp.y)*(1.-smoothstep(-.12,-.3,vWp.y))*.7); bs=mix(bs,sh*(.7+.4*soil/mG[1]),smoothstep(-.1,-.38,vWp.y));
float cm=smoothstep(.40,.56,mk.g+nn*.45), pm=smoothstep(.44,.54,mk.r+nn*.10); vec3 cb=G(w/5.2,3), pv=G(w/5.6,2); if(des){cb*=vec3(1.38,1.2,.98);pv*=vec3(1.28,1.12,.92);} else if(uTr>1.5){pv*=vec3(.96,.98,.9);} bs*=1.-.45*smoothstep(.15,.42,mk.g+nn*.3)*(1.-cm); bs=mix(bs,cb,cm); bs*=1.-.45*smoothstep(.1,.45,mk.r)*(1.-pm); bs=mix(bs,pv*(.9+.16*n2(w*.45)),pm);
float s=uS*smoothstep(.18,.5,a*.5+b*.4+.12)*(1.-.68*max(pm,cm*.8))*smoothstep(-.35,.1,vWp.y); vec3 kr=mix(G(w/9.,6),G(wr/13.+.3,6),smoothstep(.35,.65,n2(w*.2+5.)))/mG[6]; bs=mix(bs,vec3(.80,.86,.94)*(kr*.9+.1),s*.96); diffuseColor.rgb*=bs;`)};let v=e?160:120,T=new Tn(300,300,v,v).rotateX(-Math.PI/2),R=T.attributes.position,I=F=>{let ot=Math.sign(F),Tt=Math.abs(F)/150;return ot*150*(Tt*.55+Tt*Tt*.45)};for(let F=0;F<R.count;F++){let ot=I(R.getX(F)),Tt=I(R.getZ(F));R.setXYZ(F,ot,Hs(ot,Tt),Tt)}T.computeVertexNormals();let N=new Te(T,S);N.receiveShadow=!0,N.frustumCulled=!1,s.add(N);let G={uT:pe.time,w0:{value:new Yt},w1:{value:new Yt},uN:pe.night,fg:{value:new Yt},uS:pe.snow},z=M("attribute float dp; varying float vD; varying vec3 vP; void main(){vD=dp;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying float vD; varying vec3 vP; uniform float uT,uN,uS; uniform vec3 w0,w1,fg; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){ if(vD<-.02)discard; vec2 p=vP.xz; float a=n2(p*.9+vec2(uT*.35,uT*.2)),b=n2(p*2.1-vec2(uT*.3,uT*.45)),c=n2(p*.35-uT*.1); float d=smoothstep(0.,1.7,vD); vec3 k=mix(w1,w0,d*.85+.15*c); float rp=smoothstep(.66,.8,a*.6+b*.4)*.07; k+=rp*.45; float sp=pow(max(0.,a*b*1.9-.8),2.)*1.1; k+=sp*vec3(1.,.97,.85)*(1.-uN)*.5; float f=smoothstep(.34,.0,vD+.12*sin(uT*1.3+p.x*1.7+p.y*1.3)+(b-.5)*.22); k=mix(k,vec3(.93,.98,1.),f*.8); vec2 iq=p*.55; vec2 ig=floor(iq); float i1=9.,i2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)); vec2 h=vec2(h2(ig+o),h2(ig+o+17.)); float dd=length(o+h-fract(iq)); if(dd<i1){i2=i1;i1=dd;}else if(dd<i2)i2=dd;} float ck=smoothstep(.09,.0,i2-i1); vec3 ice=mix(vec3(.50,.68,.74),vec3(.72,.85,.89),.5*c+.3*b); ice=mix(ice,vec3(.93,.97,1.),ck*.8+f*.9+smoothstep(.62,.8,n2(p*.5+3.))*.7); k=mix(k,ice,smoothstep(.35,.8,uS)); k*=mix(1.,.13,uN); k+=uN*vec3(.02,.06,.13); float fd=smoothstep(170.,460.,distance(cameraPosition,vP)); k=mix(k,fg,fd); gl_FragColor=vec4(k,mix(.72,.94,d));
#include <colorspace_fragment>
}`,G),X=(F,ot,Tt,k,W,ft)=>{let V=new Tn(Tt-F,k-ot,W,ft).rotateX(-Math.PI/2).translate((F+Tt)/2,-.42,(ot+k)/2),st=V.attributes.position,Dt=new Float32Array(st.count);for(let bt=0;bt<st.count;bt++)Dt[bt]=-.42-Hs(st.getX(bt),st.getZ(bt));V.setAttribute("dp",new mn(Dt,1));let ne=new Te(V,z);ne.renderOrder=1,s.add(ne)};X(-31,-25,-16.5,-4,48,64),X(-94,10,-40,78,60,70),X(42,-150,74,150,32,200);let Z=new Tn(1,1),dt=(F,ot,Tt)=>{let k=new li;k.index=Z.index,k.setAttribute("position",Z.attributes.position),k.setAttribute("uv",Z.attributes.uv),k.instanceCount=0;let W=new Te(k,M(F,ot,{uT:pe.time,uN:pe.night},{blending:Tt?co:ur}));return W.frustumCulled=!1,W.renderOrder=3,s.add(W),{g:k,m:W,set(ft){let V=new Float32Array(ft.flat());k.setAttribute("ip",new En(V,4)),k.instanceCount=ft.length}}},U="attribute vec4 ip; varying vec2 vU; varying float vA,vF; uniform float uT,uN; void bb(vec3 c,vec2 s){vec4 m=viewMatrix*vec4(c,1.); m.xy+=position.xy*s; gl_Position=projectionMatrix*m; vU=uv;}",it=dt(U+"void main(){vF=ip.x+ip.z; bb(ip.xyz+vec3(0.,ip.w*.75,0.),vec2(ip.w*1.25,ip.w*1.9));}",`varying vec2 vU; varying float vF; uniform float uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){vec2 p=vU*2.-1.; float y=vU.y, n=n2(vec2(p.x*2.2+vF*7.,y*2.4-uT*2.6))*.6+n2(vec2(p.x*5.,y*5.-uT*4.2+vF))*.4; float w=(1.-y)*.72*smoothstep(0.,.16,y)+.02; float d=abs(p.x+(n-.5)*.55*y)/w; float a=smoothstep(1.,.35,d)*smoothstep(1.,.5,y+(n-.5)*.7); vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.8,.25),smoothstep(.8,.1,d+y*.55)); c=mix(c,vec3(1.,1.,.8),smoothstep(.45,0.,d+y)); gl_FragColor=vec4(c*1.25,a);
#include <colorspace_fragment>
}`),pt=dt(U+"void main(){float s=ip.w, f=fract(uT*.09+s); vF=s; vec3 c=ip.xyz+vec3(f*1.9+.25*sin(f*6.+s*20.),f*4.6,f*-.7); float z=.45+f*1.9; vA=smoothstep(0.,.12,f)*(1.-f)*.5; bb(c,vec2(z));}",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){vec2 p=vU*2.-1.; float d=length(p+.12*vec2(sin(p.y*4.+vF*30.),cos(p.x*5.+vF*17.))); float a=smoothstep(1.,.2,d); vec3 c=mix(vec3(.72,.72,.74),vec3(1.),vU.y*.8+.1)*mix(1.,.3,uN); gl_FragColor=vec4(c,a*vA);
#include <colorspace_fragment>
}`),Ut=dt(U+"void main(){vF=ip.x; bb(ip.xyz,vec2(ip.w*(3.+.25*sin(uT*8.+ip.x*3.))));}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),2.2); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(.12+.75*uN),a);
#include <colorspace_fragment>
}`,1),rt=dt("attribute vec4 ip; varying vec2 vU; uniform float uT; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.w,.25,ip.z-position.y*ip.w); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),1.7); gl_FragColor=vec4(vec3(1.,.55,.2)*a*.55*uN,a);
#include <colorspace_fragment>
}`,1),Pt={value:new et},L=dt(U.replace("uniform float uT,uN;","uniform float uT,uN,uS; uniform vec3 uC;")+"void main(){ vec3 B=vec3(74.,34.,74.); vec3 c=ip.xyz*B; c.y-=uT*(2.6+ip.w*2.2); c.x+=uT*1.5+sin(uT*.9+ip.w*40.)*.8; c.z+=uT*.6+cos(uT*.7+ip.w*30.)*.7; vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vF=ip.w; vA=uS*smoothstep(0.,1.5,c.y); bb(c,vec2(.13+ip.w*.14)); }",`varying vec2 vU; varying float vA,vF; uniform float uN,uT; uniform sampler2D tT; void main(){ float a; vec3 k=vec3(1.); a=smoothstep(1.,.15,length(vU*2.-1.))*.9; gl_FragColor=vec4(k*mix(1.,.45,uN),a*vA*.92);
#include <colorspace_fragment>
}`);L.m.material.uniforms.uS=pe.snow,L.m.material.uniforms.uC=Pt,L.m.material.uniforms.tT=Bn.tT;{let F=bi(4);L.set(Array.from({length:e?900:420},()=>[F(),F(),F(),F()]))}let mt=dt(U+"void main(){ float f=fract(uT*.07+ip.y); vec3 c=vec3(ip.x+sin(uT*.8+ip.y*40.)*.5+f*1.6,ip.w*(1.-f)+.1,ip.z+cos(uT*.6+ip.y*30.)*.4); vF=ip.y; vA=smoothstep(0.,.08,f)*smoothstep(1.,.9,f); bb(c,vec2(.17*(.55+.45*abs(sin(uT*2.4+ip.y*50.))),.13)); }",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); if(d>1.)discard; gl_FragColor=vec4(mix(vec3(.92,.55,.68),vec3(1.,.8,.87),vU.y)*mix(1.,.3,uN),vA);
#include <colorspace_fragment>
}`),ct=new li,At=M("attribute vec4 ip; varying vec2 vU; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.z,.0,ip.y-position.y*ip.z*.8); c.y=ip.w+.04; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}","varying vec2 vU; void main(){float d=length(vU*2.-1.); gl_FragColor=vec4(.08,.07,.12,smoothstep(1.,.25,d)*.42);}",{}),D=(F,ot)=>{let Tt=new Te(F.done(),Du.std);return Tt.castShadow=Tt.receiveShadow=!0,ot&&Tt.position.set(...ot),Tt},_={};function K(F){let ot=p[F];ot&&(s.remove(ot.grp),ot.grp.traverse(Qt=>Qt.geometry&&!Qt.userData.ortak&&Qt.geometry.dispose()));let[Tt,k,W,ft]=Ln[F],V=d(F),st=new Fn,Dt;F==="wall"?Dt=Jd(h,V,rp,()=>0):(Dt=Wi(F,h,V,W,_[F]),st.position.set(Tt,.02,k),st.rotation.y=ft),st.add(D(Dt));let ne=[];for(let Qt of Dt.subs){let te=D(Qt.g);te.position.copy(Qt.p);let Bt=new gn,ee=new et,Ee=new et;Qt.m.decompose(ee,Bt,Ee),te.scale.copy(Ee),te.quaternion.copy(Bt),te.receiveShadow=!1,st.add(te),ne.push([te,new et(...Qt.ax),Qt.sp])}if(Dt.oak)for(let Qt of Ts([["ulu",Dt.oak[0],Dt.oak[1]+.1,Dt.oak[2],Dt.oak[3]*.92,1,1]],()=>.1))st.add(Qt);s.add(st);let bt=Qt=>[Qt[0]+(F==="wall"?0:Tt),Qt[1],Qt[2]+(F==="wall"?0:k),Qt[3]];p[F]={grp:st,spin:ne,l:V,top:F==="wall"?6:Dt.top,fires:Dt.fires.map(bt),smokes:Dt.smokes.map(bt),lamps:Dt.lamps.map(bt),workers:Dt.workers.map(Qt=>[Qt[0]+Tt,Qt[1]+k,Qt[2]+ft,Qt[3]||0]),born:0}}function H(){let F=[],ot=[],Tt=[],k=[];for(let W in p){for(let ft of p[W].fires)F.push(ft),Tt.push([ft[0],ft[1]+ft[3]*.6,ft[2],ft[3]*1.5]),ft[1]<4&&k.push([ft[0],0,ft[2],5+ft[3]*5]);p[W].smokes.forEach((ft,V)=>{for(let st=0;st<7;st++)ot.push([ft[0],ft[1],ft[2],(st/7+Yi(ft[0],ft[2]+V))%1])});for(let ft of p[W].lamps)Tt.push([ft[0],ft[1],ft[2],ft[3]*.9]),ft[1]<4&&k.push([ft[0],0,ft[2],7*ft[3]]);W!=="wall"&&p[W].l&&W!=="rally"&&k.push([Ln[W][0]+1,0,Ln[W][1]+Ln[W][2]*.7,Ln[W][2]*2.1])}it.set(F.length?F:[[0,-50,0,0]]),pt.set(ot.length?ot:[[0,-50,0,0]]),Ut.set(Tt),rt.set(k),m&&m.wallH(p.wall?[0,1.6,1.9,3.15,3.55,3.95][Ur(p.wall.l)]:0),m&&m.workers(Object.values(p).flatMap(W=>W.workers)),i.shadowMap.needsUpdate=!0}let O=[],Q=null;function lt(){O.forEach(Ot=>{s.remove(Ot),Ot.userData.ortak||Ot.geometry.dispose(),Ot.dispose&&Ot.dispose()});let F=[],ot=[],Tt=[[],[],[],[],[]];O=[];let k=ap[h],W=bi(99+h),ft={},V=(Ot,se,ie,be,ue)=>{if(Ea[Ot]){ot.push(...Dr(Ot,se,ue??Hs(se,ie),ie,be*Ea[Ot],W,Hs));return}if(Xs[Ot]){F.push([Ot,se,ue??Hs(se,ie)-.04,ie,be*Xs[Ot][2]*(.92+W()*.16),W()<.5?1:-1,.9+W()*.16]);return}if(Co[Ot]){ot.push([Ot,se,ue??Hs(se,ie)-.03,ie,be*Co[Ot]*(.85+W()*.3),1,.9+W()*.2]);return}if(Ot==="rock"||Ot==="dikili"){let xn=Ot==="dikili"?4:[0,1,2,3,1,0][Math.floor(W()*6)];Tt[xn].push([se,ue??Hs(se,ie)-.05,ie,be*(Ot==="rock"?1.9:1.55),W()*6.28]);return}let He=W()<.5?0:1,tn=Ot+He;(ft[tn]=ft[tn]||[]).push([se,ue??Hs(se,ie)-.04,ie,be,W()*6.28])},st=b(),Dt=[[-33,26.6,-12,36],[13.6,27,22,33],[25,24.2,32,31.4]],ne=(Ot,se,ie)=>{if(Dt.some(be=>Ot>be[0]-ie*.3&&Ot<be[2]+ie*.3&&se>be[1]-ie*.3&&se<be[3]+ie*.3))return!1;for(let be in st){let[ue,He,tn]=st[be];if(be!=="wall"&&Math.abs(Ot-ue)<tn+ie&&Math.abs(se-He)<tn+ie)return!1}return!0},bt=(Ot,se,ie)=>[...La,[-5.6,13.4,5.6,24.6]].some(ue=>Ot>ue[0]-ie&&Ot<ue[2]+ie&&se>ue[1]-ie&&se<ue[3]+ie);for(let Ot=0;Ot<7;Ot++){let se=Ot/7*6.283+.2,ie=28.4+Math.sin(se)*3.1,be=27.8+Math.cos(se)*3.1;Tt[Ot%2?4:3].push([ie,0,be,Ot%2?1.35:1.8,se+Math.PI])}Tt[0].push([28.4,0,27.8,3.4,.4]);for(let Ot=0;Ot<22;Ot++){let se=W()*6.283,ie=48+W()*55,be=Math.cos(se)*ie,ue=Math.sin(se)*ie;if(!(Math.max(Math.abs(be),Math.abs(ue))<45||Wl(be,ue)<.5||Ws(be,ue,Hl)<.2||ue>36&&Math.abs(be)<6)){V("dikili",be,ue,1+W()*1.1);for(let He=0;He<3;He++)V("rock",be+(W()-.5)*5,ue+(W()-.5)*5,.7+W()*.8)}}for(let[Ot,se]of[[4.6,40.6],[-4.6,40.6]])V("dikili",Ot,se,.95);{let Ot=(se,ie,be,ue,He)=>{for(let tn=0,xn=0;tn<se*14&&xn<se;tn++){let jn=W()*6.283,me=be+W()*(ue-be),Ei=ue<50,Hn=Ei?(W()-.5)*68:Math.cos(jn)*me,Rt=Ei?(W()-.5)*68:Math.sin(jn)*me;(Ei?!ne(Hn,Rt,1.1)||bt(Hn,Rt,.8)||Ws(Hn,Rt,di)<.25:Math.max(Math.abs(Hn),Math.abs(Rt))<45||Wl(Hn,Rt)<.5||Ws(Hn,Rt,Hl)<.2||Rt>36&&Math.abs(Hn)<6)||(V(ie[Math.floor(W()*ie.length)],Hn,Rt,He*(.8+W()*.4)),xn++)}};Ot(9,["kayalar","kutukler"],0,1,.8),Ot(h===1?6:22,["yigin","tumsek","tumsek","yigin"],0,1,.72),Ot(26,["kayalar","kayalar","kutukler"],48,110,1.1),h!==1&&Ot(34,["yigin","tumsek","dalga","sirt","buz","cukur"],47,95,1.25),h===0&&(V("magara",-52,-30,1.6),V("magara",48,34,1.4),V("buz",-29.2,-21.5,.62),V("buz",-18.6,-5.6,.55))}let Qt=Po-2.9;for(let Ot=-Qt+2;Ot<=Qt-2;Ot+=2.7){let se=()=>(W()-.5)*.5,ie=k.row[Math.floor((Ot+60)/9.5)%3];V(ie,Ot+se(),-Qt+se(),.6+W()*.14),V(ie,-Qt+se(),Ot+se(),.6+W()*.14),Math.abs(Ot)>5&&V(W()<.35?k.row[2]:"bush",Ot+se(),Qt+se()-.2,W()<.5?.5:.6),V(W()<.35?k.row[1]:"bush",Qt+se()-.2,Ot+se(),.52)}for(let[Ot,se,ie]of[[1,25.5,35],[0,26,35],[0,-35,-27]])for(let be=se;be<ie;be+=2.6)for(let ue of[-1,1]){let He=Ot?ue*3.1:be,tn=Ot?be:ue*3.1;ne(He,tn,-.4)&&V("bush",He,tn,.8)}for(let Ot=0;Ot<260;Ot++){let se=(W()-.5)*70,ie=(W()-.5)*70;!ne(se,ie,.9)||bt(se,ie,1)||Ws(se,ie,di)<.3||xr(se*.16+5,ie*.16)>.52&&V(W()<.7?k.trees[Math.floor(W()*8)]:"bush",se,ie,.6+W()*.22)}for(let Ot=0;Ot<(e?1500:600);Ot++){let se=(W()-.5)*90,ie=(W()-.5)*90;if(!ne(se,ie,.12)||bt(se,ie,.1)||Ws(se,ie,di)<.12||Math.abs(Math.max(Math.abs(se),Math.abs(ie))-Po)<1.9)continue;let be=W();be<.82?V("grass",se,ie,.8+W()*.6):be<.92?V(h===1?"grass":"flower",se,ie,.7+W()*.4):be<.965?V("rock",se,ie,.4+W()*.5):h===1?V("rock",se,ie,.6+W()*.4):V("fern",se,ie,.8+W()*.5)}if(h!==1)for(let[Ot,se]of[[-31.5,-19.5],[31.5,12.4],[5.6,-14.8],[-31.8,3.6]])ne(Ot,se,.3)&&V("stump",Ot,se,.95);for(let Ot=0;Ot<26;Ot++){let se=W()*6.283,ie=di[0]+Math.cos(se)*di[2]*1.16,be=di[1]+Math.sin(se)*di[3]*1.12;if(ne(ie,be,-.6)){let ue=W();V(ue<.4?"rock":ue<.8?"reed":"bush",ie,be,ue<.4||ue>=.8?.4+W()*.4:.8+W()*.4)}}for(let Ot=0;Ot<(e?1500:800);Ot++){let se=W()*6.283,ie=47+Math.pow(W(),.8)*95,be=Math.cos(se)*ie*1.02,ue=Math.sin(se)*ie;if(Math.max(Math.abs(be),Math.abs(ue))<45||Wl(be,ue)<.5||Ws(be,ue,Hl)<.2||ue>36&&Math.abs(be+3*Math.sin((ue-40)*.06))<5||xr(be*.06,ue*.06+20)<.43&&W()<.85)continue;let tn=Hs(be,ue);tn>17||V(W()<.9?k.trees[Math.floor(W()*8)]:W()<.5?"rock":"bush",be,ue,.85+W()*.5,tn-.1)}let te=new Ne,Bt=new gn,ee=new et(0,1,0),Ee=new Yt;{let Ot=e?60:44,se=F.filter(ue=>Lr[ue[0]]&&Math.hypot(ue[1],ue[3])<Ot),ie=F.filter(ue=>!se.includes(ue)),be=qs(ie);for(let ue of[...Ts(se,W),...Ts(ot.filter(He=>He[0]==="bush"||!Co[He[0]]),W),...Ts(ot.filter(He=>He[0]!=="bush"&&Co[He[0]]),W,!1)])s.add(ue),O.push(ue);s.add(be),O.push(be),mt.set(h===2?F.filter(ue=>ue[0]==="kiraz"&&Math.abs(ue[1])<40&&Math.abs(ue[3])<40).flatMap(ue=>[0,1,2,3].map(He=>[ue[1]+(Yi(He,ue[1])-.5)*3,Yi(ue[3],He),ue[3]+(Yi(ue[1],He)-.5)*3,3+He*.4])):[[0,0,0,-50]])}Tt.forEach((Ot,se)=>{if(!Ot.length)return;let ie=new Vn(Eo(se,h===1),Su,Ot.length),be=new Yt(h===1?"#fff0d8":h===2?"#e8efdf":"#e6edf5");ie.customDepthMaterial=gr,ie.userData.ortak=1,Ot.forEach(([ue,He,tn,xn,jn],me)=>{ie.setMatrixAt(me,te.compose(new et(ue,He,tn),Bt.setFromAxisAngle(ee,jn),new et(xn,xn*(.9+W()*.25),xn))),ie.setColorAt(me,Ee.copy(be).multiplyScalar(.95+W()*.3))}),ie.castShadow=ie.receiveShadow=!0,ie.frustumCulled=!1,s.add(ie),O.push(ie)});for(let Ot in ft){let se=Ot.slice(0,-1),ie=new Vn(Hx(se,+Ot.slice(-1)),Du.inst,ft[Ot].length);ft[Ot].forEach(([be,ue,He,tn,xn],jn)=>{ie.setMatrixAt(jn,te.compose(new et(be,ue,He),Bt.setFromAxisAngle(ee,xn),new et(tn,tn*(.92+W()*.2),tn)));let me=.86+W()*.26;ie.setColorAt(jn,se==="grass"||se==="reed"?Ee.set((ze(k.g1,"#ffffff",.25).map,"#fff")).setRGB(h===1?1.25:me,h===1?1:me,h===1?.7:me):se==="rock"?Ee.set(k.rock).multiplyScalar(1.9):Ee.setRGB(me,me,me*.95))}),ie.castShadow=!["grass","flower","fern","reed"].includes(se),ie.receiveShadow=!0,ie.frustumCulled=!1,s.add(ie),O.push(ie)}}function Nt(){let F=ap[h],ot=pe.night.value;w.c0.value.set(F.g0),w.c1.value.set(F.g1),w.c2.value.set(F.g2),w.rk.value.set(F.rock),w.hi.value.set(F.hi),G.w0.value.set(F.w0),G.w1.value.set(F.w1);let Tt=new Yt(F.sky).lerp(new Yt("#0e1a35"),ot),k=new Yt(F.fog).lerp(new Yt("#142240"),ot);s.background.copy(Tt.lerp(k,.6)),s.fog.color.copy(k),G.fg.value.copy(k),Bn.fg.value.copy(k),a.color.set("#fff0d2").lerp(new Yt("#7fa4ff"),ot),a.intensity=3.1*(1-ot)+.95*ot,o.intensity=1.75*(1-ot)+.62*ot,o.color.set("#d2e8ff").lerp(new Yt("#5a76c8"),ot),o.groundColor.set(h===1?"#c09a5c":"#9a9a5c").lerp(new Yt("#28305a"),ot),c.intensity=.5*(1-ot)+.06*ot,f.intensity=26*(.25+ot*2.2),u.intensity=60*ot}let zt=0,Gt={},Zt=F=>{let ot="u"+h+F;return Gt[ot]?Gt[ot].mesh?Gt[ot]:null:(Gt[ot]={},Promise.all([Xi(ot+".bin?v="+qi),Vs("canli.webp?v="+qi)]).then(([Tt])=>{let k=[[.16,.36,.72],[.04,.5,.46],[.26,.52,.14]][+ot[1]],W=new wi(Tt,{max:70,boya:1,kb:.012,ts:[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],golge:!1}),ft=W.ekle;W.ekle=(V,st,Dt,ne,bt,Qt,te,Bt)=>ft.call(W,V,st,Dt,ne,bt,Qt,te,0,0,0,Bt||k,0),s.add(W.mesh),Gt[ot]=W}).catch(Tt=>{console.error(Tt)}),null)};function Xt(){for(let F in Gt)Gt[F].mesh&&(Gt[F].mesh.visible=!1);w.tMap.value&&w.tMap.value.dispose(),w.tMap.value=Wx(h,b(),e?2048:1024),Q&&(s.remove(Q),Q.geometry.dispose()),Q=D(Xx(h)),s.add(Q);for(let F in p)F in b()||(s.remove(p[F].grp),delete p[F]);for(let F in b())K(F);lt(),m&&m.dispose(),m=ep(s,h,Du.char,{blobG:ct,blobM:At,quad:Z,WALL:rp,HS:Po,asker:Zt}),H(),Nt()}let B={x:1,z:7,d:130,a:Math.PI/4,p:.78,tx:1,tz:7,td:130,ta:Math.PI/4,tp:.78},_t=()=>{B.td=Je(B.td,34,210),B.tx=Je(B.tx,-36,36),B.tz=Je(B.tz,-36,40),B.tp=Je(B.tp,.42,1.2)},kt=()=>{let F=Math.cos(B.p)*B.d;r.position.set(B.x+Math.sin(B.a)*F,Math.sin(B.p)*B.d,B.z+Math.cos(B.a)*F),r.lookAt(B.x,1,B.z)},ht=new Map,P=0,Et=0,$=0,Ft=0,Lt=(F,ot)=>{let Tt=2*Math.tan(r.fov*Math.PI/360)*B.d/n.clientHeight,k=-F*Tt,W=-ot*Tt/Math.sin(B.p),ft=Math.sin(B.a),V=Math.cos(B.a);return[k*V+W*ft,-k*ft+W*V]},Kt=null;n.addEventListener("pointerdown",F=>{if(!Kt){try{n.setPointerCapture(F.pointerId)}catch{}ht.set(F.pointerId,[F.clientX,F.clientY]),ht.size===1&&(P=0),Et=$=0,t.touch&&t.touch()}}),n.addEventListener("pointermove",F=>{let ot=ht.get(F.pointerId);if(!ot)return;let Tt=[F.clientX,F.clientY];if(ht.size===1){let k=Tt[0]-ot[0],W=Tt[1]-ot[1];if(P+=Math.abs(k)+Math.abs(W),P<7)return;if(F.buttons===2||F.shiftKey)B.ta-=k*.006,B.tp+=W*.004;else{let[ft,V]=Lt(k,W);B.tx+=ft,B.tz+=V,B.x+=ft,B.z+=V,Et=ft,$=V}}else{P=99;let k=[...ht.entries()].find(([Qt])=>Qt!==F.pointerId)[1],W=Math.hypot(ot[0]-k[0],ot[1]-k[1]),ft=Math.hypot(Tt[0]-k[0],Tt[1]-k[1]),V=Math.atan2(ot[1]-k[1],ot[0]-k[0]),st=Math.atan2(Tt[1]-k[1],Tt[0]-k[0]);W>8&&ft>8&&(B.td*=W/ft);let Dt=st-V;Dt>3&&(Dt-=6.283),Dt<-3&&(Dt+=6.283),B.ta+=Dt;let[ne,bt]=Lt((Tt[0]-ot[0])/2,(Tt[1]-ot[1])/2);B.tx+=ne,B.tz+=bt}ht.set(F.pointerId,Tt),_t()});let Ht=F=>{if(ht.has(F.pointerId)){if(ht.delete(F.pointerId),F.type==="pointerup"&&P<7&&!ht.size){let ot=n.getBoundingClientRect(),Tt=A(F.clientX-ot.left,F.clientY-ot.top);t.tap&&t.tap(Tt)}ht.size&&(P=99)}};n.addEventListener("pointerup",Ht),n.addEventListener("pointercancel",Ht),n.addEventListener("contextmenu",F=>F.preventDefault()),n.addEventListener("wheel",F=>{F.preventDefault(),!Kt&&(B.td*=Math.exp(F.deltaY*.0012),_t())},{passive:!1});let wt=new et,E=(F,ot,Tt)=>(wt.set(F,ot,Tt).project(r),[(wt.x*.5+.5)*n.clientWidth,(-wt.y*.5+.5)*n.clientHeight,wt.z]);function A(F,ot){let Tt=null,k=1;for(let W in p){let[ft,V,st]=Ln[W],Dt=Math.min(p[W].top,9),ne=E(ft,Dt*.4,V),bt=E(ft+Math.cos(B.a)*st,Dt*.4,V-Math.sin(B.a)*st),Qt=Math.hypot(bt[0]-ne[0],bt[1]-ne[1]),te=Math.hypot((F-ne[0])/Qt,(ot-ne[1])/(Qt*.9));te<k&&(k=te,Tt=W)}return Tt}let q=()=>{let F=n.clientWidth,ot=n.clientHeight;!F||!ot||(i.setSize(F,ot,!1),r.aspect=F/ot,r.updateProjectionMatrix())};new ResizeObserver(q).observe(n),q(),Xt(),kt();let Ct=performance.now(),St=0,Wt=0,qt=0;function It(F){if(t.elle||(g=requestAnimationFrame(It)),!y)return;let ot=Math.min(.1,(F-Ft)/1e3||.016);Ft=F;let Tt=pe.time.value=(F-Ct)/1e3;if(qt++,Kt){Kt.kare(ot,F,Tt);return}if(Mn.uSD.value.copy(a.position).normalize().transformDirection(r.matrixWorldInverse),(zt-=ot)<0){zt=.3+Math.random()*.4;let W=pe.night.value,ft=pe.snow.value;if(Qn.dongu("d_ruzgar",.08+ft*.24),Qn.dongu("d_kus",(1-ft)*(1-W)*.34),Qn.dongu("d_gece",(1-ft)*W*.3),W<.5&&Math.random()<.5){let V=Ln.smith;if(V){let st=Math.hypot(V[0]-B.x,V[1]-B.z);Qn.cal("cekic",.22*Math.max(0,1-st/(B.d*.6+10)),0,1)}}}fn.uT.value=Tt,fn.uN.value=pe.night.value,fn.uSD.value.copy(Mn.uSD.value),ht.size||(B.tx+=Et,B.tz+=$,Et*=.92,$*=.92,_t());let k=1-Math.exp(-ot*11);for(let W of["x","z","d","a","p"])B[W]+=(B["t"+W]-B[W])*k;if(kt(),Math.abs(St-pe.night.value)>.002&&(pe.night.value+=(St-pe.night.value)*Math.min(1,ot*2.2),Nt()),Math.abs(Wt-pe.snow.value)>.002){let W=pe.snow.value;pe.snow.value+=(Wt-W)*Math.min(1,ot*1.6),W>.5!=pe.snow.value>.5&&(i.shadowMap.needsUpdate=!0)}for(let W in p){let ft=p[W];for(let[V,st,Dt]of ft.spin)V.rotateOnAxis(st,Dt*ot);if(ft.born){let V=(F-ft.born)/620;if(V<1){let st=1+.16*Math.sin(V*Math.PI)*(1-V)-Math.pow(1-V,4)*.5;ft.grp.scale.set(2-st,st,2-st)}else ft.grp.scale.set(1,1,1),ft.born=0}}f.intensity=26*(.25+pe.night.value*2.2)*(1+.14*Math.sin(Tt*11)*Math.sin(Tt*7.3)),Pt.value.set(B.x+Math.sin(B.a)*8,0,B.z+Math.cos(B.a)*8),L.m.visible=pe.snow.value>.02,m&&m.tick(Tt,ot),i.render(s,r),t.frame&&t.frame(E,F)}return t.elle||(g=requestAnimationFrame(It)),{kare:It,sc:s,yeni(F){h=F,pe.tr.value=F;for(let ot in _)delete _[ot];Xt()},ic:{wm:z,WU:G,smat:M,look:Nt},alt(F){Kt=F,ht.clear(),Et=$=0,F||(Nt(),q(),i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0)},size:q,C:B,S:p,re:i,SLOT:Ln,scr:E,pick:A,stage:Ur,lim:_t,set(F){if(F.lv&&(d=F.lv),F.tr!=null&&F.tr!==h)h=F.tr,pe.tr.value=h,Xt();else if(F.lv){let ot=0;for(let Tt in b())(!p[Tt]||p[Tt].l!==d(Tt))&&((p[Tt]?Ur(p[Tt].l):-1)!==Ur(d(Tt))&&!_[Tt]?(K(Tt),p[Tt].born=performance.now(),ot=1):p[Tt].l=d(Tt));ot&&H()}F.night!=null&&(St=+F.night),F.snow!=null&&(Wt=F.snow?1:0)},insa(F,ot){["wall","rally","trap"].includes(F)||!p[F]||!!_[F]==!!ot||(_[F]=ot?1:0,K(F),p[F].born=performance.now(),H())},focus(F,ot){let[Tt,k,W]=Ln[F];B.tx=Tt+.5,B.tz=k+.5,B.td=ot||Math.max(46,W*11),Et=$=0,_t()},live(F){y=F},frames:()=>qt,info:()=>i.info.render}}var Uu=[[.1192,.1609,.0346],[.0676,.0696,.0214],[.2025,.1899,.1227],[.2468,.2321,.203],[.6221,.4162,.1964],[.3949,.1732,.0664],[.6831,.7427,.8219],[.2437,.1731,.1041]];function Nu(n){let{F:t,FW:e,FH:i,RX:s,RZ:r,TX:a,N:o,Y:c,tur:l}=n,f=2*c/o,u=o*o,h=(rt,Pt,L)=>rt<Pt?Pt:rt>L?L:rt,d=(rt,Pt,L)=>(L=h((L-rt)/(Pt-rt),0,1),L*L*(3-2*L)),p=(rt,Pt)=>{let L=Math.imul(rt,374761393)+Math.imul(Pt,668265263)|0;return L=Math.imul(L^L>>>13,1274126177),((L^L>>>16)>>>0)/4294967296},x=(rt,Pt)=>{let L=Math.floor(rt),mt=Math.floor(Pt),ct=rt-L,At=Pt-mt,D=ct*ct*ct*(ct*(ct*6-15)+10),_=At*At*At*(At*(At*6-15)+10);return(p(L,mt)*(1-D)+p(L+1,mt)*D)*(1-_)+(p(L,mt+1)*(1-D)+p(L+1,mt+1)*D)*_},m=(rt,Pt)=>x(rt,Pt)*.53+x(rt*2.03+9,Pt*2.03+3)*.27+x(rt*4.1+5,Pt*4.1+7)*.13+x(rt*8.2,Pt*8.2)*.07,g=new Float32Array(u),y=new Float32Array(u),b=new Float32Array(u),M=new Float32Array(u),w=new Float32Array(8);for(let rt=0;rt<o;rt++)for(let Pt=0;Pt<o;Pt++){let L=rt*o+Pt,mt=-c+Pt*f,ct=-c+rt*f,At=mt+(x(mt*.07,ct*.07)-.5)*9+(x(mt*.24+8,ct*.24)-.5)*3,D=ct+(x(mt*.07+40,ct*.07+9)-.5)*9+(x(mt*.24,ct*.24+31)-.5)*3;if(Math.abs(mt)>s||Math.abs(ct)>r){b[L]=-3,M[L]=1;continue}let _=(B,_t)=>{let kt=h((B+s)/a-.5,0,e-1.001),ht=h((_t+r)/a-.5,0,i-1.001),P=kt|0,Et=ht|0,$=kt-P,Ft=ht-Et,Lt=(Et*e+P)*8,Kt=Lt+e*8,Ht=(1-$)*(1-Ft),wt=$*(1-Ft),E=(1-$)*Ft,A=$*Ft;for(let q=0;q<8;q++)w[q]=t[Lt+q]*Ht+t[Lt+8+q]*wt+t[Kt+q]*E+t[Kt+8+q]*A};_(mt,ct);let K=1-d(.22,.55,w[7]),H=w[2],O=w[3],Q=w[0];_(At,D);let lt=d(.36,.66,w[2]*.65+H*.35)*K,Nt=d(.34,.8,w[3]*.6+O*.4)*K,zt=w[0]*.55+Q*.45+(m(mt*.2+5,ct*.2)-.5)*.1,Gt=d(.44,.66,zt),Zt=1-d(.28,.46,zt);M[L]=Gt,b[L]=Math.max(0,(m(mt*.035+3,ct*.035)-.42)*2.6)*K*Zt-Gt*3-d(.4,.47,zt)*.3,w[5]>.4&&(b[L]+=d(.4,.8,w[5])*K*Zt*(1-lt)*.7*Math.pow(1-Math.abs(2*x(mt*.085+ct*.03,ct*.05)-1),2.2));let Xt=Math.max(lt,Nt*.3)*Zt;Xt>.02&&(y[L]=Xt*(.75+.5*m(mt*.05+70,ct*.05)))}let S=[];for(let rt=o+1;rt<u-o-1;rt++)y[rt]>0&&rt%o&&rt%o<o-1&&S.push(rt);let v=S.length,T=new Int32Array(u).fill(-1),R=new Float32Array(u).fill(1e9),I=[[1,1],[-1,1],[o,1],[-o,1],[o+1,1.414],[o-1,1.414],[1-o,1.414],[-1-o,1.414]],N=new Int32Array(v);{let rt=[],Pt=[],L=(_,K)=>{let H=rt.length;for(rt.push(_),Pt.push(K);H;){let O=H-1>>1;if(rt[O]<=_)break;rt[H]=rt[O],Pt[H]=Pt[O],H=O}rt[H]=_,Pt[H]=K},mt=()=>{let _=Pt[0],K=rt.pop(),H=Pt.pop(),O=rt.length;if(O){let Q=0;for(;;){let lt=2*Q+1;if(lt>=O||(lt+1<O&&rt[lt+1]<rt[lt]&&lt++,rt[lt]>=K))break;rt[Q]=rt[lt],Pt[Q]=Pt[lt],Q=lt}rt[Q]=K,Pt[Q]=H}return _},ct=_=>.3+1.9*x(_%o*.13,(_/o|0)*.13)+.9*p(_%o,_/o|0);for(let _ of S)for(let[K,H]of I)if(y[_+K]<=0){let O=H*ct(_);O<R[_]&&(R[_]=O,T[_]=_+K)}for(let _ of S)T[_]>=0&&L(R[_],_);let At=new Uint8Array(u),D=0;for(;rt.length;){let _=mt();if(!At[_]){At[_]=1,N[D++]=_;for(let[K,H]of I){let O=_+K;if(y[O]<=0||At[O])continue;let Q=R[_]+H*ct(O);Q<R[O]&&(R[O]=Q,T[O]=_,L(Q,O))}}}N=N.subarray(0,D)}let G=N.length,z=new Float32Array(u),X=new Int32Array(65537),Z=new Int32Array(G);for(let rt=0;rt<l;rt++){for(let mt=0;mt<G;mt++)z[N[mt]]=1;for(let mt=G-1;mt>=0;mt--){let ct=N[mt],At=T[ct];y[At]>0&&(z[At]+=z[ct])}let Pt=0;for(let mt=0;mt<G;mt++){let ct=N[mt],At=T[ct],D=Math.abs(ct-At),_=(D===1||D===o?1:1.414)*f,K=h(1.75*Math.pow(z[ct]*f*f,-.29),.18,1.45);g[ct]=(y[At]>0?g[At]:0)+_*K*y[ct],g[ct]>Pt&&(Pt=g[ct])}if(rt===l-1)break;for(let mt=0;mt<G;mt++){let ct=N[mt],At=0,D=T[ct];for(let[_,K]of I){let H=ct+_,O=(g[ct]-(y[H]>0?g[H]:0))/K*(.86+.28*p(ct+_,rt+7));O>At&&(At=O,D=H)}T[ct]=D}X.fill(0);let L=65535/Pt;for(let mt=0;mt<G;mt++)X[(g[N[mt]]*L|0)+1]++;for(let mt=1;mt<65537;mt++)X[mt]+=X[mt-1];for(let mt=0;mt<G;mt++){let ct=N[mt];Z[X[g[ct]*L|0]++]=ct}N.set(Z)}let dt=new Float32Array(u),U=[4,2,2,2,2,1,1,1,1];for(let rt of S){let Pt=g[rt]*4;for(let L=0;L<8;L++)Pt+=g[rt+I[L][0]]*(L<4?2:1);dt[rt]=Pt/16}for(let rt of S){let Pt=rt%o*f,L=(rt/o|0)*f,mt=g[rt]*.35+dt[rt]*.65;g[rt]=21*Math.tanh(mt/21)+y[rt]*(m(Pt*.45,L*.45)-.5)*1.5*d(.5,3,mt)}for(let rt=0;rt<u;rt++)g[rt]=b[rt]+(y[rt]>0?g[rt]:0);let nt=(rt,Pt)=>{let L=new Float32Array(u),mt=new Float32Array(u),ct=1/(2*Pt+1);for(let At=0;At<o;At++){let D=0,_=At*o;for(let K=-Pt;K<=Pt;K++)D+=rt[_+h(K,0,o-1)];for(let K=0;K<o;K++)L[_+K]=D*ct,D+=rt[_+h(K+Pt+1,0,o-1)]-rt[_+h(K-Pt,0,o-1)]}for(let At=0;At<o;At++){let D=0;for(let _=-Pt;_<=Pt;_++)D+=L[h(_,0,o-1)*o+At];for(let _=0;_<o;_++)mt[_*o+At]=D*ct,D+=L[h(_+Pt+1,0,o-1)*o+At]-L[h(_-Pt,0,o-1)*o+At]}return mt},it=nt(g,2),pt=nt(g,9),Ut=new Uint8Array(u*4);for(let rt=0;rt<o;rt++)for(let Pt=0;Pt<o;Pt++){let L=rt*o+Pt,mt=(g[rt*o+Math.min(Pt+1,o-1)]-g[rt*o+Math.max(Pt-1,0)])/(2*f),ct=(g[Math.min(rt+1,o-1)*o+Pt]-g[Math.max(rt-1,0)*o+Pt])/(2*f),At=1/Math.hypot(mt,1,ct);Ut[L*4]=h(127.5-mt*At*127.5,0,255),Ut[L*4+1]=h(127.5-ct*At*127.5,0,255),Ut[L*4+2]=h(128+(g[L]-it[L])*90+(g[L]-pt[L])*22,0,255),Ut[L*4+3]=y[L]>0?h(Math.log2(1+z[L])*22,0,255):0}return{H:g,R:Ut}}var fp=n=>new Promise((t,e)=>{let i;try{i=new Worker(URL.createObjectURL(new Blob([`const f=${Nu.toString()};onmessage=e=>{const r=f(e.data);postMessage(r,[r.H.buffer,r.R.buffer]);}`],{type:"text/javascript"}))),i.onmessage=s=>{t(s.data),i.terminate()},i.onerror=s=>{i.terminate();try{t(Nu(n))}catch(r){e(r)}},i.postMessage(n)}catch{try{t(Nu(n))}catch(r){e(r)}}});var ql=-.42,dp={tA:{value:null},mA2:{value:Uu.map(n=>new et(...n))}},qx=null,pp=(n,t,e)=>qx||=ko(n+"arazi.webp?v="+t).then(i=>{dp.tA.value=Xl(i,2,e?1024:512,Uu.length)});async function mp({F:n,FW:t,FH:e,RX:i,RZ:s,TX:r,q:a,yolT:o,Yb:c}){let f=a?1024:768,u=2*480/f,{H:h,R:d}=await fp({F:n,FW:t,FH:e,RX:i,RZ:s,TX:r,N:f,Y:480,tur:7}),p=new Uint16Array(f*f);for(let ct=0;ct<f*f;ct++)p[ct]=oo.toHalfFloat(h[ct]);let x=new ns(p,f,f,_a,ui);x.minFilter=x.magFilter=vn,x.needsUpdate=!0;let m=new ns(d,f,f);m.minFilter=zn,m.magFilter=vn,m.generateMipmaps=!0,m.anisotropy=4,m.needsUpdate=!0;let g=512,y=new Uint8Array(g*g*4),b=new ns(y,g,g);b.minFilter=zn,b.magFilter=vn,b.generateMipmaps=!0;{let ct=960/g;for(let At=0;At<g;At++)for(let D=0;D<g;D++){let _=-480+(D+.5)*ct,K=-480+(At+.5)*ct,H=Je((_+i)/r-.5,0,t-1.001),O=Je((K+s)/r-.5,0,e-1.001),Q=H|0,lt=O|0,Nt=H-Q,zt=O-lt,Gt=(lt*t+Q)*8,Zt=Gt+t*8,Xt=(At*g+D)*4;[4,5,6].forEach((B,_t)=>{y[Xt+_t]=255*((n[Gt+B]*(1-Nt)+n[Gt+8+B]*Nt)*(1-zt)+(n[Zt+B]*(1-Nt)+n[Zt+8+B]*Nt)*zt)})}}let M=new Float32Array(g*g),w=(ct,At,D,_)=>{let K=960/g,H=(ct+480)/K-.5,O=(At+480)/K-.5,Q=D/K;for(let lt=Math.max(0,Math.ceil(O-Q));lt<=Math.min(g-1,O+Q);lt++)for(let Nt=Math.max(0,Math.ceil(H-Q));Nt<=Math.min(g-1,H+Q);Nt++){let zt=Math.hypot(Nt-H,lt-O)/Q;zt<1&&(M[lt*g+Nt]+=_*(1-zt*zt))}},S=()=>{for(let ct=0;ct<g*g;ct++)y[ct*4+3]=255*(1-Math.exp(-M[ct]));b.needsUpdate=!0},v=(ct,At)=>{let D=Je((ct+480)/u,0,f-1.001),_=Je((At+480)/u,0,f-1.001),K=D|0,H=_|0,O=D-K,Q=_-H,lt=H*f+K;return(h[lt]*(1-O)+h[lt+1]*O)*(1-Q)+(h[lt+f]*(1-O)+h[lt+f+1]*O)*Q},T=(ct,At)=>Math.max(v(ct,At),-.5),R=16,I=a?84:62,N=420,G=new li,z=new Tn(1,1,R,R).rotateX(-Math.PI/2).translate(.5,0,.5);G.index=z.index,G.setAttribute("position",z.attributes.position),G.setAttribute("normal",z.attributes.normal);let X=new En(new Float32Array(N*4),4);X.setUsage(Ir),G.setAttribute("nd",X),G.instanceCount=0;let Z={...dp,hT:{value:x},nT:{value:m},kT:{value:b},tMap:{value:o},tC:fn.tC,tG:Mn.tG,mG:Mn.mG,uT:pe.time,uN:pe.night,uK:{value:new et},uGn:{value:new et(-.4,.76,.53)}},dt=new dn({color:"#fff"});dt.onBeforeCompile=ct=>{Object.assign(ct.uniforms,Z),ct.vertexShader=ct.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 nd; uniform sampler2D hT; uniform vec3 uK; varying vec3 vWp; float hh(vec2 p){ return textureLod(hT,(p+${480 .toFixed(1)})/${(2*480).toFixed(1)}+${(.5/f).toFixed(7)},0.).r; }`).replace("#include <begin_vertex>",`vec2 g=position.xz*${R.toFixed(1)}; float ce=nd.z/${R.toFixed(1)}; vec2 p2=nd.xy+g*ce; float h0=max(hh(p2),${ql}); float dd=distance(uK,vec3(p2.x,h0,p2.y)); float mo=smoothstep(.62,.97,dd/(${I.toFixed(1)}*exp2(nd.w))); g-=fract(g*.5)*2.*mo; p2=nd.xy+g*ce; vec3 transformed=vec3(p2.x,max(hh(p2),${ql}),p2.y); vWp=transformed;`),ct.fragmentShader=ct.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform sampler2D tMap,hT,nT,kT; uniform sampler2DArray tG,tC,tA; uniform vec3 mG[8],mA2[8],uK,uGn; uniform float uT,uN; float gLv,gKy,gSu,gSp; vec3 gN;
vec3 A(vec2 p,int l){return texture(tA,vec3(p,float(l))).rgb/mA2[l];} vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb/mG[l];} float lu(vec3 c){return dot(c,vec3(.3,.55,.15));} float yk(float m,float a,float b){return smoothstep(-.22,.22,m-.5+(b-a)*.35);}
float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 su(vec2 w,float dp,float bz,float uz){ float yk1=1.-smoothstep(60.,260.,uz); vec2 e=vec2(.35,0.); mat2 m=mat2(.8,-.6,.6,.8);
#define DL(p) (n2((p)*.55+vec2(uT*.28,uT*.17))*.55+n2(m*(p)*1.25-vec2(uT*.33,-uT*.21))*.3+n2((p)*2.9+vec2(-uT*.5,uT*.4))*.15)
float a=DL(w); vec3 n=normalize(vec3((a-DL(w+e))*1.5*yk1,1.,(a-DL(w+e.yx))*1.5*yk1)); gN=mix(n,vec3(0.,1.,0.),bz); float b=n2(w*.05+uT*.01)*.6+n2(w*.13+7.)*.4; vec3 v=normalize(uK-vWp); float fr=pow(1.-max(dot(n,v),0.),4.);
vec3 k=mix(vec3(.17,.42,.40),vec3(.035,.175,.235),smoothstep(.1,1.5,dp)); k=mix(k,vec3(.016,.082,.14),smoothstep(1.2,2.9,dp+b*.5)); k*=.86+.3*b; k=mix(k,vec3(.42,.60,.74),fr*.55*(1.-bz)); vec3 hv=normalize(v+uGn); gSp=pow(max(dot(n,hv),0.),140.)*1.5*yk1*(1.-bz);
float kp=smoothstep(.46,.0,dp+.16*sin(uT*1.1+n2(w*.4)*9.)+(a-.5)*.5); k=mix(k,vec3(.80,.88,.90),kp*.62*(.35+.65*yk1)); vec3 bu=mix(vec3(.50,.66,.75),vec3(.80,.89,.95),n2(w*.22)*.6+n2(w*1.1)*.4); float ct=smoothstep(.035,.0,abs(n2(w*.19+3.)-.5))+smoothstep(.02,.0,abs(n2(w*.43+13.)-.5))*.6; bu=mix(bu,vec3(.93,.97,1.),ct*.6+kp*.8); return mix(k,bu*.86,bz); }`).replace("#include <color_fragment>",`vec2 w=vWp.xz, uv=(w+${480 .toFixed(1)})/${(2*480).toFixed(1)}; vec2 ut=uv+${(.5/f).toFixed(7)}; float uz=distance(uK,vWp), ic=step(max(abs(w.x),abs(w.y)),${479 .toFixed(1)}); vec4 nn=texture2D(nT,ut), kl=texture2D(kT,uv)*ic; float hY=ic>.5?texture2D(hT,ut).r:-3.; gN=vec3(nn.x*2.-1.,0.,nn.y*2.-1.); gN.y=sqrt(max(.05,1.-dot(gN.xz,gN.xz))); if(ic<.5)gN=vec3(0.,1.,0.);
float a=n2(w*.09)*.6+n2(w*.24+4.)*.4, b=n2(w*1.9)*.5+n2(w*5.3)*.5, bu=n2(w*.017+3.)*.6+n2(w*.041+11.)*.4; vec2 wr=mat2(.8,-.6,.6,.8)*w; float e=(b-.5)*.4+(a-.5)*.55; float sn=smoothstep(.36,.64,kl.x+e*step(.01,kl.x)), ds=smoothstep(.36,.64,kl.y+e*step(.01,kl.y)), gz=kl.z, or=kl.w; float dp=${ql}-hY+(b-.5)*.1; gSu=smoothstep(-.03,.03,dp); gSp=0.; gLv=0.; gKy=0.; float mx=smoothstep(.3,.7,n2(w*.17+9.)); vec3 bs;
if(gSu>.995){ bs=su(w,dp,sn,uz); } else {
vec3 cA=mix(A(w/8.5,0),A(wr/14.+.37,0),mx), g1=mix(vec3(.094,.162,.036),vec3(.182,.228,.060),smoothstep(.25,.75,a)); g1=mix(g1,vec3(.050,.098,.030),smoothstep(.55,.25,bu)*.7); g1=mix(g1,vec3(.235,.215,.085),smoothstep(.58,.8,bu)*.55); g1=mix(g1,vec3(.215,.150,.050),gz*.45); bs=g1*mix(vec3(1.),cA,.9)*1.1;
float om=smoothstep(.12,.7,or+(b-.5)*.25)*(1.-ds); if(om>.003){ vec3 oA=mix(A(w/9.,1),A(wr/15.+.2,1),mx); bs=mix(bs,mix(vec3(.058,.074,.026),vec3(.145,.085,.032),gz*.8)*oA,om*.85); }
if(ds>.003){ vec3 kA=mix(A(w/10.,4),A(wr/17.+.37,4),mx); float rp=sin(dot(w,vec2(1.5,.7))+n2(w*.3)*7.)*.5+.5; bs=mix(bs,mix(vec3(.52,.335,.165),vec3(.66,.47,.255),a*.6+bu*.4)*kA*(.93+.1*rp),ds); }
if(sn>.003){ vec3 kr=mix(A(w/12.,6),A(wr/19.+.3,6),mx); bs=mix(bs,mix(vec3(.66,.74,.86),vec3(.82,.87,.94),a)*(kr*.75+.25),sn*.97); }
float yu=vWp.y, sl=1.-gN.y, cu=(nn.z-.5)*2., ak=nn.w, eg=sl+(b-.5)*.09+cu*.05; float y1=smoothstep(.035,.11,eg)*(1.-sn*.7), y2=smoothstep(.09,.20,eg);
if(y1>.003){ float yan=smoothstep(.10,.34,sl), xz=smoothstep(.35,.65,abs(gN.x)/(abs(gN.x)+abs(gN.z)+.001)); vec2 p1=vec2(w.x,yu*1.35), p3=vec2(w.y,yu*1.35); vec3 ym=mix(A(w/11.,2),A(wr/19.+.4,2),mx), ky=mix(mix(A(w/9.,3),A(wr/24.,3),.4),mix(mix(A(p1/9.,2),A(p1/21.+.3,3),.5),mix(A(p3/9.,2),A(p3/21.+.3,3),.5),xz),yan); if(ds>.4)ky=mix(ky,mix(mix(A(w/11.,5),A(wr/23.,5),.4),mix(A(p1/11.,5),A(p3/11.,5),xz),yan),smoothstep(.4,.6,ds)); ky=mix(vec3(lu(ky)),ky,.55)*(.72+.4*smoothstep(-.35,.45,cu));
vec3 yR=mix(vec3(.150,.158,.080),vec3(.50,.315,.165),ds), kR=mix(vec3(.230,.218,.195),vec3(.44,.255,.135),ds); kR=mix(kR,vec3(.26,.285,.32),sn); float tb=sin(yu*2.4+n2(w*.12)*5.)*.5+.5; kR*=mix(1.,.78+.42*tb,ds*.8+.12); float ly=lu(ym); bs=mix(bs,yR*ym,yk(y1*1.1,lu(cA),ly)*step(.004,y1)); bs=mix(bs,kR*ky*(1.+.25*max(cu,0.)),smoothstep(.0,1.,y2+(lu(ky)-1.)*.3*y2*(1.-y2)*4.));
float mo=smoothstep(.35,.62,ak)*smoothstep(.02,.07,sl)*(1.-sn); bs=mix(bs,mix(vec3(.225,.195,.155),vec3(.55,.37,.20),ds)*A(w/7.,7),mo*.7); }
float kb=smoothstep(mix(8.2,1.2,sn),mix(12.5,4.5,sn),yu+(b-.5)*3.+cu*-1.2)*smoothstep(mix(.52,.60,sn),mix(.80,.86,sn),gN.y+(b-.5)*.18-cu*.12)*(1.-ds); bs=mix(bs,vec3(.80,.86,.95)*(.88+.12*b),kb*.96);
vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${(2*c).toFixed(1)}+.5).rgb*ic; vec3 so=mix(A(w/6.,7),G(w/5.,1),.5)*mix(mix(vec3(.265,.182,.105),vec3(.47,.31,.165),ds),vec3(.40,.37,.36),sn*.75); float rd=smoothstep(.30,.62,mk.r+(b-.5)*.45); bs*=1.-.3*smoothstep(.08,.4,mk.r)*(1.-rd); bs=mix(bs,so,rd*.93); gKy=smoothstep(.1,.75,mk.b)*n2(w*.35); float cp=smoothstep(.35,.6,mk.b+(b-.5)*.25); if(cp>.003)bs=mix(bs,mix(G(w/5.6,2)*mix(vec3(.33,.32,.29),vec3(.52,.38,.22),ds),vec3(.62,.66,.72),sn*.35),cp);
float ky2=smoothstep(.62,.0,-dp+(a-.5)*.35); vec3 kc=mix(mix(vec3(.33,.265,.165),vec3(.60,.44,.25),ds),vec3(.55,.60,.66),sn)*mix(vec3(1.),A(w/6.5,7),.7); bs=mix(bs,kc,ky2*.85*(1.-y2*.7)); bs*=1.-.32*smoothstep(.16,.0,-dp);
float tz=dot(normalize(vec3(gN.x*1.5,gN.y,gN.z*1.5)),uGn); bs*=clamp(1.+cu*mix(.8,.45,sn),.45,1.35)*mix(1.,mix(.72,1.18,smoothstep(.35,.95,tz)),smoothstep(.03,.12,sl)); bs*=1.-.34*or*(1.-ds*.5); float gb=n2(w*.013+vec2(uT*.012,uT*.008))*.65+n2(w*.03+vec2(uT*.02,0.))*.35; bs*=1.-.24*smoothstep(.5,.68,gb)*(1.-uN); if(gSu>.0){ vec3 n0=gN; vec3 sr=su(w,dp,sn,uz); bs=mix(bs,sr,gSu); gN=normalize(mix(n0,gN,gSu)); } }
diffuseColor.rgb=bs;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(gN,0.)).xyz);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.42,.2,.07)*uN*gKy*.55+vec3(1.,.95,.82)*gSp*gSu*(1.-uN*.75);").replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,outgoingLight*vec3(.92,.97,1.06),gSu*uN);
#include <opaque_fragment>`)};let U=new Te(G,dt);U.frustumCulled=!1,U.receiveShadow=!0,U.renderOrder=-1;let nt=new vs,it=new Ne,pt=new Oi,Ut=[15,30,60,120,240,480,960],rt=0,Pt=(ct,At,D,_)=>{let K=Math.max(ct-_.x,0,_.x-ct-D),H=Math.max(At-_.z,0,_.z-At-D),O=Math.max(0,_.y-15);return K*K+H*H+O*O},L=(ct,At,D,_)=>{let K=Ut[D];if(pt.min.set(ct,ql-.1,At),pt.max.set(ct+K,18,At+K),!!nt.intersectsBox(pt)){if(D>0&&Pt(ct,At,K,_)<(I*2**(D-1))**2){let H=K/2;L(ct,At,D-1,_),L(ct+H,At,D-1,_),L(ct,At+H,D-1,_),L(ct+H,At+H,D-1,_);return}if(rt<N){let H=X.array,O=rt++*4;H[O]=ct,H[O+1]=At,H[O+2]=K,H[O+3]=D}}};return{mesh:U,kare:ct=>{nt.setFromProjectionMatrix(it.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse)),rt=0,Z.uK.value.copy(ct.position);for(let At=-5;At<5;At++)for(let D=-5;D<5;D++)L(At*960+480-960,D*960+480-960,6,ct.position);X.needsUpdate=!0,G.instanceCount=rt},yer:v,zem:T,golge:w,golgeBit:S,H:h,R:d,N:f,Y:480,C:u,GU:Z,say:()=>rt}}var gp=["#8e2a20","#1f4e79","#2f6b34","#5a3478","#a8741f","#2b2b30","#1d7d78","#d9cba4"].map(n=>new Yt(n)),Fr=null,Yx=()=>{if(Fr)return Fr;let n=document.createElement("canvas");n.width=768,n.height=384;let t=n.getContext("2d");Fr=new Bi(n),Fr.colorSpace=qn,Fr.anisotropy=4;for(let e=0;e<18;e++){let i=new Image;i.onload=()=>{t.drawImage(i,e%6*128+5,Math.floor(e/6)*128+5,118,118),Fr.needsUpdate=!0},i.src="art/kl"+e+".webp"}return Fr},Da=class{constructor(t,e=60){this.max=e;let i=new li,s=new Tn(1,1,12,20);i.index=s.index,i.setAttribute("position",s.attributes.position),this.a=["fA","fB","fC"].map(r=>{let a=new En(new Float32Array(e*4),4);return i.setAttribute(r,a),a}),i.instanceCount=0,this.m=new Te(i,new Yn({side:Ye,uniforms:{tE:{value:Yx()},uT:pe.time,uN:pe.night,uF:Bn.uF,fg:Bn.fg,uP:{value:1}},vertexShader:"attribute vec4 fA,fB,fC; uniform float uT; varying vec2 v; varying vec3 c1,c2; varying float vE,vF,vL; void main(){ v=position.xy+.5; float h=1.-v.y, w=v.x-.5; float ph=uT*2.1+fA.x*1.7+fA.z; float kes=h*(.16)*smoothstep(.0,.5,abs(w)*2.)*0.; vec3 p=vec3(w*1.05*(1.-.03*h),-h*1.75,0.); float d=h*h; p.z=(.16*sin(ph-h*4.2+w*2.)+.07*sin(ph*1.7+w*7.-h*6.))*d+.05*sin(w*9.+ph*.6)*h+.20*d+.05; float dz=.16*cos(ph-h*4.2+w*2.)*2.*d+.45*cos(w*9.+ph*.6)*h; vL=clamp(.80-dz*.55,.35,1.25); float c=cos(fB.x),s=sin(fB.x); p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c); p=p*fA.w+fA.xyz; c1=fB.yzw; c2=fC.xyz; vE=fC.w; vec4 m=viewMatrix*vec4(p,1.); vF=-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:`uniform sampler2D tE; uniform float uN,uP; uniform vec2 uF; uniform vec3 fg; varying vec2 v; varying vec3 c1,c2; varying float vE,vF,vL; void main(){ float h=1.-v.y, w=abs(v.x-.5)*2.; float alt=1.-.19*(1.-w)*1.; float diz=.80+.20*w; if(h>1.-.20*(1.-abs(fract(v.x*1.)-.5)*0.)*w*0.-.0 || h>.82+.18*(w<.5?1.-w*2.:(w*2.-1.))*1.)discard; float al=.82+.18*(w<.5?1.-w*2.:(w*2.-1.)); vec3 k=c1; float ken=max(smoothstep(.80,.83,w),smoothstep(al-.09,al-.075,h)); ken=max(ken,1.-smoothstep(.045,.06,h)); k=mix(k,c2,ken); float cz=smoothstep(.022,.0,abs(w-.76))+smoothstep(.012,.0,abs(h-al+.105))+smoothstep(.012,.0,abs(h-.078)); k=mix(k,vec3(.72,.49,.16),clamp(cz,0.,1.)*step(w,.79)); float sac=smoothstep(al-.028,al-.02,h); k=mix(k,vec3(.80,.58,.22)*(.7+.3*step(.5,fract(v.x*46.))),sac);
vec2 e=vec2((v.x-.5)/.66+.5,(v.y-.545)/.66*1.67+.5); if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){ float i=floor(vE+.5); vec2 q=vec2((mod(i,6.)+e.x)/6.,1.-(floor(i/6.)+1.-e.y)/3.); vec4 t=texture2D(tE,q); k=mix(k,t.rgb,t.a*.97); } float dk=.94+.06*sin(v.x*420.)*sin(v.y*640.); k*=vL*dk*1.55*mix(1.,.30,uN)*(gl_FrontFacing?1.:.78); k=mix(k,k*vec3(.75,.85,1.3),uN); k=mix(k,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,t.add(this.m)}diz(t){let e=0,[i,s,r]=this.a;for(let a of t){if(e>=this.max)break;let o=gp[a.em[1]%8],c=gp[a.em[2]%8];i.array.set([a.x,a.y,a.z,a.s],e*4),s.array.set([a.a||0,o.r,o.g,o.b],e*4),r.array.set([c.r,c.g,c.b,Math.max(0,a.em[4]-100)],e*4),e++}this.m.geometry.instanceCount=e;for(let a of this.a)a.needsUpdate=!0}},Ua=(n,t,e,i,s=1.05,r=0)=>{n.cyl(t,r,e,.07,.055,i,8,"#5a3d26"),n.box(t,r+i-.1,e+.03,s*1.16,.07,.07,"#6b4a2c"),n.ball(t,r+i+.12,e,.11,"#d9a94a",{d:1,sy:1.5});for(let a of[-1,1])n.ball(t+a*s*.58,r+i-.06,e+.03,.06,"#d9a94a",{d:1})};var Kx=150,Lo=6.28318;var Na=(n,t,e)=>n+(t-n)*e;var jx=121,Cb=2*Kx/(jx-1);var Yl=class n{constructor(t){this.L=t,this.d=[0];for(let e=1;e<t.length;e++)this.d.push(this.d[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.u=this.d[t.length-1]}at(t){let{L:e,d:i}=this;if(t<=0){let c=Math.atan2(e[1][0]-e[0][0],e[1][1]-e[0][1]);return[e[0][0]+Math.sin(c)*t,e[0][1]+Math.cos(c)*t,c]}t=Math.min(t,this.u);let s=1;for(;s<i.length-1&&i[s]<t;)s++;let r=(t-i[s-1])/(i[s]-i[s-1]||1),a=e[s-1],o=e[s];return[Na(a[0],o[0],r),Na(a[1],o[1],r),Math.atan2(o[0]-a[0],o[1]-a[1])]}kes(t){let e=[];for(let i=0;i<this.L.length;i++)this.d[i]<t&&e.push(this.L[i]);return e.push(this.at(t).slice(0,2)),new n(e)}ters(){return new n([...this.L].reverse())}};function Do(n,t){let e=Wi("main",n,t,7.4),i=fi[n],s=t<8?2:t<13?3:t<18?4:5,r=13.2;e.ao=0;let a=7,o=n===1?i.wall:t<9?i.wood:i.stone,c=1.9+s*.28;e.push(0,0,0);for(let u=0;u<a;u++){let h=.62+u/(a-1)*(Lo-1.24),d=10.1;yn(e,i,n,Math.max(1,s-1),Math.sin(h)*d,Math.cos(h)*d,2.5,2.1,1.35,{ry:h+Math.PI,rh:n===1?.8:1.3})}let l=34,f=.2;for(let u=0;u<l;u++){let h=f+(Lo-2*f)*(u+.5)/l,d=Lo*r/l*.96;e.push(Math.sin(h)*r,0,Math.cos(h)*r,h),e.with(n===1?"siva":t<9?"kalas":"kaya",()=>{e.box(0,-.5,0,d,c+.5,.8,o,{j:.05,tz:.85});for(let p of[-1,1])e.box(p*d*.25,c,.18,d*.26,.42,.32,o,{j:.06})}),e.box(0,c*.72,.4,d,.14,.08,n===1?i.trim:i.wood2),e.pop()}for(let u=0;u<8;u++){let h=u<2?(u?1:-1)*f*1.05:f+(Lo-2*f)*(u-1)/7,d=Math.sin(h)*r,p=Math.cos(h)*r;e.push(d,0,p,h),e.with(n===1?"siva":"kaya",()=>e.cyl(0,-.5,0,1.05,.92,c+1.7,9,o===i.wood?i.stone:o,{j:.06})),n===1?j.dome(e,0,c+1.2,0,.85,u<2?i.gold:i.roof,{n:10}):(e.cyl(0,c+1.15,0,1.15,1.15,.22,9,i.dark,{cap:1}),e.croof(0,c+1.35,0,1.35,1.5,9,i.roof,{bell:1})),u<2&&j.flag(e,0,c+3,0,1.3,.7,i.ban,.5),e.pop()}return e.pop(),e}function Uo(n){let t=new An(31),e=fi[n];t.workers=[],t.subs=[];for(let i=0;i<4;i++){let s=i*1.45+2.2,r=4.1;t.push(Math.sin(s)*r,0,Math.cos(s)*r,s),t.with("kumas",()=>{t.cyl(0,0,0,1.5,0,2.3,8,i%2?"#8a4a3a":"#6d5a48",{j:.06})});for(let a=0;a<4;a++)t.beam([0,2,0],[Math.sin(a*1.57+.4)*.5,2.8,Math.cos(a*1.57+.4)*.5],.08,e.wood2);t.pop()}for(let i=0;i<12;i++){let s=i/12*Lo+.1;i>9||(t.push(Math.sin(s+1)*6.2,0,Math.cos(s+1)*6.2,s+1),t.beam([0,-.2,0],[0,1.6,.7],.22,e.wood,{tp:.3}),t.beam([.5,-.2,0],[.5,1.4,.6],.2,e.wood2,{tp:.3}),t.pop())}return j.logs,t.with("kaya",()=>{for(let i=0;i<7;i++)t.box(Math.sin(i*.9)*.75,0,Math.cos(i*.9)*.75,.4,.28,.3,"#8a8a86",{j:.15,ry:i})}),j.flag(t,2.2,3.2,-1.4,1.4,.8,"#7a1f1a",.5),t.beam([2.2,0,-1.4],[2.2,3.6,-1.4],.1,e.wood),t}var vr=class{constructor(t,e,i=520){this.n=i,this.i=0,this.p=Array.from({length:i},()=>({o:9,u:1}));let s=this.g=new li,r=new Tn(1,1);s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv),this.a=new En(new Float32Array(i*4),4),this.c=new En(new Float32Array(i*4),4),this.e=new En(new Float32Array(i*2),2),s.setAttribute("ip",this.a),s.setAttribute("ic",this.c),s.setAttribute("ie",this.e);let a=new Te(s,e("attribute vec4 ip,ic; attribute vec2 ie; varying vec2 vU; varying vec4 vC; varying vec2 vE; void main(){ vU=uv*2.-1.; vC=ic; vE=ie; vec4 m=viewMatrix*vec4(ip.xyz,1.); float c=cos(ie.y),s=sin(ie.y); m.xy+=mat2(c,s,-s,c)*position.xy*ip.w; gl_Position=projectionMatrix*m; }",`varying vec2 vU; varying vec4 vC; varying vec2 vE; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){ float d=length(vU); float n=n2(vU*2.3+vE.y*7.)*.6+n2(vU*5.+vE.y*3.)*.4; float a=smoothstep(1.,.15,d+(n-.5)*.75)*vC.a; if(a<.004)discard; vec3 c=vC.rgb*(.72+.6*n)*(1.+vE.x*.8*(1.-d)); gl_FragColor=vec4(c*a,a*(1.-vE.x));
#include <colorspace_fragment>
}`,{},{blending:fr,blendEquation:Li,blendSrc:_s,blendDst:lo}));a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.m=a}at(t,e,i,s,r,a,o,c,l,f,u,h=0,d=0,p=1.2){let x=this.p[this.i=(this.i+1)%this.n];Object.assign(x,{x:t,y:e,z:i,vx:s,vy:r,vz:a,r:o,r2:c,u:l,a:u,ek:h,g:d,sr:p,o:0,d:Math.random()*6}),x.c=f}kare(t){let e=0;for(let i of this.p){if(i.o>=i.u)continue;i.o+=t;let s=i.o/i.u;if(s>=1)continue;let r=Math.exp(-i.sr*t);i.vx*=r,i.vz*=r,i.vy=i.vy*r-i.g*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;let a=e++;this.a.setXYZW(a,i.x,i.y,i.z,Na(i.r,i.r2,Math.sqrt(s)));let o=i.c[0],c=i.c[1]||o;this.c.setXYZW(a,Na(o.r,c.r,s),Na(o.g,c.g,s),Na(o.b,c.b,s),i.a*Math.min(1,s*9)*(1-s)**.8),this.e.setXY(a,i.ek,i.d+i.o*.5)}if(this.g.instanceCount=e,this.m.visible=e>0,e)for(let i of[this.a,this.c,this.e])i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0}},Qe=n=>new Yt(n),Oe={ates:[Qe("#ff9a2e"),Qe("#c81e04")],duman:[Qe("#5a4a44"),Qe("#2a2526")],toz:[Qe("#cbb48c"),Qe("#a8946c")],buz:[Qe("#d4f1ff"),Qe("#74bfe6")],kaya:[Qe("#8f8d80"),Qe("#6b6a60")],yesil:[Qe("#b8ffcf"),Qe("#2fdc7c")],zehir:[Qe("#ffe28a"),Qe("#e08a1c")],su:[Qe("#ffffff"),Qe("#9fdfe0")],sudk:[Qe("#5fd8c0"),Qe("#2b8f98")],kan:[Qe("#ffd8b0"),Qe("#c8583a")],altin:[Qe("#fff3b0"),Qe("#ffc23a")],kar:[Qe("#ffffff"),Qe("#dbe8f4")]};function xp(n,t){let e={tMap:{value:n},tC:fn.tC,uT:pe.time,tG:Mn.tG,mG:Mn.mG,uN:pe.night},i=new dn({color:"#fff"});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
float gb=n2(w*.013+vec2(uT*.012,uT*.008))*.65+n2(w*.03+vec2(uT*.02,0.))*.35; bs*=1.-.26*smoothstep(.5,.68,gb)*(1.-uN); diffuseColor.rgb=bs;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.42,.2,.07)*uN*gKy*.55+mix(vec3(.75,.09,.005),vec3(1.,.36,.03),gLv)*gLv*(1.05+.3*sin(uT*1.4+vWp.x*.5+vWp.z*.4));")},i}var Rb=["#6fa3e0","#35c2b8","#8cc45c"].map(Qe),vp=Qe("#a03028"),Ys=[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6];var yi=15,Ks=yi*.8660254,Dn=(n,t)=>yi*(n+.5*(t&1)),Un=n=>-n*Ks,zr=6.28318,Ki=(n,t,e)=>new et(n,t,e),rs=(n,t,e)=>n+(t-n)*e,Ni=(n=1)=>(Math.random()-.5)*2*n,Fu=Ki(-46,88,62).normalize();var Or=["#5b93d8","#2fb8ae","#7fbf50"].map(Qe),Zx={me:"#4fd0e0",ally:"#5fd36a",foe:"#ef4b3c",npc:"#b98a55"};function No(n){let t=new An(17),e="#8a5c34",i="#5a3a20";t.ao=0;let s=(r,a)=>{for(let o of[-1,1])for(let c of r)j.wheel(t,o*.8,a,c,a)};if(n==="cat"){s([-.8,.8],.42);for(let r of[-1,1])t.box(r*.55,.42,0,.16,.18,2.5,e),t.beam([r*.55,.55,.5],[r*.5,1.7,0],.15,e),t.beam([r*.55,.55,-.6],[r*.5,1.7,0],.13,e);t.box(0,1.62,0,1.2,.16,.18,i),t.box(0,.42,1.1,1.2,.16,.16,i),t.box(0,.42,-1.1,1.2,.16,.16,i),t.beam([0,.75,.75],[0,1.95,-1.15],.14,"#a5753f"),t.ball(0,2.05,-1.25,.24,"#8b8f92",{d:1,rough:.08}),t.box(0,.45,.62,.4,.45,.4,"#6b6f72")}else if(n==="ram"){s([-.8,0,.8],.36);for(let r of[-1,1]){t.box(r*.55,.34,0,.14,.16,2.5,e);for(let a of[-1,1])t.beam([r*.55,.4,a],[r*.42,1.65,a],.13,e)}t.push(0,0,0,Math.PI/2),t.gable(0,1.62,0,2.5,1.35,.62,"#6d4a2c",{e:.1}),t.pop(),t.beam([0,.95,-1.1],[0,.95,1.75],.3,i,{n:7}),t.ball(0,.95,1.8,.24,"#8f969c",{d:1,sy:1})}else j.cart(t,0,0,0,n==="yuk"?"g":void 0),j.sack(t,.2,.2,.3,.62),j.sack(t,-.25,-.2,.32,.62),j.crate(t,0,-.45,.42,.2,.62);return t.done()}function $x(){let n=new An(77),t=fi[2];n.workers=[],n.subs=[];for(let e=0;e<7;e++){let i=e/7*zr;e!==3&&j.rune(n,t,Math.sin(i)*4,Math.cos(i)*4,2.4+e%3*.5,i)}return n.with("kaya",()=>{n.cyl(0,0,0,2.3,2.1,.4,12,"#a7a99c",{cap:1,j:.06}),n.cyl(0,.4,0,1.3,1.1,.5,9,"#b9bbae",{cap:1,j:.06})}),n.em=1.6,n.cyl(0,.92,0,.8,.8,.05,12,"#5ff0d0",{cap:1}),n.em=0,n}function Jx(n){let t=Uo(n),e=fi[n];t.with("kalas",()=>{for(let i=0;i<26;i++){let s=i/26*zr;if(i>24||i<1)continue;let r=Math.sin(s)*6.6,a=Math.cos(s)*6.6;t.cyl(r,-.3,a,.34,.3,2.7+i%3*.2,6,e.wood),t.cyl(r,2.4+i%3*.2,a,.3,0,.5,6,e.wood2)}});for(let i of[-1,1]){t.push(i*1.9,0,6.4);for(let s of[-1,1])for(let r of[-1,1])t.beam([s*.7,0,r*.7],[s*.55,4,r*.55],.2,e.wood2);t.box(0,3.6,0,1.7,.16,1.7,e.wood),t.croof(0,4.8,0,1.5,1.1,4,"#7a3a26",{n:4,rot:Math.PI/4}),t.pop()}return t}async function yp(n,{E:t,G:e,bio:i,q:s=1,v:r="0",sec:a,isaret:o,gun:c}){let{re:l,ic:f}=n,u=l.domElement,h=new Mi,d=new Pn(30,1,3,5200),p=e.W.seed,x=t.RAD,m=6;h.fog=new gs("#c5dfeb",150,400),h.background=new Yt("#a9d3ee"),await Promise.all([Vs("canli.webp?v="+r),pp("",r,s)]);let g=new xi("#fff0d0",3.1),y=new Gi("#cfe6ff","#a08c5c",1.75),b=new xi("#ffe0b8",.45),M=s?2048:1024;g.castShadow=!0,g.shadow.mapSize.set(M,M),g.shadow.bias=-7e-4,g.shadow.normalBias=.08,g.shadow.radius=2,b.position.set(60,40,10),h.add(g,g.target,y,b);let w=2.5,S=(x+m)*yi,v=(x+m)*Ks,T=Math.ceil(2*S/w),R=Math.ceil(2*v/w),I=new Float32Array(T*R*8),N=(Y,tt)=>t.inW(Y,tt)?t.tile(Y,tt,p):{k:"lake"};{let Y=new Float32Array(T*R),tt=Math.ceil(yi*1.15/w),at=(yi*.46)**2;for(let ut=-x-m;ut<=x+m;ut++)for(let vt=-x-m;vt<=x+m;vt++){let Mt=N(vt,ut),Vt=i(vt,ut,p),ae=[Mt.k==="lake"?1:0,Mt.k==="wood"?1:0,Mt.k==="mount"?1:0,Mt.k==="hill"?1:0,Vt[0],Vt[1],Vt[2],Mt.k==="npc"||Mt.k==="oasis"?1:0],ce=(Dn(vt,ut)+S)/w,we=(Un(ut)+v)/w;for(let Ae=Math.max(0,Math.floor(we-tt));Ae<=Math.min(R-1,we+tt);Ae++)for(let Se=Math.max(0,Math.floor(ce-tt));Se<=Math.min(T-1,ce+tt);Se++){let xe=(Se+.5-ce)*w,ve=(Ae+.5-we)*w,he=Math.exp(-(xe*xe+ve*ve)/at);if(he<.004)continue;let ge=Ae*T+Se;Y[ge]+=he;for(let le=0;le<8;le++)ae[le]&&(I[ge*8+le]+=ae[le]*he)}}for(let ut=0;ut<T*R;ut++)for(let vt=0;vt<8;vt++)I[ut*8+vt]=Y[ut]<.01?vt?0:1:I[ut*8+vt]/Y[ut]}let G=new Float32Array(8),z=(Y,tt)=>{let at=Je((Y+S)/w-.5,0,T-1.001),ut=Je((tt+v)/w-.5,0,R-1.001),vt=at|0,Mt=ut|0,Vt=at-vt,ae=ut-Mt,ce=(Mt*T+vt)*8,we=ce+8,Ae=ce+T*8,Se=Ae+8,xe=(1-Vt)*(1-ae),ve=Vt*(1-ae),he=(1-Vt)*ae,ge=Vt*ae;for(let le=0;le<8;le++)G[le]=I[ce+le]*xe+I[we+le]*ve+I[Ae+le]*he+I[Se+le]*ge;return G},X=480,Z=s?1536:1024,dt=document.createElement("canvas");dt.width=dt.height=Z;let U=dt.getContext("2d"),nt=Z/(2*X),it=new Bi(dt);it.colorSpace=ri,it.generateMipmaps=!0,it.minFilter=zn,it.anisotropy=4;let pt=(Y,tt,at,ut,vt)=>{let Mt=(Y+X)*nt,Vt=(tt+X)*nt,ae=U.createRadialGradient(Mt,Vt,0,Mt,Vt,at*nt);ae.addColorStop(0,`rgba(${ut},${vt})`),ae.addColorStop(.72,`rgba(${ut},${vt})`),ae.addColorStop(1,`rgba(${ut},0)`),U.fillStyle=ae,U.beginPath(),U.arc(Mt,Vt,at*nt,0,zr),U.fill()},Ut="";function rt(){let Y=Object.keys(e.V).filter(tt=>e.V[tt].kind==="v").sort().join();if(Y!==Ut){Ut=Y,U.globalCompositeOperation="source-over",U.fillStyle="#000",U.fillRect(0,0,Z,Z),U.globalCompositeOperation="lighter";for(let tt=-x;tt<=x;tt++)for(let at=-x;at<=x;at++){let ut=N(at,tt);ut.k==="npc"?pt(Dn(at,tt),Un(tt),6.2,"255,0,0",.75):ut.k==="oasis"&&pt(Dn(at,tt),Un(tt),5,"255,0,0",.5)}for(let tt in e.V)if(e.V[tt].kind==="v"){let[at,ut]=t.xy(tt);pt(Dn(at,ut),Un(ut),8.6,"255,0,0",.8),pt(Dn(at,ut),Un(ut),6.6,"0,0,255",1)}it.needsUpdate=!0}}rt();let Pt=await mp({F:I,FW:T,FH:R,RX:S,RZ:v,TX:w,q:s,yolT:it,Yb:X}),{yer:L,zem:mt}=Pt,ct=(Y,tt)=>Math.hypot(L(Y+.9,tt)-L(Y-.9,tt),L(Y,tt+.9)-L(Y,tt-.9))/1.8;h.add(Pt.mesh);let At=60,D=s?26:20,_=new Map,K=["cam","cam","ikiz","hus","cam","egri","kuru"],H=["mese","mese","akhus","cam","ikiz","mese","hus","akhus","cam","sogut","mese","ulu","kiraz"],O=["hurma","palm","akasya","yuka","ilgin","hurma"],Q=["uvez","uvez","akhus","hus","uvez","mese"],lt=.62;function Nt(Y,tt){let at=Y*At,ut=tt*At,vt=new Fn,Mt=bi(Y*311+tt*97+9001),Vt={0:{},1:{},2:{}},ae=[[],[]];for(let xe=0;xe<90;xe++){let ve=at+Mt()*At,he=ut+Mt()*At,ge=z(ve,he),le=Mt(),Re=Mt(),Ue=Mt();if(ge[7]>.3)continue;let Xe=_n(.35,.7,ge[2]),Rn=_n(.4,.8,ge[3]);if(le>Xe*.55+Rn*.16+.02||ge[0]>.5||ct(ve,he)>1.05)continue;let ni=ge[5]>.5?0:ge[4]>.5?2:1,hn=L(ve,he),jt=Xe>.4?1.3+Re*2.6:.5+Re*.8;(Vt[ni][Ue*3|0]||=[]).push([ve,hn-jt*.06,he,jt,Re*zr])}let ce=new Ne,we=new gn,Ae=Ki(0,1,0),Se=new Yt;for(let xe in Vt)for(let ve in Vt[xe]){let he=Vt[xe][ve],ge=new Vn(Eo([0,1,3][ve],xe==="0"),xe==="2"?Ca:Ra,he.length);ge.customDepthMaterial=gr,he.forEach(([le,Re,Ue,Xe,Rn],ni)=>{ge.setMatrixAt(ni,ce.compose(Ki(le,Re,Ue),we.setFromAxisAngle(Ae,Rn),Ki(Xe,Xe,Xe))),ge.setColorAt(ni,Se.set(["#fff0d8","#e6e9df","#e6edf5"][xe]).multiplyScalar(.95+Rn%1*.3))}),ge.castShadow=ge.receiveShadow=!0,ge.computeBoundingSphere(),vt.add(ge)}for(let xe=0;xe<5;xe++){let ve=at+Mt()*At,he=ut+Mt()*At,ge=z(ve,he),le=ge[4]>.5;if(ge[0]>.35||ge[7]>.2||ge[2]>.4||Gt(ve,he)){Mt();continue}let Re=le?["yigin","tumsek","buz"]:["kayalar","kutukler","kayalar"],Ue=Re[Math.floor(Mt()*3)];ae[le?1:0].push(...Dr(Ue,ve,0,he,Ea[Ue]*.55,Mt,L))}for(let xe of[0,1])if(ae[xe].length)for(let ve of Ts(ae[xe],Mt,!0,xe?Ca:Ra))ve.computeBoundingSphere(),ve.frustumCulled=!0,vt.add(ve);return h.add(vt),{grp:vt,x:at+At/2,z:ut+At/2}}let zt=Y=>{h.remove(Y.grp),Y.grp.traverse(tt=>{tt.isInstancedMesh?tt.dispose():tt.geometry&&tt.geometry.dispose()})},Gt=(Y,tt)=>{let[at,ut]=Zt(Y,tt),vt=t.id(at,ut),Mt=e.V[vt];return(Mt&&Mt.kind==="v"||e.bossAt&&e.bossAt(vt))&&Math.hypot(Dn(at,ut)-Y,Un(ut)-tt)<7.8};function Zt(Y,tt){let at=Math.round(-tt/Ks),ut=1e9,vt=[0,0];for(let Mt=at-1;Mt<=at+1;Mt++){let Vt=Math.round(Y/yi-.5*(Mt&1));for(let ae=Vt-1;ae<=Vt+1;ae++){let ce=Math.hypot(Y-Dn(ae,Mt),tt-Un(Mt));ce<ut&&(ut=ce,vt=[ae,Mt])}}return vt}let Xt=[];{for(let tt=-4;tt<4;tt++)for(let at=-4;at<4;at++){let ut=tt*120,vt=at*120,Mt=bi(tt*311+at*97+9001),Vt=[];for(let ce=0;ce<(s?3400:1900);ce++){let we=ut+Mt()*120,Ae=vt+Mt()*120,Se=Mt(),xe=Mt(),ve=Mt(),he=Mt();if(Math.abs(we)>S||Math.abs(Ae)>v)continue;let ge=z(we,Ae);if(ge[0]>.42||ge[7]>.3)continue;let le=_n(.2,.5,ge[1]+(Es(we*.11,Ae*.11)-.5)*.3),Re=_n(.25,.55,ge[2]),Ue=_n(.64,.82,Es(we*.055+20,Ae*.055))*.2;if(Se>Math.max(le,Re*.4,_n(.3,.7,ge[3])*.16,Ue,.014))continue;let Xe=L(we,Ae);if(Xe>8.5||Xe<-.05||ct(we,Ae)>.85||Gt(we,Ae))continue;let Rn=ge[4]>.5,ni=ge[5]>.5,hn=ge[6]>.5,jt=Rn?K:ni?O:hn?Q:Xe>3.2?["cam","ikiz","cam","hus"]:H;if(ni&&le>.3&&ve>.62)continue;let Ve=jt[Math.floor(xe*jt.length)];if(Ve==="kiraz"&&ve>.35)continue;let sn=Xs[Ve][2]*(.7+ve*.42)*lt;Vt.push([Ve,we,Xe-.08,Ae,sn,he<.5?1:-1,.86+he*.24,Rn?1:0]),Pt.golge(we,Ae,2.5,.55)}if(!Vt.length)continue;let ae=qs(Vt);ae.geometry.boundingSphere=new xs(Ki(ut+60,4,vt+60),92),ae.frustumCulled=!0,ae.castShadow=!1,h.add(ae),Xt.push({m:ae,n:Vt.length,x:ut+60,z:vt+60})}Pt.golgeBit()}let B=0;function _t(Y){if(!Y&&Rt.d>210)return 0;let tt=Je(Rt.d*.95+46,80,170),at=[],ut=Math.floor((Rt.x-tt)/At),vt=Math.floor((Rt.x+tt)/At),Mt=Math.floor((Rt.z-tt)/At),Vt=Math.floor((Rt.z+tt)/At),ae=Math.ceil(S/At),ce=Math.ceil(v/At);for(let Se=ut;Se<=vt;Se++)for(let xe=Mt;xe<=Vt;xe++){if(Se<-ae||Se>=ae||xe<-ce||xe>=ce)continue;let ve=(Se+.5)*At,he=(xe+.5)*At,ge=Math.hypot(ve-Rt.x+Math.sin(Rt.a)*Rt.d*.22,he-Rt.z+Math.cos(Rt.a)*Rt.d*.22);ge<tt+At*.5&&at.push([ge,Se,xe])}at.sort((Se,xe)=>Se[0]-xe[0]);let we=0,Ae=new Set;for(let[Se,xe,ve]of at){let he=xe+"_"+ve;if(Ae.add(he),!_.has(he)&&(Y||we<2)&&(_.set(he,Nt(xe,ve)),we++,Y&&we>Y))break}if(_.size>(s?64:44)){for(let[Se,xe]of _)if(!Ae.has(Se)&&(zt(xe),_.delete(Se),_.size<=(s?56:38)))break}return we}let kt=Ai(new dn({vertexColors:!0,shadowSide:Ye}),"std",{value:0}),ht=Ai(new dn({vertexColors:!0,shadowSide:Ye}),"std",{value:1}),P={},Et=[],$=(Y,tt)=>P[Y]||=(()=>{let at=tt();return{g:at.done(),sub:(at.subs||[]).map(ut=>({g:ut.g.done(),p:ut.p,m:ut.m,ax:Ki(...ut.ax),sp:ut.sp})),ates:(at.fires||[]).map(ut=>ut.slice())}})(),Ft=new Map;function Lt(Y,tt,at,ut,vt,Mt,Vt){let ae=new Fn,ce=Vt?ht:kt,we=new Te(ut.g,ce),Ae=[];we.castShadow=we.receiveShadow=!0,ae.add(we);for(let ve of ut.sub){let he=new Te(ve.g,ce);he.position.copy(ve.p);let ge=Ki(0,0,0),le=new gn,Re=Ki(1,1,1);ve.m.decompose(ge,le,Re),he.scale.copy(Re),he.quaternion.copy(le),he.castShadow=!0,ae.add(he),Ae.push([he,ve.ax,ve.sp])}let Se=Dn(tt,at),xe=Un(at);return ae.position.set(Se,Math.max(0,L(Se,xe))+.03,xe),ae.rotation.y=Mt,ae.scale.setScalar(vt),h.add(ae),{g:ae,sp:Ae,X:Se,Z:xe,y:ae.position.y,s:vt,ates:ut.ates}}let Kt=Y=>{let tt=t.lv(Y,"main")||1;return tt<5?4:tt<10?9:tt<15?13:tt<18?17:20},Ht=(Y,tt)=>{let at=t.id(Y,tt),ut=e.V[at],vt=N(Y,tt),Mt,Vt,ae=1,ce=0,we=i(Y,tt,p),Ae=we[0]>.5,Se=Ae?0:we[1]>.5?1:2;if(ut&&ut.kind==="v"){let he=Kt(ut),ge=ut.tr<3?ut.tr:0;Mt="koy"+ge+he,Vt=()=>Do(ge,he),ae=.47+he*.003}else if(vt.k==="npc"){let he=vt.L;if(he<4)Mt="kamp"+(Se===1?1:0),Vt=()=>Uo(Se===1?1:0),ae=.78;else if(he<7)Mt="burc"+(Se===1?1:0),Vt=()=>Jx(Se===1?1:0),ae=.82;else{let ge=Se===1?1:0,le=he>8?17:9;Mt="kale"+ge+le,Vt=()=>Do(ge,le),ae=.44}ce=(Yi(Y,tt)-.5)*.8}else if(vt.k==="oasis"){let he=vt.o;if(he===4)Mt="harabe",Vt=$x,ae=.95;else{let ge=["f0","f2","f4","f6"][he];Mt=ge+Se,Vt=()=>Wi(ge,Se,9,4.2),ae=.95}ce=(Yi(Y,tt)-.5)*.5}else return null;let xe=Dn(Y,tt),ve=Un(tt);return{k:at,x:Y,y:tt,X:xe,Z:ve,Y:Math.max(0,L(xe,ve))+.03,id:Mt,f:Vt,s:ae,ry:ce,kr:Ae,npc:vt.k==="npc"?vt.L:0}},wt=new Map,E=[];for(let Y=-x;Y<=x;Y++)for(let tt=-x;tt<=x;tt++){let at=N(tt,Y);(at.k==="npc"||at.k==="oasis")&&E.push([tt,Y])}let A=()=>{wt.clear();for(let[Y,tt]of E){let at=Ht(Y,tt);at&&wt.set(at.k,at)}for(let Y in e.V)if(e.V[Y].kind==="v"){let tt=Ht(...t.xy(Y));tt&&wt.set(Y,tt)}},q=(()=>{let tt=s?176:128,at=new _i(6*tt,6*tt,{type:ui,generateMipmaps:!0,minFilter:zn}),ut=new Mi,vt=9.6,Mt=new Ar(-vt,vt,vt,-vt,1,120),Vt=g.clone(),ae=y.clone(),ce=b.clone();Vt.castShadow=!1,ut.add(Vt,Vt.target,ae,ce);let we={},Ae={},Se=[],xe=new Te(new Gn,kt);ut.add(xe);let ve=9,he=9,ge=9,le=0,Re=new li,Ue=new Tn(2,2);Re.index=Ue.index,Re.setAttribute("position",Ue.attributes.position);let Xe=900,Rn=new En(new Float32Array(Xe*4),4);Re.setAttribute("ip",Rn),Re.instanceCount=0;let ni=new Te(Re,new Yn({uniforms:{tU:{value:at.texture},uF:Bn.uF,fg:Bn.fg},alphaToCoverage:!0,vertexShader:`attribute vec4 ip; varying vec2 vU; varying float vF; void main(){ vec2 c=vec2(mod(ip.w,6.),floor(ip.w/6.)); vU=(c+position.xy*.5+.5)/6.; vec4 p=viewMatrix*vec4(ip.xyz,1.); p.xy+=position.xy*${vt.toFixed(2)}; p.y+=${(vt*.12).toFixed(2)}; vF=-p.z; p.xyz*=1.-7./max(20.,vF); gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform sampler2D tU; uniform vec2 uF; uniform vec3 fg; varying vec2 vU; varying float vF; void main(){ vec4 t=texture2D(tU,vU); if(t.a<.3)discard; vec3 c=t.rgb/max(t.a,.01); c=mix(c,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(c,smoothstep(.25,.7,t.a));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));ni.frustumCulled=!1,h.add(ni);let hn=jt=>{let Ve=$(jt.id,jt.f),sn=we[jt.id+(jt.kr?"k":"")],In=sn%6,Ci=Math.floor(sn/6);xe.geometry=Ve.g,xe.material=jt.kr?ht:kt,xe.scale.setScalar(jt.s),Mt.position.set(Math.sin(ve)*Math.cos(he),Math.sin(he),Math.cos(ve)*Math.cos(he)).multiplyScalar(60),Mt.lookAt(0,0,0),Mt.translateY(vt*.12),Mt.updateMatrixWorld();for(let[qr,Yr]of[[Vt,g],[ae,y],[ce,b]])qr.color.copy(Yr.color),qr.intensity=Yr.intensity;ae.groundColor.copy(y.groundColor),Vt.position.copy(Fu).multiplyScalar(50);let wn=l.shadowMap.autoUpdate,Wr=l.autoClear,tr=new Yt,Xr=l.getClearAlpha();l.getClearColor(tr),l.shadowMap.autoUpdate=!1,l.setClearColor(0,0),l.setRenderTarget(at),at.viewport.set(In*tt,Ci*tt,tt,tt),at.scissor.copy(at.viewport),at.scissorTest=!0,l.setRenderTarget(at),l.clear(),l.render(ut,Mt),l.setRenderTarget(null),at.scissorTest=!1,l.setClearColor(tr,Xr),l.shadowMap.autoUpdate=wn};return{m:ni,kare(jt,Ve,sn){if(!Re.instanceCount)return;let In=Math.atan2(Math.sin(jt-ve),Math.cos(jt-ve));if(Math.abs(In)>.14||Math.abs(Ve-he)>.1||Math.abs(sn-ge)>.12){ve=jt,he=Ve,ge=sn,Se.length=0;for(let Ci of Object.values(Ae))Se.push(Ci)}for(let Ci=0;Ci<(le?3:40)&&Se.length;Ci++)hn(Se.pop());le=1},diz(){let jt=0,Ve=Rn.array;for(let sn of wt.values()){if(Ft.has(sn.k)||jt>=Xe)continue;let In=sn.id+(sn.kr?"k":"");if(!(In in we)){let Ci=Object.keys(we).length;if(Ci>=36)continue;we[In]=Ci,Ae[In]=sn,Se.push(sn)}Ve.set([sn.X,sn.Y,sn.Z,we[In]],jt++*4)}Re.instanceCount=jt,Rn.needsUpdate=!0}}})();function Ct(){A();let Y=Rt.d<150?Je(Rt.d*.9+24,60,140):140*(1-_n(150,215,Rt.d)),tt=new Set,at=0;for(let vt of wt.values()){if(Math.hypot(vt.X-Rt.x,vt.Z-Rt.z)>Y)continue;let Mt=Ft.get(vt.k);if(Mt&&Mt.id===vt.id&&Mt.kr===vt.kr){tt.add(vt.k);continue}!P[vt.id]&&at>2&&Mt===void 0||(P[vt.id]||at++,tt.add(vt.k),Mt&&h.remove(Mt.g),Ft.set(vt.k,Object.assign(Lt(vt.k,vt.x,vt.y,$(vt.id,vt.f),vt.s,vt.ry,vt.kr),{id:vt.id,kr:vt.kr})))}for(let[vt,Mt]of Ft)tt.has(vt)||(h.remove(Mt.g),Ft.delete(vt));q.diz();let ut=Rt.d<190;for(let vt of Xt)vt.m.castShadow=ut&&Math.hypot(vt.x-Rt.x,vt.z-Rt.z)<85+Rt.d*.62}let St=[],Wt=Y=>{let tt=Y&1;return[[1,0],[tt,-1],[tt-1,-1],[-1,0],[tt-1,1],[tt,1]]},qt=[[330,30],[30,90],[90,150],[150,210],[210,270],[270,330]].map(Y=>Y.map(tt=>[Math.cos(tt*Math.PI/180)*yi/1.7320508,Math.sin(tt*Math.PI/180)*yi/1.7320508])),It="";function F(){let Y={};for(let ut in e.V){let vt=e.V[ut];if(vt.o==="npc"||!vt.o)continue;let[Mt,Vt]=t.xy(ut),ae=vt.kind==="v"?[[Mt,Vt],...Wt(Vt).map(([we,Ae])=>[Mt+we,Vt+Ae])]:[[Mt,Vt]],ce=e.rel(vt.o);for(let we of ae){let Ae=t.id(...we);(!Y[Ae]||we[0]===Mt&&we[1]===Vt)&&(Y[Ae]=[vt.o,ce])}}let tt=Object.entries(Y).map(ut=>ut[0]+ut[1][1]+ut[1][0].slice(0,4)).sort().join();if(tt===It)return;It=tt;for(let ut of St.splice(0))h.remove(ut),ut.geometry.dispose(),ut.material.dispose();let at={};for(let ut in Y){let[vt,Mt]=t.xy(ut),[Vt,ae]=Y[ut],ce=at[ae]||={p:[],u:[],i:[]},we=Dn(vt,Mt),Ae=Un(Mt);Wt(Mt).forEach(([Se,xe],ve)=>{let he=Y[t.id(vt+Se,Mt+xe)];if(he&&he[0]===Vt)return;let[ge,le]=qt[ve],Re=6;for(let Ue=0;Ue<=Re;Ue++){let Xe=Ue/Re,Rn=rs(ge[0],le[0],Xe),ni=rs(ge[1],le[1],Xe);for(let hn of[.985,.84]){let jt=we+Rn*hn,Ve=Ae+ni*hn;ce.p.push(jt,mt(jt,Ve)+.2,Ve),ce.u.push(hn>.9?1:0,Xe*yi*.577)}if(Ue){let hn=ce.p.length/3-4;ce.i.push(hn,hn+1,hn+2,hn+1,hn+3,hn+2)}}})}for(let ut in at){let vt=new Gn,Mt=at[ut];vt.setAttribute("position",new nn(Mt.p,3)),vt.setAttribute("uv",new nn(Mt.u,2)),vt.setIndex(Mt.i);let Vt=new Te(vt,f.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; uniform vec3 uC; void main(){ float e=smoothstep(.80,.86,vU.x)*smoothstep(1.,.97,vU.x); float a=.42*vU.x*vU.x+e*.55; float d=step(.86,fract(vU.y*.12-uT*.12))*e; gl_FragColor=vec4(mix(uC,vec3(1.),d*.8),a);
#include <colorspace_fragment>
}`,{uT:pe.time,uC:{value:new Yt(Zx[ut])}},{side:Ye,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));Vt.renderOrder=2,Vt.frustumCulled=!1,h.add(Vt),St.push(Vt)}}let ot=new Da(h,80),Tt=(()=>{let Y=new An(5);return Y.ao=0,Ua(Y,0,0,4.4,1.35,-.4),Y.done()})(),k=null,W=()=>{let Y=[];if(Rt.d<230&&window.ClanUI)for(let[at,ut]of Ft){let vt=e.V[at];if(!vt||vt.kind!=="v")continue;let Mt=e.allyOf(vt.o);Mt&&Y.push({x:ut.X-5.9,z:ut.Z+5.4,s:1.3,a:0,em:window.ClanUI.em(Mt)})}k||(k=new Vn(Tt,Ee,80),k.castShadow=!0,k.frustumCulled=!1,h.add(k));let tt=new Ne;Y.slice(0,80).forEach((at,ut)=>{at.y=mt(at.x,at.z)+3.88,k.setMatrixAt(ut,tt.makeTranslation(at.x,at.y-3.88,at.z)),at.z+=.06}),k.count=Math.min(80,Y.length),k.instanceMatrix.needsUpdate=!0,ot.diz(Y)},ft=(()=>{let Y=new Gn,tt=[],at=[],ut=[],vt=48;for(let Vt=0;Vt<=vt;Vt++)for(let ae of[0,1])if(tt.push(0,0,0),at.push(ae,Vt/vt),Vt&&ae){let ce=Vt*2;ut.push(ce-2,ce-1,ce,ce-1,ce+1,ce)}Y.setAttribute("position",new nn(tt,3)),Y.setAttribute("uv",new nn(at,2)),Y.setIndex(ut);let Mt=new Te(Y,f.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; void main(){ float a=smoothstep(0.,1.,vU.x); float e=smoothstep(.8,.9,vU.x); gl_FragColor=vec4(mix(vec3(1.,.82,.35),vec3(1.,.97,.8),e),(a*a*.5+e*.6)*(.72+.28*sin(uT*4.)));
#include <colorspace_fragment>
}`,{uT:pe.time},{side:Ye,depthTest:!1}));return Mt.renderOrder=3,Mt.frustumCulled=!1,Mt.visible=!1,h.add(Mt),Mt})(),V=null,st=Y=>{if(Y===V||(V=Y,ft.visible=!!Y,!Y))return;let[tt,at]=t.xy(Y),ut=Dn(tt,at),vt=Un(at),Mt=ft.geometry.attributes.position;for(let Vt=0;Vt<=48;Vt++){let ae=Math.min(5,Vt/8|0),ce=Vt/8-ae,[we,Ae]=qt[ae],Se=rs(we[0],Ae[0],ce),xe=rs(we[1],Ae[1],ce);[.78,.97].forEach((ve,he)=>Mt.setXYZ(Vt*2+he,ut+Se*ve,mt(ut+Se*ve,vt+xe*ve)+.25,vt+xe*ve))}Mt.needsUpdate=!0},Dt={},ne=(Y,tt)=>{let at=Y+">"+tt;if(Dt[at])return Dt[at];let[ut,vt]=t.xy(Y),[Mt,Vt]=t.xy(tt),ae=(le,Re)=>{if(!t.inW(le,Re))return 99;let Ue=t.id(le,Re);if(Ue===Y||Ue===tt)return 1;let Xe=N(le,Re);return(Xe.k==="lake"?14:Xe.k==="mount"?5:Xe.k==="npc"||Xe.k==="oasis"?4:Xe.k==="wood"?1.5:1)+(e.V[Ue]&&e.V[Ue].kind==="v"?5:0)},ce={[Y]:0},we={},Ae=[[0,ut,vt]],Se=(le,Re)=>Math.hypot(Dn(le,Re)-Dn(Mt,Vt),Un(Re)-Un(Vt))/yi*.98,xe=0;for(;Ae.length&&xe++<2600;){let le=0;for(let Rn=1;Rn<Ae.length;Rn++)Ae[Rn][0]<Ae[le][0]&&(le=Rn);let[,Re,Ue]=Ae.splice(le,1)[0],Xe=t.id(Re,Ue);if(Xe===tt)break;for(let[Rn,ni]of Wt(Ue)){let hn=Re+Rn,jt=Ue+ni,Ve=t.id(hn,jt),sn=ce[Xe]+ae(hn,jt);sn<(ce[Ve]??1e9)&&(ce[Ve]=sn,we[Ve]=Xe,Ae.push([sn+Se(hn,jt),hn,jt]))}}let ve=[];for(let le=tt;le;le=we[le]){let[Re,Ue]=t.xy(le);if(ve.push([Dn(Re,Ue),Un(Ue)]),le===Y)break}ve.reverse(),ve.length<2&&(ve=[[Dn(ut,vt),Un(vt)],[Dn(Mt,Vt),Un(Vt)]]);let he=[];for(let le=0;le<ve.length-1;le++)for(let Re=0;Re<6;Re++)he.push([rs(ve[le][0],ve[le+1][0],Re/6),rs(ve[le][1],ve[le+1][1],Re/6)]);he.push(ve[ve.length-1]);for(let le=0;le<14;le++)he=he.map((Re,Ue)=>Ue&&Ue<he.length-1?[(he[Ue-1][0]+2*Re[0]+he[Ue+1][0])/4,(he[Ue-1][1]+2*Re[1]+he[Ue+1][1])/4]:Re);let ge=new Yl(he);return ge.bas=5.4,ge.son=ge.u-6.2,ge.son<ge.bas+1&&(ge.bas=ge.u*.3,ge.son=ge.u*.7),Dt[at]=ge},bt={},Qt={},te=(Y,tt)=>{let at="u"+Y+tt;return bt[at]?bt[at]:(Qt[at]||(Qt[at]=Xi(at+".bin?v="+r).then(ut=>{let vt=bt[at]=new wi(ut,{max:140,boya:1,kb:.012,ts:Ys});h.add(vt.mesh)}).catch(ut=>{console.error(ut),setTimeout(()=>delete Qt[at],4e3)})),null)},Bt={},ee=Y=>Bt[Y]||=(()=>{let tt=new Vn(No(Y),kt,40),at=tt.geometry.getAttribute("fx");return tt.count=0,tt.castShadow=!0,tt.receiveShadow=!0,tt.frustumCulled=!1,h.add(tt),tt})(),Ee=Ai(new dn({vertexColors:!0}),"inst",{value:0}),Ot=new Map,se=.92;function ie(Y){let tt=Y.tr>2?0:Y.tr||0,at=Y.o!==e.uid&&e.rel(Y.o)!=="ally",ut=Y.o===e.uid?Or[tt]:at?vp:Qe("#4fae5a"),vt=[],Mt=Y.u||[],Vt=t.sum(Mt),ae=0,ce=(xe,ve,he,ge,le={})=>{for(let Re=0;Re<ve;Re+=he){let Ue=Math.min(he,ve-Re);for(let Xe=0;Xe<Ue;Xe++)vt.push({tp:xe,w:(Xe-(Ue-1)/2)*(le.ar||1.02),b:ae,tr:tt,c:ut,t:Math.random()*2,s:se*(.96+Math.random()*.08)*(le.s||1),a:null,...le.ek});ae+=ge}};if(Y.k==="trd"){for(let xe=0;xe<Math.min(4,Y.mc||1);xe++)ce("koy",2,2,1.7,{ar:1.7}),ce("*yuk",1,1,2.6);return vt}if(at)return Y.k==="sco"?ce("cav",1,1,2):(ce("cav",1,1,2,{s:1.1}),ce("inf",9,3,1.15)),vt;let we=Vt>=12&&Y.k!=="sco"&&Y.k!=="set";(Y.h||we)&&ce("cav",1,1,2.1,{s:1.16});let Ae=1+2.4*Math.log2(1+Vt/5),Se=xe=>Mt[xe]?Math.max(1,Math.round(Ae*Math.sqrt(Mt[xe]/Vt))):0;return Mt[2]&&ce("cav",Math.min(9,Se(2)),3,2,{ar:1.35}),Mt[3]&&ce("eli",Math.min(9,Se(3)),3,1.15),Mt[0]&&ce("inf",Math.min(12,Se(0)),4,1.05),Mt[1]&&ce("arc",Math.min(12,Se(1)),4,1.05),Mt[4]&&ce("cav",Math.min(2,Se(4)),1,1.9,{s:.92}),Mt[7]&&ce("eli",Math.min(2,Mt[7]),1,1.3,{s:1.15}),Mt[8]&&(ce("kad",Math.min(3,Mt[8]),3,1.1),ce("koy",Math.min(3,Mt[8]),3,1.2),ce("*yuk",1,1,2.6)),Mt[5]&&ce("*ram",Math.min(3,Math.ceil(Mt[5]/8)),1,3.2),Mt[6]&&ce("*cat",Math.min(3,Math.ceil(Mt[6]/8)),1,3.2),Y.k==="ret"&&Y.r&&t.sum(Y.r)>0&&(ae+=.6,ce("*yuk",t.sum(Y.r)>1500?2:1,1,2.6)),vt.length||ce("cav",1,1,1),vt}let be={value:0},ue=(Y,tt)=>{let at=new Gn,ut=[],vt=[],Mt=[],Vt=[],ae=Math.ceil((Y.son-Y.bas)/1.1);for(let we=0;we<=ae;we++){let Ae=Y.bas+(Y.son-Y.bas)*we/ae,[Se,xe,ve]=Y.at(Ae),he=Math.cos(ve)*.5,ge=-Math.sin(ve)*.5;for(let le of[-1,1]){let Re=Se+he*le,Ue=xe+ge*le;ut.push(Re,mt(Re,Ue)+.22,Ue),vt.push(le*.5+.5,Ae),Mt.push(he*le,0,ge*le)}if(we){let le=we*2;Vt.push(le-2,le-1,le,le-1,le+1,le)}}at.setAttribute("position",new nn(ut,3)),at.setAttribute("yn",new nn(Mt,3)),at.setAttribute("uv",new nn(vt,2)),at.setIndex(Vt);let ce=new Te(at,f.smat("attribute vec3 yn; uniform float uW; varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position+yn*uW,1.);}",`varying vec2 vU; uniform float uT,uB; uniform vec3 uC; void main(){ float k=step(uB,vU.y); float f=fract((vU.y-abs(vU.x-.5)*1.3)*.5-uT*.6); float a=smoothstep(.0,.08,f)*smoothstep(.55,.45,f); float e=smoothstep(.5,.38,abs(vU.x-.5)); gl_FragColor=vec4(uC,mix(.13*e,a*.85+.2*e,k));
#include <colorspace_fragment>
}`,{uT:pe.time,uC:{value:new Yt(tt)},uB:{value:0},uW:be},{side:Ye,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return ce.renderOrder=2,ce.frustumCulled=!1,h.add(ce),ce},He=(Y,tt)=>"atk raid sco boss".includes(Y.k)?tt?"#ff9b3d":"#ff3b2a":Y.k==="trd"?"#7be04a":Y.k==="ret"?"#ffe27a":Y.k==="set"?"#e9f3ff":"#6fc6ff";function tn(){let Y=Date.now(),tt=new Set;for(let at of e.moves()){let ut=e.V[at.to],vt=at.o===e.uid,Mt=ut&&ut.o===e.uid;if(!vt&&!Mt&&e.rel(at.o)!=="ally")continue;tt.add(at.id);let Vt=Ot.get(at.id);if(!Vt){let ae=ne(at.from,at.to);Vt={m:at,y:ae,L:ie(at),ser:ue(ae,He(at,vt)),me:vt},Ot.set(at.id,Vt)}Vt.m=at}for(let[at,ut]of Ot)tt.has(at)||(h.remove(ut.ser),ut.ser.geometry.dispose(),ut.ser.material.dispose(),Ot.delete(at),"atk raid boss".includes(ut.m.k)&&Y-ut.m.arr<9e3&&jn(ut.m.to))}let xn=[],jn=Y=>{let[tt,at]=t.xy(Y);xn.push({x:Dn(tt,at),z:Un(at),t:0})},me=null;function Ei(){let Y=e.boss&&e.boss(),tt=Y&&!Y.dead?Y.k:null;if(me&&(me.key!==tt||me.ty!==Y.ty)&&(me.K&&(h.remove(me.K.mesh),me.K.mesh.geometry.dispose()),me=null),tt&&!me){let[at,ut]=t.xy(tt),vt=Dn(at,ut),Mt=Un(ut);me={key:tt,ty:Y.ty,x:vt,z:Mt,y:Math.max(0,L(vt,Mt)),a:.2,k:"dur",t:0,k0:"dur",t0:0,bl:0,next:4};let Vt=me;Xi("bos"+Y.ty+".bin?v="+r).then(ae=>{me===Vt&&(Vt.K=new wi(ae,{max:1,...ss[Y.ty]}),h.add(Vt.K.mesh))}).catch(ae=>console.error(ae))}}let Hn=new vr(h,f.smat,s?520:300),Rt={x:0,z:0,d:90,a:0,p:.8,tx:0,tz:0,td:90,ta:0,tp:.8},Nn=x*yi+4,Si=x*Ks+4,Wn=()=>{Rt.td=Je(Rt.td,26,1050);let Y=1-.55*_n(300,1050,Rt.td);Rt.tx=Je(Rt.tx,-Nn*Y,Nn*Y),Rt.tz=Je(Rt.tz,-Si*Y,Si*Y),Rt.tp=Je(Rt.tp,.55,1.3)},pi=()=>rs(Math.min(Rt.p,1.3),Math.max(Math.min(Rt.p,1.3),1.12),_n(150,700,Rt.d)),ji=0,$s=0,Js=0,Cs=0,C=null,J=0,yt=new Map,gt=(Y,tt)=>{let at=2*Math.tan(d.fov*Math.PI/360)*Rt.d/u.clientHeight,ut=-Y*at,vt=-tt*at/Math.sin(pi()),Mt=Math.sin(Rt.a),Vt=Math.cos(Rt.a);return[ut*Vt+vt*Mt,-ut*Mt+vt*Vt]};u.addEventListener("pointerdown",Y=>{if(ji){try{u.setPointerCapture(Y.pointerId)}catch{}yt.set(Y.pointerId,[Y.clientX,Y.clientY]),yt.size===1&&($s=0),Js=Cs=0,C=null}}),u.addEventListener("pointermove",Y=>{let tt=yt.get(Y.pointerId);if(!tt||!ji)return;let at=[Y.clientX,Y.clientY];if(yt.size===1){let ut=at[0]-tt[0],vt=at[1]-tt[1];if($s+=Math.abs(ut)+Math.abs(vt),$s<7)return;if(J||(J=1,o&&o("moved")),Y.buttons===2||Y.shiftKey)Rt.ta-=ut*.006,Rt.tp+=vt*.004;else{let[Mt,Vt]=gt(ut,vt);Rt.tx+=Mt,Rt.tz+=Vt,Rt.x+=Mt,Rt.z+=Vt,Js=Mt,Cs=Vt}}else{$s=99;let ut=[...yt.entries()].find(([Se])=>Se!==Y.pointerId)[1],vt=Math.hypot(tt[0]-ut[0],tt[1]-ut[1]),Mt=Math.hypot(at[0]-ut[0],at[1]-ut[1]),Vt=Math.atan2(tt[1]-ut[1],tt[0]-ut[0]),ae=Math.atan2(at[1]-ut[1],at[0]-ut[0]);vt>8&&Mt>8&&(Rt.td*=vt/Mt);let ce=ae-Vt;ce>3&&(ce-=zr),ce<-3&&(ce+=zr),Rt.ta+=ce;let[we,Ae]=gt((at[0]-tt[0])/2,(at[1]-tt[1])/2);Rt.tx+=we,Rt.tz+=Ae}yt.set(Y.pointerId,at),Wn()});let xt=Ki(0,0,0),re=(Y,tt,at)=>(xt.set(Y,tt,at).project(d),[(xt.x*.5+.5)*u.clientWidth,(-xt.y*.5+.5)*u.clientHeight,xt.z]),ye=new ao,oe=new ke,fe=(Y,tt)=>{oe.set(Y/u.clientWidth*2-1,1-tt/u.clientHeight*2),ye.setFromCamera(oe,d);let at=ye.ray.origin,ut=ye.ray.direction;if(ut.y>-.02)return null;let vt=0,Mt=0;for(let Vt=0;Vt<4;Vt++)Mt=(vt-at.y)/ut.y,vt=Math.max(0,mt(at.x+ut.x*Mt,at.z+ut.z*Mt));return[at.x+ut.x*Mt,at.z+ut.z*Mt]},Ce=Y=>{if(yt.has(Y.pointerId)){if(yt.delete(Y.pointerId),yt.size||(J=0),ji&&Y.type==="pointerup"&&$s<7&&!yt.size){let tt=u.getBoundingClientRect(),at=Y.clientX-tt.left,ut=Y.clientY-tt.top,vt=null;if(me){let Mt=re(me.x,me.y+3.5,me.z),Vt=re(me.x+4*Math.cos(Rt.a),me.y+3.5,me.z-4*Math.sin(Rt.a));Math.hypot(at-Mt[0],(ut-Mt[1])*.8)<Math.max(26,Math.hypot(Vt[0]-Mt[0],Vt[1]-Mt[1]))&&(vt=me.key)}if(!vt){let Mt=fe(at,ut);if(Mt){let[Vt,ae]=Zt(...Mt);t.inW(Vt,ae)&&(vt=t.id(Vt,ae))}}vt&&a(vt)}yt.size&&($s=99)}};u.addEventListener("pointerup",Ce),u.addEventListener("pointercancel",Ce),u.addEventListener("wheel",Y=>{ji&&(Rt.td*=Math.exp(Y.deltaY*.0012),Wn())},{passive:!0});let Ie=()=>{let Y=u.clientWidth,tt=u.clientHeight;!Y||!tt||(d.aspect=Y/tt,d.fov=Y<tt?34:28,d.updateProjectionMatrix())};new ResizeObserver(()=>ji&&Ie()).observe(u),Ie();let Ge=()=>{let Y=pe.night.value,tt=new Yt("#c9dde6").lerp(new Yt("#142240"),Y);h.background.copy(tt),h.fog.color.copy(tt),Bn.fg.value.copy(tt),f.WU.fg.value.copy(tt),f.WU.w0.value.set("#1f7a9c"),f.WU.w1.value.set("#5cc0c8"),g.color.set("#fff0d2").lerp(new Yt("#a3b8ee"),Y),g.intensity=3.1*(1-Y)+1.7*Y,y.intensity=1.75*(1-Y)+1.35*Y,y.color.set("#d2e8ff").lerp(new Yt("#5a76c8"),Y),y.groundColor.set("#a09a62").lerp(new Yt("#28305a"),Y),b.intensity=.45*(1-Y)+.05*Y},Me=-1,Fe=0,bn=0,cn=0,ln=0,ti=0,_e=new Ne,ci=new gn,en=Ki(0,1,0),Rs=Ki(1,1,1),ei=Ki(0,0,0),Qs=(Y,tt)=>{let at=Math.hypot(Y-Rt.x,tt-Rt.z),ut=Rt.d*.75+12;return at>ut?0:(1-(at/ut)**2)*Je(1.25-Rt.d/170,.25,1)};function os(Y,tt,at){let ut=c?c():0;if(Math.abs(ut-pe.night.value)>.002&&(pe.night.value+=(ut-pe.night.value)*Math.min(1,Y*2.2)),Math.abs(Me-pe.night.value)>.004&&(Me=pe.night.value,Ge()),fn.uT.value=at,fn.uN.value=pe.night.value,C){C.t+=Y/C.s;let jt=Math.min(1,C.t),Ve=jt*jt*(3-2*jt);Rt.tx=Rt.x=rs(C.x0,C.x1,Ve),Rt.tz=Rt.z=rs(C.z0,C.z1,Ve),jt>=1&&(C=null)}else yt.size||(Rt.tx+=Js,Rt.tz+=Cs,Js*=.92,Cs*=.92);Wn();let vt=1-Math.exp(-Y*10);for(let jt of["x","z","d","a","p"])Rt[jt]+=(Rt["t"+jt]-Rt[jt])*vt;let Mt=rs(1.12,.78,_n(120,30,Rt.d)),Vt=pi(),ae=Math.cos(Vt)*Rt.d,ce=Math.max(0,mt(Rt.x,Rt.z))*.5+.6;d.position.set(Rt.x+Math.sin(Rt.a)*ae,ce+Math.sin(Vt)*Rt.d,Rt.z+Math.cos(Rt.a)*ae),d.lookAt(Rt.x,ce,Rt.z);let we=Math.max(2.5,Rt.d*.12);Math.abs(d.near/we-1)>.05&&(d.near=we,d.updateProjectionMatrix()),d.updateMatrixWorld(),h.fog.near=90+Rt.d*1.55,h.fog.far=520+Rt.d*3.6,Bn.uF.value.set(h.fog.near,h.fog.far),Pt.kare(d);let Ae=_n(170,700,Rt.d);Bn.uB.value=1+.3*Ae;for(let jt of Xt)jt.m.geometry.instanceCount=Math.ceil(jt.n*(1-.5*Ae));let Se=Math.min(3,Math.max(0,Rt.d-90)*.006);for(let jt of St)jt.position.y=Se;ft.position.y=Se;for(let jt of Ot.values())jt.ser.position.y=Se;be.value=Math.max(0,Rt.d/130-.8),g.shadow.intensity=1-_n(150,205,Rt.d),q.kare(Rt.a,Vt,pe.night.value),(Fe-=Y)<0&&(Fe=.35,Ct(),W(),tn(),Ei(),F(),rt()),_t(0);for(let jt in bt)bt[jt].bas();let xe={},ve=Date.now(),he=0;for(let jt of Ot.values()){let Ve=Je((ve-jt.m.dep)/Math.max(1,jt.m.arr-jt.m.dep),0,1),sn=rs(jt.y.bas,jt.y.son,Ve);jt.ser.material.uniforms.uB.value=sn;let In=jt.y.at(sn);if(jt.px=In[0],jt.pz=In[1],!(Math.abs(In[0]-Rt.x)+Math.abs(In[1]-Rt.z)>Rt.d*1.3+30||Rt.d>340)){he=Math.max(he,Qs(In[0],In[1])*(jt.me?.5:.35));for(let wn of jt.L){let[Wr,tr,Xr]=jt.y.at(sn-wn.b),qr=Wr+Math.cos(Xr)*wn.w,Yr=tr-Math.sin(Xr)*wn.w,Hu=mt(qr,Yr);wn.a==null&&(wn.a=Xr);let Bo=Xr-wn.a;if(Bo=Math.atan2(Math.sin(Bo),Math.cos(Bo)),wn.a+=Bo*Math.min(1,Y*5),wn.t+=Y,wn.tp[0]==="*"){let Go=wn.tp.slice(1),Xu=ee(Go);Xu.material=Ee;let qu=xe[Go]=xe[Go]||0;qu<40&&(Xu.setMatrixAt(qu,_e.compose(ei.set(qr,Hu,Yr),ci.setFromAxisAngle(en,wn.a),Rs.setScalar(.8))),xe[Go]++);continue}let Wu=te(wn.tr,wn.tp);Wu&&Wu.ekle(qr,Hu,Yr,wn.a,wn.s,"yur",wn.t*1.1,"yur",0,0,[wn.c.r,wn.c.g,wn.c.b],0)}if(Math.random()<Y*5){let wn=jt.L[Math.random()*jt.L.length|0],[Wr,tr]=jt.y.at(sn-wn.b);Hn.at(Wr+Ni(.6),mt(Wr,tr)+.2,tr+Ni(.6),Ni(.4),.5,Ni(.4),.4,1.4,1.3,z(Wr,tr)[4]>.5?Oe.kar:Oe.toz,.28,0,0,1)}}}for(let jt in Bt)Bt[jt].count=xe[jt]||0,xe[jt]&&(Bt[jt].instanceMatrix.needsUpdate=!0);for(let jt in bt)bt[jt].son();for(let jt=xn.length-1;jt>=0;jt--){let Ve=xn[jt];if(Ve.t+=Y,Ve.t>4){xn.splice(jt,1);continue}if(Math.random()<Y*40){let sn=Math.random()*zr,In=4+Math.random()*3;Hn.at(Ve.x+Math.sin(sn)*In,.8,Ve.z+Math.cos(sn)*In,Ni(2),1.5,Ni(2),.8,2.6,1,Math.random()<.3?Oe.ates:Oe.toz,.5,Math.random()<.3?.7:0,0,1.5)}Math.random()<Y*5&&Qn.cal("kilic"+(Math.random()*3|0),Qs(Ve.x,Ve.z)*.5)}if(me&&me.K){let jt=me.K,Ve=jt.sure(me.k),sn=me.t/Ve;me.t+=Y,me.t0+=Y,me.bl=Math.max(0,me.bl-Y/.28);let In=me.t/Ve;me.k==="ulu"&&In>.12&&sn<=.12&&Qn.cal("kuk"+me.ty,Qs(me.x,me.z)*.8);let Ci=wn=>{me.k0=me.k,me.t0=me.t,me.bl=1,me.k=wn,me.t=0};me.k!=="dur"&&In>=1&&Ci("dur"),me.k==="dur"&&(me.next-=Y)<0&&(Ci(Math.random()<.55?"ulu":"sal"),me.next=7+Math.random()*8),jt.bas(),jt.ekle(me.x,me.y-(me.ty===4?.2:0),me.z,me.a,1.02,me.k,me.t,me.k0,me.t0,me.bl,null,0),jt.son()}for(let jt of Ft.values())for(let[Ve,sn,In]of jt.sp)Ve.rotateOnAxis(sn,In*Y);if((bn-=Y)<0){bn=.07;for(let jt of Ft.values())if(jt.ates.length&&Math.abs(jt.X-Rt.x)+Math.abs(jt.Z-Rt.z)<Rt.d*.9)for(let Ve of jt.ates.slice(0,3))Hn.at(jt.X+Ve[0]*jt.s+Ni(.1),jt.y+Ve[1]*jt.s,jt.Z+Ve[2]*jt.s+Ni(.1),Ni(.2),1.3,Ni(.2),.4*(Ve[3]||1),.1,.5,Oe.ates,.8,.85,-.5,.5)}let ge=z(Rt.x,Rt.z),le=ge[4],Re=ge[5];for(cn+=Y*(le>.5&&Rt.d<200?26:0);cn>1;){cn--;let jt=Rt.d*.42;Hn.at(Rt.x+Ni(jt),7+Math.random()*7,Rt.z+Ni(jt),1.2+Ni(.6),-3,.6,.18,.18,4,Oe.kar,.95,0,0,0)}if(Hn.kare(Y),(ln-=Y)<0){ln=.25;let jt=pe.night.value;Qn.dongu("d_ordu",he),Qn.dongu("d_ruzgar",Je(.1+le*.35+Re*.18+(Rt.d-90)*.002,.05,.5)),Qn.dongu("d_kus",(1-le)*(1-Re*.7)*(1-jt)*.3),Qn.dongu("d_gece",(1-le)*jt*.3)}let Ue=Je(Rt.d*.62,24,100),Xe=Ue*2/M*4,Rn=Math.round(Rt.x/Xe)*Xe,ni=Math.round(Rt.z/Xe)*Xe,hn=g.shadow.camera;Math.abs(hn.right-Ue)>2&&(hn.left=-Ue,hn.right=Ue,hn.top=Ue,hn.bottom=-Ue,hn.near=10,hn.far=260,hn.updateProjectionMatrix()),g.target.position.set(Rn,0,ni),g.position.set(Rn,0,ni).addScaledVector(Fu,130),Mn.uSD.value.copy(Fu).transformDirection(d.matrixWorldInverse),fn.uSD.value.copy(Mn.uSD.value),l.render(h,d),ti=tt}let cs=0,Ke={TUM:wt,AZ:Pt,egim:pi,kare:os,C:Rt,scr:re,lim:Wn,secim:st,altigen:Zt,yer:L,zem:mt,MV:Ot,YP:Ft,sc:h,cam:d,isik:Ge,toz:Hn,merkez:()=>Zt(Rt.x,Rt.z),bosss:()=>me,git(Y,tt,at=1){let[ut,vt]=t.xy(Y);if(Js=Cs=0,C=null,Rt.tx=Dn(ut,vt),Rt.tz=Un(vt)+1,tt&&(Rt.td=tt),Wn(),at)for(let Mt of["x","z","d"])Rt[Mt]=Rt["t"+Mt]},suz(Y,tt){C={x0:Rt.x,z0:Rt.z,x1:Y,z1:tt,t:0,s:.75}},goster(Y){ji=Y,yt.clear(),Js=Cs=0,Y?(cs=pe.snow.value,pe.snow.value=0,l.shadowMap.autoUpdate=!0,Me=-1,Fe=0,Ie(),n.alt(Ke)):(pe.snow.value=cs,Bn.uF.value.set(170,460),Bn.uB.value=1,Qn.dongu("d_ordu",0),n.alt(null))},hazirla(Y){return _t(Y)}};return Ke}var Kl=class extends Mi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new rr;t.deleteAttribute("uv");let e=new ar({side:hi}),i=new ar,s=new ys(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Te(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Vn(t,i,6),o=new ii;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Te(t,Fa(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Te(t,Fa(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let f=new Te(t,Fa(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let u=new Te(t,Fa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let h=new Te(t,Fa(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Te(t,Fa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Fa(n){return new dn({color:0,emissive:16777215,emissiveIntensity:n})}var _p={},zu=(n,t)=>_p[n]||=Xi(n+".bin?v="+t).catch(e=>{throw delete _p[n],e}),Mp={},bp=(n,t)=>Mp[n]||=new Promise((e,i)=>{let s=new Image;s.onload=()=>{let r=new Zn(s);r.colorSpace=ri,r.flipY=!1,r.anisotropy=4,r.premultiplyAlpha=!1,r.needsUpdate=!0,e(r)},s.onerror=()=>{delete Mp[n],i(new Error("doku "+n))},s.src=n+".webp?v="+t}),Qx=null,jl=n=>Qx||=new wa(n).fromScene(new Kl,.03).texture,Ou=["#33456f","#1f8f88","#3f7f34","#b5371a","#4f9cc4","#b8892a","#8c2a20","#5c49b8","#6a9f22","#5c2a86"].map(n=>new Yt(n)),tv=["#7fb4ff","#58ffe6","#8dff6a","#ff7a2a","#9fe6ff","#ffd257","#ff5a3a","#b79cff","#c8ff4a","#d07aff"],Br=class{constructor(t,e,i){this.sc=t,this.v=e,this.ad=i,this.P={},this.hazir=0,this.kl="dur",this.t=0,this.b=0,this.key=null,this.R=new Fn,t.add(this.R),this.cag=0}parca(t,e,i){let s={...t,tb:e.tb,nb:e.H.nb,fr:e.H.fr,H:{...t.H,clip:e.H.clip}},r=new wi(s,{max:1,g:1,...i});return this.R.add(r.mesh),r}async giy(t){let e=t||[],i=e.slice(0,7).join();if(i===this.key)return;this.key=i;let s=++this.cag,r=this.v,a=this.ad,o=M=>e[M]?+e[M][1]-1:-1,c=M=>e[M]&&e[M][2]!=null?+e[M][2]:-1,l=e[0]&&e[0][0]==="y",f=o(3)>=0&&!l,u="gan"+(l?"y":f?"i":"n"),h=[["g"+a,"g"]];e[0]&&h.push(["g"+e[0][0]+o(0),0]),o(1)>=0&&h.push(["gh"+a+o(1),1]),o(2)>=0&&h.push(["ga"+a+o(2),2]),f&&h.push(["gs"+o(3),3]),o(4)>=0&&h.push(["gt"+a+o(4),4]),o(5)>=0&&h.push(["gm"+a+o(5),5]);let d=o(6)>=0?zu("ec"+[2,0,0,0][o(6)],r):null,[p,x,...m]=await Promise.all([zu(u,r),bp("g"+a,r),...h.map(([M])=>zu(M,r).catch(w=>(console.warn(M,w),null)))]),g=d&&await d.catch(()=>null),y={};if(await Promise.all(m.map(async(M,w)=>{M&&M.H.tx&&(y[w]=await bp(M.H.tx,r))})),s!==this.cag)return;let b=[];m.forEach((M,w)=>{if(!M)return;let[S,v]=h[w];if(v==="g"){let T=M.H.gr,R=o(1)>=0;for(let I in T){if(I==="sac"&&R||I==="sacm"&&!R||I==="ciz"&&o(4)>=0)continue;let N=this.parca(M,p,{tU:x,ar:T[I]});N.set=Math.max(c(2),-1),b.push(N)}}else{let T=this.parca(M,p,{tU:y[w]||(v===4?x:null),gl:c(v)<0?"#ffb347":tv[c(v)]});T.set=c(v),b.push(T)}});for(let M of this.L||[])this.R.remove(M.mesh),M.mesh.geometry.dispose(),M.mesh.material.dispose();this.L=b,this.at&&(this.R.remove(this.at.mesh),this.at=null),g&&(this.at=new wi(g,{max:1,boya:1,kb:.012,ts:Ys}),this.at.set=c(6),this.R.add(this.at.mesh)),this.H=p.H,this.hazir=1}oyna(t){!this.H||!this.H.clip[t]||(this.k0=this.kl,this.t0=this.t,this.kl=t,this.t=0,this.b=1)}sure(t){return this.H.clip[t][2]}ciz(t,e,i,s,r,a,o,c=0){if(!this.hazir)return!1;this.t+=t,this.kl!=="dur"&&!this.H.clip[this.kl][3]&&this.kl!=="ol"&&this.t>this.sure(this.kl)&&this.oyna("dur"),this.b=Math.max(0,this.b-t/.22);for(let l of this.L){let f=l.set>=0?Ou[l.set]:o;l.bas(),l.ekle(e,i,s,r,a,this.kl,this.t,this.k0||"dur",this.t0||0,this.b,[f.r,f.g,f.b],c),l.son()}if(this.at){let l=this.at.set>=0?Ou[this.at.set]:o;this.at.bas(),this.at.ekle(e+this.ax*a,i,s+this.az*a,r+(this.aa||0),a*.86,"dur",this.t+1,"dur",0,0,[l.r,l.g,l.b],0),this.at.son()}return!0}cizA(t,e,i,s,r,a,o,c,l,f,u){if(!this.hazir)return!1;let h=this.H.clip;h[a]||(a="dur"),h[c]||(c=a);for(let d of this.L){let p=d.set>=0?Ou[d.set]:u;d.bas(),d.ekle(t,e,i,s,r,a,o,c,l,f,[p.r,p.g,p.b],0),d.son()}return this.at&&(this.at.mesh.visible=!1),!0}sakla(){for(let t of this.L||[])t.mesh.visible=!1;this.at&&(this.at.mesh.visible=!1)}ax=.72;az=-.95;aa=.5;goster(t){this.R.visible=t}},Fo={"0m":["b20","h20","a30","s20","t20","m10"],"0f":["k20",null,"a20","s30","t30","m20"],"1m":["k35",null,"a35",null,"t35","m15"],"1f":["y31",null,"a21",null,"t21","m31"],"2m":["b22",null,"a12","s22","t12","m22"],"2f":["y22",null,"a32",null,"t22","m32"]},zo=n=>{let t=window.G,e=t&&t.hero&&t.hero(),i=e&&t.P&&t.P[t.uid];return e&&i&&n===i.tr+"mf"[e.g]?e.eq||[]:Fo[n]};var Tp=(n,t,e)=>new et(n,t,e),Bu=6.28318,js=(n,t,e)=>n+(t-n)*e,Gr=n=>(n=Je(n,0,1),n*n*(3-2*n)),We=(n=1)=>(Math.random()-.5)*2*n,wp=Tp(-40,78,46).normalize(),ev=Qe("#b03226"),Sp=[{a:[1,0,0,0],t:["cam","cam","hus","ikiz"],k:1,f:"#cfe0ec"},{a:[0,1,0,0],t:["hurma","palm","akasya","yuka"],k:0,f:"#ecd9b0"},{a:[0,0,0,.6],t:["mese","cam","akhus","ulu"],k:0,f:"#c5dfe0"},{a:[0,0,0,.9],t:["uvez","mese","kuru","uvez"],k:0,f:"#d8c8b0"},{a:[0,0,1,0],t:["kuru","kuru"],k:0,f:"#6a4a40"},{a:[0,0,0,1],t:["ulu","mese","sogut","cam"],k:0,f:"#a9c8a8"},{a:[1,0,0,0],t:["kuru","cam","hus"],k:1,f:"#bcd8ee"},{a:[0,1,0,0],t:["akasya","kuru","yuka"],k:0,f:"#eccf96"},{a:[0,.75,0,.3],t:["palm","hurma","palm"],k:0,f:"#a8d4dc",su:1}];async function Ap(n,{E:t,q:e=1,v:i="0"}){await Vs("canli.webp?v="+i);let{re:s,ic:r}=n,a=new Mi,o=new Pn(34,.5,1,260);a.background=new Yt("#a9d3ee"),a.fog=new gs("#c5dfeb",60,170);let c=new xi("#fff0d0",3.1),l=new Gi("#cfe6ff","#a08c5c",1.7),f=new xi("#ffd9a8",.7),u=new ys("#ff8a3a",0,26,1.6);c.castShadow=!0,c.shadow.mapSize.set(e?2048:1024,e?2048:1024),Object.assign(c.shadow.camera,{left:-17,right:17,top:24,bottom:-24,near:10,far:150}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,c.position.copy(wp).multiplyScalar(80),f.position.set(30,26,-50),a.add(c,c.target,l,f,u);let h=document.createElement("canvas");h.width=h.height=256;let d=h.getContext("2d");d.fillStyle="#000",d.fillRect(0,0,256,256);let p=80,x=(B,_t,kt,ht,P)=>{d.save(),d.translate((B+p)*1.6,(_t+p)*1.6),d.scale(kt*1.6,ht*1.6);let Et=d.createRadialGradient(0,0,0,0,0,1);Et.addColorStop(0,`rgba(255,0,0,${P})`),Et.addColorStop(.6,`rgba(255,0,0,${P*.8})`),Et.addColorStop(1,"rgba(255,0,0,0)"),d.fillStyle=Et,d.beginPath(),d.arc(0,0,1,0,Bu),d.fill(),d.restore()};x(0,1,10,13,.75),x(0,26,5,26,.6),x(0,-20,5,20,.6);let m=new Bi(h);m.colorSpace=ri;let g=xp(m,p),y=(B,_t)=>{let kt=Math.hypot(B/11,(_t-2)/22);return _n(.9,1.7,kt)*((xr(B*.07+3,_t*.07)-.25)*7+_n(1.5,3.2,kt)*7*Es(B*.04,_t*.04+7))},b=Ai(new dn({vertexColors:!0,shadowSide:Ye}),"std",{value:0}),M=Ai(new dn({vertexColors:!0,shadowSide:Ye}),"std",{value:1}),w=new vr(a,r.smat,e?520:260),S={},v=null;function T(B){if(v&&a.remove(v.g),S[B]){v=S[B],a.add(v.g);return}let _t=Sp[B]||Sp[2],kt=new Fn,ht=new Tn(150,170,90,100).rotateX(-Math.PI/2).translate(0,0,-14),P=ht.attributes.position,Et=new Float32Array(P.count*4);for(let Ht=0;Ht<P.count;Ht++){let wt=P.getX(Ht),E=P.getZ(Ht),A=y(wt,E);_t.su&&(A-=_n(-17,-23,E)*5),P.setY(Ht,A);let q=B===4?_n(.35,.6,Es(wt*.09+5,E*.09))*_n(.8,1.2,Math.hypot(wt/9,(E-2)/18)):0;Et.set(B===4?[0,0,.2+q*.8,0]:_t.a,Ht*4)}ht.setAttribute("aw",new mn(Et,4)),ht.computeVertexNormals();let $=new Te(ht,g);if($.receiveShadow=!0,kt.add($),_t.su){let Ht=new Tn(150,80,40,24).rotateX(-Math.PI/2).translate(0,-.42,-58),wt=Ht.attributes.position,E=new Float32Array(wt.count);for(let q=0;q<wt.count;q++)E[q]=-.42-(y(wt.getX(q),wt.getZ(q))-_n(-17,-23,wt.getZ(q))*5);Ht.setAttribute("dp",new mn(E,1));let A=new Te(Ht,r.wm);A.renderOrder=1,kt.add(A)}let Ft=bi(B*77+5),Lt=[],Kt=[];for(let Ht=0;Ht<260;Ht++){let wt=(Ft()-.5)*110,E=-72+Ft()*104,A=_t.t[Math.floor(Ft()*_t.t.length)],q=Ft(),Ct=Ft();Math.hypot(wt/11.5,(E-2)/23)<1.02||Math.abs(wt)<6&&E<0||Ft()>(_t.a[1]>.5?.25:.62)||_t.su&&E<-14||E>22&&Math.abs(wt)<20||Lt.push([A,wt,y(wt,E)-.1,E,Xs[A][2]*(.75+q*.4),Ct<.5?1:-1,.85+Ct*.2,_t.k])}Lt.length&&kt.add(qs(Lt));for(let Ht=0;Ht<9;Ht++){let wt=Ft()<.5?-1:1,E=wt*(10+Ft()*9),A=-24+Ft()*44;_t.su&&A<-15||Kt.push(...Dr(_t.k?["yigin","buz","kayalar"][Ht%3]:["kayalar","kutukler","kayalar"][Ht%3],E,0,A,.9+Ft()*.7,Ft,y))}for(let Ht of Ts(Kt,Ft,!0,_t.k?Ca:Ra))kt.add(Ht);v=S[B]={g:kt,Y:_t,n:B},a.add(kt)}let R=[];a.environment=jl(s),a.environmentIntensity=.5;let I={},N=null,G=(B,_t,kt,ht)=>{if(N&&(a.remove(N),N=null),!_t&&!ht)return;let P=ht?"k"+B:B+"_"+_t,Et=I[P]||=(()=>{let Kt=ht?Uo(B===1?1:0):Do(B,_t);return{d:Kt.done(),s:(Kt.subs||[]).map(wt=>[wt.g.done(),wt.m])}})(),$=new Fn,Ft=new Te(Et.d,kt?M:b);Ft.castShadow=Ft.receiveShadow=!0,$.add(Ft);for(let[Kt,Ht]of Et.s){let wt=new Te(Kt,kt?M:b);wt.applyMatrix4(Ht),wt.castShadow=!0,$.add(wt)}let Lt=ht?1.9:1.75;$.scale.setScalar(Lt),$.position.set(0,0,ht?-26:-37.5),a.add($),N=$},z={},X={},Z={},dt=(B,_t)=>z[B]?z[B]:(X[B]||(X[B]=Xi(B+".bin?v="+i).then(kt=>{let ht=z[B]=new wi(kt,{max:90,boya:1,kb:.012,ts:Ys,..._t});a.add(ht.mesh)}).catch(kt=>{console.error(kt),setTimeout(()=>delete X[B],4e3)})),null),U=r.smat("varying vec2 vU; void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; void main(){ float r=length(vU); float a=smoothstep(.98,.9,r)*smoothstep(.66,.88,r); float b=smoothstep(.95,.2,r)*.25; float k=.7+.3*sin(atan(vU.y,vU.x)*8.+uT*2.); gl_FragColor=vec4(1.,.82,.36,a*k*.95+b);
#include <colorspace_fragment>
}`,{uT:pe.time},{depthWrite:!1}),nt=[0,1].map(()=>{let B=new Te(new Tn(3.4,3.4).rotateX(-Math.PI/2),U);return B.renderOrder=3,B.visible=!1,a.add(B),B}),it=new no(.025,.025,.95,5).rotateX(Math.PI/2),pt=new Vn(it,new ma({color:"#e9d6a8"}),90);pt.frustumCulled=!1,pt.count=0,a.add(pt);let Ut=new Vn(new Tr(.42,1),new dn({color:"#7a7670"}),12);Ut.castShadow=!0,Ut.frustumCulled=!1,Ut.count=0,a.add(Ut);let rt=[],Pt=[],L=new ii,mt={},ct=B=>mt[B]||=(()=>{let _t=new Vn(No(B),Ai(new dn({vertexColors:!0}),"inst",{value:0}),6);return _t.castShadow=!0,_t.frustumCulled=!1,_t.count=0,a.add(_t),_t})(),At=["inf","arc","cav","eli","cav","ram","cat","eli","koy"],D=["hyaban","hkurt","hayi","bos1"],_=null;function K(B){let _t=B.bs,kt=bi(Math.floor(B.r.t%99991)+3);T(_t?4+_t.ty:Math.min(3,B.sc));let ht=!_t&&!B.oasis&&B.r.k!=="adv";G(B.R.d&&B.R.d.tr<3?B.R.d.tr:0,ht&&B.wall?B.wall<6?6:B.wall<12?11:17:0,v.Y.k,ht&&!B.wall),_={B,U:[],bt:0,bk:"dur",bk0:"dur",bt0:0,bbl:0,son:0,cz:0};for(let P of[0,1]){let Et=B.U.filter(E=>E.side===P),$=E=>E.hero?0:E.i===3?1:E.i===0?2:E.i===7?3:E.i===2?4:5,Ft=Et.filter(E=>![1,5,6].includes(E.i)).sort((E,A)=>$(E)-$(A)),Lt=Et.filter(E=>E.i===1),Kt=Et.filter(E=>E.i===5||E.i===6),Ht=P?-1:1,wt=[0,-2.5,2.5,-4.9,4.9];Ft.forEach((E,A)=>{let q=Math.floor(A/5),Ct=A%5;E.X=_t?[0,-2.7,2.7,-5,5][Ct]*(q?.9:1)+(q?1.1:0):wt[Ct]+(q%2?1.2:0),E.Z=_t?(q?6.4:[3.4,2.9,2.9,.7,.7][Ct])+(q>1?3:0):Ht*(2+q*2.7)}),Lt.forEach((E,A)=>{let q=A%5;E.X=wt[q]*.92,E.Z=(_t?9.4:Ht*7.6)+(P?-1:1)*Math.floor(A/5)*2}),Kt.forEach((E,A)=>{E.X=E.i===5?A%2?1.6:-1.6:(A%2?1:-1)*(3+Math.floor(A/2)*2),E.Z=E.i===5&&!P?4.5:_t?12.6:Ht*11.2});for(let E of Et){let A=E.hero||E.i>4?1:E.tr>2?E.i>1?1:2:E.i===2||E.i===4?2:e?4:3;for(let q=0;q<A;q++){let Ct=A===1?0:A===2?(q?.75:-.75)*(E.i===2?1:.8):(q%2-.5)*1.15,St=A<3?0:((q>>1)-.5)*1.2*Ht;_.U.push({u:E,dx:Ct+(kt()-.5)*.22,dz:St+(kt()-.5)*.22,f:kt(),td:E.td?E.td+kt()*.9:0,h:kt(),a:P?0:Math.PI,s:(E.hero?1.22:.96+kt()*.08)*1.02,n:q})}}}_.isi=B.L?B.L.n:0,rt.length=Pt.length=0}let H=Tp(0,0,0),O=(B,_t,kt,ht,P)=>(H.set(B,_t,kt).project(o),[(H.x*.5+.5)*ht,(-H.y*.5+.5)*P]);function Q(B,_t,kt){let ht=new Yt(_t.f).lerp(new Yt("#142240"),B);a.background.copy(ht),a.fog.color.copy(ht),Bn.fg.value.copy(ht),r.WU.fg.value.copy(ht),c.color.set(kt?"#ffc79a":"#fff0d2").lerp(new Yt("#7fa4ff"),B),c.intensity=3.1*(1-B)+1.6*B,l.intensity=1.7*(1-B)+1.3*B,l.color.set("#d2e8ff").lerp(new Yt("#5a76c8"),B),l.groundColor.set(kt?"#c0522a":"#a09a62").lerp(new Yt("#28305a"),B),pe.night.value=B,fn.uN.value=B}let lt=null,Nt=0,zt=(B,_t,kt)=>{if(!lt||!_)return;let{B:ht,W:P,H:Et}=lt,$=ht.T,Ft=ht.tC,Lt=ht.tE,Kt=ht.bs;B=$<Nt?0:Math.min(.1,$-Nt),Nt=$,fn.uT.value=kt,Math.abs((_.nn??-1)-_.isi)>.001&&(_.nn=_.isi,Q(_.isi,v.Y,v.n===4));let Ht=P/Et,wt=Gr($/2.8),E=(Kt?41:39)*(Ht<.62?.56/Math.max(.42,Ht):1)*(Ht>.9?.74:1),A=js(E*1.5,E,wt),q=js(.5,0,wt)+.16*Math.sin($*.21),Ct=js(.42,Kt?.62:.74,wt),St=Kt?1.2:.4,Wt=Kt?2.6:.6,qt=ht.shake*.022;o.aspect=Ht,o.updateProjectionMatrix(),o.position.set(Math.sin(q)*Math.cos(Ct)*A+We(qt),Wt+Math.sin(Ct)*A+We(qt),St+Math.cos(q)*Math.cos(Ct)*A),o.lookAt(We(qt)*.5,Wt,St),o.updateMatrixWorld(),Mn.uSD.value.copy(wp).transformDirection(o.matrixWorldInverse),fn.uSD.value.copy(Mn.uSD.value);for(let V in z)z[V].bas();let It={ram:0,cat:0},F=0,ot={};for(let V of _.U){let st=V.u,Dt=st.side?-1:1,ne=.15+(st.d0||0)*.7,bt=Je(($-ne)/(Ft-.3-ne),0,1),Qt=Kt?!!Kt.dead:st.side===(ht.R.win?0:1),te=st.side?ht.oasis?9:17:21,Bt=st.X+V.dx,ee=st.Z+V.dz+Dt*te*(1-(bt*(2-bt)*.4+bt*.6)),Ee=bt<1?bt<.75?"kos":"yur":"haz",Ot=$+V.f*3,se=st.side?0:Math.PI,ie=0;if(Kt&&bt>=1&&(se=Math.atan2(-Bt,-5.5-ee)),$>=Ft-.15&&$<Lt&&!(V.td&&$>V.td)){let Rt=$-Ft;if(ht.none)ee-=Dt*Gr(Rt/ht.len)*14,Ee="yur";else if(st.i===1){let Si=(Rt+V.f*1.7+1.2)/1.7,Wn=Math.floor(Si);Ee="sal",Ot=(Si-Wn)*1.7,Wn!==V.j&&Si-Wn>.62&&(V.j=Wn,Gt(st,V,Bt,ee))}else if(st.i===5||st.i===6)Ee="dur";else{let Nn=Gr(Rt/.8),Si=Math.abs(st.Z)<3||Kt?0:Gr((Rt-1.2-V.f)/2);ee-=Dt*(Kt?.35:1.05*Nn+Si*1.9);let Wn=st.i===2?1.9:1.55,pi=(Rt+V.f*Wn)/Wn,ji=pi-Math.floor(pi);Ee="sal",Ot=ji*Wn,ee-=Dt*.28*Math.sin(ji*Bu)*.5,Math.random()<B*.55&&w.at(Bt+We(.4),1+Math.random()*.7,ee-Dt*.6,We(2),2+Math.random()*2,We(2),.12,.03,.35,Oe.altin,.95,.9,9,.5),Math.random()<B*.5&&w.at(Bt+We(.5),.2,ee,We(.6),.7,We(.6),.3,1.3,1,v.Y.k?Oe.kar:Oe.toz,.35,0,0,1)}}if($>=Lt&&!(V.td&&$>V.td)){let Rt=$-Lt;if(Qt){if(Ee=st.i===5||st.i===6?"dur":Math.floor(Rt/1.5+V.f*2)%2?"haz":"sal",Ot=Rt+V.f,ee=V.z??ee,Bt=V.x??Bt,!st.side&&ht.R.win&&!Kt&&Rt>.8){let Nn=Gr((Rt-.8)/4);ee-=Nn*9,Ee="kos",Ot=$+V.f}}else{let Nn=Math.max(0,Rt-V.f*.4);ee=(V.z??ee)+Dt*Nn*6,Bt=V.x??Bt,se=st.side?Math.PI:0,Ee="kos",Ot=$+V.f}}else V.td&&$>V.td||(V.x=Bt,V.z=ee);if(V.td&&$>V.td){let Rt=$-V.td;if(Bt=V.x??Bt,ee=V.z??ee,Ee="ol",Ot=Rt,ie=-Math.max(0,Rt-3.2)*.5,!V.du){V.du=1;for(let Nn=0;Nn<4;Nn++)w.at(Bt+We(.5),.2,ee+We(.5),We(1.2),.8,We(1.2),.4,1.5,.9,v.Y.k?Oe.kar:Oe.toz,.4,0,0,1.4)}if(ie<-.9)continue}if($<ne)continue;let be=se-V.a;be=Math.atan2(Math.sin(be),Math.cos(be)),V.a+=be*Math.min(1,B*7);let ue=y(Bt,ee)+ie;if(V.n===0){st.px=0;let Rt=O(Bt-V.dx,ue,ee-V.dz,P,Et);st.px=Rt[0],st.py=Rt[1],st.tag=st.hero&&!(st.td&&$>st.td)?(([Nn,Si])=>[Nn,Si])(O(Bt,ue+2.7,ee,P,Et)):null}if(st.i===5||st.i===6){let Rt=st.i===5?"ram":"cat",Nn=ct(Rt),Si=ht.st.some(pi=>pi.u===st&&$>pi.t-.1&&$<pi.t+.35)?.12:0;if(V.td&&$>V.td)continue;let Wn=It[Rt]++;if(Wn<6){let pi=ee;st.i===5&&$>Ft&&$<Lt&&(pi=4.5-Gr(($-Ft)/1.5)*1+.5*Math.sin($*4)),L.position.set(Bt,ue+.05,pi),L.rotation.set(-Si,st.side?0:Math.PI,0),L.scale.setScalar(1.15),L.updateMatrix(),Nn.setMatrixAt(Wn,L.matrix)}continue}bt<1&&Math.random()<B*1.6&&w.at(Bt+We(.4),ue+.15,ee,We(.5),.5,Dt*.8,.3,1.4,1.1,v.Y.k?Oe.kar:Oe.toz,.32,0,0,1);let He,tn=null,xn;st.hero?He=null:st.tr>2?(He=D[st.i],st.i===3&&(tn={...ss[1],boya:0})):He="u"+st.tr+At[st.i];let jn=st.hero?R[st.side]:dt(He,tn);if(!jn||st.hero&&!jn.hazir)continue;let me=st.side===(ht.mine||0);xn=st.tr>2?null:st.side===0&&ht.mine===0||st.side===1&&ht.mine===1?Or[st.tr]:ev;let Ei=st.hero?jn.H.clip:jn.M.H.clip;Ei[Ee]||(Ee="dur"),V.kl&&!Ei[V.kl]&&(V.kl=Ee);let Hn=(st.i===1&&Ee==="sal",1);if(V.kl!==Ee&&(V.k0=V.kl,V.t0=V.tt,V.bl=V.kl?1:0,V.kl=Ee),V.tt=Ot,V.bl=Math.max(0,(V.bl||0)-B/.16),st.hero?jn.cizA(Bt,ue,ee,V.a,V.s,Ee,Ot,V.k0||Ee,V.t0||0,V.bl,xn):jn.ekle(Bt,ue,ee,V.a,V.s*(He==="bos1"?.3:1),Ee,Ot*Hn,V.k0||Ee,V.t0||0,V.bl,xn?[xn.r,xn.g,xn.b]:null,0),st.hero&&F<2&&!(V.td&&$>V.td)){let Rt=nt[F++];Rt.visible=!0,Rt.position.set(Bt,ue+.06,ee)}}for(let V=F;V<2;V++)nt[V].visible=!1;for(let V in mt)mt[V].count=Math.min(6,It[V]||0),mt[V].instanceMatrix.needsUpdate=!0;let Tt=0;if(Kt){let V=dt("bos"+Kt.ty,{max:1,boya:0,...ss[Kt.ty]}),st=-5.5,Dt=Gr(($-.2)/1.9);if(V){let ne=ee=>V.sure(ee),bt=ee=>{V.M.H.clip[ee]||(ee=ee==="ol"?"vur":"dur"),_.bk0=_.bk,_.bt0=_.bt,_.bbl=1,_.bk=ee,_.bt=0};if(_.bt+=B,_.bt0+=B,_.bbl=Math.max(0,_.bbl-B/.25),_.bt===0&&!_.g&&bt("yur"),!_.g&&$>.1&&(_.g=1,bt("yur")),_.g===1&&$>1.9&&(_.g=2,bt("ulu")),ht.lt&&_.lt!==ht.lt&&(_.lt=ht.lt,bt("sal"),_.vz=$+.55),_.vz&&$>_.vz){_.vz=0;for(let ee=0;ee<34;ee++){let Ee=Math.random()*Bu,Ot=1+Math.random()*3;w.at(Math.sin(Ee)*Ot,.3,st+6+Math.cos(Ee)*Ot,Math.sin(Ee)*7,2+Math.random()*3,Math.cos(Ee)*7,.7,2.4,.9,[Oe.ates,Oe.yesil,Oe.buz,Oe.zehir,Oe.su][Kt.ty],.7,Kt.ty===3?.2:.75,3,2.4)}}Kt.dead&&$>Lt-.5&&!_.ol&&(_.ol=1,bt("ol")),!_.ol&&["sal","ulu","vur"].includes(_.bk)&&_.bt>ne(_.bk)&&bt("dur"),!_.ol&&$>Lt+.3&&!_.s&&(_.s=1,bt("ulu")),_.bk==="yur"&&$>2.1&&bt("dur");let Qt=st-16*(1-Dt);V.ekle(0,y(0,Qt),Qt,0,1.12,_.bk,_.bt,_.bk0,_.bt0,_.bbl,null,ht.hf?ht.hf*.13:0);let te=O(0,0,Qt,P,Et),Bt=O(0,9.5,Qt,P,Et);ht.bx=te[0]/P,ht.bh=te[1]-Bt[1],Tt=te[1]}}for(let V in z)z[V].son();if(ht.wd&&$>ht.wd){for(let V of[-3.2,0,3.2])Math.random()<B*16&&(w.at(V+We(1),1+Math.random()*4,-15.5+We(.8),We(.4),2.6,We(.4),1.5,.3,.8,Oe.ates,.85,.9,-.5,.4),w.at(V+We(1),4,-15.5,We(.6)+.5,2.4,We(.4),1.2,3.4,2.2,Oe.duman,.45,0,0,.3));u.position.set(0,4,-14),u.intensity=60+20*Math.sin(kt*13)}else u.position.set(0,3,0),u.intensity=_.isi*26;if(_.isi>.4&&Math.random()<B*6)for(let V of[-7.6,7.6])w.at(V,1.5,2+We(9),We(.2),1.4,We(.2),.5,.1,.7,Oe.ates,.8,.9,0,.4);v.Y.k&&Math.random()<B*40&&w.at(We(14),9+Math.random()*6,We(20),1.2,-3,.5,.16,.16,4,Oe.kar,.95,0,0,0),v.n===4&&Math.random()<B*22&&w.at(We(14),.3,We(18),We(.6),1.8,We(.6),.12,.03,2.6,Oe.ates,.95,.95,0,.2);let k=0;for(let V=rt.length-1;V>=0;V--){let st=rt[V];if(st.t+=B/.62,st.t>=1||B===0&&$<.2){rt.splice(V,1);continue}let Dt=ne=>[js(st.a[0],st.b[0],ne),js(st.a[1],st.b[1],ne)+Math.sin(ne*Math.PI)*3.6,js(st.a[2],st.b[2],ne)];k<90&&(L.position.set(...Dt(st.t)),L.scale.setScalar(1),L.lookAt(...Dt(Math.min(1,st.t+.04))),L.updateMatrix(),pt.setMatrixAt(k++,L.matrix),_.isi>.5&&Math.random()<B*40&&w.at(...Dt(st.t),0,.3,0,.2,.05,.3,Oe.ates,.9,.95,0,0))}pt.count=k,pt.instanceMatrix.needsUpdate=!0,k=0;for(let V of ht.st){if(!V.go||V.bit)continue;if(!V.v3){let te=V.u,Bt=_.U.filter(Ot=>Ot.u.side!==te.side&&!(Ot.td&&$>Ot.td)),ee=Bt[Math.floor(Math.random()*Bt.length)];V.v3={a:[te.X,1.8,te.Z],b:Kt?[We(1.5),4,-5.5]:te.side||!ht.wall||Math.random()<.5?[ee?ee.x||ee.u.X:0,.3,ee?ee.z||ee.u.Z:0]:[We(5),3,-15.5]};let Ee=O(...V.v3.b,P,Et);V.x=Ee[0]/P}let st=Je($-V.t,0,1),Dt=V.v3,ne=js(Dt.a[0],Dt.b[0],st),bt=js(Dt.a[1],Dt.b[1],st)+Math.sin(st*Math.PI)*8,Qt=js(Dt.a[2],Dt.b[2],st);if(st>=1){V.bit=1;for(let te=0;te<16;te++)w.at(ne+We(.8),bt+.2,Qt+We(.8),We(4),1.5+Math.random()*3,We(4),.5,2,.9,te%3?Oe.duman:Oe.ates,.6,te%3?0:.8,2,1.8);continue}k<12&&(L.position.set(ne,bt,Qt),L.rotation.set($*7,$*3,0),L.scale.setScalar(1),L.updateMatrix(),Ut.setMatrixAt(k++,L.matrix),w.at(ne,bt,Qt,0,.2,0,.35,.1,.4,_.isi>.5?Oe.ates:Oe.duman,.4,_.isi>.5?.8:0,0,0))}Ut.count=k,Ut.instanceMatrix.needsUpdate=!0,w.kare(B);let W=O(0,0,1,P,Et),ft=O(0,1.75,1,P,Et);ht.sz=Math.max(20,W[1]-ft[1]),ht.cx=.5,_.yb=Tt,_.ye=O(0,1,-5,P,Et)[1],_.ya=O(0,1,5.5,P,Et)[1],s.render(a,o)};function Gt(B,_t,kt,ht){let P=_.B,Et=P.bs&&!B.side?null:_.U.filter(Ft=>Ft.u.side!==B.side&&!(Ft.td&&P.T>Ft.td));if(Et&&!Et.length)return;let $=Et&&Et[Math.floor(Math.random()*Et.length)];rt.length<90&&rt.push({t:0,a:[kt,1.5,ht],b:$?[$.x??$.u.X,1,$.z??$.u.Z]:[We(1.6),2+Math.random()*4,-5.2]})}let Zt=0,Xt=null;return{kare:zt,sc:a,cam:o,get S(){return _},hazir:1,yukle(B){let _t=new Set(B.U.map(ht=>ht.hero?null:ht.tr>2?D[ht.i]:ht.i<5?"u"+ht.tr+At[ht.i]:null));_t.delete(null),_t.forEach(ht=>dt(ht,ht==="bos1"?{...ss[1],boya:0}:null)),B.bs&&dt("bos"+B.bs.ty,{max:1,boya:0,...ss[B.bs.ty]});let kt=[0,1].map(ht=>{let P=B.U.find(Ft=>Ft.hero&&Ft.side===ht),Et=P&&P.tr+"mf"[P.hero.g];if(R[ht]&&R[ht].ad!==Et&&(a.remove(R[ht].R),R[ht]=null),!P)return;let $=R[ht]||=new Br(a,i,Et);return $.giy(P.hero.eq||(ht===(B.mine||0)?zo(Et):Fo[Et])).then(()=>$.L.forEach((Ft,Lt)=>{Ft.mesh.castShadow=Lt<2})).catch(Ft=>console.warn(Ft))});return Promise.all([...Object.values(X),...kt])},ac(B,_t){Zt=1,Xt={n:pe.night.value,s:pe.snow.value},pe.snow.value=0,B.insertBefore(s.domElement,_t),s.shadowMap.autoUpdate=!0,_=null,n.size(),n.alt(this)},kapa(B){Zt&&(Zt=0,lt=null,_=null,B.insertBefore(s.domElement,B.firstChild),pe.night.value=Xt.n,pe.snow.value=Xt.s,n.alt(null),n.size())},ciz(B){let{B:_t,W:kt,H:ht,d:P,g:Et}=B;(!_||_.B!==_t)&&(K(_t),Nt=0),lt=B,n.kare(performance.now()),Et.setTransform(1,0,0,1,0,0),Et.clearRect(0,0,Et.canvas.width,Et.canvas.height),Et.setTransform(P,0,0,P,0,0);for(let $ of _t.fx)if($.k==="num"&&!$._){$._=1;let Ft=$.x>kt/2?1:0;$.x=kt*(.5+(Math.random()-.5)*.5),$.y=_t.bs?Ft?_.yb-_t.bh*.5:_.ya:Ft?_.ye:_.ya}_t.fx=_t.fx.filter($=>$.k==="num"),_t.ar.length=0,Et.textAlign="center",Et.lineJoin="round";for(let $ of _t.fx){let Ft=$.t/$.l;Et.globalAlpha=1-Ft*Ft,Et.font='700 21px "Roboto Condensed",sans-serif',Et.lineWidth=4,Et.strokeStyle="rgba(20,10,5,.85)",Et.strokeText($.s,$.x,$.y-Ft*46),Et.fillStyle=$.c,Et.fillText($.s,$.x,$.y-Ft*46)}Et.globalAlpha=1;for(let $ of _t.U)if($.tag&&_t.T<_t.tC+1.6){let Ft=$.hero.n.split(" ")[0];Et.globalAlpha=Je(_t.tC+1.6-_t.T,0,1),Et.font='700 15px "Roboto Condensed",sans-serif',Et.textAlign="center",Et.lineWidth=4,Et.lineJoin="round",Et.strokeStyle="rgba(20,10,5,.85)",Et.strokeText(Ft,$.tag[0],$.tag[1]),Et.fillStyle="#ffe08a",Et.fillText(Ft,$.tag[0],$.tag[1]),Et.globalAlpha=1}}}}var nv=[{w:"#6b4526",w2:"#8a5c34",y:["#e9e2d0","#35659c"],a:"#c9a04a"},{w:"#8a5a30",w2:"#b98a50",y:["#f3ead2","#2f9a96"],a:"#d8b25a"},{w:"#5d4a30",w2:"#7d6a44",y:["#e4ead0","#5f8a45"],a:"#a5814f"}];function Ep(n,t){let e=new An(n*7+t+5),i=nv[n],s=[2.5,4.3,6.4][t],r=[.72,1.15,1.65][t],a=[.5,.85,1.25][t],o=14,c=5;e.ao=0;let l=p=>{let x=p/o*2-1,m=Math.pow(Math.max(0,1-Math.pow(Math.abs(x),2.6)),.62),g=a*(.42+.95*Math.pow(Math.abs(x),2.6)*(x>0?1.25:1)),y=[];for(let b=0;b<=c;b++){let M=b/c,w=r*m*Math.pow(Math.sin(M*1.5708),.7),S=-a*.55*(1-.75*x*x*x*x)+(g+a*.55*(1-.75*x*x*x*x))*(1-Math.cos(M*1.5708));y.push([w,S,x*s])}return y},f=[];for(let p=0;p<=o;p++)f.push(l(p));e.with("ahsap",()=>{for(let p=0;p<o;p++)for(let x=0;x<c;x++){let m=x===c-1?i.a:x%2?i.w:i.w2,g=f[p][x],y=f[p+1][x],b=f[p+1][x+1],M=f[p][x+1],w=v=>[-v[0],v[1],v[2]],S="#3c2a1a";e.quad(g,M,b,y,e.j(m,.06)),e.quad(w(g),w(y),w(b),w(M),e.j(m,.06)),e.quad(g,y,b,M,S),e.quad(w(g),w(M),w(b),w(y),S)}for(let p=1;p<o-1;p++){let x=f[p][c-2],m=f[p+1][c-2],g=a*.22,y=x[0]*.92,b=m[0]*.92;e.quad([y,g,x[2]],[-y,g,x[2]],[-b,g,m[2]],[b,g,m[2]],e.j(i.w2,.08))}});let u=p=>f[Math.round((p/s+1)/2*o)][c][1];if(t)for(let p of[-1,1])for(let x=0;x<(t===1?4:7);x++){let m=(x-(t===1?1.5:3))*s*.19,g=f[Math.round((m/s+1)/2*o)][c];e.push(p*(g[0]+.04),g[1]-.04,m,p*Math.PI/2,1),e.cyl(0,0,0,.001,.001,.001,3,i.a),e.pop(),e.push(p*(g[0]+.05),g[1]-.06,m,0,1,0,-p*Math.PI/2),e.cyl(0,0,0,.27,.25,.05,12,x%2?i.y[1]:i.a,{cap:1}),e.cyl(0,.05,0,.09,.05,.05,8,"#c8ccd0",{cap:1}),e.pop()}let h=p=>{let x=f[p>0?o:0][c],m=Math.sign(p),g=[.6,1.1,1.7][t],y=[0,x[1]-.1,x[2]-m*.05],b=[.12,.17,.24][t];for(let M=1;M<=6;M++){let w=M/6,S=[0,x[1]-.1+g*Math.sin(w*1.9)*1.02,x[2]+m*g*(.5*w-.62*w*w*(m>0?.3:1.2))];e.beam(y,S,b*2*(1-w*.45),i.w,{n:7}),y=S}if(m>0&&n===0){e.box(0,y[1]-.1,y[2]+b*1.3,b*1.7,b*1.5,b*3.2,i.w2);for(let M of[-1,1])e.beam([M*b*.6,y[1]+b,y[2]],[M*b*1.2,y[1]+b*3,y[2]-b*1.6],b*.5,i.a,{n:5}),e.ball(M*b*.9,y[1]+b*.7,y[2]+b*1.6,b*.28,"#ffb03a",{d:0})}else m>0&&e.ball(0,y[1]+b*.6,y[2],b*1.5,i.a,{d:1,sy:1.1})};h(1),h(-1);let d=(p,x,m)=>{e.cyl(0,-.1,p,.06+t*.02,.045+t*.01,x,8,i.w),e.beam([-m,x*.9,p+.05],[m,x*.9,p+.05],.09,i.w2,{n:6}),n!==1&&e.beam([-m*.95,x*.24,p+.1],[m*.95,x*.24,p+.1],.06,i.w2,{n:6}),e.with("kumas",()=>{let b=(M,w)=>{let S=M/8*2-1,v=w/6,T=n===1?m*(1-v*.92):m*(.95+.05*v),R=(n===1?.55:.8)*(1-S*S)*Math.sin(Math.min(1,v*1.05)*Math.PI*.92)*m*.42;return[S*T+(n===1?v*m*.5:0),x*.9-v*x*.66,p+.1+R]};for(let M=0;M<8;M++)for(let w=0;w<6;w++){let S=n===1?w===2?i.y[1]:i.y[0]:i.y[M%2],v=b(M,w),T=b(M+1,w),R=b(M+1,w+1),I=b(M,w+1),N=[0,0,0,0];e.quad(I,R,T,v,S),e.quad(v,T,R,I,S)}}),e.with("kumas",()=>{e.quad([0,x*1.06,p],[0,x*1.06,p-.75],[0,x*.96,p-.6],[0,x*.94,p],i.y[1],[0,1,1,0]),e.quad([0,x*.94,p],[0,x*.96,p-.6],[0,x*1.06,p-.75],[0,x*1.06,p],i.y[1],[0,1,1,0])});for(let g of[-1,1])e.beam([0,x*.92,p],[g*r*.8,a*.4,p-s*.34],.025,"#3a2a1c"),e.beam([0,x*.92,p],[g*r*.8,a*.4,p+s*.3],.025,"#3a2a1c")};return t===0?d(.1,2.6,1.05):t===1?d(.1,4.4,1.9):(d(.9,6.4,2.6),d(-2.7,4.8,1.8),j.crate(e,.4,-.6,.5,.1,a*.22),j.barrel(e,-.5,-.9,.26,.55,void 0,a*.22)),e}function Cp(n){let t=new An(91+n),e=fi[n];return t.ao=0,t.with("kalas",()=>{for(let i=0;i<26;i++)t.box(0,.42,-9+i*.7,2.5,.13,.64,t.j("#8a6238",.12));for(let i=0;i<7;i++)t.box(-6+i*.7-.2,.42,6.2,.64,.13,2.1,t.j("#8a6238",.12));for(let i=0;i<7;i++)t.box(2+i*.7-.2,.42,1.4,.64,.13,2,t.j("#8a6238",.12));for(let i of[-8,-4.6,-1.2,2.2,5.6,8.6])for(let s of[-1,1])t.cyl(s*1.28,-2.2,i,.17,.15,3.3,8,"#5c3f24"),t.cyl(s*1.28,1.08,i,.2,.2,.06,8,"#c9b07a",{cap:1});for(let i of[-6,-3.9])t.cyl(i,-2.2,7.1,.15,.14,3,8,"#5c3f24");for(let i of[4.2,6.2])t.cyl(i,-2.2,.5,.15,.14,3,8,"#5c3f24")}),j.crate(t,.6,-3,.72,.3,.55),j.crate(t,.75,-2.1,.55,-.2,.55),j.barrel(t,-.8,-5.4,.34,.74,void 0,.55),j.barrel(t,-.6,-4.6,.3,.66,void 0,.55),j.sack(t,.8,3.4,.36,.55),j.sack(t,.4,3.8,.32,.55),j.crate(t,-5.2,6.2,.6,.4,.55),t}var Gu=["kmoloz","kumtasi","tas"],Zl=(n,t,e)=>new et(n,t,e),Vr=Zl(-3,5,6).normalize(),oi=(n=1)=>(Math.random()-.5)*2*n,iv=[["#5b7088","#1c2632"],["#8a6a48","#2a1c12"],["#5c7a56","#18241a"]],sv=[["#6c7a86","#1b2229"],["#6c7a86","#1b2229"],["#4f93ab","#12232c"],["#c08a38","#33200c"],["#93403a","#22090e"]],rv=[["#8a4a30","#22100c"],["#4f7a4c","#122016"],["#6f9fc4","#14283c"],["#b98d50","#33220f"],["#3f8f94","#0c2629"]],av=[[-3.9,9.6,1.45],[5.1,-.9,1.62],[-4.1,-1.2,-.05]],ov={k:[0,0,2,3],b:[0,1,1,3],y:[0,0,2,2],a:[0,1,2,3],m:[0,1,2,2],s:[0,1,2,3],h:[0,1,2,3],t:[0,1,2,3],c:[2,0,0,0]},cv=["#3c4a70","#25a9a0","#4f9a3a","#e0501c","#7fc8ee","#d8a12e","#a8362c","#7a68e0","#8fd02e","#7a3aa8"].map(Qe),lv=Qe("#9a8a70");async function Rp(n,{q:t=1,v:e="0",S3:i}){await Vs("canli.webp?v="+e);let{re:s,ic:r}=n,a=new Mi,o=new Pn(26,1,.1,200),c=new xi("#fff0d8",3.3),l=new Gi("#dfeaff","#8a7355",1.5),f=new xi("#9fc6ff",1.5);c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.bias=-8e-4,c.shadow.normalBias=.03,a.add(c,c.target,l,f),a.environment=jl(s),a.environmentIntensity=.55;let u={},h=D=>u[D]||=new Br(a,e,D),d=new Te(new Tn(2,2),new Yn({depthTest:!1,depthWrite:!1,uniforms:{a:{value:new Yt},b:{value:new Yt},t:pe.time},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v; uniform vec3 a,b; uniform float t; void main(){ vec2 p=v-vec2(.5,.56); float r=length(p*vec2(1.1,1.)); float an=atan(p.y,p.x); float is=.5+.5*sin(an*9.+t*.25); is*=.5+.5*sin(an*5.-t*.18); vec3 c=mix(a*1.15,b,smoothstep(.0,.72,r)); c+=a*is*.22*smoothstep(.62,.05,r); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));d.renderOrder=-10,d.frustumCulled=!1,a.add(d);let p=Ai(new dn({vertexColors:!0,shadowSide:Ye}),"std",{value:0}),x=new vr(a,r.smat,160),m=[0,1,2].map(D=>{let _=new An(31+D),K=fi[D],H=D===1?"#c9a874":D===2?"#8b9080":"#8d959b";_.ao=0,_.with(Gu[D],()=>{_.cyl(0,-.62,0,1.55,1.42,.3,28,H,{cap:1}),_.cyl(0,-.32,0,1.3,1.22,.32,28,H,{cap:1})}),_.em=1.4,_.cyl(0,-.012,0,1.12,1.12,.012,36,D===1?"#ffcf5a":D===2?"#7dff9a":"#6fdcff",{cap:1}),_.em=0,_.with(Gu[D],()=>_.cyl(0,-.008,0,1.04,1.04,.02,36,H,{cap:1}));let O=new Te(_.done(),p);return O.receiveShadow=!0,O.castShadow=!0,O.visible=!1,a.add(O),O}),g={},y={},b=(D,_)=>g[D]?g[D]:(y[D]||(y[D]=Xi(D+".bin?v="+e).then(K=>{let H=new wi(K,{max:1,boya:1,kb:.012,ts:Ys,..._});a.add(H.mesh),H.mesh.visible=!1;let O=H.M.g.p,Q=H.M.H;H.boy=1,g[D]=H}).catch(K=>{console.error(K),setTimeout(()=>delete y[D],5e3)})),null),M={},w=(D,_,K)=>M[D+_+K]||=(()=>{let H=Wi(D,_,K,(Ln[D]||[0,0,5])[2]),O=new Fn,Q=new Te(H.done(),p);Q.castShadow=Q.receiveShadow=!0,O.add(Q);let lt=[];for(let zt of H.subs||[]){let Gt=new Te(zt.g.done(),p),Zt=Zl(1,1,1),Xt=Zl(0,0,0),B=new gn;zt.m.decompose(Xt,B,Zt),Gt.position.copy(zt.p),Gt.quaternion.copy(B),Gt.scale.copy(Zt),Gt.castShadow=!0,O.add(Gt),lt.push([Gt,Zl(...zt.ax),zt.sp])}Q.geometry.computeBoundingBox();let Nt=Q.geometry.boundingBox;return O.visible=!1,a.add(O),{G:O,sp:lt,h:Nt.max.y,r:Math.max(Nt.max.x,-Nt.min.x,Nt.max.z,-Nt.min.z),at:H.fires||[]}})(),S={},v=[1.2,1.6,2.4,1.6,3,2.4,3,1.6,4,2.2,2.6,4],T=(D,_)=>{let K;if(D==="klan")return{t:"C",k:_.dataset.kl};if(D==="sancak")return{t:"F",em:_.dataset.em.split(".").map(Number)};if(K=D.match(/^h(\d)([mf])$/))return{t:"K",id:K[1]+K[2],tr:+K[1],h:2};if(K=D.match(/^u(\d)lord/))return K[1]<3?{t:"K",id:K[1]+"m",tr:+K[1],h:2}:null;if(K=D.match(/^u3(inf|arc|cav|eli)/)){let H=["inf","arc","cav","eli"].indexOf(K[1]);return{t:"h",id:["hyaban","hkurt","hayi","bos1"][H],tr:2,h:[1.35,1.5,2,9][H],o:H===3?{...ss[1],boya:0}:{boya:0},s:H===3?.24:1.1}}if(K=D.match(/^u([0-2])(inf|arc|cav|eli|sco|set)(?:_(\d))?/))return{t:"a",id:"u"+K[1]+({sco:"cav",set:"koy"}[K[2]]||K[2]),tr:+K[1],h:K[2]==="cav"||K[2]==="sco"?2.75:2.1,sv:+K[3]||1};if(D==="ram"||D==="cat")return{t:"m",id:D,tr:+_.dataset.tr||0,h:2.2};if(K=D.match(/^b(\d)(main|tower|trap)/))return K[1]<3?{t:"b",id:K[2],tr:+K[1],l:[1,1,5,10,15,20][+_.dataset.st||3]||10}:null;if(K=D.match(/^d_(.+)/)){let H=K[1]==="f7"||K[1]==="f8"?"f6":K[1];return Ln[H]?{t:"b",id:H,tr:+_.dataset.tr||0,l:[1,1,5,10,15,20][+_.dataset.st||3]||10}:null}return(K=D.match(/^e([kbyhastmc])(\d)$/)||D.match(/^it([abchkmsty])$/))?{t:"e",id:K[1],set:K[2]==null?-1:+K[2]}:null},R=new Da(a,14);R.m.visible=!1;let I={},N=D=>I[D]||=(()=>{let _=new Fn,K=(Gt,Zt,Xt,B,_t=0,kt=1)=>{let ht=new Te(Gt,p);return ht.position.set(Zt,Xt,B),ht.rotation.y=_t,ht.scale.setScalar(kt),ht.castShadow=ht.receiveShadow=!0,_.add(ht),ht},H=fi[D],O=D===1?"#c9a874":D===2?"#8b9080":"#8d959b",Q=new An(41+D),lt=D===0?"#cfd8e0":D===1?"#c8a468":"#5f7a3c";Q.ao=0,Q.cyl(0,-.3,-6,30,30,.26,40,lt,{cap:1}),Q.with(Gu[D],()=>{Q.cyl(0,-.2,-2.4,6.2,6,.2,40,O,{cap:1}),Q.cyl(0,0,-.2,2.9,2.8,.16,36,O,{cap:1})});for(let Gt of[-3.1,3.1])Ua(Q,Gt,-2.6,4.7,1.6);for(let Gt of[-6.2,6.2])Ua(Q,Gt,-5.6,4.6,1.6);for(let Gt of[-1,1])Q.cyl(Gt*2.5,0,.9,.1,.07,1.3,7,"#4a3524"),Q.cyl(Gt*2.5,1.3,.9,.14,.24,.22,8,"#3a3f45");K(Q.done(),0,0,0),K(Wi("embassy",D,14,3.8).done(),0,-.05,-10.5,0,1.25),K(Wi("tower",D,12,2.6).done(),-11,-.05,-12,.2,1.15),K(Wi("barr",D,10,4.8).done(),11.5,-.05,-13,-.25,1.05);let Nt=D===0?["cam","ikiz"]:D===1?["palm","hurma"]:["mese","cam","ulu"],zt=[];for(let Gt=0;Gt<22;Gt++){let Zt=-1.45+Gt/21*2.9;zt.push([Nt[Gt%Nt.length],Math.sin(Zt)*(17+Gt%3*3),-.1,-7-Math.cos(Zt)*(13+Gt%4*2),6+Gt*7%5*.6,Gt%2?1:-1,.95,D===0?1:0])}return _.add(qs(zt)),_.visible=!1,a.add(_),_})(),G={};function z(D,_,K,H,O,Q){let lt=window.G,Nt=window.E,zt=lt&&lt.A[D.k];if(!zt)return 0;let Gt=window.ClanUI.em(D.k),Zt=Object.keys(zt.m),Xt=Kt=>lt.popOf(Kt)||0,B=Zt.find(Kt=>zt.m[Kt]===3)||Zt[0],_t=Zt.filter(Kt=>Kt!==B&&lt.P[Kt]&&lt.P[Kt].tr<3).sort((Kt,Ht)=>zt.m[Ht]-zt.m[Kt]||Xt(Ht)-Xt(Kt)).slice(0,2),kt=Math.min(2,(lt.P[B]||{}).tr||0),ht=N(kt);L(ht),((_.dz=(_.dz||0)-H)<0||_.sn!==D.k)&&(_.dz=2,_.sn=D.k),R.diz([[-3.1,4.58,-2.53,1.52],[3.1,4.58,-2.53,1.52],[-6.2,4.48,-5.53,1.52],[6.2,4.48,-5.53,1.52]].map(([Kt,Ht,wt,E])=>({x:Kt,y:Ht,z:wt,s:E,a:0,em:Gt}))),L(R.m);let P=0;if([[B,0,.16,.5,0],[_t[0],-1.35,0,-.35,.32],[_t[1],1.35,0,-.35,-.32]].forEach(([Kt,Ht,wt,E,A],q)=>{if(!Kt||!lt.P[Kt])return;let Ct=lt.P[Kt],St=Math.min(2,Ct.tr||0)+"mf"[Ct.h&&Ct.h.g||0],Wt=q+St,qt=G[Wt]||=new Br(a,e,St);qt.giy((Kt===lt.uid?zo(St):Ct.h&&Ct.h.eq&&Ct.h.eq.some(Boolean)?Ct.h.eq:Fo[St]).map((It,F)=>F===6?null:It)),qt.hazir&&(P++,_.vur&&qt.oyna("sal"),L(qt.R),qt.ciz(H,Ht,wt,E,A+(_.yaw||0)*.4,q?.97:1.06,Or[Math.min(2,Ct.tr||0)]))}),_.vur=0,Math.random()<H*40)for(let Kt of[-2.5,2.5])x.at(Kt+oi(.06),1.55,.9+oi(.06),oi(.1),1.1,oi(.1),.3,.06,.5,Oe.ates,.9,.9,-.4,.4);d.material.uniforms.a.value.set("#bfe0f2"),d.material.uniforms.b.value.set("#7fb6d8");let Et=O/Q,$=Et>1.3?9.6:12.5,Ft=(_.yaw||0)*.5;o.aspect=Et,o.near=1,o.far=90,o.updateProjectionMatrix(),o.position.set(Math.sin(Ft)*$,2.5+(_.pit||0)*5,Math.cos(Ft)*$),o.lookAt(0,1.95,-1.4),o.updateMatrixWorld();let Lt=c.shadow.camera;return Object.assign(Lt,{left:-9,right:9,top:9,bottom:-9,near:.1,far:60}),Lt.updateProjectionMatrix(),c.position.copy(Vr).multiplyScalar(24),c.target.position.set(0,0,-1.5),f.position.set(12,9,-16),fn.uSD.value.copy(Vr).transformDirection(o.matrixWorldInverse),Mn.uSD.value.copy(fn.uSD.value),P?1:0}let X=null;function Z(D,_,K,H,O,Q){X||=(()=>{let zt=new An(77);zt.ao=0,Ua(zt,0,0,3.05,1.9);let Gt=new Te(zt.done(),p);return Gt.castShadow=!0,Gt.visible=!1,a.add(Gt),Gt})(),L(X),X.rotation.y=_.yaw*.8,R.diz([{x:Math.sin(_.yaw*.8)*.07,y:2.93,z:Math.cos(_.yaw*.8)*.07,s:1.8,a:_.yaw*.8,em:D.em}]),L(R.m),d.material.uniforms.a.value.set("#8a7350"),d.material.uniforms.b.value.set("#2c2117");let lt=O/Q,Nt=7.8*Math.max(1,.75/lt);return o.aspect=lt,o.near=1,o.far=40,o.updateProjectionMatrix(),o.position.set(0,1.75,Nt),o.lookAt(0,1.6,0),o.updateMatrixWorld(),c.position.copy(Vr).multiplyScalar(10),c.target.position.set(0,1,0),1}let dt={},U={},nt=(D,_)=>U[D+"_"+_]||=Ep(D,_).done(),it=D=>dt[D]||=(()=>{let _=new Fn,K=(B,_t,kt,ht,P=0,Et=1)=>{let $=new Te(B,p);return $.position.set(_t,kt,ht),$.rotation.y=P,$.scale.setScalar(Et),$.castShadow=$.receiveShadow=!0,_.add($),$},H=new Tn(120,110,60,50).rotateX(-Math.PI/2).translate(0,0,-8),O=H.attributes.position,Q=new Float32Array(O.count),lt=(B,_t)=>-13.5+2.2*Math.sin(B*.21)+1.1*Math.sin(B*.5+1);for(let B=0;B<O.count;B++)Q[B]=Je((O.getZ(B)-lt(O.getX(B),0))*.34,-1,5);H.setAttribute("dp",new mn(Q,1));let Nt=new Te(H,r.wm);Nt.renderOrder=1,_.add(Nt);let zt=new An(D+71),Gt=D===0?"#e8eef4":D===1?"#e0c48a":"#7f9a4e";zt.ao=0,zt.with(D===1?"kumtasi":"duz",()=>{for(let B=0;B<40;B++){let _t=-40+B*2,kt=lt(_t),ht=lt(_t+2);zt.quad([_t,-.5,kt+1.4],[_t+2,-.5,ht+1.4],[_t+2,.9,ht-1.6],[_t,.9,kt-1.6],D===0?"#cfd8de":"#d8c08c"),zt.quad([_t,.9,kt-1.6],[_t+2,.9,ht-1.6],[_t+2,1.6,-60],[_t,1.6,-60],Gt)}}),K(zt.done(),0,0,0),K(Cp(D).done(),0,0,0);for(let[B,_t,kt,ht,P,Et]of[["ware",11,-9.5,-19.5,.25,1],["market",9,8.8,-19.8,-.2,.95],["tower",12,17.5,-21,0,1],["work",9,-19.5,-23,.3,1],["main",9,1,-31,0,1.25]])K(Wi(B,D,_t,(Ln[B]||[0,0,5])[2]).done(),kt,.95,ht,P,Et);let Zt=D===0?["cam","ikiz"]:D===1?["palm","hurma"]:["mese","cam","ulu"],Xt=[];for(let B=0;B<26;B++){let _t=-34+B*2.7+oi(.8),kt=-26-Math.abs(oi(16));Xt.push([Zt[B%Zt.length],_t,1.1,kt,5+Math.random()*3,1,1,D===0?1:0])}return _.add(qs(Xt)),_.visible=!1,a.add(_),{G:_,g:[0,1,2].map(B=>{let _t=K(nt(D,B),0,0,0);return _t.visible=!1,_t})}})(),pt=new WeakMap,Ut=[],rt=0,Pt=()=>{for(let D of Ut)D.visible=!1;Ut=[]},L=D=>{D.visible=!0,Ut.push(D)};function mt(D,_,K,H,O,Q,lt,Nt){if(Pt(),D.t==="C")return z(D,_,K,H,O,Q);if(D.t==="F")return Z(D,_,K,H,O,Q);let zt=Nt.closest(".t1,.t2,.t3,.t4"),Gt=zt?+zt.className.match(/\bt([1-4])\b/)[1]:0,Zt=D.t==="x"?rv[D.ty]:D.t==="e"?sv[Gt]:iv[D.tr];d.material.uniforms.a.value.set(Zt[0]),d.material.uniforms.b.value.set(Zt[1]);let Xt=D.h||2,B=1.5,_t=_.yaw,kt=0,ht=.16+(_.pit||0);if(D.t==="K"){let wt=h(D.id),E=zo(D.id);if(wt.giy(E),!wt.hazir)return 0;_.key!==wt.key&&(_.key!=null&&wt.oyna("haz"),_.key=wt.key),_.vur&&(_.vur=0,wt.oyna("sal"));let A=Or[D.tr],q=lt&&!!wt.at,Ct=!!(E[0]||E[3]);lt&&(L(m[D.tr]),m[D.tr].scale.set(q?1.5:1,1,q?1.5:1)),wt.R.visible=!0,Ut.push(wt.R),wt.at&&(wt.at.mesh.visible=lt);let St=q?-.32:0;wt.ciz(H,St*Math.cos(_t),0,-St*Math.sin(_t),_t+.2,1,A),wt.at&&!lt&&(wt.at.mesh.visible=!1),Xt=lt?E[1]&&E[1][1]>"3"?2.2:2.02:1.98,B=lt?q?2.35:Ct?1.75:1.4:1.3}else if("kah".includes(D.t)){let wt=b(D.id,D.o);if(!wt)return 0;lt&&(L(m[D.tr]),m[D.tr].scale.set(1,1,1));let E=_.kl||"dur",A=wt.sure(E);_.kt=(_.kt||0)+H,E!=="dur"&&_.kt>A&&(_.k0=E,_.t0=_.kt,_.kl="dur",_.kt=0,_.bl=1),_.vur&&(_.vur=0,_.k0=E,_.t0=_.kt,_.kl="sal",_.kt=0,_.bl=1),_.bl=Math.max(0,(_.bl||0)-H/.22);let q=_.kl||"dur",Ct=Or[D.tr];wt.bas(),wt.ekle(0,0,0,_t+(D.t==="k"?.22:D.t==="h"?.6:.15),(D.s||1)*(D.t==="a"&&D.sv>1,1),wt.M.H.clip[q]?q:"dur",_.kt,_.k0&&wt.M.H.clip[_.k0]?_.k0:"dur",_.t0||0,_.bl,D.t==="h"?null:[Ct.r,Ct.g,Ct.b],0),wt.son(),Ut.push(wt.mesh),Xt=D.h*(D.id==="bos1"?.24:1),B=D.t==="h"?2:D.id.endsWith("cav")?2.6:1.75,lt&&D.t==="k"&&(Xt*=1.02)}else if(D.t==="x"){let wt=b("bos"+D.ty,{boya:0,...ss[D.ty]});if(!wt)return 0;_.kt=(_.kt||0)+H;let E=_.kl||"ulu";D.olu?(wt.bas(),wt.ekle(0,0,0,_t+.35,1,"ol",99,"ol",99,0,null,0)):(_.kt>wt.sure(E)*(E==="dur"?1.4:1)&&(_.k0=E,_.t0=_.kt,_.kl=E==="dur"?Math.random()<.55?"ulu":"sal":"dur",_.kt=0,_.bl=1),_.bl=Math.max(0,(_.bl||0)-H/.3),wt.bas(),wt.ekle(0,0,0,_t+.35,1,_.kl||"ulu",_.kt,_.k0||"dur",_.t0||0,_.bl,null,0)),wt.son(),Ut.push(wt.mesh),Xt=10,B=13,ht=.2+(_.pit||0),Math.random()<H*9&&x.at(oi(6),.2,oi(4),oi(.4),1.6,oi(.3),.16,.04,3,[Oe.ates,Oe.yesil,Oe.buz,Oe.zehir,Oe.su][D.ty],.9,.9,0,.2)}else if(D.t==="b"){let wt=w(D.id,D.tr,D.l);L(wt.G),wt.G.rotation.y=_t;for(let[E,A,q]of wt.sp)E.rotateOnAxis(A,q*H);Xt=wt.h*1,B=wt.r*2.5,ht=.46+(_.pit||0);for(let E of wt.at.slice(0,3))if(Math.random()<H*14){let A=Math.cos(_t),q=Math.sin(_t);x.at(E[0]*A+E[2]*q,E[1],-E[0]*q+E[2]*A,oi(.2),1.3,oi(.2),.4,.1,.5,Oe.ates,.8,.85,-.5,.5)}}else if(D.t==="m"){let wt=S[D.id]||=(()=>{let E=new Te(No(D.id),p);return E.castShadow=!0,a.add(E),E})();lt&&L(m[D.tr]),L(wt),wt.rotation.y=_t,B=2.6}else if(D.t==="e"){let wt=Math.max(0,Gt-1),E=b("e"+D.id+ov[D.id][wt],{ts:D.id==="c"?Ys:v,boya:1,kb:D.id==="c"?.012:.006});if(!E)return 0;let A=D.set<0?lv:cv[D.set],q=D.id==="c",Ct=q?0:.1+.04*Math.sin(K*1.6);_.kt=(_.kt||0)+H,q&&_.vur&&(_.vur=0,_.kl="sal",_.kt=0),q&&_.kl&&_.kt>E.sure(_.kl)&&(_.kl=null,_.kt=0),E.bas(),E.ekle(0,Ct,0,q?_t+.7:_.ty==null?_t*2:_t,1,q&&_.kl||"dur",_.kt,"dur",0,0,[A.r,A.g,A.b],0),E.son(),Ut.push(E.mesh),Xt=q?2.35:E.M.H.h||1.9,B=q?2.7:1.9,Math.random()<H*(3+Gt*5)&&x.at(oi(1),.1,oi(.8),oi(.1),.55,oi(.1),.055,.015,1.9,Gt>3?Oe.ates:Oe.altin,.95,.9,0,.2),L(m[[0,0,2,1,1][Gt]||0])}else if(D.t==="l"){let wt=it(D.tr);L(wt.G),_.px=(_.px||0)+((_.tx||0)-(_.px||0))*.15,wt.g.forEach((St,Wt)=>{let qt=D.sh[Wt],[It,F,ot]=av[Wt];St.visible=qt>0;let Tt=Je((K-(_.g0||=K))/4-(2-Wt)*.2,0,1),k=1-(1-Tt)**3;St.position.set(It+(1-k)*26*(Wt===1?1:-1),.12+.07*Math.sin(K*1.3+Wt*2),F+(1-k)*6),St.rotation.set(.018*Math.sin(K*1.1+Wt),ot*1+0,.035*Math.sin(K*.9+Wt*1.7))});let E=D.gece;d.material.uniforms.a.value.set("#bfe0f2").lerp(new Yt("#24365e"),E),d.material.uniforms.b.value.set("#7fb6d8").lerp(new Yt("#0d1730"),E),D.tr===0&&Math.random()<H*30&&x.at(oi(14),9,oi(14),.8,-2.4,.4,.13,.13,5,Oe.kar,.9,0,0,0);let A=O/Q,q=A>1?27:32;o.aspect=A,o.near=1,o.far=140,o.updateProjectionMatrix(),o.position.set(_.px+Math.sin(.32)*q,9.6,3.5+Math.cos(.32)*q),o.lookAt(_.px,1.9,-3.5),o.updateMatrixWorld();let Ct=c.shadow.camera;return Object.assign(Ct,{left:-24,right:24,top:24,bottom:-24,near:.1,far:160}),Ct.updateProjectionMatrix(),c.position.copy(Vr).multiplyScalar(70),c.target.position.set(0,0,-6),f.position.set(30,20,-40),fn.uSD.value.copy(Vr).transformDirection(o.matrixWorldInverse),Mn.uSD.value.copy(fn.uSD.value),r.WU.fg.value.set("#bfe0f2"),1}let P=O/Q,Et=Math.tan(o.fov*Math.PI/360),$=lt?D.t==="e"?.62:.34:.1,Ft=Math.max((Xt+$)/2/Et*1.08,B/2/Et/P*1.02)+B*.3;o.aspect=P,o.near=Ft*.1,o.far=Ft*4,o.updateProjectionMatrix();let Lt=Xt*.5-(lt?D.t==="e"?.06:.1:.02)*Math.min(Xt,3);o.position.set(0,Lt+Math.sin(ht)*Ft,Math.cos(ht)*Ft),o.lookAt(0,Lt,0),o.updateMatrixWorld();let Kt=Math.max(B,Xt)*.75,Ht=c.shadow.camera;return Object.assign(Ht,{left:-Kt,right:Kt,top:Kt,bottom:-Kt,near:.1,far:Kt*8}),Ht.updateProjectionMatrix(),c.position.copy(Vr).multiplyScalar(Kt*4),f.position.set(Kt*3,Kt*2,-Kt*4),fn.uSD.value.copy(Vr).transformDirection(o.matrixWorldInverse),Mn.uSD.value.copy(fn.uSD.value),c.target.position.set(0,Lt,0),1}let ct=0;return{coz:T,hazir:1,kare(D,_){let K=Math.min(.1,(_-ct)/1e3||.016),H=_/1e3;ct=_;let O=s.domElement,Q=s.getPixelRatio(),lt=pe.night.value,Nt=pe.snow.value,zt=0;Bn.uF.value.set(400,900);let Gt=document.getElementById("sh"),Zt=O.getBoundingClientRect(),Xt=Gt&&!Gt.hidden?Gt.getBoundingClientRect():null,B=Xt?Math.max(0,Xt.left-Zt.left+8):0,_t=Xt?Math.max(0,Zt.bottom-Xt.bottom+8):0,kt=Xt?Xt.width-16:Zt.width,ht=Xt?Xt.height-16:Zt.height;for(let{c:P,o:Et}of D){let $=pt.get(P);$||($={yaw:0,ph:Math.random()*6},pt.set(P,$),At(P,$));let Ft=P.clientWidth,Lt=P.clientHeight,Kt=!!P.dataset.big||Et.t==="C"||Et.t==="F"||Et.t==="x"||Et.t==="l";if(!Ft||!Lt||!Kt&&$.cizildi&&_-$.cizildi<90)continue;let Ht=Math.min(1,kt/Ft,ht/Lt),wt=Math.floor(Ft*Ht),E=Math.floor(Lt*Ht);if($.ty==null?$.yaw+=((Kt?.38:.2)*Math.sin(H*.55+$.ph)-$.yaw)*.04:$.yaw+=($.ty-$.yaw)*.35,$.pit=($.pit||0)+(($.tp||0)-($.pit||0))*.2,zt++||(pe.night.value=0,pe.snow.value=0,fn.uN.value=0,fn.uT.value=H,x.kare(K)),!mt(Et,$,H,Kt?K:Math.min(.15,(_-($.cizildi||_))/1e3),wt,E,Kt,P))continue;$.cizildi=_,x.m.visible=Kt,s.setScissorTest(!0),s.setViewport(B,_t,wt,E),s.setScissor(B,_t,wt,E);let q=s.shadowMap.autoUpdate;s.shadowMap.needsUpdate=!0,s.render(a,o),s.shadowMap.autoUpdate=q;let Ct=Math.min(Q,2),St=Math.round(Ft*Ct),Wt=Math.round(Lt*Ct);(P.width!==St||P.height!==Wt)&&(P.width=St,P.height=Wt);let qt=P.getContext("2d");qt.setTransform(1,0,0,1,0,0),qt.globalAlpha=1,qt.globalCompositeOperation="source-over",qt.drawImage(O,B*Q,O.height-(_t+E)*Q,wt*Q,E*Q,0,0,St,Wt)}return Bn.uF.value.set(170,460),zt&&(Pt(),s.setScissorTest(!1),s.setViewport(0,0,O.clientWidth,O.clientHeight),pe.night.value=lt,pe.snow.value=Nt,fn.uN.value=lt),zt}};function At(D,_){let K=null,H=0,O=0,Q=0;D.addEventListener("pointerdown",Nt=>{if(_.vur=1,!(!D.dataset.big&&D.id!=="bsc"&&D.id!=="pcv")){K=Nt.clientX,H=Nt.clientY,O=_.yaw,Q=_.pit||0,_.ty=_.yaw,_.tp=Q;try{D.setPointerCapture(Nt.pointerId)}catch{}}}),D.addEventListener("pointermove",Nt=>{if(K!=null){if(D.id==="pcv"){_.tx=Je((_.tx||0)-(Nt.clientX-K)*.045,-8,8),K=Nt.clientX;return}_.ty=O+(Nt.clientX-K)/90,_.tp=Je(Q+(Nt.clientY-H)/300,-.12,.5)}});let lt=()=>{K=null,_.ph=0,setTimeout(()=>{K==null&&(_.yaw=Math.atan2(Math.sin(_.yaw),Math.cos(_.yaw)),_.ty=null,_.tp=0)},1600)};D.addEventListener("pointerup",lt),D.addEventListener("pointercancel",lt)}}var as=window.E,an=window.G,on=window.VillageView,Cn=window.MapView,Hr=window.Anim,yr=window.MapGL,Oo={vi:on.init,mi:Cn.init,gi:yr.init},za=Hr.gs==="d"||Hr.q>1?0:1,Jl=Object.assign(document.createElement("canvas"),{id:"g3",className:"sc"}),Zs=document.getElementById("app"),$l=n=>document.getElementById(n);Zs.insertBefore(Jl,Zs.firstChild);var Vu=document.createElement("style");Vu.textContent='#g3{position:absolute;inset:0;width:100%;height:100%;touch-action:none;background:#8fb0bf}#cv,#cm,#cgl,#cmg{pointer-events:none!important}#cgl,#cmg,#lt{display:none!important}#yuk3{position:absolute;inset:0;z-index:9;display:grid;place-items:center;background:#22313a;color:#ffe9b8;font:700 22px/1.3 Grenze,Georgia,serif;text-align:center;transition:opacity .6s}#yuk3.g{opacity:0;pointer-events:none}#yuk3 i{display:block;width:44px;height:44px;margin:0 auto 14px;border-radius:50%;border:4px solid #ffe9b833;border-top-color:#ffd257;animation:yk3 1s linear infinite}#bt .bf.bek3::after{content:"";position:absolute;inset:0;z-index:5;background:#22313a url(art/logo.webp) 50% 42%/62% no-repeat}canvas.an3{display:block;touch-action:pan-y}.kl3{margin:-4px -2px 10px;border-radius:10px;overflow:hidden;border:2px solid #6b4726;box-shadow:inset 0 0 0 1px #d9a94a,0 3px 8px #0006;background:#7fb6d8}.kl3 canvas{display:block;width:100%;height:min(62vw,290px)}.mkr.m3{display:grid;justify-items:center;gap:6px}.mkr.m3 canvas{width:190px;height:236px;border-radius:10px;box-shadow:inset 0 0 0 1px #d9a94a}#bt #g3{pointer-events:none}@keyframes yk3{to{transform:rotate(1turn)}}';document.head.append(Vu);var Ql=!0;try{let n=document.createElement("canvas").getContext("webgl2");if(!n)Ql=!1;else{let t=n.getExtension("WEBGL_lose_context");t&&t.loseContext()}}catch{Ql=!1}var $t=window.R3={K:null,D:null,hata:null,q:za,ek:[],canvas:Jl,VER:qi},Ip=Ql?cp("",za):Promise.reject(new Error("webgl2 yok"));Ip.catch(n=>{$t.hata=n,console.warn("3D a\xE7\u0131lamad\u0131",n)});if(Ql){yr.init=()=>{yr.ok=!1};let n=document.createElement("div");n.id="yuk3",n.innerHTML="<div><i></i>"+(window.RR_D==="en"?"Building the world\u2026":"D\xFCnya kuruluyor\u2026")+"</div>";let t=()=>{n.classList.add("g"),setTimeout(()=>n.remove(),700)},e=_=>{let K=Hr.dpr([2.5,1.5,2][Hr.q]||2),H=_.clientWidth,O=_.clientHeight,Q=Math.round(H*K),lt=Math.round(O*K);(_.width!==Q||_.height!==lt)&&(_.width=Q,_.height=lt);let Nt=_.getContext("2d");return Nt.setTransform(K,0,0,K,0,0),Nt.clearRect(0,0,H,O),[H,O,Nt]},i=()=>an.V[an.cur],s=_=>{let K=i();return K&&as.lv(K,_)||0},r=()=>window.Day.now().n,a=30,o=0,c=0,l=1;Hr.pace=()=>{};let f=()=>{let _=performance.now(),K=_-c;if(c=_,!(K>300||K<5)&&(a+=(K-a)*.06,++o>70&&a>48&&l>.5)){l=l>.8?.75:.5,o=0,a=34;let H=$t.K.re;H.setPixelRatio(Math.max(.75,H.getPixelRatio()*.75)),$t.K.size(),l<=.5&&(H.shadowMap.enabled=!1)}},u=null,h=null,d=null,p=0,x=-1,m=-1,g={},y=0;Object.assign(on,{burst:{},ub:{},bq:{},hs:{}}),Cn.gl={},Cn.bst={},on.init=function(_,K){u=_,h=K,Zs.append(n);let H;on.cam={get z(){return $t.K?95/$t.K.C.td:1},set z(O){$t.K&&($t.K.C.td=95/O,$t.K.lim())},x:0,y:0,min:()=>1,fix(){},glide(){}},Ip.then(()=>{$t.K=up(Jl,{q:za,tr:i()?i().tr:0,lv:s,elle:1,tap:O=>{O&&(d=O,p=performance.now(),h(O))}}),m=an.cur,x=i()?i().tr:0,$t.K.C.d=150;for(let O of $t.ek)O($t.K);requestAnimationFrame(()=>requestAnimationFrame(t))}).catch(O=>{$t.hata=O,t(),console.error(O),b()})};let b=()=>{Vu.remove(),Jl.remove(),on.init=Oo.vi,Cn.init=Oo.mi,yr.init=Oo.gi,on.draw=Cn.draw=()=>{},Oo.vi($l("cv"),h),Oo.mi($l("cm"),R),yr.init($l("cmg"))};on.focus=_=>{$t.K&&Ln[_]&&($t.K.focus(_,_==="main"?60:48),d=_,p=performance.now())},on.reset=()=>{if($t.K){let _=$t.K.C;_.tx=1,_.tz=7,_.td=95,$t.K.lim()}};let M=_=>{let[K,H,O]=Ln[_],Q=$t.K.C;return[K+Math.sin(Q.a)*O*.82,.3,H+Math.cos(Q.a)*O*.82]};on.screen=_=>{if(!$t.K||!$t.K.S[_])return[Zs.clientWidth/2,Zs.clientHeight/2];if(_==="wall")return $t.K.scr(0,4,38);let[K,H]=Ln[_];return $t.K.scr(K,Math.min($t.K.S[_].top,8)*.4,H)};let w=(_,K,H,O,Q,lt,Nt,zt)=>{let Gt=12.5*zt;_.save(),_.translate(K,H),_.beginPath(),_.arc(0,0,Gt+1.8,0,7),_.fillStyle="#2a1a10",_.fill(),_.beginPath(),_.arc(0,0,Gt,0,7),_.fillStyle=Q?"#4b7a34":"#5b4028",_.fill(),_.lineWidth=1.6,_.strokeStyle=Q?"#d9ec9a":"#c9a066",_.stroke(),lt&&(_.beginPath(),_.arc(0,0,Gt+.4,-Math.PI/2,-Math.PI/2+6.283*Math.min(1,(Date.now()-lt.b)/(lt.e-lt.b))),_.strokeStyle="#ffd257",_.lineWidth=3,_.stroke()),_.fillStyle="#fff4d8",_.font=`700 ${13*zt}px "Roboto Condensed",sans-serif`,_.textAlign="center",_.textBaseline="middle",_.fillText(O||"+",0,.8),_.restore()},S=_=>{let K=Math.max(0,Math.ceil(_/1e3)),H=K/3600|0,O=K%3600/60|0;return K%=60,(H?H+":"+String(O).padStart(2,"0"):O)+":"+String(K).padStart(2,"0")},v=(_,K,H,O,Q,lt="#fff4d8")=>{_.font=`700 ${Q}px "Roboto Condensed",sans-serif`,_.textAlign="center",_.textBaseline="middle",_.lineJoin="round",_.lineWidth=Q*.3,_.strokeStyle="rgba(24,12,4,.85)",_.strokeText(K,H,O),_.fillStyle=lt,_.fillText(K,H,O)};on.draw=function(_){let[K,H,O]=e(u),Q=$t.K,lt=i();if(!Q||!lt)return;if($t.D&&$t.acik==="map"&&$t.D.goster(0),$t.acik="koy",on.done||(on.done=1,on.reset()),m!==an.cur||x!==lt.tr){m=an.cur,x=lt.tr;for(let P in g)Q.insa(P,0);g={},Q.yeni(lt.tr),Q.C.d=140}let Nt=r(),[zt,Gt]=as.xy(an.cur),Zt=yr.bio(zt,Gt,an.W.seed);Q.set({lv:s,night:Nt,snow:Zt[0]>.5?1:0});let Xt={},B=Date.now();(lt.q||[]).forEach(P=>Xt[P.s]=Xt[P.s]||P);for(let P in Q.S){let Et=!!(Xt[P]&&Xt[P].b<=B);Et!==!!g[P]&&(g[P]=Et,Q.insa(P,Et))}f(),Q.kare(performance.now());let _t=_/1e3,kt=performance.now();for(let P in on.bq)on.burst[P]=kt,delete on.bq[P];for(let P in on.ub)kt-on.ub[P]<1500?on.burst.barr=on.ub[P]:delete on.ub[P];let ht=Math.max(.86,Math.min(1.2,62/Q.C.d+.32));for(let P in on.burst){let Et=(kt-on.burst[P])/1900;if(Et<0)continue;if(Et>1||!Q.S[P]){delete on.burst[P];continue}let $=on.screen(P),Ft=900/Q.C.d*(Ln[P]?Ln[P][2]:6)*.22,Lt=1-Et;O.save(),O.globalCompositeOperation="lighter";let Kt=O.createRadialGradient($[0],$[1],0,$[0],$[1],Ft*2);Kt.addColorStop(0,`rgba(255,220,120,${.6*Lt})`),Kt.addColorStop(1,"rgba(255,170,50,0)"),O.fillStyle=Kt,O.fillRect($[0]-Ft*2,$[1]-Ft*2,Ft*4,Ft*4);for(let Ht=0;Ht<18;Ht++){let wt=Ht*2.4,E=Math.min(1,Et*1.25),A=$[0]+Math.cos(wt)*Ft*(.4+E*1.2),q=$[1]+Math.sin(wt)*Ft*.5-Math.sin(E*2.6)*Ft*(1+Ht%4*.25),Ct=4.5*(1-E);O.fillStyle=`rgba(255,${210+Ht%3*18},130,${1-E})`,O.beginPath(),O.moveTo(A,q-Ct*1.7),O.lineTo(A+Ct*.6,q),O.lineTo(A,q+Ct*1.7),O.lineTo(A-Ct*.6,q),O.fill()}O.restore()}for(let P in Q.S){if(!Ln[P]&&P!=="wall")continue;let Et=P==="wall"?Q.scr(0,5.4,38):Q.scr(...M(P));if(Et[2]>1||Et[0]<-30||Et[1]<40||Et[0]>K+30||Et[1]>H)continue;let $=s(P),Ft=on.can&&on.can[P],Lt=Xt[P];w(O,Et[0],Et[1],$,Ft,Lt&&Lt.b<=B?Lt:null,_t,ht),Lt&&Lt.b<=B&&v(O,S(Lt.e-B),Et[0],Et[1]+21*ht,13.5*ht,"#ffe08a")}if(d&&kt-p<420&&Q.S[d]){let P=on.screen(d),Et=(kt-p)/420;O.strokeStyle=`rgba(255,236,160,${1-Et})`,O.lineWidth=3,O.beginPath(),O.ellipse(P[0],P[1],26+Et*26,14+Et*15,0,0,7),O.stroke()}if(on.hint&&Q.S[on.hint]){let P=on.hint,Et=P==="wall"?Q.scr(0,8,38):Q.scr(Ln[P][0],Math.min(Q.S[P].top,11)+1,Ln[P][1]),$=Et[1]-8+Math.sin(_t*5)*5;O.fillStyle="#ffd257",O.strokeStyle="#2a1a10",O.lineWidth=2,O.beginPath(),O.moveTo(Et[0],$+14),O.lineTo(Et[0]-12,$),O.lineTo(Et[0]-5,$),O.lineTo(Et[0]-5,$-14),O.lineTo(Et[0]+5,$-14),O.lineTo(Et[0]+5,$),O.lineTo(Et[0]+12,$),O.closePath(),O.fill(),O.stroke()}};let T=null,R=null,I=null,N=Math.sqrt(3)*40,G=48,z=132,X=_=>z/_;Cn.init=function(_,K){T=_,R=K,Cn.cam={get x(){return $t.D?$t.D.C.x/yi*N:0},get y(){return $t.D?$t.D.C.z/Ks*G:0},set x(H){$t.D&&($t.D.C.tx=$t.D.C.x=H/N*yi)},set y(H){$t.D&&($t.D.C.tz=$t.D.C.z=H/G*Ks)},get z(){return $t.D?z/$t.D.C.td:1.1},set z(H){$t.D&&($t.D.C.td=z/H,$t.D.lim())},min:()=>.126,max:5,fix(){},glide(){}}};let Z=()=>{$t.dp||!$t.K||($t.dp=1,Zs.append(n),n.classList.remove("g"),setTimeout(()=>yp($t.K,{E:as,G:an,q:za,v:qi,bio:yr.bio,gun:r,sec:_=>{Cn.sel=_,R(_)},isaret:()=>{Cn.sel=null}}).then(_=>{$t.D=_;let K=I||[an.cur,1.25];_.git(K[0],X(K[1]||1.25));for(let H=0;H<30&&_.hazirla(6);H++);I=null,t()}).catch(_=>{console.error(_),$t.hata=_,$t.dp=0,t()}),30))};Cn.go=(_,K)=>{Cn.done=1,$t.D?$t.D.git(_,K?X(K):0):I=[_,K||1.25],Cn.sel=_},Cn.glide=(_,K)=>{if(!$t.D){I=[_,1.2];return}let[H,O]=as.xy(_),[Q,lt]=as.xy(K),Nt=Dn(H,O),zt=Un(O),Gt=Dn(Q,lt)-Nt,Zt=Un(lt)-zt,Xt=Math.hypot(Gt,Zt)||1,B=Math.min(.5,14/Xt);$t.D.suz(Nt+Gt*B,zt+Zt*B)},Cn.screen=_=>{if(!$t.D)return[Zs.clientWidth/2,Zs.clientHeight/2];let[K,H]=as.xy(_);return $t.D.scr(Dn(K,H),1.5,Un(H))},Cn.center=()=>$t.D?$t.D.merkez():[0,0],Cn.pick=(_,K)=>$t.D?$t.D.altigen(_/N*yi,K/G*Ks):[0,0];let dt={me:"#4fd0e0",ally:"#5fd36a",foe:"#ef4b3c",npc:"#b98a55"},U=as.RAD,nt=null;Cn.mini=_=>{let K=2*U+1,H=4,O=an.W.seed;_.width!==K*H&&(_.width=_.height=K*H);let Q=_.getContext("2d");if(!nt){nt=document.createElement("canvas"),nt.width=nt.height=K*H;let zt=nt.getContext("2d");zt.fillStyle="#2f8fae",zt.fillRect(0,0,K*H,K*H);for(let Gt=U;Gt>=-U;Gt--)for(let Zt=-U;Zt<=U;Zt++){let Xt=as.tile(Zt,Gt,O).k,B=yr.kind(Zt,Gt,O),_t=(Zt+U+.5*(Gt&1))*H,kt=(U-Gt)*H;zt.fillStyle=Xt==="lake"?"#2f8fae":Xt==="mount"?{s:"#b8c4d2",d:"#a96f45",a:"#8d8372",g:"#87867c"}[B]:Xt==="wood"?{s:"#7fa093",d:"#9d9a4d",a:"#c46f2a",g:"#3f7a30"}[B]:{s:"#eaf1f8",d:"#ecca86",a:"#dca94c",g:"#86b04a"}[B],zt.fillRect(_t,kt,H+.5,H+.5),(Xt==="npc"||Xt==="oasis")&&(zt.fillStyle=Xt==="npc"?"#7a2a1a":"#fff3a6",zt.fillRect(_t+1,kt+1,2,2))}}Q.drawImage(nt,0,0);let lt=(zt,Gt,Zt,Xt)=>{for(let[B,_t]of[[Zt+1.5,"#1c120b"],[Zt,Xt]])Q.beginPath(),Q.arc(zt,Gt,B,0,7),Q.fillStyle=_t,Q.fill()};for(let zt in an.V){let Gt=an.V[zt];if(Gt.o==="npc"||Gt.kind!=="v")continue;let[Zt,Xt]=as.xy(zt);lt((Zt+U+.5)*H,(U-Xt+.5)*H,4,dt[an.rel(Gt.o)])}let Nt=an.boss&&an.boss();if(Nt&&!Nt.dead){let[zt,Gt]=as.xy(Nt.k);lt((zt+U+.5)*H,(U-Gt+.5)*H,4,"#ff9b3d")}if($t.D){let zt=$t.D.C,Gt=H/yi,Zt=H/Ks,Xt=zt.x*Gt+(U+.5)*H,B=zt.z*Zt+(U+.5)*H,_t=zt.d*.56*T.clientWidth/T.clientHeight*Gt,kt=zt.d*.62*Zt;Q.save(),Q.translate(Xt,B),Q.rotate(-zt.a);for(let[ht,P]of[[4,"rgba(0,0,0,.6)"],[2,"#fff"]])Q.strokeStyle=P,Q.lineWidth=ht,Q.beginPath(),Q.moveTo(-_t*1.3,-kt),Q.lineTo(_t*1.3,-kt),Q.lineTo(_t*.85,kt*.75),Q.lineTo(-_t*.85,kt*.75),Q.closePath(),Q.stroke();Q.restore()}};let it={me:["#1d7d95","#0f4d60","#e2fbff"],ally:["#3b8a3f","#1f5527","#e9ffe4"],foe:["#a83224","#661810","#ffeae2"],npc:["#7a5a38","#4a3320","#fff0d2"],war:["#d81f12","#5c0505","#ffe58a"],boss:["#8a2a10","#3a0d06","#ffdf9a"]},pt=(_,K,H,O,Q,lt)=>{let[Nt,zt,Gt]=it[Q];_.font=`700 ${lt}px "Roboto Condensed",sans-serif`,_.textAlign="center",_.textBaseline="middle";let Zt=_.measureText(K).width+lt*1.3,Xt=lt*1.55,B=lt*.5;_.beginPath(),_.moveTo(H-Zt/2-B,O-Xt/2),_.lineTo(H+Zt/2+B,O-Xt/2),_.lineTo(H+Zt/2,O),_.lineTo(H+Zt/2+B,O+Xt/2),_.lineTo(H-Zt/2-B,O+Xt/2),_.lineTo(H-Zt/2,O),_.closePath();let _t=_.createLinearGradient(0,O-Xt/2,0,O+Xt/2);return _t.addColorStop(0,Nt),_t.addColorStop(1,zt),_.lineJoin="round",_.lineWidth=lt*.34,_.strokeStyle="rgba(20,10,4,.55)",_.stroke(),_.fillStyle=_t,_.fill(),_.lineWidth=lt*.1,_.strokeStyle="#e8c27a",_.stroke(),_.fillStyle=Gt,_.fillText(K,H,O+lt*.06),Zt},Ut=(_,K,H,O,Q)=>{let lt=K<4?["#7fb53c","#3f6f1c"]:K<7?["#e6a52e","#96600f"]:["#d8432f","#7c160d"];_.beginPath(),_.moveTo(H-Q,O-Q*.95),_.quadraticCurveTo(H,O-Q*1.35,H+Q,O-Q*.95),_.lineTo(H+Q,O+Q*.15),_.quadraticCurveTo(H+Q*.8,O+Q*.95,H,O+Q*1.35),_.quadraticCurveTo(H-Q*.8,O+Q*.95,H-Q,O+Q*.15),_.closePath(),_.lineWidth=Q*.5,_.strokeStyle="rgba(20,10,4,.6)",_.stroke();let Nt=_.createLinearGradient(0,O-Q,0,O+Q);Nt.addColorStop(0,lt[0]),Nt.addColorStop(1,lt[1]),_.fillStyle=Nt,_.fill(),_.lineWidth=Q*.2,_.strokeStyle="#ffe3a6",_.stroke(),_.fillStyle="#fff",_.font=`700 ${Q*1.45}px "Roboto Condensed",sans-serif`,_.textAlign="center",_.textBaseline="middle",_.fillText(K,H,O+Q*.08)};Cn.draw=function(_){let[K,H,O]=e(T);if(!$t.K)return;if(!$t.D)return Z();let Q=$t.D;$t.acik!=="map"&&(Q.goster(1),$t.acik="map"),Cn.done||(Cn.done=1,an.cur&&Cn.go(an.cur,1.25),Cn.sel=null),Q.secim(Cn.sel||null),f(),$t.K.kare(performance.now());let lt=Q.C.d,Nt=Math.max(.72,Math.min(1.15,78/lt+.1)),zt=[],Gt=Math.max(.62,Nt),Zt=(kt,ht,P,Et)=>{kt.beginPath(),kt.moveTo(ht[0],ht[1]-6*Et),kt.lineTo(ht[0]+5*Et,ht[1]),kt.lineTo(ht[0],ht[1]+6*Et),kt.lineTo(ht[0]-5*Et,ht[1]),kt.closePath(),kt.lineWidth=3*Et,kt.strokeStyle="rgba(20,10,4,.7)",kt.stroke(),kt.fillStyle=P,kt.fill(),kt.lineWidth=1.2,kt.strokeStyle="#ffe3a6",kt.stroke()};for(let[kt,ht]of Q.TUM){let P=ht.id[0],Et=an.V[kt];if(lt>260&&ht.npc||lt>460&&(P==="h"||P==="f"))continue;let $=Q.scr(ht.X,ht.Y,ht.Z+6.6);if($[2]>1||$[0]<-80||$[0]>K+80||$[1]<30||$[1]>H+20)continue;let Ft=an.V[kt];if(Ft&&Ft.kind==="v"){let Lt=an.rel(Ft.o),Kt=Lt==="foe"&&an.warFoe&&an.warFoe(Ft.o);if(lt>430&&kt!==an.cur&&kt!==Cn.sel){zt.push([$[1]+(Lt==="me"?5e3:0),()=>Zt(O,Q.scr(ht.X,ht.Y+3,ht.Z),Kt?"#ff2d1a":{me:"#35c5e0",ally:"#55d062",foe:"#e5533f",npc:"#b98a55"}[Lt],Lt==="me"?1.25:.95)]);continue}zt.push([$[1],()=>pt(O,Ft.n,$[0],$[1],Lt==="foe"&&an.warFoe&&an.warFoe(Ft.o)?"war":Lt,13*Nt)])}else ht.id[0]==="h"||ht.id[0]==="f"?Ft&&Ft.o&&Ft.o!=="npc"&&zt.push([$[1],()=>{let Lt=an.rel(Ft.o);O.fillStyle={me:"#1f7f9a",ally:"#2f8a3d",foe:"#b3271c",npc:"#6a4a2c"}[Lt],O.strokeStyle="#ffe3a6",O.lineWidth=1.5,O.beginPath(),O.moveTo($[0],$[1]-22*Nt),O.lineTo($[0]+17*Nt,$[1]-16*Nt),O.lineTo($[0],$[1]-10*Nt),O.closePath(),O.fill(),O.stroke(),O.beginPath(),O.moveTo($[0],$[1]-24*Nt),O.lineTo($[0],$[1]),O.strokeStyle="#3a2616",O.lineWidth=2.4,O.stroke()}]):ht.npc&&zt.push([$[1],()=>Ut(O,ht.npc,$[0],$[1],9*Gt*Math.min(1,190/lt))])}let Xt=an.boss&&an.boss(),B=Q.bosss();if(Xt&&B&&!Xt.dead){let kt=Q.scr(B.x,B.y+9.4,B.z);kt[2]<1&&zt.push([1e4,()=>{let ht=84*Nt,P=window.E.boss.N[Xt.ty].n;pt(O,P,kt[0],kt[1],"boss",14*Nt),O.fillStyle="#1c0f08d9",O.fillRect(kt[0]-ht/2-2,kt[1]+13*Nt,ht+4,8*Nt),O.fillStyle="#d8432f",O.fillRect(kt[0]-ht/2,kt[1]+14.5*Nt,ht*Math.max(0,Xt.hp/Xt.mx),5*Nt)}])}let _t=Date.now();for(let kt of Q.MV.values()){if(kt.px==null)continue;let ht=Q.scr(kt.px,Q.zem(kt.px,kt.pz)+3.6,kt.pz);if(ht[2]>1||ht[0]<-20||ht[0]>K+20||ht[1]<40||ht[1]>H)continue;let P=kt.m,Et=!kt.me&&an.rel(P.o)!=="ally";zt.push([2e4,()=>v(O,(Et?"\u2694 ":"")+S(P.arr-_t),ht[0],ht[1],13*Nt,Et?"#ff9a86":P.k==="ret"?"#ffe59a":P.k==="trd"?"#c6f0a6":"#ffffff")])}zt.sort((kt,ht)=>kt[0]-ht[0]).forEach(kt=>kt[1]())};let rt=null,Pt=()=>rt||=Ap($t.K,{E:as,q:za,v:qi}).then(_=>{$t.SV=_}).catch(_=>{console.error(_),$t.hata=_});$t.savasAc=async(_,K,H)=>!$t.K||(await Pt(),!$t.SV)?!1:(await Promise.race([$t.SV.yukle(_),new Promise(O=>setTimeout(O,6e3))]),!0),$t.savasGir=(_,K)=>{$t.D&&$t.acik==="map"&&$t.D.goster(0),$t.acik="savas",$t.SV.ac(_,K)},$t.savasCik=()=>{$t.SV&&$t.SV.kapa(Zs),$t.acik=null};{let _=H=>{let O=H.bind;return H.bind=Q=>{O(Q);let lt=Q.S,Nt=lt.klan.html,zt=lt.cl.html,Gt=(Xt,B)=>typeof Xt=="string"&&B&&an.A[B]?Xt.replace('<div class="bnr"',`<div class="kl3"><canvas class="an3" data-an="klan" data-kl="${B.replace(/[^\w-]/g,"")}" data-big="1" aria-hidden="true"></canvas></div><div class="bnr"`):Xt,Zt=Xt=>typeof Xt=="string"?Xt.replace(/<div class="mkr"([^>]*)>(<img[^>]*>)/,(B,_t,kt)=>{let ht=(_t.match(/--c1:(#\w+)/)||[])[1],P=(_t.match(/--c2:(#\w+)/)||[])[1],Et=(kt.match(/kl(\d+)\.webp/)||[])[1],$=["#8e2a20","#1f4e79","#2f6b34","#5a3478","#a8741f","#2b2b30","#1d7d78","#d9cba4"];return`<div class="mkr m3"${_t}><canvas class="an3" data-an="sancak" data-em="0.${Math.max(0,$.indexOf(ht))}.${Math.max(0,$.indexOf(P))}.0.${100+ +Et}" data-big="1" aria-hidden="true"></canvas>`}):Xt;lt.klan.html=(Xt,B)=>Zt(Gt(Nt(Xt,B),an.myAlly())),lt.cl.html=(Xt,B)=>Gt(zt(Xt,B),Xt)},H},K=window.ClanUI;K?_(K):Object.defineProperty(window,"ClanUI",{configurable:!0,enumerable:!0,get:()=>K,set(H){K=_(H),Object.defineProperty(window,"ClanUI",{value:H,writable:!0,configurable:!0,enumerable:!0})}})}let L=Hr.dom,mt=null;Hr.dom=_=>{let K=[],H=document.querySelectorAll("canvas.an, canvas.an3, #bsc, #pcv");if($t.K&&H.length&&!mt&&(mt=Rp($t.K,{q:za,v:qi}).then(O=>{$t.VT=O}).catch(O=>{console.error(O),$t.hata=O})),$t.VT){let O=innerHeight;for(let Q of H){let lt=Q.id==="pcv"?At(Q):Q.id==="bsc"?{t:"x",ty:+Q.dataset.ty,olu:Q.dataset.dead==="1"}:$t.VT.coz(Q.dataset.an||"",Q);if(!lt)continue;Q.classList.contains("an")&&Q.classList.replace("an","an3");let Nt=Q.getBoundingClientRect();!Nt.width||Nt.bottom<0||Nt.top>O||K.push({c:Q,o:lt})}if(K.length){let Q=K.filter(Nt=>Nt.c.dataset.big||Nt.o.t==="x"||Nt.o.t==="l"),lt=K.filter(Nt=>!Q.includes(Nt));ct=(ct+1)%Math.max(1,lt.length),$t.VT.kare([...Q,...lt.slice(ct,ct+2)],performance.now())}}L(_)};let ct=0,At=_=>{let K=i();if(!K)return null;let H=K.sh||[0,0,0];return{t:"l",tr:K.tr,sh:H,gece:r()}},D=()=>{if(window.BossUI&&!BossUI._3){let _=BossUI.frame;BossUI._3=1,BossUI.frame=K=>{$t.VT||_(K)}}if(window.Sea&&!Sea._3){let _=Sea.frame;Sea._3=1,Sea.frame=K=>{let H=$l("pcv");H&&$t.VT&&(H.id="_pcv"),_(K),H&&(H.id="pcv")}}};setTimeout(D,0),addEventListener("load",D)}return Np(hv);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
